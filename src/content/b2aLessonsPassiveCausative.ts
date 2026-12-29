// Урок B2.1 · Тема «Пассив и have something done» (passive-causative).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PASSIVE_CAUSATIVE_LESSON: CourseLesson = {
  slug: "passive-causative",
  title: "Пассив и have something done",
  subtitle:
    "Используем пассив во всех временах и с модальными глаголами, осваиваем have something done, get something done и говорим об услугах, ремонте и доставке.",
  sections: [
    {
      itemId: "b2a-passive-causative-01",
      title: "Пассив во всех основных временах",
      summary: "Повторяем и систематизируем страдательный залог в Present, Past, Future Simple и Present Perfect.",
      blocks: [
        p(
          "В страдательном залоге (Passive Voice) мы смотрим на действие глазами того, с кем что-то делают: подлежащее не выполняет действие, а испытывает его на себе. Формула простая: нужная форма глагола be + V3 (третья форма смыслового глагола). Меняется только be, причастие V3 остаётся неизменным: The house is cleaned every week. It was built in 1990. It will be sold next month. It has been repaired.",
        ),
        table(
          ["Время", "Формула", "Пример"],
          [
            { cells: ["Present Simple", "am / is / are + V3", "The house is cleaned every week."], audio: ["The house is cleaned every week."] },
            { cells: ["Past Simple", "was / were + V3", "It was built in 1990."], audio: ["It was built in 1990."] },
            { cells: ["Future Simple", "will be + V3", "It will be sold next month."], audio: ["It will be sold next month."] },
            { cells: ["Present Perfect", "have / has been + V3", "It has been repaired."], audio: ["It has been repaired."] },
            { cells: ["Present Continuous", "am / is / are being + V3", "The road is being repaired at the moment."], audio: ["The road is being repaired at the moment."] },
            { cells: ["Past Perfect", "had been + V3", "The letter had been sent before I called."], audio: ["The letter had been sent before I called."] },
          ],
        ),
        note(
          "Частые ошибки: 1) вместо V3 ставят инфинитив — The house is clean every week ✗ → is cleaned; 2) неправильная форма V3 — It was build in 1990 ✗ → was built; The letter has been send ✗ → has been sent; 3) забывают be — The tickets booked ✗ → The tickets have been booked; 4) пассив образуют только от переходных глаголов: нельзя сказать It was happened ✗, потому что happen не переходный.",
        ),
        list([
          "The classroom is cleaned every evening. — Класс убирают каждый вечер.",
          "These photos were taken by my grandfather in 1965. — Эти фотографии сделал мой дедушка в 1965 году.",
          "The results will be announced tomorrow morning. — Результаты объявят завтра утром.",
          "My bike has been repaired — I can ride it again. — Мой велосипед починили — я снова могу кататься.",
          "The letters are sorted by a machine. — Письма сортирует машина.",
        ]),
        quiz(
          [
            q("The house ___ in 1990.", ["was built", "was build", "built", "is built"], 0, "Past Simple Passive: was + V3 — was built."),
            q("The letter ___ already.", ["has been sent", "has sent", "was send", "has been send"], 0, "Present Perfect Passive: has been + V3 — has been sent."),
            q("The new shop ___ by the mayor next month.", ["will be opened", "will open", "will be open", "opens"], 0, "Future Simple Passive перед указанием исполнителя (by the mayor): will be + V3 — will be opened."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в пассиве",
          "write",
          "~3 мин",
          "Перепиши предложения в страдательном залоге:\n1. They clean the office every day. → The office…\n2. Someone built this school in 1985. → This school…\n3. They will sell the house next month. → The house…\n4. They have repaired my bike. → My bike…\n5. Someone has stolen my wallet. → My wallet…",
          { answer: "1. The office is cleaned every day.\n2. This school was built in 1985.\n3. The house will be sold next month.\n4. My bike has been repaired.\n5. My wallet has been stolen." },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассивных предложениях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The letter was write yesterday.\n2. The tickets has been booked.\n3. The bridge will be build next year.\n4. The room is cleaning every morning.",
          { answer: "1. The letter was written yesterday.\n2. The tickets have been booked.\n3. The bridge will be built next year.\n4. The room is cleaned every morning." },
        ),
        task(
          "speak-1",
          "Факты в пассиве",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о своей школе, городе или вещах, используя пассив в разных временах.",
          { audio: ["Our classroom is cleaned every evening.", "This school was built in 1985.", "My phone has been repaired.", "The exam results will be announced next week."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-02",
      title: "Пассив с модальными глаголами",
      summary: "Учимся строить пассив с can, must, should, have to: This form must be signed by a doctor.",
      blocks: [
        p(
          "С модальными глаголами пассив строится по формуле: модальный глагол + be + V3. Модальный глагол показывает отношение к действию (возможность, необходимость, совет), а be + V3 — что действие совершается над подлежащим: This form must be signed by a doctor. — Эту форму должен подписать врач. The problem can be solved easily. — Проблему можно легко решить. Формула работает для всех времён: модальный глагол не меняется, а после be всегда стоит V3.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["can be + V3", "можно, возможно", "The problem can be solved easily."], audio: ["The problem can be solved easily."] },
            { cells: ["can't be + V3", "невозможно", "This mistake can't be corrected."], audio: ["This mistake can't be corrected."] },
            { cells: ["must be + V3", "необходимо, должно быть", "This form must be signed by a doctor."], audio: ["This form must be signed by a doctor."] },
            { cells: ["mustn't be + V3", "запрещено", "Phones mustn't be used during the exam."], audio: ["Phones mustn't be used during the exam."] },
            { cells: ["should be + V3", "следует", "These rules should be followed by everyone."], audio: ["These rules should be followed by everyone."] },
            { cells: ["have to be + V3", "нужно, приходится", "The report has to be finished by Friday."], audio: ["The report has to be finished by Friday."] },
            { cells: ["might be + V3", "возможно, может быть", "The tickets might be sold out."], audio: ["The tickets might be sold out."] },
          ],
        ),
        note(
          "Ошибки: 1) пропущен be — This form must signed ✗ → must be signed; 2) вместо V3 инфинитив — The problem can be solve ✗ → can be solved; 3) путают актив и пассив — These pills must take ✗ (тогда «таблетки должны принимать») → must be taken. Если исполнитель важен, добавляем by + исполнитель: must be signed by a doctor.",
        ),
        list([
          "This form must be signed by a doctor. — Эту форму должен подписать врач.",
          "The problem can be solved easily. — Проблему можно легко решить.",
          "These rules should be followed by everyone. — Этих правил должны придерживаться все.",
          "The report has to be finished by Friday. — Отчёт нужно закончить к пятнице.",
          "These pills must be taken twice a day. — Эти таблетки нужно принимать два раза в день.",
        ]),
        quiz(
          [
            q("This form must ___ by a doctor.", ["be signed", "signed", "be sign", "sign"], 0, "Модальный глагол + be + V3: must be signed."),
            q("The problem can ___ easily.", ["be solved", "solve", "be solve", "solving"], 0, "can + be + V3: can be solved."),
            q("These pills ___ twice a day.", ["must be taken", "must take", "must been taken", "must be take"], 0, "Пассив с модальным глаголом: must be + V3 — must be taken."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с модальными глаголами",
          "write",
          "~3 мин",
          "Перепиши предложения в пассиве, сохранив модальный глагол:\n1. You must sign this form. → This form…\n2. We can solve this problem easily. → This problem…\n3. People should follow these rules. → These rules…\n4. You have to finish the report by Friday. → The report…\n5. You mustn't use your phone here. → Your phone…",
          { answer: "1. This form must be signed.\n2. This problem can be solved easily.\n3. These rules should be followed.\n4. The report has to be finished by Friday.\n5. Your phone mustn't be used here." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The form must signed by a doctor.\n2. The problem can solve easily.\n3. These rules should followed.\n4. The report has to be finish by Friday.\n5. The pills must be take twice a day.",
          { answer: "1. The form must be signed by a doctor.\n2. The problem can be solved easily.\n3. These rules should be followed.\n4. The report has to be finished by Friday.\n5. The pills must be taken twice a day." },
        ),
        task(
          "speak-1",
          "Правила в пассиве",
          "speak",
          "~2 мин",
          "Скажи вслух четыре правила своей школы, работы или дома, используя must be, mustn't be, should be, can be.",
          { audio: ["Homework must be handed in on Friday.", "Phones mustn't be used during lessons.", "The classroom should be cleaned every day.", "These exercises can be done in pairs."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-03",
      title: "Have something done: услуги и действия других людей",
      summary: "Осваиваем конструкцию have + объект + V3: I had my hair cut yesterday. We are having the flat painted next week.",
      blocks: [
        p(
          "Конструкция have something done (have + объект + V3) говорит о том, что действие для нас выполняет кто-то другой — обычно специалист, которого мы наняли: I had my hair cut yesterday. — Вчера меня подстригли (я сходил в парикмахерскую). We are having the flat painted next week. — На следующей неделе нам будут красить квартиру. Меняется только глагол have (по временам), а смысловой глагол всегда стоит в третьей форме: have / has / had / will have / am having / have had + объект + V3.",
        ),
        table(
          ["Время", "Пример", "Перевод"],
          [
            { cells: ["Present Simple", "I have my hair cut every month.", "Я стригусь каждый месяц."], audio: ["I have my hair cut every month."] },
            { cells: ["Past Simple", "I had my hair cut yesterday.", "Вчера я подстригся."], audio: ["I had my hair cut yesterday."] },
            { cells: ["Future Simple", "We will have the flat painted next week.", "На следующей неделе нам покрасят квартиру."] },
            { cells: ["Present Continuous", "We are having the flat painted next week.", "На следующей неделе нам красят квартиру."], audio: ["We are having the flat painted next week."] },
            { cells: ["Present Perfect", "She has had her car repaired.", "Ей уже починили машину."] },
            { cells: ["Вопрос", "Did you have your hair cut? Where do you have your hair cut?", "Ты подстригся? Где ты стрижёшься?"] },
          ],
        ),
        note(
          "Главная ловушка: I cut my hair yesterday — «я сам подстриг себе волосы», а I had my hair cut yesterday — «меня подстригли». Нельзя говорить I had my hair cutted ✗ (V3 от cut — cut) или I had cut my hair at the salon, если имеешь в виду парикмахера. В вопросе и отрицании используем do / does / did: Did you have your hair cut? I didn't have my hair cut.",
        ),
        list([
          "have one's hair cut — подстричься: She had her hair cut short before the interview.",
          "have one's eyes tested — проверить зрение: I need to have my eyes tested.",
          "have a tooth filled — поставить пломбу: I had a tooth filled yesterday.",
          "have the roof repaired — починить крышу: They had the roof repaired after the storm.",
          "have the car serviced — провести техобслуживание: We're having the car serviced before the long trip.",
          "have a dress altered — ушить/переделать платье: She had her dress altered at the tailor's.",
        ]),
        quiz(
          [
            q("I ___ my hair cut yesterday.", ["had", "have", "did", "was"], 0, "Past Simple от have: I had my hair cut yesterday."),
            q("We are having the flat ___ next week.", ["painted", "paint", "painting", "to paint"], 0, "have + объект + V3: are having the flat painted."),
            q("Какое предложение означает, что стрижку сделал мастер?", ["I cut my hair yesterday.", "I had my hair cut yesterday.", "I was cut my hair yesterday.", "I had cut my hair yesterday."], 1, "have + объект + V3: I had my hair cut — меня подстригли. Остальные варианты либо значат, что стриг сам, либо содержат ошибку."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с have something done",
          "write",
          "~3 мин",
          "Перепиши предложения, используя have something done:\n1. A hairdresser cut my hair last week. → I… last week.\n2. A tailor altered my dress. → I…\n3. A mechanic serviced our car. → We…\n4. Workers repaired our roof last summer. → We…\n5. Someone will paint our house next month. → We…",
          { answer: "1. I had my hair cut last week.\n2. I had my dress altered.\n3. We had our car serviced.\n4. We had our roof repaired last summer.\n5. We will have our house painted next month." },
        ),
        task(
          "check-1",
          "Исправь ошибки в have something done",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I had cut my hair at the salon yesterday. (хочу сказать, что меня стриг мастер)\n2. She had her car repair last week.\n3. We are have the flat painted.\n4. He has had his eyes test.",
          { answer: "1. I had my hair cut at the salon yesterday.\n2. She had her car repaired last week.\n3. We are having the flat painted.\n4. He has had his eyes tested." },
        ),
        task(
          "speak-1",
          "Что мне делали",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о том, что тебе делали или будут делать специалисты: стрижка, зрение, ремонт, машина.",
          { audio: ["I had my hair cut at the salon last month.", "I need to have my eyes tested.", "We had the roof repaired last year.", "She is having her dress altered."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-04",
      title: "Get something done и have somebody do something",
      summary: "Осваиваем разговорный вариант get something done и конструкции have somebody do и get somebody to do.",
      blocks: [
        p(
          "Get something done (get + объект + V3) — разговорный синоним have something done: She got her car repaired. — Она починила машину. Если мы называем исполнителя, используем две конструкции. Have somebody do something — «поручить, организовать, чтобы кто-то сделал»: инфинитив без to. Get somebody to do something — «уговорить, добиться, чтобы кто-то сделал»: инфинитив с to. Сравни: I'll have the plumber fix the tap. (я договорился, он придёт) — I finally got my brother to help me. (я уговорил брата).",
        ),
        table(
          ["Конструкция", "Схема", "Пример"],
          [
            { cells: ["get something done", "get + объект + V3", "She got her car repaired at the garage near her office."], audio: ["She got her car repaired at the garage near her office."] },
            { cells: ["have somebody do", "have + человек + V1 (без to)", "I'll have the plumber fix the tap tomorrow."], audio: ["I'll have the plumber fix the tap tomorrow."] },
            { cells: ["get somebody to do", "get + человек + to + V1", "I finally got my brother to help me with the move."], audio: ["I finally got my brother to help me with the move."] },
            { cells: ["have somebody do (услуга)", "have + специалист + V1", "We had the handyman put up the shelves."], audio: ["We had the handyman put up the shelves."] },
            { cells: ["get somebody to do (уговорить)", "get + человек + to + V1", "Can you get the tailor to shorten these trousers?"], audio: ["Can you get the tailor to shorten these trousers?"] },
          ],
        ),
        note(
          "Ошибки: 1) после have перед вторым глаголом to не ставится — I'll have the plumber to fix the tap ✗ → have the plumber fix; 2) после get to обязательно нужно — I got my brother help me ✗ → got my brother to help me; 3) не путай get something done (услуга) и get somebody to do (убедить человека). Have somebody do чаще о профессиональных услугах, get somebody to do — о личной просьбе или уговорах.",
        ),
        list([
          "She got her car repaired at the garage near her office. — Она починила машину в гараже рядом с офисом.",
          "I'll have the plumber fix the tap tomorrow. — Завтра я попрошу сантехника починить кран.",
          "We had the handyman put up the shelves. — Мы попросили мастера повесить полки.",
          "I finally got my brother to help me with the move. — Я наконец уговорил брата помочь мне с переездом.",
          "Did you get your hair cut? — Ты подстригся?",
        ]),
        quiz(
          [
            q("She ___ her car repaired at the garage near her office.", ["got", "get", "getting", "was"], 0, "Get something done в Past Simple: She got her car repaired."),
            q("I'll have the plumber ___ the tap tomorrow.", ["fix", "to fix", "fixing", "fixed"], 0, "Have somebody do: инфинитив без to — have the plumber fix."),
            q("I finally got my brother ___ me with the move.", ["to help", "help", "helping", "helped"], 0, "Get somebody to do: инфинитив с to — got my brother to help."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки: get something done, have somebody do, get somebody to do",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. She got her car ___ (repair).\n2. I'll have the plumber ___ (fix) the tap.\n3. I finally got my brother ___ (help) me with the move.\n4. We had the handyman ___ (put up) the shelves.\n5. Can you get the tailor ___ (shorten) these trousers?\n6. Did you get your hair ___ (cut)?",
          { answer: "1. repaired\n2. fix\n3. to help\n4. put up\n5. to shorten\n6. cut" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I'll have the plumber to fix the tap.\n2. I got my brother help me.\n3. She got repair her car.\n4. We had the handyman to put up the shelves.",
          { answer: "1. I'll have the plumber fix the tap.\n2. I got my brother to help me.\n3. She got her car repaired.\n4. We had the handyman put up the shelves." },
        ),
        task(
          "speak-1",
          "Попросить и уговорить",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения: два с have somebody do (специалист) и два с get somebody to do (уговорил знакомого).",
          { audio: ["I'll have the plumber fix the tap.", "We had the handyman put up the shelves.", "I got my friend to help me move the sofa.", "She got her brother to drive her to the airport."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-05",
      title: "Have something done или сделать самому?",
      summary: "Учимся выбирать между самостоятельным действием и услугой: I cut my hair myself — I had my hair cut at the salon.",
      blocks: [
        p(
          "Одна и та же ситуация может быть описана двумя способами, и выбор зависит от того, кто выполняет действие. Если я делаю сам — обычный активный глагол (часто с myself / by hand): I cut my hair myself. — Я сам подстриг волосы. I painted the walls myself. — Я сам покрасил стены. Если работу выполняет специалист — have / get something done: I had my hair cut at the salon. — Меня подстригли в салоне. We had the flat painted. — Нам покрасили квартиру. Слова такого выбора: do-it-yourself (DIY), by hand, handmade, ready-made, custom-made, bespoke.",
        ),
        table(
          ["Ситуация", "Делаю сам", "Заказываю услугу"],
          [
            { cells: ["Стрижка", "I cut my hair myself.", "I had my hair cut at the salon."], audio: ["I cut my hair myself.", "I had my hair cut at the salon."] },
            { cells: ["Покраска стен", "We painted the walls ourselves.", "We had the walls painted."], audio: ["We painted the walls ourselves.", "We had the walls painted."] },
            { cells: ["Ремонт крыши", "My dad repaired the roof himself.", "They had the roof repaired."], audio: ["They had the roof repaired."] },
            { cells: ["Проверка зрения", "—", "I had my eyes tested at the optician's."] },
            { cells: ["Платье", "My mum made the dress herself.", "She had the dress made by a tailor."] },
            { cells: ["Мебель", "He built the shelves by hand. (DIY)", "They had the shelves put up by a handyman."] },
          ],
        ),
        note(
          "Ошибки: 1) I had my hair cut myself ✗ (если имеешь в виду салон) → I had my hair cut at the salon; 2) He cut his hair at the barber's ✗ → He had his hair cut at the barber's; 3) Для «сам» используй myself / ourselves: We painted the walls ourselves (не We painted the walls by ourselves, хотя в разговорной речи встречается). Выражение by hand — «вручную»: These chairs are made by hand.",
        ),
        list([
          "do-it-yourself (DIY) — «сделай сам»: He is a big fan of do-it-yourself and has painted the whole flat himself.",
          "by hand — вручную: The chairs are made by hand, so each one is unique.",
          "handmade — ручной работы: She gave me a handmade card.",
          "custom-made / bespoke — сделанный на заказ: He wears custom-made suits that fit him perfectly.",
          "ready-made — готовый (не на заказ): Ready-made curtains are much cheaper.",
        ]),
        quiz(
          [
            q("Какое предложение означает «Я сам покрасил стены»?", ["I painted the walls myself.", "I had the walls painted.", "I got the walls painted.", "I was painted the walls."], 0, "Действие совершаю сам → обычный активный глагол + myself: I painted the walls myself."),
            q("Last Saturday I ___ at the salon on the corner.", ["had my hair cut", "cut my hair", "had cut my hair", "was cut my hair"], 0, "Услуга в прошлом: had my hair cut (have + объект + V3)."),
            q("We didn't decorate the flat ourselves — we ___.", ["had it decorated", "had decorated it", "decorated it", "got decorate it"], 0, "Have something done в Past Simple: we had it decorated."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сам или чужими руками?",
          "write",
          "~3 мин",
          "Заполни пропуски, выбрав have something done или самостоятельное действие:\n1. I ___ (not / cook) dinner — we ___ (have) a pizza delivered.\n2. My dad is good at DIY: he ___ (build) the shelves himself.\n3. She never cuts her own hair: she ___ (have) her hair cut at the salon.\n4. The roof is leaking — we must ___ (repair) it.\n5. This dress isn't ready-made — I ___ (have) it made by a tailor.",
          { answer: "1. didn't cook / had\n2. built\n3. has\n4. have it repaired\n5. had" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I had my hair cut myself at the salon.\n2. She had her nails do yesterday.\n3. He cut his hair at the barber's. (хочу сказать, что стриг мастер)\n4. We had the walls painted ourselves.",
          { answer: "1. I had my hair cut at the salon.\n2. She had her nails done yesterday.\n3. He had his hair cut at the barber's.\n4. We painted the walls ourselves." },
        ),
        task(
          "speak-1",
          "Что я делаю сам, а что — нет",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения: два о том, что ты делаешь сам (myself / by hand / DIY), и два о том, что для тебя делают специалисты (have something done).",
          { audio: ["I usually paint the walls myself.", "My brother is good at DIY — he made the shelves by hand.", "I had my hair cut at the salon yesterday.", "I need to have my laptop repaired."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-06",
      title: "Зачем нужен пассив: исполнитель неизвестен или неважен",
      summary: "Узнаём, когда пассив уместнее актива: исполнитель неизвестен, очевиден или неважен, а главное — само действие и результат.",
      blocks: [
        p(
          "Пассив нужен не только ради грамматики. Мы выбираем его, когда исполнитель действия неизвестен (My bike was stolen last night — кто украл, неизвестно), неважен или очевиден из ситуации (English is spoken here; The classroom is cleaned every morning), а также когда хотим поставить в центр внимания само действие или его результат. Исполнителя добавляем с помощью by, только если он действительно важен: The window was broken by the storm.",
        ),
        table(
          ["Зачем пассив", "Пример", "Комментарий"],
          [
            { cells: ["Исполнитель неизвестен", "My bike was stolen last night.", "Кто украл — неизвестно."], audio: ["My bike was stolen last night."] },
            { cells: ["Исполнитель неважен", "English is spoken here.", "Важно, на каком языке говорят, а не кто."], audio: ["English is spoken here."] },
            { cells: ["Исполнитель очевиден", "The classroom is cleaned every evening.", "Понятно, что уборщики / дежурные."] },
            { cells: ["Акцент на результате", "The road is being repaired at the moment.", "Важно состояние дороги."], audio: ["The road is being repaired at the moment."] },
            { cells: ["Объявления и правила", "Special offers are displayed in the window.", "Официальный, нейтральный стиль."] },
            { cells: ["Исполнитель важен → by", "The window was broken by the storm.", "Без by смысл будет неполным."] },
          ],
        ),
        note(
          "Ошибки: 1) лишнее by — English is spoken by people here ✗ → English is spoken here; 2) неправильный порядок слов — It was stolen my bike ✗ → My bike was stolen; 3) забытое согласование — The results was announced ✗ → The results were announced; 4) пассив от непереходного глагола — The accident was happened ✗ → The accident happened.",
        ),
        list([
          "My bike was stolen last night. — Вчера ночью у меня украли велосипед.",
          "English is spoken here. — Здесь говорят по-английски.",
          "The road is being repaired at the moment. — Дорогу сейчас ремонтируют.",
          "The results will be announced tomorrow. — Результаты объявят завтра.",
          "Special offers are displayed in the window. — В витрине выставлены специальные предложения.",
        ]),
        quiz(
          [
            q("My bike ___ last night.", ["was stolen", "stole", "was stole", "has stolen"], 0, "Past Simple Passive: was + V3 — was stolen. Исполнитель неизвестен."),
            q("English ___ here.", ["is spoken", "speaks", "is speaking", "was speaking"], 0, "Present Simple Passive: is spoken — «здесь говорят по-английски»."),
            q("В каком предложении исполнитель действия неважен и «by…» не нужен?", ["The window was broken by the storm.", "Special offers are displayed in the window.", "This novel was written by Tolstoy.", "The cake was made by my mum."], 1, "В объявлении о специальных предложениях важно, что они выставлены, а кто именно это сделал — неважно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши в пассив, фокусируясь на результате",
          "write",
          "~3 мин",
          "Перепиши предложения в пассиве:\n1. Someone stole my bike last night. → My bike…\n2. People speak English here. → English…\n3. They are repairing the road at the moment. → The road…\n4. Someone will announce the results tomorrow. → The results…\n5. They have cancelled the flight. → The flight…",
          { answer: "1. My bike was stolen last night.\n2. English is spoken here.\n3. The road is being repaired at the moment.\n4. The results will be announced tomorrow.\n5. The flight has been cancelled." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It was stolen my bike.\n2. English speaks here.\n3. The road is repair at the moment.\n4. The results will announce tomorrow.",
          { answer: "1. My bike was stolen.\n2. English is spoken here.\n3. The road is being repaired at the moment.\n4. The results will be announced tomorrow." },
        ),
        task(
          "speak-1",
          "Объявления и правила в пассиве",
          "speak",
          "~2 мин",
          "Представь, что ты делаешь объявление для гостей своего города или школы. Скажи вслух четыре фразы в пассиве.",
          { audio: ["English is spoken here.", "Phones mustn't be used in the library.", "The museum is closed on Mondays.", "The results will be announced on Friday."] },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-07",
      title: "Планы и проблемы с услугами: ремонт, стрижка, доставка",
      summary: "Осваиваем лексику услуг и ремонта: handyman, carpenter, tailor, optician, dry-cleaner, warranty, faulty, replacement, maintenance, installation.",
      blocks: [
        p(
          "В повседневной жизни мы постоянно имеем дело с услугами: ремонт, стрижка, химчистка, доставка. Полезная лексика: handyman (мастер на все руки), carpenter (столяр), tailor (портной), optician (оптометрист), dry-cleaner (химчистка), alteration (переделка), makeover (преображение), installation (установка), inspection (осмотр), maintenance (обслуживание), warranty (гарантия), faulty (неисправный), replacement (замена). Конструкции: need to have my laptop repaired, had the sofa delivered, have the dress altered, have the car serviced.",
        ),
        table(
          ["Проблема", "Что делать / что сказать"],
          [
            { cells: ["Кран протекает", "I'll have a handyman fix it. / I'll have it repaired."], audio: ["I'll have a handyman fix it."] },
            { cells: ["Ноутбук неисправен, но на гарантии", "It's still under warranty, so I'll ask for a replacement."], audio: ["It's still under warranty, so I'll ask for a replacement."] },
            { cells: ["Глаза устают при чтении", "I need to have my eyes tested at the optician's."] },
            { cells: ["Пиджак велик", "I'll have it altered at the tailor's."] },
            { cells: ["Пальто в пятнах", "I'll take it to the dry-cleaner's — it needs dry cleaning."] },
            { cells: ["Нужна новая кухня", "We're having a new kitchen installed. (installation)"], audio: ["We're having a new kitchen installed."] },
            { cells: ["Машине нужно ТО", "We're having the car serviced before the trip."] },
            { cells: ["Диван куплен", "We had the sofa delivered on Saturday."], audio: ["We had the sofa delivered on Saturday."] },
          ],
        ),
        note(
          "Полезные сочетания: under warranty — на гарантии; a faulty product — неисправный товар; a free replacement — бесплатная замена; regular maintenance — регулярное обслуживание; at short notice — в последний момент; while you wait — не отходя от кассы. Не путай warranty (гарантия производителя на товар) и guarantee (обещание, ручательство).",
        ),
        list([
          "The installation of the new heating system will take three days. — Установка новой системы отопления займёт три дня.",
          "The car passed the inspection without any problems. — Машина прошла осмотр без проблем.",
          "The machine needs regular maintenance to work properly. — Машине нужно регулярное обслуживание.",
          "We managed to get a plumber at short notice. — Нам удалось найти сантехника в последний момент.",
          "You can have your watch repaired while you wait. — Часы можно починить, пока вы ждёте.",
        ]),
        quiz(
          [
            q("The laptop is still under ___, so the repair is free.", ["warranty", "maintenance", "inspection", "installation"], 0, "under warranty — «на гарантии»."),
            q("The shop replaced the ___ kettle without any questions.", ["faulty", "fault", "faulted", "faultily"], 0, "faulty — «неисправный, с браком»: a faulty kettle."),
            q("Your suit is too big — you should have it ___ at the tailor's.", ["altered", "alter", "altering", "to alter"], 0, "have + объект + V3: have it altered — «ушить, переделать»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери решение для каждой ситуации",
          "write",
          "~3 мин",
          "Напиши, что нужно сделать в каждой ситуации, используя have something done или лексику урока:\n1. My eyes hurt when I read. → I need to…\n2. The tap in the kitchen is leaking. → I'll have…\n3. My winter coat has a stain. → I'll take it to…\n4. My laptop is faulty, but it's still under warranty. → I'll ask for…\n5. My dress is too long. → I'll have…\n6. Our car is due for a service. → We're having…",
          { answer: "1. I need to have my eyes tested at the optician's.\n2. I'll have a handyman fix it. / I'll have it repaired.\n3. I'll take it to the dry-cleaner's — it needs dry cleaning.\n4. I'll ask for a replacement.\n5. I'll have it altered at the tailor's.\n6. We're having the car serviced." },
        ),
        task(
          "speak-1",
          "Что мне нужно сделать",
          "speak",
          "~2 мин",
          "Расскажи вслух о четырёх услугах, которые тебе нужны или которые ты недавно получил. Используй have something done, get something done и слова из таблицы.",
          { audio: ["I need to have my eyes tested.", "My laptop is faulty, so I'm going to ask for a replacement.", "I had my dress altered at the tailor's.", "We had the sofa delivered on Saturday."] },
        ),
        task(
          "listen-1",
          "Какая услуга нужна?",
          "listen",
          "~2 мин",
          "Послушай четыре ситуации и скажи, какая услуга нужна человеку в каждой из них.",
          { audio: ["My phone won't charge, and it's still under warranty.", "My hair is too long, and I have an interview on Monday.", "There's a big stain on my winter coat.", "Our roof is leaking after the storm."], answer: "1. Ремонт или бесплатная замена по гарантии (have the phone repaired / ask for a replacement).\n2. Стрижка (have one's hair cut).\n3. Химчистка (dry cleaning at the dry-cleaner's).\n4. Ремонт крыши (have the roof repaired)." },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-08",
      title: "Описываю процесс или ситуацию в пассиве (5–6 предложений)",
      summary: "Учимся описывать процессы и правила в Present Simple Passive: Every morning the classroom is cleaned, the windows are opened…",
      blocks: [
        p(
          "Описание процесса — идеальная задача для пассива: нам неважно, кто именно выполняет каждый шаг, важно, что и в каком порядке происходит. Используем Present Simple Passive (is / are + V3) для регулярных процессов и Present Continuous Passive (is / are being + V3) для того, что происходит сейчас: Every morning the classroom is cleaned, the windows are opened and the chairs are put in order. — Каждое утро класс убирают, окна открывают, а стулья ставят в порядок.",
        ),
        list(
          [
            "1) Общее правило: Every morning / Every day / In our office, …",
            "2) Первый шаг: First, the letters are sorted.",
            "3) Следующий шаг: Then / After that, the parcels are wrapped and labelled.",
            "4) Требования и правила: All forms must be signed. / The room should be cleaned.",
            "5) Что происходит сейчас: At the moment, the roof is being repaired.",
            "6) Завершение: Finally, the lights are turned off and the doors are locked.",
          ],
          true,
        ),
        table(
          ["Связка / время", "Пример"],
          [
            { cells: ["Every morning…", "Every morning the classroom is cleaned and the windows are opened."], audio: ["Every morning the classroom is cleaned and the windows are opened."] },
            { cells: ["First, …", "First, the letters are sorted by machine."], audio: ["First, the letters are sorted by machine."] },
            { cells: ["Then / After that, …", "Then the parcels are wrapped and labelled."], audio: ["Then the parcels are wrapped and labelled."] },
            { cells: ["must be / should be + V3", "All the documents must be checked twice."] },
            { cells: ["is / are being + V3 (сейчас)", "At the moment, the road is being repaired."], audio: ["At the moment, the road is being repaired."] },
            { cells: ["Finally, …", "Finally, the lights are turned off."] },
          ],
        ),
        note(
          "Ошибки: 1) актив вместо пассива — Every morning the classroom cleans ✗ → is cleaned; 2) инфинитив вместо V3 — The letters are sort ✗ → are sorted; 3) путают Present Simple Passive (is repaired — обычно, регулярно) и Present Continuous Passive (is being repaired — прямо сейчас); 4) забывают, что пассив не образуется от непереходных глаголов.",
        ),
        quiz(
          [
            q("Every morning the classroom ___ and the windows ___.", ["is cleaned / are opened", "cleans / opens", "is cleaned / is opened", "was cleaned / were opened"], 0, "Present Simple Passive: classroom (ед. ч.) → is cleaned, windows (мн. ч.) → are opened."),
            q("At the moment, the road ___.", ["is being repaired", "is repaired", "repairs", "is repairing"], 0, "Действие происходит сейчас: Present Continuous Passive — is being repaired."),
            q("First, the letters ___ and then they ___ to the offices.", ["are sorted / are delivered", "sort / deliver", "are sorted / deliver", "sorted / are delivered"], 0, "Обе части в Present Simple Passive: are sorted … are delivered."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши процесс в пассиве",
          "write",
          "~4 мин",
          "Опиши 5–6 предложениями любой процесс (например, «Как доставляют посылку» или «Как убирают наш класс»). Используй Present Simple Passive, слова First, Then, After that, Finally и хотя бы одну конструкцию с must be / should be.",
          { answer: "Образец: Every day our classroom is cleaned after the last lesson. First, the chairs are put on the desks and the floor is swept. Then the blackboard is wiped and the rubbish is taken out. After that, the windows are opened to let in fresh air. Finally, the lights are turned off and the door is locked. The classroom should be kept clean at all times." },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании процесса",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Every morning the classroom cleans.\n2. The letters are sort and delivered.\n3. At the moment the roof is repair.\n4. Then the boxes are carry to the van.",
          { answer: "1. Every morning the classroom is cleaned.\n2. The letters are sorted and delivered.\n3. At the moment the roof is being repaired.\n4. Then the boxes are carried to the van." },
        ),
        task(
          "listen-1",
          "Расставь шаги по порядку",
          "listen",
          "~2 мин",
          "Послушай описание процесса и выпиши шаги в правильном порядке.",
          { audio: ["First, the parcel is checked at the desk. Then it is wrapped and labelled. After that, it is scanned and put into the van. Finally, it is delivered to the customer's address."], answer: "1. The parcel is checked at the desk.\n2. It is wrapped and labelled.\n3. It is scanned and put into the van.\n4. It is delivered to the customer's address." },
        ),
      ],
    },
    {
      itemId: "b2a-passive-causative-09",
      title: "Пишу текст «Что мне сделали / сделают»",
      summary: "Собираем всё вместе: пишем 5–6 предложений о том, какие услуги нам оказали и какие предстоят.",
      blocks: [
        p(
          "Текст «Что мне сделали / сделают» строится вокруг конструкции have something done. Начни с того, что уже сделали (Last week I had my bike repaired and my room redecorated), продолжи тем, что сделали в прошлом недавно или что пошло не так (my laptop was faulty, so I asked for a replacement), а закончи планами на будущее (Next month I'm getting my hair cut; We're having the roof repaired). Объём — 5–6 предложений.",
        ),
        list(
          [
            "1) Недавнее прошлое: Last week / Last month I had my bike repaired.",
            "2) Ещё одна услуга: I also got my hair cut / had my eyes tested.",
            "3) Проблема и решение: My laptop was faulty, but it was still under warranty, so I asked for a replacement.",
            "4) Планы: Next month I'm having my hair cut / We're having the flat redecorated.",
            "5) В процессе: At the moment we are having a new kitchen installed.",
            "6) Вывод: It feels great to have everything done. / I can't wait to see the result!",
          ],
          true,
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["Last week I had my… + V3", "на прошлой неделе мне…", "Last week I had my bike repaired."], audio: ["Last week I had my bike repaired."] },
            { cells: ["I got my… + V3", "я починил / мне сделали (разг.)", "I got my hair cut short before the interview."], audio: ["I got my hair cut short before the interview."] },
            { cells: ["Next month I'm having… + V3", "в следующем месяце мне…", "Next month I'm having my eyes tested."], audio: ["Next month I'm having my eyes tested."] },
            { cells: ["We're having… + V3", "нам делают…", "We're having a new kitchen installed."] },
            { cells: ["It's still under warranty", "ещё на гарантии", "It's still under warranty, so the repair is free."] },
            { cells: ["I can't wait to see the result", "не могу дождаться результата", "I can't wait to see the result!"] },
          ],
        ),
        note(
          "Перед сдачей проверь: 1) после have / get идёт объект, а затем V3 — had my bike repaired (не had repaired my bike); 2) если действие выполняешь сам, пассив не нужен — I repaired my bike myself; 3) V3 не меняется по временам — cut → cut, put → put; 4) для планов используй Present Continuous: I'm having my hair cut next week (не I have my hair cut next week, если речь о конкретном дне).",
        ),
        quiz(
          [
            q("Last week I ___ my bike repaired.", ["had", "did", "was", "have"], 0, "Have something done в Past Simple: I had my bike repaired."),
            q("Next month I'm ___ my eyes tested.", ["having", "have", "had", "to have"], 0, "План на будущее: Present Continuous — I'm having my eyes tested."),
            q("Какое предложение написано без ошибки?", ["We had our living room redecorated last summer.", "We had our living room redecorate last summer.", "We were had our living room redecorated last summer.", "We had our living room redecorating last summer."], 0, "Have + объект + V3: had our living room redecorated."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Что мне сделали / сделают»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о том, какие услуги тебе недавно оказали (ремонт, стрижка, доставка, химчистка) и что планируешь сделать в ближайшее время. Используй have something done, get something done, have somebody do и не меньше трёх слов из словаря урока.",
          { answer: "Образец: Last week I had my bike repaired and my room redecorated. I also got my hair cut short before the holidays. My laptop was faulty, but it was still under warranty, so I asked for a replacement. Next month I'm having my eyes tested, and my parents are having the car serviced before our trip. At the moment we are having a new kitchen installed. It feels great to have everything done, and I can't wait to see the result!" },
        ),
        task(
          "speak-1",
          "Расскажи, что тебе сделали",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая. Обрати внимание на произношение V3: repaired /rɪˈpeəd/, altered /ˈɔːltəd/, delivered /dɪˈlɪvəd/.",
          { audio: ["Last week I had my bike repaired and my room redecorated.", "I got my hair cut short before the holidays.", "Next month I'm having my eyes tested.", "It feels great to have everything done."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый вариант — «Что мне сделают перед поездкой» (машина, волосы, одежда, документы), используя не меньше четырёх конструкций have / get something done.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
