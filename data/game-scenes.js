// Each action is a complete verb phrase, suitable after a modal or an infinitive marker.
const actions = `
check the address|проверить адрес
book a window seat|забронировать место у окна
change the reservation|изменить бронь
catch the early train|успеть на ранний поезд
print the boarding pass|распечатать посадочный талон
pack the suitcase|собрать чемодан
find the departure gate|найти выход на посадку
collect the tickets|забрать билеты
rent a bicycle|взять велосипед напрокат
follow the route|следовать по маршруту
cross the street|перейти улицу
charge the phone|зарядить телефон
call a taxi|вызвать такси
read the map|изучить карту
visit the museum|посетить музей
buy a day pass|купить проездной на день
count the change|пересчитать сдачу
compare the prices|сравнить цены
weigh the apples|взвесить яблоки
exchange the jacket|обменять куртку
keep the receipt|сохранить чек
wrap the present|завернуть подарок
choose a birthday card|выбрать открытку ко дню рождения
order a sandwich|заказать бутерброд
pay the bill|оплатить счёт
reserve a table|заказать столик
slice the bread|нарезать хлеб
wash the vegetables|помыть овощи
boil the water|вскипятить воду
peel the potatoes|почистить картофель
measure the flour|отмерить муку
stir the soup|помешать суп
set the table|накрыть на стол
freeze the leftovers|заморозить остатки еды
water the plants|полить растения
feed the cat|покормить кота
lock the door|запереть дверь
switch off the oven|выключить духовку
mend the curtain|починить штору
hang up the washing|развесить бельё
replace the batteries|заменить батарейки
sweep the floor|подмести пол
fold the towels|сложить полотенца
clean the shelves|протереть полки
send the invoice|отправить счёт на оплату
edit the draft|отредактировать черновик
join the meeting|присоединиться к совещанию
save the file|сохранить файл
update the schedule|обновить расписание
check the figures|проверить цифры
share the screen|показать свой экран
answer the email|ответить на письмо
sign the contract|подписать договор
attach the report|приложить отчёт
move the deadline|перенести крайний срок
prepare the slides|подготовить слайды
correct the spelling|исправить орфографию
mark the essays|проверить сочинения
borrow a dictionary|взять словарь на время
return the textbook|вернуть учебник
review the notes|просмотреть записи
practise the dialogue|потренироваться в разыгрывании диалога
solve the puzzle|решить головоломку
explain the rule|объяснить правило
underline the heading|подчеркнуть заголовок
choose a partner|выбрать напарника
raise the curtain|поднять занавес
test the microphone|проверить микрофон
tune the guitar|настроить гитару
record the chorus|записать припев
learn the lyrics|выучить слова песни
play the melody|сыграть мелодию
film the rehearsal|снять репетицию на видео
turn on the subtitles|включить субтитры
pause the recording|приостановить запись
draw a portrait|нарисовать портрет
take a photograph|сделать фотографию
choose a frame|выбрать раму
plan a picnic|спланировать пикник
invite the neighbours|пригласить соседей
post the invitations|отправить приглашения по почте
collect the parcel|забрать посылку
write a review|написать отзыв
report the problem|сообщить о проблеме
change the password|сменить пароль
back up the photos|сделать резервную копию фотографий
book an appointment|записаться на приём
cancel the subscription|отменить подписку
`.trim().split("\n").map(line => line.split("|"));

