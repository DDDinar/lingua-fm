import Foundation

struct VoiceTask: Codable, Identifiable {
    let id: String
    let lesson: String
    let topic: String
    let category: String?
    let level: String
    let russian: String
    let answers: [String]
    let explanation: String
}

struct WordChange: Identifiable {
    let id = UUID()
    let expected: String
    let actual: String
}

struct TranslationReview {
    let matched: Bool
    let reference: String
    let changes: [WordChange]
    let notes: [String]

    static func tokens(_ text: String) -> [String] {
        var value = text.lowercased().replacingOccurrences(of: "’", with: "'")
        let subjects = "(i|you|we|they|he|she|it)"
        value = value.replacingOccurrences(of: "\\b" + subjects + "'d (?=have\\b)", with: "$1 would ", options: .regularExpression)
        value = value.replacingOccurrences(of: "\\b" + subjects + "'d (?=(asked|known|seen|gone|left|read|heard|told|worked|had|been|bought|finished)\\b)",
                                          with: "$1 had ", options: .regularExpression)
        value = value.replacingOccurrences(of: "\\b" + subjects + "'d\\b", with: "$1 would", options: .regularExpression)
        value = value.replacingOccurrences(of: "\\b(he|she|it)'s (?=(been|got|finished|written|left|seen|gone|had|bought|worked)\\b)",
                                          with: "$1 has ", options: .regularExpression)
        let contractions = ["i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
            "he's": "he is", "she's": "she is", "it's": "it is", "isn't": "is not", "aren't": "are not",
            "wasn't": "was not", "weren't": "were not", "don't": "do not", "doesn't": "does not",
            "didn't": "did not", "can't": "cannot", "couldn't": "could not", "won't": "will not",
            "wouldn't": "would not", "shouldn't": "should not", "haven't": "have not", "hasn't": "has not",
            "hadn't": "had not", "i've": "i have", "we've": "we have", "you've": "you have",
            "they've": "they have", "i'll": "i will", "we'll": "we will", "you'll": "you will",
            "they'll": "they will", "let's": "let us", "that's": "that is", "there's": "there is"]
        for (short, full) in contractions {
            value = value.replacingOccurrences(of: "\\b" + NSRegularExpression.escapedPattern(for: short) + "\\b",
                                              with: full, options: .regularExpression)
        }
        let equivalents = ["colour": "color", "colours": "colors", "favourite": "favorite",
            "centre": "center", "realise": "realize", "neighbour": "neighbor",
            "travelling": "traveling", "cancelled": "canceled"]
        return value.split(whereSeparator: { !$0.isLetter && !$0.isNumber && $0 != "'" })
            .map { equivalents[String($0)] ?? String($0) }
    }

    private static func difference(_ expected: [String], _ actual: [String]) -> [WordChange] {
        let n = expected.count, m = actual.count
        var distance = Array(repeating: Array(repeating: 0, count: m + 1), count: n + 1)
        for i in 0...n { distance[i][0] = i }
        for j in 0...m { distance[0][j] = j }
        if n > 0 && m > 0 {
            for i in 1...n {
                for j in 1...m {
                    distance[i][j] = min(distance[i - 1][j] + 1, distance[i][j - 1] + 1,
                        distance[i - 1][j - 1] + (expected[i - 1] == actual[j - 1] ? 0 : 1))
                }
            }
        }
        var changes: [WordChange] = [], i = n, j = m
        while i > 0 || j > 0 {
            if i > 0 && j > 0 && expected[i - 1] == actual[j - 1] { i -= 1; j -= 1 }
            else if i > 0 && j > 0 && distance[i][j] == distance[i - 1][j - 1] + 1 {
                changes.append(WordChange(expected: expected[i - 1], actual: actual[j - 1])); i -= 1; j -= 1
            } else if i > 0 && distance[i][j] == distance[i - 1][j] + 1 {
                changes.append(WordChange(expected: expected[i - 1], actual: "")); i -= 1
            } else {
                changes.append(WordChange(expected: "", actual: actual[j - 1])); j -= 1
            }
        }
        return changes.reversed()
    }

    static func assess(_ text: String, task: VoiceTask) -> TranslationReview {
        let actual = tokens(String(text.prefix(3000)))
        let reference = task.answers.min {
            difference(tokens($0), actual).count < difference(tokens($1), actual).count
        } ?? ""
        let changes = difference(tokens(reference), actual)
        let checks = [
            ("\\b(i|you|we|they) has\\b", "С I, you, we и they используется have. Has согласуется с he, she, it."),
            ("\\b(he|she|it) (go|work|need|want)\\b", "В Present Simple при he, she, it проверьте окончание -s: goes, works, needs, wants."),
            ("\\b(can|could|must|should) to\\b", "После can, could, must и should используйте начальную форму глагола без to."),
            ("\\bdid (went|saw|bought|came|took)\\b", "Did уже выражает прошедшее время. После него нужна начальная форма: go, see, buy, come, take."),
            ("\\b(more better|more easier)\\b", "Better и easier уже сравнительные формы. Дополнительное more здесь избыточно."),
            ("\\b(an information|an advice|many money)\\b", "Information, advice и money в этих значениях неисчисляемы. Проверьте a piece of information/advice и much money.")
        ]
        let normalized = actual.joined(separator: " ")
        let notes = checks.compactMap { pattern, note in
            normalized.range(of: pattern, options: .regularExpression) == nil ? nil : note
        }
        return TranslationReview(matched: changes.isEmpty, reference: reference, changes: changes, notes: notes)
    }
}
