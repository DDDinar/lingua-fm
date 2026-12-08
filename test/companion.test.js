import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

// Run the actual injected script, including its observers and message deduplication.
const script = readFileSync(new URL('../macos/course-companion.js', import.meta.url), 'utf8');
function bridge() {
  let nodes = {}, mutation, route;
  const messages = [];
  const context = {
    document: { body: {}, querySelectorAll: selector => nodes[selector] || [] },
    MutationObserver: class { constructor(cb) { mutation = cb; } observe() {} },
    requestAnimationFrame: cb => cb(),
    window: {
      webkit: { messageHandlers: { companion: { postMessage: value => messages.push(value) } } },
      addEventListener: (_, cb) => { route = cb; }
    }
  };
  vm.runInNewContext(script, context);
  return {
    messages,
    show(selector, classes = [], textContent = '', hidden = false) {
      nodes = selector ? { [selector]: [{ textContent, classList: { contains: cls => classes.includes(cls) }, getClientRects: () => hidden ? [] : [{}] }] } : {};
      mutation();
    },
    route: () => { nodes = {}; route(); }
  };
}
test('lesson/culture answers react to the grade, then reset for the next question', () => {
  const b = bridge(), selector = '.activity .feedback, .result .feedback, [data-feedback] .feedback';
  b.show(selector, ['good']);
  b.show(selector, ['good']); // Unrelated DOM mutations must not restart reactions.
  b.show(null);
  b.show(selector);
  b.route();
  assert.deepEqual(b.messages, ['thinking', 'happy', 'thinking', 'supportive', 'thinking']);
});
test('game results and partial pair/letter answers have appropriate reactions', () => {
  const b = bridge();
  b.show('.game-feedback', ['game-good']);
  b.show('.game-feedback', ['game-review']);
  b.show('.game-status', [], 'Верно. Найдено пар: 1 из 4.');
  b.show('.game-status', [], 'Выберите пару в другом столбце.');
  b.show('.game-status', [], 'Выражение и перевод не совпадают. Попробуйте другую пару.');
  b.show('.game-status', [], 'Буква A есть. Осталось ошибок до конца раунда: 4.');
  b.show('.game-status', [], 'Буквы X нет. Осталось ошибок до конца раунда: 3.');
  assert.deepEqual(b.messages, ['thinking', 'happy', 'supportive', 'happy', 'thinking', 'supportive', 'happy', 'supportive']);
});
test('hidden feedback cannot leak a previous grade into another task', () => {
  const b = bridge();
  b.show('.game-feedback', ['game-good'], '', true);
  assert.deepEqual(b.messages, ['thinking']);
});
