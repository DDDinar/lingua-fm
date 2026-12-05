const paths = {
  cup: '<path d="M7 3h10v5c0 4-2 7-5 7s-5-3-5-7V3zM7 5H3v2c0 3 2 5 5 5m9-7h4v2c0 3-2 5-5 5m-4 3v4m-4 2h8m-7-2h6"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  book: '<path d="M3 4c3-1 6-1 9 2 3-3 6-3 9-2v15c-4-1-6-1-9 1-3-2-5-2-9-1zM12 6v14"/>',
  gamepad:
    '<path d="M8 6h8c3 0 4 2 5 7 1 4 0 6-2 6-2 0-3-3-5-3h-4c-2 0-3 3-5 3-2 0-3-2-2-6 1-5 2-7 5-7Z"/><path d="M6 11h5m-2.5-2.5v5M16 10h.01M18 12h.01"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  film: '<path d="M3 8h18v12H3zM3 8l-1-4 18-3 1 4zM7 3l3 3m3-4 3 3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  test: '<rect x="5" y="4" width="15" height="17" rx="2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="m8 13 3 3 5-6"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  chart: '<path d="M4 20h17M6 16v-4m6 4V4m6 12V8"/>',
  flame:
    '<path d="M13 2c1 5-4 5-2 9 2 0 3-2 4-4 4 4 6 8 3 12-4 5-13 2-13-4 0-4 2-6 4-9 0 2 0 3 1 4 0-4 3-5 3-8z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',
  phones:
    '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/>',
  wave: '<path d="M2 10v4m4-8v12m4-16v20m4-17v14m4-11v8m4-6v4"/>',
  radio:
    '<circle cx="12" cy="12" r="2"/><path d="M7 7a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16"/>',
  play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  speaker: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  x: '<path d="m5 5 14 14m0-14L5 19"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  music:
    '<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  repeat: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  flip: '<path d="M4 8h14l-4-4m6 12H6l4 4"/>',
  learn: '<path d="m2 9 10-5 10 5-10 5zM6 12v5c4 3 8 3 12 0v-5"/>',
  pin: '<path d="M8 3h8v5l3 4v2H5v-2l3-4zM12 14v7"/>',
  dial: '<circle cx="12" cy="12" r="9"/><path d="m12 12 4-5"/>',
};
function icon(name, size = 20) {
  return `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.gamepad}</svg>`;
}
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
// Mark Latin-script examples before escaping each segment, so markup in source
// text remains literal and language spans never enter attributes or audio text.
function studyText(value) {
  const text = String(value ?? "");
  const runs = /\b[A-Za-z]+(?:[’'-][A-Za-z]+)*(?:[ ,/]+[A-Za-z]+(?:[’'-][A-Za-z]+)*)*\b/g;
  let html = "", cursor = 0;
  for (const match of text.matchAll(runs)) {
    html += esc(text.slice(cursor, match.index));
    html += `<span class="english-phrase" lang="en">${esc(match[0])}</span>`;
    cursor = match.index + match[0].length;
  }
  return html + esc(text.slice(cursor));
}
function speakButton(text, label = "Послушать", compact = false) {
  return `<button type="button" class="${compact ? "circle-btn" : "btn light"}" data-say="${esc(text)}" aria-label="${esc(label)}" title="${esc(label)}">${icon("speaker", 18)}${compact ? "" : esc(label)}</button>`;
}
function example(en, ru) {
  return `<div class="audio-line"><div><strong lang="en">${esc(en)}</strong><small>${esc(ru)}</small></div>${speakButton(en, "Послушать пример", true)}</div>`;
}
function shuffled(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function plural(n, one, few, many) {
  return n % 10 === 1 && n % 100 !== 11
    ? one
    : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)
      ? few
      : many;
}
function notice(message) {
  const box = document.querySelector("#notice");
  box.textContent = message;
  box.classList.add("visible");
  clearTimeout(notice.timer);
  notice.timer = setTimeout(() => box.classList.remove("visible"), 4500);
}
export { icon, esc, studyText, speakButton, example, shuffled, plural, notice };
