import { conversationPhrases } from "./data/conversation-phrases.js";
import { entries } from './data/vocabulary-data.js';

export const quotes = [
  {
    id: 'nemo', kind: 'film', title: 'Finding Nemo', by: 'Dory · Ellen DeGeneres', year: 2003,
    line: 'Just keep swimming.', ru: 'Просто плыви дальше.',
    note: 'Дори ободряет спутника. Сочетание keep с формой на -ing передаёт продолжение действия. Слово just делает совет коротким и ободряющим. Попробуйте дать такой же совет человеку, который учится игре на гитаре.',
    example: 'Keep practising that last chord.', exampleRu: 'Продолжай отрабатывать этот последний аккорд.',
    url: 'https://movies.disney.com/finding-nemo',
  },
  {
    id: 'yoda', kind: 'film', title: 'The Empire Strikes Back', by: 'Yoda · Frank Oz', year: 1980,
    line: 'Do. Or do not. There is no try.', ru: 'Делай. Или не делай. Попытки не существует.',
    note: 'Йода обращается к Люку. Повелительная форма начинается с глагола без подлежащего. Полное do not звучит категорично. В повседневных инструкциях часто слышно короткое don’t перед глаголом.',
    example: 'Take your time. Don’t rush.', exampleRu: 'Дай себе время. Не торопись.',
    url: 'https://www.starwars.com/databank/yoda',
  },
  {
    id: 'up', kind: 'film', title: 'Up', by: 'Dug · Bob Peterson', year: 2009,
    line: 'I have just met you and I love you.', ru: 'Я только что с тобой познакомился и уже тебя люблю.',
    note: 'Пёс Даг говорит о знакомстве, которое произошло мгновение назад. В Present Perfect слово just обычно стоит между have и третьей формой глагола. У meet эта форма звучит как met. Теперь сообщите о только что полученном сообщении.',
    example: 'I’ve just received your message.', exampleRu: 'Я только что получил твоё сообщение.',
    url: 'https://news.disney.com/disney-pixar-quotes-to-inspire-your-day',
  },
  {
    id: 'future', kind: 'film', title: 'Back to the Future', by: 'Doc Brown · Christopher Lloyd', year: 1985,
    line: 'Where we’re going, we don’t need roads.', ru: 'Там, куда мы направляемся, дороги нам не понадобятся.',
    note: 'Док начинает с места назначения. Внутри where we’re going подлежащее we стоит перед глаголом. Для прямого вопроса порядок меняется. Сравните с Where are we going?',
    example: 'Where we’re staying, everybody knows my sister.', exampleRu: 'Там, где мы остановились, все знают мою сестру.',
    url: 'https://www.backtothefuture.com/news/2023/3/28/where-were-going-we-dont-need-roads-north-american-tour-to-launch-summer-2024',
  },
  {
    id: 'ball-game', kind: 'music', title: 'Take Me Out to the Ball Game', by: 'Jack Norworth · Albert Von Tilzer', year: 1908,
    line: 'Take me out to the ball game.', ru: 'Своди меня на бейсбол.',
    note: 'Героиня просит спутника взять её на матч. В сочетании take someone out местоимение ставится между глаголом и частицей out. Добавьте to, если хотите назвать место или событие.',
    example: 'My aunt took us out to the theatre.', exampleRu: 'Тётя сводила нас в театр.',
    url: 'https://www.loc.gov/exhibits/baseballs-greatest-hits/take-me-out-the-ball-game.html',
  },
  {
    id: 'the-star', kind: 'music', title: 'Twinkle, Twinkle, Little Star', by: 'Jane Taylor · слова', year: 1806,
    line: 'How I wonder what you are!', ru: 'Как же мне интересно, что ты такое!',
    note: 'За wonder может следовать косвенный вопрос. Прямой вопрос What are you? внутри фразы превращается в what you are. По той же схеме можно вслух задуматься, где сейчас друг.',
    example: 'I wonder where Jamie is.', exampleRu: 'Интересно, где сейчас Джейми.',
    url: 'https://www.gutenberg.org/files/77549/77549-h/77549-h.htm',
  },
  {
    id: 'grace', kind: 'music', title: 'Amazing Grace', by: 'John Newton · слова', year: 1779,
    line: 'Was blind, but now I see.', ru: 'Я был слеп, но теперь вижу.',
    note: 'В гимне but связывает прошлое и настоящее. Поэтическая строка продолжает предыдущую, поэтому её начальное I опущено. В самостоятельной разговорной фразе поставьте подлежащее перед was.',
    example: 'I was nervous, but now I feel ready.', exampleRu: 'Я волновалась, но теперь чувствую, что готова.',
    url: 'https://cowperandnewtonmuseum.org.uk/amazing-grace/',
  },
  {
    id: 'range', kind: 'music', title: 'A Home on the Range', by: 'Народная версия в сборнике John A. Lomax', year: 1910,
    line: 'Oh, give me a home where the buffalo roam.', ru: 'О, дайте мне дом там, где бродят бизоны.',
    note: 'Говорящий описывает место через то, что там происходит. После a home слово where вводит маленькое предложение со своим подлежащим и глаголом. Опишите так кафе, в которое хочется вернуться.',
    example: 'We found a café where the owner roasts the beans.', exampleRu: 'Мы нашли кафе, где хозяин сам обжаривает зёрна.',
    url: 'https://songofamerica.net/wp-content/uploads/2025/09/LOMAX_1910_Cowboy-Songs.pdf#page=71',
  },
  {
    id: 'rice', kind: 'speech', title: 'Address at Rice University', by: 'John F. Kennedy', year: 1962,
    line: 'We choose to go to the Moon.', ru: 'Мы решаем полететь на Луну.',
    note: 'Кеннеди подчёркивает осознанное решение. Когда после choose вы называете выбранное действие, используйте to и начальную форму глагола. В прошедшем времени меняется choose → chose.',
    example: 'We chose to travel by train.', exampleRu: 'Мы решили поехать поездом.',
    url: 'https://www.nasa.gov/image-article/president-john-f-kennedy-rice-university/',
  },
  {
    id: 'stanford', kind: 'speech', title: 'Stanford Commencement Address', by: 'Steve Jobs', year: 2005,
    line: 'If you haven’t found it yet, keep looking.', ru: 'Если вы пока этого не нашли, продолжайте искать.',
    note: 'Yet в конце отрицания с Present Perfect означает «пока ещё». Поиск продолжается до сих пор. В первой части стоит вспомогательный have и found, третья форма find. Вторая часть даёт совет.',
    example: 'If you haven’t booked a room yet, try this hotel.', exampleRu: 'Если вы пока не забронировали номер, попробуйте этот отель.',
    url: 'https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says',
  },
  {
    id: 'gettysburg', kind: 'speech', title: 'Gettysburg Address', by: 'Abraham Lincoln', year: 1863,
    line: 'We have come to dedicate a portion of it.', ru: 'Мы пришли, чтобы посвятить часть этой земли.',
    note: 'Линкольн объясняет, зачем люди собрались на поле сражения. Инфинитив to dedicate отвечает на вопрос «с какой целью?». Вы можете так же объяснить цель самого обычного визита.',
    example: 'I’ve come to return your dictionary.', exampleRu: 'Я пришла вернуть тебе словарь.',
    url: 'https://www.archives.gov/files/historical-docs/doc-content/images/civil-war-gettysburg-address.pdf',
  },
  {
    id: 'roosevelt', kind: 'speech', title: 'First Inaugural Address', by: 'Franklin D. Roosevelt', year: 1933,
    line: 'The only thing we have to fear is fear itself.', ru: 'Единственное, чего нам стоит бояться, — это сам страх.',
    note: 'В fear itself слово itself усиливает предыдущее существительное и означает «сам страх». Для людей этому соответствуют herself, himself и другие формы. Основной смысл фразы сохраняется, если убрать усиление.',
    example: 'The singer herself answered my question.', exampleRu: 'На мой вопрос ответила сама певица.',
    url: 'https://www.fdrlibrary.org/first-inaugural-curriculum-hub',
  },
];

