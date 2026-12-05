import { choice as c, gap as g, fact as f } from './items.js';

const listening = [
  {
    title: '1 · Booking a workshop',
    lead: 'Complete the booking notes. Use ONE WORD AND/OR A NUMBER for each answer.',
    script: [
      ['Maya','Harbour Arts, Maya speaking. What can I do for you?'],
      ['Ben','I saw your poster for the weekend classes. I had thought of doing photography, but my sister gave me a camera lesson for my birthday. Your pottery workshop sounds more interesting now. Is there still a place?'],
      ['Maya','There is. I can put your name down for pottery. We used to run it on the twelfth of May. The tutor is away then, so the booking is now for the nineteenth of May.'],
      ['Ben','That suits me. I can get there at nine. Does the class start then?'],
      ['Maya','The building opens at nine, but the tutor needs time to set out the clay. Your session starts at half past nine. Please arrive a few minutes before that.'],
      ['Ben','Certainly. The poster mentions a place in Harbour Street. Is that where I should go?'],
      ['Maya','That is our office. The class itself is in the studio on King Street. Use the door beside the florist. Inside, turn left. There are several studios, and yours is room eight. It has a blue number on the door.'],
      ['Ben','Thank you. What should I bring? Old clothes, perhaps?'],
      ['Maya','Old clothes are sensible. We supply the tools and the clay. The one thing you need to bring yourself is a towel for your hands. There are aprons on the back of the door.'],
      ['Ben','Good. And what will the workshop cost? My old leaflet says forty pounds.'],
      ['Maya','That included lunch. We no longer provide a meal, so the fee for the whole workshop is thirty-two pounds. You can pay on arrival, but the tutor only takes cash. Our office has a card machine, the studio does not.'],
      ['Ben','Right. If I cannot come, how late can I cancel without losing my place fee?'],
      ['Maya','We need to know by Thursday. On Friday the tutor buys the materials. And one more thing: we leave a message if arrangements change. Would you prefer a phone call?'],
      ['Ben','I rarely pick up while I am working. Please contact me by email. I check it several times a day.']
    ],
    qs: [
      g('Workshop subject: ___','pottery','Ben originally considered photography but books pottery.'),
      g('New date: ___ May','19|19th|nineteenth','The 12th was the previous date.'),
      g('Class starts at ___ a.m.','9:30|09:30|9.30|09.30','The building opens at 9. The session begins half an hour later.'),
      g('Studio address: ___ Street','King','Harbour Street is the office address.'),
      g('Room number: ___','8|eight','The blue number on the studio door is eight.'),
      g('Item the participant must bring: a ___','towel','The studio provides tools, clay and aprons.'),
      g('Workshop fee: £___','32|thirty-two','The current price excludes lunch.'),
      g('Payment at the studio must be in ___','cash','The card machine is at the office.'),
      g('Last day for cancellation without charge: ___','Thursday','Materials are bought on Friday.'),
      g('Preferred method for updates: ___','email|e-mail','Ben does not normally answer calls at work.')
    ]
  },
  {
    title: '2 · A community garden',
    lead: 'Choose one answer or complete each gap with ONE WORD from the talk.',
    script: [
      ['Guide','Welcome to North Gate Garden. Some local people think we took over a playing field. In fact, this ground was once occupied by a garage. It had been empty for years when the council offered it to our group. The first beds were paid for by a local hospital. The council offered land, not money, and a supermarket gave us tools later.'],
      ['Guide','You will see that our front gate is narrow. If you have brought a bicycle, leave it by the library across the road. The fence beside the gate must stay clear for deliveries. Inside the gate, the first structure is a small wooden hut. You can collect gloves there; tools are kept further on in the old brick shed.'],
      ['Guide','Our newest activity is a quiet planting session. We tried holding it on Mondays, but that clashed with a class at the library. It now takes place on Wednesdays. There is no need to book unless you are coming as a school group. School groups must give us notice because they need a second supervisor.'],
      ['Guide','This summer, our biggest difficulty is water. Neither volunteers nor seeds are in short supply. The ground dries quickly, so we cover it with straw. Straw holds moisture in the soil. Last year somebody spread gravel on one bed. That helped the path but was difficult to remove when we wanted to dig.'],
      ['Guide','We sell some of the fruit we grow. The money has a single purpose this season: we are buying a new pump. We considered lights for the shed, but they will have to wait. Before leaving, please put a comment in our visitors’ book. We especially want your suggestions for a winter activity. We already have enough offers of summer help.']
    ],
    qs: [
      c('What used to stand on this land?',['A garage','A hospital','A sports pavilion'],0,'The guide corrects the story about a playing field.'),
      c('Who paid for the first planting beds?',['A supermarket','A hospital','The council'],1,'The hospital paid, the council supplied land, and the shop donated tools.'),
      g('Leave bicycles by the ___.','library','The front gate must remain clear.'),
      g('Collect ___ from the wooden hut.','gloves','Tools are in a different building.'),
      g('The quiet session now runs on ___.','Wednesdays|Wednesday','Monday was the original trial day.'),
      c('Who must book a visit?',['Individuals with bicycles','All visitors on Wednesdays','Groups from schools'],2,'School groups need an additional supervisor.'),
      c('Which resource is hardest to obtain this summer?',['Water','Seeds','Volunteers'],0,'The speaker explicitly rules out volunteers and seeds.'),
      g('The beds are covered with ___.','straw','The garden uses straw to slow moisture loss.'),
      g('Fruit sales will pay for a new ___.','pump','Buying lights has been postponed.'),
      g('Visitors should propose an activity for ___.','winter','They already have enough summer help.')
    ]
  },
  {
    title: '3 · A student research project',
    lead: 'Choose one answer or complete each gap with ONE WORD from the discussion.',
    script: [
      ['Leah','Sam, shall we go over our proposal? At first we wanted to study how long students spend choosing lunch. After the trial, I think we should ask why they leave food on their plates instead. Do you agree?'],
      ['Sam','Yes. The timing figures were easy to collect, but they told us very little. Our supervisor liked the idea of waste because the kitchen could actually use the findings. She did not promise us any extra funding.'],
      ['Leah','Which place should we observe? The main cafeteria is large. The smaller café is quieter, but it shuts at noon.'],
      ['Sam','We need a whole lunch period, so let us use the cafeteria. Monday is awkward because several courses have field trips. Shall we collect the observations on Tuesday?'],
      ['Leah','Tuesday it is. The manager offered kitchen scales. We thought of weighing each plate, but that might disrupt the queue. I suggest we use photographs instead. We can put a ruler beside each tray to provide a scale.'],
      ['Sam','Good. We must keep faces out of all the photographs. I checked the permission form, and that is the explicit condition for approval. The manager is less worried about showing the colour of the trays.'],
      ['Leah','About the interview: the question about healthy eating made two volunteers defensive. We should remove it. I would keep the question about portion size, though. It led to useful answers.'],
      ['Sam','Agreed. Who will approach the diners? You already know half the students in the cafeteria, Leah. I can do that job to reduce the chance of friends trying to please you.'],
      ['Leah','Thanks, Sam. I will code the images. We can share the interview notes after removing names. For the report, I would begin with a table showing our categories rather than a description of the room.'],
      ['Sam','A table would help readers interpret the results. Finally, what goes in the limitations section? The pilot was small, but the biggest problem for comparing meals is that the menu changes daily. We should mention that first.']
    ],
    qs: [
      c('What do the students now plan to investigate?',['How quickly people order','Why diners leave food','What dishes students buy'],1,'The proposal changes from decision time to food left on plates.'),
      c('Why did their supervisor support the new topic?',['It requires no permission','It guarantees a grant','The kitchen could use the results'],2,'Its practical value is mentioned. Funding was not promised.'),
      g('Observation site: the ___.','cafeteria','The café closes too early.'),
      g('Day chosen for observations: ___.','Tuesday','Monday conflicts with field trips.'),
      g('Place a ___ beside each tray for scale.','ruler','A ruler provides a reference in the photographs.'),
      g('The photographs must not show ___.','faces','Keeping faces out is a condition of approval.'),
      c('Which question will be dropped?',['The one about portion size','The one about healthy eating','The one about the queue'],1,'Two volunteers reacted defensively to it.'),
      c('Who will approach the diners?',['Sam','The kitchen manager','Leah'],0,'Sam volunteers because Leah knows many of the diners.'),
      g('The report should open with a ___.','table','The proposed table sets out the categories.'),
      g('The main limitation is daily variation in the ___.','menu','A different menu can affect comparisons between meals.')
    ]
  },
  {
    title: '4 · Listening to empty buildings',
    lead: 'Complete the lecture notes. Write ONE WORD for each answer.',
    script: [
      ['Lecturer','Imagine standing in an empty town hall after everyone has gone home. A short clap can tell you something about the room, but an acoustics team needs a sound it can repeat precisely. In our survey we use a loudspeaker, which gives the same test signal at every visit. We do not rely on a human clap.'],
      ['Lecturer','Before beginning, we record the temperature. It can affect the speed at which sound travels. The visitor count matters to a busy hall, but our measurements are made when the hall is empty. A microphone is placed on a tripod to keep it at a constant height. Holding it in the hand would make small changes difficult to detect.'],
      ['Lecturer','The earliest return of a signal is usually a reflection from a nearby surface. In our test room, the first strong reflection comes from the ceiling rather than the back wall. A heavy curtain on the wall absorbs some high frequencies. The curtain is therefore recorded as open or closed on every visit.'],
      ['Lecturer','Another feature of interest is the balcony. Underneath it, people sometimes find that speech sounds less clear. To examine this, we place instruments both below and above the balcony. In our notes we call each measuring position a station. The label is useful because a single room can have a dozen such positions.'],
      ['Lecturer','One difficulty in this hall is unexpected noise. Most traffic disappears after ten at night, but the refrigerator in the neighbouring café runs all night. We can hear a low hum each time it starts. In the first survey we mistakenly blamed the ventilation system.'],
      ['Lecturer','After processing the recordings, we display the results on a map. An average for the whole room would hide differences between seats. The map is sent to the architect before any changes are made. Our next survey will be in a theatre, where the management wants to compare the effect of replacing the wooden seats.']
    ],
    qs: [
      g('Source of a repeatable test signal: a ___.','loudspeaker','The team replaces a clap with a repeatable electronic source.'),
      g('Environmental measurement taken before testing: ___.','temperature','Temperature influences the speed of sound.'),
      g('A ___ holds the microphone at the chosen height.','tripod','It prevents changes caused by holding the microphone.'),
      g('First strong reflection in the test room: from the ___.','ceiling','The lecturer distinguishes it from the back wall.'),
      g('A heavy ___ absorbs some high frequencies.','curtain','The team notes whether it is open or closed.'),
      g('Speech can be less clear under the ___.','balcony','The instruments compare positions above and below it.'),
      g('Name given to one measuring position: ___.','station','A hall can contain a dozen stations.'),
      g('Actual source of the low hum: the café’s ___.','refrigerator','Ventilation was the team’s initial, incorrect explanation.'),
      g('Spatial display sent to the architect: a ___.','map','The team wants to show differences between seats.'),
      g('Type of building in the next survey: a ___.','theatre|theater','The last sentence describes the next site.')
    ]
  }
];

