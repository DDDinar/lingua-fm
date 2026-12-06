import { choice as c, gap as g } from './items.js';
const reading = [
  { title: '1 · Multiple-choice cloze', lead: 'Choose the word that best fits each numbered gap.',
    passage: 'A new walking club wanted to (1) ___ awareness of forgotten footpaths. Its members decided to (2) ___ a closer look at an old railway track. A retired driver put them in (3) ___ with the owner of the land.',
    qs: [
      c('Gap 1',['rise','raise','lift','grow'],1,'Raise awareness is the established combination. Rise is intransitive.'),
      c('Gap 2',['do','give','make','take'],3,'Take a closer look means examine more carefully.'),
      c('Gap 3',['touch','reach','access','range'],0,'Put someone in touch with someone means introduce them or provide contact details.')
    ] },
  { title: '2 · Open cloze', lead: 'Write exactly ONE word in each gap.',
    passage: 'The museum is much smaller (1) ___ it looks from the street. Despite its size, it is well known (2) ___ its collection of wooden toys. Visitors are asked to leave their bags at the desk so (3) ___ the narrow aisles stay clear.',
    qs: [
      g('Gap 1','than','A comparative adjective introduces its comparison with than.'),
      g('Gap 2','for','Known for introduces what makes something famous.'),
      g('Gap 3','that','So that introduces the purpose of the request.')
    ] },
  { title: '3 · Word formation', lead: 'Change each word in capitals to fit its gap.',
    passage: 'The project relied on the (1) ___ of people who gave their time. Each new helper received a clear (2) ___ of the job. At first the organiser thought the target was (3) ___ because there were only two days left, but the team finished on time.',
    qs: [
      g('1 · GENEROUS','generosity','The noun after the is generosity.'),
      g('2 · DESCRIBE','description','A clear description needs a singular noun.'),
      g('3 · POSSIBLE','impossible','The deadline explains a negative judgement. The required negative form is impossible.')
    ] },
  { title: '4 · Key word transformations', lead: 'Complete each second sentence with TWO to FIVE words, including the unchanged key word. This trainer gives 2 marks for a full answer and 1 for a recognised correct segment within the word limit.',
    qs: [
      g('I last visited the studio in March.  ·  SINCE\nI have ___ March.','not visited the studio since|not visited it since|not been back there since|not been back since|not been there since|not visited since','Have not visited expresses an unfinished period up to now. Since identifies its start.',2,{keyword:'since', parts:['^not visited\\b','\\bthe studio since$']}),
      g('The tickets were too expensive for Max to buy.  ·  ENOUGH\nMax did not have ___ the tickets.','enough money to buy|enough cash to buy|enough money for|enough cash for|enough to pay for|enough money to purchase|enough funds to buy|enough money to afford','Have enough money to buy expresses the same lack of funds.',2,{keyword:'enough',parts:['^enough (money|cash)\\b','\\bto buy$']})
    ] },
  { title: '5 · Reading for detail', lead: 'Read the feature and choose the best answer to each question.',
    passage: `When I offered to help at a repair café, I imagined a row of professionals quietly restoring other people's possessions. I arrived with a broken lamp, intending to leave it at the desk and collect it after lunch. The volunteer at the entrance handed me a screwdriver instead. “It stays yours while we work,” she said. The surprise was not the tool but the responsibility that came with it.

My partner for the morning, Ellis, could clearly have repaired the lamp in minutes. Each time I expected him to take over, however, he asked what I had noticed. At first I mistook his pauses for uncertainty. Gradually I realised he was giving me space to form a theory. The loose connection was almost disappointingly simple once I found it.

I had expected the repaired lamp to be the day's reward. The following week, though, I opened a faulty kitchen timer without waiting for somebody to rescue it. I did not manage to fix the timer, but I could describe the problem clearly to a technician. That small change in my behaviour was worth more to me than the price of a new lamp.`,
    qs: [
      c('What assumption did the writer make before arriving?',['Visitors would help staff repair another visitor’s object.','Visitors would leave objects for others to fix.','Visitors would demonstrate the fault before leaving their object.','Visitors would arrange repairs with an outside technician.'],1,'The writer planned to drop off the lamp and collect it later.',2),
      c('Why did Ellis pause?',['He wanted the writer to suggest an explanation.','He wanted time to identify the right tool.','He wanted the writer to copy his technique.','He wanted to check the writer’s technical vocabulary.'],0,'His questions and pauses gave the writer room to form a theory.',2),
      c('What does the timer incident illustrate?',['The writer valued being able to finish repairs independently.','The writer valued knowing which faults to leave alone.','The writer valued a new willingness to investigate.','The writer valued avoiding the expense of professional advice.'],2,'Even without fixing the timer, the writer investigated and described its fault.',2)
    ] },
  { title: '6 · Gapped text', lead: 'Which sentence fits each gap? One sentence is extra.',
    passage: 'Rina wanted to sketch birds without disturbing them. She first tried sitting beside the pond in a red coat. (1) ___ After that experience, she chose a dull jacket and waited behind a screen. A small bird eventually landed beside her. She began with the outline rather than the feathers. (2) ___ By the time the bird flew off, she had already captured its shape.',
    qs: [
      c('Gap 1',['This choice left time to add details later.','She finished the feathers before starting on the outline.','The birds took flight as soon as the bright colour appeared.'],2,'The coat explains the flight, and after that experience links it to the new jacket.',2),
      c('Gap 2',['This choice left time to add details later.','She finished the feathers before starting on the outline.','The birds took flight as soon as the bright colour appeared.'],0,'This choice refers to drawing the outline before the feathers.',2)
    ] },
  { title: '7 · Multiple matching', lead: 'Which contributor mentions each experience? A contributor may be chosen more than once.',
    passage: 'A · Nia: I joined a community choir because it met close to home. I thought everyone would already read music. In fact, the leader taught every line by ear, which made it much easier for me to join in.\n\nB · Leo: I took up running with a neighbour. We train even when I would rather stay indoors because I know somebody will be waiting at the gate.\n\nC · Pia: I planned to improve my drawing in a weekend class. A friend persuaded me to display one of my sketches at the library, something I had never intended when I signed up.',
    qs: [
      c('Who benefits from a commitment to another person?',['Nia','Leo','Pia'],1,'Leo goes out because his neighbour expects him.'),
      c('Who discovered that an expected skill was unnecessary?',['Nia','Leo','Pia'],0,'Nia expected to need music reading, yet learned by ear.'),
      c('Who showed the results of an activity to an audience unexpectedly?',['Nia','Leo','Pia'],2,'Pia put a sketch on public display at a friend’s suggestion.')
    ] }
];
export const b2 = {
  id:'b2-first', title:'Cambridge B2 First', summary:'Reading & Use of English, Writing и Speaking. Короткая работа с текстом, два письменных задания и устная практика.',
  duration:'до 124 мин', detail:'На 19 вопросов по чтению и лексико-грамматическим моделям отведено 30 минут. На две письменные работы — 80 минут, на четыре части устной практики — 14 минут. Вопросы и инструкции доступны в тексте.',
  sources:[
    ['Структура B2 First','https://www.cambridgeenglish.org/exams-and-tests/first/exam-format/'],
    ['Критерии в B2 First Handbook','https://www.cambridgeenglish.org/Images/167791-b2-first-handbook.pdf']
  ],
  sections:[
    {id:'reading',title:'Reading & Use of English',kind:'objective',minutes:30,detail:'19 вопросов в семи частях, максимум 26 сырых баллов. Части 1–3 и 7 дают по 1 баллу, части 5–6 по 2. В части 4 возможен 1 балл за предусмотренный фрагмент преобразования.',groups:reading},
    {id:'writing',title:'Writing',kind:'writing',minutes:80,detail:'Два текста по 140–190 слов. Первое задание обязательно, во втором выберите одну из трёх тем. Оба текста равнозначны.',groups:[
      {title:'1 · Essay',lead:'Write 140–190 words in an appropriate style.',
       passage:'Your English class has discussed whether young people should work part-time while studying. Your teacher asks you to write an essay answering this question: Is a part-time job a good idea for students?\n\nWrite about managing time, learning practical skills and one idea of your own. Give reasons for your opinion.',
       guidance:'Найдите все три пункта, включая собственную идею. Проверьте, что мнение подкреплено доводами, а стиль подходит для эссе.'},
      {title:'2 · Choose a task',lead:'Choose ONE task and write 140–190 words. The reader and purpose will differ.',
       choices:[
        {label:'Review',passage:'An English-language website wants reviews of places to study outside the home. Review one place, explain what makes studying there easy or difficult, and say which learners would benefit from visiting it.',guidance:'Назовите место, оцените его на конкретных примерах и дайте рекомендацию определённому читателю.'},
        {label:'Email',passage:'An English-speaking friend is designing a walking tour of your town for teenage visitors. Write an email suggesting two stops, explaining why teenagers would enjoy them and offering some practical advice about the route.',guidance:'Есть два места, доводы, практическая деталь и дружеское обращение.'},
        {label:'Article',passage:'A student magazine asks: What skill surprised you when you learned it? Write an article describing the experience, explaining what surprised you and encouraging readers to try something new.',guidance:'Заинтересуйте читателя конкретным моментом и объясните неожиданность. Завершите обращением к аудитории.'}
       ]}
    ],rubric:[
      ['Content','Читатель получил всю запрошенную информацию, лишние подробности не отвлекли его.'],
      ['Communicative achievement','Жанр, тон и способы убеждения подходят указанному читателю.'],
      ['Organisation','Абзацы и связки помогают читателю следить за мыслью.'],
      ['Language','Словарь и грамматика достаточно разнообразны и точны для задания.']
    ]},
    {id:'speaking',title:'Speaking',kind:'speaking',minutes:14,detail:'Четыре части. Пригласите партнёра для ролей A и B. В одиночку можно отрепетировать свою реплику; взаимодействие оценивайте после живого обмена.',groups:[
      {title:'1 · Interview',lead:'About 2 minutes for the pair. Take turns answering.',passage:'What do you enjoy doing after work or study?\nDo you prefer to plan a day in advance? Why?\nTell us about a skill you would like to develop in the next year.',guidance:'Ответьте на вопрос напрямую и добавьте относящуюся к нему деталь.'},
      {title:'2 · Compare photographs',lead:'Candidate A: speak for one minute. Candidate B: respond for about 30 seconds. Swap roles for a second comparison.',
       passage:'A: Compare the two photographs and say what the people might find challenging in these situations.\nB: Which situation would require more trust in other people? Why?\n\nSwap: B compares the settings and explains how the people might prepare. A says which activity seems harder to practise.',
       photos:[
        {file:'pool.jpg',alt:'An astronaut works on a spacecraft mock-up in a training pool.',label:'Underwater training, 1966',url:'https://images.nasa.gov/details/s66-54938'},
        {file:'orbit.jpg',alt:'An astronaut holds a handrail on the outside of a space station.',label:'Spacewalk, 2009',url:'https://images.nasa.gov/details/s127e006846'}
       ],guidance:'Сравните ситуации и предположите причины, вместо перечисления предметов на фото. Для второго участника здесь повторно используется эта же пара снимков.'},
      {title:'3 · Collaborative task',lead:'Discuss together for about two minutes, then spend one minute reaching a decision.',
       passage:'A college wants students to share practical skills. Discuss how useful each method could be: a weekly workshop, a noticeboard, a student podcast, short lunchtime demonstrations, a skills exchange app.\n\nNow agree which TWO methods the college should try first.',
       guidance:'Задайте уточняющий вопрос, отреагируйте на предложение партнёра и объясните совместный выбор.'},
      {title:'4 · Follow-up discussion',lead:'Allow about four minutes for the pair.',
       passage:'Which practical skills should schools teach?\nIs learning from a friend easier than learning from a professional?\nShould colleges pay students who teach others?\nWill online demonstrations ever replace learning in person?',
       guidance:'Поддержите идею примером, дайте партнёру время ответить и сравните ваши точки зрения.'}
    ],rubric:[
      ['Grammar and vocabulary','Хватает ли языковых средств, чтобы сравнивать, предполагать и обосновывать?'],
      ['Discourse management','Развиваются ли идеи связно, соразмерно вопросу и отведённому времени?'],
      ['Pronunciation','Понятны ли звуки, ударения и интонация собеседнику?'],
      ['Interactive communication','Отвечаете ли вы на идеи партнёра и поддерживаете ли совместное обсуждение? Этот пункт можно пропустить при работе в одиночку.']
    ]}
  ]
};
