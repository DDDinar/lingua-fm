const recordings = new Map([
  ["think", new URL("./assets/audio/think.ogg", import.meta.url).href],
  ["listen", new URL("./assets/audio/listen.ogg", import.meta.url).href],
]);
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

function synthesise(text, slow, id, locale) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) {
    notice("Синтез речи недоступен. Для think и listen можно прослушать запись диктора.");
    return false;
  }
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const english = synth.getVoices().filter((voice) => /^en(?:[-_]|$)/i.test(voice.lang));
    const voice = english.find(v => v.lang.replace("_", "-").toLowerCase() === locale.toLowerCase()) || english[0];
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || locale;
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

export function speak(text, { slow = false, locale = "en-GB" } = {}) {
  stopAudio();
  const phrase = String(text ?? "").trim();
  if (!phrase) return false;
  const id = generation;
  const source = recordings.get(phrase.toLowerCase());
  if (!source) return synthesise(phrase, slow, id, locale);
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
      synthesise(phrase, slow, id, locale);
    }
  });
  return true;
}

if (typeof window !== "undefined") window.speechSynthesis?.getVoices();
