// Урок A2 · Тема «Правила и советы» (rules-advice).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const RULES_ADVICE_LESSON: CourseLesson = {
  slug: "rules-advice",
  title: "Правила и советы",
  subtitle:
    "Учимся говорить об обязанностях, запретах и советах: must и have to, mustn't, don't have to, should / shouldn't, правила школы, дома и улицы.",
  sections: [
    {
      itemId: "a2-rules-advice-01",
      title: "Обязанности: must и have to",
      summary: "Говорим о том, что нужно делать: You must wear a helmet. I have to do my homework every day.",
      blocks: [
        p(
          "Чтобы сказать «должен, нужно, обязан», используем must или have to. После обоих глаголов ставим начальную форму глагола без to: must wear, have to wear. Глагол must не меняется по лицам, а have to меняется: he has to.",
        ),
        table(
          ["Глагол", "Кто", "Пример", "Перевод"],
          [
            ["must", "все лица", "You must wear a helmet.", "Ты должен носить шлем."],
            ["have to", "I, you, we, they", "I have to do my homework every day.", "Мне приходится делать домашнее задание каждый день."],
            ["has to", "he, she, it", "She has to get up early.", "Ей приходится рано вставать."],
            ["must", "все лица", "We must be on time.", "Мы должны приходить вовремя."],
          ],
        ),
        note(
          "После must — глагол без to: You must wear… (не must to wear). В have to частица to уже есть: I have to go. В разговорной речи have to часто заменяет must.",
        ),
        list([
          "You must listen to the teacher. — Ты должен слушать учителя.",
          "I have to tidy my room every Saturday. — Мне приходится убирать свою комнату каждую субботу.",
          "My brother has to walk the dog. — Моему брату приходится выгуливать собаку.",
        ]),
        quiz(
          [
            q("You ___ wear a helmet on a motorbike.", ["must", "must to", "musts", "have"], 0, "После must — глагол без to: must wear."),
            q("My sister ___ to do her homework every day.", ["have", "has", "must", "is"], 1, "She → has to."),
            q(
              "Выбери правильное предложение об обязанности.",
              ["I have to go home now.", "I have go home now.", "I must to go home now.", "I has to go home now."],
              0,
              "Have to + глагол; must + глагол без to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь must или have / has to",
          "write",
          "~2 мин",
          "Заполни пропуски:\n1. You ___ wear a seat belt in the car.\n2. I ___ to do my chores after school.\n3. My brother ___ to walk the dog.\n4. Students ___ be on time for the lesson.\n5. She ___ to wear a uniform at school.",
          { answer: "1. must (или have to)\n2. have\n3. has\n4. must (или have to)\n5. has" },
        ),
        task(
          "speak-1",
          "Что ты должен делать",
          "speak",
          "~2 мин",
          "Скажи 4 предложения о своих обязанностях: 2 с have to и 2 с must.",
          { audio: ["I have to do my homework every day.", "I have to tidy my room on Saturday.", "I must be on time for school."] },
        ),
        task(
          "check-1",
          "Найди ошибки с must и have to",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. You must to wear a helmet.\n2. He have to get up early.\n3. She musts be on time.\n4. We have to doing our homework.",
          {
            answer:
              "1. You must wear a helmet.\n2. He has to get up early.\n3. She must be on time.\n4. We have to do our homework.",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-02",
      title: "Строгий запрет: mustn't",
      summary: "Говорим, что делать нельзя: You mustn't smoke here. Students mustn't run in the corridor.",
      blocks: [
        p(
          "Mustn't (= must not) означает строгий запрет: «нельзя, не имеешь права». После mustn't — начальная форма глагола без to. Это правило или закон, а не совет.",
        ),
        table(
          ["Ситуация", "Запрет", "Перевод"],
          [
            ["В больнице", "You mustn't smoke here.", "Здесь нельзя курить."],
            ["В школе", "Students mustn't run in the corridor.", "Ученикам нельзя бегать в коридоре."],
            ["В музее", "You mustn't touch the statues.", "Нельзя трогать статуи."],
            ["На дороге", "You mustn't ride a bike without a helmet.", "Нельзя ездить на велосипеде без шлема."],
            ["Дома", "You mustn't play with fire.", "Нельзя играть с огнём."],
          ],
        ),
        note(
          "Mustn't = must not — пишется слитно, читается /ˈmʌsnt/. Не путай с don't have to: mustn't — «нельзя», don't have to — «не обязательно».",
        ),
        list([
          "You mustn't be late for school. — Нельзя опаздывать в школу.",
          "We mustn't use our phones during the lesson. — Нам нельзя пользоваться телефонами на уроке.",
          "You mustn't tell lies. — Нельзя врать.",
        ]),
        quiz(
          [
            q(
              "В музее нельзя трогать картины. Выбери подходящее предложение.",
              [
                "You mustn't touch the paintings.",
                "You don't have to touch the paintings.",
                "You must touch the paintings.",
                "You mustn't to touch the paintings.",
              ],
              0,
              "Строгий запрет — mustn't + глагол без to.",
            ),
            q("Ученикам нельзя бегать в коридоре: Students ___ run in the corridor.", ["mustn't", "mustn't to", "don't have to", "must"], 0, "Нельзя → mustn't run."),
            q(
              "Что означает «You mustn't smoke here»?",
              ["Здесь нельзя курить.", "Здесь не обязательно курить.", "Здесь можно курить.", "Здесь нужно курить."],
              0,
              "Mustn't — строгий запрет: нельзя.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Правила для класса",
          "write",
          "~3 мин",
          "Напиши запреты с mustn't для класса:\n1. (run in the corridor)\n2. (eat in the lesson)\n3. (use a phone)\n4. (be late)\n5. (shout in the library)",
          {
            answer:
              "1. You mustn't run in the corridor.\n2. You mustn't eat in the lesson.\n3. You mustn't use a phone.\n4. You mustn't be late.\n5. You mustn't shout in the library.",
          },
        ),
        task(
          "speak-1",
          "Чего нельзя делать",
          "speak",
          "~2 мин",
          "Назови 4 вещи, которые нельзя делать в школе, в музее или на улице. Используй mustn't.",
          {
            audio: ["You mustn't smoke here.", "Students mustn't run in the corridor.", "You mustn't ride a bike without a helmet."],
          },
        ),
        task(
          "check-1",
          "Mustn't или don't have to?",
          "check",
          "~3 мин",
          "Выбери правильный вариант:\n1. You ___ park here. It's a hospital. (mustn't / don't have to)\n2. You ___ come early. The film starts at six. (mustn't / don't have to)\n3. You ___ smoke here. (mustn't / don't have to)\n4. I ___ wear a uniform on Sunday. (mustn't / don't have to)",
          { answer: "1. mustn't\n2. don't have to\n3. mustn't\n4. don't have to" },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-03",
      title: "Вопросы и отрицания с have to",
      summary: "Спрашиваем об обязанностях и говорим, что делать не обязательно: Do you have to wear a uniform? I don't have to get up early on Sunday.",
      blocks: [
        p(
          "Have to — обычный глагол, поэтому вопросы и отрицания строим с помощью do / does. Вопрос: Do you have to…? / Does she have to…? Отрицание: don't have to / doesn't have to — «не обязательно, не нужно».",
        ),
        table(
          ["Тип", "Форма", "Пример"],
          [
            ["Утверждение", "have to / has to", "She has to wear a uniform."],
            ["Отрицание", "don't have to / doesn't have to", "I don't have to get up early on Sunday."],
            ["Вопрос", "Do you have to…? / Does he have to…?", "Do you have to wear a uniform?"],
            ["Короткий ответ", "Yes, I do. / No, I don't.", "— Do you have to walk the dog? — Yes, I do."],
          ],
        ),
        note(
          "В вопросе и отрицании с does глагол have теряет -s: Does she have to…? She doesn't have to… (не has).",
        ),
        list([
          "Do you have to do chores at home? — Yes, I do. — Тебе приходится делать дела по дому? — Да.",
          "Does your brother have to get up early? — No, he doesn't. — Твоему брату приходится рано вставать? — Нет.",
          "We don't have to wear a uniform at our school. — В нашей школе не обязательно носить форму.",
        ]),
        quiz(
          [
            q("___ you have to wear a uniform at school?", ["Do", "Does", "Are", "Have"], 0, "You → Do you have to…?"),
            q("He ___ get up early on Sunday.", ["doesn't have to", "don't have to", "hasn't to", "doesn't has to"], 0, "He → doesn't have to + глагол."),
            q("— Does she have to walk the dog? — Yes, she ___.", ["does", "do", "has", "is"], 0, "Короткий ответ на вопрос с does: Yes, she does."),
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
          "Напиши вопросы и отрицания:\n1. you / have to / wear a uniform (?) →\n2. she / have to / get up early (?) →\n3. I / have to / go to school on Saturday (–) →\n4. he / have to / do chores (–) →",
          {
            answer:
              "1. Do you have to wear a uniform?\n2. Does she have to get up early?\n3. I don't have to go to school on Saturday.\n4. He doesn't have to do chores.",
          },
        ),
        task(
          "speak-1",
          "Спроси друга",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Do you have to…? и ответь на них: Yes, I do. / No, I don't.",
          {
            audio: ["Do you have to do chores at home?", "Do you have to wear a uniform at school?", "Do you have to get up early on Sunday?"],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах с have to",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Does she has to wear a uniform?\n2. I doesn't have to get up early.\n3. Do he have to do chores?\n4. They don't has to come early.",
          {
            answer:
              "1. Does she have to wear a uniform?\n2. I don't have to get up early.\n3. Does he have to do chores?\n4. They don't have to come early.",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-04",
      title: "Советы: should / shouldn't",
      summary: "Даём советы и рекомендации: You should go to bed earlier. You shouldn't eat so much sugar.",
      blocks: [
        p(
          "Should и shouldn't используем, когда даём совет: «тебе стоит…», «тебе не стоит…». Это не строгий приказ, а рекомендация. После should / shouldn't — глагол без to, форма не меняется по лицам.",
        ),
        table(
          ["Тип", "Пример", "Перевод"],
          [
            ["Совет", "You should go to bed earlier.", "Тебе стоит ложиться спать пораньше."],
            ["Совет", "He should ask his teacher.", "Ему стоит спросить учителя."],
            ["Отрицательный совет", "You shouldn't eat so much sugar.", "Тебе не стоит есть так много сахара."],
            ["Вопрос", "Should I buy this game?", "Мне стоит купить эту игру?"],
            ["Короткий ответ", "Yes, you should. / No, you shouldn't.", "Да, стоит. / Нет, не стоит."],
          ],
        ),
        note("Should не меняется: I should, she should, they should. После should нет to: You should go… (не should to go)."),
        list([
          "You should drink more water. — Тебе стоит пить больше воды.",
          "You shouldn't watch TV so late. — Тебе не стоит смотреть телевизор так поздно.",
          "We should help our parents. — Нам стоит помогать родителям.",
        ]),
        quiz(
          [
            q(
              "Твой друг не высыпается. Что ему посоветовать?",
              [
                "You should go to bed earlier.",
                "You should to go to bed earlier.",
                "You shouldn't go to bed earlier.",
                "You should goes to bed earlier.",
              ],
              0,
              "Совет: should + глагол без to.",
            ),
            q("You ___ eat so much sugar. It's bad for you.", ["shouldn't", "shouldn't to", "don't should", "should"], 0, "Отрицательный совет: shouldn't + глагол."),
            q("She ___ ask her teacher for help.", ["should", "shoulds", "should to", "is should"], 0, "Should не меняется по лицам и стоит без to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай советы",
          "write",
          "~3 мин",
          "Напиши совет с should или shouldn't:\n1. I have a headache. (rest)\n2. I'm always tired. (go to bed earlier)\n3. I want to pass the test. (study every day)\n4. My brother eats a lot of sweets. (eat so many sweets)",
          {
            answer:
              "1. You should rest.\n2. You should go to bed earlier.\n3. You should study every day.\n4. He shouldn't eat so many sweets.",
          },
        ),
        task(
          "speak-1",
          "Советы другу",
          "speak",
          "~2 мин",
          "Дай 3 совета другу, который хочет быть здоровым и хорошо учиться. Используй should и shouldn't.",
          { audio: ["You should go to bed earlier.", "You should drink more water.", "You shouldn't eat so much sugar."] },
        ),
        task(
          "listen-1",
          "Совет или запрет?",
          "listen",
          "~2 мин",
          "Послушай предложения и определи: это совет (advice) или строгий запрет (rule)?",
          {
            audio: [
              "You should go to bed earlier.",
              "You mustn't smoke here.",
              "You shouldn't eat so much sugar.",
              "Students mustn't run in the corridor.",
            ],
            answer: "1. совет\n2. запрет\n3. совет\n4. запрет",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-05",
      title: "Must или have to?",
      summary: "Различаем must (я сам считаю важным) и have to (обязанность по правилам или обстоятельствам).",
      blocks: [
        p(
          "И must, и have to переводятся как «должен», но есть разница. Must — когда я сам считаю что-то важным или говорю о своём решении. Have to — когда обязанность идёт извне: правила школы, законы, обстоятельства.",
        ),
        table(
          ["Ситуация", "Глагол", "Пример"],
          [
            ["Я сам решил", "must", "I must call my mum. She is worried."],
            ["Правило школы", "have to", "I have to wear a uniform at school."],
            ["Правило или закон", "have to", "You have to wear a seat belt in the car."],
            ["Я сам считаю важным", "must", "We must help our friends."],
            ["Так сложились обстоятельства", "have to", "I have to walk to school because the bus is late."],
          ],
        ),
        note(
          "В утверждениях разница часто не очень важна, и носители языка используют оба варианта. Но в вопросах и отрицаниях разница большая: mustn't — нельзя, don't have to — не обязательно.",
        ),
        list([
          "I must call my grandma. I haven't called her for a week. — Мне нужно позвонить бабушке. Я не звонил ей неделю.",
          "I have to wear a uniform at school. — Мне приходится носить форму в школе (так требуют правила).",
          "She has to get up at six because her school starts at eight. — Ей приходится вставать в шесть, потому что школа начинается в восемь.",
        ]),
        quiz(
          [
            q(
              "По правилам школы ты обязан носить форму. Выбери предложение.",
              [
                "I have to wear a uniform at school.",
                "I must wear a uniform at school because I want to.",
                "I mustn't wear a uniform at school.",
                "I don't have to wear a uniform at school.",
              ],
              0,
              "Обязанность по правилам → have to.",
            ),
            q(
              "Ты сам решил, что тебе важно позвонить маме. Выбери предложение.",
              [
                "I must call my mum.",
                "I have to call my mum because the school rules say so.",
                "I mustn't call my mum.",
                "I don't have to call my mum.",
              ],
              0,
              "Собственное решение, внутренняя необходимость → must.",
            ),
            q(
              "В чём разница между must и have to?",
              [
                "Must — моё решение или внутренняя необходимость, have to — обязанность по правилам или обстоятельствам.",
                "Must — только для прошлого, have to — для настоящего.",
                "Must — совет, have to — запрет.",
                "Разницы нет совсем.",
              ],
              0,
              "Must — я сам считаю важным; have to — правила, законы, обстоятельства.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Must или have to?",
          "check",
          "~3 мин",
          "Выбери подходящий вариант и объясни:\n1. I ___ call my mum. I miss her. (must / have to)\n2. At school we ___ be on time. (must / have to)\n3. You ___ wear a seat belt in the car. It's the law. (must / have to)\n4. I ___ help my friend. He is in trouble. (must / have to)",
          {
            answer:
              "1. must (моё решение)\n2. have to (правило школы)\n3. have to (закон)\n4. must (я сам считаю важным)",
          },
        ),
        task(
          "write-1",
          "Твои обязанности",
          "write",
          "~3 мин",
          "Напиши 4 предложения: 2 с must (что ты сам считаешь важным) и 2 с have to (что ты обязан делать по правилам или обстоятельствам).",
          {
            answer:
              "Образец: I must call my grandma today. I must help my friend. I have to wear a uniform at school. I have to do my chores every day.",
          },
        ),
        task(
          "speak-1",
          "Объясни разницу",
          "speak",
          "~2 мин",
          "Объясни вслух по-русски разницу между двумя предложениями из озвучки. Затем приведи свои два примера.",
          { audio: ["I must call my mum.", "I have to wear a uniform at school."] },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-06",
      title: "Mustn't или don't have to?",
      summary: "Не путаем запрет и отсутствие необходимости: You mustn't park here. — нельзя; You don't have to come early. — не обязательно.",
      blocks: [
        p(
          "Это одна из самых частых ошибок. Mustn't — строгий запрет: «нельзя, не разрешается». Don't have to — «не обязательно, не нужно»: можно сделать, но не обязательно.",
        ),
        table(
          ["Фраза", "Значение", "Пример"],
          [
            ["mustn't", "нельзя, запрещено", "You mustn't park here. — Парковаться здесь запрещено."],
            ["don't have to", "не обязательно", "You don't have to come early. — Тебе не обязательно приходить рано."],
            ["mustn't", "нельзя", "You mustn't smoke here. — Здесь нельзя курить."],
            ["doesn't have to", "не обязательно", "She doesn't have to wear a uniform on Sunday. — Ей не обязательно носить форму в воскресенье."],
            ["don't have to", "не обязательно", "We don't have to do our homework today. — Нам не обязательно делать домашнее задание сегодня."],
          ],
        ),
        note(
          "Сравни: You mustn't go. — Тебе нельзя идти (запрещено). You don't have to go. — Тебе не обязательно идти (можешь остаться).",
        ),
        list([
          "You mustn't take photos in this museum. — В этом музее нельзя фотографировать.",
          "You don't have to take photos. I will take them. — Тебе не обязательно фотографировать. Я сам сфотографирую.",
          "He doesn't have to get up early on Saturday. — В субботу ему не нужно рано вставать.",
        ]),
        quiz(
          [
            q(
              "В музее висит табличка «No photos». Что она означает?",
              [
                "You mustn't take photos here.",
                "You don't have to take photos here.",
                "You should take photos here.",
                "You have to take photos here.",
              ],
              0,
              "Запрет → mustn't.",
            ),
            q(
              "Ты можешь прийти рано, но это не обязательно. Выбери предложение.",
              ["You don't have to come early.", "You mustn't come early.", "You must come early.", "You should come early."],
              0,
              "Отсутствие необходимости → don't have to.",
            ),
            q("You ___ park here. It's a hospital entrance.", ["mustn't", "don't have to", "must", "doesn't have to"], 0, "Парковка запрещена → mustn't park."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Выбери правильный вариант",
          "check",
          "~3 мин",
          "Вставь mustn't или don't / doesn't have to:\n1. You ___ smoke here. It's a hospital.\n2. You ___ come early. The film starts at six.\n3. Students ___ run in the corridor.\n4. She ___ get up early on Sunday.\n5. You ___ park here. It's a bus stop.",
          { answer: "1. mustn't\n2. don't have to\n3. mustn't\n4. doesn't have to\n5. mustn't" },
        ),
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~4 мин",
          "Переведи:\n1. Здесь нельзя курить.\n2. Тебе не обязательно приходить рано.\n3. Нельзя парковаться здесь.\n4. Ей не нужно рано вставать в воскресенье.",
          {
            answer:
              "1. You mustn't smoke here.\n2. You don't have to come early.\n3. You mustn't park here.\n4. She doesn't have to get up early on Sunday.",
          },
        ),
        task(
          "speak-1",
          "Две ситуации",
          "speak",
          "~2 мин",
          "Придумай и скажи по одному предложению с mustn't (запрет) и don't have to (не обязательно) о школе или доме.",
          { audio: ["You mustn't park here.", "You don't have to come early."] },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-07",
      title: "Правила в школе, дома и на улице",
      summary: "Рассказываем о правилах вокруг нас: At school we must be on time. At home we have to tidy our rooms. On the road we must wear a seat belt.",
      blocks: [
        p(
          "Правила окружают нас везде. В школе, дома и на улице есть свои обязанности и запреты. Рассказывая о правилах, используй must, mustn't, have to и should.",
        ),
        table(
          ["Где", "Правило", "Перевод"],
          [
            ["В школе", "We must be on time. We mustn't run in the corridor.", "Мы должны приходить вовремя. Нам нельзя бегать в коридоре."],
            ["Дома", "We have to tidy our rooms and do the chores.", "Мы должны убирать свои комнаты и делать дела по дому."],
            ["На улице", "You mustn't cross the road at a red light.", "Нельзя переходить дорогу на красный свет."],
            ["На дороге", "You must wear a seat belt in the car.", "В машине нужно пристёгиваться ремнём безопасности."],
            ["В библиотеке", "You mustn't talk loudly. You should be quiet.", "Нельзя громко разговаривать. Стоит вести себя тихо."],
          ],
        ),
        note(
          "Полезные фразы: be on time (приходить вовремя), be late for (опаздывать на), follow the rules (соблюдать правила), break the rules (нарушать правила).",
        ),
        list([
          "At school we must listen to the teacher and be on time. — В школе мы должны слушать учителя и приходить вовремя.",
          "At home I have to do my chores: wash the dishes and tidy my room. — Дома я должен делать дела по дому: мыть посуду и убирать комнату.",
          "On the street you mustn't ride a bike without a helmet. — На улице нельзя ездить на велосипеде без шлема.",
        ]),
        quiz(
          [
            q(
              "Какое правило подходит для школы?",
              [
                "Students mustn't run in the corridor.",
                "Students must run in the corridor.",
                "Students don't have to be on time.",
                "Students should break the rules.",
              ],
              0,
              "В школе нельзя бегать в коридоре → mustn't run.",
            ),
            q("At home we ___ tidy our rooms. It's a family rule.", ["have to", "mustn't", "don't have to", "has to"], 0, "Обязанность по правилам семьи → have to (we)."),
            q("You ___ cross the road at a red light.", ["mustn't", "must", "should", "have to"], 0, "Переходить на красный свет запрещено → mustn't."),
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
          "Напиши по 2 правила для школы, дома и улицы. Используй must, mustn't, have to, should.",
          {
            answer:
              "Образец: At school we must be on time. We mustn't run in the corridor. At home we have to tidy our rooms. We mustn't play with fire. In the car you must wear a seat belt. On the street you mustn't cross the road at a red light.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о правилах",
          "speak",
          "~2 мин",
          "Расскажи вслух о 4 правилах: 2 в школе и 2 дома или на улице.",
          { audio: ["At school we must be on time.", "At home we have to tidy our rooms.", "On the road we must wear a seat belt."] },
        ),
        task(
          "listen-1",
          "Где это правило?",
          "listen",
          "~2 мин",
          "Послушай правила и скажи, где они действуют: at school, at home, in the car или in the library.",
          {
            audio: [
              "You must be quiet.",
              "You must wear a seat belt.",
              "You mustn't run in the corridor.",
              "You have to wash the dishes.",
            ],
            answer: "1. in the library\n2. in the car\n3. at school\n4. at home",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-08",
      title: "Спрашиваем совета: What should I do?",
      summary: "Спрашиваем совета и отвечаем: What should I do? — You should ask your teacher. Should I buy this game? — I don't think so.",
      blocks: [
        p(
          "Когда не знаешь, как поступить, спроси совета: What should I do? или Should I…? В ответ используй You should… / You shouldn't… или I think so. / I don't think so.",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            ["What should I do?", "You should ask your teacher.", "Что мне делать? — Тебе стоит спросить учителя."],
            ["Should I buy this game?", "I don't think so. It's expensive.", "Мне стоит купить эту игру? — Я думаю, нет. Она дорогая."],
            ["Should I go to bed?", "Yes, you should. You look tired.", "Мне стоит лечь спать? — Да, стоит. Ты выглядишь уставшим."],
            ["I have a headache. What should I do?", "You should rest and drink some water.", "У меня болит голова. Что мне делать? — Тебе стоит отдохнуть и попить воды."],
            ["I don't understand this rule. What should I do?", "You should ask your teacher for help.", "Я не понимаю это правило. Что мне делать? — Тебе стоит попросить учителя о помощи."],
          ],
        ),
        note(
          "В вопросе should выходит перед подлежащим: Should I…? Should we…? Should he…? Ответ: Yes, you should. / No, you shouldn't. I think so. — Думаю, да. I don't think so. — Думаю, нет.",
        ),
        list([
          "— I want to learn English better. What should I do? — You should read books in English.",
          "— Should I tell my mum about the problem? — Yes, you should.",
          "— Should we buy this bike? — I don't think so. It's too expensive.",
        ]),
        quiz(
          [
            q(
              "— I don't understand this rule. What should I do? — ___",
              [
                "You should ask your teacher.",
                "You mustn't ask your teacher.",
                "You should to ask your teacher.",
                "You don't have to ask your teacher.",
              ],
              0,
              "Совет: You should + глагол без to.",
            ),
            q(
              "— Should I buy this game? — No, I ___. It's too expensive.",
              ["don't think so", "think so", "should", "don't"],
              0,
              "I don't think so. — Думаю, нет.",
            ),
            q(
              "Выбери правильный вопрос о совете.",
              ["Should I go to bed now?", "Do I should go to bed now?", "Should I to go to bed now?", "I should go to bed now?"],
              0,
              "Вопрос: Should + подлежащее + глагол без to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Диалог-совет",
          "speak",
          "~3 мин",
          "Разыграй два коротких диалога: в первом спроси совета (What should I do?), во втором — Should I…? и ответь Yes, you should. / No, you shouldn't.",
          { audio: ["What should I do?", "You should ask your teacher.", "Should I buy this game?", "I don't think so."] },
        ),
        task(
          "write-1",
          "Дай советы",
          "write",
          "~3 мин",
          "Ответь на вопросы советами:\n1. I'm always tired. What should I do?\n2. I want to pass the test. What should I do?\n3. Should I eat so many sweets?\n4. Should I watch TV all evening?",
          {
            answer:
              "1. You should go to bed earlier.\n2. You should study every day.\n3. No, you shouldn't.\n4. No, you shouldn't. You should read a book or go for a walk.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах о совете",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. What I should do?\n2. You should to ask your teacher.\n3. Should I to buy this game?\n4. Yes, you should to.",
          {
            answer:
              "1. What should I do?\n2. You should ask your teacher.\n3. Should I buy this game?\n4. Yes, you should.",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-09",
      title: "Пишу правила для класса или лагеря",
      summary: "Собираем всё вместе: пишем 5–6 правил для класса или лагеря с must, mustn't, should и don't.",
      blocks: [
        p(
          "Правила для класса или лагеря — это короткие предложения с must, mustn't, should и don't. Их пишут так, чтобы все поняли, что можно, что нужно и чего нельзя.",
        ),
        list(
          [
            "1) Начни с обязанностей: You must… / You have to…",
            "2) Добавь запреты: You mustn't… / Don't…",
            "3) Дай полезные советы: You should…",
            "4) Проверь: после must / mustn't / should — глагол без to?",
            "5) Проверь: не перепутал(а) mustn't и don't have to?",
          ],
          true,
        ),
        table(
          ["Правило", "Пример", "Перевод"],
          [
            ["Обязанность", "You must listen to the teacher.", "Ты должен слушать учителя."],
            ["Запрет", "You mustn't run in the corridor.", "Нельзя бегать в коридоре."],
            ["Запрет", "Don't be late for the lesson.", "Не опаздывай на урок."],
            ["Совет", "You should bring a notebook.", "Тебе стоит принести тетрадь."],
            ["Совет", "You should be careful on the stairs.", "Тебе стоит быть осторожным на лестнице."],
          ],
        ),
        note(
          "Don't be late… — «не опаздывай»: после don't глагол be. Сравни: You mustn't be late. — «Нельзя опаздывать» (строгий запрет).",
        ),
        quiz(
          [
            q(
              "Какое правило для класса написано грамматически правильно и подходит ученикам?",
              [
                "You must listen to the teacher.",
                "You must to listen to the teacher.",
                "You mustn't listen to the teacher.",
                "You should to listen to the teacher.",
              ],
              0,
              "Must + глагол без to.",
            ),
            q(
              "Какое правило запрещает бегать в коридоре?",
              [
                "You mustn't run in the corridor.",
                "You don't have to run in the corridor.",
                "You should run in the corridor.",
                "You must run in the corridor.",
              ],
              0,
              "Запрет → mustn't run.",
            ),
            q(
              "Какое правило — совет?",
              [
                "You should bring a notebook.",
                "You must bring a notebook.",
                "You mustn't bring a notebook.",
                "You have to bring a notebook.",
              ],
              0,
              "Should — совет, рекомендация.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши правила для класса или лагеря",
          "write",
          "~5 мин",
          "Напиши 5–6 правил для класса или лагеря. Используй must, mustn't, should и don't. Не забудь про глагол без to после must / mustn't / should. Затем проверь себя: нет ли ошибок вроде must to, mustn't to или should to и не перепутан ли mustn't с don't have to.",
          {
            answer:
              "Образец: You must listen to the teacher. You must be on time. You mustn't run in the corridor. Don't be late for the lesson. You should bring a notebook. You should be careful on the stairs.",
          },
        ),
        task(
          "teacher-1",
          "Проверь правила с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи свои правила преподавателю. Обсудите: все ли правила понятны, правильно ли выбраны must, mustn't, should и don't have to.",
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через день прочитай свои правила вслух по памяти. Через 3 дня составь 3 новых правила для лагеря.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