// Broad British English transcriptions. Card IDs stay stable when a deck is reordered.
function deck(theme, rows) {
  return rows.map(([id, en, ru, ipa, example, exampleRu]) => ({
    id, theme, en, ru, ipa: '/' + ipa + '/', example, exampleRu,
  }));
}

const starterCards = [
  ...deck('Разговор', [
    ['by-the-way', 'by the way', 'кстати', 'baɪ ðə ˈweɪ', 'By the way, the café opens at nine.', 'Кстати, кафе открывается в девять.'],
    ['take-your-time', 'take your time', 'не торопись', 'teɪk jə ˈtaɪm', 'Take your time and read the whole menu.', 'Не торопись и прочитай всё меню.'],
    ['fair-enough', 'fair enough', 'ладно, принимается', 'feər ɪˈnʌf', 'Fair enough. Let’s meet on Friday instead.', 'Ладно, принимается. Тогда встретимся в пятницу.'],
    ['depends', 'it depends', 'смотря по обстоятельствам', 'ɪt dɪˈpendz', 'It depends on the weather.', 'Это зависит от погоды.'],
    ['keep-in-touch', 'keep in touch', 'поддерживать связь', 'kiːp ɪn ˈtʌtʃ', 'Let’s keep in touch after the course.', 'Давай поддерживать связь после курса.'],
    ['feel-like', 'feel like', 'хотеть, быть в настроении', 'ˈfiːl laɪk', 'I feel like watching a comedy tonight.', 'Сегодня вечером мне хочется посмотреть комедию.'],
    ['makes-sense', 'that makes sense', 'теперь понятно', 'ðæt meɪks ˈsens', 'That makes sense. Thanks for the example.', 'Теперь понятно. Спасибо за пример.'],
    ['say-again', 'say that again', 'скажи это ещё раз', 'seɪ ðæt əˈɡen', 'Could you say that again more slowly?', 'Не могли бы вы повторить это помедленнее?'],
    ['sounds-good', 'sounds good', 'отличная идея', 'saʊndz ˈɡʊd', 'Sounds good. I’ll bring some snacks.', 'Отличная идея. Я принесу что-нибудь перекусить.'],
    ['so-far', 'so far', 'пока что', 'səʊ ˈfɑː', 'So far, everyone likes the new timetable.', 'Пока что новое расписание всем нравится.'],
  ]),
  ...deck('В дороге', [
    ['platform', 'platform', 'платформа', 'ˈplætfɔːm', 'The train leaves from platform four.', 'Поезд отправляется с четвёртой платформы.'],
    ['change-trains', 'change trains', 'пересесть на другой поезд', 'tʃeɪndʒ ˈtreɪnz', 'We change trains in York.', 'В Йорке мы пересаживаемся на другой поезд.'],
    ['single-ticket', 'single ticket', 'билет в одну сторону', 'ˌsɪŋɡəl ˈtɪkɪt', 'A single ticket to Oxford, please.', 'Один билет до Оксфорда в одну сторону, пожалуйста.'],
    ['round-trip', 'return ticket', 'билет туда и обратно', 'rɪˈtɜːn ˌtɪkɪt', 'Can I buy a return ticket here?', 'Можно здесь купить билет туда и обратно?'],
    ['get-off', 'get off', 'выйти из транспорта', 'ɡet ˈɒf', 'Get off the bus after the bridge.', 'Выйди из автобуса после моста.'],
    ['on-foot', 'on foot', 'пешком', 'ɒn ˈfʊt', 'We explored the old town on foot.', 'Мы обошли старый город пешком.'],
    ['luggage', 'luggage', 'багаж', 'ˈlʌɡɪdʒ', 'Where can I leave my luggage?', 'Где можно оставить багаж?'],
    ['boarding-pass', 'boarding pass', 'посадочный талон', 'ˈbɔːdɪŋ pɑːs', 'Your boarding pass is on your phone.', 'Посадочный талон у вас в телефоне.'],
    ['book-a-room', 'book a room', 'забронировать номер', 'bʊk ə ˈruːm', 'Could I book a room for two nights?', 'Можно забронировать номер на две ночи?'],
    ['around-the-corner', 'around the corner', 'за углом', 'əˌraʊnd ðə ˈkɔːnə', 'The bus stop is just around the corner.', 'Автобусная остановка прямо за углом.'],
  ]),
  ...deck('Каждый день', [
    ['do-the-dishes', 'do the dishes', 'помыть посуду', 'duː ðə ˈdɪʃɪz', 'I’ll do the dishes after dinner.', 'Я помою посуду после ужина.'],
    ['make-the-bed', 'make the bed', 'заправить кровать', 'meɪk ðə ˈbed', 'I make the bed before breakfast.', 'До завтрака я заправляю кровать.'],
    ['run-out-of', 'run out of', 'израсходовать весь запас', 'rʌn ˈaʊt əv', 'We’ve run out of coffee again.', 'У нас снова закончился кофе.'],
    ['receipt', 'receipt', 'кассовый чек', 'rɪˈsiːt', 'Could I have a receipt, please?', 'Можно мне чек, пожалуйста?'],
    ['in-stock', 'in stock', 'в наличии', 'ɪn ˈstɒk', 'Do you have this size in stock?', 'Есть ли у вас этот размер в наличии?'],
    ['try-on', 'try on', 'примерять', 'traɪ ˈɒn', 'May I try on this jacket?', 'Можно примерить эту куртку?'],
    ['borrow', 'borrow', 'взять взаймы', 'ˈbɒrəʊ', 'May I borrow your pen for a moment?', 'Можно на минутку взять твою ручку?'],
    ['lend', 'lend', 'дать взаймы', 'lend', 'I can lend you my spare umbrella.', 'Я могу одолжить тебе свой запасной зонт.'],
    ['chores', 'chores', 'домашние дела', 'tʃɔːz', 'We share the chores at home.', 'Дома мы делим бытовые обязанности.'],
    ['appointment', 'appointment', 'заранее назначенная встреча', 'əˈpɔɪntmənt', 'I have a dentist’s appointment on Tuesday.', 'Во вторник я записан к стоматологу.'],
  ]),
  ...deck('Учёба и работа', [
    ['deadline', 'deadline', 'крайний срок', 'ˈdedlaɪn', 'The deadline for the essay is Thursday.', 'Эссе нужно сдать к четвергу.'],
    ['hand-in', 'hand in', 'сдать работу', 'hænd ˈɪn', 'Please hand in your draft today.', 'Пожалуйста, сдайте черновик сегодня.'],
    ['look-up', 'look up', 'найти в справочнике', 'lʊk ˈʌp', 'Let’s look up the word together.', 'Давай вместе найдём это слово в словаре.'],
    ['take-notes', 'take notes', 'вести записи', 'teɪk ˈnəʊts', 'I take notes during each lecture.', 'Я веду записи на каждой лекции.'],
    ['make-progress', 'make progress', 'делать успехи', 'meɪk ˈprəʊɡres', 'We make progress when we practise together.', 'Мы делаем успехи, когда занимаемся вместе.'],
    ['feedback', 'feedback', 'обратная связь', 'ˈfiːdbæk', 'Can you give me some feedback on the ending?', 'Можешь сказать, что ты думаешь о концовке?'],
    ['figure-out', 'figure out', 'разобраться', 'ˌfɪɡər ˈaʊt', 'I finally figured out the last question.', 'Я наконец разобрался с последним вопросом.'],
    ['catch-up', 'catch up', 'наверстать упущенное', 'kætʃ ˈʌp', 'I stayed late to catch up on my reading.', 'Я задержался допоздна, чтобы наверстать пропущенное чтение.'],
    ['available', 'available', 'свободный, доступный', 'əˈveɪləbəl', 'Are you available for a call at three?', 'Вы свободны для звонка в три часа?'],
    ['explain', 'explain', 'объяснять', 'ɪkˈspleɪn', 'Could you explain that phrase to me?', 'Не могли бы вы объяснить мне это выражение?'],
  ]),
  ...deck('Кино и музыка', [
    ['lyrics', 'lyrics', 'текст песни', 'ˈlɪrɪks', 'I know the tune but not the lyrics.', 'Я знаю мелодию, а слова — нет.'],
    ['chorus', 'chorus', 'припев', 'ˈkɔːrəs', 'Everyone joined in for the chorus.', 'На припеве все стали подпевать.'],
    ['verse', 'verse', 'куплет', 'vɜːs', 'The second verse tells a different story.', 'Во втором куплете рассказывается другая история.'],
    ['tune', 'tune', 'мелодия', 'tjuːn', 'Can you hum the tune for me?', 'Можешь напеть мне мелодию?'],
    ['out-loud', 'out loud', 'вслух', 'aʊt ˈlaʊd', 'Read the final line out loud.', 'Прочитай последнюю строку вслух.'],
    ['subtitles', 'subtitles', 'субтитры', 'ˈsʌbtaɪtəlz', 'Turn on the English subtitles.', 'Включи английские субтитры.'],
    ['plot', 'plot', 'сюжет', 'plɒt', 'The plot follows two sisters in London.', 'Сюжет рассказывает о двух сёстрах в Лондоне.'],
    ['scene', 'scene', 'сцена, эпизод', 'siːn', 'They filmed the last scene on a beach.', 'Последнюю сцену они снимали на пляже.'],
    ['audience', 'audience', 'зрители, публика', 'ˈɔːdiəns', 'The audience laughed at the final line.', 'Публика рассмеялась после последней реплики.'],
    ['on-stage', 'on stage', 'на сцене', 'ɒn ˈsteɪdʒ', 'I feel calm on stage now.', 'Теперь я спокойно чувствую себя на сцене.'],
  ]),
  ...deck('Мысли и чувства', [
    ['curious', 'curious', 'любопытный', 'ˈkjʊəriəs', 'I’m curious about the history of this song.', 'Мне любопытна история этой песни.'],
    ['relieved', 'relieved', 'испытывающий облегчение', 'rɪˈliːvd', 'I felt relieved when my bag turned up.', 'Я испытала облегчение, когда моя сумка нашлась.'],
    ['proud-of', 'proud of', 'гордый чем-либо', 'ˈpraʊd əv', 'Leo is proud of his first short film.', 'Лео гордится своим первым короткометражным фильмом.'],
    ['look-forward-to', 'look forward to', 'ждать с радостью', 'lʊk ˈfɔːwəd tuː', 'I look forward to seeing you in June.', 'С радостью жду нашей встречи в июне.'],
    ['change-my-mind', 'change my mind', 'передумать', 'tʃeɪndʒ maɪ ˈmaɪnd', 'I might change my mind after the concert.', 'Возможно, после концерта я передумаю.'],
    ['give-it-a-try', 'give it a try', 'попробовать', 'ɡɪv ɪt ə ˈtraɪ', 'The game is new to me, but I’ll give it a try.', 'Я ещё не играл в эту игру, но попробую.'],
    ['confident', 'confident', 'уверенный в себе', 'ˈkɒnfɪdənt', 'I feel more confident speaking in small groups.', 'Я увереннее себя чувствую, когда говорю в небольшой группе.'],
    ['patient', 'patient', 'терпеливый', 'ˈpeɪʃənt', 'My teacher is patient with beginners.', 'Мой учитель терпелив с новичками.'],
    ['worthwhile', 'worthwhile', 'стоящий затраченных усилий', 'ˌwɜːθˈwaɪl', 'Learning to read music was worthwhile.', 'Научиться читать ноты стоило усилий.'],
    ['get-used-to', 'get used to', 'привыкнуть к', 'ɡet ˈjuːst tuː', 'It takes time to get used to a new accent.', 'Нужно время, чтобы привыкнуть к новому акценту.'],
  ]),
];

const existing = new Set(starterCards.map(card => card.en.toLowerCase()));
export const cards = [
  ...starterCards,
  ...conversationPhrases,
  ...entries.filter(([en]) => !existing.has(en)).map(([en, ru, gloss, theme]) => ({
    id: 'wd-' + encodeURIComponent(en), en, ru, gloss, theme,
    url: 'https://en.wiktionary.org/wiki/' + encodeURIComponent(en.replaceAll(' ', '_')) + '#English'
  })),
];
