import SwiftUI
import WebKit
import AppKit

enum Destination: String, CaseIterable, Identifiable {
    case voice, home, lessons, games, culture, cards, tests, exams, trophies, progress
    var id: String { rawValue }
    var title: String {
        switch self {
        case .voice: return "Перевод голосом"
        case .home: return "Мой маршрут"
        case .lessons: return "Уроки"
        case .games: return "Игротека"
        case .culture: return "Культура"
        case .cards: return "Карточки"
        case .tests: return "Тесты"
        case .exams: return "Экзамены"
        case .trophies: return "Трофеи"
        case .progress: return "Мой прогресс"
        }
    }
    var symbol: String {
        switch self {
        case .voice: return "waveform"
        case .home: return "point.topleft.down.to.point.bottomright.curvepath"
        case .lessons: return "book"
        case .games: return "gamecontroller"
        case .culture: return "film"
        case .cards: return "rectangle.on.rectangle"
        case .tests: return "checklist"
        case .exams: return "graduationcap"
        case .trophies: return "trophy"
        case .progress: return "chart.bar"
        }
    }
}

@MainActor
final class AppModel: ObservableObject {
    @Published var destination: Destination? = .voice
    @Published var ready = false
    @Published var error: String?
    let service: LocalService
    let voice: VoiceModel
    let browser: CourseBrowser

    init() {
        let service = LocalService(resources: Bundle.main.resourceURL!)
        self.service = service
        self.voice = VoiceModel(service: service)
        self.browser = CourseBrowser(baseURL: service.baseURL)
        do {
            try service.start { [weak self] failure in
                self?.error = failure
                self?.ready = failure == nil
            }
        } catch { self.error = error.localizedDescription }
    }
    func shutdown() { voice.shutdown(); service.stop() }
}

final class AppDelegate: NSObject, NSApplicationDelegate {
    var model: AppModel?
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
    func applicationWillTerminate(_ notification: Notification) {
        MainActor.assumeIsolated { model?.shutdown() }
    }
}

@main
struct LinguaFMApp: App {
    @NSApplicationDelegateAdaptor(AppDelegate.self) private var delegate
    @StateObject private var model = AppModel()
    var body: some Scene {
        WindowGroup("Lingua FM", id: "main") {
            MainView(model: model)
                .onAppear { delegate.model = model }
                .tint(.orange)
                .frame(minWidth: 860, minHeight: 640)
        }
        .defaultSize(width: 1180, height: 820)
        .commands {
            CommandGroup(replacing: .newItem) {}
            CommandMenu("Обучение") {
                Button("Перевод голосом") { model.destination = .voice }.keyboardShortcut("1")
                Button("Уроки") { model.destination = .lessons }.keyboardShortcut("2")
                Button("Карточки") { model.destination = .cards }.keyboardShortcut("3")
            }
        }
        Settings {
            VStack(alignment: .leading, spacing: 16) {
                Text("Распознавание на Mac").font(.title2.bold())
                LabeledContent("Модель", value: "Whisper small.en Q8_0")
                LabeledContent("Язык записи", value: "Английский")
                Text("Модель встроена в приложение. Локальный сервис запускается при открытии Lingua FM и завершается вместе с ним. Записи удаляются после распознавания.")
                    .foregroundStyle(.secondary)
                Text("Разбор сопоставляет текст с учебным образцом и проверяет отдельные типичные ошибки. Если вы выбрали другую корректную формулировку, сравните смысл и отметьте её самостоятельно.")
                    .foregroundStyle(.secondary)
                Button("Доступ к микрофону в настройках macOS") {
                    NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone")!)
                }
            }.padding(28).frame(width: 480)
        }
    }
}

