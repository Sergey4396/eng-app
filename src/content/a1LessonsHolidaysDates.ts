// Урок A1 · Тема «Праздники и даты» (holidays-dates).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const HOLIDAYS_DATES_LESSON: CourseLesson = {
  slug: "holidays-dates",
  title: "Праздники и даты",
  subtitle:
    "Учимся называть даты и порядковые числительные, говорить о праздниках и подарках, использовать was / were и could, рассказывать о прошедшем празднике и писать поздравления.",
  sections: [
    {
      itemId: "a1-holidays-dates-01",
      title: "Даты и порядковые числительные",
      summary: "Образуем порядковые числительные (first, second, third, fifth…) и называем дату: the fifth of May.",
      blocks: [
        p("Чтобы назвать дату, нужно порядковое числительное: не «пять», а «пятое». В английском порядковые числительные почти всегда образуются с помощью -th, но несколько самых частых слов нужно запомнить."),
        table(
          ["Число", "Порядковое", "Сокращение", "Что происходит"],
          [
            { cells: ["one", "first /fɜːst/", "1st", "запоминаем"], audio: ["first"] },
            { cells: ["two", "second /ˈsekənd/", "2nd", "запоминаем"], audio: ["second"] },
            { cells: ["three", "third /θɜːd/", "3rd", "запоминаем"], audio: ["third"] },
            { cells: ["four", "fourth /fɔːθ/", "4th", "просто + th"], audio: ["fourth"] },
            { cells: ["five", "fifth /fɪfθ/", "5th", "v меняется на f"], audio: ["fifth"] },
            { cells: ["eight", "eighth /eɪtθ/", "8th", "добавляем h, t одна"], audio: ["eighth"] },
            { cells: ["nine", "ninth /naɪnθ/", "9th", "e выпадает"], audio: ["ninth"] },
            { cells: ["twelve", "twelfth /twelfθ/", "12th", "ve меняется на f"], audio: ["twelfth"] },
            { cells: ["twenty", "twentieth /ˈtwentiəθ/", "20th", "y меняется на ie"], audio: ["twentieth"] },
            { cells: ["twenty-three", "twenty-third /ˌtwenti ˈθɜːd/", "23rd", "меняется только последнее слово"], audio: ["twenty-third"] },
          ],
        ),
        note("Запомни три главных исключения: first, second, third. В составных числительных меняется только последнее слово: twenty-first (21st), twenty-second (22nd), twenty-third (23rd), thirty-first (31st)."),
        list([
          "Вопрос о дате: What's the date today? — Какое сегодня число?",
          "Ответ: It's the fifth of May. — Сегодня пятое мая.",
          "Мой день рождения: My birthday is on the third of July.",
        ]),
        quiz(
          [
            q("Какое порядковое числительное от слова five?", ["fiveth", "fifth", "fivth", "fivefth"], 1, "five → fifth: буква v меняется на f, затем + th."),
            q("«Восьмое марта» по-английски:", ["the eight of March", "the eighth of March", "the eightth of March", "the eighteen of March"], 1, "eight → eighth: добавляем h, буква t одна."),
            q("Как правильно сказать «двадцать третье февраля»?", ["the twenty-three of February", "the twentieth third of February", "the twenty-third of February", "the twenty-threeth of February"], 2, "В составном числительном меняется только последнее слово: twenty-third."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай порядковые числительные",
          "listen",
          "~2 мин",
          "Нажимай 🔊 и повторяй за диктором каждое числительное. Обрати внимание на звук /θ/ в словах third, fifth, eighth, ninth, twelfth: кончик языка должен быть между зубами.",
          { audio: ["first", "second", "third", "fourth", "fifth", "eighth", "ninth", "twelfth", "twentieth", "twenty-third"], answer: "1–4: first, second, third, fourth\n5, 8, 9, 12, 20, 23: fifth, eighth, ninth, twelfth, twentieth, twenty-third" },
        ),
        task(
          "write-1",
          "Напиши даты словами",
          "write",
          "~3 мин",
          "Запиши даты по-английски словами, как в образце: 1 May → the first of May.\n1. 8 March → ___\n2. 23 February → ___\n3. 9 May → ___\n4. 12 June → ___\n5. 20 April → ___",
          { answer: "1. the eighth of March\n2. the twenty-third of February\n3. the ninth of May\n4. the twelfth of June\n5. the twentieth of April" },
        ),
        task(
          "speak-1",
          "Назови важные для тебя даты",
          "speak",
          "~2 мин",
          "Проговори вслух даты из упражнения выше, затем скажи три важные для тебя даты: свой день рождения, день рождения друга или родственника и любимый праздник.",
          { audio: ["My birthday is on the fifth of May.", "My friend's birthday is on the twelfth of June.", "New Year is on the first of January."] },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-02",
      title: "Даты с предлогами on / in / at",
      summary: "Ставим on с датами и днями, in с месяцами, годами и временами года, at — с выходными и часами.",
      blocks: [
        p("С датами и днями недели используем on, с месяцами, годами и временами года — in, а с выходными, праздниками и часами — at. Предлог — маленькое слово, но пропускать его нельзя."),
        table(
          ["Предлог", "С чем используем", "Примеры"],
          [
            ["on", "дата (число), день недели", "on the fifth of May, on Monday, on my birthday"],
            ["in", "месяц, год, время года", "in January, in 2024, in summer"],
            ["at", "час, выходные, праздники", "at seven o'clock, at the weekend, at Christmas"],
          ],
        ),
        note("Запомни: on the fifth of May, но in May; on Monday, но in the morning; at the weekend (BrE), но on the weekend (AmE). Перед словами yesterday, tomorrow, last, next, this предлог не нужен: I was at the party last Sunday."),
        list([
          "on the eighth of March — восьмого марта",
          "in January — в январе",
          "in 2024 — в 2024 году (читаем: in twenty twenty-four)",
          "at the weekend — на выходных",
          "on Saturday morning — в субботу утром",
        ]),
        quiz(
          [
            q("My birthday is ___ the fifth of May.", ["in", "at", "on", "to"], 2, "С датой (числом) используем on."),
            q("School starts ___ September.", ["on", "in", "at", "by"], 1, "С месяцем используем in."),
            q("We were at the park ___ the weekend.", ["in", "on", "at", "to"], 2, "В британском английском — at the weekend; вариант on the weekend — американский."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь on, in или at",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя нужный предлог:\n1. My birthday is ___ the third of June.\n2. We go to school ___ September.\n3. I was at home ___ the weekend.\n4. We were at the party ___ Sunday.\n5. My sister was born ___ 2015.\n6. It was cold ___ winter.",
          { answer: "1. on\n2. in\n3. at\n4. on\n5. in\n6. in" },
        ),
        task(
          "check-1",
          "Найди ошибки в предлогах",
          "check",
          "~3 мин",
          "В каждом предложении перепутан предлог. Исправь его:\n1. My birthday is in the fifth of May.\n2. We were at the park on June.\n3. They were at the cinema at Sunday.\n4. We celebrate it in the first of January.\n5. It was hot on summer.",
          { answer: "1. My birthday is on the fifth of May.\n2. We were at the park in June.\n3. They were at the cinema on Sunday.\n4. We celebrate it on the first of January.\n5. It was hot in summer." },
        ),
        task(
          "speak-1",
          "Расскажи, когда твои праздники",
          "speak",
          "~2 мин",
          "Назови вслух 3–4 даты с предлогами: свой день рождения, день рождения друга или родственника, любимый праздник и время года.",
          { audio: ["My birthday is on the twelfth of April.", "My friend's birthday is in October.", "My favourite holiday is in January.", "I was at home at the weekend."] },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-03",
      title: "Праздники и связанные слова",
      summary: "Называем праздники и всё, что вокруг них: present, card, party, cake, balloons, guest.",
      blocks: [
        p("Говоря о празднике, мы называем дату, место и предметы вокруг: подарки, открытки, торт, воздушные шарики. Названия праздников в английском пишутся с заглавной буквы: New Year, Christmas."),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a birthday", "день рождения", "My birthday is in July."], audio: ["a birthday"] },
            { cells: ["New Year", "Новый год", "Happy New Year!"], audio: ["New Year"] },
            { cells: ["Christmas", "Рождество", "Christmas is on the twenty-fifth of December."], audio: ["Christmas"] },
            { cells: ["a present", "подарок", "This present is for you."], audio: ["a present"] },
            { cells: ["a card", "открытка", "I've got a birthday card for Ann."], audio: ["a card"] },
            { cells: ["a party", "вечеринка", "We were at the party yesterday."], audio: ["a party"] },
            { cells: ["a cake", "торт", "Mum made a birthday cake."], audio: ["a cake"] },
            { cells: ["balloons", "воздушные шарики", "There were balloons at the party."], audio: ["balloons"] },
          ],
        ),
        note("Слово holiday в британском английском означает не только «праздник», но и «каникулы, отпуск»: a summer holiday. А слово present читается /ˈpreznt/ — буква o не произносится."),
        list([
          "celebrate a holiday — праздновать праздник",
          "have a party — устраивать вечеринку",
          "give a present — дарить подарок",
          "send a card — отправить открытку",
          "make a wish — загадать желание",
        ]),
        quiz(
          [
            q("«Подарок» по-английски — это…", ["present", "party", "card", "balloon"], 0, "present — подарок; party — вечеринка, card — открытка."),
            q("Выбери правильное написание названия праздника.", ["new year", "New year", "New Year", "new Year"], 2, "Названия праздников пишутся с заглавной буквы: New Year."),
            q("Christmas is on the twenty-fifth of ___.", ["January", "December", "February", "May"], 1, "Рождество в Британии и США отмечают 25 декабря."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи праздник",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Определи, о каком празднике идёт речь: birthday, New Year или Christmas.",
          { audio: ["We were at home with our family. The clock says twelve. It was fun!", "I was at the party. My friends were there. It was on the fifth of May.", "We were at home. There was a big dinner. It was the twenty-fifth of December."], answer: "1. New Year\n2. birthday\n3. Christmas" },
        ),
        task(
          "write-1",
          "Восстанови слова",
          "write",
          "~2 мин",
          "Вставь пропущенные буквы и напиши перевод слов:\n1. p _ _ s _ n t\n2. b _ l l _ _ n\n3. c _ _ d\n4. p _ r t _\n5. c _ k _",
          { answer: "1. present — подарок\n2. balloon — воздушный шарик\n3. card — открытка\n4. party — вечеринка\n5. cake — торт" },
        ),
        task(
          "speak-1",
          "Расскажи о любимом празднике",
          "speak",
          "~2 мин",
          "Скажи 3–4 предложения: какой праздник любимый, когда он, что ты обычно делаешь и какие слова говоришь.",
          { audio: ["My favourite holiday is New Year.", "It is on the first of January.", "We have a party at home. There is a cake and balloons.", "I say: Happy New Year!"] },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-04",
      title: "Was / were: говорим о прошлом",
      summary: "Употребляем was (I, he, she, it) и were (you, we, they), чтобы рассказать, где кто был и каким был день.",
      blocks: [
        p("Глагол be в прошедшем времени имеет две формы: was для I, he, she, it и were для you, we, they. В русском языке мы говорим «Я был дома», «Они были в школе» — в английском в таких предложениях обязательно нужен was или were."),
        table(
          ["Кто", "was / were", "Пример", "Перевод"],
          [
            ["I, he, she, it", "was", "I was at home yesterday. It was fun.", "Вчера я был дома. Было весело."],
            ["you, we, they", "were", "We were at the party. They were happy.", "Мы были на вечеринке. Они были счастливы."],
            ["Отрицание", "wasn't / weren't", "I wasn't at school. They weren't at home.", "Я не был в школе. Они не были дома."],
          ],
        ),
        note("Сокращения: I was not = I wasn't, we were not = we weren't. Форма зависит только от того, кто действует: he was, she was, it was, но you were, we were, they were."),
        list([
          "I was at home yesterday. — Вчера я был дома.",
          "We were at the party. — Мы были на вечеринке.",
          "It was fun. — Было весело.",
          "They were happy. — Они были счастливы.",
          "My mum wasn't at work. — Мама не была на работе.",
        ]),
        quiz(
          [
            q("I ___ at the cinema yesterday.", ["were", "was", "am", "are"], 1, "I → was."),
            q("They ___ at the party last night.", ["was", "were", "wasn't", "is"], 1, "They → were."),
            q("It ___ fun at the weekend!", ["were", "was", "are", "be"], 1, "It → was: It was fun!"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь was или were",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя was или were:\n1. I ___ at school yesterday.\n2. My friends ___ at the park.\n3. It ___ a great party!\n4. We ___ at home in the evening.\n5. My dad ___ at work.\n6. The balloons ___ red and blue.",
          { answer: "1. was\n2. were\n3. was\n4. were\n5. was\n6. were" },
        ),
        task(
          "check-1",
          "Найди ошибки с was / were",
          "check",
          "~2 мин",
          "Исправь ошибки в предложениях:\n1. I were at home yesterday.\n2. They was at the party.\n3. It were fun!\n4. My parents was at work.\n5. We was happy.",
          { answer: "1. I was at home yesterday.\n2. They were at the party.\n3. It was fun!\n4. My parents were at work.\n5. We were happy." },
        ),
        task(
          "speak-1",
          "Скажи, где ты был(а) вчера",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения: где ты был(а) вчера, где были твои родные или друзья и каким был день. Используй was / were.",
          { audio: ["Yesterday I was at school.", "My mum was at work.", "My friends were at the park.", "It was a good day."] },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-05",
      title: "Вопросы и отрицания с was / were",
      summary: "Строим вопросы Were you…? / Was it…? и короткие ответы Yes, I was. / No, I wasn't.",
      blocks: [
        p("Чтобы задать вопрос в прошедшем времени с be, поставь was или were перед подлежащим: Were you at school? Чтобы сказать «не был», добавь not: I wasn't at school. Вспомогательный глагол did здесь не нужен."),
        table(
          ["Тип предложения", "Форма", "Пример"],
          [
            ["Утверждение", "was / were", "She was at the party."],
            ["Отрицание", "wasn't / weren't", "She wasn't at the party."],
            ["Общий вопрос", "Was / Were + подлежащее…?", "Was she at the party? Were you at school?"],
            ["Короткий ответ", "Yes, … was / were. / No, … wasn't / weren't.", "Yes, she was. / No, I wasn't."],
            ["Вопрос со словом", "Where / What / Who + was / were…?", "Where were you yesterday? Was the weather cold?"],
          ],
        ),
        note("Короткий ответ состоит только из was / were: — Were you at the party? — Yes, I was. / No, I wasn't. Не говори «Yes, I was at the party» как короткий ответ и не используй did: не «Did you at school?», а «Were you at school?»."),
        list([
          "Were you at school yesterday? — No, I wasn't.",
          "Was the weather cold? — Yes, it was.",
          "Were they at the party? — Yes, they were.",
          "Where were you at the weekend? — I was at my grandmother's.",
          "The party wasn't boring. It was fun!",
        ]),
        quiz(
          [
            q("___ you at school yesterday?", ["Did", "Was", "Were", "Are"], 2, "You → were; вопрос: Were you…?"),
            q("— Was the weather cold? — Yes, it ___.", ["did", "was", "were", "is"], 1, "Короткий ответ на вопрос с was: Yes, it was."),
            q("They ___ at home yesterday. They were at the party.", ["wasn't", "didn't", "weren't", "was not"], 2, "They → weren't (were not)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы и краткие ответы",
          "write",
          "~3 мин",
          "Напиши вопросы из слов и дай краткий ответ по подсказке:\n1. you / at school / were / yesterday? (— Нет)\n2. the party / was / fun? (— Да)\n3. they / at home / were / in the evening? (— Нет)\n4. the weather / cold / was / last week? (— Да)",
          { answer: "1. Were you at school yesterday? — No, I wasn't.\n2. Was the party fun? — Yes, it was.\n3. Were they at home in the evening? — No, they weren't.\n4. Was the weather cold last week? — Yes, it was." },
        ),
        task(
          "speak-1",
          "Спроси и ответь о вчерашнем дне",
          "speak",
          "~2 мин",
          "Задай вслух 4 вопроса с was / were (о школе, погоде, друзьях, вечеринке) и ответь на них кратко: Yes, … / No, ….",
          { audio: ["Were you at school yesterday?", "Was the weather cold yesterday?", "Were your friends at home in the evening?", "Was the party fun?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки в вопросах и ответах",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Did you at home yesterday?\n2. Was they at school?\n3. Were he at the party?\n4. — Was it fun? — Yes, it did.\n5. I weren't at school yesterday.",
          { answer: "1. Were you at home yesterday?\n2. Were they at school?\n3. Was he at the party?\n4. — Was it fun? — Yes, it was.\n5. I wasn't at school yesterday." },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-06",
      title: "Could / couldn't: прошлые умения и возможности",
      summary: "Говорим, что умели или могли в прошлом: I could swim at five. She couldn't come yesterday.",
      blocks: [
        p("Глагол could — это прошедшее время от can. Он говорит о том, что кто-то умел что-то делать в прошлом или мог что-то сделать: I could swim at five. Отрицание — couldn't."),
        table(
          ["Тип предложения", "Пример", "Перевод"],
          [
            ["Утверждение", "I could swim at five.", "В пять лет я умел плавать."],
            ["Отрицание", "She couldn't come yesterday.", "Она не смогла прийти вчера."],
            ["Вопрос", "Could you read at six?", "Ты умел читать в шесть лет?"],
            ["Короткий ответ", "Yes, I could. / No, I couldn't.", "Да, умел. / Нет, не умел."],
          ],
        ),
        note("Could одинаково для всех лиц: I could, he could, they could. После could глагол стоит в начальной форме, без to и без -s: She could swim (не «could swims» и не «could to swim»)."),
        list([
          "I could swim at five. — Я умел плавать в пять лет.",
          "She couldn't come yesterday. — Она не смогла прийти вчера.",
          "Could you ride a bike at six? — Ты умел кататься на велосипеде в шесть лет?",
          "We couldn't go to the park because it was cold. — Мы не смогли пойти в парк, потому что было холодно.",
        ]),
        quiz(
          [
            q("I ___ swim at five.", ["can", "could", "could to", "was could"], 1, "Прошлое умение: could + глагол."),
            q("She ___ come yesterday. She was busy.", ["couldn't", "can't", "wasn't", "didn't could"], 0, "«Не смогла» в прошлом — couldn't."),
            q("— Could you read at six? — Yes, I ___.", ["could", "can", "did", "was"], 0, "Короткий ответ повторяет could."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь could или couldn't",
          "write",
          "~2 мин",
          "Вставь could или couldn't по смыслу:\n1. I ___ swim at five. (умел)\n2. She ___ come yesterday. (не смогла)\n3. My brother ___ read at six. (умел)\n4. They ___ go to the party. (не смогли)\n5. We ___ ride a bike at seven. (умели)",
          { answer: "1. could\n2. couldn't\n3. could\n4. couldn't\n5. could" },
        ),
        task(
          "speak-1",
          "Что ты умел(а) в детстве",
          "speak",
          "~2 мин",
          "Расскажи вслух 4 предложения: что ты умел(а) делать в 5–6 лет, что не умел(а), и что умел(а) твоя сестра, брат или друг.",
          { audio: ["I could swim at five.", "I couldn't ride a bike at four.", "I could read at six.", "My friend could sing well at five."] },
        ),
        task(
          "check-1",
          "Найди ошибки с could",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He could to swim.\n2. She couldn't comes yesterday.\n3. — Could you read at five? — Yes, I can.\n4. I couldn't swam at five.",
          { answer: "1. He could swim.\n2. She couldn't come yesterday.\n3. — Could you read at five? — Yes, I could.\n4. I couldn't swim at five." },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-07",
      title: "Поздравляю и дарю подарок",
      summary: "Учимся поздравлять, вручать подарок и отвечать на благодарность: Happy birthday! This is for you. — Thank you! It's great!",
      blocks: [
        p("Поздравление состоит из коротких фраз: сначала поздравляем, потом вручаем подарок и отвечаем на «спасибо». Эти фразы стоит выучить целиком."),
        table(
          ["Ситуация", "Фраза", "Ответ"],
          [
            { cells: ["Поздравление", "Happy birthday! / Happy New Year!", "Thank you!"], audio: ["Happy birthday!"] },
            { cells: ["Вручение подарка", "This is for you. / Here is your present.", "Thank you! It's great!"], audio: ["This is for you."] },
            { cells: ["Ответ на спасибо", "You're welcome! / Not at all!", "—"], audio: ["You're welcome!"] },
            { cells: ["Пожелание", "Have a great day!", "Thank you!"], audio: ["Have a great day!"] },
          ],
        ),
        note("Говорим «This is for you» (Это тебе), а не «This is to you». Слово birthday в поздравлении пишется со строчной буквы: Happy birthday! А названия праздников — с заглавной: Happy New Year!"),
        list([
          "— Happy birthday, Ann! This is for you. — Thank you! It's great!",
          "— Happy New Year! Here is a present for you. — Thank you very much!",
          "— Mum, this card is for you. — Oh, thank you, dear!",
        ]),
        quiz(
          [
            q("Ты даришь подарок. Что сказать?", ["This is for you.", "This is to you.", "You're welcome.", "How are you?"], 0, "«Это тебе» — This is for you."),
            q("— Happy birthday! — ___", ["You're welcome!", "Thank you! It's great!", "This is for you.", "See you soon!"], 1, "В ответ на поздравление благодарят."),
            q("— Thank you very much! — ___", ["Happy birthday!", "This is for you.", "You're welcome!", "It's great!"], 2, "«Пожалуйста» в ответ на спасибо — You're welcome!"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй сцену вручения подарка",
          "speak",
          "~3 мин",
          "Представь, что у друга день рождения. Проговори вслух диалог из 4–6 реплик: поздравь, подари подарок, ответь на спасибо.",
          { audio: ["Happy birthday, Tom!", "Thank you, Ann! Oh, this is for me?", "Yes, this is for you. It's a new game!", "It's great! Thank you very much!", "You're welcome!"] },
        ),
        task(
          "listen-1",
          "Послушай и подбери ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Запиши, что сказать в ответ на каждую из них.",
          { audio: ["Happy birthday!", "Thank you very much!", "This is for you."], answer: "1. Thank you!\n2. You're welcome!\n3. Thank you! It's great!" },
        ),
        task(
          "write-1",
          "Дополни диалог",
          "write",
          "~2 мин",
          "Вставь пропущенные слова:\n— Happy birthday, Ann! This ___ for you.\n— ___ you! It's ___!\n— You're ___!",
          { answer: "— Happy birthday, Ann! This is for you.\n— Thank you! It's great!\n— You're welcome!" },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-08",
      title: "Рассказываю, как прошёл праздник или выходной",
      summary: "Собираем рассказ из 5–6 предложений: когда, где, с кем, что делали и как всё прошло.",
      blocks: [
        p("Рассказ о прошедшем празднике строится по простому плану: когда это было, где ты был(а), кто был рядом, что вы делали и как всё прошло. Каждое предложение — о прошлом: was / were или глагол в Past Simple."),
        list(
          [
            "1) Когда: My birthday was on the fifth of May. / It was last Sunday.",
            "2) Где: I was at home. / We were at my grandmother's.",
            "3) Кто был рядом: My friends were with me. / My family was at home.",
            "4) Что делали: We had a party. We played games and ate cake.",
            "5) Как всё прошло: It was fun! I was happy.",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Пример"],
          [
            ["Когда", "My birthday was on the fifth of May."],
            ["Где", "We were at home."],
            ["С кем", "My friends were with me."],
            ["Что делали", "We played games, sang songs and ate a big cake."],
            ["Как прошло", "It was fun! I was happy."],
          ],
        ),
        note("Слова-связки помогают сделать рассказ плавным: first (сначала), then (потом), after that (после этого), in the evening (вечером). Не забывай: после we / they — were, после I / he / she / it — was."),
        quiz(
          [
            q("Выбери правильное предложение о празднике.", ["My birthday was on the fifth of May.", "My birthday were on the fifth of May.", "My birthday is on the fifth of May last year.", "My birthday was in the fifth of May."], 0, "С датой — on, с I / it — was."),
            q("We ___ at home. It ___ fun!", ["was / were", "were / was", "were / were", "was / was"], 1, "We → were, It → was."),
            q("Какое слово-связка означает «потом»?", ["first", "then", "at home", "fun"], 1, "then — потом, затем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о празднике",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своём дне рождения или другом празднике по плану: когда, где, с кем, что делали, как всё прошло.",
          { answer: "Образец: My birthday was on the fifth of May. I was at home. My family was with me. We had a party. We played games and ate a cake. It was fun! I was happy." },
        ),
        task(
          "speak-1",
          "Расскажи о празднике вслух",
          "speak",
          "~3 мин",
          "Проговори свой рассказ из задания выше вслух 2 раза. Затем расскажи его по памяти, не подглядывая в тетрадь.",
          { audio: ["My birthday was on the fifth of May.", "I was at home with my family.", "We had a party. It was fun!", "I was happy."] },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня расскажи о празднике ещё раз, добавив новые подробности: что ты ел(а), какие были подарки, кто были гости.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
      ],
    },
    {
      itemId: "a1-holidays-dates-09",
      title: "Пишу короткое поздравление или открытку",
      summary: "Пишем открытку из 3–4 предложений: обращение, поздравление, пожелание и подпись.",
      blocks: [
        p("Короткая открытка состоит из четырёх частей: обращение, поздравление, пожелание и подпись. Пиши просто, но не забывай про заглавные буквы и запятые."),
        table(
          ["Часть открытки", "Пример"],
          [
            ["Обращение", "Dear Ann,"],
            ["Поздравление", "Happy birthday!"],
            ["Пожелание", "I wish you all the best! Have a great day!"],
            ["Подпись", "Your friend, Tom."],
          ],
        ),
        note("После обращения Dear Ann ставится запятая. В конце открытки пишем Your friend (без артикля a) или Best wishes и своё имя. Имя и подпись — с новой строки."),
        list([
          "Dear Ann,",
          "Happy birthday! I wish you all the best!",
          "Have a great day!",
          "Your friend, Tom.",
        ]),
        quiz(
          [
            q("Как правильно начать открытку подруге Анне?", ["Dear Ann,", "Dear Ann!", "Dear ann,", "Ann dear."], 0, "Обращение: Dear + имя с заглавной буквы и запятая."),
            q("Выбери правильное пожелание.", ["I wish you all the best!", "I wish you all best!", "I want you the best!", "I wish all the best you!"], 0, "Устойчивая фраза: I wish you all the best!"),
            q("Как подписать открытку от друга Тома?", ["Your friend Tom", "Your friend, Tom.", "Your friend is Tom.", "Yours Tom friend."], 1, "Подпись: Your friend, Tom."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши поздравительную открытку",
          "write",
          "~4 мин",
          "Напиши 3–4 предложения для открытки другу или родственнику: обращение, поздравление с праздником, пожелание и подпись.",
          { answer: "Образец: Dear Ann, Happy birthday! I wish you all the best! Have a great day! Your friend, Tom." },
        ),
        task(
          "check-1",
          "Найди ошибки в открытке",
          "check",
          "~3 мин",
          "Проверь открытку и исправь ошибки:\n«dear ann, happy birthday! i wish you all the best! your friend Tom»",
          { answer: "Dear Ann, Happy birthday! I wish you all the best! Your friend, Tom.\n\n1. Dear Ann, — имя с заглавной, после обращения запятая.\n2. Happy birthday! — первое слово предложения с заглавной.\n3. I wish… — местоимение I всегда заглавное.\n4. Your friend, Tom — перед именем в подписи ставится запятая." },
        ),
        task(
          "speak-1",
          "Поздравь вслух",
          "speak",
          "~2 мин",
          "Проговори образец открытки вслух 2 раза, а затем поздравь кого-то из близких с праздником без подглядывания.",
          { audio: ["Dear Ann, Happy birthday! I wish you all the best! Your friend, Tom."] },
        ),
      ],
    },
  ],
};
