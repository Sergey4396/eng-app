// Урок B1.1 · Тема «Экзамены и изучение языков» (education).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const EDUCATION_LESSON: CourseLesson = {
  slug: "education",
  title: "Экзамены и изучение языков",
  subtitle:
    "Говорим о школе, вузе, экзаменах и способах изучения языков, различаем Present Perfect и Past Simple, задаём вопросы Have you ever…? и Did you…? и пишем текст «Как я изучаю английский».",
  sections: [
    {
      itemId: "b1a-education-01",
      title: "Present Perfect и Past Simple в рассказе об учёбе",
      summary: "Различаем Present Perfect (результат, опыт, незаконченный период) и Past Simple (законченное действие с точным временем).",
      blocks: [
        p(
          "Когда мы рассказываем об учёбе, важно правильно выбирать время. Present Perfect (have / has + третья форма глагола) связывает прошлое с настоящим: результат важен сейчас или период ещё не закончился. Past Simple описывает законченное действие в прошлом с точным временем: yesterday, last week, in 2021.",
        ),
        table(
          ["Present Perfect", "Past Simple"],
          [
            { cells: ["I have passed three exams this month. (месяц ещё идёт)", "I passed my Maths exam yesterday. (точное время)"], audio: ["I have passed three exams this month.", "I passed my Maths exam yesterday."] },
            { cells: ["She has done all her homework. (результат сейчас)", "She did her homework two hours ago."], audio: ["She has done all her homework.", "She did her homework two hours ago."] },
            { cells: ["We have already written the essay. (уже)", "We wrote the essay on Monday."], audio: ["We have already written the essay.", "We wrote the essay on Monday."] },
            { cells: ["Have you ever been to London? (опыт)", "When did you go there?"], audio: ["Have you ever been to London?", "When did you go there?"] },
            { cells: ["He has never failed an exam. (опыт)", "He failed his driving test last year."], audio: ["He has never failed an exam.", "He failed his driving test last year."] },
          ],
        ),
        note(
          "Слова-подсказки: already, just, yet, ever, never, this week / month / year, so far, twice → Present Perfect; yesterday, last week, in 2021, two days ago, when I was five, on Monday → Past Simple. Нельзя сказать I have passed the exam yesterday. Правильно: I passed the exam yesterday.",
        ),
        list([
          "write – wrote – written, take – took – taken, do – did – done",
          "see – saw – seen, get – got – got, be – was / were – been",
          "study – studied – studied, pass – passed – passed, read – read – read",
          "I have studied three new topics this week. — I studied a new topic on Monday.",
        ]),
        quiz(
          [
            q("I ___ three exams this month.", ["have passed", "passed", "pass", "was passing"], 0, "this month — незаконченный период, поэтому Present Perfect: have passed."),
            q("I ___ my Maths exam yesterday.", ["passed", "have passed", "pass", "have pass"], 0, "yesterday — точное время в прошлом, поэтому Past Simple: passed."),
            q("She ___ all her homework already.", ["has done", "did", "does", "was doing"], 0, "already — подсказка Present Perfect: has done."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери Present Perfect или Past Simple",
          "write",
          "~3 мин",
          "Раскрой скобки:\n1. I ___ (finish) my homework an hour ago.\n2. She ___ (write) two essays this week.\n3. We ___ (not / see) this film yet.\n4. They ___ (take) three exams last month.\n5. ___ you ever ___ (be) to London?",
          { answer: "1. finished\n2. has written\n3. haven't seen\n4. took\n5. Have … been" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I have passed my exam yesterday.\n2. She has wrote two essays this week.\n3. Did you ever been to London?\n4. We didn't finished the test yet.",
          { answer: "1. I passed my exam yesterday.\n2. She has written two essays this week.\n3. Have you ever been to London?\n4. We haven't finished the test yet." },
        ),
        task(
          "speak-1",
          "Что я сделал в учёбе",
          "speak",
          "~2 мин",
          "Скажи по 2 предложения в Present Perfect (что ты сделал за эту неделю / месяц) и в Past Simple (что ты сделал вчера или на прошлой неделе).",
          { audio: ["I have learned ten new words this week.", "I have finished two projects this month.", "Yesterday I wrote a test in Maths.", "Last week I read a short story in English."] },
        ),
      ],
    },
    {
      itemId: "b1a-education-02",
      title: "Present Perfect: результат и опыт, Past Simple: факт с точным временем",
      summary: "Используем Present Perfect для результата и жизненного опыта, а Past Simple — для факта с точным временем и деталей истории.",
      blocks: [
        p(
          "Present Perfect нужен, когда результат прошлого действия важен сейчас (I've lost my notebook, so I can't do my homework) или когда мы говорим об опыте в жизни без точного времени (She has studied three foreign languages). Past Simple — когда называем точное время или рассказываем подробности (I learned to read at the age of five).",
        ),
        table(
          ["Значение", "Время", "Пример"],
          [
            { cells: ["Результат сейчас", "Present Perfect", "I've lost my notebook, so I can't do my homework."], audio: ["I've lost my notebook, so I can't do my homework."] },
            { cells: ["Опыт в жизни", "Present Perfect", "She has studied three foreign languages."], audio: ["She has studied three foreign languages."] },
            { cells: ["Факт с точным временем", "Past Simple", "I learned to read at the age of five."], audio: ["I learned to read at the age of five."] },
            { cells: ["Детали истории", "Past Simple", "I passed the exam. I was very happy and called my mum."], audio: ["I passed the exam. I was very happy and called my mum."] },
            { cells: ["Новое достижение", "Present Perfect", "He has learned a lot this year."], audio: ["He has learned a lot this year."] },
          ],
        ),
        note(
          "Опыт и детали: Have you ever studied French? — Yes, I have. I studied it at school. When did you study it? — Two years ago. Сначала Present Perfect спрашивает об опыте, затем Past Simple уточняет детали. Сравни: He has failed his test, so he is upset. (результат) — He failed his test last Friday. (когда именно).",
        ),
        list([
          "I've learned a lot this year. — I learned to read at the age of five.",
          "He has failed his test, so he is upset. — He failed his test last Friday.",
          "Have you ever met a famous person? — Yes, I have. I met a famous writer at a book festival last year.",
          "She hasn't done her homework, so she can't go out. — She did her homework after lunch.",
        ]),
        quiz(
          [
            q("I ___ a lot this year.", ["have learned", "learned", "learn", "was learning"], 0, "this year — незаконченный период, результат к настоящему: have learned."),
            q("I ___ to read at the age of five.", ["learned", "have learned", "have learn", "learn"], 0, "at the age of five — точное время в прошлом: learned."),
            q("— ___ you ever ___ a horse? — Yes, I have.", ["Have … ridden", "Did … ride", "Have … rode", "Did … ridden"], 0, "ever → Present Perfect: Have you ever ridden…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опыт и детали",
          "write",
          "~3 мин",
          "Закончи предложения в правильном времени:\n1. I ___ (learn) a lot of new words this month.\n2. She ___ (study) French when she was ten.\n3. He ___ (lose) his notebook, so he can't do his homework.\n4. We ___ (visit) three museums last summer.",
          { answer: "1. have learned\n2. studied\n3. has lost\n4. visited" },
        ),
        task(
          "speak-1",
          "Мой учебный опыт",
          "speak",
          "~2 мин",
          "Расскажи о своём опыте: один факт из прошлого с точным временем (Past Simple) и один результат, который важен сейчас (Present Perfect).",
          { audio: ["I started learning English at the age of seven.", "I have learned many new words this year.", "I failed a Maths test last year, so I studied harder.", "I have passed all my tests this term."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. I have learned to read at the age of five.\n2. He has failed his test last Friday.\n3. She didn't done her homework yet.\n4. Have you ever went to Italy?",
          { answer: "1. I learned to read at the age of five.\n2. He failed his test last Friday.\n3. She hasn't done her homework yet.\n4. Have you ever been to Italy?" },
        ),
      ],
    },
    {
      itemId: "b1a-education-03",
      title: "Вопросы о прошлом: Have you ever…? Did you…?",
      summary: "Задаём вопросы об опыте (Have you ever…?) и о конкретных событиях в прошлом (Did you…?), правильно отвечаем на них.",
      blocks: [
        p(
          "Вопрос Have you ever + третья форма глагола? спрашивает об опыте в жизни — без точного времени: Have you ever studied a foreign language? Did you + начальная форма глагола? спрашивает о конкретном событии в прошлом: Did you study French at school? В ответах повторяем вспомогательный глагол: Yes, I have. / No, I haven't. / Yes, I did. / No, I didn't.",
        ),
        table(
          ["Вопрос", "Когда используем", "Ответ"],
          [
            { cells: ["Have you ever studied a foreign language?", "опыт в жизни", "Yes, I have. / No, I haven't."], audio: ["Have you ever studied a foreign language?", "Yes, I have."] },
            { cells: ["Did you study French at school?", "конкретное место и время", "Yes, I did. / No, I didn't."], audio: ["Did you study French at school?", "Yes, I did."] },
            { cells: ["Have you finished your essay?", "результат важен сейчас", "Yes, I have. It's on your desk."], audio: ["Have you finished your essay?", "Yes, I have."] },
            { cells: ["When did you finish it?", "точное время", "I finished it an hour ago."], audio: ["When did you finish it?", "I finished it an hour ago."] },
            { cells: ["Have you ever written a poem in English?", "опыт", "No, I haven't."], audio: ["Have you ever written a poem in English?", "No, I haven't."] },
          ],
        ),
        note(
          "После ever используем третью форму глагола: Have you ever written…? (не Have you ever wrote…?). В ответе с never не ставим ещё одно отрицание: I have never been to Paris. (не I haven't never been). В вопросе с did — начальная форма: Did you take the exam? (не Did you took).",
        ),
        list([
          "Have you ever…been to an English-speaking country? / tried Japanese food? / met a famous person?",
          "Did you…have English lessons yesterday? / pass your test last week? / do your homework at the weekend?",
          "— Have you ever studied Spanish? — Yes, I have. I studied it for two years.",
          "— When did you study Spanish? — I studied it two years ago.",
        ]),
        quiz(
          [
            q("___ you ever ___ a poem in English?", ["Have … written", "Did … wrote", "Have … wrote", "Did … written"], 0, "ever → Present Perfect; write – wrote – written → Have you ever written…?"),
            q("___ you study French at school?", ["Did", "Have", "Do", "Are"], 0, "Конкретное место и время в прошлом → Did you study…?"),
            q("— Have you ever been to London? — Yes, I ___.", ["have", "did", "am", "was"], 0, "Короткий ответ на вопрос с Have…? — Yes, I have."),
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
          "Составь вопросы из слов:\n1. you / ever / be / to London ?\n2. you / study / French / at school ?\n3. you / ever / write / a poem / in English ?\n4. you / pass / your last test ?",
          { answer: "1. Have you ever been to London?\n2. Did you study French at school?\n3. Have you ever written a poem in English?\n4. Did you pass your last test?" },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~3 мин",
          "Задай вслух 2 вопроса с Have you ever…? и 2 вопроса с Did you…? о своей учёбе и сам(а) ответь на них.",
          { audio: ["Have you ever studied a foreign language? — Yes, I have.", "Have you ever written a story in English? — No, I haven't.", "Did you have English yesterday? — Yes, I did.", "Did you pass your last test? — Yes, I did."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки в вопросах:\n1. Have you ever wrote a poem?\n2. Did you went to school yesterday?\n3. Did you ever been to Italy?\n4. Have you finished your homework ago?",
          { answer: "1. Have you ever written a poem?\n2. Did you go to school yesterday?\n3. Have you ever been to Italy?\n4. Have you finished your homework? / Did you finish your homework an hour ago?" },
        ),
      ],
    },
    {
      itemId: "b1a-education-04",
      title: "Уровни и ступени образования",
      summary: "Называем этапы обучения: primary school, secondary school, college, university, a degree, a bachelor's degree, a master's degree.",
      blocks: [
        p(
          "Система образования в Великобритании и других странах состоит из нескольких ступеней: primary school (начальная школа), secondary school (средняя школа), college (колледж) и university (университет). В вузе получают a degree (диплом о высшем образовании, учёную степень): сначала a bachelor's degree (степень бакалавра), потом a master's degree (степень магистра).",
        ),
        table(
          ["Этап", "Английский", "Пример"],
          [
            { cells: ["Начальная школа", "primary school", "Children start primary school at the age of five or six."], audio: ["primary school", "Children start primary school at the age of five or six."] },
            { cells: ["Средняя школа", "secondary school", "In Britain, children go to secondary school at the age of eleven."], audio: ["secondary school", "In Britain, children go to secondary school at the age of eleven."] },
            { cells: ["Колледж", "college", "My cousin studies at college and wants to be a designer."], audio: ["college", "My cousin studies at college and wants to be a designer."] },
            { cells: ["Университет", "university", "She is going to study at university next year."], audio: ["university", "She is going to study at university next year."] },
            { cells: ["Высшее образование", "higher education", "He wants to get higher education in another city."], audio: ["higher education", "He wants to get higher education in another city."] },
            { cells: ["Степень бакалавра", "a bachelor's degree", "After four years at university she got a bachelor's degree."], audio: ["a bachelor's degree", "After four years at university she got a bachelor's degree."] },
            { cells: ["Степень магистра", "a master's degree", "He is doing a master's degree in Computer Science."], audio: ["a master's degree", "He is doing a master's degree in Computer Science."] },
            { cells: ["Окончить вуз", "graduate from university", "She graduated from university last year."], audio: ["graduate", "She graduated from university last year."] },
          ],
        ),
        note(
          "С глаголами go to, study at, start слово school, college, university употребляем без артикля: go to school, at university, start school. Артикль the нужен, если речь о конкретном здании: I'm going to the school to talk to the teacher. Степени: a bachelor's degree in History, a master's degree in Economics.",
        ),
        list([
          "start school — пойти в школу",
          "go to secondary school — учиться в средней школе",
          "study at university — учиться в университете",
          "get a degree — получить диплом",
          "win a scholarship — выиграть стипендию",
          "graduate from university — окончить университет",
        ]),
        quiz(
          [
            q("Children in Britain usually go to ___ school at the age of eleven.", ["secondary", "higher", "primary", "online"], 0, "secondary school — средняя школа, в Англии начинается в 11 лет."),
            q("She is going to study at ___ next year.", ["university", "the university", "an university", "universities"], 0, "study at university — учиться в университете, без артикля."),
            q("After four years at university, he got a ___ degree.", ["bachelor's", "master's", "primary", "secondary"], 0, "Первая ступень высшего образования — a bachelor's degree."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расставь ступени по порядку",
          "write",
          "~2 мин",
          "Расставь этапы образования по порядку (от самого раннего к самому позднему):\nuniversity, primary school, master's degree, secondary school, bachelor's degree, college",
          { answer: "1. primary school\n2. secondary school\n3. college\n4. university\n5. bachelor's degree\n6. master's degree" },
        ),
        task(
          "speak-1",
          "Мой путь в образовании",
          "speak",
          "~2 мин",
          "Расскажи вслух о своём обучении: в каком классе ты сейчас, какие этапы уже прошёл(прошла), куда хочешь поступить и какую степень хочешь получить.",
          { audio: ["I study at secondary school.", "I have been at school for nine years.", "I want to study at university and get a bachelor's degree.", "Then I would like to do a master's degree." ] },
        ),
        task(
          "check-1",
          "Вставь пропущенное слово",
          "check",
          "~2 мин",
          "Вставь слово: degree, graduate, secondary, higher, university.\n1. My sister wants to get ___ education.\n2. In Britain children go to ___ school at the age of eleven.\n3. He is going to study at ___ next year.\n4. She got a bachelor's ___ in History.\n5. I want to ___ from university with good marks.",
          { answer: "1. higher\n2. secondary\n3. university\n4. degree\n5. graduate" },
        ),
      ],
    },
    {
      itemId: "b1a-education-05",
      title: "Экзамены и результаты",
      summary: "Говорим об экзаменах: take an exam, pass an exam, fail an exam, get good marks, revise for a test.",
      blocks: [
        p(
          "Глаголы take, pass и fail различаются по смыслу: take an exam — сдавать экзамен (садиться за него), pass an exam — успешно сдать, fail an exam — завалить. Слово marks (BrE) значит «оценки»: get good marks in a subject. Готовиться к контрольной — revise for a test.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["take an exam", "сдавать экзамен (процесс)", "We are going to take four exams this term."], audio: ["take an exam", "We are going to take four exams this term."] },
            { cells: ["pass an exam", "сдать экзамен (успешно)", "She passed all her exams with good marks."], audio: ["pass an exam", "She passed all her exams with good marks."] },
            { cells: ["fail an exam", "завалить экзамен", "He failed his exam and had to take it again."], audio: ["fail an exam", "He failed his exam and had to take it again."] },
            { cells: ["get good marks", "получать хорошие оценки", "I usually get good marks in English."], audio: ["get good marks", "I usually get good marks in English."] },
            { cells: ["revise for a test", "готовиться к контрольной", "I need to revise for the History test tonight."], audio: ["revise for a test", "I need to revise for the History test tonight."] },
            { cells: ["retake an exam", "пересдавать экзамен", "She is going to retake the exam next month."], audio: ["retake an exam", "She is going to retake the exam next month."] },
            { cells: ["do well in an exam", "хорошо сдать экзамен", "He didn't study much, but he did well in the exam."], audio: ["do well in an exam"] },
          ],
        ),
        note(
          "Не путай take и pass: «Я сдаю экзамен завтра» — I'm taking an exam tomorrow (не I'm passing — это «я сдаю успешно»). Оценки: get good / bad marks IN a subject (не on). «Провалить» — fail, а «не сдать» — not pass / didn't pass.",
        ),
        list([
          "I have to take a Maths exam next week.",
          "She revised for the test all weekend and passed it with a good mark.",
          "He failed his first driving test, but he didn't give up.",
          "How many exams are you taking this term?",
          "I did badly in the test, so I need to revise more.",
        ]),
        quiz(
          [
            q("Don't worry — I'm sure you will ___ the exam.", ["pass", "take", "fail", "revise"], 0, "pass the exam — успешно сдать экзамен."),
            q("I didn't study, so I ___ the test.", ["failed", "passed", "got", "took"], 0, "Не готовился и завалил: failed the test."),
            q("Our teacher says we should ___ the test two days before it.", ["revise for", "pass", "fail", "take"], 0, "revise for a test — готовиться к контрольной."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь take, pass, fail или revise",
          "write",
          "~2 мин",
          "Вставь подходящий глагол в нужной форме:\n1. I'm going to ___ my English exam tomorrow.\n2. She didn't study, so she ___ the test.\n3. I always ___ for tests two days before them.\n4. He studied hard and ___ all his exams with good marks.",
          { answer: "1. take\n2. failed\n3. revise\n4. passed" },
        ),
        task(
          "listen-1",
          "Послушай и определи результат",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши для каждого: сдал(а) успешно или провалил(а) экзамен.",
          { audio: ["She passed all her exams with good marks.", "He failed his Maths test, so he is going to retake it.", "I revised all weekend and did well in the exam.", "They didn't pass the test because they didn't revise."], answer: "1. Сдала успешно\n2. Провалил\n3. Сдал хорошо\n4. Не сдали" },
        ),
        task(
          "speak-1",
          "Мои экзамены",
          "speak",
          "~2 мин",
          "Расскажи вслух о своих экзаменах и контрольных: какие экзамены ты сдаёшь в этом году, как ты готовишься и как обычно сдаёшь их.",
          { audio: ["I am taking four exams this term.", "I usually revise for tests a week before them.", "I get good marks in English because I study every day.", "Last month I passed a Maths test."] },
        ),
      ],
    },
    {
      itemId: "b1a-education-06",
      title: "Способы изучения языка",
      summary: "Называем способы учить язык: memorise words, practise pronunciation, take notes, look up words in a dictionary.",
      blocks: [
        p(
          "У каждого свои способы учить иностранный язык. Одни запоминают слова (memorise words), другие тренируют произношение (practise pronunciation), ведут записи (take notes, make notes) или ищут незнакомые слова в словаре (look up words in a dictionary).",
        ),
        table(
          ["Способ", "Английская фраза", "Что помогает развивать"],
          [
            { cells: ["запоминать слова", "memorise words", "словарный запас (vocabulary)"], audio: ["memorise words"] },
            { cells: ["тренировать произношение", "practise pronunciation", "говорение (speaking)"], audio: ["practise pronunciation"] },
            { cells: ["вести записи, конспектировать", "take notes", "память и понимание"], audio: ["take notes"] },
            { cells: ["делать пометки", "make notes", "повторение материала"], audio: ["make notes"] },
            { cells: ["искать слова в словаре", "look up words in a dictionary", "чтение (reading)"], audio: ["look up words in a dictionary"] },
            { cells: ["повторять материал", "revise", "подготовка к экзаменам"], audio: ["revise"] },
            { cells: ["читать вслух", "read aloud", "беглость речи (fluency)"], audio: ["read aloud"] },
          ],
        ),
        note(
          "Полезные сочетания: look up a word IN a dictionary (не look for — это «искать» вообще), listen TO songs in English, watch films IN English, practise pronunciation BY repeating after the speaker. Глагол practise в британском английском пишется с s, а существительное practice — с c.",
        ),
        list([
          "I memorise five new words every day.",
          "I practise pronunciation by repeating after the speaker.",
          "I look up new words in a dictionary or in an app.",
          "I take notes during the lesson and make notes before tests.",
          "Reading aloud every day helps me develop fluency.",
        ]),
        quiz(
          [
            q("When I see a new word, I ___ it up in a dictionary.", ["look", "look for", "find", "search"], 0, "look up a word in a dictionary — искать слово в словаре."),
            q("To improve my pronunciation, I ___ repeating after the speaker.", ["practise", "make", "do", "take"], 0, "practise pronunciation / practise repeating — тренировать произношение."),
            q("I always ___ new words by repeating them aloud.", ["memorise", "revise", "graduate", "fail"], 0, "memorise words — запоминать слова наизусть."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери способ",
          "write",
          "~2 мин",
          "Вставь подходящую фразу: memorise, practise pronunciation, look up, take notes, revise.\n1. I don't know this word. Let's ___ it up in a dictionary.\n2. I ___ five new words every day.\n3. We ___ new grammar rules before tests.\n4. I ___ by repeating after the audio.\n5. I ___ during the lesson so I can remember everything.",
          { answer: "1. look\n2. memorise\n3. revise\n4. practise pronunciation\n5. take notes" },
        ),
        task(
          "speak-1",
          "Что помогает мне учить английский",
          "speak",
          "~2 мин",
          "Назови 4 способа, которые помогают тебе учить английский, и объясни, почему они тебе нравятся. Используй фразы из таблицы.",
          { audio: ["I memorise ten new words every day.", "I practise pronunciation by repeating after the speaker.", "I watch films in English to learn new phrases.", "I look up new words in a dictionary."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I look for new words in my dictionary.\n2. He practise pronunciation every day.\n3. We listen English songs in the morning.\n4. She always take notes at the lesson.",
          { answer: "1. I look up new words in my dictionary.\n2. He practises pronunciation every day.\n3. We listen to English songs in the morning.\n4. She always takes notes at the lesson." },
        ),
      ],
    },
    {
      itemId: "b1a-education-07",
      title: "Мои учебные привычки",
      summary: "Описываем, как мы учимся: I usually revise…, I find it difficult to concentrate, I try to…",
      blocks: [
        p(
          "Учебные привычки — это то, как мы обычно занимаемся. Чтобы описать их, используем Present Simple с наречиями частоты (usually, often, sometimes, never) и фразы I try to…, I find it difficult to…, It helps me to….",
        ),
        table(
          ["Полезная фраза", "Пример"],
          [
            { cells: ["I usually…", "I usually revise a week before an exam."], audio: ["I usually revise a week before an exam."] },
            { cells: ["I sometimes find it difficult to…", "I sometimes find it difficult to concentrate in the evening."], audio: ["I sometimes find it difficult to concentrate in the evening."] },
            { cells: ["I try to…", "I try to study in a quiet place."], audio: ["I try to study in a quiet place."] },
            { cells: ["I never…", "I never leave everything till the last night."], audio: ["I never leave everything till the last night."] },
            { cells: ["It helps me to…", "It helps me to make a short plan for each day."], audio: ["It helps me to make a short plan for each day."] },
          ],
        ),
        note(
          "Запомни конструкцию find it difficult to + глагол: I find it difficult to concentrate. (не I find difficult to concentrate). Наречия частоты usually, often, sometimes, never стоят перед смысловым глаголом (I usually revise), но после be (I am usually tired). «Каждый день» — every day (два слова), а everyday — прилагательное «повседневный».",
        ),
        list([
          "Хорошие привычки: make a study plan, revise regularly, take short breaks, turn off the phone, ask questions, study with a friend.",
          "Плохие привычки: leave everything till the last moment, study all night before an exam, check social media every five minutes.",
          "I always turn off my phone when I do my homework.",
          "After 40 minutes of study I take a short break.",
        ]),
        quiz(
          [
            q("I find it difficult ___ on my homework when my phone is on.", ["to concentrate", "concentrate", "concentrating", "concentrate to"], 0, "find it difficult to + глагол: to concentrate."),
            q("I ___ revise a week before an exam.", ["usually", "usual", "am usually", "used to"], 0, "usually ставим перед смысловым глаголом: I usually revise."),
            q("Выбери правильное предложение об учебной привычке.", ["I never leave my homework till the last night.", "I never leaves my homework till the last night.", "I don't never leave my homework till the last night.", "I never leaving my homework till the last night."], 0, "never + глагол без -s: I never leave."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои учебные привычки",
          "write",
          "~3 мин",
          "Напиши 5 предложений о своих учебных привычках. Используй usually, sometimes, never, I find it difficult to…, I try to….",
          { answer: "Образец: I usually revise for tests a week before them. I sometimes find it difficult to concentrate in the evening. I never leave my homework till the last night. I try to study in a quiet room and turn off my phone. After 40 minutes of study I take a short break." },
        ),
        task(
          "speak-1",
          "Хорошая и плохая привычка",
          "speak",
          "~2 мин",
          "Расскажи о своей хорошей и плохой учебной привычке и объясни, что помогает тебе учиться лучше.",
          { audio: ["I usually make a plan for the week.", "I sometimes find it difficult to concentrate when my phone is on.", "I try to study in a quiet place.", "It helps me to take short breaks."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I find difficult to concentrate in the evening.\n2. She usually revise a week before an exam.\n3. I never leaves my homework till the last night.\n4. I am usually study in my room.",
          { answer: "1. I find it difficult to concentrate in the evening.\n2. She usually revises a week before an exam.\n3. I never leave my homework till the last night.\n4. I usually study in my room." },
        ),
      ],
    },
    {
      itemId: "b1a-education-08",
      title: "Рассказываю о своём обучении и планах",
      summary: "Собираем рассказ из 6–7 предложений: школа, любимый предмет, достижения, трудности и планы на будущее.",
      blocks: [
        p(
          "Рассказ о своём обучении — это 6–7 предложений, в которых есть прошлое (сколько лет учишься, что было трудно), настоящее (любимый предмет, как учишься сейчас) и будущее (кем хочешь стать, где хочешь учиться). Для прошлого используем Present Perfect и Past Simple, для планов — want to, would like to, be going to.",
        ),
        list(
          [
            "1) I have been at school for nine years. (for + период)",
            "2) My favourite subject is History.",
            "3) This year I have… / I have learned… (Present Perfect)",
            "4) At first I found… difficult, but then I… (Past Simple)",
            "5) I want to study… at university. / I'd like to become…",
            "6) I am going to… / I hope to… (планы)",
            "7) I think education is important because…",
          ],
          true,
        ),
        table(
          ["Полезные фразы", "Пример"],
          [
            { cells: ["I have been at school for…", "I have been at school for nine years."], audio: ["I have been at school for nine years."] },
            { cells: ["I have studied English since…", "I have studied English since the second form."], audio: ["I have studied English since the second form."] },
            { cells: ["My favourite subject is…", "My favourite subject is History."], audio: ["My favourite subject is History."] },
            { cells: ["I'd like to…", "I'd like to study History at university."], audio: ["I'd like to study History at university."] },
            { cells: ["I'm going to…", "I'm going to take four exams next year."], audio: ["I'm going to take four exams next year."] },
          ],
        ),
        note(
          "После for — период (for nine years), после since — точка отсчёта (since the second form, since 2020). Не говори I know him for… — только I have known / have been. После want to и would like to — начальная форма глагола: I want to study (не studying), I'd like to become a doctor.",
        ),
        quiz(
          [
            q("I ___ at this school for five years.", ["have been", "am", "was", "have be"], 0, "for five years → Present Perfect: have been."),
            q("This year I ___ more new words than last year.", ["have learned", "learned", "learn", "am learning"], 0, "this year + сравнение с результатом прошлого года → Present Perfect: have learned."),
            q("My favourite subject is History, and I want to ___ it at university.", ["study", "studied", "studying", "studies"], 0, "want to + начальная форма: want to study."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Рассказ о моём обучении",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своём обучении по плану из урока: сколько лет учишься, любимые предметы, что нового узнал(а) в этом году, что было трудно, кем хочешь стать и как собираешься этого добиться.",
          { answer: "Образец: I have been at school for nine years. My favourite subject is History, and I also like English. This year I have learned a lot of new words in English. At first I found grammar difficult, but then I started to understand it. I want to study History at university. I'm going to work hard and pass all my exams. I think education is important because it opens many doors." },
        ),
        task(
          "speak-1",
          "Перескажи свой рассказ",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух без подглядывания. Постарайся использовать Present Perfect (have been, have learned), Past Simple (found, started) и планы (want to, be going to).",
          { audio: ["I have been at school for nine years.", "This year I have learned a lot of new words.", "At first I found grammar difficult, but then I started to understand it.", "I want to study History at university.", "I'm going to work hard and pass all my exams."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ по плану. Через 3 дня запиши его на диктофон и проверь все формы Present Perfect и Past Simple.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-education-09",
      title: "Пишу текст «Как я изучаю английский»",
      summary: "Пишем короткий текст (5–6 предложений) о том, как мы изучаем английский: способы, трудности, успехи и цель.",
      blocks: [
        p(
          "Текст «Как я изучаю английский» — это 5–6 предложений о том, зачем тебе английский, как часто ты занимаешься, что именно делаешь, что даётся трудно и каких успехов ты уже достиг(ла). В нём соединяем Present Simple (привычки), Present Perfect (результаты) и планы на будущее.",
        ),
        table(
          ["Пункт плана", "Полезные фразы"],
          [
            { cells: ["Зачем мне английский", "I study English because I want to travel and work with people from other countries."], audio: ["I study English because I want to travel."] },
            { cells: ["Как часто я занимаюсь", "I study English three times a week."], audio: ["I study English three times a week."] },
            { cells: ["Что я делаю", "I memorise new words, read short stories and watch films in English."], audio: ["I read short stories and watch films in English."] },
            { cells: ["Что даётся трудно", "Pronunciation is difficult for me, so I practise it every day."], audio: ["Pronunciation is difficult for me, so I practise it every day."] },
            { cells: ["Мои успехи", "This year I have learned many new words."], audio: ["This year I have learned many new words."] },
            { cells: ["Моя цель", "I hope to speak English fluently in the future."], audio: ["I hope to speak English fluently in the future."] },
          ],
        ),
        note(
          "Связки для текста: First…, Also…, What's more…, But…, So…, That's why…. Говорим in English (не on English): watch films in English, read books in English. В конце текста уместна фраза о цели: I hope to… / I would like to… / In the future I want to….",
        ),
        list([
          "I study English every day. I read short stories and watch films in English.",
          "It helps me learn new words.",
          "I have learned a lot of new words this year.",
          "I hope to speak English fluently in the future.",
        ]),
        quiz(
          [
            q("I watch films and cartoons ___ English.", ["in", "on", "at", "by"], 0, "watch films in English — смотреть фильмы на английском."),
            q("This year I ___ fifty new words, and I remember them all.", ["have learned", "learned", "learn", "was learning"], 0, "Результат важен сейчас → Present Perfect: have learned."),
            q("Какое предложение лучше всего подходит для текста «Как я изучаю английский»?", ["I practise pronunciation by repeating after the audio.", "I have never studied English and I don't like it.", "My friend's father works in a bank.", "Yesterday I ate soup for lunch."], 0, "Только первое предложение — о способе изучения английского."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Как я изучаю английский»",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из таблицы: зачем тебе английский, как часто ты занимаешься, что делаешь, что даётся трудно, каких успехов достиг(ла) и какая у тебя цель.",
          { answer: "Образец: I study English every day because I want to travel and work abroad. I usually memorise ten new words and read short stories in English. I also watch films and listen to songs in English. Pronunciation is difficult for me, so I practise it by repeating after the audio. This year I have learned many new words and I can understand simple films. I hope to speak English fluently in the future." },
        ),
        task(
          "speak-1",
          "Расскажи, как ты учишь английский",
          "speak",
          "~2 мин",
          "Расскажи свой текст вслух. Постарайся не читать, а говорить по плану: цель → как часто → что делаешь → трудности → успехи.",
          { audio: ["I study English every day.", "I memorise new words and read short stories in English.", "Pronunciation is difficult for me, so I practise it every day.", "This year I have learned many new words.", "I hope to speak English fluently in the future."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай текст и подчеркни Present Perfect. Через 3 дня перескажи его вслух, добавив одну новую привычку, которую ты хочешь завести.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
