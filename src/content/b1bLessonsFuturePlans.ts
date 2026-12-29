// Урок B1.2 · Тема «Будущие формы и жизненные цели» (future-plans).
// Раздел на каждый пункт чек-листа: теория, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FUTURE_PLANS_LESSON: CourseLesson = {
  slug: "future-plans",
  title: "Будущие формы и жизненные цели",
  subtitle:
    "Говорим о планах, целях и договорённостях: систематизируем все формы будущего (will, be going to, Present Continuous, Present Simple), учимся рассказывать о целях и писать текст о планах на год.",
  sections: [
    {
      itemId: "b1b-future-plans-01",
      title: "Четыре способа говорить о будущем",
      summary: "Учимся различать will, be going to, Present Continuous и Present Simple в значении будущего.",
      blocks: [
        p(
          "В английском нет одного «будущего времени»: о будущем мы говорим разными способами, и выбор зависит от того, насколько твёрдо мы что-то решили и есть ли у нас договорённость. Сравни: I'll help you. (решил помочь прямо сейчас) — I'm going to study medicine. (план, намерение) — I'm meeting Ann at five. (договорённость) — The train leaves at six. (расписание).",
        ),
        table(
          ["Форма", "Когда используем", "Пример"],
          [
            { cells: ["will + V", "решение в момент речи, обещание, предложение, прогноз", "I'll help you. / I won't be late again, I promise."], audio: ["I'll help you.", "I won't be late again, I promise."] },
            { cells: ["be going to + V", "план или намерение, решение принято заранее", "I'm going to study medicine."], audio: ["I'm going to study medicine."] },
            { cells: ["Present Continuous", "договорённость на конкретное время (уже договорились)", "I'm meeting Ann at five."], audio: ["I'm meeting Ann at five."] },
            { cells: ["Present Simple", "расписание, программа, график", "The train leaves at six."], audio: ["The train leaves at six."] },
          ],
        ),
        note(
          "Не используй will для заранее принятых планов и договорённостей: если ты уже решил учиться на врача, скажи I'm going to study medicine (а не I will study medicine). Если у тебя назначена встреча, скажи I'm meeting Ann at five (а не I will meet Ann at five — так звучит, будто ты только что это решил).",
        ),
        list([
          "— The phone is ringing. — I'll answer it. (решение сейчас)",
          "I'm going to learn to drive next year. (намерение, план)",
          "We're flying to Rome tomorrow morning. (договорённость, есть билеты)",
          "The film starts at eight. (расписание)",
          "I think our team will win. (прогноз)",
        ]),
        quiz(
          [
            q("— The phone is ringing. — OK, I ___ answer it.", ["will", "am going to", "am answering", "answer"], 0, "Решение принято в момент речи, прямо сейчас → I'll answer it."),
            q("My brother ___ study medicine at university. He decided last year.", ["will", "is going to", "is studying", "studies"], 1, "Это заранее принятый план (he decided last year) → is going to study."),
            q("— What are you doing at five? — I ___ Ann at the station.", ["will meet", "am meeting", "meet", "would meet"], 1, "Договорённость на конкретное время → Present Continuous: I'm meeting Ann at five."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери правильную форму",
          "write",
          "~3 мин",
          "Выбери will, be going to, Present Continuous или Present Simple:\n1. — It's hot in here. — I ___ (open) the window.\n2. We ___ (move) to a new flat next month. We have already signed the contract.\n3. I ___ (meet) Lisa at six — we agreed yesterday.\n4. The film ___ (start) at eight.\n5. I think our team ___ (win) the match.",
          { answer: "1. will open\n2. are going to move\n3. am meeting\n4. starts\n5. will win" },
        ),
        task(
          "check-1",
          "Исправь ошибки в формах будущего",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I will meet Ann at five — we arranged it yesterday.\n2. Look at the timetable: the train leave at six.\n3. She is going to studies medicine.\n4. I'm going to help you with that bag — it looks heavy!",
          { answer: "1. I'm meeting Ann at five — we arranged it yesterday.\n2. Look at the timetable: the train leaves at six.\n3. She is going to study medicine.\n4. I'll help you with that bag — it looks heavy!" },
        ),
        task(
          "speak-1",
          "Четыре будущих",
          "speak",
          "~2 мин",
          "Скажи вслух по одному предложению о будущем с каждой формой: will, be going to, Present Continuous, Present Simple.",
          { audio: ["I'll help you with your homework.", "I'm going to learn to drive next year.", "I'm meeting my friend at six.", "The film starts at eight."] },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-02",
      title: "be going to: планы и намерения",
      summary: "Учимся говорить о планах и намерениях с помощью be going to + инфинитив.",
      blocks: [
        p(
          "Be going to + начальная форма глагола — главный способ сказать о плане или намерении, которое уже созрело. Мы используем am / is / are + going to + V. We are going to move to a new flat next year. She is going to learn to drive. Решение уже принято, мы как будто «идём» к его осуществлению.",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "am / is / are + going to + V", "We are going to move to a new flat."], audio: ["We are going to move to a new flat."] },
            { cells: ["–", "am / is / are + not + going to + V", "I'm not going to watch TV tonight."], audio: ["I'm not going to watch TV tonight."] },
            { cells: ["?", "Am / Is / Are + подлежащее + going to + V?", "Are you going to apply for this course?"], audio: ["Are you going to apply for this course?"] },
            { cells: ["Краткий ответ", "Yes, I am. / No, I'm not.", "— Is she going to learn to drive? — Yes, she is."], audio: ["Is she going to learn to drive?", "Yes, she is."] },
            { cells: ["Прогноз по приметам", "be going to + V", "Look at those clouds! It's going to rain."], audio: ["Look at those clouds! It's going to rain."] },
          ],
        ),
        note(
          "Типичные ошибки: I going to study… → I am going to study…; He is going to studies… → He is going to study…; We are go to move… → We are going to move…. После going to всегда начальная форма глагола: going to move, going to learn, going to be. Сокращения: I'm going to, he's going to, they're going to.",
        ),
        list([
          "We are going to move to a new flat next year. — Мы собираемся переехать в новую квартиру в следующем году.",
          "She is going to learn to drive. — Она собирается научиться водить машину.",
          "I'm not going to watch TV tonight — I'm going to study. — Я не собираюсь сегодня смотреть телевизор — я собираюсь заниматься.",
          "Are you going to apply for this course? — Ты собираешься подавать заявку на этот курс?",
          "Look at those clouds! It's going to rain. — Посмотри на эти тучи! Сейчас пойдёт дождь.",
        ]),
        quiz(
          [
            q("We ___ move to a new flat next year. We have already found it.", ["are going to", "will", "go to", "moving"], 0, "План уже принят → are going to move."),
            q("She ___ learn to drive next summer — she has signed up for a course.", ["will", "is going to", "was going to", "goes to"], 1, "Заранее принятое намерение → is going to learn."),
            q("Look at those black clouds! It ___ rain.", ["is going to", "goes to", "is", "would"], 0, "Прогноз по видимым приметам (тучи) → is going to rain."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои планы с be going to",
          "write",
          "~3 мин",
          "Напиши 5 предложений о своих планах на ближайшие месяцы с be going to. Используй разные подлежащие: I, my friend, my parents, we.",
          { answer: "Образец: I'm going to learn to drive this summer. My friend is going to apply for a job. My parents are going to move to a new house. We are going to visit our grandparents in July. I'm not going to spend so much time on my phone." },
        ),
        task(
          "check-1",
          "Исправь ошибки с be going to",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I going to study programming.\n2. He is going to studies medicine.\n3. We are go to move to a new flat.\n4. Are you going apply for this course?",
          { answer: "1. I'm going to study programming.\n2. He is going to study medicine.\n3. We are going to move to a new flat.\n4. Are you going to apply for this course?" },
        ),
        task(
          "speak-1",
          "Три плана",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх своих планах на год. Используй I'm going to…, I'm not going to… и вопрос Are you going to…?",
          { audio: ["I'm going to improve my English.", "I'm going to read two books in English.", "I'm not going to forget my goals.", "Are you going to study abroad?"] },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-03",
      title: "Present Continuous для договорённостей",
      summary: "Учимся говорить о договорённостях на конкретное время с помощью Present Continuous.",
      blocks: [
        p(
          "Если у тебя есть договорённость на конкретное время — встреча, поездка, праздник, — используй Present Continuous (am / is / are + V-ing) с указанием времени: I'm playing tennis with Tom on Saturday. They are flying to Rome tomorrow morning. Такие предложения отвечают на вопрос «что ты делаешь в такое-то время?».",
        ),
        table(
          ["Предложение", "Какая договорённость", "Маркер времени"],
          [
            { cells: ["I'm playing tennis with Tom on Saturday.", "встреча на корте", "on Saturday"], audio: ["I'm playing tennis with Tom on Saturday."] },
            { cells: ["They are flying to Rome tomorrow morning.", "поездка, билеты куплены", "tomorrow morning"], audio: ["They are flying to Rome tomorrow morning."] },
            { cells: ["We're having dinner with my grandparents on Sunday.", "семейный обед", "on Sunday"], audio: ["We're having dinner with my grandparents on Sunday."] },
            { cells: ["She's meeting her teacher at four.", "назначенная встреча", "at four"], audio: ["She's meeting her teacher at four."] },
            { cells: ["I'm going to the dentist on Monday.", "визит по записи", "on Monday"], audio: ["I'm going to the dentist on Monday."] },
          ],
        ),
        note(
          "Сравни: I'm meeting Ann at five. (мы договорились, время и место известны) — I'm going to meet Ann soon. (у меня есть намерение, но точное время не согласовано). Не забудь про маркеры времени: tomorrow, tonight, at five, on Saturday, next week, this weekend. С глаголами расписаний (leave, start, begin) о поездах и фильмах лучше Present Simple.",
        ),
        list([
          "I'm meeting Ann at five. — Я встречаюсь с Анной в пять.",
          "We're having a party next Saturday. — В следующую субботу мы устраиваем вечеринку.",
          "She's flying to London tomorrow. — Завтра она летит в Лондон.",
          "What are you doing this weekend? — Чем ты занимаешься в эти выходные?",
          "I'm not working on Friday, so we can go to the cinema. — Я не работаю в пятницу, так что мы можем пойти в кино.",
        ]),
        quiz(
          [
            q("I ___ tennis with Tom on Saturday. We have booked the court.", ["am playing", "play", "will play", "would play"], 0, "Договорённость на конкретное время (court booked) → am playing."),
            q("They ___ to Rome tomorrow morning. The tickets are bought.", ["fly", "are flying", "will fly", "flew"], 1, "Есть договорённость и билеты → are flying."),
            q("— What ___ this evening? — I'm going to the cinema with Lisa; we have already bought the tickets.", ["do you do", "are you doing", "did you do", "was you doing"], 1, "Вопрос о планах-договорённостях на вечер → What are you doing this evening?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Моё расписание на неделю",
          "write",
          "~3 мин",
          "Напиши 5 предложений о своих договорённостях на эту неделю, используя Present Continuous: встреча, спорт, поездка, визит к врачу, праздник.",
          { answer: "Образец: I'm meeting my friend on Tuesday. I'm playing football on Wednesday evening. We're visiting our grandparents on Saturday. I'm going to the dentist on Thursday. I'm having lunch with my cousin on Sunday." },
        ),
        task(
          "speak-1",
          "Что ты делаешь на выходных?",
          "speak",
          "~2 мин",
          "Ответь вслух на вопрос What are you doing this weekend? тремя-четырьмя предложениями с Present Continuous. Используй конкретное время: at five, on Saturday, on Sunday morning.",
          { audio: ["On Saturday morning I'm playing football with my friends.", "In the afternoon I'm meeting my cousin at the café.", "On Sunday we're having dinner with my grandparents."] },
        ),
        task(
          "listen-1",
          "Договорённость или нет?",
          "listen",
          "~2 мин",
          "Послушай предложения и напиши по-русски, что человек будет делать и когда.",
          { audio: ["I'm playing tennis with Tom on Saturday.", "They are flying to Rome tomorrow morning.", "She's meeting her teacher at four.", "We're having dinner with my grandparents on Sunday."], answer: "1. В субботу играет в теннис с Томом\n2. Завтра утром летят в Рим\n3. В четыре встречается с учителем\n4. В воскресенье ужинает с бабушкой и дедушкой" },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-04",
      title: "Present Simple для расписаний и программ",
      summary: "Учимся рассказывать о поездах, фильмах, уроках и концертах по расписанию с помощью Present Simple.",
      blocks: [
        p(
          "Когда мы говорим о расписании, графике или программе, будущее выражается через Present Simple: The train leaves at six. Our lessons begin at nine on Monday. Такие события происходят регулярно и не зависят от наших планов. В вопросах о расписании используем does / do: What time does the film start?",
        ),
        table(
          ["Что по расписанию", "Пример", "Перевод"],
          [
            { cells: ["Поезд", "The train leaves at six.", "Поезд отправляется в шесть."], audio: ["The train leaves at six."] },
            { cells: ["Самолёт", "The plane arrives at 7:15.", "Самолёт прибывает в 7:15."] },
            { cells: ["Фильм", "The film starts at eight.", "Фильм начинается в восемь."] },
            { cells: ["Уроки", "Our lessons begin at nine on Monday.", "Наши уроки начинаются в девять в понедельник."] },
            { cells: ["Концерт", "The concert finishes at ten.", "Концерт заканчивается в десять."] },
            { cells: ["Магазин", "The shop opens at nine and closes at eight.", "Магазин открывается в девять и закрывается в восемь."] },
          ],
        ),
        note(
          "Сравни: The film starts at eight. (расписание кинотеатра) — We're seeing the film at eight. (мы договорились пойти). Частая ошибка — ставить is / are: The train is leaving at six (по расписанию) → The train leaves at six. В вопросах не забывай про does: What time does the film start? (не What time the film starts?)",
        ),
        list([
          "The film starts at eight. — Фильм начинается в восемь.",
          "Our lessons begin at nine on Monday. — Наши уроки начинаются в девять в понедельник.",
          "What time does the train leave? — В котором часу отправляется поезд?",
          "The shop closes at eight on Sundays. — По воскресеньям магазин закрывается в восемь.",
          "The concert finishes at ten, so we'll be home late. — Концерт заканчивается в десять, поэтому мы будем дома поздно.",
        ]),
        quiz(
          [
            q("The film ___ at eight, so we should leave home at half past seven.", ["starts", "start", "starting", "are starting"], 0, "Расписание кинотеатра → Present Simple: starts."),
            q("Our lessons ___ at nine every Monday.", ["begins", "begin", "are beginning", "beginning"], 1, "Подлежащее lessons во множественном числе → begin."),
            q("What time ___ the train leave?", ["is", "does", "do", "will"], 1, "Вопрос к расписанию в Present Simple → does the train leave."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расписание",
          "write",
          "~2 мин",
          "Вставь глагол в Present Simple:\n1. The train ___ (leave) at six.\n2. The film ___ (start) at eight.\n3. Our lessons ___ (begin) at nine on Monday.\n4. The shop ___ (close) at eight.\n5. What time ___ the plane ___ (arrive)?",
          { answer: "1. leaves\n2. starts\n3. begin\n4. closes\n5. does … arrive" },
        ),
        task(
          "check-1",
          "Исправь ошибки в расписаниях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The film is starting at eight.\n2. Our lessons begins at nine.\n3. What time the train leaves?\n4. The shop open at nine and closes at eight.",
          { answer: "1. The film starts at eight.\n2. Our lessons begin at nine.\n3. What time does the train leave?\n4. The shop opens at nine and closes at eight." },
        ),
        task(
          "speak-1",
          "Спроси о расписании",
          "speak",
          "~2 мин",
          "Представь, что ты в кинотеатре или на вокзале. Задай вслух 4 вопроса о расписании: фильм, поезд, автобус, магазин.",
          { audio: ["What time does the film start?", "What time does the train leave?", "When does the next bus arrive?", "What time does the shop close?"] },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-05",
      title: "will: решения в момент речи, обещания и предложения",
      summary: "Учимся использовать will для спонтанных решений, обещаний, предложений помощи и прогнозов.",
      blocks: [
        p(
          "Will + начальная форма глагола нужен, когда решение принимается прямо сейчас, в момент разговора: I'll open the window. Также will используем для обещаний (I won't be late again, I promise.), предложений помощи (I'll help you.) и прогнозов (I think our team will win.). Отрицание — will not = won't.",
        ),
        table(
          ["Функция", "Пример", "Перевод"],
          [
            { cells: ["Решение в момент речи", "— It's cold in here. — I'll close the window.", "— Здесь холодно. — Я закрою окно."] },
            { cells: ["Обещание", "I won't be late again, I promise.", "Я больше не опоздаю, обещаю."] },
            { cells: ["Предложение помощи", "— This bag is heavy. — I'll carry it for you.", "— Эта сумка тяжёлая. — Я понесу её."] },
            { cells: ["Предложение что-то сделать (вопрос)", "Shall I open the window? / Shall we go?", "Мне открыть окно? / Нам пойти?"] },
            { cells: ["Прогноз", "I think it will be sunny tomorrow.", "Я думаю, завтра будет солнечно."] },
          ],
        ),
        note(
          "Обрати внимание: в предложениях помощи и предложениях что-то сделать с I / we используем Shall I…? / Shall we…?, а не Will I…? Сокращения: I'll = I will, won't = will not. Типичные ошибки: I'll to help you → I'll help you; I willn't be late → I won't be late; Will I carry your bag? (о помощи) → Shall I carry your bag?",
        ),
        list([
          "— It's hot in here. — I'll open the window. — — Здесь жарко. — Я открою окно.",
          "Don't worry, I'll help you with your homework. — Не волнуйся, я помогу тебе с домашним заданием.",
          "I won't be late again, I promise. — Я больше не опоздаю, обещаю.",
          "— This box is so heavy! — I'll carry it for you. — — Эта коробка такая тяжёлая! — Я понесу её.",
          "Shall we meet at six? — Давай встретимся в шесть?",
        ]),
        quiz(
          [
            q("— It's very hot in here. — ___ open the window.", ["I'll", "I'm going to", "I open", "I'm opening"], 0, "Решение принято в момент речи → I'll open the window."),
            q("Don't worry, I ___ be late again. I promise.", ["won't", "don't", "am not", "willn't"], 0, "Обещание с отрицанием → won't (will not)."),
            q("— This box is so heavy! — ___ help you with it?", ["Shall I", "Will I", "Do I", "Am I"], 0, "Предложение помощи с I → Shall I help you…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Отреагируй с will",
          "write",
          "~3 мин",
          "Допиши ответы с will или won't:\n1. — The phone is ringing. — OK, I ___ (answer) it.\n2. — I can't carry this bag. — Don't worry, I ___ (help) you.\n3. — Please don't tell anyone my secret. — I ___ (not / tell) anyone, I promise.\n4. — It's cold in here. — I ___ (close) the window.\n5. — I'm sorry I broke your cup. — It's OK, I ___ (not / be) angry.",
          { answer: "1. will answer / 'll answer\n2. will help / 'll help\n3. won't tell\n4. will close / 'll close\n5. won't be" },
        ),
        task(
          "listen-1",
          "Обещание, помощь или решение?",
          "listen",
          "~2 мин",
          "Послушай реплики и определи, что это: решение в момент речи, обещание или предложение помощи.",
          { audio: ["I'll open the window.", "I won't be late again, I promise.", "I'll carry your bag for you.", "Shall I help you with your homework?"], answer: "1. Решение в момент речи\n2. Обещание\n3. Предложение помощи\n4. Предложение помощи (вопрос)" },
        ),
        task(
          "speak-1",
          "Помоги другу",
          "speak",
          "~2 мин",
          "Разыграй вслух короткие диалоги: друг говорит о проблеме, ты предлагаешь помощь или даёшь обещание. Используй I'll…, Shall I…?, I won't….",
          { audio: ["— I can't carry this box. — I'll help you with it.", "— It's cold in here. — Shall I close the window?", "— Don't be late! — I won't be late, I promise."] },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-06",
      title: "Планы и цели: be going to, plan to, hope to, aim to, want to",
      summary: "Учимся рассказывать о планах и целях с помощью be going to, plan to, hope to, aim to и want to.",
      blocks: [
        p(
          "О будущих планах можно говорить не только через be going to. Есть целая группа глаголов, после которых ставится инфинитив с to: plan to do, hope to do, aim to do, want to do, would like to do, intend to do. Каждый из них добавляет свой оттенок: план, надежду, цель или желание.",
        ),
        table(
          ["Конструкция", "Оттенок значения", "Пример"],
          [
            { cells: ["be going to + V", "собираться (решение уже принято)", "I'm going to study programming."], audio: ["I'm going to study programming."] },
            { cells: ["plan to + V", "планировать", "I plan to enter university next year."], audio: ["I plan to enter university next year."] },
            { cells: ["hope to + V", "надеяться", "I hope to become a doctor."], audio: ["I hope to become a doctor."] },
            { cells: ["aim to + V", "ставить себе целью", "We aim to finish the project by Friday."], audio: ["We aim to finish the project by Friday."] },
            { cells: ["want to + V", "хотеть", "I want to learn to drive."], audio: ["I want to learn to drive."] },
            { cells: ["would like to + V", "хотел(а) бы (вежливо)", "I would like to study abroad."], audio: ["I would like to study abroad."] },
            { cells: ["intend to + V", "намереваться (формально)", "They intend to move to a bigger flat."], audio: ["They intend to move to a bigger flat."] },
          ],
        ),
        note(
          "После всех этих глаголов — инфинитив с to: plan to enter, hope to become, aim to finish, want to learn. Типичные ошибки: I hope to becoming a doctor → I hope to become a doctor; We aim finishing the project → We aim to finish the project; I want becoming… → I want to become…. Слово plan в значении существительного: make a plan, a plan for the future.",
        ),
        list([
          "I plan to enter university next year. — Я планирую поступить в университет в следующем году.",
          "I hope to become a doctor. — Я надеюсь стать врачом.",
          "We aim to finish the project by Friday. — Мы ставим целью закончить проект к пятнице.",
          "She wants to learn to drive. — Она хочет научиться водить машину.",
          "I would like to study abroad. — Я хотел(а) бы учиться за рубежом.",
        ]),
        quiz(
          [
            q("I plan ___ enter university next year.", ["to", "for", "of", "on"], 0, "После plan в значении «планировать» — инфинитив с to: plan to enter."),
            q("We aim ___ the project by Friday.", ["finishing", "to finish", "finish", "for finishing"], 1, "После aim — инфинитив с to: aim to finish."),
            q("I hope ___ a doctor one day.", ["becoming", "to become", "become", "will become"], 1, "После hope — инфинитив с to: hope to become."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Продолжи предложения",
          "write",
          "~3 мин",
          "Допиши предложения о себе, используя plan to, hope to, aim to, want to, would like to:\n1. I plan to…\n2. I hope to…\n3. This term I aim to…\n4. I want to…\n5. I would like to…",
          { answer: "Образец: 1. I plan to enter university next year.\n2. I hope to become a doctor.\n3. This term I aim to improve my English.\n4. I want to learn to drive.\n5. I would like to study abroad." },
        ),
        task(
          "listen-1",
          "План, надежда или цель?",
          "listen",
          "~2 мин",
          "Послушай предложения и определи по-русски, что выражает каждое: план, надежду или цель.",
          { audio: ["I plan to enter university next year.", "I hope to become a doctor.", "We aim to finish the project by Friday.", "I'm going to study programming."], answer: "1. План\n2. Надежда\n3. Цель\n4. План / намерение (be going to)" },
        ),
        task(
          "speak-1",
          "Мои планы и цели",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх своих планах на будущее, используя разные конструкции: be going to, plan to, hope to, aim to, want to.",
          { audio: ["I'm going to study programming after school.", "I plan to enter university next year.", "I aim to improve my English by the end of the year.", "I hope to work for a big company one day."] },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-07",
      title: "Жизненные цели и амбиции: слова и выражения",
      summary: "Осваиваем лексику о целях и амбициях: set a goal, achieve a goal, make a decision, try your best, succeed, build a career.",
      blocks: [
        p(
          "Чтобы говорить об амбициях, нужны устойчивые сочетания слов. Запомни: set a goal (поставить цель), achieve a goal (достичь цели), make a decision (принять решение), try your best (стараться изо всех сил), succeed in doing something (добиться успеха в чём-то), build a career (построить карьеру).",
        ),
        table(
          ["Выражение", "Перевод", "Пример"],
          [
            { cells: ["to set a goal", "поставить цель", "At the beginning of the year, I set a goal to read ten books."], audio: ["At the beginning of the year, I set a goal to read ten books."] },
            { cells: ["to achieve a goal", "достичь цели", "She worked hard and achieved her goal."], audio: ["She worked hard and achieved her goal."] },
            { cells: ["to make a decision", "принять решение", "It took me a long time to make a decision about my future."], audio: ["It took me a long time to make a decision about my future."] },
            { cells: ["to try your best", "стараться изо всех сил", "All you can do is try your best."], audio: ["All you can do is try your best."] },
            { cells: ["to succeed in something", "добиться успеха в чём-то", "She succeeded in passing her driving test."], audio: ["She succeeded in passing her driving test."] },
            { cells: ["to build a career", "построить карьеру", "He wants to build a career in medicine."], audio: ["He wants to build a career in medicine."] },
            { cells: ["to take a gap year", "взять год перерыва", "I'm going to take a gap year before university."], audio: ["I'm going to take a gap year before university."] },
            { cells: ["ambition", "стремление, мечта", "Her ambition is to become an engineer."], audio: ["Her ambition is to become an engineer."] },
          ],
        ),
        note(
          "Полезные сочетания: set a goal, achieve / reach a goal, make a decision, try your best, succeed in doing something (не succeed to do), build a career, get a degree in something, start a business. Обрати внимание: decision — исчисляемое существительное, поэтому a decision; goal тоже исчисляемое: set a goal, set yourself a goal.",
        ),
        list([
          "My main goal for this year is to improve my English. — Моя главная цель на этот год — улучшить английский.",
          "She made a decision to study abroad. — Она приняла решение учиться за рубежом.",
          "He succeeded in getting a place at university. — Он сумел получить место в университете.",
          "I want to build a career in IT. — Я хочу построить карьеру в IT.",
          "Don't be afraid to fail — just try your best. — Не бойся ошибаться — просто старайся изо всех сил.",
        ]),
        quiz(
          [
            q("Before you can achieve a goal, you need to ___ it.", ["set", "make", "do", "take"], 0, "Поставить цель — set a goal. Achieve a goal — достичь цели."),
            q("It took me a week to ___ a decision about my future.", ["make", "do", "set", "achieve"], 0, "Принять решение — make a decision."),
            q("She ___ in passing her driving test at the first attempt.", ["succeeded", "achieved", "managed", "tried"], 0, "Добиться успеха в чём-то — succeed in doing something: succeeded in passing."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Собери словосочетания",
          "write",
          "~2 мин",
          "Соедини части выражений:\n1. set → a) a decision\n2. achieve → b) your best\n3. make → c) a goal\n4. try → d) a career\n5. build → e) a goal\n6. take → f) a gap year",
          { answer: "1. set a goal\n2. achieve a goal\n3. make a decision\n4. try your best\n5. build a career\n6. take a gap year" },
        ),
        task(
          "speak-1",
          "Моя главная цель",
          "speak",
          "~2 мин",
          "Расскажи вслух о своей главной цели: в чём она, почему ты её выбрал(а), что ты делаешь, чтобы её достичь. Используй set a goal, achieve a goal, make a decision, try your best.",
          { audio: ["My main goal for this year is to improve my English.", "I set this goal in September because I want to study abroad.", "I try my best to study every day.", "I'm sure I will achieve my goal."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в сочетаниях слов",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She achieved to pass her driving test.\n2. It's difficult to do a decision about the future.\n3. He wants to build his career on medicine.\n4. I set a goal to learning English.",
          { answer: "1. She succeeded in passing her driving test. / She managed to pass her driving test.\n2. It's difficult to make a decision about the future.\n3. He wants to build a career in medicine.\n4. I set a goal to learn English." },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-08",
      title: "Рассказываю о своих планах на будущее (6–7 предложений)",
      summary: "Собираем всё вместе: строим рассказ о планах на будущее с разными формами выражения будущего.",
      blocks: [
        p(
          "Рассказ о планах на будущее звучит естественно, когда в нём чередуются разные формы: be going to для больших планов, Present Continuous для конкретных договорённостей, Present Simple для расписаний, will для обещаний и прогнозов, hope to / aim to для целей. Объём — 6–7 предложений.",
        ),
        table(
          ["Предложение рассказа", "Что показывает", "Форма"],
          [
            { cells: ["After school I'm going to study programming.", "большой план", "be going to"], audio: ["After school I'm going to study programming."] },
            { cells: ["I hope to work for a big IT company one day.", "надежда, цель", "hope to"], audio: ["I hope to work for a big IT company one day."] },
            { cells: ["This Saturday I'm meeting my cousin, who works as a programmer.", "договорённость", "Present Continuous"], audio: ["This Saturday I'm meeting my cousin, who works as a programmer."] },
            { cells: ["I aim to finish my first app by the end of the year.", "цель на срок", "aim to"], audio: ["I aim to finish my first app by the end of the year."] },
            { cells: ["My programming course starts on 1 October.", "расписание", "Present Simple"], audio: ["My programming course starts on 1 October."] },
            { cells: ["I think it will be difficult, but I won't give up.", "прогноз и обещание", "will / won't"], audio: ["I think it will be difficult, but I won't give up."] },
          ],
        ),
        note(
          "Слова-помощники для рассказа о будущем: after school, next year, in the near future, someday, one day, soon, by the end of the year, in two years, when I finish school. Remember: после when и as soon as в придаточной части не ставим will: When I finish school, I'm going to… (не When I will finish school).",
        ),
        list([
          "After school I'm going to… — После школы я собираюсь…",
          "I hope to… one day. — Я надеюсь когда-нибудь…",
          "I aim to… by the end of the year. — Я ставлю целью… к концу года.",
          "This Saturday I'm …-ing… — В эту субботу я…",
          "I won't give up. — Я не сдамся.",
          "I'm sure I will… — Я уверен(а), что…",
        ]),
        quiz(
          [
            q("Какое предложение лучше всего подходит для рассказа о плане, который уже решён?", ["I think I will study programming.", "After school I'm going to study programming.", "I study programming next year.", "I'm studying programming at the moment."], 1, "Заранее решённый план → be going to: I'm going to study programming."),
            q("This Saturday I ___ my cousin, who works as a programmer.", ["meet", "am meeting", "will meet", "met"], 1, "Договорённость на конкретный день → Present Continuous: am meeting."),
            q("I ___ finish my first app by the end of the year.", ["aim to", "aim", "want", "hope"], 0, "После aim нужен инфинитив с to: aim to finish. Want и hope без to не употребляются."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои планы на будущее",
          "write",
          "~4 мин",
          "Напиши рассказ (6–7 предложений) о своих планах на будущее по плану: большой план (be going to) → надежда или цель (hope to / aim to) → договорённость на этой неделе (Present Continuous) → расписание (Present Simple) → обещание или прогноз (will / won't).",
          { answer: "Образец: After school I'm going to study programming. I hope to work for a big IT company one day. This Saturday I'm meeting my cousin, who works as a programmer. I aim to finish my first app by the end of the year. My programming course starts on 1 October. I think it will be difficult, but I won't give up." },
        ),
        task(
          "speak-1",
          "Расскажи о планах",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая в тетрадь. Используй слова after school, one day, by the end of the year и фразу I won't give up.",
          { audio: ["After school I'm going to study programming.", "I hope to work for a big IT company one day.", "I aim to finish my first app by the end of the year.", "I think it will be difficult, but I won't give up."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ по памяти. Через 3 дня дополни его ещё одним планом (be going to) и одной договорённостью (Present Continuous).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-future-plans-09",
      title: "Пишу короткий текст о целях на год",
      summary: "Пишем короткий текст из 5–6 предложений о целях на год и проверяем его по чек-листу.",
      blocks: [
        p(
          "Текст о целях на год удобно строить по плану: 1) главная цель с be going to; 2) конкретный план с plan to; 3) договорённость или начало действия на этой неделе (Present Continuous); 4) расписание (Present Simple); 5) надежда и обещание (hope to + won't). Используй by + время (by summer, by Friday, by the end of the year), чтобы показать срок.",
        ),
        table(
          ["Предложение текста", "Что показывает", "Форма"],
          [
            { cells: ["This year I am going to improve my English.", "главная цель", "be going to"], audio: ["This year I am going to improve my English."] },
            { cells: ["I'm planning to read two books in English by summer.", "конкретный план и срок", "plan to + by"], audio: ["I'm planning to read two books in English by summer."] },
            { cells: ["I'm starting a speaking club on Saturday.", "договорённость / начало", "Present Continuous"], audio: ["I'm starting a speaking club on Saturday."] },
            { cells: ["The club meets every Saturday at five.", "расписание", "Present Simple"], audio: ["The club meets every Saturday at five."] },
            { cells: ["I aim to speak English for ten minutes every day.", "цель на каждый день", "aim to"], audio: ["I aim to speak English for ten minutes every day."] },
            { cells: ["I hope to pass my exam in June, and I won't give up.", "надежда и обещание", "hope to + won't"], audio: ["I hope to pass my exam in June, and I won't give up."] },
          ],
        ),
        note(
          "Чек-лист перед сдачей текста: 1) be going to для планов; 2) plan to / hope to / aim to + инфинитив; 3) Present Continuous для договорённостей; 4) Present Simple для расписаний; 5) will / won't для обещаний; 6) by + срок (by summer, by the end of the year); 7) текст разделён на предложения и начинается с заглавной буквы.",
        ),
        list([
          "This year I am going to… — В этом году я собираюсь…",
          "I'm planning to… by summer. — Я планирую… к лету.",
          "I'm starting / joining… on Saturday. — В субботу я начинаю / вступаю…",
          "I aim to… every day. — Я ставлю целью… каждый день.",
          "I hope to… and I won't give up. — Я надеюсь… и я не сдамся.",
        ]),
        quiz(
          [
            q("Какая фраза лучше всего подходит для главной цели текста «Цели на год»?", ["On Saturday I'm meeting my friend.", "This year I am going to improve my English.", "The film starts at eight.", "I'll carry your bag."], 1, "Главная цель на год формулируется с be going to: This year I am going to…"),
            q("I'm planning to read two books in English ___ summer.", ["till", "by", "at", "since"], 1, "Срок «к лету» передаётся предлогом by: by summer."),
            q("I ___ my exam in June, and I ___ give up.", ["hope to pass / won't", "hoping to pass / don't", "hope pass / willn't", "hope to passing / won't"], 0, "Hope to pass (инфинитив с to) и won't give up (обещание с will not)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о целях на год",
          "write",
          "~6 мин",
          "Напиши короткий текст (5–6 предложений) о своих целях на год. Используй be going to, plan to, Present Continuous, Present Simple, hope to и won't.",
          { answer: "Образец: This year I am going to improve my English. I'm planning to read two books in English by summer. I'm starting a speaking club on Saturday. The club meets every Saturday at five. I aim to speak English for ten minutes every day. I hope to pass my exam in June, and I won't give up." },
        ),
        task(
          "check-1",
          "Отредактируй текст о целях",
          "check",
          "~3 мин",
          "В тексте 5 ошибок. Найди и исправь их:\n«This year I will improve my English. I'm planning to reading two books in English by summer. I starting a speaking club on Saturday. The club meet every Saturday at five. I hope to pass my exam in June, and I don't give up.»",
          { answer: "1. I will improve → I am going to improve\n2. to reading → to read\n3. I starting → I'm starting\n4. The club meet → The club meets\n5. I don't give up → I won't give up" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай текст и перескажи его по памяти. Через 3 дня напиши новый вариант целей на следующий месяц, используя те же конструкции и by + срок.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