const reading = [
  {
    title: '1 · The library of things',
    lead: 'For TRUE / FALSE / NOT GIVEN, use only the passage. For gaps, copy ONE WORD from the text.',
    passage: `A. In the imaginary town of Bellford, borrowing a carpet cleaner now involves much the same routine as borrowing a novel. The library of things was not, however, born inside the town library. A group of tenants had kept a drill in a shared cupboard for several months. Each person wrote a name and a date on a sheet of paper before taking it. The system was informal, but the list told a surprising story: the drill spent far more time in the cupboard than it did in anyone's hands. This observation gave the tenants the idea of lending a much wider range of objects. Their first proposal was written before they had approached any local officials.

B. The town library offered an unused room, provided the group could show that it had a workable system for checking returned equipment. Money was a separate matter. Buying many new appliances would have been beyond the group's budget, so it announced a donation day. The resulting collection was large but uneven. Three people brought identical electric mixers, while nobody brought the folding ladder that several households had asked for. The volunteers therefore put a list of requested objects on the window. An object could be in excellent condition and still be refused when there were already enough examples of it. The aim was to maintain a useful collection rather than an impressive total.

C. Each accepted item acquired a label with a number. The team also took a photograph of everything that should be in its case. When a sewing machine came back, for example, the return assistant could compare its contents with the photograph instead of remembering the names of all its tiny accessories. The photograph stayed in the case. A separate register identified which member had taken the item and when it was due back. This division was deliberate: seeing what belonged in a case should not reveal who last borrowed it. If a part was missing, the assistant recorded the problem before the next loan was allowed.

D. A month into the trial, one of the most frequently requested items was a projector. It was popular not because it was difficult to buy, but because several clubs held occasional talks in halls that had no screen equipment. A power washer followed a contrasting pattern. Many people reserved it, but a number of them cancelled at short notice when rain arrived. Counting reservations alone therefore made the washer look more useful than completed loans suggested. The team decided to record both figures. A cancelled booking still indicated real interest, even when it did not lead to an object leaving the building.

E. Users initially paid a deposit for every item. The deposit was returned when the item came back complete. During the second month, volunteers noticed that several members borrowed only cheap objects, although they had asked about more expensive equipment. Interviews revealed that a refundable payment could still be a barrier for somebody who needed the money that week. In response, the group tested a guarantee from a local association as an alternative to an individual deposit. The association agreed to cover a limited number of losses. Members using its guarantee had exactly the same return dates as other borrowers. The experiment changed how risk was shared without changing the length of a loan.

F. At the end of the trial, the council asked for evidence of savings. It would have been convenient to multiply the number of loans by the price of each item. Yet some borrowers would have borrowed from a neighbour or done without the item if the library had not existed. Treating every loan as a purchase prevented would consequently exaggerate the financial benefit. The volunteers introduced a short optional question about what the borrower would otherwise have done. Answers could not establish a precise total, but they made the uncertainty visible. The project's report included repair costs as well as examples of purchases that members believed they had avoided.

G. One unexpected change occurred in the waiting area. People returning equipment began showing the next borrower how to use it. These demonstrations took time and were never a condition of membership. Nevertheless, members described them as a reason to return. The committee now has to decide whether to create a regular demonstration hour. Doing so could make practical knowledge easier to find, but it might also turn a friendly favour into an obligation. For this reason, the committee plans a short trial before altering the lending rules.`,
    qs: [
      f('Local officials proposed the original drill-sharing scheme.','FALSE','A: tenants organised it before approaching local officials.'),
      f('The town library required a plan for checking returned items.','TRUE','B: the room was conditional on a workable checking system.'),
      f('The three mixers donated on the first donation day were made in Bellford.','NOT GIVEN','B identifies the mixers as identical but gives no place of manufacture.'),
      f('Every donated object in good condition was accepted.','FALSE','B: an item could be refused when enough copies were available.'),
      g('The list of requested objects appeared on the ___.','window','B names the location of the list.'),
      g('A ___ inside the case showed which parts should be present.','photograph','C: it allowed direct comparison at return.'),
      g('Borrowers’ identities were recorded in a separate ___.','register','C: the register contained membership details and due dates.'),
      c('Why did clubs often request the projector?',['They could not buy one locally.','Their meeting spaces lacked suitable equipment.','Their own projectors were being repaired.'],1,'D: some halls had no screen equipment for occasional talks.'),
      c('Why did bookings overstate actual use of the power washer?',['People made multiple bookings on the same day.','The washer often broke.','Weather caused late cancellations.'],2,'D describes reservations cancelled when it rained.'),
      f('Members covered by the association received longer loans.','FALSE','E: all members had the same return dates.'),
      c('What is the problem with treating each loan as money saved on a purchase?',['Some members would never have bought the item.','The volunteers forgot the number of loans.','All donated equipment had risen in price.'],0,'F describes alternative borrowing and going without the item.'),
      f('Answering the question about alternatives was required to borrow equipment.','FALSE','F describes the question as optional.'),
      c('Why test the demonstration hour before making a rule?',['The committee expects all loans to disappear.','Formalising a favour could change how members experience it.','Members have demanded a permanent fee.'],1,'G weighs easier access to knowledge against a new sense of obligation.')
    ]
  },
  {
    title: '2 · Drawing a cooler route',
    lead: 'Choose one answer or copy ONE WORD from the passage into each gap.',
    passage: `A. A researcher who wants to know the temperature of a town might reasonably look for a thermometer in a carefully maintained weather station. A pedestrian walking from a bus stop to a market faces a different question. Along one short journey, there may be a shaded arcade, a bare crossing and a narrow street sheltered from the wind. A single station cannot describe the order in which the walker meets those conditions. In a fictional project in Merrin, a planning team asked volunteers to carry small sensors along two possible walking routes. The project was intended to compare journeys, rather than to replace the town's official weather station.

B. The volunteers initially suggested starting whenever they were free. That would have made recruitment simple, but the comparison would have been hard to interpret. If the shaded route was usually walked in the morning and the open route in the afternoon, a difference between them might be caused by time rather than design. Instead, walkers left in pairs at the same time, with one person taking each route. At the end, they exchanged sensors and repeated the journey. Exchanging the devices reduced the chance that one instrument's tendency to read slightly high would always be associated with the same route. It could not remove every source of error: the second walk was necessarily later than the first.

C. Before the fieldwork, the team placed the sensors together in a box with openings for air. The purpose was to see whether they agreed when exposed to similar conditions. One instrument responded more slowly than the others when the box was moved from a warm room into a cool corridor. Its final reading was accurate, but it took longer to get there. This mattered because a pedestrian might cross a sunny gap before a slow instrument had fully responded. The device was kept for measuring steady indoor conditions and excluded from the walking survey. The team reported this decision before examining which route appeared cooler.

D. Heat was not the only factor in the journeys. At each crossing the walkers recorded the length of the wait. Some long waits occurred in direct sunlight, while others were under a tree. The team resisted the temptation to remove all waiting time from the record. A short crossing with a long signal cycle could expose an actual walker to more sun than a longer piece of pavement. For somebody interested only in the properties of the pavement, waiting might seem like noise. For someone choosing how to walk to the market, it was part of the trip. The same observation could therefore be relevant or irrelevant, depending on the question being asked.

E. A graph of average readings suggested that Route West was preferable. It was slightly cooler over the journey as a whole. Yet its warmest stretch included an exposed footbridge with no place to stop. Route East had a higher average but offered several shaded benches. Some participants said that a place to rest mattered more than a modest difference in average temperature. Others preferred to complete the journey without stopping. The interviews did not show that one group had made a mistake. They showed that a map based on a single measure would conceal a genuine difference in priorities. The published map therefore displayed resting places as well as temperature information.

F. On the first draft of the map, the team used red lines for hotter stretches and green lines for cooler ones. A small reader test exposed a problem. Some people interpreted green as an official guarantee that the route was safe in any weather. Others had difficulty telling the colours apart. The revised version added patterns and printed the dates of the measurements. Its legend explained that the figures described observations during the survey, not permanent properties of every street. The team chose to show a range for each route because the observations varied between days. A range conveyed that variability more honestly than a single value with several decimal places.

G. The planning office later wanted to compare the maps before and after new trees were planted. Repeating the walks would be useful, but a difference between two maps would not automatically measure the effect of the trees. Traffic, building works and the weather could all change at the same time. One suggestion was to keep measuring a nearby route where no planting was planned. Such a comparison would help the team notice changes shared by both areas, though it still could not guarantee that the two routes were identical. The proposal turned a simple map into an ongoing question about which comparisons could support which conclusions.`,
    qs: [
      c('What was the main purpose of the Merrin project?',['To replace the official station','To compare conditions along two journeys','To forecast the town’s hottest month'],1,'A distinguishes a comparison of routes from station monitoring.'),
      c('Why did volunteers leave in pairs?',['To compare routes at roughly the same time','To carry the box more easily','To record their conversations'],0,'B describes time of day as a possible confounding factor.'),
      g('After the first walk, partners exchanged ___.','sensors','B explains how swapping instruments reduced systematic bias.'),
      f('Swapping devices eliminated every possible source of error.','FALSE','B notes that the repeat walk took place later.'),
      g('Before fieldwork, all the devices were placed together in a ___.','box','C describes exposing them to similar conditions.'),
      c('What was wrong with the instrument excluded from walking surveys?',['It never reached a correct reading.','It had no openings.','Its response to a change was slow.'],2,'C distinguishes a delayed response from an incorrect final reading.'),
      f('The excluded instrument cost more than the other sensors.','NOT GIVEN','C describes performance but gives no prices.'),
      c('Why retain waiting time in the record?',['It was identical at every crossing.','It was part of a real pedestrian’s exposure.','It allowed the team to estimate traffic speed.'],1,'D explains how waiting in sunlight affects the journey.'),
      g('On Route West, an exposed ___ had nowhere to stop.','footbridge','E locates the warmest stretch on the footbridge.'),
      g('On Route East, shaded ___ allowed people to rest.','benches','E compares resting opportunities as well as averages.'),
      c('What did some readers incorrectly infer from a green line?',['The route had no benches.','The team surveyed it first.','It offered assured safety in every kind of weather.'],2,'F describes a mistaken interpretation of green as an official guarantee.'),
      g('The revised legend included a ___ for each route to show variation between days.','range','F contrasts a range with a single over-precise value.'),
      c('Why monitor a route without new trees?',['To detect changes affecting both places','To make the routes physically identical','To guarantee that traffic will stay constant'],0,'G proposes a comparison route for recognising common changes.')
    ]
  },
  {
    title: '3 · A record of silence',
    lead: 'For questions about statements, distinguish a contradiction from information the writer never supplies. Use ONE WORD for gaps.',
    passage: `A. When a historical collection is searched on a screen, it is easy to forget that a search engine can retrieve only what has entered its index. An empty results page seems exceptionally clear: there is no item to click. The interpretation of that emptiness is much less clear. To explore the problem, imagine a regional archive trying to reconstruct the history of evening classes from old newspapers. The exercise described here is fictional, but the reasoning applies to many collections. A newspaper might say nothing about a particular class, a missing issue might once have mentioned it, or an available article might contain a word that the software has failed to recognise.

B. The archive began by scanning complete issues from its shelves. A scanner produced images of the pages. A second process generated a layer of searchable text from those images. It was this layer, rather than the visible page itself, that the search engine examined. In a trial, the word weaving was repeatedly mistaken for wearing because a fold obscured part of a letter. A reader looking at the image could often reconstruct the word from the sentence. The index, however, treated the two spellings as different terms. Increasing the size of the image on the reader's screen made the mistake easier to notice but did not change the stored text.

C. A volunteer proposed correcting every recognised word before releasing the collection. The proposal promised an attractive result, but it treated all words as equally important for the immediate enquiry. A mistaken price in an advertisement for boots was unlikely to affect a search for classes, although it might matter greatly to somebody studying household spending. The archive therefore corrected a sample of material before deciding on priorities. Its staff kept the uncorrected text alongside the amendments. This preserved a way to check what the system had originally produced and made later changes easier to audit. It did not imply that mistakes in less urgent material had become acceptable forever.

D. The next difficulty concerned the unit being counted. Suppose three papers all print the same notice of a drawing class. Counting articles gives three observations, while counting advertised classes gives one. Neither total is inherently wrong. They answer different questions. Three notices can be useful evidence of the geographical reach of publicity, but poor evidence that three distinct classes took place. The archive linked repeated notices in its database rather than deleting the copies. This allowed a researcher to switch between counts. It also avoided the premature assumption that two notices mentioning the same teacher always referred to the same event; a teacher might visit two villages on different dates.

E. Even a perfect catalogue of notices would reveal only classes that organisers chose to advertise in newspapers the archive held. A teacher with an established group might announce the next lesson orally at the end of the previous one. A new teacher seeking strangers might be far more likely to buy an advertisement. If the archive counted notices alone, it might conclude that newly arrived teachers were disproportionately active. In reality, established teachers could have been active but less visible through that particular channel. A register of room bookings offered an independent source. It named neither the subject of every meeting nor the number attending, but it could identify occasions worth investigating.

F. The team compared two villages. One had a continuous run of newspapers; in the other, an entire year was missing. A chart originally showed zero notices for that second village during the gap. This collapsed two cases into a single symbol: an examined issue containing no notice and an unexamined period with no surviving issue. The revised chart left the gap blank and displayed a key explaining the difference. Some readers disliked the blanks because they interrupted the lines. The archivists argued that the interruption was information. Drawing a smooth line through the gap would make the chart easier to look at while quietly changing what the evidence supported.

G. Finally, the project invited residents to contribute family notebooks. Such material could reveal classes that no newspaper had mentioned. It introduced a further selection process, however: a family had to have kept the notebook, recognised its relevance and heard about the invitation. A newly discovered example could show that an earlier claim of complete absence was false. It could not by itself establish the proportion of all classes missing from the archive. For that estimate the researchers would need a defensible account of how examples entered the collection. Their most useful achievement may therefore have been a map of the collection's limits, giving future readers a clearer sense of when silence deserves interpretation and when it simply calls for another source.`,
    qs: [
      c('What is the central problem raised in paragraph A?',['Finding a better screen for archive readers','Deciding what an empty search result can support','Making newspapers report more classes'],1,'A offers different reasons for the same empty result.'),
      g('The search engine examines a text ___ generated from scans.','layer','B separates the searchable layer from the visible page image.'),
      g('Damage from a ___ caused one word to be read as another.','fold','B identifies what obscured part of the letter.'),
      f('Enlarging the page image automatically corrected the index.','FALSE','B says the stored text remained unchanged.'),
      c('Why does the writer mention an advertisement for boots?',['To argue that adverts should be deleted','To show the archive had no prices','To show that the importance of an error depends on the research question'],2,'C contrasts the needs of class researchers and spending researchers.'),
      f('Staff retained the earlier text when recording corrections.','TRUE','C explains that they kept it alongside amendments for auditing.'),
      f('The volunteer who proposed full correction had studied household spending.','NOT GIVEN','C gives the proposal but no biographical information about its author.'),
      c('Why did the archive link repeated notices instead of removing them?',['To preserve alternative units of analysis','To ensure all totals were identical','To give each teacher a fixed address'],0,'D distinguishes the number of advertisements from the number of classes.'),
      c('What danger arises from treating an identical teacher name as proof of a single event?',['All names were deliberately altered.','One teacher could give classes in more than one place.','Notices never included dates.'],1,'D describes a teacher visiting two villages on different dates.'),
      c('Why might a new teacher appear more active in newspapers?',['The archive concentrated only on newcomers.','Existing teachers were forbidden to advertise.','The newcomer might rely more on paid publicity.'],2,'E explains how an established group might receive information orally.'),
      g('A register of room ___ suggested possible events to investigate.','bookings','E identifies a second source independent of the newspapers.'),
      f('The booking register stated how many people attended every meeting.','FALSE','E says that it did not provide attendance numbers.'),
      c('What did a blank in the revised chart signify?',['No issue survived for that period.','Researchers counted zero in surviving issues.','The two villages had merged.'],0,'F separates missing evidence from evidence of no notices.'),
      c('What can one newly found notebook establish?',['The percentage of all missing classes','That a claim of total absence has a counterexample','That every family heard the invitation'],1,'G distinguishes a counterexample from an estimate of the missing proportion.')
    ]
  }
];

