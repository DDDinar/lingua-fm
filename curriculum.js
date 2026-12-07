import practiceA from "./course/practice-a.js";
import practiceB from "./course/practice-b.js";
import practiceC from "./course/practice-c.js";
import expansion from './course/expansion.js';
import { reasons } from './course/reasons.js';
import a1 from './course/a1.js';
import a2 from './course/a2.js';
import b1 from './course/b1.js';
import b2 from './course/b2.js';
import c1 from './course/c1.js';
import c2 from './course/c2.js';
import communication from './course/communication.js';
import {originalTables} from './course/original-tables.js';
import {practiceFor} from './course/model.js';

// Explanations, example sentences and practice items written for this course.
const britishCouncil = (title, path) => ({
  title: 'British Council · ' + title,
  url: 'https://learnenglish.britishcouncil.org/free-resources/grammar/' + path,
});

const murphy = (units) => ({
  title: 'Raymond Murphy · English Grammar in Use, ' + units,
  url: 'https://assets.cambridge.org/97811084/57651/toc/9781108457651_toc.pdf',
});

const learnerErrors = {
  title: 'Cambridge Grammar · Common mistakes in English',
  url: 'https://dictionary.cambridge.org/grammar/british-grammar/common-mistakes-in-english',
};

function section(title, body, examples) {
  return { title, body, examples: examples.map(([en, ru]) => ({ en, ru })) };
}

