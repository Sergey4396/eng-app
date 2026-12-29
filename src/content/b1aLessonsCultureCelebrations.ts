// Урок B1.1 · Тема «Традиции, фестивали и искусство» (culture-celebrations).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CULTURE_CELEBRATIONS_LESSON: CourseLesson = {
  slug: "culture-celebrations",
  title: "Традиции, фестивали и искусство",
  subtitle:
    "Говорим о культуре и праздниках: относительные местоимения who, which, that, where, whose и предлоги в придаточных, праздники и обычаи, культурные события, семейные традиции, описание праздника, рассказ и приглашение.",
  sections: [
    {
      itemId: "b1a-culture-celebrations-01",
      title: "Относительные местоимения who, which, that",
      summary: "Учимся соединять предложения с помощью who (о человеке), which (о предмете) и that (и о человеке, и о предмете).",
      blocks: [
        p(
          "Относительные местоимения (relative pronouns) соединяют два предложения в одно и описывают человека или предмет: A writer is a person who writes books. This is a film which tells a true story.",
        ),
        table(
          ["Местоимение", "О ком или о чём", "Пример"],
          [
            ["who", "о человеке", "A writer is a person who writes books."],
            ["which", "о предмете, животном или явлении", "This is a film which tells a true story."],
            ["that", "и о человеке, и о предмете (чаще в разговорной речи)", "The man that lives next door is a musician."],
            ["who / which / that", "вместо подлежащего или дополнения", "The book which I bought yesterday is very interesting."],
          ],
        ),
        note(
          "Who, which и that заменяют повторяющееся существительное, поэтому не ставим их вместе с местоимением it / him / her: the film which tells… (не the film which it tells…). В определительном придаточном (defining) that можно использовать вместо who и which: the film that tells… В разговорной речи местоимение-дополнение часто опускают: the book (which) I bought.",
        ),
        list([
          "A writer is a person who writes books. — Писатель — это человек, который пишет книги.",
          "This is a film which tells a true story. — Это фильм, который рассказывает правдивую историю.",
          "The café that we go to at weekends is near the river. — Кафе, в которое мы ходим по выходным, находится у реки.",
          "The artist who painted this picture is from Italy. — Художник, который написал эту картину, из Италии.",
        ]),
        quiz(
          [
            q("A writer is a person ___ writes books.", ["which", "who", "where", "whose"], 1, "О человеке — who: a person who writes books."),
            q("This is a film ___ tells a true story.", ["who", "whose", "which", "where"], 2, "О предмете (фильме) — which."),
            q("The film ___ we watched yesterday was about a famous artist.", ["who", "which", "whose", "where"], 1, "Фильм — предмет, поэтому which (или that)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь who, which или that",
          "write",
          "~3 мин",
          "Вставь подходящее местоимение (если возможны два варианта, напиши оба):\n1. A painter is a person ___ creates pictures.\n2. This is a festival ___ takes place every spring.\n3. The song ___ we heard at the concert was beautiful.\n4. The dancers ___ performed on the stage were amazing.\n5. I bought a souvenir ___ reminds me of our trip.",
          {
            answer: "1. who\n2. which / that\n3. which / that (можно опустить)\n4. who / that\n5. which / that",
          },
        ),
        task(
          "speak-1",
          "Опиши человека, фильм и праздник",
          "speak",
          "~3 мин",
          "Составь 3–4 предложения с who / which / that: о любимом музыканте, фильме, празднике или книге.",
          {
            audio: [
              "A musician is a person who plays music.",
              "This is a film which tells a story about friends.",
              "New Year is a holiday that my family loves.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This is the film who I told you about.\n2. A writer is a person which writes books.\n3. The song what we heard was great.\n4. I have a friend which lives in London.",
          { answer: "1. This is the film which / that I told you about.\n2. A writer is a person who writes books.\n3. The song which / that we heard was great.\n4. I have a friend who lives in London." },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-02",
      title: "Where и whose в относительных придаточных",
      summary: "Говорим о местах с where и о принадлежности с whose: This is the town where I was born. That's the artist whose paintings I love.",
      blocks: [
        p(
          "Местоимение where заменяет место (a town, a place, a street, a house): This is the town where I was born. Местоимение whose показывает принадлежность: That's the artist whose paintings I love.",
        ),
        table(
          ["Слово", "Функция", "Пример"],
          [
            ["where", "место: где", "This is the town where I was born."],
            ["whose", "принадлежность: чей + существительное", "That's the artist whose paintings I love."],
            ["who", "человек-подлежащее", "The artist who painted it is from Spain."],
            ["which", "предмет", "The painting which I bought is not expensive."],
          ],
        ),
        note(
          "После whose всегда стоит существительное без артикля: whose paintings, whose name (не whose the paintings). Where заменяет предлог + which: the house where we stayed = the house in which we stayed. Не добавляй в придаточное лишнее there: the town where I was born (не where I was born there).",
        ),
        list([
          "This is the town where I was born. — Это город, где я родился.",
          "That's the artist whose paintings I love. — Это художник, чьи картины я люблю.",
          "The café where we had lunch was full of tourists. — Кафе, где мы обедали, было полно туристов.",
          "I have a friend whose mother works in the theatre. — У меня есть друг, чья мама работает в театре.",
        ]),
        quiz(
          [
            q("This is the town ___ I was born.", ["which", "where", "who", "whose"], 1, "Речь о месте — where: the town where I was born."),
            q("That's the artist ___ paintings I love.", ["who", "which", "whose", "where"], 2, "Принадлежность (чьи картины) — whose paintings."),
            q("The restaurant ___ we had dinner was very old.", ["which", "where", "whose", "who"], 1, "Речь о месте, где мы обедали, — where."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь who, which, where или whose",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя нужное слово:\n1. The festival ___ takes place in our town is very old.\n2. This is the theatre ___ the famous actor worked.\n3. We met a musician ___ guitar was painted blue.\n4. That's the girl ___ won the dance competition.\n5. The town ___ my grandmother lives is near the river.",
          { answer: "1. which\n2. where\n3. whose\n4. who\n5. where" },
        ),
        task(
          "speak-1",
          "Место, человек и событие из моей жизни",
          "speak",
          "~3 мин",
          "Составь 3 предложения с where, whose и who о месте, человеке и событии из своей жизни.",
          {
            audio: [
              "My home town is a place where there are many old churches.",
              "I have a friend whose father plays in a folk band.",
              "New Year is the holiday which my family loves most.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This is the town where I was born there.\n2. That's the artist whose the paintings I love.\n3. The café where we met is near the park.\n4. She has a cousin whose live in Paris.",
          { answer: "1. This is the town where I was born.\n2. That's the artist whose paintings I love.\n3. The café where we met is near the park.\n4. She has a cousin who lives in Paris." },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-03",
      title: "Предлог в относительном придаточном",
      summary: "Ставим предлог в конец придаточного (that … to) или перед which / whom: the festival that we went to = the festival to which we went.",
      blocks: [
        p(
          "В относительном придаточном предлог может стоять в конце (разговорный стиль) или перед which / whom (формальный стиль): This is the festival that we went to last year. = This is the festival to which we went last year.",
        ),
        table(
          ["Разговорный стиль", "Формальный стиль", "Пример"],
          [
            ["that / which … to", "to which", "This is the festival that we went to last year."],
            ["that / which … about", "about which", "The film that we talked about is on TV tonight."],
            ["who … with / about", "with / about whom", "The artist who I told you about is coming to our city."],
            ["that / which … in", "in which", "The hall in which the concert took place is new."],
          ],
        ),
        note(
          "В конце придаточного используем that / which / who: The music that I listen to is mostly rock. Не ставь в конце лишнее местоимение: This is the festival that we went to (не that we went to it). В формальном стиле после предлога о человеке — whom: the artist with whom she worked.",
        ),
        list([
          "This is the festival that we went to last year. — Это фестиваль, на который мы ездили в прошлом году.",
          "The music that I listen to is mostly rock. — Музыка, которую я слушаю, в основном рок.",
          "The artist who I told you about is coming to our city. — Художник, о котором я тебе рассказывал, приезжает в наш город.",
          "The hall in which the concert took place is new. — Зал, в котором проходил концерт, новый.",
        ]),
        quiz(
          [
            q("This is the festival ___ we went to last year.", ["which", "whose", "where", "who"], 0, "В конце придаточного предлог to, поэтому нужно which (или that): which we went to."),
            q("The song ___ we were talking about is on the radio now.", ["who", "which", "whose", "where"], 1, "О предмете (песне) — which: which we were talking about."),
            q("The hall in ___ the concert took place was full.", ["that", "which", "where", "whom"], 1, "После предлога in о предмете/месте говорим which: in which."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши в формальном стиле",
          "write",
          "~4 мин",
          "Поставь предлог перед which / whom.\n1. This is the festival that we went to last year. → ___\n2. The song which they listened to was very old. → ___\n3. The artist who I told you about is from Spain. → ___\n4. The theatre which she works in is in the city centre. → ___",
          { answer: "1. This is the festival to which we went last year.\n2. The song to which they listened was very old.\n3. The artist about whom I told you is from Spain.\n4. The theatre in which she works is in the city centre." },
        ),
        task(
          "speak-1",
          "Музыка, место и человек",
          "speak",
          "~2 мин",
          "Составь 3 предложения с предлогом в конце придаточного: the music I listen to, the place I go to, the person I talked to.",
          {
            audio: [
              "The music that I listen to is mostly pop.",
              "The gallery that we went to was fantastic.",
              "The singer who I told you about is coming to our city.",
            ],
          },
        ),
        task(
          "listen-1",
          "Запиши местоимение",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши относительное местоимение (which, that или who) из каждого.",
          {
            audio: [
              "The festival that we went to last year was amazing.",
              "The song which they were talking about is on the radio now.",
              "The artist who I told you about is coming to our city.",
            ],
            answer: "1. that\n2. which\n3. who",
          },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-04",
      title: "Праздники и традиции",
      summary: "Называем праздники и обычаи: public holiday, custom, celebration, parade, firework display, ceremony, carnival, costume, heritage.",
      blocks: [
        p(
          "Праздники и традиции — часть культуры любого народа. Чтобы говорить о них, нужны слова public holiday, custom, celebration, parade, firework display, ceremony, carnival, costume и heritage.",
        ),
        table(
          ["Понятие", "Перевод", "Пример"],
          [
            ["public holiday", "официальный выходной", "New Year's Day is a public holiday in many countries."],
            ["custom", "обычай", "In Britain it is a custom to have tea at five o'clock."],
            ["celebration", "празднование", "The celebration lasted all night with music and dancing."],
            ["parade", "парад, шествие", "Thousands of people watched the parade in the main street."],
            ["firework display", "фейерверк", "There is a big firework display in the park."],
            ["ceremony", "церемония", "The opening ceremony of the festival was shown on TV."],
            ["carnival", "карнавал", "The Rio carnival is famous for its music and costumes."],
            ["costume", "костюм", "The dancers wore bright traditional costumes."],
          ],
        ),
        note(
          "Не путай custom (обычай) и customs (таможня): It is a custom to… vs go through customs. Праздник отмечают: celebrate a holiday (без предлога). В отпуске — on holiday, в праздничный день — on a public holiday. Слово heritage — «наследие», неисчисляемое: cultural heritage.",
        ),
        list([
          "In Britain it is a custom to have tea at five o'clock.",
          "The Rio carnival is famous for its music and costumes.",
          "These old buildings are an important part of our cultural heritage.",
          "Last year my parents celebrated their tenth wedding anniversary.",
        ]),
        quiz(
          [
            q("In Britain it is a ___ to shake hands when you meet someone.", ["custom", "costume", "carnival", "ceremony"], 0, "Обычай — custom (costume — костюм)."),
            q("On Victory Day we watch a big ___ in the main square of the city.", ["parade", "costume", "heritage", "custom"], 0, "Парад, шествие по улице — parade."),
            q("The dancers wore beautiful traditional ___ made of bright cotton.", ["costumes", "customs", "ceremonies", "parades"], 0, "Костюмы — costumes; customs — обычаи или таможня."),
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
          "Вставь слова: parade, custom, carnival, costumes, public holiday, heritage.\n1. New Year's Day is a ___ in many countries.\n2. It is a ___ to give flowers to teachers on the first day of school.\n3. The Rio ___ is famous all over the world.\n4. Thousands of people watched the ___ in the main street.\n5. The dancers wore bright national ___ .\n6. These buildings are part of our cultural ___ .",
          { answer: "1. public holiday\n2. custom\n3. carnival\n4. parade\n5. costumes\n6. heritage" },
        ),
        task(
          "listen-1",
          "Описание праздника",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описание праздника. Ответь: 1) Когда он проходит? 2) Что делают люди? 3) Что надевают участники?",
          {
            audio: [
              "Every June our town celebrates a medieval festival. It takes place in the old castle. People watch a parade in colourful costumes and listen to folk music. In the evening there is a big firework display.",
            ],
            answer: "1. Каждый июнь.\n2. Смотрят парад, слушают народную музыку, вечером — фейерверк.\n3. Костюмы (costumes).",
          },
        ),
        task(
          "speak-1",
          "Праздники и обычаи моего региона",
          "speak",
          "~3 мин",
          "Назови 2–3 праздника, которые отмечают в России или в твоём регионе, скажи, как их отмечают, и опиши один обычай.",
          {
            audio: [
              "Maslenitsa is a traditional holiday at the end of winter.",
              "People eat pancakes and watch street performances.",
              "It is a custom to visit friends and exchange gifts.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-05",
      title: "Культурные события и места",
      summary: "Называем культурные события и места: exhibition, performance, concert hall, art gallery, theatre festival, museum of art.",
      blocks: [
        p(
          "Культурные события происходят в особых местах: концерты — в concert hall, выставки — в art gallery или museum of art, спектакли — в театре, а фестивали могут идти прямо на улицах.",
        ),
        table(
          ["Место", "Событие", "Пример"],
          [
            ["concert hall", "концерт, музыкальное выступление", "The city has a new concert hall with excellent sound."],
            ["art gallery", "выставка картин", "We spent the afternoon in the art gallery looking at paintings."],
            ["museum of art", "выставка, коллекция искусства", "The museum of art is holding an exhibition of modern art."],
            ["theatre", "спектакль, театральный фестиваль", "Our town hosts a theatre festival every summer."],
            ["street festival", "музыка и выступления на улицах", "The street festival closed the main road for two days."],
          ],
        ),
        note(
          "Выставка — an exhibition: an exhibition of / on paintings. Спектакль, выступление — a performance: a brilliant performance of 'Romeo and Juliet'. Событие проводят: hold / organise an exhibition or a festival. «Смотреть» спектакль — watch / see a performance, «посещать» выставку — visit an exhibition.",
        ),
        list([
          "The museum is holding an exhibition of old photographs.",
          "The performance starts at seven o'clock in the main hall.",
          "Our town hosts a theatre festival every summer.",
          "The street festival closed the main road for two days.",
        ]),
        quiz(
          [
            q("The museum is holding an ___ of modern art this month.", ["exhibition", "performance", "ceremony", "anniversary"], 0, "Выставка — an exhibition of modern art."),
            q("We watched a brilliant ___ of 'Romeo and Juliet' at the theatre.", ["exhibition", "performance", "gallery", "heritage"], 1, "Спектакль, выступление — a performance."),
            q("The concert ___ is famous for its wonderful sound.", ["gallery", "hall", "festival", "stage"], 1, "Концертный зал — a concert hall."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери место к событию",
          "write",
          "~2 мин",
          "Напиши, где это происходит:\n1. a concert of classical music — ___\n2. an exhibition of paintings — ___\n3. a performance of a play — ___\n4. a festival with folk music in the streets — ___",
          {
            answer: "1. a concert hall\n2. an art gallery / a museum of art\n3. a theatre\n4. a street festival",
          },
        ),
        task(
          "listen-1",
          "Анонс мероприятия",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай анонс. Ответь: 1) Куда приглашают людей? 2) Что будет на выставке? 3) Когда она открывается?",
          {
            audio: [
              "Attention, art lovers! This Saturday our art gallery opens a new exhibition of modern paintings by young artists. Come and see the paintings, meet the artists and enjoy live music in the garden. The gallery opens at ten o'clock.",
            ],
            answer: "1. В художественную галерею.\n2. Картины молодых художников.\n3. В субботу в 10 часов.",
          },
        ),
        task(
          "speak-1",
          "Куда ты ходил в музеи и театры?",
          "speak",
          "~3 мин",
          "Расскажи 4–5 предложениями, куда ты ходил в музей, театр, на выставку или концерт: с кем, что видел, что понравилось.",
          {
            audio: [
              "Last month I went to the theatre with my class.",
              "We watched a performance of a famous play.",
              "The actors were brilliant, and the music was wonderful.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-06",
      title: "Традиции и обычаи моей семьи",
      summary: "Рассказываем о семейных традициях: In our family it is a tradition to…, We always…, On New Year's Eve…",
      blocks: [
        p(
          "В каждой семье есть свои традиции. Чтобы рассказать о них, используем фразы In our family it is a tradition to…, We always…, At New Year we…, Every Sunday we… и Present Simple.",
        ),
        table(
          ["Традиция", "Полезные фразы", "Пример"],
          [
            ["Еда", "cook a special dish, bake a cake", "In our family it is a tradition to cook dumplings together."],
            ["Подарки", "exchange gifts, give presents", "We exchange gifts after dinner."],
            ["Визиты", "visit relatives, invite guests", "On New Year's Day we visit our grandparents."],
            ["Украшения", "decorate the house / the flat", "We decorate the flat with lights and paper snowflakes."],
            ["Игры и фото", "play board games, take a family photo", "In the evening we play board games and take a family photo."],
          ],
        ),
        note(
          "Конструкция «у нас принято…» — In our family it is a tradition to + инфинитив (не tradition is to cook). Предлоги времени: on New Year's Eve (в канун Нового года), on New Year's Day (1 января), at New Year (в новогодние праздники). Наречия частоты usually / always ставим перед глаголом.",
        ),
        list([
          "In our family it is a tradition to cook dumplings together on New Year's Eve.",
          "We always decorate the flat and cook a big dinner.",
          "On New Year's Day we visit our grandparents and exchange gifts.",
          "Every Sunday my mum bakes a special cake for the family.",
        ]),
        quiz(
          [
            q("In our family it is a tradition ___ dumplings together on New Year's Eve.", ["cook", "to cook", "cooking", "cooked"], 1, "После it is a tradition — инфинитив с to: to cook."),
            q("We usually visit our grandparents ___ New Year's Day.", ["in", "at", "on", "to"], 2, "С конкретным днём (New Year's Day) — предлог on."),
            q("My mum always ___ a special cake for the celebration.", ["bake", "bakes", "is baking", "baked"], 1, "Present Simple, my mum = she, поэтому bakes; always — привычка."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о традициях своей семьи",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о традициях своей семьи: что вы делаете на Новый год или другой праздник, кто что готовит, какие подарки дарите, куда ходите.",
          { answer: "Образец: In our family it is a tradition to decorate the flat on the last day of December. My mum always cooks a big dinner and bakes a special cake. We exchange gifts after dinner and then watch a firework display in the park. On New Year's Day we usually visit our grandparents. I love these family traditions because we spend time together." },
        ),
        task(
          "speak-1",
          "Моя любимая семейная традиция",
          "speak",
          "~2 мин",
          "Расскажи о своей любимой семейной традиции: когда она появилась, кто в ней участвует и почему она тебе нравится.",
          {
            audio: [
              "In our family it is a tradition to cook dumplings together on New Year's Eve.",
              "My grandmother always tells us stories about her childhood.",
              "I love this tradition because the whole family is together.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. In our family it is a tradition cook a big dinner.\n2. We exchange gifts in New Year's Day.\n3. My dad always bake a cake.\n4. On the evening we watch fireworks.",
          { answer: "1. In our family it is a tradition to cook a big dinner.\n2. We exchange gifts on New Year's Day.\n3. My dad always bakes a cake.\n4. In the evening we watch fireworks." },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-07",
      title: "Описываю праздник и то, как его отмечают",
      summary: "Говорим, когда и как отмечают праздник: is celebrated, takes place, people wear…, the streets are decorated with…, watch a firework display.",
      blocks: [
        p(
          "Рассказывая о празднике, мы говорим, когда он проходит, что делают люди и как украшают город. Здесь часто нужен страдательный залог: The festival is celebrated in spring. The streets are decorated with flags.",
        ),
        table(
          ["Что описываем", "Глагол", "Пример"],
          [
            ["Дата", "is celebrated / takes place", "The festival is celebrated in spring."],
            ["Традиции", "people wear / decorate / exchange", "People wear traditional clothes and exchange gifts."],
            ["Улицы и дома", "are decorated with", "The streets are decorated with bright flags and lights."],
            ["Еда", "families cook / bake", "Families cook special dishes for the holiday."],
            ["Вечер", "watch a firework display", "At night people watch a firework display."],
          ],
        ),
        note(
          "Страдательный залог Present Simple: is / are + третья форма глагола. The festival is celebrated (не is celebrate). Фестиваль проводится: The festival is held / takes place (не is taken place). Событие происходит: It takes place in February — активный залог.",
        ),
        list([
          "The festival is celebrated in spring and takes place in the old town.",
          "People wear traditional costumes and dance in the streets.",
          "The streets are decorated with bright flags and lights.",
          "At night people watch a big firework display near the river.",
        ]),
        quiz(
          [
            q("The festival ___ in spring and people wear traditional costumes.", ["celebrates", "is celebrated", "is celebrate", "celebrating"], 1, "Праздник отмечают — страдательный залог: is celebrated."),
            q("The carnival ___ place in February every year.", ["is taken", "takes", "take", "taking"], 1, "Устойчивое выражение take place в активном залоге: takes place."),
            q("The streets ___ with bright flags and lights.", ["decorate", "are decorated", "is decorated", "decorating"], 1, "Улицы украшают — are decorated (множественное число)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в Present Simple Passive",
          "write",
          "~3 мин",
          "Запиши предложения, используя is / are + третью форму глагола:\n1. The festival ___ (celebrate) in our town every summer.\n2. The streets ___ (decorate) with flags and lights.\n3. Traditional costumes ___ (wear) during the parade.\n4. The carnival ___ (hold) in February.\n5. A big firework display ___ (organise) on the last night.",
          {
            answer: "1. is celebrated\n2. are decorated\n3. are worn\n4. is held\n5. is organised",
          },
        ),
        task(
          "listen-1",
          "Фестиваль народной музыки",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описание праздника. Ответь: 1) Какой это праздник? 2) Когда он проходит? 3) Что делают люди на улицах?",
          {
            audio: [
              "Every spring our city celebrates a street festival of folk music. It takes place in the main square. Musicians from different countries play folk music, and dancers in traditional costumes perform in the streets. At the end of the festival there is a big firework display.",
            ],
            answer: "1. Уличный фестиваль народной музыки.\n2. Каждой весной.\n3. Музыканты играют народную музыку, танцоры в традиционных костюмах выступают на улицах.",
          },
        ),
        task(
          "speak-1",
          "Как отмечают мой любимый праздник",
          "speak",
          "~3 мин",
          "Опиши, как отмечают твой любимый праздник: 5–6 предложений. Используй is celebrated, is held / takes place, people wear, are decorated, watch a firework display.",
          {
            audio: [
              "New Year is celebrated on the thirty-first of December.",
              "People decorate their flats and streets with lights.",
              "Families cook a big dinner and exchange gifts.",
              "At midnight people watch a firework display.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-08",
      title: "Рассказываю о любимом празднике или традиции",
      summary: "Собираем рассказ из 6–7 предложений по плану: название и дата, подготовка, еда, традиции, особенный момент и почему нравится.",
      blocks: [
        p(
          "Рассказ о любимом празднике на 6–7 предложений строится по плану: как называется праздник и когда он проходит, как готовятся к нему, что делают люди, какая еда на столе, что особенно нравится тебе и почему.",
        ),
        list(
          [
            "1. Название и дата: My favourite holiday is New Year. It is celebrated on the thirty-first of December.",
            "2. Подготовка: Before the holiday we decorate the flat and buy gifts.",
            "3. Семья и еда: My mum cooks a big dinner and bakes a cake.",
            "4. Традиции: We exchange gifts and watch a firework display.",
            "5. Особенный момент: At midnight we make a wish.",
            "6. Почему нравится: I love New Year because the whole family is together.",
          ],
          true,
        ),
        table(
          ["Связка", "Что показывает", "Пример"],
          [
            ["First, …", "начало подготовки", "First, we decorate the flat."],
            ["Before the holiday, …", "что делают заранее", "Before the holiday we buy gifts."],
            ["During the celebration, …", "что происходит во время", "During the celebration we play games."],
            ["In the evening, …", "вечером", "In the evening we watch a firework display."],
            ["The best part is…", "что нравится больше всего", "The best part is the big family dinner."],
            ["That's why…", "вывод, причина", "That's why I love this holiday."],
          ],
        ),
        note(
          "Present Simple для традиций и привычных действий: We always decorate the flat. Названия праздников пишем с заглавной буквы и без артикля: New Year, Christmas, Victory Day. «В канун Нового года» — on New Year's Eve, «в новогоднюю ночь» — at midnight.",
        ),
        quiz(
          [
            q("My favourite holiday is ___. In my family we always decorate the flat and cook a big dinner.", ["New Year", "the New Year", "a New Year", "New Years"], 0, "Название праздника употребляем без артикля: New Year."),
            q("___ the evening we usually watch a firework display in the park.", ["On", "In", "At", "To"], 1, "Устойчивое выражение: in the evening."),
            q("The best part ___ the big family dinner.", ["is", "are", "be", "being"], 0, "Подлежащее the best part в единственном числе — is."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о любимом празднике",
          "write",
          "~5 мин",
          "Напиши рассказ о любимом празднике (6–7 предложений) по плану из урока. Используй Present Simple и не меньше трёх связок из таблицы.",
          { answer: "Образец: My favourite holiday is New Year. It is celebrated on the thirty-first of December. Before the holiday we decorate the flat and buy gifts for each other. My mum cooks a big dinner and bakes a special cake. During the celebration we exchange gifts and play board games. In the evening we go to the park and watch a firework display. The best part is the big family dinner, and that's why I love New Year so much." },
        ),
        task(
          "speak-1",
          "Расскажи о любимом празднике",
          "speak",
          "~3 мин",
          "Расскажи свой рассказ о любимом празднике вслух по плану, не подглядывая в текст.",
          {
            audio: ["My favourite holiday is…", "It is celebrated on…", "Before the holiday we…", "The best part is…"],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Расскажи этот рассказ через 1 день и через 3 дня, каждый раз проверяя Present Simple и предлоги времени.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-culture-celebrations-09",
      title: "Пишу приглашение на праздник или культурное событие",
      summary: "Пишем приглашение (5–6 предложений): обращение, событие и дата, время и место, что будет, просьба ответить и подпись.",
      blocks: [
        p(
          "Приглашение на праздник или культурное событие — это 5–6 предложений. В нём есть обращение, что за событие и когда оно будет, где оно пройдёт, что интересного ждёт гостей и просьба ответить.",
        ),
        list(
          [
            "1. Обращение: Dear friends! / Hi Anna,",
            "2. Событие и дата: We are having a party on Saturday. / There is a concert on the fifth of May.",
            "3. Время и место: It starts at six o'clock at my place.",
            "4. Что будет: We are going to play games, listen to music and eat cake.",
            "5. Просьба ответить: Please let me know if you can come.",
            "6. Подпись: Best wishes, Kate",
          ],
          true,
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            ["I invite you on my party.", "I invite you to my party."],
            ["The party starts in six o'clock.", "The party starts at six o'clock."],
            ["It is on Saturday, in my place.", "It is on Saturday, at my place."],
            ["I would like that you come.", "I would like you to come. / I hope you can come."],
          ],
        ),
        note(
          "Предлоги времени и места: at six o'clock, on Saturday, on the fifth of May, at my place, at the concert hall. Глагол invite требует to: invite someone to a party / to a concert. Вопрос-приглашение: Would you like to come…? Ответы: I'd love to! / I'm afraid I can't.",
        ),
        quiz(
          [
            q("We are having a party ___ Saturday at six o'clock.", ["in", "on", "at", "by"], 1, "С днём недели — on: on Saturday."),
            q("I'd like to invite you ___ my birthday party.", ["to", "on", "in", "at"], 0, "Пригласить куда-то — invite someone to a party."),
            q("The concert starts ___ seven o'clock, so don't be late.", ["in", "on", "at", "for"], 2, "Со временем — at: at seven o'clock."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши приглашение",
          "write",
          "~5 мин",
          "Напиши приглашение на праздник или культурное событие (5–6 предложений) по плану из урока.",
          { answer: "Образец: Dear friends! We are having a party on Saturday. It starts at six o'clock at my place. We are going to play games, listen to music and eat cake. Please let me know if you can come. Best wishes, Kate" },
        ),
        task(
          "speak-1",
          "Пригласи друга",
          "speak",
          "~3 мин",
          "Прочитай приглашение вслух, затем разыграй короткий диалог с другом: пригласи его и узнай, сможет ли он прийти.",
          {
            audio: [
              "We are having a party on Saturday at six o'clock.",
              "Would you like to come?",
              "I'd love to! Thank you for the invitation.",
              "I'm afraid I can't come. I'm busy on Saturday.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь приглашение с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи приглашение преподавателю. Проверьте вместе: предлоги времени on / at, глагол invite + to, вежливые фразы приглашения и подпись.",
        ),
      ],
    },
  ],
};
