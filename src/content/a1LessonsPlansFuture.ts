// Урок A1 · Тема «Планы на будущее» (plans-future).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PLANS_FUTURE_LESSON: CourseLesson = {
  slug: "plans-future",
  title: "Планы на будущее",
  subtitle:
    "Учимся говорить о планах: be going to, вопросы и отрицания, Present Continuous для договорённостей, слова будущего времени, рассказ о планах на выходные и каникулы, приглашения и сообщение другу.",
  sections: [
    {
      itemId: "a1-plans-future-01",
      title: "Be going to: планы и намерения",
      summary: "Говорим, что собираемся сделать: am / is / are + going to + начальная форма глагола.",
      blocks: [
        p("Чтобы сказать о том, что ты собираешься сделать, используем конструкцию be going to: I'm going to visit my grandparents on Sunday. Глагол be меняется по лицу (am / is / are), а going to остаётся неизменным."),
        table(
          ["Кто", "Форма be", "Пример", "Перевод"],
          [
            { cells: ["I", "am ('m)", "I'm going to visit my grandparents.", "Я собираюсь навестить бабушку и дедушку."], audio: ["I'm going to visit my grandparents."] },
            ["he / she / it", "is ('s)", "She is going to buy a new bike.", "Она собирается купить новый велосипед."],
            ["you / we / they", "are ('re)", "We are going to play football.", "Мы собираемся играть в футбол."],
            ["Сокращения", "I'm / she's / we're", "I'm going to relax. We're going to travel.", "Разговорные формы."],
          ],
        ),
        note("После to — только начальная форма глагола: going to visit, going to buy, going to play. Не говори «going to visits» или «going to visiting». Сокращения: I am = I'm, she is = she's, we are = we're."),
        list([
          "I'm going to visit my grandparents on Sunday.",
          "She is going to buy a new bike.",
          "We are going to play football after school.",
          "They're going to have a party.",
          "It's going to be fun!",
        ]),
        quiz(
          [
            q("I ___ going to visit my grandparents on Sunday.", ["is", "am", "are", "be"], 1, "I → am (I'm)."),
            q("She is going to ___ a new bike.", ["buys", "buying", "buy", "bought"], 2, "После going to — начальная форма: buy."),
            q("We ___ going to play football.", ["is", "am", "are", "be"], 2, "We → are."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь am, is или are",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя am, is или are:\n1. I ___ going to visit my grandparents.\n2. She ___ going to buy a new bike.\n3. We ___ going to play football.\n4. My dad ___ going to cook dinner.\n5. They ___ going to have a party.\n6. It ___ going to be fun!",
          { answer: "1. am\n2. is\n3. are\n4. is\n5. are\n6. is" },
        ),
        task(
          "speak-1",
          "Скажи, что ты собираешься делать",
          "speak",
          "~2 мин",
          "Проговори вслух 5 предложений с I'm going to…: на выходных, сегодня вечером, летом, в воскресенье, в следующем году.",
          { audio: ["I'm going to relax this weekend.", "I'm going to watch a film tonight.", "I'm going to visit my grandparents in summer.", "I'm going to play football on Sunday.", "I'm going to travel next year."] },
        ),
        task(
          "check-1",
          "Найди ошибки с be going to",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She are going to buy a bike.\n2. I going to visit my friend.\n3. We is going to play football.\n4. He is going to visits his aunt.\n5. They are going to watching a film.",
          { answer: "1. She is going to buy a bike.\n2. I'm going to visit my friend.\n3. We are going to play football.\n4. He is going to visit his aunt.\n5. They are going to watch a film." },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-02",
      title: "Вопросы и отрицания с be going to",
      summary: "Строим вопросы Are you going to…? и отрицания He isn't going to…, даём короткие ответы.",
      blocks: [
        p("В вопросе с be going to глагол am / is / are выходит на первое место: Are you going to watch a film? В отрицании после него ставим not: He isn't going to come tomorrow. Слова do / does здесь не нужны."),
        table(
          ["Тип предложения", "Форма", "Пример", "Короткий ответ"],
          [
            ["Утверждение", "am / is / are + going to", "You are going to watch a film.", "—"],
            ["Отрицание", "isn't / aren't + going to", "He isn't going to come tomorrow.", "—"],
            ["Вопрос", "Are / Is + кто + going to…?", "Are you going to watch a film?", "Yes, I am. / No, I'm not."],
            ["Вопрос", "Is / Are + кто + going to…?", "Is she going to buy a bike?", "Yes, she is. / No, she isn't."],
            ["Вопрос со словом", "What / Where + are / is + кто + going to…?", "What are you going to do?", "— I'm going to relax."],
          ],
        ),
        note("Короткий ответ: Yes, I am. / No, I'm not. Yes, she is. / No, she isn't. Yes, they are. / No, they aren't. Не отвечай «Yes, I'm going» и не используй do: не «Do you going to…?», а «Are you going to…?»."),
        list([
          "Are you going to watch a film? — Yes, I am.",
          "Is he going to come tomorrow? — No, he isn't.",
          "He isn't going to come tomorrow.",
          "They aren't going to stay at home.",
          "What are you going to do at the weekend?",
        ]),
        quiz(
          [
            q("___ you going to watch a film?", ["Do", "Are", "Is", "Am"], 1, "You → are; вопрос: Are you going to…?"),
            q("— Are you going to play football? — Yes, I ___.", ["am", "are", "do", "going"], 0, "Короткий ответ: Yes, I am."),
            q("He ___ going to come tomorrow.", ["isn't", "aren't", "don't", "doesn't"], 0, "He → isn't going to."),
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
          "Напиши вопросы из слов и дай краткий ответ по подсказке:\n1. you / going to / watch a film / tonight? (— Да)\n2. she / going to / buy a new bike? (— Нет)\n3. they / going to / play football / tomorrow? (— Да)\n4. he / going to / come to the party? (— Нет)\n5. what / you / going to do / this weekend?",
          { answer: "1. Are you going to watch a film tonight? — Yes, I am.\n2. Is she going to buy a new bike? — No, she isn't.\n3. Are they going to play football tomorrow? — Yes, they are.\n4. Is he going to come to the party? — No, he isn't.\n5. What are you going to do this weekend?" },
        ),
        task(
          "write-2",
          "Сделай предложения отрицательными",
          "write",
          "~2 мин",
          "Перепиши предложения с отрицанием:\n1. I'm going to stay at home. → ___\n2. She is going to buy a present. → ___\n3. They are going to come tomorrow. → ___\n4. He is going to watch TV. → ___",
          { answer: "1. I'm not going to stay at home.\n2. She isn't going to buy a present.\n3. They aren't going to come tomorrow.\n4. He isn't going to watch TV." },
        ),
        task(
          "speak-1",
          "Спроси и ответь о планах",
          "speak",
          "~2 мин",
          "Задай вслух 4 вопроса с Are you going to…? и ответь на них: Yes, I am. / No, I'm not. Добавь одно предложение с I'm going to… или I'm not going to….",
          { audio: ["Are you going to watch a film tonight?", "Are you going to visit your grandparents on Sunday?", "Are you going to stay at home at the weekend?", "Are you going to learn English?", "I'm going to read a book tonight."] },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-03",
      title: "Present Continuous для договорённостей",
      summary: "Говорим о планах, которые уже согласованы: I'm meeting Tom at five. We are going to the cinema on Saturday.",
      blocks: [
        p("Если планы уже точно согласованы — известно время, место или с кем встречаемся, — используем Present Continuous (am / is / are + глагол с -ing): I'm meeting Tom at five. We are going to the cinema on Saturday."),
        table(
          ["Когда говорим", "Конструкция", "Пример"],
          [
            ["План, намерение (можно ещё не договориться)", "be going to + глагол", "I'm going to buy a new bike."],
            ["Договорённость: есть время, место или человек", "am / is / are + V-ing", "I'm meeting Tom at five."],
            ["Договорённость", "am / is / are + V-ing", "We are going to the cinema on Saturday."],
            ["Договорённость", "am / is / are + V-ing", "She is having dinner with her aunt on Sunday."],
          ],
        ),
        note("Сравни: We are going to the cinema on Saturday — «мы идём в кино в субботу» (договорились, Present Continuous). We are going to watch a film — «мы собираемся посмотреть фильм» (be going to + глагол). В первом случае to — предлог перед the cinema, во втором — часть конструкции going to."),
        list([
          "I'm meeting Tom at five.",
          "We are going to the cinema on Saturday.",
          "She is having dinner with her aunt on Sunday.",
          "They are playing football tomorrow morning.",
          "My mum is coming at six.",
        ]),
        quiz(
          [
            q("I'm ___ Tom at five. We are going to the cinema.", ["meet", "meeting", "going meet", "met"], 1, "Договорённость: I'm meeting Tom at five."),
            q("Выбери правильное предложение о договорённости.", ["We are going to the cinema on Saturday.", "We are going to cinema on Saturday.", "We going to the cinema on Saturday.", "We are go to the cinema on Saturday."], 0, "Present Continuous: are going to the cinema; перед cinema нужен the."),
            q("She ___ having dinner with her aunt on Sunday.", ["am", "is", "are", "be"], 1, "She → is."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери правильную форму",
          "write",
          "~2 мин",
          "Выбери подходящее слово из скобок и запиши предложение:\n1. I'm ___ (meet / meeting) Tom at five.\n2. We are ___ (going / go) to the cinema on Saturday.\n3. She is ___ (have / having) dinner with her aunt on Sunday.\n4. They are ___ (play / playing) football tomorrow morning.\n5. I'm going to ___ (buy / buying) a new bike.",
          { answer: "1. meeting\n2. going\n3. having\n4. playing\n5. buy" },
        ),
        task(
          "speak-1",
          "Расскажи о своих договорённостях",
          "speak",
          "~2 мин",
          "Представь, что у тебя есть планы на эту неделю. Проговори 3–4 предложения в Present Continuous: с кем и когда встречаешься, куда идёшь.",
          { audio: ["I'm meeting my friend at five.", "We are going to the cinema on Saturday.", "I'm playing football with my friends on Sunday.", "My family is having dinner at my grandmother's on Sunday."] },
        ),
        task(
          "check-1",
          "Найди ошибки в договорённостях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I meeting Tom at five.\n2. We are go to the cinema on Saturday.\n3. She is have dinner with her aunt.\n4. They is playing football tomorrow.\n5. He are meeting his friend at six.",
          { answer: "1. I'm meeting Tom at five.\n2. We are going to the cinema on Saturday.\n3. She is having dinner with her aunt.\n4. They are playing football tomorrow.\n5. He is meeting his friend at six." },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-04",
      title: "Каникулы, выходные и занятия на будущее",
      summary: "Учим слова и фразы для будущего: next week, on the weekend, in summer, a holiday, a trip и другие.",
      blocks: [
        p("Слова-маркеры будущего времени помогают понять, что речь идёт о планах. Запомни, с какими предлогами они употребляются."),
        table(
          ["Слово / фраза", "Перевод", "Пример"],
          [
            { cells: ["tomorrow", "завтра", "I'm going to visit my friend tomorrow."], audio: ["tomorrow"] },
            { cells: ["next week", "на следующей неделе", "We are going to have a test next week."], audio: ["next week"] },
            { cells: ["next month", "в следующем месяце", "She is going to visit us next month."], audio: ["next month"] },
            { cells: ["next year", "в следующем году", "I'm going to learn to swim next year."], audio: ["next year"] },
            { cells: ["on the weekend", "на выходных", "What are you going to do on the weekend?"], audio: ["on the weekend"] },
            { cells: ["in summer", "летом", "In summer we are going to travel."], audio: ["in summer"] },
            { cells: ["a holiday", "каникулы, отпуск", "We are going to go on holiday in July."], audio: ["a holiday"] },
            { cells: ["a trip", "поездка", "We are going on a trip to London."], audio: ["a trip"] },
          ],
        ),
        note("После next предлог не нужен: next week, next month, next year, next weekend (не «on next week»). С временем года — in: in summer, in winter. В британском английском «на выходных» — at the weekend, в американском — on the weekend."),
        list([
          "go on a trip — отправиться в поездку",
          "go camping — поехать в поход с палатками",
          "go to the beach — пойти на пляж",
          "visit grandparents — навестить бабушку и дедушку",
          "have a picnic — устроить пикник",
          "stay at home — остаться дома",
        ]),
        quiz(
          [
            q("We are going to travel ___ summer.", ["on", "at", "in", "to"], 2, "Со временем года — in: in summer."),
            q("We are going to have a picnic ___ Sunday.", ["in", "at", "on", "to"], 2, "С днём недели — on: on Sunday."),
            q("Выбери правильную фразу о времени в будущем.", ["on next week", "in next week", "next week", "at next week"], 2, "Со словом next предлог не нужен."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь предлог (или поставь прочерк)",
          "write",
          "~3 мин",
          "Вставь нужный предлог или поставь «—», если предлог не нужен:\n1. ___ next week\n2. ___ summer\n3. ___ the weekend (AmE)\n4. ___ next month\n5. ___ 2025\n6. ___ Sunday\n7. ___ tomorrow\n8. ___ the weekend (BrE)",
          { answer: "1. — (next week)\n2. in summer\n3. on the weekend (AmE)\n4. — (next month)\n5. in 2025\n6. on Sunday\n7. — (tomorrow)\n8. at the weekend (BrE)" },
        ),
        task(
          "listen-1",
          "Послушай и определи время",
          "listen",
          "~2 мин",
          "Прослушай предложения и определи, когда это будет: tomorrow, next week, in summer или next year.",
          { audio: ["I'm going to visit my grandparents tomorrow.", "We are going to travel a lot in summer.", "She is going to buy a new bike next week.", "I'm going to learn to swim next year."], answer: "1. tomorrow\n2. in summer\n3. next week\n4. next year" },
        ),
        task(
          "speak-1",
          "Расскажи о планах на каникулы",
          "speak",
          "~2 мин",
          "Проговори 4–5 предложений о планах на летние каникулы: куда поедешь, с кем, что будешь делать.",
          { audio: ["In summer I'm going on a trip to the sea.", "I'm going to go camping with my friends.", "We are going to the beach every day.", "I'm going to visit my grandparents.", "It's going to be fun!"] },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-05",
      title: "Говорю о планах на выходные и каникулы",
      summary: "Составляем рассказ из 5–6 предложений: общий план, суббота, воскресенье, каникулы, итог.",
      blocks: [
        p("Рассказ о планах строится так же, как рассказ о прошлом, только вместо Past Simple — be going to. Сначала скажи о плане в целом, потом — что будешь делать в субботу, в воскресенье и на каникулах."),
        list(
          [
            "1) Общий план: This weekend I'm going to relax.",
            "2) Суббота: On Saturday I'm going to visit my friend.",
            "3) Воскресенье: On Sunday I'm going to ride my bike and read a book.",
            "4) Каникулы: In summer I'm going on a trip to the sea.",
            "5) Итог: It's going to be fun!",
          ],
          true,
        ),
        table(
          ["Пункт плана", "Пример"],
          [
            ["Общий план", "This weekend I'm going to relax."],
            ["Суббота", "On Saturday I'm going to visit my friend. We are going to play computer games."],
            ["Воскресенье", "On Sunday I'm going to ride my bike and read a book."],
            ["Каникулы", "In summer I'm going to go camping."],
            ["Итог", "It's going to be great!"],
          ],
        ),
        note("Слова-связки: on Saturday, on Sunday (с днями — on), in the morning, in the evening, in summer. Можно соединять действия словом and: I'm going to ride my bike and read a book. Не забудь про be: I'm going to…, We are going to…"),
        quiz(
          [
            q("This weekend I'm going to ___.", ["relax", "relaxing", "relaxed", "relaxes"], 0, "После going to — начальная форма: relax."),
            q("___ Saturday I'm going to visit my friend.", ["In", "At", "On", "To"], 2, "С днём недели — on: on Saturday."),
            q("I'm going to ride my bike ___ read a book. I like both!", ["but", "and", "or", "so"], 1, "and — «и»: I'm going to ride my bike and read a book."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 5–6 предложений о планах на выходные",
          "write",
          "~4 мин",
          "Напиши, что ты собираешься делать в субботу, в воскресенье и вечером. Используй I'm going to…, We are going to…, On Saturday…, On Sunday….",
          { answer: "Образец: This weekend I'm going to relax. On Saturday I'm going to visit my friend. We are going to play computer games. On Sunday I'm going to ride my bike and read a book. In the evening I'm going to watch a film. It's going to be fun!" },
        ),
        task(
          "speak-1",
          "Расскажи о планах на выходные вслух",
          "speak",
          "~3 мин",
          "Проговори свой рассказ вслух 2 раза, затем расскажи его по памяти. Следи за тем, чтобы перед going to всегда стояло am / is / are.",
          { audio: ["This weekend I'm going to relax.", "On Saturday I'm going to visit my friend.", "We are going to play computer games.", "On Sunday I'm going to ride my bike.", "It's going to be fun!"] },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня расскажи о планах на следующие выходные, заменив три действия на новые.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-06",
      title: "Приглашаю друга и договариваюсь о встрече",
      summary: "Приглашаем и предлагаем планы: Let's meet at six near the cinema. Are you free on Saturday? — Good idea!",
      blocks: [
        p("Пригласить друга и договориться о встрече помогают короткие фразы: Let's…, Are you free on…?, What about…? Не забудь назвать время и место: at six, near the cinema."),
        table(
          ["Приглашение", "Ответ"],
          [
            { cells: ["Let's meet at six near the cinema.", "Good idea!"], audio: ["Let's meet at six near the cinema."] },
            { cells: ["Are you free on Saturday?", "Yes, I am! / Sorry, I'm busy."], audio: ["Are you free on Saturday?"] },
            { cells: ["What about Sunday?", "Sure! Sunday is good."], audio: ["What about Sunday?"] },
            { cells: ["Let's go to the park!", "Great! See you soon!"], audio: ["Let's go to the park!"] },
            { cells: ["Do you want to play football with us?", "Yes, I'd love to!"], audio: ["Do you want to play football with us?"] },
          ],
        ),
        note("После Let's — глагол без to: Let's meet, Let's go, Let's play. В вопросе о дне используем on: Are you free on Saturday? Время — at: at six. Место — near: near the cinema."),
        list([
          "— Are you free on Saturday? — Yes, I am!",
          "— Let's meet at six near the cinema. — Good idea!",
          "— What about Sunday? — Sorry, I'm busy on Sunday.",
          "— Let's go to the park! — Great! See you soon!",
        ]),
        quiz(
          [
            q("___ meet at six near the cinema.", ["Let's", "Lets", "Let's to", "Let"], 0, "Let's + глагол без to; апостроф обязателен."),
            q("Are you free ___ Saturday?", ["in", "at", "on", "to"], 2, "С днём недели — on: on Saturday."),
            q("— Let's go to the park! — ___", ["Yes, I am.", "Good idea!", "No, I didn't.", "You're welcome."], 1, "Принятие предложения: Good idea!"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Пригласи друга и договорись о встрече",
          "speak",
          "~3 мин",
          "Разыграй диалог из 6 реплик: пригласи друга (Let's…), спроси, свободен ли он в субботу, предложи время и место (at six, near the cinema), получи ответ.",
          { audio: ["Are you free on Saturday?", "Yes, I am!", "Let's go to the cinema. Let's meet at six near the cinema.", "Good idea! See you on Saturday!"] },
        ),
        task(
          "write-1",
          "Составь приглашение",
          "write",
          "~2 мин",
          "Запиши 3 предложения-приглашения: 1) пойти в парк; 2) встретиться в шесть у кинотеатра; 3) спроси, свободен ли друг в воскресенье.",
          { answer: "Образец:\n1. Let's go to the park!\n2. Let's meet at six near the cinema.\n3. Are you free on Sunday?" },
        ),
        task(
          "listen-1",
          "Послушай и подбери ответ",
          "listen",
          "~2 мин",
          "Прослушай реплики и запиши, что ты ответишь на каждую: 1) Let's go to the park! 2) Are you free on Saturday? 3) Let's meet at six near the cinema.",
          { audio: ["Let's go to the park!", "Are you free on Saturday?", "Let's meet at six near the cinema."], answer: "1. Good idea! / Great!\n2. Yes, I am! / Sorry, I'm busy.\n3. OK! See you soon!" },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-07",
      title: "Спрашиваю о чужих планах и отвечаю на вопросы",
      summary: "Задаём вопросы о планах: What are you going to do this weekend? Are you going to the party? — Yes, I am. / No, I'm not.",
      blocks: [
        p("Чтобы узнать о планах собеседника, используй вопросы What are you going to do…?, Are you going to…?, Where / When / Who are you going to…? Помни: am / is / are ставится перед подлежащим."),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["What are you going to do this weekend?", "I'm going to relax and read a book."], audio: ["What are you going to do this weekend?"] },
            { cells: ["Are you going to the party?", "Yes, I am. / No, I'm not."], audio: ["Are you going to the party?"] },
            { cells: ["Where are you going to go in summer?", "I'm going to go to the sea."], audio: ["Where are you going to go in summer?"] },
            { cells: ["Who are you going to meet on Saturday?", "I'm going to meet my friend."], audio: ["Who are you going to meet on Saturday?"] },
            { cells: ["When are you going to visit your grandparents?", "I'm going to visit them on Sunday."], audio: ["When are you going to visit your grandparents?"] },
          ],
        ),
        note("This weekend — «на этих выходных», без предлога. В вопросе с вопросительным словом порядок такой: слово → are / is → подлежащее → going to → глагол: What are you going to do? Where is he going to go?"),
        list([
          "— What are you going to do this weekend?",
          "— Are you going to the party?",
          "— Yes, I am. And you?",
          "— No, I'm not. I'm going to visit my grandparents.",
        ]),
        quiz(
          [
            q("What ___ you going to do this weekend?", ["do", "are", "is", "did"], 1, "Are you going to do…?"),
            q("— Are you going to the party? — No, I'm ___.", ["not", "no", "don't", "isn't"], 0, "Короткий ответ: No, I'm not."),
            q("Where ___ she going to go in summer?", ["are", "is", "am", "do"], 1, "She → is: Where is she going to go?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Проведи опрос о планах",
          "speak",
          "~3 мин",
          "Задай 4 вопроса о планах другу или родственнику и запиши ответы: What are you going to do this weekend? Are you going to the party? Where are you going to go in summer? Who are you going to meet on Saturday?",
          { audio: ["What are you going to do this weekend?", "Are you going to the party?", "Where are you going to go in summer?", "Who are you going to meet on Saturday?"] },
        ),
        task(
          "write-1",
          "Напиши вопросы к ответам",
          "write",
          "~3 мин",
          "Придумай вопрос к каждому ответу:\n1. — ___? — I'm going to relax at home.\n2. — ___? — Yes, I am. I'm going to the party.\n3. — ___? — I'm going to go to the sea.\n4. — ___? — I'm going to meet my friend.\n5. — ___? — I'm going to visit my grandparents on Sunday.",
          { answer: "1. What are you going to do this weekend?\n2. Are you going to the party?\n3. Where are you going to go in summer?\n4. Who are you going to meet on Saturday?\n5. When are you going to visit your grandparents?" },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах и ответах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. What you are going to do?\n2. Are you going to the party? — Yes, I am going.\n3. Where she is going to go?\n4. Do you going to watch a film?\n5. What are you going to do on this weekend?",
          { answer: "1. What are you going to do?\n2. Are you going to the party? — Yes, I am.\n3. Where is she going to go?\n4. Are you going to watch a film?\n5. What are you going to do this weekend?" },
        ),
      ],
    },
    {
      itemId: "a1-plans-future-08",
      title: "Пишу короткое сообщение о планах на выходные",
      summary: "Пишем сообщение другу из 4–5 предложений: приветствие, планы на субботу и воскресенье, приглашение или прощание.",
      blocks: [
        p("Короткое сообщение о планах — это 4–5 предложений: приветствие, планы на субботу, планы на воскресенье и прощание или приглашение."),
        table(
          ["Часть сообщения", "Пример"],
          [
            ["Приветствие", "Hi Sam,"],
            ["Суббота", "On Saturday I'm going to visit my friend. We are going to play computer games."],
            ["Воскресенье", "On Sunday I'm going to stay at home and read a book."],
            ["Приглашение / прощание", "Are you free on Saturday evening? Let's meet at six! See you soon, Tom"],
          ],
        ),
        note("В сообщении другу можно использовать сокращения: I'm, we're, let's. После Hi Sam ставь запятую, а в конце — своё имя. Проверь: перед going to всегда есть am / is / are."),
        list([
          "Hi Sam,",
          "On Saturday I'm going to visit my friend.",
          "We are going to play computer games.",
          "On Sunday I'm going to stay at home and read a book.",
          "Are you free on Saturday evening? Let's meet at six!",
          "See you soon, Tom",
        ]),
        quiz(
          [
            q("Какое предложение о планах написано без ошибки?", ["On Saturday I going to visit my friend.", "On Saturday I'm going to visit my friend.", "On Saturday I'm going visit my friend.", "On Saturday I'm go to visit my friend."], 1, "I'm going to visit — am + going to + глагол."),
            q("We ___ going to play computer games.", ["is", "am", "are", "be"], 2, "We → are."),
            q("Как лучше закончить сообщение другу?", ["See you soon, Tom", "Dear Tom,", "Your friend is Tom.", "Tom is friend"], 0, "Прощание и подпись: See you soon, Tom."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение о планах на выходные",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений другу: приветствие, что собираешься делать в субботу и в воскресенье, приглашение или прощание.",
          { answer: "Образец: Hi Sam, On Saturday I'm going to visit my friend. We are going to play computer games. On Sunday I'm going to stay at home and read a book. Are you free on Saturday evening? Let's meet at six! See you soon, Tom" },
        ),
        task(
          "check-1",
          "Найди ошибки в сообщении",
          "check",
          "~3 мин",
          "В сообщении пять ошибок. Найди и исправь их:\n«Hi Ann,\nOn Saturday I going to visit my friend. We is going to play computer games. On Sunday I'm going to stay at home and read book. Are you free in Sunday? Let's meets at six!\nSee you soon, Tom»",
          { answer: "Hi Ann,\nOn Saturday I'm going to visit my friend. We are going to play computer games. On Sunday I'm going to stay at home and read a book. Are you free on Sunday? Let's meet at six!\nSee you soon, Tom\n\nОшибки: I going → I'm going; We is → We are; read book → read a book; in Sunday → on Sunday; Let's meets → Let's meet." },
        ),
        task(
          "listen-1",
          "Послушай сообщение и ответь на вопросы",
          "listen",
          "~3 мин",
          "Прослушай сообщение и ответь: 1) What is Tom going to do on Saturday? 2) What is he going to do on Sunday? 3) When is he going to meet Sam?",
          { audio: ["Hi Sam, On Saturday I'm going to visit my friend. We are going to play computer games. On Sunday I'm going to stay at home and read a book. Are you free on Saturday evening? Let's meet at six! See you soon, Tom"], answer: "1. He is going to visit his friend and play computer games.\n2. He is going to stay at home and read a book.\n3. On Saturday evening at six." },
        ),
      ],
    },
  ],
};
