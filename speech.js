import { studyText } from "./ui.js";
const samples = [
  [
    "think",
    "думать",
    "/θɪŋk/ · Слегка высуньте кончик языка между зубами и пропустите воздух для /θ/. На /ŋ/ задняя часть языка поднимается. Завершите слово звуком /k/.",
  ],
  [
    "listen",
    "слушать",
    "/ˈlɪsən/ · Ударение падает на первый слог. Проведите воздух через /s/ и переходите к последнему слогу. Буква t здесь не произносится.",
  ],
  [
    "three",
    "три",
    "/θriː/ · Начните с воздуха между кончиком языка и зубами. Сразу перейдите к /r/ и протяните гласный /iː/.",
  ],
  [
    "leave",
    "уходить",
    "/liːv/ · Слегка растяните губы на долгом /iː/. Для последнего звука коснитесь нижней губы верхними зубами и сохраните голос.",
  ],
  [
    "Could you say that again?",
    "Не могли бы вы повторить?",
    "Выделите голосом again. В безударном начале again звучит короткое /ə/. Начните медленно, затем произнесите вопрос слитно.",
  ],
  [
    "I feel like watching a film.",
    "Мне хочется посмотреть фильм.",
    "Соедините watching и a без долгой паузы. В слове film произнесите короткое /ɪ/. Сравните с более долгим /iː/ в feel.",
  ],
  [
    "The train leaves at three.",
    "Поезд отправляется в три.",
    "В начале the воздух проходит между зубами с голосом, в three — без голоса. Для leaves сохраните звонкость в конце слова.",
  ],
  [
    "Take your time.",
    "Не торопись.",
    "Выделите time. В беглой британской речи безударное your часто сокращается до /jə/.",
  ],
];
const recordings = new Map([
  ["think", new URL("./assets/audio/think.ogg", import.meta.url).href],
  ["listen", new URL("./assets/audio/listen.ogg", import.meta.url).href],
]);
function recordingSeconds(phrase) {
  return Math.max(15, Math.min(90, 5 + Math.ceil(phrase.trim().split(/\s+/).length * 1.15)));
}
let playing = null;
let generation = 0;

function notice(message) {
  window.dispatchEvent(new CustomEvent("speech-notice", { detail: message }));
}

export function stopAudio() {
  generation += 1;
  if (playing) playing.pause();
  playing = null;
  window.speechSynthesis?.cancel();
}

function synthesise(text, slow, id) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) {
    notice("Синтез речи недоступен. Для think и listen можно прослушать запись диктора.");
    return false;
  }
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const english = synth.getVoices().filter((voice) => /^en(?:[-_]|$)/i.test(voice.lang));
    const voice = english.find((v) => /^en[-_]GB/i.test(v.lang)) || english[0];
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || "en-GB";
    utterance.rate = slow ? 0.72 : 0.94;
    utterance.onerror = (event) => {
      if (id === generation && !["interrupted", "canceled"].includes(event.error)) {
        notice(
          "Браузер не смог озвучить фразу. Проверьте доступность английского голоса или выберите запись диктора.",
        );
      }
    };
    synth.speak(utterance);
    return true;
  } catch {
    notice("Не удалось запустить английский голос в этом браузере.");
    return false;
  }
}

export function speak(text, { slow = false } = {}) {
  stopAudio();
  const phrase = String(text ?? "").trim();
  if (!phrase) return false;
  const id = generation;
  const source = recordings.get(phrase.toLowerCase());
  if (!source) return synthesise(phrase, slow, id);
  const player = new Audio(source);
  playing = player;
  player.playbackRate = slow ? 0.72 : 1;
  player.preservesPitch = true;
  player.onended = () => {
    if (playing === player) playing = null;
  };
  player.play().catch(() => {
    if (generation === id) {
      playing = null;
      synthesise(phrase, slow, id);
    }
  });
  return true;
}

if (typeof window !== "undefined") window.speechSynthesis?.getVoices();

