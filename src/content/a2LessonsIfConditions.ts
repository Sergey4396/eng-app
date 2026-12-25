// Урок A2 · Тема «Условия: if…» (if-conditions).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const IF_CONDITIONS_LESSON: CourseLesson = {
  slug: "if-conditions",
  title: "Условия: if…",
  subtitle:
    "Учимся говорить об условиях и последствиях: нулевое и первое условное, if + Present Simple и will, запятая, отрицания и вопросы, if и when, обещания и предупреждения.",
  sections: [
    {
      itemId: "a2-if-conditions-01",
      title: "Нулевое условное: if + Present Simple, Present Simple",
      summary: "Говорим о том, что верно всегда: If you heat ice, it melts.",
      blocks: [
        p(
          "Нулевое условное (zero conditional) используем, когда речь идёт о законах природы, правилах и привычках — о том, что происходит всегда при определённом условии. В обеих частях предложения стоит Present Simple.",
        ),
        table(
          ["If-часть (условие)", "Результат", "Перевод"],
          [
            ["If you heat ice,", "it melts.", "Если нагреть лёд, он тает."],
            ["If it rains,", "we stay at home.", "Если идёт дождь, мы остаёмся дома."],
            ["If you mix red and yellow,", "you get orange.", "Если смешать красный и жёлтый, получится оранжевый."],
            ["If you press this button,", "the door opens.", "Если нажать эту кнопку, дверь открывается."],
            ["If my sister reads,", "she wears glasses.", "Если моя сестра читает, она надевает очки."],
          ],
        ),
        note(
          "В нулевом условном в обеих частях — Present Simple. В if-части подлежащее he / she / it получает окончание -s: If it rains…, If she studies…, If the door opens…",
        ),
        list([
          "If you heat water, it boils. — Если нагреть воду, она кипит.",
          "If I drink coffee at night, I can't sleep. — Если я пью кофе на ночь, я не могу уснуть.",
          "If you don't hurry, you miss the bus. — Если не торопишься, опаздываешь на автобус.",
        ]),
        quiz(
          [
            q(
              "Выберите правильное нулевое условное о льде.",
              ["If you heat ice, it melts.", "If you heat ice, it will melt.", "If you will heat ice, it melts.", "If you heated ice, it melts."],
              0,
              "О том, что верно всегда, говорим в Present Simple в обеих частях: If you heat ice, it melts.",
            ),
            q("If it ___, we stay at home.", ["will rain", "rains", "rain", "rained"], 1, "В if-части Present Simple; it → rains."),
            q(
              "Какое предложение говорит о том, что верно всегда?",
              [
                "If you mix red and yellow, you get orange.",
                "If you mix red and yellow, you will get orange tomorrow.",
                "If you will mix red and yellow, you get orange.",
                "If you mixed red and yellow, you get orange.",
              ],
              0,
              "Нулевое условное: Present Simple в обеих частях, без will.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни нулевое условное",
          "write",
          "~2 мин",
          "Вставь глагол в правильной форме:\n1. If you heat ice, it ___ (melt).\n2. If it ___ (rain), we stay at home.\n3. If my mum ___ (read), she wears glasses.\n4. If you don't water plants, they ___ (die).\n5. If you ___ (press) this button, the door opens.",
          { answer: "1. melts\n2. rains\n3. reads\n4. die\n5. press" },
        ),
        task(
          "speak-1",
          "Расскажи о законах природы",
          "speak",
          "~2 мин",
          "Проговори вслух три факта о мире с if. Затем придумай свой пример: что происходит всегда, если…?",
          {
            audio: ["If you heat ice, it melts.", "If you mix red and yellow, you get orange.", "If you don't water plants, they die."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в нулевом условном",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If it rain, we stay at home.\n2. If you heat ice, it melt.\n3. If she study, she passes the test.\n4. If you will press this button, the door opens.",
          {
            answer:
              "1. If it rains, we stay at home.\n2. If you heat ice, it melts.\n3. If she studies, she passes the test.\n4. If you press this button, the door opens.",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-02",
      title: "Первое условное: if + Present Simple, will + глагол",
      summary: "Говорим о реальных планах и последствиях в будущем: If it rains, I will take an umbrella.",
      blocks: [
        p(
          "Первое условное (first conditional) — о реальных ситуациях в будущем. В if-части стоит Present Simple, а в главной части — will + глагол в начальной форме.",
        ),
        table(
          ["If-часть (Present Simple)", "Главная часть (will + глагол)", "Перевод"],
          [
            ["If it rains,", "I will take an umbrella.", "Если пойдёт дождь, я возьму зонт."],
            ["If you study,", "you will pass the test.", "Если будешь учиться, ты сдашь тест."],
            ["If she calls,", "I will tell her the news.", "Если она позвонит, я сообщу ей новость."],
            ["If we miss the bus,", "we will walk home.", "Если мы опоздаем на автобус, мы пойдём домой пешком."],
            ["If you don't hurry,", "you will be late.", "Если не поторопишься, ты опоздаешь."],
          ],
        ),
        note(
          "Сокращения: I will = I'll, she will = she'll, will not = won't. Глагол will не меняется по лицам: he will, they will. После will — только начальная форма глагола, без to и без -s.",
        ),
        list([
          "If I have time, I'll help you. — Если у меня будет время, я помогу тебе.",
          "If you don't hurry, you'll miss the bus. — Если не поторопишься, ты опоздаешь на автобус.",
          "If the weather is good, we'll ride bikes. — Если погода будет хорошей, мы поедем на велосипедах.",
        ]),
        quiz(
          [
            q(
              "Выберите правильное первое условное.",
              [
                "If it rains, I will take an umbrella.",
                "If it will rain, I take an umbrella.",
                "If it rains, I take an umbrella tomorrow.",
                "If it rain, I will take an umbrella.",
              ],
              0,
              "If + Present Simple, will + глагол: If it rains, I will take an umbrella.",
            ),
            q("If you study, you ___ the test.", ["pass", "will pass", "passed", "will passing"], 1, "В главной части will + начальная форма глагола: will pass."),
            q("If she ___ me, I will help her.", ["will ask", "asks", "ask", "asked"], 1, "В if-части Present Simple; she → asks."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки",
          "write",
          "~3 мин",
          "Поставь глаголы в правильную форму:\n1. If it ___ (rain), I will stay at home.\n2. If you ___ (study), you will pass the test.\n3. If we ___ (miss) the bus, we will walk.\n4. I will call you if I ___ (need) help.\n5. She ___ (be) happy if you invite her.",
          { answer: "1. rains\n2. study\n3. miss\n4. need\n5. will be" },
        ),
        task(
          "speak-1",
          "Мои планы с if",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о своих планах на выходные с if + Present Simple и will. Начни с If the weather is good…, If it rains…",
          {
            audio: ["If it rains, I will stay at home.", "If the weather is good, I will ride my bike.", "If I have time, I will help my mum."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в первом условном",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. If it will rain, I will stay at home.\n2. If you study, you pass the test.\n3. If she call me, I will answer.\n4. We miss the bus if we will not hurry.",
          {
            answer:
              "1. If it rains, I will stay at home.\n2. If you study, you will pass the test.\n3. If she calls me, I will answer.\n4. We will miss the bus if we don't hurry.",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-03",
      title: "Запятая: if-часть в начале предложения",
      summary: "Учимся правильно ставить запятую и менять части местами: If I see him, I will tell him. / I will tell him if I see him.",
      blocks: [
        p(
          "Условное предложение состоит из двух частей: if-части (условие) и главной части (результат). Их можно менять местами, и смысл не изменится. Важно только помнить про запятую.",
        ),
        table(
          ["Порядок частей", "Пример", "Запятая"],
          [
            ["If-часть → главная часть", "If I see him, I will tell him.", "Запятая после if-части"],
            ["Главная часть → if-часть", "I will tell him if I see him.", "Запятой нет"],
            ["If-часть → главная часть", "If you don't hurry, you will miss the bus.", "Запятая после if-части"],
            ["Главная часть → if-часть", "You will miss the bus if you don't hurry.", "Запятой нет"],
          ],
        ),
        note(
          "В английском запятая в условном предложении ставится только тогда, когда if-часть стоит первой. Если предложение начинается с главной части, запятая перед if не нужна.",
        ),
        list([
          "If I see him, I will tell him. = I will tell him if I see him.",
          "If it rains, we will stay at home. = We will stay at home if it rains.",
          "If you help me, I will help you. = I will help you if you help me.",
        ]),
        quiz(
          [
            q(
              "Где нужна запятая?",
              ["If I see him I will tell him.", "If I see him, I will tell him.", "If, I see him I will tell him.", "If I see him I, will tell him."],
              1,
              "If-часть в начале → запятая после неё: If I see him, I will tell him.",
            ),
            q(
              "Выберите правильный вариант без лишней запятой.",
              ["I will tell him, if I see him.", "I will tell him if I see him.", "I will tell him if, I see him.", "I will, tell him if I see him."],
              1,
              "Главная часть первая → запятая перед if не нужна.",
            ),
            q(
              "Какое предложение написано правильно?",
              [
                "If you don't hurry you will miss the bus.",
                "If you don't hurry, you will miss the bus.",
                "If you don't hurry, you will miss the bus,",
                "If, you don't hurry, you will miss the bus.",
              ],
              1,
              "If-часть в начале, запятая после неё, в конце точка.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Переставь части",
          "write",
          "~3 мин",
          "Перепиши предложения, начиная с if-части, и поставь запятую:\n1. I will call you if I have time.\n2. She will be happy if you invite her.\n3. We will stay at home if it rains.\n4. You will pass the test if you study.",
          {
            answer:
              "1. If I have time, I will call you.\n2. If you invite her, she will be happy.\n3. If it rains, we will stay at home.\n4. If you study, you will pass the test.",
          },
        ),
        task(
          "check-1",
          "Запятая или нет?",
          "check",
          "~3 мин",
          "Прочитай предложения и скажи, нужна ли запятая. Запиши предложения правильно:\n1. If you are late I will go without you.\n2. I will go without you if you are late.\n3. If it rains we will cancel the match.\n4. We will cancel the match if it rains.",
          {
            answer:
              "1. If you are late, I will go without you. (запятая нужна)\n2. I will go without you if you are late. (запятая не нужна)\n3. If it rains, we will cancel the match. (запятая нужна)\n4. We will cancel the match if it rains. (запятая не нужна)",
          },
        ),
        task(
          "speak-1",
          "Скажи двумя способами",
          "speak",
          "~2 мин",
          "Придумай 2 своих условных предложения и скажи каждое двумя способами: сначала с if в начале, потом с if в конце. На письме следи за запятой.",
          { audio: ["If I see him, I will tell him.", "I will tell him if I see him."] },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-04",
      title: "Отрицания и вопросы с if",
      summary: "Строим отрицания в if-части и главной части и задаём вопросы: If you don't hurry, you will miss the bus. Will you come if I invite you?",
      blocks: [
        p(
          "В условных предложениях отрицание можно поставить в любой части. В if-части используем don't / doesn't + глагол, в главной — won't (= will not). Вопрос задаём к главной части: will выходит на первое место, а if-часть остаётся в конце.",
        ),
        table(
          ["Тип", "Пример", "Перевод"],
          [
            ["Отрицание в if-части", "If you don't hurry, you will miss the bus.", "Если не поторопишься, ты опоздаешь на автобус."],
            ["Отрицание в главной части", "If you are late, I won't wait for you.", "Если опоздаешь, я не буду тебя ждать."],
            ["Отрицание в обеих частях", "If he doesn't call, I won't worry.", "Если он не позвонит, я не буду волноваться."],
            ["Вопрос", "Will you come if I invite you?", "Ты придёшь, если я тебя приглашу?"],
            ["Короткий ответ", "Yes, I will. / No, I won't.", "Да, приду. / Нет, не приду."],
          ],
        ),
        note(
          "В вопросе will ставится перед подлежащим главной части: Will you come…? В if-части порядок слов не меняется: …if I invite you? Сокращение won't = will not.",
        ),
        list([
          "If you don't study, you won't pass the test. — Если не будешь учиться, не сдашь тест.",
          "If it doesn't rain, we will go for a walk. — Если дождя не будет, мы пойдём гулять.",
          "What will you do if you miss the bus? — Что ты сделаешь, если опоздаешь на автобус?",
        ]),
        quiz(
          [
            q("If you don't hurry, you ___ the bus.", ["will miss", "miss", "won't miss", "missed"], 0, "Отрицание в if-части, в главной — will + глагол: you will miss."),
            q(
              "Выберите правильный вопрос.",
              ["Will you come if I invite you?", "Do you will come if I invite you?", "Will you come if I will invite you?", "You will come if I invite you?"],
              0,
              "Will выходит перед подлежащим: Will you come…? В if-части — Present Simple.",
            ),
            q("If he doesn't call, I ___ worried.", ["won't be", "don't be", "will not", "am not"], 0, "Отрицание в главной части: won't + глагол be → won't be."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай предложения отрицательными",
          "write",
          "~3 мин",
          "Поставь don't / doesn't в if-часть и закончи предложение:\n1. If you ___ hurry, you will miss the bus.\n2. If it ___ rain, we will go for a walk.\n3. If she ___ call me, I will be worried.\n4. If they ___ help us, we won't finish today.",
          {
            answer:
              "1. If you don't hurry, you will miss the bus.\n2. If it doesn't rain, we will go for a walk.\n3. If she doesn't call me, I will be worried.\n4. If they don't help us, we won't finish today.",
          },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Will you… if…? и сам(а) ответь на них коротко: Yes, I will. / No, I won't.",
          { audio: ["Will you come if I invite you?", "Yes, I will. / No, I won't.", "What will you do if it rains tomorrow?"] },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах и отрицаниях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. If you don't hurry, you miss the bus.\n2. Will you come if I will invite you?\n3. If he doesn't call, I don't worry.\n4. Do you will help me if I ask?",
          {
            answer:
              "1. If you don't hurry, you will miss the bus.\n2. Will you come if I invite you?\n3. If he doesn't call, I won't worry.\n4. Will you help me if I ask?",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-05",
      title: "После if не используем will",
      summary: "Главное правило условных: в if-части — Present Simple, даже если речь о будущем.",
      blocks: [
        p(
          "В русском языке мы говорим «Если завтра будет дождь…». В английском после if о будущем говорим в Present Simple: If it rains tomorrow…, а не If it will rain tomorrow. Will стоит только в главной части.",
        ),
        table(
          ["Неправильно", "Правильно", "Почему"],
          [
            ["If it will rain tomorrow, …", "If it rains tomorrow, …", "после if — Present Simple"],
            ["If she will call, …", "If she calls, …", "he / she / it → глагол с -s"],
            ["If you will study, …", "If you study, …", "после if нет will"],
            ["I will help you if you will ask.", "I will help you if you ask.", "will только в главной части"],
          ],
        ),
        note(
          "Запомни формулу: If + Present Simple, will + глагол. Слова tomorrow, next week, next year могут стоять в предложении, но после if всё равно Present Simple.",
        ),
        list([
          "If it rains tomorrow, we will stay at home. — Если завтра пойдёт дождь, мы останемся дома.",
          "If I see her tomorrow, I will give her the book. — Если я увижу её завтра, я отдам ей книгу.",
          "If you don't study, you won't pass the test. — Если не будешь учиться, не сдашь тест.",
        ]),
        quiz(
          [
            q(
              "Выберите правильное предложение о завтрашнем дне.",
              [
                "If it will rain tomorrow, we will stay at home.",
                "If it rains tomorrow, we will stay at home.",
                "If it rain tomorrow, we will stay at home.",
                "If it is rain tomorrow, we will stay at home.",
              ],
              1,
              "После if о будущем — Present Simple: If it rains tomorrow…",
            ),
            q("If she ___ tomorrow, I will tell her.", ["will call", "calls", "call", "called"], 1, "После if — Present Simple; she → calls."),
            q(
              "Найди предложение без ошибки.",
              ["I will help you if you will ask.", "I will help you if you ask.", "I help you if you will ask.", "I will help you if you asked tomorrow."],
              1,
              "Will только в главной части: I will help you if you ask.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Исправь ошибки с will",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If it will snow tomorrow, we will stay at home.\n2. If she will come, we will play.\n3. I will call you if I will have time.\n4. If you will not hurry, you will miss the bus.",
          {
            answer:
              "1. If it snows tomorrow, we will stay at home.\n2. If she comes, we will play.\n3. I will call you if I have time.\n4. If you don't hurry, you will miss the bus.",
          },
        ),
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~4 мин",
          "Переведи предложения:\n1. Если завтра будет дождь, я возьму зонт.\n2. Если она позвонит, я отвечу.\n3. Если мы не поторопимся, мы опоздаем на автобус.\n4. Я помогу тебе, если у меня будет время.",
          {
            answer:
              "1. If it rains tomorrow, I will take an umbrella.\n2. If she calls, I will answer.\n3. If we don't hurry, we will miss the bus.\n4. I will help you if I have time.",
          },
        ),
        task(
          "speak-1",
          "Цепочка if",
          "speak",
          "~3 мин",
          "Построй цепочку из 3–4 предложений: результат одного становится условием следующего. Например: If it rains, I will stay at home. If I stay at home, I will read a book…",
          { audio: ["If it rains tomorrow, I will stay at home.", "If I stay at home, I will watch a film."] },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-06",
      title: "If и when для будущих ситуаций",
      summary: "Различаем if (если, может быть) и when (когда, точно будет): I'll call you when I arrive. If I have time, I'll help you.",
      blocks: [
        p(
          "И if, и when могут говорить о будущем. Но if — это «если» (ситуация может произойти, а может и нет), а when — «когда» (мы уверены, что это произойдёт). После обоих слов о будущем используем Present Simple, без will.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            ["if", "если (не уверены, что будет)", "If I have time, I'll help you."],
            ["when", "когда (точно будет)", "I'll call you when I arrive."],
            ["if", "если (может быть, а может нет)", "If it rains, we'll stay at home."],
            ["when", "когда (точно будет)", "When I grow up, I'll be a doctor."],
          ],
        ),
        note(
          "После when о будущем тоже не ставим will: I'll call you when I arrive (не when I will arrive). Сравни: When I arrive, I will call you. = I will call you when I arrive.",
        ),
        list([
          "I'll call you when I get home. — Я позвоню тебе, когда приду домой.",
          "When the lesson ends, we will go to the café. — Когда урок закончится, мы пойдём в кафе.",
          "If I see him, I'll tell him. — Если я его увижу, я ему скажу.",
          "When I see him, I'll tell him. — Когда я его увижу, я ему скажу.",
        ]),
        quiz(
          [
            q(
              "Я точно приду домой и тогда позвоню. Выбери предложение.",
              ["I will call you if I get home.", "I will call you when I get home.", "I will call you when I will get home.", "I call you when I get home."],
              1,
              "Действие точно произойдёт → when; после when — Present Simple.",
            ),
            q("If I ___ time, I'll help you.", ["will have", "have", "had", "am have"], 1, "После if о будущем — Present Simple: If I have time…"),
            q("When the lesson ___, we will go home.", ["will end", "ends", "end", "ended"], 1, "После when — Present Simple; the lesson → ends."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "If или when?",
          "write",
          "~3 мин",
          "Вставь if или when:\n1. I'll call you ___ I arrive at the hotel.\n2. ___ it rains, we will cancel the match.\n3. ___ I finish my homework, I will watch a film. (я точно закончу)\n4. ___ you don't hurry, you will miss the bus.\n5. She will be happy ___ you invite her.",
          { answer: "1. when\n2. If\n3. When\n4. If\n5. if" },
        ),
        task(
          "speak-1",
          "Обещания с when",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о будущем с when: что ты сделаешь, когда что-то точно произойдёт (когда закончится урок, когда придёшь домой, когда увидишь друга).",
          {
            audio: ["I'll call you when I get home.", "When the lesson ends, we will go to the café.", "I'll tell him when I see him."],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с when и if",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I will call you when I will arrive.\n2. When I will finish my homework, I will watch a film.\n3. If I will have time, I'll help you.",
          {
            answer:
              "1. I will call you when I arrive.\n2. When I finish my homework, I will watch a film.\n3. If I have time, I'll help you.",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-07",
      title: "Обещания и предупреждения с if",
      summary: "Даём обещания и предупреждаем: If you help me, I will help you. If you are late, I will go without you.",
      blocks: [
        p(
          "С помощью if можно пообещать что-то или предупредить. Обещание звучит как «Если ты…, я…», предупреждение — как «Если ты не…, то…». В обоих случаях работает формула: if + Present Simple, will / won't + глагол.",
        ),
        table(
          ["Ситуация", "Фраза", "Перевод"],
          [
            ["Обещание", "If you help me, I will help you.", "Если ты поможешь мне, я помогу тебе."],
            ["Обещание", "If you tell me the truth, I won't be angry.", "Если скажешь правду, я не буду сердиться."],
            ["Предупреждение", "If you are late, I will go without you.", "Если ты опоздаешь, я уйду без тебя."],
            ["Предупреждение", "If you don't study, you will fail the test.", "Если не будешь учиться, ты провалишь тест."],
            ["Предупреждение", "If you touch the hot pan, you will burn your hand.", "Если тронешь горячую сковороду, обожжёшь руку."],
          ],
        ),
        note(
          "Чтобы предупредить, часто используют отрицание в if-части: If you don't hurry…, If you don't listen…. Слова warning (предупреждение) и warn (предупреждать) помогут рассказать о предупреждении: I warn you! — Я тебя предупреждаю!",
        ),
        list([
          "I warn you: if you are late again, I won't wait for you. — Я тебя предупреждаю: если ты снова опоздаешь, я не буду тебя ждать.",
          "Don't worry! If I have time, I will help you. — Не волнуйся! Если у меня будет время, я помогу тебе.",
          "If you don't take an umbrella, you will get wet. — Если не возьмёшь зонт, промокнешь.",
        ]),
        quiz(
          [
            q(
              "Ты предупреждаешь друга, что уйдёшь без него, если он опоздает. Выбери фразу.",
              [
                "If you are late, I will go without you.",
                "If you will be late, I go without you.",
                "If you are late, I go without you yesterday.",
                "If you were late, I will go without you.",
              ],
              0,
              "Предупреждение: if + Present Simple, will + глагол.",
            ),
            q("If you help me, I ___ you with your homework.", ["help", "will help", "helped", "will helping"], 1, "Обещание: в главной части will + глагол."),
            q("If you don't study, you ___ the test.", ["fail", "will fail", "won't fail", "failed"], 1, "Предупреждение: if + Present Simple, will + глагол → will fail."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Обещания и предупреждения",
          "write",
          "~3 мин",
          "Закончи предложения:\n1. If you help me, …\n2. If you are late, …\n3. If you don't study, …\n4. If you tell me the truth, …",
          {
            answer:
              "Образец: 1. If you help me, I will help you.\n2. If you are late, I will go without you.\n3. If you don't study, you will fail the test.\n4. If you tell me the truth, I won't be angry.",
          },
        ),
        task(
          "speak-1",
          "Дай обещание и предупреждение",
          "speak",
          "~2 мин",
          "Придумай и скажи вслух одно обещание и одно предупреждение с if для друга или младшего брата / сестры.",
          {
            audio: ["If you help me, I will help you.", "If you are late, I will go without you.", "If you don't study, you will fail the test."],
          },
        ),
        task(
          "listen-1",
          "Обещание или предупреждение?",
          "listen",
          "~2 мин",
          "Послушай предложения (🔊) и определи, где обещание (promise), а где предупреждение (warning).",
          {
            audio: [
              "If you help me, I will help you.",
              "If you are late, I will go without you.",
              "If you tell me the truth, I won't be angry.",
              "If you don't hurry, you will miss the bus.",
            ],
            answer: "1. обещание\n2. предупреждение\n3. обещание\n4. предупреждение",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-08",
      title: "Планы на выходные с if",
      summary: "Рассказываем о планах на выходные: If the weather is good, I will ride my bike. If it's rainy, I will stay at home.",
      blocks: [
        p(
          "Планы на выходные часто зависят от погоды и времени. Расскажи, что ты будешь делать, если… — и что не будешь, если… . Используй if + Present Simple и will / won't.",
        ),
        table(
          ["Условие", "План", "Перевод"],
          [
            ["If the weather is good,", "I will ride my bike.", "Если погода будет хорошей, я поеду на велосипеде."],
            ["If it's rainy,", "I will stay at home and read.", "Если будет дождливо, я останусь дома и буду читать."],
            ["If my friend calls,", "we will go to the park.", "Если позвонит друг, мы пойдём в парк."],
            ["If I finish my homework early,", "I will watch a film.", "Если я рано закончу домашнее задание, я посмотрю фильм."],
            ["If I have money,", "I will buy a new game.", "Если у меня будут деньги, я куплю новую игру."],
          ],
        ),
        note(
          "Полезные слова: maybe (может быть), probably (наверное), I think… (я думаю…). Например: If it rains, I will probably stay at home.",
        ),
        list([
          "If we go to the cinema, we will watch a comedy. — Если мы пойдём в кино, мы посмотрим комедию.",
          "If my grandma visits us, we will bake a cake. — Если бабушка приедет к нам, мы испечём торт.",
          "If I don't finish my homework, I won't go out. — Если я не закончу домашнее задание, я не пойду гулять.",
        ]),
        quiz(
          [
            q("If the weather ___ good, I will ride my bike.", ["will be", "is", "are", "be"], 1, "После if — Present Simple: If the weather is good…"),
            q("If it's rainy, I ___ at home.", ["stay", "will stay", "stayed", "will staying"], 1, "Главная часть: will + глагол → will stay."),
            q(
              "Выбери правильный план на выходные.",
              [
                "If I finish my homework, I will go to the park.",
                "If I will finish my homework, I go to the park.",
                "If I finish my homework, I go to the park tomorrow.",
                "If I finished my homework, I will go to the park.",
              ],
              0,
              "If + Present Simple, will + глагол.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Планы на выходные",
          "write",
          "~4 мин",
          "Напиши 5 предложений о своих планах на выходные с if. Используй идеи: погода, друзья, домашнее задание, деньги, кино.",
          {
            answer:
              "Образец: If the weather is good, I will ride my bike. If it's rainy, I will stay at home. If my friend calls, we will play football. If I finish my homework early, I will watch a film. If I have money, I will buy a new game.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о планах вслух",
          "speak",
          "~2 мин",
          "Проговори свои 5 предложений о планах на выходные вслух, не подглядывая в тетрадь.",
          {
            audio: ["If the weather is good, I will ride my bike.", "If it's rainy, I will stay at home and read.", "If my friend calls, we will go to the park."],
          },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Послушай предложения и ответь: 1) Что сделает говорящий, если погода будет хорошей? 2) Что он будет делать, если будет дождь? 3) Что он сделает, если рано закончит домашнее задание?",
          {
            audio: [
              "If the weather is good, I will ride my bike.",
              "If it's rainy, I will stay at home.",
              "If I finish my homework early, I will watch a film.",
            ],
            answer: "1. He will ride his bike.\n2. He will stay at home.\n3. He will watch a film.",
          },
        ),
      ],
    },
    {
      itemId: "a2-if-conditions-09",
      title: "Пишу список «Если…, то…»",
      summary: "Собираем всё вместе: пишем 5 предложений «Если…, то…» о школе и доме и проверяем их.",
      blocks: [
        p(
          "Короткий список «Если…, то…» — это 5 предложений о школе и доме. Каждое начинается с If, после условия ставится запятая, а в главной части — will или won't.",
        ),
        list(
          [
            "1) Выбери ситуацию: школа, дом, спорт, погода.",
            "2) Напиши условие: If I finish my homework early, …",
            "3) Добавь результат: … I will watch a film.",
            "4) Проверь: после if — Present Simple, без will?",
            "5) Проверь: запятая после if-части и точка в конце?",
          ],
          true,
        ),
        note(
          "Частые ошибки: If I will finish… (нужно If I finish…), If I finish my homework early I will… (нужна запятая), I will watch a film if I finish my homework early. (здесь запятая не нужна).",
        ),
        table(
          ["If-часть", "Главная часть", "Перевод"],
          [
            ["If I finish my homework early,", "I will watch a film.", "Если я рано закончу домашнее задание, я посмотрю фильм."],
            ["If I go to bed late,", "I will be tired tomorrow.", "Если я поздно лягу спать, завтра я буду уставшим."],
            ["If I don't understand the rule,", "I will ask my teacher.", "Если я не пойму правило, я спрошу учителя."],
            ["If I have free time,", "I will help my mum at home.", "Если у меня будет свободное время, я помогу маме по дому."],
          ],
        ),
        quiz(
          [
            q(
              "Какое предложение из списка «Если…, то…» написано без ошибки?",
              [
                "If I finish my homework early, I will watch a film.",
                "If I will finish my homework early, I will watch a film.",
                "If I finish my homework early I will watch a film.",
                "If I finish my homework early, I watch a film tomorrow.",
              ],
              0,
              "If + Present Simple, запятая, will + глагол.",
            ),
            q("If I go to bed late, I ___ tired tomorrow.", ["am", "will be", "was", "will"], 1, "Главная часть: will + be → will be tired."),
            q("If I don't understand the rule, I ___ my teacher.", ["ask", "will ask", "asked", "will asking"], 1, "Главная часть: will + ask → will ask."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши список «Если…, то…»",
          "write",
          "~5 мин",
          "Напиши 5 предложений «Если…, то…» о школе и доме. Используй идеи: домашнее задание, сон, учитель, помощь по дому, тест. Затем проверь себя: после if — Present Simple, после условия — запятая, в главной части — will.",
          {
            answer:
              "Образец: If I finish my homework early, I will watch a film. If I go to bed late, I will be tired tomorrow. If I don't understand the rule, I will ask my teacher. If I have free time, I will help my mum at home. If I study every day, I will pass the test.",
          },
        ),
        task(
          "teacher-1",
          "Проверь список с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи список преподавателю или отправь его на проверку. Обсудите: везде ли после if стоит Present Simple, правильно ли расставлены запятые и есть ли will в главной части.",
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через день перескажи свои 5 правил вслух по памяти. Через 3 дня напиши ещё 3 новых предложения «Если…, то…» о погоде и друзьях.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
