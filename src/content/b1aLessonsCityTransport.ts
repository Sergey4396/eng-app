// Урок B1.1 · Тема «Маршруты, билеты и пробки» (city-transport).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CITY_TRANSPORT_LESSON: CourseLesson = {
  slug: "city-transport",
  title: "Маршруты, билеты и пробки",
  subtitle:
    "Учимся говорить о городе и транспорте: степени сравнения и их усилители, время и расстояние в пути, виды транспорта, пробки, покупка билетов, маршрут и текст о транспорте в моём городе.",
  sections: [
    {
      itemId: "b1a-city-transport-01",
      title: "Сравнительная и превосходная степень: города и транспорт",
      summary: "Сравниваем города и виды транспорта: fast — faster — the fastest, crowded — more crowded — the most crowded, good — better — the best.",
      blocks: [
        p(
          "Сравнительная степень (comparative) нужна, когда мы сравниваем два города, два вида транспорта или два маршрута: The metro is faster than the bus. Превосходная степень (superlative) — когда выделяем один объект среди всех: The tram is the cheapest way to travel around the city.",
        ),
        table(
          ["Прилагательное", "Сравнительная", "Превосходная", "Пример"],
          [
            ["fast", "faster", "the fastest", "The metro is faster than the bus."],
            ["cheap", "cheaper", "the cheapest", "The tram is the cheapest way to travel."],
            ["crowded", "more crowded", "the most crowded", "The city centre is more crowded than the suburbs."],
            ["comfortable", "more comfortable", "the most comfortable", "A taxi is more comfortable than a bus, but it's more expensive."],
            ["good", "better", "the best", "The underground is the best way to get around London."],
            ["bad", "worse", "the worst", "The traffic in the city centre is the worst at rush hour."],
          ],
        ),
        note(
          "Короткие прилагательные (1–2 слога) получают -er / -est: fast — faster — the fastest; big — bigger — the biggest (удваиваем согласную); easy — easier — the easiest (-y → -ier). Длинные (2+ слога) — more / the most: more crowded, the most comfortable. Не говори more faster или the most fastest.",
        ),
        list([
          "My city is bigger than yours. — Мой город больше твоего.",
          "The metro is faster than the bus, but the tram is the cheapest way to travel. — Метро быстрее автобуса, но трамвай — самый дешёвый способ передвижения.",
          "The underground is the most convenient transport in a big city. — Метро — самый удобный транспорт в большом городе.",
          "Which is the shortest route to the airport? — Какой самый короткий маршрут до аэропорта?",
        ]),
        quiz(
          [
            q("The metro is ___ than the bus in rush hour.", ["fast", "faster", "the fastest", "more fast"], 1, "Сравниваем два вида транспорта с помощью than — нужна сравнительная степень faster."),
            q("For me, the underground is ___ way to travel around London.", ["cheapest", "the cheapest", "cheaper", "more cheap"], 1, "Превосходная степень с артиклем the: the cheapest way — самый дешёвый способ."),
            q("The traffic in the city centre is ___ than in the suburbs.", ["bad", "worse", "the worst", "more bad"], 1, "Перед than — сравнительная степень от bad: worse."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь прилагательное в нужную степень",
          "write",
          "~3 мин",
          "Раскрой скобки: сравнительная или превосходная степень.\n1. The train is ___ (comfortable) than the bus.\n2. The metro is ___ (fast) way to get to the airport.\n3. This road is ___ (busy) than the old one.\n4. The tram is ___ (cheap) transport in our city.\n5. My town is ___ (small) than Moscow.\n6. Winter is ___ (bad) time for traffic jams.",
          { answer: "1. more comfortable\n2. the fastest\n3. busier\n4. the cheapest\n5. smaller\n6. the worst" },
        ),
        task(
          "speak-1",
          "Сравни транспорт в своём городе",
          "speak",
          "~3 мин",
          "Составь 4–5 предложений: сравни автобус и метро, такси и велосипед, свой город и Москву. Используй than и the … -est.",
          {
            audio: [
              "The metro is faster than the bus.",
              "The bus is cheaper than a taxi.",
              "The tram is the most comfortable way to travel in my city.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The bus is more slower than the metro.\n2. This is the most cheap way to travel.\n3. My city is biger than yours.\n4. The traffic is worser in the morning.",
          { answer: "1. The bus is slower than the metro.\n2. This is the cheapest way to travel.\n3. My city is bigger than yours.\n4. The traffic is worse in the morning." },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-02",
      title: "Усиление сравнений: much, far, a lot, a bit",
      summary: "Учимся усиливать сравнения: much bigger, far more expensive, a lot faster, a bit slower, by far the best.",
      blocks: [
        p(
          "Чтобы показать, насколько велика разница, перед сравнительной степенью ставим усилители. Much, far и a lot значат «намного», a bit и a little — «немного, чуть-чуть», а by far — «безусловно» с превосходной степенью.",
        ),
        table(
          ["Усилитель", "Значение", "Пример"],
          [
            ["much / far / a lot", "намного", "My city is much bigger than yours."],
            ["a bit / a little", "немного, чуть-чуть", "The bus is a bit slower than the train."],
            ["much / far + more", "намного более…", "A taxi is far more expensive than a bus."],
            ["by far + превосходная степень", "безусловно, намного", "The metro is by far the fastest way to get around."],
          ],
        ),
        note(
          "Сравнительную степень НЕ усиливаем словом very: нельзя сказать very bigger или very more expensive. Говорим much bigger, a lot bigger, far more expensive. С превосходной степенью усилитель by far ставим перед the: by far the best.",
        ),
        list([
          "My city is much bigger than yours. — Мой город намного больше твоего.",
          "The bus is a bit slower than the train. — Автобус немного медленнее поезда.",
          "Taxis are far more expensive in the evening. — Такси вечером намного дороже.",
          "The underground is by far the best way to travel around London. — Метро, безусловно, лучший способ передвигаться по Лондону.",
        ]),
        quiz(
          [
            q("My city is ___ bigger than yours — it has three million people.", ["very", "much", "more", "most"], 1, "Сравнительную степень усиливаем словом much, а не very: much bigger."),
            q("The bus is ___ slower than the train, but it's much cheaper.", ["a bit", "very", "a lot of", "more"], 0, "Небольшая разница — a bit: a bit slower (чуть медленнее)."),
            q("This is ___ the most convenient metro system in the country.", ["much", "by far", "a bit", "very"], 1, "С превосходной степенью «безусловно» передаёт by far: by far the most convenient."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящий усилитель",
          "write",
          "~2 мин",
          "Вставь much, far, a bit или by far.\n1. The metro is ___ faster than the bus: 20 minutes instead of an hour.\n2. The new tram is ___ more comfortable than the old one.\n3. This route is only ___ longer — about five minutes.\n4. The underground is ___ the cheapest way to travel around the city.",
          { answer: "1. much (far / a lot)\n2. far (much / a lot)\n3. a bit\n4. by far" },
        ),
        task(
          "speak-1",
          "Сравни свой город с большим городом",
          "speak",
          "~2 мин",
          "Составь 4 предложения о своём городе и Москве (или другом большом городе), используя much, far, a bit и by far.",
          {
            audio: [
              "My town is much smaller than Moscow.",
              "The traffic in Moscow is far worse.",
              "The metro in Moscow is by far the fastest transport.",
            ],
          },
        ),
        task(
          "listen-1",
          "Запиши усилитель",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Запиши усилитель (much, a bit или by far), который услышал в каждом.",
          {
            audio: [
              "The metro is much faster than the bus in rush hour.",
              "The new road is a bit longer, but it's faster.",
              "The underground is by far the best way to travel in the city.",
            ],
            answer: "1. much\n2. a bit\n3. by far",
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-03",
      title: "Время и расстояние в пути",
      summary: "Говорим, сколько времени занимает дорога и как далеко находится место: It takes me twenty minutes…, a ten-minute walk.",
      blocks: [
        p(
          "Чтобы сказать, сколько времени занимает дорога, используем конструкцию It takes + кому + время + to get to…: It takes me twenty minutes to get to school. Вопрос: How long does it take you to get to school?",
        ),
        table(
          ["Вопрос", "Структура", "Пример"],
          [
            ["How long does it take to get to the airport?", "It takes + время + to get to…", "It takes about an hour by train."],
            ["How long does it take you to get to school?", "It takes + me / him / her + время + to get to…", "It takes me twenty minutes."],
            ["How far is the station from here?", "It's a ten-minute walk / two stops from here.", "It's a ten-minute walk from here."],
            ["How far is it to the city centre?", "It's about… / It's a… ride.", "It's a five-minute ride by taxi."],
          ],
        ),
        note(
          "Местоимение (me, you, him, her, us) ставим после takes: It takes me half an hour to get to work (не It takes half an hour me). В выражении a ten-minute walk есть дефис и нет -s у minute: a twenty-minute journey, a five-minute ride. На письме a ten minutes' walk тоже возможно, но чаще пишут a ten-minute walk.",
        ),
        list([
          "It takes me twenty minutes to get to school. — Дорога до школы занимает у меня двадцать минут.",
          "The station is a ten-minute walk from here. — Вокзал в десяти минутах ходьбы отсюда.",
          "The airport is about an hour from the city centre by bus. — Аэропорт примерно в часе езды от центра города на автобусе.",
          "It's only two stops from here. — Отсюда всего две остановки.",
        ]),
        quiz(
          [
            q("How long ___ it take you to get to work?", ["do", "does", "is", "has"], 1, "Подлежащее it, Present Simple с does: How long does it take…?"),
            q("The station is a ___ walk from our hotel.", ["ten-minute", "ten-minutes", "ten minute", "ten-minutes'"], 0, "В составном прилагательном перед существительным нет -s и есть дефис: a ten-minute walk."),
            q("It ___ me half an hour to get to school.", ["take", "takes", "taking", "is take"], 1, "It takes + время: оно занимает… — takes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопрос или ответ",
          "write",
          "~3 мин",
          "Восстанови порядок слов:\n1. How long / it / take / you / to get to school? → ___\n2. How far / the station / from here? → ___\n3. It / take / me / ten minutes / to walk to the bus stop. → ___\n4. The museum / a five-minute walk / from the hotel. → ___",
          { answer: "1. How long does it take you to get to school?\n2. How far is the station from here?\n3. It takes me ten minutes to walk to the bus stop.\n4. The museum is a five-minute walk from the hotel." },
        ),
        task(
          "speak-1",
          "Сколько времени занимает твоя дорога?",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями, сколько времени у тебя занимает дорога до школы или работы и как далеко от тебя остановка или станция.",
          {
            audio: [
              "It takes me fifteen minutes to get to school.",
              "I walk to the metro station, and it's only a five-minute walk from my house.",
              "The journey takes about half an hour.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай информацию. Ответь: 1) Сколько времени занимает дорога до аэропорта? 2) Как туда добраться? 3) Как далеко вокзал от отеля?",
          {
            audio: [
              "The airport is about forty minutes from the city centre by train. The station is only a five-minute walk from our hotel, so we don't need a taxi.",
            ],
            answer: "1. Около 40 минут.\n2. На поезде.\n3. Пять минут пешком (a five-minute walk).",
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-04",
      title: "Виды городского транспорта и дорожные объекты",
      summary: "Называем транспорт и объекты на улицах города: taxi rank, roundabout, underground, zebra crossing, cycle lane, one-way street.",
      blocks: [
        p(
          "В городе мы пользуемся разными видами транспорта: автобусом, трамваем, метро, такси. Чтобы говорить о них, нужны и слова о дорожных объектах: a taxi rank, a roundabout, a zebra crossing, a cycle lane, a one-way street.",
        ),
        table(
          ["Транспорт или объект", "Где", "Пример"],
          [
            ["taxi", "taxi rank", "You can find a taxi rank outside the station."],
            ["underground", "underground station", "In London, the underground is often faster than a bus."],
            ["double-decker bus", "bus stop", "We took a double-decker to see the whole city."],
            ["bike", "cycle lane", "There is a cycle lane along the river."],
            ["on foot", "zebra crossing", "Drivers must stop at a zebra crossing."],
          ],
        ),
        note(
          "Говорим о способе передвижения: by bus, by train, by taxi, by car, by bike, но on foot. Если говорим о конкретном транспорте, используем артикль: take a bus, take the underground, get on a tram. Слово pedestrian — «пешеход»: a pedestrian crossing, a pedestrian zone.",
        ),
        list([
          "There is a taxi rank outside the station. — Снаружи вокзала есть стоянка такси.",
          "At the roundabout, take the second exit. — На круговом перекрёстке сверните на второй выезд.",
          "You can't drive down here — it's a one-way street. — Здесь нельзя ехать — это улица с односторонним движением.",
          "You need a driving licence to drive a car in Britain. — Чтобы водить машину в Британии, нужны водительские права.",
        ]),
        quiz(
          [
            q("You can't drive down this street: it's a ___ street.", ["one-way", "roundabout", "cycle", "double-decker"], 0, "Улица с односторонним движением — a one-way street."),
            q("There's no bus stop near here, so let's walk. — OK, we'll go ___ foot.", ["by", "on", "with", "in"], 1, "Пешком — on foot (устойчивое выражение, без артикля)."),
            q("Drivers must stop when a pedestrian is waiting at a ___.", ["taxi rank", "zebra crossing", "petrol station", "cycle lane"], 1, "Пешеходный переход с белыми полосами — a zebra crossing."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши слово по определению",
          "write",
          "~3 мин",
          "Отгадай слово:\n1. A place where taxis wait for passengers. — ___\n2. A road junction where traffic goes round a circle. — ___\n3. A special part of the road for people on bikes. — ___\n4. A street where cars can only go one direction. — ___\n5. A place where you can fill up your car. — ___\n6. A person who is walking, not driving. — ___",
          {
            answer: "1. a taxi rank\n2. a roundabout\n3. a cycle lane\n4. a one-way street\n5. a petrol station\n6. a pedestrian",
          },
        ),
        task(
          "speak-1",
          "Транспорт в твоём городе",
          "speak",
          "~2 мин",
          "Скажи 4–5 предложений о транспорте в своём городе: что удобно, что есть рядом с домом, как ты обычно ездишь.",
          {
            audio: [
              "There is a good bus service in my town.",
              "The bus stop is a five-minute walk from my house.",
              "I usually go to school by bus, but sometimes I go on foot.",
            ],
          },
        ),
        task(
          "check-1",
          "Вставь предлоги by, on или at",
          "check",
          "~2 мин",
          "Запиши предложения, вставляя предлог:\n1. I usually go to work ___ bus.\n2. We went to the theatre ___ foot.\n3. She is waiting ___ the taxi rank.\n4. They arrived ___ the underground station.",
          { answer: "1. by\n2. on\n3. at\n4. at" },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-05",
      title: "Дорожные проблемы и пробки",
      summary: "Говорим о пробках, авариях и дорожных работах: get stuck in traffic, rush hour, accident, roadworks, detour, parking fine.",
      blocks: [
        p(
          "В час пик улицы переполнены, и машины едут медленно. Чтобы рассказать о дорожных проблемах, используем фразы get stuck in traffic, a traffic jam, an accident, roadworks и a detour.",
        ),
        table(
          ["Проблема", "Причина", "Что делают"],
          [
            ["get stuck in traffic", "rush hour", "leave earlier or take the metro"],
            ["a detour", "roadworks", "follow the yellow signs"],
            ["an accident", "bad weather or fast driving", "call the police and an ambulance"],
            ["a parking fine", "parking in the wrong place", "pay the fine"],
            ["miss your stop", "reading or sleeping on the bus", "get off at the next stop"],
          ],
        ),
        note(
          "Причина с союзом: because + подлежащее + глагол (because the bridge was closed). Причина с предлогом: because of + существительное (because of the roadworks). Глагол get stuck не меняется: we got stuck (не got stucked). Ещё говорят heavy traffic — «интенсивное движение» (не strong traffic).",
        ),
        list([
          "We got stuck in traffic and arrived half an hour late.",
          "The road was closed because of the roadworks, so we had to make a detour.",
          "There was a car accident on the motorway, and the police closed two lanes.",
          "A traffic warden gave him a parking fine for parking on the pavement.",
        ]),
        quiz(
          [
            q("We got stuck ___ traffic for almost an hour.", ["in", "on", "at", "with"], 0, "Застрять в пробке — get stuck in traffic."),
            q("The road was closed ___ the roadworks.", ["because", "because of", "so", "that's why"], 1, "После because of ставим существительное: because of the roadworks."),
            q("During ___ hour, the metro is full of commuters.", ["rush", "rushed", "rushing", "rush-hour"], 0, "Час пик — rush hour: during rush hour."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь because или because of",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя because или because of:\n1. We were late ___ we got stuck in traffic.\n2. The bus was delayed ___ the accident.\n3. I missed my stop ___ I was reading.\n4. There was a detour ___ the roadworks.",
          { answer: "1. because\n2. because of\n3. because\n4. because of" },
        ),
        task(
          "listen-1",
          "Дорожные новости",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай дорожное сообщение. Ответь: 1) Где авария? 2) Какой объезд предлагают? 3) Когда пробки самые сильные?",
          {
            audio: [
              "Good morning! This is the traffic news. There is an accident on the ring road near the airport, and traffic is moving very slowly. Because of the roadworks in the city centre, drivers should take a detour through the park. The traffic is heaviest between eight and nine in the morning.",
            ],
            answer: "1. На кольцевой дороге возле аэропорта.\n2. Через парк.\n3. С восьми до девяти утра.",
          },
        ),
        task(
          "speak-1",
          "Как ты добираешься в час пик?",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями, что происходит на дорогах в час пик и как ты избегаешь пробок.",
          {
            audio: [
              "I usually leave home at half past seven to avoid rush hour.",
              "The buses get stuck in traffic, so I often take the metro.",
              "The metro is crowded, but it's faster than a car.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-06",
      title: "Покупаем билеты и ориентируемся в транспорте",
      summary: "Учимся покупать билеты, спрашивать о платформе и пересадке: a single or a return, a travel card, fare, change trains, get on / get off.",
      blocks: [
        p(
          "В кассе или у водителя автобуса нам нужно купить билет. Полезные слова: a single ticket (в одну сторону), a return ticket (туда и обратно), a travel card (проездной), a fare (плата за проезд). Вопросы лучше задавать вежливо: Could you tell me which platform…?",
        ),
        table(
          ["Ситуация", "Фраза", "Ответ"],
          [
            ["Покупка билета", "A single or a return?", "A return, please."],
            ["Платформа", "Which platform does the train to Oxford leave from?", "Platform 4."],
            ["Пересадка", "Do I have to change trains?", "Yes, change at Reading."],
            ["Выход", "Where do I get off for the museum?", "Get off at the third stop."],
            ["Проездной", "Can I use this travel card on the bus?", "Yes, you can."],
          ],
        ),
        note(
          "Запомни пары: get on a bus / train / plane — get off a bus / train / plane; get in a car / taxi — get out of a car / taxi. Change trains / buses — во множественном числе: You have to change trains at the city centre. Слово fare — «плата за проезд»: The bus fare is two pounds.",
        ),
        list([
          "— A single or a return? — A return, please. I'm coming back on Sunday.",
          "Could you tell me which platform the train to York leaves from? — Platform 2.",
          "You have to change trains at the city centre; the green line doesn't go to the airport.",
          "Get off at the third stop and the museum will be on your left.",
        ]),
        quiz(
          [
            q("— Which platform ___ the train to York leave from? — Platform 2.", ["do", "does", "is", "has"], 1, "Подлежащее the train, Present Simple с does: Which platform does the train leave from?"),
            q("You have to ___ trains at the city centre; the green line doesn't go to the airport.", ["change", "get off", "take", "get on"], 0, "Сделать пересадку — change trains (во множественном числе)."),
            q("I'd like a ___ ticket, please: I'm coming back on Sunday.", ["single", "return", "travel", "fare"], 1, "Билет туда и обратно — a return ticket."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Восстанови диалог в кассе",
          "write",
          "~3 мин",
          "Вставь слова: return, platform, change, single.\n— Good morning! I'd like a ticket to Oxford, please.\n— A ___ or a return?\n— A ___, please. I'm coming back today.\n— That's twelve pounds. The train leaves from ___ 3.\n— Do I have to ___ trains?\n— No, it goes straight to Oxford.",
          { answer: "1. single\n2. return\n3. platform\n4. change" },
        ),
        task(
          "speak-1",
          "Разыграй диалог в кассе и на вокзале",
          "speak",
          "~3 мин",
          "Купи билет туда-обратно, узнай платформу и спроси, нужно ли делать пересадку. Используй вежливые вопросы из таблицы.",
          {
            audio: [
              "I'd like a return ticket to Oxford, please.",
              "Could you tell me which platform the train leaves from?",
              "Do I have to change trains?",
              "Where do I get off for the museum?",
            ],
          },
        ),
        task(
          "listen-1",
          "Объявление на вокзале",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай объявление. Ответь: 1) С какой платформы отправится поезд? 2) На сколько он задержан? 3) Нужно ли делать пересадку пассажирам до Бата?",
          {
            audio: [
              "Attention, please! The train to Bristol is delayed by fifteen minutes. It will leave from platform 6, not platform 4. Passengers for Bath should change at Bristol.",
            ],
            answer: "1. С платформы 6.\n2. На 15 минут.\n3. Да, с пересадкой в Бристоле.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-07",
      title: "Спрашиваю дорогу и объясняю, как пройти или проехать",
      summary: "Учимся спрашивать дорогу и объяснять путь: How can I get to…? Go straight on, turn left, take the second turning, go past…",
      blocks: [
        p(
          "Чтобы спросить дорогу, начинаем с Excuse me… и используем вежливые фразы: How can I get to…? Could you tell me the way to…? Is there a… near here? В ответ нам объяснят, куда идти и где повернуть.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["Go straight on.", "Идите прямо.", "Go straight on until you see the bank."],
            ["Turn left / right at…", "Поверните налево / направо у…", "Turn left at the roundabout."],
            ["Take the second turning on the right.", "Сверните на второй поворот направо.", "Take the second turning on the right."],
            ["Go past…", "Пройдите мимо…", "Go past the traffic lights and it's on your left."],
            ["It's opposite / next to / behind…", "Это напротив / рядом / за…", "The museum is opposite the park."],
          ],
        ),
        note(
          "Вопрос о дороге: How do I get to the station? (get to + место). Go past — «пройти мимо», без to. Предлоги места: next to, opposite, between, behind, on the corner of. Говорим on your left / on your right, когда объясняем путь.",
        ),
        list([
          "— Excuse me, how can I get to the museum? — Go straight on and turn left at the traffic lights.",
          "— Is there a pharmacy near here? — Yes, it's next to the bank, opposite the park.",
          "— Could you tell me the way to the station? — Take the second turning on the right.",
          "The café is on the corner of Green Street and Park Road, behind the theatre.",
        ]),
        quiz(
          [
            q("Excuse me, how do I get ___ the railway station?", ["to", "at", "in", "on"], 0, "Добраться до места — get to: How do I get to the station?"),
            q("___ left at the roundabout and go straight on.", ["Turn", "Take", "Go", "Get"], 0, "Повернуть налево — turn left."),
            q("The gallery is ___ the bank, just across the street.", ["next to", "opposite", "between", "behind"], 1, "Через улицу, напротив — opposite."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь past, on, at или opposite",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя нужное слово:\n1. Go ___ the bank and you will see the museum.\n2. Turn right ___ the traffic lights.\n3. The theatre is ___ your left.\n4. The café is ___ the station — on the other side of the road.",
          { answer: "1. past\n2. at\n3. on\n4. opposite" },
        ),
        task(
          "listen-1",
          "Куда мне идти?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Что ищет человек? 2) Мимо чего нужно пройти? 3) Где находится галерея?",
          {
            audio: [
              "— Excuse me, where is the art gallery? — Go straight on, go past the cinema, and turn left at the roundabout. The gallery is on your right, next to the bank.",
            ],
            answer: "1. Художественную галерею.\n2. Мимо кинотеатра.\n3. Справа, рядом с банком.",
          },
        ),
        task(
          "speak-1",
          "Объясни дорогу",
          "speak",
          "~3 мин",
          "Объясни другу, как пройти от твоей школы до ближайшей остановки или станции метро. Используй go straight on, turn left / right, go past, next to.",
          {
            audio: [
              "Go straight on from the school, then turn right at the traffic lights.",
              "Go past the supermarket and the bus stop is next to the park.",
              "It's only a five-minute walk.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-08",
      title: "Мой обычный маршрут до школы или работы",
      summary: "Описываем ежедневную дорогу: leave home, walk to, take the bus, change at, It takes me… — 5–6 предложений в Present Simple.",
      blocks: [
        p(
          "Каждый день мы ездим по одному и тому же маршруту. Чтобы рассказать о нём, используем Present Simple и слова usually, every day, then, after that и finally.",
        ),
        list(
          [
            "1. Откуда стартую: I usually leave home at half past seven.",
            "2. Первый этап пешком: I walk to the metro station. It's a five-minute walk.",
            "3. На транспорте: Then I take the metro to the city centre.",
            "4. Пересадка: I change at the city centre and take bus number 5.",
            "5. Время и финал: It takes me about forty minutes to get to school.",
          ],
          true,
        ),
        table(
          ["Этап", "Полезные фразы", "Пример"],
          [
            ["Старт", "leave home at…, set off at…", "I leave home at quarter to eight."],
            ["Пешком", "walk to…, go on foot", "I walk to the bus stop."],
            ["Транспорт", "take the bus / the metro, get on / off", "Then I take the bus to the centre."],
            ["Пересадка", "change at…, change trains", "I change trains at the city centre."],
            ["Время", "It takes me…, a ten-minute ride", "It takes me about forty minutes."],
          ],
        ),
        note(
          "Present Simple + usually / every day: I usually walk to the station. Не путай: go to school by bus (без артикля), но take the bus (с артиклем). I go on foot = I walk. Порядок слов: usually стоит перед основным глаголом, но после be: I usually take the bus. I am usually at school by eight.",
        ),
        quiz(
          [
            q("I usually go to school ___ bus.", ["on", "by", "in", "with"], 1, "Способ передвижения: by bus (без артикля)."),
            q("My route is simple: I walk to the station and then ___ the train to the city centre.", ["take", "get", "change", "go"], 0, "Сесть на поезд, поехать на поезде — take the train."),
            q("It takes me half an hour ___ to work.", ["get", "to get", "getting", "got"], 1, "Конструкция It takes me + время + to get to…: с частицей to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о своём маршруте",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своём обычном маршруте до школы или работы. Используй usually, then, after that, take the bus / metro, change at, It takes me…",
          { answer: "Образец: I usually leave home at half past seven. First, I walk to the metro station. It's a ten-minute walk. Then I take the metro to the city centre and change at Park Street. After that, I take bus number 5 and get off at the third stop. It takes me about forty minutes to get to school." },
        ),
        task(
          "listen-1",
          "Послушай о маршруте",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай рассказ. Ответь: 1) Сколько времени занимает дорога? 2) Где пересадка? 3) Какой транспорт последний?",
          {
            audio: [
              "My journey to work takes about fifty minutes. I walk to the station, then take the train to the city centre. I change at Central Station and take the tram to the office. It's a ten-minute walk from the tram stop.",
            ],
            answer: "1. Около 50 минут.\n2. На Central Station.\n3. Трамвай, а потом 10 минут пешком.",
          },
        ),
        task(
          "speak-1",
          "Расскажи маршрут по памяти",
          "speak",
          "~2 мин",
          "Расскажи свой обычный маршрут по памяти, без текста. Используй Present Simple и фразы из таблицы.",
          {
            audio: ["I usually leave home at…", "First, I walk to…", "Then I take…", "It takes me about…"],
          },
        ),
      ],
    },
    {
      itemId: "b1a-city-transport-09",
      title: "Пишу короткий текст о транспорте в моём городе",
      summary: "Пишем 5–6 предложений о транспорте в своём городе: какой он есть, что удобнее, какие проблемы и что можно улучшить.",
      blocks: [
        p(
          "Текст о транспорте в городе — это 5–6 предложений. Расскажи, какой транспорт есть в твоём городе, какой из них самый удобный, какие есть проблемы и что бы ты улучшил.",
        ),
        list(
          [
            "1. Какой транспорт есть: There are buses, trolleybuses and a metro in my city.",
            "2. Что удобнее всего: In my opinion, the metro is the fastest way to travel.",
            "3. Проблемы: The buses are often crowded in rush hour, and there are traffic jams in the centre.",
            "4. Что бы я изменил: I think the city needs more cycle lanes and cheaper fares.",
            "5. Вывод: Transport in my city is good, but it can be even better.",
          ],
          true,
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            ["In my opinion, I think the metro is the best.", "In my opinion, the metro is the best."],
            ["There are many problems with the bus: it is often late.", "There are many problems with the buses: they are often late."],
            ["The city has a good bus service. But it is often crowded.", "The city has a good bus service, but the buses are often crowded."],
            ["It is not enough buses in my town.", "There are not enough buses in my town."],
          ],
        ),
        note(
          "Связки для текста: also (также), however (однако), but (но), because (потому что), so (поэтому), in my opinion (по моему мнению). Не говори In my opinion, I think… — это тавтология. Слово transport в британском английском обычно неисчисляемое: public transport is…, a good transport system.",
        ),
        quiz(
          [
            q("___ my opinion, the tram is the best way to travel in our city.", ["On", "In", "At", "For"], 1, "Устойчивое выражение: in my opinion — по моему мнению."),
            q("The buses are often late. ___, they are cheaper than a taxi.", ["However", "Because", "So", "Also"], 0, "Противопоставление: «однако» — however."),
            q("In my town there is a good bus service, ___ the buses are often crowded.", ["so", "but", "because", "also"], 1, "Противопоставление между хорошим сервисом и толпами в автобусах — but."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о транспорте в своём городе",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока. Используй in my opinion, however / but и превосходную степень.",
          { answer: "Образец: There are buses, trolleybuses and a metro in my city. In my opinion, the metro is the fastest and the most convenient way to travel. However, the buses are often crowded in rush hour, and there are traffic jams in the city centre. I think the city needs more cycle lanes and cheaper fares. Transport in my city is good, but it can be even better." },
        ),
        task(
          "speak-1",
          "Прочитай и перескажи текст",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух два раза, затем перескажи его по памяти. Обрати внимание на сравнительную и превосходную степень.",
          {
            audio: [
              "There are buses, trolleybuses and a metro in my city.",
              "In my opinion, the metro is the fastest way to travel.",
              "However, the buses are often crowded in rush hour.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Проверьте вместе: степени сравнения, артикль the с превосходной степенью, связки however / but и согласование подлежащего и глагола.",
        ),
      ],
    },
  ],
};
