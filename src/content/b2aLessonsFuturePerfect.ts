// Урок B2.1 · Тема «Future Continuous и Future Perfect» (future-perfect).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FUTURE_PERFECT_LESSON: CourseLesson = {
  slug: "future-perfect",
  title: "Future Continuous и Future Perfect",
  subtitle:
    "Говорим о процессе и завершении действий в будущем: Future Continuous, Future Perfect, Future Perfect Continuous, предлоги времени и планы на десятилетие вперёд.",
  sections: [
    {
      itemId: "b2a-future-perfect-01",
      title: "Future Continuous: will be + V-ing",
      summary: "Учимся описывать действие, которое будет в процессе в определённый момент будущего: This time tomorrow I will be flying to Rome.",
      blocks: [
        p(
          "Future Continuous (will be + V-ing) описывает действие, которое будет происходить в конкретный момент или отрезок будущего. Нас не интересует результат — нам важно, что происходит именно тогда: This time tomorrow I will be flying to Rome. — Завтра в это же время я буду лететь в Рим. Момент будущего может быть назван прямо (at eight o'clock, this time tomorrow) или подразумеваться из ситуации (Don't call me at nine — I'll be having breakfast).",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["will be + V-ing", "This time tomorrow I will be flying to Rome.", "Завтра в это же время я буду лететь в Рим."], audio: ["This time tomorrow I will be flying to Rome."] },
            { cells: ["отрицание: won't be + V-ing", "She won't be working tomorrow — it's a holiday.", "Она не будет работать завтра — у неё выходной."], audio: ["She won't be working tomorrow — it's a holiday."] },
            { cells: ["вопрос: Will + подлежащее + be + V-ing…?", "What will you be doing at this time next week?", "Что ты будешь делать в это же время на следующей неделе?"], audio: ["What will you be doing at this time next week?"] },
            { cells: ["момент будущего", "at 8 p.m., this time tomorrow, this time next week", "Don't call at eight — I'll be having dinner."], audio: ["Don't call at eight — I'll be having dinner."] },
            { cells: ["вежливый вопрос о планах", "Will you be using the car tonight?", "Ты будешь сегодня вечером пользоваться машиной?"], audio: ["Will you be using the car tonight?"] },
          ],
        ),
        note(
          "Ошибки: 1) пропущен be — This time tomorrow I will flying ✗ → will be flying; 2) неверная форма причастия — I will be have dinner ✗ → will be having; 3) не путай с Future Simple: I will have dinner — просто сообщение о намерении, I'll be having dinner at eight — подчёркивает процесс в восемь часов. Также с глаголами состояния (know, like, belong) Continuous не используется.",
        ),
        list([
          "This time next week I will be lying on a beach in Spain. — В это же время на следующей неделе я буду лежать на пляже в Испании.",
          "Don't phone me after ten — I will be sleeping. — Не звони мне после десяти — я буду спать.",
          "At this time tomorrow we will be standing at the airport. — Завтра в это время мы будем стоять в аэропорту.",
          "For the foreseeable future, we will be working from home. — В обозримом будущем мы будем работать из дома.",
          "Will you be using the laptop tonight? If not, may I borrow it? — Ты будешь сегодня вечером пользоваться ноутбуком?",
        ]),
        quiz(
          [
            q("This time tomorrow I ___ to Rome. (действие в процессе в определённый момент)", ["will be flying", "will have flown", "will be fly", "will flying"], 0, "Процесс в конкретный момент будущего: will be + V-ing — will be flying."),
            q("Don't call at eight — I ___ dinner.", ["will be having", "will have had", "will have", "have"], 0, "В восемь часов я буду в процессе ужина: will be having."),
            q("What ___ at this time next week?", ["will you be doing", "will you have done", "will you been doing", "do you do"], 0, "Вопрос в Future Continuous: will + you + be + V-ing — will you be doing."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в Future Continuous",
          "write",
          "~3 мин",
          "Поставь глагол в Future Continuous:\n1. This time tomorrow we ___ (fly) to Rome.\n2. At 8 p.m. I ___ (have) dinner with my family.\n3. Don't call at nine — the children ___ (sleep).\n4. What ___ you ___ (do) at this time next week?\n5. She ___ (not / work) tomorrow because it's a holiday.",
          { answer: "1. will be flying\n2. will be having\n3. will be sleeping\n4. will you be doing\n5. won't be working" },
        ),
        task(
          "speak-1",
          "Где я буду в это время",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о том, что ты будешь делать в конкретные моменты: завтра в это время, на следующей неделе, сегодня в десять вечера, в эту субботу в полдень.",
          { audio: ["This time tomorrow I will be sitting at my desk at work.", "This time next week I will be travelling to another city.", "At ten o'clock tonight I will be sleeping.", "At noon on Saturday I will be having lunch with my friends."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в Future Continuous",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This time tomorrow I will flying to Rome.\n2. At eight I will be have dinner.\n3. What will you doing at this time next week?\n4. They won't be work tomorrow.",
          { answer: "1. This time tomorrow I will be flying to Rome.\n2. At eight I will be having dinner.\n3. What will you be doing at this time next week?\n4. They won't be working tomorrow." },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-02",
      title: "Future Perfect: will have + V3",
      summary: "Учимся говорить о действии, которое завершится к определённому моменту будущего: By next June I will have finished school.",
      blocks: [
        p(
          "Future Perfect (will have + V3) показывает, что действие завершится к определённому моменту в будущем. Момент обозначается чаще всего предлогом by (к) или союзом by the time (к тому времени, как): By next June I will have finished school. — К следующему июню я закончу школу. By the time you arrive, I will have cooked dinner. — К твоему приходу я уже приготовлю ужин. Нас интересует результат «к сроку», а не сам процесс.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["will have + V3", "By 2030 she will have written three books.", "К 2030 году она напишет три книги."], audio: ["By 2030 she will have written three books."] },
            { cells: ["отрицание: won't have + V3", "She won't have arrived by six o'clock.", "Она не приедет к шести часам."], audio: ["She won't have arrived by six o'clock."] },
            { cells: ["вопрос: Will + подлежащее + have + V3…?", "Will you have finished the report by Friday?", "Ты закончишь отчёт к пятнице?"], audio: ["Will you have finished the report by Friday?"] },
            { cells: ["by + момент", "by Friday, by 2030, by the end of the year", "By the end of the year we will have moved to a new flat."], audio: ["By the end of the year we will have moved to a new flat."] },
            { cells: ["by the time + Present Simple", "By the time you arrive, …", "By the time you arrive, I will have cooked dinner."], audio: ["By the time you arrive, I will have cooked dinner."] },
            { cells: ["сокращённая форма", "I'll have / won't have", "I'll have sent the letter by then."], audio: ["I'll have sent the letter by then."] },
          ],
        ),
        note(
          "Ошибки: 1) после will have нужен V3 — will have finished (не will have finish); 2) в придаточной части после by the time, when, before — Present Simple, а не will: By the time you arrive (не will arrive), I will have cooked dinner; 3) не путай by и until: by Friday — «к пятнице, не позже», until Friday — «до пятницы» (действие длится).",
        ),
        list([
          "By next summer I will have saved enough money for a car. — К следующему лету я накоплю достаточно денег на машину.",
          "By the end of the month we will have finished the project. — К концу месяца мы закончим проект.",
          "By the time you read this letter, I will have left the city. — К тому времени, как ты прочитаешь это письмо, я уже уеду из города.",
          "In ten years' time I will have visited at least twenty countries. — Через десять лет я побываю как минимум в двадцати странах.",
          "The countdown has begun: by Friday we will have completed all the tasks.",
        ]),
        quiz(
          [
            q("By next June I ___ school. (действие завершится к этому моменту)", ["will have finished", "will be finishing", "will have finish", "finish"], 0, "Завершение к моменту в будущем (by next June): will have + V3 — will have finished."),
            q("By the time you ___, I will have cooked dinner.", ["arrive", "will arrive", "arrived", "would arrive"], 0, "После by the time — Present Simple: arrive (без will)."),
            q("She ___ by six o'clock.", ["won't have arrived", "won't arrived", "won't be arrived", "not will have arrived"], 0, "Отрицание в Future Perfect: won't have + V3 — won't have arrived."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в Future Perfect",
          "write",
          "~3 мин",
          "Перепиши предложения, используя слова в скобках:\n1. I will finish the report. (by Friday) → By Friday…\n2. She will write three books. (by 2030) → …\n3. We will move to a new flat. (by the end of the year) → …\n4. They will get married. (by next summer) → …\n5. He will leave the company. (by the time you come back) → …",
          { answer: "1. By Friday I will have finished the report.\n2. By 2030 she will have written three books.\n3. By the end of the year we will have moved to a new flat.\n4. By next summer they will have got married.\n5. By the time you come back, he will have left the company." },
        ),
        task(
          "speak-1",
          "К концу недели, месяца, года",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о том, что ты закончишь к концу недели, месяца, года и к следующему лету. Используй by the end of…, by next summer, by then.",
          { audio: ["By the end of the week I will have finished this course.", "By the end of the month I will have read two books in English.", "By the end of the year I will have saved some money for a trip.", "By next summer I will have found a better job."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в Future Perfect",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. By Friday I will have finish my essay.\n2. By the time you will come, I will have cooked dinner.\n3. She will has finished the project by June.\n4. By next year we will have move to a new flat.",
          { answer: "1. By Friday I will have finished my essay.\n2. By the time you come, I will have cooked dinner.\n3. She will have finished the project by June.\n4. By next year we will have moved to a new flat." },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-03",
      title: "Future Perfect и Future Perfect Continuous",
      summary: "Различаем завершённый результат (will have + V3) и длительность до момента в будущем (will have been + V-ing).",
      blocks: [
        p(
          "Future Perfect отвечает на вопрос «что будет сделано к моменту?»: By 2030 she will have written three books. — К 2030 году она напишет три книги (результат, количество). Future Perfect Continuous (will have been + V-ing) отвечает на вопрос «как долго это будет длиться к моменту?»: By May I will have been studying here for two years. — К маю я буду учиться здесь уже два года (длительность).",
        ),
        table(
          ["Форма", "Что подчёркивает", "Пример"],
          [
            { cells: ["Future Perfect: will have + V3", "результат, количество, завершённость", "By 2030 she will have written three books."], audio: ["By 2030 she will have written three books."] },
            { cells: ["Future Perfect Continuous: will have been + V-ing", "длительность до момента в будущем", "By May I will have been studying here for two years."], audio: ["By May I will have been studying here for two years."] },
            { cells: ["Future Perfect Continuous", "for + период, since + точка отсчёта", "By next month I will have been working here for a year."], audio: ["By next month I will have been working here for a year."] },
            { cells: ["Future Perfect", "by + момент + количество", "By the end of the day I will have answered all my emails."], audio: ["By the end of the day I will have answered all my emails."] },
            { cells: ["Вопрос с How long", "Future Perfect Continuous", "How long will you have been living here by then?", ], audio: ["How long will you have been living here by then?"] },
            { cells: ["Глаголы состояния", "только Future Perfect", "By then I will have known her for ten years."], audio: ["By then I will have known her for ten years."] },
          ],
        ),
        note(
          "Глаголы состояния (know, be, have, like, belong) не употребляются в Continuous, поэтому с ними используем Future Perfect: By then I will have known her for ten years (не will have been knowing). Также помни: Future Perfect Continuous почти всегда сопровождается указанием длительности — for two hours, since May, all day.",
        ),
        list([
          "By the time we get there, we will have been driving for ten hours. — К тому времени, как мы доедем, мы будем в пути уже десять часов.",
          "By December I will have been learning English for six years. — К декабрю я буду учить английский уже шесть лет.",
          "By the end of the shift, the staff will have been working for twelve hours.",
          "By next week she will have finished the course. — результат: курс будет закончен.",
          "By next week she will have been attending the course for three months. — длительность: три месяца занятий.",
        ]),
        quiz(
          [
            q("By May I ___ here for two years. (подчёркиваем длительность)", ["will have been studying", "will have studied", "will be studying", "study"], 0, "Длительность до момента в будущем (for two years) → Future Perfect Continuous: will have been studying."),
            q("By 2030 she ___ three books.", ["will have written", "will have been writing", "will have been wrote", "will be writing"], 0, "Результат и количество (three books) → Future Perfect: will have written."),
            q("By then I ___ her for ten years.", ["will have known", "will have been knowing", "will have know", "will be knowing"], 0, "Know — глагол состояния, поэтому Continuous невозможен: will have known."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Future Perfect или Future Perfect Continuous?",
          "write",
          "~3 мин",
          "Раскрой скобки, выбрав правильную форму:\n1. By next June I ___ (work) here for five years.\n2. By 2030 she ___ (write) three books.\n3. By the time you arrive, we ___ (wait) for two hours.\n4. By the end of the day I ___ (answer) all my emails.\n5. By then I ___ (know) her for ten years.",
          { answer: "1. will have been working\n2. will have written\n3. will have been waiting\n4. will have answered\n5. will have known" },
        ),
        task(
          "speak-1",
          "Сколько времени я уже…?",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о длительности своих занятий к моменту в будущем: учёба, английский, спорт, работа.",
          { audio: ["By the end of this year, I will have been learning English for five years.", "By next summer, I will have been living in this city for ten years.", "By the end of the week, I will have been working on this project for three months.", "By December, I will have been going to the gym for a year."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. By May I will have been study here for two years.\n2. By then I will have been knowing her for ten years.\n3. By the end of the day I will have been answered all my emails.\n4. By 2030 she will have been writing three books already. (по смыслу — результат: три книги)",
          { answer: "1. By May I will have been studying here for two years.\n2. By then I will have known her for ten years.\n3. By the end of the day I will have answered all my emails.\n4. By 2030 she will have written three books." },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-04",
      title: "By, by the time, until, before с формами будущего",
      summary: "Учимся правильно связывать будущие действия: by + момент, by the time + Present Simple, until и before + Present Simple.",
      blocks: [
        p(
          "Предлог by означает «к какому-то моменту, не позднее»: I will have finished the report by Friday. — Я закончу отчёт к пятнице. Союз by the time (к тому времени, как) вводит придаточное, а в нём мы используем Present Simple, хотя речь о будущем: By the time you arrive, I will have cooked dinner. — К твоему приходу я приготовлю ужин. Предлоги until (до) и before (до, перед) тоже требуют Present Simple в придаточной части.",
        ),
        table(
          ["Слово", "Значение", "Схема", "Пример"],
          [
            { cells: ["by + момент", "к (не позднее)", "Future Perfect + by + время", "I will have finished the report by Friday."], audio: ["I will have finished the report by Friday."] },
            { cells: ["until / till", "до (действие длится)", "Future Simple/Continuous + until + Present Simple", "I will wait here until you come back."], audio: ["I will wait here until you come back."] },
            { cells: ["by the time", "к тому времени, как", "By the time + Present Simple, Future Perfect", "By the time we get there, the film will have started."], audio: ["By the time we get there, the film will have started."] },
            { cells: ["before", "до того, как", "before + Present Simple", "Please call me before you leave the office."], audio: ["Please call me before you leave the office."] },
            { cells: ["not … until", "только тогда, когда", "won't … until + Present Simple", "The shop won't close until nine o'clock."], audio: ["The shop won't close until nine o'clock."] },
          ],
        ),
        note(
          "Главное правило: после by the time, until, before, when, as soon as и после by в значении «к моменту» будущее время не ставится — только Present Simple. Ошибки: By the time you will arrive ✗ → By the time you arrive; I will wait until you will come ✗ → until you come. И не путай by и until: by Friday — «к пятнице» (результат), until Friday — «до пятницы» (процесс).",
        ),
        list([
          "By the time I get home, the children will have gone to bed. — К тому времени, как я приду домой, дети уже лягут спать.",
          "I will have finished the report by Friday, and I will be working on the next one until the end of the month.",
          "Don't start the meeting until the manager arrives. — Не начинайте совещание, пока не придёт менеджер.",
          "We will have left the city before you come back. — Мы уедем из города до твоего возвращения.",
          "By the time you read this message, I will have boarded the plane. — К тому времени, как ты прочитаешь это сообщение, я уже сяду в самолёт.",
        ]),
        quiz(
          [
            q("By the time we ___ there, the film will have started.", ["get", "will get", "got", "are getting"], 0, "После by the time — Present Simple: get."),
            q("I will have finished the report ___ Friday.", ["until", "by", "since", "during"], 1, "by Friday — «к пятнице» (результат к сроку); until дало бы значение «до пятницы» (процесс)."),
            q("I ___ until you come back.", ["will have waited", "will wait", "wait", "am waiting"], 1, "Действие длится до момента: will wait … until you come back."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь by, until, before или by the time",
          "write",
          "~3 мин",
          "Допиши подходящее слово:\n1. ___ Friday I will have finished my essay.\n2. I will wait for you ___ you come back.\n3. ___ you arrive, I will have cooked dinner.\n4. Please call me ___ you leave the office.\n5. We will have moved to a new flat ___ the end of the year.\n6. The shop won't close ___ nine o'clock.",
          { answer: "1. By\n2. until\n3. By the time\n4. before\n5. by\n6. until" },
        ),
        task(
          "check-1",
          "Исправь ошибки с предлогами и союзами времени",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. By the time you will arrive, I will have finished.\n2. I will have finished the report until Friday.\n3. I will wait here until you will come.\n4. By next week she will have finish the project.",
          { answer: "1. By the time you arrive, I will have finished.\n2. I will have finished the report by Friday.\n3. I will wait here until you come.\n4. By next week she will have finished the project." },
        ),
        task(
          "speak-1",
          "К тому времени, как…",
          "speak",
          "~2 мин",
          "Закончи вслух четыре предложения. Помни: после by the time и until — Present Simple.",
          { audio: ["By the time I get home tonight, I will have…", "I will keep studying until I…", "Before I go to bed, I will have…", "By the end of the week, I will have…"] },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-05",
      title: "Выбираем будущее: will, going to, Present Continuous, Future Continuous, Future Perfect",
      summary: "Систематизируем все изученные способы говорить о будущем и учимся выбирать нужную форму по ситуации.",
      blocks: [
        p(
          "В английском нет одного «будущего времени»: форму выбирают по смыслу. will — спонтанное решение и общий прогноз; be going to — намерение или прогноз на основе признаков; Present Continuous — договорённость с конкретным временем и местом; Future Continuous — процесс в определённый момент; Future Perfect — результат к определённому моменту. Полезные конструкции: be due to (должен по плану/расписанию), be set to (готовится, должен), be bound to (непременно случится).",
        ),
        table(
          ["Форма", "Когда используем", "Пример"],
          [
            { cells: ["will + V1", "решение в момент речи, общий прогноз", "— The phone is ringing. — I'll answer it."], audio: ["The phone is ringing. I'll answer it."] },
            { cells: ["be going to + V1", "намерение, прогноз по признакам", "Look at those clouds! It's going to rain."], audio: ["Look at those clouds! It's going to rain."] },
            { cells: ["Present Continuous", "договорённость на конкретное время", "I'm meeting Ann at five."], audio: ["I'm meeting Ann at five."] },
            { cells: ["Future Continuous", "процесс в определённый момент", "Don't call at eight: I'll be having dinner."], audio: ["Don't call at eight: I'll be having dinner."] },
            { cells: ["Future Perfect", "результат к определённому моменту", "I'll have sent the letter by then."], audio: ["I'll have sent the letter by then."] },
            { cells: ["be due to / be set to", "по плану, по расписанию; готовится", "The new terminal is due to open next year."], audio: ["The new terminal is due to open next year."] },
            { cells: ["be bound to", "уверенность говорящего", "She's so talented that she is bound to succeed."], audio: ["She's so talented that she is bound to succeed."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) Look at those clouds! It will rain ✗ → It's going to rain (прогноз по признакам); 2) I meet Ann at five ✗ → I'm meeting Ann at five (договорённость); 3) Don't call at eight: I will have having dinner ✗ → I'll be having dinner; 4) By then I will sent the letter ✗ → I will have sent the letter. И помни: после when, until, before, by the time будущие формы не ставятся.",
        ),
        list([
          "— The phone is ringing. — OK, I'll answer it. (решение сейчас)",
          "We're going to visit my parents this weekend. (намерение)",
          "I'm flying to Berlin on Monday morning. (билет уже куплен)",
          "This time tomorrow we will be lying on the beach. (процесс)",
          "By Friday we will have finished the project. (результат)",
          "The company is set to launch its new phone in September. (официальный стиль)",
        ]),
        quiz(
          [
            q("— The phone is ringing. — OK, I ___ it.", ["will answer", "am going to answer", "answer", "will be answering"], 0, "Решение, принятое в момент речи: will + V1 — will answer."),
            q("This time tomorrow we ___ on the beach.", ["will be lying", "will have lain", "are lying", "lie"], 0, "Процесс в конкретный момент будущего: will be lying."),
            q("— Why have you bought so many paints? — I ___ my room this weekend.", ["am going to paint", "will paint", "will be painting", "paint"], 0, "Заранее принятое намерение: be going to — am going to paint."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери правильную форму будущего",
          "write",
          "~3 мин",
          "Раскрой скобки, выбрав подходящую форму:\n1. — The phone is ringing. — I ___ (answer) it.\n2. I ___ (meet) Ann at five.\n3. Look at those clouds! It ___ (rain).\n4. Don't call at eight: I ___ (have) dinner.\n5. By Friday we ___ (finish) the project.",
          { answer: "1. will answer\n2. am meeting\n3. is going to rain\n4. will be having\n5. will have finished" },
        ),
        task(
          "check-1",
          "Исправь ошибки в формах будущего",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Look at those clouds! It will rain.\n2. I meet Ann at five.\n3. Don't call at eight: I will have having dinner.\n4. By then I will sent the letter.\n5. — The phone is ringing. — I answer it!",
          { answer: "1. Look at those clouds! It is going to rain.\n2. I'm meeting Ann at five.\n3. Don't call at eight: I'll be having dinner.\n4. By then I will have sent the letter.\n5. — The phone is ringing. — I'll answer it!" },
        ),
        task(
          "speak-1",
          "Пять форм — пять предложений",
          "speak",
          "~2 мин",
          "Составь вслух пять предложений о себе: с will, going to, Present Continuous, Future Continuous и Future Perfect.",
          { audio: ["I'll help you with the bags.", "I'm going to start a new course next month.", "I'm meeting my friends at seven.", "At this time next week I will be travelling to the sea.", "By the end of the day I will have finished all my tasks."] },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-06",
      title: "Планы и ожидания на отдалённое будущее",
      summary: "Учимся говорить о том, что будет через десять лет: Future Continuous и Future Perfect, in a decade, in years to come, prospect, in the pipeline.",
      blocks: [
        p(
          "Когда мы говорим о будущем через годы, Future Continuous и Future Perfect работают вместе: In ten years I will be running my own company. By then I will have travelled to many countries. Первое предложение рисует картину «что я буду делать тогда», второе — «что я успею к тому моменту». Полезные выражения: in a decade (через десять лет), in ten years' time (через десять лет), in years to come (в последующие годы), for the foreseeable future (в обозримом будущем), long-term plans (долгосрочные планы), the prospect of… (перспектива).",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["in a decade / in ten years' time", "через десять лет", "In a decade, most cars will be electric."], audio: ["In a decade, most cars will be electric."] },
            { cells: ["by then", "к тому времени", "By then I will have travelled to many countries."], audio: ["By then I will have travelled to many countries."] },
            { cells: ["in years to come", "в последующие годы", "In years to come, people will look back on these changes with surprise."], audio: ["In years to come, people will look back on these changes with surprise."] },
            { cells: ["the prospect of…", "перспектива чего-либо", "The prospect of working abroad really excites me."], audio: ["The prospect of working abroad really excites me."] },
            { cells: ["in the pipeline", "в разработке, на стадии подготовки", "Several new products are already in the pipeline."], audio: ["Several new products are already in the pipeline."] },
            { cells: ["down the line", "со временем, в будущем", "We may open another office somewhere down the line."], audio: ["We may open another office somewhere down the line."] },
            { cells: ["long-term plans", "долгосрочные планы", "What are your long-term plans for the next ten years?"], audio: ["What are your long-term plans for the next ten years?"] },
          ],
        ),
        note(
          "Обрати внимание: in ten years — «через десять лет» (предлог in), а by then — «к тому времени» (предлог by). Сравни: In ten years I will be living abroad (через десять лет я буду жить за границей) — By then I will have lived abroad for five years (к тому времени я буду жить за границей уже пять лет).",
        ),
        list([
          "In ten years I will be running my own company. — Через десять лет я буду руководить собственной компанией.",
          "By then I will have travelled to many countries. — К тому времени я побываю во многих странах.",
          "The prospect of working from anywhere really attracts young people.",
          "Our estimate is that sales will have doubled by 2030.",
          "Somewhere down the line, I would like to open a small café by the sea.",
        ]),
        quiz(
          [
            q("In ten years I ___ my own company. (что я буду делать тогда)", ["will be running", "will have been run", "run", "am running"], 0, "Процесс/деятельность в момент в будущем: will be running."),
            q("By then I ___ to many countries.", ["will have travelled", "will be travelling", "will have travel", "travel"], 0, "Результат к моменту в будущем (by then): will have travelled."),
            q("Several new products are already ___ the pipeline.", ["in", "on", "at", "by"], 0, "Устойчивое сочетание: in the pipeline — «в разработке, на стадии подготовки»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящую фразу",
          "write",
          "~3 мин",
          "Допиши фразу (in a decade, by then, down the line, in the pipeline, is due to, long-term):\n1. ___ most people will be working from home.\n2. I'm sure I will have published a book ___.\n3. We may move to another country somewhere ___.\n4. A new version of the app is already ___.\n5. The new hospital ___ open next year.\n6. What are your ___ plans for the next ten years?",
          { answer: "1. In a decade\n2. by then\n3. down the line\n4. in the pipeline\n5. is due to\n6. long-term" },
        ),
        task(
          "speak-1",
          "Через десять лет",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о будущем через десять лет: два с Future Continuous (что ты будешь делать) и два с Future Perfect (что успеешь сделать к тому времени).",
          { audio: ["In ten years I will be living in a bigger city.", "I will be working as a designer and running my own studio.", "By then I will have travelled to at least fifteen countries.", "I will also have learned a third foreign language."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о будущем",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. In ten years I will running my own company.\n2. By then I will have travel to many countries.\n3. In a decade most people will working from home.\n4. My long-term plan is start a business.",
          { answer: "1. In ten years I will be running my own company.\n2. By then I will have travelled to many countries.\n3. In a decade most people will be working from home.\n4. My long-term plan is to start a business." },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-07",
      title: "Типичные указатели времени: by 2030, this time next week, by the end of the year",
      summary: "Учимся узнавать по обстоятельствам времени, какую форму выбрать: by 2030, this time next week, by the end of the year, for two years.",
      blocks: [
        p(
          "Обстоятельства времени — главные подсказки. by + момент (by 2030, by Friday, by the end of the year) ведёт к Future Perfect; this time next week / tomorrow / next year — к Future Continuous; сочетание for + период с указанием момента в будущем — к Future Perfect Continuous. Полезно помнить и выражения at the latest (самое позднее), on schedule (по графику), ahead of schedule (с опережением графика), around the corner (не за горами).",
        ),
        table(
          ["Указатель времени", "Форма", "Пример"],
          [
            { cells: ["by 2030 / by Friday / by next June", "Future Perfect", "By 2030 we will have built three new schools in this area."], audio: ["By 2030 we will have built three new schools in this area."] },
            { cells: ["by the end of the year / month / day", "Future Perfect", "By the end of the year we will have moved to a new flat."], audio: ["By the end of the year we will have moved to a new flat."] },
            { cells: ["this time next week / tomorrow", "Future Continuous", "This time next week I will be lying on a beach in Spain."], audio: ["This time next week I will be lying on a beach in Spain."] },
            { cells: ["in ten years' time / in a decade", "Future Perfect или Future Continuous", "In ten years' time I will have started my own company."], audio: ["In ten years' time I will have started my own company."] },
            { cells: ["for two years by May", "Future Perfect Continuous", "By May I will have been studying here for two years."], audio: ["By May I will have been studying here for two years."] },
            { cells: ["by Friday at the latest", "Future Perfect", "We'll have decided by Friday at the latest."], audio: ["We'll have decided by Friday at the latest."] },
            { cells: ["on schedule / ahead of schedule", "любая форма по смыслу", "The work is going on schedule, so we will have finished by May."] },
          ],
        ),
        note(
          "Сравни: by 2030 we will build ✗ — нужно by 2030 we will have built (результат к сроку); this time next week I will lie on a beach ✗ — this time next week I will be lying (процесс в момент). Слова until и by — не одно и то же: until 2030 — «до 2030 года» (действие длится), by 2030 — «к 2030 году» (результат).",
        ),
        list([
          "By 2030, our city will have doubled in size. — К 2030 году наш город увеличится вдвое.",
          "By the end of the week I will have finished the first draft of my essay.",
          "This time next week we will be driving to the mountains.",
          "The exam is around the corner, and by Friday we will have revised all the topics.",
          "The builders are ahead of schedule: the house will have been completed by June.",
        ]),
        quiz(
          [
            q("By the end of the year we ___ to a new flat.", ["will have moved", "will be moving", "move", "have moved"], 0, "by the end of the year — результат к сроку → Future Perfect: will have moved."),
            q("This time next week I ___ on a beach in Spain.", ["will be lying", "will have lain", "lie", "am lying"], 0, "this time next week — процесс в момент → Future Continuous: will be lying."),
            q("By 2030 we ___ three new schools in this area.", ["will have built", "will be building", "will build", "have built"], 0, "by 2030 + количество (three schools) → Future Perfect: will have built."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Допиши указатель времени",
          "write",
          "~3 мин",
          "Вставь подходящие слова (by, by the time, this time, in, for, latest):\n1. ___ next June I will have finished school.\n2. ___ next week I will be flying to Rome.\n3. ___ you arrive, I will have cooked dinner.\n4. ___ ten years' time I will have started my own company.\n5. By May I will have been studying here ___ two years.\n6. We will have to make a decision by Friday at the ___.",
          { answer: "1. By\n2. This time\n3. By the time\n4. In\n5. for\n6. latest" },
        ),
        task(
          "check-1",
          "Исправь ошибки в указателях времени",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. By 2030 we will build three new schools.\n2. This time next week I will lie on a beach.\n3. By the time you will arrive, I will have cooked dinner.\n4. I will have been studying here since two years.",
          { answer: "1. By 2030 we will have built three new schools.\n2. This time next week I will be lying on a beach.\n3. By the time you arrive, I will have cooked dinner.\n4. I will have been studying here for two years." },
        ),
        task(
          "speak-1",
          "Мои даты и сроки",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения с указателями времени: by 2030, this time next week, by the end of the month, for … by …",
          { audio: ["By 2030 I will have visited at least ten countries.", "This time next week I will be preparing for my exams.", "By the end of the month I will have finished this course.", "By June I will have been learning English for five years."] },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-08",
      title: "Через 10 лет: что я буду делать и чего достигну (6–7 предложений)",
      summary: "Собираем рассказ о будущем по плану: три предложения с Future Continuous, три с Future Perfect и вывод.",
      blocks: [
        p(
          "Рассказ «Через 10 лет» удобно строить из двух блоков: сначала три предложения о том, что ты будешь делать (Future Continuous: I will be working as…, I will be living in…, I will be running…), затем три предложения о том, чего достигнешь (Future Perfect: I will have graduated, I will have travelled, I will have learned, I will have saved). В конце — вывод с by then, in a decade, ultimately или I'm on track to…",
        ),
        list(
          [
            "1) Где и кем я буду работать: In ten years I will be working as a designer.",
            "2) Где я буду жить: I will be living in a big city, probably abroad.",
            "3) Что ещё будет происходить в моей жизни: I will be running my own studio and maybe raising a family.",
            "4) Что я успею сделать: By then I will have finished my degree.",
            "5) Достижения: I will have travelled to many countries and I will have learned two foreign languages.",
            "6) Финансы или проект: I will have saved enough money for a house.",
            "7) Вывод: I'm on track to make it happen — ultimately, it all depends on me.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            { cells: ["I will be + V-ing", "я буду (в процессе)", "I will be working as a designer."], audio: ["I will be working as a designer."] },
            { cells: ["By then I will have + V3", "к тому времени я…", "By then I will have finished my degree."], audio: ["By then I will have finished my degree."] },
            { cells: ["I'm on track to…", "я иду по плану / на верном пути", "I'm on track to open my own studio by thirty."], audio: ["I'm on track to open my own studio by thirty."] },
            { cells: ["I anticipate that…", "я ожидаю, что…", "I anticipate that I will have moved abroad by then."], audio: ["I anticipate that I will have moved abroad by then."] },
            { cells: ["in the pipeline", "в разработке, в планах", "A few exciting projects are already in the pipeline."], audio: ["A few exciting projects are already in the pipeline."] },
            { cells: ["ultimately / in the long term", "в конечном итоге / в долгосрочной перспективе", "Ultimately, I want to be happy in what I do."], audio: ["Ultimately, I want to be happy in what I do."] },
          ],
        ),
        note(
          "Чтобы рассказ звучал естественно, не повторяй одно и то же начало. Чередуй: In ten years…, By then…, By 2035…, This time in ten years… Также следи за формой: после will be — V-ing (will be working), после will have — V3 (will have worked). Ошибка will have working или will be work сразу выдаёт невнимательность.",
        ),
        quiz(
          [
            q("In ten years I ___ as a designer. (что я буду делать в это время)", ["will be working", "will have worked", "will working", "will be work"], 0, "Процесс/занятие в момент в будущем: will be working."),
            q("By then I ___ two foreign languages.", ["will have learned", "will be learning", "will have learn", "learn"], 0, "Результат к моменту в будущем: will have learned."),
            q("I'm ___ track to finish my course by next June.", ["on", "in", "at", "by"], 0, "Устойчивое сочетание: be on track to do something — «идти по плану, быть на верном пути»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ «Через 10 лет»",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своей жизни через десять лет. Используй три предложения с Future Continuous (что будешь делать) и три — с Future Perfect (чего достигнешь), а также выражения by then, in a decade, on track, ultimately.",
          { answer: "Образец: In ten years I will be working as a software designer. I will be living in a big city, probably abroad, and I will be running my own small studio. By then I will have finished my degree and I will have travelled to at least ten countries. I will also have learned two foreign languages and I will have saved enough money for a flat. A few exciting projects are already in the pipeline. Ultimately, I want to be happy in what I do, and I'm on track to make it happen." },
        ),
        task(
          "speak-1",
          "Расскажи о будущем без подглядывания",
          "speak",
          "~3 мин",
          "Перескажи свой рассказ вслух, не подглядывая. Следи за формами will be + V-ing и will have + V3 и за логикой «сначала процесс, потом результат».",
          { audio: ["In ten years I will be working as a software designer.", "By then I will have finished my degree.", "I will also have learned two foreign languages.", "Ultimately, I'm on track to make it happen."] },
        ),
        task(
          "listen-1",
          "Послушай и выпиши",
          "listen",
          "~3 мин",
          "Послушай короткий монолог. Выпиши, что говорящий будет делать (Future Continuous) и что он успеет сделать (Future Perfect).",
          { audio: ["In ten years, I will be living in a big city and working as a software designer. I will be running my own small studio. By then, I will have finished my degree and I will have travelled to at least ten countries. I will also have learned two foreign languages and I will have saved enough money for a house."], answer: "Будет делать (Future Continuous): living in a big city, working as a software designer, running his own small studio.\nУспеет сделать (Future Perfect): finished his degree, travelled to at least ten countries, learned two foreign languages, saved enough money for a house." },
        ),
      ],
    },
    {
      itemId: "b2a-future-perfect-09",
      title: "Пишу текст «Мой день через пять лет»",
      summary: "Описываем один день из будущего: утренние, дневные и вечерние действия в Future Continuous и Future Perfect.",
      blocks: [
        p(
          "Текст «Мой день через пять лет» — это расписание одного дня, где на каждый момент времени приходится своё действие. В конкретный час мы используем Future Continuous («At nine o'clock I will be sitting in my office»), а к какому-то моменту — Future Perfect («By lunchtime I will have answered all my emails»). Объём — 5–6 предложений.",
        ),
        list(
          [
            "1) Утро: At seven o'clock I will be having breakfast / I will be driving to work.",
            "2) Начало рабочего дня: At nine I will be sitting in my office.",
            "3) К обеду: By lunchtime I will have answered all my emails.",
            "4) Днём: At two I will be meeting clients / I will be working on a new project.",
            "5) Вечер: By the time I get home, I will have finished all my tasks.",
            "6) Поздний вечер / вывод: At nine in the evening I will be relaxing with my family — and by midnight I will have …",
          ],
          true,
        ),
        table(
          ["Указатель", "Форма", "Пример"],
          [
            { cells: ["At + время", "Future Continuous", "At nine o'clock I will be sitting in my office."], audio: ["At nine o'clock I will be sitting in my office."] },
            { cells: ["By + время", "Future Perfect", "By lunchtime I will have answered all my emails."], audio: ["By lunchtime I will have answered all my emails."] },
            { cells: ["By the time + Present Simple", "Future Perfect", "By the time I get home, I will have finished the report."], audio: ["By the time I get home, I will have finished the report."] },
            { cells: ["This time tomorrow", "Future Continuous", "This time tomorrow I will be giving a presentation."], audio: ["This time tomorrow I will be giving a presentation."] },
            { cells: ["Within + период", "Future Perfect", "Within an hour I will have replied to all my messages."], audio: ["Within an hour I will have replied to all my messages."] },
            { cells: ["At the end of the day", "Future Perfect", "At the end of the day I will have made real progress."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) At nine o'clock I will sit in my office ✗ (для процесса в момент) → I will be sitting; 2) By lunchtime I will answer all my emails ✗ → I will have answered; 3) By the time I will get home ✗ → By the time I get home (Present Simple); 4) смешение форм: I will have answering ✗ → will have answered.",
        ),
        quiz(
          [
            q("At nine o'clock I ___ in my office.", ["will be sitting", "will have sat", "will sit", "sit"], 0, "At nine o'clock — процесс в определённый момент → Future Continuous: will be sitting."),
            q("By lunchtime I ___ all my emails.", ["will have answered", "will be answering", "will have answer", "answer"], 0, "By lunchtime — результат к моменту → Future Perfect: will have answered."),
            q("By the time I ___ home, I will have finished the report.", ["get", "will get", "got", "am getting"], 0, "После by the time — Present Simple: get."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Мой день через пять лет»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений об одном дне через пять лет. Используй Future Continuous (At nine o'clock I will be…), Future Perfect (By lunchtime I will have…), by the time + Present Simple и не меньше двух указателей времени из урока.",
          { answer: "Образец: At seven o'clock I will be having breakfast with my family. At nine I will be sitting in my own office and checking my messages. By lunchtime I will have answered all my emails and I will have had two meetings. In the afternoon I will be working on a new project. By the time I get home, I will have finished all my tasks, and at nine in the evening I will be relaxing with my family." },
        ),
        task(
          "speak-1",
          "Расскажи свой день",
          "speak",
          "~3 мин",
          "Расскажи текст вслух, не подглядывая. Постарайся говорить плавно и не забывать слова-указатели: at, by, by the time.",
          { audio: ["At seven o'clock I will be having breakfast.", "At nine I will be sitting in my own office.", "By lunchtime I will have answered all my emails.", "By the time I get home, I will have finished all my tasks."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый вариант — «Мой день через пять лет» для человека другой профессии (врача, учителя, программиста), используя не меньше трёх форм Future Continuous и трёх форм Future Perfect.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
