import Foundation
import Network

final class LocalService: @unchecked Sendable {
    let token = UUID().uuidString
    let port: UInt16 = 18743
    private var listener: NWListener?
    private let queue = DispatchQueue(label: "app.dddinar.linguafm.http")
    private let operations = DispatchGroup()
    private let recognitionLock = NSLock()
    private let activeLock = NSLock()
    private var active: Pipeline?
    private var connections: [UUID: NWConnection] = [:]
    private var stopped = false
    private let resources: URL

    init(resources: URL) { self.resources = resources }
    var baseURL: URL { URL(string: "http://127.0.0.1:\(port)")! }

    func start(onReady: @escaping (String?) -> Void) throws {
        let parameters = NWParameters.tcp
        parameters.requiredLocalEndpoint = .hostPort(host: .ipv4(.loopback), port: NWEndpoint.Port(rawValue: port)!)
        let listener = try NWListener(using: parameters)
        self.listener = listener
        listener.stateUpdateHandler = { state in
            switch state {
            case .ready: DispatchQueue.main.async { onReady(nil) }
            case .failed(let error): DispatchQueue.main.async { onReady("Локальный сервис не запустился: " + error.localizedDescription) }
            default: break
            }
        }
        listener.newConnectionHandler = { [weak self] connection in
            guard let self else { connection.cancel(); return }
            let id = UUID()
            self.connections[id] = connection
            connection.stateUpdateHandler = { [weak self] state in
                if case .cancelled = state { self?.connections.removeValue(forKey: id) }
            }
            connection.start(queue: self.queue)
            self.receive(connection, data: Data())
        }
        listener.start(queue: queue)
    }

    func cancelRecognition() {
        activeLock.lock()
        active?.cancel()
        activeLock.unlock()
    }

    func stop() {
        activeLock.lock()
        stopped = true
        active?.cancel()
        activeLock.unlock()
        listener?.cancel()
        _ = operations.wait(timeout: .now() + 5)
        queue.async { [weak self] in
            guard let self else { return }
            for c in self.connections.values { c.cancel() }
            self.connections.removeAll()
        }
    }

    private func receive(_ connection: NWConnection, data: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 65536) { [weak self] chunk, _, ended, error in
            guard let self else { return }
            var buffer = data
            if let chunk { buffer.append(chunk) }
            guard buffer.count <= 16_000_000 else { self.respond(connection, status: 413, text: "Запись слишком большая."); return }
            if let boundary = buffer.range(of: Data("\r\n\r\n".utf8)) {
                guard boundary.lowerBound < 16384 else { self.respond(connection, status: 400, text: "Invalid headers"); return }
                let header = String(decoding: buffer[..<boundary.lowerBound], as: UTF8.self)
                let lines = header.components(separatedBy: "\r\n")
                let request = (lines.first ?? "").split(separator: " ").map(String.init)
                guard request.count == 3 else { connection.cancel(); return }
                var headers: [String: String] = [:]
                for line in lines.dropFirst() {
                    let parts = line.split(separator: ":", maxSplits: 1)
                    if parts.count == 2 { headers[parts[0].lowercased()] = parts[1].trimmingCharacters(in: .whitespaces) }
                }
                guard let length = Int(headers["content-length"] ?? "0"), length >= 0, length <= 15_000_000 else {
                    self.respond(connection, status: 413, text: "Invalid content length"); return
                }
                let body = Data(buffer[boundary.upperBound...])
                if body.count >= length {
                    self.route(connection, method: request[0], path: request[1], headers: headers, body: body.prefix(length))
                    return
                }
            } else if buffer.count > 16384 {
                self.respond(connection, status: 400, text: "Invalid headers"); return
            }
            if ended || error != nil { connection.cancel(); return }
            self.receive(connection, data: buffer)
        }
    }

    private func route(_ connection: NWConnection, method: String, path: String, headers: [String: String], body: Data) {
        guard headers["host"] == "127.0.0.1:\(port)" else { respond(connection, status: 403, text: "Invalid host"); return }
        let route = String(path.split(separator: "?", maxSplits: 1).first ?? "")
        if route == "/api/transcribe" {
            guard method == "POST", headers["authorization"] == "Bearer " + token else {
                respond(connection, status: 403, text: "Local app access required"); return
            }
            guard !body.isEmpty else { respond(connection, status: 400, text: "Пустая запись."); return }
            guard recognitionLock.try() else { respond(connection, status: 409, text: "Whisper уже обрабатывает запись."); return }
            operations.enter()
            DispatchQueue.global(qos: .userInitiated).async { [weak self] in
                guard let self else { return }
                defer { self.recognitionLock.unlock(); self.operations.leave() }
                let work = FileManager.default.temporaryDirectory.appendingPathComponent("LinguaFM-upload-" + UUID().uuidString)
                do {
                    try FileManager.default.createDirectory(at: work, withIntermediateDirectories: false, attributes: [.posixPermissions: 0o700])
                    defer { try? FileManager.default.removeItem(at: work) }
                    let file = work.appendingPathComponent("recording.wav")
                    try body.write(to: file)
                    let pipeline = Pipeline()
                    self.activeLock.lock()
                    if self.stopped { self.activeLock.unlock(); return }
                    self.active = pipeline
                    self.activeLock.unlock()
                    defer { self.activeLock.lock(); self.active = nil; self.activeLock.unlock() }
                    let transcript = try pipeline.run(file: file, resources: self.resources, progress: { _ in })
                    let json = try JSONSerialization.data(withJSONObject: ["text": transcript.formatted])
                    self.respond(connection, status: 200, data: json, type: "application/json")
                } catch {
                    self.respond(connection, status: 422, text: error.localizedDescription)
                }
            }
            return
        }
        guard method == "GET" else { respond(connection, status: 405, text: "Method not allowed"); return }
        guard let decoded = route.removingPercentEncoding,
              !decoded.split(separator: "/").contains(".."), !decoded.contains("\0") else {
            respond(connection, status: 403, text: "Invalid path"); return
        }
        let root = resources.appendingPathComponent("Web").standardizedFileURL
        let file = root.appendingPathComponent(decoded == "/" ? "index.html" : String(decoded.dropFirst())).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let bytes = try? Data(contentsOf: file) else {
            respond(connection, status: 404, text: "Not found"); return
        }
        let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8",
                     "css": "text/css", "json": "application/json", "woff2": "font/woff2",
                     "webp": "image/webp", "svg": "image/svg+xml", "ogg": "audio/ogg"]
        respond(connection, status: 200, data: bytes, type: types[file.pathExtension] ?? "application/octet-stream")
    }

    private func respond(_ connection: NWConnection, status: Int, text: String) {
        respond(connection, status: status, data: Data(text.utf8), type: "text/plain; charset=utf-8")
    }
    private func respond(_ connection: NWConnection, status: Int, data: Data, type: String) {
        let header = "HTTP/1.1 \(status) Response\r\nContent-Type: \(type)\r\nContent-Length: \(data.count)\r\nConnection: close\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\n\r\n"
        connection.send(content: Data(header.utf8) + data, completion: .contentProcessed { _ in connection.cancel() })
    }
}
