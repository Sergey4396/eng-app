// Уровень B2.1 (первая ступень B2): чек-лист «что нужно знать и уметь» по 16 темам.
// Продолжение B1: Third Conditional и mixed conditionals, I wish / If only, Future Continuous и Future Perfect,
// пассив и have something done, reporting verbs, причастные обороты, инверсия, сложные относительные конструкции,
// модальные глаголы в прошлом, тонкости gerund/infinitive, фразовые глаголы, словообразование,
// устойчивые сочетания и идиомы, связки текста, эссе с мнением и формальный стиль, дискуссия и убеждение.
// id пунктов стабильные (b2a-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type B2AItem = {
  id: string;
  text: string;
  example?: string;
};

export type B2AGroup = {
  slug: string;
  title: string;
  description: string;
  items: B2AItem[];
};

export const B2A_GROUPS: B2AGroup[] = [
  {
    slug: "third-conditional",
    title: "Third Conditional и mixed conditionals",
    description:
      "Говорим о нереальном прошлом и смешанных условиях: Third Conditional, mixed conditionals и союзы условия.",
    items: [
      {
        id: "b2a-third-conditional-01",
        text: "Понимаю, что Third Conditional описывает нереальное прошлое: If + Past Perfect, would have + V3.",
        example: "If I had known about the concert, I would have bought tickets.",
      },
      {
        id: "b2a-third-conditional-02",
        text: "Строю утвердительные, отрицательные и вопросительные предложения в Third Conditional.",
        example: "If she hadn't missed the bus, she wouldn't have been late. Would you have helped if I had asked?",
      },
      {
        id: "b2a-third-conditional-03",
        text: "Использую Third Conditional, чтобы говорить о сожалениях и упущенных возможностях.",
        example: "If we had left earlier, we could have caught the train.",
      },
      {
        id: "b2a-third-conditional-04",
        text: "Знаю mixed conditionals: прошлое условие и настоящее следствие.",
        example: "If I had studied medicine, I would be a doctor now.",
      },
      {
        id: "b2a-third-conditional-05",
        text: "Знаю mixed conditionals: настоящее условие и прошлое следствие.",
        example: "If I were braver, I would have spoken to her at the party.",
      },
      {
        id: "b2a-third-conditional-06",
        text: "Различаю second и third conditional по смыслу и форме.",
        example: "If I had more time, I would learn to surf. (сейчас) — If I had had more time, I would have learned to surf. (тогда)",
      },
      {
        id: "b2a-third-conditional-07",
        text: "Использую союзы unless, provided that, as long as и suppose в условных предложениях.",
        example: "We will go hiking tomorrow provided that the weather is fine. Suppose you had won the lottery — what would you have done?",
      },
      {
        id: "b2a-third-conditional-08",
        text: "Строю сложные условные предложения о прошлом и настоящем (5–6 предложений).",
        example: "If I had been born in another country, my life would be completely different today.",
      },
      {
        id: "b2a-third-conditional-09",
        text: "Пишу короткий текст «Если бы я тогда…» (5–6 предложений).",
        example: "If I had started learning English earlier, I would speak it more fluently now.",
      },
    ],
  },
  {
    slug: "wish-if-only",
    title: "I wish и If only: сожаление и мечта",
    description:
      "Выражаем сожаления, желания и предпочтения: I wish, If only, would rather и it's time.",
    items: [
      {
        id: "b2a-wish-if-only-01",
        text: "Использую I wish + Past Simple, чтобы выразить сожаление о настоящем.",
        example: "I wish I spoke Spanish. I wish I had more free time.",
      },
      {
        id: "b2a-wish-if-only-02",
        text: "Использую I wish + Past Perfect, чтобы выразить сожаление о прошлом.",
        example: "I wish I had worked harder at school. She wishes she hadn't said that.",
      },
      {
        id: "b2a-wish-if-only-03",
        text: "Использую I wish + would, чтобы выразить недовольство или пожелание изменений.",
        example: "I wish my neighbour would stop making noise. I wish it would stop raining.",
      },
      {
        id: "b2a-wish-if-only-04",
        text: "Использую If only для усиления сожаления или желания.",
        example: "If only I had listened to your advice! If only we could stay here longer!",
      },
      {
        id: "b2a-wish-if-only-05",
        text: "Правильно выбираю между I wish и I hope.",
        example: "I hope you have a great trip. (реально) — I wish I could go with you. (нереально)",
      },
      {
        id: "b2a-wish-if-only-06",
        text: "Использую would rather и it's (high) time для предпочтений и упрёков.",
        example: "I'd rather stay at home tonight. It's high time we booked the tickets.",
      },
      {
        id: "b2a-wish-if-only-07",
        text: "Говорю о своих сожалениях, желаниях и предпочтениях.",
        example: "I wish I had learned to play the piano. I'd rather go by train than by plane.",
      },
      {
        id: "b2a-wish-if-only-08",
        text: "Рассказываю о трёх вещах, которые хотел(а) бы изменить в прошлом или настоящем (5–6 предложений).",
        example: "I wish I had started playing sports earlier. I also wish I had more time for reading.",
      },
      {
        id: "b2a-wish-if-only-09",
        text: "Пишу короткий текст «Если бы только…» (5–6 предложений).",
        example: "If only I hadn't been so shy at the party! I wish I had talked to more people.",
      },
    ],
  },
  {
    slug: "future-perfect",
    title: "Future Continuous и Future Perfect",
    description:
      "Говорим о процессе и завершении действий в будущем: Future Continuous, Future Perfect и Future Perfect Continuous.",
    items: [
      {
        id: "b2a-future-perfect-01",
        text: "Использую Future Continuous (will be + V-ing) для действия в процессе в определённый момент будущего.",
        example: "This time tomorrow I will be flying to Rome.",
      },
      {
        id: "b2a-future-perfect-02",
        text: "Использую Future Perfect (will have + V3) для действия, которое завершится к определённому моменту будущего.",
        example: "By next June I will have finished school.",
      },
      {
        id: "b2a-future-perfect-03",
        text: "Различаю Future Perfect и Future Perfect Continuous (will have been + V-ing).",
        example: "By 2030 she will have written three books. — By May I will have been studying here for two years.",
      },
      {
        id: "b2a-future-perfect-04",
        text: "Использую предлоги и союзы времени by, by the time, until, before с формами будущего.",
        example: "By the time you arrive, I will have cooked dinner.",
      },
      {
        id: "b2a-future-perfect-05",
        text: "Правильно выбираю между will, going to, Present Continuous, Future Continuous и Future Perfect.",
        example: "I'm meeting Ann at five. — Don't call at eight: I'll be having dinner. — I'll have sent the letter by then.",
      },
      {
        id: "b2a-future-perfect-06",
        text: "Говорю о планах и ожиданиях на отдалённое будущее.",
        example: "In ten years I will be running my own company. By then I will have travelled to many countries.",
      },
      {
        id: "b2a-future-perfect-07",
        text: "Использую типичные обстоятельства времени: by 2030, this time next week, by the end of the year.",
        example: "By the end of the year we will have moved to a new flat.",
      },
      {
        id: "b2a-future-perfect-08",
        text: "Рассказываю, что я буду делать и чего достигну через 10 лет (6–7 предложений).",
        example: "In ten years I will be working as a designer. By then I will have learned two foreign languages.",
      },
      {
        id: "b2a-future-perfect-09",
        text: "Пишу короткий текст «Мой день через пять лет» (5–6 предложений).",
        example: "At nine o'clock I will be sitting in my office. By lunchtime I will have answered all my emails.",
      },
    ],
  },
  {
    slug: "passive-causative",
    title: "Пассив и have something done",
    description:
      "Используем пассив во всех временах, с модальными глаголами и конструкцию have something done.",
    items: [
      {
        id: "b2a-passive-causative-01",
        text: "Использую пассив во всех основных временах: Present, Past, Future Simple, Present Perfect.",
        example: "The house is cleaned every week. It was built in 1990. It will be sold next month. It has been repaired.",
      },
      {
        id: "b2a-passive-causative-02",
        text: "Использую пассив с модальными глаголами (can be done, must be done, should be done).",
        example: "This form must be signed by a doctor. The problem can be solved easily.",
      },
      {
        id: "b2a-passive-causative-03",
        text: "Использую конструкцию have something done для услуг и действий других людей.",
        example: "I had my hair cut yesterday. We are having the flat painted next week.",
      },
      {
        id: "b2a-passive-causative-04",
        text: "Использую get something done и have somebody do something.",
        example: "She got her car repaired. I'll have the plumber fix the tap.",
      },
      {
        id: "b2a-passive-causative-05",
        text: "Правильно выбираю между have something done и do something myself.",
        example: "I cut my hair myself. — I had my hair cut at the salon.",
      },
      {
        id: "b2a-passive-causative-06",
        text: "Объясняю, зачем нужен пассив: когда исполнитель неизвестен или неважен.",
        example: "My bike was stolen last night. English is spoken here.",
      },
      {
        id: "b2a-passive-causative-07",
        text: "Говорю о своих планах и проблемах с услугами (ремонт, стрижка, доставка).",
        example: "I need to have my laptop repaired. We had the sofa delivered yesterday.",
      },
      {
        id: "b2a-passive-causative-08",
        text: "Описываю процесс или ситуацию в пассиве (5–6 предложений).",
        example: "Every morning the classroom is cleaned, the windows are opened and the chairs are put in order.",
      },
      {
        id: "b2a-passive-causative-09",
        text: "Пишу короткий текст «Что мне сделали / сделают» (5–6 предложений).",
        example: "Last week I had my bike repaired and my room redecorated. Next month I'm getting my hair cut.",
      },
    ],
  },
  {
    slug: "reporting-verbs",
    title: "Reporting verbs: advise, offer, warn",
    description:
      "Учимся использовать разные глаголы речи с инфинитивом, герундием и that-придаточными.",
    items: [
      {
        id: "b2a-reporting-verbs-01",
        text: "Использую глаголы речи с инфинитивом: offer to do, agree to do, promise to do, refuse to do.",
        example: "He offered to help me. She refused to answer the question.",
      },
      {
        id: "b2a-reporting-verbs-02",
        text: "Использую глаголы речи с герундием: suggest doing, admit doing, deny doing, apologise for doing.",
        example: "He admitted breaking the window. She apologised for being late.",
      },
      {
        id: "b2a-reporting-verbs-03",
        text: "Использую глаголы речи с that-придаточным: admit that, promise that, warn that, insist that.",
        example: "She insisted that she was right. He warned us that the road was dangerous.",
      },
      {
        id: "b2a-reporting-verbs-04",
        text: "Использую конструкции advise somebody to do, warn somebody not to do, accuse somebody of doing, apologise to somebody for doing.",
        example: "The doctor advised me to rest. They accused him of lying.",
      },
      {
        id: "b2a-reporting-verbs-05",
        text: "Передаю вопросы и просьбы с ask, wonder, want to know.",
        example: "She asked me where I lived. He wanted to know if I could help him.",
      },
      {
        id: "b2a-reporting-verbs-06",
        text: "Использую пассивные конструкции He is said to…, It is believed that….",
        example: "He is said to be a brilliant scientist. It is believed that the castle was built in the 12th century.",
      },
      {
        id: "b2a-reporting-verbs-07",
        text: "Передаю чужие слова и мнения в разговоре.",
        example: "My friend suggested going to the cinema. He warned me not to be late.",
      },
      {
        id: "b2a-reporting-verbs-08",
        text: "Пересказываю разговор или интервью, используя разные глаголы речи (5–6 предложений).",
        example: "The writer admitted that he had started writing late. He explained that his first book was a failure.",
      },
      {
        id: "b2a-reporting-verbs-09",
        text: "Пишу краткий пересказ новости или интервью (5–6 предложений).",
        example: "The mayor announced that a new park would be opened next year. He promised that the project would be finished on time.",
      },
    ],
  },
  {
    slug: "participle-clauses",
    title: "Причастные обороты: -ing и -ed",
    description:
      "Учимся сокращать предложения с помощью причастных оборотов: -ing, -ed и having + V3.",
    items: [
      {
        id: "b2a-participle-clauses-01",
        text: "Понимаю, что такое participle clauses и зачем они нужны в письменной речи.",
        example: "Walking home, I met my old friend. = When I was walking home, I met my old friend.",
      },
      {
        id: "b2a-participle-clauses-02",
        text: "Использую present participle (-ing) для одновременных действий.",
        example: "She sat by the window, reading a magazine.",
      },
      {
        id: "b2a-participle-clauses-03",
        text: "Использую past participle (-ed) для пассивного значения и завершённых действий.",
        example: "Built in 1900, the house is now a museum. Written in a hurry, the letter had many mistakes.",
      },
      {
        id: "b2a-participle-clauses-04",
        text: "Использую perfect participle (having + V3) для действия, которое произошло раньше.",
        example: "Having finished the report, she went home.",
      },
      {
        id: "b2a-participle-clauses-05",
        text: "Использую отрицательные причастные обороты (not knowing, not having seen).",
        example: "Not knowing what to say, he kept silent. Not having seen the film, I can't give my opinion.",
      },
      {
        id: "b2a-participle-clauses-06",
        text: "Сокращаю relative clauses с помощью причастий.",
        example: "The girl who is sitting next to me → The girl sitting next to me. The book which was written by him → The book written by him.",
      },
      {
        id: "b2a-participle-clauses-07",
        text: "Правильно выбираю подлежащее главного предложения и причастного оборота.",
        example: "Driving home, I saw an accident. (не: Driving home, an accident happened)",
      },
      {
        id: "b2a-participle-clauses-08",
        text: "Соединяю пары предложений с помощью причастных оборотов (5–6 предложений).",
        example: "Having checked my notes, I closed the notebook and went to bed.",
      },
      {
        id: "b2a-participle-clauses-09",
        text: "Пишу короткий текст с причастными оборотами (5–6 предложений).",
        example: "Standing at the top of the hill, we could see the whole city. Excited by the view, we took lots of photos.",
      },
    ],
  },
  {
    slug: "inversion-emphasis",
    title: "Инверсия и эмфаза: Never have I…",
    description:
      "Учимся выделять главное в предложении: инверсия после отрицательных наречий, эмфатические конструкции и so/such.",
    items: [
      {
        id: "b2a-inversion-emphasis-01",
        text: "Понимаю, что такое инверсия и когда она используется.",
        example: "Never have I seen such a beautiful sunset. = I have never seen such a beautiful sunset.",
      },
      {
        id: "b2a-inversion-emphasis-02",
        text: "Использую инверсию после отрицательных наречий: never, seldom, rarely, hardly, no sooner.",
        example: "Hardly had we sat down when the phone rang. No sooner had she arrived than the meeting started.",
      },
      {
        id: "b2a-inversion-emphasis-03",
        text: "Использую инверсию после only when, only after, not until, little.",
        example: "Only after the exam did I realise how tired I was. Little did we know what would happen.",
      },
      {
        id: "b2a-inversion-emphasis-04",
        text: "Строю эмфатические предложения с It is… that… и What… is….",
        example: "It was her smile that I noticed first. What I need is a good rest.",
      },
      {
        id: "b2a-inversion-emphasis-05",
        text: "Использую so и such с придаточным следствия (so… that, such… that).",
        example: "The film was so boring that I fell asleep. It was such a cold day that we stayed at home.",
      },
      {
        id: "b2a-inversion-emphasis-06",
        text: "Использую do/does/did для усиления утверждения.",
        example: "I do hope you'll come. She did call you, but you didn't answer.",
      },
      {
        id: "b2a-inversion-emphasis-07",
        text: "Узнаю инверсию и эмфазу в текстах и речи.",
        example: "Not only did he apologise, but he also paid for the damage.",
      },
      {
        id: "b2a-inversion-emphasis-08",
        text: "Составляю 5–6 эмфатических предложений о себе или мире.",
        example: "Never have I been so proud of my team. It was my parents who taught me to be patient.",
      },
      {
        id: "b2a-inversion-emphasis-09",
        text: "Пишу короткий выразительный текст с инверсией и эмфазой (5–6 предложений).",
        example: "Never before had the city looked so peaceful. What I remember most is the silence of the early morning.",
      },
    ],
  },
  {
    slug: "relative-advanced",
    title: "Сложные относительные конструкции",
    description:
      "Расширяем работу с relative clauses: предлоги, all of which, whatever/whoever и сокращённые формы.",
    items: [
      {
        id: "b2a-relative-advanced-01",
        text: "Использую относительные местоимения с предлогами: in which, about which, to whom.",
        example: "The topic about which we argued was not important. The person to whom I spoke was very helpful.",
      },
      {
        id: "b2a-relative-advanced-02",
        text: "Использую конструкции all of which, most of whom, none of which.",
        example: "I have three sisters, all of whom live abroad. We visited two museums, neither of which was interesting.",
      },
      {
        id: "b2a-relative-advanced-03",
        text: "Использую whatever, whoever, whichever, wherever, whenever.",
        example: "Whoever finishes first can go home. Take whichever book you like.",
      },
      {
        id: "b2a-relative-advanced-04",
        text: "Использую relative clauses для определения и уточнения в формальном тексте.",
        example: "The report, which was published yesterday, caused a lot of discussion.",
      },
      {
        id: "b2a-relative-advanced-05",
        text: "Сокращаю relative clauses до причастных оборотов и инфинитива.",
        example: "The people who were waiting outside → The people waiting outside. She was the first woman to win the prize.",
      },
      {
        id: "b2a-relative-advanced-06",
        text: "Различаю defining и non-defining relative clauses в сложных случаях.",
        example: "My brother who lives in London is a doctor. (у меня несколько братьев) — My brother, who lives in London, is a doctor. (брат один)",
      },
      {
        id: "b2a-relative-advanced-07",
        text: "Соединяю короткие предложения в одно с помощью относительных конструкций.",
        example: "I met a girl. Her father is a famous artist. → I met a girl whose father is a famous artist.",
      },
      {
        id: "b2a-relative-advanced-08",
        text: "Описываю человека, место или вещь сложными относительными конструкциями (5–6 предложений).",
        example: "The place where I grew up is a small town, most of which is surrounded by forest.",
      },
      {
        id: "b2a-relative-advanced-09",
        text: "Пишу короткий текст о любимом месте или книге (5–6 предложений).",
        example: "The book that changed my life is «The Little Prince», which I read when I was ten.",
      },
    ],
  },
  {
    slug: "modals-past",
    title: "Модальные глаголы: should have, needn't have",
    description:
      "Оцениваем прошлые действия и поступки: should have, needn't have, could have, might have и must have.",
    items: [
      {
        id: "b2a-modals-past-01",
        text: "Использую should have + V3 и ought to have + V3 для критики прошлых действий.",
        example: "You should have told me the truth. She ought to have apologised.",
      },
      {
        id: "b2a-modals-past-02",
        text: "Использую shouldn't have + V3 для сожаления о сделанном.",
        example: "I shouldn't have eaten so much cake.",
      },
      {
        id: "b2a-modals-past-03",
        text: "Использую needn't have + V3 и didn't need to для ненужных действий в прошлом.",
        example: "You needn't have bought milk — we already had some. I didn't need to pay because it was free.",
      },
      {
        id: "b2a-modals-past-04",
        text: "Использую could have + V3 и would have + V3 для упущенных возможностей.",
        example: "We could have won the game, but we made silly mistakes. I would have called you if I had known.",
      },
      {
        id: "b2a-modals-past-05",
        text: "Различаю must have, might have и can't have для догадок о прошлом.",
        example: "She must have forgotten her keys. He might have missed the bus. They can't have arrived yet.",
      },
      {
        id: "b2a-modals-past-06",
        text: "Использую should have, could have, might have для предположений о прошлом.",
        example: "Why is he so late? He might have got stuck in traffic. He should have been here by now.",
      },
      {
        id: "b2a-modals-past-07",
        text: "Даю оценку прошлым событиям и поступкам.",
        example: "The trip was great, but we should have booked the tickets earlier.",
      },
      {
        id: "b2a-modals-past-08",
        text: "Рассказываю о ситуации, в которой можно было поступить иначе (5–6 предложений).",
        example: "I failed my driving test because I was too nervous. I should have practised more.",
      },
      {
        id: "b2a-modals-past-09",
        text: "Пишу короткий текст «Что я мог бы сделать лучше» (5–6 предложений).",
        example: "Last term I could have got better marks. I should have asked for help earlier.",
      },
    ],
  },
  {
    slug: "gerund-infinitive",
    title: "Gerund и infinitive: тонкости выбора",
    description:
      "Разбираемся, когда после глагола нужен герундий или инфинитив и как меняется значение.",
    items: [
      {
        id: "b2a-gerund-infinitive-01",
        text: "Различаю глаголы, после которых меняется значение: remember, forget, try, stop.",
        example: "I remember locking the door. — Remember to lock the door. He stopped smoking. — He stopped to smoke.",
      },
      {
        id: "b2a-gerund-infinitive-02",
        text: "Использую need + -ing и need to do.",
        example: "My bike needs repairing. I need to repair my bike.",
      },
      {
        id: "b2a-gerund-infinitive-03",
        text: "Использую go on doing и go on to do, mean doing и mean to do.",
        example: "She went on talking for an hour. After lunch we went on to discuss the plan. Success means working hard.",
      },
      {
        id: "b2a-gerund-infinitive-04",
        text: "Использую герундий после предлогов и фразовых глаголов (good at, interested in, give up).",
        example: "I'm interested in learning Chinese. He gave up playing football.",
      },
      {
        id: "b2a-gerund-infinitive-05",
        text: "Использую инфинитив цели, после прилагательных и с too/enough.",
        example: "I came to help you. It's difficult to concentrate here. The text is too long to read in one hour.",
      },
      {
        id: "b2a-gerund-infinitive-06",
        text: "Использую perfect gerund и perfect infinitive (having done, to have done).",
        example: "She denied having taken the money. He seems to have forgotten about the meeting.",
      },
      {
        id: "b2a-gerund-infinitive-07",
        text: "Использую конструкции It's no use / It's worth / There's no point + -ing.",
        example: "It's no use arguing with him. It's worth visiting the old town. There's no point in waiting.",
      },
      {
        id: "b2a-gerund-infinitive-08",
        text: "Составляю 5–6 предложений с герундием и инфинитивом о своих привычках.",
        example: "I'm good at solving puzzles. I remember meeting my best friend at primary school.",
      },
      {
        id: "b2a-gerund-infinitive-09",
        text: "Пишу короткий текст, используя разные формы герундия и инфинитива (5–6 предложений).",
        example: "I enjoy learning languages. I try to read every day, and I never forget to write down new words.",
      },
    ],
  },
  {
    slug: "phrasal-verbs",
    title: "Фразовые глаголы: get, put, take, turn",
    description:
      "Систематизируем фразовые глаголы с get, put, take и turn, учимся различать разделяемые и неразделяемые.",
    items: [
      {
        id: "b2a-phrasal-verbs-01",
        text: "Понимаю, что такое фразовые глаголы и как частица меняет значение.",
        example: "give up — сдаться, give away — отдать, give in — уступить",
      },
      {
        id: "b2a-phrasal-verbs-02",
        text: "Использую фразовые глаголы с get: get on, get over, get along, get by.",
        example: "How do you get along with your neighbours? She got over her illness quickly.",
      },
      {
        id: "b2a-phrasal-verbs-03",
        text: "Использую фразовые глаголы с put: put off, put up with, put forward, put out.",
        example: "Don't put off your homework until tomorrow. I can't put up with this noise.",
      },
      {
        id: "b2a-phrasal-verbs-04",
        text: "Использую фразовые глаголы с take: take after, take up, take over, take in.",
        example: "She takes after her mother. He took up photography last year.",
      },
      {
        id: "b2a-phrasal-verbs-05",
        text: "Использую фразовые глаголы с turn: turn down, turn up, turn out, turn into.",
        example: "He turned down the job offer. The evening turned out to be great.",
      },
      {
        id: "b2a-phrasal-verbs-06",
        text: "Различаю разделяемые и неразделяемые фразовые глаголы.",
        example: "Turn the music down. / Turn it down. (разделяемый) — I'm looking after my little brother. (неразделяемый)",
      },
      {
        id: "b2a-phrasal-verbs-07",
        text: "Использую трёхчастные фразовые глаголы (look forward to, get along with, run out of).",
        example: "I'm looking forward to meeting you. We ran out of time.",
      },
      {
        id: "b2a-phrasal-verbs-08",
        text: "Рассказываю о жизненной ситуации, используя фразовые глаголы (5–6 предложений).",
        example: "Last month I took up running. At first it was hard, but I didn't give up and now I can't get by without it.",
      },
      {
        id: "b2a-phrasal-verbs-09",
        text: "Пишу короткий текст с фразовыми глаголами (5–6 предложений).",
        example: "Our trip didn't turn out as planned, but we got over the problems and had fun.",
      },
    ],
  },
  {
    slug: "word-formation",
    title: "Словообразование: приставки и суффиксы",
    description:
      "Учимся образовывать новые слова с помощью суффиксов и приставок и определять часть речи по форме слова.",
    items: [
      {
        id: "b2a-word-formation-01",
        text: "Образую существительные от глаголов и прилагательных с помощью суффиксов (-tion, -ment, -ness, -ity, -ance).",
        example: "to decide → decision, to develop → development, happy → happiness, possible → possibility",
      },
      {
        id: "b2a-word-formation-02",
        text: "Образую прилагательные с помощью суффиксов (-ful, -less, -able, -ive, -ous, -al, -ic).",
        example: "care → careful / careless, to enjoy → enjoyable, create → creative, fame → famous",
      },
      {
        id: "b2a-word-formation-03",
        text: "Образую наречия и глаголы с помощью суффиксов (-ly, -ise/-ize, -en).",
        example: "quick → quickly, modern → modernise, wide → widen",
      },
      {
        id: "b2a-word-formation-04",
        text: "Использую отрицательные приставки: un-, in-/im-/ir-/il-, dis-, mis-, non-.",
        example: "unhappy, impossible, irregular, illegal, disagree, misunderstand, non-fiction",
      },
      {
        id: "b2a-word-formation-05",
        text: "Использую приставки со значением «слишком», «недо-», «пере-»: over-, under-, re-, pre-.",
        example: "overwork, underestimate, rewrite, preview",
      },
      {
        id: "b2a-word-formation-06",
        text: "Образую сложные прилагательные и существительные (well-known, warm-hearted, part-time).",
        example: "a well-known writer, a kind-hearted person, a part-time job, a five-minute break",
      },
      {
        id: "b2a-word-formation-07",
        text: "Определяю часть речи и значение слова по суффиксу и приставке.",
        example: "-tion → существительное, -ful → прилагательное, -ly → наречие, re- → «снова»",
      },
      {
        id: "b2a-word-formation-08",
        text: "Образую однокоренные слова разных частей речи и использую их в предложениях (5–6 пар).",
        example: "success → successful → successfully → to succeed",
      },
      {
        id: "b2a-word-formation-09",
        text: "Пишу короткий текст, используя разные способы словообразования (5–6 предложений).",
        example: "Her performance was really impressive. She is a talented and hard-working musician.",
      },
    ],
  },
  {
    slug: "collocations-idioms",
    title: "Устойчивые сочетания и идиомы",
    description:
      "Обогащаем речь устойчивыми сочетаниями и идиомами, учимся понимать их по контексту.",
    items: [
      {
        id: "b2a-collocations-idioms-01",
        text: "Использую устойчивые сочетания с make, do, take, have.",
        example: "make a decision, do your best, take part, have a rest",
      },
      {
        id: "b2a-collocations-idioms-02",
        text: "Знаю устойчивые сочетания с прилагательными и существительными (heavy rain, strong coffee).",
        example: "heavy rain, strong coffee, light breakfast, deep sleep",
      },
      {
        id: "b2a-collocations-idioms-03",
        text: "Использую идиомы о чувствах и состоянии (over the moon, under the weather, fed up).",
        example: "I'm over the moon about the news! He's feeling under the weather today.",
      },
      {
        id: "b2a-collocations-idioms-04",
        text: "Использую идиомы о работе и усилиях (break the ice, hit the books, piece of cake).",
        example: "The exam was a piece of cake. It's time to hit the books.",
      },
      {
        id: "b2a-collocations-idioms-05",
        text: "Понимаю значение идиом по контексту и не перевожу их дословно.",
        example: "I'm in two minds about this offer. — Я сомневаюсь, а не «в двух умах».",
      },
      {
        id: "b2a-collocations-idioms-06",
        text: "Использую сравнения и образные выражения (as cold as ice, like a fish out of water).",
        example: "At the new school I felt like a fish out of water.",
      },
      {
        id: "b2a-collocations-idioms-07",
        text: "Различаю формальные и разговорные сочетания слов.",
        example: "to make a decision (нейтрально) — to make up your mind (разговорно)",
      },
      {
        id: "b2a-collocations-idioms-08",
        text: "Составляю 5–6 предложений с идиомами и устойчивыми сочетаниями.",
        example: "I was over the moon when I passed the test, though it wasn't a piece of cake.",
      },
      {
        id: "b2a-collocations-idioms-09",
        text: "Пишу короткий рассказ, используя 3–4 идиомы (5–6 предложений).",
        example: "On the first day at my new job I felt like a fish out of water. But my boss helped me break the ice.",
      },
    ],
  },
  {
    slug: "linking-words",
    title: "Связки и логика текста",
    description:
      "Учимся логично связывать предложения и абзацы: контраст, причина, следствие, цель, добавление и примеры.",
    items: [
      {
        id: "b2a-linking-words-01",
        text: "Использую связки контраста: although, though, even though, while, whereas.",
        example: "Although it was raining, we went for a walk. I like tea, whereas my sister prefers coffee.",
      },
      {
        id: "b2a-linking-words-02",
        text: "Использую despite и in spite of + существительное или -ing.",
        example: "Despite the rain, the match went ahead. In spite of being tired, she finished the project.",
      },
      {
        id: "b2a-linking-words-03",
        text: "Использую however, nevertheless, on the other hand, in contrast для противопоставления.",
        example: "The hotel was cheap. However, the rooms were clean and comfortable.",
      },
      {
        id: "b2a-linking-words-04",
        text: "Использую therefore, as a result, consequently, due to, owing to для причины и следствия.",
        example: "The flight was cancelled due to the storm. As a result, we had to stay overnight.",
      },
      {
        id: "b2a-linking-words-05",
        text: "Использую in order to, so as to, so that, to + инфинитив для цели.",
        example: "I got up early so as to catch the first train. Speak louder so that everyone can hear you.",
      },
      {
        id: "b2a-linking-words-06",
        text: "Использую besides, moreover, furthermore, in addition для добавления.",
        example: "The flat is small. Moreover, it is too expensive for us.",
      },
      {
        id: "b2a-linking-words-07",
        text: "Использую for example, for instance, such as, in particular для примеров.",
        example: "Many sports, such as swimming and cycling, are good for your health.",
      },
      {
        id: "b2a-linking-words-08",
        text: "Логически связываю абзацы текста (5–6 предложений).",
        example: "Firstly, sport keeps us healthy. In addition, it teaches teamwork. However, it can be dangerous without a coach.",
      },
      {
        id: "b2a-linking-words-09",
        text: "Пишу короткий текст с разнообразными связками (5–6 предложений).",
        example: "Although online learning is convenient, it is not suitable for everyone. Nevertheless, it is becoming more popular.",
      },
    ],
  },
  {
    slug: "formal-opinion",
    title: "Эссе с мнением и формальный стиль",
    description:
      "Учимся писать эссе с мнением и формальные письма: структура, стиль, аргументы и вывод.",
    items: [
      {
        id: "b2a-formal-opinion-01",
        text: "Отличаю формальный и неформальный стиль в письме и речи.",
        example: "Hi Tom, what's up? → Dear Mr Brown, I am writing to ask…",
      },
      {
        id: "b2a-formal-opinion-02",
        text: "Знаю структуру эссе с мнением: введение, аргументы, противоположная точка зрения, вывод.",
        example: "Introduction → arguments for → counter-argument → conclusion",
      },
      {
        id: "b2a-formal-opinion-03",
        text: "Формулирую тезис и аргументы чётко и логично.",
        example: "In my view, schools should teach financial literacy because it prepares students for adult life.",
      },
      {
        id: "b2a-formal-opinion-04",
        text: "Использую формальные фразы для выражения мнения: In my opinion, I strongly believe, It seems to me.",
        example: "I strongly believe that reading is the best way to learn a language.",
      },
      {
        id: "b2a-formal-opinion-05",
        text: "Использую фразы для аргументации и примеров: for instance, furthermore, according to.",
        example: "Furthermore, according to recent research, sport improves memory.",
      },
      {
        id: "b2a-formal-opinion-06",
        text: "Пишу введение и заключение к эссе с мнением.",
        example: "Nowadays, more and more people choose to study online. In conclusion, both forms of learning have their advantages.",
      },
      {
        id: "b2a-formal-opinion-07",
        text: "Использую пассив, связки и продвинутую лексику в формальном тексте.",
        example: "It is widely believed that technology will change education. Despite some drawbacks, this trend has clear benefits.",
      },
      {
        id: "b2a-formal-opinion-08",
        text: "Пишу эссе с мнением «Нужны ли технологии в школе?» (8–10 предложений).",
        example: "Nowadays, technology is used in almost every classroom. In my opinion, it makes lessons more interesting…",
      },
      {
        id: "b2a-formal-opinion-09",
        text: "Пишу формальное письмо или заявление (6–7 предложений).",
        example: "Dear Sir or Madam, I am writing to apply for the summer course. I would be grateful for more information.",
      },
    ],
  },
  {
    slug: "debate-persuasion",
    title: "Дискуссия и убеждение: аргументы и уступки",
    description:
      "Учимся вести дискуссию: вежливо соглашаться и возражать, аргументировать, делать уступки и убеждать.",
    items: [
      {
        id: "b2a-debate-persuasion-01",
        text: "Выражаю согласие, несогласие и частичное согласие вежливо.",
        example: "I completely agree with you. — I'm afraid I can't agree. — I see your point, but…",
      },
      {
        id: "b2a-debate-persuasion-02",
        text: "Использую фразы для аргументации: The main reason is…, For one thing…, Besides…",
        example: "The main reason is that sport teaches discipline. For one thing, it keeps us healthy.",
      },
      {
        id: "b2a-debate-persuasion-03",
        text: "Признаю точку зрения собеседника и делаю уступку: I see your point, but…, Admittedly…",
        example: "Admittedly, online shopping saves time, but it also reduces social contact.",
      },
      {
        id: "b2a-debate-persuasion-04",
        text: "Вежливо перебиваю и возвращаю себе слово.",
        example: "Sorry to interrupt, but I'd like to add something. If I may just finish my point…",
      },
      {
        id: "b2a-debate-persuasion-05",
        text: "Задаю риторические вопросы и привожу примеры для убедительности.",
        example: "Why should students spend six hours a day online? For example, my cousin learned more from books.",
      },
      {
        id: "b2a-debate-persuasion-06",
        text: "Использую условные предложения и модальные глаголы в дискуссии.",
        example: "If we invested more in public transport, there would be fewer traffic jams. We should consider all the options.",
      },
      {
        id: "b2a-debate-persuasion-07",
        text: "Участвую в дискуссии на знакомую тему (5–6 реплик).",
        example: "— I think homework should be banned. — Do you really? — Yes, because students need free time.",
      },
      {
        id: "b2a-debate-persuasion-08",
        text: "Готовлю и произношу короткое убеждающее выступление (5–6 предложений).",
        example: "I strongly believe that every city needs more parks. They improve air quality and bring people together.",
      },
      {
        id: "b2a-debate-persuasion-09",
        text: "Пишу короткое письмо в редакцию или пост с аргументированной позицией (6–7 предложений).",
        example: "I am writing to express my concern about the new road. In my opinion, the money should be spent on parks.",
      },
    ],
  },
];

export const B2A_TOTAL_ITEMS = B2A_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getB2AGroup(slug: string): B2AGroup | undefined {
  return B2A_GROUPS.find((group) => group.slug === slug);
}