struct MainView: View {
    @ObservedObject var model: AppModel
    var body: some View {
        NavigationSplitView {
            List(selection: $model.destination) {
                Section {
                    Label("Перевод голосом", systemImage: Destination.voice.symbol).tag(Destination.voice)
                }
                Section("Курс английского") {
                    ForEach(Destination.allCases.filter { $0 != .voice }) { item in
                        Label(item.title, systemImage: item.symbol).tag(item)
                    }
                }
            }
            .listStyle(.sidebar)
            .safeAreaInset(edge: .bottom, spacing: 0) {
                CompanionDock(voice: model.voice, browser: model.browser, isVoice: model.destination == .voice)
            }
            .navigationTitle("Lingua FM")
            .navigationSplitViewColumnWidth(min: 205, ideal: 235, max: 290)
        } detail: {
            Group {
                if let error = model.error {
                    ContentUnavailableView("Не удалось запустить сервис", systemImage: "network.slash",
                                           description: Text(error + "\nПроверьте, не открыта ли другая копия Lingua FM."))
                } else if !model.ready {
                    ProgressView("Запускаем учебную студию…")
                } else if model.destination == .voice {
                    VoiceView(model: model.voice)
                } else {
                    CourseView(browser: model.browser, destination: model.destination ?? .home)
                }
            }
            .onChange(of: model.destination) {
                if model.destination != .voice { model.voice.shutdown() }
            }
            .navigationTitle(model.destination?.title ?? "Lingua FM")
            .toolbar {
                ToolbarItem(placement: .automatic) {
                    if model.destination != .voice {
                        Button { model.browser.webView.goBack() } label: { Label("Назад", systemImage: "chevron.left") }
                            .help("Назад по учебному маршруту")
                    }
                }
                ToolbarItem(placement: .automatic) {
                    SettingsLink { Label("Настройки", systemImage: "gearshape") }
                }
            }
        }
    }
}

@MainActor
final class CourseBrowser: NSObject, ObservableObject, WKNavigationDelegate {
    @Published var companionMood: DogMood = .thinking
    let webView: WKWebView
    let baseURL: URL
    var lastDestination: Destination?
    init(baseURL: URL) {
        self.baseURL = baseURL
        let config = WKWebViewConfiguration()
        let script = """
        const style = document.createElement('link');
        style.rel = 'stylesheet'; style.href = '/native-course.css';
        document.head.appendChild(style);
        """
        config.userContentController.addUserScript(WKUserScript(source: script, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
        if let url = Bundle.main.url(forResource: "course-companion", withExtension: "js"),
           let companionScript = try? String(contentsOf: url, encoding: .utf8) {
            config.userContentController.addUserScript(WKUserScript(source: companionScript, injectionTime: .atDocumentEnd, forMainFrameOnly: true))
        }
        webView = WKWebView(frame: .zero, configuration: config)
        super.init()
        config.userContentController.add(CompanionMessageHandler(owner: self), name: "companion")
        webView.navigationDelegate = self
        webView.setValue(false, forKey: "drawsBackground")
    }
    func navigate(_ destination: Destination) {
        guard destination != lastDestination else { return }
        lastDestination = destination
        companionMood = .thinking
        if webView.url == nil {
            webView.load(URLRequest(url: URL(string: "/#" + destination.rawValue, relativeTo: baseURL)!))
        } else {
            webView.evaluateJavaScript("location.hash = '\(destination.rawValue)'")
        }
    }
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else { decisionHandler(.cancel); return }
        if url.host == "127.0.0.1" && url.port == Int(18743) { decisionHandler(.allow) }
        else {
            if ["https", "http"].contains(url.scheme ?? "") { NSWorkspace.shared.open(url) }
            decisionHandler(.cancel)
        }
    }
}
struct CourseView: NSViewRepresentable {
    let browser: CourseBrowser
    let destination: Destination
    func makeNSView(context: Context) -> WKWebView { browser.navigate(destination); return browser.webView }
    func updateNSView(_ view: WKWebView, context: Context) { browser.navigate(destination) }
}

// WKUserContentController retains its handler; the proxy must not retain the browser.
@MainActor
private final class CompanionMessageHandler: NSObject, WKScriptMessageHandler {
    weak var owner: CourseBrowser?
    init(owner: CourseBrowser) { self.owner = owner }
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame,
              let origin = message.frameInfo.request.url,
              origin.scheme == "http", origin.host == "127.0.0.1", origin.port == 18743,
              let value = message.body as? String, let mood = DogMood(rawValue: value) else { return }
        owner?.companionMood = mood
    }
}
