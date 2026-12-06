import { shuffled } from "./ui.js";

// The phrase anchors the word's sense and its grammatical role. The cue distinguishes
// plausible substitutes even when the learner has never encountered the quotation.
const patterns = [
  ["give me a home","give","find","build","Герой обращается к тому, кто мог бы предоставить ему дом в таком месте."],
  ["keep swimming","swimming","floating","diving","Продолжайте плыть вперёд. Альтернативы описывают удержание на воде и погружение."],
  ["there is no try","try","choice","delay","Йода отвергает саму идею попытки."],
  ["just met you","met","seen","called","Знакомство только что состоялось."],
  ["need roads","roads","bridges","rails","Док говорит о дорогах вообще."],
  ["take me out to the ball game","me","us","them","Героиня обращается к спутнику и просит взять на матч её саму."],
  ["wonder what you are","wonder","know","doubt","Говорящий с любопытством задаётся вопросом."],
  ["but now I see","see","hear","speak","Вторая способность противопоставлена слепоте."],
  ["choose to go","choose","hope","plan","Оратор подчёркивает момент сознательного выбора."],
  ["keep looking","looking","waiting","asking","Совет — продолжать поиск."],
  ["to dedicate a portion","dedicate","reserve","claim","Цель собрания — торжественно посвятить часть земли."],
  ["fear itself","fear","danger","risk","Автор называет само чувство страха."],
  ["shed much innocent blood","shed","spared","seen","Глагол обозначает пролитие крови."],
  ["admit that","admit","deny","suspect","Говорящий имеет в виду признание факта."],
  ["completely unprepared","unprepared","defenceless","inexperienced","Слово указывает на отсутствие подготовки."],
  ["synced and locked","locked","saved","copied","Память защищена блокировкой."],
  ["searching for someone","searching","waiting","calling","Герой пытается разыскать человека."],
  ["a kindred spirit","kindred","generous","restless","Речь о душевном родстве."],
  ["talking last night","talking","arguing","singing","Описана обычная беседа."],
  ["a dangerous quest","dangerous","difficult","distant","Подчёркнута опасность предприятия."],
  ["as long as I can remember","remember","tell","imagine","Героиня оглядывается на всё, что охватывает её память."],
  ["two minutes left","minutes","seconds","hours","До события остаётся пара минут."],
  ["broke my heart","broke","touched","won","Здесь речь о причинённой душевной боли."],
  ["follow our passions","follow","hide","question","Герои хотят руководствоваться своими увлечениями."],
  ["freedom of speech","speech","worship","assembly","Автор говорит о свободе выражать свои мысли словами."],
  ["form of government","government","authority","leadership","Имеется в виду форма государственного правления."],
  ["the right to vote","vote","stand","govern","Речь о подаче голоса на выборах."],
  ["men and women","women","children","boys","В оригинале названа вторая группа взрослых людей."],
  ["peace and prosperity","prosperity","security","stability","Рядом с миром названо процветание."],
  ["public opinion","opinion","support","trust","Речь о том, что люди в обществе думают."],
  ["federal government","federal","national","central","Подчёркнут уровень власти в федерации."],
  ["future generations","future","younger","past","Автор имеет в виду поколения, которые ещё придут."],
  ["at the same time","same","appointed","usual","Выражение указывает на одновременность."],
  ["all over the world","world","country","region","Речь о масштабе всей планеты."],
  ["in the middle of","middle","vicinity","depths","Образ помещает нас в середину чего-либо."],
  ["shook his head","shook","turned","lowered","Герой качнул головой из стороны в сторону."],
  ["closed his eyes","closed","raised","lowered","Веки сомкнулись."],
  ["opened the door","opened","locked","closed","Движение освобождает проход."],
  ["the people","people","leaders","voters","Говорящий имеет в виду народ в целом."],
  ["the country","country","capital","continent","Речь идёт о стране как целом."],
  ["the nation","nation","state","republic","Автор обращается к нации как сообществу людей."],
  ["the government","government","parliament","court","Названо правительство."],
  ["the constitution","constitution","charter","statute","Речь об основном законе государства."],
  ["the president","president","governor","minister","Назван президент."],
  ["the future","future","present","past","Автор смотрит вперёд во времени."],
  ["the past","past","present","future","Автор оглядывается на то, что уже произошло."],
  ["the truth","truth","evidence","verdict","Речь об истине как таковой."],
  ["the question","question","answer","explanation","Слово называет то, на что ещё предстоит ответить."],
  ["his voice","voice","tone","accent","В оригинале назван сам голос человека."],
  ["her voice","voice","tone","accent","В оригинале назван сам голос героини."],
  ["his face","face","forehead","chin","Речь о лице целиком."],
  ["her face","face","forehead","chin","Автор описывает лицо целиком."],
  ["the door","door","window","gate","В тексте речь именно о двери."],
  ["the street","street","square","courtyard","Место действия — улица."],
  ["the house","house","cottage","mansion","Для дома использовано общее название без уточнения размера."],
  ["we must","must","can","might","Говорящий подчёркивает необходимость."],
  ["we can","can","must","should","Говорящий подчёркивает, что действие в наших силах."],
  ["we shall","shall","could","might","Фраза представляет будущее как намерение или уверенный прогноз."],
  ["we should","should","can","might","Здесь речь о том, как следовало бы поступить."],
  ["I cannot","cannot","mustn't","shouldn't","Слово выражает невозможность, а не совет или запрет."],
  ["never","never","rarely","sometimes","Автор исключает все случаи."],
  ["always","always","usually","often","Автор говорит о постоянстве без исключений."],
  ["perhaps","perhaps","probably","certainly","Автор допускает возможность и оставляет степень уверенности открытой."],
  ["suddenly","suddenly","gradually","eventually","Изменение происходит внезапно."],
  ["already","already","still","finally","Автор отмечает, что к этому моменту событие уже произошло."],
  ["our","our","their","your","Выберите принадлежность группе, в которую включает себя говорящий."],
  ["your","your","our","their","Говорящий указывает на принадлежность собеседнику."],
  ["their","their","our","your","Принадлежность относится к тем, о ком говорят в третьем лице."],
  ["my","my","your","our","Говорящий относит предмет к себе лично."],
  ["the sound of","sound","echo","rhythm","Назван звук вообще, без уточнения повтора или ритма."],
];
const words = /[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;
export function choiceGap(q) {
  const lower = q.line.toLowerCase();
  for (const [phrase, target, a, b, hint] of patterns) {
    const start = lower.indexOf(phrase.toLowerCase());
    if (start < 0 || /[a-z’'-]/i.test(lower[start - 1] || "") || /[a-z’'-]/i.test(lower[start + phrase.length] || "")) continue;
    const line = q.line.replace(words, word => word.toLowerCase() === target ? "_____" : word);
    if (line === q.line) continue;
    return { target, line, distractors: [a, b], hint };
  }
  return null;
}
export function exercise(q) {
  const gap = choiceGap(q);
  if (gap) return { ...gap, options: shuffled([gap.target, ...gap.distractors]) };
  // In the archive the learner has just read this text. Test unaided recall when
  // there is no verified set of alternatives for this passage.
  const tokens = q.line.match(words);
  const target = (tokens.find(w => w.length >= 5) || tokens[0]).toLowerCase();
  return { target, line: q.line.replace(words, w => w.toLowerCase() === target ? "_____" : w),
    hint: "Вспомните слово из прочитанного отрывка.", options: [] };
}
