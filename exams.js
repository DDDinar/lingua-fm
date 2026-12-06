import { studyText } from "./ui.js";
import { ielts } from "./exam-data/ielts.js";
import { b2 } from "./exam-data/b2.js";
import { rawBand, estimateWriting, estimateSpeaking } from "./exam-data/bands.js";

export const exams = [ielts, b2];
const escape = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch],
  );
const fold = (value) =>
  String(value ?? "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[’‘]/g, "'")
    .replace(/[.!?,;]+$/, "")
    .replace(/\s+/g, " ")
    .trim();
const wordCount = (value) =>
  (String(value || "").match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) || []).length;

export function gradeExamAnswer(question, answer) {
  const submitted = fold(answer);
  if (!submitted) return 0;
  if (question.keys.some((key) => fold(key) === submitted)) return question.marks;
  const chunks = question.chunks;
  if (
    chunks &&
    wordCount(submitted) >= 2 &&
    wordCount(submitted) <= 5 &&
    submitted.split(" ").includes(chunks.keyword)
  ) {
    if (chunks.parts.some((pattern) => new RegExp(pattern).test(submitted))) return 1;
  }
  return 0;
}

const btn = (act, label, cls = "", attrs = "") =>
  '<button class="exam-btn ' +
  cls +
  '" type="button" data-exam-act="' +
  act +
  '" ' +
  attrs +
  ">" +
  escape(label) +
  "</button>";
const paragraphs = (value = "") =>
  value
    .split(/\n+/)
    .filter(Boolean)
    .map((p) => '<p lang="en">' + escape(p) + "</p>")
    .join("");
const keyOf = (section, group, q = "response") => section + "." + group + "." + q;
const blank = () => ({
  attemptId:
    globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + "-" + Math.random().toString(36).slice(2),
  page: "intro",
  section: 0,
  group: 0,
  untimed: false,
  deadline: 0,
  answers: {},
  choices: {},
  ratings: {},
  bands: {},
  spoken: {},
  expired: {},
  notified: false,
});
const maximum = (section) =>
  section.groups.reduce((n, g) => n + (g.qs || []).reduce((n, q) => n + q.marks, 0), 0);