function tokens(phrase) {
  return (
    phrase
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bcan't\b|\bcannot\b/g, "can not")
      .replace(/\bshan't\b/g, "shall not")
      .replace(/n't\b/g, " not")
      .replace(/'re\b/g, " are")
      .replace(/'m\b/g, " am")
      .replace(/'ve\b/g, " have")
      .replace(/'ll\b/g, " will")
      .match(/[a-z0-9]+(?:'[a-z]+)?/g) || []
  );
}

// Longest common subsequence keeps word order and handles repeated words.
function compareWords(expected, actual) {
  const target = tokens(expected),
    heard = tokens(actual);
  const table = Array.from({ length: target.length + 1 }, () => new Uint16Array(heard.length + 1));
  for (let i = 1; i <= target.length; i++) {
    for (let j = 1; j <= heard.length; j++) {
      table[i][j] =
        target[i - 1] === heard[j - 1] ? table[i - 1][j - 1] + 1 : Math.max(table[i - 1][j], table[i][j - 1]);
    }
  }
  let i = target.length,
    j = heard.length;
  const matches = new Set();
  while (i > 0 && j > 0) {
    if (target[i - 1] === heard[j - 1]) {
      matches.add(i - 1);
      i--;
      j--;
    } else if (table[i - 1][j] >= table[i][j - 1]) i--;
    else j--;
  }
  return { target, matches, extra: heard.length - matches.size };
}

// Measure the span between audible frames, including pauses within the word.
function soundSpan(buffer) {
  const signal = buffer.getChannelData(0);
  const frame = Math.max(1, Math.round(buffer.sampleRate * 0.012));
  const energies = [];
  let peak = 0;
  for (let start = 0; start < signal.length; start += frame) {
    const end = Math.min(start + frame, signal.length);
    let sum = 0;
    for (let i = start; i < end; i++) sum += signal[i] * signal[i];
    const rms = Math.sqrt(sum / (end - start));
    energies.push(rms);
    peak = Math.max(peak, rms);
  }
  const threshold = Math.max(0.006, peak * 0.08);
  const first = energies.findIndex((energy, i) => energy >= threshold && energies[i + 1] >= threshold);
  if (first < 0) return 0;
  let last = energies.length - 1;
  while (last > first && !(energies[last] >= threshold && energies[last - 1] >= threshold)) last--;
  return Math.min(signal.length - first * frame, (last - first + 1) * frame) / buffer.sampleRate;
}

function stopTracks(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

function micError(error) {
  if (["NotAllowedError", "SecurityError", "not-allowed", "service-not-allowed"].includes(error)) {
    return "Доступ к микрофону или распознаванию закрыт. Разрешение можно изменить в настройках сайта в браузере.";
  }
  if (["NotFoundError", "NotReadableError", "audio-capture"].includes(error))
    return "Микрофон недоступен. Проверьте подключение и выбор устройства.";
  if (error === "network")
    return "Сервис распознавания не ответил. Проверьте подключение или попробуйте ещё раз позже.";
  if (error === "no-speech") return "Сервис не услышал слов. Попробуйте ещё раз ближе к микрофону.";
  return "Распознавание или запись недоступны. Проверьте микрофон и попробуйте ещё раз.";
}

export function mountSpeech(root, { onComplete, initialText, initialRu } = {}) {
  const phrases = [...samples];
  if (initialText?.trim() && !phrases.some(([en]) => en.toLowerCase() === initialText.trim().toLowerCase())) {
    phrases.unshift([
      initialText.trim(),
      initialRu || "",
      "Послушайте образец и отметьте слог или слово с самым заметным ударением. Повторите с тем же ритмом и сравните записи.",
    ]);
  }
  root.innerHTML = `
    <div class="speech-panel panel stack">
      <label class="stack">Слово или фраза<select class="field" data-speech="select"></select></label>
      <details class="own-phrase"><summary>Добавить свою фразу</summary>
        <form data-speech="form" class="stack">
          <label class="stack">Текст на английском<input name="phrase" data-speech="input" type="text" lang="en" autocomplete="off" maxlength="160" required placeholder="Could you say that again?"></label>
          <button type="submit" class="btn light">Тренировать эту фразу</button>
        </form>
      </details>
      <div>
        <span class="tag" data-speech="voice"></span>
        <h2 class="speech-target" data-speech="target" lang="en"></h2>
        <p data-speech="ru"></p>
        <p class="muted" data-speech="hint"></p>
      </div>
      <div class="actions">
        <button type="button" class="btn" data-speech="listen">Слушать образец</button>
        <button type="button" class="btn light" data-speech="slow">Слушать медленно</button>
      </div>
      <div class="stack">
        <div>
          <h3 class="section-title">Ваша попытка</h3>
          <p class="muted" data-speech="privacy"></p>
        </div>
        <label class="speech-check"><input type="checkbox" data-speech="check"> Проверить распознанные слова</label>
        <div class="actions">
          <button type="button" class="btn primary" data-speech="record">Записать</button>
          <button type="button" class="btn light" data-speech="replay" hidden>Слушать себя</button>
          <button type="button" class="btn light" data-speech="self" hidden>Сверил с образцом</button>
        </div>
        <div role="status" aria-live="polite" class="speech-status" data-speech="status"></div>
        <div class="stack" aria-live="polite" data-speech="words"></div>
        <p class="muted" aria-live="polite" data-speech="timing"></p>
      </div>
      <small class="muted">Записи диктора Dvortygirl на Wikimedia Commons · <a href="https://commons.wikimedia.org/wiki/File:En-us-think.ogg" target="_blank" rel="noopener">think</a>, <a href="https://commons.wikimedia.org/wiki/File:En-us-listen.ogg" target="_blank" rel="noopener">listen</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>.</small>
    </div>`;
  const el = Object.fromEntries(
    [...root.querySelectorAll("[data-speech]")].map((node) => [node.dataset.speech, node]),
  );
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  const secure = window.isSecureContext;
  let session = null;
  let disposed = false;
  let recordingURL = null;
  let replay = null;

  phrases.forEach(([en], index) => {
    const option = new Option(en, String(index));
    option.lang = "en";
    el.select.add(option);
  });
  el.select.selectedIndex = Math.max(
    0,
    phrases.findIndex(([en]) => en.toLowerCase() === initialText?.trim().toLowerCase()),
  );
  el.check.checked = Boolean(Recognition);
  el.check.parentElement.hidden = !Recognition;
  el.check.disabled = !canRecord;
  el.privacy.textContent = !secure
    ? "Микрофону требуется безопасная страница HTTPS или localhost."
    : Recognition
      ? "Запись хранится во вкладке. Для проверки слов браузер может передать голос своему сервису. Отключите проверку, чтобы записаться только локально."
      : "Запись хранится во вкладке. В этом браузере доступно самостоятельное сравнение с образцом.";
  if (!canRecord && Recognition && secure)
    el.privacy.textContent =
      "Доступна проверка слов без записи для повтора. Браузер может передать голос своему сервису.";
  if (!canRecord && !Recognition && secure)
    el.privacy.textContent =
      "В этом браузере можно прослушать образец. Для записи откройте страницу в браузере с поддержкой микрофона.";
  const current = () => phrases[el.select.selectedIndex];
  const privacyNote = el.privacy.textContent;
  const active = (s) => !disposed && session === s;
  function resetPlayback() {
    replay?.pause();
    replay = null;
    if (recordingURL) URL.revokeObjectURL(recordingURL);
    recordingURL = null;
    el.replay.hidden = true;
    el.self.hidden = true;
  }
  function detach(s) {
    if (!s) return;
    clearTimeout(s.limit);
    clearTimeout(s.finalise);
    s.abort.abort();
    if (s.recognition) {
      s.recognition.onend = s.recognition.onerror = s.recognition.onresult = null;
      try {
        s.recognition.abort();
      } catch {
        /* The service may already have stopped. */
      }
    }
    if (s.recorder?.state === "recording") s.recorder.stop();
    stopTracks(s.stream);
    if (s.context && s.context.state !== "closed") s.context.close().catch(() => {});
  }
  function cancel() {
    const old = session;
    session = null;
    detach(old);
  }
  function controls(busy) {
    el.listen.disabled = el.slow.disabled = busy;
    el.check.disabled = busy || !canRecord;
    el.record.disabled = !secure || (!canRecord && !Recognition);
    el.record.textContent = busy ? "Остановить" : "Записать";
  }
  function select() {
    cancel();
    stopAudio();
    resetPlayback();
    const [en, ru, hint] = current();
    el.privacy.textContent =
      secure && canRecord ? `На произнесение — до ${recordingSeconds(en)} с. ${privacyNote}` : privacyNote;
    el.voice.textContent = recordings.has(en.toLowerCase()) ? "Диктор · US" : "Синтез речи · EN";
    el.target.textContent = en;
    el.ru.textContent = ru;
    el.hint.innerHTML = studyText(hint);
    el.status.textContent = "";
    el.timing.textContent = "";
    el.words.replaceChildren();
    controls(false);
  }
  function award(s, method) {
    if (!active(s) || s.awarded) return;
    s.awarded = true;
    el.self.hidden = true;
    onComplete?.({ text: s.phrase, method });
  }
  function showTranscript(s, transcript) {
    const { target, matches, extra } = compareWords(s.phrase, transcript);
    const perfect = target.length && matches.size === target.length && !extra;
    const heading = document.createElement("strong");
    heading.textContent = "Совпадение слов по порядку · " + matches.size + " из " + target.length;
    const actual = document.createElement("p");
    actual.textContent = "Браузер услышал «" + transcript + "».";
    const words = document.createElement("p");
    words.className = "speech-words";
    words.lang = "en";
    for (const [i, word] of target.entries()) {
      const element = document.createElement(matches.has(i) ? "span" : "mark");
      element.textContent = word;
      words.append(element, " ");
    }
    const note = document.createElement("p");
    note.className = "muted";
    const guidance =
      matches.size === target.length
        ? "Все слова образца найдены по порядку. "
        : "Повторите выделенные слова в порядке образца. ";
    note.textContent =
      (perfect ? "Фраза распознана целиком. " : guidance) +
      (extra ? "Дополнительных слов в расшифровке — " + extra + ". " : "") +
      "Сравнение основано на расшифровке. Чёткость отдельных звуков оцените на слух.";
    el.words.replaceChildren(heading, actual, words, note);
    if (perfect) award(s, "recognition");
  }
  async function measure(s, blob) {
    const path = recordings.get(s.phrase.toLowerCase());
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!path || !AudioCtx) return;
    const context = new AudioCtx();
    s.context = context;
    try {
      const reference = await fetch(path, { signal: s.abort.signal });
      if (!reference.ok || !active(s)) return;
      const buffers = await Promise.all([reference.arrayBuffer(), blob.arrayBuffer()]);
      if (!active(s)) return;
      const [model, attempt] = await Promise.all(buffers.map((buffer) => context.decodeAudioData(buffer)));
      if (!active(s)) return;
      const modelTime = soundSpan(model),
        attemptTime = soundSpan(attempt);
      const format = (seconds) =>
        seconds.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " с";
      el.timing.textContent =
        attemptTime && modelTime
          ? "Длительность звучания · образец " +
            format(modelTime) +
            ", ваша запись " +
            format(attemptTime) +
            ". Замер от первого до последнего различимого звука включает паузы внутри слова и зависит от фонового шума."
          : "В записи трудно выделить звучание. Для замера длительности попробуйте записаться в более тихом месте.";
    } catch {
      /* Listening remains available if a codec cannot be decoded. */
    } finally {
      if (context.state !== "closed") await context.close().catch(() => {});
      if (s.context === context) s.context = null;
    }
  }
  function finish(s) {
    if (!active(s) || s.stopping) return;
    s.stopping = true;
    clearTimeout(s.limit);
    if (s.recorder?.state === "recording") s.recorder.stop();
    stopTracks(s.stream);
    if (s.recognition) {
      try {
        s.recognition.stop();
      } catch {
        /* It has already ended. */
      }
      s.finalise = setTimeout(() => {
        if (!active(s) || !s.recognition) return;
        try {
          s.recognition.abort();
        } catch {
          /* No pending recognition. */
        }
        if (!s.hasResult && !el.words.textContent)
          el.words.textContent =
            "Расшифровка не получена. Сравните свою запись с образцом или повторите попытку.";
      }, 2000);
    }
    el.status.textContent = s.started ? "Попытка завершена." : "Запрос к микрофону отменён.";
    controls(false);
    if (!s.started) cancel();
  }
  function startRecognition(s) {
    const recognition = new Recognition();
    s.recognition = recognition;
    recognition.lang = "en-GB";
    recognition.continuous = recordingSeconds(s.phrase) > 25;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      if (!active(s)) return;
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript || "")
        .join(" ")
        .trim();
      if (transcript) {
        s.hasResult = true;
        showTranscript(s, transcript);
      }
    };
    recognition.onerror = (event) => {
      if (!active(s) || event.error === "aborted") return;
      el.words.textContent =
        micError(event.error) + (s.recorder ? " Запись можно прослушать после остановки." : "");
    };
    recognition.onend = () => {
      if (!active(s)) return;
      clearTimeout(s.finalise);
      s.recognition = null;
      if (!s.hasResult && !el.words.textContent)
        el.words.textContent = "Браузер не вернул расшифровку. Попробуйте ещё раз.";
      if (s.hasResult || !s.recorder) finish(s);
    };
    recognition.start();
  }
  async function start() {
    if (session && !session.stopping) {
      finish(session);
      return;
    }
    cancel();
    resetPlayback();
    stopAudio();
    el.words.replaceChildren();
    el.timing.textContent = "";
    const s = { phrase: current()[0], abort: new AbortController(), started: false, stopping: false };
    session = s;
    controls(true);
    el.status.textContent = "Ожидаем доступ к микрофону…";
    try {
      if (canRecord) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!active(s)) {
          stopTracks(stream);
          return;
        }
        s.stream = stream;
        const recorder = new MediaRecorder(stream);
        s.recorder = recorder;
        const chunks = [];
        recorder.ondataavailable = ({ data }) => {
          if (data.size && active(s)) chunks.push(data);
        };
        recorder.onstop = () => {
          if (!active(s)) return;
          if (!s.stopping) finish(s);
          if (!chunks.length) {
            el.status.textContent = "Запись пуста. Проверьте микрофон и повторите попытку.";
            return;
          }
          const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0].type });
          recordingURL = URL.createObjectURL(blob);
          el.replay.hidden = false;
          measure(s, blob).catch(() => {});
        };
        recorder.onerror = () => {
          if (active(s)) {
            finish(s);
            el.status.textContent = "Не удалось сохранить запись. Проверьте микрофон и попробуйте ещё раз.";
          }
        };
        recorder.start();
      }
      s.started = true;
      el.status.textContent = "Запись идёт. Произнесите образец и нажмите «Остановить».";
      s.limit = setTimeout(() => finish(s), recordingSeconds(s.phrase) * 1000);
      if (el.check.checked && Recognition) {
        try {
          startRecognition(s);
        } catch {
          el.words.textContent = "Сервис распознавания недоступен.";
          if (!s.recorder) finish(s);
        }
      }
    } catch (error) {
      if (!active(s)) return;
      cancel();
      controls(false);
      el.status.textContent = micError(error.name);
    }
  }
  function playModel(slow) {
    replay?.pause();
    speak(current()[0], { slow });
  }
  el.select.onchange = select;
  el.form.onsubmit = (event) => {
    event.preventDefault();
    const text = el.input.value.trim();
    if (!/[a-z]/i.test(text)) {
      el.input.setCustomValidity("Введите слово или фразу на английском.");
      el.input.reportValidity();
      return;
    }
    let index = phrases.findIndex(([value]) => value.toLowerCase() === text.toLowerCase());
    if (index < 0) {
      index =
        phrases.push([
          text,
          "",
          "Послушайте образец, обратите внимание на ударные слоги и повторите фразу в своём темпе.",
        ]) - 1;
      el.select.add(new Option(text, String(index)));
    }
    el.select.selectedIndex = index;
    select();
    el.input.value = "";
    el.form.closest("details").open = false;
    el.listen.focus();
  };
  el.input.oninput = () => el.input.setCustomValidity("");
  el.listen.onclick = () => playModel(false);
  el.slow.onclick = () => playModel(true);
  el.record.onclick = start;
  el.replay.onclick = () => {
    if (!recordingURL) return;
    stopAudio();
    replay?.pause();
    const audio = new Audio(recordingURL);
    const s = session;
    replay = audio;
    audio.onended = () => {
      if (active(s) && !s.awarded) el.self.hidden = false;
    };
    audio.play().catch(() => {
      if (active(s))
        el.status.textContent = "Браузеру не удалось воспроизвести запись. Попробуйте записать ещё раз.";
    });
  };
  el.self.onclick = () => {
    if (!session) return;
    el.status.textContent = "Самостоятельная сверка завершена.";
    award(session, "self-review");
  };
  function onVisibilityChange() {
    if (document.hidden && session) finish(session);
  }
  document.addEventListener("visibilitychange", onVisibilityChange);
  select();
  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    disposed = true;
    cancel();
    resetPlayback();
    stopAudio();
    el.select.onchange =
      el.listen.onclick =
      el.slow.onclick =
      el.record.onclick =
      el.replay.onclick =
      el.self.onclick =
        null;
    el.form.onsubmit = el.input.oninput = null;
  };
}
