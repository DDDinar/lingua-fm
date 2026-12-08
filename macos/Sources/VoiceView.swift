import SwiftUI

struct VoiceView: View {
    @ObservedObject var model: VoiceModel
    @FocusState private var transcriptFocused: Bool

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                HStack(alignment: .firstTextBaseline) {
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Скажите по-английски").font(.largeTitle.bold())
                        Text("Прочитайте задание и переведите его голосом.")
                            .foregroundStyle(.secondary)
                    }
                    Spacer()
                    HStack {
                        Text("Уровень").foregroundStyle(.secondary)
                        Picker("Уровень", selection: $model.level) {
                            ForEach(["A1", "A2", "B1", "B2", "C1", "C2"], id: \.self) { Text($0) }
                        }
                        .labelsHidden().pickerStyle(.menu).frame(width: 85).disabled(model.busy)
                    }
                }

                HStack {
                    Picker("Тема", selection: $model.category) {
                        Text("Все темы").tag("Все темы")
                        ForEach(model.categories, id: \.self) { Text($0).tag($0) }
                    }
                    .pickerStyle(.menu).frame(maxWidth: 380).disabled(model.busy)
                    Spacer()
                    Text("В подборке: \(model.available.count)")
                        .font(.callout).foregroundStyle(.secondary)
                }

                if let task = model.current {
                    VStack(alignment: .leading, spacing: 22) {
                        Label(task.topic, systemImage: "text.bubble")
                            .font(.subheadline.weight(.medium)).foregroundStyle(.secondary)
                        Text(task.russian)
                            .font(.system(size: 32, weight: .medium, design: .serif))
                            .textSelection(.enabled).frame(maxWidth: .infinity, alignment: .leading)
                        Divider()
                        HStack(spacing: 10) {
                            Image(systemName: model.recording ? "waveform" : "mic")
                                .symbolEffect(.variableColor, isActive: model.recording)
                                .foregroundStyle(model.recording ? .red : .secondary)
                            Text(statusText).font(.callout).foregroundStyle(.secondary)
                            Spacer()
                            Text("До 45 секунд").font(.caption).foregroundStyle(.tertiary)
                        }
                    }
                    .padding(28)
                    .background(.quaternary.opacity(0.45), in: RoundedRectangle(cornerRadius: 24))

                    GlassEffectContainer(spacing: 16) {
                        HStack(spacing: 16) {
                            Button {
                                if model.recording { model.stopRecording() } else { model.startRecording() }
                            } label: {
                                Label(model.recording ? "Закончить запись" : "Записать перевод",
                                      systemImage: model.recording ? "stop.fill" : "mic.fill")
                                    .padding(.horizontal, 12).padding(.vertical, 7)
                            }
                            .buttonStyle(.glassProminent)
                            .disabled(model.processing || model.requestingPermission)
                            .keyboardShortcut("r", modifiers: [.command, .shift])

                            if model.processing { ProgressView().controlSize(.small) }
                            Spacer()
                            Button("Другое задание", systemImage: "shuffle") { model.next() }
                                .buttonStyle(.glass).disabled(model.busy)
                        }
                    }

                    if let error = model.error {
                        Label(error, systemImage: "exclamationmark.triangle")
                            .foregroundStyle(.orange).textSelection(.enabled)
                    }

                    if !model.transcript.isEmpty {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("Ваш перевод").font(.title2.bold())
                            Text("Whisper услышала этот текст. При необходимости исправьте расшифровку перед разбором.")
                                .foregroundStyle(.secondary)
                            TextEditor(text: $model.transcript)
                                .font(.title3).scrollContentBackground(.hidden)
                                .frame(minHeight: 100).padding(12)
                                .background(.quaternary, in: RoundedRectangle(cornerRadius: 16))
                                .focused($transcriptFocused).disabled(model.busy)
                                .onChange(of: model.transcript) { model.review = nil }
                                .accessibilityLabel("Распознанный английский перевод")
                            Button("Разобрать перевод", systemImage: "text.magnifyingglass") { model.assess() }
                                .buttonStyle(.glassProminent)
                                .disabled(model.busy || model.transcript.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                        }
                    }

                    if let review = model.review {
                        reviewView(review, task: task)
                    }
                }
                HStack {
                    Label("Whisper · на этом Mac", systemImage: "desktopcomputer")
                    Spacer()
                    Text("Закреплено \(model.solved.count) из \(model.tasks.count) заданий")
                }
                .font(.caption).foregroundStyle(.secondary)
            }
            .padding(36).frame(maxWidth: 960).frame(maxWidth: .infinity)
        }
        .onChange(of: [model.level, model.category]) { model.changeFilter() }
        .background(Color(nsColor: .windowBackgroundColor))
    }

    private var statusText: String {
        if model.recording { return "Идёт запись · \(model.seconds) с" }
        if model.processing { return "Whisper распознаёт английскую речь…" }
        if model.requestingPermission { return "Ожидаем доступ к микрофону…" }
        return "Запись начнётся по кнопке"
    }

    private func reviewView(_ review: TranslationReview, task: VoiceTask) -> some View {
        VStack(alignment: .leading, spacing: 18) {
            Label(review.matched ? "Совпадает с учебным переводом" : "Сравните с учебным переводом",
                  systemImage: review.matched ? "checkmark.circle.fill" : "text.alignleft")
                .font(.title2.bold()).foregroundStyle(review.matched ? .green : .primary)
            Text(review.reference).font(.title3.weight(.medium)).textSelection(.enabled)
            if !review.matched {
                Text("Различия показывают, что стоит проверить. Другой перевод тоже может быть верным.")
                    .foregroundStyle(.secondary)
                Grid(alignment: .leading, horizontalSpacing: 28, verticalSpacing: 10) {
                    GridRow {
                        Text("В расшифровке").font(.caption.bold()).foregroundStyle(.secondary)
                        Text("В образце").font(.caption.bold()).foregroundStyle(.secondary)
                    }
                    ForEach(review.changes) { change in
                        GridRow {
                            Text(change.actual.isEmpty ? "Пропущено" : change.actual)
                                .foregroundStyle(.orange).textSelection(.enabled)
                            Text(change.expected.isEmpty ? "Лишнее относительно образца" : change.expected)
                                .foregroundStyle(.green).textSelection(.enabled)
                        }
                    }
                }.padding(16).background(.quaternary, in: RoundedRectangle(cornerRadius: 16))
            }
            ForEach(review.notes, id: \.self) { note in
                Label(note, systemImage: "lightbulb").foregroundStyle(.orange)
            }
            Text("Почему так").font(.headline)
            Text(task.explanation).foregroundStyle(.secondary).textSelection(.enabled)
            HStack {
                Button("Следующее задание", systemImage: "play.fill") { model.next() }
                    .buttonStyle(.glassProminent)
                if !review.matched {
                    Button("Мой вариант тоже верен") { model.remember(); model.next() }.buttonStyle(.glass)
                }
            }
        }
        .padding(24)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(.quaternary.opacity(0.4), in: RoundedRectangle(cornerRadius: 24))
    }
}
