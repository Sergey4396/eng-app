// Урок B1.2 · Тема «Обязанности и запреты» (rules-obligations).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const RULES_OBLIGATIONS_LESSON: CourseLesson = {
  slug: "rules-obligations",
  title: "Обязанности и запреты",
  subtitle:
    "Говорим о правилах, обязанностях и разрешениях: must и have to, mustn't и don't have to, should, be allowed to и слова для описания школьных, рабочих и домашних правил.",
  sections: [
    {
      itemId: "b1b-rules-obligations-01",
      title: "Must: личная необходимость и строгие правила",
      summary: "Используем must + инфинитив для личной необходимости, строгих правил и сильных рекомендаций.",
      blocks: [
        p(
          "Модальный глагол must + инфинитив без to выражает личную необходимость («мне нужно, я сам считаю важным») или строгое правило, закон, требование («так положено, иначе нельзя»). Он одинаков для всех лиц: I must, he must, they must — без -s и без to. Например: I must call my mum tonight. You must wear a helmet here.",
        ),
        table(
          ["Значение", "Пример", "Перевод"],
          [
            { cells: ["Личная необходимость", "I must call my mum tonight.", "Мне нужно позвонить маме сегодня вечером."], audio: ["I must call my mum tonight."] },
            { cells: ["Строгое правило или закон", "You must wear a helmet here.", "Здесь ты должен быть в шлеме."], audio: ["You must wear a helmet here."] },
            { cells: ["Правило в школе", "Students must be quiet in the library.", "В библиотеке ученики должны соблюдать тишину."], audio: ["Students must be quiet in the library."] },
            { cells: ["Сильная рекомендация", "You must see a doctor.", "Тебе обязательно нужно показаться врачу."], audio: ["You must see a doctor."] },
            { cells: ["Вопрос и краткий ответ", "Must I pay now? — Yes, you must.", "Мне нужно платить сейчас? — Да."], audio: ["Must I pay now? Yes, you must."] },
          ],
        ),
        note(
          "После must глагол стоит без to и без окончаний: He must go. (не He musts go, не He must to go). Отрицание mustn't означает запрет — «нельзя, запрещено», и мы подробно разберём его в разделе 3. У must нет формы прошедшего времени: чтобы сказать «мне пришлось», используем had to. В вопросах наряду с Must I…? в разговорной речи чаще звучит Do I have to…?",
        ),
        list([
          "I must call my mum tonight. — Мне нужно позвонить маме сегодня вечером.",
          "You must wear a helmet here. — Здесь ты должен быть в шлеме.",
          "We must be quiet in the library. — В библиотеке мы должны соблюдать тишину.",
          "He must finish his project today. — Ему нужно закончить проект сегодня.",
          "You must see this exhibition — it's amazing! — Тебе обязательно нужно увидеть эту выставку — она потрясающая!",
        ]),
        quiz(
          [
            q("I ___ call my mum tonight — it's her birthday.", ["must to", "must", "musts", "am must"], 1, "После must глагол стоит без to и без -s: I must call."),
            q("You ___ wear a helmet here. It's the law.", ["must to", "musts", "are must", "must"], 3, "Строгое правило или закон: You must wear a helmet here."),
            q("Выбери правильное предложение со строгим правилом в библиотеке.", ["Students must to be quiet in the library.", "Students musts be quiet in the library.", "Students must be quiet in the library.", "Students must are quiet in the library."], 2, "must + be (без to, без -s): Students must be quiet in the library."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Пять предложений с must",
          "write",
          "~3 мин",
          "Напиши 5 предложений с must: два о своих личных делах на сегодня, два строгих правила в школе или городе и одно сильную рекомендацию другу.",
          { answer: "Образец: I must finish my homework tonight. I must call my grandma. Students must arrive at school before 8:30. You must wear a helmet on this road. You must see this film — it's great!" },
        ),
        task(
          "speak-1",
          "Что ты должен сделать сегодня",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения с must о том, что тебе нужно сделать сегодня или на этой неделе.",
          { audio: ["I must finish my homework tonight.", "I must call my grandma.", "We must be quiet in the library.", "You must wear a helmet here."] },
        ),
        task(
          "check-1",
          "Исправь ошибки с must",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He musts go home now.\n2. You must to wear a helmet here.\n3. Students must are quiet in the library.\n4. I musted call my mum yesterday.",
          { answer: "1. He must go home now.\n2. You must wear a helmet here.\n3. Students must be quiet in the library.\n4. I had to call my mum yesterday. (у must нет прошедшего времени)" },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-02",
      title: "Have to: внешние обязанности и правила",
      summary: "Используем have to / has to / had to для обязанностей, которые идут извне: правила школы, законы, требования других людей.",
      blocks: [
        p(
          "Have to + инфинитив тоже означает «быть должным, вынужденным», но в отличие от must это чаще обязанность, которая приходит извне: правила школы, законы, требования родителей, начальства или обстоятельств. Have to меняется по лицам и временам: I have to…, she has to…, we had to…, they will have to….",
        ),
        table(
          ["Форма", "Пример", "Перевод"],
          [
            { cells: ["have to (I, you, we, they)", "I have to wear a uniform at school.", "Я должна носить форму в школе."], audio: ["I have to wear a uniform at school."] },
            { cells: ["has to (he, she, it)", "She has to get up early every day.", "Ей приходится вставать рано каждый день."], audio: ["She has to get up early every day."] },
            { cells: ["don't / doesn't have to", "We don't have to do homework today.", "Нам не обязательно делать домашнюю работу сегодня."], audio: ["We don't have to do homework today."] },
            { cells: ["Do / Does … have to…?", "Does he have to work on Saturday?", "Ему обязательно работать в субботу?"], audio: ["Does he have to work on Saturday?"] },
            { cells: ["had to (прошедшее время)", "I had to stay at home yesterday.", "Вчера мне пришлось остаться дома."], audio: ["I had to stay at home yesterday."] },
            { cells: ["will have to (будущее)", "You will have to try again.", "Тебе придётся попробовать ещё раз."], audio: ["You will have to try again."] },
          ],
        ),
        note(
          "Вопрос с have to строится через do / does / did: Does she have to get up early? (не Has she to…). В третьем лице единственного числа — has to: He has to wear a uniform. В прошедшем времени had to подходит для всех лиц: I had to…, she had to…. После have to глагол стоит без to: have to wear (не have to wearing).",
        ),
        list([
          "I have to wear a uniform at school. — Мне приходится носить форму в школе.",
          "She has to get up early every day. — Ей приходится вставать рано каждый день.",
          "We don't have to do homework today. — Нам не обязательно делать домашнюю работу сегодня.",
          "Does he have to work on Saturday? — Ему обязательно работать в субботу?",
          "I had to stay at home yesterday because I was ill. — Вчера мне пришлось остаться дома, потому что я болел.",
        ]),
        quiz(
          [
            q("She ___ get up early every day because her school starts at eight.", ["have to", "has to", "hasto", "is have to"], 1, "Третье лицо единственного числа: she has to get up."),
            q("___ you have to work on Saturday?", ["Do", "Does", "Are", "Have"], 0, "Вопрос с have to строится через do: Do you have to work…?"),
            q("I ___ stay at home yesterday because I was ill.", ["have to", "has to", "must", "had to"], 3, "Прошедшее время для всех лиц — had to: I had to stay at home."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Обязанности извне",
          "write",
          "~3 мин",
          "Напиши 4 предложения с have to / has to / had to о себе, друге или подруге и о вчерашнем дне. Одна обязанность должна идти из школы, одна — из семьи.",
          { answer: "Образец: I have to wear a uniform at school. My sister has to help with the housework. We don't have to go to school on Saturday. Yesterday I had to get up early because my mum had an early shift." },
        ),
        task(
          "speak-1",
          "Вопросы с have to",
          "speak",
          "~2 мин",
          "Послушай примеры и задай вслух 4 вопроса с have to разным людям: о работе, учёбе, домашних делах и правилах в их семье.",
          { audio: ["Do you have to wear a uniform at school?", "Does your sister have to get up early?", "Did you have to do homework yesterday?", "Will you have to take exams in June?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки с have to",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. She have to get up early every day.\n2. Does she has to work on Saturday?\n3. I had to staying at home yesterday.\n4. He has to wears a uniform.",
          { answer: "1. She has to get up early every day.\n2. Does she have to work on Saturday?\n3. I had to stay at home yesterday.\n4. He has to wear a uniform." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-03",
      title: "Must и have to; mustn't и don't have to",
      summary: "Учимся различать must и have to, а также запрет mustn't и отсутствие необходимости don't have to.",
      blocks: [
        p(
          "Must и have to близки по значению, но must чаще выражает личную необходимость или строгое правило от самого говорящего, а have to — обязанность, которая исходит от других людей или обстоятельств. Гораздо важнее разница в отрицаниях: mustn't — «нельзя, запрещено», а don't have to — «не обязательно, не нужно».",
        ),
        table(
          ["Форма", "Значение", "Пример", "Перевод"],
          [
            ["must", "личная необходимость, строгое правило", "You must wear a seatbelt.", "Ты должен пристегнуться."],
            ["have to", "внешняя обязанность, правило извне", "I have to wear a uniform at school.", "Мне приходится носить форму в школе."],
            ["mustn't", "запрет: нельзя, запрещено", "You mustn't park here.", "Здесь нельзя парковаться."],
            ["don't have to", "не обязательно, нет необходимости", "You don't have to come.", "Тебе не обязательно приходить."],
            ["doesn't have to", "не обязательно (he / she)", "She doesn't have to cook tonight.", "Ей не нужно сегодня готовить."],
            ["didn't have to", "не пришлось (прошлое)", "We didn't have to wait.", "Нам не пришлось ждать."],
          ],
        ),
        note(
          "Запомни пары-ловушки: You mustn't park here. (парковка запрещена) ≠ You don't have to park here. (можешь не парковаться, это не обязательно). У must нет прошедшего времени: «вчера мне пришлось» — I had to… (не I musted). После mustn't и don't have to глагол стоит без to: You mustn't smoke. You don't have to come.",
        ),
        list([
          "You mustn't park here. — Здесь нельзя парковаться. (запрещено)",
          "You don't have to come. — Тебе не обязательно приходить. (можешь не приходить)",
          "You must wear a seatbelt. — Ты должен быть пристёгнут.",
          "I have to wear a uniform at school. — Мне приходится носить форму в школе.",
          "We didn't have to wait — the bus came at once. — Нам не пришлось ждать — автобус пришёл сразу.",
        ]),
        quiz(
          [
            q("You ___ park here. It's a no-parking zone.", ["don't have to", "haven't to", "mustn't", "must not to"], 2, "Запрет: mustn't park here."),
            q("It's a holiday tomorrow, so you ___ get up early.", ["mustn't", "don't have to", "haven't to", "must not"], 1, "Нет необходимости вставать рано: don't have to get up early."),
            q("I ___ get up early yesterday because my train left at six.", ["must", "musted", "have to", "had to"], 3, "В прошедшем времени вместо must используем had to: I had to get up early."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Mustn't или don't have to?",
          "write",
          "~3 мин",
          "Выбери правильный вариант:\n1. You (mustn't / don't have to) smoke here — it's a hospital.\n2. It's Saturday, so I (mustn't / don't have to) get up early.\n3. You (mustn't / don't have to) tell anyone — it's a secret.\n4. You (mustn't / don't have to) bring anything — we have everything.",
          { answer: "1. mustn't\n2. don't have to\n3. mustn't\n4. don't have to" },
        ),
        task(
          "speak-1",
          "Запрет или необязательно?",
          "speak",
          "~2 мин",
          "Послушай пары предложений и объясни по-русски разницу между ними. Затем повтори каждое предложение вслух.",
          { audio: ["You mustn't park here. You don't have to park here.", "You mustn't come. You don't have to come.", "She mustn't cook tonight. She doesn't have to cook tonight."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в правилах",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. You mustn't to park here.\n2. You don't have to park here — it's a no-parking zone!\n3. He musts wear a uniform.\n4. She doesn't has to cook tonight.",
          { answer: "1. You mustn't park here.\n2. You mustn't park here — it's a no-parking zone!\n3. He must wear a uniform.\n4. She doesn't have to cook tonight." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-04",
      title: "Should и shouldn't: советы и рекомендации",
      summary: "Даём советы и рекомендации с should и shouldn't и отличаем их от строгих обязанностей must и have to.",
      blocks: [
        p(
          "Should + инфинитив без to используется для совета, рекомендации или выражения мнения: «следует, стоит». Shouldn't (= should not) — «не следует, не стоит». В отличие от must и have to, should не говорит о строгой обязанности: если ты не последуешь совету, ничего страшного не случится. Should одинаков для всех лиц: I should, he should, they should.",
        ),
        table(
          ["Ситуация", "Совет", "Перевод"],
          [
            { cells: ["Ты плохо себя чувствуешь", "You should see a doctor.", "Тебе следует показаться врачу."], audio: ["You should see a doctor."] },
            { cells: ["Ешь много сладкого", "You shouldn't eat so much sugar.", "Тебе не следует есть столько сахара."], audio: ["You shouldn't eat so much sugar."] },
            { cells: ["Ты устал", "You should get more sleep.", "Тебе стоит больше спать."], audio: ["You should get more sleep."] },
            { cells: ["Просишь совета", "Should I talk to her? — Yes, you should.", "Мне стоит с ней поговорить? — Да, стоит."], audio: ["Should I talk to her? Yes, you should."] },
            { cells: ["Друг не извинился", "He should apologise to her.", "Ему следует извиниться перед ней."], audio: ["He should apologise to her."] },
            { cells: ["Не опаздывай", "We shouldn't be late.", "Нам не стоит опаздывать."], audio: ["We shouldn't be late."] },
          ],
        ),
        note(
          "После should — глагол без to и без -s: You should see… (не You should to see, не He shoulds). Сравни силу: You must wear a helmet here. (строгое правило, нельзя иначе) — You should wear a helmet here. (совет). Вопрос Should I…? используют, когда просят совета: Should I call him? — Yes, you should. / No, you shouldn't.",
        ),
        list([
          "You should see a doctor. — Тебе следует показаться врачу.",
          "You shouldn't eat so much sugar. — Тебе не стоит есть столько сахара.",
          "You should get more sleep. — Тебе стоит больше спать.",
          "Should I talk to her? — Yes, you should. — Мне стоит с ней поговорить? — Да, стоит.",
          "He should apologise to her. — Ему следует извиниться перед ней.",
        ]),
        quiz(
          [
            q("You don't look well. You ___ see a doctor.", ["should to", "shoulds", "are should", "should"], 3, "should + глагол без to: You should see a doctor."),
            q("You ___ eat so much sugar — it's bad for your teeth.", ["shouldn't", "don't should", "shouldn't to", "not should"], 0, "Отрицательный совет: shouldn't eat."),
            q("___ I talk to her about the problem? I'm not sure.", ["Do should", "Should", "Am should", "Shoulds"], 1, "Вопрос за советом: Should I talk to her…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай пять советов",
          "write",
          "~3 мин",
          "Дай по одному совету (should / shouldn't) человеку, который: 1) плохо спит; 2) ест много фастфуда; 3) ссорится с друзьями; 4) не понимает новую тему; 5) устал от учёбы.",
          { answer: "Образец: 1. You should go to bed earlier.\n2. You shouldn't eat so much fast food.\n3. You should apologise and talk to them calmly.\n4. You should ask your teacher for help.\n5. You should take a break and do something you enjoy." },
        ),
        task(
          "speak-1",
          "Should I…?",
          "speak",
          "~2 мин",
          "Послушай примеры и задай вслух 4 вопроса с Should I…? в разных ситуациях (купить новый телефон, поговорить с родителями, пойти на тренировку, взять академический перерыв).",
          { audio: ["Should I buy a new phone?", "Should I talk to my parents about it?", "Should I go to training today?", "Should I take a break from studying?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки со should",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. You should to see a doctor.\n2. He shoulds apologise to her.\n3. You don't should eat so much sugar.\n4. Should I to talk to her?",
          { answer: "1. You should see a doctor.\n2. He should apologise to her.\n3. You shouldn't eat so much sugar.\n4. Should I talk to her?" },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-05",
      title: "Be allowed to: разрешение",
      summary: "Говорим о разрешении и запрете с конструкцией be allowed to + инфинитив.",
      blocks: [
        p(
          "Конструкция be allowed to + инфинитив означает «иметь разрешение что-то делать» (или «не иметь разрешения» в отрицании). Глагол be меняется по лицам и временам: I am allowed to…, he is allowed to…, we are allowed to…, we were allowed to…. Отрицание: isn't / aren't / wasn't / weren't allowed to. Вопрос: Am I allowed to…? / Are we allowed to…?",
        ),
        table(
          ["Форма", "Пример", "Перевод"],
          [
            { cells: ["Утверждение", "We are allowed to use phones during the break.", "Нам разрешено пользоваться телефонами на перемене."], audio: ["We are allowed to use phones during the break."] },
            { cells: ["Отрицание", "You aren't allowed to take photos here.", "Здесь нельзя фотографировать."], audio: ["You aren't allowed to take photos here."] },
            { cells: ["Вопрос", "Are we allowed to bring our own lunch?", "Нам можно принести свой обед?"], audio: ["Are we allowed to bring our own lunch?"] },
            { cells: ["Прошедшее время", "She was allowed to stay up late.", "Ей разрешили не ложиться спать допоздна."], audio: ["She was allowed to stay up late."] },
            { cells: ["Правило в школе", "Students are not allowed to run in the corridors.", "Ученикам нельзя бегать по коридорам."], audio: ["Students are not allowed to run in the corridors."] },
            { cells: ["Разрешение на что-то одно", "You are allowed to take one book home.", "Ты можешь взять домой одну книгу."], audio: ["You are allowed to take one book home."] },
          ],
        ),
        note(
          "Не забывай частицу to после allowed: We are allowed to use… (не are allowed use). Глагол be согласуется с подлежащим: I am / he is / they are. Отрицание — not после be: You aren't allowed to… Вопрос — be перед подлежащим: Are we allowed to…? Не путай с глаголом allow: Parents allow me to stay out late. = I am allowed to stay out late.",
        ),
        list([
          "We are allowed to use phones during the break. — Нам разрешено пользоваться телефонами на перемене.",
          "You aren't allowed to take photos here. — Здесь нельзя фотографировать.",
          "Are we allowed to bring our own lunch? — Нам можно принести свой обед?",
          "Students are not allowed to run in the corridors. — Ученикам нельзя бегать по коридорам.",
          "She was allowed to stay up late. — Ей разрешили не ложиться спать допоздна.",
        ]),
        quiz(
          [
            q("We ___ use phones during the break.", ["are allowed", "are allowed to", "allow to", "is allowed to"], 1, "be allowed to + инфинитив: We are allowed to use phones."),
            q("You ___ take photos in this museum. Look at the sign!", ["aren't allowed to", "don't allowed to", "aren't allow to", "aren't allowed"], 0, "Отрицание: aren't allowed to + глагол — You aren't allowed to take photos."),
            q("___ we allowed to bring our own lunch?", ["Do", "Is", "Are", "Have"], 2, "Вопрос с be allowed to: Are we allowed to bring…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Правила с be allowed to",
          "write",
          "~3 мин",
          "Напиши 4 предложения о правилах в твоей школе или дома, используя be allowed to в утверждении, отрицании, вопросе и прошедшем времени.",
          { answer: "Образец: We are allowed to use phones during the break. We aren't allowed to run in the corridors. Are we allowed to bring our own lunch? Last year we were allowed to wear our own clothes on Fridays." },
        ),
        task(
          "speak-1",
          "Что разрешено в твоей школе?",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о том, что разрешено и что запрещено в твоей школе или дома.",
          { audio: ["We are allowed to use phones during the break.", "We aren't allowed to eat in class.", "Students are not allowed to run in the corridors.", "Are we allowed to bring our own lunch?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки с be allowed to",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. We are allowed use phones during the break.\n2. He is allowed to stays up late.\n3. Are we allow to bring our lunch?\n4. You isn't allowed to take photos here.",
          { answer: "1. We are allowed to use phones during the break.\n2. He is allowed to stay up late.\n3. Are we allowed to bring our lunch?\n4. You aren't allowed to take photos here." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-06",
      title: "Правила в школе, на работе и дома",
      summary: "Описываем типичные правила в школе, на работе и дома, используя must, have to, be allowed to и don't have to.",
      blocks: [
        p(
          "В каждой сфере жизни свои правила, и о них можно рассказать одними и теми же конструкциями: have to / must для обязанностей, be allowed to / can для разрешений, mustn't / aren't allowed to для запретов, don't have to для того, что не обязательно. В школе это форма, расписание и поведение в коридорах; на работе — дресс-код, время начала работы и дедлайны; дома — домашние обязанности, правила гостей и время возвращения.",
        ),
        table(
          ["Место", "Типичные правила", "Пример"],
          [
            { cells: ["Школа", "приходить вовремя, носить форму, не бегать в коридорах", "At our school we have to arrive before 8:30."], audio: ["At our school we have to arrive before 8:30."] },
            { cells: ["Школа (запрет)", "не пользоваться телефонами на уроках", "We aren't allowed to use phones during lessons."], audio: ["We aren't allowed to use phones during lessons."] },
            { cells: ["Работа", "дресс-код, время начала, совещания", "We have to follow a smart dress code at work."], audio: ["We have to follow a smart dress code at work."] },
            { cells: ["Работа (необязательно)", "можно не оставаться после работы", "You don't have to stay late on Fridays."], audio: ["You don't have to stay late on Fridays."] },
            { cells: ["Дом", "домашние дела, обувь, тишина вечером", "In my family we have to help with the housework."], audio: ["In my family we have to help with the housework."] },
            { cells: ["Дом (запрет)", "не смотреть телевизор допоздна", "We aren't allowed to watch TV late at night."], audio: ["We aren't allowed to watch TV late at night."] },
          ],
        ),
        note(
          "Полезные словосочетания: follow the rules (соблюдать правила), break the rules (нарушать правила), arrive on time (приходить вовремя), wear a uniform (носить форму), keep quiet (соблюдать тишину), take turns (делать по очереди), be in charge of (отвечать за), be responsible for (быть ответственным за). Помни: after have to / must — глагол без to; after be allowed to — глагол с to.",
        ),
        list([
          "At our school we have to arrive before 8:30. — В нашей школе нужно приходить до 8:30.",
          "We aren't allowed to run in the corridors. — Нам нельзя бегать по коридорам.",
          "In my family we have to help with the housework. — В моей семье мы должны помогать по дому.",
          "We aren't allowed to watch TV late at night. — Нам нельзя смотреть телевизор поздно вечером.",
          "You don't have to stay late on Fridays. — По пятницам тебе не обязательно оставаться допоздна.",
        ]),
        quiz(
          [
            q("At our school we ___ arrive before 8:30.", ["have to", "has to", "are have to", "must to"], 0, "Обязанность: we have to arrive before 8:30."),
            q("We ___ run in the corridors — it's dangerous.", ["don't have to", "must", "aren't allowed to", "have to"], 2, "Запрет: aren't allowed to run in the corridors."),
            q("Our teacher ___ the school trips.", ["is charge of", "is in charge of", "in charge of", "is in charge for"], 1, "Устойчивое выражение: be in charge of — отвечать за, руководить."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Правила трёх мест",
          "write",
          "~4 мин",
          "Напиши по 2 предложения о правилах в школе, на работе (или у родителей на работе) и дома. Используй have to, aren't allowed to и don't have to.",
          { answer: "Образец: At school we have to arrive before 8:30 and we aren't allowed to use phones during lessons. At my mum's work people have to follow a smart dress code, but they don't have to work at the weekend. At home we have to help with the housework, and we aren't allowed to watch TV late at night." },
        ),
        task(
          "speak-1",
          "Правила моей семьи",
          "speak",
          "~2 мин",
          "Послушай примеры и расскажи вслух о трёх правилах в своей семье: одно — обязанность, одно — запрет, одно — то, что не обязательно.",
          { audio: ["In my family we have to help with the housework.", "We aren't allowed to watch TV late at night.", "We don't have to take off our shoes at home.", "We must be quiet after ten o'clock."] },
        ),
        task(
          "listen-1",
          "Где звучит это правило?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай правила. Определи, где они действуют: в школе, на работе или дома.",
          { audio: ["Students have to arrive before 8:30.", "You aren't allowed to smoke inside the house.", "Employees have to wear a smart dress code.", "We aren't allowed to run in the corridors."], answer: "1. В школе.\n2. Дома.\n3. На работе.\n4. В школе." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-07",
      title: "Называю обязанности, запреты и разрешения",
      summary: "Расширяем словарь: duty, obligation, compulsory, forbidden, curfew, punishment, to enforce и другие слова о правилах.",
      blocks: [
        p(
          "Чтобы говорить о правилах точно, нужны не только модальные глаголы, но и существительные с прилагательными. Обязанности: a duty, an obligation, a responsibility, a requirement. Обязательное и необязательное: compulsory, mandatory, optional, voluntary. Разрешение и запрет: permitted, forbidden, a ban, a curfew, a restriction, a punishment. Контроль: to obey, to break a rule, to enforce, discipline.",
        ),
        table(
          ["Категория", "Слова", "Пример"],
          [
            { cells: ["Обязанности", "duty, obligation, responsibility, requirement", "It is our duty to help elderly people."], audio: ["It is our duty to help elderly people."] },
            { cells: ["Обязательное / необязательное", "compulsory, mandatory, optional, voluntary", "Sport is compulsory at our school."], audio: ["Sport is compulsory at our school."] },
            { cells: ["Разрешение", "permitted, to be allowed to, to allow", "Smoking is not permitted in the building."], audio: ["Smoking is not permitted in the building."] },
            { cells: ["Запрет", "forbidden, ban, to ban, curfew, restriction", "Taking photos here is strictly forbidden."], audio: ["Taking photos here is strictly forbidden."] },
            { cells: ["Контроль и наказание", "to obey, to break a rule, to enforce, punishment", "If you break a rule, you will get a warning."], audio: ["If you break a rule, you will get a warning."] },
            { cells: ["Правила на табличках", "dress code, safety rules, house rules", "The restaurant has a smart dress code."], audio: ["The restaurant has a smart dress code."] },
          ],
        ),
        note(
          "Запомни устойчивые сочетания: a ban on something (запрет на что-либо), restrictions on something (ограничения на что-либо), compulsory education (обязательное образование), optional course (курс по выбору), voluntary work (добровольная работа), strict discipline (строгая дисциплина), to obey the rules, to break a rule, to break the law, to enforce the law, punishment for something.",
        ),
        list([
          "Sport is compulsory at our school. — Физкультура в нашей школе обязательна.",
          "Smoking is not permitted in the building. — Курение в здании запрещено.",
          "Taking photos here is strictly forbidden. — Фотографировать здесь строго запрещено.",
          "The government introduced a ban on smoking in cafés. — Правительство ввело запрет на курение в кафе.",
          "The police are there to enforce the law. — Полиция следит за соблюдением закона.",
        ]),
        quiz(
          [
            q("Sport is ___ at our school: every student has to do it.", ["optional", "compulsory", "voluntary", "forbidden"], 1, "Compulsory — обязательный по правилам; об этом говорит и вторая часть: every student has to do it."),
            q("Smoking is not ___ in the building.", ["permit", "permitted", "permitting", "permission"], 1, "Разрешённый — permitted: Smoking is not permitted in the building."),
            q("The government introduced a ___ on smoking in cafés.", ["ban", "banned", "to ban", "banning"], 0, "После артикля a нужно существительное: a ban on smoking."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери слово по смыслу",
          "write",
          "~2 мин",
          "Вставь подходящее слово: compulsory, forbidden, voluntary, ban, punishment, curfew.\n1. Wearing a helmet is ___ on this road.\n2. He does ___ work at the animal shelter.\n3. There is a ___ on mobile phones in the exam.\n4. The usual ___ for cheating is a bad mark.",
          { answer: "1. compulsory\n2. voluntary\n3. ban\n4. punishment" },
        ),
        task(
          "speak-1",
          "Слова о правилах в речи",
          "speak",
          "~2 мин",
          "Послушай примеры и составь вслух 4 предложения со словами compulsory, forbidden, ban и punishment.",
          { audio: ["Sport is compulsory at our school.", "Taking photos here is strictly forbidden.", "The government introduced a ban on smoking in cafés.", "The usual punishment for cheating is a bad mark."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах о правилах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. Sport is compulsion at our school.\n2. Smoking is not permit in the building.\n3. The government introduced a ban for smoking.\n4. It is our duty to obeying the law.",
          { answer: "1. Sport is compulsory at our school.\n2. Smoking is not permitted in the building.\n3. The government introduced a ban on smoking.\n4. It is our duty to obey the law." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-08",
      title: "Рассказываю о правилах в моей школе или семье (6–7 предложений)",
      summary: "Строим связный рассказ о правилах школы или семьи из 6–7 предложений с разными конструкциями.",
      blocks: [
        p(
          "Чтобы рассказать о правилах связно, используй план: где ты говоришь о правилах (школа или семья), 2–3 обязанности (have to / must), 1–2 запрета (aren't allowed to / mustn't), что не обязательно (don't have to), одно разрешение (are allowed to) и твоё мнение о правилах (I think…, because…). Объём — 6–7 предложений.",
        ),
        list(
          [
            "1) Вступление: I want to tell you about the rules in my family.",
            "2) Обязанности: In my family we have to help with the housework. I have to walk the dog every evening.",
            "3) Запрет: We aren't allowed to watch TV late at night. We mustn't be rude to each other.",
            "4) Что не обязательно: We don't have to cook every day — our parents sometimes order food.",
            "5) Разрешение: We are allowed to invite friends at the weekend.",
            "6) Мнение: I think these rules are fair because they teach us to be responsible.",
            "7) Что бы я изменил: The only rule I would change is the time we have to go to bed.",
          ],
          true,
        ),
        table(
          ["Цель", "Полезные фразы", "Пример"],
          [
            { cells: ["Вступление", "I want to tell you about…", "I want to tell you about the rules at my school."], audio: ["I want to tell you about the rules at my school."] },
            { cells: ["Обязанность", "have to / has to / must", "In my family we have to help with the housework."], audio: ["In my family we have to help with the housework."] },
            { cells: ["Запрет", "aren't allowed to / mustn't", "We aren't allowed to watch TV late at night."], audio: ["We aren't allowed to watch TV late at night."] },
            { cells: ["Разрешение", "are allowed to", "We are allowed to invite friends at the weekend."], audio: ["We are allowed to invite friends at the weekend."] },
            { cells: ["Не обязательно", "don't have to", "We don't have to cook every day."], audio: ["We don't have to cook every day."] },
            { cells: ["Мнение", "I think… because… / The rule I would change is…", "I think these rules are fair because they teach us to be responsible."], audio: ["I think these rules are fair because they teach us to be responsible."] },
          ],
        ),
        note(
          "Типичные ошибки в рассказе: I have to helping… → I have to help…; I am not allowed use my phone… → I am not allowed to use my phone…; My parents allow me stay out late. → My parents allow me to stay out late. / I am allowed to stay out late. He don't have to… → He doesn't have to….",
        ),
        quiz(
          [
            q("In my family we ___ help with the housework.", ["have to", "has to", "are have to", "must to"], 0, "С we используем have to: we have to help."),
            q("I ___ watch TV late at night — my parents say no.", ["don't have to", "mustn't to", "haven't to", "am not allowed to"], 3, "Запрет родителей: I am not allowed to watch TV late at night."),
            q("Which sentence about a rule that is NOT necessary is correct?", ["You mustn't take off your shoes.", "You must not take off your shoes.", "You don't have to take off your shoes.", "You aren't allowed to take off your shoes."], 2, "Don't have to = не обязательно. Mustn't и aren't allowed to означают запрет."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Рассказ о правилах (аудиозапись)",
          "speak",
          "~3 мин",
          "Послушай образец и запиши на диктофон рассказ из 6–7 предложений о правилах в своей школе или семье. Используй have to, aren't allowed to, are allowed to и don't have to.",
          { audio: ["I want to tell you about the rules in my family.", "In my family we have to help with the housework.", "We aren't allowed to watch TV late at night.", "We don't have to cook every day.", "I think these rules are fair because they teach us to be responsible."] },
        ),
        task(
          "write-1",
          "Правила моей семьи",
          "write",
          "~4 мин",
          "Напиши 6–7 предложений о правилах в своей семье или школе по плану из урока. В конце добавь, какое правило ты бы изменил(а) и почему.",
          { answer: "Образец: I want to tell you about the rules in my family. In my family we have to help with the housework, and I have to walk the dog every evening. We aren't allowed to watch TV late at night, and we mustn't be rude to each other. We are allowed to invite friends at the weekend. We don't have to cook every day because our parents sometimes order food. I think these rules are fair because they teach us to be responsible. The only rule I would change is the time we have to go to bed." },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о правилах",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. I have to helping with the housework.\n2. We aren't allowed watch TV late at night.\n3. My parents allow me stay out late.\n4. He don't have to cook tonight.\n5. We don't have to doing homework today.",
          { answer: "1. I have to help with the housework.\n2. We aren't allowed to watch TV late at night.\n3. My parents allow me to stay out late. (или: I am allowed to stay out late.)\n4. He doesn't have to cook tonight.\n5. We don't have to do homework today." },
        ),
      ],
    },
    {
      itemId: "b1b-rules-obligations-09",
      title: "Пишу короткий список правил для гостей или учеников",
      summary: "Собираем всё вместе: пишем список правил для гостей или учеников (5–6 предложений) с must, mustn't, don't have to и be allowed to.",
      blocks: [
        p(
          "Список правил — это короткий текст с заголовком и приветствием, в котором правила сгруппированы по смыслу: что обязательно, что запрещено, что разрешено и что не обязательно. Начни дружелюбно: Welcome to our house! / Welcome to our school! Затем 4–5 предложений с правилами и короткое завершение: Enjoy your stay! / We hope you have a good time!",
        ),
        list(
          [
            "1) Заголовок и приветствие: House rules / Welcome to our house!",
            "2) Обязанность: You don't have to take off your shoes… / You have to…",
            "3) Запрет: …but you mustn't smoke inside.",
            "4) Разрешение: You are allowed to use the kitchen till ten.",
            "5) Не обязательно: You don't have to bring anything — we have everything.",
            "6) Вежливое завершение: Enjoy your stay! / We hope you have a good time!",
          ],
          true,
        ),
        table(
          ["Функция", "Фраза", "Пример"],
          [
            { cells: ["Приветствие", "Welcome to…!", "Welcome to our house!"], audio: ["Welcome to our house!"] },
            { cells: ["Обязанность", "You must… / You have to…", "You must keep the music quiet after ten."], audio: ["You must keep the music quiet after ten."] },
            { cells: ["Запрет", "You mustn't… / You aren't allowed to…", "You mustn't smoke inside."], audio: ["You mustn't smoke inside."] },
            { cells: ["Разрешение", "You are allowed to…", "You are allowed to use the kitchen till ten."], audio: ["You are allowed to use the kitchen till ten."] },
            { cells: ["Не обязательно", "You don't have to…", "You don't have to take off your shoes."], audio: ["You don't have to take off your shoes."] },
            { cells: ["Завершение", "Enjoy your stay! / Have a good time!", "Enjoy your stay!"], audio: ["Enjoy your stay!"] },
          ],
        ),
        note(
          "Проверь себя перед сдачей текста: после must / mustn't — глагол без to (You must keep…, You mustn't smoke…); после be allowed to — глагол с to (You are allowed to use…); после don't have to — глагол без to (You don't have to bring…). И не путай mustn't (нельзя) и don't have to (не обязательно).",
        ),
        quiz(
          [
            q("Welcome to our house! You ___ take off your shoes, but you mustn't smoke inside.", ["mustn't", "don't have to", "aren't allowed to", "must"], 1, "Take off your shoes — не обязательно, поэтому don't have to."),
            q("You ___ smoke inside — it's against the house rules.", ["don't have to", "have to", "mustn't", "don't need"], 2, "Запрет: mustn't smoke inside."),
            q("Which sentence in the list of rules for pupils is grammatically correct?", ["You must to arrive at school before 8:30.", "You must arriving at school before 8:30.", "You musts arrive at school before 8:30.", "You must arrive at school before 8:30."], 3, "После must — глагол без to и без -s: You must arrive…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши список правил для гостей",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений — список правил для гостей в твоём доме или для новых учеников в твоей школе. Начни с Welcome to…! Используй must, mustn't, don't have to и are allowed to.",
          { answer: "Образец: Welcome to our house! You don't have to take off your shoes, but you mustn't smoke inside. You are allowed to use the kitchen till ten. You must keep the music quiet after ten o'clock. You don't have to bring anything — we have everything. Enjoy your stay!" },
        ),
        task(
          "speak-1",
          "Огласи правила",
          "speak",
          "~2 мин",
          "Представь, что ты встречаешь гостей. Произнеси свой список правил вслух дружелюбным тоном, как будто говоришь с гостями.",
          { audio: ["Welcome to our house!", "You don't have to take off your shoes.", "You mustn't smoke inside.", "You are allowed to use the kitchen till ten.", "Enjoy your stay!"] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи правила гостей по памяти. Через 3 дня напиши новый список — правила для учеников на школьной экскурсии (5–6 предложений).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
