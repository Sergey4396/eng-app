// Урок A2 · Тема «Самое-самое» (superlatives).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SUPERLATIVES_LESSON: CourseLesson = {
  slug: "superlatives",
  title: "Самое-самое",
  subtitle:
    "Учимся говорить о превосходной степени: the …-est и the most, исключения the best и the worst, предлоги in и of, one of the most…, вопросы и рассказ о любимом месте.",
  sections: [
    {
      itemId: "a2-superlatives-01",
      title: "Превосходная степень коротких прилагательных: the …-est",
      summary: "Образуем превосходную степень коротких прилагательных: tall → the tallest, cheap → the cheapest, big → the biggest.",
      blocks: [
        p(
          "Превосходная степень (superlative) показывает, что предмет — самый-самый среди всех. У коротких прилагательных она образуется с помощью артикля the и окончания -est: tall → the tallest. Артикль the обязателен.",
        ),
        table(
          ["Прилагательное", "Превосходная степень", "Пример"],
          [
            ["tall", "the tallest", "She is the tallest girl in our class."],
            ["cheap", "the cheapest", "This is the cheapest bag in the shop."],
            ["big", "the biggest", "Russia is the biggest country in the world."],
            ["long", "the longest", "The Volga is the longest river in Europe."],
            ["old", "the oldest", "My grandfather is the oldest person in our family."],
            ["young", "the youngest", "My sister is the youngest in her class."],
          ],
        ),
        note(
          "Правописание такое же, как у -er: big → the biggest (удвоение g), easy → the easiest (y → i), nice → the nicest (-e + st). Не забывай the: the tallest, а не tallest.",
        ),
        list([
          "This is the cheapest bag in the shop. — Это самая дешёвая сумка в магазине.",
          "She is the tallest girl in our class. — Она самая высокая девочка в нашем классе.",
          "My sister is the youngest in her class. — Моя сестра самая младшая в своём классе.",
        ]),
        quiz(
          [
            q("Превосходная степень от слова tall.", ["the tallest", "tallest", "the most tall", "the taller"], 0, "Короткое прилагательное: the + tallest."),
            q("Russia is ___ country in the world.", ["the biggest", "the most big", "biggest", "the bigger"], 0, "Big → the biggest (удвоение g) + the."),
            q(
              "Выбери правильное предложение о самой высокой девочке в классе.",
              [
                "She is the tallest girl in our class.",
                "She is tallest girl in our class.",
                "She is the most tall girl in our class.",
                "She is the taller girl in our class.",
              ],
              0,
              "Превосходная степень с the: the tallest.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй превосходную степень",
          "write",
          "~3 мин",
          "Напиши превосходную степень:\n1. tall → ___\n2. cheap → ___\n3. big → ___\n4. long → ___\n5. old → ___\n6. young → ___\n7. easy → ___\n8. nice → ___",
          {
            answer:
              "1. the tallest\n2. the cheapest\n3. the biggest\n4. the longest\n5. the oldest\n6. the youngest\n7. the easiest\n8. the nicest",
          },
        ),
        task(
          "speak-1",
          "Самое-самое в классе",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о самых-самых вещах или людях вокруг тебя: the tallest, the oldest, the cheapest.",
          {
            audio: ["She is the tallest girl in our class.", "This is the cheapest bag in the shop.", "My sister is the youngest in her class."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в превосходной степени",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. She is tallest girl in our class.\n2. Russia is the bigest country in the world.\n3. This is the most cheap bag in the shop.\n4. My sister is the most young in her class.",
          {
            answer:
              "1. She is the tallest girl in our class.\n2. Russia is the biggest country in the world.\n3. This is the cheapest bag in the shop.\n4. My sister is the youngest in her class.",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-02",
      title: "Длинные прилагательные: the most",
      summary: "Образуем превосходную степень длинных прилагательных: interesting → the most interesting, expensive → the most expensive.",
      blocks: [
        p(
          "У длинных прилагательных превосходная степень образуется с помощью the most: interesting → the most interesting. Само прилагательное не меняется и не получает -est.",
        ),
        table(
          ["Прилагательное", "Превосходная степень", "Пример"],
          [
            ["interesting", "the most interesting", "This is the most interesting book in our library."],
            ["expensive", "the most expensive", "It's the most expensive phone in the shop."],
            ["beautiful", "the most beautiful", "It's the most beautiful place in our town."],
            ["popular", "the most popular", "Football is the most popular sport in my country."],
            ["difficult", "the most difficult", "This is the most difficult question in the test."],
            ["comfortable", "the most comfortable", "This is the most comfortable chair in the house."],
          ],
        ),
        note(
          "Нельзя сказать the most tallest или the most bigger: the most — только для длинных прилагательных. Сравни: tall → the tallest, но interesting → the most interesting.",
        ),
        list([
          "This is the most interesting book in our library. — Это самая интересная книга в нашей библиотеке.",
          "It's the most expensive phone in the shop. — Это самый дорогой телефон в магазине.",
          "Football is the most popular sport in my country. — Футбол — самый популярный вид спорта в моей стране.",
        ]),
        quiz(
          [
            q("Превосходная степень от слова interesting.", ["the interestingest", "the most interesting", "the more interesting", "most interesting"], 1, "Длинное прилагательное → the most interesting."),
            q("It's ___ phone in the shop.", ["the most expensive", "the expensivest", "the more expensive", "most expensive"], 0, "Expensive → the most expensive + the."),
            q(
              "Выбери правильное предложение о самом популярном виде спорта.",
              [
                "Football is the most popular sport in my country.",
                "Football is the popularest sport in my country.",
                "Football is the more popular sport in my country.",
                "Football is most popular sport in my country.",
              ],
              0,
              "The most popular + существительное.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "The most или the …-est?",
          "write",
          "~2 мин",
          "Напиши превосходную степень:\n1. interesting → ___\n2. tall → ___\n3. expensive → ___\n4. big → ___\n5. beautiful → ___\n6. cheap → ___",
          {
            answer:
              "1. the most interesting\n2. the tallest\n3. the most expensive\n4. the biggest\n5. the most beautiful\n6. the cheapest",
          },
        ),
        task(
          "speak-1",
          "Самое-самое с the most",
          "speak",
          "~2 мин",
          "Скажи 3 предложения с the most: о книге, фильме, виде спорта или месте, которое ты знаешь.",
          {
            audio: ["This is the most interesting book in our library.", "It's the most expensive phone in the shop.", "Football is the most popular sport in my country."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с the most",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. This is the interestingest book in our library.\n2. It's most expensive phone in the shop.\n3. Football is the popularest sport in my country.\n4. This is the more beautiful place in our town.",
          {
            answer:
              "1. This is the most interesting book in our library.\n2. It's the most expensive phone in the shop.\n3. Football is the most popular sport in my country.\n4. This is the most beautiful place in our town.",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-03",
      title: "Исключения: the best, the worst, the farthest",
      summary: "Запоминаем особые формы: good → the best, bad → the worst, far → the farthest.",
      blocks: [
        p(
          "Как и в сравнительной степени, здесь есть исключения: good → the best, bad → the worst, far → the farthest (или the furthest). Их нельзя образовать с помощью -est или the most.",
        ),
        table(
          ["Прилагательное", "Превосходная степень", "Пример"],
          [
            ["good", "the best", "This is the best film of the year."],
            ["bad", "the worst", "It's the worst day of my life!"],
            ["far", "the farthest / the furthest", "This is the farthest station from the centre."],
            ["good", "the best", "She is one of my best friends."],
            ["bad", "the worst", "That was the worst weather of the summer."],
          ],
        ),
        note(
          "Не путай: better — лучше (сравнение двух), the best — лучший (самый среди всех). Worse — хуже, the worst — худший. Нельзя сказать the most good или the most bad.",
        ),
        list([
          "This is the best film of the year. — Это лучший фильм года.",
          "It's the worst day of my life! — Это худший день в моей жизни!",
          "This is the farthest station from the centre. — Это самая дальняя станция от центра.",
        ]),
        quiz(
          [
            q("Превосходная степень от слова good.", ["the best", "the goodest", "the most good", "the better"], 0, "Good → the best (исключение)."),
            q("It's ___ day of my life!", ["the worst", "the most bad", "the baddest", "the worse"], 0, "Bad → the worst (исключение)."),
            q(
              "Выбери правильное предложение о лучшем фильме года.",
              [
                "This is the best film of the year.",
                "This is the most good film of the year.",
                "This is the goodest film of the year.",
                "This is the better film of the year.",
              ],
              0,
              "Good → the best.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь the best, the worst или the farthest",
          "write",
          "~3 мин",
          "Заполни пропуски:\n1. This is ___ film of the year. (good)\n2. It's ___ day of my life! (bad)\n3. This is ___ station from the centre. (far)\n4. She is one of my ___ friends. (good)\n5. That was ___ weather of the summer. (bad)",
          { answer: "1. the best\n2. the worst\n3. the farthest (the furthest)\n4. the best\n5. the worst" },
        ),
        task(
          "speak-1",
          "Лучший и худший",
          "speak",
          "~2 мин",
          "Скажи 3 предложения: о лучшем фильме или дне, о худшем дне и о самом дальнем месте, которое ты знаешь.",
          {
            audio: ["This is the best film of the year.", "It's the worst day of my life!", "This is the farthest station from the centre."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в исключениях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. This is the most good film of the year.\n2. It's the baddest day of my life!\n3. This is the most far station from the centre.\n4. She is one of my best friend.",
          {
            answer:
              "1. This is the best film of the year.\n2. It's the worst day of my life!\n3. This is the farthest station from the centre.\n4. She is one of my best friends.",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-04",
      title: "Превосходная степень с in и of",
      summary: "Говорим, где или среди кого предмет самый-самый: Mount Everest is the highest mountain in the world. She is the tallest girl in our class.",
      blocks: [
        p(
          "После превосходной степени часто указывают место или группу: in the world, in my class, in our town, of the year, of my life. С in говорим о месте или группе людей, с of — о периоде времени или группе.",
        ),
        table(
          ["Предлог", "Когда", "Пример"],
          [
            ["in", "место, город, страна, мир", "Mount Everest is the highest mountain in the world."],
            ["in", "класс, семья, группа", "She is the tallest girl in our class."],
            ["of", "период времени", "This is the best film of the year."],
            ["of", "жизнь, лето, день", "It's the worst day of my life!"],
            ["of", "группа людей (часто с all)", "He is the tallest of all the boys."],
          ],
        ),
        note(
          "Запомни устойчивые сочетания: in the world (в мире), in my class (в моём классе), in our town (в нашем городе), of the year (года), of my life (в моей жизни).",
        ),
        list([
          "Mount Everest is the highest mountain in the world. — Эверест — самая высокая гора в мире.",
          "She is the tallest girl in our class. — Она самая высокая девочка в нашем классе.",
          "This is the best film of the year. — Это лучший фильм года.",
          "It's the worst day of my life! — Это худший день в моей жизни!",
        ]),
        quiz(
          [
            q("Mount Everest is the highest mountain ___ the world.", ["in", "of", "at", "on"], 0, "In the world — в мире."),
            q("She is the tallest girl ___ our class.", ["of", "in", "at", "on"], 1, "In our class — в нашем классе."),
            q("This is the best film ___ the year.", ["in", "of", "at", "on"], 1, "Of the year — года (период времени)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь in или of",
          "write",
          "~2 мин",
          "Заполни пропуски:\n1. Mount Everest is the highest mountain ___ the world.\n2. She is the tallest girl ___ our class.\n3. This is the best film ___ the year.\n4. It's the worst day ___ my life!\n5. It's the most beautiful place ___ our town.",
          { answer: "1. in\n2. in\n3. of\n4. of\n5. in" },
        ),
        task(
          "speak-1",
          "Самое-самое в мире и в классе",
          "speak",
          "~2 мин",
          "Скажи 4 предложения с превосходной степенью и предлогами in / of: о мире, классе, годе и своей жизни.",
          {
            audio: ["Mount Everest is the highest mountain in the world.", "She is the tallest girl in our class.", "This is the best film of the year."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с in и of",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Mount Everest is the highest mountain of the world.\n2. She is the tallest girl of our class.\n3. This is the best film in the year.\n4. It's the worst day in my life!",
          {
            answer:
              "1. Mount Everest is the highest mountain in the world.\n2. She is the tallest girl in our class.\n3. This is the best film of the year.\n4. It's the worst day of my life!",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-05",
      title: "«Один из самых…»: one of the…",
      summary: "Говорим «один из самых…»: It's one of the most beautiful cities in Europe. He is one of my best friends.",
      blocks: [
        p(
          "Чтобы сказать «один из самых…», используем one of the + превосходная степень + существительное во множественном числе: one of the most beautiful cities. Существительное обязательно ставим во множественное число!",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            ["one of the most + прилаг. + сущ. мн. ч.", "It's one of the most beautiful cities in Europe.", "Это один из самых красивых городов Европы."],
            ["one of the …-est + сущ. мн. ч.", "He is one of the tallest boys in our class.", "Он один из самых высоких мальчиков в нашем классе."],
            ["one of my best + сущ. мн. ч.", "She is one of my best friends.", "Она одна из моих лучших подруг."],
            ["one of the most + прилаг. + сущ. мн. ч.", "This is one of the most interesting books in our library.", "Это одна из самых интересных книг в нашей библиотеке."],
          ],
        ),
        note(
          "Главная ошибка — единственное число: one of the most beautiful city — неверно. Нужно cities: one of the most beautiful cities. После one of всегда множественное число.",
        ),
        list([
          "It's one of the most beautiful cities in Europe. — Это один из самых красивых городов Европы.",
          "He is one of my best friends. — Он один из моих лучших друзей.",
          "This is one of the most interesting books in our library. — Это одна из самых интересных книг в нашей библиотеке.",
        ]),
        quiz(
          [
            q("It's one of the most beautiful ___ in Europe.", ["city", "cities", "citys", "a city"], 1, "После one of — множественное число: cities."),
            q("He is one of my best ___.", ["friend", "friends", "a friend", "friends's"], 1, "One of my best friends — множественное число."),
            q(
              "Выбери правильное предложение с one of the most…",
              [
                "This is one of the most interesting books in our library.",
                "This is one of the most interesting book in our library.",
                "This is one of the interestingest books in our library.",
                "This is one of most interesting books in our library.",
              ],
              0,
              "One of the most interesting books — с the и множественным числом.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь предложения с one of the…",
          "write",
          "~3 мин",
          "Составь предложения:\n1. It / one of the most beautiful cities / Europe.\n2. He / one of my best friends.\n3. This / one of the most interesting books / our library.\n4. She / one of the tallest girls / our class.",
          {
            answer:
              "1. It's one of the most beautiful cities in Europe.\n2. He is one of my best friends.\n3. This is one of the most interesting books in our library.\n4. She is one of the tallest girls in our class.",
          },
        ),
        task(
          "speak-1",
          "Один из самых…",
          "speak",
          "~2 мин",
          "Скажи 3 предложения с one of the… о городе, книге или фильме и о своём друге.",
          {
            audio: ["It's one of the most beautiful cities in Europe.", "He is one of my best friends.", "This is one of the most interesting books in our library."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с one of the…",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. It's one of the most beautiful city in Europe.\n2. He is one of my best friend.\n3. This is one of the most interesting book in our library.\n4. She is one of the tallest girl in our class.",
          {
            answer:
              "1. It's one of the most beautiful cities in Europe.\n2. He is one of my best friends.\n3. This is one of the most interesting books in our library.\n4. She is one of the tallest girls in our class.",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-06",
      title: "Вопросы о самых-самых вещах",
      summary: "Спрашиваем и отвечаем: What's the longest river in Russia? — The Lena. Who is the best singer in your class?",
      blocks: [
        p(
          "Вопросы с превосходной степенью начинаются с What's…? (о вещах) или Who is…? (о людях). Порядок слов: вопросительное слово + be + превосходная степень + существительное + in…?",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            ["What's the longest river in Russia?", "The Lena.", "Какая самая длинная река в России? — Лена."],
            ["What's the highest mountain in the world?", "Mount Everest.", "Какая самая высокая гора в мире? — Эверест."],
            ["Who is the best singer in your class?", "Anna.", "Кто лучшая певица в твоём классе? — Анна."],
            ["What's the most popular sport in your country?", "Football.", "Какой самый популярный вид спорта в твоей стране? — Футбол."],
            ["What's the biggest city in Russia?", "Moscow.", "Какой самый большой город в России? — Москва."],
          ],
        ),
        note(
          "What's = What is. В ответе можно назвать только слово или коротко: The Lena. / Mount Everest. / Football. Вопрос Who is…? — о человеке.",
        ),
        list([
          "— What's the longest river in Russia? — The Lena.",
          "— Who is the best singer in your class? — Anna.",
          "— What's the most popular sport in your country? — Football.",
        ]),
        quiz(
          [
            q("___ is the longest river in Russia?", ["What", "Who", "Where", "How"], 0, "О вещи спрашиваем What's…? = What is…?"),
            q("___ is the best singer in your class?", ["What", "Who", "Where", "Which"], 1, "О человеке спрашиваем Who is…?"),
            q("— What's the highest mountain in the world? — ___", ["Mount Everest.", "The Lena.", "Football.", "Moscow."], 0, "Самая высокая гора в мире — Эверест."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Викторина «Самое-самое»",
          "speak",
          "~3 мин",
          "Задай 4 вопроса о самых-самых вещах и ответь на них: о реке, горе, виде спорта и человеке.",
          {
            audio: ["What's the longest river in Russia?", "What's the highest mountain in the world?", "Who is the best singer in your class?"],
          },
        ),
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы:\n1. What / the longest river / in Russia?\n2. What / the highest mountain / in the world?\n3. Who / the best singer / in your class?\n4. What / the most popular sport / in your country?",
          {
            answer:
              "1. What's the longest river in Russia?\n2. What's the highest mountain in the world?\n3. Who is the best singer in your class?\n4. What's the most popular sport in your country?",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. What the longest river in Russia?\n2. Who the best singer in your class?\n3. What's the most popular sport on your country?\n4. Who is the highest mountain in the world?",
          {
            answer:
              "1. What's the longest river in Russia?\n2. Who is the best singer in your class?\n3. What's the most popular sport in your country?\n4. What's the highest mountain in the world?",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-07",
      title: "Сравниваем места, книги, фильмы и спорт",
      summary: "Рассказываем о самых-самых местах, книгах, фильмах и видах спорта: Football is the most popular sport in my country. It's more exciting than chess.",
      blocks: [
        p(
          "В разговоре о местах, книгах, фильмах и спорте часто смешивают превосходную и сравнительную степень. Превосходная — «самый среди всех» (the most exciting), сравнительная — «более… чем» (more exciting than).",
        ),
        table(
          ["Тема", "Превосходная степень", "Сравнительная степень"],
          [
            ["Спорт", "Football is the most popular sport in my country.", "It's more exciting than chess."],
            ["Книги", "This is the best book of the year.", "It's more interesting than the film."],
            ["Фильмы", "It's the funniest film of the summer.", "It's funnier than the book."],
            ["Места", "It's the most beautiful place in our town.", "It's more beautiful than the park."],
            ["Еда", "Pizza is the most popular food in our class.", "Pizza is tastier than soup."],
          ],
        ),
        note(
          "Сравни: Football is the most popular sport. — Футбол самый популярный вид спорта (среди всех). Football is more popular than tennis. — Футбол популярнее тенниса (сравниваем два).",
        ),
        list([
          "Football is the most popular sport in my country. It's more exciting than chess. — Футбол — самый популярный вид спорта в моей стране. Он увлекательнее шахмат.",
          "This is the best book of the year. It's more interesting than the film. — Это лучшая книга года. Она интереснее фильма.",
          "It's the most beautiful place in our town. — Это самое красивое место в нашем городе.",
        ]),
        quiz(
          [
            q("Football is ___ sport in my country.", ["the most popular", "more popular", "popularer", "most popular"], 0, "Самый среди всех → the most popular."),
            q("It's ___ than chess.", ["more exciting", "the most exciting", "most exciting", "excitinger"], 0, "Сравнение двух → more exciting than."),
            q("This is ___ book of the year.", ["the best", "better", "the most good", "goodest"], 0, "Good → the best (превосходная степень)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Превосходная или сравнительная?",
          "write",
          "~3 мин",
          "Выбери правильную форму:\n1. Football is ___ (the most popular / more popular) sport in my country.\n2. It's ___ (more exciting / the most exciting) than chess.\n3. This is ___ (the best / better) book of the year.\n4. It's ___ (more interesting / the most interesting) than the film.\n5. It's ___ (the most beautiful / more beautiful) place in our town.",
          {
            answer:
              "1. the most popular\n2. more exciting\n3. the best\n4. more interesting\n5. the most beautiful",
          },
        ),
        task(
          "speak-1",
          "Мнение о спорте и фильмах",
          "speak",
          "~2 мин",
          "Скажи 4 предложения: 2 с превосходной степенью (the most…, the best…) и 2 со сравнительной (more… than).",
          {
            audio: ["Football is the most popular sport in my country.", "It's more exciting than chess.", "This is the best book of the year."],
          },
        ),
        task(
          "listen-1",
          "Послушай и выбери",
          "listen",
          "~2 мин",
          "Послушай предложения и скажи, где говорят о самом-самом (superlative), а где сравнивают два (comparative).",
          {
            audio: [
              "Football is the most popular sport in my country.",
              "It's more exciting than chess.",
              "This is the best book of the year.",
            ],
            answer: "1. superlative\n2. comparative\n3. superlative",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-08",
      title: "Описываю место, которое стоит посетить",
      summary: "Описываем любимое место: The park is the biggest place in our town. It's the best place for a walk.",
      blocks: [
        p(
          "Чтобы описать место, которое стоит посетить, используй превосходную степень: the biggest, the most beautiful, the best place for…, one of the most famous…. Добавь, почему это место особенное.",
        ),
        table(
          ["Что говорим", "Пример", "Перевод"],
          [
            ["Размер", "The park is the biggest place in our town.", "Парк — самое большое место в нашем городе."],
            ["Красота", "It's the most beautiful park in our region.", "Это самый красивый парк в нашем регионе."],
            ["Почему стоит посетить", "It's the best place for a walk.", "Это лучшее место для прогулки."],
            ["Известность", "It's one of the most famous parks in the country.", "Это один из самых известных парков страны."],
            ["Вывод", "You should visit it!", "Тебе стоит его посетить!"],
          ],
        ),
        note(
          "Полезные фразы: the best place for… (лучшее место для…), a good place to… (хорошее место, чтобы…), You should visit it! (Тебе стоит его посетить!).",
        ),
        list([
          "The park is the biggest place in our town. — Парк — самое большое место в нашем городе.",
          "It's the best place for a walk. — Это лучшее место для прогулки.",
          "It's one of the most famous parks in the country. — Это один из самых известных парков страны.",
          "You should visit it! — Тебе стоит его посетить!",
        ]),
        quiz(
          [
            q("The park is ___ place in our town.", ["the biggest", "the most big", "bigger", "biggest"], 0, "Big → the biggest + the."),
            q("It's the best place ___ a walk.", ["for", "to", "in", "of"], 0, "The best place for a walk — лучшее место для прогулки."),
            q(
              "Выбери правильное предложение о месте.",
              [
                "It's one of the most famous parks in the country.",
                "It's one of the most famous park in the country.",
                "It's the most famousest parks in the country.",
                "It's one of most famous parks in the country.",
              ],
              0,
              "One of the most famous parks — с the и множественным числом.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши место, которое стоит посетить",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о месте в твоём городе или стране, которое стоит посетить. Используй the biggest, the most beautiful, the best place for…, one of the most famous…",
          {
            answer:
              "Образец: The park is the biggest place in our town. It's the most beautiful park in our region. It's the best place for a walk. It's one of the most famous parks in the country. You should visit it!",
          },
        ),
        task(
          "speak-1",
          "Расскажи о любимом месте",
          "speak",
          "~2 мин",
          "Расскажи вслух о месте, которое стоит посетить: 4 предложения с превосходной степенью.",
          { audio: ["The park is the biggest place in our town.", "It's the best place for a walk.", "You should visit it!"] },
        ),
        task(
          "check-1",
          "Найди ошибки в описании места",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. The park is the most big place in our town.\n2. It's the best place to a walk.\n3. It's one of the most famous park in the country.\n4. You should to visit it!",
          {
            answer:
              "1. The park is the biggest place in our town.\n2. It's the best place for a walk.\n3. It's one of the most famous parks in the country.\n4. You should visit it!",
          },
        ),
      ],
    },
    {
      itemId: "a2-superlatives-09",
      title: "Пишу текст «Мой любимый город / вид спорта / фильм»",
      summary: "Собираем всё вместе: пишем короткий текст с превосходной и сравнительной степенью.",
      blocks: [
        p(
          "Короткий текст о любимом городе, виде спорта или фильме — это 5–6 предложений. Используй превосходную степень (the most exciting, the best, the most popular), сравнительную (faster than, more interesting than) и one of the most….",
        ),
        list(
          [
            "1) Назови тему: Basketball is my favourite sport.",
            "2) Скажи, почему это самое-самое: It's the most exciting game for me.",
            "3) Сравни с другим: It's faster than football.",
            "4) Добавь one of the most…: It's one of the most popular sports in the world.",
            "5) Закончи выводом: I think it's the best sport for young people.",
          ],
          true,
        ),
        table(
          ["Часть текста", "Пример", "Перевод"],
          [
            ["Тема", "Basketball is my favourite sport.", "Баскетбол — мой любимый вид спорта."],
            ["Превосходная степень", "It's the most exciting game for me.", "Для меня это самая увлекательная игра."],
            ["Сравнение", "It's faster than football.", "Он быстрее футбола."],
            ["One of the most…", "It's one of the most popular sports in the world.", "Это один из самых популярных видов спорта в мире."],
            ["Вывод", "I think it's the best sport for young people.", "Я думаю, это лучший спорт для молодых людей."],
          ],
        ),
        note(
          "Проверь себя: везде ли стоит the перед превосходной степенью? Нет ли ошибок вроде the most fastest или more better? Правильно ли образованы исключения the best, the worst?",
        ),
        quiz(
          [
            q(
              "Какое предложение из текста о любимом спорте написано без ошибки?",
              [
                "Basketball is the most exciting game for me.",
                "Basketball is the most excitingest game for me.",
                "Basketball is most exciting game for me.",
                "Basketball is more exciting game for me.",
              ],
              0,
              "The most exciting + существительное.",
            ),
            q("It's ___ than football.", ["faster", "the fastest", "fastest", "more fast"], 0, "Сравнение двух → faster than."),
            q("It's one of the most popular ___ in the world.", ["sports", "sport", "a sport", "sport's"], 0, "После one of — множественное число: sports."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о любимом городе, спорте или фильме",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о любимом городе, виде спорта или фильме. Используй превосходную степень, сравнительную степень и one of the most…. Затем проверь себя: везде ли стоит the, нет ли ошибок вроде the most fastest и правильно ли образованы исключения the best / the worst.",
          {
            answer:
              "Образец: Basketball is my favourite sport. It's the most exciting game for me. It's faster than football. It's one of the most popular sports in the world. I think it's the best sport for young people.",
          },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Обсудите: правильно ли образована превосходная степень, везде ли стоит the, нет ли ошибок в исключениях the best / the worst.",
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через день перескажи текст вслух по памяти. Через 3 дня напиши короткий текст о другом любимом городе, виде спорта или фильме.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
