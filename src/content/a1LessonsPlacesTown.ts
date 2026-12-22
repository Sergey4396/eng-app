// Урок A1 · Тема «Город и направления» (places-town).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PLACES_TOWN_LESSON: CourseLesson = {
  slug: "places-town",
  title: "Город и направления",
  subtitle:
    "Учимся называть места в городе, спрашивать, где они находятся, использовать предлоги места и повелительное наклонение, объяснять дорогу и понимать указания.",
  sections: [
    {
      itemId: "a1-places-town-01",
      title: "Места в городе",
      summary: "Знакомимся со словами для мест в городе и учимся говорить, что они есть.",
      blocks: [
        p(
          "В городе много разных мест. Называя место в единственном числе, ставим перед ним артикль a, а перед гласным звуком — an: a shop, a supermarket, an old church.",
        ),
        table(
          ["Что мы там делаем", "Место", "Пример"],
          [
            { cells: ["покупаем продукты", "a shop, a supermarket", "There is a supermarket near my house."], audio: ["покупаем продукты", "a shop", "a supermarket", "There is a supermarket near my house."] },
            { cells: ["учимся и читаем", "a school, a library", "The school is in the centre."], audio: ["учимся и читаем", "a school", "a library", "The school is in the centre."] },
            { cells: ["гуляем", "a park, a square", "We walk in the park."], audio: ["гуляем", "a park", "a square", "We walk in the park."] },
            { cells: ["покупаем лекарства", "a pharmacy", "There is a pharmacy on Green Street."], audio: ["покупаем лекарства", "a pharmacy", "There is a pharmacy on Green Street."] },
            { cells: ["работают врачи", "a hospital", "My mum works in a hospital."], audio: ["работают врачи", "a hospital", "My mum works in a hospital."] },
            { cells: ["пьём кофе", "a café", "Let's meet at the café."], audio: ["пьём кофе", "a café", "Let's meet at the café."] },
            { cells: ["смотрим фильмы", "a cinema", "The cinema is opposite the park."], audio: ["смотрим фильмы", "a cinema", "The cinema is opposite the park."] },
            { cells: ["отправляем письмо", "a post office", "The post office is on King Street."], audio: ["отправляем письмо", "a post office", "The post office is on King Street."] },
            { cells: ["ждём автобус", "a bus stop", "The bus stop is near the school."], audio: ["ждём автобус", "a bus stop", "The bus stop is near the school."] },
          ],
        ),
        note(
          "С некоторыми местами артикль не нужен: go to school, go to bed, go to work. Но с большинством мест в городе артикль the сохраняется: go to the cinema, go to the bank, go to the museum, go to the park.",
        ),
        list([
          "There is a park in my town.",
          "There isn't a zoo in our city.",
          "Is there a library near here?",
          "My favourite place is the café next to the park.",
        ]),
        quiz(
          [
            q("Где мы покупаем лекарства?", ["at the pharmacy", "at the bank", "at the post office", "at the library"], 0, "Pharmacy — аптека."),
            q("There is ___ old cinema in our town.", ["a", "an", "the", "—"], 1, "Слово old начинается с гласного звука, поэтому an."),
            q("Где можно взять книгу почитать?", ["at the library", "at the café", "at the bank", "at the bus stop"], 0, "Library — библиотека."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Места рядом со мной",
          "speak",
          "~2 мин",
          "Скажи 3–4 предложениями, какие места есть в твоём городе или на твоей улице. Используй There is… / There isn't….",
          { audio: ["There is a school near my house.", "There is a park and a shop in my street.", "There isn't a museum in my town."] },
        ),
        task(
          "write-1",
          "Соотнеси слово и перевод",
          "write",
          "~2 мин",
          "Соедини слова с переводом:\n1. pharmacy   a) почта\n2. post office   b) аптека\n3. library   c) автобусная остановка\n4. bus stop   d) библиотека\n5. supermarket   e) супермаркет",
          { answer: "1 — b\n2 — a\n3 — d\n4 — c\n5 — e" },
        ),
        task(
          "listen-1",
          "Отгадай место",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Догадайся, о каком месте идёт речь, и назови его по-английски.",
          {
            audio: [
              "You can buy bread, milk and fruit here.",
              "You can read books and study here.",
              "You can buy medicine here.",
            ],
            answer: "1. a supermarket\n2. a library\n3. a pharmacy",
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-02",
      title: "Где находится место? There is / there are",
      summary: "Спрашиваем, есть ли место рядом, и отвечаем, где оно находится.",
      blocks: [
        p(
          "Чтобы спросить, есть ли какое-то место рядом, используем Is there…? / Are there…?. А чтобы узнать, где оно находится, — Where is…? / Where are…?.",
        ),
        table(
          ["Вопрос", "Ответ"],
          [
            { cells: ["Is there a bank near here?", "Yes, there is. It's next to the shop."], audio: ["Is there a bank near here?", "Yes, there is. It's next to the shop."] },
            { cells: ["Is there a cinema in your town?", "No, there isn't."], audio: ["Is there a cinema in your town?", "No, there isn't."] },
            { cells: ["Are there any parks in this street?", "Yes, there are. There are two parks."], audio: ["Are there any parks in this street?", "Yes, there are. There are two parks."] },
            { cells: ["Where is the café?", "It's opposite the park."], audio: ["Where is the café?", "It's opposite the park."] },
            { cells: ["Where are the shops?", "They're in the centre."], audio: ["Where are the shops?", "They're in the centre."] },
          ],
        ),
        note(
          "There is + один предмет: There is a bank. There are + несколько предметов: There are two banks. В вопросе и отрицании со множественным числом используем any: Are there any shops? There aren't any shops here. В ответе на Where is…? говорим It's…, на Where are…? — They're….",
        ),
        list([
          "Is there a pharmacy near here? — Yes, there is.",
          "There isn't a school in my street.",
          "There are two cafés in the centre.",
          "Where is the bank? — It's opposite the cinema.",
        ]),
        quiz(
          [
            q("___ there a park near here?", ["Is", "Are", "Do", "Have"], 0, "Park — единственное число, поэтому Is there…?"),
            q("— Are there any shops? — Yes, there ___.", ["are", "is", "do", "they"], 0, "Краткий ответ на Are there…? — Yes, there are."),
            q("Where ___ the bank? — It's opposite the cinema.", ["are", "am", "is", "do"], 2, "The bank = it, поэтому Where is…?"),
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
          "Составь вопросы из слов:\n1. bank / near here ?\n2. parks / in your town ?\n3. where / the café ?\n4. where / the shops ?",
          {
            answer:
              "1. Is there a bank near here?\n2. Are there any parks in your town?\n3. Where is the café?\n4. Where are the shops?",
          },
        ),
        task(
          "speak-1",
          "Расспроси о своём районе",
          "speak",
          "~2 мин",
          "Задай вслух 4 вопроса о местах в своём районе и сам(а) кратко ответь на них: Yes, there is. / No, there isn't. / It's next to….",
          {
            audio: [
              "Is there a park near here?",
              "Is there a cinema in your town?",
              "Are there any shops in your street?",
              "Where is the nearest café?",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Is there any shops near here?\n2. There are a park in my street.\n3. Where are the bank?\n4. Are there a cinema in your town?\n5. They is opposite the school.",
          {
            answer:
              "1. Are there any shops near here?\n2. There is a park in my street.\n3. Where is the bank?\n4. Is there a cinema in your town?\n5. They are opposite the school.",
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-03",
      title: "Предлоги места: next to, opposite, between, behind, near",
      summary: "Точно говорим, где находится место: рядом, напротив, между, за, около.",
      blocks: [
        p(
          "Предлоги места помогают точно сказать, где находится место: рядом, напротив, между, за, около. После них обычно ставим артикль the: next to the bank, opposite the park.",
        ),
        table(
          ["Предлог", "Значение", "Пример"],
          [
            { cells: ["next to", "рядом с", "The café is next to the bank."], audio: ["next to", "рядом с", "The café is next to the bank."] },
            { cells: ["opposite", "напротив", "The café is opposite the park."], audio: ["opposite", "напротив", "The café is opposite the park."] },
            { cells: ["between", "между", "The bank is between the school and the shop."], audio: ["between", "между", "The bank is between the school and the shop."] },
            { cells: ["behind", "за, позади", "The park is behind the museum."], audio: ["behind", "за, позади", "The park is behind the museum."] },
            { cells: ["near", "около, недалеко от", "My house is near the station."], audio: ["near", "около, недалеко от", "My house is near the station."] },
            { cells: ["in front of", "перед", "There is a bus stop in front of the school."], audio: ["in front of", "перед", "There is a bus stop in front of the school."] },
            { cells: ["on", "на (улице)", "The museum is on Green Street."], audio: ["on", "на (улице)", "The museum is on Green Street."] },
          ],
        ),
        note(
          "После next to, opposite, behind, near ставим the: opposite the park, next to the café. Между двумя местами — between … and …: between the bank and the post office. Название улицы — с предлогом on: on Green Street (не in Green Street).",
        ),
        list([
          "The café is opposite the park.",
          "There is a bus stop in front of my school.",
          "The library is between the bank and the café.",
          "The hotel is near the station.",
        ]),
        quiz(
          [
            q("The bank is ___ the school and the shop.", ["between", "opposite", "next", "behind"], 0, "Между двумя местами — between … and …."),
            q("The café is ___ the park: it's on the other side of the street.", ["next to", "opposite", "behind", "near"], 1, "На другой стороне улицы — opposite, «напротив»."),
            q("Как правильно сказать, что музей находится на Зелёной улице?", ["The museum is on Green Street.", "The museum is in Green Street.", "The museum is at Green Street.", "The museum is Green Street."], 0, "Название улицы — с предлогом on."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~3 мин",
          "Запиши предложения по-английски:\n1. Кафе напротив парка.\n2. Банк между школой и магазином.\n3. Музей на Зелёной улице.\n4. Аптека рядом с банком.\n5. Парк за музеем.",
          {
            answer:
              "1. The café is opposite the park.\n2. The bank is between the school and the shop.\n3. The museum is on Green Street.\n4. The pharmacy is next to the bank.\n5. The park is behind the museum.",
          },
        ),
        task(
          "speak-1",
          "Где что находится в моём городе",
          "speak",
          "~2 мин",
          "Расскажи 3 предложениями, где находятся три места в твоём городе. Используй разные предлоги из таблицы.",
          { audio: ["The bank is next to the supermarket.", "The park is between the school and the cinema.", "The café is opposite my house."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь, где это",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Ответь, где находится каждое место.",
          {
            audio: [
              "The bank is between the café and the post office.",
              "The library is opposite my school.",
              "The park is behind the hospital.",
            ],
            answer: "1. between the café and the post office\n2. opposite the school\n3. behind the hospital",
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-04",
      title: "Указания: повелительное наклонение",
      summary: "Учимся понимать и давать указания: Go straight on. Turn left. Turn right. Stop here.",
      blocks: [
        p(
          "Указания в английском — это короткие команды с глаголом в начальной форме: Go straight on. Turn left. Stop here. Подлежащее (you) при этом не называем.",
        ),
        table(
          ["Указание", "Перевод", "Пример"],
          [
            { cells: ["Go straight on.", "Иди прямо.", "Go straight on for 200 metres."], audio: ["Go straight on.", "Иди прямо.", "Go straight on for 200 metres."] },
            { cells: ["Turn left.", "Поверни налево.", "Turn left at the cinema."], audio: ["Turn left.", "Поверни налево.", "Turn left at the cinema."] },
            { cells: ["Turn right.", "Поверни направо.", "Turn right at the traffic lights."], audio: ["Turn right.", "Поверни направо.", "Turn right at the traffic lights."] },
            { cells: ["Go past…", "Пройди мимо…", "Go past the bank."], audio: ["Go past the bank.", "Пройди мимо…", "Go past the bank."] },
            { cells: ["Cross…", "Перейди…", "Cross the street here."], audio: ["Cross the street here.", "Перейди…", "Cross the street here."] },
            { cells: ["Stop here.", "Остановись здесь.", "Stop here, please."], audio: ["Stop here.", "Остановись здесь.", "Stop here, please."] },
            { cells: ["Don't turn right!", "Не поворачивай направо!", "Don't turn right at the bank!"], audio: ["Don't turn right!", "Не поворачивай направо!", "Don't turn right at the bank!"] },
          ],
        ),
        note(
          "Повелительное наклонение — это начальная форма глагола без to: Turn right! (не To turn right и не You turn right). Чтобы звучало вежливее, добавь please: Turn left, please. Отрицание всегда строится с don't: Don't stop here! Don't go straight on!",
        ),
        list([
          "Go straight on and turn left at the bank.",
          "Turn right at the traffic lights.",
          "Go past the café and cross the street.",
          "Stop here, please.",
        ]),
        quiz(
          [
            q("Как сказать «Поверни налево»?", ["Turn left.", "You turn left.", "To turn left.", "Left turn."], 0, "Повелительное наклонение — начальная форма глагола без to и без подлежащего."),
            q("___ straight on and turn right at the bank.", ["Go", "Goes", "Going", "To go"], 0, "Указание начинается с глагола в начальной форме: Go…."),
            q("Отрицательное указание «Не поворачивай направо!»", ["Not turn right!", "Don't turn right!", "Doesn't turn right!", "No turn right!"], 1, "Отрицание с повелительным наклонением — don't + глагол."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и переведи указания",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три указания. Запиши, что нужно сделать, по-русски.",
          {
            audio: [
              "Turn left at the bank.",
              "Turn right at the traffic lights.",
              "Go straight on and stop here.",
            ],
            answer: "1. Поверни налево у банка.\n2. Поверни направо на светофоре.\n3. Иди прямо и остановись здесь.",
          },
        ),
        task(
          "write-1",
          "Составь указания из слов",
          "write",
          "~2 мин",
          "Составь предложения из слов:\n1. straight / go / on\n2. left / turn / at / the cinema\n3. right / turn / at / the traffic lights\n4. here / stop\n5. right / don't / turn",
          {
            answer:
              "1. Go straight on.\n2. Turn left at the cinema.\n3. Turn right at the traffic lights.\n4. Stop here.\n5. Don't turn right!",
          },
        ),
        task(
          "speak-1",
          "Повтори указания вслух",
          "speak",
          "~2 мин",
          "Проговори указания вслух за диктором (🔊), а затем дай три своих указания другу: куда идти и где повернуть.",
          {
            audio: ["Go straight on.", "Turn left at the cinema.", "Turn right at the traffic lights.", "Stop here, please."],
            repeat: "2 подхода: сегодня и через день.",
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-05",
      title: "Сколько идти и как далеко",
      summary: "Говорим о расстоянии и времени в пути: It's a five-minute walk. It's not far.",
      blocks: [
        p(
          "Чтобы спросить о расстоянии, используем How far…? и Is it far? А чтобы узнать, сколько времени займёт путь, — How long does it take?",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["Is it far?", "No, it's not far. It's near here."], audio: ["Is it far?", "No, it's not far. It's near here."] },
            { cells: ["How far is the station?", "It's a ten-minute walk."], audio: ["How far is the station?", "It's a ten-minute walk."] },
            { cells: ["How long does it take?", "It takes about five minutes."], audio: ["How long does it take?", "It takes about five minutes."] },
            { cells: ["Can I walk there?", "Yes, it's five minutes on foot."], audio: ["Can I walk there?", "Yes, it's five minutes on foot."] },
            { cells: ["Is it far?", "Yes, it's far. Take the bus."], audio: ["Is it far?", "Yes, it's far. Take the bus."] },
          ],
        ),
        note(
          "«Пятиминутная прогулка» — a five-minute walk: с дефисом и без -s в слове minute. «Десять минут пешком» — ten minutes on foot: без дефиса и с -s. It takes + время: It takes ten minutes. How long…? — «как долго?», How far…? — «как далеко?».",
        ),
        list([
          "It's a five-minute walk.",
          "It's about ten minutes on foot.",
          "The bank is not far from here.",
          "It takes two minutes by bus.",
        ]),
        quiz(
          [
            q("Как сказать «Пять минут пешком»?", ["a five-minute walk", "a five-minutes walk", "five minute walk", "five-minutes walk"], 0, "Перед существительным walk слово minute без -s и с дефисом: a five-minute walk."),
            q("How long does it ___? — About ten minutes.", ["take", "takes", "taking", "go"], 0, "После does глагол в начальной форме: does it take."),
            q("— Is the bank far? — No, it's ___ here.", ["near", "far", "long", "between"], 0, "Near here — «рядом, недалеко отсюда»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~3 мин",
          "Запиши по-английски:\n1. Это пять минут пешком.\n2. Вокзал далеко? — Нет, недалеко.\n3. Сколько времени занимает путь? — Десять минут.\n4. Это десять минут пешком.\n5. Идти далеко? — Да, далеко.",
          {
            answer:
              "1. It's a five-minute walk.\n2. Is the station far? — No, it's not far.\n3. How long does it take? — It takes ten minutes.\n4. It's ten minutes on foot.\n5. Is it far? — Yes, it is far. / Yes, it's far.",
          },
        ),
        task(
          "speak-1",
          "Как далеко от твоего дома?",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы о расстоянии от твоего дома до школы, парка и магазина. Используй It's a … walk / It takes … minutes.",
          { audio: ["How far is the park from your house? — It's a ten-minute walk.", "How long does it take to get to school? — It takes five minutes on foot."] },
        ),
        task(
          "listen-1",
          "Послушай и запиши время",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай три мини-диалога. Запиши, сколько времени занимает путь в каждом случае.",
          {
            audio: [
              "How far is the station? — It's a ten-minute walk.",
              "How long does it take to get to the park? — About five minutes on foot.",
              "Is the museum far? — Yes, it's far. Take the bus. It takes twenty minutes.",
            ],
            answer: "1. ten minutes (пешком)\n2. five minutes (пешком)\n3. twenty minutes (на автобусе)",
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-06",
      title: "Объясняю дорогу от дома до трёх мест",
      summary: "Строим маршрут по шагам: выходим из дома, поворачиваем, идём прямо и находим место.",
      blocks: [
        p(
          "Объяснение дороги всегда строится по шагам: сначала выходим из дома и поворачиваем, потом идём прямо и проходим мимо ориентира, а в конце говорим, где находится нужное место.",
        ),
        table(
          ["Шаг", "Фразы", "Пример"],
          [
            ["1. Выходим из дома", "Go out of the house…", "Go out of the house and turn right."],
            ["2. Поворачиваем", "Turn right / Turn left at…", "Turn left at the bank."],
            ["3. Идём прямо", "Go straight on.", "Go straight on."],
            ["4. Проходим мимо", "Go past…", "Go past the café and the bank."],
            ["5. Финиш", "It's on your left / right. / It's next to…", "The park is on your left."],
          ],
        ),
        list([
          "Дом → парк: Go out of the house and turn right. Go straight on. Go past the shop. The park is on your left.",
          "Дом → школа: Go out of the house and turn left. Go straight on. The school is next to the bank.",
          "Дом → аптека: Go out of the house and turn right. Go straight on and turn left at the traffic lights. The pharmacy is opposite the park.",
        ]),
        note(
          "On your left / on your right — «слева / справа от тебя». Go out of the house — «выйди из дома» (out of, не from). Go past the bank — «пройди мимо банка» (без to). At the traffic lights — «на светофоре».",
        ),
        quiz(
          [
            q("Go out ___ the house and turn right.", ["of", "from", "to", "at"], 0, "«Выйти из дома» — go out of the house."),
            q("The park is ___ your left.", ["on", "in", "at", "to"], 0, "«Слева от тебя» — on your left."),
            q("Какое указание звучит правильно?", ["Go straight on and go past the bank.", "Go straight on and go past of the bank.", "Go straight on and go past to the bank.", "Go straight and go past the bank on."], 0, "Go past — «пройди мимо», без предлогов of / to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дорога от твоего дома",
          "write",
          "~4 мин",
          "Опиши по-английски дорогу от своего дома до трёх мест: парка, школы и магазина. В каждом описании 3–4 предложения по шагам из таблицы.",
          {
            answer:
              "Образец: 1. Go out of my house and turn left. Go straight on. Go past the café. The park is on my right.\n2. Go out of my house and turn right. Go straight on and turn left at the bank. The school is next to the park.\n3. Go out of my house and turn left. Go straight on. The shop is opposite the bus stop.",
          },
        ),
        task(
          "speak-1",
          "Объясни дорогу вслух",
          "speak",
          "~3 мин",
          "Проговори один из своих маршрутов вслух, не подглядывая в запись. Повтори запись-образец за диктором (🔊) и скажи по памяти.",
          {
            audio: [
              "Go out of the house and turn right.",
              "Go straight on.",
              "Go past the shop.",
              "The park is on your left.",
            ],
          },
        ),
        task(
          "check-1",
          "Расставь предложения по порядку",
          "check",
          "~2 мин",
          "Расставь предложения так, чтобы получилось объяснение дороги до парка:\n1. The park is on your left.\n2. Go out of the house and turn right.\n3. Go past the café.\n4. Go straight on.",
          { answer: "2 → 4 → 3 → 1" },
        ),
      ],
    },
    {
      itemId: "a1-places-town-07",
      title: "Читаю план и карту",
      summary: "Учимся находить место на плане города по названию улицы и соседним зданиям.",
      blocks: [
        p(
          "На простом плане города улицы подписаны названиями, а места обозначены значками. Чтобы найти нужное место, ищем улицу, а потом смотрим, что находится рядом.",
        ),
        list([
          "Green Street: the bank, the post office, the museum (between the bank and the post office).",
          "King Street: the school (at the end of the street), the park, the café (opposite the park).",
          "Park Road: the library, the supermarket, the hospital (opposite the supermarket).",
        ]),
        table(
          ["Вопрос по карте", "Ответ"],
          [
            { cells: ["Where is the museum?", "It's on Green Street, between the bank and the post office."], audio: ["Where is the museum?", "It's on Green Street, between the bank and the post office."] },
            { cells: ["Is there a café on King Street?", "Yes, there is. It's opposite the park."], audio: ["Is there a café on King Street?", "Yes, there is. It's opposite the park."] },
            { cells: ["Where is the school?", "It's at the end of King Street."], audio: ["Where is the school?", "It's at the end of King Street."] },
            { cells: ["What is opposite the hospital?", "The supermarket."], audio: ["What is opposite the hospital?", "The supermarket."] },
          ],
        ),
        note(
          "Названия улиц пишем с заглавной буквы и без артикля: on Green Street, on Park Road. At the end of the street — «в конце улицы». On the corner of Green Street and Park Road — «на углу Зелёной улицы и Парковой дороги».",
        ),
        quiz(
          [
            q("The museum is ___ Green Street.", ["on", "in", "at", "of"], 0, "Название улицы — с предлогом on."),
            q("The café is ___ the library and the bank.", ["between", "opposite", "next", "past"], 0, "Между двумя местами — between … and …."),
            q("Что значит at the end of the street?", ["в конце улицы", "в начале улицы", "на другой стороне улицы", "около улицы"], 0, "End — конец, поэтому «в конце улицы»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Ответь на вопросы по карте",
          "check",
          "~3 мин",
          "Посмотри на карту из урока и ответь на вопросы:\n1. Where is the museum?\n2. Where is the school?\n3. What is opposite the hospital?\n4. Is there a library on Park Road?",
          {
            answer:
              "1. It's on Green Street, between the bank and the post office.\n2. It's at the end of King Street.\n3. The supermarket.\n4. Yes, there is.",
          },
        ),
        task(
          "write-1",
          "Опиши карту",
          "write",
          "~3 мин",
          "Нарисуй план своей улицы или района и напиши 3 предложения о том, где что находится. Используй on, next to, opposite, between.",
          { answer: "Образец: The shop is on Green Street. The café is next to the shop. The park is opposite the café." },
        ),
        task(
          "speak-1",
          "Проведи экскурсию по карте",
          "speak",
          "~2 мин",
          "Расскажи вслух, где находятся музей, школа и библиотека на карте из урока. Затем закрой урок и повтори по памяти.",
          {
            audio: [
              "The museum is on Green Street, between the bank and the post office.",
              "The school is at the end of King Street.",
              "The library is on Park Road.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-places-town-08",
      title: "Диалог: как пройти?",
      summary: "Вежливо спрашиваем дорогу и понимаем ответ: Excuse me, how do I get to…?",
      blocks: [
        p(
          "Если ты не знаешь дорогу, вежливо обратись к прохожему: Excuse me, how do I get to…? или Excuse me, where is…? В ответ ты услышишь указания и сможешь уточнить: Is it far?",
        ),
        table(
          ["Реплика", "Пример"],
          [
            ["Вежливое начало", "Excuse me, how do I get to the station?"],
            ["Вопрос о месте", "Excuse me, is there a pharmacy near here?"],
            ["Ответ", "Go straight on and turn left. It's opposite the park."],
            ["Уточнение", "Is it far? — No, it's a five-minute walk."],
            ["Благодарность", "Thank you very much! — You're welcome."],
          ],
        ),
        note(
          "Excuse me — «извините» (так вежливо начинают вопрос к незнакомому человеку). How do I get to…? — «Как мне добраться до…?». После get to ставим место с артиклем the: to the station, to the museum, to the park.",
        ),
        list([
          "— Excuse me, how do I get to the station?",
          "— Go straight on and turn left at the bank.",
          "— Is it far?",
          "— No, it's a five-minute walk.",
          "— Thank you very much!",
          "— You're welcome.",
        ]),
        quiz(
          [
            q("Как вежливо обратиться к незнакомому человеку?", ["Excuse me, how do I get to the station?", "Hey, station!", "Give me the station.", "Where station is?"], 0, "Вопрос начинается с Excuse me, а после get to — артикль the."),
            q("Прохожий помог тебе с дорогой. Что он ответит на твоё Thank you very much?", ["You're welcome.", "Here you are.", "No, I don't.", "Yes, please."], 0, "You're welcome. — «Пожалуйста» в ответ на спасибо."),
            q("How do I get ___ the museum?", ["to", "at", "in", "on"], 0, "Get to — «добраться до»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог «Как пройти?»",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или представь оба голоса сам(а): вежливо спроси дорогу до вокзала, выслушай ответ, уточни, далеко ли это, и поблагодари. Минимум 6 реплик.",
          {
            audio: [
              "Excuse me, how do I get to the station?",
              "Go straight on and turn left at the bank.",
              "Is it far?",
              "No, it's a five-minute walk.",
              "Thank you very much!",
              "You're welcome.",
            ],
            answer: "Диалог из 6+ реплик.",
          },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Куда хочет пройти человек? 2) Где нужно повернуть направо? 3) Что находится рядом с кинотеатром?",
          {
            audio: [
              "Excuse me, how do I get to the cinema?",
              "Go straight on and turn right at the bank. It's next to the café.",
            ],
            answer: "1. to the cinema\n2. at the bank\n3. the café",
          },
        ),
        task(
          "write-1",
          "Восстанови диалог",
          "write",
          "~3 мин",
          "Вставь пропущенные слова:\n— Excuse me, how do I ___ to the station?\n— Go ___ on and turn left.\n— Is it ___?\n— No, it's a five-minute ___.\n— Thank you!\n— You're ___.",
          { answer: "1. get\n2. straight\n3. far\n4. walk\n5. welcome" },
        ),
      ],
    },
    {
      itemId: "a1-places-town-09",
      title: "Пишу описание своего района",
      summary: "Собираем всё вместе: пишем 5–6 предложений о своём районе по плану.",
      blocks: [
        p(
          "Описание района — это 5–6 предложений о том, где ты живёшь и что находится рядом. Важно чередовать there is (один предмет) и there are (несколько предметов).",
        ),
        list([
          "1) Где я живу: I live in a small town. / I live in a big city.",
          "2) Что рядом с домом: There is a park near my house.",
          "3) Какие места есть в районе: There are shops, a café and a library in my street.",
          "4) Где что находится: The café is next to the shop. The park is opposite my house.",
          "5) Что я там делаю: I often walk in the park.",
          "6) Почему мне нравится: I like my area because it's quiet and green.",
        ], true),
        table(
          ["Что говорим", "Пример"],
          [
            ["один предмет", "There is a big park near my house."],
            ["несколько предметов", "There are two shops and a café."],
            ["отрицание", "There isn't a museum in my town."],
            ["местоположение", "The park is opposite my house."],
            ["причина", "I like my area because it's quiet."],
          ],
        ),
        note(
          "Связки and (и), but (но), because (потому что) делают текст плавным. Слова-помощники: in my town, in my street, near my house, in the centre, next to, opposite. Не забудь: There is a park (не There are a park).",
        ),
        quiz(
          [
            q("There ___ a big park near my house.", ["is", "are", "have", "be"], 0, "Park — единственное число, поэтому there is."),
            q("There ___ two shops and a café in my street.", ["is", "are", "has", "be"], 1, "Two shops — множественное число, поэтому there are."),
            q("Какое предложение о месте жительства правильное?", ["I live in a small town.", "I live on a small town.", "I live a small town.", "I live at small town."], 0, "«Жить в городе» — live in a town."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о своём районе",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своём районе по плану из урока. Проверь, правильно ли ты выбрал(а) there is / there are и предлоги места.",
          {
            answer:
              "Образец: I live in a small town. There is a big park near my house. There are shops, a café and a library in my street. The café is next to the shop. I often walk in the park. I like my area because it's quiet and green.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своём районе",
          "speak",
          "~2 мин",
          "Прочитай свой рассказ вслух 2 раза: сначала медленно, потом в обычном темпе. Затем расскажи его по памяти.",
          {
            audio: [
              "I live in a small town. There is a big park near my house.",
              "There are shops, a café and a library in my street.",
              "I like my area because it's quiet and green.",
            ],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в тексте",
          "check",
          "~3 мин",
          "В тексте три ошибки. Найди и исправь их:\nI live in a small town. There are a big park near my house. There is two shops in my street. The café next to the park. I like my area because it's quiet.",
          {
            answer:
              "There is a big park near my house. (один парк → is)\nThere are two shops in my street. (два магазина → are)\nThe café is next to the park. (пропущен глагол is)",
          },
        ),
      ],
    },
  ],
};
