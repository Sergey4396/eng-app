// Уровень B1.2 (вторая ступень B1): чек-лист «что нужно знать и уметь» по 16 темам.
// Продолжение B1.1 и завершение уровня B1: Past Perfect и narrative tenses, Present Perfect Continuous,
// used to / be used to, будущие формы, модальные глаголы вероятности/совета/догадки, условные
// предложения 0–2, пассив, косвенная речь, relative clauses.
// id пунктов стабильные (b1b-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type B1BItem = {
  id: string;
  text: string;
  example?: string;
};

export type B1BGroup = {
  slug: string;
  title: string;
  description: string;
  items: B1BItem[];
};

export const B1B_GROUPS: B1BGroup[] = [
  {
    slug: "how-it-happened",
    title: "Past Perfect и narrative tenses",
    description:
      "Учимся рассказывать истории в прошлом: Past Perfect, Past Perfect Continuous и связки рассказа.",
    items: [
      {
        id: "b1b-how-it-happened-01",
        text: "Понимаю, что такое Past Perfect (had + третья форма глагола) и когда он нужен.",
        example: "When I arrived at the station, the train had already left.",
      },
      {
        id: "b1b-how-it-happened-02",
        text: "Использую Past Perfect для действия, которое произошло раньше другого действия в прошлом.",
        example: "She had finished her homework before her friends came.",
      },
      {
        id: "b1b-how-it-happened-03",
        text: "Строю утвердительные, отрицательные и вопросительные предложения в Past Perfect.",
        example: "I hadn't seen him before. Had you ever been to London before that trip?",
      },
      {
        id: "b1b-how-it-happened-04",
        text: "Использую Past Perfect Continuous (had been + V-ing) для длительного действия до момента в прошлом.",
        example: "He was tired because he had been working all day.",
      },
      {
        id: "b1b-how-it-happened-05",
        text: "Правильно выбираю время в рассказе: Past Simple, Past Continuous или Past Perfect.",
        example: "It was raining. I was walking home when I realised that I had left my umbrella on the bus.",
      },
      {
        id: "b1b-how-it-happened-06",
        text: "Использую связки рассказа: by the time, as soon as, after, before, when, while, then, finally, in the end.",
        example: "As soon as we arrived, we called our parents. In the end, everything was fine.",
      },
      {
        id: "b1b-how-it-happened-07",
        text: "Соединяю события в прошлом с помощью when, while, as soon as и by the time.",
        example: "By the time we got to the cinema, the film had already started.",
      },
      {
        id: "b1b-how-it-happened-08",
        text: "Рассказываю историю о случае из жизни (6–8 предложений).",
        example: "Last winter I was going home when I realised I had lost my keys. I had left them at school...",
      },
      {
        id: "b1b-how-it-happened-09",
        text: "Пишу короткий рассказ о запомнившемся событии (5–6 предложений).",
        example: "Last summer we went camping. We had never slept in a tent before, so we were very excited.",
      },
    ],
  },
  {
    slug: "life-experience",
    title: "Present Perfect Continuous: for, since, how long",
    description:
      "Говорим об опыте и достижениях; различаем Present Perfect и Present Perfect Continuous.",
    items: [
      {
        id: "b1b-life-experience-01",
        text: "Различаю Present Perfect и Present Perfect Continuous.",
        example: "I have written three letters. — I have been writing letters all morning.",
      },
      {
        id: "b1b-life-experience-02",
        text: "Использую Present Perfect Continuous (have/has been + V-ing) для действия, которое началось в прошлом и продолжается сейчас.",
        example: "She has been learning English for six years.",
      },
      {
        id: "b1b-life-experience-03",
        text: "Говорю о длительности с for и since и отвечаю на вопрос how long.",
        example: "How long have you been playing the guitar? — For three years. / Since 2023.",
      },
      {
        id: "b1b-life-experience-04",
        text: "Правильно выбираю for (период времени) и since (точка отсчёта).",
        example: "for two hours, for ages; since Monday, since I was ten",
      },
      {
        id: "b1b-life-experience-05",
        text: "Использую Present Perfect Continuous, чтобы объяснить результат в настоящем.",
        example: "My eyes are red because I have been reading all night.",
      },
      {
        id: "b1b-life-experience-06",
        text: "Различаю have been to, have gone to и have been in.",
        example: "I have been to Paris twice. — She has gone to Paris. — I have been in Paris for a week.",
      },
      {
        id: "b1b-life-experience-07",
        text: "Называю жизненные этапы и достижения.",
        example: "to graduate from university, to get a degree, to pass a driving test, to win a prize, to achieve a goal",
      },
      {
        id: "b1b-life-experience-08",
        text: "Рассказываю о своих достижениях и опыте (6–7 предложений).",
        example: "I have been learning to play the piano for two years. I have already passed my first exam.",
      },
      {
        id: "b1b-life-experience-09",
        text: "Пишу короткий текст «Чего я достиг(ла) за последнее время» (5–6 предложений).",
        example: "This year I have achieved a lot. I have started a new course and I have been going to the gym.",
      },
    ],
  },
  {
    slug: "used-to-now",
    title: "used to, would, be used to и get used to",
    description:
      "Говорим о прошлых привычках и изменениях в жизни; изучаем used to, would, be used to и get used to.",
    items: [
      {
        id: "b1b-used-to-now-01",
        text: "Использую used to + инфинитив для привычек и состояний в прошлом.",
        example: "I used to live in a small village. She used to be afraid of dogs.",
      },
      {
        id: "b1b-used-to-now-02",
        text: "Строю отрицания и вопросы с used to: didn't use to, Did you use to…?",
        example: "I didn't use to like coffee. Did you use to play football when you were a child?",
      },
      {
        id: "b1b-used-to-now-03",
        text: "Использую would для повторяющихся действий в прошлом (но не для состояний).",
        example: "Every summer we would go to our grandparents' house. (не: I would be shy)",
      },
      {
        id: "b1b-used-to-now-04",
        text: "Различаю used to и Past Simple, когда говорю о прошлом.",
        example: "I used to play chess every day. — I played chess yesterday.",
      },
      {
        id: "b1b-used-to-now-05",
        text: "Использую be used to + герундий или существительное («быть привыкшим к…»).",
        example: "I am used to getting up early. She is used to the cold weather.",
      },
      {
        id: "b1b-used-to-now-06",
        text: "Использую get used to + герундий или существительное («привыкать к…»).",
        example: "He is getting used to his new school. I can't get used to waking up at six.",
      },
      {
        id: "b1b-used-to-now-07",
        text: "Различаю used to do, be used to doing и get used to doing.",
        example: "I used to walk to school. — I am used to walking to school. — I am getting used to walking a lot.",
      },
      {
        id: "b1b-used-to-now-08",
        text: "Рассказываю, что изменилось в моей жизни (6–7 предложений).",
        example: "I used to spend hours playing computer games. Now I am used to studying every evening.",
      },
      {
        id: "b1b-used-to-now-09",
        text: "Пишу короткий текст «Раньше и теперь» (5–6 предложений).",
        example: "Ten years ago my town used to be quiet. Now there are new shops and a big park.",
      },
    ],
  },
  {
    slug: "future-plans",
    title: "Будущие формы и жизненные цели",
    description:
      "Говорим о планах, целях и договорённостях; повторяем и систематизируем формы будущего времени.",
    items: [
      {
        id: "b1b-future-plans-01",
        text: "Различаю will, be going to, Present Continuous и Present Simple для будущего.",
        example: "I'll help you. — I'm going to study medicine. — I'm meeting Ann at five. — The train leaves at six.",
      },
      {
        id: "b1b-future-plans-02",
        text: "Использую be going to для планов и намерений.",
        example: "We are going to move to a new flat next year. She is going to learn to drive.",
      },
      {
        id: "b1b-future-plans-03",
        text: "Использую Present Continuous для договорённостей на конкретное время.",
        example: "I'm playing tennis with Tom on Saturday. They are flying to Rome tomorrow morning.",
      },
      {
        id: "b1b-future-plans-04",
        text: "Использую Present Simple для расписаний и программ.",
        example: "The film starts at eight. Our lessons begin at nine on Monday.",
      },
      {
        id: "b1b-future-plans-05",
        text: "Использую will для решений в момент речи, обещаний и предложений.",
        example: "I'll open the window. Don't worry, I'll help you. I won't be late again, I promise.",
      },
      {
        id: "b1b-future-plans-06",
        text: "Говорю о планах и целях с be going to, plan to, hope to, aim to и want to.",
        example: "I plan to enter university next year. I hope to become a doctor. We aim to finish the project by Friday.",
      },
      {
        id: "b1b-future-plans-07",
        text: "Называю жизненные цели и амбиции.",
        example: "to set a goal, to achieve a goal, to make a decision, to try your best, to succeed, to build a career",
      },
      {
        id: "b1b-future-plans-08",
        text: "Рассказываю о своих планах на будущее (6–7 предложений).",
        example: "After school I'm going to study programming. I hope to work for a big IT company one day.",
      },
      {
        id: "b1b-future-plans-09",
        text: "Пишу короткий текст о целях на год (5–6 предложений).",
        example: "This year I am going to improve my English. I'm planning to read two books in English by summer.",
      },
    ],
  },
  {
    slug: "predictions-probability",
    title: "Степень уверенности: may, might, probably",
    description:
      "Делаем прогнозы и говорим о вероятности; используем may, might, could и наречия вероятности.",
    items: [
      {
        id: "b1b-predictions-probability-01",
        text: "Использую will и won't для предсказаний и уверенности.",
        example: "In the future, cars will fly. I think our team will win.",
      },
      {
        id: "b1b-predictions-probability-02",
        text: "Использую may, might и could для вероятности в настоящем и будущем.",
        example: "It might rain tomorrow. She may come later. This could be a good idea.",
      },
      {
        id: "b1b-predictions-probability-03",
        text: "Различаю may, might и could и понимаю, что после них глагол стоит без to.",
        example: "He might be at home. (не: He mights be / He might to be)",
      },
      {
        id: "b1b-predictions-probability-04",
        text: "Использую наречия вероятности: probably, definitely, certainly, perhaps, maybe.",
        example: "I'll probably go to bed early. She will definitely pass the exam. Perhaps he forgot.",
      },
      {
        id: "b1b-predictions-probability-05",
        text: "Ставлю наречия вероятности в правильное место в предложении.",
        example: "He probably knows. — He will probably come. — He is definitely right.",
      },
      {
        id: "b1b-predictions-probability-06",
        text: "Использую be likely to и be unlikely to для вероятности.",
        example: "It is likely to snow tonight. He is unlikely to agree.",
      },
      {
        id: "b1b-predictions-probability-07",
        text: "Говорю о погоде и событиях с разной степенью уверенности.",
        example: "It will probably be sunny tomorrow. There might be a storm in the mountains.",
      },
      {
        id: "b1b-predictions-probability-08",
        text: "Делаю прогнозы о будущем (6–7 предложений).",
        example: "I think schools will change a lot. Students might study at home more often.",
      },
      {
        id: "b1b-predictions-probability-09",
        text: "Пишу короткий прогноз «Каким будет мир через 20 лет» (5–6 предложений).",
        example: "In twenty years, people will probably travel to space. Robots might do most of the housework.",
      },
    ],
  },
  {
    slug: "conditions-consequences",
    title: "Условные предложения 0–2 и unless",
    description:
      "Говорим об условиях и их последствиях; изучаем zero, first и second conditional, unless и If I were you.",
    items: [
      {
        id: "b1b-conditions-consequences-01",
        text: "Использую zero conditional (If + Present Simple, Present Simple) для общих истин и закономерностей.",
        example: "If you heat water to 100°C, it boils. If I don't sleep enough, I feel tired.",
      },
      {
        id: "b1b-conditions-consequences-02",
        text: "Использую first conditional (If + Present Simple, will + инфинитив) для реальных ситуаций в будущем.",
        example: "If it rains tomorrow, we will stay at home. If you study hard, you will pass the exam.",
      },
      {
        id: "b1b-conditions-consequences-03",
        text: "Использую second conditional (If + Past Simple, would + инфинитив) для нереальных или маловероятных ситуаций.",
        example: "If I had a million dollars, I would travel around the world. If I were you, I would apologise.",
      },
      {
        id: "b1b-conditions-consequences-04",
        text: "Различаю first и second conditional по смыслу.",
        example: "If I have time, I will call you. (реально) — If I had time, I would call you. (вряд ли есть время)",
      },
      {
        id: "b1b-conditions-consequences-05",
        text: "Использую unless вместо if not.",
        example: "You won't pass the exam unless you study. (= if you don't study)",
      },
      {
        id: "b1b-conditions-consequences-06",
        text: "Даю советы с If I were you, I would…",
        example: "If I were you, I would talk to your teacher. If I were you, I wouldn't worry about it.",
      },
      {
        id: "b1b-conditions-consequences-07",
        text: "Помню, что в придаточной части условия после if, when, as soon as, until не ставится will.",
        example: "When you come home, we will have dinner. (не: When you will come)",
      },
      {
        id: "b1b-conditions-consequences-08",
        text: "Рассуждаю на тему «Что бы я сделал, если…» (5–6 предложений).",
        example: "If I won a trip to any country, I would go to Japan. I would try local food and learn some Japanese.",
      },
      {
        id: "b1b-conditions-consequences-09",
        text: "Пишу короткий текст «Если бы у меня было…» (5–6 предложений).",
        example: "If I had more free time, I would learn to play the guitar and read more books.",
      },
    ],
  },
  {
    slug: "rules-obligations",
    title: "Обязанности и запреты",
    description:
      "Говорим о правилах, обязанностях и разрешениях; различаем must, have to, should и be allowed to.",
    items: [
      {
        id: "b1b-rules-obligations-01",
        text: "Использую must для личной необходимости и строгих правил.",
        example: "I must call my mum tonight. You must wear a helmet here.",
      },
      {
        id: "b1b-rules-obligations-02",
        text: "Использую have to для внешних обязанностей и правил.",
        example: "I have to wear a uniform at school. She has to get up early every day.",
      },
      {
        id: "b1b-rules-obligations-03",
        text: "Различаю must и have to, mustn't и don't have to.",
        example: "You mustn't park here. (запрещено) — You don't have to come. (не обязательно)",
      },
      {
        id: "b1b-rules-obligations-04",
        text: "Использую should и shouldn't для советов и рекомендаций.",
        example: "You should see a doctor. You shouldn't eat so much sugar.",
      },
      {
        id: "b1b-rules-obligations-05",
        text: "Использую be allowed to для разрешения.",
        example: "We are allowed to use phones during the break. You aren't allowed to take photos here.",
      },
      {
        id: "b1b-rules-obligations-06",
        text: "Говорю о правилах в школе, на работе и дома.",
        example: "At our school we have to arrive before 8:30. We aren't allowed to run in the corridors.",
      },
      {
        id: "b1b-rules-obligations-07",
        text: "Называю обязанности, запреты и разрешения.",
        example: "to be responsible for, to follow the rules, to obey, to be forbidden, to be permitted, to take turns",
      },
      {
        id: "b1b-rules-obligations-08",
        text: "Рассказываю о правилах в моей школе или семье (6–7 предложений).",
        example: "In my family we have to help with the housework. We aren't allowed to watch TV late at night.",
      },
      {
        id: "b1b-rules-obligations-09",
        text: "Пишу короткий список правил для гостей или учеников (5–6 предложений).",
        example: "Welcome to our house! You don't have to take off your shoes, but you mustn't smoke inside.",
      },
    ],
  },
  {
    slug: "advice-problems",
    title: "Поддержка и что сказать в трудной ситуации",
    description:
      "Учимся давать советы, описывать проблемы и реагировать на них; используем should, ought to, had better и Why don't you…?",
    items: [
      {
        id: "b1b-advice-problems-01",
        text: "Даю советы с should и ought to.",
        example: "You should get more sleep. You ought to apologise to her.",
      },
      {
        id: "b1b-advice-problems-02",
        text: "Использую had better + инфинитив для срочного совета или предупреждения.",
        example: "You'd better hurry, or you'll miss the bus. We'd better not tell anyone.",
      },
      {
        id: "b1b-advice-problems-03",
        text: "Использую Why don't you…? и How about…? для предложений и советов.",
        example: "Why don't you talk to your parents? How about joining a sports club?",
      },
      {
        id: "b1b-advice-problems-04",
        text: "Использую If I were you, I would… для совета.",
        example: "If I were you, I would ask the teacher for help. If I were you, I wouldn't give up.",
      },
      {
        id: "b1b-advice-problems-05",
        text: "Описываю проблемы и трудности.",
        example: "to have a problem with, to find it difficult to, to be stressed out, to be in trouble, to deal with",
      },
      {
        id: "b1b-advice-problems-06",
        text: "Выражаю сочувствие и поддержку.",
        example: "I'm sorry to hear that. That sounds difficult. Don't worry, you'll be fine. I know how you feel.",
      },
      {
        id: "b1b-advice-problems-07",
        text: "Реагирую на совет: соглашаюсь, благодарю или вежливо отказываюсь.",
        example: "That's a good idea, thanks! — I'm not sure about that. — Thanks, but I'd rather do it myself.",
      },
      {
        id: "b1b-advice-problems-08",
        text: "Разыгрываю диалог «Проблема и совет».",
        example: "— I can't fall asleep before exams. — Why don't you turn off your phone an hour before bed?",
      },
      {
        id: "b1b-advice-problems-09",
        text: "Пишу короткое письмо-совет другу (5–6 предложений).",
        example: "Hi Kate! I'm sorry you're worried about the test. You should make a study plan and revise a little every day.",
      },
    ],
  },
  {
    slug: "deductions-guesses",
    title: "Догадки и предположения",
    description:
      "Делаем выводы и предположения о настоящем и прошлом; изучаем модальные глаголы догадки must, might, can't.",
    items: [
      {
        id: "b1b-deductions-guesses-01",
        text: "Делаю уверенные выводы с must be («должно быть, наверняка»).",
        example: "The lights are on. They must be at home. She must be tired after the trip.",
      },
      {
        id: "b1b-deductions-guesses-02",
        text: "Использую might be, could be и may be для предположения.",
        example: "He might be late. That could be her brother. She may be at work now.",
      },
      {
        id: "b1b-deductions-guesses-03",
        text: "Использую can't be для уверенного отрицания.",
        example: "He can't be hungry — he has just eaten. It can't be true!",
      },
      {
        id: "b1b-deductions-guesses-04",
        text: "Правильно использую догадки с be, простым глаголом и продолженным действием (must be doing).",
        example: "She must be at school. He must know the answer. They must be waiting for us.",
      },
      {
        id: "b1b-deductions-guesses-05",
        text: "Говорю о прошлом с must have + V3, might have + V3 и can't have + V3.",
        example: "She must have forgotten her keys. He might have missed the bus. They can't have arrived yet.",
      },
      {
        id: "b1b-deductions-guesses-06",
        text: "Различаю must (обязанность) и must (догадка) по контексту.",
        example: "You must wear a seatbelt. (обязанность) — You must be tired. (догадка)",
      },
      {
        id: "b1b-deductions-guesses-07",
        text: "Строю вопросы и ответы-догадки о людях и ситуациях.",
        example: "— Why is the door open? — It might be the wind. — Where can he be? — He must be in the garden.",
      },
      {
        id: "b1b-deductions-guesses-08",
        text: "Описываю ситуацию и делаю предположения о том, что произошло (5–6 предложений).",
        example: "The car is parked outside, but the door is locked. They must have gone for a walk.",
      },
      {
        id: "b1b-deductions-guesses-09",
        text: "Пишу короткий текст-загадку «Что произошло?» (5–6 предложений).",
        example: "The window is broken and there are footprints on the floor. Someone must have climbed in...",
      },
    ],
  },
  {
    slug: "inventions-discoveries",
    title: "Изобретения и открытия",
    description:
      "Говорим об изобретениях и открытиях; систематизируем пассивный залог (Present, Past и Present Perfect Simple Passive).",
    items: [
      {
        id: "b1b-inventions-discoveries-01",
        text: "Использую Present Simple Passive (am/is/are + V3).",
        example: "Millions of emails are sent every day. English is spoken all over the world.",
      },
      {
        id: "b1b-inventions-discoveries-02",
        text: "Использую Past Simple Passive (was/were + V3).",
        example: "The telephone was invented in 1876. These houses were built a hundred years ago.",
      },
      {
        id: "b1b-inventions-discoveries-03",
        text: "Использую Present Perfect Passive (has/have been + V3).",
        example: "A new vaccine has been developed. Many trees have been planted in our park.",
      },
      {
        id: "b1b-inventions-discoveries-04",
        text: "Говорю, кем и когда что-то изобрели, с by и in.",
        example: "Penicillin was discovered by Alexander Fleming in 1928.",
      },
      {
        id: "b1b-inventions-discoveries-05",
        text: "Различаю активный и пассивный залог и выбираю нужный.",
        example: "Alexander Bell invented the telephone. — The telephone was invented by Alexander Bell.",
      },
      {
        id: "b1b-inventions-discoveries-06",
        text: "Называю изобретения и открытия.",
        example: "an invention, an inventor, a discovery, to invent, to discover, to create, to develop, a breakthrough",
      },
      {
        id: "b1b-inventions-discoveries-07",
        text: "Говорю о процессе изобретения и открытия.",
        example: "to do research, to test an idea, to make a mistake, to improve, to change the world",
      },
      {
        id: "b1b-inventions-discoveries-08",
        text: "Рассказываю об изобретении или открытии (6–7 предложений).",
        example: "The internet was invented in the twentieth century. It has changed the way we learn and communicate.",
      },
      {
        id: "b1b-inventions-discoveries-09",
        text: "Пишу короткую заметку «Изобретения, которые изменили мир» (5–6 предложений).",
        example: "The printing press was invented in the 15th century. It made books cheaper and helped people learn.",
      },
    ],
  },
  {
    slug: "reported-speech",
    title: "Косвенная речь",
    description:
      "Учимся передавать чужие слова: утверждения, вопросы, просьбы и приказы в косвенной речи.",
    items: [
      {
        id: "b1b-reported-speech-01",
        text: "Правильно использую say и tell в косвенной речи.",
        example: "He said that he was tired. He told me that he was tired. (не: He said me)",
      },
      {
        id: "b1b-reported-speech-02",
        text: "Передаю утверждения в косвенной речи со сдвигом времён.",
        example: "«I am busy,» she said. → She said that she was busy.",
      },
      {
        id: "b1b-reported-speech-03",
        text: "Передаю общие вопросы с помощью if или whether.",
        example: "«Do you like coffee?» → He asked if I liked coffee.",
      },
      {
        id: "b1b-reported-speech-04",
        text: "Передаю специальные вопросы (без вспомогательного do и с прямым порядком слов).",
        example: "«Where do you live?» → She asked where I lived.",
      },
      {
        id: "b1b-reported-speech-05",
        text: "Передаю просьбы и приказы с ask/tell somebody to do.",
        example: "«Please close the window.» → He asked me to close the window. «Don't be late!» → She told us not to be late.",
      },
      {
        id: "b1b-reported-speech-06",
        text: "Меняю местоимения, время и слова-указатели: now → then, today → that day, here → there.",
        example: "«I'll call you tomorrow,» he said. → He said he would call me the next day.",
      },
      {
        id: "b1b-reported-speech-07",
        text: "Передаю чужие слова в разговоре.",
        example: "Ann said she had seen that film. She told me she would go to the cinema with us.",
      },
      {
        id: "b1b-reported-speech-08",
        text: "Пересказываю разговор с другом (5–6 предложений).",
        example: "My friend said that he had passed his driving test. He told me he was very happy.",
      },
      {
        id: "b1b-reported-speech-09",
        text: "Пишу краткий пересказ интервью (5–6 предложений).",
        example: "The actor said that he had started acting at school. He added that he loved his job.",
      },
    ],
  },
  {
    slug: "places-sights",
    title: "Достопримечательности и архитектура",
    description:
      "Описываем города и достопримечательности; изучаем defining и non-defining relative clauses.",
    items: [
      {
        id: "b1b-places-sights-01",
        text: "Использую defining relative clauses с who, which и that.",
        example: "The man who lives next door is a famous writer. This is the building which was built in 1900.",
      },
      {
        id: "b1b-places-sights-02",
        text: "Использую where и whose в относительных придаточных.",
        example: "This is the street where my grandparents met. That's the architect whose towers I admire.",
      },
      {
        id: "b1b-places-sights-03",
        text: "Использую non-defining relative clauses с запятыми.",
        example: "Paris, which is the capital of France, is famous for the Eiffel Tower.",
      },
      {
        id: "b1b-places-sights-04",
        text: "Понимаю, когда относительное местоимение можно опустить.",
        example: "The film (which) we watched was great. — That's the hotel where we stayed.",
      },
      {
        id: "b1b-places-sights-05",
        text: "Называю достопримечательности и архитектурные объекты.",
        example: "a landmark, a cathedral, a castle, ruins, a monument, a bridge, a skyscraper, a statue, a square",
      },
      {
        id: "b1b-places-sights-06",
        text: "Описываю город и его исторические места.",
        example: "The old town is full of narrow streets and small cafés. The cathedral is worth visiting.",
      },
      {
        id: "b1b-places-sights-07",
        text: "Рассказываю о достопримечательностях своего города или страны.",
        example: "The Kremlin is the most famous landmark in Moscow. It attracts millions of tourists every year.",
      },
      {
        id: "b1b-places-sights-08",
        text: "Описываю город моей мечты (6–7 предложений).",
        example: "The city of my dreams is by the sea. It has a beautiful old town and a long promenade.",
      },
      {
        id: "b1b-places-sights-09",
        text: "Пишу короткий текст о достопримечательности (5–6 предложений).",
        example: "The Eiffel Tower, which was built in 1889, is the symbol of Paris. It is 330 metres tall.",
      },
    ],
  },
  {
    slug: "books-films-music",
    title: "Рецензии и обсуждение книг и фильмов",
    description:
      "Говорим о книгах, фильмах и музыке: жанры, сюжет, мнения и рекомендации.",
    items: [
      {
        id: "b1b-books-films-music-01",
        text: "Называю жанры книг, фильмов и музыки.",
        example: "a detective story, science fiction, fantasy, a thriller, a romantic comedy, a documentary, a cartoon, rap, jazz, classical music",
      },
      {
        id: "b1b-books-films-music-02",
        text: "Описываю сюжет книги или фильма.",
        example: "The story is about a boy who finds a magic map. It is set in the future. The main character has to save his family.",
      },
      {
        id: "b1b-books-films-music-03",
        text: "Выражаю мнение и даю рекомендации.",
        example: "I'd recommend this film to everyone. It's worth watching. It's not really my thing.",
      },
      {
        id: "b1b-books-films-music-04",
        text: "Использую прилагательные для описания и оценки.",
        example: "gripping, touching, funny, dull, predictable, catchy, powerful, brilliant",
      },
      {
        id: "b1b-books-films-music-05",
        text: "Говорю о любимом авторе, режиссёре или исполнителе.",
        example: "My favourite writer is J. K. Rowling. My favourite band is Coldplay. The film was directed by Christopher Nolan.",
      },
      {
        id: "b1b-books-films-music-06",
        text: "Сравниваю книгу и экранизацию.",
        example: "The book was much better than the film. The film changed the ending completely.",
      },
      {
        id: "b1b-books-films-music-07",
        text: "Веду обсуждение фильма или книги.",
        example: "— What did you think of the ending? — I loved it! What about you?",
      },
      {
        id: "b1b-books-films-music-08",
        text: "Пишу короткую рецензию на книгу или фильм (6–7 предложений).",
        example: "«The Green Mile» is a powerful drama based on Stephen King's novel. It tells the story of a guard and a prisoner...",
      },
      {
        id: "b1b-books-films-music-09",
        text: "Рассказываю о любимой книге, фильме или песне (5–6 предложений).",
        example: "My favourite film is «Interstellar». It is a science fiction film about space and time.",
      },
    ],
  },
  {
    slug: "science-technology",
    title: "Наука и техника будущего",
    description:
      "Говорим о науке, открытиях и технологиях будущего; соединяем пассив и условные предложения.",
    items: [
      {
        id: "b1b-science-technology-01",
        text: "Использую пассивный залог для описания научных процессов.",
        example: "Water is heated to 100°C and then it becomes steam. The data is collected by special sensors.",
      },
      {
        id: "b1b-science-technology-02",
        text: "Объясняю, как работает устройство или процесс.",
        example: "First, the signal is sent to the satellite. Then it is processed by a computer and returned to Earth.",
      },
      {
        id: "b1b-science-technology-03",
        text: "Использую условные предложения для описания научных фактов и последствий.",
        example: "If you mix hydrogen and oxygen, you get water. If this technology is used everywhere, our lives will change.",
      },
      {
        id: "b1b-science-technology-04",
        text: "Называю области науки и научные профессии.",
        example: "physics, chemistry, biology, astronomy, genetics, a researcher, a chemist, an astronomer, a laboratory",
      },
      {
        id: "b1b-science-technology-05",
        text: "Говорю о научных исследованиях и экспериментах.",
        example: "to carry out an experiment, to collect data, to test a hypothesis, to make a discovery, evidence",
      },
      {
        id: "b1b-science-technology-06",
        text: "Называю современные технологии и изобретения будущего.",
        example: "artificial intelligence, robotics, a robot, a drone, a spacecraft, a sensor, virtual reality, a solar panel",
      },
      {
        id: "b1b-science-technology-07",
        text: "Выражаю отношение к технологиям будущего.",
        example: "I think artificial intelligence will help doctors. I'm not sure robots will replace teachers.",
      },
      {
        id: "b1b-science-technology-08",
        text: "Рассказываю о технологии, которая изменит нашу жизнь (6–7 предложений).",
        example: "I believe drones will deliver parcels. If they are used in cities, roads will be less busy.",
      },
      {
        id: "b1b-science-technology-09",
        text: "Пишу короткий текст «Как работает…» (5–6 предложений).",
        example: "A solar panel is used to turn sunlight into electricity. The electricity is stored in a battery...",
      },
    ],
  },
  {
    slug: "planet-future",
    title: "Глобальные проблемы и решения",
    description:
      "Обсуждаем глобальные проблемы и будущее планеты; используем условные предложения и модальные глаголы.",
    items: [
      {
        id: "b1b-planet-future-01",
        text: "Использую first conditional для описания последствий экологических решений.",
        example: "If we don't protect the oceans, many fish will die. If we use electric cars, we will reduce emissions.",
      },
      {
        id: "b1b-planet-future-02",
        text: "Использую second conditional, чтобы представить, что было бы, если бы…",
        example: "If people recycled more, there would be less rubbish. If we planted more trees, the air would be cleaner.",
      },
      {
        id: "b1b-planet-future-03",
        text: "Использую should и must для призывов и рекомендаций.",
        example: "We should use public transport more. Governments must act now to save the planet.",
      },
      {
        id: "b1b-planet-future-04",
        text: "Называю глобальные проблемы и их последствия.",
        example: "global warming, climate change, emissions, drought, flood, natural disaster, sea level, shortage of water",
      },
      {
        id: "b1b-planet-future-05",
        text: "Называю способы решения экологических проблем.",
        example: "to plant trees, to use public transport, to save resources, sustainable, sustainable development, to raise awareness, to take action",
      },
      {
        id: "b1b-planet-future-06",
        text: "Говорю о будущем планеты с will, might и be going to.",
        example: "If we don't change our habits, temperatures will rise. Many cities might be flooded.",
      },
      {
        id: "b1b-planet-future-07",
        text: "Выражаю обеспокоенность и надежду.",
        example: "I'm worried about the climate. I hope we will find a solution. There is still a chance to change things.",
      },
      {
        id: "b1b-planet-future-08",
        text: "Пишу короткий призыв или эссе «Что мы можем сделать для планеты» (6–7 предложений).",
        example: "Our planet is in danger. We should use less plastic and save energy. If everyone helps, we will make a difference.",
      },
      {
        id: "b1b-planet-future-09",
        text: "Рассказываю, какой я вижу планету через 50 лет (5–6 предложений).",
        example: "In fifty years, I hope cities will be greener. People might travel by electric trains and use clean energy.",
      },
    ],
  },
  {
    slug: "health-lifestyle",
    title: "Стресс, привычки и хорошее самочувствие",
    description:
      "Говорим о здоровье, стрессе и полезных привычках; повторяем модальные глаголы и герундий/инфинитив.",
    items: [
      {
        id: "b1b-health-lifestyle-01",
        text: "Даю советы о здоровом образе жизни с should, ought to и had better.",
        example: "You should sleep at least eight hours. You'd better not drink so much coffee.",
      },
      {
        id: "b1b-health-lifestyle-02",
        text: "Использую герундий и инфинитив в теме здоровья.",
        example: "I enjoy jogging. I want to get fit. She decided to give up sweets. Smoking is bad for your health.",
      },
      {
        id: "b1b-health-lifestyle-03",
        text: "Говорю о стрессе и способах борьбы с ним.",
        example: "to be stressed out, to relax, to take a deep breath, to calm down, to take a break, to worry about",
      },
      {
        id: "b1b-health-lifestyle-04",
        text: "Называю полезные и вредные привычки.",
        example: "to get enough sleep, to drink plenty of water, to stay active, to smoke, to stay up late, to skip meals",
      },
      {
        id: "b1b-health-lifestyle-05",
        text: "Говорю о сне, отдыхе и режиме дня.",
        example: "to go to bed early, to set an alarm, to have a nap, to be well-rested, a daily routine",
      },
      {
        id: "b1b-health-lifestyle-06",
        text: "Говорю о самочувствии и симптомах.",
        example: "to feel dizzy, to have a headache, to have a sore throat, to catch a cold, to feel sick, to recover",
      },
      {
        id: "b1b-health-lifestyle-07",
        text: "Использую модальные глаголы для описания самочувствия и советов.",
        example: "You must stay in bed if you have a temperature. You shouldn't go out when you're ill.",
      },
      {
        id: "b1b-health-lifestyle-08",
        text: "Рассказываю о своих привычках и образе жизни (6–7 предложений).",
        example: "I try to lead a healthy lifestyle. I go to bed at ten and do exercise three times a week.",
      },
      {
        id: "b1b-health-lifestyle-09",
        text: "Пишу короткий текст «Как оставаться здоровым» (5–6 предложений).",
        example: "To stay healthy, you should eat vegetables and fruit every day. It is also important to move more and sleep well.",
      },
    ],
  },
];

export const B1B_TOTAL_ITEMS = B1B_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getB1BGroup(slug: string): B1BGroup | undefined {
  return B1B_GROUPS.find((group) => group.slug === slug);
}
