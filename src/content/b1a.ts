// Уровень B1.1 (первая ступень B1): чек-лист «что нужно знать и уметь» по 16 темам.
// Продолжение A2: вопросы о людях, Present Perfect vs Past Simple, for/since, Present/Past Passive,
// косвенные вопросы, артикли, герундий и инфинитив, условные предложения, относительные местоимения.
// id пунктов стабильные (b1a-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type B1AItem = {
  id: string;
  text: string;
  example?: string;
};

export type B1AGroup = {
  slug: string;
  title: string;
  description: string;
  items: B1AItem[];
};

export const B1A_GROUPS: B1AGroup[] = [
  {
    slug: "people-impressions",
    title: "Первое впечатление и разговор о людях",
    description:
      "Описываем характер и поведение людей, говорим о первом впечатлении и учимся задавать вопросы о людях.",
    items: [
      {
        id: "b1a-people-impressions-01",
        text: "Описываю характер человека на уровне B1: сильные и слабые стороны.",
        example: "My cousin is ambitious and reliable, but sometimes he is a bit stubborn.",
      },
      {
        id: "b1a-people-impressions-02",
        text: "Различаю вопросы к подлежащему и вопросы к дополнению.",
        example: "Who called you? (вопрос к подлежащему, без do) — Who did you call? (вопрос к дополнению, с did)",
      },
      {
        id: "b1a-people-impressions-03",
        text: "Задаю вопросы к подлежащему с who и what без вспомогательного глагола.",
        example: "Who wants to help? What happened? Which bus goes to the centre?",
      },
      {
        id: "b1a-people-impressions-04",
        text: "Задаю вопросы к дополнению и обстоятельству с do / does / did.",
        example: "Who did you meet yesterday? What does she do? Where did they go?",
      },
      {
        id: "b1a-people-impressions-05",
        text: "Правильно строю вопросы с предлогом в конце.",
        example: "Who are you waiting for? What are you thinking about? Where are you from?",
      },
      {
        id: "b1a-people-impressions-06",
        text: "Говорю о первом впечатлении и внешности, используя широкий набор прилагательных.",
        example: "At first she seemed shy, but she is actually very sociable and funny.",
      },
      {
        id: "b1a-people-impressions-07",
        text: "Использую отрицательные приставки прилагательных: un-, im-, in-, dis-.",
        example: "friendly → unfriendly, polite → impolite, patient → impatient, honest → dishonest",
      },
      {
        id: "b1a-people-impressions-08",
        text: "Веду small talk: начинаю разговор и поддерживаю его.",
        example: "Lovely weather today, isn't it? — Yes, it is! — Have you been here before?",
      },
      {
        id: "b1a-people-impressions-09",
        text: "Пишу короткое описание человека, которого хорошо знаю (6–7 предложений).",
        example: "My best friend is optimistic and generous. He is never afraid of new challenges.",
      },
    ],
  },
  {
    slug: "friends-relationships",
    title: "Отношения и конфликты",
    description:
      "Говорим о дружбе, отношениях и конфликтах; различаем Present Simple и Present Continuous, изучаем глаголы состояния.",
    items: [
      {
        id: "b1a-friends-relationships-01",
        text: "Различаю Present Simple и Present Continuous в речи о людях и отношениях.",
        example: "I usually meet my friends at the weekend. — Look! He is talking to his new neighbour.",
      },
      {
        id: "b1a-friends-relationships-02",
        text: "Знаю глаголы состояния (state verbs), которые не употребляются в Continuous.",
        example: "I know him well. She likes music. I don't believe this story. This soup tastes delicious.",
      },
      {
        id: "b1a-friends-relationships-03",
        text: "Различаю глаголы состояния в значении «сейчас» и в значении действия.",
        example: "I think he is right. — I'm thinking about the weekend. He has a car. — He's having lunch.",
      },
      {
        id: "b1a-friends-relationships-04",
        text: "Называю этапы отношений и виды отношений.",
        example: "to meet someone, to make friends, to go out with someone, to fall in love, to get married, to break up",
      },
      {
        id: "b1a-friends-relationships-05",
        text: "Описываю качества хорошего друга и объясняю свой выбор.",
        example: "A good friend should be loyal, supportive and honest. For me, trust is the most important thing.",
      },
      {
        id: "b1a-friends-relationships-06",
        text: "Говорю о конфликтах и примирении.",
        example: "They had an argument, but they made up the next day. I apologised for being rude.",
      },
      {
        id: "b1a-friends-relationships-07",
        text: "Даю советы в отношениях с should, could и Why don't you…?",
        example: "You should talk to her. You could write him a message. Why don't you invite them over?",
      },
      {
        id: "b1a-friends-relationships-08",
        text: "Рассказываю о своих друзьях и отношениях (6–7 предложений).",
        example: "I have known my best friend since primary school. We get on well because we have a lot in common.",
      },
      {
        id: "b1a-friends-relationships-09",
        text: "Пишу короткое сообщение другу: новости, приглашение или извинение (5–6 предложений).",
        example: "Hi Tom! Sorry I haven't called you. I was busy with my exams. Do you want to meet on Saturday?",
      },
    ],
  },
  {
    slug: "feelings-emotions",
    title: "Эмоции и переживания",
    description:
      "Расширяем словарь эмоций и чувств: удивление, разочарование, благодарность, тревога; говорим о причинах чувств.",
    items: [
      {
        id: "b1a-feelings-emotions-01",
        text: "Называю более тонкие чувства и эмоции на уровне B1.",
        example: "embarrassed, disappointed, grateful, anxious, furious, jealous, relieved, confused",
      },
      {
        id: "b1a-feelings-emotions-02",
        text: "Правильно использую прилагательные на -ed и -ing для описания чувств.",
        example: "I was disappointed by the result. The result was disappointing.",
      },
      {
        id: "b1a-feelings-emotions-03",
        text: "Говорю, что чувствую, с помощью feel, get и become + прилагательное.",
        example: "I felt really embarrassed. She got angry when she heard the news. He became nervous before the exam.",
      },
      {
        id: "b1a-feelings-emotions-04",
        text: "Использую конструкции с предлогами: surprised at, worried about, proud of, grateful for, jealous of.",
        example: "I'm grateful for your help. She was surprised at the news.",
      },
      {
        id: "b1a-feelings-emotions-05",
        text: "Описываю, что меня радует, огорчает или раздражает (make me feel…).",
        example: "Loud music makes me feel annoyed. Good news always makes me happy.",
      },
      {
        id: "b1a-feelings-emotions-06",
        text: "Говорю о причине чувств с because, so и that's why.",
        example: "I was relieved because I had passed the exam. I was late, so I felt embarrassed.",
      },
      {
        id: "b1a-feelings-emotions-07",
        text: "Спрашиваю о самочувствии и настроении и выражаю сочувствие.",
        example: "— What's wrong? — I'm a bit anxious about the test. — Don't worry, you'll be fine.",
      },
      {
        id: "b1a-feelings-emotions-08",
        text: "Описываю свои эмоции в конкретной ситуации (5–6 предложений).",
        example: "When I had to speak in front of the class, I felt nervous. I was embarrassed, but then I calmed down.",
      },
      {
        id: "b1a-feelings-emotions-09",
        text: "Пишу короткий текст о счастливом или грустном дне (5–6 предложений).",
        example: "Last week I felt really proud. I won a swimming competition and my parents were delighted.",
      },
    ],
  },
  {
    slug: "education",
    title: "Экзамены и изучение языков",
    description:
      "Говорим о школе, вузе, экзаменах и способах изучения языков; различаем Present Perfect и Past Simple.",
    items: [
      {
        id: "b1a-education-01",
        text: "Различаю Present Perfect и Past Simple, когда рассказываю об учёбе.",
        example: "I have passed three exams this month. — I passed my Maths exam yesterday.",
      },
      {
        id: "b1a-education-02",
        text: "Использую Present Perfect для результата и опыта, а Past Simple — для факта с точным временем.",
        example: "I've learned a lot this year. — I learned to read at the age of five.",
      },
      {
        id: "b1a-education-03",
        text: "Задаю вопросы о прошлом: Have you ever…? Did you…?",
        example: "Have you ever studied a foreign language? — Yes, I have. Did you study French at school? — No, I didn't.",
      },
      {
        id: "b1a-education-04",
        text: "Называю уровни и ступени образования.",
        example: "primary school, secondary school, college, university, a degree, a bachelor's degree, a master's degree",
      },
      {
        id: "b1a-education-05",
        text: "Говорю об экзаменах и результатах.",
        example: "take an exam, pass an exam, fail an exam, get good marks, revise for a test",
      },
      {
        id: "b1a-education-06",
        text: "Называю способы изучения языка и говорю, что помогает мне учиться.",
        example: "to memorise words, to practise pronunciation, to make notes, to look up words in a dictionary",
      },
      {
        id: "b1a-education-07",
        text: "Описываю свои учебные привычки.",
        example: "I usually revise a week before an exam. I sometimes find it difficult to concentrate.",
      },
      {
        id: "b1a-education-08",
        text: "Рассказываю о своём обучении и планах на будущее (6–7 предложений).",
        example: "I have been at school for nine years. My favourite subject is History, and I want to study it at university.",
      },
      {
        id: "b1a-education-09",
        text: "Пишу короткий текст «Как я изучаю английский» (5–6 предложений).",
        example: "I study English every day. I read short stories and watch films in English. It helps me learn new words.",
      },
    ],
  },
  {
    slug: "work-career",
    title: "Карьера и собеседование",
    description:
      "Говорим о профессиях, обязанностях и карьере; используем Present Perfect с for, since и how long.",
    items: [
      {
        id: "b1a-work-career-01",
        text: "Использую Present Perfect с for и since, когда говорю о работе и опыте.",
        example: "I have worked here for three years. She has been a nurse since 2020.",
      },
      {
        id: "b1a-work-career-02",
        text: "Задаю вопросы с how long и отвечаю на них.",
        example: "How long have you worked here? — For two years. How long has he been a driver? — Since last spring.",
      },
      {
        id: "b1a-work-career-03",
        text: "Различаю for и since.",
        example: "for two years, for a long time; since Monday, since 2019, since I was a child",
      },
      {
        id: "b1a-work-career-04",
        text: "Называю профессии и обязанности на работе.",
        example: "an engineer, a designer, a manager, a lawyer, a journalist, a scientist; to manage a team, to answer emails, to attend meetings",
      },
      {
        id: "b1a-work-career-05",
        text: "Говорю о месте работы и условиях труда.",
        example: "an office, a factory, a laboratory, a hospital; a full-time job, a part-time job, a salary, a colleague, a boss",
      },
      {
        id: "b1a-work-career-06",
        text: "Описываю, что нужно для работы: навыки и качества.",
        example: "You need good communication skills. A designer should be creative and patient.",
      },
      {
        id: "b1a-work-career-07",
        text: "Использую лексику для собеседования и резюме.",
        example: "a CV, an interview, experience, a qualification, a skill, to apply for a job",
      },
      {
        id: "b1a-work-career-08",
        text: "Рассказываю о работе кого-то из близких или о профессии мечты (6–7 предложений).",
        example: "My mum is a manager in a small company. She has worked there for five years. She enjoys her job.",
      },
      {
        id: "b1a-work-career-09",
        text: "Пишу короткое описание своей будущей профессии (5–6 предложений).",
        example: "I would like to be a programmer because I enjoy solving problems and working with computers.",
      },
    ],
  },
  {
    slug: "money-shopping",
    title: "Личный бюджет и банк",
    description:
      "Говорим о деньгах, покупках и банковских услугах; используем количественные слова, too и enough.",
    items: [
      {
        id: "b1a-money-shopping-01",
        text: "Использую all, both, none, each и every в разговоре о деньгах и покупках.",
        example: "Both dresses are nice. All the shops are closed. None of the shops were open. Each bag has a price tag.",
      },
      {
        id: "b1a-money-shopping-02",
        text: "Правильно использую too и enough.",
        example: "This T-shirt is too expensive. I'm not old enough to drive. He doesn't have enough money.",
      },
      {
        id: "b1a-money-shopping-03",
        text: "Говорю о количестве денег и вещей с a few, a little, much, many, a lot of.",
        example: "There are a few coins in my pocket. There is a little money left. How many coins do you have?",
      },
      {
        id: "b1a-money-shopping-04",
        text: "Называю банковские услуги и действия с деньгами.",
        example: "a bank account, a cash machine, a credit card, a loan, to withdraw cash, to save money, to borrow money, to pay back",
      },
      {
        id: "b1a-money-shopping-05",
        text: "Говорю о ценах, скидках и выгоде.",
        example: "a bargain, a discount, on sale, a refund, to cost a fortune, to be worth it",
      },
      {
        id: "b1a-money-shopping-06",
        text: "Описываю покупки в магазине и онлайн.",
        example: "to order online, to pay by card, to deliver, to return an item, an online shop",
      },
      {
        id: "b1a-money-shopping-07",
        text: "Говорю о финансовых привычках и планах.",
        example: "I try to save a little every month. I never spend all my pocket money at once.",
      },
      {
        id: "b1a-money-shopping-08",
        text: "Разыгрываю диалог в банке или магазине.",
        example: "— I'd like to open a bank account, please. — Of course. Can I see your passport?",
      },
      {
        id: "b1a-money-shopping-09",
        text: "Пишу короткий текст о своих финансовых привычках (5–6 предложений).",
        example: "I usually get pocket money from my parents. I try to spend it wisely and save for things I really want.",
      },
    ],
  },
  {
    slug: "technology-gadgets",
    title: "Устройства и инструкции",
    description:
      "Описываем устройства и их работу, говорим о поломках и инструкциях; изучаем Present Simple Passive.",
    items: [
      {
        id: "b1a-technology-gadgets-01",
        text: "Строю Present Simple Passive: am / is / are + третья форма глагола.",
        example: "This app is used by millions of people. English is spoken in many countries. The screen is made of glass.",
      },
      {
        id: "b1a-technology-gadgets-02",
        text: "Говорю, где и кем производятся устройства, с Present Simple Passive.",
        example: "These phones are made in China. The programme is designed for students.",
      },
      {
        id: "b1a-technology-gadgets-03",
        text: "Описываю устройство и его функции в пассиве.",
        example: "The camera is used for taking photos. The data is stored in the cloud. The battery is charged in an hour.",
      },
      {
        id: "b1a-technology-gadgets-04",
        text: "Называю детали и характеристики гаджетов.",
        example: "a screen, a keyboard, a battery, a charger, a cable, memory, storage, a processor, wireless, portable",
      },
      {
        id: "b1a-technology-gadgets-05",
        text: "Говорю о технических проблемах и поломках.",
        example: "The screen is broken. The battery is dead. My phone has crashed. The printer isn't working.",
      },
      {
        id: "b1a-technology-gadgets-06",
        text: "Даю инструкции и объясняю, как работает устройство.",
        example: "First, press the power button. Then, connect to Wi-Fi. Finally, enter your password.",
      },
      {
        id: "b1a-technology-gadgets-07",
        text: "Использую повелительное наклонение и слова-связки в инструкциях.",
        example: "Hold the button for five seconds. Don't forget to save your file.",
      },
      {
        id: "b1a-technology-gadgets-08",
        text: "Рассказываю о любимом гаджете и о том, как я им пользуюсь (6–7 предложений).",
        example: "My laptop is used for studying and watching films. I take it to school every day.",
      },
      {
        id: "b1a-technology-gadgets-09",
        text: "Пишу короткую инструкцию «Как пользоваться приложением» (5–6 предложений).",
        example: "First, download the app. Then, create an account. After that, choose your level and start learning.",
      },
    ],
  },
  {
    slug: "media-news",
    title: "Медиа и новости",
    description:
      "Говорим о новостях, СМИ и интернете; изучаем Past Simple Passive и обсуждаем, откуда мы узнаём новости.",
    items: [
      {
        id: "b1a-media-news-01",
        text: "Строю Past Simple Passive: was / were + третья форма глагола.",
        example: "The article was published yesterday. The match was watched by millions of people. The tower was built in 1890.",
      },
      {
        id: "b1a-media-news-02",
        text: "Говорю, когда и кем что-то было сделано, с Past Simple Passive.",
        example: "The first phone was invented in 1973. The film was directed by a famous director.",
      },
      {
        id: "b1a-media-news-03",
        text: "Различаю активный и пассивный залог.",
        example: "The journalist wrote an article. — The article was written by a journalist.",
      },
      {
        id: "b1a-media-news-04",
        text: "Называю источники новостей и виды СМИ.",
        example: "newspapers, magazines, the news, a news website, social media, a TV channel, a radio station",
      },
      {
        id: "b1a-media-news-05",
        text: "Называю части новости и действия журналистов.",
        example: "a headline, an article, an interview, a report, a photo; to publish, to report, to interview, to broadcast",
      },
      {
        id: "b1a-media-news-06",
        text: "Говорю о надёжности информации и фейковых новостях.",
        example: "fake news, a reliable source, a rumour, to check the facts, to be true or false",
      },
      {
        id: "b1a-media-news-07",
        text: "Выражаю мнение о новостях и медиа.",
        example: "In my opinion, people trust social media too much. I think it's important to check the source.",
      },
      {
        id: "b1a-media-news-08",
        text: "Рассказываю, откуда я узнаю новости (5–6 предложений).",
        example: "I usually read news on my phone. I follow several news channels and discuss the news with my friends.",
      },
      {
        id: "b1a-media-news-09",
        text: "Пишу короткую новость или заметку о школьном событии (5–6 предложений).",
        example: "A new sports ground was opened at our school last week. It was built in three months.",
      },
    ],
  },
  {
    slug: "communication",
    title: "Телефон, письма и вежливые просьбы",
    description:
      "Учимся вежливо задавать вопросы, звонить, писать сообщения и письма; говорим о разных способах связи.",
    items: [
      {
        id: "b1a-communication-01",
        text: "Строю косвенные вопросы: Could you tell me…? Do you know…?",
        example: "Could you tell me where the station is? Do you know when the train leaves?",
      },
      {
        id: "b1a-communication-02",
        text: "Правильно строю порядок слов в косвенном вопросе (без do / did).",
        example: "Where is the bank? → Could you tell me where the bank is? What time does it open? → Do you know what time it opens?",
      },
      {
        id: "b1a-communication-03",
        text: "Использую косвенные вопросы для вежливых просьб.",
        example: "Could you tell me how much this costs? Do you know if there is a café near here?",
      },
      {
        id: "b1a-communication-04",
        text: "Использую фразы для телефонного разговора.",
        example: "Hello, this is Anna speaking. Can I speak to Mr Brown, please? Hold on a moment, please. I'll call you back.",
      },
      {
        id: "b1a-communication-05",
        text: "Говорю о сообщениях и письмах: формальный и неформальный стиль.",
        example: "Dear Sir or Madam, … Best regards; Hi Tom, … See you soon!",
      },
      {
        id: "b1a-communication-06",
        text: "Называю способы общения и глаголы связи.",
        example: "to text, to call, to email, to send a message, to chat, a phone call, a voicemail, a video call",
      },
      {
        id: "b1a-communication-07",
        text: "Вежливо прошу, соглашаюсь и отказываю.",
        example: "Would you mind opening the window? — Of course not. Could you help me? — I'm afraid I can't.",
      },
      {
        id: "b1a-communication-08",
        text: "Разыгрываю диалог по телефону: приглашаю или договариваюсь о встрече.",
        example: "— Hello, this is Kate. Is Tom there? — Speaking. — Are you free on Friday?",
      },
      {
        id: "b1a-communication-09",
        text: "Пишу короткое электронное письмо или сообщение (5–6 предложений).",
        example: "Hi Ben, thanks for your message! I'd love to come to your party. What time does it start?",
      },
    ],
  },
  {
    slug: "home-living",
    title: "Аренда жилья и бытовые дела",
    description:
      "Говорим о жилье, аренде, соседях и бытовых делах; повторяем артикли и предлоги.",
    items: [
      {
        id: "b1a-home-living-01",
        text: "Правильно использую артикли a / an, the и нулевой артикль в разговоре о доме и городе.",
        example: "There is a park near my house. The park is very big. I go to school by bus. I live in a flat.",
      },
      {
        id: "b1a-home-living-02",
        text: "Употребляю артикль the с уникальными объектами и местами в городе.",
        example: "the sun, the sky, the city centre, the bank, the station",
      },
      {
        id: "b1a-home-living-03",
        text: "Говорю о жилье и аренде.",
        example: "to rent a flat, a landlord, a tenant, a flatmate, rent, a deposit, a furnished flat, a neighbourhood",
      },
      {
        id: "b1a-home-living-04",
        text: "Описываю проблемы в доме и ремонт.",
        example: "The tap is leaking. The heating isn't working. We need to call a plumber. to decorate a room, to repair, to fix",
      },
      {
        id: "b1a-home-living-05",
        text: "Называю бытовую технику и предметы обихода.",
        example: "a washing machine, a dishwasher, a fridge, a vacuum cleaner, an iron, a kettle",
      },
      {
        id: "b1a-home-living-06",
        text: "Говорю об обязанностях по дому.",
        example: "I have to do the washing-up, take out the rubbish and walk the dog. We share the chores.",
      },
      {
        id: "b1a-home-living-07",
        text: "Описываю свой дом или квартиру и район (6–7 предложений).",
        example: "I live in a two-room flat on the third floor. The flat is small but comfortable.",
      },
      {
        id: "b1a-home-living-08",
        text: "Говорю о правилах общежития и соседях.",
        example: "You must respect your neighbours. We mustn't make noise after ten o'clock.",
      },
      {
        id: "b1a-home-living-09",
        text: "Пишу короткое объявление о сдаче жилья (5–6 предложений).",
        example: "A bright two-room flat is available in the city centre. It is furnished and has a big balcony.",
      },
    ],
  },
  {
    slug: "food-healthy-eating",
    title: "Здоровое питание и диеты",
    description:
      "Говорим о здоровом питании, диетах и пищевых привычках; учимся выражать цель и результат.",
    items: [
      {
        id: "b1a-food-healthy-eating-01",
        text: "Говорю о цели с to, in order to и so that.",
        example: "I eat fruit every day to stay healthy. She got up early in order to cook breakfast. Eat more vegetables so that you have enough energy.",
      },
      {
        id: "b1a-food-healthy-eating-02",
        text: "Использую слова и фразы о здоровом питании.",
        example: "a healthy diet, a balanced meal, fresh fruit, vegetables, dairy products, protein, fibre, vitamins",
      },
      {
        id: "b1a-food-healthy-eating-03",
        text: "Называю вредные и полезные привычки в еде.",
        example: "junk food, sugary drinks, snacks; to cut down on sugar, to give up fizzy drinks, to eat out",
      },
      {
        id: "b1a-food-healthy-eating-04",
        text: "Говорю о диетах и предпочтениях в еде.",
        example: "a vegetarian, a vegan, gluten-free, low-fat, organic food, to be on a diet",
      },
      {
        id: "b1a-food-healthy-eating-05",
        text: "Описываю способ приготовления блюда.",
        example: "to boil, to fry, to bake, to grill, to steam, to chop, to mix",
      },
      {
        id: "b1a-food-healthy-eating-06",
        text: "Говорю о количестве и порциях.",
        example: "a portion, a serving, a slice, a bowl of salad, a glass of water, a handful of nuts",
      },
      {
        id: "b1a-food-healthy-eating-07",
        text: "Даю советы по здоровому питанию с should / shouldn't.",
        example: "You should eat more vegetables. You shouldn't skip breakfast.",
      },
      {
        id: "b1a-food-healthy-eating-08",
        text: "Рассказываю о своих пищевых привычках (6–7 предложений).",
        example: "I try to eat a balanced diet. I usually have porridge for breakfast and fruit as a snack.",
      },
      {
        id: "b1a-food-healthy-eating-09",
        text: "Пишу короткий текст «Здоровое питание» или меню на день (5–6 предложений).",
        example: "For breakfast I eat porridge with fruit and drink a glass of milk. Lunch is usually soup and salad.",
      },
    ],
  },
  {
    slug: "sport-fitness",
    title: "Спорт и фитнес",
    description:
      "Говорим о спорте, тренировках и соревнованиях; учимся использовать герундий и инфинитив.",
    items: [
      {
        id: "b1a-sport-fitness-01",
        text: "Использую герундий после like, love, hate, enjoy, finish, mind.",
        example: "I enjoy playing basketball. She hates losing. He has finished training.",
      },
      {
        id: "b1a-sport-fitness-02",
        text: "Использую инфинитив после want, decide, hope, plan, learn.",
        example: "I want to join a gym. She decided to run a marathon. They hope to win.",
      },
      {
        id: "b1a-sport-fitness-03",
        text: "Различаю глаголы, после которых нужен герундий или инфинитив.",
        example: "I like swimming. — I'd like to swim today. He stopped smoking. — He stopped to rest.",
      },
      {
        id: "b1a-sport-fitness-04",
        text: "Называю виды спорта и спортивный инвентарь.",
        example: "athletics, gymnastics, swimming, cycling, skiing; a helmet, a racket, a bat, a ball, trainers",
      },
      {
        id: "b1a-sport-fitness-05",
        text: "Говорю о тренировках и физической форме.",
        example: "to work out, to warm up, to train, to keep fit, to be in good shape, a coach, a gym",
      },
      {
        id: "b1a-sport-fitness-06",
        text: "Описываю соревнования и результаты.",
        example: "a competition, a match, a race, a team, a player, to win, to lose, to score a goal, a prize",
      },
      {
        id: "b1a-sport-fitness-07",
        text: "Даю советы по поддержанию формы с should и worth + -ing.",
        example: "You should warm up before training. Swimming is worth trying — it's great for your back.",
      },
      {
        id: "b1a-sport-fitness-08",
        text: "Рассказываю о своих занятиях спортом (6–7 предложений).",
        example: "I go swimming twice a week. I started learning to swim two years ago and now I really enjoy it.",
      },
      {
        id: "b1a-sport-fitness-09",
        text: "Пишу короткий текст о любимом виде спорта или спортсмене (5–6 предложений).",
        example: "My favourite sport is football. I enjoy watching matches and playing with my friends.",
      },
    ],
  },
  {
    slug: "travel-holidays",
    title: "Отпуск и проблемы в пути",
    description:
      "Говорим о поездках, видах отдыха и проблемах в пути; повторяем Past Simple и Past Continuous.",
    items: [
      {
        id: "b1a-travel-holidays-01",
        text: "Различаю Past Simple и Past Continuous в рассказе о поездке.",
        example: "We were driving along the coast when the car broke down.",
      },
      {
        id: "b1a-travel-holidays-02",
        text: "Использую Past Continuous для фона и Past Simple для событий в рассказе о путешествии.",
        example: "It was raining and people were hurrying home when we arrived at the station.",
      },
      {
        id: "b1a-travel-holidays-03",
        text: "Называю виды отдыха и размещения.",
        example: "a beach holiday, sightseeing, camping, a cruise, a guided tour; a hotel, a hostel, a guest house, a campsite",
      },
      {
        id: "b1a-travel-holidays-04",
        text: "Говорю о подготовке к поездке и документах.",
        example: "to book tickets, to pack a suitcase, travel insurance, a visa, a boarding pass, hand luggage",
      },
      {
        id: "b1a-travel-holidays-05",
        text: "Описываю проблемы в пути.",
        example: "a delayed flight, lost luggage, a missed train, a flat tyre, to get lost, to run out of petrol",
      },
      {
        id: "b1a-travel-holidays-06",
        text: "Использую фразы для описания впечатлений от поездки.",
        example: "The view was breathtaking. We had a wonderful time. It was an unforgettable trip.",
      },
      {
        id: "b1a-travel-holidays-07",
        text: "Говорю о планах на отпуск с be going to и Present Continuous.",
        example: "We're flying to Italy next month. We're going to stay in a small hotel.",
      },
      {
        id: "b1a-travel-holidays-08",
        text: "Рассказываю о самой запоминающейся поездке (6–7 предложений).",
        example: "Last summer we travelled to the mountains. We stayed in a small guest house and went hiking every day.",
      },
      {
        id: "b1a-travel-holidays-09",
        text: "Пишу короткий рассказ о поездке или открытку другу (5–6 предложений).",
        example: "Dear Anna, we are having a great time in Spain! The weather is sunny and the food is delicious.",
      },
    ],
  },
  {
    slug: "city-transport",
    title: "Маршруты, билеты и пробки",
    description:
      "Говорим о транспорте, городской жизни и дорожных проблемах; повторяем степени сравнения.",
    items: [
      {
        id: "b1a-city-transport-01",
        text: "Использую сравнительную и превосходную степень для сравнения городов и транспорта.",
        example: "The metro is faster than the bus, but the tram is the cheapest way to travel.",
      },
      {
        id: "b1a-city-transport-02",
        text: "Усиливаю сравнения с much, far, a lot, a bit.",
        example: "My city is much bigger than yours. The bus is a bit slower than the train.",
      },
      {
        id: "b1a-city-transport-03",
        text: "Говорю о времени и расстоянии в пути.",
        example: "It takes me twenty minutes to get to school. The station is a ten-minute walk from here.",
      },
      {
        id: "b1a-city-transport-04",
        text: "Называю виды городского транспорта и дорожные объекты.",
        example: "a bus stop, a tram, a metro station, a taxi rank, a crossroads, traffic lights, a roundabout, a car park",
      },
      {
        id: "b1a-city-transport-05",
        text: "Говорю о дорожных проблемах и пробках.",
        example: "a traffic jam, rush hour, an accident, roadworks, to get stuck in traffic, a detour",
      },
      {
        id: "b1a-city-transport-06",
        text: "Покупаю билеты и ориентируюсь в транспорте.",
        example: "a single ticket, a return ticket, a travel card, a fare, a platform, to change trains, to get on or off",
      },
      {
        id: "b1a-city-transport-07",
        text: "Спрашиваю дорогу и объясняю, как пройти или проехать.",
        example: "Excuse me, how can I get to the museum? — Take bus number 5 and get off at the third stop.",
      },
      {
        id: "b1a-city-transport-08",
        text: "Описываю свой обычный маршрут до школы или работы.",
        example: "I usually walk to the metro station, then take the train and change at the city centre.",
      },
      {
        id: "b1a-city-transport-09",
        text: "Пишу короткий текст о транспорте в моём городе (5–6 предложений).",
        example: "My town has a good bus service. The buses are clean and usually on time.",
      },
    ],
  },
  {
    slug: "nature-environment",
    title: "Экология и забота о планете",
    description:
      "Говорим об экологических проблемах и способах их решения; повторяем условные предложения и модальные глаголы.",
    items: [
      {
        id: "b1a-nature-environment-01",
        text: "Использую первое условное для описания последствий действий человека.",
        example: "If we cut down forests, many animals will lose their homes. If you recycle paper, you will save trees.",
      },
      {
        id: "b1a-nature-environment-02",
        text: "Использую модальные глаголы should, must, mustn't и can для правил защиты природы.",
        example: "We should use public transport. We must protect wild animals. You mustn't leave rubbish in the forest.",
      },
      {
        id: "b1a-nature-environment-03",
        text: "Называю экологические проблемы на уровне B1.",
        example: "air and water pollution, deforestation, global warming, endangered species, waste, plastic waste",
      },
      {
        id: "b1a-nature-environment-04",
        text: "Говорю о причинах и последствиях экологических проблем.",
        example: "Factories pollute the air, so people get ill. Because of global warming, the ice is melting.",
      },
      {
        id: "b1a-nature-environment-05",
        text: "Называю способы решения экологических проблем.",
        example: "to recycle, to reuse, to reduce waste, to plant trees, renewable energy, solar power, wind power",
      },
      {
        id: "b1a-nature-environment-06",
        text: "Называю природные зоны и виды ландшафта.",
        example: "a rainforest, a desert, a savannah, a coastline, a glacier, a volcano, an island, a valley",
      },
      {
        id: "b1a-nature-environment-07",
        text: "Называю диких животных и говорю об исчезающих видах.",
        example: "a tiger, an elephant, a panda, a polar bear, a species, to be in danger, to become extinct",
      },
      {
        id: "b1a-nature-environment-08",
        text: "Рассказываю, что я и моя семья делаем для природы (5–6 предложений).",
        example: "We always recycle paper and glass. I try to save water and electricity.",
      },
      {
        id: "b1a-nature-environment-09",
        text: "Пишу короткий призыв или плакат «Защитим планету» (5–6 предложений).",
        example: "Protect our planet! Recycle plastic, save water and plant trees. Together we can make a difference.",
      },
    ],
  },
  {
    slug: "culture-celebrations",
    title: "Традиции, фестивали и искусство",
    description:
      "Говорим о традициях, праздниках, искусстве и культурных событиях; изучаем относительные местоимения.",
    items: [
      {
        id: "b1a-culture-celebrations-01",
        text: "Использую относительные местоимения who, which, that для описания людей и предметов.",
        example: "A writer is a person who writes books. This is a film which tells a true story.",
      },
      {
        id: "b1a-culture-celebrations-02",
        text: "Использую where и whose в относительных придаточных.",
        example: "This is the town where I was born. That's the artist whose paintings I love.",
      },
      {
        id: "b1a-culture-celebrations-03",
        text: "Правильно ставлю предлог в относительном придаточном.",
        example: "This is the festival that we went to last year. The music that I listen to is mostly rock.",
      },
      {
        id: "b1a-culture-celebrations-04",
        text: "Называю праздники и традиции.",
        example: "a public holiday, a national holiday, a tradition, a custom, a celebration, a parade, a firework display",
      },
      {
        id: "b1a-culture-celebrations-05",
        text: "Называю культурные события и места.",
        example: "an exhibition, a performance, a concert hall, a gallery, a theatre festival, a museum of art",
      },
      {
        id: "b1a-culture-celebrations-06",
        text: "Говорю о традициях и обычаях своей семьи.",
        example: "In our family it is a tradition to cook dumplings together on New Year's Eve.",
      },
      {
        id: "b1a-culture-celebrations-07",
        text: "Описываю праздник и то, как его отмечают.",
        example: "The festival is celebrated in spring. People wear traditional clothes and dance in the streets.",
      },
      {
        id: "b1a-culture-celebrations-08",
        text: "Рассказываю о любимом празднике или традиции (6–7 предложений).",
        example: "My favourite holiday is New Year. In my family we always decorate the flat and cook a big dinner.",
      },
      {
        id: "b1a-culture-celebrations-09",
        text: "Пишу короткое приглашение на праздник или культурное событие (5–6 предложений).",
        example: "Dear friends! We are having a party on Saturday. It starts at six o'clock at my place.",
      },
    ],
  },
];

export const B1A_TOTAL_ITEMS = B1A_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getB1AGroup(slug: string): B1AGroup | undefined {
  return B1A_GROUPS.find((group) => group.slug === slug);
}
