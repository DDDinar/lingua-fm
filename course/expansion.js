import {unit} from './model.js';

export default [
  unit('A1', 'can-requests', 'Can you и Can I в разговоре',
    'Спросите об умении, предложите помощь и попросите разрешения.', 'Can and could', [
      ['can + глагол', 'Назвать умение', 'После can сразу назовите действие. Форма can сохраняется с любым человеком, а смысловой глагол стоит в начальной форме.', 'My sister can repair bikes.', 'Моя сестра умеет чинить велосипеды.'],
      ['Can I + действие?', 'Попросить разрешения', 'Местоимение I показывает, кто хочет совершить действие. Такой вопрос у двери мастерской даёт собеседнику возможность разрешить вам войти.', 'Can I come in?', 'Можно мне войти?'],
      ['Can you + действие?', 'Попросить о помощи', 'У кассы этот вопрос обычно приглашает собеседника помочь прямо сейчас. На собеседовании тот же оборот может быть вопросом о навыке. Ориентируйтесь на ситуацию.', 'Can you hold the door, please?', 'Можете придержать дверь, пожалуйста?'],
    ], [
      ['Mina is good with cameras. She ___ replace a lens.', 'can', 'cans', 'is can', 'Can сохраняет форму с she и самостоятельно связывает подлежащее с действием.'],
      ['You can ___ my desk today.', 'use', 'to use', 'using', 'После can действие обозначается начальной формой use.'],
      ['Вы хотите сами открыть окно и спрашиваете разрешения. Что сказать?', 'Can I open the window?', 'Can you open the window?', 'Can we leave the window open?', 'Слово I указывает, что окно откроете вы. You передаёт действие собеседнику, а leave open описывает уже открытое окно.'],
      ['Покупатель протягивает тяжёлую коробку и спрашивает Can you hold this for a moment? Как лучше ответить согласием?', 'Sure. Give it to me.', 'Sure. You can hold it.', 'Sure. I can show you how.', 'Покупатель просит подержать коробку. Give it to me принимает её из рук собеседника.'],
    ]),
  unit('A2', 'too-enough', 'Когда хватает и когда уже слишком',
    'Оцените размер, количество или время относительно задачи.', 'Too and enough', [
      ['too + прилагательное + to', 'Объяснить препятствие', 'Too показывает, что некоторый предел превышен. Инфинитив поясняет, какое действие из-за этого затруднено.', 'The parcel is too wide to fit through the door.', 'Посылка слишком широкая, чтобы пройти в дверь.'],
      ['прилагательное + enough', 'Проверить качество', 'Сначала назовите качество, затем покажите, достигает ли оно нужной степени. Продолжение с for или to подскажет, для какой цели вы это проверяете.', 'This bag is strong enough for the books.', 'Эта сумка достаточно прочная для книг.'],
      ['enough + существительное', 'Проверить запас', 'С существительным enough ставится перед названием того, что вы считаете или измеряете. Отрицание показывает, что количества не хватает.', 'We haven’t got enough paint for a second coat.', 'У нас не хватит краски на второй слой.'],
    ], [
      ['The box won’t fit in the cupboard. It is ___ wide to go inside.', 'too', 'very', 'enough', 'Too wide to go inside выражает превышение предельно допустимой ширины.'],
      ['Рюкзак выдержит все книги. This backpack is ___.', 'strong enough', 'enough strong', 'too strong to carry them', 'Strong enough указывает, что нужная прочность достигнута. Enough следует за прилагательным.'],
      ['У нас ровно шесть билетов на шестерых. We have ___.', 'enough tickets for everyone', 'too many tickets for everyone', 'too few tickets for everyone', 'Число билетов совпадает с числом людей. Enough выражает достаточное количество.'],
      ['We can’t finish today. There is ___ time left.', 'too little', 'too few', 'too many', 'Time в значении запаса времени сочетается с little. Too little указывает на нехватку.'],
    ]),
  unit('B1', 'future-time-clauses', 'Будущее после when и until',
    'Различайте обещание, условие по времени и вопрос о будущем.', 'Present tenses in time clauses', [
      ['when / as soon as + Present Simple', 'Привязать действие к событию', 'Будущее уже задано обещанием в главной части. В части со значением времени назовите событие обычной формой настоящего времени.', 'I’ll text you as soon as the bus arrives.', 'Я напишу тебе, как только приедет автобус.'],
      ['until + Present Simple', 'Обозначить конец ожидания', 'Until задаёт границу действия. Если поезд ещё не пришёл, форма arrives всё равно уместна после until.', 'We’ll wait here until the rain stops.', 'Мы подождём здесь, пока дождь не прекратится.'],
      ['I wonder when … will …', 'Спросить о неизвестном времени', 'В косвенном вопросе when означает «в какой момент». Здесь можно выбрать will, если нужно предсказать будущее событие. Внутри вопроса сохраняется прямой порядок слов.', 'I wonder when the next update will appear.', 'Интересно, когда появится следующее обновление.'],
    ], [
      ['I’ll call as soon as the clinic ___ tomorrow.', 'opens', 'will open', 'would open', 'As soon as вводит событие, к которому привязан звонок. Для будущего открытия здесь подходит opens.'],
      ['Don’t press the button until the light ___ green.', 'turns', 'will turn', 'would turn', 'Until задаёт границу ожидания. Present Simple описывает будущую смену цвета в придаточном времени.'],
      ['Вы обещаете сообщить новость в момент прибытия Норы. Выберите обещание.', 'I’ll tell you when Nora arrives.', 'I’ll ask you when Nora will arrive.', 'I wonder when Nora will arrive.', 'В первом предложении прибытие задаёт время сообщения. В остальных речь идёт о выяснении времени прибытия.'],
      ['Вы спрашиваете о предполагаемом времени доставки. Do you know when ___?', 'the parcel will arrive', 'will the parcel arrive', 'does the parcel arrive tomorrow', 'Внутри косвенного вопроса подлежащее the parcel стоит перед will.'],
    ]),
  unit('B2', 'past-ability', 'Умел или всё-таки сумел?',
    'Различайте навык в прошлом, возможность и конкретный успешный результат.', 'Could and was able to', [
      ['could + глагол', 'Описать прежний навык', 'Когда речь об умении на протяжении периода, could сообщает, что человеку была доступна такая деятельность.', 'At eight, Liv could read music.', 'В восемь лет Лив уже умела читать ноты.'],
      ['managed to + глагол', 'Подтвердить разовый успех', 'Если важно, что конкретная попытка удалась, managed to подчёркивает достигнутый результат. Was able to тоже может сообщать о единичном успехе.', 'After three tries, Liv managed to unlock the case.', 'С третьей попытки Лив сумела открыть футляр.'],
      ['couldn’t / didn’t manage to', 'Сообщить о неудаче', 'Отрицательное couldn’t подходит и для одной неудачной попытки. С глаголами восприятия утвердительное could также естественно описывает ощущение в конкретный момент.', 'I could hear the bell, but I couldn’t reach the door.', 'Я слышал звонок, но не мог добраться до двери.'],
    ], [
      ['Как подчеркнуть, что после двух неудач вчерашняя попытка всё-таки удалась?', 'On my third attempt I managed to open the safe.', 'Before my third attempt I hoped to open the safe.', 'On my third attempt I was allowed to open the safe.', 'Managed to сообщает об успехе. Разрешение или надежда оставляют результат открытым.'],
      ['Nora could skate when she was six. Какой вывод следует именно из этой фразы?', 'В шесть лет Нора умела кататься.', 'В шестой день рождения Нора выиграла заезд.', 'В шесть лет Норе впервые разрешили выйти на этот каток.', 'Возраст и could skate описывают навык. Для конкретного старта или решения о допуске нужны дополнительные сведения.'],
      ['Мы пытались вызвать спасателей, но соединения не было. Выберите отчёт об этой попытке.', 'We couldn’t get through.', 'We didn’t have to get through.', 'We weren’t supposed to get through.', 'Couldn’t сообщает, что связаться не удалось. Остальные варианты описывают необходимость или ожидания.'],
      ['Когда погас свет, я всё ещё слышал пианино. Выберите описание непосредственного восприятия.', 'I could still hear the piano.', 'I still intended to listen to the piano.', 'I was still allowed to play the piano.', 'Could hear передаёт реальное слышимое в тот момент. Намерение слушать и разрешение играть выражают другие события.'],
    ]),
  unit('C1', 'nominalisation', 'Как связать абзацы через существительное',
    'Сверните событие в именную группу, сохранив участников и характер связи.', null, [
      ['approve → approval', 'Сделать событие темой следующей мысли', 'Уже упомянутое действие можно назвать существительным с this. Так следующее предложение начнётся с известного события и перейдёт к его последствиям.', 'The board approved the plan. This approval released the funds.', 'Совет одобрил план. Благодаря этому решению средства стали доступны.'],
      ['rejection of X by Y', 'Сохранить роли', 'В длинной именной группе of часто вводит объект, а by может назвать исполнителя. Проверьте роли, развернув группу обратно в предложение.', 'The rejection of the bid by the panel delayed the project.', 'Отклонение заявки комиссией задержало проект.'],
      ['after the closure / because of the closure', 'Сохранить тип связи', 'Существительное называет событие, а предлог показывает, какую связь вы утверждаете. After передаёт последовательность. Because of добавляет причинное объяснение.', 'Bus use rose after the closure of the bridge.', 'После закрытия моста автобусами стали пользоваться чаще.'],
    ], [
      ['The council postponed the hearing. Как продолжить абзац об этом решении?', 'This postponement gave residents another week.', 'This proposal gave residents another week.', 'This cancellation gave residents another week.', 'Postponement означает перенос. Proposal обозначает предложение, а cancellation означает отмену.'],
      ['The tenants criticised the landlord. Сохраните направление критики.', 'the tenants’ criticism of the landlord', 'the landlord’s criticism of the tenants', 'criticism of the tenants by the landlord', 'В первой группе tenants остаются авторами критики, а landlord — её объектом.'],
      ['Sales fell after the redesign. Какое свёрнутое описание сохраняет только известную последовательность?', 'the fall in sales following the redesign', 'the fall in sales caused by the redesign', 'the redesign in response to falling sales', 'Following сохраняет временную связь. Caused by вводит причину, а in response to меняет порядок событий.'],
      ['The grant was withdrawn. Имя исполнителя неизвестно. Как сослаться на это событие?', 'the withdrawal of the grant', 'the charity’s withdrawal of the grant', 'the panel’s decision to withdraw the grant', 'Первая формулировка сохраняет событие и оставляет исполнителя неназванным.'],
    ]),
  unit('C2', 'presupposition', 'Что уже заложено в вопросе',
    'Отделите сообщаемый факт от предпосылки и задайте нейтральный уточняющий вопрос.', null, [
      ['again / still', 'Выявить прошлое за текущей репликой', 'Again обычно отсылает к предыдущему событию или состоянию. Still представляет ситуацию как продолжение. При пересказе проверьте, есть ли основания считать этот фон общим знанием.', 'Is the lift out of order again?', 'Лифт снова не работает?'],
      ['stop + -ing', 'Проверить встроенное допущение', 'Вопрос о прекращении привычки обычно подаёт её существование в прошлом как данность. Если собеседник отвергает эту посылку, простой ответ yes или no может исказить его позицию.', 'When did the team stop publishing the minutes?', 'Когда команда перестала публиковать протоколы?'],
      ['whether …; if so, …', 'Сформулировать вопрос без навязанной посылки', 'В интервью с неизвестными исходными фактами сначала выясните, имело ли место событие. Последующий условный вопрос оставляет место и для отрицательного ответа.', 'Did you publish the figures? If so, when?', 'Вы публиковали данные? Если да, то когда?'],
    ], [
      ['Did the ferry break down again on Friday? Что говорящий обычно принимает за данность?', 'До пятницы уже был случай поломки этого парома.', 'Поломка в пятницу точно произошла.', 'Пятничная поломка длилась дольше прежней.', 'Again отсылает к прежней поломке. Именно факт новой поломки остаётся предметом вопроса.'],
      ['Вы не знаете, взимал ли клуб комиссию когда-либо. Как начать нейтральное интервью?', 'Has the club ever charged a fee for this? If so, when?', 'When did the club stop charging a fee for this?', 'Why is the club still charging a fee for this?', 'Первый вопрос допускает ответ «никогда». Stop и still в остальных вопросах заранее предполагают прежнюю комиссию.'],
      ['The mayor did not regret closing the pool. Что эта фраза обычно подаёт как состоявшееся событие?', 'Мэр закрыл бассейн.', 'Мэр выразил сожаление.', 'Мэр собирался вновь открыть бассейн.', 'Отрицание относится к сожалению. Оборот closing the pool сохраняет закрытие как фон для оценки.'],
      ['Редактор спрашивает Why did you publish the same report again? Отчёт вышел только один раз. Как ответить точнее всего?', 'The question assumes a second publication. We issued the report only once.', 'We published it again for a different reason.', 'We can explain why we published it a second time.', 'Первая реплика оспаривает исходную посылку. Остальные оставляют в силе представление о повторной публикации.'],
    ]),
];
