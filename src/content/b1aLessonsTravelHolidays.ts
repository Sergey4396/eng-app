// Урок B1.1 · Тема «Отпуск и проблемы в пути» (travel-holidays).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const TRAVEL_HOLIDAYS_LESSON: CourseLesson = {
  slug: "travel-holidays",
  title: "Отпуск и проблемы в пути",
  subtitle:
    "Учимся рассказывать о поездках: Past Simple и Past Continuous, виды отдыха и размещения, подготовка к путешествию, проблемы в пути, впечатления, планы на отпуск и открытка другу.",
  sections: [
    {
      itemId: "b1a-travel-holidays-01",
      title: "Past Simple и Past Continuous в рассказе о поездке",
      summary: "Различаем законченные события (Past Simple) и действия в процессе (Past Continuous), когда рассказываем о поездке.",
      blocks: [
        p(
          "Past Simple описывает законченные действия и последовательность событий в прошлом: We flew to Spain, stayed in a small hotel and spent a lot of time on the beach. Past Continuous показывает, что действие происходило в определённый момент в прошлом или было фоном для другого события: We were driving along the coast when the car broke down.",
        ),
        table(
          ["Время", "Когда используем", "Пример"],
          [
            ["Past Simple", "законченное действие или цепочка событий", "Last summer we flew to Italy and stayed in a small guest house."],
            ["Past Continuous", "действие в процессе в определённый момент в прошлом", "At eight o'clock we were having breakfast on the terrace."],
            ["Past Continuous + Past Simple", "длинный фон прерывается коротким событием", "We were driving along the coast when the car broke down."],
            ["when / while", "when + короткое событие, while + длительный фон", "While we were waiting for the ferry, it started to rain."],
          ],
        ),
        note(
          "Неправильные глаголы нужно знать наизусть: break — broke — broken, drive — drove — driven, lose — lost — lost, catch — caught — caught, fly — flew — flown. В вопросах и отрицаниях Past Simple используем did: Did you pack your suitcase? We didn't miss the train.",
        ),
        list([
          "We were driving along the coast when the car broke down. — Мы ехали вдоль побережья, когда сломалась машина.",
          "It was raining when we arrived at the station. — Шёл дождь, когда мы приехали на вокзал.",
          "I lost my boarding pass and had to go back to the check-in desk. — Я потерял посадочный талон и был вынужден вернуться к стойке регистрации.",
          "Did you take any photos while you were travelling? — Ты делал фото, пока путешествовал?",
        ]),
        quiz(
          [
            q("We ___ along the coast when the car broke down.", ["were driving", "drove", "was driving", "are driving"], 0, "Длительный фон прерывается коротким событием broke down, поэтому нужен Past Continuous: we were driving."),
            q("She couldn't board the plane because she ___ her boarding pass.", ["was losing", "lost", "loses", "is losing"], 1, "Завершённый факт в прошлом — Past Simple: she lost."),
            q("While we ___ for the delayed flight, we met an old friend.", ["waited", "were waiting", "wait", "have waited"], 1, "После while — длительное действие, фон: we were waiting, а met — короткое событие."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки: Past Simple или Past Continuous",
          "write",
          "~3 мин",
          "Запиши предложения, поставив глаголы в нужную форму:\n1. We ___ (drive) to the airport when the car broke down.\n2. I ___ (lose) my ticket yesterday.\n3. While she ___ (pack) her suitcase, I booked the tickets.\n4. It ___ (rain) when we arrived at the campsite.\n5. They ___ (not / miss) the train — they arrived early.",
          { answer: "1. were driving\n2. lost\n3. was packing\n4. was raining\n5. didn't miss" },
        ),
        task(
          "speak-1",
          "Расскажи о последней поездке",
          "speak",
          "~3 мин",
          "Расскажи о своей последней поездке 4–5 предложениями: используй Past Continuous для фона (It was raining…, We were driving…) и Past Simple для событий (we arrived, we saw…).",
          {
            audio: [
              "It was raining when we arrived at the station.",
              "We were driving along the coast when the car broke down.",
              "We stayed in a small guest house and went sightseeing every day.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. We was driving when the car broke down.\n2. I didn't packed my suitcase.\n3. She didn't went to the beach.\n4. Did you saw the cathedral?",
          { answer: "1. We were driving when the car broke down.\n2. I didn't pack my suitcase.\n3. She didn't go to the beach.\n4. Did you see the cathedral?" },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-02",
      title: "Фон и события: Past Continuous + Past Simple",
      summary: "Учимся сочетать длительный фон (Past Continuous) с короткими событиями (Past Simple) с помощью when, while и as soon as.",
      blocks: [
        p(
          "В рассказе о поездке важно показать, что было фоном, а что случилось вдруг. Длительный фон — это Past Continuous (It was raining, people were hurrying home), а короткое событие — Past Simple (we arrived at the station, the car broke down).",
        ),
        list([
          "It was raining and people were hurrying home when we arrived at the station. — Шёл дождь, и люди спешили домой, когда мы приехали на вокзал.",
          "When the phone rang, I was packing my suitcase. = I was packing my suitcase when the phone rang. — Когда зазвонил телефон, я собирал чемодан.",
          "While we were waiting for the bus, we talked about our plans. — Пока мы ждали автобус, мы обсуждали планы.",
          "As soon as we arrived at the hotel, it started to rain. — Как только мы приехали в отель, начался дождь.",
        ]),
        table(
          ["Союз", "Что после него", "Пример"],
          [
            ["when", "короткое событие (Past Simple)", "When we arrived, the sun was shining."],
            ["while", "длительное действие (Past Continuous)", "While we were swimming, my brother took photos."],
            ["as soon as", "короткое событие — сразу после него", "As soon as we got off the train, we called our parents."],
            ["and / but / so", "соединяют части рассказа", "It was cold, so we stayed in the hotel."],
          ],
        ),
        note(
          "С глаголами состояния (know, want, like, understand, have в значении «иметь») Past Continuous не используем: When we arrived, we didn't know where to go. (не wasn't knowing). Союз while подчёркивает длительность, when — просто момент времени.",
        ),
        quiz(
          [
            q("It ___ when we arrived at the station.", ["rained", "was raining", "rains", "has rained"], 1, "Дождь шёл в момент приезда — это фон: it was raining."),
            q("While my brother ___ his suitcase, I checked our documents.", ["packed", "was packing", "packs", "has packed"], 1, "После while — длительное действие в процессе: was packing."),
            q("As soon as we ___ at the hotel, it started to rain.", ["arrived", "were arriving", "arrive", "have arrived"], 0, "As soon as вводит короткое событие в прошлом — Past Simple: arrived."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два действия в одно предложение",
          "write",
          "~3 мин",
          "Используй when, while или as soon as.\n1. We were waiting for the ferry. It started to rain. (while)\n2. I was packing my suitcase. The phone rang. (when)\n3. They were having dinner. They heard the news. (when)\n4. We arrived at the campsite. We put up our tent at once. (as soon as)",
          { answer: "1. While we were waiting for the ferry, it started to rain.\n2. I was packing my suitcase when the phone rang.\n3. They were having dinner when they heard the news.\n4. As soon as we arrived at the campsite, we put up our tent." },
        ),
        task(
          "listen-1",
          "Послушай историю и ответь на вопросы",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай историю. Ответь: 1) Что путешественники делали, когда увидели гостевой дом? 2) Почему они решили остановиться? 3) О чём им рассказал хозяин?",
          {
            audio: [
              "Last summer we were travelling around Scotland. We were driving along a quiet road when we saw a small guest house. It was raining, so we decided to stop. While we were having tea, the owner told us about a beautiful castle near the village.",
            ],
            answer: "1. Они ехали по тихой дороге.\n2. Было сыро, шёл дождь (it was raining).\n3. О красивом замке рядом с деревней.",
          },
        ),
        task(
          "speak-1",
          "Опиши день из своей поездки",
          "speak",
          "~3 мин",
          "Вспомни один день из своей поездки и расскажи 4–5 предложениями. Используй не меньше двух предложений с when или while и не меньше трёх глаголов в Past Simple.",
          {
            audio: [
              "While we were having breakfast, the sun started to shine.",
              "We were walking along the beach when we saw a small café.",
              "When we came back, it was already dark.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-03",
      title: "Виды отдыха и размещения",
      summary: "Называем виды отдыха (beach holiday, sightseeing, cruise, backpacking, camping) и места, где останавливаются путешественники.",
      blocks: [
        p(
          "Вид отдыха (a beach holiday, sightseeing, a cruise, backpacking, camping) и место, где мы живём (a hotel, a hostel, a guest house, a campsite, a resort), — вот что мы называем, когда планируем отпуск.",
        ),
        table(
          ["Вид отдыха", "Где обычно живут", "Пример"],
          [
            ["a beach holiday", "в отеле или на курорте", "We spent a week on a beach holiday in Greece."],
            ["sightseeing", "в отеле или гостевом доме в центре", "We went sightseeing in Rome and saw the Colosseum."],
            ["a cruise", "на круизном лайнере", "They went on a cruise around the Mediterranean."],
            ["backpacking", "в хостелах и кемпингах", "Backpacking is a cheap way to see Europe."],
            ["camping", "на кемпинге, в палатке", "We stayed at a campsite near the lake."],
          ],
        ),
        note(
          "Запомни предлоги и артикли: go on a cruise / go on a guided tour, go sightseeing (без a), go backpacking, go camping, stay at a campsite / at a guest house / in a hostel. Слово resort — «курорт»: a seaside resort, a ski resort.",
        ),
        list([
          "We joined a guided tour of the old town. — Мы присоединились к экскурсии по старому городу с гидом.",
          "The youth hostel was cheap and full of young travellers. — Молодёжный хостел был дешёвым и полным молодых путешественников.",
          "Our final destination was a small fishing village. — Нашим конечным пунктом назначения была маленькая рыбацкая деревня.",
          "The hotel advertised itself as a family resort with a private beach. — Отель рекламировался как семейный курорт с собственным пляжем.",
        ]),
        quiz(
          [
            q("We're going on a ___ around the Greek islands — the ship stops at five islands.", ["guided tour", "cruise", "beach holiday", "backpacking"], 1, "Круиз — путешествие на корабле с остановками в портах: go on a cruise."),
            q("If you want to travel cheaply and meet other young travellers, stay at a ___.", ["resort", "guest house", "hostel", "campsite"], 2, "Хостел — недорогое жильё, где останавливается много молодых путешественников."),
            q("Last summer we ___ in a small guest house in the mountains.", ["stayed", "went", "did", "made"], 0, "Жить, останавливаться где-то — stay in / at a place: we stayed in a guest house."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Определи вид отдыха или размещения",
          "write",
          "~3 мин",
          "Отгадай по описанию:\n1. You sleep in a tent at a special place near a lake. — ___\n2. You travel with a big backpack and stay in cheap hostels. — ___\n3. You visit museums, churches and famous places in a new city. — ___\n4. You travel on a big ship and stop in different ports. — ___\n5. You live in a small family house with only six rooms. — ___",
          {
            answer: "1. camping / a campsite\n2. backpacking\n3. sightseeing\n4. a cruise\n5. a guest house",
          },
        ),
        task(
          "speak-1",
          "Какой отдых любишь ты?",
          "speak",
          "~3 мин",
          "Скажи 4–5 предложений: какой отдых ты предпочитаешь, где обычно живёшь и что делаешь каждый день. Используй go sightseeing, go on a cruise, stay at a campsite и другие фразы из урока.",
          {
            audio: [
              "I prefer a beach holiday because I love swimming and sunbathing.",
              "We usually stay in a small guest house near the sea.",
              "In the evening we go sightseeing or try local food.",
            ],
          },
        ),
        task(
          "check-1",
          "Вставь предлоги on, in, at, of",
          "check",
          "~2 мин",
          "Запиши предложения, вставляя предлог:\n1. We went ___ a cruise last summer.\n2. They stayed ___ a youth hostel in the city centre.\n3. We joined a guided tour ___ the old castle.\n4. We spent a week ___ a campsite near the lake.",
          { answer: "1. on\n2. in\n3. of\n4. at" },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-04",
      title: "Подготовка к поездке и документы",
      summary: "Учимся говорить о сборах в дорогу: book tickets, виза и страховка, boarding pass, hand luggage, check-in и baggage reclaim.",
      blocks: [
        p(
          "Перед поездкой нужно многое успеть: выбрать место (destination), составить план (itinerary), купить билеты, оформить визу и страховку, собрать чемодан. О готовности удобно спрашивать в Present Perfect: Have you packed your suitcase yet? — Yes, I've already packed it.",
        ),
        table(
          ["Этап", "Полезные фразы", "Пример"],
          [
            ["Документы", "apply for a visa, get travel insurance", "You need a visa to visit that country."],
            ["Билеты", "book tickets in advance, an itinerary", "We booked tickets for the ferry in advance."],
            ["Багаж", "pack a suitcase, hand luggage", "You can take one bag of hand luggage on the plane."],
            ["Аэропорт", "check in, departure lounge", "Check-in starts two hours before the flight."],
            ["Прилёт и отель", "baggage reclaim, check in, check out", "We have to check out by eleven o'clock."],
          ],
        ),
        note(
          "Luggage и hand luggage — неисчисляемые: much luggage, a piece of luggage, но НЕ luggages. Вопрос о готовности задаём в Present Perfect: Have you booked the tickets yet? — No, not yet. Yet стоит в конце вопроса и отрицания, already — в утверждении: I've already booked them.",
        ),
        list([
          "Have you booked the tickets yet? — No, not yet. — Ты уже забронировал билеты? — Нет, ещё нет.",
          "I've already applied for a visa and bought travel insurance. — Я уже подал на визу и купил страховку.",
          "Don't forget to print your boarding pass or save it on your phone. — Не забудь распечатать посадочный талон или сохранить его в телефоне.",
          "You mustn't carry liquids over 100 ml in your hand luggage. — В ручной клади нельзя провозить жидкости объёмом более 100 мл.",
        ]),
        quiz(
          [
            q("Have you booked the tickets ___? — No, not yet.", ["already", "yet", "just", "ever"], 1, "В вопросе о том, сделано ли что-то, в конце ставим yet: Have you booked… yet?"),
            q("At the gate, the airline agent asked to see my ___.", ["baggage reclaim", "boarding pass", "travel insurance", "souvenir"], 1, "Перед посадкой в самолёт показывают паспорт и посадочный талон — boarding pass."),
            q("You mustn't put bottles of water in your ___, only in the suitcase.", ["boarding pass", "hand luggage", "departure lounge", "baggage reclaim"], 1, "Ручная кладь — hand luggage: в неё нельзя брать жидкости больше 100 мл."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящее слово",
          "write",
          "~3 мин",
          "Вставь слова: visa, insurance, boarding pass, luggage, check-in, itinerary.\n1. We planned our ___ carefully: three cities in five days.\n2. Don't forget to get travel ___ before you go abroad.\n3. ___ starts two hours before the flight.\n4. Show your passport and ___ at the gate.\n5. How much ___ have you got? — Only one small suitcase.\n6. You need a ___ to enter some countries.",
          { answer: "1. itinerary\n2. insurance\n3. Check-in\n4. boarding pass\n5. luggage\n6. visa" },
        ),
        task(
          "speak-1",
          "Список дел перед отпуском",
          "speak",
          "~2 мин",
          "Представь, что через неделю ты летишь в отпуск. Перечисли 5–6 дел, которые нужно сделать, используя already и yet: что ты уже сделал, а что ещё нет.",
          {
            audio: [
              "I've already booked the tickets and packed my suitcase.",
              "I haven't applied for a visa yet.",
              "Have you got travel insurance yet?",
            ],
          },
        ),
        task(
          "listen-1",
          "Диалог в аэропорту",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай диалог. Ответь на вопросы: 1) Куда летит пассажирка? 2) Что она сдаёт в багаж? 3) Какая у неё ручная кладь?",
          {
            audio: [
              "— Good morning! Can I see your passport and boarding pass, please? — Here you are. I'm flying to Rome. — Are you checking in any luggage? — Just this suitcase. And this small bag is my hand luggage. — That's fine. Your flight leaves from Gate 12.",
            ],
            answer: "1. В Рим.\n2. Один чемодан.\n3. Небольшую сумку (small bag).",
          },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-05",
      title: "Проблемы в пути",
      summary: "Рассказываем о типичных проблемах: delayed flight, lost luggage, missed train, flat tyre, run out of petrol, lose your way.",
      blocks: [
        p(
          "В поездке может случиться всякое: рейс задерживают, багаж теряется, поезд уходит без нас, машина ломается. Чтобы рассказать об этом, используем Past Simple и Past Continuous, а также союзы so, because и слова luckily / unfortunately.",
        ),
        table(
          ["Проблема", "Что говорят", "Что делают"],
          [
            ["delayed flight", "Our flight was delayed for three hours.", "wait in the departure lounge"],
            ["lost luggage", "My suitcase didn't arrive.", "go to baggage reclaim and fill in a form"],
            ["missed train", "We missed the last train.", "buy new tickets or wait for the next one"],
            ["flat tyre", "We had a flat tyre on the way.", "call for help or change the wheel"],
            ["run out of petrol", "We ran out of petrol in the middle of nowhere.", "walk to the nearest petrol station"],
            ["lose your way", "We lost our way in the old town.", "ask for directions or use a map"],
          ],
        ),
        note(
          "Различай miss и lose: miss the train / the bus / the flight (опоздать, пропустить), но lose your ticket / your luggage / your way (потерять, заблудиться). Delay — «задержка»: Our flight was delayed. It was a three-hour delay. Прилагательное delayed ставим перед существительным: a delayed flight.",
        ),
        list([
          "Our flight was delayed, so we had to wait in the departure lounge for three hours.",
          "We were driving to the coast when we got a flat tyre.",
          "We ran out of petrol on a quiet country road and had to walk to the nearest petrol station.",
          "Luckily, we didn't lose our way and reached the hotel before dark.",
        ]),
        quiz(
          [
            q("Our flight ___ by forty minutes because of the snow.", ["delayed", "was delayed", "has delayed", "is delaying"], 1, "Рейс задержали — страдательный залог в прошлом: was delayed."),
            q("We ___ the last bus home, so we had to take a taxi.", ["lost", "missed", "caught", "left"], 1, "Опоздать на транспорт — miss: we missed the last bus."),
            q("We ___ petrol in the middle of the motorway.", ["ran out of", "ran out", "ran out from", "ran off"], 0, "Закончиться — run out of + существительное: ran out of petrol."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши, что произошло",
          "write",
          "~3 мин",
          "Прочитай ситуацию и напиши, что случилось (1 предложение в Past Simple или Past Continuous).\n1. Your flight was three hours late. → Your flight ___.\n2. You left your suitcase on the bus. → I ___.\n3. You arrived at the station two minutes after the train left. → We ___.\n4. You were driving and the car stopped because there was no petrol. → We ___.",
          { answer: "1. Your flight was delayed.\n2. I lost my suitcase (on the bus).\n3. We missed the train.\n4. We ran out of petrol." },
        ),
        task(
          "listen-1",
          "Определи проблему",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три сообщения. Напиши, какая проблема у говорящих в каждом случае (по-английски или по-русски).",
          {
            audio: [
              "Our flight to Paris is delayed by two hours because of the weather.",
              "We are sorry, but your suitcase didn't arrive from London. Please come to the baggage reclaim desk.",
              "We've got a flat tyre and we're waiting for help on the side of the road.",
            ],
            answer: "1. a delayed flight\n2. lost luggage\n3. a flat tyre",
          },
        ),
        task(
          "speak-1",
          "История одной неприятности",
          "speak",
          "~3 мин",
          "Расскажи о каком-нибудь приключении в поездке (можно выдуманном): что случилось, почему и как вы решили проблему. 5–6 предложений с Past Simple и Past Continuous.",
          {
            audio: [
              "Last summer we were driving to the seaside when we ran out of petrol.",
              "It was late, and there was no petrol station near us.",
              "Luckily, a kind driver stopped and helped us.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-06",
      title: "Впечатления от поездки",
      summary: "Учимся описывать впечатления: breathtaking, unforgettable, so / such, a wonderful time и сувениры.",
      blocks: [
        p(
          "О поездке мы рассказываем не только фактами, но и впечатлениями: какой был вид, погода, еда, люди. Для этого подходят прилагательные breathtaking (захватывающий дух), unforgettable (незабываемый), wonderful, delicious, friendly, amazing.",
        ),
        table(
          ["Что описываем", "Полезные фразы", "Пример"],
          [
            ["Вид и природа", "breathtaking, beautiful, amazing", "The view from the top of the volcano was breathtaking."],
            ["Общее впечатление", "unforgettable, a wonderful time, the best part was…", "It was an unforgettable trip. We had a wonderful time."],
            ["События", "go sightseeing, buy souvenirs, try local food", "We went sightseeing every day and bought small souvenirs."],
            ["Оценка", "I loved it! / I didn't like it at all.", "The best part was the boat excursion along the coast."],
          ],
        ),
        note(
          "Для усиления используем so и such: The view was so beautiful! It was such a beautiful view! Схемы: so + прилагательное; such + (a / an) + прилагательное + существительное. Не говори very beautiful view — нужен артикль и such: such a beautiful view.",
        ),
        list([
          "The view from the mountain was breathtaking — we took hundreds of photos.",
          "It was an unforgettable experience, and I would love to go back one day.",
          "We had a wonderful time in Italy: the food was delicious and the people were friendly.",
          "I bought a small souvenir from the art gallery for my little sister.",
        ]),
        quiz(
          [
            q("The view from the top of the volcano was ___ — we couldn't say a word.", ["boring", "breathtaking", "delayed", "lost"], 1, "Вид, от которого захватывает дух, — breathtaking."),
            q("It was ___ unforgettable trip!", ["so", "such an", "such", "very an"], 1, "such + a / an + прилагательное + существительное: such an unforgettable trip."),
            q("— How was your holiday in Italy? — ___", ["We had a wonderful time.", "We were a wonderful time.", "It was wonderful time.", "We had wonderful time."], 0, "Устойчивая фраза: have a wonderful time — замечательно провести время."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь so или such (a / an)",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя so или such (a / an):\n1. The view was ___ breathtaking that we stood in silence.\n2. It was ___ unforgettable trip.\n3. The souvenirs were ___ expensive!\n4. We had ___ wonderful time at the resort.\n5. The old town was ___ beautiful place.",
          { answer: "1. so\n2. such an\n3. so\n4. such a\n5. such a" },
        ),
        task(
          "listen-1",
          "Послушай рассказ туристки",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай рассказ. Ответь на вопросы: 1) Куда ездила туристка? 2) Что впечатлило её больше всего? 3) Что она купила в подарок?",
          {
            audio: [
              "Last month I went on a cruise around the Greek islands. The sea was incredibly blue and the views were breathtaking. The best part was the ancient town on the last island. I bought a small model of a boat as a souvenir for my dad.",
            ],
            answer: "1. В круиз по греческим островам.\n2. Древний город на последнем острове.\n3. Маленькую модель корабля для папы.",
          },
        ),
        task(
          "speak-1",
          "Самая запоминающаяся поездка",
          "speak",
          "~3 мин",
          "Расскажи о своей самой запоминающейся поездке: где ты был, что видел, что понравилось больше всего. Используй breathtaking, unforgettable, souvenir и so / such.",
          {
            audio: [
              "It was an unforgettable trip to the mountains.",
              "The view from the hotel was breathtaking.",
              "It was such a beautiful place that I didn't want to leave.",
              "I bought a souvenir for my friend.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-07",
      title: "Планы на отпуск: be going to и Present Continuous",
      summary: "Говорим о будущем: be going to для планов и намерений, Present Continuous для договорённостей, Present Simple для расписаний.",
      blocks: [
        p(
          "В английском есть несколько способов говорить о будущем. Be going to — для планов и намерений (We're going to stay in a small hotel). Present Continuous — для договорённостей, когда билеты уже куплены (We're flying to Italy next month). Present Simple — для расписаний (The ferry leaves at seven).",
        ),
        table(
          ["Форма", "Когда используем", "Пример"],
          [
            ["be going to + глагол", "намерение, план", "We're going to visit a lot of museums."],
            ["Present Continuous", "договорённость, билеты уже есть", "We're flying to Italy next month."],
            ["Present Simple", "расписание транспорта", "The train leaves at six o'clock."],
            ["will + глагол", "решение в момент речи, обещание", "I'll help you with your suitcase."],
          ],
        ),
        note(
          "В вопросах с be going to глагол be встаёт перед подлежащим: Where are you going to stay? What are you going to do? Не забудь to перед глаголом: We're going to stay (не We're going stay). Слова next month, next week, tomorrow употребляются без предлога: next month, а не in next month.",
        ),
        list([
          "We're flying to Italy next month. — Мы летим в Италию в следующем месяце (билеты уже куплены).",
          "We're going to stay in a small hotel near the beach. — Мы собираемся остановиться в маленьком отеле у пляжа.",
          "What are you going to do at the weekend? — Что ты собираешься делать на выходных?",
          "The ferry leaves at 7:30, so we'll have to get up early. — Паром отправляется в 7:30, так что нам придётся рано встать.",
        ]),
        quiz(
          [
            q("We ___ to Italy next month — we've already bought the tickets.", ["fly", "are flying", "flied", "fly going"], 1, "Билеты куплены, есть договорённость — Present Continuous: we're flying."),
            q("What ___ you going to do in the evening?", ["are", "do", "will", "have"], 0, "В вопросе с be going to глагол be стоит перед подлежащим: What are you going to do?"),
            q("The first ferry ___ at 5:40, so we have to get up early.", ["is leaving", "leaves", "leave", "will leaving"], 1, "Расписание транспорта — Present Simple: the ferry leaves at 5:40."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Поставь слова в правильном порядке:\n1. what / you / going to do / are / this summer ?\n2. where / going to stay / are / you ?\n3. when / leaving / are / you ?\n4. how / going to travel / are / you ?",
          { answer: "1. What are you going to do this summer?\n2. Where are you going to stay?\n3. When are you leaving?\n4. How are you going to travel?" },
        ),
        task(
          "speak-1",
          "Планы на выходные или каникулы",
          "speak",
          "~3 мин",
          "Расскажи о своих планах на ближайшие выходные или каникулы: 3 предложения с be going to (намерения) и 2 предложения с Present Continuous о том, что уже решено.",
          {
            audio: [
              "Next weekend I'm going to visit my grandparents.",
              "We're going to spend two days at the seaside.",
              "We're leaving on Friday evening because the train leaves at eight.",
            ],
          },
        ),
        task(
          "listen-1",
          "План, договорённость или расписание?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай мини-диалоги. Определи, о чём речь в каждом: план (be going to), договорённость (Present Continuous) или расписание (Present Simple).",
          {
            audio: [
              "— What are you going to do after the exam? — I'm going to sleep for two days!",
              "We're flying to Rome on Friday — I've got the tickets!",
              "The last bus leaves at 11:45.",
            ],
            answer: "1. план (be going to)\n2. договорённость (Present Continuous)\n3. расписание (Present Simple)",
          },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-08",
      title: "Рассказываю о самой запоминающейся поездке",
      summary: "Собираем рассказ из 6–7 предложений по плану: когда, куда, где жил, что делал, что случилось и какое впечатление осталось.",
      blocks: [
        p(
          "Рассказ о поездке на 6–7 предложений строится по плану: когда и с кем ты поехал, куда и как добрался, где жил, что делал, что особенно запомнилось и какое осталось впечатление. События — в Past Simple, фон — в Past Continuous.",
        ),
        list(
          [
            "1. Когда и с кем: Last summer I travelled to the mountains with my parents.",
            "2. Куда и как добрался: We went there by train and arrived in the evening.",
            "3. Где жил: We stayed in a small guest house near the forest.",
            "4. Что делал каждый день: Every day we went hiking and took photos of the breathtaking views.",
            "5. Что случилось неожиданного: One day it started to rain while we were walking to the lake.",
            "6. Впечатление: It was an unforgettable trip, and I want to go back next year.",
          ],
          true,
        ),
        table(
          ["Связка", "Что показывает", "Пример"],
          [
            ["Last summer… / A year ago…", "когда", "Last summer we travelled to the sea."],
            ["First, … / On the first day…", "начало рассказа", "On the first day we went to the beach."],
            ["Then, … / After that, …", "следующее событие", "After that, we visited an old castle."],
            ["Suddenly, … / Luckily, …", "неожиданное событие или удача", "Suddenly, it started to rain. Luckily, we had umbrellas."],
            ["Finally, … / In the end, …", "завершение", "Finally, we came back home with lots of souvenirs."],
          ],
        ),
        note(
          "Не забывай про предлоги времени: last summer, two years ago, in July (без предлога перед last / next), on the first day. Глаголы в рассказе — в прошедшем времени: go — went, see — saw, take — took, spend — spent, meet — met.",
        ),
        quiz(
          [
            q("We arrived at the hotel at noon. ___, we went to the beach and swam in the sea.", ["At first", "After that", "Finally", "Luckily"], 1, "После полудня наступило следующее событие — After that, we went…"),
            q("On our first evening we ___ along the old town when we met our friends.", ["walked", "were walking", "walk", "have walked"], 1, "Длительное действие было фоном для встречи: were walking."),
            q("We missed the train, so we had to wait for two hours. ___, we found a nice café at the station.", ["Luckily", "Finally", "At first", "Because"], 0, "Удачное событие в этой неприятной ситуации вводим словом Luckily."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о поездке",
          "write",
          "~5 мин",
          "Напиши рассказ о своей самой запоминающейся поездке (6–7 предложений) по плану из урока. Используй не меньше трёх связок из таблицы и хотя бы одно предложение с when или while.",
          { answer: "Образец: Last summer I travelled to St Petersburg with my family. We went there by train and arrived in the morning. We stayed in a small hotel in the city centre. On the first day we went sightseeing and saw the famous palaces. One evening we were walking along the river when we saw a beautiful bridge opening. It was an unforgettable trip, and I hope to go back one day." },
        ),
        task(
          "speak-1",
          "Расскажи по плану",
          "speak",
          "~3 мин",
          "Расскажи свой рассказ вслух по плану, не подглядывая в текст. Обрати внимание на Past Simple и Past Continuous и на связки между предложениями.",
          {
            audio: ["Last summer I travelled to…", "We stayed in…", "While we were walking…", "It was an unforgettable trip."],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Расскажи этот рассказ через 1 день и через 3 дня, каждый раз записывая себя на диктофон и проверяя глаголы в прошедшем времени.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-travel-holidays-09",
      title: "Пишу рассказ о поездке или открытку другу",
      summary: "Пишем открытку с места отдыха (5–6 предложений): обращение, где ты, погода, занятия, впечатления и подпись.",
      blocks: [
        p(
          "Короткая открытка другу с места отдыха — это 5–6 предложений. В ней есть обращение, откуда ты пишешь, какая погода и что вы делаете, что уже успел увидеть и купить, и подпись.",
        ),
        list(
          [
            "1. Обращение: Dear Anna, / Hi Tom,",
            "2. Где ты и с кем: I'm writing from Spain. We're staying in a small hotel near the beach.",
            "3. Погода и занятия: The weather is sunny and hot, so we're swimming a lot.",
            "4. Впечатления и сувениры: Yesterday we went sightseeing and I bought some souvenirs.",
            "5. Завершение: See you soon! / Best wishes,",
            "6. Подпись: Love, Kate / Best wishes, Kate",
          ],
          true,
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            ["I write from Spain. We have a great time here.", "I'm writing from Spain. We're having a great time here."],
            ["The weather is sun and hot.", "The weather is sunny and hot."],
            ["Yesterday we go sightseeing and buy souvenirs.", "Yesterday we went sightseeing and bought some souvenirs."],
            ["See you soon. Yours sincerely, Kate", "See you soon! Best wishes, Kate"],
          ],
        ),
        note(
          "Открытка другу — неформальный стиль: используй сокращения (I'm, we're, it's), восклицательные знаки и тёплые фразы (See you soon! Take care!). Официальное Yours sincerely оставь для деловых писем. О погоде говорим: It's sunny / rainy / windy today.",
        ),
        quiz(
          [
            q("I ___ from Valencia. The weather is sunny and hot.", ["write", "am writing", "wrote", "writes"], 1, "Ты пишешь открытку прямо сейчас, в данный момент — Present Continuous: am writing."),
            q("We ___ a great time here! We swim every day.", ["have", "are having", "has", "having"], 1, "We are having a great time — устойчивая фраза о том, как ты проводишь время сейчас."),
            q("Какое завершение лучше всего подходит для открытки другу?", ["Yours faithfully, Anna", "Best wishes, Anna", "Dear Sir or Madam,", "I am writing to complain about the hotel."], 1, "Другу пишем неформально: Best wishes / Love / See you soon! Yours faithfully — для официальных писем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши открытку другу",
          "write",
          "~5 мин",
          "Напиши открытку другу с места отдыха (5–6 предложений). Расскажи, где ты, с кем, какая погода, что вы уже сделали и когда вернёшься.",
          { answer: "Образец: Dear Max, I'm writing from Italy! We're staying in a small guest house near the sea. The weather is sunny and hot, so we're swimming every day. Yesterday we went sightseeing and I bought a few souvenirs. See you soon! Best wishes, Anna" },
        ),
        task(
          "speak-1",
          "Прочитай открытку вслух",
          "speak",
          "~2 мин",
          "Прочитай свою открытку вслух два раза: сначала медленно, потом в обычном темпе. Затем расскажи её содержание без текста.",
          {
            audio: [
              "Dear Max, I'm writing from Italy!",
              "We're staying in a small guest house near the sea.",
              "The weather is sunny and hot, so we're swimming every day.",
              "See you soon! Best wishes, Anna",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь открытку с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи открытку преподавателю. Проверьте вместе: Present Continuous для действий сейчас, Past Simple для вчерашних событий, приветствие и подпись, а также артикли.",
        ),
      ],
    },
  ],
};
