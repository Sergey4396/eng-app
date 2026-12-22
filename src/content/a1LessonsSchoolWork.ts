// Урок A1 · Тема «Учёба и работа» (school-work).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SCHOOL_WORK_LESSON: CourseLesson = {
  slug: "school-work",
  title: "Учёба и работа",
  subtitle:
    "Учимся рассказывать о школе и работе: предметы и расписание, профессии и места работы, Present Simple, вопросы, have to и must, профессия мечты и текст о школе.",
  sections: [
    {
      itemId: "a1-school-work-01",
      title: "Школьные предметы, дни недели и части урока",
      summary: "Называем предметы, части урока и дни недели: Maths, English, Science, Art, PE, a timetable, a lesson, a break, a test.",
      blocks: [
        p(
          "В школе каждый день у нас разные уроки — lessons. В расписании — timetable — написано, какой предмет (subject) идёт первым, а когда перемена (break). Дни недели и названия предметов пишутся с заглавной буквы: Monday, English, Maths.",
        ),
        table(
          ["Предмет", "По-английски", "Пример"],
          [
            { cells: ["Математика", "Maths", "We have Maths on Monday."], audio: ["Maths"] },
            { cells: ["Английский язык", "English", "English is my favourite subject."], audio: ["English"] },
            { cells: ["Естествознание", "Science", "We have Science on Wednesday."], audio: ["Science"] },
            { cells: ["Рисование", "Art", "In Art we draw pictures."], audio: ["Art"] },
            { cells: ["Физкультура", "PE", "In PE we run and play football."], audio: ["PE"] },
            { cells: ["История", "History", "History is difficult for me."], audio: ["History"] },
          ],
        ),
        table(
          ["Часть урока / школы", "Перевод", "Пример"],
          [
            { cells: ["a timetable", "расписание", "Look at the timetable."], audio: ["a timetable"] },
            { cells: ["a lesson", "урок", "The lesson starts at nine."], audio: ["a lesson"] },
            { cells: ["a break", "перемена", "We play football in the break."], audio: ["a break"] },
            { cells: ["a test", "контрольная работа", "We have a test on Friday."], audio: ["a test"] },
            { cells: ["homework", "домашняя работа", "I do my homework after school."], audio: ["homework"] },
          ],
        ),
        note(
          "С днями недели используем предлог on: on Monday, on Friday. Сами дни недели: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Слово homework неисчисляемое: без артикля a.",
        ),
        quiz(
          [
            q(
              "На каком уроке дети бегают и играют в футбол?",
              ["Art", "PE", "Maths", "English"],
              1,
              "PE (physical education) — физкультура.",
            ),
            q("We have a test ___ Friday.", ["in", "at", "on", "to"], 2, "С днями недели предлог on: on Friday."),
            q(
              "Выбери слово, которое не является школьным предметом.",
              ["Maths", "Science", "break", "Art"],
              2,
              "break — перемена, а не предмет.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи предмет",
          "listen",
          "~2 мин",
          "Послушай 4 описания и запиши, о каком школьном предмете идёт речь.",
          {
            audio: [
              "We count and do sums in this lesson. It's Maths.",
              "We run and play football in this lesson. It's PE.",
              "We draw pictures in this lesson. It's Art.",
              "We read about the past in this lesson. It's History.",
            ],
            answer: "1. Maths\n2. PE\n3. Art\n4. History",
          },
        ),
        task(
          "write-1",
          "Составь своё расписание на понедельник",
          "write",
          "~3 мин",
          "Напиши 4 предложения о своём школьном дне: какие уроки, во сколько начинается первый урок, когда перемена, когда контрольная.",
          {
            answer:
              "Образец: We have Maths, English and Art on Monday. The first lesson starts at eight. We have a break at ten. We have a test on Friday.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своём школьном дне",
          "speak",
          "~2 мин",
          "Послушай образец и проговори 3–4 предложения о своей школе: предметы, любимый урок, время начала занятий.",
          {
            audio: [
              "We have five lessons on Monday.",
              "My favourite subject is English.",
              "The lesson starts at nine o'clock.",
              "We have a break at eleven.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-02",
      title: "Профессии: кто где работает",
      summary: "Называем профессии и места работы: a teacher — at school, a doctor — in a hospital, a cook — in a café.",
      blocks: [
        p(
          "О профессии человека говорим с глаголом be: My mum is a doctor. Перед названием профессии в единственном числе ставим артикль a или an. Потом добавляем, где человек работает: She works in a hospital.",
        ),
        table(
          ["Профессия", "Где работает", "Пример"],
          [
            { cells: ["a teacher", "at school", "My aunt is a teacher at school."], audio: ["a teacher"] },
            { cells: ["a doctor", "in a hospital", "My mum is a doctor. She works in a hospital."], audio: ["a doctor"] },
            { cells: ["a nurse", "in a hospital", "The nurse works in a hospital."], audio: ["a nurse"] },
            { cells: ["a cook", "in a café", "My uncle is a cook in a café."], audio: ["a cook"] },
            { cells: ["a driver", "—", "My dad is a driver."], audio: ["a driver"] },
            { cells: ["a shop assistant", "in a shop", "She is a shop assistant."], audio: ["a shop assistant"] },
            { cells: ["an engineer", "in an office, in a factory", "He is an engineer."], audio: ["an engineer"] },
            { cells: ["a programmer", "in an office, at home", "He is a programmer. He works at home."], audio: ["a programmer"] },
          ],
        ),
        note(
          "Артикль an ставим перед гласным звуком: an engineer, an actor, an artist. Перед согласным звуком — a: a cook, a nurse, a writer, a singer.",
        ),
        list([
          "Многие профессии образованы от глагола с помощью -er: teach → teacher, sing → singer, write → writer, drive → driver, work → worker.",
          "Особые случаи: cook (повар), nurse (медсестра), artist (художник), actor (актёр).",
          "С he / she глагол work получает -s: She works in a hospital.",
        ]),
        quiz(
          [
            q(
              "Кто работает в больнице?",
              ["a cook", "a nurse", "a driver", "a shop assistant"],
              1,
              "nurse — медсестра, она работает в больнице.",
            ),
            q("My sister is ___ engineer.", ["a", "an", "the", "—"], 1, "Перед гласным звуком ставим an."),
            q(
              "Какое предложение о профессии написано без ошибки?",
              [
                "My uncle is a cook. He works in a café.",
                "My uncle is cook. He works in a café.",
                "My uncle is a cook. He work in a café.",
                "My uncle is an cook. He works in a café.",
              ],
              0,
              "Перед профессией a; с he глагол work получает -s: works.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Кто это? Послушай и назови профессию",
          "listen",
          "~2 мин",
          "Послушай 4 описания и запиши профессию по-английски.",
          {
            audio: [
              "I work in a hospital. I help doctors. I am a nurse.",
              "I work in a café. I cook food. I am a cook.",
              "I work at school. I teach children. I am a teacher.",
              "I work in a shop. I help people buy things. I am a shop assistant.",
            ],
            answer: "1. a nurse\n2. a cook\n3. a teacher\n4. a shop assistant",
          },
        ),
        task(
          "write-1",
          "Вставь a или an",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя a или an:\n1. My mum is ___ doctor.\n2. I want to be ___ engineer.\n3. He is ___ actor.\n4. She is ___ shop assistant.\n5. My aunt is ___ artist.",
          { answer: "1. a\n2. an\n3. an\n4. a\n5. an" },
        ),
        task(
          "speak-1",
          "Расскажи о профессиях в семье",
          "speak",
          "~2 мин",
          "Скажи, кем работают 3 человека из твоей семьи или знакомых, и где они работают. Послушай образец.",
          {
            audio: [
              "My mum is a nurse. She works in a hospital.",
              "My dad is an engineer. He works in an office.",
              "My aunt is a teacher. She works at school.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-03",
      title: "Present Simple: рассказываем об учёбе и работе",
      summary: "Используем Present Simple с he / she / it: My mum works in a bank. She starts at nine.",
      blocks: [
        p(
          "О том, что происходит обычно, мы говорим в Present Simple. Если подлежащее he, she или it, глагол получает окончание -s: My mum works in a bank. She starts at nine.",
        ),
        table(
          ["Кто", "Глагол", "Пример"],
          [
            ["I / we / you / they", "work, study, start, have, go", "We study five days a week."],
            ["he / she / it", "works, studies, starts, has, goes", "She studies at school. He has lunch at twelve."],
          ],
        ),
        table(
          ["Правило", "Пример"],
          [
            ["Обычно + -s", "work → works, start → starts, like → likes"],
            ["После -s, -sh, -ch, -x, -o + -es", "go → goes, watch → watches"],
            ["Согласная + y → -ies", "study → studies, fly → flies"],
            ["Особая форма", "have → has"],
          ],
        ),
        note(
          "Отрицание в Present Simple строим с помощью don't / doesn't: My dad doesn't work on Saturday. I don't go to school on Sunday. После doesn't глагол без -s!",
        ),
        quiz(
          [
            q("My dad ___ in a factory.", ["work", "works", "working", "is work"], 1, "My dad = he → works."),
            q("She ___ at school.", ["study", "studies", "studys", "studeis"], 1, "y после согласной меняется на -ies: studies."),
            q("My brother ___ lunch at school.", ["have", "has", "haves", "having"], 1, "С he / she / it глагол have превращается в has."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в Present Simple",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. My mum ___ (work) in a bank.\n2. She ___ (start) at nine.\n3. My dad ___ (go) to work at eight.\n4. He ___ (have) lunch at twelve.\n5. My sister ___ (study) at school.\n6. She ___ (like) Art.",
          {
            answer: "1. works\n2. starts\n3. goes\n4. has\n5. studies\n6. likes",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. My dad work in a hospital.\n2. He start at eight.\n3. She study English.\n4. He have got a new job.\n5. My brother go to school.",
          {
            answer:
              "1. My dad works in a hospital.\n2. He starts at eight.\n3. She studies English.\n4. He has got a new job.\n5. My brother goes to school.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о школе или работе родителей",
          "speak",
          "~2 мин",
          "Проговори 4 предложения в Present Simple: где учишься ты, что ты изучаешь, где работает кто-то из родителей и во сколько он начинает работу.",
          {
            audio: [
              "I study at school. I study five days a week.",
              "My mum works in a bank. She starts at nine.",
              "My brother studies at school. He likes PE and Art.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-04",
      title: "Вопросы о школе и работе: who, what, where, when",
      summary: "Задаём вопросы с who, what, where, when и do / does: What's your favourite subject? Where does your dad work?",
      blocks: [
        p(
          "Чтобы узнать что-то о школе или работе, используем вопросительные слова: what (что, какой), who (кто), where (где), when (когда). В вопросах с do / does порядок слов такой: вопросительное слово → do / does → подлежащее → глагол.",
        ),
        table(
          ["Вопрос", "Ответ"],
          [
            { cells: ["What's your favourite subject?", "It's English."], audio: ["What's your favourite subject?"] },
            { cells: ["Who is your teacher?", "Mrs Brown."], audio: ["Who is your teacher?"] },
            { cells: ["Where does your dad work?", "He works in a hospital."], audio: ["Where does your dad work?"] },
            { cells: ["When do you have Maths?", "On Monday."], audio: ["When do you have Maths?"] },
            { cells: ["What time does the lesson start?", "At nine o'clock."], audio: ["What time does the lesson start?"] },
          ],
        ),
        note(
          "После does глагол теряет окончание -s: Where does your dad work? (не works). После do глагол тоже в начальной форме: When do you have English?",
        ),
        list([
          "С he / she / it → does: Where does she work? When does he start?",
          "С I / you / we / they → do: Where do you study? What do they like?",
          "С глаголом be (is / are) do и does не нужны: Who is your teacher? What is your favourite subject?",
        ]),
        quiz(
          [
            q("___ is your favourite subject? — English.", ["Who", "When", "What", "Where"], 2, "What — что / какой: спрашиваем о предмете."),
            q("Where ___ your dad work?", ["do", "does", "is", "are"], 1, "your dad = he → does."),
            q(
              "Выбери правильный вопрос о школе.",
              [
                "When does the lesson start?",
                "When does the lesson starts?",
                "When do the lesson start?",
                "When the lesson does start?",
              ],
              0,
              "does + подлежащее + глагол без -s: When does the lesson start?",
            ),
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
          "Составь вопросы из слов:\n1. what / favourite / your / is / subject ?\n2. where / your dad / does / work ?\n3. when / you / do / have / English ?\n4. who / your teacher / is ?",
          {
            answer:
              "1. What is your favourite subject?\n2. Where does your dad work?\n3. When do you have English?\n4. Who is your teacher?",
          },
        ),
        task(
          "speak-1",
          "Проведи интервью",
          "speak",
          "~3 мин",
          "Расспроси друга или родственника по вопросам из образца и запиши ответы. Потом расскажи о нём: His / Her favourite subject is…",
          {
            audio: [
              "What's your favourite subject?",
              "Who is your teacher?",
              "Where does your dad work?",
              "When do you have PE?",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах",
          "check",
          "~3 мин",
          "В каждом вопросе есть ошибка. Исправь её:\n1. Where your dad works?\n2. What does you like?\n3. When she does have Maths?\n4. Who your teacher is?",
          {
            answer:
              "1. Where does your dad work?\n2. What do you like?\n3. When does she have Maths?\n4. Who is your teacher?",
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-05",
      title: "Обязанности: have to и must",
      summary: "Говорим, что мы должны и что нельзя делать: I have to do my homework. You mustn't be late.",
      blocks: [
        p(
          "О своих обязанностях в школе и дома говорим с have to и must. I have to do my homework. — «Мне приходится делать домашнюю работу». I must be at school at eight. — «Я должен быть в школе в восемь».",
        ),
        table(
          ["Форма", "Кто", "Пример"],
          [
            ["have to", "I, you, we, they", "I have to do my homework."],
            ["has to", "he, she, it", "She has to get up at seven."],
            ["don't have to / doesn't have to", "все", "He doesn't have to go to school on Saturday."],
            ["must", "все", "You must be at school at eight."],
            ["mustn't", "все", "You mustn't be late."],
          ],
        ),
        note(
          "После have to, has to и must глагол ставим в начальной форме, без to и без -s: She has to get up early. You must be at school at eight. Нельзя сказать must to be.",
        ),
        list([
          "have to / has to — приходится, нужно (так сложились обстоятельства или правила).",
          "must — должен (строгое правило, обязанность).",
          "mustn't — нельзя, запрещено: You mustn't run in the classroom.",
          "don't have to — не обязательно: I don't have to get up early on Sunday.",
        ]),
        quiz(
          [
            q("I ___ do my homework every day.", ["have to", "has to", "must to", "am to"], 0, "С I используем have to + глагол."),
            q("You ___ be late for school!", ["mustn't", "don't have to", "must", "should"], 0, "mustn't — нельзя, запрещено: «Не опаздывай!»"),
            q("She ___ get up at seven.", ["have to", "has to", "must to", "have"], 1, "She → has to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь have to или has to",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя have to или has to:\n1. I ___ do my homework every day.\n2. My sister ___ get up at seven.\n3. We ___ wear a school uniform.\n4. He ___ be at school at eight.",
          { answer: "1. have to\n2. has to\n3. have to\n4. has to" },
        ),
        task(
          "write-2",
          "Вставь must или mustn't",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя must или mustn't:\n1. You ___ be at school at eight. (должен)\n2. You ___ be late. (нельзя)\n3. We ___ run in the classroom. (нельзя)\n4. I ___ do my homework. (должен)",
          { answer: "1. must\n2. mustn't\n3. mustn't\n4. must" },
        ),
        task(
          "speak-1",
          "Расскажи о правилах своей школы",
          "speak",
          "~2 мин",
          "Проговори 3–4 предложения о том, что ты должен и что нельзя делать в школе. Послушай образец.",
          {
            audio: [
              "I have to do my homework every day.",
              "We must be at school at eight.",
              "We mustn't run in the classroom.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-06",
      title: "Что я умею хорошо и что мне нравится в учёбе",
      summary: "Говорим о любимых предметах и умениях: I can draw well. I like English, but I don't like Maths. I'm good at Science.",
      blocks: [
        p(
          "Рассказать об учёбе помогают три конструкции: can + глагол (что я умею), like / don't like (что мне нравится) и be good at (в чём я хорош). I can draw well. I like English, but I don't like Maths. I'm good at Science.",
        ),
        table(
          ["Что говорим", "Конструкция", "Пример"],
          [
            ["Умение", "can + глагол (+ well)", "I can draw well. She can sing well."],
            ["Хорошо разбираюсь", "am / is / are good at + предмет", "I'm good at Science. He's good at Maths."],
            ["Нравится / не нравится", "like / don't like + предмет", "I like English. I don't like History."],
            ["Оценка предмета", "It's easy. / It's difficult.", "English is easy. Maths is difficult for me."],
          ],
        ),
        note(
          "Отрицание с like строим с помощью don't / doesn't: I don't like Maths. He doesn't like History. С he / she глагол like получает -s только в утверждении: She likes Art.",
        ),
        list([
          "I like English, but I don't like Maths.",
          "I'm good at Science.",
          "My friend is good at Art. She can draw well.",
          "English is easy for me. History is difficult for me.",
        ]),
        quiz(
          [
            q("I like English, ___ I don't like Maths.", ["and", "because", "but", "or"], 2, "but — но: противопоставляем любимый и нелюбимый предмет."),
            q(
              "Как правильно сказать, что ты хорошо разбираешься в естествознании?",
              ["I'm good at Science.", "I'm good in Science.", "I'm good on Science.", "I good at Science."],
              0,
              "be good at + предмет: I'm good at Science.",
            ),
            q("She ___ draw well.", ["can", "cans", "can to", "is can"], 0, "После can глагол без to и без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи, что тебе нравится в учёбе",
          "speak",
          "~2 мин",
          "Проговори 4 предложения: какой предмет нравится, какой не нравится, в чём ты хорош и что умеешь делать хорошо.",
          {
            audio: [
              "I like English, but I don't like Maths.",
              "I'm good at Science.",
              "I can draw well.",
            ],
          },
        ),
        task(
          "write-1",
          "Опиши себя как ученика",
          "write",
          "~3 мин",
          "Напиши 4 предложения по образцам: I like… / I don't like… / I'm good at… / I can… well.",
          {
            answer:
              "Образец: I like Art and English. I don't like Maths. I'm good at Science. I can draw well.",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I good at Art.\n2. She can sings well.\n3. He don't like Maths.\n4. I'm good in English.\n5. They likes Science.",
          {
            answer:
              "1. I'm good at Art.\n2. She can sing well.\n3. He doesn't like Maths.\n4. I'm good at English.\n5. They like Science.",
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-07",
      title: "Будущая профессия: I want to be a…",
      summary: "Говорим, кем хотим стать и почему: I want to be a doctor. I want to help people. I'm good at Science.",
      blocks: [
        p(
          "О профессии мечты говорим так: I want to be + профессия. Обязательно ставим артикль a или an: I want to be a doctor. I want to be an engineer. Затем объясняем почему: I want to help people. I like Maths and computers.",
        ),
        table(
          ["Профессия", "Почему", "Пример"],
          [
            ["a doctor", "I want to help people.", "I want to be a doctor. I'm good at Science."],
            ["a teacher", "I like children.", "I want to be a teacher. I like English."],
            ["an engineer", "I like Maths and computers.", "I want to be an engineer. I'm good at Maths."],
            ["a cook", "I like cooking.", "I want to be a cook. I like cooking."],
            ["a programmer", "I like computers.", "I want to be a programmer. I like computer games."],
            ["an actor", "I like films.", "I want to be an actor. I can sing and dance."],
          ],
        ),
        note(
          "После I want to be профессия всегда с артиклем: a doctor, a writer, an actor, an engineer. Слово people — «люди», оно всегда во множественном числе: help people, like people.",
        ),
        list([
          "I want to be a… — Я хочу стать…",
          "I want to help people. — Я хочу помогать людям.",
          "I like… / I'm good at… / I can… well. — объясняем свой выбор.",
          "I think it's a great job. — Я думаю, это отличная работа.",
        ]),
        quiz(
          [
            q("I want to ___ a doctor.", ["be", "am", "is", "being"], 0, "Конструкция want to be + профессия."),
            q("My friend wants to be ___ engineer.", ["a", "an", "the", "—"], 1, "engineer начинается с гласного звука → an."),
            q(
              "— Почему ты хочешь стать врачом? — ___ I want to help people.",
              ["But", "Because", "And", "Or"],
              1,
              "because — потому что; объясняем причину.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и назови профессию мечты",
          "listen",
          "~2 мин",
          "Послушай 4 сообщения и запиши, кем хочет стать каждый говорящий.",
          {
            audio: [
              "I like children and I'm good at English. I want to be a teacher.",
              "I like cooking. I want to be a cook.",
              "I like computers and Maths. I want to be a programmer.",
              "I want to help ill people. I want to be a nurse.",
            ],
            answer: "1. a teacher\n2. a cook\n3. a programmer\n4. a nurse",
          },
        ),
        task(
          "write-1",
          "Закончи предложения о профессии мечты",
          "write",
          "~3 мин",
          "Закончи предложения своими словами:\n1. I want to be ___.\n2. I want to ___.\n3. I'm good at ___.\n4. I like ___.",
          {
            answer:
              "Образец: I want to be an engineer. I want to build houses. I'm good at Maths. I like computers.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о профессии мечты",
          "speak",
          "~2 мин",
          "Проговори 4–5 предложений о профессии своей мечты: кем хочешь стать, почему, какой предмет тебе нравится и что ты умеешь. Послушай образец.",
          {
            audio: [
              "I want to be a doctor.",
              "I want to help people.",
              "I'm good at Science.",
              "I like Biology and I study hard.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-08",
      title: "Рассказываю о школе или работе",
      summary: "Составляем рассказ из 6–7 предложений о своей школе: предметы, расписание, любимый урок, обязанности.",
      blocks: [
        p(
          "Рассказ о школе — это 6–7 простых предложений. Не нужно придумывать длинные фразы: говорим коротко, но добавляем подробности — какие предметы, в какие дни, что нравится и что приходится делать.",
        ),
        list(
          [
            "1) Какая у меня школа: My school is big. / My school is small.",
            "2) Сколько дней учусь: I study five days a week.",
            "3) Сколько уроков: I have five or six lessons every day.",
            "4) Любимый предмет: My favourite subject is History.",
            "5) Что нравится и не нравится: I like History, but I don't like Maths.",
            "6) Обязанности: I have to do my homework every day.",
            "7) Отношение: I like my school.",
          ],
          true,
        ),
        table(
          ["Начало рассказа", "Пример"],
          [
            ["О школе", "My school is big. I study five days a week."],
            ["О предметах", "My favourite subject is History. We have History on Tuesday."],
            ["О перемене", "We have a break at eleven. I play football in the break."],
            ["О правилах", "We must be at school at eight. We mustn't be late."],
          ],
        ),
        note(
          "Не забывай про -s у глаголов с he / she / it и про окончание -s у существительных во множественном числе: My sister likes Art. I have five lessons on Monday.",
        ),
        quiz(
          [
            q(
              "Выбери правильное начало рассказа о школе.",
              [
                "My school is big. I study five days a week.",
                "My school big. I study five days a week.",
                "My school is big. I study five days in week.",
                "My school is big. I am study five days a week.",
              ],
              0,
              "Нужен глагол is и предлог-фраза five days a week.",
            ),
            q("We have Maths ___ Tuesday.", ["in", "on", "at", "of"], 1, "С днями недели предлог on."),
            q("My sister ___ Art.", ["like", "likes", "liking", "is like"], 1, "My sister = she → likes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о своей школе",
          "speak",
          "~3 мин",
          "Проговори 6–7 предложений о своей школе по плану из урока. Послушай образец.",
          {
            audio: [
              "My school is big.",
              "I study five days a week.",
              "My favourite subject is History.",
              "I like History, but I don't like Maths.",
              "I have to do my homework every day.",
              "I like my school.",
            ],
          },
        ),
        task(
          "write-1",
          "Напиши рассказ о школе",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своей школе по плану. Проверь: есть ли -s у глаголов с he / she / it, правильные ли предлоги on / at.",
          {
            answer:
              "Образец: My school is big. I study five days a week. I have five or six lessons every day. My favourite subject is History. We have History on Tuesday and Thursday. I have to do my homework every day. I like my school.",
          },
        ),
        task(
          "check-1",
          "Найди 4 ошибки в рассказе",
          "check",
          "~3 мин",
          "В рассказе 4 ошибки. Найди и исправь их:\nMy school is big. I study five days a week. My favourite subject is History. We has History on Tuesday. I likes my school. My friend don't like Maths. We must to wear a uniform.",
          {
            answer:
              "1. We has → We have\n2. I likes → I like\n3. My friend don't → My friend doesn't\n4. We must to wear → We must wear\n\nИсправленный текст: My school is big. I study five days a week. My favourite subject is History. We have History on Tuesday. I like my school. My friend doesn't like Maths. We must wear a uniform.",
          },
        ),
      ],
    },
    {
      itemId: "a1-school-work-09",
      title: "Пишу «Моя школа» или «Профессия моей мечты»",
      summary: "Пишем короткий текст из 5–6 предложений по плану и проверяем его по чек-листу.",
      blocks: [
        p(
          "Письменный текст отличается от устного рассказа только тем, что его можно проверить и исправить. Сначала пишем черновик по плану, затем проверяем по чек-листу: заглавные буквы, точки, артикли и окончания глаголов.",
        ),
        table(
          ["План текста «Профессия моей мечты»", "Пример"],
          [
            ["1. Кем хочу стать", "I want to be an engineer."],
            ["2. Почему мне это нравится", "I like Maths and computers."],
            ["3. Что я хорошо умею", "I can draw well. I'm good at Maths."],
            ["4. Как я готовлюсь", "I study hard at school."],
            ["5. Вывод", "I think it's a great job."],
          ],
        ),
        note(
          "Чек-лист перед сдачей текста: 1) каждое предложение с заглавной буквы и с точкой; 2) перед профессией стоит a или an; 3) с he / she глагол имеет -s; 4) после like стоит существительное или глагол с -ing; 5) нет лишнего to после must и can.",
        ),
        list([
          "I want to be an engineer. — Я хочу стать инженером.",
          "I like Maths and computers. — Мне нравится математика и компьютеры.",
          "I study hard at school. — Я усердно учусь в школе.",
          "I think it's a great job. — Я думаю, это отличная профессия.",
        ]),
        quiz(
          [
            q(
              "Какое предложение лучше всего подойдёт для текста «Профессия моей мечты»?",
              ["I want to be an engineer.", "I am engineer.", "I want to engineer.", "I want to be engineer."],
              0,
              "Нужны to be и артикль an: I want to be an engineer.",
            ),
            q(
              "Что обязательно проверить в тексте о профессии?",
              [
                "артикль a / an перед названием профессии",
                "что после like стоит to",
                "что после must стоит to",
                "что с he стоит have",
              ],
              0,
              "Профессия в единственном числе всегда с артиклем: a doctor, an actor.",
            ),
            q(
              "Выбери предложение без ошибки.",
              [
                "I like Maths and computers.",
                "I likes Maths and computers.",
                "I like Maths and computer.",
                "I am like Maths and computers.",
              ],
              0,
              "I like + существительные; computers во множественном числе.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Профессия моей мечты»",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока: кем хочешь стать, почему, что хорошо умеешь, как готовишься и небольшой вывод.",
          {
            answer:
              "Образец: I want to be an engineer. I like Maths and computers. I'm good at Maths and I can draw well. I study hard at school. I think it's a great job.",
          },
        ),
        task(
          "speak-1",
          "Прочитай текст вслух",
          "speak",
          "~2 мин",
          "Прочитай свой текст вслух 2 раза: сначала медленно, потом в обычном темпе. Послушай образец и сравни с ним свой текст.",
          {
            audio: [
              "I want to be an engineer.",
              "I like Maths and computers.",
              "I'm good at Maths and I can draw well.",
              "I study hard at school.",
            ],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю или проверь по чек-листу из урока. Обратите внимание на артикли a / an, окончания -s и порядок слов в предложениях.",
        ),
      ],
    },
  ],
};
