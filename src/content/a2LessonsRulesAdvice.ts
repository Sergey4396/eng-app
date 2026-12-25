// Урок A2 · Тема «Правила и советы» (rules-advice).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const RULES_ADVICE_LESSON: CourseLesson = {
  slug: "rules-advice",
  title: "Правила и советы",
  subtitle:
    "Учимся различать must и have to, mustn't и don't have to, задавать вопросы с have to, давать и спрашивать советы с should, говорить о правилах в школе, дома и на улице и просить разрешения.",
  sections: [
    {
      itemId: "a2-rules-advice-01",
      title: "Must или have to: личное решение и правило",
      summary: "Различаем must (я сам считаю важным) и have to (обязанность по правилам или обстоятельствам).",
      blocks: [
        p(
          "И must, и have to переводятся как «должен, нужно», но по-разному показывают, откуда идёт обязанность. Must — когда я сам решил, что это важно, или говорю о своём внутреннем чувстве. Have to — когда обязанность идёт извне: правила школы, законы, расписание, обстоятельства.",
        ),
        table(
          ["Откуда обязанность", "Глагол", "Пример", "Перевод"],
          [
            ["Я сам так решил", "must", "I must call my mum.", "Мне нужно позвонить маме."],
            ["Правило школы", "have to", "I have to wear a uniform.", "Мне приходится носить форму."],
            ["Закон или правило", "have to", "You have to wear a seat belt in the car.", "В машине нужно пристёгиваться ремнём."],
            ["Обстоятельства", "have to", "I have to walk to school because the bus is late.", "Мне приходится идти в школу пешком, потому что автобус опаздывает."],
            ["Я сам считаю важным", "must", "We must help our friends.", "Мы должны помогать друзьям."],
          ],
        ),
        note(
          "Формы: must не меняется по лицам (I must, she must, they must), а have to меняется: he / she / it → has to. После must — глагол без to (must call), в have to частица to уже есть (have to call).",
        ),
        list([
          "I must call my mum. — Мне нужно позвонить маме (я сам решил).",
          "I have to wear a uniform. — Мне приходится носить форму (по правилам школы).",
          "She has to get up at six because her school starts at eight. — Ей приходится вставать в шесть, потому что школа начинается в восемь.",
        ]),
        quiz(
          [
            q(
              "Ты сам решил, что тебе важно позвонить маме. Выбери предложение.",
              [
                "I must call my mum.",
                "I have to call my mum because the school rules say so.",
                "I mustn't call my mum.",
                "I don't have to call my mum.",
              ],
              0,
              "Личное решение, внутренняя необходимость → must.",
            ),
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
              "My brother ___ to walk the dog every evening. It's a family rule.",
              ["have", "has", "must", "is"],
              1,
              "He → has to; после must частицы to не бывает.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Must или have to?",
          "write",
          "~3 мин",
          "Выбери подходящий вариант и объясни:\n1. I ___ call my mum. I miss her. (must / have to)\n2. At school we ___ be on time. (must / have to)\n3. You ___ wear a seat belt in the car. It's the law. (must / have to)\n4. I ___ help my friend. He is in trouble. (must / have to)",
          {
            answer:
              "1. must (моё решение)\n2. have to (правило школы)\n3. have to (закон)\n4. must (я сам считаю важным)",
          },
        ),
        task(
          "speak-1",
          "Объясни разницу",
          "speak",
          "~2 мин",
          "Объясни вслух по-русски разницу между двумя предложениями из озвучки. Затем приведи свои два примера: один с must, один с have to.",
          { audio: ["I must call my mum.", "I have to wear a uniform at school."] },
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
      title: "Mustn't или don't have to: запрет и «не обязательно»",
      summary: "Не путаем строгий запрет mustn't и отсутствие необходимости don't have to.",
      blocks: [
        p(
          "Mustn't (= must not) — строгий запрет: «нельзя, не разрешается». Don't have to — «не обязательно, не нужно»: можно сделать, но никто не заставляет. Это одна из самых частых ошибок.",
        ),
        table(
          ["Фраза", "Значение", "Пример", "Перевод"],
          [
            ["mustn't", "нельзя, запрещено", "You mustn't park here.", "Парковаться здесь запрещено."],
            ["don't have to", "не обязательно", "You don't have to come early.", "Тебе не обязательно приходить рано."],
            ["mustn't", "нельзя", "You mustn't smoke here.", "Здесь нельзя курить."],
            ["doesn't have to", "не обязательно", "She doesn't have to wear a uniform on Sunday.", "Ей не обязательно носить форму в воскресенье."],
            ["don't have to", "не обязательно", "We don't have to do our homework today.", "Нам не обязательно делать домашнее задание сегодня."],
          ],
        ),
        note(
          "Сравни: You mustn't go. — Тебе нельзя идти (запрещено). You don't have to go. — Тебе не обязательно идти (можешь остаться). После mustn't — глагол без to: mustn't park.",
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
          "Mustn't или don't have to?",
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
      itemId: "a2-rules-advice-03",
      title: "Вопросы и краткие ответы с have to",
      summary: "Спрашиваем об обязанностях: Do you have to wear a uniform? — Yes, I do. / No, I don't. Does she have to get up early?",
      blocks: [
        p(
          "Have to — обычный глагол, поэтому вопросы строим с помощью do / does. Вопрос: Do you have to…? / Does she have to…? В кратком ответе повторяем do / does: Yes, I do. / No, I don't. Yes, she does. / No, she doesn't.",
        ),
        table(
          ["Вопрос", "Краткий ответ", "Перевод"],
          [
            ["Do you have to wear a uniform?", "Yes, I do. / No, I don't.", "Тебе приходится носить форму? — Да. / Нет."],
            ["Does she have to get up early?", "Yes, she does. / No, she doesn't.", "Ей приходится рано вставать? — Да. / Нет."],
            ["Do they have to do chores?", "Yes, they do. / No, they don't.", "Им приходится делать дела по дому? — Да. / Нет."],
            ["Does he have to walk the dog?", "Yes, he does. / No, he doesn't.", "Ему приходится выгуливать собаку? — Да. / Нет."],
            ["Do we have to be on time?", "Yes, we do. / No, we don't.", "Нам нужно приходить вовремя? — Да. / Нет."],
          ],
        ),
        note(
          "В вопросе с does глагол have теряет -s: Does she have to…? (не Does she has to…). В кратком ответе не говорим Yes, she has. — только Yes, she does.",
        ),
        list([
          "— Do you have to do chores at home? — Yes, I do.",
          "— Does your brother have to get up early? — No, he doesn't.",
          "— Do they have to wear a uniform? — Yes, they do.",
        ]),
        quiz(
          [
            q("___ you have to wear a uniform at school?", ["Do", "Does", "Are", "Have"], 0, "You → Do you have to…?"),
            q("___ she have to get up early on Monday?", ["Do", "Does", "Is", "Has"], 1, "She → Does she have to…?"),
            q("— Does she have to walk the dog? — Yes, she ___.", ["does", "do", "has", "is"], 0, "Краткий ответ на вопрос с does: Yes, she does."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы и краткие ответы",
          "write",
          "~3 мин",
          "Напиши вопросы:\n1. you / have to / wear a uniform (?) →\n2. she / have to / get up early (?) →\n3. he / have to / do chores (?) →\n4. they / have to / be on time (?) →",
          {
            answer:
              "1. Do you have to wear a uniform?\n2. Does she have to get up early?\n3. Does he have to do chores?\n4. Do they have to be on time?",
          },
        ),
        task(
          "speak-1",
          "Спроси друга",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Do you have to…? и ответь на них: Yes, I do. / No, I don't. Затем спроси о друге или подруге с Does he / she have to…?",
          {
            audio: ["Do you have to do chores at home?", "Yes, I do. / No, I don't.", "Does your best friend have to get up early?"],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах с have to",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Does she has to wear a uniform?\n2. Do he have to do chores?\n3. Are you have to get up early?\n4. — Does they have to come early? — Yes, they do.",
          {
            answer:
              "1. Does she have to wear a uniform?\n2. Does he have to do chores?\n3. Do you have to get up early?\n4. — Do they have to come early? — Yes, they do.",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-04",
      title: "Отрицания с have to / has to",
      summary: "Говорим, что делать не обязательно: I don't have to get up early on Sunday. He doesn't have to help me.",
      blocks: [
        p(
          "Отрицание с have to строим с помощью don't / doesn't: I don't have to…, he doesn't have to…. Оно означает «не обязательно, не нужно», а не «нельзя». Для запрета используем mustn't.",
        ),
        table(
          ["Кто", "Отрицание", "Пример", "Перевод"],
          [
            ["I, you, we, they", "don't have to", "I don't have to get up early on Sunday.", "В воскресенье мне не нужно рано вставать."],
            ["he, she, it", "doesn't have to", "He doesn't have to help me.", "Ему не обязательно помогать мне."],
            ["I, you, we, they", "don't have to", "We don't have to wear a uniform at our school.", "В нашей школе не обязательно носить форму."],
            ["he, she, it", "doesn't have to", "She doesn't have to cook today.", "Ей не нужно сегодня готовить."],
            ["I, you, we, they", "don't have to", "They don't have to come early.", "Им не обязательно приходить рано."],
          ],
        ),
        note(
          "После doesn't глагол have стоит без -s: He doesn't have to help me. (не doesn't has to). Не путай: He doesn't have to help. — Ему не обязательно помогать. He mustn't help. — Ему нельзя помогать.",
        ),
        list([
          "I don't have to get up early on Sunday. — В воскресенье мне не нужно рано вставать.",
          "He doesn't have to help me. — Ему не обязательно помогать мне.",
          "You don't have to bring a notebook. — Тебе не обязательно приносить тетрадь.",
        ]),
        quiz(
          [
            q(
              "В воскресенье тебе не нужно рано вставать. Выбери предложение.",
              [
                "I don't have to get up early on Sunday.",
                "I mustn't get up early on Sunday.",
                "I don't has to get up early on Sunday.",
                "I not have to get up early on Sunday.",
              ],
              0,
              "Отрицание с I: don't have to + глагол.",
            ),
            q(
              "He ___ help me. I can do it myself.",
              ["doesn't have to", "don't have to", "doesn't has to", "not have to"],
              0,
              "He → doesn't have to; после doesn't — have.",
            ),
            q(
              "Что означает «She doesn't have to cook today»?",
              ["Ей не нужно сегодня готовить.", "Ей нельзя сегодня готовить.", "Она должна сегодня готовить.", "Она не умеет готовить."],
              0,
              "Doesn't have to — не обязательно, не нужно.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай предложения отрицательными",
          "write",
          "~3 мин",
          "Напиши отрицания с don't / doesn't have to:\n1. I have to get up early on Sunday. →\n2. He has to help me. →\n3. We have to wear a uniform. →\n4. She has to cook today. →\n5. They have to come early. →",
          {
            answer:
              "1. I don't have to get up early on Sunday.\n2. He doesn't have to help me.\n3. We don't have to wear a uniform.\n4. She doesn't have to cook today.\n5. They don't have to come early.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в отрицаниях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. I doesn't have to get up early.\n2. He don't have to help me.\n3. She doesn't has to cook today.\n4. They not have to come early.",
          {
            answer:
              "1. I don't have to get up early.\n2. He doesn't have to help me.\n3. She doesn't have to cook today.\n4. They don't have to come early.",
          },
        ),
        task(
          "speak-1",
          "Что тебе не нужно делать",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, что тебе или твоим близким не обязательно делать: в воскресенье, на каникулах, после школы.",
          {
            audio: ["I don't have to get up early on Sunday.", "He doesn't have to help me.", "We don't have to wear a uniform."],
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-05",
      title: "Советы с should / shouldn't в конкретных ситуациях",
      summary: "Даём советы об учёбе, друзьях и покупках: You should talk to your teacher. You shouldn't buy it if it's too expensive.",
      blocks: [
        p(
          "Should и shouldn't используем, когда даём совет: «тебе стоит…», «тебе не стоит…». Это рекомендация, а не строгий приказ. После should / shouldn't — глагол без to, форма не меняется по лицам: he should, they should.",
        ),
        table(
          ["Ситуация", "Совет", "Перевод"],
          [
            ["Учёба: не понимаешь тему", "You should talk to your teacher.", "Тебе стоит поговорить с учителем."],
            ["Учёба: скоро тест", "You should study a bit every day.", "Тебе стоит заниматься немного каждый день."],
            ["Друзья: друг грустный", "You should call your friend and listen to him.", "Тебе стоит позвонить другу и выслушать его."],
            ["Покупки: вещь слишком дорогая", "You shouldn't buy it if it's too expensive.", "Тебе не стоит покупать её, если она слишком дорогая."],
            ["Здоровье: поздно ложишься", "You shouldn't go to bed so late.", "Тебе не стоит ложиться спать так поздно."],
          ],
        ),
        note(
          "Should не меняется: I should, she should, they should. После should нет to: You should talk… (не should to talk). Вопрос: Should I…? — Should I buy this game?",
        ),
        list([
          "You should talk to your teacher. — Тебе стоит поговорить с учителем.",
          "You shouldn't buy it if it's too expensive. — Тебе не стоит покупать это, если оно слишком дорогое.",
          "He should say sorry to his friend. — Ему стоит извиниться перед другом.",
        ]),
        quiz(
          [
            q(
              "Ты не понимаешь новую тему. Что посоветовать?",
              [
                "You should talk to your teacher.",
                "You should to talk to your teacher.",
                "You shouldn't talk to your teacher.",
                "You should talks to your teacher.",
              ],
              0,
              "Совет: should + глагол без to.",
            ),
            q(
              "Куртка слишком дорогая. Выбери совет.",
              [
                "You shouldn't buy it if it's too expensive.",
                "You should buy it if it's too expensive.",
                "You shouldn't to buy it if it's too expensive.",
                "You don't should buy it if it's too expensive.",
              ],
              0,
              "Отрицательный совет: shouldn't + глагол без to.",
            ),
            q(
              "Твой друг грустный. Что ему сказать?",
              [
                "You should call your friend and listen to him.",
                "You should to call your friend.",
                "You shouldn't call your friend.",
                "You should calls your friend.",
              ],
              0,
              "Совет с should + глагол без to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай советы в ситуациях",
          "write",
          "~3 мин",
          "Напиши совет с should или shouldn't:\n1. I don't understand the new topic. (talk to your teacher)\n2. This jacket is too expensive. (buy it)\n3. I'm always tired. (go to bed earlier)\n4. My friend is sad. (call him and listen to him)\n5. I want to pass the test. (study a bit every day)",
          {
            answer:
              "1. You should talk to your teacher.\n2. You shouldn't buy it.\n3. You should go to bed earlier.\n4. You should call him and listen to him.\n5. You should study a bit every day.",
          },
        ),
        task(
          "speak-1",
          "Советы другу",
          "speak",
          "~2 мин",
          "Дай 3 совета другу в конкретных ситуациях: он не понимает тему, хочет купить слишком дорогую вещь, скоро тест. Используй should и shouldn't.",
          {
            audio: ["You should talk to your teacher.", "You shouldn't buy it if it's too expensive.", "You should study a bit every day."],
          },
        ),
        task(
          "listen-1",
          "Совет или запрет?",
          "listen",
          "~2 мин",
          "Послушай предложения и определи: это совет (advice) или строгий запрет (rule)?",
          {
            audio: [
              "You should talk to your teacher.",
              "You mustn't smoke here.",
              "You shouldn't buy it if it's too expensive.",
              "Students mustn't run in the corridor.",
            ],
            answer: "1. совет\n2. запрет\n3. совет\n4. запрет",
          },
        ),
      ],
    },
    {
      itemId: "a2-rules-advice-06",
      title: "Спрашиваем совета: What should I do? / Should I…?",
      summary: "Спрашиваем совета и отвечаем: What should I do? — You should ask your parents. Should I buy this game? — I don't think so.",
      blocks: [
        p(
          "Когда не знаешь, как поступить, спроси совета: What should I do? или Should I…? В ответ используй You should… / You shouldn't… или I think so. / I don't think so.",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            ["What should I do?", "You should ask your parents.", "Что мне делать? — Тебе стоит спросить родителей."],
            ["Should I buy this game?", "I don't think so. It's too expensive.", "Мне стоит купить эту игру? — Я думаю, нет. Она слишком дорогая."],
            ["Should I talk to my teacher?", "Yes, you should. She can help you.", "Мне стоит поговорить с учителем? — Да, стоит. Она может помочь."],
            ["I have a problem with maths. What should I do?", "You should ask your teacher for help.", "У меня проблемы с математикой. Что мне делать? — Тебе стоит попросить учителя о помощи."],
            ["Should we invite Anna to the party?", "Yes, I think so. She is our friend.", "Нам стоит пригласить Анну на праздник? — Да, думаю, стоит. Она наш друг."],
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
          "Разыграй два коротких диалога: в первом спроси совета (What should I do?), во втором — Should I…? и ответь Yes, you should. / No, you shouldn't. / I don't think so.",
          { audio: ["What should I do?", "You should ask your parents.", "Should I buy this game?", "I don't think so."] },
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
      itemId: "a2-rules-advice-07",
      title: "Правила в школе, дома и на улице: must / mustn't / can't",
      summary: "Рассказываем о правилах вокруг нас: At school we must be on time. You can't park here. We mustn't run in the corridor.",
      blocks: [
        p(
          "Правила окружают нас везде. В школе, дома и на улице есть свои обязанности и запреты. Для обязанностей используем must и have to, для запретов — mustn't и can't. Can't в значении «нельзя» часто встречается на табличках и в разговоре.",
        ),
        table(
          ["Где", "Правило", "Перевод"],
          [
            ["В школе", "At school we must be on time. We mustn't run in the corridor.", "В школе мы должны приходить вовремя. Нам нельзя бегать в коридоре."],
            ["Дома", "We have to tidy our rooms and do the chores.", "Мы должны убирать свои комнаты и делать дела по дому."],
            ["На улице", "You can't park here. You mustn't cross the road at a red light.", "Здесь нельзя парковаться. Нельзя переходить дорогу на красный свет."],
            ["В машине", "You must wear a seat belt.", "В машине нужно пристёгиваться ремнём безопасности."],
            ["В библиотеке", "You mustn't talk loudly. You should be quiet.", "Нельзя громко разговаривать. Стоит вести себя тихо."],
          ],
        ),
        note(
          "Can't = cannot — «нельзя, не могу». На табличках пишут коротко: No parking — «Парковка запрещена», No smoking — «Не курить». В разговоре о правилах можно сказать и You can't park here, и You mustn't park here.",
        ),
        list([
          "At school we must be on time. — В школе мы должны приходить вовремя.",
          "You can't park here. — Здесь нельзя парковаться.",
          "We mustn't run in the corridor. — Нам нельзя бегать в коридоре.",
          "At home I have to do my chores: wash the dishes and tidy my room. — Дома я должен делать дела по дому: мыть посуду и убирать комнату.",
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
            q(
              "Ты видишь табличку «No parking». Что она означает?",
              ["You can't park here.", "You don't have to park here.", "You should park here.", "You have to park here."],
              0,
              "Запрет на табличке: You can't park here. — Здесь нельзя парковаться.",
            ),
            q("At school we ___ be on time. It's a rule.", ["must", "mustn't", "can't", "don't have to"], 0, "Обязанность по правилам → must be on time."),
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
          "Напиши по 2 правила для школы, дома и улицы. Используй must, mustn't, can't, have to, should.",
          {
            answer:
              "Образец: At school we must be on time. We mustn't run in the corridor. At home we have to tidy our rooms. We mustn't play with fire. On the street you can't park here. You mustn't cross the road at a red light.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о правилах",
          "speak",
          "~2 мин",
          "Расскажи вслух о 4 правилах: 2 в школе и 2 дома или на улице. Используй must, mustn't и can't.",
          { audio: ["At school we must be on time.", "You can't park here.", "We mustn't run in the corridor."] },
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
      title: "Пишу короткие правила для класса, лагеря или дома",
      summary: "Собираем всё вместе: пишем 5–6 правил для класса, лагеря или дома с must, mustn't, can't, should и don't.",
      blocks: [
        p(
          "Правила для класса, лагеря или дома — это короткие предложения с must, mustn't, can't, should и don't. Их пишут так, чтобы все поняли, что нужно делать, что нельзя и что советуют.",
        ),
        list(
          [
            "1) Начни с обязанностей: You must… / You have to…",
            "2) Добавь запреты: You mustn't… / You can't… / Don't…",
            "3) Дай полезные советы: You should…",
            "4) Проверь: после must / mustn't / can't / should — глагол без to?",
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
          "Напиши правила для класса, лагеря или дома",
          "write",
          "~5 мин",
          "Напиши 5–6 правил для класса, лагеря или дома. Используй must, mustn't, can't, should и don't. Не забудь про глагол без to после must / mustn't / can't / should. Затем проверь себя: нет ли ошибок вроде must to, mustn't to или should to и не перепутан ли mustn't с don't have to.",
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
          "Покажи свои правила преподавателю. Обсудите: все ли правила понятны, правильно ли выбраны must, mustn't, can't, should и don't have to.",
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
    {
      itemId: "a2-rules-advice-09",
      title: "Диалог: прошу разрешения и объясняю правило",
      summary: "Разыгрываем диалог: спрашиваем разрешения (Can I…? / Could I…?), получаем согласие или отказ и объясняем правило.",
      blocks: [
        p(
          "Чтобы попросить разрешения, используем Can I…? или Could I…? (Could I…? звучит вежливее). Ответить можно коротко: Yes, you can. / No, you can't. Если вы отказываете, полезно объяснить причину или правило: You have to finish your project. You mustn't leave the class early.",
        ),
        table(
          ["Реплика", "Пример", "Перевод"],
          [
            ["Просьба и отказ", "— Can I go home early? — No, you can't. You have to finish your project.", "— Можно мне уйти домой пораньше? — Нет, нельзя. Ты должен закончить проект."],
            ["Согласие", "— Can I open the window? — Yes, you can.", "— Можно открыть окно? — Да, можно."],
            ["Вежливая просьба", "— Could I use your phone, please? — Of course.", "— Можно воспользоваться твоим телефоном, пожалуйста? — Конечно."],
            ["Объяснение правила", "— Can I park here? — No, you can't. You mustn't park here.", "— Здесь можно припарковаться? — Нет, нельзя. Здесь парковаться запрещено."],
            ["Реакция", "— OK, I understand. Thank you.", "— Хорошо, я понимаю. Спасибо."],
          ],
        ),
        note(
          "Can I…? — «Можно мне…?»; ответ: Yes, you can. / No, you can't. Could I…? — более вежливый вариант. Не говорите Can I to go…? — после can / could глагол без to.",
        ),
        list([
          "— Can I go home early? — No, you can't. You have to finish your project. — OK, I understand.",
          "— Can I take a photo? — Yes, you can.",
          "— Could I ask a question? — Of course.",
        ]),
        quiz(
          [
            q(
              "Ты хочешь вежливо попросить разрешения. Выбери вопрос.",
              [
                "Could I use your phone, please?",
                "Could I to use your phone, please?",
                "I could use your phone, please?",
                "Do I could use your phone, please?",
              ],
              0,
              "Вежливая просьба: Could I + глагол без to?",
            ),
            q(
              "— Can I go home early? — No, you can't. ___",
              [
                "You have to finish your project.",
                "You don't have to finish your project.",
                "You should go home early.",
                "You mustn't finish your project.",
              ],
              0,
              "Отказ объясняем правилом: You have to finish your project.",
            ),
            q("— Can I open the window? — Yes, ___.", ["you can", "you can't", "I can", "you do"], 0, "Краткий ответ на Can I…?: Yes, you can."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог",
          "speak",
          "~3 мин",
          "Разыграй два диалога: в первом попроси разрешения (Can I go home early?) и получи отказ с объяснением правила, во втором — вежливо попроси разрешения (Could I…?) и получи согласие. Минимум 4 реплики в каждом диалоге.",
          {
            audio: [
              "Can I go home early?",
              "No, you can't. You have to finish your project.",
              "OK, I understand.",
              "Could I ask a question?",
              "Of course.",
            ],
            answer: "Образец: — Can I go home early? — No, you can't. You have to finish your project. — OK, I understand.",
          },
        ),
        task(
          "write-1",
          "Допиши диалоги",
          "write",
          "~3 мин",
          "Закончи диалоги:\n1. — Can I go home early? — No, you can't. You ___ (finish your project).\n2. — Can I open the window? — Yes, ___ (you).\n3. — Could I use your phone, please? — Of course. Here you are.\n4. — Can I park here? — No, you can't. You ___ (mustn't) park here.",
          {
            answer:
              "1. You have to finish your project.\n2. Yes, you can.\n3. Of course. Here you are.\n4. You mustn't park here.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в диалоге",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. — Can I to go home early? — No, you can't.\n2. — Could I to ask a question? — Of course.\n3. — Can I open the window? — Yes, you can to.\n4. — No, you can't. You have to finishing your project.",
          {
            answer:
              "1. — Can I go home early? — No, you can't.\n2. — Could I ask a question? — Of course.\n3. — Can I open the window? — Yes, you can.\n4. — No, you can't. You have to finish your project.",
          },
        ),
      ],
    },
  ],
};