// The bracket marks the only word changed in the editing challenge.
const frames = [
  ["Can we", "Можем ли мы", "?", "Can [us]", "После can в вопросе нужно подлежащее we. Форма us обозначает объект действия."],
  ["Could you", "Не могли бы вы", "?", "Could [your]", "После could в вопросе нужно подлежащее you."],
  ["She needs to", "Ей нужно", ".", "She [need] to", "С she в Present Simple употребляем needs."],
  ["They want to", "Они хотят", ".", "They [wants] to", "С they в Present Simple используем want."],
  ["We have to", "Нам приходится", ".", "We [has] to", "С we нужна форма have."],
  ["He wants to", "Он хочет", ".", "He [want] to", "Окончание -s связывает wants с подлежащим he."],
  ["Are you going to", "Вы собираетесь", "?", "[Is] you going to", "В вопросе с you нужна форма are."],
  ["She is planning to", "Она планирует", ".", "She [are] planning to", "В конструкции Present Continuous с she нужна форма is."],
  ["We are ready to", "Мы готовы", ".", "We [is] ready to", "С we перед ready ставим are."],
  ["Does he need to", "Ему нужно", "?", "Does he [needs] to", "После does используем начальную форму need."],
  ["Did they forget to", "Они забыли", "?", "Did they [forgot] to", "После did используем начальную форму forget."],
  ["Would you like to", "Хотели бы вы", "?", "Would you [likes] to", "После would нужен глагол в начальной форме."],
  ["I would prefer to", "Я бы предпочёл", ".", "I would [prefers] to", "После would используем prefer."],
  ["He is learning to", "Он учится", ".", "He [am] learning to", "С he нужна форма is."],
  ["We were asked to", "Нас попросили", ".", "We [was] asked to", "В прошедшем времени с we употребляется were."],
  ["She promised to", "Она пообещала", ".", "She [promising] to", "Здесь нужен глагол-сказуемое. Promised передаёт обещание в прошлом."],
];
export function grammarScenes() {
  const result = [];
  for (const [en, ru] of actions) {
    for (const [start, translation, punctuation, error, rule] of frames) {
      const wrong = error.split(" ");
      const index = wrong.findIndex(word => word.startsWith("["));
      wrong[index] = wrong[index].slice(1, -1);
      result.push({ en: start + " " + en + punctuation, ru: translation + " " + ru + punctuation,
        edit: wrong.join(" ") + " " + en + punctuation, index, rule });
    }
  }
  return result;
}

// Within each contrast all options have the same grammatical role and register.
const contrasts = [
  ["струнные инструменты", "cello violin viola guitar banjo harp lute mandolin", "духовые инструменты", "flute trumpet clarinet trombone oboe horn bassoon cornet"],
  ["птицы", "sparrow robin stork heron penguin swan pigeon magpie", "млекопитающие", "badger fox rabbit otter beaver wolf leopard donkey"],
  ["дни недели", "Monday Tuesday Wednesday Thursday Friday Saturday Sunday", "месяцы", "January February March April June August October December"],
  ["кухонная утварь", "ladle whisk spatula saucepan colander grater teapot skillet", "ручные столярные инструменты", "hammer chisel mallet plane saw rasp file gimlet"],
  ["деревья", "birch oak pine maple willow elm spruce ash", "цветковые травянистые растения", "tulip daisy poppy lily orchid iris daffodil violet"],
  ["фрукты", "apricot plum peach lemon pear mango banana pineapple", "корнеплоды", "carrot radish turnip beet parsnip swede celeriac beetroot"],
  ["металлы", "copper iron silver gold nickel zinc platinum aluminium", "ткани", "linen satin denim velvet tweed muslin chiffon corduroy"],
  ["предметы мебели", "sofa wardrobe bed desk armchair stool sideboard bookcase", "бытовая техника", "toaster blender dishwasher oven fridge dryer freezer microwave"],
  ["движение пешком", "stroll stride trudge march wander tiptoe limp hike", "действия голосом", "mutter shout whisper yell hum sing chant murmur"],
];
export function oddQuestions() {
  const rounds = [];
  for (const [labelA, listA, labelB, listB] of contrasts) {
    for (const [label, list, other, outside] of [[labelA, listA, labelB, listB], [labelB, listB, labelA, listA]]) {
      const members = list.split(" ");
      for (const word of outside.split(" ")) {
        for (let i = 0; i < members.length - 2; i++) {
          for (let j = i + 1; j < members.length - 1; j++) {
            for (let k = j + 1; k < members.length; k++) {
              const sample = [members[i], members[j], members[k]];
              const lengths = [word, ...sample].map(w => w.length);
              if (Math.max(...lengths) - Math.min(...lengths) > 4) continue;
              rounds.push(["Какие три слова входят в группу «" + label + "»? Выберите лишнее.",
                [word, ...sample], sample.join(", ") + " входят в группу «" + label + "». Слово " + word + " относится к группе «" + other + "»."]);
            }
          }
        }
      }
    }
  }
  return rounds;
}

