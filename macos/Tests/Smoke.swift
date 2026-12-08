import Foundation

@main
struct Smoke {
    static func main() async throws {
        let resources = URL(fileURLWithPath: CommandLine.arguments[1])
        let tasks = try JSONDecoder().decode([VoiceTask].self, from: Data(contentsOf: resources.appendingPathComponent("voice-tasks.json")))
        precondition(tasks.count == 5000)
        for task in tasks {
            for answer in task.answers {
                precondition(TranslationReview.assess(answer, task: task).matched, task.id)
            }
        }
        let sample = VoiceTask(id: "smoke", lesson: "be", topic: "be", category: "Грамматика", level: "A1",
            russian: "Я не готов.", answers: ["I am not ready."], explanation: "I am")
        precondition(TranslationReview.assess("I'm not ready!", task: sample).matched)
        precondition(!TranslationReview.assess("I ready", task: sample).matched)
        precondition(TranslationReview.assess("I ready", task: sample).changes.count == 2)
        precondition(!TranslationReview.assess("I has ready", task: sample).notes.isEmpty)
        precondition(TranslationReview.tokens("If you’d asked, I’d have stayed.") ==
                     TranslationReview.tokens("If you had asked, I would have stayed."))
        precondition(TranslationReview.tokens("He’s written it.") == TranslationReview.tokens("He has written it."))
        let service = LocalService(resources: resources)
        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            do {
                try service.start { error in
                    if let error { continuation.resume(throwing: TranscriptionError(error)) }
                    else { continuation.resume() }
                }
            } catch { continuation.resume(throwing: error) }
        }
        defer { service.stop() }
        let (html, response) = try await URLSession.shared.data(from: service.baseURL)
        precondition((response as? HTTPURLResponse)?.statusCode == 200)
        precondition(String(decoding: html, as: UTF8.self).contains("Lingua FM"))
        var denied = URLRequest(url: service.baseURL.appendingPathComponent("api/transcribe"))
        denied.httpMethod = "POST"
        denied.httpBody = Data("invalid".utf8)
        let (_, forbidden) = try await URLSession.shared.data(for: denied)
        precondition((forbidden as? HTTPURLResponse)?.statusCode == 403)
        if CommandLine.arguments.count > 2 {
            var request = denied
            request.setValue("Bearer " + service.token, forHTTPHeaderField: "Authorization")
            request.timeoutInterval = 180
            request.httpBody = try Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[2]))
            let (data, result) = try await URLSession.shared.data(for: request)
            precondition((result as? HTTPURLResponse)?.statusCode == 200, String(decoding: data, as: UTF8.self))
            print("Whisper result:", String(decoding: data, as: UTF8.self))
        }
        print("PASS \(tasks.count) references, contractions, word alignment, grammar hints, HTTP content and API authentication.")
    }
}
