// Урок B1.1 · Тема «Карьера и собеседование» (work-career).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const WORK_CAREER_LESSON: CourseLesson = {
  slug: "work-career",
  title: "Карьера и собеседование",
  subtitle:
    "Говорим о работе и карьере: Present Perfect с for и since, вопросы how long, профессии и обязанности, условия труда, навыки, собеседование и резюме, рассказ о работе близких и о профессии мечты.",
  sections: [
    {
      itemId: "b1a-work-career-01",
      title: "Present Perfect с for и since",
      summary: "Говорим, как долго длится ситуация: I have worked here for three years. She has been a nurse since 2020.",
      blocks: [
        p(
          "Present Perfect (have / has + третья форма глагола) с предлогами for и since описывает то, что началось в прошлом и продолжается сейчас. По-русски мы говорим в настоящем времени: «Я работаю здесь три года», а по-английски — I have worked here for three years. Сравни: I worked there for two years — я работал там два года (и уже не работаю); I have worked there for two years — я работаю там уже два года.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            ["I / you / we / they + have + V3", "I have worked here for three years.", "Я работаю здесь три года."],
            ["he / she / it + has + V3", "She has been a nurse since 2020.", "Она работает медсестрой с 2020 года."],
            ["have / has + been + профессия", "They have been colleagues for five years.", "Они коллеги уже пять лет."],
            ["Вопрос: Have / Has … + V3?", "How long have you worked here?", "Как долго ты здесь работаешь?"],
            ["Отрицание: haven't / hasn't + V3", "He hasn't worked here long.", "Он работает здесь недолго."],
          ],
        ),
        note(
          "Сокращения: I have worked = I've worked, she has been = she's been. С глаголом be в этом значении используем Present Perfect, а не Continuous: She has been a nurse since 2020 (не She is being a nurse). Слова-подсказки: for (период), since (точка отсчёта), How long…? (как долго).",
        ),
        list([
          "Утверждение: I / you / we / they + have ('ve) + V3; he / she / it + has ('s) + V3.",
          "Отрицание: I haven't worked… He hasn't had a day off since Monday.",
          "Вопрос: Have you worked…? Has she been…? — Yes, I have. / No, she hasn't.",
          "Третья форма неправильных глаголов: be — been, have — had, know — known, leave — left, meet — met, write — written.",
        ]),
        quiz(
          [
            q("I ___ at this bank for five years and I still like my job.", ["work", "worked", "have worked", "am working"], 2, "Действие началось пять лет назад и продолжается сейчас → Present Perfect: have worked."),
            q("She has been a designer ___ 2019.", ["for", "since", "from", "during"], 1, "since ставится перед точкой отсчёта: since 2019 («с 2019 года»)."),
            q("В каком предложении человек уже НЕ работает в этой компании?", ["I have worked here for two years.", "I worked here for two years.", "I have been here for two years.", "I have had a job here for two years."], 1, "Past Simple (worked) говорит о завершённом периоде в прошлом: отработал два года и ушёл."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь for или since",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя for или since:\n1. I have studied English ___ five years.\n2. My mum has worked at this school ___ 2015.\n3. They have been colleagues ___ a long time.\n4. He has been unemployed ___ January.\n5. We have known each other ___ we were children.",
          { answer: "1. for\n2. since\n3. for\n4. since\n5. since" },
        ),
        task(
          "speak-1",
          "Расскажи о своём опыте",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о себе, семье или друзьях с Present Perfect и for / since: учёба, работа, дружба, увлечение. Повтори образцы за диктором, затем скажи свои варианты.",
          { audio: ["I have studied English for five years.", "My mum has worked at school since 2015.", "I have known my best friend for six years."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She have worked here for two years.\n2. I has been a student since 2021.\n3. He has work in a bank for three years.\n4. They have lived here for 2018.\n5. We have been friends since five years.",
          { answer: "1. She has worked here for two years.\n2. I have been a student since 2021.\n3. He has worked in a bank for three years.\n4. They have lived here since 2018.\n5. We have been friends for five years." },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-02",
      title: "Вопросы с how long",
      summary: "Спрашиваем о продолжительности: How long have you worked here? — For two years. How long has he been a driver? — Since last spring.",
      blocks: [
        p(
          "Вопрос How long…? значит «как долго? / сколько времени?». Если речь о том, что началось в прошлом и продолжается сейчас, после How long ставим Present Perfect: How long + have / has + подлежащее + V3…? Ответ обычно короткий: For + период или Since + точка отсчёта.",
        ),
        table(
          ["Вопрос", "Короткий ответ", "Полный ответ"],
          [
            ["How long have you worked here?", "For two years.", "I have worked here for two years."],
            ["How long has she been a doctor?", "Since 2021.", "She has been a doctor since 2021."],
            ["How long have they known each other?", "For ten years.", "They have known each other for ten years."],
            ["How long has he had this job?", "For six months.", "He has had this job for six months."],
            ["How long did you work there?", "For three years.", "I worked there for three years (потом ушёл)."],
          ],
        ),
        note(
          "В ответе на How long…? не обязательно повторять весь вопрос: — How long have you worked here? — For two years. Но если отвечаем полным предложением, не забываем про have / has: I have worked here for two years. Обрати внимание: How long does it take you to get to work? — «Сколько времени у тебя занимает дорога на работу?» — это другой вопрос, о времени в пути.",
        ),
        list([
          "How long have you been + профессия / состояние? — How long have you been a manager? (как давно ты менеджер)",
          "How long have you worked / lived / studied…? — How long have you studied English?",
          "Вопрос о третьем лице: How long has he worked…? How long has she been…?",
          "Если действие уже закончилось: How long did you work there? — I worked there for three years.",
        ]),
        quiz(
          [
            q("___ have you worked at this school?", ["How many", "How long", "How much", "How often"], 1, "Спрашиваем о продолжительности — How long («как долго»)."),
            q("— How long has he been a manager? — ___.", ["For two years.", "Two years ago.", "In two years.", "Since two years."], 0, "For + период: for two years. Since two years — ошибка."),
            q("Выбери правильный вопрос о том, как давно она работает в этой компании.", ["How long she has worked in this company?", "How long has she worked in this company?", "How long does she worked in this company?", "How long has she work in this company?"], 1, "How long + has + подлежащее + третья форма глагола: has she worked…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и запиши ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай четыре вопроса с ответами. Запиши, как долго длится ситуация в каждом случае (число и слово for / since).",
          {
            audio: [
              "How long have you worked here? — For three years.",
              "How long has she been a teacher? — Since 2020.",
              "How long have they known each other? — For ten years.",
              "How long has he had this car? — For six months.",
            ],
            answer: "1. for three years\n2. since 2020\n3. for ten years\n4. for six months",
          },
        ),
        task(
          "speak-1",
          "Проведи мини-интервью",
          "speak",
          "~3 мин",
          "Задай 4 вопроса с How long…? родственнику или другу (учёба, работа, увлечение, дружба) и запиши короткие ответы. Затем расскажи о нём в третьем лице: He has worked… for… / She has been… since…",
          { audio: ["How long have you studied English?", "How long have you lived in this city?", "How long has your mum worked at her job?"] },
        ),
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Составь вопросы с How long:\n1. you / live / in this city ?\n2. she / be / a manager ?\n3. they / know / each other ?\n4. he / work / at this company ?\n5. your parents / be / married ?",
          { answer: "1. How long have you lived in this city?\n2. How long has she been a manager?\n3. How long have they known each other?\n4. How long has he worked at this company?\n5. How long have your parents been married?" },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-03",
      title: "For и since: в чём разница",
      summary: "Различаем for (отрезок времени) и since (точка отсчёта): for two years, for a long time; since Monday, since 2019, since I was a child.",
      blocks: [
        p(
          "For и since оба переводятся на русский словом «с» или «в течение», но отвечают на разные вопросы. For — «как долго?» (отрезок времени: два года, месяц, долгое время). Since — «с какого момента?» (точка отсчёта: 2019 год, понедельник, время на часах, событие в прошлом).",
        ),
        table(
          ["Предлог", "С чем используется", "Примеры"],
          [
            ["for", "период: часы, дни, месяцы, годы, a long time, ages", "for two years, for three months, for a long time, for ages"],
            ["since", "точка отсчёта: год, месяц, день недели, время, событие", "since 2019, since Monday, since May, since 8 o'clock, since I left school"],
            ["for + отрезок", "в утвердительных предложениях", "I have worked here for five years."],
            ["since + точка", "с момента в прошлом", "She has been a nurse since 2020."],
          ],
        ),
        note(
          "Главная ошибка — перепутать предлоги: since two years, for 2020, since three days — неверно. Запомни: for two years, since 2020, for three days. С отрицаниями тоже используем for + период: I haven't seen him for a week. Слово from не подходит для Present Perfect: не «from 2020», а since 2020.",
        ),
        list([
          "for ages — очень долго, целую вечность (разговорное): I haven't been to the cinema for ages.",
          "since then — с тех пор: He moved to Moscow in 2018 and has lived there since then.",
          "since + предложение в Past Simple: since she was five, since we met, since I started school.",
          "После for можно поставить число: for three hours, for ten minutes, for a week.",
        ]),
        quiz(
          [
            q("I have known my best friend ___ primary school.", ["for", "since", "during", "from"], 1, "primary school — точка отсчёта («с начальной школы»), поэтому since."),
            q("We have lived in this city ___ ten years.", ["since", "from", "for", "at"], 2, "ten years — это период времени («десять лет»), поэтому for."),
            q("Какое предложение о болезни написано правильно?", ["She has been ill since three days.", "She has been ill for three days.", "She has been ill for Monday.", "She is ill since three days."], 1, "three days — период → for three days; и действие продолжается → has been."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь for или since",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя for или since:\n1. I haven't seen my cousin ___ last summer.\n2. They have been married ___ 20 years.\n3. My dad has worked at this plant ___ 2010.\n4. She has been in bed ___ two days.\n5. We have been friends ___ we were five.\n6. He hasn't called me ___ a week.",
          { answer: "1. since\n2. for\n3. since\n4. for\n5. since\n6. for" },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка с for или since. Исправь её:\n1. I have lived here for 2019.\n2. She has worked here since three years.\n3. He has been a driver for last spring.\n4. We have known each other since a long time.\n5. They have been colleagues for Monday.",
          { answer: "1. I have lived here since 2019.\n2. She has worked here for three years.\n3. He has been a driver since last spring.\n4. We have known each other for a long time.\n5. They have been colleagues since Monday." },
        ),
        task(
          "speak-1",
          "Скажи четыре предложения о себе",
          "speak",
          "~2 мин",
          "Составь и проговори вслух 4 предложения о себе или близких: два с for и два с since. Используй Present Perfect.",
          { audio: ["I have lived in this city for ten years.", "I have been at this school since 2021.", "My parents have been married for eighteen years.", "I have known my friend since primary school."] },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-04",
      title: "Профессии и обязанности",
      summary: "Называем профессии и то, что люди делают на работе: a lawyer, a designer, an accountant, an architect; to manage a team, to answer emails, to attend meetings.",
      blocks: [
        p(
          "Когда называем профессию, перед ней ставим a или an: a lawyer, a designer, a manager, но an accountant, an architect (слово начинается с гласного звука). Обязанности описываем в Present Simple: он / она делает это каждый день — He manages a team. She answers emails.",
        ),
        table(
          ["Профессия", "Чем занимается", "Пример"],
          [
            ["a lawyer", "работает с законами и договорами", "A lawyer helps the company with contracts."],
            ["a designer", "создаёт сайты, интерьеры, рекламу", "She designs websites for small businesses."],
            ["an accountant", "считает деньги, готовит отчёты", "An accountant checks the company's reports."],
            ["an architect", "проектирует здания", "He designs schools and hospitals."],
            ["a manager", "руководит командой", "A manager organises the work of the team."],
            ["a programmer", "пишет код для сайтов и игр", "A programmer writes code for apps and games."],
          ],
        ),
        note(
          "После he / she / it глагол получает окончание -s: She manages… He answers… Во множественном числе окончания нет: They manage… They answer… Не забывай артикль: She is an architect (не She is architect). Слово «работать кем-то» — work as + профессия без артикля: He works as a designer.",
        ),
        list([
          "manage a team — руководить командой",
          "answer emails and phone calls — отвечать на письма и звонки",
          "attend meetings — участвовать в совещаниях",
          "meet clients — встречаться с клиентами",
          "make reports — готовить отчёты",
          "be responsible for a project — отвечать за проект",
        ]),
        quiz(
          [
            q("My sister works with numbers and reports all day. She is ___.", ["a designer", "an accountant", "an architect", "a lawyer"], 1, "С цифрами и отчётами работает бухгалтер — an accountant."),
            q("Выбери правильное предложение о профессии.", ["She is architect.", "She is a architect.", "She is an architect.", "She is architect a."], 2, "Слово architect начинается с гласного звука → an architect."),
            q("A lawyer ___ people with legal problems.", ["help", "helps", "helping", "is help"], 1, "A lawyer = he / she → глагол с -s: helps."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь профессию",
          "write",
          "~2 мин",
          "Вставь подходящую профессию: lawyer, designer, accountant, architect, manager.\n1. A(n) ___ designs new buildings and houses.\n2. A(n) ___ helps people with contracts and laws.\n3. A(n) ___ checks the company's money and reports.\n4. A(n) ___ creates websites and posters.\n5. A(n) ___ organises the work of a team.",
          { answer: "1. architect\n2. lawyer\n3. accountant\n4. designer\n5. manager" },
        ),
        task(
          "listen-1",
          "Послушай и определи профессию",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай четыре предложения. Напиши, о какой профессии идёт речь в каждом.",
          {
            audio: [
              "She works with numbers and reports. She is an accountant.",
              "He designs new buildings. He is an architect.",
              "She helps people with their contracts. She is a lawyer.",
              "He manages a team of ten people. He is a manager.",
            ],
            answer: "1. an accountant\n2. an architect\n3. a lawyer\n4. a manager",
          },
        ),
        task(
          "speak-1",
          "Расскажи о профессиях близких",
          "speak",
          "~2 мин",
          "Скажи, кем работают 3 человека из твоей семьи или знакомых и что они делают на работе: My dad is a… He manages / answers / meets…",
          { audio: ["My dad is an engineer. He works with machines.", "My aunt is a designer. She creates websites.", "My uncle is a manager. He manages a small team."] },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-05",
      title: "Место работы и условия труда",
      summary: "Говорим, где и как работают люди: an office, a factory, a hospital; full-time, part-time, shifts, overtime, salary, colleagues, boss.",
      blocks: [
        p(
          "Чтобы рассказать о работе человека, нам нужны три вещи: место (in an office, in a factory, in a hospital, in a laboratory), условия (full-time, part-time, shifts, overtime) и коллектив (colleagues, a boss, staff, a department).",
        ),
        table(
          ["Выражение", "Перевод", "Пример"],
          [
            ["work full-time", "работать на полную ставку", "She works full-time at a bank."],
            ["work part-time", "работать неполный день", "He works part-time at the weekend."],
            ["work shifts", "работать посменно", "Nurses often work night shifts."],
            ["work overtime", "работать сверхурочно", "We worked overtime all week."],
            ["work from home", "работать из дома", "I work from home twice a week."],
            ["get a good salary", "получать хорошую зарплату", "He gets a good salary at his new job."],
          ],
        ),
        note(
          "После work / start / finish / go to в значении «работа» артикль не нужен: go to work, at work, after work, start work. Но слово job исчисляемое: a full-time job, a part-time job. Сравни: He has a part-time job. = He works part-time. Ещё: on a business trip — в командировке.",
        ),
        list([
          "to have a meeting — проводить совещание",
          "to attend a meeting — присутствовать на совещании",
          "to work in a team — работать в команде",
          "to get promoted — получить повышение",
          "the staff — персонал, сотрудники (без -s)",
          "a department — отдел: the sales department",
        ]),
        quiz(
          [
            q("My mum works ___ — only three days a week.", ["full-time", "part-time", "overtime", "shifts"], 1, "Три дня в неделю — неполная занятость: part-time."),
            q("He often works ___ to earn more money.", ["overtime", "part-time", "a salary", "a shift"], 0, "Работать сверхурочно — work overtime."),
            q("Какая фраза о дороге на работу написана правильно?", ["She goes to the work by bus.", "She goes to work by bus.", "She goes to a work by bus.", "She goes at work by bus."], 1, "go to work — без артикля."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слова из рамки",
          "write",
          "~3 мин",
          "Вставь подходящие слова: full-time, part-time, shifts, overtime, salary, colleagues.\n1. My sister is a student, so she has a ___ job.\n2. Doctors often work night ___ .\n3. He works ___ to finish the project on time.\n4. Her new job offers a higher ___ .\n5. I get on well with my ___ .\n6. He works ___ — from Monday to Friday, nine to five.",
          { answer: "1. part-time\n2. shifts\n3. overtime\n4. salary\n5. colleagues\n6. full-time" },
        ),
        task(
          "speak-1",
          "Опиши условия работы",
          "speak",
          "~2 мин",
          "Расскажи о работе кого-то из родственников или знакомых: где работает, полный или неполный день, есть ли смены и сверхурочные, нравится ли зарплата.",
          { audio: ["My mum works full-time at a hospital.", "She often works night shifts.", "She gets a good salary and likes her colleagues."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопросы",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рассказ Анны о работе. Ответь на вопросы: 1) Где она работает? 2) Сколько дней в неделю? 3) Почему она работает сверхурочно? 4) Какая у неё зарплата?",
          {
            audio: [
              "My sister Anna works part-time at a small hotel. She works three days a week and sometimes works overtime at the weekend. She gets a good salary and likes her colleagues.",
            ],
            answer: "1. At a small hotel.\n2. Three days a week.\n3. Sometimes at the weekend.\n4. A good salary.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-06",
      title: "Навыки и качества для работы",
      summary: "Говорим, что нужно для работы: You need good communication skills. A designer should be creative and patient.",
      blocks: [
        p(
          "Описывая требования к профессии, мы используем три конструкции: need + существительное (You need good communication skills), need to + глагол (You need to speak English), should be + прилагательное (A designer should be creative). Слово should выражает совет или ожидание: «должен бы, следует».",
        ),
        table(
          ["Профессия", "Что нужно уметь (skills)", "Каким нужно быть (qualities)"],
          [
            ["a designer", "draw well, use special programmes", "creative and patient"],
            ["a lawyer", "write clearly, speak well", "careful and confident"],
            ["an accountant", "work with numbers, use Excel", "honest and careful"],
            ["a manager", "organise people, plan time", "reliable and friendly"],
            ["a programmer", "solve problems, learn fast", "patient and logical"],
            ["a doctor", "know medicine, talk to people", "calm and kind"],
          ],
        ),
        note(
          "Не путай: I need to work — мне нужно работать (need + to + глагол); I need work — мне нужна работа (need + существительное). После should глагол ставим в начальной форме без to: A good manager should listen to people (не should to listen). После be good at — глагол с -ing: She is good at working with people.",
        ),
        list([
          "communication skills — коммуникативные навыки",
          "computer skills — навыки работы с компьютером",
          "work in a team — работать в команде",
          "solve problems — решать проблемы",
          "be good with numbers — хорошо ладить с цифрами",
          "be good at + -ing — хорошо уметь что-то делать: good at drawing",
        ]),
        quiz(
          [
            q("A good manager should ___ people well.", ["organise", "organises", "organising", "to organise"], 0, "После should — глагол без to и без окончаний: should organise."),
            q("You need good communication ___ to work with clients.", ["skill", "skills", "skilling", "skilled"], 1, "communication skills — устойчивое словосочетание во множественном числе."),
            q("An accountant should be ___ with numbers.", ["creative", "careful", "funny", "lazy"], 1, "Бухгалтеру важно быть внимательным и точным с цифрами — careful."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши требования к профессии",
          "write",
          "~3 мин",
          "Выбери профессию (дизайнер, юрист, менеджер, программист) и напиши 4 предложения о том, что нужно уметь и каким нужно быть. Используй need, should, be good at.",
          { answer: "Образец: A designer should be creative and patient. You need to draw well and use special programmes. A designer needs good communication skills. You should be good at working in a team." },
        ),
        task(
          "speak-1",
          "Что нужно для твоей профессии мечты",
          "speak",
          "~2 мин",
          "Расскажи, кем ты хочешь работать и что для этого нужно: 3 навыка и 2 качества. Проговори вслух, затем повтори.",
          { audio: ["I would like to be a designer. I need to draw well and use special programmes.", "A good designer should be creative and patient."] },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждой строке одно слово лишнее по смыслу. Найди его:\n1. creative, patient, lazy, reliable\n2. communication skills, computer skills, salary, problem-solving skills\n3. engineer, accountant, designer, creative",
          { answer: "1. lazy (отрицательное качество)\n2. salary (это деньги, а не навык)\n3. creative (это качество, а остальные — профессии)" },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-07",
      title: "Собеседование и резюме",
      summary: "Используем лексику для собеседования и резюме: a CV, a job interview, experience, a qualification, a skill, to apply for a job.",
      blocks: [
        p(
          "Чтобы получить работу, нужно пройти несколько шагов: найти вакансию, отправить резюме (CV), получить приглашение на собеседование (a job interview), ответить на вопросы и получить работу. Полезные слова: a qualification (квалификация), work experience (опыт работы), a skill (навык), apply for a job (подать заявление).",
        ),
        table(
          ["Этап", "Английские фразы", "Пример"],
          [
            ["Заявление", "apply for a job, send your CV", "I applied for a job at a travel company."],
            ["Резюме", "work experience, qualification, skills", "I have some work experience in a café."],
            ["Собеседование", "go to a job interview, be on time", "I have a job interview on Monday."],
            ["Результат", "get the job, get promoted", "She got the job because she spoke English well."],
          ],
        ),
        note(
          "Experience в значении «опыт» — неисчисляемое слово: I have some work experience (без an, без -s). После apply — предлог for: apply for a job. После interview — at / for: a job interview at a bank. На собеседовании важно говорить о прошлом опыте в Present Perfect: I have worked as a waiter for two summers.",
        ),
        list([
          "I have some work experience in a shop.",
          "I have a qualification in computer science.",
          "I'm good at working in a team.",
          "I can speak English and use a computer well.",
          "I'm hard-working and reliable.",
          "I would like to learn new things and get promoted.",
        ]),
        quiz(
          [
            q("Before a job interview, you should send your ___ to the company.", ["CV", "salary", "shift", "overtime"], 0, "Резюме называется CV (curriculum vitae)."),
            q("I ___ for a job at a hotel last week.", ["apply", "applied", "have applied", "applying"], 1, "last week — законченное действие в прошлом → Past Simple: applied."),
            q("Какая фраза подходит для собеседования?", ["I have two years of work experience in a café.", "I have two years of work experiences in a café.", "I has two years of work experience in a café.", "I have two years work experiences in a café."], 0, "experience — неисчисляемое: work experience, без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мини-резюме для собеседования",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о себе для будущего работодателя: имя и возраст, образование или квалификация, опыт работы (если есть), навыки и качества, почему хочешь эту работу.",
          { answer: "Образец: My name is Anna. I am seventeen years old. I have a qualification in design and I have some work experience in a small studio. I can use special programmes and I am good at working in a team. I would like to work for your company because I enjoy designing websites." },
        ),
        task(
          "listen-1",
          "Послушай вопросы и ответь на них",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай пять вопросов с собеседования. Ответь на каждый вслух полным предложением.",
          {
            audio: [
              "What is your name?",
              "What do you study?",
              "Do you have any work experience?",
              "What are you good at?",
              "Why do you want this job?",
            ],
            answer: "Образец: My name is Tom. I study design. I have some work experience in a café. I am good at working in a team. I want this job because I enjoy creating websites.",
          },
        ),
        task(
          "speak-1",
          "Разыграй собеседование",
          "speak",
          "~3 мин",
          "Представь, что ты проходишь собеседование. Расскажи о себе по плану: имя, образование, опыт работы, навыки и качества, почему хочешь эту работу. Постарайся говорить без подглядывания.",
          { audio: ["I have some work experience in a shop.", "I have a qualification in computer science.", "I am good at working in a team.", "I would like to get this job because I enjoy working with people."] },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-08",
      title: "Рассказ о работе близкого человека",
      summary: "Рассказываем о работе кого-то из близких или о профессии мечты (6–7 предложений): My mum is a manager in a small company. She has worked there for five years.",
      blocks: [
        p(
          "Рассказ о работе человека удобно строить по плану: кто он и кем работает → где → как долго → что делает каждый день → что ему нравится → какими качествами должен обладать → моё отношение. Обязанности описываем в Present Simple, а стаж — в Present Perfect: She has worked there for five years.",
        ),
        list(
          [
            "1) Кто и кем: My mum is a manager at a small company. / She works as a designer.",
            "2) Где: She works in an office in the city centre.",
            "3) Как долго: She has worked there for five years. / since 2020.",
            "4) Обязанности: She manages a small team and answers emails.",
            "5) Что нравится: She enjoys her job because she likes working with people.",
            "6) Качества: A good manager should be patient and reliable.",
            "7) Моё мнение: I think her job is difficult but interesting.",
          ],
          true,
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            ["What does your mum do?", "She is a manager."],
            ["Where does she work?", "She works in an office."],
            ["How long has she worked there?", "For five years."],
            ["What does she do every day?", "She manages a team and meets clients."],
            ["Does she like her job?", "Yes, she enjoys it because she likes working with people."],
          ],
        ),
        note(
          "Говорим «работать кем-то» через work as + профессия без артикля: She works as a manager. А «быть кем-то» — через be + a / an: She is a manager. Не смешивай: She works as manager — ошибка. Ещё полезно: at a small company, in a big office, for a bank (работать на компанию/банк).",
        ),
        quiz(
          [
            q("My dad works ___ a driver at a big company.", ["like", "as", "how", "for"], 1, "work as + профессия: works as a driver."),
            q("— What does your sister do? — ___", ["She is a designer.", "She does a designer.", "She working as designer.", "She is design."], 0, "Вопрос о профессии — ответ: She is a designer."),
            q("My aunt ___ at this hospital since 2018.", ["works", "worked", "has worked", "is working"], 2, "since 2018 указывает на действие, которое продолжается → has worked."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о работе близкого человека",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о работе кого-то из родственников или знакомых по плану из урока. Подчеркни Present Perfect с for / since и глаголы в Present Simple.",
          { answer: "Образец: My mum is a manager in a small company. She works in an office in the city centre. She has worked there for five years. She manages a small team, answers emails and attends meetings. She enjoys her job because she likes working with people. A good manager should be patient and reliable. I think her job is difficult but interesting." },
        ),
        task(
          "speak-1",
          "Перескажи по плану",
          "speak",
          "~3 мин",
          "Расскажи вслух о работе близкого человека, опираясь только на план: кто, где, как долго, обязанности, что нравится, качества, мнение. Запиши себя на диктофон и послушай.",
          { audio: ["My dad is an architect. He has worked at a small company for ten years.", "He designs offices and schools. He enjoys his job because every project is different."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи этот текст ещё раз вслух без подглядывания. Через 3 дня — расскажи о другом человеке, изменив профессию и детали.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-work-career-09",
      title: "Пишу о будущей профессии",
      summary: "Пишем короткий текст о профессии мечты (5–6 предложений): I would like to be a programmer because I enjoy solving problems.",
      blocks: [
        p(
          "Текст о профессии мечты состоит из 5–6 предложений. План: 1) кем я хочу стать; 2) почему мне нравится эта работа; 3) что мне нужно уметь; 4) каким нужно быть; 5) что я собираюсь делать (учёба, практика); 6) кем я хочу работать в будущем.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["I would like to become…", "Я хотел(а) бы стать…", "I would like to become an architect."],
            ["I'm good at + -ing", "Я хорошо умею…", "I'm good at solving problems."],
            ["I need to + глагол", "Мне нужно…", "I need to improve my English."],
            ["I'm going to + глагол", "Я собираюсь…", "I'm going to study design at college."],
            ["I hope to + глагол", "Я надеюсь…", "I hope to get a job in a big company."],
            ["I want to + глагол", "Я хочу…", "I want to work with people."],
          ],
        ),
        note(
          "После I would like (I'd like) — только to + глагол: I would like to become a lawyer (не I would like become). После enjoy — глагол с -ing: I enjoy solving problems (не I enjoy to solve). После want, hope, need, plan — to + глагол. После be good at — -ing.",
        ),
        list([
          "I would like to be a programmer because I enjoy working with computers.",
          "I'm good at solving problems and learning new things.",
          "I need to learn to use special programmes.",
          "I'm going to study computer science at college.",
          "I hope to get a job in a big IT company.",
          "I want to help people and create useful apps.",
        ]),
        quiz(
          [
            q("I would like ___ a lawyer because I like helping people.", ["be", "being", "to be", "am"], 2, "После would like — to + глагол: would like to be."),
            q("My sister is good at ___ with numbers.", ["work", "working", "to work", "works"], 1, "После be good at — глагол с -ing: good at working."),
            q("Я собираюсь изучать дизайн в колледже.", ["I'm going to study design at college.", "I go to study design at college.", "I'm going study design at college.", "I will going to study design at college."], 0, "Собираться что-то делать — be going to + глагол: I'm going to study."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о профессии мечты",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о профессии, о которой ты мечтаешь, по плану из урока. Используй would like to, enjoy + -ing, be good at + -ing, need to и be going to.",
          { answer: "Образец: I would like to be a programmer because I enjoy solving problems and working with computers. I am good at Maths and I like learning new things. I need to learn to use special programmes and improve my English. I am going to study computer science at college. I hope to get a job in a big IT company." },
        ),
        task(
          "speak-1",
          "Расскажи о профессии мечты вслух",
          "speak",
          "~2 мин",
          "Прочитай свой текст вслух 2 раза, затем расскажи его по памяти, не подглядывая. Старайся использовать связки because, so, and.",
          { audio: ["I would like to be a designer because I enjoy drawing.", "I am good at working with people.", "I am going to study design at college."] },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня дополни текст двумя новыми предложениями: какие качества тебе нужны и кем ты хочешь работать через пять лет.",
          { repeat: "2 подхода: сейчас и через 2 дня." },
        ),
      ],
    },
  ],
};
