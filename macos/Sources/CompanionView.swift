import SwiftUI
import AppKit

enum DogMood: String, CaseIterable {
    case thinking, happy, supportive
    var title: String {
        switch self {
        case .thinking: return "Думаем вместе"
        case .happy: return "Получилось!"
        case .supportive: return "Я рядом"
        }
    }
    var portrait: NSImage? {
        guard let url = Bundle.main.resourceURL?.appendingPathComponent("Companion/\(rawValue).png") else { return nil }
        return NSImage(contentsOf: url)
    }
}

struct CompanionDock: View {
    @ObservedObject var voice: VoiceModel
    @ObservedObject var browser: CourseBrowser
    let isVoice: Bool
    private var mood: DogMood {
        guard isVoice else { return browser.companionMood }
        guard !voice.busy, let review = voice.review else { return .thinking }
        return review.matched ? .happy : .supportive
    }
    private var caption: String {
        switch mood {
        case .thinking: return "Не спеши, у тебя получится"
        case .happy: return "Отличная работа"
        case .supportive: return isVoice ? "Давай сверим с образцом" : "На ошибках учатся"
        }
    }
    var body: some View {
        VStack(spacing: 3) {
            DogPortrait(mood: mood).id(mood)
            Text(mood.title).font(.callout.weight(.semibold))
            Text(caption).font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity)
        .padding(.horizontal, 12).padding(.bottom, 14).padding(.top, 6)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Пёс: \(mood.title). \(caption)")
    }
}

private struct DogPortrait: View {
    let mood: DogMood
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var moving = false
    var body: some View {
        Group {
            if let portrait = mood.portrait {
                Image(nsImage: portrait).resizable().scaledToFit()
            }
        }
        .frame(width: 132, height: 132)
        .rotationEffect(.degrees(moving ? (mood == .happy ? 3 : -1.5) : 0), anchor: .bottom)
        .offset(y: moving ? (mood == .happy ? -7 : -2) : 0)
        .animation(reduceMotion ? nil : .easeInOut(duration: mood == .happy ? 0.7 : 2.4).repeatForever(autoreverses: true), value: moving)
        .onAppear { moving = !reduceMotion }
        .onChange(of: reduceMotion) { moving = !reduceMotion }
        .accessibilityHidden(true)
    }
}