const countable = `
ticket|for the concert
key|to the flat
receipt|from the supermarket
bench|by the river
blanket|for the guest
bottle|on the shelf
parcel|in the post
table|in the kitchen
cabinet|on the wall
fork|beside the plate
recipe|for onion soup
button|on the jacket
bicycle|in the garage
camera|for the trip
tunnel|under the river
bridge|over the canal
bus|to the airport
passport|for the journey
stamp|on the envelope
lesson|on Thursday
chapter|in the novel
mistake|in the essay
question|about the timetable
answer|on the board
notebook|in the bag
calculator|on the desk
appointment|with the dentist
interview|for the job
salary|for this position
invoice|for the repair
deadline|for the report
screen|in the lobby
meeting|with the team
concert|at the club
melody|for the chorus
drum|in the studio
painting|in the gallery
poem|about the sea
novel|by a young writer
bowl|for the salad
chair|by the window
slice|of toast
coin|in the wallet
locker|at the pool
towel|in the bathroom
kettle|on the cooker
screw|in the drawer
tent|for the hike
map|of the island
battery|for the torch
`;
const uncountable = `
traffic|on the motorway
homework|for tonight
research|into learning habits
information|about the route
news|from home
weather|during our holiday
accommodation|near the campus
scenery|along the coast
machinery|in the factory
clothing|for cold weather
jewellery|in the display case
cutlery|for the dining room
cash|for the bus fare
money|for groceries
change|for the parking meter
postage|on the parcel
electricity|from the grid
fuel|in the tank
petrol|for the car
diesel|for the van
oxygen|in the air
steam|from the kettle
smoke|from the chimney
sunshine|through the window
daylight|in the studio
darkness|in the cellar
dust|under the bed
mud|on the path
gravel|for the driveway
concrete|for the foundations
cement|in the mixture
flour|for the dough
rice|for dinner
pasta|for the salad
toast|for breakfast
butter|for the pastry
honey|for the sauce
vinegar|in the dressing
spinach|for the filling
garlic|for the soup
patience|with beginners
courage|in the face of danger
honesty|in a friendship
progress|in the course
permission|to enter
publicity|for the festival
training|for new recruits
software|for the computer
feedback|on the draft
evidence|in the investigation
`;
export function nounContexts() {
  return [countable, uncountable].flatMap((list, i) => list.trim().split("\n").map(line => {
    const [noun, context] = line.split("|");
    const example = (i === 0 ? "one " : "some ") + noun + " " + context;
    return [example, noun + " " + context, i === 0, i === 0
      ? "В этом значении можно выделить один предмет или один случай: one " + noun + "."
      : "В этом значении речь идёт о массе или понятии в целом: some " + noun + "."];
  }));
}

const stories = `
packed a suitcase|called a taxi|arrived at the terminal|showed a passport|boarded the plane
chose a recipe|bought the ingredients|mixed the batter|baked the cake|served the slices
booked a table|entered the café|read the menu|ordered some soup|paid the bill
found a vacancy|sent an application|attended an interview|accepted the offer|started the job
picked a novel|borrowed the book|read the chapters|finished the last page|returned the book
chose a destination|bought a rail pass|found the platform|caught the train|reached the city
noticed a leak|turned off the water|called a plumber|approved the repair|turned the water back on
wrote the lyrics|composed the tune|rehearsed the chorus|recorded the song|released the track
signed up for the race|collected a number|warmed up|crossed the start line|finished the race
chose a frame|ordered a print|collected the photo|framed the picture|hung it on the wall
read the assignment|drafted an outline|wrote the essay|checked the spelling|submitted the work
picked a hiking trail|packed a lunch|reached the hilltop|ate the sandwiches|walked back down
bought the seeds|prepared the soil|planted the seeds|watered the seedlings|picked the tomatoes
looked at the listings|visited the flat|signed the lease|collected the keys|moved in
opened the parcel|unwrapped the camera|charged the battery|inserted the memory card|took a photo
found the pattern|cut the fabric|sewed the pieces together|added the buttons|tried on the shirt
bought the tickets|entered the cinema|found the seats|watched the film|discussed the ending
opened the document|edited the draft|saved the changes|attached the file|sent the message
chose the date|booked the hall|sent the invitations|welcomed the guests|served the birthday cake
selected the parcel size|wrapped the gift|sealed the box|wrote the address|posted the parcel
`.trim().split("\n").map(line => line.split("|"));
export function storyRounds() {
  const result = [];
  for (const steps of stories) {
    for (let a = 0; a < steps.length - 2; a++) {
      for (let b = a + 1; b < steps.length - 1; b++) {
        for (let c = b + 1; c < steps.length; c++) {
          const [first, next, last] = [steps[a], steps[b], steps[c]];
          const forms = [
            "Before I " + next + ", I " + first + ". Finally, I " + last + ".",
            "I " + last + " after I " + next + ". Earlier that day, I " + first + ".",
            "I " + next + " after I " + first + ". A little later, I " + last + ".",
          ];
          result.push([forms[(a+b+c)%3], [first, next, last], "Порядок событий: " + first + " → " + next + " → " + last + "."]);
        }
      }
    }
  }
  return result;
}
