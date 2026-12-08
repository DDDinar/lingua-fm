import SwiftUI
import AVFoundation

@MainActor
final class VoiceModel: NSObject, ObservableObject, AVAudioRecorderDelegate {
    @Published var tasks: [VoiceTask] = []
    @Published var level = "A1"
    @Published var category = "Все темы"
    @Published var current: VoiceTask?
    @Published var transcript = ""
    @Published var review: TranslationReview?
    @Published var recording = false
    @Published var processing = false
    @Published var requestingPermission = false
    @Published var seconds = 0
    @Published var error: String?
    @Published var solved: Set<String> = Set(UserDefaults.standard.stringArray(forKey: "voiceSolved") ?? [])
    private var recorder: AVAudioRecorder?
    private var file: URL?
    private var timer: Timer?
    private var task: Task<Void, Never>?
    private var heardSignal = false
    private var seen: Set<String> = Set(UserDefaults.standard.stringArray(forKey: "voiceSeen") ?? [])
    private let service: LocalService

    init(service: LocalService) {
        self.service = service
        super.init()
        do {
            let url = Bundle.main.resourceURL!.appendingPathComponent("voice-tasks.json")
            tasks = try JSONDecoder().decode([VoiceTask].self, from: Data(contentsOf: url))
            if let draft = UserDefaults.standard.dictionary(forKey: "voiceDraft") as? [String: String],
               let task = tasks.first(where: { $0.id == draft["taskID"] }) {
                level = task.level; current = task; seen.insert(task.id)
                category = draft["category"] ?? "Все темы"
                if category != "Все темы" && !categories.contains(category) { category = "Все темы" }
                transcript = draft["transcript"] ?? ""
                if draft["reviewed"] == "true", !transcript.isEmpty {
                    review = TranslationReview.assess(transcript, task: task)
                }
            } else {
                next()
            }
        } catch { self.error = "Не удалось открыть задания: " + error.localizedDescription }
    }

    var busy: Bool { recording || processing || requestingPermission }
    var categories: [String] {
        Array(Set(tasks.filter { $0.level == level }.map { $0.category ?? "Грамматика" }))
            .sorted { $0.localizedStandardCompare($1) == .orderedAscending }
    }
    var available: [VoiceTask] {
        tasks.filter { $0.level == level && (category == "Все темы" || ($0.category ?? "Грамматика") == category) }
    }
    func changeFilter() {
        if category != "Все темы" && !categories.contains(category) { category = "Все темы"; return }
        next()
    }

    func next() {
        guard !busy else { return }
        let options = available.filter { !seen.contains($0.id) }
        if options.isEmpty { seen.subtract(available.map(\.id)) }
        current = (options.isEmpty ? available : options).randomElement()
        if let current { seen.insert(current.id) }
        UserDefaults.standard.set(Array(seen), forKey: "voiceSeen")
        transcript = ""; review = nil; error = nil
    }

    func startRecording() {
        guard !busy else { return }
        requestingPermission = true
        error = nil
        AVCaptureDevice.requestAccess(for: .audio) { granted in
            Task { @MainActor in
                guard self.requestingPermission else { return }
                self.requestingPermission = false
                guard granted else {
                    self.error = "Доступ к микрофону закрыт. Разрешите его для Lingua FM в Системных настройках → Конфиденциальность и безопасность → Микрофон."
                    return
                }
                self.beginRecording()
            }
        }
    }

    private func beginRecording() {
        do {
            let url = FileManager.default.temporaryDirectory.appendingPathComponent("LinguaFM-recording-" + UUID().uuidString + ".wav")
            file = url
            let settings: [String: Any] = [AVFormatIDKey: kAudioFormatLinearPCM,
                AVSampleRateKey: 16000, AVNumberOfChannelsKey: 1, AVLinearPCMBitDepthKey: 16,
                AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false]
            let recorder = try AVAudioRecorder(url: url, settings: settings)
            recorder.delegate = self
            recorder.isMeteringEnabled = true
            heardSignal = false
            guard recorder.record(forDuration: 45) else { throw TranscriptionError("Микрофон не начал запись.") }
            self.recorder = recorder
            recording = true; transcript = ""; review = nil; seconds = 0
            timer = Timer.scheduledTimer(withTimeInterval: 0.1, repeats: true) { [weak self] _ in
                Task { @MainActor in
                    guard let self else { return }
                    self.seconds = Int(self.recorder?.currentTime ?? 0)
                    self.recorder?.updateMeters()
                    if let peak = self.recorder?.peakPower(forChannel: 0), peak > -45 {
                        self.heardSignal = true
                    }
                }
            }
        } catch { self.error = error.localizedDescription; discardFile() }
    }

    func stopRecording() {
        guard recording else { return }
        recorder?.updateMeters()
        if let peak = recorder?.peakPower(forChannel: 0), peak > -45 { heardSignal = true }
        recorder?.stop()
        // The delegate starts transcription after the WAV header has been finalised.
    }

    nonisolated func audioRecorderDidFinishRecording(_ recorder: AVAudioRecorder, successfully flag: Bool) {
        Task { @MainActor in
            guard self.recording else { return }
            self.recording = false; self.timer?.invalidate(); self.timer = nil; self.recorder = nil
            guard flag, let file = self.file else { self.error = "Запись прервалась. Попробуйте ещё раз."; self.discardFile(); return }
            guard self.heardSignal else {
                self.error = "В записи почти не слышно голоса. Проверьте микрофон и попробуйте ещё раз."
                self.discardFile(); return
            }
            self.transcribe(file)
        }
    }

    private func transcribe(_ file: URL) {
        processing = true
        task = Task {
            defer { processing = false; discardFile() }
            do {
                var request = URLRequest(url: service.baseURL.appendingPathComponent("api/transcribe"))
                request.httpMethod = "POST"
                request.timeoutInterval = 180
                request.setValue("Bearer " + service.token, forHTTPHeaderField: "Authorization")
                request.setValue("audio/wav", forHTTPHeaderField: "Content-Type")
                request.httpBody = try Data(contentsOf: file)
                let (data, response) = try await URLSession.shared.data(for: request)
                guard (response as? HTTPURLResponse)?.statusCode == 200 else {
                    throw TranscriptionError(String(decoding: data, as: UTF8.self))
                }
                let result = try JSONDecoder().decode(TranscriptionResult.self, from: data)
                if !Task.isCancelled { transcript = result.text }
            } catch {
                if !Task.isCancelled { self.error = error.localizedDescription }
            }
        }
    }

    func assess() {
        guard let current, !busy, !transcript.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
        review = TranslationReview.assess(transcript, task: current)
        if review?.matched == true { remember() }
    }
    func remember() {
        if let current { solved.insert(current.id) }
        UserDefaults.standard.set(Array(solved), forKey: "voiceSolved")
    }
    func shutdown() {
        if let current {
            UserDefaults.standard.set(["taskID": current.id, "transcript": transcript,
                                       "category": category, "reviewed": review == nil ? "false" : "true"], forKey: "voiceDraft")
        }
        timer?.invalidate(); timer = nil
        recording = false; requestingPermission = false
        recorder?.stop(); recorder = nil
        task?.cancel()
        service.cancelRecognition()
        discardFile()
    }
    private func discardFile() {
        if let file { try? FileManager.default.removeItem(at: file) }
        file = nil
    }
}
private struct TranscriptionResult: Decodable { let text: String }
