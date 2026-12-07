// Each story specifies who holds the object when the scene ends.
// Keys are roles in the story, independent of how names are displayed.
const scenes = [
  ["A borrowed the ITEM from B. C asked to borrow it next, but A still needed it.", "A", "Borrowed from означает «взял на время у». У C пока только просьба, вещь всё ещё у A."],
  ["A lent the ITEM to B. C offered to take it back to A, but B kept it overnight.", "B", "Lent to указывает на получателя. Kept it overnight означает, что на ночь вещь осталась у B."],
  ["A handed the ITEM to B, who passed it straight on to C.", "C", "Passed it on обозначает ещё одну передачу. После второй передачи вещь оказалась у C."],
  ["After borrowing the ITEM from B, A returned it. C watched the exchange.", "B", "Слово returned указывает на возврат. Раньше вещь была у B и теперь снова там."],
  ["B was about to give the ITEM to A when C asked B to hold on to it. B agreed.", "B", "Was about to описывает намерение. Hold on to it значит оставить вещь у себя."],
  ["A was meant to bring the ITEM to C. Instead, A left it with B.", "B", "Планировали передачу C. Instead вводит фактический результат: вещь оставили у B."],
  ["B asked A to pass the ITEM to C. A did so before B left.", "C", "Did so отсылает к выполненной просьбе. С просьбой обращается B, передаёт вещь A, получает C."],
  ["The ITEM was collected by A on behalf of B. C saw A put it away for the trip home.", "A", "On behalf of B означает «от имени B». Пока вещь находится у A."],
  ["C got the ITEM back from A just before B arrived to pick it up. B is still waiting.", "C", "Got it back означает, что вещь уже вернулась к C. B всё ещё ждёт передачи."],
  ["A had already given the ITEM to B by the time C offered to look after it. B put it away.", "B", "Had already given указывает на состоявшуюся передачу. Предложение C поступило позже."],
  ["B brought the ITEM for A but left the meeting with it. C promised to remind B tomorrow.", "B", "For A называет адресата. Из left the meeting with it понятно, что вещь осталась у B."],
  ["C handed A the ITEM that B had left behind. A thanked C and took it home.", "A", "В handed A the item имя A обозначает получателя. Именно A уносит вещь домой."],
  ["Rather than lend the ITEM to B, A gave it to C to keep until Friday.", "C", "Rather than вводит отвергнутый вариант. До пятницы вещь хранится у C."],
  ["C asked whether A could lend B the ITEM. A said yes, but has yet to hand it over.", "A", "Has yet to hand it over означает, что передачу ещё предстоит сделать."],
  ["A picked up the ITEM from C and took it over to B. B signed for it.", "B", "Picked up from указывает, у кого вещь забрали. Signed for it подтверждает получение B."],
  ["A let C use the ITEM while B waited. C has just handed it back.", "A", "Handed it back означает возврат. В начале вещь у A. После временного пользования она возвращается к A."],
];
const groups = [
  ["Maya", "Leo", "Sam"], ["Eli", "Zoe", "Kit"], ["Nina", "Jo", "Ben"],
  ["Iris", "Max", "Alex"], ["Ava", "Kai", "Noor"], ["Finn", "Tess", "Luca"],
];
const objects = ["key", "notebook", "camera", "map", "charger", "umbrella", "ticket", "badge", "folder", "pen", "book", "torch"];

export function handoffRounds() {
  const rounds = [];
  for (const [i, group] of groups.entries()) {
    for (const [j, object] of objects.entries()) {
      for (const [k, [story, holder, explanation]] of scenes.entries()) {
        const shift = (i + j + k) % group.length;
        const names = {A: group[shift], B: group[(shift + 1) % 3], C: group[(shift + 2) % 3]};
        const fill = text => text.replace(/\b[ABC]\b/g, role => names[role]);
        const key = names[holder];
        rounds.push([fill(story).replace("ITEM", object), [key, ...group.filter(name => name !== key)], fill(explanation)]);
      }
    }
  }
  return rounds;
}
