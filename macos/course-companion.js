// Native-only, read-only bridge. The course remains responsible for grading.
(() => {
  let lastMood;
  let scheduled = false;
  const visible = node => node && node.getClientRects().length > 0;
  const find = selector => [...document.querySelectorAll(selector)].filter(visible).at(-1);

  function mood() {
    const game = find('.game-feedback');
    if (game) return game.classList.contains('game-good') ? 'happy' : 'supportive';
    const feedback = find('.activity .feedback, .result .feedback, [data-feedback] .feedback');
    if (feedback) return feedback.classList.contains('good') ? 'happy' : 'supportive';
    const notice = find('.game-status')?.textContent.trim() || '';
    if (/^Верно\.|^Буква .+ есть\./u.test(notice)) return 'happy';
    if (/^Выражение и перевод не совпадают\.|^Буквы .+ нет\./u.test(notice)) return 'supportive';
    return 'thinking';
  }

  function update() {
    scheduled = false;
    const value = mood();
    if (value === lastMood) return;
    lastMood = value;
    window.webkit?.messageHandlers?.companion?.postMessage(value);
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  new MutationObserver(schedule).observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ['class', 'hidden', 'open']
  });
  window.addEventListener('hashchange', schedule);
  update();
})();
