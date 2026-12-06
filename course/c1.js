import {unit} from './model.js';
const level = 'C1';
export default [
  unit(level,'negative-inversion','Инверсия после rarely и only then','Перестройте фразу для выразительного доклада и сохраните порядок слов в нужной части.','units 99–100',[
    ['Rarely + auxiliary + subject','Выдвинуть редкое событие','После начального ограничительного или отрицательного наречия перед подлежащим появляется вспомогательный глагол. Если его нет, добавьте do, does или did.','Rarely did the panel agree so quickly.','Редко комиссия приходила к согласию так быстро.'],
    ['Only after … did …','Отложить основной вывод','Инверсия относится к главной части. Внутри придаточного после only after порядок остаётся обычным.','Only after the review ended did the errors surface.','Ошибки обнаружились только после окончания проверки.'],
    ['Only + подлежащее','Ограничить самого исполнителя','Если only выделяет подлежащее, обычный порядок сохраняется. Сравните, что ограничено: время действия или круг участников.','Only the editor saw the first draft.','Только редактор видел первый вариант.'],
  ],[
    ['Never before ___ such a quiet crowd.','had we seen','we had seen','had seen we','Начальное never before требует перестановки had и we.'],
    ['Only after the meeting ended ___ the mistake.','did she notice','she did noticed','noticed did she','Инверсия находится в главной части, после did глагол стоит в начальной форме.'],
    ['Только один свидетель узнал голос. Выберите нейтральное утверждение.','Only one witness recognised the voice.','One witness recognised only the voice.','One witness only recognised the voice later.','Only относится к подлежащему, поэтому инверсия не нужна.'],
    ['No sooner had we sat down ___ the bell rang.','than','when','as','Парная конструкция для двух последовательных событий — no sooner … than.'],
  ]),
  unit(level,'conditional-inversion','Условие без if','Сделайте условие уместным для официального письма или аналитического ответа.','units 83–85, 99–100',[
    ['Should you need …','Возможное будущее условие','В деловой переписке should перед подлежащим мягко вводит возможное обстоятельство. Следующий смысловой глагол ставится в начальной форме.','Should you need a receipt, contact our office.','Если вам понадобится квитанция, свяжитесь с офисом.'],
    ['Were … to …','Отдалённая гипотеза','Для маловероятного сценария используйте were + подлежащее + to-инфинитив. При именном сказуемом were может непосредственно соединяться с прилагательным или существительным.','Were the route to close, costs would rise.','Если бы маршрут закрылся, расходы бы выросли.'],
    ['Had … + V3','Несостоявшееся прошлое','В третьем условном перенесите had перед подлежащим и уберите if. Отрицание not в полной форме ставится после подлежащего.','Had we not checked the figures, the error would have stood.','Если бы мы не проверили цифры, ошибка осталась бы.'],
  ],[
    ['___ you require assistance, ring extension eight.','Should','Had','Were to','Should you require — формальная версия If you should require.'],
    ['Were the supplier ___ withdraw, we would postpone.','to','had','that','Were + subject + to-infinitive выражает гипотезу.'],
    ['Had Lea ___ the note, she would have called.','seen','saw','see','Had уже является частью Past Perfect, после него нужна третья форма.'],
    ['Выберите полную отрицательную инверсию If I had not intervened.','Had I not intervened','Had I intervened earlier','Should I not intervene','В инверсии без сокращения not следует за подлежащим.'],
  ]),
  unit(level,'clefts','Как выделить главное в ответе','Исправьте неверную догадку, выделив время, человека или нужное действие.','unit 98',[
    ['It was … that …','Выделить одну деталь','Поставьте исправляемую деталь между it was и that. В остальной части сохраните знакомую собеседнику информацию.','It was Tuesday that we booked, not Thursday.','Мы забронировали именно вторник, а не четверг.'],
    ['What … is …','Назвать важное в конце','What-придаточное задаёт рамку, а после is или was помещается содержательный ответ. При чтении выделите голосом новую информацию.','What we need is a quieter room.','Нам нужно вот что — более тихая комната.'],
    ['do / does / did + глагол','Опровергнуть отрицательное ожидание','Ударный вспомогательный глагол утверждает, что действие действительно было. Форму времени несёт вспомогательный глагол.','I did send the attachment.','Я действительно отправил вложение.'],
  ],[
    ['Собеседник ошибся только днём. Как выделить именно пятницу?', 'It was Friday that we chose.','It was we who chose Friday.','What we chose was a venue.','Положение Friday сразу после it was выделяет день.'],
    ['What worries me most ___ the missing signature.','is','does','has','What worries me most работает как единое подлежащее.'],
    ['I did ___ the invitation. Please check your spam folder.','send','sent','sending','После усилительного did нужна начальная форма.'],
    ['Что подчёркивается в «It was Nina who raised the objection»?', 'Кто высказал возражение.','Когда прозвучало возражение.','Почему возникло возражение.','Между it was и who стоит Nina.'],
  ]),
  unit(level,'participles','Компактные причастные обороты','Сократите два предложения, явно сохранив исполнителя каждого действия.','units 58–59',[
    ['-ing, + подлежащее','Действия общего исполнителя','Начальный оборот обычно относится к подлежащему главного предложения. Проверьте, может ли именно этот человек или предмет выполнить оба действия.','Crossing the square, I noticed a new mural.','Переходя площадь, я заметил новую роспись.'],
    ['V3, + подлежащее','Сжатое пассивное описание','Причастие прошедшего времени показывает, что действие было направлено на подлежащее. Полную версию часто можно восстановить с be.','Built from local stone, the hall stays cool.','Построенный из местного камня зал сохраняет прохладу.'],
    ['having + V3','Завершить первое действие раньше','Perfect participle делает предшествование явным. Этот оборот удобен, когда порядок действий важен для вывода.','Having checked the invoice, Lu authorised payment.','Проверив счёт, Лу одобрила оплату.'],
  ],[
    ['Вы гуляли по музею и увидели портрет. Выберите вариант с верным исполнителем.','Walking through the museum, I saw a portrait.','Walking through the museum, a portrait caught my eye.','Walking through the museum, the portrait was seen.','После начального walking требуется подлежащее, которое действительно шло.'],
    ['___ from recycled glass, the tiles reflect light.','Made','Making','Having made','Плитки изготовили из стекла, поэтому пассивное причастие Made.'],
    ['Having ___ the terms, they signed the lease.','read','reading','to read','После having используется третья форма. У read она пишется так же, как начальная.'],
    ['Что произошло раньше в «Having counted the votes, Jo announced the result»?', 'Подсчёт голосов.','Объявление итога.','Оба одновременно.','Having counted задаёт завершённый предыдущий этап.'],
  ]),
  unit(level,'reported-passives','Сообщают, что…','Передайте сообщение СМИ и покажите, когда произошло описываемое действие.','unit 25',[
    ['It is reported that …','Начать с сообщения','Безличная рамка позволяет передать чужие сведения и не называть конкретного репортёра. Точное указание источника можно добавить отдельно.','It is reported that the archive is intact.','Сообщается, что архив цел.'],
    ['X is believed to be …','Начать с объекта сообщения','Грамматическим подлежащим становится предмет обсуждения. Простой инфинитив обозначает ситуацию, одновременную с сообщаемым мнением.','The panel is believed to be independent.','Считается, что комиссия независима.'],
    ['X is said to have done …','Отделить более раннее событие','Перфектный инфинитив обозначает действие, которое уже произошло к моменту сообщения. Для продолжающегося процесса используется to be doing.','The donor is said to have left in May.','Говорят, что жертвователь уехал в мае.'],
  ],[
    ['It ___ thought that the letter is genuine.','is','has','does','Безличная рамка требует пассивной формы is thought.'],
    ['The vessel is believed ___ lost power before it hit the rocks.','to have','to be','that it','Потеря мощности произошла раньше, поэтому нужен перфектный инфинитив to have lost.'],
    ['Аналитики считают, что переговоры идут прямо сейчас.','Talks are thought to be continuing.','Talks are thought to have ended.','Talks are thought to begin tomorrow.','To be continuing передаёт текущий процесс.'],
    ['Что утверждает «The diary is said to be genuine»?', 'О подлинности дневника сообщают другие.','Подлинность дневника доказал сам автор фразы.','Автор фразы лично проверил подлинность дневника.','Is said to маркирует приписываемое другим утверждение.'],
  ]),
  unit(level,'mandative','Suggest that she go','Сформулируйте официальную рекомендацию и отделите её от сообщения о факте.','unit 39',[
    ['recommend that + base form','Передать рекомендацию','В формальном стиле после recommend, demand или insist в значении требования встречается сослагательная начальная форма. У третьего лица нет окончания -s.','We recommend that the chair consult residents.','Мы рекомендуем председателю посоветоваться с жителями.'],
    ['should + глагол','Представить сходную рекомендацию','В британском английском распространён вариант с should. После него также употребляется начальная форма смыслового глагола.','They proposed that the grant should be renewed.','Они предложили продлить грант.'],
    ['insist that + факт','Утверждать, что нечто произошло','Insist может означать настойчивое утверждение о реальности. Тогда обычная временная форма передаёт содержание заявления. Смотрите на намерение говорящего.','He insisted that he had paid already.','Он настаивал, что уже заплатил.'],
  ],[
    ['Выберите сослагательную форму. The panel recommends that the rule ___ revised.','be','is being','was','В mandative subjunctive используется неизменяемое be.'],
    ['Подберите вариант с should. They proposed that she should ___ the meeting.','chair','chairs','chaired','После should ставится начальная форма.'],
    ['The witness insisted that she had seen the car. Что она делала?', 'Настаивала, что видела машину.','Требовала, чтобы показали машину.','Настаивала, чтобы машину осмотрели.','Had seen описывает событие, о котором свидетельница заявляет.'],
    ['В формальном американском варианте дополните требование. They demand that he ___ immediately.','resign','to resign','resigning','После that he форма сослагательного наклонения совпадает с resign.'],
  ]),
  unit(level,'reporting-patterns','Глаголы пересказа и их модели','Отличите признание от отрицания и предложение помощи от обвинения.','units 32–36',[
    ['deny / admit + -ing','Передать отношение к поступку','Deny означает отрицать, admit — признавать. Форма на -ing называет поступок, а контекст показывает, когда он произошёл.','Inez denied changing the date.','Инес отрицала, что поменяла дату.'],
    ['offer / refuse + to do','Передать решение говорящего','В offer to do говорящий сам предлагает действие. В refuse to do он сам отказывается его выполнять. Найдите исполнителя исходной реплики.','Mara offered to drive us home.','Мара предложила отвезти нас домой.'],
    ['accuse someone of + -ing','Назвать обвиняемого','Accuse требует объекта и предлога of. После предлога действие оформляется формой на -ing.','They accused him of hiding the notes.','Они обвинили его в том, что он спрятал записи.'],
  ],[
    ['“I didn’t delete it.” He denied ___ it.','deleting','to delete','delete','После deny действие выражается формой на -ing.'],
    ['“I can carry that for you.” Rae offered ___ the box.','to carry','carrying','that carry','Предложение самому выполнить действие передаёт offer to carry.'],
    ['They accused the agent ___ leaking the file.','of','to','for','Устойчивая модель — accuse someone of doing something.'],
    ['“Yes, I changed the date.” Как точно передать признание?', 'She admitted changing the date.','She denied changing the date.','She begged them to change the date.','Admitted сохраняет согласие с тем, что действие совершила она сама.'],
  ]),
  unit(level,'degrees-probability','Шкала вероятности','Покажите, считаете ли вы сценарий почти неизбежным или лишь возможным.','units 17, 77–78',[
    ['be bound to','Высокая ожидаемость','Bound to выражает очень сильное ожидание говорящего. Контекст может относить его как к приятному, так и к нежелательному исходу.','With no insulation, the room is bound to get cold.','Без теплоизоляции комната наверняка остынет.'],
    ['may well / could conceivably','Разная сила возможности','May well показывает, что версия вполне правдоподобна. Conceivably делает акцент на мыслимости сценария даже при слабых основаниях.','The delay may well affect the opening night.','Задержка вполне может повлиять на вечер открытия.'],
    ['be unlikely to','Низкая ожидаемость','После likely и unlikely можно использовать to-инфинитив. Малая вероятность сохраняет возможность исключения.','The venue is unlikely to reopen tonight.','Вряд ли площадка снова откроется сегодня вечером.'],
  ],[
    ['Вы считаете сбой практически неизбежным.','The system is bound to fail.','The system could conceivably fail.','Failure can be ruled out.','Bound to выражает сильнейшее ожидание среди этих вариантов.'],
    ['The sample is unlikely ___ survive the journey.','to','that','for','После unlikely с подлежащим the sample — to survive.'],
    ['Вы допускаете даже маловероятный сценарий.','It could conceivably work.','It is certain to work.','It is impossible for it to work.','Could conceivably оставляет гипотетическую возможность.'],
    ['Что сообщает «They may well decline»?', 'Отказ представляется вполне вероятным.','Они уже приняли приглашение.','У них нет права отказаться.','Вместе may и well оценивают вероятность отказа.'],
  ]),
  unit(level,'ellipsis','Чего в ответе можно не повторять','Сократите знакомую часть реплики, сохранив время и однозначность.','units 62–65',[
    ['Yes, I have / No, she didn’t','Оставить вспомогательный глагол','Повторяемую группу глагола можно восстановить из вопроса. В кратком ответе оставьте соответствующий вспомогательный или модальный глагол.','Has Uma called? She has.','Ума звонила? Да, звонила.'],
    ['intend to / hope to','Сохранить to в ответе','Когда известен сам инфинитив действия, после некоторых глаголов можно оставить один маркер to. Такое сокращение естественно в диалоге.','Will you exhibit again? I hope to.','Ты снова покажешь работы на выставке? Надеюсь.'],
    ['if so / if not','Отослать к целому сообщению','So заменяет утвердительную ситуацию, not — её отрицание. Проследите, к какому именно утверждению относится короткая связка.','The train may be full. If so, we’ll wait.','Возможно, поезд переполнен. Если это так, мы подождём.'],
  ],[
    ['Did Lina pay? Yes, she ___.','did','has','is','Did сохраняет время и заменяет paid.'],
    ['“Will you volunteer?” “I’d love ___.”','to','that','of','После would love в ответе остаётся to от известного инфинитива.'],
    ['The office may be shut. If so, leave a note. Когда оставить записку?', 'Если офис закрыт.','Если офис открыт.','Только до открытия почты.','If so отсылает к предыдущему предположению о закрытом офисе.'],
    ['“Mina can’t join us.” “No, she ___.” Подтвердите её невозможность прийти.','can’t','does','isn’t','В кратком подтверждении сохраняется модальный глагол и отрицание.'],
  ]),
  unit(level,'future-in-past','Будущее из прошлого','Сообщите о давнем намерении, прогнозе и почти начавшемся действии.','unit 14',[
    ['would + глагол','Будущее относительно прошлого','В рассказе часто важно восстановить ожидания человека до того, как исход стал известен. Would передаёт будущее с той прошлой точки зрения.','In April nobody knew the shop would close in June.','В апреле никто не знал, что в июне магазин закроется.'],
    ['was/were going to','Прежнее намерение','Эта форма сообщает о существовавшем плане. Последующая фраза уточняет, удалось ли план осуществить.','I was going to ring, but my battery died.','Я собиралась позвонить, но телефон разрядился.'],
    ['was about to','Действие вот-вот должно было начаться','About to показывает близость события в прошлом. Добавьте when-придаточное, чтобы описать вмешавшееся событие.','The host was about to speak when the power failed.','Ведущий уже собирался заговорить, когда отключили электричество.'],
  ],[
    ['In 1990 few guessed that the street ___ become so fashionable.','would','has','is to have','Would помещает будущую известность после прошлой точки отсчёта.'],
    ['I was about ___ leave when the doorbell rang.','to','for','that','Выражение близкого будущего строится как be about to do.'],
    ['She was going to apply, but changed her mind. Что известно?', 'У неё был план, который она пересмотрела.','Она обязательно подала заявление.','Она никогда не думала подавать заявление.','Was going to описывает намерение, а последняя часть сообщает о его изменении.'],
    ['Как описать почти начавшуюся речь, прерванную сигналом?', 'He was about to speak when the alarm sounded.','He had been speaking for an hour when it sounded.','He had already finished before it sounded.','About to speak помещает момент непосредственно перед началом речи.'],
  ]),
];
