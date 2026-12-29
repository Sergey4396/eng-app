// Урок B1.2 · Тема «Present Perfect Continuous: for, since, how long» (life-experience).
// Раздел на каждый пункт чек-листа: теория, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const LIFE_EXPERIENCE_LESSON: CourseLesson = {
  slug: "life-experience",
  title: "Present Perfect Continuous: for, since, how long",
  subtitle:
    "Говорим об опыте, целях и достижениях: различаем Present Perfect и Present Perfect Continuous, правильно используем for и since, have been to / have gone to / have been in и рассказываем о своих успехах.",
  sections: [
    {
      itemId: "b1b-life-experience-01",
      title: "Present Perfect и Present Perfect Continuous: в чём разница",
      summary: "Учимся различать Present Perfect (результат) и Present Perfect Continuous (процесс и длительность).",
      blocks: [
        p(
          "Оба времени связывают прошлое с настоящим, но показывают его по-разному. Present Perfect (have / has + V3) сообщает результат: действие завершено, и важен его итог. Present Perfect Continuous (have / has been + V-ing) описывает процесс: как долго длилось действие или почему мы видим результат сейчас.",
        ),
        table(
          ["Present Perfect (результат)", "Present Perfect Continuous (процесс)"],
          [
            { cells: ["I have written three letters. — Я написал три письма (они готовы).", "I have been writing letters all morning. — Я всё утро пишу письма (важен процесс)."] },
            { cells: ["She has painted the wall. — Она покрасила стену (стена готова).", "She has been painting the wall. — Она красит стену (процесс, может быть, ещё не закончила)."] },
            { cells: ["I have read this book. — Я прочитал эту книгу.", "I have been reading this book. — Я читаю эту книгу (ещё не дочитал)."] },
            { cells: ["He has washed the car. — Он помыл машину.", "He has been washing the car. — Он мыл машину (поясняет, почему он мокрый)."] },
            { cells: ["They have built a new school. — Они построили новую школу.", "They have been building a new school since March. — Они строят новую школу с марта."] },
          ],
        ),
        note(
          "Подсказки для выбора: если есть число или количество (three letters, twice, a lot of), обычно нужен Present Perfect. Если есть how long, all day, all morning, since morning, for two hours — Present Perfect Continuous. Глаголы состояния (know, like, be, have, believe) в Continuous не используем: I have known him for years. (не have been knowing).",
        ),
        list([
          "I have finished my homework, so I can go out now. — Я закончил домашнее задание, поэтому могу пойти гулять.",
          "I have been doing my homework for two hours. — Я делаю домашнее задание уже два часа.",
          "She has visited five countries. — Она посетила пять стран.",
          "She has been travelling around Europe for a month. — Она путешествует по Европе уже месяц.",
          "He has never tried skating. — Он никогда не пробовал кататься на коньках.",
        ]),
        quiz(
          [
            q("I ___ three letters this morning, so I can send them now.", ["have written", "have been writing", "wrote", "was writing"], 0, "Важен результат и количество (three letters): Present Perfect — have written."),
            q("My eyes are tired because I ___ at the screen all day.", ["have looked", "have been looking", "looked", "was looking"], 1, "Важен процесс и длительность (all day): have been looking."),
            q("She ___ three cups of coffee today.", ["has been drinking", "has drunk", "is drinking", "drank"], 1, "Количество (three cups) и результат → Present Perfect: has drunk."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери нужное время",
          "write",
          "~3 мин",
          "Раскрой скобки, выбрав Present Perfect или Present Perfect Continuous:\n1. I ___ (read) this book for a week.\n2. She ___ (finish) her project, so she is free now.\n3. They ___ (play) football since morning.\n4. He ___ (visit) ten countries.\n5. We ___ (wait) for you for half an hour!",
          { answer: "1. have been reading\n2. has finished\n3. have been playing\n4. has visited\n5. have been waiting" },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I have been knowing him for five years.\n2. She has been writing three emails this morning.\n3. We have waited for the bus for twenty minutes and it is still not here.\n4. He has painted the wall all day and his hands are still dirty.",
          { answer: "1. I have known him for five years.\n2. She has written three emails this morning.\n3. We have been waiting for the bus for twenty minutes…\n4. He has been painting the wall all day…" },
        ),
        task(
          "speak-1",
          "Результат или процесс?",
          "speak",
          "~2 мин",
          "Скажи вслух по одному предложению в Present Perfect и Present Perfect Continuous про каждое: письмо, книга, спорт. Объясни, чем они отличаются по смыслу.",
          { audio: ["I have written a letter. I have been writing a letter for an hour.", "I have read this book. I have been reading this book since Monday.", "I have played tennis. I have been playing tennis all morning."] },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-02",
      title: "Present Perfect Continuous: действие началось в прошлом и продолжается сейчас",
      summary: "Строим Present Perfect Continuous (have/has been + V-ing) для действий, которые начались в прошлом и всё ещё продолжаются.",
      blocks: [
        p(
          "Present Perfect Continuous образуется с помощью have / has been + V-ing. Он нужен, когда действие началось в прошлом и продолжается сейчас или только что закончилось, а результат виден в настоящем. She has been learning English for six years. — Она начала учить английский шесть лет назад и учит до сих пор.",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "have / has been + V-ing", "They have been building a new school since March."], audio: ["They have been building a new school since March."] },
            { cells: ["–", "haven't / hasn't been + V-ing", "I haven't been sleeping well this week."], audio: ["I haven't been sleeping well this week."] },
            { cells: ["?", "Have / Has + подлежащее + been + V-ing?", "Have you been waiting for a long time?"], audio: ["Have you been waiting for a long time?"] },
            { cells: ["Краткий ответ", "Yes, I have. / No, I haven't.", "— Has it been raining? — Yes, it has."], audio: ["Has it been raining?", "Yes, it has."] },
            { cells: ["Вопрос how long", "How long + have / has + … been + V-ing?", "How long have you been living here?"], audio: ["How long have you been living here?"] },
          ],
        ),
        note(
          "Обрати внимание: в написании после have / has всегда стоит been, а смысловой глагол получает -ing: She has been learn… — неверно, She has been learning… Глаголы состояния (know, be, like, believe, have) в этой форме не используем: I have known her since school. (не have been knowing).",
        ),
        list([
          "She has been learning English for six years. — Она учит английский уже шесть лет.",
          "They have been building a new school since March. — Они строят новую школу с марта.",
          "It has been raining since morning. — Дождь идёт с самого утра.",
          "I have been waiting for you for half an hour. — Я жду тебя уже полчаса.",
          "How long have you been living in this city? — Как давно ты живёшь в этом городе?",
        ]),
        quiz(
          [
            q("She ___ English for six years and she still loves it.", ["has been learning", "is learning", "was learning", "learned"], 0, "Действие началось в прошлом и продолжается сейчас (for six years) → has been learning."),
            q("It ___ since morning. I'm so tired of this weather!", ["has rained", "has been raining", "rains", "is going to rain"], 1, "Дождь идёт с утра и до сих пор: has been raining."),
            q("How long ___ for me?", ["have you been waiting", "have you waited", "are you waiting", "did you wait"], 0, "Вопрос о длительности действия до настоящего момента → How long have you been waiting…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь предложения из слов",
          "write",
          "~3 мин",
          "Составь предложения в Present Perfect Continuous:\n1. she / learn / English / for six years\n2. they / build / a new school / since March\n3. it / rain / since morning\n4. how long / you / wait / for the bus?\n5. I / not / sleep / well / this week",
          { answer: "1. She has been learning English for six years.\n2. They have been building a new school since March.\n3. It has been raining since morning.\n4. How long have you been waiting for the bus?\n5. I haven't been sleeping well this week." },
        ),
        task(
          "speak-1",
          "Что ты делаешь уже давно?",
          "speak",
          "~2 мин",
          "Расскажи вслух о четырёх занятиях, которые начались в прошлом и продолжаются до сих пор: хобби, учёба, спорт, дружба. Используй for или since.",
          { audio: ["I have been learning English for five years.", "I have been playing football since I was eight.", "I have been going to the gym for three months.", "I have been living in this city since 2020."] },
        ),
        task(
          "listen-1",
          "Сколько времени?",
          "listen",
          "~2 мин",
          "Послушай предложения и ответь по-русски, сколько времени длится каждое действие.",
          { audio: ["She has been learning English for six years.", "They have been building a new school since March.", "I have been waiting for you for half an hour.", "He has been reading that book since Monday."], answer: "1. шесть лет\n2. с марта\n3. полчаса\n4. с понедельника" },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-03",
      title: "Длительность с for и since: вопрос how long",
      summary: "Учимся спрашивать и отвечать на вопрос how long с помощью for и since.",
      blocks: [
        p(
          "Чтобы узнать, как долго длится действие, задаём вопрос How long…? В ответе используем Present Perfect Continuous и одно из двух слов: for или since. For отвечает на вопрос «сколько времени?» (период), since — на вопрос «с какого момента?» (точка отсчёта).",
        ),
        table(
          ["Вопрос", "Ответ с for (период)", "Ответ с since (точка отсчёта)"],
          [
            { cells: ["How long have you been playing the guitar?", "For three years.", "Since 2023."], audio: ["How long have you been playing the guitar?", "For three years.", "Since 2023."] },
            { cells: ["How long has she been working here?", "For a month.", "Since she finished university."], audio: ["How long has she been working here?", "For a month.", "Since she finished university."] },
            { cells: ["How long have they been waiting?", "For twenty minutes.", "Since eight o'clock."], audio: ["How long have they been waiting?", "For twenty minutes."] },
            { cells: ["How long has it been raining?", "For two hours.", "Since morning."], audio: ["How long has it been raining?", "For two hours."] },
            { cells: ["How long have you known him?", "For ages.", "Since we were at school."], audio: ["How long have you known him?", "For ages."] },
          ],
        ),
        note(
          "Запомни модели: for + два часа / три года / ages (период); since + понедельник / 2023 / утро / I was ten (точка). После since можно ставить целое предложение: since I was ten, since we met. Глагол в этом придаточном — в Past Simple, даже если речь о настоящем: We have been friends since we were at school.",
        ),
        list([
          "— How long have you been learning English? — For five years. / Since I was ten.",
          "— How long has your brother had his dog? — For two years. / Since last spring.",
          "— How long have you been standing here? — For half an hour.",
          "— How long has she been living in London? — Since 2021.",
          "— How long have you known each other? — Since we were five.",
        ]),
        quiz(
          [
            q("I have been learning to play the piano ___ two years.", ["since", "for", "from", "during"], 1, "Two years — период времени, поэтому for two years."),
            q("She has been working at this school ___ 2021.", ["for", "since", "from", "in"], 1, "2021 — точка отсчёта, поэтому since 2021."),
            q("How long ___ this book?", ["have you been reading", "do you read", "did you read", "are you reading"], 0, "Вопрос о длительности действия до настоящего момента → How long have you been reading…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Ответь на вопросы",
          "write",
          "~2 мин",
          "Ответь на вопросы, используя слова в скобках. Образец: How long have you been learning English? (three years) → For three years.\n1. How long have you been living here? (2020)\n2. How long has she been working here? (a month)\n3. How long have they been waiting? (twenty minutes)\n4. How long has it been raining? (morning)\n5. How long have you known him? (I was five)",
          { answer: "1. Since 2020.\n2. For a month.\n3. For twenty minutes.\n4. Since morning.\n5. Since I was five." },
        ),
        task(
          "speak-1",
          "Расспроси друга",
          "speak",
          "~2 мин",
          "Задай вслух вопросы How long…? о пяти занятиях друга: английский, спорт, музыка, город, дружба. Ответь и за друга, используя for или since.",
          { audio: ["How long have you been learning English?", "How long have you been playing any sport?", "How long have you been living in this city?", "How long have you known your best friend?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки с for и since",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I have been waiting here since twenty minutes.\n2. She has been learning English for 2022.\n3. We have been friends for we were five.\n4. How long do you live here?",
          { answer: "1. I have been waiting here for twenty minutes.\n2. She has been learning English since 2022.\n3. We have been friends since we were five.\n4. How long have you been living here?" },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-04",
      title: "for — период, since — точка отсчёта",
      summary: "Тренируем выбор между for (период времени) и since (точка отсчёта) в Present Perfect и Present Perfect Continuous.",
      blocks: [
        p(
          "Слова for и since легко перепутать, потому что по-русски оба часто переводятся как «уже» или «с». Смотри на смысл того, что стоит после них. For + отрезок времени (два часа, неделя, много лет). Since + момент, когда всё началось (понедельник, прошлое лето, десять лет, когда мне было десять).",
        ),
        table(
          ["for + период", "since + точка отсчёта"],
          [
            { cells: ["for two hours, for a week, for a month", "since 8 o'clock, since Monday, since last summer"] },
            { cells: ["for a long time, for ages, for years", "since morning, since Tuesday, since 2023"] },
            { cells: ["for three years", "since I was ten, since we met, since she moved here"] },
            { cells: ["I have been waiting for half an hour.", "I have been waiting since half past eight."], audio: ["I have been waiting for half an hour.", "I have been waiting since half past eight."] },
            { cells: ["He has lived here for ten years.", "He has lived here since 2014."], audio: ["He has lived here for ten years.", "He has lived here since 2014."] },
            { cells: ["We haven't seen each other for ages.", "We haven't seen each other since last summer."], audio: ["We haven't seen each other for ages."] },
          ],
        ),
        note(
          "Типичные ошибки: since two hours → for two hours; for 2020 → since 2020; since two hours ago → for two hours. Не путай for и during: during + событие или период, о котором говорим в целом (during the lesson, during the holidays), а for — сколько времени длится действие (for two hours).",
        ),
        list([
          "I have lived in this city for ten years. — Я живу в этом городе десять лет.",
          "I have lived in this city since 2014. — Я живу в этом городе с 2014 года.",
          "She has been ill for a week. — Она болеет уже неделю.",
          "She has been ill since Monday. — Она болеет с понедельника.",
          "We have known each other for ages. — Мы знакомы целую вечность.",
        ]),
        quiz(
          [
            q("We have been waiting for the bus ___ twenty minutes.", ["since", "for", "from", "during"], 1, "Twenty minutes — период, поэтому for twenty minutes."),
            q("He has known his best friend ___ they were five.", ["for", "since", "from", "during"], 1, "Since + придаточное предложение (since they were five): с тех пор как им было по пять."),
            q("Какое предложение грамматически верно?", ["I have lived here since ten years.", "I have lived here for ten years.", "I am living here for ten years.", "I live here since ten years."], 1, "For + период (ten years) и Present Perfect (have lived), потому что действие продолжается до сих пор."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "for или since?",
          "write",
          "~2 мин",
          "Вставь for или since:\n1. I have been learning English ___ five years.\n2. She has been waiting ___ nine o'clock.\n3. We have been friends ___ we were at school.\n4. They have lived in the country ___ a long time.\n5. He has been ill ___ Tuesday.\n6. I haven't seen her ___ ages.",
          { answer: "1. for\n2. since\n3. since\n4. for\n5. since\n6. for" },
        ),
        task(
          "check-1",
          "Найди ошибки с for, since и during",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She has been learning English since three years.\n2. I have lived here for 2019.\n3. During I was a child, I lived in a village.\n4. He has been waiting since an hour.",
          { answer: "1. She has been learning English for three years.\n2. I have lived here since 2019.\n3. When I was a child, I lived in a village.\n4. He has been waiting for an hour." },
        ),
        task(
          "speak-1",
          "Четыре факта о себе",
          "speak",
          "~2 мин",
          "Расскажи вслух четыре факта о себе: два с for и два с since. Используй Present Perfect или Present Perfect Continuous.",
          { audio: ["I have lived in this city for ten years.", "I have known my best friend since we were five.", "I have been learning English for five years.", "I have been studying at this school since 2022."] },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-05",
      title: "Present Perfect Continuous: объясняем результат в настоящем",
      summary: "Учимся объяснять видимый результат в настоящем с помощью because + Present Perfect Continuous.",
      blocks: [
        p(
          "Если мы видим результат сейчас, а хотим объяснить его причину, используем Present Perfect Continuous. Логика такая: результат в настоящем (Present Simple или be) + because + have / has been + V-ing. My eyes are red because I have been reading all night. — Глаза красные сейчас, потому что я читал всю ночь.",
        ),
        table(
          ["Результат сейчас", "Причина: have / has been + V-ing"],
          [
            { cells: ["He is out of breath.", "He has been running for the bus."], audio: ["He is out of breath.", "He has been running for the bus."] },
            { cells: ["Her hands are dirty.", "She has been working in the garden."], audio: ["Her hands are dirty.", "She has been working in the garden."] },
            { cells: ["The kitchen smells great.", "Mum has been baking a cake."], audio: ["The kitchen smells great.", "Mum has been baking a cake."] },
            { cells: ["I am cold.", "I have been standing outside for half an hour."], audio: ["I am cold.", "I have been standing outside for half an hour."] },
            { cells: ["The ground is wet.", "It has been raining."], audio: ["The ground is wet.", "It has been raining."] },
          ],
        ),
        note(
          "Сравни Present Perfect и Present Perfect Continuous для результата: I have painted the wall. — стена покрашена, работа закончена; I have been painting the wall. — я красил стену, и сейчас видны следы этой работы (руки в краске, может, ещё не закончил). Если действие завершено и нам важен только результат, выбираем Present Perfect.",
        ),
        list([
          "My eyes are red because I have been reading all night. — У меня красные глаза, потому что я читал всю ночь.",
          "She is tired because she has been working all day. — Она устала, потому что работала весь день.",
          "Why are your clothes wet? — I have been walking in the rain. — Почему твоя одежда мокрая? — Я гулял под дождём.",
          "They are late because they have been waiting for a taxi for half an hour. — Они опаздывают, потому что полчаса ждали такси.",
          "I have been cooking since morning, that's why the kitchen is so hot. — Я готовлю с утра, поэтому на кухне так жарко.",
        ]),
        quiz(
          [
            q("Your eyes are red. ___ you ___ all night?", ["Have / been reading", "Did / read", "Have / read", "Were / reading"], 0, "Результат сейчас (eyes are red) + причина-процесс → Have you been reading all night?"),
            q("The ground is wet. It ___.", ["has been raining", "rains every day", "hasn't rained", "is going to rain"], 0, "Земля мокрая сейчас, потому что дождь шёл → has been raining."),
            q("She is tired because she ___ for the exam all week.", ["has been studying", "is studying", "was studying", "studies"], 0, "Длительность (all week) и результат сейчас (is tired) → has been studying."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Объясни результат",
          "write",
          "~3 мин",
          "Допиши причину с Present Perfect Continuous:\n1. His hands are dirty. (work in the garage)\n2. I'm so tired. (clean the flat all morning)\n3. The kitchen smells delicious. (Mum / bake a cake)\n4. She has no voice. (sing at a concert)\n5. The pavement is wet. (it / rain)",
          { answer: "1. He has been working in the garage.\n2. I have been cleaning the flat all morning.\n3. Mum has been baking a cake.\n4. She has been singing at a concert.\n5. It has been raining." },
        ),
        task(
          "speak-1",
          "Что случилось?",
          "speak",
          "~2 мин",
          "Посмотри вокруг (или вспомни ситуации) и объясни вслух три результата в настоящем. Используй because + have / has been + V-ing.",
          { audio: ["I am tired because I have been studying all day.", "The kitchen smells great because my mum has been cooking.", "My friend is late because he has been waiting for the bus."] },
        ),
        task(
          "listen-1",
          "Почему?",
          "listen",
          "~2 мин",
          "Послушай причину и напиши результат, который ты видишь сейчас. Например: I have been running. → He is out of breath.",
          { audio: ["I have been running for the bus.", "She has been working in the garden.", "I have been reading all night.", "They have been playing football in the rain."], answer: "1. He is out of breath.\n2. Her hands are dirty.\n3. My eyes are red.\n4. Their clothes are wet." },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-06",
      title: "have been to, have gone to, have been in",
      summary: "Различаем три похожие конструкции: have been to (был и вернулся), have gone to (уехал и ещё там) и have been in (находится там какое-то время).",
      blocks: [
        p(
          "Эти три фразы звучат похоже, но значат разное. Have been to — «бывал, съездил и вернулся», это опыт. Have gone to — «уехал и сейчас его здесь нет». Have been in — «находится в каком-то месте уже какое-то время».",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["have / has been to", "был и вернулся; опыт посещения", "I have been to Paris twice."], audio: ["I have been to Paris twice."] },
            { cells: ["have / has gone to", "уехал и ещё там (его нет здесь)", "She has gone to Paris."], audio: ["She has gone to Paris."] },
            { cells: ["have / has been in", "находиться в месте какое-то время", "I have been in Paris for a week."], audio: ["I have been in Paris for a week."] },
            { cells: ["have / has been to", "сходил куда-то и вернулся", "He has been to the shop."], audio: ["He has been to the shop."] },
            { cells: ["have / has gone to", "ушёл и ещё не вернулся", "He has gone to the shop."], audio: ["He has gone to the shop."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) She has gone to Paris twice. — если она вернулась, нужно has been to Paris twice. 2) I have been to Moscow for five years. — если ты живёшь там, нужно have been in Moscow for five years. 3) — Where is Tom? — He has been to the bank. — если он ещё там, нужно He has gone to the bank.",
        ),
        list([
          "I have been to London twice. — Я дважды бывал в Лондоне.",
          "She has gone to London. — Она уехала в Лондон (сейчас её здесь нет).",
          "I have been in London for a week. — Я нахожусь в Лондоне уже неделю.",
          "— Where is Dad? — He has gone to the supermarket. — — Где папа? — Он ушёл в супермаркет.",
          "— Have you been to the new café? — Yes, I have. — — Ты уже был в новом кафе? — Да.",
        ]),
        quiz(
          [
            q("I ___ to Paris twice, and I loved it both times.", ["have gone", "have been", "have been in", "went"], 1, "Был и вернулся, важен опыт посещения → have been to Paris twice."),
            q("— Where is Anna? — She ___ to the bank.", ["has been", "has gone", "has been in", "goes"], 1, "Анны сейчас нет здесь, она ушла в банк → has gone to the bank."),
            q("My aunt ___ in Canada for ten years.", ["has gone", "has been in", "has been to", "went"], 1, "Она находится в Канаде уже десять лет → has been in Canada for ten years."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "been to, gone to или been in?",
          "write",
          "~3 мин",
          "Вставь been to, gone to или been in:\n1. — Where is Mum? — She ___ the shop.\n2. I ___ Turkey twice. It's a wonderful country.\n3. My cousin ___ Berlin since September.\n4. — Have you ever ___ the new park? — Yes, I have.\n5. They ___ Italy for two weeks. They are coming back tomorrow.",
          { answer: "1. has gone to\n2. have been to\n3. has been in\n4. been to\n5. have been in" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She has gone to Paris three times.\n2. I have been to Moscow for five years.\n3. — Where is Tom? — He has been to the bank.\n4. We has been in London since Monday.",
          { answer: "1. She has been to Paris three times.\n2. I have been in Moscow for five years.\n3. — Where is Tom? — He has gone to the bank.\n4. We have been in London since Monday." },
        ),
        task(
          "speak-1",
          "Мои путешествия",
          "speak",
          "~2 мин",
          "Расскажи вслух, в каких городах и странах ты бывал(а) (have been to), где сейчас находятся твои знакомые (has gone to) и где ты находишься сейчас (have been in).",
          { audio: ["I have been to Turkey twice.", "My friend has gone to Italy for a week.", "I have been in this city for ten years.", "My parents have gone to the countryside."] },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-07",
      title: "Жизненные этапы и достижения: слова и выражения",
      summary: "Осваиваем лексику о жизненных этапах и достижениях: graduate from, get a degree, pass a driving test, win a prize, achieve a goal.",
      blocks: [
        p(
          "Чтобы рассказывать о жизненном опыте, нужны готовые сочетания слов. В английском слова часто «дружат» с определёнными глаголами: graduate from university, get a degree in something, pass an exam, win a prize, achieve a goal. Эти сочетания лучше учить целиком.",
        ),
        table(
          ["Выражение", "Перевод", "Пример"],
          [
            { cells: ["to graduate from university", "окончить университет", "She graduated from university in 2022."], audio: ["She graduated from university in 2022."] },
            { cells: ["to get a degree", "получить диплом", "He got a degree in law."], audio: ["He got a degree in law."] },
            { cells: ["to pass a driving test", "сдать экзамен по вождению", "I passed my driving test at the second attempt."], audio: ["I passed my driving test at the second attempt."] },
            { cells: ["to fail an exam", "провалить экзамен", "Don't worry if you fail an exam — you can retake it."], audio: ["Don't worry if you fail an exam — you can retake it."] },
            { cells: ["to win a prize", "выиграть приз", "Our team won first prize in the competition."], audio: ["Our team won first prize in the competition."] },
            { cells: ["to achieve a goal", "достичь цели", "She worked hard and achieved her goal."], audio: ["She worked hard and achieved her goal."] },
            { cells: ["to set a goal", "поставить цель", "I set myself a goal to run five kilometres."], audio: ["I set myself a goal to run five kilometres."] },
            { cells: ["to take up a hobby", "начать заниматься хобби", "He took up photography last year."], audio: ["He took up photography last year."] },
            { cells: ["to sign up for a course", "записаться на курс", "I signed up for a swimming course."], audio: ["I signed up for a swimming course."] },
            { cells: ["to gain experience", "получить опыт", "I want to gain experience before I apply for a job."], audio: ["I want to gain experience before I apply for a job."] },
          ],
        ),
        note(
          "Обрати внимание на предлоги и глаголы: graduate from university (не graduate university), pass an exam (сдать) ≠ take an exam (сдавать, держать экзамен), fail an exam (провалить), win a prize / a competition, make progress (не do progress), a degree in something (не of something). Goal — исчисляемое: set a goal, achieve a goal, reach a goal.",
        ),
        list([
          "take an exam → pass / fail an exam → retake an exam",
          "set a goal → work hard → achieve / reach a goal",
          "take up a hobby → join a club → gain experience",
          "graduate from school → enter university → get a degree",
          "sign up for a course → make progress → win a prize",
        ]),
        quiz(
          [
            q("She ___ university in 2022 with a degree in biology.", ["graduated from", "graduated", "passed", "signed up"], 0, "Окончить университет — graduate from university. Предлог from обязателен."),
            q("He ___ his driving test at the second attempt.", ["passed", "won", "graduated", "achieved"], 0, "Экзамен сдают — pass a test. Win — выигрывают приз или соревнование."),
            q("I want to ___ experience in a hotel before I apply for a job.", ["do", "gain", "win", "take"], 1, "Получить опыт — gain experience."),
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
          "Соедини глаголы и существительные:\n1. graduate → a) a prize\n2. pass → b) a goal\n3. win → c) from university\n4. achieve → d) experience\n5. gain → e) a driving test\n6. take up → f) a hobby",
          { answer: "1. graduate from university\n2. pass a driving test\n3. win a prize\n4. achieve a goal\n5. gain experience\n6. take up a hobby" },
        ),
        task(
          "listen-1",
          "Достижение или нет?",
          "listen",
          "~2 мин",
          "Послушай предложения и напиши по-русски, о каком достижении идёт речь.",
          { audio: ["She graduated from university and got a degree in biology.", "He passed his driving test at the second attempt.", "Our team won first prize in the competition.", "I set a goal to learn English and I have made a lot of progress."], answer: "1. Окончила университет и получила диплом биолога\n2. Сдал экзамен по вождению\n3. Выиграла первый приз в соревновании\n4. Поставил цель выучить английский и добился прогресса" },
        ),
        task(
          "speak-1",
          "Мои этапы",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх своих жизненных этапах или достижениях, используя выражения из таблицы. Например: I passed my driving test last year.",
          { audio: ["I passed my driving test last year.", "I signed up for an English course in September.", "I took up swimming two years ago and I have made a lot of progress."] },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-08",
      title: "Рассказываю о своих достижениях и опыте",
      summary: "Собираем всё вместе: строим рассказ из 6–7 предложений о своих достижениях и опыте.",
      blocks: [
        p(
          "Хороший рассказ о достижениях отвечает на три вопроса: что ты делаешь уже какое-то время (Present Perfect Continuous), что ты уже успел(а) сделать (Present Perfect) и чего ещё не сделал(а) (отрицание с yet). В конце — цель на будущее и эмоции. Объём — 6–7 предложений.",
        ),
        table(
          ["Предложение рассказа", "Что показывает", "Время"],
          [
            { cells: ["I have been learning to play the piano for two years.", "длительность и процесс", "Present Perfect Continuous"], audio: ["I have been learning to play the piano for two years."] },
            { cells: ["I have already passed my first exam.", "результат, уже", "Present Perfect"], audio: ["I have already passed my first exam."] },
            { cells: ["I have been playing in the school band since last September.", "длительность с since", "Present Perfect Continuous"], audio: ["I have been playing in the school band since last September."] },
            { cells: ["I have taken part in three concerts so far.", "опыт и количество", "Present Perfect"], audio: ["I have taken part in three concerts so far."] },
            { cells: ["I haven't won a prize yet, but I'm working on it.", "то, что ещё не сделано", "Present Perfect + yet"], audio: ["I haven't won a prize yet, but I'm working on it."] },
            { cells: ["My teacher says I have made a lot of progress.", "результат, оценка", "Present Perfect"], audio: ["My teacher says I have made a lot of progress."] },
            { cells: ["That's why I feel proud of myself.", "эмоции и вывод", "Present Simple"], audio: ["That's why I feel proud of myself."] },
          ],
        ),
        note(
          "Слова-маркеры и их место в предложении: already — между have и глаголом или в конце (I have already passed…); yet — в конце отрицаний и вопросов (I haven't won a prize yet.); so far — в конце или начале (I have taken part in three concerts so far.); recently — между have и глаголом или в конце; since / for — после глагола.",
        ),
        list([
          "I'm proud that… — Я горжусь тем, что…",
          "What I'm most proud of is… — Больше всего я горжусь тем, что…",
          "I have managed to… — Мне удалось…",
          "I have finally succeeded in… — Я наконец добился успеха в…",
          "It has always been my dream to… — Я всегда мечтал(а)…",
          "I'm working on it. — Я над этим работаю.",
        ]),
        quiz(
          [
            q("I ___ to play the piano for two years, and I still practise every day.", ["have been learning", "learn", "am learning", "was learning"], 0, "Действие продолжается два года до настоящего момента → have been learning."),
            q("I ___ already ___ my first exam.", ["have / passed", "has / passed", "have / been passing", "did / pass"], 0, "Результат с already → Present Perfect: I have already passed."),
            q("Какое предложение лучше всего подходит для рассказа о недавнем достижении?", ["I have been playing football since I was seven.", "I have already passed my driving test and I feel proud of myself.", "I was playing football when it started to rain.", "I will pass my driving test next year."], 1, "Есть результат (passed) и эмоция сейчас (feel proud) — это настоящее достижение, а не просто опыт или план."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "План рассказа о достижениях",
          "write",
          "~4 мин",
          "Напиши рассказ (6–7 предложений) о своих достижениях и опыте по плану: что ты делаешь уже давно (Present Perfect Continuous + for/since) → что уже сделал(а) (Present Perfect + already) → что ещё не сделал(а) (haven't … yet) → вывод и эмоции.",
          { answer: "Образец: I have been learning to play the piano for two years. I have already passed my first exam. I have been playing in the school band since last September. I have taken part in three concerts so far. I haven't won a prize yet, but I'm working on it. My teacher says I have made a lot of progress. That's why I feel proud of myself." },
        ),
        task(
          "speak-1",
          "Расскажи о своих успехах",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая в тетрадь. Используй фразы I'm proud that… и I have managed to…, а также уже / ещё не.",
          { audio: ["I have been learning to play the piano for two years.", "I have already passed my first exam.", "I haven't won a prize yet, but I'm working on it.", "I'm proud that I have made a lot of progress."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ по памяти. Через 3 дня дополни его одним новым достижением в Present Perfect и одним длительным занятием в Present Perfect Continuous.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-life-experience-09",
      title: "Пишу текст «Чего я достиг(ла) за последнее время»",
      summary: "Пишем короткий текст из 5–6 предложений о том, чего мы достигли за последнее время, и учимся его проверять.",
      blocks: [
        p(
          "В письменном тексте о достижениях важно чередовать Present Perfect (результаты) и Present Perfect Continuous (процессы), правильно ставить for и since и не забывать про already, yet и so far. Выбери 2–3 реальных дела за последнее время и опиши их по плану из 5–6 предложений.",
        ),
        table(
          ["Предложение текста", "Что показывает", "Время"],
          [
            { cells: ["This year I have achieved a lot.", "общее вступление", "Present Perfect"], audio: ["This year I have achieved a lot."] },
            { cells: ["I have started a new course and I have been going to the gym since January.", "результат + длительный процесс", "Present Perfect + Present Perfect Continuous"], audio: ["I have started a new course and I have been going to the gym since January."] },
            { cells: ["I have also taken up photography — I have been learning to use my new camera for two months.", "новое хобби + длительность", "Present Perfect + Present Perfect Continuous"], audio: ["I have also taken up photography — I have been learning to use my new camera for two months."] },
            { cells: ["I have already passed my first English test, but I haven't won any competition yet.", "успех + то, что ещё впереди", "Present Perfect + already / yet"], audio: ["I have already passed my first English test, but I haven't won any competition yet."] },
            { cells: ["I have gained a lot of useful experience and I feel more confident now.", "вывод и эмоции", "Present Perfect + Present Simple"], audio: ["I have gained a lot of useful experience and I feel more confident now."] },
          ],
        ),
        note(
          "Чек-лист перед сдачей: 1) результаты — в Present Perfect (have started, have passed); 2) процессы с for / since — в Present Perfect Continuous (have been going, have been learning); 3) already — перед смысловым глаголом, yet — в конце отрицания; 4) нет фраз вроде I am going to the gym since January (нужно I have been going…); 5) есть вступление и вывод.",
        ),
        list([
          "This year I have achieved a lot. — В этом году я многого достиг(ла).",
          "I have finally managed to… — Я наконец сумел(а)…",
          "I have been … for / since … — Я занимаюсь … уже …",
          "I haven't … yet. — Я ещё не …",
          "I have gained valuable experience. — Я получил(а) ценный опыт.",
          "I feel proud of myself. — Я горжусь собой.",
        ]),
        quiz(
          [
            q("Какое предложение правильно показывает длительное действие, которое продолжается до сих пор?", ["I have started a new course this year.", "I have been going to the gym since January.", "I went to the gym in January.", "I go to the gym every day."], 1, "Since January + действие продолжается → Present Perfect Continuous: have been going."),
            q("I have already ___ my first exam, but I haven't ___ a prize yet.", ["passed / won", "pass / win", "passing / winning", "been passing / been winning"], 0, "После have и haven't нужна третья форма: passed, won."),
            q("Какая фраза лучше всего подходит для вывода текста «Чего я достиг(ла) за последнее время»?", ["In the end, we watched a film.", "I have gained a lot of useful experience and I feel more confident now.", "By the time I arrived, the lesson had started.", "I used to be afraid of exams."], 1, "Вывод подводит итог достижениям и говорит об изменении в настоящем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о своих достижениях",
          "write",
          "~6 мин",
          "Напиши короткий текст (5–6 предложений) «Чего я достиг(ла) за последнее время». Используй Present Perfect, Present Perfect Continuous, for / since, already / yet и слова из таблицы.",
          { answer: "Образец: This year I have achieved a lot. I have started a new course and I have been going to the gym since January. I have also taken up photography — I have been learning to use my new camera for two months. I have already passed my first English test, but I haven't won any competition yet. I have gained a lot of useful experience and I feel more confident now." },
        ),
        task(
          "check-1",
          "Отредактируй текст",
          "check",
          "~3 мин",
          "В тексте 5 ошибок. Найди и исправь их:\n«This year I achieved a lot. I have started a new course and I am going to the gym since January. I have already take up photography. I have been learning to use my new camera since two months. I haven't won a prize already, but I feel more confident now.»",
          { answer: "1. I achieved → I have achieved\n2. I am going → I have been going\n3. have already take up → have already taken up\n4. since two months → for two months\n5. haven't won a prize already → haven't won a prize yet" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай текст и перескажи его по памяти. Через 3 дня напиши новый вариант: замени два достижения на другие и добавь одно предложение с Present Perfect Continuous.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