export const ielts = {
  id: 'ielts-academic', title: 'IELTS Academic', summary: '40 заданий на слух, 40 по трём текстам, два письменных задания и три части интервью.',
  duration: 'до 164 мин', detail: 'Количество объективных заданий и состав компонентов соответствуют IELTS Academic. Авторские аудиосценарии короче экзаменационных и озвучиваются синтезатором. В курсе можно перечитывать расшифровку и переслушивать отдельные реплики.',
  sources: [
    ['Структура IELTS Academic','https://ielts.org/take-a-test/test-types/ielts-academic-test/'],
    ['Официальные критерии и баллы','https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail'],
    ['Примеры порогов Listening · IDP','https://ielts.idp.com/thailand/results/how-ielts-is-marked'],
    ['Нижняя часть шкалы Listening · IDP','https://ielts.idp.com/vietnam/about/news-and-articles/article-toeic-and-ielts-comparison'],
    ['Примеры порогов Academic Reading · IDP','https://ielts.idp.com/egypt/results/scores/reading'],
    ['Формат Academic Writing','https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing']
  ],
  sections: [
    { id: 'listening', title: 'Listening', kind: 'objective', minutes: 30, detail: '4 записи по 10 заданий. На экзамене запись звучит один раз. В этом тренажёре доступны повтор и расшифровка.', groups: listening },
    { id: 'reading', title: 'Academic Reading', kind: 'objective', minutes: 60, detail: '3 авторских текста и 40 вопросов. При оценке TRUE / FALSE / NOT GIVEN используйте только сведения в тексте.', groups: reading },
    { id: 'writing', title: 'Academic Writing', kind: 'writing', minutes: 60, detail: 'Первое задание — около 20 минут, второе — около 40. В IELTS вес второго задания вдвое выше. Здесь ответы сохраняются для разбора по критериям.', groups: [
      { title: '1 · Describe a table', lead: 'Spend about 20 minutes. Write at least 150 words.',
        passage: 'The table shows how employees travelled to one business park in two years. Summarise the main features and make relevant comparisons. Report what the figures show without inventing reasons for the changes.',
        table: { caption: 'Share of commuting trips to a business park (%)', head: ['Method','2015','2025'], rows: [['Car','58','41'],['Bus','22','26'],['Bicycle','12','23'],['On foot','8','10']] },
        guidance: 'Есть общий обзор: автомобиль остался ведущим способом, его доля снизилась, а доля поездок на велосипеде почти удвоилась. Сравните величины в процентных пунктах и не приписывайте изменения выдуманной причине.' },
      { title: '2 · Discuss two views', lead: 'Spend about 40 minutes. Write at least 250 words.',
        passage: 'Some people think a town should mainly invest in public transport. Others believe it should give priority to safe cycling routes. Discuss both views and give your own opinion. Develop your reasons and include relevant examples.',
        guidance: 'Раскройте обе позиции, сформулируйте свою и подкрепите её примером. Проверьте, поясняет ли каждый абзац заявленную мысль и связан ли вывод с аргументами.' }
    ], rubric: [
      ['Task achievement / response','Все ли части вопроса раскрыты? В отчёте найдите обзор и точные сравнения, в эссе — позицию и её обоснование.'],
      ['Coherence and cohesion','У каждого абзаца есть задача. Связи между идеями понятны читателю.'],
      ['Lexical resource','Выбор слов передаёт нужный смысл, сочетания и написание уместны.'],
      ['Grammatical range and accuracy','Простые и сложные конструкции употреблены по смыслу, ошибки не мешают чтению.']
    ] },
    { id: 'speaking', title: 'Speaking', kind: 'speaking', minutes: 14, detail: 'Три части, обычно 11–14 минут. Проговорите ответы вслух самостоятельно или с партнёром. Для обратной связи можно записать и прослушать себя.', groups: [
      { title: '1 · Everyday questions', lead: 'Allow 4–5 minutes. Answer each question in a few sentences.',
        passage: 'What kind of area do you live in?\nHow do you usually travel around it?\nWhat do you enjoy about your usual route?\nDid you travel in the same way when you were younger?\nWhen do you prefer to spend time outside? Why?',
        guidance: 'Разверните хотя бы две реплики конкретными деталями. Проверьте, сменили ли время при переходе к детству.' },
      { title: '2 · A useful place', lead: 'Prepare for one minute. Speak for one to two minutes, then answer the follow-up.',
        passage: 'Describe a public place where you learned something useful. Say where it was, why you went there, what you learned, and explain why the experience mattered to you.\n\nFollow-up: Have you visited the place again?',
        guidance: 'Выстройте рассказ с началом, событием и результатом. Оцените, помогали ли паузы членить мысль или обрывали её.' },
      { title: '3 · Public learning', lead: 'Allow 4–5 minutes. Give reasons and consider a different point of view.',
        passage: 'Which public spaces offer the best opportunities to learn informally?\nShould free workshops be funded by local taxes? Why?\nHow might online courses change the role of local libraries?\nHow could a town find out whether a learning programme was effective?',
        guidance: 'Добавьте пример, сравнение и оговорку к обобщённому мнению. Прослушайте, остаются ли ключевые слова понятны без текста.' }
    ], rubric: [
      ['Fluency and coherence','Сохраняется ли ход мысли без частых остановок? Можно ли понять связи между идеями?'],
      ['Lexical resource','Удаётся ли объяснить нужное понятие своими словами и подобрать подходящие выражения?'],
      ['Grammatical range and accuracy','Сочетаются ли простые и сложные формы? Влияют ли ошибки на смысл?'],
      ['Pronunciation','Понятны ли слова слушателю? Помогают ли ударение и интонация передавать смысл?']
    ] }
  ]
};
