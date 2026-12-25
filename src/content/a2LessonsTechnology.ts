// Урок A2 · Тема «Технологии в жизни» (technology).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const TECHNOLOGY_LESSON: CourseLesson = {
  slug: "technology",
  title: "Технологии в жизни",
  subtitle:
    "Учимся говорить о гаджетах и интернете: устройства, действия онлайн, пароли и приложения, вежливые просьбы Could you…?, вопросы How often…? и How long…?, правила безопасности, плюсы и минусы технологий.",
  sections: [
    {
      itemId: "a2-technology-01",
      title: "Устройства и гаджеты",
      summary: "Называем устройства по-английски и правильно ставим артикль a: a smartphone, a laptop, a tablet, headphones, a charger.",
      blocks: [
        p(
          "Гаджеты окружают нас каждый день. В английском названия устройств — исчисляемые существительные: перед ними ставим артикль a или an. Запомни базовые слова: a smartphone, a laptop, a tablet, a smartwatch, headphones, a charger.",
        ),
        table(
          ["Устройство", "Перевод", "Пример"],
          [
            { cells: ["a smartphone", "смартфон", "I use my smartphone to read messages."], audio: ["a smartphone", "I use my smartphone to read messages."] },
            { cells: ["a laptop", "ноутбук", "My laptop is on my desk."], audio: ["a laptop"] },
            { cells: ["a tablet", "планшет", "We draw pictures on the tablet."], audio: ["a tablet"] },
            { cells: ["a smartwatch", "умные часы", "My smartwatch shows the time and messages."], audio: ["a smartwatch"] },
            { cells: ["headphones", "наушники", "I listen to music with my headphones."], audio: ["headphones"] },
            { cells: ["a charger", "зарядное устройство", "Where is my charger?"], audio: ["a charger"] },
          ],
        ),
        note(
          "Слово headphones всегда во множественном числе: a pair of headphones — одна пара наушников. Слова smartphone, smartwatch и laptop — сложные: smart + phone, smart + watch, lap + top. Артикль ставим перед всем словом: a smartwatch. Не говори «a headphones».",
        ),
        list([
          "I've got a tablet. — У меня есть планшет.",
          "I haven't got a charger. — У меня нет зарядного устройства.",
          "Have you got headphones? — Yes, I have. / No, I haven't.",
          "My dad has got a new laptop. — У папы есть новый ноутбук.",
        ]),
        quiz(
          [
            q("Как по-английски «наушники»?", ["headphones", "chargers", "screens", "laptops"], 0, "headphones — наушники; слово всегда во множественном числе."),
            q("Выбери правильное предложение о планшете.", ["I've got tablet.", "I've got a tablet.", "I've got an tablet.", "I've got a tablets."], 1, "tablet начинается с согласного звука → a tablet."),
            q("«Умные часы» по-английски — это…", ["a smartphone", "a smartwatch", "headphones", "a charger"], 1, "smart — умный, watch — часы → a smartwatch."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и назови устройство",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Назови устройство для каждого описания: smartphone, laptop или headphones?",
          { audio: ["I use it to read messages. It is small and I carry it in my pocket.", "I use it to write and do my homework. It has a keyboard and a screen.", "I use them to listen to music on the bus."], answer: "1. a smartphone\n2. a laptop\n3. headphones" },
        ),
        task(
          "speak-1",
          "Расскажи, какие устройства у тебя есть",
          "speak",
          "~2 мин",
          "Назови 4–5 устройств, которые есть у тебя или у твоих близких: I've got a… / My mum has got a… Повтори образец за диктором, затем скажи свои предложения.",
          { audio: ["I've got a smartphone and headphones.", "My dad has got a laptop. My brother has got a tablet.", "I haven't got a smartwatch."] },
        ),
        task(
          "write-1",
          "Вставь артикль a или an",
          "write",
          "~2 мин",
          "Запиши слова с правильным артиклем:\n1. ___ tablet\n2. ___ charger\n3. ___ smartwatch\n4. ___ laptop\n5. ___ app",
          { answer: "1. a tablet\n2. a charger\n3. a smartwatch\n4. a laptop\n5. an app (гласный звук)" },
        ),
      ],
    },
    {
      itemId: "a2-technology-02",
      title: "Действия в интернете",
      summary: "Говорим, что делаем в сети: search, download, upload, text, call, click — и какие предлоги нужны после этих глаголов.",
      blocks: [
        p(
          "В интернете мы не только читаем, но и действуем: ищем информацию, скачиваем музыку, отправляем сообщения. У каждого такого глагола есть своя модель с предлогом или без него.",
        ),
        table(
          ["Глагол", "Модель", "Пример"],
          [
            { cells: ["search", "search for something", "I search for information on the internet."], audio: ["search for information", "I search for information on the internet."] },
            { cells: ["download", "download something from…", "I download music from a website."], audio: ["download music"] },
            { cells: ["upload", "upload something to…", "She uploads photos to the website."], audio: ["upload photos"] },
            { cells: ["click", "click on something", "Click on the link and open the video."], audio: ["click on the link"] },
            { cells: ["text", "text someone", "She texts her friends every day."], audio: ["text her friends"] },
            { cells: ["call", "call someone", "I call my grandparents on Sundays."], audio: ["call my grandparents"] },
          ],
        ),
        note(
          "В 3-м лице единственного числа (he, she, it) к глаголу добавляется -s: he texts, she downloads, my phone works. Слово text — и существительное («сообщение»), и глагол («писать сообщение»): I got a text. Text me later!",
        ),
        list([
          "Search for the answer on the internet. — Найди ответ в интернете.",
          "I can't download this video. — Я не могу скачать это видео.",
          "Click on the green button. — Нажми на зелёную кнопку.",
          "Text me when you are at home. — Напиши мне, когда будешь дома.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о поиске информации в интернете.", ["I search information on the internet.", "I search for information on the internet.", "I search to information on the internet.", "I search at information on the internet."], 1, "Искать что-то — search for something."),
            q("My sister ___ her friends every evening.", ["text", "texts", "texting", "to text"], 1, "My sister = she → глагол с -s: texts."),
            q("«Нажми на ссылку» по-английски:", ["Click the link on.", "Click on the link.", "Click to the link.", "Click at the link."], 1, "click on something — нажать на что-то."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь предлог: for, on, from или to",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя подходящий предлог:\n1. I search ___ new recipes.\n2. Click ___ this link.\n3. I download music ___ the internet.\n4. She uploads a video ___ her website.",
          { answer: "1. for\n2. on\n3. from\n4. to" },
        ),
        task(
          "speak-1",
          "Что ты делаешь в интернете?",
          "speak",
          "~2 мин",
          "Составь и проговори вслух 3 предложения о себе и одно о друге или родственнике. Используй глаголы search, download, text, upload, click.",
          { audio: ["I search for information for my lessons.", "I download songs from the internet.", "My sister texts her friends every day.", "I click on the link and watch the video."] },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что делает человек",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Для каждого скажи, что делает человек, одним словом-действием: text, search или upload.",
          { audio: ["I take a photo and put it on my page.", "I write a short message to my friend.", "I look for a recipe on the internet."], answer: "1. upload\n2. text\n3. search" },
        ),
      ],
    },
    {
      itemId: "a2-technology-03",
      title: "Онлайн-жизнь: password, message, app",
      summary: "Запоминаем слова для интернета: a password, a message, a video, an app, a website — и артикли перед ними.",
      blocks: [
        p(
          "Онлайн-жизнь состоит из простых слов: пароль, сообщение, видео, приложение, сайт. Почти все они исчисляемые, поэтому перед ними ставим a или an.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a password", "пароль", "Don't tell anyone your password."], audio: ["a password"] },
            { cells: ["a message", "сообщение", "I got a message from my friend."], audio: ["a message"] },
            { cells: ["a video", "видео", "We watched a funny video about cats."], audio: ["a video"] },
            { cells: ["an app", "приложение", "This app helps me learn English."], audio: ["an app"] },
            { cells: ["a website", "сайт", "This website has free games for children."], audio: ["a website"] },
            { cells: ["social media", "социальные сети", "My sister spends time on social media."], audio: ["social media"] },
          ],
        ),
        note(
          "Перед гласным звуком ставим an: an app /ən ˈæp/. А вот слово website начинается с согласного звука /w/ → a website. Слово social media неисчисляемое, поэтому без артикля: on social media (не a social media). Видео во множественном числе: videos.",
        ),
        list([
          "send a message — отправить сообщение",
          "watch a video — посмотреть видео",
          "open an app / a website — открыть приложение / сайт",
          "create a password — придумать пароль",
          "log in with a password — войти с паролем",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о сайте.", ["This website has free games.", "This website have free games.", "This an website has free games.", "This a website has free games."], 0, "Website — исчисляемое; после this артикль не нужен: this website."),
            q("Как сказать «приложение» с неопределённым артиклем?", ["a app", "an app", "the app a", "an apps"], 1, "app начинается с гласного звука → an app."),
            q("My sister spends a lot of time ___ social media.", ["in", "at", "on", "to"], 2, "on social media — в социальных сетях."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь a или an",
          "write",
          "~2 мин",
          "Запиши слова с правильным артиклем:\n1. ___ message\n2. ___ app\n3. ___ password\n4. ___ website\n5. ___ video\n6. ___ account",
          { answer: "1. a message\n2. an app\n3. a password\n4. a website\n5. a video\n6. an account" },
        ),
        task(
          "speak-1",
          "Расскажи о любимом приложении или сайте",
          "speak",
          "~2 мин",
          "Назови любимое приложение или сайт и объясни, зачем оно нужно: This app / This website… Используй слова message, video, password.",
          { audio: ["My favourite app is a drawing app. I draw pictures and upload them to the website.", "I often watch videos on this website. I never tell anyone my password."] },
        ),
        task(
          "check-1",
          "Найди ошибку в каждом предложении",
          "check",
          "~3 мин",
          "В каждом предложении есть одна ошибка. Найди и исправь её:\n1. I got an message from Tom.\n2. This is a app for children.\n3. Don't tell nobody your password.\n4. We watched a funny videos.",
          { answer: "1. I got a message from Tom.\n2. This is an app for children.\n3. Don't tell anyone your password.\n4. We watched a funny video." },
        ),
      ],
    },
    {
      itemId: "a2-technology-04",
      title: "Просьбы: Could you…? / Can you…?",
      summary: "Вежливо просим о помощи с техникой: Could you send me the link? Can you help me with my phone? — и правильно отвечаем.",
      blocks: [
        p(
          "Когда нужна помощь с техникой или интернетом, мы вежливо просим. Самая простая просьба — Can you…?, а более вежливая — Could you…? После них ставим глагол в начальной форме, без частицы to.",
        ),
        table(
          ["Просьба", "Перевод", "Пример"],
          [
            { cells: ["Could you + глагол…, please?", "Не могли бы вы…?", "Could you send me the link, please?"], audio: ["Could you send me the link, please?"] },
            { cells: ["Can you + глагол…?", "Ты можешь…?", "Can you help me with my phone?"], audio: ["Can you help me with my phone?"] },
            { cells: ["Can you help me with…?", "Ты можешь помочь мне с…?", "Can you help me with my new tablet?"], audio: ["Can you help me with my new tablet?"] },
            { cells: ["Sure. / Of course.", "Конечно.", "— Can you help me? — Sure!"], audio: ["Sure.", "Of course."] },
            { cells: ["Sorry, I can't.", "Извини, я не могу.", "— Could you send it now? — Sorry, I can't."], audio: ["Sorry, I can't."] },
          ],
        ),
        note(
          "Типичная ошибка — добавлять to после could или can: «Could you to send me the link?» — неверно. Правильно: Could you send me the link? После help me with ставим существительное: help me with my phone, help me with the wifi. Ещё одна частая ошибка — порядок слов: send me the link (не send the link me).",
        ),
        list([
          "Could you turn on the laptop? — Sure.",
          "Could you plug in the charger? — Of course.",
          "Can you help me with my tablet? — Sorry, I can't. I'm busy.",
          "Could you send me the website link, please? — Yes, of course.",
        ]),
        quiz(
          [
            q("Выбери правильную просьбу.", ["Could you to send me the link?", "Could you send me the link, please?", "Could you sending me the link?", "Could you send the link me?"], 1, "После Could you — глагол без to; send me the link — правильный порядок слов."),
            q("Ты хочешь попросить помощи с новым планшетом. Что скажешь?", ["Can you help me with my new tablet?", "Can you help me my new tablet?", "Can you help me to my new tablet?", "Can you helping me with my new tablet?"], 0, "help me with something — помочь мне с чем-то."),
            q("Что ответить на просьбу «Could you turn off the music?»", ["Sure, no problem.", "I'm fine, thanks.", "Yes, I did.", "No, I'm not."], 0, "Sure, no problem. — Конечно, без проблем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Попроси о помощи и ответь",
          "speak",
          "~2 мин",
          "Попроси о помощи 4 раза, используя Could you…? и Can you…?, и сам(а) ответь: Sure. / Of course. / Sorry, I can't. Проговори просьбы вслух.",
          { audio: ["Could you send me the link, please? — Sure.", "Can you help me with my phone? — Of course.", "Could you plug in the charger? — Sorry, I can't."] },
        ),
        task(
          "write-1",
          "Составь вежливые просьбы из слов",
          "write",
          "~3 мин",
          "Запиши просьбы:\n1. you / could / me / the link / send ?\n2. you / can / me / with my tablet / help ?\n3. the charger / you / plug in / could , please ?",
          { answer: "1. Could you send me the link?\n2. Can you help me with my tablet?\n3. Could you plug in the charger, please?" },
        ),
        task(
          "check-1",
          "Исправь ошибки в просьбах",
          "check",
          "~2 мин",
          "В каждой просьбе есть ошибка. Исправь её:\n1. Could you to help me?\n2. Can you help me my phone?\n3. Could you send the link me?",
          { answer: "1. Could you help me?\n2. Can you help me with my phone?\n3. Could you send me the link?" },
        ),
      ],
    },
    {
      itemId: "a2-technology-05",
      title: "How often…? и How long…?",
      summary: "Спрашиваем, как часто и сколько времени мы пользуемся технологиями: How often do you use the internet? How long do you spend online?",
      blocks: [
        p(
          "Чтобы узнать, как часто и сколько времени человек пользуется техникой, задаём вопросы How often…? и How long…? Это вопросы в Present Simple, поэтому нам нужен вспомогательный глагол do или does.",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["How often do you use the internet?", "Every day. / Twice a week."], audio: ["How often do you use the internet?", "Every day."] },
            { cells: ["How often does your sister text her friends?", "She texts them all the time."], audio: ["How often does your sister text her friends?"] },
            { cells: ["How long do you spend online every day?", "About two hours."], audio: ["How long do you spend online every day?", "About two hours."] },
            { cells: ["How long does it take you to do your homework?", "About an hour."], audio: ["How long does it take you to do your homework?"] },
          ],
        ),
        note(
          "How often…? спрашивает о частоте: always, usually, often, sometimes, never, every day, once a week, twice a week. How long…? — о времени: for an hour, for two hours, all day, about three hours. В вопросе о третьем лице (he, she, it) ставим does: How long does he spend online? После do и does глагол идёт без -s.",
        ),
        list([
          "How often do you call your grandparents? — Once a week.",
          "How long do you watch videos? — About an hour a day.",
          "How long does your brother spend on his phone? — Too long!",
        ]),
        quiz(
          [
            q("Выбери правильный вопрос о частоте.", ["How often you use the internet?", "How often do you use the internet?", "How often are you use the internet?", "How often does you use the internet?"], 1, "You → do; How often do you use…?"),
            q("— How long do you spend online? — ___", ["Twice a week.", "For two hours.", "To my friend.", "On my phone."], 1, "How long…? спрашивает о времени, поэтому ответ с for: For two hours."),
            q("How often ___ your friend text you?", ["do", "does", "is", "are"], 1, "your friend = he/she → does; после does глагол text без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Ответь на вопросы о себе и друге",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы: How often do you use the internet? How long do you spend online? How often does your friend text you? Используй ответы из таблицы как образец.",
          { audio: ["How often do you use the internet? — Every day.", "How long do you spend online? — About two hours a day.", "How long does your friend watch videos? — About an hour."] },
        ),
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Запиши вопросы:\n1. often / how / you / do / your phone / use ?\n2. long / how / spend / do / you / online ?\n3. does / how often / your brother / play / computer games ?",
          { answer: "1. How often do you use your phone?\n2. How long do you spend online?\n3. How often does your brother play computer games?" },
        ),
        task(
          "check-1",
          "Найди ошибку и исправь",
          "check",
          "~2 мин",
          "В каждом вопросе есть ошибка. Исправь её:\n1. How often you text your friends?\n2. How long does you spend online?\n3. How long do your mum use the internet?",
          { answer: "1. How often do you text your friends?\n2. How long do you spend online?\n3. How long does your mum use the internet?" },
        ),
      ],
    },
    {
      itemId: "a2-technology-06",
      title: "Безопасный интернет: should и mustn't",
      summary: "Даём советы и устанавливаем правила в интернете: You should log out. You mustn't send photos to strangers.",
      blocks: [
        p(
          "В интернете важно соблюдать правила безопасности. Для советов используем should / shouldn't, а для строгих правил и запретов — must / mustn't. После этих глаголов смысловой глагол стоит в начальной форме, без to.",
        ),
        table(
          ["Тип правила", "Английская фраза", "Смысл"],
          [
            { cells: ["Совет", "You should log out after the lesson.", "Тебе следует выходить из аккаунта после урока."], audio: ["You should log out after the lesson."] },
            { cells: ["Совет-отрицание", "You shouldn't share your password.", "Тебе не следует делиться паролем."], audio: ["You shouldn't share your password."] },
            { cells: ["Строгий запрет", "You mustn't send photos to strangers.", "Нельзя отправлять фото незнакомцам."], audio: ["You mustn't send photos to strangers."] },
            { cells: ["Строгий запрет", "You mustn't click on strange links.", "Нельзя кликать по странным ссылкам."], audio: ["You mustn't click on strange links."] },
            { cells: ["Обязанность", "You must tell your parents.", "Ты должен рассказать родителям."], audio: ["You must tell your parents."] },
          ],
        ),
        note(
          "Различай mustn't и don't have to: You mustn't share your password — нельзя делиться паролем (запрет). You don't have to share your password — не обязательно делиться паролем (можно, но не нужно). После should, must, can частица to не нужна: You should log out (не should to log out).",
        ),
        list([
          "Use a strong password. — Используй надёжный пароль.",
          "Don't tell anyone your password. — Никому не говори свой пароль.",
          "Log out when you finish. — Выходи из аккаунта, когда закончишь.",
          "Tell your parents if a stranger sends you a message. — Расскажи родителям, если незнакомец прислал сообщение.",
        ]),
        quiz(
          [
            q("Выбери правильный совет о пароле.", ["You shouldn't share your password.", "You should share your password.", "You must share your password.", "You shouldn't to share your password."], 0, "Не делись паролем — совет-отрицание: You shouldn't share your password."),
            q("Что означает «You mustn't send photos to strangers»?", ["Ты не обязан отправлять фото незнакомцам.", "Тебе нельзя отправлять фото незнакомцам.", "Ты должен отправлять фото незнакомцам.", "Ты можешь отправлять фото незнакомцам."], 1, "mustn't — строгий запрет: нельзя."),
            q("Выбери правильное предложение о правилах интернета.", ["You must to log out after the lesson.", "You must log out after the lesson.", "You mustn't log out after the lesson.", "You should to log out after the lesson."], 1, "После must и should — глагол без to; по смыслу нужно must log out."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Соедини правило и его смысл",
          "check",
          "~2 мин",
          "Соедини английское правило с русским значением:\n1. You should log out.            a) Нельзя делиться паролем.\n2. You mustn't share your password.   b) Тебе следует выходить из аккаунта.\n3. You shouldn't click on strange links.  c) Не обязательно отвечать на сообщение.\n4. You don't have to answer the message.  d) Тебе не следует кликать по странным ссылкам.",
          { answer: "1 — b\n2 — a\n3 — d\n4 — c" },
        ),
        task(
          "write-1",
          "Напиши правила для младшего брата или сестры",
          "write",
          "~3 мин",
          "Напиши 4 правила безопасного интернета для младшего брата или сестры. Используй should, shouldn't, must и mustn't.",
          { answer: "Образец: You should use a strong password. You shouldn't tell anyone your password. You mustn't send photos to strangers. You should log out after the lesson." },
        ),
        task(
          "speak-1",
          "Дай три совета другу",
          "speak",
          "~2 мин",
          "Проговори вслух три совета о безопасности в интернете. Повтори образцы за диктором, затем скажи свои советы.",
          { audio: ["You should use a strong password.", "You mustn't send photos to strangers.", "You should log out after the lesson."] },
        ),
      ],
    },
    {
      itemId: "a2-technology-07",
      title: "Описываю любимое устройство",
      summary: "Составляем рассказ о любимом гаджете: что это, какое оно, зачем нужно и почему нравится — 5–6 предложений.",
      blocks: [
        p(
          "Описать любимое устройство — значит ответить на четыре вопроса: что это, какое оно, что ты с ним делаешь и почему оно тебе нравится. В каждом предложении должен быть глагол: is, has got, use, helps, like.",
        ),
        table(
          ["Фраза", "Пример"],
          [
            { cells: ["I've got + устройство", "I've got a tablet."], audio: ["I've got a tablet."] },
            { cells: ["It is + прилагательное", "It is small, light and fast."], audio: ["It is small, light and fast."] },
            { cells: ["I use it to + глагол", "I use it to read books and draw."], audio: ["I use it to read books and draw."] },
            { cells: ["I use it for + существительное / -ing", "I use it for lessons and games."], audio: ["I use it for lessons and games."] },
            { cells: ["It helps me + глагол", "It helps me learn English."], audio: ["It helps me learn English."] },
            { cells: ["I like it because…", "I like it because it is easy to carry."], audio: ["I like it because it is easy to carry."] },
          ],
        ),
        note(
          "Сравни две конструкции: I use it to read (to + глагол) и I use it for reading / for lessons (for + существительное или -ing). Нельзя сказать «I use it for read». Не забудь артикль: I've got a tablet (не I've got tablet).",
        ),
        list([
          "My favourite device is my smartphone. — Моё любимое устройство — смартфон.",
          "It is black and not very big. — Он чёрный и не очень большой.",
          "I use it to text my friends and listen to music. — Я использую его, чтобы писать друзьям и слушать музыку.",
          "It helps me with my homework. — Он помогает мне с домашней работой.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о том, зачем нужно устройство.", ["I use my laptop for write stories.", "I use my laptop to write stories.", "I use my laptop write stories.", "I use my laptop to writing stories."], 1, "Цель: use something to + глагол."),
            q("Закончи описание планшета: I've got a tablet. ___", ["It are small and light.", "It is small and light.", "It small and light.", "It has small and light."], 1, "It is + прилагательное."),
            q("Какое предложение правильно объясняет, почему тебе нравится смартфон?", ["I like it because it helps me learn English.", "I like it because it help me learn English.", "I like it because helps me learn English.", "I like it because is helps me learn English."], 0, "It helps me… — он помогает мне…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши любимое устройство",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о любимом устройстве по плану из урока. Проверь: есть ли в каждом предложении глагол и правильно ли построены фразы I use it to… и I use it for…?",
          { answer: "Образец: I've got a smartphone. It is small and black. I use it to text my friends and watch videos. I also use it for my English lessons. It helps me find information quickly. I like it because it is always with me." },
        ),
        task(
          "speak-1",
          "Расскажи о любимом устройстве вслух",
          "speak",
          "~2 мин",
          "Проговори свой рассказ из задания write-1 вслух 2 раза. Ориентируйся на образец и повтори его за диктором.",
          { audio: ["I've got a tablet.", "It is small and light.", "I use it to read books and draw.", "I like it because it is easy to carry."] },
        ),
        task(
          "listen-1",
          "Послушай и назови устройство",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Назови устройство для каждого: a smartwatch, a laptop или headphones?",
          { audio: ["It is small. I wear it on my arm. It shows the time and my messages.", "It is big. I put it on my desk. It has a keyboard and a screen. I do my homework on it.", "I put them on my ears. I listen to music with them."], answer: "1. a smartwatch\n2. a laptop\n3. headphones" },
        ),
      ],
    },
    {
      itemId: "a2-technology-08",
      title: "Плюсы и минусы технологий",
      summary: "Называем достоинства и недостатки интернета и гаджетов: The internet is useful, but it can be dangerous. I spend too much time online.",
      blocks: [
        p(
          "У технологий есть две стороны. В интернете можно быстро найти информацию и поговорить с друзьями — это плюсы. Но можно потратить слишком много времени или получить плохое сообщение — это минусы. Чтобы назвать и плюс, и минус, используем but.",
        ),
        table(
          ["Плюсы (+) — advantages", "Минусы (−) — disadvantages"],
          [
            { cells: ["The internet is useful.", "It can be dangerous."], audio: ["The internet is useful.", "It can be dangerous."] },
            { cells: ["I can find information quickly.", "I spend too much time online."], audio: ["I can find information quickly.", "I spend too much time online."] },
            { cells: ["I text my friends for free.", "My eyes hurt after long videos."], audio: ["I text my friends for free."] },
            { cells: ["Online lessons are fun.", "The wifi is sometimes slow."], audio: ["Online lessons are fun.", "The wifi is sometimes slow."] },
          ],
        ),
        note(
          "Конструкция can + глагол говорит о возможности: The internet can be dangerous. «Слишком много» — это too much + неисчисляемое (too much time, too much noise) и too many + исчисляемое во множественном числе (too many messages, too many videos). Союз but соединяет две части: The internet is useful, but it can be dangerous.",
        ),
        list([
          "On the one hand, a smartphone is useful. On the other hand, it is expensive. — С одной стороны, смартфон полезен. С другой стороны, он дорогой.",
          "However, some games are not good for children. — Однако некоторые игры не полезны детям.",
          "Also, I can call my grandparents every day. — Кроме того, я могу звонить бабушке и дедушке каждый день.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение с плюсом и минусом технологий.", ["The internet is useful, but it can be dangerous.", "The internet is useful, but it can dangerous.", "The internet useful, but it is can dangerous.", "The internet is useful, so it can be dangerous."], 0, "can be dangerous — может быть опасным; but — но."),
            q("В каком предложении правильно сказано «слишком много сообщений»?", ["too much messages", "too many messages", "too much of messages", "many too messages"], 1, "messages — исчисляемое во множественном числе → too many."),
            q("Какое предложение называет МИНУС технологий?", ["I can find information quickly.", "I spend too much time online.", "I text my friends for free.", "Online lessons are fun."], 1, "Проводить слишком много времени в сети — это минус."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Плюс или минус?",
          "check",
          "~2 мин",
          "Прочитай предложения и напиши + (плюс) или − (минус) для каждого:\n1. I can call my grandma for free.\n2. I spend too much time on my phone.\n3. The internet helps me with my homework.\n4. Sometimes strangers send bad messages.",
          { answer: "1. +\n2. −\n3. +\n4. −" },
        ),
        task(
          "speak-1",
          "Один плюс и один минус",
          "speak",
          "~2 мин",
          "Назови вслух один плюс и один минус смартфона, соединив их союзом but. Ориентируйся на образец.",
          { audio: ["A smartphone is useful, but it can be expensive.", "I can text my friends, but I spend too much time online."] },
        ),
        task(
          "write-1",
          "Плюсы и минусы интернета",
          "write",
          "~4 мин",
          "Напиши 4 предложения об интернете: два плюса и два минуса. Используй but и too much / too many.",
          { answer: "Образец: The internet is useful. I can find information quickly. However, I spend too much time online. Sometimes I get too many messages and I can't answer them all." },
        ),
      ],
    },
    {
      itemId: "a2-technology-09",
      title: "Пишу сообщение: как я использую телефон",
      summary: "Собираем всё вместе и пишем короткое сообщение из 4–5 предложений о том, как мы используем телефон или компьютер.",
      blocks: [
        p(
          "Короткое сообщение о том, как ты используешь телефон или компьютер, — это 4–5 предложений по плану. Сначала назови устройство, потом скажи, что ты делаешь с ним каждый день, сколько времени проводишь онлайн и какое правило соблюдаешь.",
        ),
        list(
          [
            "1) Устройство: I've got a… / I use my…",
            "2) Когда и что делаю: Every day I… / After school I…",
            "3) Любимое занятие: I often… / My favourite app is…",
            "4) Сколько времени: I spend about…",
            "5) Правило: I never… / I always…",
          ],
          true,
        ),
        table(
          ["Пункт плана", "Полезные фразы"],
          [
            { cells: ["Когда", "every day, after school, in the evening, at the weekend"], audio: ["every day", "after school"] },
            { cells: ["Что делаю", "text my friends, watch videos, listen to music, search for information, do my homework"], audio: ["text my friends", "watch videos", "search for information"] },
            { cells: ["Сколько", "for an hour, about two hours, half an hour"], audio: ["for an hour", "about two hours"] },
            { cells: ["Правило", "I never send photos to strangers. I always log out."], audio: ["I never send photos to strangers.", "I always log out."] },
          ],
        ),
        note(
          "В письменной речи важны маленькие слова: every day пишется раздельно (everyday — «повседневный»), on my phone (не in my phone), for an hour, at the weekend. Каждое предложение начинается с заглавной буквы и заканчивается точкой.",
        ),
        quiz(
          [
            q("Выбери правильное написание «каждый день».", ["everyday", "every day", "every-day", "every days"], 1, "«Каждый день» пишется раздельно: every day."),
            q("Выбери правильное предложение для сообщения о телефоне.", ["I use my phone every day. I text my friends and listen to music.", "I use my phone every day. I text my friends and listen music.", "I use my phone every day. I texting my friends and listen to music.", "I use my phone every day. I text my friends and listening to music."], 0, "I text… and listen to music — оба глагола в начальной форме после I."),
            q("Выбери правильное предложение о времени в сети.", ["I spend about two hours online every day.", "I spend about two hours on online every day.", "I spend about two hours online every days.", "I spending about two hours online every day."], 0, "spend + время + online; every day — раздельно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение «Как я использую телефон»",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений по плану из урока: устройство, что делаешь каждый день, любимое занятие, сколько времени, правило безопасности.",
          { answer: "Образец: I've got a smartphone. Every day after school I text my friends and listen to music. I often search for information for my homework. I spend about two hours on my phone every day. I never send photos to strangers and I always log out." },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки в сообщении",
          "check",
          "~3 мин",
          "В сообщении две ошибки. Найди и исправь их:\nI have got a tablet. Every day I use it for read books and watch videos. I spend two hour online. I never send photos to strangers. I always log out.",
          { answer: "1. I use it to read books (или I use it for reading books).\n2. I spend two hours online." },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перечитай сообщение вслух и расскажи его по памяти, не подглядывая. Через 3 дня напиши новое сообщение о компьютере по тому же плану.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