// V1 stored answer and rubric-checklist keys by section number. Keep the
// original draft intact and translate only the three retained components.
export function migrateExamDraft(exam, old) {
  if (!old || (old.page === "finished" && old.notified)) return null;
  const previous = exam.id === "ielts-academic" ? ["listening","reading","writing","speaking"]
    : ["reading","writing","listening","speaking"];
  if (!Number.isInteger(old.section) || !previous[old.section]) return null;
  const newIndex = i => exam.sections.findIndex(s => s.id === previous[i]);
  const saved = { ...old, section: newIndex(old.section) };
  for (const field of ["answers", "choices", "ratings", "spoken"]) {
    saved[field] = {};
    for (const [key, value] of Object.entries(old[field] || {})) {
      const match = /^(\d+)(\..+)$/.exec(key);
      if (match && newIndex(match[1]) >= 0) saved[field][newIndex(match[1]) + match[2]] = value;
    }
  }
  if (saved.section < 0) {
    saved.section = newIndex(old.section + 1);
    saved.group = 0;
    saved.deadline = 0;
    saved.page = old.page === "intro" ? "intro" : "ready";
  }
  delete saved.aids;
  delete saved.listens;
  return saved;
}
export function mountExam(root, id, { onFinish, onExit } = {}) {
  const exam = exams.find((e) => e.id === id);
  if (!exam) throw new RangeError("Неизвестный экзамен");
  const storageKey = "lingua-fm.exam.v2." + id;
  let state = blank(),
    closed = false,
    didWarn = false,
    clock = null;
  let recording = null,
    micRequest = 0;
  const recordings = new Map();

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null") ??
      migrateExamDraft(exam, JSON.parse(localStorage.getItem("lingua-fm.exam.v1." + id) || "null"));
    if (
      saved &&
      ["intro", "ready", "work", "confirm", "review", "finished"].includes(saved.page) &&
      Number.isInteger(saved.section) &&
      exam.sections[saved.section] &&
      Number.isInteger(saved.group) &&
      exam.sections[saved.section].groups[saved.group]
    ) {
      state = { ...blank(), ...saved };
      for (const field of [
        "answers",
        "choices",
        "ratings",
        "bands",
        "spoken",
        "expired",
      ]) {
        if (!state[field] || typeof state[field] !== "object" || Array.isArray(state[field]))
          state[field] = {};
      }
    }
  } catch {
    /* Start in memory if a saved draft cannot be read. */
  }

  const section = () => exam.sections[state.section];
  const group = () => section().groups[state.group];
  const groupKey = () => keyOf(state.section, state.group);
  const selectedTask = (g, si, gi) => g.choices?.[Number(state.choices[keyOf(si, gi)] || 0)] || g;
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      if (!didWarn) {
        didWarn = true;
        notice("Браузер не смог сохранить черновик. До закрытия страницы он останется в этой вкладке.");
      }
    }
  }
  function notice(message) {
    const el = root.querySelector("[data-exam-notice]");
    if (el) el.textContent = message;
  }
  function stopRecord() {
    micRequest++;
    const active = recording;
    if (!active) return;
    recording = null;
    if (active.rec.state !== "inactive") {
      try {
        active.rec.stop();
      } catch {}
    }
    for (const track of active.stream.getTracks()) track.stop();
  }
  function stopMedia() {
    stopRecord();
    root.querySelectorAll("audio").forEach((audio) => audio.pause());
  }
  function releaseRecordings() {
    for (const url of recordings.values()) URL.revokeObjectURL(url);
    recordings.clear();
  }

  function showRecorder() {
    const target = root.querySelector("[data-exam-recorder]");
    if (!target) return;
    const k = groupKey(),
      url = recordings.get(k);
    const capable = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
    target.innerHTML =
      (capable
        ? btn(
            "record",
            recording?.k === k ? "Завершить запись" : url ? "Записать заново" : "Записать свой ответ",
            "exam-soft",
          )
        : "<p>Запись недоступна в этом браузере. Ответьте вслух и отметьте выполнение.</p>") +
      (url ? '<audio aria-label="Ваш устный ответ" controls src="' + escape(url) + '"></audio>' : "");
  }
  async function toggleRecord() {
    if (recording) {
      stopRecord();
      showRecorder();
      return;
    }
    const k = groupKey(),
      token = ++micRequest;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (closed || token !== micRequest || state.page !== "work" || k !== groupKey()) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const rec = new MediaRecorder(stream),
        chunks = [];
      rec.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recording?.rec === rec) recording = null;
        if (closed || !chunks.length) return;
        const old = recordings.get(k);
        if (old) URL.revokeObjectURL(old);
        recordings.set(k, URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || chunks[0].type })));
        state.spoken[k] = true;
        save();
        if (k === groupKey()) {
          showRecorder();
          const done = root.querySelector("[data-exam-spoken]");
          if (done) done.checked = true;
        }
      };
      rec.onerror = () => {
        stopRecord();
        showRecorder();
        notice("Запись прервалась. Можно ответить вслух без микрофона.");
      };
      recording = { k, rec, stream };
      rec.start(250);
      showRecorder();
      notice("Идёт запись вашего ответа.");
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      if (!closed && token === micRequest) {
        recording = null;
        showRecorder();
        notice("Микрофон недоступен. Ответьте вслух и отметьте выполнение.");
      }
    }
  }

  function analyse(si) {
    const s = exam.sections[si];
    let earned = 0,
      answered = 0,
      count = 0;
    s.groups.forEach((g, gi) => {
      if (s.kind === "objective")
        g.qs.forEach((q, qi) => {
          const value = state.answers[keyOf(si, gi, qi)] || "";
          earned += gradeExamAnswer(q, value);
          answered += Number(!!value.trim());
          count++;
        });
      else {
        const k = keyOf(si, gi);
        count++;
        answered += Number(s.kind === "speaking" ? !!state.spoken[k] : !!state.answers[k]?.trim());
      }
    });
    return { id: s.id, title: s.title, earned, max: maximum(s), answered, count, kind: s.kind };
  }
  function rubricBands(prefix) {
    return Array.from({ length: 4 }, (_, i) => {
      const value = state.bands[prefix + "." + i];
      return value !== undefined && value !== "" ? Number(value) : null;
    });
  }
  function bandFor(s) {
    if (s.max) return rawBand(s.id, s.earned, s.answered);
    if (s.kind === "speaking") return estimateSpeaking(rubricBands("speaking"));
    return estimateWriting(rubricBands("writing.0"), rubricBands("writing.1"));
  }
  function bandText(s) {
    const band = bandFor(s);
    if (band !== null) return band.toFixed(1);
    return s.max ? "ниже 2.5" : "ожидает оценок";
  }
  function result() {
    const sections = exam.sections.map((_, si) => analyse(si));
    const earned = sections.reduce((n, s) => n + s.earned, 0),
      max = sections.reduce((n, s) => n + s.max, 0);
    const isIelts = id === "ielts-academic";
    const sectionScores = sections.map((s, si) => {
      if (s.max)
        return {
          title: s.title,
          value: s.earned + "/" + s.max + (isIelts ? " · Band ≈ " + bandText(s) : ""),
        };
      if (isIelts && bandFor(s) !== null) return { title: s.title, value: "По рубрике ≈ " + bandText(s) };
      const rated = Object.entries(state.ratings).filter(
        ([key, value]) => key.startsWith(si + ".") && value,
      ).length;
      return {
        title: s.title,
        value:
          "Задания " +
          s.answered +
          "/" +
          s.count +
          " · критериев отмечено " +
          rated +
          "/" +
          s.count * exam.sections[si].rubric.length,
      };
    });
    let scoreLabel = "Задания с ключом · " + earned + "/" + max;
    if (isIelts) scoreLabel = "Academic Reading · " + earned + "/" + max + " · Band ≈ " + bandText(sections.find(s => s.id === "reading"));
    return {
      id,
      attemptId: state.attemptId,
      title: exam.title + " · три модуля",
      sectionScores,
      scoreLabel,
      percent: Math.round((100 * earned) / max),
      earned,
      max,
      sections,
    };
  }
  function clockLabel() {
    if (state.untimed) return "Без таймера";
    const remaining = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
    return Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0");
  }
  function tick() {
    if (closed || !["work", "confirm"].includes(state.page)) return;
    if (!state.untimed && Date.now() >= state.deadline) {
      submitSection(true);
      return;
    }
    const label = root.querySelector("[data-exam-clock]");
    if (label) label.textContent = clockLabel();
  }
  function links() {
    return (
      '<div class="exam-sources">' +
      exam.sources
        .map(
          ([label, url]) =>
            '<a href="' + escape(url) + '" target="_blank" rel="noreferrer">' + escape(label) + "</a>",
        )
        .join("") +
      "</div>"
    );
  }
  function intro() {
    return (
      "<h3>Как устроена тренировка</h3><p>" +
      studyText(exam.detail) +
      '</p><ol class="exam-itinerary">' +
      exam.sections
        .map(
          (s) =>
            '<li><strong lang="en">' + escape(s.title) + "</strong><span>" + s.minutes + " мин</span></li>",
        )
        .join("") +
      "</ol><p>Задания с ключом дают сырые баллы. Письмо и речь разбираются по отдельным рубрикам самооценки. " +
      (id === "ielts-academic"
        ? "Для чтения вы получите ориентировочный Band. Для письма и речи можно внести оценки преподавателя по критериям."
        : "Тренировочные сырые баллы не пересчитываются в Cambridge English Scale.") +
      "</p>" +
      '<label class="exam-check"><input type="checkbox" data-exam-untimed ' +
      (state.untimed ? "checked" : "") +
      "> Проходить без ограничения времени</label>" +
      '<p class="exam-note">Ответы и таймер сохраняются в этом браузере. Между секциями можно сделать перерыв. Таймер начатой секции продолжает идти после выхода.</p>' +
      btn("prepare", "Перейти к первой секции", "exam-primary") +
      links()
    );
  }
  function ready() {
    const s = section(),
      n = analyse(state.section);
    return (
      '<h3 lang="en">' +
      escape(s.title) +
      "</h3><p>" +
      studyText(s.detail) +
      '</p><ul class="exam-facts"><li>' +
      s.groups.length +
      " частей</li><li>" +
      (s.kind === "objective" ? n.count + " заданий · " + n.max + " балл." : "Рубрика самооценки") +
      "</li><li>" +
      (state.untimed ? "Без таймера" : s.minutes + " минут") +
      "</li></ul>" +
      btn("start", "Начать секцию", "exam-primary")
    );
  }
  function objective(g) {
    const start = section()
      .groups.slice(0, state.group)
      .reduce((n, x) => n + x.qs.length, 0);
    return (
      '<div class="exam-questions">' +
      g.qs
        .map((q, qi) => {
          const k = keyOf(state.section, state.group, qi),
            value = state.answers[k] || "",
            title = '<span class="exam-num">' + (start + qi + 1) + "</span> " + escape(q.q);
          if (q.options) {
            // A resumed attempt can contain an option from an earlier edition.
            const options = value && !q.options.includes(value) ? [...q.options, value] : q.options;
            return (
              '<fieldset class="exam-question"><legend lang="en">' +
              title +
              "</legend>" +
              options
                .map(
                  (option) =>
                    '<label class="exam-option"><input type="radio" name="' +
                    k +
                    '" data-exam-answer="' +
                    k +
                    '" value="' +
                    escape(option) +
                    '" ' +
                    (value === option ? "checked" : "") +
                    '><span lang="en">' +
                    escape(option) +
                    "</span></label>",
                )
                .join("") +
              "</fieldset>"
            );
          }
          return (
            '<label class="exam-question"><span lang="en">' +
            title +
            '</span><input type="text" class="exam-input" lang="en" autocomplete="off" spellcheck="false" maxlength="160" data-exam-answer="' +
            k +
            '" value="' +
            escape(value) +
            '"></label>'
          );
        })
        .join("") +
      "</div>"
    );
  }
  function table(g) {
    const t = g.table;
    if (!t) return "";
    return (
      '<div class="exam-tablewrap"><table lang="en"><caption>' +
      escape(t.caption) +
      "</caption><thead><tr>" +
      t.head.map((v) => '<th scope="col">' + escape(v) + "</th>").join("") +
      "</tr></thead><tbody>" +
      t.rows
        .map(
          (row) =>
            '<tr><th scope="row">' +
            escape(row[0]) +
            "</th>" +
            row
              .slice(1)
              .map((v) => "<td>" + escape(v) + "</td>")
              .join("") +
            "</tr>",
        )
        .join("") +
      "</tbody></table></div>"
    );
  }
  function photos(g) {
    if (!g.photos) return "";
    return (
      '<div class="exam-photos">' +
      g.photos
        .map(
          (p) =>
            '<figure><img alt="' +
            escape(p.alt) +
            '" lang="en" src="' +
            escape(new URL("./exam-data/" + p.file, import.meta.url).href) +
            '"><figcaption><a href="' +
            escape(p.url) +
            '" target="_blank" rel="noreferrer">NASA · ' +
            escape(p.label) +
            "</a></figcaption></figure>",
        )
        .join("") +
      "</div>"
    );
  }
  function productive(g) {
    const speaking = section().kind === "speaking",
      k = groupKey(),
      value = state.answers[k] || "";
    const sel = Number(state.choices[k] || 0);
    const chooser = g.choices
      ? '<label class="exam-label">Вариант задания<select data-exam-choice>' +
        g.choices
          .map(
            (x, i) =>
              '<option value="' +
              i +
              '" ' +
              (i === sel ? "selected" : "") +
              ">" +
              escape(x.label) +
              "</option>",
          )
          .join("") +
        "</select></label>"
      : "";
    const task = selectedTask(g, state.section, state.group);
    return (
      chooser +
      '<div class="exam-passage">' +
      paragraphs(task.passage) +
      "</div>" +
      table(g) +
      photos(g) +
      (speaking
        ? '<div class="exam-rec"><p class="exam-note">Запись остаётся в памяти вкладки до выхода из этого экзамена. После перезагрузки останутся ваши заметки.</p><div data-exam-recorder></div><label class="exam-check"><input data-exam-spoken type="checkbox" ' +
          (state.spoken[k] ? "checked" : "") +
          "> Я проговорил(а) ответ</label></div>"
        : "") +
      '<label class="exam-label">' +
      (speaking ? "Заметки к ответу (необязательно)" : "Ваш текст на английском") +
      '<textarea class="exam-input" data-exam-answer="' +
      k +
      '" lang="en" maxlength="32000" rows="' +
      (speaking ? "4" : "10") +
      '">' +
      escape(value) +
      "</textarea></label>" +
      (!speaking
        ? '<p class="exam-note">Слов в тексте: <output data-exam-words>' + wordCount(value) + "</output></p>"
        : "")
    );
  }
  function work() {
    const s = section(),
      g = group();
    return (
      '<div class="exam-worktop"><label class="exam-label">Часть секции<select data-exam-group>' +
      s.groups
        .map(
          (x, i) =>
            '<option value="' +
            i +
            '" ' +
            (i === state.group ? "selected" : "") +
            ">" +
            escape(x.title) +
            "</option>",
        )
        .join("") +
      '</select></label><div class="exam-clock" aria-label="Оставшееся время"><small>Время</small><span data-exam-clock>' +
      clockLabel() +
      "</span></div></div>" +
      '<h3 lang="en">' +
      escape(g.title) +
      '</h3><p class="exam-lead" lang="en">' +
      escape(g.lead) +
      "</p>" +
      (s.kind === "objective"
        ? (g.passage ? '<div class="exam-passage">' + paragraphs(g.passage) + "</div>" : "") +
          objective(g)
        : productive(g)) +
      '<div class="exam-actions">' +
      (state.group > 0 ? btn("previous", "Назад к предыдущей части") : "") +
      (state.group < s.groups.length - 1 ? btn("next-group", "Следующая часть", "exam-primary") : "") +
      btn("confirm", "Сдать секцию", state.group === s.groups.length - 1 ? "exam-primary" : "") +
      "</div>"
    );
  }
  function confirm() {
    const n = analyse(state.section);
    return (
      "<h3>Сдать секцию?</h3><p>Отмечено заданий: " +
      n.answered +
      " из " +
      n.count +
      '. После сдачи ответы этой секции будут доступны для просмотра.</p><p class="exam-clock" data-exam-clock>' +
      clockLabel() +
      '</p><div class="exam-actions">' +
      btn("cancel", "Вернуться к заданиям") +
      btn("submit", "Сдать и открыть разбор", "exam-primary") +
      "</div>"
    );
  }
  function marksFeedback(si) {
    const s = exam.sections[si];
    return s.groups
      .map(
        (g, gi) =>
          '<details class="exam-breakdown"><summary>' +
          escape(g.title) +
          "</summary>" +
          g.qs
            .map((q, qi) => {
              const value = state.answers[keyOf(si, gi, qi)] || "",
                earned = gradeExamAnswer(q, value);
              return (
                '<div class="exam-key"><div><strong lang="en">' +
                escape(q.q) +
                '</strong><span class="exam-mark ' +
                (earned === q.marks ? "exam-correct" : "") +
                '">' +
                earned +
                "/" +
                q.marks +
                "</span></div>" +
                '<p>Ваш ответ · <span lang="en">' +
                escape(value || "Пропуск") +
                '</span></p><p>Ключ · <span lang="en">' +
                escape(q.keys[0]) +
                "</span></p>" +
                '<p class="exam-note" lang="en">' +
                escape(q.why) +
                "</p></div>"
              );
            })
            .join("") +
          "</details>",
      )
      .join("");
  }
  function rubric(si, editable = true) {
    const s = exam.sections[si];
    return (
      "<p>Для каждого критерия выберите наблюдение по своему ответу. Это личная оценка. Только экзаменатор может выставить официальный балл за письмо и речь.</p>" +
      s.groups
        .map((g, gi) => {
          const k = keyOf(si, gi),
            value = state.answers[k] || "",
            task = selectedTask(g, si, gi),
            url = recordings.get(k);
          return (
            '<details class="exam-breakdown" ' +
            (gi === 0 ? "open" : "") +
            "><summary>" +
            escape(g.title) +
            (task.label ? " · " + escape(task.label) : "") +
            "</summary>" +
            (value ? '<blockquote lang="en">' + escape(value) + "</blockquote>" : "") +
            (s.kind === "speaking"
              ? "<p>" + (state.spoken[k] ? "Ответ проговорён." : "Устное выполнение не отмечено.") + "</p>"
              : "<p>Слов в тексте: " + wordCount(value) + ".</p>") +
            (url ? '<audio aria-label="Запись ответа" src="' + escape(url) + '" controls></audio>' : "") +
            "<p>" +
            escape(task.guidance) +
            "</p>" +
            s.rubric
              .map(([name, detail], ri) => {
                const rkey = k + "." + ri,
                  rating = state.ratings[rkey] || "";
                const options = ["Нужна практика", "Получается частично", "Получается уверенно"];
                return (
                  '<label class="exam-rubric"><b lang="en">' +
                  escape(name) +
                  "</b><span>" +
                  escape(detail) +
                  "</span>" +
                  (editable
                    ? '<select data-exam-rating="' +
                      rkey +
                      '"><option value="">Не оценено</option>' +
                      options
                        .map((v) => "<option " + (rating === v ? "selected" : "") + ">" + v + "</option>")
                        .join("") +
                      "</select>"
                    : "<span>" + escape(rating || "Не оценено") + "</span>") +
                  "</label>"
                );
              })
              .join("") +
            "</details>"
          );
        })
        .join("")
    );
  }
  function teacherRubric(si, editable) {
    const s = exam.sections[si];
    if (id !== "ielts-academic" || s.kind === "objective") return "";
    const blocks = s.kind === "writing" ? ["Writing Task 1", "Writing Task 2"] : ["Speaking · всё интервью"];
    return (
      '<details class="exam-breakdown"><summary>' +
      escape(s.title) +
      " · оценка преподавателя, Band 0–9</summary>" +
      '<p>После проверки ответа перенесите оценку по каждому критерию. Для письма средние по двум работам имеют веса 1:2. Для речи усредняются четыре критерия всего интервью. Тренажёр округляет оценку компонента до ближайших 0,5.</p><a href="https://takeielts.britishcouncil.org/results/how-is-ielts-assessed" target="_blank" rel="noreferrer">Публичные критерии IELTS · British Council</a>' +
      blocks
        .map(
          (label, gi) =>
            '<fieldset class="exam-bandfields"><legend>' +
            label +
            "</legend>" +
            s.rubric
              .map(([name], ri) => {
                const k = (s.kind === "writing" ? "writing." + gi : "speaking") + "." + ri,
                  val = state.bands[k] ?? "";
                return (
                  '<label class="exam-label">' +
                  escape(name) +
                  (editable
                    ? '<select data-exam-band="' +
                      k +
                      '"><option value="">Не оценено</option>' +
                      Array.from(
                        { length: 10 },
                        (_, i) =>
                          '<option value="' +
                          i +
                          '" ' +
                          (String(i) === String(val) ? "selected" : "") +
                          ">" +
                          i +
                          "</option>",
                      ).join("") +
                      "</select>"
                    : "<b>" + escape(val === "" ? "—" : val) + "</b>") +
                  "</label>"
                );
              })
              .join("") +
            "</fieldset>",
        )
        .join("") +
      '<p data-exam-estimate="' +
      si +
      '">По оценкам преподавателя: ' +
      bandText(analyse(si)) +
      "</p></details>"
    );
  }
  function rawNote(s) {
    if (id !== "ielts-academic" || !s.max) return "";
    return (
      "<p>Ориентировочный Band ≈ " +
      escape(bandText(s)) +
      ". Использованы примерные пороги IELTS и IDP для результата из 40. Вариант авторский, его сложность не калибровалась. Для результатов ниже опубликованного порога показывается диапазон; отсутствие ответов обозначено 0.</p>"
    );
  }
  function review() {
    const s = section(),
      n = analyse(state.section);
    return (
      "<h3>Разбор секции</h3>" +
      (state.expired[s.id]
        ? '<p class="exam-alert">Время истекло. Сохранены ответы, введённые до окончания таймера.</p>'
        : "") +
      '<p class="exam-scoreline">' +
      (n.max
        ? "Баллы по ключу · " + n.earned + " / " + n.max
        : "Отмечено заданий · " + n.answered + " / " + n.count) +
      "</p>" +
      rawNote(n) +
      (n.max ? marksFeedback(state.section) : rubric(state.section) + teacherRubric(state.section, true)) +
      (id === "ielts-academic" && s.kind === "speaking"
        ? '<p class="exam-note">Перед завершением можно внести или уточнить преподавательскую оценку письменных работ.</p>' +
          teacherRubric(exam.sections.findIndex(s => s.id === "writing"), true)
        : "") +
      '<div class="exam-actions">' +
      btn(
        "advance",
        state.section === exam.sections.length - 1 ? "Завершить экзамен" : "К следующей секции",
        "exam-primary",
      ) +
      "</div>"
    );
  }
  function finish() {
    const r = result();
    return (
      '<h3>Экзамен завершён</h3><p class="exam-big">' +
      r.earned +
      " <small>/ " +
      r.max +
      "</small></p><p>Баллы по заданиям с ключом. Письмо и речь вынесены в отдельные рубрики. Процент в истории относится только к объективным заданиям.</p>" +
      (id === "ielts-academic" ? '<p class="exam-scoreline">' + escape(r.scoreLabel) +
        '</p><p class="exam-note">Для полного IELTS Overall Band требуется также оценка Listening. Здесь показаны результаты трёх пройденных модулей.</p>' : "") +
      r.sections
        .map(
          (s, si) =>
            '<details class="exam-breakdown"><summary>' +
            escape(s.title) +
            " · " +
            escape(r.sectionScores[si].value) +
            "</summary>" +
            rawNote(s) +
            (s.max ? marksFeedback(si) : rubric(si, false) + teacherRubric(si, false)) +
            "</details>",
        )
        .join("") +
      '<div class="exam-actions">' +
      btn("restart", "Новая попытка", "exam-primary") +
      btn("exit", "К экзаменам") +
      "</div>" +
      links()
    );
  }

  function render(focus = false) {
    if (closed) return;
    const pages = { intro, ready, work, confirm, review, finished: finish };
    const sub = ["intro", "finished"].includes(state.page)
      ? exam.title
      : exam.title + " · " + section().title;
    root.innerHTML =
      '<section class="exam-shell"><header class="exam-head"><span lang="en">' +
      escape(sub) +
      "</span>" +
      btn("exit", "К экзаменам", "exam-exit") +
      '</header><div class="exam-body">' +
      pages[state.page]() +
      '<p class="exam-notice" role="status" data-exam-notice></p></div></section>';
    showRecorder();
    if (focus) {
      const h = root.querySelector("h3");
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
      root.scrollIntoView?.({ block: "start" });
    }
  }
  function move(page) {
    stopMedia();
    state.page = page;
    save();
    render(true);
  }
  function submitSection(expired = false) {
    if (!["confirm", "work"].includes(state.page)) return;
    if (expired) state.expired[section().id] = true;
    state.deadline = 0;
    move("review");
  }
  function moveGroup(n) {
    if (!section().groups[n] || n === state.group) return;
    stopMedia();
    state.group = n;
    save();
    render(true);
  }
  function deliverResult() {
    if (state.notified || state.page !== "finished") return;
    onFinish?.(result());
    state.notified = true;
    save();
  }
  function complete() {
    state.page = "finished";
    save();
    render(true);
    deliverResult();
  }
  function click(event) {
    const action = event.target.closest("button[data-exam-act]")?.dataset.examAct;
    if (!action || closed) return;
    if (action === "exit") {
      stopMedia();
      save();
      onExit?.();
      return;
    }
    if (["work", "confirm"].includes(state.page) && !state.untimed && Date.now() >= state.deadline) {
      submitSection(true);
      return;
    }
    switch (action) {
      case "prepare":
        move("ready");
        break;
      case "start":
        state.deadline = state.untimed ? 0 : Date.now() + section().minutes * 60000;
        move("work");
        break;
      case "previous":
        moveGroup(state.group - 1);
        break;
      case "next-group":
        moveGroup(state.group + 1);
        break;
      case "record":
        toggleRecord();
        break;
      case "confirm":
        move("confirm");
        break;
      case "cancel":
        move("work");
        break;
      case "submit":
        submitSection();
        break;
      case "advance":
        if (state.section === exam.sections.length - 1) complete();
        else {
          state.section++;
          state.group = 0;
          move("ready");
        }
        break;
      case "restart":
        releaseRecordings();
        state = blank();
        move("intro");
        break;
    }
  }
  function input(event) {
    const el = event.target,
      k = el.dataset.examAnswer;
    if (!k || state.page !== "work") return;
    if (!state.untimed && Date.now() >= state.deadline) {
      submitSection(true);
      return;
    }
    state.answers[k] = el.value;
    const counter = root.querySelector("[data-exam-words]");
    if (counter) counter.textContent = wordCount(el.value);
    save();
  }
  function change(event) {
    const el = event.target;
    if (el.matches("[data-exam-untimed]")) state.untimed = el.checked;
    else if (el.matches("[data-exam-group]")) {
      moveGroup(Number(el.value));
      return;
    } else if (el.matches("[data-exam-spoken]")) state.spoken[groupKey()] = el.checked;
    else if (el.matches("[data-exam-choice]")) {
      const k = groupKey(),
        prev = state.choices[k] || 0;
      state.answers[k + ".draft." + prev] = state.answers[k] || "";
      state.choices[k] = Number(el.value);
      state.answers[k] = state.answers[k + ".draft." + el.value] || "";
      save();
      render();
      root.querySelector("[data-exam-choice]")?.focus();
      return;
    } else if (el.dataset.examBand) {
      state.bands[el.dataset.examBand] = el.value;
      const si = exam.sections.findIndex((s) => el.dataset.examBand.startsWith(s.kind + "."));
      const out = root.querySelector('[data-exam-estimate="' + si + '"]');
      if (out) out.textContent = "По оценкам преподавателя: " + bandText(analyse(si));
    } else if (el.dataset.examRating) state.ratings[el.dataset.examRating] = el.value;
    else return;
    save();
  }
  root.addEventListener("click", click);
  root.addEventListener("input", input);
  root.addEventListener("change", change);
  render();
  deliverResult();
  tick();
  clock = window.setInterval(tick, 500);
  return () => {
    closed = true;
    clearInterval(clock);
    stopMedia();
    releaseRecordings();
    root.removeEventListener("click", click);
    root.removeEventListener("input", input);
    root.removeEventListener("change", change);
  };
}
