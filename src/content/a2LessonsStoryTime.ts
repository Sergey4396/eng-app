// Урок A2 · Тема «Истории о прошлом» (story-time).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const STORY_TIME_LESSON: CourseLesson = {
  slug: "story-time",
  title: "Истории о прошлом",
  subtitle:
    "Повторяем Past Simple и учимся рассказывать истории: Past Continuous, when и while, вопросы и отрицания, -ing формы, слова-связки и рассказ из 6–8 предложений.",
  sections: [
    {
      itemId: "a2-story-time-01",
      title: "Past Simple: правильные и неправильные глаголы (повторение)",
      summary: "Повторяем вторую форму глаголов: окончание -ed у правильных и особые формы у неправильных.",
      blocks: [
        p(
          "Past Simple рассказывает о том, что уже произошло в прошлом. У правильных глаголов мы прибавляем окончание -ed, а неправильные глаголы нужно запомнить: у них своя вторая форма.",
        ),
        table(
          ["Правило", "Как образуется", "Примеры"],
          [
            ["Правильный глагол", "глагол + -ed", "play → played, work → worked, visit → visited"],
            ["Глагол на -e", "глагол + -d", "live → lived, like → liked"],
            ["Согласная + y", "y → i + -ed", "study → studied, try → tried"],
            ["Короткий ударный слог", "удваиваем согласную + -ed", "stop → stopped, drop → dropped"],
            ["Неправильный глагол", "вторая форма (V2)", "go → went, see → saw, buy → bought, meet → met, take → took"],
          ],
        ),
        note(
          "В вопросах и отрицаниях используем did + начальную форму глагола: Did you go…? I didn't see him. В утвердительном предложении — только вторая форма: I went, I saw, I bought.",
        ),
        quiz(
          [
            q(
              "Вчера я купил книгу. Выберите правильную форму глагола buy.",
              ["buyed", "bought", "buied", "buy"],
              1,
              "buy — неправильный глагол: buy — bought — bought.",
            ),
            q(
              "Выберите правильное предложение о вчерашнем дне.",
              ["She studyed English yesterday.", "She studied English yesterday.", "She studies English yesterday.", "She did studied English yesterday."],
              1,
              "study → studied: после согласной y меняется на i + ed.",
            ),
            q(
              "В каком предложении Past Simple построен без ошибки?",
              ["I didn't went to school.", "Did you saw him?", "We stopped at the shop.", "He stoped at the shop."],
              2,
              "stop → stopped (удвоение p). После didn't и did — начальная форма: didn't go, Did you see…?",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй вторую форму глаголов",
          "write",
          "~2 мин",
          "Напиши вторую форму (Past Simple) каждого глагола:\n1. go → ___\n2. see → ___\n3. stop → ___\n4. study → ___\n5. buy → ___\n6. meet → ___",
          { answer: "1. went\n2. saw\n3. stopped\n4. studied\n5. bought\n6. met" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки в Past Simple",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I goed to the park.\n2. She buyed a new bag.\n3. We did went home.\n4. Did you saw Tom?\n5. He stoped the car.",
          { answer: "1. I went to the park.\n2. She bought a new bag.\n3. We went home.\n4. Did you see Tom?\n5. He stopped the car." },
        ),
        task(
          "speak-1",
          "Расскажи, что ты делал вчера",
          "speak",
          "~2 мин",
          "Составь 3–4 предложения о вчерашнем дне, используя Past Simple. Проговори их вслух, затем повтори за диктором.",
          { audio: ["Yesterday I went to school.", "I met my friend after lessons.", "We played football in the park.", "In the evening I did my homework."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-02",
      title: "Короткая история о том, что произошло",
      summary: "Строим короткий рассказ из 4–5 предложений в Past Simple: когда, где, что случилось и чем всё закончилось.",
      blocks: [
        p(
          "Даже самая короткая история должна ответить на вопросы: когда? где? что случилось? что было потом? Для рассказа о прошлом нам нужен Past Simple.",
        ),
        list(
          [
            "1) Когда: Yesterday / Last Saturday / Two days ago…",
            "2) Где и с кем: I went to the park with my friend.",
            "3) Что случилось: We saw a little dog. It was cold and scared.",
            "4) Что было потом: We took the dog home.",
            "5) Финал: My mum was happy. We kept the dog!",
          ],
          true,
        ),
        note(
          "Связки помогают слушателю следить за событиями: at first (сначала), later (позже), at that moment (в тот момент), in the end (в конце концов). Вопросительное слово what с глаголом happen: What happened? — Что случилось?",
        ),
        quiz(
          [
            q(
              "Ты рассказываешь, что было вчера. Выберите правильное начало истории.",
              ["Yesterday I go to the cinema with my friend.", "Yesterday I went to the cinema with my friend.", "Yesterday I was go to the cinema with my friend.", "Yesterday I gone to the cinema with my friend."],
              1,
              "О прошлом рассказываем в Past Simple: go → went.",
            ),
            q(
              "Выберите правильную связку для истории: «Сначала мы пошли в парк. Потом мы купили мороженое».",
              ["At first we went to the park. Later we bought ice cream.", "At first we went to the park. While we bought ice cream.", "Later we went to the park. At first we bought ice cream.", "In the end we went to the park. At that moment we bought ice cream."],
              0,
              "At first — сначала, later — потом. While соединяет длительные действия, а here — короткие.",
            ),
            q(
              "— What ___ yesterday? — Nothing special.",
              ["happened", "happens", "did happened", "was happen"],
              0,
              "What happened? — «Что случилось?». В Past Simple у глагола happen форма happened.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 5 предложений о вчерашнем дне",
          "write",
          "~4 мин",
          "Напиши 5 предложений в Past Simple о вчерашнем дне: когда ты встал(а), куда пошёл(ла), что увидел(а), что сделал(а) потом и чем закончился день.",
          { answer: "Образец: Yesterday I got up at seven. I went to school. After school I met my friend. We played football in the park. In the evening I watched a film with my family." },
        ),
        task(
          "listen-1",
          "Послушай историю и ответь на вопросы",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три коротких предложения. Запиши, куда пошла Анна, кого она встретила и что они купили.",
          {
            audio: ["Yesterday Anna went to the park.", "She met her friend Kate there.", "They bought ice cream and walked home."],
            answer: "Anna went to the park. She met her friend Kate. They bought ice cream.",
          },
        ),
        task(
          "speak-1",
          "Расскажи короткую историю по плану",
          "speak",
          "~2 мин",
          "Расскажи вслух историю из 4–5 предложений по плану из урока: когда, где, что случилось, что было потом, финал.",
          { audio: ["Last Saturday I went to the park with my friend.", "At first we played football.", "Then we saw a small shop and bought ice cream.", "In the end we went home happy."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-03",
      title: "Past Continuous: was / were + глагол с -ing",
      summary: "Учимся образовывать Past Continuous: was и were плюс глагол с окончанием -ing.",
      blocks: [
        p(
          "Past Continuous говорит о действии, которое происходило (длилось) в прошлом. Оно строится просто: was или were + глагол с окончанием -ing.",
        ),
        table(
          ["Тип предложения", "Кто", "Пример"],
          [
            { cells: ["Утверждение", "I / he / she / it", "I was reading. She was cooking."], audio: ["I was reading.", "She was cooking."] },
            { cells: ["Утверждение", "you / we / they", "They were playing outside."], audio: ["They were playing outside."] },
            { cells: ["Отрицание", "все", "I wasn't sleeping. They weren't listening."], audio: ["I wasn't sleeping.", "They weren't listening."] },
            { cells: ["Вопрос", "was / were перед подлежащим", "Was she reading? Were they playing?"], audio: ["Was she reading?", "Were they playing?"] },
          ],
        ),
        note(
          "Запомни пары: I / he / she / it → was, you / we / they → were. Was и were — это формы прошедшего времени глагола be. Ошибка: They was playing, She were reading.",
        ),
        quiz(
          [
            q(
              "Выберите правильное предложение в Past Continuous.",
              ["They was playing football.", "They were playing football.", "They were play football.", "They was play football."],
              1,
              "They → were, после were обязателен глагол с -ing: were playing.",
            ),
            q(
              "She ___ TV when I came home.",
              ["were watching", "was watch", "was watching", "watched"],
              2,
              "She → was; после was нужен глагол с -ing: was watching.",
            ),
            q(
              "Как правильно построить вопрос в Past Continuous?",
              ["You were sleeping at ten?", "Did you were sleeping at ten?", "Were you sleeping at ten?", "Was you sleeping at ten?"],
              2,
              "В вопросе was / were выходит перед подлежащим, а did не нужен: Were you sleeping…?",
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
          "Запиши предложения, вставляя was или were:\n1. I ___ doing my homework at six.\n2. They ___ playing football in the yard.\n3. She ___ reading a book.\n4. We ___ watching TV.\n5. He ___ sleeping at nine.",
          { answer: "1. was\n2. were\n3. was\n4. were\n5. was" },
        ),
        task(
          "check-1",
          "Найди ошибки в Past Continuous",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She were cooking dinner.\n2. I was play football.\n3. They was singing a song.\n4. He was watched TV.\n5. We were listen to music.",
          { answer: "1. She was cooking dinner.\n2. I was playing football.\n3. They were singing a song.\n4. He was watching TV.\n5. We were listening to music." },
        ),
        task(
          "speak-1",
          "Расскажи, что делали люди",
          "speak",
          "~2 мин",
          "Посмотри на картинку в учебнике или просто представь вечер вчера. Проговори 4 предложения в Past Continuous о себе и своей семье.",
          { audio: ["At seven o'clock I was doing my homework.", "My mum was cooking dinner.", "My dad was reading a newspaper.", "My sister was watching TV."] },
        ),
      ],
    },
    {
      itemId: "a2-story-time-04",
      title: "Действие в определённый момент в прошлом",
      summary: "Говорим, что происходило в конкретный момент прошлого: At eight o'clock yesterday I was having breakfast.",
      blocks: [
        p(
          "Past Continuous особенно нужен, когда мы называем точный момент в прошлом: at six o'clock, at this time yesterday, from five to six. Действие началось раньше и всё ещё продолжалось в этот момент.",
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
          "Глаголы состояния (like, know, want, have в значении «иметь», be) обычно не употребляются в Continuous: I knew his name (не I was knowing). После was / were всегда стоит форма с -ing: was having, was raining.",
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
              "Выбери правильное предложение о том, что ты делал вчера в это время.",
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
      itemId: "a2-story-time-05",
      title: "When и while: соединяем действия",
      summary: "Соединяем длительное действие (Past Continuous) и короткое (Past Simple) с помощью when и while.",
      blocks: [
        p(
          "В истории одно действие часто прерывает другое. Длительное действие мы ставим в Past Continuous, а короткое — в Past Simple. Соединяют их слова when и while.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["… was doing when did", "I was watching TV when the phone rang.", "Я смотрел телевизор, когда зазвонил телефон."], audio: ["I was watching TV when the phone rang."] },
            { cells: ["When did, … was doing", "When I saw him, he was walking his dog.", "Когда я увидел его, он гулял с собакой."], audio: ["When I saw him, he was walking his dog."] },
            { cells: ["While was doing, … was doing", "While she was cooking, he was reading.", "Пока она готовила, он читал."], audio: ["While she was cooking, he was reading."] },
            { cells: ["While was doing, did", "While I was walking, it started to rain.", "Пока я гулял, пошёл дождь."], audio: ["While I was walking, it started to rain."] },
          ],
        ),
        note(
          "When обычно стоит перед коротким действием (Past Simple), while — перед длительным (Past Continuous). Если часть с when или while стоит в начале предложения, после неё ставим запятую.",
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
              "В каком предложении длительное действие правильно прервано коротким?",
              ["When I saw him, he walked his dog.", "When I saw him, he was walking his dog.", "When I was seeing him, he walked his dog.", "When I saw him, he were walking his dog."],
              1,
              "Короткое saw прерывает длительное was walking. He → was, а не were.",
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
      itemId: "a2-story-time-06",
      title: "Past Simple или Past Continuous",
      summary: "Различаем короткое законченное действие (Past Simple) и длительное действие в процессе (Past Continuous).",
      blocks: [
        p(
          "Past Simple называет короткое, законченное действие или просто факт в прошлом. Past Continuous показывает, что действие длилось в определённый момент, часто это «фон» для другого события.",
        ),
        table(
          ["Вопрос", "Past Simple", "Past Continuous"],
          [
            ["Какое действие?", "короткое, законченное", "длительное, был в процессе"],
            ["Слова-подсказки", "yesterday, two days ago, in 2020, when I was five", "at six o'clock, all evening, while, when the phone rang"],
            ["Пример", "When I saw him, he crossed the road.", "When I saw him, he was crossing the road."],
            ["Перевод", "Когда я увидел его, он перешёл дорогу (закончил действие).", "Когда я увидел его, он как раз переходил дорогу (был в процессе)."],
          ],
        ),
        list([
          "I read the book and closed it. — Я прочитал книгу и закрыл её. (короткие действия)",
          "At eight o'clock I was reading a book. — В восемь часов я читал книгу. (длительное действие)",
          "It was raining when we left the house. — Шёл дождь, когда мы вышли из дома. (фон + событие)",
          "It rained yesterday. — Вчера шёл дождь. (просто факт)",
        ]),
        note(
          "В одной истории сначала часто дают фон: I was walking home… (Past Continuous), а потом событие: …when I saw a little dog. (Past Simple). Слова while и at that moment — подсказка для Past Continuous, слова ago, yesterday, last week — для Past Simple.",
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
              "В каком предложении короткое действие прерывает длительное?",
              ["While I was sleeping, the phone rang.", "While I slept, the phone was ringing.", "While I was sleeping, the phone was ringing.", "While I slept, the phone rang."],
              0,
              "Сон — длительный фон (was sleeping), звонок — короткое действие (rang).",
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
      itemId: "a2-story-time-07",
      title: "Вопросы и отрицания в Past Continuous",
      summary: "Строим вопросы Was / Were…? и отрицания wasn't / weren't.",
      blocks: [
        p(
          "Чтобы спросить, что человек делал в прошлом, выносим was или were перед подлежащим. Чтобы сказать, что действие не происходило, добавляем частицу not.",
        ),
        table(
          ["Тип предложения", "Форма", "Пример"],
          [
            { cells: ["Утверждение", "was / were + -ing", "It was raining at five. They were sleeping."], audio: ["It was raining at five."] },
            { cells: ["Отрицание", "wasn't / weren't + -ing", "It wasn't raining. They weren't sleeping."], audio: ["It wasn't raining at five.", "They weren't sleeping."] },
            { cells: ["Общий вопрос", "Was / Were + подлежащее + -ing…?", "Was it raining at five? Were they sleeping?"], audio: ["Was it raining at five?", "Were they sleeping?"] },
            { cells: ["Короткий ответ", "Yes, … was / were. / No, … wasn't / weren't.", "Yes, it was. / No, it wasn't."], audio: ["Yes, it was.", "No, it wasn't."] },
            { cells: ["Вопрос со словом", "What / Where + was / were + … -ing?", "What were you doing at eight?"], audio: ["What were you doing at eight?"] },
          ],
        ),
        note(
          "wasn't = was not, weren't = were not. В вопросах и отрицаниях did не нужен: Were you sleeping? (не Did you were sleeping?), I wasn't sleeping (не I didn't was sleeping).",
        ),
        quiz(
          [
            q(
              "___ it raining at five o'clock?",
              ["Was", "Were", "Did", "Is"],
              0,
              "It → was. Вопрос: Was it raining…?",
            ),
            q(
              "They ___ sleeping when I came home.",
              ["wasn't", "weren't", "didn't", "aren't"],
              1,
              "They → weren't (were not).",
            ),
            q(
              "— Were you watching TV at nine? — No, I ___.",
              ["wasn't", "weren't", "didn't", "don't"],
              0,
              "Короткий ответ на вопрос с Were you…?: No, I wasn't.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы и отрицания",
          "write",
          "~3 мин",
          "Переделай предложения в вопросы и отрицания:\n1. She was reading at eight. (вопрос)\n2. They were playing football. (отрицание)\n3. It was raining in the morning. (вопрос)\n4. We were watching TV at nine. (отрицание)",
          { answer: "1. Was she reading at eight?\n2. They weren't playing football.\n3. Was it raining in the morning?\n4. We weren't watching TV at nine." },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Was / Were…? о вчерашнем вечере и сам(а) ответь на них кратко. Повтори образцы за диктором.",
          { audio: ["Were you watching TV at eight?", "No, I wasn't. I was doing my homework.", "Was it raining in the morning?", "Yes, it was."] },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах и отрицаниях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Did you were sleeping at ten?\n2. Was they playing chess?\n3. He weren't listening to music.\n4. I didn't was watching TV.",
          { answer: "1. Were you sleeping at ten?\n2. Were they playing chess?\n3. He wasn't listening to music.\n4. I wasn't watching TV." },
        ),
      ],
    },
    {
      itemId: "a2-story-time-08",
      title: "Образование -ing форм",
      summary: "Правила прибавления -ing: running, making, lying, writing — без ошибок в написании.",
      blocks: [
        p(
          "Чтобы образовать Past Continuous, нужно правильно прибавить -ing к глаголу. В основном пишем просто -ing, но есть несколько важных правил.",
        ),
        table(
          ["Правило", "Примеры"],
          [
            ["Обычный случай: + -ing", "read → reading, play → playing, study → studying"],
            ["Немая -e в конце отпадает", "make → making, write → writing, come → coming, have → having"],
            ["Короткий ударный слог: удваиваем согласную", "run → running, sit → sitting, swim → swimming, get → getting, stop → stopping"],
            ["-ie → -y", "lie → lying, die → dying"],
            ["Глаголы на -y", "play → playing, study → studying (y не меняется)"],
          ],
        ),
        note(
          "Сравни: write → writing (немая e уходит), но sit → sitting (удваиваем t). Удвоение зависит от ударения и краткости гласного: visit → visiting (ударение на втором слоге, согласная не удваивается).",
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
          "~2 мин",
          "Напиши -ing форму глаголов:\n1. run → ___\n2. make → ___\n3. lie → ___\n4. write → ___\n5. swim → ___\n6. get → ___\n7. play → ___\n8. stop → ___",
          { answer: "1. running\n2. making\n3. lying\n4. writing\n5. swimming\n6. getting\n7. playing\n8. stopping" },
        ),
        task(
          "check-1",
          "Найди ошибки в -ing формах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He was siting on the sofa.\n2. She was writeing a letter.\n3. They were swiming in the river.\n4. The dog was lieing on the floor.",
          { answer: "1. He was sitting on the sofa.\n2. She was writing a letter.\n3. They were swimming in the river.\n4. The dog was lying on the floor." },
        ),
        task(
          "repeat-1",
          "Повтори -ing формы через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день напиши по памяти -ing формы 8 глаголов из задания write-1. Через 3 дня повтори их вслух за диктором.",
          { audio: ["run — running", "make — making", "lie — lying", "write — writing", "swim — swimming", "get — getting", "play — playing", "stop — stopping"], repeat: "2 подхода: через 1 и 3 дня." },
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
