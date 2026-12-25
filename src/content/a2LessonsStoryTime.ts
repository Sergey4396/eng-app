// Урок A2 · Тема «Истории о прошлом» (story-time).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const STORY_TIME_LESSON: CourseLesson = {
  slug: "story-time",
  title: "Истории о прошлом",
  subtitle:
    "Учимся рассказывать истории: Past Continuous (was / were + -ing), when и while, Past Simple и Past Continuous в одном предложении, отрицания и вопросы, -ing формы, фон истории, слова-связки и рассказ из 6–8 предложений.",
  sections: [
    {
      itemId: "a2-story-time-01",
      title: "Past Continuous: was / were + глагол с -ing (утверждение)",
      summary: "Учимся строить утвердительные предложения в Past Continuous: was или were плюс глагол с окончанием -ing.",
      blocks: [
        p(
          "Past Continuous говорит о действии, которое происходило (длилось) в прошлом. Утвердительное предложение строится просто: подлежащее + was или were + глагол с окончанием -ing.",
        ),
        table(
          ["Кто", "was / were", "Пример"],
          [
            { cells: ["I", "was", "I was reading at six o'clock."], audio: ["I was reading at six o'clock."] },
            { cells: ["he / she / it", "was", "She was cooking dinner."], audio: ["She was cooking dinner."] },
            { cells: ["you / we / they", "were", "They were playing outside."], audio: ["They were playing outside."] },
            { cells: ["we", "were", "We were watching TV."], audio: ["We were watching TV."] },
          ],
        ),
        note(
          "Запомни пары: I / he / she / it → was, you / we / they → were. Was и were — это формы прошедшего времени глагола be. После was / were глагол всегда стоит с окончанием -ing. Ошибки: They was playing, She were reading, I was read.",
        ),
        quiz(
          [
            q(
              "I ___ reading at six o'clock.",
              ["was", "were", "did", "am"],
              0,
              "I → was; после was — глагол с -ing: was reading.",
            ),
            q(
              "They ___ playing outside.",
              ["was", "were", "are", "did"],
              1,
              "They → were: They were playing outside.",
            ),
            q(
              "В каком предложении утверждение в Past Continuous построено правильно?",
              ["She were cooking dinner.", "She was cook dinner.", "She was cooking dinner.", "She was cooked dinner."],
              2,
              "She → was, после was — глагол с -ing: was cooking.",
            ),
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
          "Запиши предложения, вставляя was или were:\n1. I ___ reading at six o'clock.\n2. They ___ playing outside.\n3. She ___ cooking dinner.\n4. We ___ watching TV.\n5. He ___ doing his homework.",
          { answer: "1. was\n2. were\n3. was\n4. were\n5. was" },
        ),
        task(
          "check-1",
          "Найди ошибки в утверждениях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. They was playing outside.\n2. She were reading a book.\n3. I was play football.\n4. We were watch TV.\n5. He was cooked dinner.",
          { answer: "1. They were playing outside.\n2. She was reading a book.\n3. I was playing football.\n4. We were watching TV.\n5. He was cooking dinner." },
        ),
        task(
          "speak-1",
          "Проговори, что делали люди",
          "speak",
          "~2 мин",
          "Послушай и повтори предложения за диктором, затем скажи 3 своих предложения в Past Continuous о вчерашнем вечере.",
          { audio: ["I was reading at six o'clock.", "They were playing outside.", "She was cooking dinner.", "We were watching TV."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-02",
      title: "Действие в определённый момент в прошлом",
      summary: "Говорим, что происходило в конкретный момент прошлого: At eight o'clock yesterday I was having breakfast.",
      blocks: [
        p(
          "Past Continuous особенно нужен, когда мы называем точный момент в прошлом: at six o'clock, at eight o'clock yesterday, at this time last week, from five to six. Действие началось раньше и всё ещё продолжалось в этот момент.",
        ),
        table(
          ["Когда происходило", "Пример", "Перевод"],
          [
            { cells: ["at eight o'clock yesterday", "At eight o'clock yesterday I was having breakfast.", "Вчера в восемь часов я завтракал."], audio: ["At eight o'clock yesterday I was having breakfast."] },
            { cells: ["at this time last week", "At this time last week we were flying to Moscow.", "В это же время на прошлой неделе мы летели в Москву."], audio: ["At this time last week we were flying to Moscow."] },
            { cells: ["from five to six", "From five to six they were doing their homework.", "С пяти до шести они делали уроки."], audio: ["From five to six they were doing their homework."] },
            { cells: ["all evening", "It was raining all evening.", "Весь вечер шёл дождь."], audio: ["It was raining all evening."] },
          ],
        ),
        note(
          "Точный момент в прошлом — главная подсказка для Past Continuous. Глаголы состояния (like, know, want, have в значении «иметь») обычно не употребляются в Continuous: I knew his name (не I was knowing). После was / were всегда стоит форма с -ing: was having, was raining.",
        ),
        quiz(
          [
            q(
              "At eight o'clock yesterday I ___ breakfast.",
              ["had", "was having", "were having", "have"],
              1,
              "Действие длилось в точный момент прошлого (at eight o'clock yesterday): I was having.",
            ),
            q(
              "Что ты делал вчера в это время? Выбери правильное предложение.",
              ["At this time yesterday I was walk in the park.", "At this time yesterday I were walking in the park.", "At this time yesterday I was walking in the park.", "At this time yesterday I walked in the park."],
              2,
              "I → was; после was — глагол с -ing: was walking. Точный момент в прошлом требует Past Continuous.",
            ),
            q(
              "Какое предложение НЕ подходит для Past Continuous?",
              ["From five to six we were doing our homework.", "At six o'clock she was cooking dinner.", "I knew his name.", "It was raining all morning."],
              2,
              "know — глагол состояния, он обычно не употребляется в Continuous: I knew his name.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что ты делал вчера в это время?",
          "write",
          "~3 мин",
          "Напиши 4 предложения о вчерашнем дне, используя точные моменты времени: at seven o'clock, at eight o'clock, at this time yesterday, from five to six.",
          { answer: "Образец: At seven o'clock I was having breakfast. At eight o'clock I was going to school. From five to six I was doing my homework. At this time yesterday I was playing football." },
        ),
        task(
          "listen-1",
          "Послушай и запиши время и действие",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай 4 предложения. Запиши, в какое время происходило каждое действие и что делал Том.",
          {
            audio: ["At eight o'clock Tom was having breakfast.", "At ten o'clock he was playing football in the park.", "From two to four he was doing his homework.", "At six o'clock he was walking home."],
            answer: "1) eight o'clock — having breakfast\n2) ten o'clock — playing football in the park\n3) from two to four — doing his homework\n4) six o'clock — walking home",
          },
        ),
        task(
          "speak-1",
          "Проговори время и действие",
          "speak",
          "~2 мин",
          "Послушай и повтори предложения за диктором, затем скажи свои 3 предложения с точным временем в прошлом.",
          { audio: ["At six o'clock I was reading a book.", "At nine o'clock I was doing my homework.", "It was raining from five to six."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-03",
      title: "When и while: соединяем действия",
      summary: "Соединяем длительное действие (Past Continuous) и короткое (Past Simple) с помощью when и while.",
      blocks: [
        p(
          "В истории одно действие часто происходит на фоне другого. Длительное действие мы ставим в Past Continuous, короткое — в Past Simple, а соединяем их словами when («когда») и while («пока, в то время как»).",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["… was doing when did", "I was watching TV when the phone rang.", "Я смотрел телевизор, когда зазвонил телефон."], audio: ["I was watching TV when the phone rang."] },
            { cells: ["While was doing, … was doing", "While she was cooking, he was reading.", "Пока она готовила, он читал."], audio: ["While she was cooking, he was reading."] },
            { cells: ["While was doing, did", "While I was walking, it started to rain.", "Пока я гулял, пошёл дождь."], audio: ["While I was walking, it started to rain."] },
            { cells: ["When did, … was doing", "When she called, I was having a shower.", "Когда она позвонила, я принимал душ."], audio: ["When she called, I was having a shower."] },
          ],
        ),
        note(
          "When чаще стоит перед коротким действием (Past Simple), while — перед длительным (Past Continuous). Если часть с when или while стоит в начале предложения, после неё ставим запятую. С коротким действием while обычно не используем: не While the phone rang…, а When the phone rang….",
        ),
        quiz(
          [
            q(
              "I was playing football when it ___ to rain.",
              ["was starting", "starts", "started", "starting"],
              2,
              "Короткое действие после when — в Past Simple: started.",
            ),
            q(
              "Выберите правильное предложение с while.",
              ["While she was cooking, he was reading.", "While she cooked, he read.", "While she cooking, he was reading.", "While she was cooking, he reads."],
              0,
              "While соединяет два длительных действия: was cooking и was reading.",
            ),
            q(
              "While they ___ football, it started to rain.",
              ["played", "were playing", "was playing", "play"],
              1,
              "They → were; после were — глагол с -ing: were playing. It started — короткое действие.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два действия в одно предложение",
          "write",
          "~3 мин",
          "Соедини предложения с помощью when или while:\n1. I was reading. My mum called me. (when)\n2. She was cooking. He was watching TV. (while)\n3. We were walking home. It started to snow. (when)\n4. I was sleeping. The alarm clock rang. (when)",
          { answer: "1. I was reading when my mum called me.\n2. While she was cooking, he was watching TV.\n3. We were walking home when it started to snow.\n4. I was sleeping when the alarm clock rang." },
        ),
        task(
          "speak-1",
          "Придумай свои предложения с when и while",
          "speak",
          "~2 мин",
          "Придумай и проговори вслух 2 предложения с when и 2 с while. Затем повтори образцы за диктором.",
          { audio: ["I was having breakfast when my friend called me.", "While I was doing my homework, my sister was drawing."] },
        ),
        task(
          "check-1",
          "Найди ошибки с when и while",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. While I was reading, the phone was ringing.\n2. I was cooking when she was coming.\n3. While he slept, the door opened.\n4. When I was seeing her, she was smiling.",
          { answer: "1. While I was reading, the phone rang. (короткое действие — Past Simple)\n2. I was cooking when she came. (короткое действие — Past Simple)\n3. While he was sleeping, the door opened.\n4. When I saw her, she was smiling. (see — глагол состояния)" },
        ),
      ],
    },
    {
      itemId: "a2-story-time-04",
      title: "Past Simple и Past Continuous в одном предложении",
      summary: "Различаем короткое законченное действие (Past Simple) и длительное действие (Past Continuous) в одном предложении.",
      blocks: [
        p(
          "В одном предложении часто встречаются оба времени. Past Simple называет короткое, законченное действие — то, что произошло. Past Continuous показывает длительное действие, которое было в процессе в этот момент, — «фон» для короткого события.",
        ),
        table(
          ["Вопрос", "Past Simple", "Past Continuous"],
          [
            ["Какое действие?", "короткое, законченное", "длительное, был в процессе"],
            ["Слова-подсказки", "yesterday, two days ago, in 2020, when + короткое действие", "at six o'clock, all evening, while"],
            ["Пример", "When I saw him, he crossed the road.", "When I saw him, he was crossing the road."],
            ["Перевод", "Когда я увидел его, он перешёл дорогу (закончил действие).", "Когда я увидел его, он как раз переходил дорогу (был в процессе)."],
          ],
        ),
        list([
          "When I saw him, he was walking his dog. — Когда я увидел его, он гулял с собакой. (saw — короткое действие, was walking — длительное)",
          "I read the book and closed it. — Я прочитал книгу и закрыл её. (два коротких действия подряд)",
          "It was raining when we left the house. — Шёл дождь, когда мы вышли из дома. (длительный фон + короткое событие)",
          "It rained yesterday. — Вчера шёл дождь. (просто факт, без фона)",
        ]),
        note(
          "Смотри на смысл: если действие длилось какое-то время — это Past Continuous (was walking, was raining, was cooking); если это одно мгновение или факт — Past Simple (saw, rang, came, left). Слова while и at that moment подсказывают Past Continuous, слова ago, yesterday, last week — Past Simple.",
        ),
        quiz(
          [
            q(
              "When I ___ home, my mum was cooking dinner.",
              ["was coming", "came", "come", "were coming"],
              1,
              "Короткое действие «пришёл» — Past Simple: came. Готовка — длительный фон: was cooking.",
            ),
            q(
              "While I ___ my homework, my sister was watching TV.",
              ["did", "was doing", "were doing", "do"],
              1,
              "While + длительное действие: I was doing. Did — короткое законченное действие.",
            ),
            q(
              "Какое предложение правильно описывает длительное действие на фоне короткого события?",
              ["When the phone rang, I was having dinner.", "When the phone rang, I had dinner.", "When the phone was ringing, I had dinner.", "When the phone rang, I were having dinner."],
              0,
              "Длительный фон — was having, короткое событие — rang. I → was, а не were.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери Past Simple или Past Continuous",
          "write",
          "~3 мин",
          "Раскрой скобки в правильной форме:\n1. I (do) my homework when my friend (call) me.\n2. While she (cook), he (read) a book.\n3. It (rain) when we (leave) the house.\n4. We (see) a little dog. It (sit) in the snow.",
          { answer: "1. was doing; called\n2. was cooking; was reading\n3. was raining; left\n4. saw; was sitting" },
        ),
        task(
          "check-1",
          "Найди ошибки в выборе времени",
          "check",
          "~2 мин",
          "В каждом предложении одна ошибка. Исправь её:\n1. When the phone rang, I was have dinner.\n2. At six o'clock I did my homework.\n3. It was rain when we left.\n4. While I was walking, I was seeing a dog.",
          { answer: "1. When the phone rang, I was having dinner.\n2. At six o'clock I was doing my homework.\n3. It was raining when we left.\n4. While I was walking, I saw a dog." },
        ),
        task(
          "speak-1",
          "Опиши фон и событие",
          "speak",
          "~2 мин",
          "Придумай и расскажи 3 короткие ситуации из своей жизни по схеме: I was doing… when… Затем повтори образцы за диктором.",
          { audio: ["I was walking home when I saw my friend.", "I was having lunch when my dad came home.", "We were playing football when it started to rain."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-05",
      title: "Отрицания в Past Continuous",
      summary: "Строим отрицательные предложения в Past Continuous: wasn't и weren't плюс глагол с окончанием -ing.",
      blocks: [
        p(
          "Чтобы сказать, что действие в прошлом не происходило, ставим not после was или were. Получаем сокращённые формы wasn't (was not) и weren't (were not). Глагол после них, как и в утверждении, стоит с окончанием -ing.",
        ),
        table(
          ["Кто", "Отрицание", "Пример"],
          [
            { cells: ["I / he / she / it", "wasn't (was not)", "It wasn't raining at five. He wasn't sleeping."], audio: ["It wasn't raining at five.", "He wasn't sleeping."] },
            { cells: ["you / we / they", "weren't (were not)", "They weren't sleeping. We weren't watching TV."], audio: ["They weren't sleeping.", "We weren't watching TV."] },
            { cells: ["Полная форма", "was not / were not", "It was not raining at five. They were not sleeping."], audio: ["It was not raining at five.", "They were not sleeping."] },
          ],
        ),
        note(
          "В отрицании did не нужен: It wasn't raining (не It didn't raining, не It wasn't rain). Помни: wasn't — для I / he / she / it, weren't — для you / we / they. Ошибки: They wasn't sleeping, He weren't listening.",
        ),
        quiz(
          [
            q(
              "It ___ raining at five o'clock.",
              ["wasn't", "weren't", "didn't", "isn't"],
              0,
              "It → wasn't (was not): It wasn't raining at five.",
            ),
            q(
              "They ___ sleeping when I came home.",
              ["wasn't", "weren't", "didn't", "aren't"],
              1,
              "They → weren't (were not): They weren't sleeping.",
            ),
            q(
              "В каком предложении отрицание в Past Continuous построено правильно?",
              ["He weren't listening to music.", "He wasn't listen to music.", "He wasn't listening to music.", "He didn't listening to music."],
              2,
              "He → wasn't, после него — глагол с -ing: wasn't listening.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в отрицание",
          "write",
          "~3 мин",
          "Перепиши предложения, используя wasn't или weren't:\n1. It was raining at five. →\n2. They were sleeping. →\n3. She was reading at eight. →\n4. We were playing football. →\n5. He was doing his homework. →",
          { answer: "1. It wasn't raining at five.\n2. They weren't sleeping.\n3. She wasn't reading at eight.\n4. We weren't playing football.\n5. He wasn't doing his homework." },
        ),
        task(
          "check-1",
          "Найди ошибки в отрицаниях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. They wasn't sleeping.\n2. He weren't listening to music.\n3. It wasn't rain at five.\n4. We didn't were watching TV.\n5. She wasn't cooked dinner.",
          { answer: "1. They weren't sleeping.\n2. He wasn't listening to music.\n3. It wasn't raining at five.\n4. We weren't watching TV.\n5. She wasn't cooking dinner." },
        ),
        task(
          "speak-1",
          "Скажи, что ты не делал",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения с wasn't / weren't о вчерашнем вечере: что ты и твоя семья не делали. Повтори образцы за диктором.",
          { audio: ["At eight o'clock I wasn't sleeping.", "I wasn't watching TV at nine.", "My brother wasn't doing his homework.", "They weren't playing football at six."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-06",
      title: "Вопросы в Past Continuous",
      summary: "Строим общие вопросы Was / Were…?, вопросы со словами What и Where и отвечаем на них кратко.",
      blocks: [
        p(
          "Чтобы задать вопрос в Past Continuous, выносим was или were перед подлежащим: Was it raining at five? Were they sleeping? Если есть вопросительное слово (what, where, who), оно стоит первым: What were you doing at eight o'clock?",
        ),
        table(
          ["Тип вопроса", "Форма", "Пример"],
          [
            { cells: ["Общий вопрос", "Was / Were + подлежащее + -ing…?", "Was it raining at five? Were they sleeping?"], audio: ["Was it raining at five?", "Were they sleeping?"] },
            { cells: ["Вопрос со словом", "What / Where + was / were + … -ing?", "What were you doing at eight o'clock? Where were you going?"], audio: ["What were you doing at eight o'clock?", "Where were you going?"] },
            { cells: ["Краткий ответ «да»", "Yes, … was / were.", "Yes, it was. / Yes, they were."], audio: ["Yes, it was.", "Yes, they were."] },
            { cells: ["Краткий ответ «нет»", "No, … wasn't / weren't.", "No, it wasn't. / No, they weren't."], audio: ["No, it wasn't.", "No, they weren't."] },
          ],
        ),
        note(
          "В вопросах did не нужен: Was it raining…? (не Did it was raining…?), What were you doing…? (не What did you were doing…?). В кратком ответе повторяем was / were: — Was it raining at five? — No, it wasn't. — Were they sleeping? — Yes, they were.",
        ),
        quiz(
          [
            q(
              "___ it raining at five o'clock?",
              ["Was", "Were", "Did", "Is"],
              0,
              "It → was. Вопрос: Was it raining at five?",
            ),
            q(
              "— Were they sleeping at ten? — No, they ___.",
              ["wasn't", "weren't", "didn't", "don't"],
              1,
              "They → weren't. Краткий ответ на вопрос с Were they…?: No, they weren't.",
            ),
            q(
              "Выберите правильный вопрос в Past Continuous.",
              ["What you were doing at eight o'clock?", "What were you doing at eight o'clock?", "What did you were doing at eight o'clock?", "What was you doing at eight o'clock?"],
              1,
              "Вопросительное слово + were + подлежащее + глагол с -ing: What were you doing at eight o'clock?",
            ),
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
          "Составь вопросы:\n1. it / raining / was / at five ?\n2. you / what / doing / were / at eight o'clock ?\n3. they / sleeping / were / at ten ?\n4. where / going / you / were / at five ?",
          { answer: "1. Was it raining at five?\n2. What were you doing at eight o'clock?\n3. Were they sleeping at ten?\n4. Where were you going at five?" },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Was / Were…? и What were you doing…? о вчерашнем вечере и сам(а) ответь на них кратко. Повтори образцы за диктором.",
          { audio: ["Was it raining at five? No, it wasn't.", "Were you watching TV at eight? Yes, I was.", "What were you doing at eight o'clock? I was doing my homework."] },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Did you were sleeping at ten?\n2. Was they playing chess?\n3. What you were doing at eight?\n4. Were he listening to music?",
          { answer: "1. Were you sleeping at ten?\n2. Were they playing chess?\n3. What were you doing at eight?\n4. Was he listening to music?" },
        ),
      ],
    },
    {
      itemId: "a2-story-time-07",
      title: "Образование -ing форм: правила и особые случаи",
      summary: "Правила прибавления -ing: running, making, lying, writing и другие особые случаи.",
      blocks: [
        p(
          "Чтобы образовать Past Continuous, нужно правильно прибавить -ing к глаголу. В большинстве случаев пишем просто -ing, но есть несколько правил и особых случаев, которые нужно запомнить.",
        ),
        table(
          ["Правило", "Примеры"],
          [
            ["Обычный случай: + -ing", "read → reading, play → playing, study → studying"],
            ["Немая -e в конце отпадает", "make → making, write → writing, come → coming, dance → dancing"],
            ["Короткий ударный слог: удваиваем согласную", "run → running, sit → sitting, swim → swimming, get → getting, stop → stopping"],
            ["-ie → -y", "lie → lying, die → dying, tie → tying"],
            ["Глаголы на -y", "play → playing, study → studying (y не меняется)"],
          ],
        ),
        note(
          "Сравни: write → writing (немая e уходит), но sit → sitting (удваиваем t). Удвоение зависит от ударения и краткости гласного: visit → visiting (ударение на втором слоге, согласная не удваивается), begin → beginning (ударение на последнем слоге). В британском английском l на конце удваивается: travel → travelling.",
        ),
        quiz(
          [
            q(
              "Выберите правильную форму -ing глагола write.",
              ["writeing", "writting", "writing", "writeng"],
              2,
              "Немая -e в конце отпадает: write → writing.",
            ),
            q(
              "Как будет глагол run в форме -ing?",
              ["runing", "running", "runeing", "runnning"],
              1,
              "Короткий ударный слог: удваиваем n: run → running.",
            ),
            q(
              "Какая пара образована правильно?",
              ["make → makeing", "sit → siting", "lie → lying", "swim → swiming"],
              2,
              "lie → lying (-ie меняется на -y). Остальные: making, sitting, swimming.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй -ing формы",
          "write",
          "~3 мин",
          "Напиши -ing форму глаголов:\n1. run → ___\n2. make → ___\n3. lie → ___\n4. write → ___\n5. swim → ___\n6. get → ___\n7. dance → ___\n8. stop → ___\n9. travel → ___\n10. tie → ___",
          { answer: "1. running\n2. making\n3. lying\n4. writing\n5. swimming\n6. getting\n7. dancing\n8. stopping\n9. travelling\n10. tying" },
        ),
        task(
          "check-1",
          "Найди ошибки в -ing формах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He was siting on the sofa.\n2. She was writeing a letter.\n3. They were swiming in the river.\n4. The dog was lieing on the floor.\n5. We were traveleing in summer.",
          { answer: "1. He was sitting on the sofa.\n2. She was writing a letter.\n3. They were swimming in the river.\n4. The dog was lying on the floor.\n5. We were travelling in summer." },
        ),
        task(
          "repeat-1",
          "Повтори -ing формы через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день напиши по памяти -ing формы 10 глаголов из задания write-1. Через 3 дня повтори их вслух за диктором.",
          { audio: ["run — running", "make — making", "lie — lying", "write — writing", "swim — swimming", "get — getting", "dance — dancing", "stop — stopping", "travel — travelling", "tie — tying"], repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "a2-story-time-08",
      title: "Фон истории: погода, люди и обстановка",
      summary: "Описываем фон истории: It was a cold evening. The wind was blowing. People were hurrying home.",
      blocks: [
        p(
          "Любая история начинается с фона: где и когда происходит действие, какая была погода, что делали люди вокруг. Для этого используем Past Continuous: It was a cold evening. The wind was blowing. People were hurrying home.",
        ),
        table(
          ["Что описываем", "Пример", "Перевод"],
          [
            { cells: ["Погода", "It was a cold evening. The wind was blowing.", "Был холодный вечер. Дул ветер."], audio: ["It was a cold evening. The wind was blowing."] },
            { cells: ["Люди", "People were hurrying home.", "Люди спешили домой."], audio: ["People were hurrying home."] },
            { cells: ["Место и обстановка", "The streets were empty. A dog was barking somewhere.", "Улицы были пустыми. Где-то лаяла собака."], audio: ["The streets were empty.", "A dog was barking somewhere."] },
            { cells: ["Звуки вокруг", "Music was playing in a café. Someone was singing.", "В кафе играла музыка. Кто-то пел."], audio: ["Music was playing in a café.", "Someone was singing."] },
          ],
        ),
        list([
          "It was a cold evening. The wind was blowing. People were hurrying home.",
          "It was a warm summer morning. The sun was shining. Children were playing in the park.",
          "It was a rainy afternoon. It was raining hard. People were carrying umbrellas.",
          "It was late at night. The streets were empty. A dog was barking somewhere.",
        ]),
        note(
          "Для фона подходят: It was… (было…), The wind was blowing / The sun was shining, People were… (люди что-то делали), There were… (были…). Не забывай про was / were: It was cold, The streets were empty, People were hurrying. Фон — это длительное действие, поэтому Past Continuous.",
        ),
        quiz(
          [
            q(
              "It was a cold evening. The wind ___.",
              ["was blowing", "were blowing", "was blow", "is blowing"],
              0,
              "The wind → it, значит was blowing. Фон истории — Past Continuous.",
            ),
            q(
              "People ___ home.",
              ["was hurrying", "were hurrying", "were hurry", "was hurry"],
              1,
              "People — множественное число → were hurrying.",
            ),
            q(
              "Какое предложение правильно описывает обстановку вокруг?",
              ["The streets were empty. A dog was barking somewhere.", "The streets was empty. A dog was barking somewhere.", "The streets were empty. A dog were barking somewhere.", "The streets were empty. A dog was bark somewhere."],
              0,
              "The streets → were; a dog → was barking (глагол с -ing).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши фон истории",
          "write",
          "~4 мин",
          "Представь холодный вечер: дует ветер, люди спешат домой. Напиши 4–5 предложений-фона, используя was / were + глагол с -ing.",
          { answer: "Образец: It was a cold evening. The wind was blowing. It was getting dark. People were hurrying home. The streets were almost empty." },
        ),
        task(
          "listen-1",
          "Послушай и опиши картинку",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описание фона. Запиши, какая была погода, что делали люди и что происходило на улице.",
          {
            audio: ["It was a cold evening. The wind was blowing.", "People were hurrying home. They were carrying umbrellas.", "It was raining. A dog was barking somewhere."],
            answer: "Погода: холодный вечер (cold evening), дул ветер (the wind was blowing), шёл дождь (it was raining). Люди: спешили домой (were hurrying home) и несли зонты (were carrying umbrellas). На улице: лаяла собака (a dog was barking somewhere).",
          },
        ),
        task(
          "speak-1",
          "Опиши фон своей истории",
          "speak",
          "~2 мин",
          "Придумай начало своей истории: опиши погоду, людей и обстановку вокруг (4–5 предложений в Past Continuous). Повтори образцы за диктором.",
          { audio: ["It was a cold evening. The wind was blowing.", "People were hurrying home.", "It was raining hard.", "The streets were empty. A dog was barking somewhere."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-09",
      title: "Слова-связки в рассказе",
      summary: "Используем first, then, after that, suddenly, finally и другие связки в правильном порядке.",
      blocks: [
        p(
          "Связки — это «дорожные знаки» рассказа. Они показывают, что было сначала, что потом, что случилось неожиданно и чем всё закончилось. Без них история превращается в набор отдельных предложений.",
        ),
        table(
          ["Связка", "Перевод", "Когда используем"],
          [
            { cells: ["first", "сначала", "первое событие: First we went to the cinema."], audio: ["First we went to the cinema."] },
            { cells: ["then", "затем, потом", "следующее событие: Then we walked home."], audio: ["Then we walked home."] },
            { cells: ["after that", "после этого", "ещё одно событие: After that, we had dinner."], audio: ["After that, we had dinner."] },
            { cells: ["suddenly", "внезапно, вдруг", "неожиданное событие: Suddenly it started to rain."], audio: ["Suddenly it started to rain."] },
            { cells: ["at first", "сначала, поначалу", "часто с but: At first I was scared, but then…"], audio: ["At first I was scared, but then I laughed."] },
            { cells: ["luckily", "к счастью", "хороший поворот: Luckily, we had an umbrella."], audio: ["Luckily, we had an umbrella."] },
            { cells: ["later", "позже", "через некоторое время: Later we went home."], audio: ["Later we went home."] },
            { cells: ["finally / in the end", "наконец / в конце концов", "последний пункт: Finally, we found the dog."], audio: ["Finally, we found the dog."] },
          ],
        ),
        note(
          "Suddenly обычно стоит в начале предложения и часто сочетается с Past Simple: Suddenly it started to rain. At first почти всегда подсказывает поворот с but: At first I didn't like the film, but later I loved it.",
        ),
        quiz(
          [
            q(
              "Мы гуляли в парке. ___, пошёл дождь. Выберите связку для неожиданного события.",
              ["First", "Suddenly", "Finally", "At first"],
              1,
              "Suddenly — внезапно, вдруг. Дождь пошёл неожиданно.",
            ),
            q(
              "At first I didn't like the film, ___ later I loved it.",
              ["but", "because", "so", "while"],
              0,
              "At first…, but… — «сначала…, но потом…». Союз but показывает поворот.",
            ),
            q(
              "Выберите правильный порядок связок в рассказе о субботе.",
              [
                "First we went to the cinema. Then we walked home. Finally, we had dinner.",
                "First we went to the cinema. Finally we walked home. Then we had dinner.",
                "Then we went to the cinema. First we walked home. Finally we had dinner.",
                "Finally we went to the cinema. First we walked home. Then we had dinner.",
              ],
              0,
              "Сначала first, потом then, в конце finally.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь связки в рассказ",
          "write",
          "~3 мин",
          "Вставь подходящие связки: first, then, suddenly, luckily, in the end.\nLast Sunday we decided to go to the park. ___ we had breakfast and got ready. ___ we took the bus and arrived at the park. We were playing football when ___ it started to rain. We didn't have an umbrella, but ___ there was a small café near the park. ___ we waited for the rain and went home.",
          { answer: "First we had breakfast and got ready. Then we took the bus and arrived at the park. We were playing football when suddenly it started to rain. We didn't have an umbrella, but luckily there was a small café near the park. In the end we waited for the rain and went home." },
        ),
        task(
          "speak-1",
          "Расскажи историю со связками",
          "speak",
          "~2 мин",
          "Расскажи вслух короткую историю из 5–6 предложений, обязательно используя first, then, suddenly и finally.",
          { audio: ["First I was walking home from school.", "Then I saw a little cat under a tree.", "Suddenly it started to rain.", "Finally, I took the cat home and gave it some milk."] },
        ),
        task(
          "check-1",
          "Найди лишнюю или неправильную связку",
          "check",
          "~2 мин",
          "В каждом предложении одна связка стоит не на месте. Исправь её:\n1. Suddenly we had breakfast, and then we went to school.\n2. First we found the dog. Finally we started to look for it.\n3. At first I was tired, so later I felt better.\n4. Luckily it started to rain, so we got wet.",
          { answer: "1. First we had breakfast, and then we went to school.\n2. First we started to look for the dog. Finally we found it.\n3. At first I was tired, but later I felt better.\n4. Suddenly it started to rain, so we got wet. (luckily — к счастью, не подходит по смыслу)" },
        ),
      ],
    },
    {
      itemId: "a2-story-time-10",
      title: "Рассказываю историю из жизни или пересказываю сюжет",
      summary: "Собираем всё вместе: рассказ из 6–8 предложений с Past Simple, Past Continuous и словами-связками.",
      blocks: [
        p(
          "Теперь у нас есть все инструменты для настоящей истории: Past Simple для событий, Past Continuous для фона, when и while для связи действий и связки для порядка. Осталось собрать их по плану.",
        ),
        list(
          [
            "1) Когда и где это было: Last Saturday I was walking in the park…",
            "2) Фон — что происходило в этот момент: …it was cold and I was thinking about home.",
            "3) Событие — что случилось: Suddenly I saw a little dog. It was shivering.",
            "4) Развитие — что было потом: I picked it up and looked for its owner.",
            "5) Неожиданный поворот: At that moment, a woman ran up to me.",
            "6) Финал и эмоция: In the end, it was her dog. She was very happy!",
          ],
          true,
        ),
        note(
          "Полезные фразы для истории: Last Saturday…, I was walking… when…, Suddenly…, At that moment…, Luckily…, In the end…, Finally… Не забывай: фон — was / were + -ing, события — вторая форма глагола.",
        ),
        quiz(
          [
            q(
              "Какое предложение лучше всего описывает фон истории — что происходило в этот момент?",
              ["Last Saturday I walked in the park.", "Last Saturday I was walking in the park when I saw a little dog.", "Last Saturday I go to the park.", "Last Saturday I was see a little dog."],
              1,
              "Фон — длительное действие was walking; короткое событие — saw.",
            ),
            q(
              "«It was cold and the dog was shivering.» Какое предложение лучше всего продолжает историю?",
              ["Luckily, I had a warm scarf in my bag.", "First, I have a warm scarf in my bag.", "At first, I was have a warm scarf in my bag.", "While, I had a warm scarf in my bag."],
              0,
              "Luckily (к счастью) хорошо подходит для счастливого поворота; have в прошлом — had.",
            ),
            q(
              "В каком предложении для рассказа история построена без ошибки?",
              ["I was walking home when I heard a strange noise.", "I walking home when I heard a strange noise.", "I was walking home when I hear a strange noise.", "I was walk home when I heard a strange noise."],
              0,
              "Фон — was walking, короткое событие — heard (Past Simple).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши историю из 6–8 предложений",
          "write",
          "~6 мин",
          "Напиши историю из жизни или перескажи сюжет любимого фильма или книги по плану из урока: фон (Past Continuous), событие (Past Simple), связки first, then, suddenly, in the end.",
          {
            answer:
              "Образец: Last Saturday I was walking in the park when I saw a little dog. It was cold and the dog was shivering. I picked it up and looked for its owner. Suddenly a woman ran up to me. She was crying. It was her dog! In the end, she thanked me and gave me some sweets. I was very happy.",
          },
        ),
        task(
          "speak-1",
          "Расскажи историю вслух",
          "speak",
          "~3 мин",
          "Прочитай свою историю вслух 2 раза: сначала медленно, потом в обычном темпе. Затем расскажи её по памяти, не подглядывая в текст.",
          { audio: ["Last Saturday I was walking in the park when I saw a little dog.", "It was cold and the dog was shivering.", "Suddenly a woman ran up to me.", "In the end, she thanked me and gave me some sweets."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи историю вслух по плану. Через 3 дня расскажи её ещё раз без подсказок и добавь одно новое предложение с suddenly.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
