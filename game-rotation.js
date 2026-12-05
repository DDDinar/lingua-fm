// Rebuild a seeded shuffle after reload; only the cursor, seed and boundary exclusions are stored.
const memory = new Map();
function newCycle(size, avoid = []) {
  return { size, seed: Math.floor(Math.random() * 4294967296), cursor: 0, avoid };
}
function permutation(state) {
  let seed = state.seed;
  const order = Array.from({ length: state.size }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // At a cycle boundary, move the previous tail out of the first batch.
  const excluded = new Set(state.avoid);
  let replacement = excluded.size;
  for (let i = 0; i < excluded.size; i++) {
    if (!excluded.has(order[i])) continue;
    while (excluded.has(order[replacement])) replacement++;
    [order[i], order[replacement]] = [order[replacement], order[i]];
    replacement++;
  }
  return order;
}
export function drawIndices(game, size, count) {
  const key = "lingua-fm:rounds:v1:" + game;
  let state = memory.get(key);
  try { state = JSON.parse(localStorage.getItem(key)) || state; } catch { /* Memory-only play. */ }
  if (state?.size !== size || !Number.isInteger(state.seed) || !Number.isInteger(state.cursor) ||
      state.cursor < 0 || state.cursor > size || !Array.isArray(state.avoid) || state.avoid.length > size / 2)
    state = newCycle(size);
  const drawn = [];
  let order = permutation(state);
  while (drawn.length < count) {
    if (state.cursor === size) {
      state = newCycle(size, order.slice(-Math.min(count, Math.floor(size / 2))));
      order = permutation(state);
    }
    const take = Math.min(count - drawn.length, size - state.cursor);
    drawn.push(...order.slice(state.cursor, state.cursor + take));
    state.cursor += take;
  }
  memory.set(key, state);
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* Memory-only play. */ }
  return drawn;
}
