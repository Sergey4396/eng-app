// Урок A1 · Тема «Транспорт и путешествия» (transport-travel).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const TRANSPORT_TRAVEL_LESSON: CourseLesson = {
  slug: "transport-travel",
  title: "Транспорт и путешествия",
  subtitle:
    "Учимся называть виды транспорта и использовать предлоги by / on / in, покупать билеты и спрашивать время, ориентироваться на вокзале и в аэропорту, заселяться в отель и рассказывать о поездке.",
  sections: [
    {
      itemId: "a1-transport-travel-01",
      title: "Виды транспорта: как я путешествую",
      summary: "Знакомимся с видами транспорта и говорим, на чём мы добираемся.",
      blocks: [
        p(
          "Мы ездим и летаем на разном транспорте. Чтобы сказать, на чём мы добираемся, используем by + транспорт без артикля или on foot: by bus, by train, by plane, by car, by bike, by metro, on foot.",
        ),
        table(
          ["Транспорт", "Как сказать «на …»", "Пример"],
          [
            { cells: ["a bus", "by bus / on the bus", "I go to school by bus."], audio: ["a bus", "by bus / on the bus", "I go to school by bus."] },
            { cells: ["a train", "by train / on the train", "We go to London by train."], audio: ["a train", "by train / on the train", "We go to London by train."] },
            { cells: ["a plane", "by plane / on the plane", "They go to Paris by plane."], audio: ["a plane", "by plane / on the plane", "They go to Paris by plane."] },
            { cells: ["a car", "by car / in a car", "My dad goes to work by car."], audio: ["a car", "by car / in a car", "My dad goes to work by car."] },
            { cells: ["a bike", "by bike", "I go to the park by bike."], audio: ["a bike", "by bike", "I go to the park by bike."] },
            { cells: ["the metro", "by metro", "She goes to work by metro."], audio: ["the metro", "by metro", "She goes to work by metro."] },
            { cells: ["a coach", "by coach", "The coach to London is fast."], audio: ["a coach", "by coach", "The coach to London is fast."] },
            { cells: ["on foot", "пешком", "I go to school on foot."], audio: ["on foot", "пешком", "I go to school on foot."] },
          ],
        ),
        note(
          "The metro — «метро» (с артиклем the), в Лондоне также говорят the underground. Bike — разговорное слово от bicycle, «велосипед». A coach — большой междугородний автобус. «Пешком» — только on foot, не by foot.",
        ),
        list([
          "I go to school by bus.",
          "My mum goes to work by metro.",
          "We visit our grandmother by train.",
          "My friend goes to the park on foot.",
        ]),
        quiz(
          [
            q("На чём летают?", ["a plane", "a train", "a ship", "a coach"], 0, "A plane — самолёт, на нём летают."),
            q("Что значит слово the metro?", ["метро", "трамвай", "поезд", "такси"], 0, "The metro — метро."),
            q("A coach is a big ___.", ["bus", "train", "ship", "bike"], 0, "A coach — большой междугородний автобус."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Как сказать «на …»?",
          "write",
          "~2 мин",
          "Запиши по-английски, как сказать «на …» для каждого транспорта:\n1. bus\n2. train\n3. plane\n4. bike\n5. foot",
          { answer: "1. by bus\n2. by train\n3. by plane\n4. by bike\n5. on foot" },
        ),
        task(
          "speak-1",
          "Как путешествует твоя семья",
          "speak",
          "~2 мин",
          "Расскажи 4 предложениями, на чём ты и твоя семья добираетесь до школы, работы или в другие города.",
          { audio: ["I go to school by bus.", "My dad goes to work by car.", "My mum goes to work by metro.", "We go to our grandmother by train."] },
        ),
        task(
          "listen-1",
          "Отгадай транспорт",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три загадки. Догадайся, о каком транспорте идёт речь, и назови его по-английски.",
          {
            audio: [
              "It has got two wheels and no engine. I go to school on it.",
              "It flies in the sky and takes two hundred people.",
              "It goes on rails and stops at stations.",
            ],
            answer: "1. a bike\n2. a plane\n3. a train",
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-02",
      title: "Предлоги by / on / in с транспортом",
      summary: "Разбираемся, когда говорить by bus, on the bus, in a car и on foot.",
      blocks: [
        p(
          "С транспортом связаны три предлога: by, on и in. Выбор зависит от того, говорим ли мы о способе добраться (by bus) или о том, где мы находимся (on the bus, in a car).",
        ),
        table(
          ["Правило", "Пример", "Когда используем"],
          [
            { cells: ["by + транспорт (без артикля)", "by bus, by train, by plane, by car, by bike", "способ добраться"], audio: ["by bus, by train, by plane", "by bus, by train, by plane, by car, by bike", "способ добраться"] },
            { cells: ["on foot", "I go to school on foot.", "пешком"], audio: ["on foot", "I go to school on foot.", "пешком"] },
            { cells: ["in a car / in a taxi", "My mum is in the car.", "внутри машины или такси"], audio: ["in a car", "in a taxi", "My mum is in the car.", "внутри машины или такси"] },
            { cells: ["on the bus / on the train / on the plane", "I am on the bus now.", "внутри автобуса, поезда, самолёта"], audio: ["on the bus", "on the train", "on the plane", "I am on the bus now.", "внутри автобуса, поезда, самолёта"] },
          ],
        ),
        note(
          "By car, но in a car: by car отвечает на вопрос «как?», а in a car — «где?». Не говори by foot — только on foot. С предлогом by артикль не нужен: by bus (не by a bus, не by the bus).",
        ),
        list([
          "We go to Paris by plane.",
          "I usually go to school on foot.",
          "Look! My dad is in the car.",
          "The children are on the bus now.",
        ]),
        quiz(
          [
            q("We go to Paris ___ plane.", ["by", "in", "on", "at"], 0, "Способ добраться — by plane, без артикля."),
            q("I usually go to school ___ foot.", ["by", "on", "in", "at"], 1, "«Пешком» — on foot."),
            q("Look! My dad is ___ the car.", ["by", "in", "on", "at"], 1, "Внутри машины — in the car."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь by, on или in",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя by, on или in:\n1. I go to school ___ foot.\n2. They go to London ___ train.\n3. My sister is ___ the bus now.\n4. We go to the park ___ bike.\n5. My mum is ___ a taxi.",
          { answer: "1. on\n2. by\n3. on\n4. by\n5. in" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I go to school by foot.\n2. She goes to work by the bus.\n3. We are on car.\n4. They are in the train.\n5. He goes to Paris by a plane.",
          {
            answer:
              "1. I go to school on foot.\n2. She goes to work by bus.\n3. We are in a car. (или We are in the car.)\n4. They are on the train.\n5. He goes to Paris by plane.",
          },
        ),
        task(
          "speak-1",
          "Как ты добираешься?",
          "speak",
          "~2 мин",
          "Скажи 3–4 предложениями, как ты и твои близкие добираетесь до школы, работы или магазина. Используй by, on foot и in a car.",
          {
            audio: [
              "I go to school by bus.",
              "My mum goes to work by car. She is in the car now.",
              "I go to the park on foot.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-03",
      title: "Покупаю билет и спрашиваю время",
      summary: "Учимся покупать билет и спрашивать, когда отправляется и прибывает транспорт.",
      blocks: [
        p(
          "В кассе на вокзале мы покупаем билет и спрашиваем, когда отправляется и когда прибывает транспорт: Can I have a ticket to London, please? What time does the train leave? When does it arrive?",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["Can I have a ticket to London, please?", "Yes, of course. Single or return?"], audio: ["Can I have a ticket to London, please?", "Yes, of course. Single or return?"] },
            { cells: ["Single or return?", "Single, please. / Return, please."], audio: ["Single or return?", "Single, please.", "Return, please."] },
            { cells: ["What time does the train leave?", "It leaves at nine o'clock."], audio: ["What time does the train leave?", "It leaves at nine o'clock."] },
            { cells: ["When does it arrive?", "It arrives at half past eleven."], audio: ["When does it arrive?", "It arrives at half past eleven."] },
            { cells: ["How much is the ticket?", "It's fifteen pounds."], audio: ["How much is the ticket?", "It's fifteen pounds."] },
          ],
        ),
        note(
          "Билет «до города» — a ticket to London (не in London). Leave — «отправляться», arrive — «прибывать». В вопросе с he / she / it используем does и глагол без -s: What time does the train leave? А в ответе возвращаем -s: It leaves at…, it arrives at…. Single — билет в одну сторону, return — туда и обратно.",
        ),
        list([
          "Can I have a ticket to London, please?",
          "What time does the train leave? — It leaves at nine o'clock.",
          "When does it arrive? — It arrives at half past eleven.",
          "Single or return? — Return, please.",
        ]),
        quiz(
          [
            q("Как попросить билет до Лондона?", ["Can I have a ticket to London, please?", "Can I have a ticket in London, please?", "Can I have London ticket?", "I want ticket London."], 0, "Билет до города — a ticket to London."),
            q("What time ___ the train leave?", ["do", "does", "is", "is the"], 1, "The train = it, поэтому в вопросе does + leave."),
            q("Ты хочешь купить билет туда и обратно. Что скажешь?", ["Single, please.", "Return, please.", "Yes, please.", "Here you are."], 1, "Return — билет туда и обратно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. what time / the train / leave ?\n2. when / it / arrive ?\n3. can / I / have / a ticket to London / please ?\n4. how much / the ticket ?",
          {
            answer:
              "1. What time does the train leave?\n2. When does it arrive?\n3. Can I have a ticket to London, please?\n4. How much is the ticket?",
          },
        ),
        task(
          "speak-1",
          "В кассе",
          "speak",
          "~2 мин",
          "Разыграй короткий диалог в кассе: попроси билет до Лондона, выбери билет в одну сторону, спроси время отправления и прибытия.",
          {
            audio: [
              "Can I have a ticket to London, please?",
              "Single or return? — Single, please.",
              "What time does the train leave? — It leaves at nine o'clock.",
              "When does it arrive? — It arrives at half past eleven.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и запиши время",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай три мини-диалога. Запиши время отправления или прибытия каждого транспорта.",
          {
            audio: [
              "What time does the train leave? — It leaves at ten o'clock.",
              "When does the bus arrive? — It arrives at half past two.",
              "What time does the plane leave? — It leaves at quarter past seven.",
            ],
            answer: "1. 10:00\n2. 2:30\n3. 7:15",
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-04",
      title: "Вокзал и аэропорт",
      summary: "Знакомимся со словами вокзала и аэропорта: ticket office, platform, luggage, passport control, departure board.",
      blocks: [
        p(
          "На вокзале и в аэропорту есть свои слова и таблички: a ticket office, a platform, luggage, passport control, a departure board, a flight, a gate.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a station", "вокзал, станция", "The station is in the centre of the city."], audio: ["a station", "вокзал, станция", "The station is in the centre of the city."] },
            { cells: ["an airport", "аэропорт", "We are at the airport now."], audio: ["an airport", "аэропорт", "We are at the airport now."] },
            { cells: ["a ticket office", "касса", "You can buy tickets at the ticket office."], audio: ["a ticket office", "касса", "You can buy tickets at the ticket office."] },
            { cells: ["a platform", "платформа, путь", "The train leaves from platform 2."], audio: ["a platform", "платформа, путь", "The train leaves from platform 2."] },
            { cells: ["luggage", "багаж", "My luggage is heavy."], audio: ["luggage", "багаж", "My luggage is heavy."] },
            { cells: ["a passport", "паспорт", "Show your passport, please."], audio: ["a passport", "паспорт", "Show your passport, please."] },
            { cells: ["passport control", "паспортный контроль", "Go to passport control, please."], audio: ["passport control", "паспортный контроль", "Go to passport control, please."] },
            { cells: ["a departure board", "табло отправления", "Look at the departure board."], audio: ["a departure board", "табло отправления", "Look at the departure board."] },
            { cells: ["a flight", "рейс, полёт", "Flight BA 123 is at gate 5."], audio: ["a flight", "рейс, полёт", "Flight BA 123 is at gate 5."] },
            { cells: ["a gate", "выход на посадку", "Go to gate 4."], audio: ["a gate", "выход на посадку", "Go to gate 4."] },
          ],
        ),
        note(
          "Luggage — неисчисляемое: much luggage, some luggage (не luggages). Номер платформы или выхода — без артикля: from platform 2, at gate 5. А слова airport и station — с артиклем: at the airport, at the station.",
        ),
        list([
          "You can buy a ticket at the ticket office.",
          "The train leaves from platform 2.",
          "Go to passport control, please.",
          "Flight BA 123 is at gate 5.",
        ]),
        quiz(
          [
            q("Где покупают билеты?", ["at the ticket office", "at the platform", "at passport control", "at the departure board"], 0, "Ticket office — касса, там покупают билеты."),
            q("The train to York leaves ___ platform 2.", ["on", "in", "from", "at"], 2, "«С платформы 2» — from platform 2."),
            q("I've got a lot of ___.", ["luggages", "luggage", "a luggages", "many luggages"], 1, "Luggage — неисчисляемое, без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Соотнеси слово и перевод",
          "check",
          "~2 мин",
          "Соедини слова с переводом:\n1. a platform   a) багаж\n2. luggage   b) паспортный контроль\n3. a departure board   c) платформа\n4. a gate   d) выход на посадку\n5. passport control   e) табло отправления",
          { answer: "1 — c\n2 — a\n3 — e\n4 — d\n5 — b" },
        ),
        task(
          "listen-1",
          "Объявление в аэропорту",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай объявление. Ответь: 1) Куда летит самолёт? 2) Какой номер рейса? 3) Из какого выхода посадка?",
          {
            audio: ["Good morning! Flight BA 123 to London leaves from gate 5."],
            answer: "1. to London\n2. BA 123\n3. gate 5",
          },
        ),
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~3 мин",
          "Вставь слова office, platform, passport, board или gate:\n1. You can buy a ticket at the ticket ___.\n2. The train leaves from ___ 3.\n3. Show your ___, please.\n4. Look at the departure ___.\n5. Go to ___ 4.",
          { answer: "1. office\n2. platform\n3. passport\n4. board\n5. gate" },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-05",
      title: "Заселяюсь в отель",
      summary: "Учимся говорить с администратором отеля: бронь, номер, завтрак, ключ.",
      blocks: [
        p(
          "В отеле подходим к стойке регистрации — reception. Там нас встречает администратор — a receptionist. Основные фразы: I have got a reservation. My name is Anna. Is breakfast included?",
        ),
        table(
          ["Кто говорит", "Реплика"],
          [
            { cells: ["Администратор", "Good afternoon! Welcome to our hotel."], audio: ["Good afternoon! Welcome to our hotel.", "Good afternoon! Welcome to our hotel."] },
            { cells: ["Ты", "I have got a reservation. My name is Anna."], audio: ["I have got a reservation. My name is Anna.", "I have got a reservation. My name is Anna."] },
            { cells: ["Администратор", "Yes, here it is. A room for three nights."], audio: ["Yes, here it is. A room for three nights.", "Yes, here it is. A room for three nights."] },
            { cells: ["Ты", "Is breakfast included?"], audio: ["Is breakfast included?", "Is breakfast included?"] },
            { cells: ["Администратор", "Yes, breakfast is from seven to ten. Here is your key. Room 12."], audio: ["Yes, breakfast is from seven to ten. Here is your key. Room 12.", "Yes, breakfast is from seven to ten. Here is your key. Room 12."] },
            { cells: ["Ты", "Thank you very much!"], audio: ["Thank you very much!", "Thank you very much!"] },
          ],
        ),
        note(
          "I have got a reservation = I've got a reservation. A room for two nights — «номер на две ночи». Is breakfast included? — «Завтрак включён?». Here is your key — «Вот ваш ключ». Room 12 — «номер 12», без артикля.",
        ),
        list([
          "I have got a reservation for two nights.",
          "My name is Anna.",
          "Is breakfast included? — Yes, it is.",
          "Here is your key. Room 12.",
        ]),
        quiz(
          [
            q("Как сказать администратору, что у тебя есть бронь?", ["I have got a reservation.", "I have got a ticket.", "I am a reservation.", "My reservation is breakfast."], 0, "Reservation — бронь, «у меня есть бронь» — I have got a reservation."),
            q("Is breakfast ___?", ["include", "includes", "included", "including"], 2, "Пассивная конструкция: Is breakfast included?"),
            q("— Is breakfast included? — Yes, it ___.", ["is", "does", "has", "are"], 0, "Краткий ответ на вопрос с is: Yes, it is."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог на ресепшене",
          "speak",
          "~3 мин",
          "Разыграй диалог с администратором отеля: поздоровайся, назови бронь и имя, спроси про завтрак, поблагодари и получи ключ. Минимум 6 реплик.",
          {
            audio: [
              "Good afternoon! Welcome to our hotel.",
              "I have got a reservation. My name is Anna.",
              "Yes, here it is. A room for three nights.",
              "Is breakfast included?",
              "Yes, breakfast is from seven to ten. Here is your key. Room 12.",
              "Thank you very much!",
            ],
            answer: "Диалог из 6+ реплик.",
          },
        ),
        task(
          "write-1",
          "Восстанови диалог",
          "write",
          "~3 мин",
          "Вставь пропущенные слова:\n— Good afternoon! Welcome to our hotel.\n— I have got a ___. My name is Anna.\n— Yes, here it is. A room for three ___.\n— Is breakfast ___?\n— Yes, it is. Here is your ___. Room 12.",
          { answer: "1. reservation\n2. nights\n3. included\n4. key" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. My name Anna.\n2. I have got reservation.\n3. Is breakfast include?\n4. A room for two night.\n5. Here is you key.",
          {
            answer:
              "1. My name is Anna.\n2. I have got a reservation.\n3. Is breakfast included?\n4. A room for two nights.\n5. Here is your key.",
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-06",
      title: "Как добраться до нужного места",
      summary: "Спрашиваем, как доехать до аэропорта, отеля или музея, и понимаем ответ.",
      blocks: [
        p(
          "В незнакомом городе спрашиваем дорогу: How do I get to the airport? В ответ нам подсказывают, какой транспорт выбрать: Take the train from platform 2. Take bus number 5.",
        ),
        table(
          ["Вопрос", "Ответ"],
          [
            { cells: ["How do I get to the airport?", "Take the train from platform 2."], audio: ["How do I get to the airport?", "Take the train from platform 2."] },
            { cells: ["How do I get to the city centre?", "Take the metro. It's two stops."], audio: ["How do I get to the city centre?", "Take the metro. It's two stops."] },
            { cells: ["How do I get to the hotel?", "It's a five-minute walk. Go straight on."], audio: ["How do I get to the hotel?", "It's a five-minute walk. Go straight on."] },
            { cells: ["Which bus goes to the museum?", "Bus number 5."], audio: ["Which bus goes to the museum?", "Bus number 5."] },
            { cells: ["Where is the bus stop?", "It's opposite the station."], audio: ["Where is the bus stop?", "It's opposite the station."] },
          ],
        ),
        note(
          "Take the train / take a bus / take the metro — «сесть на поезд / автобус / метро». Take the train from platform 2 — «сядь на поезд с платформы 2». Номер автобуса: bus number 5 или the number 5 bus. How do I get to…? — вежливый вопрос о дороге, после to — место с артиклем the.",
        ),
        list([
          "How do I get to the airport? — Take the train from platform 2.",
          "Take the metro. It's fast and cheap.",
          "Which bus goes to the museum? — Bus number 5.",
          "The bus stop is opposite the station.",
        ]),
        quiz(
          [
            q("How do I get ___ the airport?", ["to", "at", "in", "on"], 0, "Get to — «добраться до», после to — the airport."),
            q("Как сказать «Сядь на поезд с платформы 2»?", ["Take the train from platform 2.", "Take the train to platform 2.", "Get the train on platform 2.", "Go the train from platform 2."], 0, "Take the train from platform 2 — «сядь на поезд с платформы 2»."),
            q("___ the metro. It's fast.", ["Take", "Get", "Go", "Make"], 0, "«Сесть на метро» — take the metro."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Куда хочет добраться человек? 2) Что ему советуют? 3) Откуда отправляется поезд?",
          {
            audio: ["How do I get to the airport? — Take the train from platform 2."],
            answer: "1. to the airport\n2. take the train\n3. from platform 2",
          },
        ),
        task(
          "speak-1",
          "Спроси, как добраться",
          "speak",
          "~2 мин",
          "Задай вслух три вопроса о дороге и сам(а) ответь на них по образцу: музей, отель, центр города.",
          {
            audio: [
              "How do I get to the museum? — Take bus number 5.",
              "How do I get to the hotel? — It's a five-minute walk.",
              "How do I get to the city centre? — Take the metro.",
            ],
          },
        ),
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~3 мин",
          "Запиши по-английски:\n1. Как мне добраться до аэропорта?\n2. Сядь на поезд с платформы 2.\n3. Какой автобус идёт до музея? — Автобус номер 5.\n4. Это пять минут пешком.",
          {
            answer:
              "1. How do I get to the airport?\n2. Take the train from platform 2.\n3. Which bus goes to the museum? — Bus number 5.\n4. It's a five-minute walk.",
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-07",
      title: "Present Continuous в поездке",
      summary: "Рассказываем, что происходит прямо сейчас: We are flying to Paris now. Look! The bus is coming.",
      blocks: [
        p(
          "Когда мы рассказываем, что происходит прямо сейчас, в пути или в поездке, используем Present Continuous: am / is / are + глагол с окончанием -ing. Look! The bus is coming. We are flying to Paris now.",
        ),
        table(
          ["Глагол", "-ing форма", "Пример"],
          [
            { cells: ["fly", "flying", "We are flying to Paris now."], audio: ["fly", "flying", "We are flying to Paris now."] },
            { cells: ["come", "coming", "Look! The bus is coming."], audio: ["come", "coming", "Look! The bus is coming."] },
            { cells: ["wait", "waiting", "She is waiting for the train."], audio: ["wait", "waiting", "She is waiting for the train."] },
            { cells: ["sit", "sitting", "I am sitting by the window."], audio: ["sit", "sitting", "I am sitting by the window."] },
            { cells: ["travel", "travelling", "They are travelling around Europe."], audio: ["travel", "travelling", "They are travelling around Europe."] },
            { cells: ["get", "getting", "He is getting on the bus."], audio: ["get", "getting", "He is getting on the bus."] },
          ],
        ),
        note(
          "Present Continuous = am / is / are + глагол-ing. Действие происходит сейчас, в момент речи. Слова-подсказки: now, Look!, Listen!, at the moment. Глаголы с ударным слогом и короткой гласной удваивают согласную: sit → sitting, get → getting. В BrE travel → travelling (ll).",
        ),
        list([
          "We are flying to Paris now.",
          "Look! The bus is coming.",
          "She is waiting for the train.",
          "I am sitting by the window.",
        ]),
        quiz(
          [
            q("Look! The train ___.", ["comes", "is coming", "come", "coming"], 1, "Look! — действие сейчас, поэтому is coming."),
            q("We ___ flying to Paris now.", ["am", "is", "are", "be"], 2, "We → are."),
            q("She is ___ for the bus.", ["wait", "waits", "waiting", "waited"], 2, "После is — глагол с -ing: waiting."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй -ing форму",
          "write",
          "~2 мин",
          "Напиши -ing форму глаголов:\n1. fly → ___\n2. sit → ___\n3. get → ___\n4. wait → ___\n5. travel → ___\n6. come → ___",
          { answer: "1. flying\n2. sitting\n3. getting\n4. waiting\n5. travelling\n6. coming" },
        ),
        task(
          "speak-1",
          "Что происходит сейчас?",
          "speak",
          "~2 мин",
          "Представь, что ты на вокзале или в аэропорту. Скажи 3–4 предложениями, что происходит вокруг, используя Present Continuous.",
          {
            audio: [
              "Look! The bus is coming.",
              "We are waiting for the train.",
              "The plane is flying to London.",
              "I am sitting by the window.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He is sit by the window.\n2. We is flying to Paris.\n3. Look! The bus comes.\n4. She is wait for the train.\n5. They are get on the bus.",
          {
            answer:
              "1. He is sitting by the window.\n2. We are flying to Paris.\n3. Look! The bus is coming.\n4. She is waiting for the train.\n5. They are getting on the bus.",
          },
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-08",
      title: "Диалог на вокзале: билет, платформа, время",
      summary: "Собираем всё вместе: разыгрываем диалог в кассе на вокзале.",
      blocks: [
        p(
          "Соберём всё вместе и разыграем диалог в кассе на вокзале: покупаем билет, выбираем «в одну сторону» или «туда-обратно», узнаём время отправления и платформу.",
        ),
        table(
          ["Кто говорит", "Реплика"],
          [
            { cells: ["Кассир", "Hello! Can I help you?"], audio: ["Hello! Can I help you?", "Hello! Can I help you?"] },
            { cells: ["Ты", "Can I have a ticket to York, please?"], audio: ["Can I have a ticket to York, please?", "Can I have a ticket to York, please?"] },
            { cells: ["Кассир", "Single or return?"], audio: ["Single or return?", "Single or return?"] },
            { cells: ["Ты", "Single, please. What time does the train leave?"], audio: ["Single, please. What time does the train leave?", "Single, please. What time does the train leave?"] },
            { cells: ["Кассир", "It leaves at ten o'clock from platform 3."], audio: ["It leaves at ten o'clock from platform 3.", "It leaves at ten o'clock from platform 3."] },
            { cells: ["Ты", "How much is it?"], audio: ["How much is it?", "How much is it?"] },
            { cells: ["Кассир", "That's twelve pounds, please. Here is your ticket."], audio: ["That's twelve pounds, please. Here is your ticket.", "That's twelve pounds, please. Here is your ticket."] },
            { cells: ["Ты", "Here you are. Thank you!"], audio: ["Here you are. Thank you!", "Here you are. Thank you!"] },
          ],
        ),
        note(
          "На вопрос Single or return? нельзя ответить Yes или No — нужно выбрать: Single, please. или Return, please. Платформа с номером — from platform 3 (без the). Время — at ten o'clock. Цена — That's twelve pounds, please.",
        ),
        list([
          "— Hello! Can I help you?",
          "— Can I have a ticket to York, please?",
          "— Single or return?",
          "— Single, please. What time does the train leave?",
          "— It leaves at ten o'clock from platform 3.",
          "— How much is it? — That's twelve pounds, please.",
          "— Here you are. Thank you!",
        ]),
        quiz(
          [
            q("— Single or return? — ___", ["Yes, please.", "Single, please.", "Here you are.", "At ten o'clock."], 1, "Нужно выбрать тип билета: Single, please. — «В одну сторону, пожалуйста»."),
            q("— What time does the train leave? — ___", ["From platform 3.", "At ten o'clock.", "Twelve pounds.", "Single, please."], 1, "На вопрос What time…? отвечаем временем: At ten o'clock."),
            q("— Can I have a ticket to York, please? — ___", ["Here you are. That's twelve pounds.", "You're welcome.", "At ten o'clock.", "I'm flying to York."], 0, "Кассир передаёт билет и называет цену."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог на вокзале",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или представь оба голоса сам(а): покупка билета до Йорка, выбор типа билета, вопрос о времени и платформе, цена. Минимум 8 реплик.",
          {
            audio: [
              "Hello! Can I help you?",
              "Can I have a ticket to York, please?",
              "Single or return?",
              "Single, please. What time does the train leave?",
              "It leaves at ten o'clock from platform 3.",
              "How much is it?",
              "That's twelve pounds, please. Here is your ticket.",
              "Here you are. Thank you!",
            ],
            answer: "Диалог из 8+ реплик.",
          },
        ),
        task(
          "write-1",
          "Восстанови диалог",
          "write",
          "~3 мин",
          "Вставь пропущенные слова:\n— Hello! Can I ___ you?\n— Can I have a ticket ___ York, please?\n— Single or ___?\n— Single, please. What time ___ the train leave?\n— It ___ at ten o'clock from platform 3.\n— How much is it?\n— That's twelve ___, please.",
          { answer: "1. help\n2. to\n3. return\n4. does\n5. leaves\n6. pounds" },
        ),
        task(
          "teacher-1",
          "Проверь диалог с преподавателем",
          "teacher",
          "~5 мин",
          "Расскажи диалог преподавателю или запиши его на диктофон. Проверьте вместе: правильный ли порядок реплик, верно ли выбраны Single / Return, прозвучали ли вопросы с does и ответы с -s (leaves, arrives).",
        ),
      ],
    },
    {
      itemId: "a1-transport-travel-09",
      title: "Пишу о поездке или плане путешествия",
      summary: "Собираем всё вместе: пишем 5–6 предложений о будущей поездке по плану.",
      blocks: [
        p(
          "В коротком сообщении о будущей поездке рассказываем, куда и с кем мы едем, как добираемся, что будем делать и где жить. Для планов используем be going to + глагол и Present Continuous.",
        ),
        list([
          "1) Куда и к кому: Next summer I am going to visit my grandmother in Sochi.",
          "2) Когда: Next week. / In July.",
          "3) Как добираемся: We are going by plane.",
          "4) Что будем делать: We are going to swim and walk a lot.",
          "5) Где жить: We are going to stay in a small hotel.",
          "6) Настроение: I am very happy!",
        ], true),
        table(
          ["Фраза", "Пример"],
          [
            ["План (be going to)", "I'm going to visit my grandmother."],
            ["Способ добраться", "We are going by plane."],
            ["Отель", "We are going to stay in a small hotel."],
            ["Время", "Next summer / next week / in July."],
            ["Действия", "We are going to swim in the sea."],
          ],
        ),
        note(
          "Be going to + глагол — «собираться что-то сделать»: am / is / are going to visit, to stay, to swim. После going to глагол стоит в начальной форме. Способ добраться — by plane, by train (без артикля). Слова-маркеры будущего: next summer, next week, tomorrow.",
        ),
        quiz(
          [
            q("Next summer I ___ going to visit my grandmother.", ["am", "is", "are", "be"], 0, "I → am going to…."),
            q("We are going ___ plane.", ["on", "in", "by", "at"], 2, "Способ добраться — by plane, без артикля."),
            q("Какое предложение о планах на будущее написано без ошибки?", ["She is going to travel to London.", "She going to travel to London.", "She is going travel to London.", "She are going to travel to London."], 0, "She → is going to + глагол в начальной форме."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши план путешествия",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о плане путешествия по плану из урока: куда, когда, с кем, как добираетесь, что будете делать и где жить. Используй be going to и by plane / by train.",
          {
            answer:
              "Образец: Next summer I am going to visit my grandmother in Sochi. We are going in July. We are going by plane. We are going to swim in the sea and walk a lot. We are going to stay in a small hotel. I am very happy!",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своей поездке",
          "speak",
          "~2 мин",
          "Прочитай свой рассказ о поездке вслух 2 раза: сначала медленно, потом в обычном темпе. Затем расскажи его по памяти.",
          {
            audio: [
              "Next summer I am going to visit my grandmother in Sochi.",
              "We are going by plane.",
              "We are going to stay in a small hotel.",
              "I am very happy!",
            ],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи план поездки родственнику или другу. Через 3 дня — повтори рассказ вслух по памяти и разыграй диалог на вокзале.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
