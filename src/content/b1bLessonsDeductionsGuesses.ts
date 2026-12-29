// Урок B1.2 · Тема «Догадки и предположения» (deductions-guesses).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const DEDUCTIONS_GUESSES_LESSON: CourseLesson = {
  slug: "deductions-guesses",
  title: "Догадки и предположения",
  subtitle:
    "Делаем выводы и строим предположения о настоящем и прошлом: must be, might be, can't be, must have + V3, вопросы-догадки и тексты-загадки «Что произошло?».",
  sections: [
    {
      itemId: "b1b-deductions-guesses-01",
      title: "must be: уверенный вывод",
      summary: "Учимся делать уверенные выводы с must be, когда факты почти не оставляют сомнений.",
      blocks: [
        p(
          "Модальный глагол must используется не только для обязанности. В теме догадок must выражает уверенный вывод: «должно быть», «наверняка». Мы видим факты и на их основе делаем вывод. После must глагол ставится без частицы to: The lights are on. They must be at home. She must be tired after the trip.",
        ),
        table(
          ["Факт, который мы видим", "Вывод-догадка", "Перевод"],
          [
            { cells: ["The lights are on.", "They must be at home.", "Должно быть, они дома."], audio: ["The lights are on.", "They must be at home."] },
            { cells: ["She has just run ten kilometres.", "She must be tired.", "Наверняка она устала."], audio: ["She must be tired after the run."] },
            { cells: ["He works twelve hours a day.", "He must be very busy.", "Должно быть, он очень занят."], audio: ["He must be very busy."] },
            { cells: ["Everyone is wearing coats.", "It must be cold outside.", "На улице, должно быть, холодно."], audio: ["It must be cold outside."] },
            { cells: ["They have got three big suitcases.", "They must be tourists.", "Должно быть, они туристы."], audio: ["They must be tourists."] },
            { cells: ["Her eyes are red.", "She must be very tired.", "Должно быть, она очень устала."], audio: ["She must be very tired."] },
          ],
        ),
        note(
          "Схема: must + be (прилагательное, существительное, место) или must + простой глагол (know, like, have). Частая ошибка — частица to: He must to be tired ✗ → He must be tired ✓. Отрицание для догадки строим не с mustn't, а с can't: He can't be at home. (Он не может быть дома.) А mustn't — это запрет: You mustn't park here.",
        ),
        list([
          "The door is open. → Someone must be inside. (Кто-то, должно быть, внутри.)",
          "She has got a lot of books about space. → She must be interested in astronomy.",
          "They have been friends since childhood. → They must know each other very well.",
          "«Должно быть, это не его сумка» → It can't be his bag. (не It mustn't be his bag.)",
        ]),
        quiz(
          [
            q("The lights in his flat are on and his car is parked outside. He ___ at home.", ["must be", "mustn't be", "can't be", "must to be"], 0, "Факты указывают на уверенный вывод: He must be at home — должно быть, он дома."),
            q("Anna has been at work since six in the morning. She ___ very tired.", ["must to be", "must be", "musts be", "is must"], 1, "После must глагол ставится без to и без -s: She must be very tired."),
            q("Ты видишь, что человек в пальто и шарфе. Выбери правильный вывод: «На улице, должно быть, холодно».", ["It must to be cold outside.", "It mustn't be cold outside.", "It must be cold outside.", "It must cold outside."], 2, "must + be + прилагательное: It must be cold outside."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай вывод с must be",
          "write",
          "~3 мин",
          "По факту составь догадку с must be. Используй слова в скобках:\n1. The baby is crying. (hungry)\n2. She is smiling and holding a certificate. (happy)\n3. He is carrying a guitar. (a musician)\n4. The streets are empty and all the shops are closed. (very late)\n5. My phone battery is at 1%. (almost dead)",
          { answer: "1. The baby must be hungry.\n2. She must be happy.\n3. He must be a musician.\n4. It must be very late.\n5. My phone must be almost dead." },
        ),
        task(
          "speak-1",
          "Посмотри вокруг",
          "speak",
          "~2 мин",
          "Оглянись вокруг (или представь класс, улицу, кафе) и назови вслух 4 догадки с must be по тому, что видишь: The window is open. It must be hot in here.",
          { audio: ["The window is open. It must be hot in here.", "My neighbour's car is dirty. He must be busy.", "Those people have got beach bags. They must be tourists.", "The teacher is smiling. The test must be easy."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в выводах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He must to be at school now.\n2. She musts be at home.\n3. It mustn't be true — I can't believe it!\n4. They must tired after the flight.",
          { answer: "1. He must be at school now.\n2. She must be at home.\n3. It can't be true — I can't believe it! (can't be — отрицание догадки)\n4. They must be tired after the flight." },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-02",
      title: "might be, could be, may be: предположение",
      summary: "Учимся высказывать неуверенные предположения с might be, could be и may be.",
      blocks: [
        p(
          "Когда мы не уверены в выводе и допускаем разные варианты, используем might be, could be или may be — «может быть», «возможно». Эти формы почти взаимозаменяемы: He might be late. That could be her brother. She may be at work now. После might, could и may глагол тоже стоит без to: might be, could be, may be.",
        ),
        table(
          ["Степень уверенности", "Форма", "Пример"],
          [
            { cells: ["почти уверен", "must be", "He works here — he must be a doctor."], audio: ["must be", "He must be a doctor."] },
            { cells: ["возможно (50/50)", "might be / could be / may be", "He might be at home. That could be her brother."], audio: ["He might be at home.", "That could be her brother."] },
            { cells: ["возможно, но менее уверенно", "might not be / may not be", "He might not know about the meeting."], audio: ["He might not know about the meeting."] },
            { cells: ["почти уверен, что нет", "can't be", "He can't be at home — his car is not here."], audio: ["He can't be at home."] },
            { cells: ["о будущем", "might / may / could + глагол", "It might rain later. She may come at six."], audio: ["It might rain later."] },
          ],
        ),
        note(
          "Типичные ошибки: He might to be late ✗ → He might be late ✓; She may is at home ✗ → She may be at home ✓. После might not / may not не ставим be перед смысловым глаголом: He might not come (не He might not to come). Вопросы с might почти не строим — спрашиваем через Do you think…? или Could…?: Do you think he is at home? Could it be true?",
        ),
        list([
          "— Where is Tom? — He might be in the garden. He loves football.",
          "This bag could be Anna's — her name is on it.",
          "She may be at work now, so let's call her later.",
          "He might not know about the party. Nobody told him.",
          "It might rain tomorrow, so take an umbrella.",
        ]),
        quiz(
          [
            q("— Where is Tom? — He ___ in the garden. He wanted to play football.", ["might be", "might to be", "may is", "could to be"], 0, "Неуверенное предположение: might + be без to: He might be in the garden."),
            q("Look at those dark clouds! It ___ rain later.", ["may to", "may", "mays", "maybe"], 1, "После may глагол без to и без -s: It may rain later. Maybe — это наречие «может быть», оно не заменяет may."),
            q("Ты не уверен, дома ли Аня. Какой вопрос о предположении звучит правильно?", ["Could she be at home?", "Might she to be at home?", "Does she be at home?", "May she is at home?"], 0, "Вопрос-предположение строим с could: Could she be at home? — Может быть, она дома?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Смягчи вывод",
          "write",
          "~3 мин",
          "Замени уверенный вывод (must be) на предположение (might be / could be / may be):\n1. She is not answering. She must be asleep.\n2. The keys are not in the bag. They must be in the car.\n3. He must be her brother — they look similar.\n4. This must be the right address.",
          { answer: "1. She is not answering. She might be asleep.\n2. The keys are not in the bag. They may be in the car.\n3. He could be her brother — they look similar.\n4. This might be the right address." },
        ),
        task(
          "check-1",
          "Найди ошибки в предположениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He might to be late.\n2. She may is busy today.\n3. It could to rain tonight.\n4. They might not are at home.",
          { answer: "1. He might be late.\n2. She may be busy today.\n3. It could rain tonight.\n4. They might not be at home." },
        ),
        task(
          "speak-1",
          "Что это может быть?",
          "speak",
          "~2 мин",
          "Представь, что ты нашёл в рюкзаке странный предмет (или слышишь шум за дверью). Выскажи вслух 4 предположения с might be / could be / may be.",
          { audio: ["It might be a new phone.", "It could be a present from my sister.", "It may be something for the kitchen.", "It might not be mine."] },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-03",
      title: "can't be: уверенное отрицание",
      summary: "Учимся уверенно отрицать с can't be, когда факты прямо противоречат догадке.",
      blocks: [
        p(
          "Can't be — «не может быть», «вряд ли» — противоположность must be. Мы используем can't be, когда факты противоречат предположению: He can't be hungry — he has just eaten. It can't be true! Важно: для отрицания догадки не используем mustn't, потому что mustn't — это запрет.",
        ),
        table(
          ["Факты", "Отрицание-догадка", "Перевод"],
          [
            { cells: ["He has just eaten a big pizza.", "He can't be hungry.", "Он не может быть голодным."], audio: ["He can't be hungry."] },
            { cells: ["It's her first day at this school.", "She can't know all the teachers.", "Она не может знать всех учителей."], audio: ["She can't know all the teachers."] },
            { cells: ["The story is absolutely impossible.", "It can't be true!", "Не может быть, чтобы это была правда!"], audio: ["It can't be true!"] },
            { cells: ["His car is in the garage.", "He can't be at work now.", "Он не может быть сейчас на работе."], audio: ["He can't be at work now."] },
            { cells: ["The café is closed and the lights are off.", "They can't be open.", "Вряд ли они открыты."], audio: ["They can't be open."] },
          ],
        ),
        note(
          "Сравни: You mustn't take photos here. (запрещено) — It can't be her phone. (не может быть). В отрицании догадки can't ставится перед be или смысловым глаголом без to: She can't be at home. He can't speak Japanese — he has never learnt it. В формальном стиле can't пишем полностью: cannot.",
        ),
        list([
          "It's only nine o'clock — the shop can't be closed.",
          "He can't be tired — he has been sleeping all afternoon.",
          "They can't be at school — it's Sunday!",
          "She can't be twenty-five. She has got two children at university.",
        ]),
        quiz(
          [
            q("He has just eaten a big pizza, so he ___ hungry.", ["must be", "can't be", "might be", "mustn't be"], 1, "Факт противоречит догадке: He can't be hungry — он не может быть голодным."),
            q("It's Sunday today. The children ___ at school.", ["can't be", "mustn't be", "don't must be", "can be not"], 0, "Отрицание догадки — can't be: They can't be at school."),
            q("Ты хочешь сказать: «Не может быть, чтобы ему было 80 лет — он прекрасно выглядит!» Выбери правильное предложение.", ["He mustn't be eighty — he looks great!", "He can't be eighty — he looks great!", "He mustn't eighty — he looks great!", "He can't to be eighty — he looks great!"], 1, "Отрицание догадки строится с can't: He can't be eighty."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опровергни догадку",
          "write",
          "~3 мин",
          "Напиши отрицание-догадку с can't be по фактам:\n1. She has got three big dogs. (afraid of dogs)\n2. The lights are off. (at home)\n3. He runs ten kilometres every morning. (lazy)\n4. It's 11 p.m. and my little brother is yawning. (full of energy)\n5. She has never studied French. (a French teacher)",
          { answer: "1. She can't be afraid of dogs.\n2. They can't be at home.\n3. He can't be lazy.\n4. He can't be full of energy.\n5. She can't be a French teacher." },
        ),
        task(
          "speak-1",
          "Не может быть!",
          "speak",
          "~2 мин",
          "Отреагируй вслух на 4 «невероятные» новости фразой It can't be true! и добавь объяснение с can't: It can't be true! He can't win the lottery twice.",
          { audio: ["It can't be true! He can't win the lottery twice.", "It can't be true! The shop can't be closed at 5 p.m.", "It can't be true! She can't speak five languages.", "It can't be true! They can't be only twelve years old."] },
        ),
        task(
          "check-1",
          "mustn't или can't?",
          "check",
          "~2 мин",
          "Выбери правильный вариант:\n1. You (mustn't / can't) smoke in the hospital — it's against the rules.\n2. She (mustn't / can't) be hungry — she has just had lunch.\n3. You (mustn't / can't) use your phone during the exam.\n4. It (mustn't / can't) be his car — his car is red.",
          { answer: "1. mustn't (запрет)\n2. can't (отрицание догадки)\n3. mustn't (запрет)\n4. can't (отрицание догадки)" },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-04",
      title: "must be, must know, must be doing",
      summary: "Выбираем форму после модального глагола: be, простой глагол или be + V-ing в зависимости от значения.",
      blocks: [
        p(
          "После must, might и can't в догадке может стоять три конструкции. Первая — be + прилагательное или существительное: She must be tired. He must be a doctor. Вторая — простой глагол для состояния, знания, привычки: He must know the answer. She might live near here. Третья — be + V-ing для действия, которое происходит сейчас: They must be waiting for us.",
        ),
        table(
          ["Что выражаем", "Схема", "Пример"],
          [
            { cells: ["признак, состояние, профессия", "must / might / can't + be + прилаг. / сущ.", "She must be tired. He might be a teacher."], audio: ["She must be tired.", "He might be a teacher."] },
            { cells: ["знание, привычка, мнение", "must / might / can't + простой глагол", "He must know her. She might live near here."], audio: ["He must know her.", "She might live near here."] },
            { cells: ["действие происходит сейчас", "must / might / can't + be + V-ing", "They must be waiting for us."], audio: ["They must be waiting for us."] },
            { cells: ["отрицание догадки о действии сейчас", "can't + be + V-ing", "He can't be working at this hour."], audio: ["He can't be working at this hour."] },
            { cells: ["глагол состояния (know, like, have)", "простой глагол, не V-ing", "She must have two brothers."], audio: ["She must have two brothers."] },
          ],
        ),
        note(
          "Подсказка: если в русском предложении есть глагол действия в настоящем времени («они, должно быть, ждут»), в английском почти всегда be + V-ing: They must be waiting. Если же речь о факте, знании или состоянии («он, наверняка, знает»), ставим простой глагол: He must know. Глаголы состояния know, like, have, understand не употребляем в Continuous: She must know him (не must be knowing).",
        ),
        list([
          "The lights are on and I can hear music. They must be having a party.",
          "He is a mechanic, so he must know a lot about cars.",
          "She has an exam tomorrow. She must be studying now.",
          "You have been travelling all day. You must be exhausted.",
          "He can't be sleeping — I can hear his voice.",
        ]),
        quiz(
          [
            q("The lights in the office are on and I can hear voices. They ___ there.", ["must work", "must be working", "must to be working", "must working"], 1, "Действие происходит сейчас: must be + V-ing — They must be working."),
            q("Tom knows everything about cars. He ___ how to repair your bike.", ["must to know", "must knows", "must know", "must be know"], 2, "Знание — простой глагол без to и без -s: He must know."),
            q("— Where is Kate? — She ___ in her room. I can hear music.", ["must be playing the piano", "must plays the piano", "must to play the piano", "must be play the piano"], 0, "Действие сейчас: must be + playing: She must be playing the piano."),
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
          "Дополни предложения: be, be + V-ing или простой глагол:\n1. The phone is ringing. It must ___ (be) Tom.\n2. She must ___ (know) my brother — they study together.\n3. Look! The cat is sitting at the door. It must ___ (want) to go out.\n4. They have been walking for six hours. They must ___ (be) very tired.\n5. I can hear voices in the garden. The children must ___ (play) there.",
          { answer: "1. be\n2. know\n3. want\n4. be\n5. be playing" },
        ),
        task(
          "check-1",
          "Поставь слова в правильном порядке",
          "check",
          "~3 мин",
          "Составь предложение из слов:\n1. must / they / be / for / waiting / us\n2. know / must / the / answer / she\n3. be / can't / he / working / now\n4. might / be / at / home / he",
          { answer: "1. They must be waiting for us.\n2. She must know the answer.\n3. He can't be working now.\n4. He might be at home." },
        ),
        task(
          "speak-1",
          "Фото из отпуска",
          "speak",
          "~2 мин",
          "Представь, что смотришь на фотографию друзей. Скажи вслух 4 догадки о том, что происходит на фото: They must be having a picnic. It might be raining.",
          { audio: ["They must be having a picnic in the park.", "It might be raining — everyone has got an umbrella.", "The girl in the red coat must be Ann.", "They must be celebrating a birthday."] },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-05",
      title: "must have + V3: догадки о прошлом",
      summary: "Учимся строить догадки о прошлом с must have, might have и can't have + третья форма глагола.",
      blocks: [
        p(
          "Чтобы сделать вывод о прошлом, используем модальный глагол + have + V3 (третья форма глагола): She must have forgotten her keys. He might have missed the bus. They can't have arrived yet. В разговорной речи have часто сокращается: must've /ˈmʌstəv/, might've /ˈmaɪtəv/, can't've /ˈkɑːntəv/.",
        ),
        table(
          ["Что мы видим сейчас", "Догадка о прошлом", "Перевод"],
          [
            { cells: ["The door is open and her keys are on the table.", "She must have forgotten to lock it.", "Должно быть, она забыла запереть дверь."], audio: ["She must have forgotten to lock it."] },
            { cells: ["He looks tired and his hair is wet.", "He might have walked in the rain.", "Возможно, он шёл под дождём."], audio: ["He might have walked in the rain."] },
            { cells: ["The shop is closed and it's only six.", "It can't have closed so early.", "Не может быть, что он закрылся так рано."], audio: ["It can't have closed so early."] },
            { cells: ["The car is very dirty.", "They must have driven along country roads.", "Должно быть, они ехали по просёлочным дорогам."], audio: ["They must have driven along country roads."] },
            { cells: ["She is in a great mood.", "She might have passed her exam.", "Возможно, она сдала экзамен."], audio: ["She might have passed her exam."] },
            { cells: ["The window is broken, but nothing was stolen.", "It can't have been a thief.", "Не может быть, чтобы это был вор."], audio: ["It can't have been a thief."] },
          ],
        ),
        note(
          "Главное правило: после have всегда стоит V3, а не Past Simple. Неверно: She must have forgot her keys ✗ → She must have forgotten her keys ✓. Неверно: He must have went ✗ → He must have gone ✓. Вспомни третьи формы: go – went – gone, see – saw – seen, forget – forgot – forgotten, take – took – taken, break – broke – broken, leave – left – left, drive – drove – driven.",
        ),
        list([
          "She must have forgotten her keys.",
          "He might have missed the bus.",
          "They can't have arrived yet.",
          "She might have gone home.",
          "It can't have been an accident.",
        ]),
        quiz(
          [
            q("She isn't at home and her keys are on the table. She ___ them.", ["must forget", "must have forgotten", "must have forgot", "can't have forgotten"], 1, "Догадка о прошлом: must have + V3 (forget – forgot – forgotten)."),
            q("— He looks very happy. — Yes, he ___ his driving test.", ["must have passed", "must passed", "must have pass", "can't have passed"], 0, "must have + V3: must have passed."),
            q("They left only an hour ago, so they ___ yet.", ["can't have arrived", "must have arrived", "can't have arrive", "might not arrived"], 0, "Отрицание догадки о прошлом: can't have + V3 — can't have arrived yet."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что произошло в прошлом?",
          "write",
          "~3 мин",
          "Составь догадку о прошлом по ситуации:\n1. Tom is late and his bike is broken. (have an accident)\n2. The floor is wet and there's a bottle on the table. (drop the bottle)\n3. Anna looks very tired and she has three exams tomorrow. (study all night)\n4. They didn't answer the phone, but their car is outside. (leave their phones at home)",
          { answer: "1. Tom must have had an accident.\n2. Someone might have dropped the bottle.\n3. Anna must have studied all night.\n4. They might have left their phones at home." },
        ),
        task(
          "check-1",
          "Исправь третью форму",
          "check",
          "~2 мин",
          "В каждом предложении неправильная форма глагола. Исправь:\n1. She must have went home.\n2. He might have took my pen.\n3. They must have broke the window.\n4. She can't have spoke to him.\n5. He must have forget his phone.",
          { answer: "1. She must have gone home.\n2. He might have taken my pen.\n3. They must have broken the window.\n4. She can't have spoken to him.\n5. He must have forgotten his phone." },
        ),
        task(
          "speak-1",
          "Детектив по фактам",
          "speak",
          "~2 мин",
          "Прочитай факты и озвучь по 2 догадки о прошлом (одну с must have, одну с might have или can't have): The kitchen is full of smoke. The cat is hiding under the sofa. There are footprints near the window. The TV is on and nobody is watching it.",
          { audio: ["Someone must have burnt the dinner.", "The cat might have got scared of the noise.", "Someone must have climbed in through the window.", "It can't have been a thief — nothing is missing."] },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-06",
      title: "must (обязанность) или must (догадка)?",
      summary: "Учимся различать два значения must по контексту: обязанность и уверенную догадку.",
      blocks: [
        p(
          "Слово must может выражать две разные идеи. Обязанность: You must wear a seatbelt. (Ты должен пристёгиваться.) Уверенная догадка: You must be tired. (Ты, должно быть, устал.) Как понять значение? Смотрим на то, что стоит после must, и на контекст: догадка почти всегда опирается на факт и часто использует be, be + V-ing или have + V3.",
        ),
        table(
          ["Предложение", "Значение", "Подсказка"],
          [
            { cells: ["You must wear a seatbelt.", "обязанность", "правило, инструкция; простой глагол действия"], audio: ["You must wear a seatbelt."] },
            { cells: ["You must be tired after the trip.", "догадка", "must be + прилагательное; есть факт"], audio: ["You must be tired after the trip."] },
            { cells: ["I must call my mum tonight.", "обязанность", "личная необходимость, план"], audio: ["I must call my mum tonight."] },
            { cells: ["She must know the answer.", "догадка", "«наверняка знает»"], audio: ["She must know the answer."] },
            { cells: ["You mustn't smoke here.", "запрет", "mustn't + глагол"], audio: ["You mustn't smoke here."] },
            { cells: ["He can't be at home.", "отрицание догадки", "не mustn't, а can't"], audio: ["He can't be at home."] },
            { cells: ["You must have forgotten your keys.", "догадка о прошлом", "must have + V3"], audio: ["You must have forgotten your keys."] },
            { cells: ["Students must hand in their essays on Monday.", "обязанность", "правило школы"], audio: ["Students must hand in their essays on Monday."] },
          ],
        ),
        note(
          "Три помощника для различения: 1) догадка чаще всего относится к тому, кто перед нами, или к ситуации: You must be hungry. The road is wet — it must have rained; 2) обязанность — это требование или правило, часто со словом here, at school, every day; 3) если после must стоит be + прилагательное или have + V3, это почти всегда догадка. А если нужно отрицание догадки — используем can't, а не mustn't.",
        ),
        list([
          "Догадки: He must be at home. / She must be waiting. / They must have left. / You must be joking!",
          "Обязанности и запреты: You must stop at the red light. / We mustn't be late. / I must remember to call her.",
          "Сравни: You must be joking! (догадка: «Ты, наверное, шутишь!») — You must be quiet. (обязанность: «Вы должны соблюдать тишину».)",
        ]),
        quiz(
          [
            q("You must be very proud of your sister! — В каком значении употреблён must?", ["обязанность", "уверенная догадка", "запрет", "разрешение"], 1, "must be + прилагательное — уверенная догадка: «Ты, должно быть, очень гордишься сестрой»."),
            q("You mustn't use your phone during the lesson. — В каком значении употреблён mustn't?", ["запрет", "догадка", "совет", "разрешение"], 0, "mustn't + глагол — запрет: «Нельзя пользоваться телефоном на уроке»."),
            q("It has been raining all night. The roads ___ wet.", ["must be", "mustn't be", "must to be", "have to be"], 0, "Мы видим факт (дождь шёл всю ночь) и делаем вывод: The roads must be wet."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Догадка или обязанность?",
          "write",
          "~3 мин",
          "Перепиши предложения в два столбика: «догадка» и «обязанность/запрет». Затем переведи их на русский язык.\n1. You must be hungry.\n2. You must wear a helmet.\n3. She must have missed the train.\n4. We mustn't be late.\n5. He must know my sister.\n6. You mustn't tell anyone about it.",
          { answer: "Догадка: 1. Ты, должно быть, голоден. 3. Она, должно быть, пропустила поезд. 5. Он, наверняка, знает мою сестру.\nОбязанность/запрет: 2. Ты должен носить шлем. 4. Мы не должны опаздывать. 6. Ты никому не должен об этом рассказывать." },
        ),
        task(
          "speak-1",
          "Придумай два must",
          "speak",
          "~2 мин",
          "Для каждой ситуации скажи вслух два предложения: одно с must (догадка), другое с must (обязанность). Например: Your friend is smiling after the exam. → You must be happy! / You must tell me your result!",
          { audio: ["You must be happy! You must tell me your result!", "You must be tired — you have been working all day. You must take a break.", "He must be at home — the lights are on. He must call his mum.", "They must have arrived — their car is outside. They must come to our party."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В одном значении must использован неправильно. Исправь предложения:\n1. You mustn't be hungry — you have just had lunch.\n2. She must to be a doctor — she works in a hospital.\n3. You must be quite during the exam!\n4. He musts be at home.",
          { answer: "1. You can't be hungry — you have just had lunch. (отрицание догадки)\n2. She must be a doctor — she works in a hospital.\n3. You must be quiet during the exam!\n4. He must be at home." },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-07",
      title: "Вопросы и ответы-догадки",
      summary: "Учимся задавать вопросы-предположения (Where can he be? What might have happened?) и отвечать на них.",
      blocks: [
        p(
          "Чтобы спросить о предположении, мы часто используем can или could после вопросительного слова: Where can he be? — Где он может быть? Who could it be? — Кто это может быть? What might have happened? — Что могло случиться? Ещё один частый способ — обычный вопрос с Do you think…?: Do you think he is at home?",
        ),
        table(
          ["Вопрос", "Возможный ответ", "Комментарий"],
          [
            { cells: ["Why is the door open?", "It might be the wind.", "вопрос о причине"], audio: ["Why is the door open?", "It might be the wind."] },
            { cells: ["Where can he be?", "He must be in the garden.", "where + can + подлежащее + be"], audio: ["Where can he be?", "He must be in the garden."] },
            { cells: ["What time is she coming?", "She might come around six.", "might + глагол"], audio: ["What time is she coming?", "She might come around six."] },
            { cells: ["Do you think it will rain?", "It might. The sky is grey.", "после Do you think — обычный порядок слов"], audio: ["Do you think it will rain?", "It might. The sky is grey."] },
            { cells: ["Who could it be?", "It could be Ann.", "who + could + be"], audio: ["Who could it be?", "It could be Ann."] },
            { cells: ["What can it mean?", "It might mean «danger».", "what + can + it + mean"], audio: ["What can it mean?", "It might mean danger."] },
          ],
        ),
        note(
          "В вопросах-догадках с can / could / might вопросительное слово стоит на первом месте, а модальный глагол — перед подлежащим: Where can he be? (не Where he can be?) Who could it be? (не Who it could be?). А вот после Do you think…? порядок слов обычный, как в утверждении: Do you think he is at home? (не Do you think is he at home?).",
        ),
        list([
          "— Where can she be? — She might be in the library.",
          "— Why is the light on? — Someone must be at home.",
          "— What might have happened? — He might have forgotten about the meeting.",
          "— Do you think he knows? — He must know. Everybody knows.",
          "— Who could it be? — It could be your cousin.",
        ]),
        quiz(
          [
            q("— ___? — He must be in the library.", ["Where he can be", "Where can he be", "Where does he can be", "Where is he can be"], 1, "Вопрос-догадка: Where + can + he + be? — Where can he be?"),
            q("The phone is ringing, but nobody is answering. — Who ___?", ["could it be", "could be it", "it could be", "could is it"], 0, "Who + could + it + be: Who could it be? — Кто это может быть?"),
            q("Ты хочешь предположить, что дверь открыл ветер. Выбери правильную реплику.", ["Why is the door open? — It might be the wind.", "Why is the door open? — It must to be the wind.", "Why is the door open? — It can be wind might.", "Why is the door open? — It might wind."], 0, "Предположение: It might be the wind. — Возможно, это ветер."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Задай вопрос-догадку",
          "write",
          "~3 мин",
          "Составь вопросы к ситуациям, используя слова в скобках:\n1. The light in the kitchen is on. (who / be / it?)\n2. The front door is open. (why / be / it open?)\n3. Your friend is very late. (where / can / she / be?)\n4. There is a strange noise outside. (what / might / have happened?)",
          { answer: "1. Who can it be?\n2. Why is the front door open?\n3. Where can she be?\n4. What might have happened?" },
        ),
        task(
          "speak-1",
          "Диалог-загадка",
          "speak",
          "~2 мин",
          "Разыграй вслух короткий диалог: задай 3 вопроса-догадки о ситуации «свет в окне, но никто не открывает дверь» и ответь на них.",
          { audio: ["Why is the light on? — Someone must be at home.", "Where can they be? — They might be in the garden.", "Who could it be? — It could be my neighbour.", "Do you think they are asleep? — They might be."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопрос",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай вопросы. Ответь на каждый догадкой с must, might или can't.",
          { audio: ["Why is the door open?", "Where can Tom be?", "Who could it be?"], answer: "Возможные ответы:\n1. It might be the wind. / Someone must be at home.\n2. He must be in the garden. / He might be at work.\n3. It could be Ann. / It must be our neighbour." },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-08",
      title: "Описываю ситуацию и делаю предположения",
      summary: "Учимся связно описывать ситуацию и строить цепочку догадок о том, что произошло (5–6 предложений).",
      blocks: [
        p(
          "Связный текст-рассуждение строится так: сначала факты, которые мы видим, потом догадки — от самой уверенной к самой осторожной. Уверенная догадка: must have + V3. Альтернатива: might have + V3 или maybe. Отрицание: can't have + V3. В конце — вывод: So I think… / That's why…",
        ),
        list(
          [
            "1) Факт: I came home and saw that the lights were on, but nobody answered the door.",
            "2) Уверенная догадка: Someone must be at home.",
            "3) Альтернатива: Or maybe they have just left, and they forgot to turn off the lights.",
            "4) Ещё одна догадка: They might have gone to the shop.",
            "5) Отрицание: They can't have gone far — their coats are still here.",
            "6) Вывод: So I think they will come back very soon.",
          ],
          true,
        ),
        table(
          ["Факт", "Догадка", "Связка"],
          [
            { cells: ["There are footprints on the carpet.", "Someone must have come in with dirty shoes.", "must have + V3"], audio: ["Someone must have come in with dirty shoes."] },
            { cells: ["The door is unlocked.", "Maybe he forgot to lock it.", "maybe + предложение"], audio: ["Maybe he forgot to lock it."] },
            { cells: ["The window is broken.", "It might have been the storm.", "might have + V3"], audio: ["It might have been the storm."] },
            { cells: ["Her coat is still here.", "She can't have left.", "can't have + V3"], audio: ["She can't have left."] },
            { cells: ["The car is parked outside.", "They must be at home.", "must be"], audio: ["They must be at home."] },
          ],
        ),
        note(
          "Полезные связки: probably (вероятно), maybe (может быть), I think…, It's possible that…, Or maybe…, So… Ошибки, которых стоит избегать: He must have went ✗ → He must have gone ✓; They can't have went far ✗ → They can't have gone far ✓; «возможно, они ушли» → They might have left ✓ (не They might left).",
        ),
        quiz(
          [
            q("The car is in the garage, but the engine is still warm. Someone ___ it recently.", ["must have used", "must use", "can't have used", "might to use"], 0, "Вывод по факту о прошлом: must have + V3 — must have used."),
            q("Какое предложение лучше всего начинает текст-рассуждение о загадочной ситуации?", ["I like reading detective stories.", "When I came home yesterday, the front door was open.", "My favourite detective is Sherlock Holmes.", "Mysteries are always very interesting."], 1, "Текст-рассуждение начинается с факта-ситуации: When I came home yesterday, the front door was open."),
            q("Her bag is on the chair, but she isn't in the room. She ___ far.", ["can't have gone", "must have gone", "might have gone", "must go"], 0, "Сумка здесь — значит, она не могла уйти далеко: She can't have gone far."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши ситуацию и сделай выводы",
          "write",
          "~5 мин",
          "Представь: ты вернулся домой и увидел открытое окно, грязные следы на полу и разбитую вазу. Напиши 5–6 предложений: 2 факта, уверенную догадку (must have), альтернативу (might have / maybe) и отрицание (can't have).",
          { answer: "Образец: When I came home yesterday, the window was open and there were dirty footprints on the floor. Someone must have climbed in through the window. The vase must have fallen off the table. Or maybe the cat did it. It can't have been a thief — nothing is missing. So I think it was just a strong wind or our cat." },
        ),
        task(
          "speak-1",
          "Расскажи без тетради",
          "speak",
          "~2 мин",
          "Расскажи свой текст вслух, не подглядывая. Используй must have, might have, can't have и связки maybe, so, I think.",
          { audio: ["Someone must have climbed in through the window.", "The vase must have fallen off the table.", "Or maybe the cat did it.", "It can't have been a thief — nothing is missing.", "So I think it was just our cat."] },
        ),
        task(
          "check-1",
          "Найди ошибки в рассуждении",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Someone must have went into the house.\n2. They can't have took the money.\n3. Maybe he forget his keys at home.\n4. She might have lose her phone.\n5. It must be rain at night.",
          { answer: "1. Someone must have gone into the house.\n2. They can't have taken the money.\n3. Maybe he forgot his keys at home.\n4. She might have lost her phone.\n5. It must have rained at night." },
        ),
      ],
    },
    {
      itemId: "b1b-deductions-guesses-09",
      title: "Пишу текст-загадку «Что произошло?»",
      summary: "Собираем всё вместе: пишем короткий текст-загадку из 5–6 предложений с фактами, догадками и вопросом читателю.",
      blocks: [
        p(
          "Текст-загадка — это короткая история, в которой описано странное место или ситуация. Читатель должен сам догадаться, что произошло. В тексте есть три части: факты (что видим), догадки рассказчика (must have, might have, can't have) и вопрос к читателю в конце. Объём — 5–6 предложений.",
        ),
        list(
          [
            "1) Заголовок и факты: The Mystery of the Open Window. The window is broken and there are footprints on the floor.",
            "2) Уверенная догадка: Someone must have climbed in through the window.",
            "3) Альтернатива: Maybe it was the neighbour's cat, or the wind might have opened the window.",
            "4) Отрицание: It can't have been a thief — nothing is missing.",
            "5) Странная деталь: The strange thing is that the door is locked from the inside.",
            "6) Вопрос читателю: What do you think happened?",
          ],
          true,
        ),
        table(
          ["Речевой образец", "Пример", "Перевод"],
          [
            { cells: ["Someone must have + V3…", "Someone must have climbed in…", "Кто-то, должно быть, …"], audio: ["Someone must have climbed in."] },
            { cells: ["It might have been…", "It might have been the storm.", "Возможно, это был(о)…"], audio: ["It might have been the storm."] },
            { cells: ["It can't have been…", "It can't have been an accident.", "Не может быть, чтобы это был(о)…"], audio: ["It can't have been an accident."] },
            { cells: ["There is no sign of…", "There is no sign of a break-in.", "Нет никаких следов…"], audio: ["There is no sign of a break-in."] },
            { cells: ["The strange thing is that…", "The strange thing is that the door was locked.", "Странно то, что…"], audio: ["The strange thing is that the door was locked."] },
            { cells: ["What do you think happened?", "What do you think happened to the money?", "Как ты думаешь, что произошло?"], audio: ["What do you think happened?"] },
          ],
        ),
        note(
          "Образец загадки: The window is broken and there are footprints on the floor. Someone must have climbed in through the window. The strange thing is that nothing is missing. Maybe the thief was looking for something small, like money or jewellery. It can't have been the wind — the window is broken from the outside. What do you think happened? Ошибки: must have + V3 (не must have went), can't have + V3, прямой порядок слов в вопросах.",
        ),
        quiz(
          [
            q("The window is broken and there are footprints on the floor. Someone ___ in.", ["must have climbed", "must have climb", "can't have climbed", "must climbed"], 0, "Уверенная догадка о прошлом: must have + V3 — must have climbed."),
            q("Какое предложение лучше всего закончить текст-загадку?", ["What do you think happened?", "I don't like detective stories.", "The window was broken, and there were footprints on the floor.", "It was a dark and stormy night, and I was very tired."], 0, "Вопрос What do you think happened? приглашает читателя разгадать загадку."),
            q("There is no sign of a break-in, and the door is locked from the inside. The thief ___ through the door.", ["can't have come", "must have come", "might to come", "must come"], 0, "Факты противоречат догадке: can't have + V3 — can't have come."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст-загадку",
          "write",
          "~6 мин",
          "Придумай и напиши текст-загадку «Что произошло?» (5–6 предложений). Опиши странную ситуацию (например: открытая дверь, потерянные ключи, шум на чердаке), используй must have, might have и can't have, а в конце задай вопрос читателю.",
          { answer: "Образец: The Mystery of the Empty Cage. When I woke up, the door of the birdcage was open and my parrot was not there. Someone must have left the door open. Maybe the parrot opened it with its beak — parrots are very clever. It might have flown out through the window. But the window was closed, so it can't have flown away. The strange thing is that there were seeds on the kitchen table. What do you think happened?" },
        ),
        task(
          "speak-1",
          "Загадай загадку",
          "speak",
          "~2 мин",
          "Расскажи свою загадку вслух другу или однокласснику и спроси: What do you think happened? Выслушай его версию и ответь: Good guess! / You might be right!",
          { audio: ["Someone must have left the door open.", "The parrot might have opened it with its beak.", "It can't have flown away — the window was closed.", "What do you think happened?"] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи свою загадку по памяти. Через 3 дня прочитай её снова, исправь ошибки и добавь ещё одну догадку с might have.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
