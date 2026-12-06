// The CEFR describes communicative outcomes. Examples and tasks are original.
const framework = {
  title: 'Совет Европы · CEFR Companion Volume',
  url: 'https://book.coe.int/en/education-and-modern-languages/8150-common-european-framework-of-reference-for-languages-learning-teaching-assessment-companion-volume.html',
};

function workshop(level, id, title, summary, moves, prompt, criteria, model, items) {
  const sections = moves.map(([title, body, en, ru]) => ({title, body, examples: [{en, ru}]}));
  return {
    lesson: {
      level, id, title, summary, sections, sources: [framework],
      table: {headers: ['Задача', 'Реплика'], rows: moves.map(([task, , en]) => [task, en])},
      assignment: {prompt, criteria, model},
    },
    items,
  };
}

export default [
  workshop('A1', 'check-a-name', 'Имя на слух и по буквам', 'Попросите повторить имя и проверьте запись.', [
    ['Переспросить', 'Когда не расслышали имя целиком, попросите повторить. Для записи полезнее попросить назвать буквы.', 'Can you spell your name, please?', 'Назовите ваше имя по буквам, пожалуйста.'],
    ['Проверить букву', 'Назовите букву и слово, которое начинается с неё. Знакомое слово помогает отличить B от P на слух.', 'B as in book?', 'B, как в слове book?'],
  ], 'На стойке регистрации продиктуйте имя Nia, затем уточните написание фамилии сотрудника.', ['Назвали три буквы в нужном порядке.', 'Попросили назвать фамилию по буквам.'], 'My name is Nia. N-I-A. Can you spell your last name, please?', [
    ['Вам нужно записать фамилию. Как попросить назвать буквы?', 'Can you spell that?', 'Can you pronounce that?', 'Can you sign that?', 'Spell значит произнести или записать слово по буквам.'],
    ['Вы услышали “double L”. Что записать?', 'LL', 'WL', 'LW', 'Double перед буквой означает, что она повторяется.'],
    ['Сотрудник уточнил “M as in milk?” Вы имели в виду N. Что ответить?', 'N as in nine.', 'M as in mine.', 'L as in line.', 'Слово nine поясняет нужную начальную букву N.'],
    ['Вы пропустили всё имя. Попросите повторить его медленнее.', 'Can you say your name slowly, please?', 'Can you write your name here, please?', 'Can you say your name louder, please?', 'Say your name slowly просит собеседника ещё раз произнести имя медленнее.'],
  ]),
  workshop('A1', 'timetable', 'Как прочитать расписание', 'Найдите нужный рейс и передайте время другу.', [
    ['Различить отправление и прибытие', 'В таблице dep. сокращает departure, arr. означает arrival. Проверьте также название станции.', 'Dep. York 09:10. Arr. Leeds 09:35.', 'Отправление из Йорка в 09:10. Прибытие в Лидс в 09:35.'],
    ['Уточнить время словами', 'Past отсчитывает минуты от названного часа, to показывает, сколько осталось до следующего.', 'The train leaves at ten to six.', 'Поезд отправляется без десяти шесть.'],
  ], 'Напишите другу сообщение по табло «Dep. Bath 14:15 · Arr. Bristol 14:30 · Platform 2».', ['Указали отправление и прибытие.', 'Передали номер платформы.'], 'We leave Bath at 2:15 pm from platform 2 and arrive in Bristol at 2:30 pm.', [
    ['Arr. 11:05 означает, что в 11:05 поезд…', 'прибывает', 'отправляется', 'меняет платформу', 'Arr. сокращает arrival.'],
    ['Рейс отправляется в quarter past eight. Выберите время.', '8:15', '7:45', '8:45', 'Quarter past означает пятнадцать минут после названного часа.'],
    ['Вы едете днём. Как сказать 16:40?', 'Twenty to five in the afternoon.', 'Twenty past five in the afternoon.', 'Twenty to four in the afternoon.', 'До пяти часов остаётся двадцать минут.'],
    ['Ваш поезд указан в строке “Oxford 10:20 Pl. 3”. Где ждать?', 'Platform three.', 'Platform ten.', 'Platform two.', 'Pl. перед номером в расписании обозначает платформу.'],
  ]),
  workshop('A1', 'order-at-counter', 'Заказ у стойки', 'Сделайте заказ и ответьте на уточняющий вопрос.', [
    ['Заказать', 'Вставьте название и количество в просьбу Can I have…? Добавьте please.', 'Can I have two rolls, please?', 'Две булочки, пожалуйста.'],
    ['Ответить на выбор', 'На вопрос с or достаточно назвать один вариант. To go и take away означают «с собой».', 'For here or to go? — To go, please.', 'Здесь или с собой? — С собой, пожалуйста.'],
  ], 'Закажите чай и один сэндвич. Уточните, что будете есть в кафе.', ['Есть оба товара и количество.', 'Понятно, где вы будете есть.'], 'Can I have a tea and one sandwich, please? For here, please.', [
    ['Вы хотите забрать напиток. Что ответить на “For here or to go?”', 'To go, please.', 'For here, please.', 'For the terrace, please.', 'To go сообщает, что заказ берут с собой.'],
    ['“Anything else?” Вы уже всё заказали.', 'That’s all, thanks.', 'One more, thanks.', 'Two more, thanks.', 'That’s all завершает заказ.'],
    ['Нужно узнать цену всего заказа. Что спросить?', 'How much is it altogether?', 'How much is one sandwich?', 'How much is the coffee?', 'Altogether здесь относится к общей сумме.'],
    ['“Still or sparkling?” Клиент хочет воду без газа.', 'Still, please.', 'Sparkling, please.', 'Either, please.', 'Still water означает воду без газа.'],
  ]),
  workshop('A2', 'make-arrangements', 'Как перенести встречу', 'Откажитесь от времени и договоритесь о другом.', [
    ['Предложить замену', 'Коротко назовите причину и предложите конкретный день с часом. How about допускает существительное или форму на -ing.', 'I work on Tuesday. How about Wednesday at six?', 'Во вторник я работаю. Как насчёт среды в шесть?'],
    ['Подтвердить договорённость', 'Повторите время и место после согласия, чтобы оба участника одинаково поняли план.', 'Great. See you outside the station at six.', 'Отлично. До встречи у входа на вокзал в шесть.'],
  ], 'Вы заняты в пятницу утром. Напишите Лее и предложите встретиться в субботу у библиотеки.', ['Объяснили, почему прежнее время не подходит.', 'Предложили конкретные время и место.'], 'Hi Lea, I work on Friday morning. Can we meet outside the library at ten on Saturday?', [
    ['“I can’t make it at eight.” Что сообщает собеседник?', 'В восемь прийти не сможет.', 'Раньше восьми прийти не сможет.', 'Сможет прийти только к восьми.', 'Make it в контексте встречи означает суметь прийти.'],
    ['Перенесите встречу на более позднее время в тот же день.', 'Could we meet at four instead of two?', 'Could we meet at two instead of four?', 'Shall we keep two o’clock?', 'Новое время стоит перед instead of, старое после.'],
    ['“Saturday works for me.” Как понял вас друг?', 'Суббота ему подходит.', 'Он работает каждую субботу.', 'Он ищет работу в субботу.', 'В разговоре о планах works for me значит «мне подходит».'],
    ['Договорились на 9 утра. Как подтвердить без двусмысленности?', 'See you at 9 am.', 'See you at 9 pm.', 'See you at 8 am.', 'Am указывает на время до полудня.'],
  ]),
  workshop('A2', 'give-directions', 'Маршрут по ориентирам', 'Проведите человека от входа к нужному месту.', [
    ['Назвать поворот', 'At указывает место поворота. Past говорит, что мимо объекта нужно пройти дальше.', 'Go past the bank and turn left at the lights.', 'Пройдите мимо банка и поверните налево у светофора.'],
    ['Проверить конечную точку', 'Назовите сторону улицы и заметный объект напротив или рядом.', 'It’s on your right, opposite the park.', 'Это справа от вас, напротив парка.'],
  ], 'Объясните путь к аптеке. Пройдите мимо школы, поверните направо у банка. Аптека рядом с почтой.', ['Порядок действий сохранён.', 'Назван ориентир у аптеки.'], 'Go past the school. Turn right at the bank. The pharmacy is next to the post office.', [
    ['“Go past the museum.” Что сделать?', 'Пройти мимо музея.', 'Зайти в музей.', 'Развернуться у входа.', 'Past ведёт дальше указанного места.'],
    ['“Take the second left.” На каком повороте свернуть?', 'На втором налево.', 'На первом налево.', 'На втором направо.', 'Second left означает второй поворот налево.'],
    ['Два магазина по разные стороны дороги, прямо друг напротив друга. Выберите описание.', 'The shops are opposite each other.', 'The shops are next door to each other.', 'One shop is inside the other.', 'Opposite передаёт положение напротив.'],
    ['Вам сказали повернуть налево у банка. Как переспросить именно о направлении поворота?', 'Left at the bank, right?', 'Past the bank, right?', 'Before the bank, right?', 'Left уточняет сторону поворота. Past и before меняют положение относительно банка.'],
  ]),
  workshop('A2', 'public-notices', 'Объявление своими словами', 'Прочитайте объявление и передайте человеку, что ему нужно сделать.', [
    ['Найти действие', 'На вывесках слова часто опускают. Сначала найдите объект ограничения, затем срок или место.', 'Side entrance closed until noon. Use main door.', 'Боковой вход закрыт до полудня. Пользуйтесь главным входом.'],
    ['Выделить полезное адресату', 'Сообщите человеку, которого касается правило, куда идти или когда прийти.', 'Come after twelve or use the front door.', 'Приходите после двенадцати или воспользуйтесь главным входом.'],
  ], 'Прочитайте «Lift closed on Monday. Step-free entrance on King Street». Напишите посетителю, которому нужен вход без ступенек.', ['Указали нужный день.', 'Назвали улицу и доступный вход.'], 'The lift is closed on Monday. Use the step-free entrance on King Street.', [
    ['“Cash only.” Чем можно заплатить?', 'Только наличными.', 'Только картой.', 'Только переводом.', 'Only ограничивает способ оплаты наличными.'],
    ['“Open daily except Tuesday.” Когда закрыто?', 'Во вторник.', 'Каждый день.', 'Только по воскресеньям.', 'Except исключает вторник из расписания.'],
    ['“No entry after 8 pm.” Друг придёт в 8:30 вечера. Что сообщить?', 'You need to arrive earlier.', 'You can come even later.', 'Eight thirty is early enough.', 'Вход после восьми закрыт.'],
    ['“Tickets upstairs. Show starts at 7.” Друг спрашивает лишь где купить билет.', 'Buy your ticket upstairs.', 'Collect your ticket downstairs.', 'Buy your ticket at the door.', 'Upstairs сообщает место продажи. Семь здесь означает время.'],
  ]),
  workshop('B1', 'phone-message', 'Записка после звонка', 'Передайте коллеге главное из телефонного разговора.', [
    ['Перепроверить цифры', 'Разбейте длинный номер на группы. Повторите услышанное и оставьте паузу для исправления.', 'Let me read that back. Did you say fifteen or fifty?', 'Давайте сверим. Вы сказали пятнадцать или пятьдесят?'],
    ['Передать поручение', 'Запишите, кто звонил, какое действие требуется и когда. До уточнения не превращайте предположение в факт.', 'Maya called. Please send her the map before lunch.', 'Звонила Майя. Пожалуйста, пришлите ей карту до обеда.'],
  ], 'Звонит Сэм: “The hall is booked. Ask Jo to bring a projector by 5:15.” Оставьте записку для Джо.', ['Назвали звонившего и поручение.', 'Сохранили крайний срок.'], 'Sam called. The hall is booked. Please bring a projector by 5:15.', [
    ['“Call me back after lunch.” Какое действие записать?', 'Return the call after lunch.', 'Book lunch by phone.', 'Cancel the afternoon call.', 'Call back значит перезвонить.'],
    ['“It’s thirty, three-zero.” Какое число подтвердили?', '30', '13', '300', 'Уточнение по цифрам снимает возможную путаницу с thirteen.'],
    ['“I might be late.” Какая запись точно передаёт степень уверенности?', 'She may arrive late.', 'She will definitely arrive late.', 'She has already arrived late.', 'Might обозначает возможность.'],
    ['“Tell Ben to email Kim.” Кто должен написать письмо?', 'Ben', 'Kim', 'The caller', 'В модели tell X to do исполнителем действия будет X.'],
  ]),
  workshop('B1', 'tell-an-anecdote', 'Короткая история для слушателя', 'Расскажите о неожиданности так, чтобы собеседник понял, что изменилось.', [
    ['Дать сцену и поворот', 'Назовите место и обычное действие. Затем выделите момент изменения с помощью suddenly или just then.', 'I was waiting at the gate when the lights went out.', 'Я ждал у выхода, когда погас свет.'],
    ['Закрыть историю', 'Разведите следующий эпизод и окончательный исход. In the end вводит то, чем всё кончилось.', 'In the end, a guard showed us another exit.', 'В итоге охранник показал нам другой выход.'],
  ], 'Расскажите в четырёх предложениях, как вы однажды потеряли и нашли какую-либо вещь.', ['Понятно, где и когда началась история.', 'Есть неожиданное событие и исход.'], 'Last May I was cycling home. At the gate I noticed my keys were missing. I rode back slowly. In the end I found them beside a bench.', [
    ['Что задаёт фон для рассказа о поломке?', 'We were driving home.', 'Suddenly the engine stopped.', 'Finally a van took us home.', 'Процесс в Past Continuous задаёт сцену, на которой произошло событие.'],
    ['“Just then the bell rang.” Когда зазвонил звонок?', 'В тот самый момент.', 'Каждый вечер.', 'Задолго до этого.', 'Just then привязывает событие к уже описанному моменту.'],
    ['Вы говорите об окончательном результате поиска. Что вставить? “___, we found the dog.”', 'In the end', 'At first', 'Long before the search', 'In the end подводит итог поиску.'],
    ['Как попросить рассказчика продолжить после “I heard a knock”?', 'What happened next?', 'What happened before?', 'What happened first?', 'What happened next? спрашивает о следующем событии в рассказе.'],
  ]),
  workshop('B1', 'request-a-solution', 'Письмо о проблеме с заказом', 'Сообщите продавцу факты и запросите конкретное решение.', [
    ['Указать заказ и расхождение', 'Назовите номер заказа или дату, затем сопоставьте заказанную вещь с полученной.', 'I ordered a green scarf, but a grey one arrived.', 'Я заказала зелёный шарф, но получила серый.'],
    ['Предложить следующий шаг', 'Refund означает возврат денег, replacement — замену товара. Укажите, какое решение вам подойдёт.', 'Could you send a replacement by Friday?', 'Не могли бы вы отправить замену к пятнице?'],
  ], 'Напишите в магазин по поводу заказа 47. Вы заказали синюю сумку, получили красную и хотите обмен.', ['Есть номер и описание расхождения.', 'Ясно, какого решения вы ждёте.'], 'Hello, I am writing about order 47. I ordered a blue bag, but the one I received is red. Could you send me the blue one and tell me how to return this one?', [
    ['Вам нужны деньги обратно. Что попросить?', 'a refund', 'a receipt', 'a repair', 'Refund возвращает уплаченную сумму.'],
    ['Продавец просит “proof of purchase”. Что приложить?', 'A copy of the receipt.', 'A new delivery address.', 'A review of the shop.', 'Чек подтверждает, что покупка состоялась.'],
    ['Как разделить факт и предположение о причине?', 'The glass arrived broken. It may have broken in transit.', 'The glass arrived broken. It must have been packed that way.', 'The glass probably arrived broken. The driver definitely dropped it.', 'Первая часть сообщает наблюдение, may выражает возможную причину.'],
    ['“We can offer store credit.” На что согласится покупатель?', 'Потратить эту сумму в том же магазине.', 'Получить наличные немедленно.', 'Получить бесплатный ремонт у любого мастера.', 'Store credit означает сумму для следующей покупки у продавца.'],
  ]),
  workshop('B2', 'describe-data', 'Как объяснить диаграмму', 'Сравните величины, периоды и единицы измерения.', [
    ['Выбрать точку отсчёта', 'После from и to дайте исходное и конечное значения. После by укажите величину изменения.', 'The share rose from 20% to 30%, a rise of ten percentage points.', 'Доля выросла с 20% до 30%, то есть на десять процентных пунктов.'],
    ['Отделить тренд от причины', 'Сначала назовите наблюдаемую динамику. Причина требует дополнительных сведений.', 'Attendance fell in June. The chart gives no reason for the fall.', 'Посещаемость упала в июне. Диаграмма не объясняет причину.'],
  ], 'Доля поездок на велосипеде выросла с 12% в 2020 г. до 18% в 2024 г. Объясните изменение в двух предложениях.', ['Указали годы и значения.', 'Для абсолютной разницы использовали percentage points.'], 'The share of trips made by bike rose from 12% in 2020 to 18% in 2024. That is an increase of six percentage points.', [
    ['Доля выросла с 40% до 45%. Абсолютная разница?', 'Five percentage points.', 'Forty-five percentage points.', 'Five times as high.', 'Разность долей равна пяти процентным пунктам.'],
    ['“Sales fell by 200 to 800.” Каковы изначальные продажи?', '1,000', '600', '200', 'Исходное значение равно 800 плюс падение на 200.'],
    ['Зафиксированы значения 9, 9, 9. Выберите точное описание.', 'The figure remained stable.', 'The figure peaked in the middle.', 'The figure doubled.', 'Во всех трёх точках значение одинаково.'],
    ['На графике два показателя выросли одновременно. Какой вывод он прямо подтверждает?', 'Both measures rose over the period.', 'One rise caused the other.', 'Both will keep rising next year.', 'Одновременная динамика сама по себе не устанавливает причину или прогноз.'],
  ]),
  workshop('B2', 'meeting-turns', 'Включиться в дискуссию', 'Возьмите слово, выразите возражение и согласуйте следующий шаг.', [
    ['Вступить в подходящий момент', 'В паузе свяжите реплику с предыдущей мыслью. Фраза can I add something? помогает получить слово.', 'Can I add something about the timing?', 'Можно добавить кое-что о сроках?'],
    ['Проверить решение группы', 'Отделите предложение от согласованного действия. Подытожьте, кто что сделает и к какому сроку.', 'So we agreed that Luis will send the draft on Thursday.', 'Итак, мы договорились, что Луис пришлёт черновик в четверг.'],
  ], 'Коллега предлагает печатать буклет сегодня, но адрес ещё не проверили. Вступите в разговор и предложите следующий шаг.', ['Отреагировали на предложение коллеги.', 'Назвали проблему и выполнимое действие.'], 'Could I come in on that? I see why you want to print today. Could we check the address first and send the file this afternoon?', [
    ['Коллегу перебили на середине мысли. Как вернуть ему слово?', 'Mina, would you like to finish your point?', 'Let me summarise what I think Mina meant.', 'Can we move on to the next item?', 'Вопрос приглашает человека закончить собственную мысль.'],
    ['“Can we park that for now?” Что предлагает председатель?', 'Отложить вопрос.', 'Принять предложение сразу.', 'Проголосовать против.', 'Park an issue означает временно отложить обсуждение.'],
    ['“Shall I check the figures?” Что сделал участник?', 'Предложил проверить числа.', 'Подтвердил правильность чисел.', 'Сообщил о завершении проверки.', 'Shall I…? предлагает действие от лица говорящего.'],
    ['Нужно подтвердить ответственного и срок. Какая реплика подходит?', 'Jo, will you send the draft by noon?', 'Will there be time to discuss the draft?', 'Is the draft nearly finished?', 'Прямой вопрос уточняет человека, действие и срок.'],
  ]),
  workshop('B2', 'infer-intent', 'Как услышать косвенную просьбу', 'Используйте ситуацию, чтобы отличить просьбу от наблюдения.', [
    ['Сопоставить фразу и ситуацию', 'Описание неудобства может быть приглашением помочь, особенно когда собеседник может изменить ситуацию.', 'It’s hard to read the screen from here. — Shall I enlarge the text?', 'Отсюда плохо видно экран. — Увеличить текст?'],
    ['Проверить свою догадку', 'Когда возможны разные намерения, предложите конкретное действие в форме вопроса.', 'Would you like me to open the window?', 'Хотите, чтобы я открыл окно?'],
  ], 'Гость с тяжёлыми сумками говорит у закрытой двери “My hands are full.” Ответьте предложением помощи и объясните выбор по-английски.', ['Предложили действие, подходящее к ситуации.', 'Объяснили связь догадки с контекстом.'], 'Shall I get the door? I thought you might need a hand because you are carrying those bags.', [
    ['За ужином человек тянется к соли и говорит “I can’t quite reach.” Как откликнуться?', 'Shall I pass it to you?', 'Shall I put it away?', 'Shall I refill it for you?', 'Жест показывает, до какого предмета человек не дотягивается.'],
    ['В пустой комнате собеседник сказал “It’s quiet here.” Можно ли уверенно вывести просьбу?', 'Нужен контекст или уточнение.', 'Это просьба нарушить тишину.', 'Это просьба сохранять тишину.', 'Одно наблюдение совместимо с несколькими намерениями.'],
    ['Вас спросили “Could you turn that down?” во время громкой музыки. Что сделать?', 'Убавить громкость.', 'Прибавить громкость.', 'Выключить музыку.', 'В этом контексте turn down относится к громкости.'],
    ['Вам предлагают третий кусок пирога, вы отвечаете “I’m quite full, thanks.” Что обычно поймёт хозяин?', 'Вы вежливо отказались от добавки.', 'Вы попросили положить кусок поменьше.', 'Вы попросили завернуть кусок с собой.', 'Сытость объясняет отказ от добавки.'],
  ]),
  workshop('C1', 'synthesise-sources', 'Синтез двух источников', 'Сведите в один абзац совместимые и расходящиеся результаты.', [
    ['Найти общую ось сравнения', 'Сначала проверьте, о ком, где и когда собраны сведения. Цитируя две группы, не приписывайте вывод обеим автоматически.', 'Both surveys asked about waiting times, but only one included rural clinics.', 'Оба опроса касались времени ожидания, но только один включал сельские клиники.'],
    ['Сохранить границу данных', 'Используйте whereas для различий, taken together для совместного вывода. Добавьте ограничение, если выборки отличаются.', 'Taken together, the reports suggest a shortage, though its scale varies by region.', 'В совокупности отчёты указывают на дефицит, хотя его масштаб зависит от региона.'],
  ], 'A: “Bus use rose in three cities.” B: “Rural bus use was stable.” Напишите общий вывод с оговоркой о географии.', ['Передали оба результата.', 'Ограничили обобщение обследованными районами.'], 'The reports point to different trends across the areas studied. Bus use rose in three cities, whereas rural demand remained stable. The figures do not establish a nationwide increase.', [
    ['A изучает взрослых, B — подростков. Как точно представить вывод B?', 'Among the teenagers surveyed, …', 'Among all adults, …', 'For the entire population, …', 'Указание выборки сохраняет масштаб вывода.'],
    ['A: “Costs fell.” B: “Quality held steady.” Как объединить сообщения?', 'Costs fell while quality remained stable.', 'Both costs and quality declined.', 'The fall in costs improved quality.', 'Результаты совместимы, но не говорят об улучшении качества.'],
    ['Статья ссылается на предварительную оценку. Как передать статус?', 'The team provisionally estimates …', 'The team confidently confirms …', 'The team declines to estimate …', 'Provisionally показывает, что оценка допускает уточнение.'],
    ['Оба текста написаны по одному опросу. Корректная характеристика?', 'Two accounts of the same survey.', 'Two independent replications.', 'A comparison of two distinct samples.', 'Количество публикаций не равно количеству независимых выборок.'],
  ]),
  workshop('C1', 'accessible-explanation', 'Объяснение для неспециалиста', 'Сохраните смысл технического сообщения при смене аудитории.', [
    ['Развернуть термин через действие', 'Дайте читателю наблюдаемое следствие термина. Для важного термина оставьте исходное название после пояснения.', 'The file is encrypted: you need a key to read it.', 'Файл зашифрован: чтобы прочитать его, нужен ключ.'],
    ['Сохранить условия', 'Проверьте, не потерялись ли в упрощении ограничение, срок или степень уверенности.', 'The device can work offline once the map has been downloaded.', 'Устройство может работать без интернета после загрузки карты.'],
  ], 'Объясните посетителю “Admission is contingent upon prior registration; registration does not guarantee a seat.” Напишите две короткие фразы.', ['Указали обязательное действие до визита.', 'Сохранили оговорку о месте.'], 'Please register before you come. Even if you register, there may not be a seat available.', [
    ['“Optional authentication” означает для посетителя, что…', 'Signing in is a choice.', 'Everyone must sign in.', 'Nobody can sign in.', 'Optional сохраняет право выбора.'],
    ['“The estimate excludes delivery.” Как передать это покупателю?', 'Delivery costs extra.', 'Delivery is free.', 'Delivery is impossible.', 'Доставка не входит в предварительную сумму.'],
    ['“Available subject to approval.” Как сохранить условие?', 'You can use it if your request is approved.', 'You can use it once your request is submitted.', 'You can use it while your request is reviewed.', 'Доступ зависит от одобрения запроса.'],
    ['Что поможет обнаружить непонятное место после объяснения?', 'Could you talk me through how you would do it?', 'Would you say that was an interesting explanation?', 'Would you like to see the full glossary later?', 'Просьба описать действия позволяет проверить, как собеседник понял объяснение.'],
  ]),
  workshop('C1', 'handle-questions', 'Сложный вопрос после доклада', 'Ответьте на возражение, уточнив посылку и пределы ответа.', [
    ['Развернуть посылку', 'Когда вопрос объединяет две разные проблемы, назовите обе и согласуйте, с какой начать.', 'Are you asking about the cost of the trial or the cost of extending it?', 'Вы спрашиваете о стоимости испытания или о цене его продления?'],
    ['Ответить в пределах свидетельств', 'Признайте, что ещё не проверяли, и предложите способ проверки. Это делает следующий шаг конкретным.', 'We measured speed but not accuracy. I can share the speed figures today.', 'Мы измеряли скорость, но не точность. Цифрами о скорости я могу поделиться сегодня.'],
  ], 'После месячного испытания вас спрашивают: “So it works for everyone, year round?” Изучались только взрослые весной. Ответьте и предложите следующий шаг.', ['Сохранили ограничения по участникам и времени.', 'Предложили конкретную проверку.'], 'The trial covered adults for one month in spring. To answer your question, we would need to include younger users and repeat the trial in other seasons.', [
    ['“Why did your costs double?” По отчёту расходы выросли на 12%. Начните ответ.', 'Let me clarify the figure: the increase was 12%.', 'Let me start with why we authorised the increase.', 'We predicted that the costs might double.', 'Сначала корректно исправьте ошибочную числовую предпосылку.'],
    ['“Could you elaborate on retention?” Какая реакция отвечает цели?', 'Explain what retention covered and give an example.', 'Give a shorter paraphrase of the question.', 'Explain why retention was left out of the survey.', 'Elaborate запрашивает подробности.'],
    ['Данные о малых фирмах отсутствуют. Как ответить обобщающему слушателю?', 'Our sample covered large firms only.', 'Our sample covered firms of every size.', 'Our findings apply equally to smaller firms.', 'Граница выборки обосновывает осторожность в ответе.'],
    ['Вопрос двусмыслен. Какая реплика выделяет два возможных смысла?', 'Do you mean the initial fee or the monthly charge?', 'Would you like me to repeat the figures for you?', 'Could we return to your question after the pricing example?', 'Два конкретных варианта помогают согласовать предмет обсуждения.'],
  ]),
  workshop('C2', 'interpret-irony', 'Ирония, намёк и буквальное чтение', 'Обоснуйте интерпретацию реплики и оцените альтернативу.', [
    ['Проверить несоответствие', 'Сопоставьте буквальную оценку с событиями и отношениями участников. Само положительное прилагательное ещё не признак иронии.', 'After the third cancellation, Pat muttered, “What a reliable service.”', 'После третьей отмены Пэт пробормотала: «Какое надёжное обслуживание».'],
    ['Отметить предел интерпретации', 'Предложите буквальное чтение и уточните, какая деталь делает другую трактовку вероятнее. В письме интонация обычно недоступна.', 'Read alone, it sounds like praise. The repeated delay makes a dry complaint more plausible.', 'Отдельно фраза звучит как похвала. Из-за повторной задержки вероятнее сдержанная жалоба.'],
  ], 'После десяти минут ожидания лифт останавливается между этажами. Пассажир говорит “Well, this is efficient.” Объясните по-английски буквальный смысл и вероятное намерение.', ['Нашли две подсказки в ситуации.', 'Назвали предполагаемое отношение говорящего и объяснили его.'], 'Literally, the passenger praises the lift. The wait and the breakdown undermine that reading. The remark probably voices frustration through mock praise.', [
    ['“Lovely weather” произнесено на солнечном пикнике. Достаточно ли этого для вывода об иронии?', 'The sunny setting supports a literal reading.', 'The sunny setting supports an ironic reading.', 'The adjective alone establishes an ironic reading.', 'Оценка соответствует ситуации, поэтому буквальное чтение вполне вероятно.'],
    ['Отчёт на 200 страниц назвали “a bit of light reading”. Что создаёт комический эффект?', 'The mismatch between length and description.', 'The difference between speech and print.', 'The contrast between evidence and opinion.', 'Преуменьшение контрастирует с объёмом отчёта.'],
    ['Рецензент пишет “A brave choice” без других деталей. Как трактовать оценку?', 'It could express admiration or a reservation.', 'It commits the reviewer to endorsing the result.', 'It signals that the reviewer doubts the creator’s courage.', 'В зависимости от контекста brave может хвалить смелость или косвенно обозначать риск.'],
    ['Как в спорном случае подтвердить интерпретацию?', 'Check the surrounding remarks and the speaker’s response.', 'Infer the intention from the adjective’s dictionary definition alone.', 'Use the reader’s own reaction as decisive evidence.', 'Контекст и реакция собеседников дают независимые признаки намерения.'],
  ]),
  workshop('C2', 'mediate-disagreement', 'Посредничество в споре', 'Сформулируйте позиции сторон так, чтобы обе могли их признать.', [
    ['Отделить позицию от интереса', 'Отразите заявленное требование и его причину. Избегайте приписывания мотивов, которых участник не называл.', 'You want an earlier release because the grant expires in May. Have I understood?', 'Вы хотите более ранний выпуск, поскольку грант истекает в мае. Я верно понял?'],
    ['Согласовать условный шаг', 'Сначала назовите подтверждённое общее основание. Предложите пробный шаг и условие его пересмотра.', 'Would a limited trial work for both teams if we reviewed the results on Friday?', 'Устроит ли обе команды ограниченный пробный запуск, если в пятницу мы обсудим результаты?'],
  ], 'Библиотекари хотят тишины для читателей. Подросткам нужна площадка для репетиций. Предложите по-английски компромисс с условием пересмотра.', ['Нейтрально выразили оба интереса.', 'Предложили обратимый шаг и момент оценки результата.'], 'Readers need a quiet space, and the band needs somewhere to rehearse. Could we try the closed meeting room after six and review noise complaints together in two weeks?', [
    ['“They want a quiet room for exams.” Выберите нейтральное отражение позиции.', 'They need conditions that allow students to concentrate.', 'They believe this proposal would disrupt all learning.', 'They would accept music at any time outside the exam period.', 'Только первая формулировка опирается на высказанный интерес.'],
    ['Обе стороны хотят быстрее отвечать клиентам, но спорят о графике. Где основание согласия?', 'Reducing response times.', 'Keeping the existing rota permanently.', 'Hiring exactly two people.', 'Общая цель сформулирована, средство её достижения ещё обсуждается.'],
    ['“I could accept that provided the trial lasts a week.” Как записать итог?', 'Acceptance depends on a one-week limit.', 'Agreement is unconditional.', 'The speaker opposes any trial.', 'Provided вводит обязательное условие согласия.'],
    ['Предложение ещё не обсуждали со второй стороной. Как закончить?', 'Would that also address your concern?', 'Shall we record the agreement now?', 'May I announce our joint decision?', 'Вопрос проверяет согласие, прежде чем фиксировать итог.'],
  ]),
  workshop('C2', 'edit-for-voice', 'Редактура с сохранением авторского голоса', 'Адаптируйте текст для другого читателя, сохранив позицию автора.', [
    ['Сохранить модальность', 'Выделите в исходнике маркеры уверенности, оценки и чужой речи. При сокращении они часто пропадают первыми.', 'The reviewer suspects the ending was changed. She offers no documentary proof.', 'Рецензент предполагает, что концовку изменили. Документальных подтверждений она не приводит.'],
    ['Перестроить регистр', 'Замените сложные обороты понятными аудитории словами. Проверьте, кто говорит от своего имени, а кто передаёт чужие слова.', 'In a letter, the editor called the ending abrupt. That was her assessment.', 'В письме редактор назвала концовку резкой. Это была её оценка.'],
  ], 'Адаптируйте для музейной подписи: “I rather doubt the sketch was finished in Rome, though its owner has long maintained that it was.” Сохраните два разных голоса.', ['Сомнение автора остаётся сомнением.', 'Версию о Риме приписали владельцу.'], 'The owner has long said that the sketch was finished in Rome. The writer questions that account.', [
    ['Исходник: “The witness reportedly recanted.” Сохраните оговорку.', 'The witness is said to have withdrawn the statement.', 'The witness withdrew the statement, according to every available account.', 'The witness is expected to withdraw the statement.', 'Is said to сохраняет дистанцию между автором и сообщением.'],
    ['Автор пишет “to my considerable relief”. Какой оттенок сохранить?', 'The outcome eased the writer’s anxiety.', 'The outcome justified the writer’s confidence.', 'The outcome rewarded the writer’s efforts.', 'Relief обозначает облегчение, considerable усиливает его.'],
    ['“Few residents objected.” Как избежать потери масштаба?', 'Only a small number of residents objected.', 'Only a small number of residents agreed.', 'Nearly all of the local residents objected.', 'Few допускает наличие возражавших и ограничивает их число.'],
    ['Историк цитирует враждебную оценку из старой газеты. Как передать её в нейтральной подписи?', 'Attribute the judgement to the newspaper.', 'Present it as the museum’s own verdict.', 'Remove the name of the outlet and introduce the judgement as typical.', 'Атрибуция сохраняет происхождение оценки и позицию нынешнего рассказчика.'],
  ]),
];
