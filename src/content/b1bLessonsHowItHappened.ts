// Урок B1.2 · Тема «Past Perfect и narrative tenses» (how-it-happened).
// Раздел на каждый пункт чек-листа: теория, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const HOW_IT_HAPPENED_LESSON: CourseLesson = {
  slug: "how-it-happened",
  title: "Past Perfect и narrative tenses",
  subtitle:
    "Учимся рассказывать истории в прошлом: Past Perfect и Past Perfect Continuous, выбор времени в рассказе, связки when, while, as soon as и by the time, а также структура устного и письменного рассказа.",
  sections: [
    {
      itemId: "b1b-how-it-happened-01",
      title: "Что такое Past Perfect",
      summary: "Знакомимся с Past Perfect (had + третья форма глагола): как он образуется и что означает.",
      blocks: [
        p(
          "Past Perfect — это «предпрошедшее» время. Оно показывает, что одно действие в прошлом произошло раньше другого действия или момента в прошлом. Образуется очень просто: had + третья форма глагола (V3, Past Participle). Слово had одинаково для всех лиц и чисел: I had, she had, they had.",
        ),
        table(
          ["Тип предложения", "Формула", "Пример"],
          [
            { cells: ["Утверждение", "had + V3", "I had finished my homework."], audio: ["I had finished my homework."] },
            { cells: ["Отрицание", "had not (hadn't) + V3", "She hadn't seen that film before."], audio: ["She hadn't seen that film before."] },
            { cells: ["Вопрос", "Had + подлежащее + V3?", "Had you ever been to London before that trip?"], audio: ["Had you ever been to London before that trip?"] },
            { cells: ["Краткий ответ", "Yes, I had. / No, I hadn't.", "— Had he left? — Yes, he had."], audio: ["Had he left?", "Yes, he had."] },
            { cells: ["Правильные глаголы", "V3 = V-ed", "work → worked, finish → finished, arrive → arrived"] },
            { cells: ["Неправильные глаголы", "V3 — третья колонка", "go → went → gone, see → saw → seen, write → wrote → written"] },
          ],
        ),
        note(
          "Past Perfect не заменяет Past Simple. Сравни: I saw him yesterday. (просто факт в прошлом) — When I arrived, he had already left. (он ушёл раньше, чем я пришёл). Если в предложении нет второй точки отсчёта в прошлом, Past Perfect обычно не нужен: I had seen him yesterday — неверно. Ещё одна частая ошибка — had went, had saw: после had всегда третья форма, а не вторая.",
        ),
        list([
          "go → went → gone: He had gone home before I arrived.",
          "see → saw → seen: I hadn't seen her before that day.",
          "leave → left → left: The train had left by the time we got there.",
          "write → wrote → written: She had written three pages before lunch.",
          "do → did → done: What had you done before the lesson started?",
          "eat → ate → eaten: They had eaten all the pizza before we came.",
          "take → took → taken: He had taken my umbrella by mistake.",
          "forget → forgot → forgotten: I realised I had forgotten my keys.",
        ]),
        quiz(
          [
            q("By the time I arrived at the station, the train ___ already left.", ["has", "had", "was", "did"], 1, "Действие в прошлом произошло раньше другого: had + V3 (had already left)."),
            q("Какая форма глагола go является правильной третьей формой (V3) для Past Perfect?", ["went", "goed", "gone", "going"], 2, "go — went — gone. После had используем третью форму gone."),
            q("Last night I ___ never seen such a beautiful sunset before.", ["did", "have", "had", "was"], 2, "Точка отсчёта — прошлый вечер (last night), поэтому Past Perfect: had never seen."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй три формы глагола",
          "write",
          "~2 мин",
          "Напиши три формы (V1 – V2 – V3) для глаголов: go, see, leave, write, do, take, forget. Затем подчеркни те, что нужны для Past Perfect.",
          { answer: "go – went – gone\nsee – saw – seen\nleave – left – left\nwrite – wrote – written\ndo – did – done\ntake – took – taken\nforget – forgot – forgotten\nДля Past Perfect нужна третья форма (V3)." },
        ),
        task(
          "speak-1",
          "Три предложения с had",
          "speak",
          "~2 мин",
          "Скажи вслух три предложения о том, что ты сделал(а) раньше какого-то события в прошлом. Используй before, after или by the time.",
          { audio: ["I had finished my homework before my friends came.", "She had left before I arrived at the party.", "By the time we got to the cinema, the film had started."] },
        ),
        task(
          "check-1",
          "Найди ошибки в Past Perfect",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I had went to bed early.\n2. She hadn't saw the film before.\n3. Did you had finished the report?\n4. They had ate all the pizza before we arrived.",
          { answer: "1. I had gone to bed early.\n2. She hadn't seen the film before.\n3. Had you finished the report?\n4. They had eaten all the pizza before we arrived." },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-02",
      title: "Действие раньше другого действия",
      summary: "Учимся ставить Past Perfect для действия, которое произошло раньше другого действия в прошлом.",
      blocks: [
        p(
          "В рассказе почти всегда есть два плана: то, что случилось раньше, и то, что случилось потом. То, что произошло раньше, ставим в Past Perfect (had + V3), а то, что позже, — в Past Simple. Например: When I arrived at the station, the train had already left. Сначала поезд уехал, потом я пришёл.",
        ),
        table(
          ["Модель", "Что раньше?", "Пример"],
          [
            { cells: ["Past Perfect + before + Past Simple", "первая часть", "She had finished her homework before her friends came."], audio: ["She had finished her homework before her friends came."] },
            { cells: ["Past Simple + after + Past Perfect", "вторая часть", "We went home after we had finished the project."], audio: ["We went home after we had finished the project."] },
            { cells: ["When + Past Simple, Past Perfect", "главная часть", "When I got to the party, my friends had already left."], audio: ["When I got to the party, my friends had already left."] },
            { cells: ["By the time + Past Simple, Past Perfect", "главная часть", "By the time we arrived, the film had started."], audio: ["By the time we arrived, the film had started."] },
            { cells: ["Past Perfect + because", "причина", "I was nervous because I had never flown before."], audio: ["I was nervous because I had never flown before."] },
          ],
        ),
        note(
          "Слова-помощники Past Perfect: already (уже), just (только что), never (никогда), ever (когда-либо), before (раньше), earlier (ранее). Они ставятся между had и смысловым глаголом: had already left, had never seen, had just finished. Не путай: I have already finished (Present Perfect, связь с настоящим) и I had already finished (Past Perfect, точка отсчёта в прошлом).",
        ),
        list([
          "When I arrived at the station, the train had already left. — Когда я пришёл на вокзал, поезд уже уехал.",
          "She had never tried sushi before that evening. — Она никогда не пробовала суши до того вечера.",
          "He was late because he had missed the bus. — Он опоздал, потому что пропустил автобус.",
          "After we had eaten, we went for a walk. — После того как мы поели, мы пошли гулять.",
          "I didn't want to watch the film again because I had seen it twice. — Я не хотел смотреть фильм снова, потому что уже видел его дважды.",
        ]),
        quiz(
          [
            q("When we got to the cinema, the film ___ already started.", ["has", "was", "had", "did"], 2, "Фильм начался раньше, чем мы пришли: had + V3 (had already started)."),
            q("She had finished her homework before her friends ___.", ["come", "came", "had come", "were coming"], 1, "После before — более позднее действие в Past Simple: before her friends came."),
            q("В каком предложении Past Perfect употреблён правильно?", ["I had seen him yesterday at the shop.", "When I woke up, my parents had already left for work.", "She had been at home yesterday evening.", "We had went to the park last Sunday."], 1, "Только здесь есть две точки в прошлом: родители ушли раньше, чем я проснулся. В остальных нет второй точки отсчёта или неверная форма глагола."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два действия",
          "write",
          "~3 мин",
          "Перепиши пары в одно предложение с Past Perfect и Past Simple, используя слово в скобках:\n1. I finished dinner. My friends arrived. (when)\n2. She left the office. The phone rang. (by the time)\n3. We ate breakfast. We went to school. (after)\n4. He didn't see the film. He read the book. (before)",
          { answer: "1. When my friends arrived, I had finished dinner.\n2. By the time she left the office, the phone had rung. / By the time the phone rang, she had left the office.\n3. After we had eaten breakfast, we went to school.\n4. He had read the book before he saw the film. / He hadn't seen the film before he read the book." },
        ),
        task(
          "speak-1",
          "Почему это случилось?",
          "speak",
          "~2 мин",
          "Объясни вслух три ситуации в прошлом, используя because + Past Perfect. Например: I was tired yesterday because I had slept badly.",
          { audio: ["I was hungry because I hadn't eaten breakfast.", "He was late because he had missed the bus.", "She was happy because she had passed her exam."] },
        ),
        task(
          "listen-1",
          "Какое действие было раньше?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши, какое действие произошло раньше (1-е или 2-е).",
          { audio: ["When I got to the station, the train had left.", "After we had finished dinner, we watched a film.", "She was tired because she had been working all day.", "By the time he called, I had already gone to bed."], answer: "1. Поезд уехал\n2. Мы поужинали\n3. Она весь день работала\n4. Я уже лёг спать" },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-03",
      title: "Past Perfect: утверждения, отрицания, вопросы",
      summary: "Строим утвердительные, отрицательные и вопросительные предложения в Past Perfect и отвечаем на вопросы.",
      blocks: [
        p(
          "В Past Perfect нет вспомогательного do / did: всю работу делает had. Поэтому вопрос строится без did, а в отрицании не появляется didn't. Запомни порядок слов: вопросительное слово → had → подлежащее → V3 → остальное. What had you done before the lesson?",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "подлежащее + had + V3", "They had finished the game before dinner."], audio: ["They had finished the game before dinner."] },
            { cells: ["–", "подлежащее + hadn't + V3", "I hadn't seen him before that day."], audio: ["I hadn't seen him before that day."] },
            { cells: ["? (да / нет)", "Had + подлежащее + V3?", "Had she ever been to London before that trip?"], audio: ["Had she ever been to London before that trip?"] },
            { cells: ["? (специальный)", "Слово + had + подлежащее + V3?", "Where had you been before the meeting?"], audio: ["Where had you been before the meeting?"] },
            { cells: ["Краткий ответ", "Yes, + местоимение + had. / No, + местоимение + hadn't.", "— Had they left? — Yes, they had."], audio: ["Had they left?", "Yes, they had."] },
          ],
        ),
        note(
          "Типичные ошибки: Did you had finished? → Had you finished?; Had she saw him? → Had she seen him?; I hadn't never met him. → I had never met him. (never уже означает отрицание, второе отрицание не нужно); They hadn't went. → They hadn't gone. Помни: после had — только V3.",
        ),
        list([
          "Had you ever been to London before that trip? — Ты когда-нибудь был в Лондоне до той поездки?",
          "I hadn't seen him before, so I didn't recognise him. — Я не видел его раньше, поэтому не узнал.",
          "What had you done before you came here? — Что ты сделал до того, как пришёл сюда?",
          "How long had they known each other before they got married? — Как долго они были знакомы до свадьбы?",
          "Had the film started when you arrived? — Фильм уже начался, когда ты пришёл?",
        ]),
        quiz(
          [
            q("___ you ever been to London before that trip?", ["Did", "Have", "Had", "Were"], 2, "Действие до момента в прошлом (before that trip) → вопрос в Past Perfect: Had you ever been…?"),
            q("I ___ seen him before, so I didn't recognise him.", ["hadn't", "didn't", "wasn't", "haven't"], 0, "Отрицание в Past Perfect: hadn't + V3 (hadn't seen)."),
            q("Какое отрицание правильно образовано от предложения She had left before nine?", ["She didn't had left before nine.", "She hadn't left before nine.", "She had not leaving before nine.", "She hasn't left before nine."], 1, "Отрицание: hadn't + V3 = hadn't left. Формы didn't had и has not здесь невозможны."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай отрицание и вопрос",
          "write",
          "~3 мин",
          "Преобразуй предложения по образцу: I had finished the report. → I hadn't finished the report. / Had I finished the report?\n1. She had seen the film.\n2. They had arrived before lunch.\n3. He had done his homework.\n4. You had met her before.",
          { answer: "1. She hadn't seen the film. / Had she seen the film?\n2. They hadn't arrived before lunch. / Had they arrived before lunch?\n3. He hadn't done his homework. / Had he done his homework?\n4. You hadn't met her before. / Had you met her before?" },
        ),
        task(
          "check-1",
          "Исправь ошибки в вопросах и отрицаниях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Did you had seen the film before?\n2. Had she went home before the party?\n3. I hadn't never been to Italy.\n4. Where you had lived before moving here?",
          { answer: "1. Had you seen the film before?\n2. Had she gone home before the party?\n3. I had never been to Italy.\n4. Where had you lived before moving here?" },
        ),
        task(
          "speak-1",
          "Три вопроса о прошлом",
          "speak",
          "~2 мин",
          "Задай вслух три вопроса в Past Perfect о прошлом своего друга или одноклассника. Начни с Had you ever…? и What had you…?",
          { audio: ["Had you ever been to London before that trip?", "What had you done before you came to school today?", "Had you seen the film before we watched it together?"] },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-04",
      title: "Past Perfect Continuous",
      summary: "Учимся описывать длительное действие, которое продолжалось до момента в прошлом, с помощью had been + V-ing.",
      blocks: [
        p(
          "Past Perfect Continuous нужен, когда мы хотим подчеркнуть, как долго длилось действие до определённого момента в прошлом. Формула: had been + V-ing (причастие с -ing). He was tired because he had been working all day. Он работал весь день до того момента, как почувствовал усталость.",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "had been + V-ing", "The children had been playing for two hours before dinner."], audio: ["The children had been playing for two hours before dinner."] },
            { cells: ["–", "hadn't been + V-ing", "I hadn't been sleeping well before the exams."], audio: ["I hadn't been sleeping well before the exams."] },
            { cells: ["?", "Had + подлежащее + been + V-ing?", "Had she been waiting for a long time?"], audio: ["Had she been waiting for a long time?"] },
            { cells: ["Сколько времени?", "for + период", "She had been studying English for three years before she moved to London."], audio: ["She had been studying English for three years before she moved to London."] },
            { cells: ["С какого момента?", "since + точка отсчёта", "He had been working there since 2020."], audio: ["He had been working there since 2020."] },
          ],
        ),
        note(
          "Сравни два времени: Past Perfect (had + V3) — важен результат, действие завершено: I had written the letter. Past Perfect Continuous (had been + V-ing) — важен процесс и длительность: I had been writing for two hours. С глаголами состояния (know, be, like, have, believe) Past Perfect Continuous обычно не используем: I had known him for years (не had been knowing).",
        ),
        list([
          "He was tired because he had been working all day. — Он устал, потому что работал весь день.",
          "She had been studying English for three years before she moved to London. — Она учила английский три года, прежде чем переехала в Лондон.",
          "They had been waiting for an hour when the bus finally came. — Они ждали час, когда наконец пришёл автобус.",
          "I hadn't been sleeping well, so I felt awful. — Я плохо спал, поэтому чувствовал себя ужасно.",
          "Had you been watching TV when I called? — Ты смотрел телевизор, когда я позвонил?",
        ]),
        quiz(
          [
            q("When I met her, she ___ English for six years.", ["had been learning", "has been learning", "was learning", "had been learned"], 0, "Длительное действие до момента в прошлом (when I met her) → had been + V-ing."),
            q("Какое предложение с Past Perfect Continuous НЕВЕРНО?", ["She had been waiting for two hours.", "I had been knowing him for years.", "They had been playing tennis all morning.", "He had been working there since 2020."], 1, "Know — глагол состояния, с ним Continuous не используется: I had known him for years."),
            q("By the time the guests arrived, we ___ for three hours.", ["had been cooking", "have been cooking", "were cooking", "had cooking"], 0, "Действие длилось три часа до прихода гостей: had been cooking."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Причина и следствие",
          "write",
          "~3 мин",
          "Соедини пары в одно предложение с Past Perfect Continuous и Past Simple:\n1. He was tired. He had been driving all day.\n2. Her eyes were red. She had been crying.\n3. The ground was wet. It had been raining.\n4. I was cold. I had been standing outside for an hour.",
          { answer: "1. He was tired because he had been driving all day.\n2. Her eyes were red because she had been crying.\n3. The ground was wet because it had been raining.\n4. I was cold because I had been standing outside for an hour." },
        ),
        task(
          "speak-1",
          "Объясни результат",
          "speak",
          "~2 мин",
          "Представь, что видишь результаты событий. Объясни их вслух всеми тремя временами: His eyes are red. Her clothes are dirty. The road is wet. He was out of breath. Используй was / were / is + because + had been + V-ing.",
          { audio: ["His eyes are red because he has been reading all night.", "Her clothes were dirty because she had been working in the garden.", "The road was wet because it had been raining.", "He was out of breath because he had been running."] },
        ),
        task(
          "check-1",
          "Past Perfect или Past Perfect Continuous?",
          "check",
          "~2 мин",
          "Раскрой скобки, выбрав правильную форму:\n1. She was tired because she ___ (work) since morning.\n2. He ___ (write) three emails before lunch.\n3. They ___ (play) chess for an hour when I came.\n4. I ___ (never / be) to that café before.",
          { answer: "1. had been working\n2. had written\n3. had been playing\n4. had never been" },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-05",
      title: "Выбор времени в рассказе",
      summary: "Учимся правильно выбирать между Past Simple, Past Continuous, Past Perfect и Past Perfect Continuous в рассказе.",
      blocks: [
        p(
          "Хороший рассказ в прошлом состоит из нескольких «слоёв». Past Simple двигает сюжет вперёд (события идут одно за другим). Past Continuous рисует фон и действие в процессе. Past Perfect показывает, что произошло ещё раньше. Past Perfect Continuous подчёркивает, как долго длилось действие до какого-то момента. Например: It was raining. I was walking home when I realised that I had left my umbrella on the bus.",
        ),
        table(
          ["Время", "Роль в рассказе", "Пример"],
          [
            { cells: ["Past Simple", "главные события, шаги сюжета", "I woke up, got dressed and went out."], audio: ["I woke up, got dressed and went out."] },
            { cells: ["Past Continuous", "фон, обстановка, действие в процессе", "The sun was shining and the birds were singing."], audio: ["The sun was shining and the birds were singing."] },
            { cells: ["Past Perfect", "то, что случилось ещё раньше", "I realised that I had left my keys at home."], audio: ["I realised that I had left my keys at home."] },
            { cells: ["Past Perfect Continuous", "как долго длилось действие до момента", "She had been waiting for an hour when the bus finally came."], audio: ["She had been waiting for an hour when the bus finally came."] },
          ],
        ),
        note(
          "Не ставь Past Perfect везде подряд. Если события идут по порядку, нужен Past Simple: I got up, had breakfast and went to school. (не had got up). Past Perfect нужен, когда ты нарушаешь этот порядок и возвращаешься назад: When I got to school, I realised that I had left my homework at home.",
        ),
        list([
          "It was raining. (фон) I was walking home (процесс) when I saw an old friend. (событие)",
          "When I got to the party, (событие) most of my friends had already left. (раньше)",
          "She was tired (результат) because she had been studying all night. (длительность до момента)",
          "I didn't go to the cinema with them because I had already seen the film. (раньше)",
          "While we were having dinner, (фон) the lights suddenly went out. (событие)",
        ]),
        quiz(
          [
            q("It ___ when I left the house, so I took my umbrella.", ["rained", "was raining", "had rained", "had been raining"], 1, "Фон, действие в процессе в момент, когда я выходил: was raining."),
            q("When I got to the party, my friends ___ already ___.", ["have / left", "had / left", "was / leaving", "did / leave"], 1, "Друзья ушли раньше, чем я пришёл: had already left."),
            q("I was walking home when I ___ that I had left my phone on the bus.", ["realise", "realised", "had realised", "was realising"], 1, "Короткое событие прерывает фоновое действие: realised (Past Simple)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Определи время",
          "write",
          "~2 мин",
          "Определи время выделенного глагола:\n1. She was tired because she had been working all day.\n2. We were watching TV when the phone rang.\n3. I had never seen such a big house before.\n4. He got up, made coffee and left.",
          { answer: "1. Past Perfect Continuous\n2. were watching — Past Continuous; rang — Past Simple\n3. Past Perfect\n4. Past Simple" },
        ),
        task(
          "speak-1",
          "Опиши сцену",
          "speak",
          "~3 мин",
          "Опиши вслух любую сцену из своей жизни (5–6 предложений): где ты был(а), что происходило вокруг, что случилось и что случилось ещё раньше. Используй все четыре времени.",
          { audio: ["It was a cold evening and it was raining.", "I was waiting for the bus when I saw a small dog.", "The dog had lost its owner.", "A woman had been looking for it for an hour.", "In the end, she found us and took the dog home."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе",
          "check",
          "~3 мин",
          "Найди и исправь ошибки:\n1. I had got up, had washed and had gone to school.\n2. When I was arriving at the station, the train had already left.\n3. She had been knowing him for years.\n4. I was very tired because I was working all day.",
          { answer: "1. I got up, washed and went to school.\n2. When I arrived at the station, the train had already left.\n3. She had known him for years.\n4. I was very tired because I had been working all day." },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-06",
      title: "Связки рассказа",
      summary: "Собираем коллекцию связок: by the time, as soon as, after, before, when, while, then, finally, in the end.",
      blocks: [
        p(
          "Связки (linking words) помогают слушателю понять порядок событий и связь между ними. Без них рассказ превращается в набор коротких предложений: I woke up. I had breakfast. I went to school. Со связками история звучит естественно: When I woke up, I had breakfast. Then I went to school. As soon as I arrived, I called my friend.",
        ),
        table(
          ["Связка", "Значение", "Пример"],
          [
            { cells: ["by the time", "к тому времени как, когда", "By the time we arrived, the concert had started."], audio: ["By the time we arrived, the concert had started."] },
            { cells: ["as soon as", "как только", "As soon as we arrived, we called our parents."], audio: ["As soon as we arrived, we called our parents."] },
            { cells: ["after", "после того как", "After we had finished dinner, we went for a walk."], audio: ["After we had finished dinner, we went for a walk."] },
            { cells: ["before", "до того как, перед тем как", "She had finished her homework before her friends came."], audio: ["She had finished her homework before her friends came."] },
            { cells: ["when", "когда", "When I heard the news, I called my mum."], audio: ["When I heard the news, I called my mum."] },
            { cells: ["while", "пока, в то время как", "While I was cooking, my brother was playing computer games."], audio: ["While I was cooking, my brother was playing computer games."] },
            { cells: ["then", "затем, потом", "We had lunch. Then we went to the park."], audio: ["We had lunch. Then we went to the park."] },
            { cells: ["finally", "наконец (после долгого ожидания)", "The bus finally arrived."], audio: ["The bus finally arrived."] },
            { cells: ["in the end", "в конце концов, в итоге", "In the end, everything was fine."], audio: ["In the end, everything was fine."] },
          ],
        ),
        note(
          "Не путай in the end и at the end. In the end = в итоге, в конце концов (о результате): In the end, we decided to stay at home. At the end of + существительное = в конце чего-то: at the end of the film, at the end of the street. Также различай then (затем) и than (чем): We ate, then we left. She is taller than me.",
        ),
        list([
          "In the end, we found the hotel and had a good rest. — В конце концов мы нашли гостиницу и хорошо отдохнули.",
          "At the end of the film, the main character came back home. — В конце фильма главный герой вернулся домой.",
          "Finally, after an hour of waiting, the taxi arrived. — Наконец, после часа ожидания, приехало такси.",
          "First we had lunch, then we went shopping. — Сначала мы пообедали, затем пошли за покупками.",
          "While my sister was doing her homework, I was cleaning my room. — Пока моя сестра делала уроки, я убирал свою комнату.",
        ]),
        quiz(
          [
            q("___ we arrived, the concert had already started.", ["By the time", "While", "Then", "As soon as"], 0, "Концерт начался раньше, чем мы пришли: By the time we arrived, the concert had already started."),
            q("___ I was doing my homework, my brother was playing computer games.", ["As soon as", "While", "By the time", "After"], 1, "Два длительных действия происходили одновременно → While + Past Continuous."),
            q("We didn't win the match, but ___ we had a great time.", ["at the end", "in the end", "finally", "then"], 1, "In the end = в итоге, о результате. At the end нужно с of + существительное."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь связку",
          "write",
          "~2 мин",
          "Вставь подходящие связки: by the time, as soon as, while, in the end, then.\n1. ___ I was walking home, it started to rain.\n2. ___ she saw the dog, she started smiling.\n3. ___ we got to the theatre, the play had already begun.\n4. We had a walk in the park. ___, we went to a café.\n5. We couldn't find our keys, but ___ we got into the house through the window.",
          { answer: "1. While\n2. As soon as\n3. By the time\n4. Then\n5. in the end" },
        ),
        task(
          "speak-1",
          "История по цепочке",
          "speak",
          "~2 мин",
          "Расскажи вслух короткую историю из 4–5 предложений, используя as soon as, while, by the time и in the end. Не забудь про Past Perfect там, где действие было раньше.",
          { audio: ["As soon as I got home, I realised that I had lost my keys.", "While I was looking for them, my neighbour came out.", "By the time we found the keys, it had got dark.", "In the end, we got home safely."] },
        ),
        task(
          "listen-1",
          "Вставь пропущенную связку",
          "listen",
          "~2 мин",
          "Послушай предложения и напиши, какая связка в них пропущена.",
          { audio: ["By the time we arrived, the film had started.", "As soon as she saw me, she waved.", "While I was cooking, the children were playing.", "In the end, we decided to stay at home."], answer: "1. by the time\n2. as soon as\n3. while\n4. in the end" },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-07",
      title: "when, while, as soon as, by the time",
      summary: "Разбираем правила соединения событий в прошлом с помощью when, while, as soon as и by the time.",
      blocks: [
        p(
          "Эти четыре слова соединяют части сложного предложения и подсказывают, как соотносятся события. When обычно соединяет короткое событие с другим событием. While подчёркивает длительное действие или два одновременных процесса. As soon as говорит, что второе действие последовало сразу за первым. By the time показывает, что к моменту второго события первое уже завершилось.",
        ),
        table(
          ["Конструкция", "Смысл", "Пример"],
          [
            { cells: ["When + Past Simple, Past Simple", "два события по очереди", "When I heard the news, I called my friend."], audio: ["When I heard the news, I called my friend."] },
            { cells: ["Past Continuous + when + Past Simple", "короткое событие прерывает длительное", "I was having a shower when the phone rang."], audio: ["I was having a shower when the phone rang."] },
            { cells: ["While + Past Continuous, Past Continuous", "два длительных действия одновременно", "While I was cooking, my dad was reading."], audio: ["While I was cooking, my dad was reading."] },
            { cells: ["While + Past Continuous, Past Simple", "длинное действие, на фоне которого случилось короткое", "While I was walking home, I met Tom."], audio: ["While I was walking home, I met Tom."] },
            { cells: ["As soon as + Past Simple / Past Perfect, Past Simple", "сразу после", "As soon as we arrived, we called our parents."], audio: ["As soon as we arrived, we called our parents."] },
            { cells: ["By the time + Past Simple, Past Perfect", "к моменту, когда", "By the time we got to the cinema, the film had already started."], audio: ["By the time we got to the cinema, the film had already started."] },
          ],
        ),
        note(
          "Три частые ошибки: 1) While I was ten, I lived in a village. — While не используют для возраста и состояния; здесь нужно When I was ten… 2) By the time we arrived, the film started. — если хотим показать, что фильм начался раньше, нужно had started. 3) During I was walking home. — during + существительное (during the lesson), а с придаточным — while + подлежащее и глагол.",
        ),
        list([
          "When I was ten, we moved to a small town. — Когда мне было десять, мы переехали в маленький город.",
          "I was having a shower when the phone rang. — Я принимал душ, когда зазвонил телефон.",
          "While my mum was cooking, I was setting the table. — Пока мама готовила, я накрывал на стол.",
          "As soon as the bell rang, the students ran out of the classroom. — Как только прозвенел звонок, ученики выбежали из класса.",
          "By the time the ambulance arrived, the injured man had already left. — К тому времени как приехала скорая, пострадавший уже ушёл.",
        ]),
        quiz(
          [
            q("___ I was walking home, I met an old friend.", ["While", "By the time", "As soon as", "Then"], 0, "Длительное действие-фон (I was walking home) + короткое событие (I met) → While."),
            q("___ she had finished the report, she sent it to her manager.", ["As soon as", "While", "By the time", "During"], 0, "Сразу после того, как отчёт был готов, она отправила его: As soon as."),
            q("By the time the police ___, the thieves ___.", ["arrived / had escaped", "had arrived / escaped", "arrived / have escaped", "were arriving / had escaped"], 0, "К моменту приезда полиции воры уже сбежали: by the time + Past Simple, главное — Past Perfect."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери связку",
          "write",
          "~3 мин",
          "Вставь when, while, as soon as или by the time:\n1. ___ I was ten, we lived in a small village.\n2. ___ the teacher came in, everyone stopped talking.\n3. ___ we got to the airport, the plane had already taken off.\n4. ___ I was doing my homework, my sister was watching TV.\n5. ___ I saw him, I ran to say hello.",
          { answer: "1. When\n2. As soon as\n3. By the time\n4. While\n5. As soon as" },
        ),
        task(
          "check-1",
          "Исправь ошибки со связками",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. While I was ten, we moved to Moscow.\n2. During I was walking home, it began to rain.\n3. By the time we arrived, the film has already started.\n4. She was cooking when the phone was ringing.",
          { answer: "1. When I was ten, we moved to Moscow.\n2. While I was walking home, it began to rain.\n3. By the time we arrived, the film had already started.\n4. She was cooking when the phone rang." },
        ),
        task(
          "speak-1",
          "Соедини события",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о прошлом, используя каждую связку по одному разу: when, while, as soon as, by the time.",
          { audio: ["When I was ten, we moved to a small town.", "While I was walking home, it started to rain.", "As soon as I got home, I had a snack.", "By the time I finished my homework, my parents had already had dinner."] },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-08",
      title: "Рассказываю историю о случае из жизни",
      summary: "Учимся строить устный рассказ из 6–8 предложений: фон, события, предыстория и финал.",
      blocks: [
        p(
          "Хороший устный рассказ о случае из жизни состоит из 6–8 предложений и имеет структуру: 1) когда и где это было (фон); 2) что происходило (Past Continuous); 3) что случилось (Past Simple); 4) что было ещё раньше (Past Perfect); 5) чем всё закончилось и что ты почувствовал (in the end / eventually). Рассказчик не просто перечисляет факты, а ведёт слушателя за собой.",
        ),
        table(
          ["Предложение из истории", "Роль", "Время"],
          [
            { cells: ["Last winter I was going home from school.", "когда и что происходило", "Past Continuous"], audio: ["Last winter I was going home from school."] },
            { cells: ["It was getting dark and it was snowing.", "фон, обстановка", "Past Continuous"], audio: ["It was getting dark and it was snowing."] },
            { cells: ["Suddenly I realised that I had left my keys at school.", "событие + то, что было раньше", "Past Simple + Past Perfect"], audio: ["Suddenly I realised that I had left my keys at school."] },
            { cells: ["I had also left my phone in my locker, so I couldn't call my parents.", "предыстория и следствие", "Past Perfect + Past Simple"], audio: ["I had also left my phone in my locker, so I couldn't call my parents."] },
            { cells: ["While I was standing near the door, our neighbour saw me and invited me in.", "что случилось дальше", "Past Continuous + Past Simple"], audio: ["While I was standing near the door, our neighbour saw me and invited me in."] },
            { cells: ["In the end, my mum came home and we laughed about my bad luck.", "финал", "Past Simple"], audio: ["In the end, my mum came home and we laughed about my bad luck."] },
          ],
        ),
        note(
          "Полезные фразы для устного рассказа: You'll never believe what happened to me! (Ты не поверишь, что со мной случилось!) I'll never forget the day when… (Я никогда не забуду день, когда…) To cut a long story short… (Короче говоря…) You can imagine how I felt! (Можешь представить, что я чувствовал!) — А ещё используй прямую речь: I thought, «Oh no, not again!»",
        ),
        list([
          "Начни с фона: It was a cold evening… / Last summer I was travelling…",
          "Добавь неожиданный поворот: Suddenly… / All of a sudden… / Then, out of the blue…",
          "Объясни предысторию: I realised that I had… / I had never… before.",
          "Опиши чувства: I was so embarrassed! / I couldn't believe my eyes! / I felt so relieved.",
          "Закончи результат: In the end… / Eventually… / Everything turned out well.",
        ]),
        quiz(
          [
            q("Какое предложение лучше всего задаёт фон (сцену) истории?", ["I had lost my keys.", "It was raining and I was walking home from school.", "So I decided to call my mum.", "In the end, everything was fine."], 1, "Фон и обстановка передаются через Past Continuous: It was raining and I was walking home."),
            q("Какое предложение правильно показывает, что действие случилось раньше остальных в рассказе?", ["I was going home when I realised I had left my keys at school.", "In the end, I got into my flat.", "While I was waiting, I met my neighbour.", "It was getting dark."], 0, "Had left — Past Perfect: ключи остались в школе раньше, чем герой это осознал."),
            q("Чем лучше всего закончить устный рассказ о случае из жизни?", ["By the time I had arrived.", "In the end, everything turned out well and we laughed about it.", "I was walking. It had been raining.", "As soon as I had been leaving."], 1, "In the end + результат и эмоция — естественный финал истории."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "План истории",
          "write",
          "~4 мин",
          "Придумай историю о случае из жизни и напиши её по плану (6–8 предложений): фон → что случилось → что было раньше → развязка → финал. Используй не меньше трёх разных времён и 2–3 связки.",
          { answer: "Образец: Last winter I was going home from school. It was getting dark and it was snowing. Suddenly I realised that I had left my keys at school. I had also left my phone in my locker, so I couldn't call my parents. While I was standing near the door, our neighbour saw me and invited me in. In the end, my mum came home and we laughed about my bad luck." },
        ),
        task(
          "speak-1",
          "Расскажи историю вслух",
          "speak",
          "~3 мин",
          "Перескажи свою историю вслух, не подглядывая в текст. Используй фразы You'll never believe what happened to me! и You can imagine how I felt! Не забудь про Past Perfect для предыстории.",
          { audio: ["You'll never believe what happened to me last winter!", "I was going home from school when I realised that I had left my keys at school.", "You can imagine how I felt!", "In the end, everything turned out well."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи историю по памяти. Через 3 дня расскажи её ещё раз, добавив одно новое предложение с Past Perfect Continuous (had been + V-ing).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-how-it-happened-09",
      title: "Пишу короткий рассказ о запомнившемся событии",
      summary: "Пишем короткий рассказ из 5–6 предложений о запомнившемся событии и учимся его редактировать.",
      blocks: [
        p(
          "Письменный рассказ отличается от устного большей точностью: в нём нет интонации и жестов, поэтому всё держится на временах и связках. Выбери одно событие, составь план из 5–6 предложений: 1) когда и где; 2) фон (Past Continuous); 3) главное событие (Past Simple); 4) то, что было раньше (Past Perfect); 5) результат и чувства.",
        ),
        table(
          ["Предложение рассказа", "Что показывает", "Время"],
          [
            { cells: ["Last summer we went camping in the mountains.", "когда и где", "Past Simple"], audio: ["Last summer we went camping in the mountains."] },
            { cells: ["We had never slept in a tent before, so we were very excited.", "опыт до события + чувства", "Past Perfect + Past Simple"], audio: ["We had never slept in a tent before, so we were very excited."] },
            { cells: ["While my dad was putting up the tent, my mum was making a fire.", "одновременные действия", "Past Continuous"], audio: ["While my dad was putting up the tent, my mum was making a fire."] },
            { cells: ["Suddenly we realised that we had forgotten the matches.", "событие + то, что было раньше", "Past Simple + Past Perfect"], audio: ["Suddenly we realised that we had forgotten the matches."] },
            { cells: ["Fortunately, our neighbours gave us some.", "спасение ситуации", "Past Simple"], audio: ["Fortunately, our neighbours gave us some."] },
            { cells: ["In the end, we spent a wonderful evening by the fire.", "финал и оценка", "Past Simple"], audio: ["In the end, we spent a wonderful evening by the fire."] },
          ],
        ),
        note(
          "Чек-лист перед сдачей текста: 1) в каждом предложении есть подлежащее и глагол; 2) Past Perfect стоит только там, где действие действительно было раньше; 3) неправильные глаголы — в правильной форме (had forgotten, not had forgot); 4) есть связки (when, while, as soon as, in the end); 5) в конце — чувства или вывод. Частая ошибка — начать сразу с «середины»: We had never slept in a tent… без первой фразы о том, где и когда это было.",
        ),
        list([
          "Хорошее начало: Last summer we went camping in the mountains. / It was a rainy Saturday afternoon.",
          "Хорошая середина: While we were…, suddenly… / I realised that I had… / As soon as we…, we…",
          "Хороший конец: It was an unforgettable experience. / I will never forget that day because… / What a day! / Luckily, everything ended well.",
        ]),
        quiz(
          [
            q("Какое предложение лучше всего подходит для начала рассказа о запомнившейся поездке?", ["In the end, we went home.", "Last summer we went camping in the mountains.", "We had never slept in a tent before.", "We were very excited."], 1, "Начало должно сообщить, когда и где это было: Last summer we went camping…"),
            q("В рассказе о походе выбери предложение, где Past Perfect употреблён правильно.", ["We had never slept in a tent before, so we were very excited.", "We were never slept in a tent before, so we were excited.", "We have never slept in a tent before, so we were excited.", "We didn't never sleep in a tent before, so we were excited."], 0, "Опыт до события в прошлом: had never slept. После had — третья форма slept."),
            q("Какая фраза лучше всего подойдёт для вывода в конце рассказа?", ["By the time we arrived at the campsite.", "It was an unforgettable experience, and I will never forget that day.", "While my dad was putting up the tent.", "We had forgotten the matches."], 1, "Вывод подводит итог и выражает отношение автора к событию."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о событии",
          "write",
          "~6 мин",
          "Напиши короткий рассказ (5–6 предложений) о запомнившемся событии: поездке, празднике или неожиданном случае. Следуй плану: когда и где → фон → что случилось → что было раньше → финал и чувства.",
          { answer: "Образец: Last summer we went camping in the mountains. We had never slept in a tent before, so we were very excited. While my dad was putting up the tent, my mum was making a fire. Suddenly we realised that we had forgotten the matches. Fortunately, our neighbours gave us some. In the end, we spent a wonderful evening by the fire." },
        ),
        task(
          "check-1",
          "Отредактируй рассказ",
          "check",
          "~3 мин",
          "В рассказе 6 ошибок. Найди и исправь их:\n«Last summer we go camping. We had never sleep in a tent before, so we was very excited. While my dad was putting up the tent, my mum make a fire. Suddenly we realised that we forgot the matches. In the end, we spend a wonderful evening by the fire.»",
          { answer: "1. we go → we went\n2. had never sleep → had never slept\n3. we was → we were\n4. my mum make → my mum was making\n5. we forgot → we had forgotten\n6. we spend → we spent" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай рассказ и перескажи его по памяти. Через 3 дня напиши новый рассказ о другом событии, используя тот же план и не меньше четырёх связок.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