const originalLessons = [
  {
    id: 'articles', title: 'Артикли в разговоре', level: 'A1',
    summary: 'Как показать собеседнику, говорите ли вы о любом предмете или об одном конкретном.',
    sections: [
      section('Первое знакомство', 'Представьте, что вы описываете находку. Сначала собеседник слышит о ней впервые. Перед одним исчисляемым предметом поставьте a или an. При следующем упоминании the подскажет, что речь идёт о той же вещи.', [
        ['I found a key. The key was under my chair.', 'Я нашла ключ. Он лежал под моим стулом.'],
      ]),
      section('Слушайте начало слова', 'Форма зависит от первого звука следующего слова. Университет по-английски начинается со звука /j/, как русское «й». В слове hour букву h вообще не слышно. Если перед существительным стоит прилагательное, прислушайтесь к нему.', [
        ['We have a useful map and an old radio.', 'У нас есть полезная карта и старое радио.'],
        ['It takes an hour.', 'Это занимает час.'],
      ]),
      section('Профессия и общие высказывания', 'Когда называете профессию одного человека, поставьте a или an. Когда говорите обо всей группе, обычно подойдёт множественное число без артикля. Притяжательное слово my уже занимает место артикля.', [
        ['My sister is a pilot. Pilots practise in simulators.', 'Моя сестра работает пилотом. Пилоты тренируются на тренажёрах.'],
      ]),
    ],
    sources: [britishCouncil('Articles', 'a1-a2-grammar/articles-a-an-the'), murphy('units 71–75')],
  },
  {
    id: 'present-simple', title: 'Привычки в Present Simple', level: 'A1',
    summary: 'Расскажите о своём обычном дне и спросите другого человека о его расписании.',
    sections: [
      section('Действие повторяется', 'Present Simple подходит для привычек, постоянных занятий и общеизвестных фактов. С I, you, we, they берите словарную форму глагола. С he, she, it добавляйте -s, а после шипящих окончаний обычно -es.', [
        ['We fix bikes. Jo fixes radios.', 'Мы чиним велосипеды. Джо чинит радиоприёмники.'],
      ]),
      section('Одна отметка на предложение', 'В вопросе с обычным глаголом перед подлежащим появляется do или does. В отрицании — don’t или doesn’t. Окончание третьего лица уже учтено в does, поэтому следующий глагол возвращается к словарной форме.', [
        ['Does your cousin teach here?', 'Ваш двоюродный брат здесь преподаёт?'],
        ["He doesn't teach on Fridays.", 'По пятницам он не преподаёт.'],
      ]),
      section('Где поставить usually', 'Наречия частоты обычно ставят перед смысловым глаголом или после am, is, are. Выражения вроде twice a week удобно поставить в конце. Так можно рассказать, насколько регулярно что-то происходит.', [
        ['Our host usually arrives early. She is always ready.', 'Наша ведущая обычно приходит рано. Она всегда готова.'],
      ]),
    ],
    sources: [britishCouncil('Present simple', 'a1-a2/present-simple'), murphy('units 2–3')],
  },
  {
    id: 'time-prepositions', title: 'Время с at, on и in', level: 'A1',
    summary: 'Договоритесь о встрече с точностью до часа и дня.',
    sections: [
      section('Часы и дни', 'Если на расписании указано точное время, подойдёт at. Для дня недели или даты нужно on. День остаётся главным ориентиром и в сочетаниях вроде on Tuesday evening.', [
        ['The reading starts at six on Thursday evening.', 'Чтение начинается в четверг вечером в шесть.'],
      ]),
      section('Месяц, сезон, часть дня', 'С месяцами, годами и сезонами используйте in. Те же правила действуют для in the morning и in the evening. Полезно отдельно запомнить устойчивое сочетание at night, когда речь о ночном времени вообще.', [
        ['We record in the evening and broadcast at night.', 'Мы записываем вечером, а выпускаем в эфир ночью.'],
        ['The station opened in March.', 'Станция открылась в марте.'],
      ]),
      section('Next и last уже задают время', 'Если next Friday означает «в следующую пятницу», ставьте выражение прямо в предложение. Так же устроены last week, this morning и every Monday. Для тренировки замените on Friday на next Friday и прочитайте фразу целиком.', [
        ['The band plays here every Friday. I’ll come next Friday.', 'Группа играет здесь каждую пятницу. Я приду в следующую пятницу.'],
      ]),
    ],
    sources: [britishCouncil('Prepositions of time', 'a1-a2-grammar/prepositions-of-time-at-in-on'), murphy('unit 121')],
  },
  {
    id: 'countability', title: 'Что можно посчитать', level: 'A2',
    summary: 'Закажите два кофе, попросите совета и узнайте, сколько осталось времени.',
    sections: [
      section('Штуки и количество', 'Исчисляемое слово допускает число и форму множественного числа. У неисчисляемого слова обычно есть только форма единственного числа. В английском к таким словам относятся information, advice, furniture и equipment. Проверить слово в словаре помогут пометы [C] и [U].', [
        ['The equipment is heavy. The speakers are light.', 'Оборудование тяжёлое. Колонки лёгкие.'],
      ]),
      section('Как выразить единицу', 'Возьмите единицу измерения или упаковку. Совет можно назвать a piece of advice. Кофе как напиток неисчисляем, а в заказе two coffees означает две порции. Выбор зависит от того, что именно вы считаете.', [
        ['I need two pieces of advice before the interview.', 'Перед интервью мне нужны два совета.'],
        ['Two coffees, please.', 'Два кофе, пожалуйста.'],
      ]),
      section('Much и many', 'В вопросе о количестве используйте how many с исчисляемыми словами во множественном числе и how much с неисчисляемыми. В обычном утвердительном предложении a lot of сочетается с обоими типами.', [
        ['How many tickets do we need? How much time do we have?', 'Сколько билетов нам нужно? Сколько у нас времени?'],
      ]),
    ],
    sources: [britishCouncil('Countable and uncountable nouns', 'a1-a2/nouns-countable-uncountable'), learnerErrors, murphy('units 69–70, 87')],
  },
  {
    id: 'questions', title: 'Кто кого спросил?', level: 'A2',
    summary: 'Составьте прямой вопрос и услышьте разницу между Who called? и Who did you call?',
    sections: [
      section('Обычный глагол', 'Если вопрос касается времени, места или объекта действия, поставьте вопросительное слово первым. Затем идут do, does или did, подлежащее и смысловой глагол. Did уже обозначает прошедшее время.', [
        ['When did the shop close?', 'Когда закрылся магазин?'],
      ]),
      section('С be и can', 'У глагола be поменяйте местами подлежащее и форму am, is или are. Модальный глагол can тоже сам выходит вперёд. Если есть вопросительное слово, оно занимает самое первое место.', [
        ['Where are the spare keys?', 'Где запасные ключи?'],
        ['How can I help?', 'Как я могу помочь?'],
      ]),
      section('Кто выполнил действие', 'Чтобы узнать, кто сам совершил действие, замените имя на who и сохраните порядок утверждения. Чтобы узнать, на кого направлено действие, оставьте исполнителя в вопросе и добавьте вспомогательный глагол.', [
        ['Who invited Mara?', 'Кто пригласил Мару?'],
        ['Who did Mara invite?', 'Кого пригласила Мара?'],
      ]),
    ],
    sources: [britishCouncil('Question forms', 'a1-a2/question-forms'), murphy('unit 49')],
  },
  {
    id: 'verb-patterns', title: 'Глагол после глагола', level: 'A2',
    summary: 'Запомните готовые сочетания enjoy doing, decide to do и can do.',
    sections: [
      section('Первый глагол задаёт форму', 'После enjoy, finish и avoid ставьте следующий глагол в форме на -ing. Записывайте глагол вместе с примером. Тогда при слове enjoy легче вспомнить целую модель.', [
        ['I enjoy mixing sounds. We finished editing at six.', 'Мне нравится смешивать звуки. Мы закончили монтаж в шесть.'],
      ]),
      section('Планы и решения', 'После want, hope, plan и decide используется to с начальной формой глагола. Сравните, как в одном разговоре уже знакомое занятие сочетается с планом на будущее.', [
        ['We enjoy drawing and plan to open a studio.', 'Мы любим рисовать и планируем открыть студию.'],
      ]),
      section('После can', 'Модальные глаголы can, should и must присоединяют начальную форму напрямую. Произнесите рядом I want to sing и I can sing. В первой фразе слышна связка to, во второй после can сразу начинается действие.', [
        ['She can mix the track. She wants to try.', 'Она умеет сводить трек. Она хочет попробовать.'],
      ]),
    ],
    sources: [britishCouncil('Verbs followed by -ing or infinitive', 'a1-a2/verbs-followed-ing-or-infinitive'), murphy('units 26, 53–54')],
  },
  {
    id: 'present-perfect', title: 'Present Perfect и Past Simple', level: 'B1',
    summary: 'Спросите об опыте, перейдите к деталям и расскажите, как давно вы чем-то занимаетесь.',
    sections: [
      section('Опыт до настоящего момента', 'Когда важно, случалось ли что-либо за всю жизнь до сегодняшнего дня, используйте have или has и третью форму глагола. Ever означает «когда-нибудь». После ответа можно узнать подробности уже об одном событии в прошлом.', [
        ['Have you ever played live? When did you first go on stage?', 'Вы когда-нибудь играли перед публикой? Когда вы впервые вышли на сцену?'],
      ]),
      section('У события есть прошлая дата', 'Yesterday, last autumn и in 2019 помещают событие в законченный период. В таком сообщении нужен Past Simple. У неправильного глагола различайте вторую и третью формы, например wrote и written.', [
        ['I wrote this tune last autumn. I’ve written three tunes so far this year.', 'Я написал эту мелодию прошлой осенью. В этом году я уже написал три мелодии.'],
      ]),
      section('Точка отсчёта и длительность', 'Для состояния, которое началось раньше и сохраняется сейчас, удобно употребить Present Perfect. Since указывает начало периода, for — его длительность. Вопрос how long помогает узнать, сколько времени прошло.', [
        ['I’ve known Lina since May. We’ve been friends for several months.', 'Я знаю Лину с мая. Мы дружим несколько месяцев.'],
      ]),
    ],
    sources: [britishCouncil('Present perfect', 'b1-b2/present-perfect'), murphy('units 7–8, 11–14')],
  },
  {
    id: 'modals', title: 'Обязательно, можно, запрещено', level: 'B1',
    summary: 'Разберитесь в правилах студии и скажите, когда у человека есть выбор.',
    sections: [
      section('Требование', 'Must и have to позволяют выразить необходимость. При пересказе правила часто удобно have to. У have меняется форма в зависимости от подлежащего и времени. Событие в прошлом требует had to.', [
        ['Everyone has to show a pass. Yesterday I had to show mine twice.', 'Все должны предъявлять пропуск. Вчера мне пришлось предъявить свой дважды.'],
      ]),
      section('Выбор или запрет', 'Отрицание сильно меняет смысл. Don’t have to означает, что действие добровольное. Mustn’t означает запрет. Сначала решите, разрешено ли человеку выполнить действие по своей воле, и только потом выбирайте выражение.', [
        ["You don't have to sing today. You can listen.", 'Сегодня петь необязательно. Можно послушать.'],
        ["You mustn't film this rehearsal.", 'Снимать эту репетицию запрещено.'],
      ]),
      section('Разрешение', 'Can удобно использовать, чтобы спросить разрешения или его дать. После can, must и mustn’t ставьте глагол в начальной форме. Для вежливой просьбы подойдёт could I, а более официально прозвучит may I.', [
        ['Could I use this microphone? Yes, you can.', 'Можно мне воспользоваться этим микрофоном? Да, конечно.'],
      ]),
    ],
    sources: [britishCouncil('Permission and obligation', 'b1-b2/modals-permission-obligation'), murphy('units 31–32, 37')],
  },
  {
    id: 'conditionals', title: 'Если всё пойдёт по плану', level: 'B1',
    summary: 'Поговорите об обычном результате, реальном плане и воображаемой ситуации.',
    sections: [
      section('То, что происходит регулярно', 'Когда обе части описывают закономерность или привычный порядок вещей, подойдёт Present Simple в обеих частях. If здесь близко по смыслу к «каждый раз, когда».', [
        ['If a cable breaks, the studio technician replaces it.', 'Если рвётся кабель, студийный техник его заменяет.'],
      ]),
      section('Реальный план на будущее', 'В обычном условии после if используйте настоящее время даже при разговоре о завтрашнем дне. Для будущего результата подойдёт will с глаголом. Порядок частей можно менять.', [
        ['If the hall opens early, we’ll check the lights.', 'Если зал откроется рано, мы проверим свет.'],
      ]),
      section('Воображаемое настоящее', 'Чтобы пофантазировать о ситуации, которая сейчас не соответствует действительности, поставьте Past Simple после if и would с начальной формой в результате. Прошедшая форма здесь создаёт дистанцию от реальности.', [
        ['If I owned the hall, I would hold concerts every week.', 'Если бы этот зал принадлежал мне, я бы проводила концерты каждую неделю.'],
      ]),
    ],
    sources: [britishCouncil('Zero, first and second conditionals', 'b1-b2/conditionals-zero-first-second'), murphy('units 25, 38–39')],
  },
  {
    id: 'reported-questions', title: 'Вопрос внутри фразы', level: 'B1',
    summary: 'Вежливо попросите информацию и перескажите вопрос другого человека.',
    sections: [
      section('Два уровня одного вопроса', 'Вежливое начало Could you tell me уже оформляет вопрос. Внутри идут вопросительное слово, подлежащее и сказуемое. Сравните порядок слов, сначала задав прямой вопрос вслух.', [
        ['Where is the exit? Could you tell me where the exit is?', 'Где выход? Подскажите, пожалуйста, где выход.'],
      ]),
      section('Вопрос с ответом «да» или «нет»', 'Если прямой вопрос начинается с is, can или do и обходится без вопросительного слова, в пересказе введите его с помощью if или whether. Затем сохраните порядок слов обычного утверждения.', [
        ['Nora asked if the room was free.', 'Нора спросила, свободна ли комната.'],
      ]),
      section('Время и точка зрения', 'При пересказе уже завершившегося разговора в прошлом часто сдвигается время. Местоимения тоже меняются в зависимости от того, кто говорил и кому. Если ситуация по-прежнему актуальна, настоящее время иногда сохраняется.', [
        ['“Where do you work?” He asked me where I worked.', '«Где ты работаешь?» Он спросил меня, где я работаю.'],
      ]),
    ],
    sources: [britishCouncil('Reported questions', 'b1-b2/reported-speech-questions'), murphy('units 47–50')],
  },
  {
    id: 'past-conditionals', title: 'Если бы тогда…', level: 'B2',
    summary: 'Объясните, как другое решение в прошлом могло бы изменить вчерашний или сегодняшний результат.',
    sections: [
      section('Сначала восстановите факты', 'Мы забыли карту и заблудились. Чтобы вообразить другую версию прошлого, после if поставьте had с третьей формой. Для воображаемого результата в прошлом используйте would have и третью форму.', [
        ['If we had packed the map, we would have found the cabin.', 'Если бы мы взяли карту, то нашли бы хижину.'],
      ]),
      section('Результат виден сейчас', 'Бывает, что условие относится к прошлому, а последствия ощущаются сейчас. Условие сохраняет had с третьей формой. В результате используйте would с начальной формой и укажите настоящее время словом now или today.', [
        ['If I had charged my phone, I could call a taxi now.', 'Если бы я зарядила телефон, сейчас я могла бы вызвать такси.'],
      ]),
      section('Что скрывается за сокращением', 'После подлежащего сокращение ’d может означать had или would. Посмотрите на следующий глагол. Перед третьей формой в условии восстанавливается had, а перед have в результате — would.', [
        ["If you'd asked, I'd have stayed.", 'Если бы ты попросил, я бы осталась.'],
      ]),
    ],
    sources: [britishCouncil('Third and mixed conditionals', 'b1-b2/conditionals-third-mixed'), murphy('unit 40')],
  },
  {
    id: 'contrast', title: 'Although, despite и in spite of', level: 'B2',
    summary: 'Соедините две неожиданные детали так, чтобы читатель сразу уловил их связь.',
    sections: [
      section('Когда есть целое предложение', 'Хотите передать «хотя» и назвать, кто что делал? После although или even though поставьте подлежащее и сказуемое. Главная часть может стоять первой или второй.', [
        ['Although the hall was empty, the quartet played the whole set.', 'Хотя зал был пуст, квартет сыграл всю программу.'],
      ]),
      section('Когда достаточно названия', 'После despite и in spite of подойдут существительное, местоимение или действие в форме на -ing. В сочетании in spite of три слова. После despite дополнение ставится сразу.', [
        ['Despite the noise, I heard every note.', 'Несмотря на шум, я слышала каждую ноту.'],
        ['In spite of missing a train, we arrived early.', 'Несмотря на то, что мы пропустили поезд, мы приехали рано.'],
      ]),
      section('Переформулируйте мысль', 'Попробуйте передать один смысл двумя способами. Из слов the traffic was heavy можно сделать именную группу the heavy traffic. Такая замена помогает выбирать союз или предлог по конструкции всей фразы.', [
        ['We arrived on time although the traffic was heavy.', 'Мы приехали вовремя, хотя движение было плотным.'],
        ['We arrived on time despite the heavy traffic.', 'Мы приехали вовремя, несмотря на плотное движение.'],
      ]),
    ],
    sources: [britishCouncil('Contrasting ideas', 'b1-b2/contrasting-ideas-although-despite-others'), murphy('unit 113')],
  },
];

