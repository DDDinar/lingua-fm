import { cards } from "./library.js";
import { vocabularyLimit } from "./route.js";

const indexes = new Map(cards.map((card, i) => [card.id, i]));
const categories = [...new Set(cards.map(card => card.theme))];
const situations = new Map();
const wordGroups = new Map();
const functionWords = new Set(["Союзы", "Предлоги", "Местоимения", "Междометия", "Числительные"]);
for (const card of cards) {
  const dictionary = card.id.startsWith("wd-");
  const groups = dictionary ? wordGroups : situations;
  const name = dictionary && functionWords.has(card.theme) ? "Местоимения, союзы и другие малые группы" : card.theme;
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push(card);
}

export const topicDecks = Array.from(situations, ([title, items], i) => ({
  key: "topic-" + (i + 1), title, items,
}));
export const wordDecks = [];
for (const [group, items] of wordGroups) {
  // Spread the remainder so the last pack is a full study session too.
  const packs = Math.ceil(items.length / 30);
  const baseSize = Math.floor(items.length / packs);
  let start = 0;
  for (let i = 0; i < packs; i++) {
    const end = start + baseSize + Number(i < items.length % packs);
    wordDecks.push({
      key: "words-" + (wordDecks.length + 1), title: group + " · " + (i + 1),
      group, items: items.slice(start, end),
    });
    start = end;
  }
}
const byKey = new Map([...topicDecks, ...wordDecks].map(deck => [deck.key, deck]));
export function resolveDeck(key) {
  if (byKey.has(key)) return byKey.get(key);
  // Old bookmarks used the index of the card's original topic or part of speech.
  if (!/^\d+$/.test(key) || !categories[key]) return null;
  const title = categories[key];
  return { title, items: cards.filter(card => card.theme === title) };
}
export function unlockedCards(p, items = cards) {
  const limit = vocabularyLimit(cards.length, p);
  return items.filter(card => indexes.get(card.id) < limit || p.reviews[card.id]);
}
export function studyCounts(items, reviews, now = Date.now()) {
  let fresh = 0, due = 0;
  for (const card of items) {
    const review = reviews[card.id];
    if (!review) fresh++;
    else if (review.due <= now) due++;
  }
  return { fresh, due };
}
