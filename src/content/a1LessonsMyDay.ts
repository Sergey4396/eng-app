// Урок A1 · Тема «Мой день» (my-day).
// 10 разделов — по одному на каждый пункт чек-листа a1-my-day-01…10.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const MY_DAY_LESSON: CourseLesson = {
  slug: "my-day",
  title: "Мой день",
  subtitle:
    "Учимся говорить о распорядке дня: время на часах, ежедневные действия, Present Simple с he / she / it, вопросы и отрицания с do / does, наречия частотности и их место в предложении, предлоги времени at / in / on и рассказ «Мой день».",
  sections: [
    {
      itemId: "a1-my-day-01",
      title: "Время на часах: o'clock, half past, quarter past, quarter to",
      summary: "Учимся называть время: It's seven o'clock. It's half past eight. It's quarter to nine.",
      blocks: [
        p(
          "Время по-английски называют с помощью o'clock, half past, quarter past и quarter to. Вопрос о времени: What time is it? — It's …",
        ),
        table(
          ["Время", "По-английски", "Пример"],
          [
            ["7:00", "seven o'clock", "It's seven o'clock."],
            ["7:30", "half past seven", "It's half past seven."],
            ["7:15", "quarter past seven", "It's quarter past seven."],
            ["6:45", "quarter to seven", "It's quarter to seven."],
          ],
        ),
        note(
          "Half past seven — это 7:30 (половина восьмого). Quarter to seven — это 6:45 (без четверти семь), то есть за четверть до семи. O'clock используем только с ровным часом: seven o'clock.",
        ),
        list([
          "It's seven o'clock.",
          "It's half past eight.",
          "It's quarter past nine.",
          "It's quarter to ten.",
          "— What time is it? — It's quarter past five.",
        ]),
        quiz(
          [
            q("Как сказать 8:30?", [ "It's half past eight.", "It's half past nine.", "It's quarter to eight.", "It's eight o'clock.", ], 0, "Half past eight — половина девятого, то есть 8:30."),
            q("It's quarter to nine. Это:", ["9:15", "8:45", "9:45", "9:00"], 1, "Quarter to nine — без четверти девять, то есть 8:45."),
            q("Выбери правильное предложение о времени.", [ "It's seven o'clock.", "It's seven o'clock thirty.", "It's o'clock seven.", "It's seven hours.", ], 0, "O'clock стоит после числа и только с ровным часом: It's seven o'clock."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Назови время",
          "speak",
          "~2 мин",
          "Послушай и повтори время, затем назови вслух время на своих часах и на будильнике.",
          {
            audio: ["It's seven o'clock.", "It's half past eight.", "It's quarter past nine.", "It's quarter to ten."],
          },
        ),
        task(
          "write-1",
          "Напиши время словами",
          "write",
          "~3 мин",
          "Напиши, который час:\n1. 7:00\n2. 8:30\n3. 9:15\n4. 10:45\n5. 6:30",
          {
            answer:
              "1. It's seven o'clock.\n2. It's half past eight.\n3. It's quarter past nine.\n4. It's quarter to eleven.\n5. It's half past six.",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-02",
      title: "Распорядок дня: глаголы и фразы",
      summary: "Называем ежедневные действия: get up, have breakfast, go to school, do homework, go to bed.",
      blocks: [
        p(
          "Многие ежедневные действия по-английски называют целой фразой: get up, have breakfast, go to school, do homework, go to bed. Внутри фразы слова лучше запоминать вместе.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["get up", "вставать с постели", "I get up at seven."],
            ["have breakfast", "завтракать", "I have breakfast at seven thirty."],
            ["go to school", "ходить в школу", "I go to school at eight."],
            ["do homework", "делать домашнюю работу", "I do my homework after school."],
            ["go to bed", "ложиться спать", "I go to bed at ten."],
            ["brush teeth", "чистить зубы", "I brush my teeth in the morning."],
          ],
        ),
        note(
          "Wake up — «просыпаться», а get up — «вставать с постели». После get up не нужен предлог: I get up at seven. Homework пишется слитно и сочетается с do: do my homework (не make).",
        ),
        list([
          "I get up at seven.",
          "I brush my teeth and get dressed.",
          "I have breakfast at seven thirty.",
          "I go to school at eight.",
          "After school I do my homework.",
          "I go to bed at ten.",
        ]),
        quiz(
          [
            q("«Завтракать» по-английски:", ["have breakfast", "get breakfast", "do breakfast", "go breakfast"], 0, "Завтракать — have breakfast."),
            q("I ___ my homework after school.", ["make", "do", "go", "have"], 1, "«Делать домашнюю работу» — do homework."),
            q("I ___ to bed at ten.", ["get", "do", "go", "have"], 2, "«Ложиться спать» — go to bed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~2 мин",
          "Допиши фразы:\n1. I get ___ at seven.\n2. I have ___ at seven thirty.\n3. I go to ___ at eight.\n4. I do my ___ after school.\n5. I go to ___ at ten.",
          {
            answer:
              "1. up\n2. breakfast\n3. school\n4. homework\n5. bed",
          },
        ),
        task(
          "speak-1",
          "Перечисли свой день по порядку",
          "speak",
          "~3 мин",
          "Послушай образец и расскажи вслух, что ты делаешь утром, днём и вечером. Назови 6 действий по порядку.",
          {
            audio: ["I get up at seven.", "I brush my teeth and get dressed.", "I have breakfast.", "I go to school at eight.", "After school I do my homework.", "I go to bed at ten."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-03",
      title: "Present Simple: окончания -s / -es с he, she, it",
      summary: "С he, she, it к глаголу добавляем -s или -es: He gets up at seven. She watches TV. It starts at nine.",
      blocks: [
        p(
          "В Present Simple глагол меняется только с he, she, it. К нему добавляется окончание -s или -es. С I, you, we, they глагол остаётся в начальной форме: I get up — he gets up.",
        ),
        table(
          ["Начальная форма", "С he / she / it", "Пример"],
          [
            ["get up", "gets up", "He gets up at seven."],
            ["watch", "watches", "She watches TV."],
            ["go", "goes", "He goes to school at eight."],
            ["have", "has", "My sister has breakfast at eight."],
            ["do", "does", "He does his homework after school."],
            ["study", "studies", "She studies English."],
            ["start", "starts", "It starts at nine."],
          ],
        ),
        note(
          "Когда добавляем -es: после -o, -ch, -sh, -x, -ss: goes, watches, washes, finishes. Если слово заканчивается на согласную + y, y меняется на -ies: study → studies. Глагол have — особый: he has.",
        ),
        list([
          "He gets up at seven.",
          "She watches TV in the evening.",
          "It starts at nine.",
          "My mum works in a bank.",
          "My dad goes to work at eight.",
        ]),
        quiz(
          [
            q("He ___ up at seven.", ["get", "gets", "getes", "getting"], 1, "He → gets up."),
            q("She ___ TV in the evening.", ["watch", "watchs", "watches", "watching"], 2, "После -ch добавляем -es: watches."),
            q("My sister ___ breakfast at eight.", ["have", "has", "haves", "having"], 1, "Have с he / she / it → has."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь глагол в правильную форму",
          "write",
          "~3 мин",
          "Раскрой скобки:\n1. He (get) up at seven.\n2. She (watch) TV.\n3. He (go) to school.\n4. My mum (have) breakfast.\n5. My brother (study) Maths.\n6. The lesson (start) at nine.",
          {
            answer:
              "1. gets up\n2. watches\n3. goes\n4. has\n5. studies\n6. starts",
          },
        ),
        task(
          "speak-1",
          "Расскажи о дне мамы или брата",
          "speak",
          "~2 мин",
          "Послушай образец и расскажи вслух, что делает утром твоя мама или брат. Помни об окончании -s / -es.",
          {
            audio: ["He gets up at seven.", "She has breakfast at eight.", "He goes to school at eight thirty.", "She watches TV in the evening."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-04",
      title: "Отрицания и вопросы: do / does",
      summary: "Строим отрицания и вопросы в Present Simple: I don't go… Does she like tea? — Yes, she does.",
      blocks: [
        p(
          "Чтобы построить отрицание или вопрос в Present Simple, нужен помощник do или does. Does — для he, she, it, do — для остальных. В вопросе помощник встаёт перед подлежащим: Do you…? Does she…?",
        ),
        table(
          ["Тип предложения", "Пример", "Перевод"],
          [
            ["Утверждение", "I go to school.", "Я хожу в школу."],
            ["Отрицание", "I don't go to school on Sunday.", "Я не хожу в школу в воскресенье."],
            ["Отрицание с he", "He doesn't get up early.", "Он не встаёт рано."],
            ["Вопрос", "Does she like tea?", "Она любит чай?"],
            ["Короткий ответ", "Yes, she does. / No, she doesn't.", "Да, любит. / Нет, не любит."],
          ],
        ),
        note(
          "Главное правило: после don't / doesn't и в вопросе с does глагол теряет окончание -s. Правильно: Does she like tea? She doesn't like tea. Неправильно: Does she likes tea?",
        ),
        list([
          "I don't go to school on Sunday.",
          "My dad doesn't watch TV in the morning.",
          "Does she like tea? — Yes, she does.",
          "Do they play football? — No, they don't.",
          "He doesn't get up at seven. He gets up at nine.",
        ]),
        quiz(
          [
            q("She ___ like coffee.", ["don't", "doesn't", "isn't", "not"], 1, "She → doesn't: She doesn't like coffee."),
            q("___ you go to school on Saturday?", ["Does", "Do", "Are", "Is"], 1, "You → do: Do you go…?"),
            q("— Does he play football? — Yes, he ___.", ["does", "do", "is", "plays"], 0, "Короткий ответ повторяет помощника does: Yes, he does."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай предложения отрицательными и вопросительными",
          "write",
          "~4 мин",
          "Напиши отрицание и вопрос:\n1. He likes tea.\n2. She gets up at seven.\n3. They go to school on Sunday.",
          {
            answer:
              "1. He doesn't like tea. Does he like tea?\n2. She doesn't get up at seven. Does she get up at seven?\n3. They don't go to school on Sunday. Do they go to school on Sunday?",
          },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She don't like tea.\n2. Does he likes fish?\n3. I doesn't go to school on Sunday.\n4. Do she get up at seven?\n5. He doesn't gets up early.",
          {
            answer:
              "1. She doesn't like tea.\n2. Does he like fish?\n3. I don't go to school on Sunday.\n4. Does she get up at seven?\n5. He doesn't get up early.",
          },
        ),
        task(
          "speak-1",
          "Спроси друга о его дне",
          "speak",
          "~2 мин",
          "Послушай вопросы и задай их вслух другу или родственнику. Затем ответь на них сам(а).",
          {
            audio: ["Do you like tea?", "Do you get up at seven?", "Does your mum watch TV in the morning?", "Does your friend play football?"],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-05",
      title: "Наречия частотности: always, usually, often, sometimes, never",
      summary: "Говорим, как часто происходит действие: I usually get up at seven. He never eats fish.",
      blocks: [
        p(
          "Наречия частотности показывают, как часто происходит действие. Они отвечают на вопрос «как часто?» и обычно стоят перед смысловым глаголом.",
        ),
        table(
          ["Наречие", "Перевод", "Как часто", "Пример"],
          [
            ["always", "всегда", "100%", "I always brush my teeth in the morning."],
            ["usually", "обычно", "часто", "I usually get up at seven."],
            ["often", "часто", "довольно часто", "We often play football."],
            ["sometimes", "иногда", "иногда", "He sometimes watches TV."],
            ["never", "никогда", "0%", "My dad never eats fish."],
          ],
        ),
        note(
          "Never уже содержит отрицание: He never eats fish. Нельзя сказать «He doesn't never eat fish». С he / she / it наречие не мешает окончанию -s: He always gets up at seven, she usually watches TV.",
        ),
        list([
          "I always brush my teeth in the morning.",
          "I usually get up at seven.",
          "We often play football after school.",
          "My sister sometimes watches TV in the evening.",
          "He never eats fish.",
        ]),
        quiz(
          [
            q("I ___ brush my teeth in the morning. (100%)", ["never", "always", "sometimes", "usually"], 1, "100% — always, «всегда»."),
            q("«Он никогда не ест рыбу» — выбери правильное предложение.", [ "He doesn't never eat fish.", "He never eats fish.", "He never eat fish.", "He not never eats fish.", ], 1, "Never уже отрицание, глагол с he получает -s: He never eats fish."),
            q("«Обычно» по-английски:", ["always", "sometimes", "usually", "often"], 2, "Usually — «обычно»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь наречие частотности",
          "write",
          "~2 мин",
          "Напиши наречие по-английски:\n1. всегда — ___\n2. никогда — ___\n3. обычно — ___\n4. иногда — ___\n5. часто — ___",
          {
            answer:
              "1. always\n2. never\n3. usually\n4. sometimes\n5. often",
          },
        ),
        task(
          "speak-1",
          "Расскажи, как часто ты это делаешь",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 5 предложений о своих привычках с always, usually, often, sometimes, never.",
          {
            audio: ["I always brush my teeth in the morning.", "I usually get up at seven.", "I often play football.", "I sometimes watch TV in the evening.", "I never eat fish."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-06",
      title: "Предлоги времени: at, in, on",
      summary: "Правильно ставим предлоги: at seven o'clock, in the morning, on Monday, at night.",
      blocks: [
        p(
          "В английском разные предлоги времени: at — со временем на часах, in — с частями дня, on — с днями недели. Запомни: at seven o'clock, in the morning, on Monday, at night.",
        ),
        table(
          ["Предлог", "С чем используем", "Примеры"],
          [
            ["at", "время на часах, ночь, выходные", "at seven o'clock, at half past six, at night, at the weekend"],
            ["in", "части дня", "in the morning, in the afternoon, in the evening"],
            ["on", "дни недели", "on Monday, on Sunday, on weekdays"],
          ],
        ),
        note(
          "Запомни исключения: at night (ночью), at the weekend (на выходных). С днями недели — только on: on Monday. Не говори «in Monday» или «on the morning».",
        ),
        list([
          "I get up at seven o'clock.",
          "I do my homework in the evening.",
          "We go to school on Monday.",
          "I read a book at night.",
          "I don't get up early at the weekend.",
        ]),
        quiz(
          [
            q("I get up ___ seven o'clock.", ["in", "on", "at", "to"], 2, "Со временем на часах — at: at seven o'clock."),
            q("We go to school ___ Monday.", ["at", "in", "on", "to"], 2, "С днём недели — on: on Monday."),
            q("I read a book ___ the evening.", ["at", "in", "on", "to"], 1, "С частью дня — in: in the evening."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь at, in или on",
          "write",
          "~3 мин",
          "Запиши предложения с правильным предлогом:\n1. I have breakfast ___ seven o'clock.\n2. I play football ___ Sunday.\n3. I do my homework ___ the evening.\n4. My brother gets up late ___ the weekend.\n5. I sleep ___ night.\n6. We have English ___ Monday.",
          {
            answer:
              "1. at\n2. on\n3. in\n4. at\n5. at\n6. on",
          },
        ),
        task(
          "speak-1",
          "Расскажи, когда ты что делаешь",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 4 предложения о своём дне с предлогами at, in, on.",
          {
            audio: ["I get up at seven o'clock.", "I go to school on Monday.", "I do my homework in the evening.", "I sleep at night."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-07",
      title: "Место наречий частотности в предложении",
      summary: "Наречие стоит перед смысловым глаголом, но после be: I often play football. She is always late.",
      blocks: [
        p(
          "У наречий частотности есть своё место в предложении. Перед смысловым глаголом: I often play football. Но после глагола be (am, is, are): She is always late.",
        ),
        table(
          ["Правило", "Пример", "Перевод"],
          [
            ["Наречие перед смысловым глаголом", "I often play football.", "Я часто играю в футбол."],
            ["Наречие после am / is / are", "She is always late.", "Она всегда опаздывает."],
            ["С have got — после have / has", "I have never got a pet.", "У меня никогда не было питомца."],
            ["Вопрос с do / does — перед глаголом", "Do you usually get up early?", "Ты обычно рано встаёшь?"],
          ],
        ),
        note(
          "Сравни: She is always late (правильно) и She always is late (неправильно). I often play football (правильно) и I play often football (неправильно).",
        ),
        list([
          "I usually get up at seven.",
          "She is always late.",
          "My friends are often at the park.",
          "He never eats fish.",
          "We sometimes watch TV in the evening.",
        ]),
        quiz(
          [
            q("В каком предложении наречие стоит на своём месте?", [ "She always is late.", "She is always late.", "Always she is late.", "She is late always.", ], 1, "После глагола be наречие ставится после него: She is always late."),
            q("I ___ play football on Sunday.", ["am often", "often", "often am", "never not"], 1, "Перед смысловым глаголом play — often: I often play football."),
            q("My brother ___ tired after school. (всегда)", ["always is", "is always", "always", "always be"], 1, "После is — always: My brother is always tired."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь наречие в нужное место",
          "write",
          "~3 мин",
          "Напиши предложения, поставив наречие в скобках в правильное место:\n1. I (usually) get up at seven.\n2. She (always) is late.\n3. He (never) eats fish.\n4. They (often) are at the park.\n5. We (sometimes) watch TV.",
          {
            answer:
              "1. I usually get up at seven.\n2. She is always late.\n3. He never eats fish.\n4. They are often at the park.\n5. We sometimes watch TV.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о себе и друге",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 5 предложений с наречиями частотности: два о себе и три о родных или друзьях.",
          {
            audio: ["I usually get up at seven.", "I often play football.", "My mum is always kind.", "My friend is never late.", "My dad is usually at home in the evening."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-08",
      title: "Рассказ о своём дне (6–7 предложений)",
      summary: "Собираем рассказ по порядку: утро → день → вечер, с наречиями частотности и связками then, after school, before bed.",
      blocks: [
        p(
          "Рассказ о своём дне строится по порядку: сначала утро, потом день и вечер. В каждом предложении есть подлежащее и глагол, а между предложениями помогают связки then, after school, in the evening.",
        ),
        list([
          "1) Утро: I get up at seven. / I usually get up at seven.",
          "2) Утро: I have breakfast and go to school.",
          "3) День: After school I do my homework.",
          "4) День: Then I play football with my friends.",
          "5) Вечер: In the evening I watch TV or read a book.",
          "6) Ночь: I go to bed at ten.",
        ]),
        table(
          ["Связка", "Перевод", "Пример"],
          [
            ["then", "потом", "Then I play football."],
            ["after school", "после школы", "After school I do my homework."],
            ["in the evening", "вечером", "In the evening I watch TV."],
            ["before bed", "перед сном", "I read a book before bed."],
          ],
        ),
        note(
          "Следи за порядком слов: после after school и in the evening подлежащее идёт сразу за связкой: After school I do my homework. И не забывай -s с he / she / it: My brother gets up at eight.",
        ),
        quiz(
          [
            q("Какое предложение лучше начать рассказ о своём дне?", [ "I get up at seven.", "I go to bed at ten.", "I have lunch at one.", "I do my homework.", ], 0, "Рассказ начинается с утра: I get up at seven."),
            q("Какое предложение о распорядке дня написано без ошибки?", [ "After school I do my homework.", "After school I does my homework.", "After school I make my homework.", "After school I doing my homework.", ], 0, "I → do; после школы — after school."),
            q("In the evening I ___ TV.", ["watches", "watch", "watching", "am watch"], 1, "I → watch без окончания -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о своём дне",
          "speak",
          "~3 мин",
          "Послушай образец и расскажи вслух о своём дне 6–7 предложениями по плану из урока.",
          {
            audio: ["I usually get up at seven.", "I have breakfast and go to school.", "After school I do my homework.", "Then I play football with my friends.", "In the evening I watch TV or read a book.", "I go to bed at ten."],
          },
        ),
        task(
          "write-1",
          "Составь рассказ о своём дне",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своём дне по плану. Используй слова then, after school, in the evening и одно наречие частотности.",
          {
            answer:
              "Образец: I usually get up at seven. I have breakfast and go to school. After school I do my homework. Then I play football with my friends. In the evening I watch TV or read a book. I always go to bed at ten.",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-09",
      title: "Вопросы о распорядке дня: What time…? When…?",
      summary: "Спрашиваем, во сколько и когда: What time do you get up? When do you do your homework?",
      blocks: [
        p(
          "Чтобы узнать о распорядке дня друга, задаём вопросы с What time…? («во сколько?») и When…? («когда?»). После вопросительного слова ставим do или does, затем подлежащее и глагол.",
        ),
        table(
          ["Вопрос", "Перевод", "Ответ"],
          [
            ["What time do you get up?", "Во сколько ты встаёшь?", "At seven o'clock."],
            ["What time does your sister go to school?", "Во сколько твоя сестра идёт в школу?", "At eight."],
            ["When do you do your homework?", "Когда ты делаешь домашнюю работу?", "In the evening."],
            ["When does the lesson start?", "Когда начинается урок?", "At nine o'clock."],
          ],
        ),
        note(
          "После does глагол без -s: What time does your sister get up? (не «does she gets up»). Ответ о времени начинается с at: At seven.",
        ),
        list([
          "What time do you get up? — At seven o'clock.",
          "What time does your mum go to work? — At eight.",
          "When do you do your homework? — In the evening.",
          "When does the lesson start? — At nine o'clock.",
          "When does your dad watch TV? — In the evening.",
        ]),
        quiz(
          [
            q("___ time do you get up?", ["What", "How", "When", "Where"], 0, "Во сколько: What time…?"),
            q("When ___ your mum go to work?", ["do", "does", "is", "are"], 1, "Your mum = she → does: When does your mum go to work?"),
            q("— What time does the lesson start? — ___ nine o'clock.", ["In", "On", "At", "To"], 2, "Со временем на часах — at: At nine o'clock."),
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
          "Составь вопросы:\n1. what time / you / get up / do / ?\n2. when / do / you / do your homework / ?\n3. what time / your sister / go to school / does / ?\n4. when / your dad / watch TV / does / ?\n5. what time / they / go to bed / do / ?",
          {
            answer:
              "1. What time do you get up?\n2. When do you do your homework?\n3. What time does your sister go to school?\n4. When does your dad watch TV?\n5. What time do they go to bed?",
          },
        ),
        task(
          "speak-1",
          "Задай вопросы о дне друга",
          "speak",
          "~2 мин",
          "Послушай вопросы и задай их вслух другу или родственнику. Запиши его ответы, затем расскажи о нём.",
          {
            audio: ["What time do you get up?", "When do you do your homework?", "What time does your mum go to work?", "What time does your brother go to bed?"],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-day-10",
      title: "Пишу текст «Мой день»",
      summary: "Пишем 5–6 предложений о своём дне с наречиями частотности и проверяем себя.",
      blocks: [
        p(
          "Текст «Мой день» — это 5–6 предложений о том, что ты делаешь обычно. В нём обязательно нужны наречия частотности (always, usually, often, sometimes, never), предлоги at / in / on и глаголы в Present Simple.",
        ),
        list([
          "1) I usually get up at seven.",
          "2) I always have breakfast at home.",
          "3) I go to school at eight.",
          "4) After school I often play football.",
          "5) In the evening I sometimes watch TV.",
          "6) I never go to bed late on weekdays.",
        ]),
        table(
          ["Наречие", "Пример из текста"],
          [
            ["usually", "I usually get up at seven."],
            ["always", "I always have breakfast at home."],
            ["often", "After school I often play football."],
            ["sometimes", "In the evening I sometimes watch TV."],
            ["never", "I never go to bed late on weekdays."],
          ],
        ),
        note(
          "Проверь текст перед сдачей: 1) наречие стоит перед глаголом: I usually get up…; 2) после am / is / are — после be: I am never late; 3) предлоги: at seven o'clock, in the morning, on Monday; 4) с he / she / it глагол с -s.",
        ),
        quiz(
          [
            q("Выбери правильное предложение с наречием.", [ "I usually get up at seven.", "I get up usually at seven.", "I am usually get up at seven.", "I usually gets up at seven.", ], 0, "Наречие перед глаголом, с I глагол без -s: I usually get up at seven."),
            q("I ___ watch TV in the morning. (никогда)", ["always", "usually", "never", "often"], 2, "«Никогда» — never."),
            q("My sister usually ___ to bed at ten.", ["go", "goes", "going", "is go"], 1, "My sister = she → goes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Мой день»",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своём дне. Используй минимум 3 наречия частотности и предлоги at, in, on. Проверь текст по заметке из урока.",
          {
            answer:
              "Образец: I usually get up at seven. I always have breakfast at home. I go to school at eight. After school I often play football. In the evening I sometimes watch TV. I never go to bed late on weekdays.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте «Мой день»",
          "check",
          "~3 мин",
          "Найди и исправь ошибки:\n«I usually gets up at seven. I have breakfast at seven thirty. I go to school in Monday. My brother never eat fish. I am always happy in the morning.»",
          {
            answer:
              "I usually get up at seven. I have breakfast at seven thirty. I go to school on Monday. My brother never eats fish. I am always happy in the morning. (последнее предложение правильное)",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи текст «Мой день» вслух по памяти. Через 3 дня напиши новый вариант и сравни с первым: обрати внимание на наречия и предлоги.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