// Each item targets one distinction. The context makes its intended meaning explicit.
const itemBank = {
  'articles': [
    ['Lea is ___. Она называет свою профессию.', ['a engineer', 'an engineer', 'engineer'], 1, 'Engineer начинается с гласного звука. Перед профессией одного человека ставим an.'],
    ['I bought a postcard. ___ postcard shows an old bridge. Речь о той же открытке.', ['A', 'An', 'The'], 2, 'Собеседник уже знает, какую открытку вы описываете. Повторное упоминание оформляется с the.'],
    ['We need ___. Подойдёт любой USB-кабель.', ['a USB cable', 'an USB cable', 'USB cable'], 0, 'Начало USB произносится /juː/. Первый звук согласный /j/, поэтому нужен a.'],
    ['Как сказать «Я люблю книги вообще»?', ['I love these books.', 'I love reading books.', 'I love that book.'], 1, 'Books без артикля обозначает книги вообще. These books и that book указывают на конкретные книги.'],
  ],
  'present-simple': [
    ['Rita ___ the door at nine every morning.', ['open', 'opening', 'opens'], 2, 'Rita заменяется на she. В утвердительном предложении к open добавляется -s.'],
    ['Does this button ___ the recording?', ['stop', 'stops', 'stopping'], 0, 'Форма does уже показывает третье лицо. После подлежащего нужна начальная форма stop.'],
    ['The twins ___ live near the station.', ["doesn't", "don't", "isn't"], 1, 'The twins — это they. Отрицание Present Simple строится с don’t и начальной формой live.'],
    ['Как спросить, во сколько ваш сосед обычно ужинает?', ['What time does your neighbour eats dinner?', 'What time do your neighbour eat dinner?', 'What time does your neighbour eat dinner?'], 2, 'Your neighbour обозначает одного человека. В вопросе ставим does перед подлежащим и оставляем eat без окончания.'],
  ],
  'time-prepositions': [
    ['The last train leaves ___ 23:10.', ['at', 'in', 'on'], 0, '23:10 — точное время на часах. Его вводит at.'],
    ['The festival takes place ___ July.', ['on', 'in', 'at'], 1, 'Название месяца без конкретного дня требует in.'],
    ['The workshop is ___ Sunday afternoon.', ['at', 'in', 'on'], 2, 'В сочетании Sunday afternoon назван конкретный день недели. Подойдёт on, хотя для afternoon без названия дня обычно нужно in the afternoon.'],
    ['See you ___. Вы встретитесь в следующий вторник.', ['next Tuesday', 'on next Tuesday', 'in next Tuesday'], 0, 'Next Tuesday само отвечает на вопрос «когда?». Здесь достаточно See you next Tuesday.'],
  ],
  'countability': [
    ['How ___ furniture can we fit in the van?', ['many', 'much', 'few'], 1, 'Furniture относится к неисчисляемым словам. Количество спрашивают с how much.'],
    ['Попросите дать один совет. Could you give me ___?', ['a piece of an advice', 'a piece of advices', 'a piece of advice'], 2, 'Advice неисчисляемо. Одну отдельную рекомендацию обозначает a piece of advice.'],
    ['All the equipment ___ in the next room.', ['is', 'are', 'have been'], 0, 'Equipment обозначает оборудование как целое и согласуется с формой единственного числа is.'],
    ['How ___ microphones are working?', ['much', 'many', 'little'], 1, 'Микрофоны можно пересчитать по одному. Перед их формой множественного числа используем how many.'],
  ],
  'questions': [
    ['Спросите, где они нашли ключ. Where ___ the key?', ['did they found', 'they did find', 'did they find'], 2, 'В прямом вопросе did стоит перед they. После подлежащего нужен find в начальной форме.'],
    ['Редактор кому-то позвонил. Как узнать, кому?', ['Who did the editor call?', 'Who called the editor?', 'Who the editor called?'], 0, 'Редактор выполняет действие, поэтому он остаётся подлежащим после did. Who обозначает того, кому он позвонил.'],
    ['Пропуск лежит на столе. Задайте прямой вопрос о месте. Where ___?', ['the pass is', 'is the pass', 'the pass be'], 1, 'У be уже есть форма is. В прямом вопросе она выходит перед the pass.'],
    ['Кто-то открыл окно. Спросите именно об исполнителе действия.', ['Who did the window open for?', 'Who left the window open?', 'Who opened the window?'], 2, 'Who заменяет исполнителя действия. После who сразу идёт opened, как в утверждении Alex opened the window.'],
  ],
  'verb-patterns': [
    ['My brother enjoys ___ short interviews.', ['recording', 'to record', 'record'], 0, 'Enjoy присоединяет действие в форме на -ing. Целиком сочетание звучит как enjoys recording.'],
    ['We decided ___ a quieter room.', ['booking', 'to book', 'book'], 1, 'После decide используйте to и начальную форму. Сочетание decided to book означает «решили забронировать».'],
    ['She can ___ the guest list.', ['to check', 'checking', 'check'], 2, 'Can присоединяет начальную форму check напрямую.'],
    ['Please avoid ___ the red switch.', ['touching', 'to touch', 'touch'], 0, 'Avoid требует форму на -ing. Запомните сочетание avoid touching, «старайтесь не прикасаться».'],
  ],
  'present-perfect': [
    ['The poet ___ this letter in 1986.', ['writes', 'wrote', 'has written'], 1, 'In 1986 задаёт законченный период для события. Прошедшая форма write — wrote.'],
    ['I have known Ada ___ my first day at work.', ['for', 'during', 'since'], 2, 'My first day at work задаёт точку отсчёта. Since связывает её с настоящим.'],
    ['I have lived on this street ___ twelve years.', ['for', 'since', 'from'], 0, 'Twelve years — длина периода. For показывает, сколько времени длится ситуация.'],
    ['Have you ever ___ a violin?', ['broke', 'broken', 'break'], 1, 'После have нужна третья форма. Формы глагола — break, broke, broken.'],
  ],
  'modals': [
    ['The sign says “Recording prohibited”. Visitors ___ record here.', ["don't have to", 'can', "mustn't"], 2, 'Знак прямо запрещает запись. Mustn’t выражает запрет, тогда как don’t have to оставило бы посетителю выбор.'],
    ['A ticket is optional. You ___ buy one, but you can if you like.', ["don't have to", "mustn't", 'have to'], 0, 'Optional означает, что решение за вами. Don’t have to снимает обязанность и сохраняет возможность купить билет.'],
    ['The lift was broken last night. We ___ use the stairs.', ['have to', 'had to', 'will have to'], 1, 'Речь о необходимости вчера вечером. Для обязанности в прошлом употребляется had to.'],
    ['May I ___ your charger for a minute?', ['to borrow', 'borrowing', 'borrow'], 2, 'В вопросе о разрешении после модального may и подлежащего ставим начальную форму borrow.'],
  ],
  'conditionals': [
    ['If the printer ___ tomorrow, I’ll send paper copies.', ['works', 'worked', 'will work'], 0, 'В обычном условии о будущем после if берём Present Simple. Будущий результат уже выражен через I’ll.'],
    ['I don’t have a balcony. If I ___ one, I would grow herbs there.', ['have', 'had', 'will have'], 1, 'Говорящий представляет другую ситуацию сейчас. В условии ставим Past Simple — had.'],
    ['If we had a second microphone, we ___ both guests. Но микрофон сейчас один.', ['will record', 'recorded', 'could record'], 2, 'Could record выражает возможность в воображаемой ситуации. If we had здесь относится к настоящему.'],
    ['Вы описываете постоянное правило. If a studio key goes missing, the manager ___ the lock every time.', ['changes', 'change', 'changing'], 0, 'Обе части говорят о привычном порядке действий. The manager соответствует he или she, поэтому в Present Simple требуется changes.'],
  ],
  'reported-questions': [
    ['Could you tell me where ___?', ['does the queue start', 'the queue starts', 'starts the queue'], 1, 'Вопросительный порядок уже есть в Could you tell me. После where внутри фразы ставим the queue перед starts.'],
    ['“Is the studio open?” He asked me ___ the studio was open.', ['what', 'that', 'whether'], 2, 'На исходный вопрос можно ответить «да» или «нет». Его косвенную форму вводит whether или if.'],
    ['“Where did Lina go?” Дополните пересказ. She asked where ___.', ['Lina had gone', 'had Lina gone', 'did Lina go'], 0, 'Внутри пересказанного вопроса сначала ставим Lina. Had gone обозначает событие, предшествовавшее вопросу.'],
    ['“Can you hear me?” Ava asked us. Как пересказать её вопрос?', ['Ava asked us could we hear her.', 'Ava asked us if we could hear her.', 'Ava asked us that could we hear her.'], 1, 'Нужны if и прямой порядок we could. Местоимение me из слов Авы в пересказе меняется на her.'],
  ],
  'past-conditionals': [
    ['We missed the ferry yesterday. If we ___ five minutes earlier, we would have caught it.', ['would have left', 'have left', 'had left'], 2, 'Вчерашний отъезд уже нельзя изменить. Воображаемое условие о прошлом выражает had left.'],
    ['If she had saved the file before the crash, she ___ her work. Работа пропала при вчерашнем сбое.', ["wouldn't have lost", "won't lose", "doesn't lose"], 0, 'Воображаемый результат относится к завершённому событию в прошлом. Нужна форма would not have lost.'],
    ['If I had learned Italian as a child, I could understand this interview now. Когда проявился бы результат?', ['Только в детстве, за годы учёбы.', 'Сейчас, во время интервью.', 'Только после окончания интервью.'], 1, 'Had learned относит условие к детству, а could understand и now показывают, что речь о возможности понимать прямо сейчас.'],
    ["Раскройте оба сокращения в If she’d listened, she’d have noticed.", ['If she would have listened, she had noticed.', 'If she had listened, she had already noticed.', 'If she had listened, she would have noticed.'], 2, 'В условии перед listened сокращение означает had. В результате перед have noticed оно означает would.'],
  ],
  'contrast': [
    ['___ it was snowing, the audience stayed outside.', ['Although', 'Despite', 'In spite of'], 0, 'После пропуска стоит целое предложение it was snowing. Его может ввести союз although.'],
    ['We heard the solo ___ the noise from the street.', ['although', 'despite', 'even though'], 1, 'The noise from the street — именная группа. После despite она может стоять сразу.'],
    ['Сал ответила ясно, хотя нервничала. ___ feeling nervous, Sal gave a clear answer.', ['As opposed to', 'On account of', 'In spite of'], 2, 'Устойчивое выражение in spite of присоединяет feeling nervous. Ещё один возможный вариант этой конструкции — despite feeling nervous.'],
    ['Сохраните смысл «Хотя поезд опоздал, мы успели на концерт».', ['Despite the train delay, we made it to the concert.', 'Because of the train delay, we made it to the concert.', 'We made it to the concert before the train was delayed.'], 0, 'Опоздание поезда могло помешать, но результат оказался благоприятным. Именно эту связь передаёт despite the train delay.'],
  ],
};

const originalQuestions = Object.entries(itemBank).flatMap(([lesson, items]) =>
  items.map(([prompt, options, answer, explanation], index) => ({
    id: lesson + '-' + (index + 1), lesson, prompt, options, answer, explanation,
  }))
);

const newUnits = [...a1, ...a2, ...b1, ...b2, ...c1, ...c2, ...communication, ...expansion];
export const expansionIds = new Set(expansion.map(u => u.lesson.id));
export const lessons = [
  ...originalLessons.map(lesson => ({
    ...lesson, table: {headers: ['Конструкция', 'Когда использовать', 'Пример'], rows: originalTables[lesson.id]},
  })),
  ...newUnits.map(unit => unit.lesson),
].map(lesson => ({...lesson, reason: reasons[lesson.id]})).sort((a, b) => a.level.localeCompare(b.level));

export const lessonQuizSize = 20;
export const lessonPassCount = count => Math.ceil(count * 0.75);
const extraItems = {...practiceA, ...practiceB, ...practiceC};
export const questions = [
  ...originalQuestions, ...newUnits.flatMap(practiceFor),
  ...lessons.flatMap(lesson => practiceFor({lesson, items: extraItems[lesson.id], firstNumber: 5})),
];
