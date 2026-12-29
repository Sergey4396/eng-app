// Урок B1.1 · Тема «Первое впечатление и разговор о людях» (people-impressions).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PEOPLE_IMPRESSIONS_LESSON: CourseLesson = {
  slug: "people-impressions",
  title: "Первое впечатление и разговор о людях",
  subtitle:
    "Описываем характер и поведение людей, различаем вопросы к подлежащему и дополнению, говорим о первом впечатлении, используем отрицательные приставки и ведём small talk.",
  sections: [
    {
      itemId: "b1a-people-impressions-01",
      title: "Характер: сильные и слабые стороны",
      summary: "Расширяем словарь прилагательных для описания характера: от ambitious и reliable до stubborn и arrogant.",
      blocks: [
        p(
          "На уровне B1 недостаточно сказать kind или friendly — важно описывать характер точнее и объяснять, в чём именно проявляется сильная или слабая сторона человека. Для этого используем прилагательные после глагола be (He is ambitious) или перед существительным (an ambitious student).",
        ),
        table(
          ["Прилагательное", "Перевод", "Пример"],
          [
            { cells: ["ambitious", "целеустремлённый", "My cousin is ambitious: she wants to become a doctor."], audio: ["ambitious", "My cousin is ambitious: she wants to become a doctor."] },
            { cells: ["reliable", "надёжный", "You can always ask Tom for help — he is very reliable."], audio: ["reliable", "You can always ask Tom for help — he is very reliable."] },
            { cells: ["stubborn", "упрямый", "He is a bit stubborn and never changes his mind."], audio: ["stubborn", "He is a bit stubborn and never changes his mind."] },
            { cells: ["sociable", "общительный", "Anna is sociable: she makes friends easily."], audio: ["sociable", "Anna is sociable: she makes friends easily."] },
            { cells: ["modest", "скромный", "He never talks about his success — he is very modest."], audio: ["modest", "He never talks about his success — he is very modest."] },
            { cells: ["selfish", "эгоистичный", "A selfish person thinks only about himself."], audio: ["selfish", "A selfish person thinks only about himself."] },
            { cells: ["optimistic", "оптимистичный", "My grandma is optimistic and always smiles."], audio: ["optimistic", "My grandma is optimistic and always smiles."] },
            { cells: ["pessimistic", "пессимистичный", "Don't be so pessimistic — everything will be fine!"], audio: ["pessimistic", "Don't be so pessimistic — everything will be fine!"] },
            { cells: ["sensitive", "чувствительный, чуткий", "She is very sensitive, so don't laugh at her mistakes."], audio: ["sensitive", "She is very sensitive, so don't laugh at her mistakes."] },
            { cells: ["laid-back", "спокойный, непринуждённый", "My uncle is laid-back and never worries about small things."], audio: ["laid-back", "My uncle is laid-back and never worries about small things."] },
            { cells: ["impulsive", "импульсивный", "He is impulsive: he makes decisions too quickly."], audio: ["impulsive", "He is impulsive: he makes decisions too quickly."] },
            { cells: ["arrogant", "высокомерный", "The new manager is arrogant and never listens to us."], audio: ["arrogant", "The new manager is arrogant and never listens to us."] },
            { cells: ["humble", "скромный, простой", "She is a famous writer, but she is very humble."], audio: ["humble", "She is a famous writer, but she is very humble."] },
          ],
        ),
        note(
          "Силу качества можно смягчить или усилить словами quite (довольно), a bit (немного), really (очень), extremely (чрезвычайно): He is quite stubborn. She is a bit selfish sometimes. He is really ambitious. Слово very с прилагательным ставим перед ним, а not very — значит «не очень»: He is not very sociable.",
        ),
        list([
          "Сильные стороны: ambitious, reliable, sociable, optimistic, modest, humble, laid-back, sensitive.",
          "Спорные черты (могут мешать): stubborn, selfish, pessimistic, impulsive, arrogant, short-tempered.",
          "Полезные конструкции: He can be a bit… / On the one hand, she is…, on the other hand, she is… / What I like about him is…",
        ]),
        quiz(
          [
            q("My sister always keeps her promises and you can trust her. She is very ___.", ["arrogant", "reliable", "selfish", "stubborn"], 1, "reliable — надёжный, на такого человека можно положиться."),
            q("Tom never changes his mind, even when he is wrong. He is so ___.", ["sociable", "modest", "stubborn", "optimistic"], 2, "stubborn — упрямый, не меняет своего решения."),
            q("Какое предложение правильно описывает человека, который думает только о себе?", ["He is caring and always helps others.", "He is selfish and thinks only about himself.", "He is quite modest about his success.", "He is laid-back and never worries."], 1, "selfish — эгоистичный, думает только о себе."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши двух знакомых",
          "write",
          "~3 мин",
          "Напиши по 2–3 предложения о двух людях, которых хорошо знаешь (родственник, друг, учитель). Используй 5–6 прилагательных из таблицы и слова quite / a bit / really.",
          { answer: "Образец: My cousin is very ambitious and sociable. Sometimes he is a bit stubborn, but he is always reliable. My aunt is laid-back and optimistic." },
        ),
        task(
          "speak-1",
          "Сильные и слабые стороны",
          "speak",
          "~2 мин",
          "Назови вслух по 3 сильные и 3 слабые стороны своего характера. Объясни каждую примером: I'm a bit stubborn. For example, I never change my plan.",
          { audio: ["I'm quite sociable and reliable.", "I can be a bit stubborn sometimes.", "On the one hand, I'm ambitious. On the other hand, I'm a bit impulsive."] },
        ),
        task(
          "check-1",
          "Найди ошибки в описании характера",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He is very ambitions.\n2. She is a reliable person?\n3. My brother is quite selfishly.\n4. They is optimistic and sociable.",
          { answer: "1. He is very ambitious.\n2. Is she a reliable person?\n3. My brother is quite selfish.\n4. They are optimistic and sociable." },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-02",
      title: "Вопросы к подлежащему и дополнению",
      summary: "Учимся различать Who called you? (вопрос к подлежащему) и Who did you call? (вопрос к дополнению).",
      blocks: [
        p(
          "В английском вопросах слово who может быть подлежащим или дополнением. Если who (или what) — подлежащее, мы не используем вспомогательные do / does / did: Who called you? — Кто тебе звонил? Если who — дополнение, вопрос строится с do / does / did: Who did you call? — Кому ты звонил?",
        ),
        table(
          ["Вопрос", "Роль who / what", "Схема", "Пример"],
          [
            ["Кто тебе звонил?", "подлежащее", "Who + глагол + …?", "Who called you?"],
            ["Кому ты звонил?", "дополнение", "Who + did + подлежащее + глагол?", "Who did you call?"],
            ["Что случилось?", "подлежащее", "What + глагол?", "What happened?"],
            ["Что ты сделал?", "дополнение", "What + did + подлежащее + глагол?", "What did you do?"],
            ["Какой автобус идёт в центр?", "подлежащее", "Which + сущ. + глагол?", "Which bus goes to the centre?"],
            ["Какой автобус ты выбрал?", "дополнение", "Which + сущ. + did + подлежащее + глагол?", "Which bus did you choose?"],
          ],
        ),
        note(
          "Типичные ошибки: Who did call you? (неверно, если who — подлежащее) → Who called you? Who you called? (неверно, нет вспомогательного глагола) → Who did you call? В вопросе к подлежащему глагол стоит в той же форме, что и в утверждении: He called me. → Who called you?",
        ),
        list([
          "Who wrote this letter? — Кто написал это письмо? (ответ: Tom wrote it.)",
          "Who did she write the letter to? — Кому она написала письмо? (ответ: She wrote it to her mum.)",
          "What broke the window? — Что разбило окно? (ответ: The ball broke it.)",
          "What did you break? — Что ты разбил? (ответ: I broke the window.)",
          "Who knows the answer? — Кто знает ответ?",
        ]),
        quiz(
          [
            q("___ called you yesterday?", ["Who did", "Who", "Who does", "Whom did"], 1, "who — подлежащее, поэтому без did: Who called you?"),
            q("Ты хочешь спросить: «Кому ты звонил вчера?» Выбери правильный вопрос.", ["Who did you call yesterday?", "Who called you yesterday?", "Who you called yesterday?", "Who was called you yesterday?"], 0, "Здесь who — дополнение, нужен вспомогательный did: Who did you call?"),
            q("___ happened to your car? It looks terrible!", ["What did", "What", "What was", "What does"], 1, "happened — подлежащее-вопрос: What happened? Без did."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы к подлежащему и дополнению",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. who / call / you / yesterday ?\n2. who / you / call / yesterday ?\n3. what / happen / to your bike ?\n4. what / you / do / at the weekend ?\n5. which bus / go / to the centre ?",
          { answer: "1. Who called you yesterday?\n2. Who did you call yesterday?\n3. What happened to your bike?\n4. What did you do at the weekend?\n5. Which bus goes to the centre?" },
        ),
        task(
          "check-1",
          "Исправь ошибки в вопросах",
          "check",
          "~2 мин",
          "В каждом вопросе есть ошибка. Исправь её:\n1. Who did phoned you last night?\n2. What did happen to your car?\n3. Who you met at the party?\n4. Which bus does go to the station?",
          { answer: "1. Who phoned you last night?\n2. What happened to your car?\n3. Who did you meet at the party?\n4. Which bus goes to the station?" },
        ),
        task(
          "speak-1",
          "Расспроси о людях",
          "speak",
          "~2 мин",
          "Представь, что вчера у тебя был день рождения. Задай вслух 2 вопроса к подлежащему (Who came…? What happened…?) и 2 вопроса к дополнению (Who did you invite…? What did you get…?).",
          { audio: ["Who came to your party?", "What did you get as a present?", "Who did you invite?", "What happened at the end?"] },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-03",
      title: "Вопросы к подлежащему с who, what и which",
      summary: "Строим вопросы к подлежащему с who, what и which без вспомогательного глагола.",
      blocks: [
        p(
          "В вопросах к подлежащему порядок слов такой: вопросительное слово (who, what, which + существительное) → глагол → всё остальное. Вспомогательный глагол do / does / did не нужен, а глагол согласуется с подлежащим: в настоящем времени он получает окончание -s, если речь об одном лице или предмете.",
        ),
        table(
          ["Вопрос", "Ответ", "Обрати внимание"],
          [
            { cells: ["Who wants to help?", "I do! / Tom does.", "want + -s, потому что who = he / she"], audio: ["Who wants to help?", "I do!"] },
            { cells: ["What happened?", "Nothing happened.", "happened — уже прошедшее время"], audio: ["What happened?", "Nothing happened."] },
            { cells: ["Which bus goes to the centre?", "Bus number five.", "go + -es: goes"], audio: ["Which bus goes to the centre?", "Bus number five."] },
            { cells: ["Who knows the answer?", "Anna knows.", "know + -s: knows"], audio: ["Who knows the answer?", "Anna knows."] },
            { cells: ["What makes you happy?", "Music makes me happy.", "make + -s: makes"], audio: ["What makes you happy?", "Music makes me happy."] },
            { cells: ["Who lives in this house?", "My grandparents live here.", "Если ответ во мн. ч. — live без -s."], audio: ["Who lives in this house?", "My grandparents live here."] },
          ],
        ),
        note(
          "Вопросы к подлежащему часто начинаются с who, what и which. После who глагол обычно стоит в единственном числе: Who wants…? Who knows…? Даже если возможных людей много, в разговорной речи чаще используют -s. А вот с what во фразах What makes you…? / What happened? глагол всегда с -s или в прошедшем времени.",
        ),
        list([
          "Who likes chocolate? — Кто любит шоколад? (ответ может быть и во множественном числе: My friends like.)",
          "What costs a lot of money in your city? — Что стоит дорого в твоём городе?",
          "Which train goes to London? — Какой поезд идёт в Лондон?",
          "Who speaks English well in your family? — Кто в твоей семье хорошо говорит по-английски?",
          "What makes you nervous? — Что заставляет тебя нервничать?",
        ]),
        quiz(
          [
            q("Which bus ___ to the city centre?", ["does go", "goes", "go", "is go"], 1, "which bus = it → go + -es: goes, без does."),
            q("What ___ you happy?", ["make", "makes", "does make", "is make"], 1, "what — подлежащее: What makes you happy?"),
            q("Who ___ to help me with this exercise?", ["wants", "want", "does want", "is wanting"], 0, "who — подлежащее в ед. ч.: Who wants to help?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в вопросах к подлежащему",
          "write",
          "~2 мин",
          "Поставь глагол в правильную форму:\n1. Who ___ (want) to come with me?\n2. What ___ (happen) to your phone?\n3. Which film ___ (start) at eight o'clock?\n4. What ___ (make) you laugh?\n5. Who ___ (know) his phone number?",
          { answer: "1. wants\n2. happened\n3. starts\n4. makes\n5. knows" },
        ),
        task(
          "speak-1",
          "Вопросы наоборот",
          "speak",
          "~2 мин",
          "Прочитай утверждение и задай к нему вопрос к подлежащему: 1) Tom called you. → Who called you? 2) Something happened. → What happened? 3) Music makes me happy. → What makes you happy? 4) Anna knows this story. → Who knows this story?",
          { audio: ["Who called you?", "What happened?", "What makes you happy?", "Who knows this story?"] },
        ),
        task(
          "check-1",
          "Подлежащее или дополнение?",
          "check",
          "~2 мин",
          "Прочитай пары вопросов и объясни по-русски, чем они различаются:\n1. Who called you? — Who did you call?\n2. What broke the window? — What did you break?",
          { answer: "1. Who called you? — Кто звонил (who — подлежащее, без did). Who did you call? — Кому звонил (who — дополнение, с did).\n2. What broke the window? — Что разбило окно (what — подлежащее). What did you break? — Что ты разбил (what — дополнение)." },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-04",
      title: "Вопросы к дополнению и обстоятельству",
      summary: "Задаём вопросы с do / does / did: Who did you meet? What does she do? Where did they go?",
      blocks: [
        p(
          "Когда who, what, where, when, why и how спрашивают не о подлежащем, а о дополнении, месте или времени, нужен вспомогательный глагол do / does / did. Схема: вопросительное слово + do / does / did + подлежащее + начальная форма глагола.",
        ),
        table(
          ["Вопрос", "Ответ", "Комментарий"],
          [
            { cells: ["Who did you meet yesterday?", "I met my cousin.", "did + meet (начальная форма)"], audio: ["Who did you meet yesterday?", "I met my cousin."] },
            { cells: ["What does she do?", "She is a designer.", "вопрос о профессии"], audio: ["What does she do?", "She is a designer."] },
            { cells: ["What is she doing?", "She is cooking dinner.", "вопрос о действии сейчас"], audio: ["What is she doing?", "She is cooking dinner."] },
            { cells: ["Where did they go?", "They went to the park.", "did + go, не went"], audio: ["Where did they go?", "They went to the park."] },
            { cells: ["When does the film start?", "At seven o'clock.", "does + start (без -s)"], audio: ["When does the film start?", "At seven o'clock."] },
            { cells: ["Why did she leave?", "Because she was tired.", "why — причина"], audio: ["Why did she leave?", "Because she was tired."] },
          ],
        ),
        note(
          "Две частые ошибки: 1) после did глагол ставим в начальную форму — Where did they go? (не did they went); 2) с глаголом be вспомогательные do / does / did не нужны — Where is he from? (не Where does he from?). Сравни: What does she do? (кем работает) и What is she doing? (что делает сейчас).",
        ),
        list([
          "How often do you see your friends? — I see them three times a week.",
          "How many brothers does he have? — He has two brothers.",
          "What did you do at the weekend? — I went to the cinema.",
          "Where were you born? — I was born in Kazan.",
          "Who are you waiting for? — I'm waiting for my sister.",
        ]),
        quiz(
          [
            q("Where ___ last weekend?", ["did they go", "did they went", "they went", "do they went"], 0, "did + начальная форма go: Where did they go?"),
            q("What ___? — She's a designer.", ["does she do", "is she doing", "she does", "do she do"], 0, "Вопрос о профессии: What does she do?"),
            q("Who ___ you meet at the party yesterday?", ["did", "do", "does", "were"], 0, "yesterday → past simple, who — дополнение: Who did you meet?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Задай вопрос к выделенному слову",
          "write",
          "~3 мин",
          "Составь вопросы к словам в скобках:\n1. She met (her teacher) yesterday. → Who…?\n2. They went (to the park). → Where…?\n3. He gets up (at seven o'clock). → What time…?\n4. I see my cousins (twice a month). → How often…?\n5. She is a nurse. → What…?",
          { answer: "1. Who did she meet yesterday?\n2. Where did they go?\n3. What time does he get up?\n4. How often do you see your cousins?\n5. What does she do?" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки в вопросах:\n1. Where did they went?\n2. What does she do yesterday?\n3. Where you were born?\n4. What does she is doing?",
          { answer: "1. Where did they go?\n2. What did she do yesterday?\n3. Where were you born?\n4. What is she doing?" },
        ),
        task(
          "speak-1",
          "Поговори о своём друге",
          "speak",
          "~2 мин",
          "Задай вслух 5 вопросов о друге или родственнике и ответь на них: What does he do? Where did he go last summer? What is he doing now?",
          { audio: ["What does your best friend do?", "Where did he go last summer?", "What is he doing at the moment?", "How often do you meet?", "Why did you become friends?"] },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-05",
      title: "Вопросы с предлогом в конце",
      summary: "Правильно строим вопросы, в которых предлог оказывается в конце: Who are you waiting for? What are you thinking about?",
      blocks: [
        p(
          "В английском языке в разговорных вопросах предлог часто стоит в самом конце, а не перед вопросительным словом: Who are you waiting for? — Кого ты ждёшь? What are you thinking about? — О чём ты думаешь? Это нормально и правильно, так говорит большинство носителей языка.",
        ),
        table(
          ["Вопрос", "Предлог", "Ответ"],
          [
            { cells: ["Who are you waiting for?", "for", "For my friend."], audio: ["Who are you waiting for?", "For my friend."] },
            { cells: ["What are you thinking about?", "about", "About the weekend."], audio: ["What are you thinking about?", "About the weekend."] },
            { cells: ["Where are you from?", "from", "From Russia."], audio: ["Where are you from?", "From Russia."] },
            { cells: ["Who were you talking to?", "to", "To my teacher."], audio: ["Who were you talking to?", "To my teacher."] },
            { cells: ["What are you looking at?", "at", "At that picture."], audio: ["What are you looking at?", "At that picture."] },
            { cells: ["Who does this bag belong to?", "to", "It belongs to Anna."], audio: ["Who does this bag belong to?", "It belongs to Anna."] },
          ],
        ),
        note(
          "Предлог в конце стоит запомнить вместе с конструкцией: be waiting for, be thinking about, be from, look at, talk to, belong to, be good at, be afraid of. В формальном стиле предлог можно поставить в начало: With whom were you talking? — но в обычной речи так почти не говорят.",
        ),
        list([
          "Who is this present for? — Для кого этот подарок?",
          "What are you afraid of? — Чего ты боишься?",
          "What is your sister good at? — В чём твоя сестра хороша?",
          "Which café did you go to? — В какое кафе вы ходили?",
          "Who did you go to the cinema with? — С кем ты ходил в кино?",
        ]),
        quiz(
          [
            q("Who are you waiting ___?", ["for", "to", "with", "at"], 0, "wait for somebody — ждать кого-либо, предлог в конце: Who are you waiting for?"),
            q("What are you thinking ___?", ["for", "about", "to", "at"], 1, "think about something — думать о чём-либо: What are you thinking about?"),
            q("Ты хочешь спросить, с кем Мария ходила в кино. Выбери правильный вопрос.", ["Who did Maria go to the cinema with?", "With who Maria went to the cinema?", "Who did Maria go with to the cinema at?", "Who with did Maria go to the cinema?"], 0, "Предлог with остаётся в конце: Who did Maria go to the cinema with?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь предлог в конце вопроса",
          "write",
          "~2 мин",
          "Допиши предлог (for, about, at, to, from, of, with):\n1. Who are you looking ___?\n2. What is he afraid ___?\n3. Where are your parents ___?\n4. Who did you talk ___ at the party?\n5. What is your brother good ___?",
          { answer: "1. at\n2. of\n3. from\n4. to\n5. at" },
        ),
        task(
          "speak-1",
          "Вопросы с предлогом в конце",
          "speak",
          "~2 мин",
          "Задай вслух 5 вопросов с предлогом в конце: о друге, о планах, о любимом занятии. Например: Who are you waiting for? What are you interested in?",
          { audio: ["Who are you waiting for?", "What are you thinking about?", "What are you interested in?", "Who do you usually go out with?", "Where are you from?"] },
        ),
        task(
          "check-1",
          "Расставь слова в правильном порядке",
          "check",
          "~3 мин",
          "Составь вопрос из слов:\n1. talking / who / you / to / were ?\n2. for / what / looking / you / are ?\n3. with / who / went / you / to / the / cinema / did ?",
          { answer: "1. Who were you talking to?\n2. What are you looking for?\n3. Who did you go to the cinema with?" },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-06",
      title: "Первое впечатление и внешность",
      summary: "Описываем, как человек выглядит и какое впечатление производит: seem, look, at first, actually, in person.",
      blocks: [
        p(
          "Описывая человека, мы говорим не только о внешности, но и о впечатлении, которое он производит. Полезные глаголы: seem (казаться), look (выглядеть), make an impression (производить впечатление). Сравни: At first she seemed shy, but she is actually very sociable and funny.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["seem + прилагательное", "казаться каким-либо", "He seemed unfriendly at first."], audio: ["seem", "He seemed unfriendly at first."] },
            { cells: ["look + прилагательное", "выглядеть", "She looks tired today."], audio: ["look", "She looks tired today."] },
            { cells: ["look like + существительное", "быть похожим на", "He looks like his father."], audio: ["look like", "He looks like his father."] },
            { cells: ["at first", "сначала, поначалу", "At first the new pupil seemed shy."], audio: ["at first", "At first the new pupil seemed shy."] },
            { cells: ["actually", "на самом деле", "She is actually very funny."], audio: ["actually", "She is actually very funny."] },
            { cells: ["in person", "лично, вживую", "In person he is friendlier than in photos."], audio: ["in person", "In person he is friendlier than in photos."] },
            { cells: ["make an impression", "произвести впечатление", "Her smile made a good impression on me."], audio: ["make an impression", "Her smile made a good impression on me."] },
            { cells: ["sense of style", "чувство стиля", "He has got a great sense of style."], audio: ["sense of style", "He has got a great sense of style."] },
          ],
        ),
        note(
          "После look и seem ставим прилагательное, а не наречие: She looks friendly (не friendly-ly). Если нужно добавить существительное, используем look like: She looks like a friendly person. Запомни также порядок слов: at first (без артикля) — «поначалу», а фактически — actually, а не «actual».",
        ),
        list([
          "Внешность и стиль: well-dressed (хорошо одетый), neat (опрятный), stylish (стильный), casual (повседневный), smart (элегантный).",
          "Впечатление: He seems nice. / She looks a bit nervous. / They look like students.",
          "Связки: At first…, but then… / When I got to know him, he turned out to be… / In person she is much more talkative.",
        ]),
        quiz(
          [
            q("At first he ___ angry, but then he smiled.", ["seemed", "seemed like", "seem", "was seem"], 0, "seem + прилагательное: He seemed angry."),
            q("She has got a great sense ___ style.", ["of", "for", "in", "at"], 0, "Устойчивое выражение: a sense of style."),
            q("Her speech made a great ___ on the parents.", ["impression", "expression", "attitude", "manner"], 0, "make an impression on somebody — произвести впечатление на кого-либо."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши первое впечатление",
          "write",
          "~3 мин",
          "Напиши 4 предложения о человеке, который сначала показался тебе одним, а потом оказался другим. Используй at first, seemed, but, actually, in person.",
          { answer: "Образец: At first my new neighbour seemed unfriendly. He looked tired and didn't smile. But when I talked to him, he was actually very sociable and funny. In person he is a really nice person." },
        ),
        task(
          "speak-1",
          "Опиши внешность и впечатление",
          "speak",
          "~2 мин",
          "Опиши вслух кого-то из класса или знаменитость: как выглядит (look / look like), какое впечатление производит (seem, make an impression), есть ли у него чувство стиля.",
          { audio: ["She looks like a student.", "He seems very confident.", "She has got a great sense of style.", "He made a good impression on me."] },
        ),
        task(
          "listen-1",
          "Послушай и определи впечатление",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи, какое впечатление производит человек в каждом из них — хорошее или плохое — и какое слово тебе подсказало ответ.",
          { audio: ["At first she seemed unfriendly, but she is actually very kind.", "He never smiles and looks arrogant.", "Her speech made a great impression on everyone."], answer: "1. Хорошее (actually kind).\n2. Плохое (never smiles, looks arrogant).\n3. Хорошее (made a great impression)." },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-07",
      title: "Отрицательные приставки un-, im-, in-, dis-",
      summary: "Образовываем антонимы прилагательных с помощью приставок un-, im-, in- и dis-.",
      blocks: [
        p(
          "Чтобы сказать «не…» о качестве человека, чаще всего добавляем к прилагательному отрицательную приставку. Выбор приставки зависит от слова, поэтому новые прилагательные лучше запоминать сразу вместе с ней: friendly → unfriendly, polite → impolite, honest → dishonest.",
        ),
        table(
          ["Прилагательное", "С приставкой", "Пример"],
          [
            { cells: ["friendly", "unfriendly", "The shop assistant was unfriendly."], audio: ["friendly", "unfriendly", "The shop assistant was unfriendly."] },
            { cells: ["kind", "unkind", "It was unkind to laugh at him."], audio: ["kind", "unkind"] },
            { cells: ["reliable", "unreliable", "He is often late — he is really unreliable."], audio: ["reliable", "unreliable"] },
            { cells: ["polite", "impolite", "It is impolite to ask about age."], audio: ["polite", "impolite"] },
            { cells: ["patient", "impatient", "My dad gets impatient in traffic jams."], audio: ["patient", "impatient"] },
            { cells: ["sensitive", "insensitive", "It was insensitive to laugh at her problem."], audio: ["sensitive", "insensitive"] },
            { cells: ["tolerant", "intolerant", "He is intolerant of other opinions."], audio: ["tolerant", "intolerant"] },
            { cells: ["honest", "dishonest", "It is dishonest to tell lies about friends."], audio: ["honest", "dishonest"] },
          ],
        ),
        note(
          "Правила-подсказки: un- — самый частый вариант (friendly → unfriendly, reliable → unreliable, kind → unkind); im- ставим перед p, b, m (polite → impolite, possible → impossible, modest → immodest); in- — перед некоторыми словами (sensitive → insensitive, tolerant → intolerant, correct → incorrect); dis- — с рядом слов (honest → dishonest, agree → disagree, appear → disappear). Приставка не меняет часть речи.",
        ),
        list([
          "un-: unfriendly, unkind, unreliable, unhappy, unusual, unlucky",
          "im-: impolite, impatient, impossible, immodest",
          "in-: insensitive, intolerant, incorrect, independent",
          "dis-: dishonest, disagree, dislike, disappear",
        ]),
        quiz(
          [
            q("It is ___ to ask a woman how old she is.", ["impolite", "unpolite", "inpolite", "dispolite"], 0, "polite → impolite (im- перед p)."),
            q("Tom never tells the truth. He is ___.", ["dishonest", "unhonest", "inhonest", "imhonest"], 0, "honest → dishonest."),
            q("My brother can't wait for anything — he is very ___.", ["impatient", "unpatient", "inpatient", "dispatient"], 0, "patient → impatient."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй антоним",
          "write",
          "~2 мин",
          "Добавь нужную приставку (un-, im-, in-, dis-):\n1. friendly → ___\n2. honest → ___\n3. polite → ___\n4. sensitive → ___\n5. reliable → ___\n6. tolerant → ___\n7. kind → ___\n8. patient → ___",
          { answer: "1. unfriendly\n2. dishonest\n3. impolite\n4. insensitive\n5. unreliable\n6. intolerant\n7. unkind\n8. impatient" },
        ),
        task(
          "speak-1",
          "Опиши противоположности",
          "speak",
          "~2 мин",
          "Скажи вслух 5 предложений с отрицательными прилагательными о людях из жизни или фильмов: My neighbour is a bit unfriendly. I get impatient when…",
          { audio: ["My neighbour is a bit unfriendly.", "I get impatient when people are late.", "It is dishonest to tell lies.", "He is intolerant of other opinions."] },
        ),
        task(
          "check-1",
          "Исправь приставки",
          "check",
          "~2 мин",
          "В каждом слове приставка выбрана неверно. Исправь:\n1. unpolite\n2. imhonest\n3. inkind\n4. unpacient\n5. disfriendly",
          { answer: "1. impolite\n2. dishonest\n3. unkind\n4. impatient\n5. unfriendly" },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-08",
      title: "Small talk: начинаем и поддерживаем разговор",
      summary: "Учимся вести лёгкую светскую беседу: безопасные темы, вопросы с хвостиком и фразы для реакции.",
      blocks: [
        p(
          "Small talk — это короткий лёгкий разговор с малознакомыми людьми: в очереди, в лифте, на вечеринке, в кафе. Его цель — создать приятную атмосферу, а не обсудить серьёзные проблемы. Поэтому выбираем безопасные темы: погода, город, выходные, фильмы, еда, учёба или работа в общих чертах.",
        ),
        table(
          ["Ситуация", "Фраза", "Ответ"],
          [
            { cells: ["Начинаем разговор о погоде", "Lovely weather today, isn't it?", "Yes, it is! Much better than yesterday."], audio: ["Lovely weather today, isn't it?", "Yes, it is! Much better than yesterday."] },
            { cells: ["Новое место", "Have you been here before?", "No, it's my first time."], audio: ["Have you been here before?", "No, it's my first time."] },
            { cells: ["После выходных", "Did you have a nice weekend?", "Yes, thanks, I went to the cinema."], audio: ["Did you have a nice weekend?", "Yes, thanks, I went to the cinema."] },
            { cells: ["Знакомство", "What do you do?", "I'm a student."], audio: ["What do you do?", "I'm a student."] },
            { cells: ["Поддерживаем разговор", "Really? What did you think of it?", "It was great! I loved the actors."], audio: ["Really? What did you think of it?", "It was great! I loved the actors."] },
            { cells: ["Завершаем беседу", "Anyway, I should go. Nice talking to you!", "Nice talking to you too!"], audio: ["Anyway, I should go. Nice talking to you!", "Nice talking to you too!"] },
          ],
        ),
        note(
          "В вопросах с хвостиком (tag questions) после утверждения ставим краткий вопрос с отрицанием: Lovely weather today, isn't it? You're new here, aren't you? После отрицания — наоборот, с утверждением: You don't like coffee, do you? Такие фразы звучат вежливо и приглашают собеседника к ответу.",
        ),
        list([
          "Безопасные темы: weather, weekend, films, music, food, travel, sport, your city.",
          "Темы, которых лучше избегать: age, money and salary, weight, religion, politics.",
          "Реакции: Oh, really? / That's interesting! / Me too. / I know what you mean. / That sounds great!",
        ]),
        quiz(
          [
            q("Lovely weather today, ___?", ["isn't it", "is it", "isn't there", "does it"], 0, "После утверждения с is — отрицательный хвостик isn't it."),
            q("You're new at this school, ___?", ["aren't you", "don't you", "isn't it", "are you"], 0, "You're = you are → хвостик aren't you?"),
            q("Какой вопрос лучше всего подходит для small talk с новым знакомым?", ["How much money do you earn?", "Have you been to this café before?", "Why aren't you married?", "How old are you exactly?"], 1, "Вопрос о кафе — безопасная тема, остальные слишком личные."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй small talk",
          "speak",
          "~3 мин",
          "Представь, что ты стоишь в очереди за кофе и знакомишься с человеком рядом. Разыграй диалог из 6–8 реплик: начни с погоды или места, задай 2 вопроса, отреагируй и вежливо закончи разговор.",
          { audio: ["Lovely weather today, isn't it?", "Have you been here before?", "What do you do?", "Oh, really? That sounds interesting!", "Anyway, I should go. Nice talking to you!"] },
        ),
        task(
          "write-1",
          "Составь мини-диалог",
          "write",
          "~3 мин",
          "Напиши короткий диалог small talk (6 реплик) для ситуации «новая ученица в классе». Используй один вопрос с хвостиком и две фразы для реакции.",
          { answer: "Образец:\n— Hi! You're new here, aren't you?\n— Yes, I am. My name is Lena.\n— Nice to meet you, Lena. I'm Kate. Have you been to our school before?\n— No, it's my first time.\n— You'll like it here. The teachers are really friendly.\n— That's good to hear!" },
        ),
        task(
          "listen-1",
          "Послушай и выбери лучшую реакцию",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Для каждой выбери подходящую реакцию: That's interesting! / Me too! / Oh, really?",
          { audio: ["I went to a great concert at the weekend.", "I love Italian food.", "I'm learning to play the guitar."], answer: "1. That's interesting! / Oh, really?\n2. Me too!\n3. That's interesting! / Oh, really?" },
        ),
      ],
    },
    {
      itemId: "b1a-people-impressions-09",
      title: "Пишу описание человека",
      summary: "Собираем всё вместе: пишем короткое описание человека, которого хорошо знаем (6–7 предложений).",
      blocks: [
        p(
          "Хорошее описание человека — это не просто список прилагательных. В нём есть структура: кто это, как он выглядит и какое впечатление производит, какие у него сильные и слабые стороны, и пример, который всё подтверждает. Объём — 6–7 предложений.",
        ),
        list(
          [
            "1) Кто это и как давно ты его знаешь: My best friend is… I have known him for…",
            "2) Внешность и первое впечатление: He is tall and looks… At first he seemed…",
            "3) Сильные стороны + пример: He is ambitious and reliable. For example, he always…",
            "4) Слабая сторона: Sometimes he is a bit stubborn, but…",
            "5) Общее дело или увлечение: We both like… / He is good at…",
            "6) Вывод: What I like about him is… / He is the kind of person who…",
          ],
          true,
        ),
        table(
          ["Связка", "Когда использовать", "Пример"],
          [
            { cells: ["and / also", "добавить ещё одну черту", "She is sociable and also very reliable."], audio: ["and", "also"] },
            { cells: ["but / however", "противопоставить", "He is ambitious, but sometimes he is a bit stubborn."], audio: ["but", "however"] },
            { cells: ["for example", "подтвердить примером", "For example, she helps me with Maths."], audio: ["for example", "For example, she helps me with Maths."] },
            { cells: ["what I like about… is…", "выделить главное", "What I like about him is his sense of humour."], audio: ["What I like about him is his sense of humour."] },
            { cells: ["the kind of person who…", "описать тип человека", "He is the kind of person who never gives up."], audio: ["He is the kind of person who never gives up."] },
          ],
        ),
        note(
          "Частые ошибки: My cousin is very ambitions. (прилагательное без -s) → ambitious; He has 16 years. → He is 16. / He is sixteen years old. После be используем прилагательное (He is optimistic), а после have — существительное (He has a good sense of humour).",
        ),
        quiz(
          [
            q("My friend is the kind of person ___ always keeps his promises.", ["which", "who", "what", "whose"], 1, "О человеке — who: the kind of person who keeps promises."),
            q("Мой двоюродный брат очень амбициозен. Выбери предложение без ошибки.", ["My cousin is very ambitious.", "My cousin has very ambitious.", "My cousin is very ambitions.", "My cousin very ambitious."], 0, "После be — прилагательное ambitious без -s."),
            q("Какая фраза лучше всего подходит для вывода в описании друга?", ["What I like about her is her sense of humour.", "She is a tall girl with brown hair.", "She was born in 2010.", "My cousin's name is Anna and she is fifteen."], 0, "What I like about her is… — хорошая заключительная фраза: она подводит итог, а не просто перечисляет факты."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши описание человека",
          "write",
          "~6 мин",
          "Напиши 6–7 предложений о человеке, которого хорошо знаешь (друг, родственник, учитель). Следуй плану из урока: кто это → внешность и первое впечатление → сильные стороны с примером → слабая сторона → вывод.",
          { answer: "Образец: My best friend is Anton. I have known him for six years. He is tall and looks a bit shy at first, but he is actually very sociable. Anton is ambitious and reliable: he always helps me and never breaks his promises. Sometimes he is a bit stubborn, but he is never unfriendly. What I like about him is his great sense of humour." },
        ),
        task(
          "speak-1",
          "Расскажи о человеке без подглядывания",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая в тетрадь. Постарайся использовать at first, actually, a bit, what I like about… is…",
          { audio: ["At first he seemed a bit shy, but he is actually very sociable.", "He is ambitious and reliable.", "What I like about him is his sense of humour."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи описание по памяти. Через 3 дня напиши новое описание того же человека, добавив одну новую черту характера и пример к ней.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
