// Урок B2.1 · Тема «Сложные относительные конструкции» (relative-advanced).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const RELATIVE_ADVANCED_LESSON: CourseLesson = {
  slug: "relative-advanced",
  title: "Сложные относительные конструкции",
  subtitle:
    "Расширяем работу с relative clauses: предлоги + which / whom, all of which и most of whom, whoever и whatever, придаточные в формальном тексте, сокращение до причастий и инфинитива, запятые в defining / non-defining.",
  sections: [
    {
      itemId: "b2a-relative-advanced-01",
      title: "Относительные местоимения с предлогами: in which, about which, to whom",
      summary: "Учимся ставить предлог перед which / whom в формальном стиле и сравнивать с разговорным вариантом с предлогом в конце.",
      blocks: [
        p(
          "В формальном письме и речи предлог часто стоит перед относительным местоимением: the topic about which we argued, the person to whom I spoke. В разговорном стиле предлог уходит в конец придаточного: the topic (which) we argued about, the person (who) I spoke to. Оба варианта правильны, но предлог + which / whom звучит книжнее и уместен в эссе, отчётах и официальных письмах.",
        ),
        table(
          ["Формальный вариант", "Разговорный вариант", "Примечание"],
          [
            { cells: ["the topic about which we argued", "the topic we argued about", "о вещах — which"], audio: ["the topic about which we argued"] },
            { cells: ["the person to whom I spoke", "the person I spoke to", "о людях — whom (не who после предлога)"], audio: ["the person to whom I spoke"] },
            { cells: ["the house in which they lived", "the house they lived in", "in which = where (формально)"], audio: ["the house in which they lived"] },
            { cells: ["the day on which we met", "the day we met", "on which = when"], audio: ["the day on which we met"] },
            { cells: ["the rate at which the ice is melting", "the rate the ice is melting at", "at which после rate / speed"], audio: ["the rate at which the ice is melting"] },
            { cells: ["the colleague with whom I share an office", "the colleague I share an office with", "with whom — только о людях"], audio: ["the colleague with whom I share an office"] },
          ],
        ),
        note(
          "После предлога о человеке используем только whom: the person to whom I spoke (не to who). О вещах — только which: the book about which I told you. Если предлог относится к фразовому глаголу (talk about, look after, depend on), в формальном варианте он всё равно ставится перед which / whom: the problem which we talked about → the problem about which we talked. В разговорной речи предлог остаётся в конце, и местоимение можно опустить.",
        ),
        list([
          "The topic about which we argued was not important.",
          "The person to whom I spoke was very helpful.",
          "The house in which they lived has been demolished.",
          "The day on which we met was cold and rainy.",
          "The rate at which the ice is melting worries scientists.",
        ]),
        quiz(
          [
            q("The person ___ I spoke was very helpful.", ["to whom", "to who", "whom to", "which to"], 0, "После предлога о человеке — только whom: to whom."),
            q("Выбери формальный вариант предложения «Дом, в котором они жили, снесли».", ["The house in which they lived has been demolished.", "The house which they lived has been demolished.", "The house in that they lived has been demolished.", "The house in that they lived in has been demolished."], 0, "Формально: in which; разговорно: the house they lived in."),
            q("The rate ___ the ice is melting worries scientists.", ["at which", "which at", "at that", "in which"], 0, "Устойчивое сочетание: the rate at which… — скорость, с которой…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши в формальном стиле",
          "write",
          "~3 мин",
          "Перепиши предложения в формальном стиле, поставив предлог перед which / whom:\n1. The topic we argued about was not important.\n2. The person I spoke to was very helpful.\n3. The house they lived in has been demolished.\n4. The day we met on was cold and rainy.\n5. The colleague I share an office with is from Canada.",
          {
            answer:
              "1. The topic about which we argued was not important.\n2. The person to whom I spoke was very helpful.\n3. The house in which they lived has been demolished.\n4. The day on which we met was cold and rainy.\n5. The colleague with whom I share an office is from Canada.",
          },
        ),
        task(
          "speak-1",
          "Формально и разговорно",
          "speak",
          "~2 мин",
          "Прочитай вслух обе версии предложений: сначала формальную, потом разговорную. Почувствуй разницу стиля.",
          {
            audio: [
              "The person to whom I spoke was very helpful. The person I spoke to was very helpful.",
              "The house in which they lived has been demolished. The house they lived in has been demolished.",
              "The colleague with whom I share an office is from Canada. The colleague I share an office with is from Canada.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с предлогами",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. The person to who I spoke was very helpful.\n2. The topic about that we argued was not important.\n3. The house in who they lived has been demolished.\n4. The day which on we met was cold and rainy.\n5. The colleague with whom I share an office is from Canada.",
          {
            answer:
              "1. The person to whom I spoke was very helpful.\n2. The topic about which we argued was not important.\n3. The house in which they lived has been demolished.\n4. The day on which we met was cold and rainy.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-02",
      title: "All of which, most of whom, none of which",
      summary: "Учимся присоединять количественные конструкции: all / most / both / neither / some / many / none + of which (о вещах) или of whom (о людях).",
      blocks: [
        p(
          "Когда мы хотим добавить к существительному количественную характеристику — «все из которых», «большинство из которых», «ни один из которых», — используем конструкции all / most / both / neither / some / many / none + of which (о вещах) или + of whom (о людях). I have three sisters, all of whom live abroad. We visited two museums, neither of which was interesting.",
        ),
        table(
          ["О людях (of whom)", "О вещах (of which)", "Пример"],
          [
            { cells: ["all of whom", "all of which", "I have three sisters, all of whom live abroad. / He gave several reasons, all of which sounded convincing."], audio: ["I have three sisters, all of whom live abroad."] },
            { cells: ["most of whom", "most of which", "She has many friends, most of whom live abroad."], audio: ["She has many friends, most of whom live abroad."] },
            { cells: ["both of whom", "both of which", "I met two brothers, both of whom are doctors. / We visited two museums, both of which were fascinating."], audio: ["We visited two museums, both of which were fascinating."] },
            { cells: ["neither of whom", "neither of which", "Two people applied, neither of whom had experience. / We tried two restaurants, neither of which was good."], audio: ["We tried two restaurants, neither of which was good."] },
            { cells: ["many of whom", "many of which", "The hall was full of students, many of whom had come from abroad."], audio: ["The hall was full of students, many of whom had come from abroad."] },
            { cells: ["none of whom", "none of which", "She invited three experts, none of whom could solve the problem. / He made several promises, none of which he kept."], audio: ["She invited three experts, none of whom could solve the problem."] },
            { cells: ["some of whom", "some of which", "The box contained old letters, some of which were unread."], audio: ["The box contained old letters, some of which were unread."] },
          ],
        ),
        note(
          "Правило простое: говорим о людях → of whom, о вещах и понятиях → of which. Эти конструкции всегда относятся к существительному перед запятой и выделяются запятыми (это non-defining придаточные). Не путай: all of them live abroad (самостоятельное предложение после точки или с and) и all of whom live abroad (придаточное после запятой, без and). После neither of which глагол обычно стоит в единственном числе: neither of which was good.",
        ),
        list([
          "I have three sisters, all of whom live abroad.",
          "We visited two museums, neither of which was interesting.",
          "The hall was full of students, many of whom had come from abroad.",
          "He made several promises, none of which he kept.",
          "She showed me her photos, some of which were taken in Rome.",
        ]),
        quiz(
          [
            q("I have three sisters, all of ___ live abroad.", ["whom", "which", "who", "them"], 0, "О людях после запятой — all of whom (не them: это придаточное)."),
            q("We visited two museums, neither of ___ was interesting.", ["which", "whom", "them", "what"], 0, "О вещах — neither of which."),
            q("The hall was full of students, many of ___ had come from abroad.", ["whom", "which", "them", "who"], 0, "О людях — many of whom."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни of whom / of which",
          "write",
          "~3 мин",
          "Вставь which или whom и запиши предложения целиком:\n1. I have three sisters, all of ___ live abroad.\n2. We tried two restaurants, neither of ___ was good.\n3. The hall was full of students, many of ___ had come from abroad.\n4. He made several promises, none of ___ he kept.\n5. The box contained old letters, some of ___ were unread.",
          {
            answer:
              "1. whom\n2. which\n3. whom\n4. which\n5. which\nПолные предложения: 1. I have three sisters, all of whom live abroad. 2. We tried two restaurants, neither of which was good. 3. The hall was full of students, many of whom had come from abroad. 4. He made several promises, none of which he kept. 5. The box contained old letters, some of which were unread.",
          },
        ),
        task(
          "speak-1",
          "Опиши людей и вещи вокруг себя",
          "speak",
          "~2 мин",
          "Расскажи вслух 5 предложений с конструкциями all / most / both / some / none + of whom / of which. Например: My family has four members, all of whom live in the same city.",
          {
            audio: [
              "My family has four members, all of whom live in the same city.",
              "I have several apps on my phone, most of which I never use.",
              "My class has twenty students, some of whom are from other countries.",
              "I made two cups of coffee, neither of which I finished.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с of whom / of which",
          "check",
          "~2 мин",
          "В трёх предложениях есть ошибки, а два — верные. Найди ошибки, исправь их и укажи верные предложения:\n1. I have three sisters, all of them live abroad.\n2. We visited two museums, neither of whom was interesting.\n3. She invited three experts, none of which could solve the problem.\n4. The hall was full of students, many of whom had come from abroad.\n5. He made several promises, none of which he kept.",
          {
            answer:
              "1. I have three sisters, all of whom live abroad.\n2. We visited two museums, neither of which was interesting.\n3. She invited three experts, none of whom could solve the problem.\n4. Верно.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-03",
      title: "Whatever, whoever, whichever, wherever, whenever",
      summary: "Осваиваем относительные местоимения и наречия с -ever: кто бы ни, что бы ни, какой бы ни, где бы ни, когда бы ни.",
      blocks: [
        p(
          "Слова whoever, whatever, whichever, wherever и whenever соединяют в себе относительное значение и идею «бы ни», «любой»: Whoever finishes first can go home. Take whichever book you like. Whatever you decide, I will support you. Они очень полезны в речи, потому что делают фразу гибкой и выразительной.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["whoever", "кто бы ни; тот, кто", "Whoever finishes first can go home."], audio: ["Whoever finishes first can go home."] },
            { cells: ["whatever", "что бы ни; всё, что", "Whatever you decide, I will support you."], audio: ["Whatever you decide, I will support you."] },
            { cells: ["whichever", "какой бы ни; любой из", "Take whichever book you like."], audio: ["Take whichever book you like."] },
            { cells: ["wherever", "где бы ни; куда бы ни", "Wherever you go, remember to send us a postcard."], audio: ["Wherever you go, remember to send us a postcard."] },
            { cells: ["whenever", "когда бы ни; всякий раз, когда", "You can call me whenever you need advice."], audio: ["You can call me whenever you need advice."] },
            { cells: ["however", "как бы ни", "However hard I tried, I couldn't open the door."], audio: ["However hard I tried, I couldn't open the door."] },
          ],
        ),
        note(
          "Обрати внимание: whoever / whatever / whichever сами выполняют роль подлежащего, поэтому в придаточном не нужен вспомогательный do: Whoever finishes first… (не Whoever does finish first). Сравни: whatever + существительное (whatever time you like — любое время) и whatever отдельно (Whatever you decide…). However = «как бы ни» и стоит перед прилагательным или наречием: However tired I was, I kept working.",
        ),
        list([
          "Whoever finishes first can go home.",
          "Take whichever book you like.",
          "Whatever you decide, I will support you.",
          "Wherever you go, remember to send us a postcard.",
          "You can call me whenever you need advice.",
          "However hard he tried, he couldn't solve the problem.",
        ]),
        quiz(
          [
            q("___ finishes first can go home.", ["Whoever", "Who ever", "Whomever", "Who"], 0, "Whoever = тот, кто; подлежащее, без do."),
            q("Take ___ book you like.", ["whichever", "whoever", "whenever", "however"], 0, "О выборе из книг — whichever."),
            q("___ you go, remember to send us a postcard.", ["Wherever", "Whenever", "Whatever", "Whichever"], 0, "О месте — wherever."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи предложения с -ever",
          "write",
          "~3 мин",
          "Закончи предложения словами whoever, whatever, whichever, wherever, whenever, however:\n1. ___ finishes first can go home.\n2. Take ___ book you like.\n3. ___ you decide, I will support you.\n4. You can call me ___ you need advice.\n5. ___ hard he tried, he couldn't solve the problem.",
          {
            answer:
              "1. Whoever\n2. whichever\n3. Whatever\n4. whenever\n5. However",
          },
        ),
        task(
          "speak-1",
          "Дай свободу выбора",
          "speak",
          "~2 мин",
          "Скажи вслух 5 фраз с whoever / whatever / whichever / wherever / whenever — например, советуя другу, что делать в выходные.",
          {
            audio: [
              "Wherever you go this weekend, take an umbrella.",
              "You can come whenever you like.",
              "Take whichever bike you prefer.",
              "Whatever you choose, I'm sure you'll enjoy it.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с -ever",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Whoever does finish first can go home.\n2. Whatever you will decide, I will support you.\n3. However hard he tried, he couldn't open the door.\n4. Take whatever book you like — there are only two on the table.\n5. Whenever you go, remember to send us a postcard.",
          {
            answer:
              "1. Whoever finishes first can go home.\n2. Whatever you decide, I will support you.\n3. Верно.\n4. Take whichever book you like — there are only two on the table.\n5. Wherever you go, remember to send us a postcard.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-04",
      title: "Relative clauses для определения и уточнения в формальном тексте",
      summary: "Учимся использовать придаточные определительные в эссе, отчётах и новостях: уточнение, связность, формальный стиль.",
      blocks: [
        p(
          "В формальном тексте relative clauses делают изложение точным и связным: они определяют понятия, уточняют факты и добавляют комментарий. The report, which was published yesterday, caused a lot of discussion. В эссе и отчётах особенно полезны неограничительные придаточные с which, которые комментируют всё предложение: He passed the exam, which surprised everyone.",
        ),
        table(
          ["Задача в тексте", "Модель", "Пример"],
          [
            { cells: ["определить понятие", "which / who / that без запятых", "Students who cheat in exams will be punished."], audio: ["Students who cheat in exams will be punished."] },
            { cells: ["уточнить факт в скобках", ", which / who … ,", "The report, which was published yesterday, caused a lot of discussion."], audio: ["The report, which was published yesterday, caused a lot of discussion."] },
            { cells: ["прокомментировать всё предложение", ", which…", "He passed the exam, which surprised everyone."], audio: ["He passed the exam, which surprised everyone."] },
            { cells: ["добавить причину или следствие", ", which…", "The company closed the factory, which left hundreds of people without work."], audio: ["The company closed the factory, which left hundreds of people without work."] },
            { cells: ["связать части абзаца", ", most of which / some of whom…", "The survey involved 200 people, most of whom were students."], audio: ["The survey involved 200 people, most of whom were students."] },
            { cells: ["сослаться на источник", "according to + существительное", "According to the report, which was published yesterday, the situation is improving."], audio: ["According to the report, which was published yesterday, the situation is improving."] },
          ],
        ),
        note(
          "В формальном стиле избегай that в non-defining придаточных: The report, that was published yesterday, … ✗ → The report, which was published yesterday, … ✓. Нельзя опускать which / who в non-defining придаточных: The report, was published yesterday, … ✗. И помни о запятых: они меняют смысл, поэтому каждый раз проверяй, определяет ли придаточное существительное или только комментирует его.",
        ),
        list([
          "The report, which was published yesterday, caused a lot of discussion.",
          "The new law, which came into force in May, affects all drivers.",
          "The company, which employs over 2,000 people, is moving to a new office.",
          "He passed the exam, which surprised everyone.",
          "The survey involved 200 people, most of whom were students.",
        ]),
        quiz(
          [
            q("The report, ___ was published yesterday, caused a lot of discussion.", ["which", "that", "what", "who"], 0, "В non-defining придаточном с запятыми — только which (не that)."),
            q("Какое предложение о новом законе оформлено по правилам формального стиля (non-defining)?", ["The new law, which came into force in May, affects all drivers.", "The new law, that came into force in May, affects all drivers.", "The new law, came into force in May, affects all drivers.", "The new law which came into force in May, affects all drivers."], 0, "Non-defining придаточное выделяется запятыми с двух сторон, that не используется."),
            q("He passed the exam, ___ surprised everyone.", ["which", "that", "what", "who"], 0, "Комментарий ко всему предложению — , which…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Добавь комментарий к предложению",
          "write",
          "~3 мин",
          "Соедини два предложения в одно с помощью , which…:\n1. The report was published yesterday. It caused a lot of discussion.\n2. He passed the exam. It surprised everyone.\n3. The company closed the factory. It left hundreds of people without work.\n4. The new law came into force in May. It affects all drivers.\n5. She forgot her passport. It made her miss the flight.",
          {
            answer:
              "1. The report, which was published yesterday, caused a lot of discussion.\n2. He passed the exam, which surprised everyone.\n3. The company closed the factory, which left hundreds of people without work.\n4. The new law, which came into force in May, affects all drivers.\n5. She forgot her passport, which made her miss the flight.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о школьном проекте",
          "speak",
          "~2 мин",
          "Придумай вслух 4–5 формальных предложений с relative clauses о школьном проекте или новости: The survey, which was conducted last month, …; Most of the students, who….",
          {
            audio: [
              "The survey, which was conducted last month, involved 200 students.",
              "The project, which started in September, has already helped many people.",
              "Most of the students, who took part in the survey, supported the idea.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в формальном тексте",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. The report, that was published yesterday, caused a lot of discussion.\n2. The new law, which came into force in May affects all drivers.\n3. He passed the exam, that surprised everyone.\n4. The survey involved 200 people, most of whom were students.\n5. The company which employs over 2,000 people, is moving to a new office.",
          {
            answer:
              "1. The report, which was published yesterday, caused a lot of discussion.\n2. The new law, which came into force in May, affects all drivers.\n3. He passed the exam, which surprised everyone.\n4. Верно.\n5. The company, which employs over 2,000 people, is moving to a new office.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-05",
      title: "Сокращаем relative clauses до причастных оборотов и инфинитива",
      summary: "Учимся сокращать придаточные определительные: the people waiting outside, the book written by him, the first woman to win the prize.",
      blocks: [
        p(
          "Определительные придаточные можно сократить тремя способами. 1) Активный залог → -ing: The people who were waiting outside → The people waiting outside. 2) Пассив → V3: The book which was written by him → The book written by him. 3) После слов the first, the last, the only, the best и превосходной степени → to-инфинитив: She was the first woman to win the prize.",
        ),
        table(
          ["Полное придаточное", "Сокращённая форма", "Правило"],
          [
            { cells: ["The people who were waiting outside", "The people waiting outside", "who + be + -ing → -ing"], audio: ["The people waiting outside"] },
            { cells: ["The girl who is sitting next to me", "The girl sitting next to me", "who + is + -ing → -ing"], audio: ["The girl sitting next to me"] },
            { cells: ["The book which was written by him", "The book written by him", "which + be + V3 → V3"], audio: ["The book written by him"] },
            { cells: ["The students who were chosen for the project", "The students chosen for the project", "who + were + V3 → V3"], audio: ["The students chosen for the project"] },
            { cells: ["She was the first woman who won the prize.", "She was the first woman to win the prize.", "the first + сущ. + to do"], audio: ["She was the first woman to win the prize."] },
            { cells: ["He is the only person who knows the truth.", "He is the only person to know the truth.", "the only + сущ. + to do"], audio: ["He is the only person to know the truth."] },
            { cells: ["I have three letters that I must write.", "I have three letters to write.", "кол-во + сущ. + to do"], audio: ["I have three letters to write."] },
          ],
        ),
        note(
          "Сокращать можно только активные придаточные с -ing или пассивные с V3. Если в придаточном есть модальный глагол или will, сокращение до причастия невозможно: the book which you must read → the book you must read (местоимение можно опустить, но не the book must reading). Инфинитив возможен после the first / the last / the only / the best / превосходной степени и после количественных слов: the first person to arrive, the best film to see, nothing to do.",
        ),
        list([
          "The people waiting outside were getting impatient.",
          "The book written by him became a bestseller.",
          "She was the first woman to win the prize.",
          "He was the only person to notice the mistake.",
          "I have three letters to write.",
          "The students chosen for the project will start next week.",
        ]),
        quiz(
          [
            q("The people ___ outside were getting impatient.", ["waiting", "waited", "who waiting", "to waiting"], 0, "The people who were waiting → the people waiting."),
            q("She was the first woman ___ the prize.", ["to win", "winning", "won", "who win"], 0, "После the first — to-инфинитив: the first woman to win."),
            q("I have three letters ___ tonight.", ["to write", "writing", "written", "write"], 0, "После существительного с числом (three letters) и глагола have используется инфинитив: three letters to write."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сократи придаточные",
          "write",
          "~3 мин",
          "Сократи придаточные определительные до причастного оборота или инфинитива:\n1. The people who were waiting outside got impatient.\n2. The book which was written by him became a bestseller.\n3. She was the first woman who won the prize.\n4. He was the only person who noticed the mistake.\n5. The students who were chosen for the project will start next week.\n6. I have three letters that I must write.",
          {
            answer:
              "1. The people waiting outside got impatient.\n2. The book written by him became a bestseller.\n3. She was the first woman to win the prize.\n4. He was the only person to notice the mistake.\n5. The students chosen for the project will start next week.\n6. I have three letters to write.",
          },
        ),
        task(
          "speak-1",
          "«Первый, кто…»",
          "speak",
          "~2 мин",
          "Расскажи вслух 5 фактов о себе или известных людях, используя the first / the only / the best + существительное + to-инфинитив: I was the first person in my family to go to university…",
          {
            audio: [
              "I was the first person in my family to go to university.",
              "She was the first woman to win the prize.",
              "He is the only person to know the truth.",
              "It was the best film to come out this year.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в сокращении",
          "check",
          "~2 мин",
          "В трёх предложениях есть ошибки, а два — верные. Найди ошибки, исправь их и укажи верные предложения:\n1. The people waited outside were getting impatient.\n2. She was the first woman winning the prize.\n3. The students choosing for the project will start next week.\n4. He was the only person to notice the mistake.\n5. I have three letters to write.",
          {
            answer:
              "1. The people waiting outside were getting impatient.\n2. She was the first woman to win the prize.\n3. The students chosen for the project will start next week.\n4. Верно.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-06",
      title: "Defining и non-defining relative clauses в сложных случаях",
      summary: "Разбираем, как запятые меняют смысл, когда that / who можно опустить и почему which нельзя заменить на that в non-defining.",
      blocks: [
        p(
          "Defining (restrictive) придаточное сужает значение существительного и не выделяется запятыми: My brother who lives in London is a doctor. (у меня несколько братьев, речь о том, который живёт в Лондоне). Non-defining (non-restrictive) придаточное даёт дополнительную информацию и выделяется запятыми: My brother, who lives in London, is a doctor. (брат один). Запятая здесь меняет смысл — это одна из самых тонких тем уровня B2.",
        ),
        table(
          ["Сравнение", "Defining (restrictive)", "Non-defining (non-restrictive)"],
          [
            { cells: ["Смысл", "сужает значение: какой именно?", "добавляет информацию: и кстати, …"], audio: ["Defining (restrictive)", "Non-defining (non-restrictive)"] },
            { cells: ["Запятые", "нет", "обязательны с двух сторон"] },
            { cells: ["that", "можно: The book that I bought…", "нельзя: The book, that I bought ✗ → which"] },
            { cells: ["Опустить местоимение", "можно, если это дополнение: The book I bought…", "нельзя: The book, I bought ✗"] },
            { cells: ["Пример", "My brother who lives in London is a doctor.", "My brother, who lives in London, is a doctor."], audio: ["My brother who lives in London is a doctor.", "My brother, who lives in London, is a doctor."] },
            { cells: ["Ещё пример", "Students who study hard pass the exam.", "My best friend, who studies hard, passed the exam."], audio: ["Students who study hard pass the exam.", "My best friend, who studies hard, passed the exam."] },
          ],
        ),
        note(
          "Правила: 1) в defining придаточном используем who / that о людях, which / that о вещах; 2) в non-defining — только who / which, без that; 3) местоимение-дополнение в defining придаточном можно опустить (the book I bought), в non-defining — нельзя; 4) запятые ставятся с двух сторон, если придаточное стоит в середине: My brother, who lives in London, is a doctor. Если придаточное в конце — одна запятая: I met my brother, who lives in London.",
        ),
        list([
          "My brother who lives in London is a doctor. (у меня несколько братьев)",
          "My brother, who lives in London, is a doctor. (брат один)",
          "Students who study hard usually pass the exam.",
          "My best friend, who studies hard, passed the exam.",
          "The book that I bought yesterday was expensive. → The book I bought yesterday was expensive.",
          "The book, which I bought yesterday, was expensive. (не The book, that I bought…)",
        ]),
        quiz(
          [
            q("My brother, ___ lives in London, is a doctor.", ["who", "that", "which", "whom"], 0, "Non-defining придаточное о человеке: только who, с запятыми."),
            q("My sister ___ lives in Paris is a designer. (у меня две сестры)", ["who", "who, ", ", who", ", who,"], 0, "Defining придаточное сужает значение (какая именно сестра) — без запятых."),
            q("Какое предложение означает, что у меня один брат?", ["My brother, who lives in London, is a doctor.", "My brother who lives in London is a doctor.", "My brother that lives in London is a doctor.", "My brother lives in London is a doctor."], 0, "Запятые делают придаточное non-defining — это дополнительная информация, значит, брат один."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь запятые и объясни смысл",
          "write",
          "~3 мин",
          "Поставь запятые там, где нужно, и объясни по-русски разницу в смысле:\n1. My brother who lives in London is a doctor. (у меня два брата)\n2. My brother who lives in London is a doctor. (брат один)\n3. The students who passed the exam were happy.\n4. My mum who is a teacher helped me with my homework.\n5. The book that I bought yesterday was expensive.",
          {
            answer:
              "1. Без запятых: My brother who lives in London is a doctor. — у меня несколько братьев, речь о том, который живёт в Лондоне.\n2. С запятыми: My brother, who lives in London, is a doctor. — брат один, а жизнь в Лондоне — дополнительная информация.\n3. Без запятых: The students who passed the exam were happy. — речь только о тех, кто сдал.\n4. My mum, who is a teacher, helped me with my homework. — мама одна, запятые обязательны.\n5. The book that I bought yesterday was expensive. — запятые не нужны: придаточное определяет, какая именно книга; that можно заменить на which или опустить.",
          },
        ),
        task(
          "speak-1",
          "Сравни два смысла",
          "speak",
          "~2 мин",
          "Прочитай вслух пары предложений с запятыми и без, делая паузу на запятых, и объясни разницу по-русски.",
          {
            audio: [
              "My brother who lives in London is a doctor.",
              "My brother, who lives in London, is a doctor.",
              "Students who study hard pass the exam.",
              "My best friend, who studies hard, passed the exam.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с запятыми и that",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. My brother, that lives in London, is a doctor.\n2. My sister who, lives in Paris, is a designer.\n3. The book, I bought yesterday, was expensive.\n4. The report, that was published yesterday, caused a lot of discussion.\n5. My best friend, who studies hard, passed the exam.",
          {
            answer:
              "1. My brother, who lives in London, is a doctor.\n2. My sister, who lives in Paris, is a designer.\n3. The book, which I bought yesterday, was expensive.\n4. The report, which was published yesterday, caused a lot of discussion.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-07",
      title: "Соединяем короткие предложения в одно с помощью относительных конструкций",
      summary: "Учимся объединять пары предложений с помощью who, which, whose, where, предлога + which / whom и of whom / of which.",
      blocks: [
        p(
          "Умение соединить два коротких предложения в одно — ключевой навык для письменной речи. Алгоритм: 1) найди во втором предложении слово, которое повторяет или поясняет существительное из первого; 2) замени его на who / which / whose / where / предлог + which; 3) поставь придаточное сразу после этого существительного; 4) реши, нужно ли выделять его запятыми (если информация дополнительная — да).",
        ),
        table(
          ["Два предложения", "Одно с relative clause", "Что использовали"],
          [
            { cells: ["I met a girl. Her father is a famous artist.", "I met a girl whose father is a famous artist.", "whose (притяжательное)"], audio: ["I met a girl whose father is a famous artist."] },
            { cells: ["He works in a hospital. It is one of the best in the country.", "He works in a hospital, which is one of the best in the country.", "which + запятая (комментарий)"], audio: ["He works in a hospital, which is one of the best in the country."] },
            { cells: ["The woman was very helpful. I spoke to her.", "The woman to whom I spoke was very helpful.", "предлог + whom"], audio: ["The woman to whom I spoke was very helpful."] },
            { cells: ["We stayed in a hotel. It was near the beach.", "The hotel where we stayed was near the beach.", "where"], audio: ["The hotel where we stayed was near the beach."] },
            { cells: ["He has three sons. All of them work in medicine.", "He has three sons, all of whom work in medicine.", "all of whom"], audio: ["He has three sons, all of whom work in medicine."] },
            { cells: ["She showed me two paintings. Neither of them was for sale.", "She showed me two paintings, neither of which was for sale.", "neither of which"], audio: ["She showed me two paintings, neither of which was for sale."] },
          ],
        ),
        note(
          "Частые ошибки при соединении: 1) повторяют местоимение: I met a girl whose her father is an artist ✗ → whose father…; 2) ставят придаточное не к тому существительному; 3) путают whose (чей) и who's (= who is); 4) забывают запятую перед which, когда придаточное комментирует всё предложение: He was late, which annoyed the teacher. В разговорной речи whose можно заменить на of whom / of which, но это звучит формальнее: a girl the father of whom is an artist.",
        ),
        list([
          "I met a girl whose father is a famous artist.",
          "He works in a hospital, which is one of the best in the country.",
          "The woman to whom I spoke was very helpful.",
          "The hotel where we stayed was near the beach.",
          "He has three sons, all of whom work in medicine.",
          "She showed me two paintings, neither of which was for sale.",
        ]),
        quiz(
          [
            q("I met a girl ___ father is a famous artist.", ["whose", "who's", "who", "her"], 0, "Притяжательное относительное: whose father (не whose her father)."),
            q("He has three sons, all of ___ work in medicine.", ["whom", "which", "them", "who"], 0, "О людях — all of whom."),
            q("We stayed in a small hotel ___ was near the beach.", ["which", "where", "who", "whose"], 0, "В придаточном не хватает подлежащего (was near…) → which, а не where."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения",
          "write",
          "~4 мин",
          "Соедини каждую пару предложений в одно с помощью относительной конструкции:\n1. I met a girl. Her father is a famous artist.\n2. He works in a hospital. It is one of the best in the country.\n3. The woman was very helpful. I spoke to her.\n4. We stayed in a hotel. It was near the beach.\n5. He has three sons. All of them work in medicine.\n6. She showed me two paintings. Neither of them was for sale.",
          {
            answer:
              "1. I met a girl whose father is a famous artist.\n2. He works in a hospital, which is one of the best in the country.\n3. The woman to whom I spoke was very helpful. / The woman I spoke to was very helpful.\n4. The hotel where we stayed was near the beach.\n5. He has three sons, all of whom work in medicine.\n6. She showed me two paintings, neither of which was for sale.",
          },
        ),
        task(
          "speak-1",
          "Опиши человека, место и вещь",
          "speak",
          "~3 мин",
          "Опиши вслух по три предложения о человеке, месте и вещи, используя relative clauses: whose, where, which, предлог + which.",
          {
            audio: [
              "I have a friend whose mother is a doctor.",
              "The café where we met is near the station.",
              "The film, which we watched last night, was amazing.",
              "The book about which we talked is on the shelf.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в соединённых предложениях",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. I met a girl whose her father is a famous artist.\n2. He works in a hospital, that is one of the best in the country.\n3. The woman to who I spoke was very helpful.\n4. We stayed in a hotel which near the beach.\n5. She showed me two paintings, neither of which was for sale.",
          {
            answer:
              "1. I met a girl whose father is a famous artist.\n2. He works in a hospital, which is one of the best in the country.\n3. The woman to whom I spoke was very helpful.\n4. We stayed in a hotel which was near the beach. / We stayed in a hotel near the beach.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-08",
      title: "Описываем человека, место или вещь сложными относительными конструкциями (5–6 предложений)",
      summary: "Собираем сложные относительные конструкции в связное описание: предлоги, all of which / most of whom, whose, where, -ever.",
      blocks: [
        p(
          "Сложные относительные конструкции делают описание точным и живым: вместо цепочки коротких «Это… Он… Там…» мы получаем плавный текст. The place where I grew up is a small town, most of which is surrounded by forest. Обрати внимание на запятые, предлоги и связки между предложениями.",
        ),
        list(
          [
            "1) Назови объект и дай общее определение: The place where I grew up is a small town…",
            "2) Добавь уточнение или комментарий (, which / , who): … which is situated on the banks of a small river.",
            "3) Используй количественную конструкцию (most of which / some of whom): …, most of which is surrounded by forest.",
            "4) Выдели деталь через whose / предлог + which: The house in which my grandparents lived still stands there.",
            "5) Вырази отношение: It is a place to which I return every summer.",
            "6) Сделай вывод: It is the kind of place which you never forget.",
          ],
          true,
        ),
        table(
          ["Приём", "Пример", "Перевод"],
          [
            { cells: ["where", "The place where I grew up is a small town.", "Место, где я вырос, — маленький городок."], audio: ["The place where I grew up is a small town."] },
            { cells: ["most of which", "…, most of which is surrounded by forest.", "…, большая часть которого окружена лесом."], audio: ["The place where I grew up is a small town, most of which is surrounded by forest."] },
            { cells: [", which", "It has a market, which is famous for its cheese.", "Там есть рынок, знаменитый своим сыром."], audio: ["It has a market, which is famous for its cheese."] },
            { cells: ["whose", "I know a girl whose family has lived there for centuries.", "Я знаю девушку, чья семья живёт там веками."], audio: ["I know a girl whose family has lived there for centuries."] },
            { cells: ["in which / where", "The house in which my grandparents lived still stands.", "Дом, в котором жили мои бабушка и дедушка, всё ещё стоит."], audio: ["The house in which my grandparents lived still stands."] },
            { cells: ["the kind of… which", "It is the kind of place which you never forget.", "Это место, которое никогда не забудешь."], audio: ["It is the kind of place which you never forget."] },
          ],
        ),
        note(
          "Проверь себя: 1) после where не нужен предлог (the town where I grew up, не the town where I grew up in ✗); 2) после most / some / all / none о вещах — of which, о людях — of whom; 3) whose + существительное без артикля: whose family, а не whose the family; 4) не забывай запятые перед , which / most of which и закрывай придаточное запятой, если оно стоит в середине предложения.",
        ),
        quiz(
          [
            q("The place ___ I grew up is a small town.", ["where", "which", "in where", "that"], 0, "Место — where (= in which), без лишнего предлога."),
            q("…, most of ___ is surrounded by forest.", ["which", "whom", "them", "what"], 0, "О месте (вещь) — most of which."),
            q("Какое предложение правильно описывает место, которое никогда не забудешь?", ["It is the kind of place which you never forget.", "It is the kind of place what you never forget.", "It is the kind of place which you never forget it.", "It is the kind of place where you never forget it."], 0, "The kind of place which you never forget: which — дополнение, лишнее it не нужно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши любимое место",
          "write",
          "~4 мин",
          "Опиши 5–6 предложениями любимое место (город, район, парк), используя where, whose, , which, most of which / some of which и the kind of place which….",
          {
            answer:
              "Образец: The place where I grew up is a small town, most of which is surrounded by forest. It has a market, which is famous for its cheese. I know a girl whose family has lived there for centuries. The house in which my grandparents lived still stands near the river. It is a place to which I return every summer. It is the kind of place which you never forget.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о месте без подглядывания",
          "speak",
          "~3 мин",
          "Расскажи свой текст о любимом месте вслух, не подглядывая в тетрадь. Следи за паузами на запятых и за тем, чтобы каждое придаточное шло сразу после своего существительного.",
          {
            audio: [
              "The place where I grew up is a small town, most of which is surrounded by forest.",
              "It has a market, which is famous for its cheese.",
              "The house in which my grandparents lived still stands near the river.",
              "It is the kind of place which you never forget.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. The place where I grew up in is a small town.\n2. …, most of whom is surrounded by forest.\n3. I know a girl whose the family has lived there for centuries.\n4. It is the kind of place which you never forget.\n5. The house in that my grandparents lived still stands.",
          {
            answer:
              "1. The place where I grew up is a small town.\n2. …, most of which is surrounded by forest.\n3. I know a girl whose family has lived there for centuries.\n4. Верно.\n5. The house in which my grandparents lived still stands.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-relative-advanced-09",
      title: "Пишем короткий текст о любимом месте или книге (5–6 предложений)",
      summary: "Собираем всё вместе: пишем мини-текст о книге или месте с относительными придаточными всех типов.",
      blocks: [
        p(
          "Финальный шаг — написать связный текст о любимом месте или книге. The book that changed my life is «The Little Prince», which I read when I was ten. Хороший текст сочетает разные типы придаточных: defining (что именно), non-defining (комментарий), whose, предлог + which и количественные конструкции. Объём — 5–6 предложений.",
        ),
        list(
          [
            "1) Назови книгу или место и определи его: The book that changed my life is… / A place I would recommend to everyone is…",
            "2) Добавь non-defining комментарий: …, which I read when I was ten.",
            "3) Уточни детали через whose / where / in which: It is a story whose main character is a little prince…",
            "4) Расширь через most of which / some of whom / none of which: It contains several lessons, most of which are still relevant today.",
            "5) Вырази своё отношение: It is a book to which I return again and again.",
            "6) Вывод: It is the kind of book that stays with you forever.",
          ],
          true,
        ),
        table(
          ["Тип конструкции", "Пример", "Функция"],
          [
            { cells: ["defining + that", "The book that changed my life is The Little Prince.", "называет книгу"], audio: ["The book that changed my life is The Little Prince."] },
            { cells: [", which", "…, which I read when I was ten.", "комментарий"], audio: ["The book that changed my life is The Little Prince, which I read when I was ten."] },
            { cells: ["whose", "It tells the story of a pilot whose plane crashes in the desert.", "притяжательность"], audio: ["It tells the story of a pilot whose plane crashes in the desert."] },
            { cells: ["where / in which", "The place where the story takes place is the Sahara.", "место"], audio: ["The place where the story takes place is the Sahara."] },
            { cells: ["most of which", "It contains several lessons, most of which are still relevant today.", "количество"], audio: ["It contains several lessons, most of which are still relevant today."] },
            { cells: ["the kind of… that", "It is the kind of book that stays with you forever.", "обобщение"], audio: ["It is the kind of book that stays with you forever."] },
          ],
        ),
        note(
          "Редакторская проверка текста: 1) каждое придаточное стоит сразу после существительного, к которому относится; 2) defining — без запятых, non-defining — с запятыми с двух сторон; 3) в non-defining нет that; 4) предлог стоит либо перед which / whom, либо в конце придаточного, но не в двух местах сразу; 5) нет лишних местоимений (the book which I read it ✗).",
        ),
        quiz(
          [
            q("The book ___ changed my life is «The Little Prince».", ["that", "what", "whose", "where"], 0, "Defining придаточное с подлежащим: the book that changed my life."),
            q("«The Little Prince», ___ I read when I was ten, is my favourite book.", ["which", "that", "what", "where"], 0, "Non-defining придаточное с запятыми — только which."),
            q("Какое предложение правильно говорит о книге, которая остаётся с тобой навсегда?", ["It is the kind of book that stays with you forever.", "It is the kind of book what stays with you forever.", "It is the kind of book that it stays with you forever.", "It is the kind of book whose stays with you forever."], 0, "The kind of book that stays… — that = подлежащее, лишнее it не нужно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о книге или месте",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о любимой книге или месте. Используй минимум 4 разные конструкции: defining с that, non-defining с , which, whose, where / in which, most of which или most of whom.",
          {
            answer:
              "Образец: The book that changed my life is «The Little Prince», which I read when I was ten. It tells the story of a pilot whose plane crashes in the desert. The place where the story takes place is the Sahara. The book contains several lessons, most of which are still relevant today. It is a book to which I return again and again. It is the kind of book that stays with you forever.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о любимой книге",
          "speak",
          "~3 мин",
          "Расскажи получившийся текст о книге или месте вслух, не подглядывая. Постарайся сделать паузы на запятых и выделить голосом главные определения.",
          {
            audio: [
              "The book that changed my life is «The Little Prince», which I read when I was ten.",
              "It tells the story of a pilot whose plane crashes in the desert.",
              "The book contains several lessons, most of which are still relevant today.",
              "It is the kind of book that stays with you forever.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 7 дней",
          "repeat",
          "~4 мин за подход",
          "Через 1 день перескажи свой текст по памяти, используя хотя бы три относительные конструкции. Через 7 дней напиши новый короткий текст (5–6 предложений) о другом месте или книге с предлогом + which, whose и most of which / most of whom.",
          { repeat: "2 подхода: через 1 и 7 дней." },
        ),
      ],
    },
  ],
};
