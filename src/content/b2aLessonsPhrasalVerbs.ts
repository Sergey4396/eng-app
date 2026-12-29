// Урок B2.1 · Тема «Фразовые глаголы: get, put, take, turn» (phrasal-verbs).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PHRASAL_VERBS_LESSON: CourseLesson = {
  slug: "phrasal-verbs",
  title: "Фразовые глаголы: get, put, take, turn",
  subtitle:
    "Систематизируем фразовые глаголы с get, put, take и turn, учимся различать разделяемые и неразделяемые глаголы, разбираем трёхчастные глаголы и пишем текст с фразовыми глаголами.",
  sections: [
    {
      itemId: "b2a-phrasal-verbs-01",
      title: "Что такое фразовый глагол и как частица меняет значение",
      summary: "Разбираемся, из чего состоит фразовый глагол и почему его значение нельзя угадать по частям.",
      blocks: [
        p(
          "Фразовый глагол (phrasal verb) — это глагол + частица (particle: up, off, out, on, in, down, over, away, back, through…), которая часто полностью меняет значение. Сравни: give — давать, give up — сдаваться, give away — отдать, give in — уступить. Частица может изменить смысл до неузнаваемости, поэтому фразовые глаголы учат целиком, вместе с примером и переводом.",
        ),
        table(
          ["Глагол", "Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["give", "give up", "сдаться, бросить", "Don't give up — keep trying!"],
              audio: ["give up", "Don't give up — keep trying!"],
            },
            {
              cells: ["give", "give away", "отдать (бесплатно), выдать (секрет)", "She gave away all her old clothes."],
              audio: ["give away", "She gave away all her old clothes."],
            },
            {
              cells: ["give", "give in", "уступить", "He finally gave in and bought her the ticket."],
              audio: ["give in", "He finally gave in and bought her the ticket."],
            },
            {
              cells: ["look", "look after", "присматривать, заботиться", "I'm looking after my little brother tonight."],
              audio: ["look after", "I'm looking after my little brother tonight."],
            },
            {
              cells: ["take", "take off", "взлететь; снять (одежду)", "The plane took off on time."],
              audio: ["take off", "The plane took off on time."],
            },
            {
              cells: ["turn", "turn down", "отклонить; убавить", "He turned down the job offer."],
              audio: ["turn down", "He turned down the job offer."],
            },
            {
              cells: ["break", "break down", "сломаться", "Our car broke down on the motorway."],
              audio: ["break down", "Our car broke down on the motorway."],
            },
            {
              cells: ["run", "run out of", "закончиться, исчерпать", "We ran out of milk this morning."],
              audio: ["run out of", "We ran out of milk this morning."],
            },
          ],
        ),
        note(
          "Одно и то же слово может быть самостоятельным глаголом и частью фразового глагола: Look at this photo — посмотри на это фото; She looks after her grandmother — она присматривает за бабушкой. Значение фразового глагола не всегда складывается из значений частей: put off — не «положить вниз», а «отложить»; turn up — не «повернуть вверх», а «появиться». Поэтому не переводи дословно — смотри на контекст.",
        ),
        list([
          "I can't put up with the noise from the building site any longer. — Я больше не могу мириться с шумом со стройки.",
          "The concert was called off because of the storm. — Концерт отменили из-за бури.",
          "We ran out of time before we finished the discussion. — У нас закончилось время, прежде чем мы закончили обсуждение.",
          "She came across an old photo while she was cleaning the flat. — Она случайно наткнулась на старую фотографию, когда убирала квартиру.",
          "Turn on the light, please — it's getting dark. — Включи свет, пожалуйста — темнеет.",
        ]),
        quiz(
          [
            q(
              "Our car ___ on the motorway, so we had to call a mechanic.",
              ["broke down", "broke out", "broke in", "broke up"],
              0,
              "break down — сломаться.",
            ),
            q(
              "Don't ___ — you've almost finished the marathon!",
              ["give up", "give away", "give in", "give out"],
              0,
              "give up — сдаваться, бросать.",
            ),
            q(
              "В предложении «I'm looking after my little brother» слово after — часть фразового глагола look after. Как называется это слово в терминах фразовых глаголов?",
              ["частица (particle)", "подлежащее", "сказуемое", "определение"],
              0,
              "after — частица (particle) фразового глагола look after; она не переводится отдельно.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери значение",
          "write",
          "~2 мин",
          "Соедини фразовый глагол и его значение:\n1. give up\na) откладывать\n2. look after\nb) сдаваться\n3. turn down\nc) присматривать\n4. put off\nd) закончиться\n5. run out of\ne) отклонять\n6. take off\nf) взлететь",
          {
            answer: "1. b — сдаваться\n2. c — присматривать\n3. e — отклонять\n4. a — откладывать\n5. d — закончиться\n6. f — взлететь",
          },
        ),
        task(
          "speak-1",
          "Частица меняет всё",
          "speak",
          "~2 мин",
          "Составь вслух по одному предложению с give up, give away, look after, turn down, break down, run out of.",
          {
            audio: [
              "Never give up on your dreams.",
              "She gave away her old toys to a charity.",
              "I'm looking after my little brother tonight.",
              "He turned down the job offer in London.",
              "Our car broke down on the way home.",
              "We ran out of milk this morning.",
            ],
          },
        ),
        task(
          "listen-1",
          "Буквально или переносно?",
          "listen",
          "~2 мин",
          "Послушай предложения. Скажи, где сочетание глагола и частицы употреблено буквально, а где — как фразовый глагол с переносным значением.",
          {
            audio: [
              "Could you turn down the music, please?",
              "Please sit down and open your books.",
              "Our car broke down on the way home.",
              "She looked after her little brother all evening.",
            ],
            answer:
              "1. turn down — фразовый глагол, «убавить» (переносное значение).\n2. sit down — буквально «сесть».\n3. break down — фразовый глагол, «сломаться» (переносное значение).\n4. look after — фразовый глагол, «присматривать» (переносное значение).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-02",
      title: "Фразовые глаголы с get: get on, get over, get along, get by",
      summary: "Учим самые частые фразовые глаголы с get: get on / get along with, get over, get by, get across, get through, get round, get together.",
      blocks: [
        p(
          "Глагол get — чемпион по количеству фразовых глаголов. С частицами он получает десятки значений: get on / get along (ладить), get over (оправиться), get by (сводить концы с концами), get across (донести идею), get through (справиться, дозвониться), get round (обойти), get together (собраться). Сначала выучи самые частые, а остальные запоминай через примеры.",
        ),
        table(
          ["Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["get on / get along with", "ладить с кем-либо", "How do you get on with your new neighbours?"],
              audio: ["get on with", "How do you get on with your new neighbours?"],
            },
            {
              cells: ["get over", "оправиться, пережить", "It took her months to get over the break-up."],
              audio: ["get over", "It took her months to get over the break-up."],
            },
            {
              cells: ["get by", "сводить концы с концами, обходиться", "It's hard for students to get by without a job."],
              audio: ["get by", "It's hard for students to get by without a job."],
            },
            {
              cells: ["get across", "донести (идею), объяснить", "She found it hard to get her idea across to the team."],
              audio: ["get across", "She found it hard to get her idea across to the team."],
            },
            {
              cells: ["get through", "справиться, пережить; дозвониться", "It was a tough week, but we got through it together."],
              audio: ["get through", "It was a tough week, but we got through it together."],
            },
            {
              cells: ["get round", "обойти (проблему), уговорить", "We got round the problem by changing the date of the meeting."],
              audio: ["get round", "We got round the problem by changing the date of the meeting."],
            },
            {
              cells: ["get together", "собираться вместе", "Let's get together for coffee next week."],
              audio: ["get together", "Let's get together for coffee next week."],
            },
            {
              cells: ["get into", "попасть (в неприятности); увлечься", "He got into trouble at school. / She has got into yoga recently."],
              audio: ["get into", "He got into trouble at school."],
            },
          ],
        ),
        note(
          "Не путай get on (ладить; садиться в автобус, поезд) и get in (садиться в машину). get on with something — также «продолжать делать»: Stop talking and get on with your work! get by часто с on: get by on a small salary — перебиваться на маленькую зарплату. get over — разделяемый: It took her months to get over it. get through to somebody — дозвониться до кого-либо.",
        ),
        list([
          "How do you get along with your new colleagues? — Как ты ладишь с новыми коллегами?",
          "It took him a few weeks to get over the flu. — Ему понадобилось несколько недель, чтобы оправиться от гриппа.",
          "With prices rising, it's hard for students to get by without a job. — Из-за роста цен студентам трудно сводить концы с концами без работы.",
          "She found it hard to get her idea across to the rest of the team. — Ей было трудно донести свою идею до остальных членов команды.",
          "I tried to get through to the office, but the line was busy. — Я пытался дозвониться в офис, но линия была занята.",
        ]),
        quiz(
          [
            q(
              "It took my brother a long time to ___ the flu.",
              ["get over", "get by", "get across", "get together"],
              0,
              "get over — оправиться после болезни.",
            ),
            q(
              "How do you ___ your new neighbours? — We get on really well.",
              ["get on with", "get over", "get through", "get across"],
              0,
              "get on with somebody — ладить с кем-либо.",
            ),
            q(
              "I tried to explain the rule, but I couldn't ___ it ___ to the class.",
              ["get … across", "get … over", "get … by", "get … together"],
              0,
              "get something across (to somebody) — донести идею до слушателей.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь get + частицу",
          "write",
          "~3 мин",
          "Замени русскую часть подходящим фразовым глаголом с get:\n1. It's hard to (сводить концы с концами) on a small salary. → ___\n2. She (оправилась от) her illness quickly. → ___\n3. I can't (донести) my idea to him. → ___\n4. Let's (соберёмся) for coffee on Friday. → ___\n5. How do you (ладишь с) your boss? → ___",
          {
            answer:
              "1. get by\n2. got over\n3. get across\n4. get together\n5. get on with",
          },
        ),
        task(
          "speak-1",
          "Как ты справляешься?",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы полными предложениями с фразовыми глаголами с get: How do you get on with your neighbours? What helps you get over stress? How do you get by when you're short of money? How do you get your ideas across in English?",
          {
            audio: [
              "I get on well with my neighbours.",
              "Music helps me get over stress.",
              "I get by with a little help from my parents.",
              "I try to get my ideas across with simple examples.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. It took him months to get on the break-up.\n2. Let's get together for a coffee.\n3. How do you get over with your sister?\n4. We got by the problem by changing the date.\n5. She found it hard to get her idea across to the team.",
          {
            answer:
              "1. It took him months to get over the break-up.\n2. Верно (Let's get together for a coffee).\n3. How do you get on with your sister?\n4. We got round the problem by changing the date.\n5. Верно (She found it hard to get her idea across to the team).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-03",
      title: "Фразовые глаголы с put: put off, put up with, put forward, put out",
      summary: "Разбираем put off, put up with, put forward, put out, put aside, put through, put down и put up.",
      blocks: [
        p(
          "Фразовые глаголы с put часто связаны с идеей «отложить, предложить, выдержать»: put off — отложить на потом или отбить желание, put up with — мириться, put forward — предложить идею или кандидатуру, put out — потушить, put aside — отложить (деньги, время), put through — соединить по телефону, put down — записать, put up — разместить гостей.",
        ),
        table(
          ["Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["put off", "откладывать; отбивать желание", "Don't put off making a decision until tomorrow."],
              audio: ["put off", "Don't put off making a decision until tomorrow."],
            },
            {
              cells: ["put up with", "мириться, терпеть", "I don't know how you put up with the noise."],
              audio: ["put up with", "I don't know how you put up with the noise."],
            },
            {
              cells: ["put forward", "предлагать (идею, план, кандидатуру)", "She put forward a brilliant idea at the meeting."],
              audio: ["put forward", "She put forward a brilliant idea at the meeting."],
            },
            {
              cells: ["put out", "тушить (пожар, сигарету)", "The firefighters quickly put out the fire."],
              audio: ["put out", "The firefighters quickly put out the fire."],
            },
            {
              cells: ["put aside", "откладывать (деньги, время)", "We put aside some money every month for a holiday."],
              audio: ["put aside", "We put aside some money every month for a holiday."],
            },
            {
              cells: ["put through", "соединять по телефону", "Could you put me through to the manager, please?"],
              audio: ["put through", "Could you put me through to the manager, please?"],
            },
            {
              cells: ["put down", "записывать; класть", "Put your name down on the list."],
              audio: ["put down", "Put your name down on the list."],
            },
            {
              cells: ["put up", "размещать (гостей); повышать (цену)", "They put us up for the night."],
              audio: ["put up", "They put us up for the night."],
            },
          ],
        ),
        note(
          "После put off — герундий: Don't put off making a decision (не put off to make). Трёхчастный put up with не разделяется: I can't put up with it (не put it up with). Сравни: put off — отложить (по своей воле), call off — отменить: The match was called off because of rain. put on — надеть: put on your coat. И не путай put out («потушить») и put off («отложить»).",
        ),
        list([
          "Don't put off making a decision until tomorrow. — Не откладывай принятие решения на завтра.",
          "I don't know how you put up with the noise from the building site. — Не понимаю, как ты терпишь шум со стройки.",
          "She put forward a brilliant idea at the meeting. — Она предложила блестящую идею на собрании.",
          "The firefighters quickly put out the fire. — Пожарные быстро потушили пожар.",
          "We put aside some money every month for a holiday. — Мы каждый месяц откладываем немного денег на отпуск.",
          "Could you put me through to the manager, please? — Не могли бы вы соединить меня с менеджером?",
        ]),
        quiz(
          [
            q(
              "We had to ___ our trip because my father was ill.",
              ["put off", "put out", "put down", "put through"],
              0,
              "put off — отложить на более поздний срок.",
            ),
            q(
              "I can't ___ this noise any longer — I'm going to complain.",
              ["put up with", "put up", "put forward", "put aside"],
              0,
              "put up with — мириться, терпеть.",
            ),
            q(
              "At the meeting, Anna ___ a plan to reduce the company's costs.",
              ["put forward", "put off", "put out", "put through"],
              0,
              "put forward — предложить идею или план.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь put + частицу",
          "write",
          "~3 мин",
          "Замени русскую часть подходящим фразовым глаголом с put:\n1. Don't (откладывай) ___ paying the bills.\n2. The firefighters (потушили) ___ the fire in ten minutes.\n3. We (откладываем) ___ some money for a holiday every month.\n4. I can't (мириться с) ___ the noise from the building site.\n5. Could you (соединить) ___ me ___ to the manager?",
          {
            answer:
              "1. put off\n2. put out\n3. put aside\n4. put up with\n5. put … through",
          },
        ),
        task(
          "speak-1",
          "Что ты откладываешь?",
          "speak",
          "~2 мин",
          "Расскажи вслух о том, что ты обычно откладываешь (put off + V-ing), с чем тебе трудно мириться (put up with) и какую идею ты недавно предложил (put forward).",
          {
            audio: [
              "I often put off cleaning my room until the weekend.",
              "I can't put up with people who are rude to waiters.",
              "My friend put forward a great idea for our trip.",
              "We put aside some money for the summer holiday.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. Don't put off to make a decision.\n2. I can't put up this noise any longer.\n3. Could you put me through the manager?\n4. The firefighters put out the fire quickly.\n5. We put aside some money every month.",
          {
            answer:
              "1. Don't put off making a decision.\n2. I can't put up with this noise any longer.\n3. Could you put me through to the manager?\n4. Верно (The firefighters put out the fire quickly).\n5. Верно (We put aside some money every month).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-04",
      title: "Фразовые глаголы с take: take after, take up, take over, take in",
      summary: "Учим take after, take up, take over, take in, take on, take apart, take back и take to.",
      blocks: [
        p(
          "Фразовые глаголы с take: take after — быть похожим на родственника, take up — начать заниматься чем-то (хобби, спортом) или занимать время и место, take over — перенять, взять под контроль, take in — усвоить, понять (или обмануть), take on — взять на себя работу или ответственность, take apart — разобрать, take back — вернуть или взять свои слова обратно, take to — полюбить с первого раза.",
        ),
        table(
          ["Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["take after", "быть похожим на (родственника)", "She takes after her father in looks and character."],
              audio: ["take after", "She takes after her father in looks and character."],
            },
            {
              cells: ["take up", "начать заниматься; занимать (время, место)", "He took up photography last year. / This table takes up too much space."],
              audio: ["take up", "He took up photography last year."],
            },
            {
              cells: ["take over", "перенимать, брать под контроль", "A new manager took over the department last month."],
              audio: ["take over", "A new manager took over the department last month."],
            },
            {
              cells: ["take in", "усваивать, понимать; обманывать", "There was so much information that I couldn't take it all in."],
              audio: ["take in", "There was so much information that I couldn't take it all in."],
            },
            {
              cells: ["take on", "брать на себя; нанимать", "She took on too much work and got completely exhausted."],
              audio: ["take on", "She took on too much work and got completely exhausted."],
            },
            {
              cells: ["take apart", "разбирать на части", "He took the old radio apart to see what was wrong."],
              audio: ["take apart", "He took the old radio apart to see what was wrong."],
            },
            {
              cells: ["take back", "брать слова обратно; вернуть", "I take back what I said — you were right all along."],
              audio: ["take back", "I take back what I said — you were right all along."],
            },
            {
              cells: ["take to", "пристраститься, полюбить", "She took to yoga immediately."],
              audio: ["take to", "She took to yoga immediately."],
            },
          ],
        ),
        note(
          "take up + V-ing: He took up playing chess (или took up chess). take after не разделяется: She takes after her mother (не takes her mother after). take in в значении «понимать» часто с it: I couldn't take it all in. be taken in by somebody — «быть обманутым»: Don't be taken in by his smile. Формы: take – took – taken: She has taken over the company.",
        ),
        list([
          "She takes after her father in looks and character. — Она похожа на отца и внешностью, и характером.",
          "He took up photography two years ago. — Он начал заниматься фотографией два года назад.",
          "A new manager took over the department last month. — В прошлом месяце новый менеджер возглавил отдел.",
          "There was so much information that I couldn't take it all in. — Информации было так много, что я не смог всё усвоить.",
          "I take back what I said — you were right all along. — Я беру свои слова обратно — ты всё это время был прав.",
        ]),
        quiz(
          [
            q(
              "My sister ___ our mother — she has the same smile and the same character.",
              ["takes after", "takes up", "takes over", "takes in"],
              0,
              "take after — быть похожим на родственника.",
            ),
            q(
              "He ___ photography two years ago and now he takes amazing pictures.",
              ["took up", "took after", "took over", "took in"],
              0,
              "take up — начать заниматься (хобби).",
            ),
            q(
              "I'm sorry — I ___ what I said. You were right.",
              ["take back", "take on", "take apart", "take over"],
              0,
              "take back — взять свои слова обратно.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени русскую часть",
          "write",
          "~3 мин",
          "Замени слова в скобках подходящим фразовым глаголом с take:\n1. She (похожа на) ___ her grandmother.\n2. I (начал заниматься) ___ yoga last month.\n3. The new director (возглавит) ___ the company in May.\n4. I couldn't (усвоить) ___ all the information at once.\n5. Don't (бери на себя) ___ more work than you can do.",
          {
            answer:
              "1. takes after\n2. took up\n3. is taking over / will take over\n4. take in\n5. take on",
          },
        ),
        task(
          "speak-1",
          "Похож, занимаюсь, беру на себя",
          "speak",
          "~2 мин",
          "Составь вслух пять предложений о себе и близких: take after (на кого похож), take up (чем начал заниматься), take on (какую ответственность берёшь), take over (что или кого перенимаешь), take back (что бы взял обратно).",
          {
            audio: [
              "I take after my mother in character.",
              "I took up running last spring.",
              "I try not to take on too much work.",
              "My colleague is taking over the project next month.",
              "I take back everything I said yesterday.",
            ],
          },
        ),
        task(
          "listen-1",
          "Какое значение?",
          "listen",
          "~2 мин",
          "Послушай предложения с take и определи, что значит фразовый глагол в каждом из них.",
          {
            audio: [
              "She takes after her father — they are both very calm.",
              "He took up running to get fit.",
              "A new manager took over the department.",
              "I couldn't take in everything the teacher said.",
            ],
            answer:
              "1. take after — быть похожей (на отца).\n2. take up — начать заниматься (бегом).\n3. take over — возглавить, взять под контроль (отдел).\n4. take in — усвоить, понять (всё, что сказал учитель).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-05",
      title: "Фразовые глаголы с turn: turn down, turn up, turn out, turn into",
      summary: "Учим turn down, turn up, turn out, turn into, turn to, turn against, turn over и turn away.",
      blocks: [
        p(
          "Фразовые глаголы с turn полны неожиданных значений: turn down — отклонить предложение или убавить звук, turn up — появиться или сделать громче, turn out — оказаться, turn into — превратиться, turn to — обратиться за помощью, turn against — ополчиться против, turn over — перевернуть, turn away — не пустить или отвернуться.",
        ),
        table(
          ["Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["turn down", "отклонить; убавить", "He turned down the job offer in London because of his family."],
              audio: ["turn down", "He turned down the job offer in London because of his family."],
            },
            {
              cells: ["turn up", "появиться; сделать громче", "He turned up an hour late without any explanation."],
              audio: ["turn up", "He turned up an hour late without any explanation."],
            },
            {
              cells: ["turn out (to be)", "оказаться", "The evening turned out to be much better than I had expected."],
              audio: ["turn out to be", "The evening turned out to be much better than I had expected."],
            },
            {
              cells: ["turn into", "превращаться в", "What started as a small argument turned into a serious fight."],
              audio: ["turn into", "What started as a small argument turned into a serious fight."],
            },
            {
              cells: ["turn to", "обращаться (за помощью, советом)", "When her car broke down, she had no one to turn to."],
              audio: ["turn to", "When her car broke down, she had no one to turn to."],
            },
            {
              cells: ["turn against", "ополчиться против, отвернуться от", "His old friends turned against him after the scandal."],
              audio: ["turn against", "His old friends turned against him after the scandal."],
            },
            {
              cells: ["turn over", "переворачивать; передавать", "Turn the page over and read the questions on the other side."],
              audio: ["turn over", "Turn the page over and read the questions on the other side."],
            },
            {
              cells: ["turn away", "не пустить, отказать; отвернуться", "The club turned away dozens of visitors at the door."],
              audio: ["turn away", "The club turned away dozens of visitors at the door."],
            },
          ],
        ),
        note(
          "turn out to be + существительное или прилагательное: The evening turned out to be great (или The evening turned out great). turn to somebody for help / advice. Не путай turn up («появиться») и turn off («выключить»), turn on («включить»). Устойчивые выражения: turn a blind eye to — закрывать глаза на что-либо; turn over a new leaf — начать новую жизнь.",
        ),
        list([
          "He turned down the job offer in London because of his family. — Он отклонил предложение работы в Лондоне из-за семьи.",
          "He turned up an hour late without any explanation. — Он появился на час позже без каких-либо объяснений.",
          "The evening turned out to be much better than I had expected. — Вечер оказался намного лучше, чем я ожидал.",
          "What started as a small argument turned into a serious fight. — То, что началось как мелкая ссора, превратилось в серьёзную драку.",
          "When her car broke down, she had no one to turn to. — Когда её машина сломалась, ей не к кому было обратиться.",
        ]),
        quiz(
          [
            q(
              "He was offered a great job in Berlin, but he ___ it ___ because of his family.",
              ["turned … down", "turned … up", "turned … into", "turned … over"],
              0,
              "turn down — отклонить предложение.",
            ),
            q(
              "We waited for Tom for an hour, but he never ___.",
              ["turned up", "turned down", "turned into", "turned to"],
              0,
              "turn up — появиться, прийти.",
            ),
            q(
              "The party was boring at first, but it ___ to be a great evening.",
              ["turned out", "turned up", "turned over", "turned against"],
              0,
              "turn out to be — оказаться.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "turn + частица",
          "write",
          "~3 мин",
          "Вставь подходящий фразовый глагол с turn:\n1. She ___ ___ the job offer because the salary was too low.\n2. Sorry I'm late — I ___ ___ an hour late because I missed the bus.\n3. Could you ___ ___ the music? It's too loud.\n4. The small shop ___ ___ a big supermarket chain.\n5. When I have a problem, I ___ ___ my older sister.",
          {
            answer:
              "1. turned down\n2. turned up\n3. turn down\n4. turned into\n5. turn to",
          },
        ),
        task(
          "speak-1",
          "turn в моей жизни",
          "speak",
          "~2 мин",
          "Составь вслух пять предложений с turn down, turn up, turn out, turn into, turn to.",
          {
            audio: [
              "I turned down an offer to work at the weekend.",
              "My friend turned up half an hour late.",
              "The test turned out to be easier than I expected.",
              "Our small walk turned into a five-hour trip.",
              "When I need advice, I turn to my older brother.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. He turned up the job offer because the salary was too low.\n2. The evening turned out to be great.\n3. When her car broke down, she had no one to turn.\n4. Could you turn up the music? It's too loud.\n5. The argument turned into a serious fight.",
          {
            answer:
              "1. He turned down the job offer because the salary was too low.\n2. Верно (The evening turned out to be great).\n3. When her car broke down, she had no one to turn to.\n4. Could you turn down the music? It's too loud.\n5. Верно (The argument turned into a serious fight).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-06",
      title: "Разделяемые и неразделяемые фразовые глаголы",
      summary: "Учимся правильно ставить местоимение it / them / him: turn it down, но look after him.",
      blocks: [
        p(
          "Одна из главных трудностей фразовых глаголов — разделяемость. Разделяемый (separable) глагол можно «разорвать»: Turn the music down. = Turn down the music. = Turn it down. Если дополнение выражено местоимением it, them, him, her, us, me, то частица ОБЯЗАТЕЛЬНО ставится после местоимения: turn it down (не turn down it). Неразделяемый (inseparable) глагол частицу от себя не отпускает: look after my brother, look after him (не look him after).",
        ),
        table(
          ["Тип глагола", "Правило", "Пример"],
          [
            {
              cells: ["Разделяемый + существительное", "оба порядка возможны", "Turn the music down. = Turn down the music."],
              audio: ["Turn the music down.", "Turn down the music."],
            },
            {
              cells: ["Разделяемый + местоимение", "частица ставится ПОСЛЕ местоимения", "Turn it down. (не Turn down it.)"],
              audio: ["Turn it down."],
            },
            {
              cells: ["Разделяемый take apart", "take + it + apart", "He took the old radio apart. = He took it apart."],
              audio: ["He took the old radio apart.", "He took it apart."],
            },
            {
              cells: ["Неразделяемый look after", "дополнение только после частицы", "I'm looking after my little brother. = I'm looking after him."],
              audio: ["I'm looking after my little brother.", "I'm looking after him."],
            },
            {
              cells: ["Неразделяемый с предлогом", "дополнение в конце", "We ran out of time. = We ran out of it."],
              audio: ["We ran out of time.", "We ran out of it."],
            },
          ],
        ),
        note(
          "Как проверить глагол: подставь местоимение it / them. Если можно сказать turn it down — глагол разделяемый, частица уходит в конец. Если правильно только look after it — глагол неразделяемый. С глаголами, после которых идёт герундий (give up smoking, put off making), местоимение заменяет герундий: give it up, put it off — но нельзя сказать give up it. Сравни: pick it up (поднять) — разделяемый; look after it (присматривать) — неразделяемый.",
        ),
        list([
          "Turn the music down. = Turn down the music. = Turn it down. — Убавь музыку.",
          "He took the old radio apart. = He took it apart. — Он разобрал старое радио.",
          "I'm looking after my little brother. = I'm looking after him. — Я присматриваю за младшим братом.",
          "We ran out of time. = We ran out of it. — У нас закончилось время.",
          "Don't put off making a decision. = Don't put it off. — Не откладывай принятие решения.",
        ]),
        quiz(
          [
            q(
              "The music is too loud. Could you ___?",
              ["turn it down", "turn down it", "turn it up", "turn up it"],
              0,
              "С местоимением it частица ставится после него: turn it down.",
            ),
            q(
              "My parents work late on Fridays, so I often ___ at home.",
              ["look after my little sister", "look my little sister after", "look after", "after look my little sister"],
              0,
              "look after — неразделяемый глагол: look after my little sister.",
            ),
            q(
              "The radio stopped working, so Tom decided to ___.",
              ["take it apart", "take apart it", "take it over", "take over it"],
              0,
              "take apart разделяемый: с местоимением it — take it apart.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с местоимением",
          "write",
          "~3 мин",
          "Замени существительное местоимением it / them / him / her.\n1. Turn down the music. → ___\n2. I'm looking after my little brother. → ___\n3. He took apart the old radio. → ___\n4. Don't put off the meeting. → ___\n5. She got over her illness quickly. → ___\n6. We ran out of milk. → ___",
          {
            answer:
              "1. Turn it down.\n2. I'm looking after him.\n3. He took it apart.\n4. Don't put it off.\n5. She got over it quickly.\n6. We ran out of it.",
          },
        ),
        task(
          "speak-1",
          "Разделяемый или нет?",
          "speak",
          "~3 мин",
          "Проверь вслух шесть глаголов: turn down, look after, take apart, put off, run out of, get over. Скажи, разделяемый ли глагол, и составь с ним предложение с местоимением it / them / him.",
          {
            audio: [
              "Turn down the music. Turn it down.",
              "I'm looking after my brother. I'm looking after him.",
              "Take apart the old radio. Take it apart.",
              "Don't put off the meeting. Don't put it off.",
              "We ran out of milk. We ran out of it.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. Turn down it, please.\n2. I'm looking her after.\n3. He took apart it.\n4. Don't put off it.\n5. We ran out of it.",
          {
            answer:
              "1. Turn it down, please.\n2. I'm looking after her.\n3. He took it apart.\n4. Don't put it off.\n5. Верно (We ran out of it).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-07",
      title: "Трёхчастные фразовые глаголы: look forward to, get along with, run out of",
      summary: "Учим глаголы с двумя частицами: look forward to, get along with, run out of, put up with, catch up with, keep up with, come up with.",
      blocks: [
        p(
          "Трёхчастные фразовые глаголы (three-part phrasal verbs) состоят из глагола и двух частиц: look forward to, get along with / get on with, run out of, put up with, catch up with, keep up with, come up with. Они всегда неразделяемы: дополнение стоит только после второй частицы (look forward to meeting you; put up with the noise), а после to всегда идёт V-ing.",
        ),
        table(
          ["Фразовый глагол", "Значение", "Пример"],
          [
            {
              cells: ["look forward to + V-ing", "ждать с нетерпением", "I'm looking forward to meeting you next week."],
              audio: ["look forward to", "I'm looking forward to meeting you next week."],
            },
            {
              cells: ["get along with / get on with", "ладить с", "How do you get along with your neighbours?"],
              audio: ["get along with", "How do you get along with your neighbours?"],
            },
            {
              cells: ["run out of", "закончиться, исчерпать", "We ran out of time before we could finish the discussion."],
              audio: ["run out of", "We ran out of time before we could finish the discussion."],
            },
            {
              cells: ["put up with", "мириться с", "I can't put up with the noise from the building site."],
              audio: ["put up with", "I can't put up with the noise from the building site."],
            },
            {
              cells: ["catch up with", "догнать; наверстать", "Go ahead — I'll catch up with you at the café."],
              audio: ["catch up with", "Go ahead — I'll catch up with you at the café."],
            },
            {
              cells: ["keep up with", "не отставать, успевать за", "She finds it hard to keep up with the news."],
              audio: ["keep up with", "She finds it hard to keep up with the news."],
            },
            {
              cells: ["come up with", "придумать", "He came up with a brilliant idea for the project."],
              audio: ["come up with", "He came up with a brilliant idea for the project."],
            },
          ],
        ),
        note(
          "Типичные ошибки: I'm looking forward to meet you → to meeting you (to — предлог); We ran out of time (не ran out time); put up with the noise (не put up the noise); get along with him (не get along him). Сравни: run out of — закончиться (у нас закончилось время); run out of the room — выбежать из комнаты (тут of — обычный предлог). keep up with somebody = не отставать; catch up with = догнать того, кто впереди.",
        ),
        list([
          "I'm looking forward to meeting you next week. — Жду с нетерпением встречи с тобой на следующей неделе.",
          "How do you get along with your new neighbours? — Как ты ладишь с новыми соседями?",
          "We ran out of time before we could finish the discussion. — У нас закончилось время, прежде чем мы успели закончить обсуждение.",
          "I can't put up with the noise from the building site. — Я не могу мириться с шумом со стройки.",
          "Go ahead — I'll catch up with you at the café. — Иди вперёд — я догоню тебя в кафе.",
          "He came up with a brilliant idea for the project. — Он придумал блестящую идею для проекта.",
        ]),
        quiz(
          [
            q(
              "I'm really looking forward to ___ you at the weekend.",
              ["seeing", "see", "saw", "seen"],
              0,
              "look forward to + V-ing: seeing.",
            ),
            q(
              "We need to hurry — we're running out ___ time.",
              ["of", "from", "off", "with"],
              0,
              "run out of something — закончиться, исчерпать.",
            ),
            q(
              "I don't know how she ___ her noisy neighbours.",
              ["puts up with", "puts up", "puts with", "puts off with"],
              0,
              "put up with somebody — мириться с кем-либо.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь предлог / частицу",
          "write",
          "~2 мин",
          "Допиши недостающую частицу:\n1. I'm looking forward ___ seeing you.\n2. We ran out ___ milk this morning.\n3. How do you get along ___ your sister?\n4. I can't put up ___ this noise.\n5. He came up ___ a great idea for the party.",
          {
            answer: "1. to\n2. of\n3. with\n4. with\n5. with",
          },
        ),
        task(
          "speak-1",
          "Трёхчастные глаголы о себе",
          "speak",
          "~2 мин",
          "Составь вслух пять предложений с look forward to, get along with, run out of, put up with, come up with.",
          {
            audio: [
              "I'm looking forward to seeing my friends at the weekend.",
              "I get along well with my cousins.",
              "We ran out of bread this morning.",
              "I can't put up with people who are always late.",
              "My sister came up with a great idea for a birthday present.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. I'm looking forward to see you.\n2. We ran out of the time.\n3. I can't put up with the noise.\n4. He came up a great idea.\n5. How do you get along your new colleagues?",
          {
            answer:
              "1. I'm looking forward to seeing you.\n2. We ran out of time.\n3. Верно (I can't put up with the noise).\n4. He came up with a great idea.\n5. How do you get along with your new colleagues?",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-08",
      title: "Рассказываю о жизненной ситуации, используя фразовые глаголы (5–6 предложений)",
      summary: "Учимся вплетать фразовые глаголы в связный рассказ о событии: завязка, трудность, поворот, результат, вывод.",
      blocks: [
        p(
          "Фразовые глаголы делают рассказ живым и естественным. Представь, что рассказываешь историю: начал заниматься спортом (took up), было трудно, но ты не сдался (didn't give up), преодолел трудности (got over), теперь не можешь без этого (can't get by without). Чтобы рассказ звучал связно, используй фразовые глаголы не списком, а по ходу событий: завязка → трудность → поворот → результат → вывод.",
        ),
        table(
          ["Этап рассказа", "Фразовые глаголы", "Пример"],
          [
            {
              cells: ["Начало", "take up, get into, come across", "Last month I took up running because I wanted to get fit."],
              audio: ["Last month I took up running because I wanted to get fit."],
            },
            {
              cells: ["Трудности", "run out of, put up with, get by", "At first I ran out of breath after ten minutes."],
              audio: ["At first I ran out of breath after ten minutes."],
            },
            {
              cells: ["Поворот", "get over, get through, turn out", "I got over the pain in my legs and kept going."],
              audio: ["I got over the pain in my legs and kept going."],
            },
            {
              cells: ["Результат", "turn out, take over, get used to", "The race turned out to be the best experience of the year."],
              audio: ["The race turned out to be the best experience of the year."],
            },
            {
              cells: ["Вывод", "look forward to, keep up with, can't get by without", "Now I can't get by without my morning run."],
              audio: ["Now I can't get by without my morning run."],
            },
          ],
        ),
        note(
          "В рассказе следи за формой глагола: take – took – taken, get – got – got, turn – turned. Во фразовом глаголе в прошедшем времени меняется только глагол, частица остаётся: I took up swimming (не took up swam). После take up, give up, put off, keep on — V-ing: took up swimming, gave up smoking. И помни: местоимение ставится между глаголом и частицей: I took it up; I got over it.",
        ),
        list([
          "Last month I took up running because I wanted to get fit. — В прошлом месяце я начал бегать, потому что хотел привести себя в форму.",
          "At first it was hard, and I often ran out of breath after ten minutes. — Сначала было трудно, и я часто задыхался уже через десять минут.",
          "But I didn't give up and soon got over the pain in my legs. — Но я не сдался и вскоре перестал чувствовать боль в ногах.",
          "Now I can't get by without my morning run — it helps me get through a busy day. — Теперь я не могу обойтись без утренней пробежки — она помогает мне пережить насыщенный день.",
          "Our trip didn't turn out as planned, but we got over the problems and had fun. — Наша поездка сложилась не так, как планировалось, но мы справились с проблемами и хорошо провели время.",
        ]),
        quiz(
          [
            q(
              "Last month I ___ running to get fit, and now I can't imagine my life without it.",
              ["took up", "took after", "took over", "took in"],
              0,
              "take up — начать заниматься (спортом, хобби).",
            ),
            q(
              "The project was difficult, but we didn't ___ and finished it on time.",
              ["give up", "give away", "give in", "give out"],
              0,
              "give up — сдаться, бросить.",
            ),
            q(
              "Our trip didn't ___ as planned, but we still had a great time.",
              ["turn out", "turn up", "turn down", "turn into"],
              0,
              "turn out — оказаться, сложиться каким-то образом.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи историю с фразовыми глаголами",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о ситуации, когда ты начал что-то новое (спорт, хобби, учёба) и справился с трудностями. Используй не меньше пяти фразовых глаголов: take up, run out of, give up, get over, turn out, can't get by without, look forward to.",
          {
            answer:
              "Образец: Last month I took up running because I wanted to get fit. At first it was hard, and I often ran out of breath after ten minutes. But I didn't give up and soon got over the pain in my legs. The first race turned out to be the best experience of the year. Now I can't get by without my morning run, and I'm looking forward to my next competition.",
          },
        ),
        task(
          "speak-1",
          "Перескажи историю",
          "speak",
          "~2 мин",
          "Расскажи свою историю вслух, не подглядывая в текст. Используй фразовые глаголы из задания write-1 и следи за формами глаголов в прошедшем времени.",
          {
            audio: [
              "Last month I took up running.",
              "At first I ran out of breath very quickly.",
              "But I didn't give up.",
              "The race turned out to be a great experience.",
              "Now I can't get by without my morning run.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. Last month I took up to run.\n2. I didn't gave up.\n3. We got over with the problems.\n4. Our trip didn't turned out as planned.\n5. Now I can't get by without it.",
          {
            answer:
              "1. Last month I took up running.\n2. I didn't give up.\n3. We got over the problems.\n4. Our trip didn't turn out as planned.\n5. Верно (Now I can't get by without it).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-phrasal-verbs-09",
      title: "Пишу короткий текст с фразовыми глаголами (5–6 предложений)",
      summary: "Пишем короткий текст о поездке или новом увлечении, используя фразовые глаголы с get, put, take, turn и трёхчастные глаголы.",
      blocks: [
        p(
          "Заключительное задание — короткий текст о жизненной ситуации или поездке, в котором фразовые глаголы с get, put, take, turn и трёхчастные глаголы используются естественно и по делу. Хороший текст: 5–6 предложений, есть завязка, трудность, поворот и вывод; 5–7 разных фразовых глаголов; соблюдён порядок слов с местоимениями.",
        ),
        list(
          [
            "1) Завязка: что ты решил сделать или что случилось. — Last summer I decided to take up hiking.",
            "2) Трудность: что пошло не так. — On the first trip we ran out of water and got lost.",
            "3) Поворот: как ты справился. — We got over our fear, turned to a local farmer for help and got through the day.",
            "4) Результат: что оказалось. — The trip turned out to be an unforgettable adventure.",
            "5) Вывод: что теперь. — Now I'm looking forward to my next hike and can't get by without the mountains.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Пример"],
          [
            { cells: ["At first…", "At first we couldn't get used to the heat."], audio: ["At first we couldn't get used to the heat."] },
            { cells: ["What's more…", "What's more, we ran out of food on the second day."], audio: ["What's more, we ran out of food on the second day."] },
            { cells: ["In the end…", "In the end everything turned out well."], audio: ["In the end everything turned out well."] },
            { cells: ["Thanks to…", "Thanks to my friends, I got over my fear."], audio: ["Thanks to my friends, I got over my fear."] },
            { cells: ["Now / These days…", "Now I can't get by without my morning run."], audio: ["Now I can't get by without my morning run."] },
            { cells: ["I'm looking forward to…", "I'm looking forward to trying something new."], audio: ["I'm looking forward to trying something new."] },
          ],
        ),
        note(
          "Частые ошибки в тексте с фразовыми глаголами: 1) порядок слов с местоимением (took it apart, не took apart it); 2) неразделяемые глаголы (look after him, не look him after); 3) лишнее to после look forward to (to seeing, не to see); 4) время глагола (we ran out of time, не we run out of time в прошлом); 5) фразовый глагол — часть предложения, а не отдельная фраза: He turned up late, а не He turned up. He was late.",
        ),
        quiz(
          [
            q(
              "Какое предложение правильно построено с фразовым глаголом?",
              [
                "Our trip didn't turn out as planned.",
                "Our trip didn't turn out it as planned.",
                "Our trip didn't turned out as planned.",
                "Our trip turned not out as planned.",
              ],
              0,
              "turn out — оказаться; после didn't глагол в начальной форме: didn't turn out.",
            ),
            q(
              "В тексте о поездке ты хочешь сказать: «Наша машина сломалась по дороге». Выбери правильный вариант.",
              [
                "Our car broke down on the way.",
                "Our car broke down it on the way.",
                "Our car broken down on the way.",
                "Our car was break down on the way.",
              ],
              0,
              "break down — сломаться; break – broke – broken: broke down.",
            ),
            q(
              "Какое предложение лучше всего подходит для вывода в рассказе о новом увлечении?",
              [
                "Now I can't get by without my morning run.",
                "Last summer I decided to take up running.",
                "At first I ran out of breath after ten minutes.",
                "Then I got over the pain in my legs.",
              ],
              0,
              "Вывод показывает результат «сейчас» (now + can't get by without), остальные предложения — завязка и середина истории.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст с фразовыми глаголами",
          "write",
          "~6 мин",
          "Напиши короткий текст (5–6 предложений) о поездке или новом увлечении. Используй 5–7 разных фразовых глаголов (take up, run out of, turn out, get over, get through, turn to, look forward to и другие) и слова-связки at first, in the end.",
          {
            answer:
              "Образец: Last summer I decided to take up hiking with my friends. At first everything went well, but on the second day we ran out of water and got lost. We didn't give up: we turned to a local farmer for help, and he put us up for the night. The trip turned out to be an unforgettable adventure, and we got over our fear of long distances. Now I can't get by without the mountains, and I'm looking forward to our next hike.",
          },
        ),
        task(
          "speak-1",
          "Расскажи текст вслух",
          "speak",
          "~3 мин",
          "Расскажи текст вслух, затем перескажи его по памяти. Проверь, что в каждом предложении есть фразовый глагол и что местоимения стоят на своём месте.",
          {
            audio: [
              "Last summer I decided to take up hiking.",
              "On the second day we ran out of water and got lost.",
              "We turned to a local farmer for help, and he put us up for the night.",
              "The trip turned out to be an unforgettable adventure.",
              "Now I can't get by without the mountains.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь текст по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь свой текст: 1) 5–6 предложений; 2) 5–7 разных фразовых глаголов; 3) есть завязка, трудность, результат и вывод; 4) с местоимениями частица стоит после местоимения (took it apart, turned it down); 5) неразделяемые глаголы не разорваны (look after him, put up with it); 6) после look forward to стоит V-ing. Затем прочитай текст преподавателю или сильному знакомому и попроси проверить порядок слов.",
        ),
      ],
    },
  ],
};
