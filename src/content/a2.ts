// Уровень A2: чек-лист «что нужно знать и уметь» по 16 темам.
// Продолжение A1: истории в прошлом, Present Perfect, будущее и условия, сравнения,
// описания людей и чувств, покупки и рецепты, технологии, город и деревня, природа.
// id пунктов стабильные (a2-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type A2Item = {
  id: string;
  text: string;
  example?: string;
};

export type A2Group = {
  slug: string;
  title: string;
  description: string;
  items: A2Item[];
};

export const A2_GROUPS: A2Group[] = [
  {
    slug: "story-time",
    title: "Истории о прошлом",
    description:
      "Рассказываем истории: что произошло, что делали в этот момент, и как связать события в единый рассказ.",
    items: [
      {
        id: "a2-story-time-01",
        text: "Строю Past Continuous: was / were + глагол с -ing (утверждение).",
        example: "I was reading at six o'clock. They were playing outside.",
      },
      {
        id: "a2-story-time-02",
        text: "Использую Past Continuous для действия, которое длилось в определённый момент в прошлом.",
        example: "At eight o'clock yesterday I was having breakfast.",
      },
      {
        id: "a2-story-time-03",
        text: "Соединяю действия в прошлом с помощью when и while.",
        example: "I was watching TV when the phone rang. While she was cooking, he was reading.",
      },
      {
        id: "a2-story-time-04",
        text: "Различаю Past Simple (короткое действие) и Past Continuous (длительное действие) в одном предложении.",
        example: "When I saw him, he was walking his dog.",
      },
      {
        id: "a2-story-time-05",
        text: "Строю отрицания в Past Continuous.",
        example: "It wasn't raining at five. They weren't sleeping.",
      },
      {
        id: "a2-story-time-06",
        text: "Задаю вопросы в Past Continuous.",
        example: "Was it raining at five? — No, it wasn't. What were you doing at eight o'clock?",
      },
      {
        id: "a2-story-time-07",
        text: "Образую -ing формы для Past Continuous: удвоение согласной, -e и -ie → -y (run → running, lie → lying).",
        example: "run → running, make → making, lie → lying, write → writing",
      },
      {
        id: "a2-story-time-08",
        text: "Описываю фон истории: погоду, людей и обстановку вокруг.",
        example: "It was a cold evening. The wind was blowing. People were hurrying home.",
      },
      {
        id: "a2-story-time-09",
        text: "Использую слова-связки в рассказе: first, then, after that, suddenly, finally.",
        example: "First we went to the cinema. Then we walked home. Suddenly it started to rain.",
      },
      {
        id: "a2-story-time-10",
        text: "Рассказываю историю из жизни или пересказываю простой сюжет (6–8 предложений).",
        example: "Last Saturday I was walking in the park when I saw a little dog. It was cold and the dog was shivering.",
      },
    ],
  },
  {
    slug: "experiences",
    title: "Опыт и достижения",
    description:
      "Говорим о жизненном опыте и результатах: Present Perfect с ever, never, just, already, yet и been to / gone to.",
    items: [
      {
        id: "a2-experiences-01",
        text: "Строю Present Perfect: have / has + третья форма глагола (past participle).",
        example: "I have visited London. She has finished her homework. We have seen this film.",
      },
      {
        id: "a2-experiences-02",
        text: "Знаю три формы важных глаголов и их past participle.",
        example: "be — was/were — been, go — went — been/gone, see — saw — seen, do — did — done, eat — ate — eaten, write — wrote — written",
      },
      {
        id: "a2-experiences-03",
        text: "Спрашиваю и рассказываю о жизненном опыте с ever и never.",
        example: "Have you ever been to Egypt? — Yes, I have. / No, I've never been there.",
      },
      {
        id: "a2-experiences-04",
        text: "Использую just, already и yet в утверждениях, вопросах и отрицаниях.",
        example: "I've just finished my homework. She has already packed her bag. Have you seen the film yet? — No, not yet.",
      },
      {
        id: "a2-experiences-05",
        text: "Различаю been to и gone to.",
        example: "Tom has been to Italy. — Он уже бывал в Италии (и вернулся). Tom has gone to Italy. — Он уехал в Италию (сейчас он там).",
      },
      {
        id: "a2-experiences-06",
        text: "Строю вопросы и краткие ответы в Present Perfect.",
        example: "Have you ever eaten sushi? — Yes, I have. / No, I haven't. Has he called you?",
      },
      {
        id: "a2-experiences-07",
        text: "Использую Present Perfect, когда важен результат сейчас, и отличаю его от Past Simple.",
        example: "I've lost my key! (ключ потерян сейчас) — I lost my key yesterday. (просто факт в прошлом)",
      },
      {
        id: "a2-experiences-08",
        text: "Рассказываю о своих достижениях и опыте (5–6 предложений).",
        example: "I've visited five cities. I've never tried horse riding. I've just started a new hobby.",
      },
      {
        id: "a2-experiences-09",
        text: "Спрашиваю друга о его опыте и расспрашиваю подробности (Where? When?).",
        example: "— Have you ever been to the sea? — Yes, I have. — When did you go there? — Last summer.",
      },
      {
        id: "a2-experiences-10",
        text: "Пишу короткое сообщение «Мои достижения за год» (5–6 предложений).",
        example: "This year I've learned to swim. I've read three books. I've also made new friends.",
      },
    ],
  },
  {
    slug: "then-and-now",
    title: "Раньше и теперь",
    description:
      "Сравниваем прошлое и настоящее: used to для старых привычек и состояний, воспоминания о детстве.",
    items: [
      {
        id: "a2-then-and-now-01",
        text: "Говорю о привычках в прошлом с used to: утверждение.",
        example: "I used to play with toy cars. She used to live in the country.",
      },
      {
        id: "a2-then-and-now-02",
        text: "Строю отрицания с didn't use to.",
        example: "I didn't use to like vegetables. He didn't use to wear glasses.",
      },
      {
        id: "a2-then-and-now-03",
        text: "Спрашиваю о прошлом с Did you use to…?",
        example: "Did you use to go to the seaside? — Yes, I did. / No, I didn't.",
      },
      {
        id: "a2-then-and-now-04",
        text: "Использую used to для состояний и умений в прошлом.",
        example: "I used to be afraid of the dark. My dad used to have a motorbike.",
      },
      {
        id: "a2-then-and-now-05",
        text: "Сравниваю «раньше» и «теперь» с помощью but now и not any more.",
        example: "I used to play football, but now I play basketball. I used to be shy, but I'm not shy any more.",
      },
      {
        id: "a2-then-and-now-06",
        text: "Говорю, сколько мне было лет, когда что-то происходило.",
        example: "When I was five, I used to live in a village. I was ten when I started swimming.",
      },
      {
        id: "a2-then-and-now-07",
        text: "Называю перемены в родном городе или школе.",
        example: "There used to be a small shop here. Now there is a big supermarket.",
      },
      {
        id: "a2-then-and-now-08",
        text: "Рассказываю о детстве и о том, что изменилось (5–6 предложений).",
        example: "I used to live in a small town. I used to have a cat. Now I live in a big city and I have a dog.",
      },
      {
        id: "a2-then-and-now-09",
        text: "Пишу короткий текст «Раньше я…, а теперь…» (5–6 предложений).",
        example: "I used to hate reading, but now I love books. I used to be very shy, but now I'm more confident.",
      },
    ],
  },
  {
    slug: "future-predictions",
    title: "Предсказания и обещания",
    description:
      "Говорим о будущем: предсказываем, обещаем, предлагаем помощь и принимаем решения с will / won't.",
    items: [
      {
        id: "a2-future-predictions-01",
        text: "Строю Future Simple: will / won't + начальная форма глагола.",
        example: "I will help you. She won't be late. They will arrive at six.",
      },
      {
        id: "a2-future-predictions-02",
        text: "Делаю предсказания о будущем с will / won't.",
        example: "In 2050, cars will fly. I think it will rain tomorrow.",
      },
      {
        id: "a2-future-predictions-03",
        text: "Использую probably, definitely и maybe, когда говорю о будущем.",
        example: "It will probably be cold tomorrow. I'll definitely come. Maybe she'll call later.",
      },
      {
        id: "a2-future-predictions-04",
        text: "Обещаю и предлагаю помощь с I'll…",
        example: "I'll carry your bag. Don't worry, I'll call you.",
      },
      {
        id: "a2-future-predictions-05",
        text: "Принимаю спонтанные решения в момент речи с I'll / I won't.",
        example: "— The phone is ringing! — I'll answer it. — Tea or coffee? — I'll have tea, please.",
      },
      {
        id: "a2-future-predictions-06",
        text: "Строю вопросы о будущем с will и отвечаю на них.",
        example: "Will you come to my party? — Yes, I will. / No, I won't. What will the weather be like tomorrow?",
      },
      {
        id: "a2-future-predictions-07",
        text: "Использую I think… / I don't think… для выражения мнения о будущем.",
        example: "I think robots will do the housework. I don't think he'll win.",
      },
      {
        id: "a2-future-predictions-08",
        text: "Различаю will и be going to: решение сейчас и план заранее.",
        example: "The phone is ringing! I'll answer it. — Look at the clouds! It's going to rain.",
      },
      {
        id: "a2-future-predictions-09",
        text: "Пишу короткий прогноз «Жизнь через 20 лет» (5–6 предложений).",
        example: "I think people will live longer. Schools will be online. Robots will help us at home.",
      },
    ],
  },
  {
    slug: "if-conditions",
    title: "Условия: if…",
    description:
      "Говорим о последствиях и условиях: if + Present Simple, … will …; предупреждаем, обещаем и советуем.",
    items: [
      {
        id: "a2-if-conditions-01",
        text: "Строю нулевое условное: if + Present Simple, Present Simple — о том, что верно всегда.",
        example: "If you heat ice, it melts. If it rains, we stay at home.",
      },
      {
        id: "a2-if-conditions-02",
        text: "Строю первое условное: if + Present Simple, will + глагол.",
        example: "If it rains, I will take an umbrella. If you study, you will pass the test.",
      },
      {
        id: "a2-if-conditions-03",
        text: "Правильно ставлю запятую: if-часть в начале предложения.",
        example: "If I see him, I will tell him. / I will tell him if I see him.",
      },
      {
        id: "a2-if-conditions-04",
        text: "Строю отрицания и вопросы с if.",
        example: "If you don't hurry, you will miss the bus. Will you come if I invite you?",
      },
      {
        id: "a2-if-conditions-05",
        text: "Помню, что после if в условии не используем will.",
        example: "If it rains tomorrow, … (не If it will rain tomorrow)",
      },
      {
        id: "a2-if-conditions-06",
        text: "Использую if и when для будущих ситуаций.",
        example: "I'll call you when I arrive. If I have time, I'll help you.",
      },
      {
        id: "a2-if-conditions-07",
        text: "Даю обещания и предупреждения с if.",
        example: "If you are late, I will go without you. If you help me, I will help you.",
      },
      {
        id: "a2-if-conditions-08",
        text: "Рассказываю о своих планах на выходные с if.",
        example: "If the weather is good, I will ride my bike. If it's rainy, I will stay at home.",
      },
      {
        id: "a2-if-conditions-09",
        text: "Пишу короткий список «Если…, то…» о школе и доме (5 предложений).",
        example: "If I finish my homework early, I will watch a film. If I go to bed late, I will be tired.",
      },
    ],
  },
  {
    slug: "rules-advice",
    title: "Правила и советы",
    description:
      "Говорим о правилах и обязанностях, запрещаем и советуем: must, have to, mustn't, should.",
    items: [
      {
        id: "a2-rules-advice-01",
        text: "Различаю must и have to: личное решение и обязанность по правилам.",
        example: "I must call my mum. — Мне нужно позвонить маме. I have to wear a uniform. — По правилам школы.",
      },
      {
        id: "a2-rules-advice-02",
        text: "Различаю mustn't (строгий запрет) и don't have to (не обязательно).",
        example: "You mustn't park here. — Парковаться запрещено. You don't have to come early. — Тебе не обязательно приходить рано.",
      },
      {
        id: "a2-rules-advice-03",
        text: "Строю вопросы и краткие ответы с have to.",
        example: "Do you have to wear a uniform? — Yes, I do. / No, I don't. Does she have to get up early?",
      },
      {
        id: "a2-rules-advice-04",
        text: "Строю отрицания с have to / has to.",
        example: "I don't have to get up early on Sunday. He doesn't have to help me.",
      },
      {
        id: "a2-rules-advice-05",
        text: "Даю советы с should / shouldn't в конкретных ситуациях (учёба, друзья, покупки).",
        example: "You should talk to your teacher. You shouldn't buy it if it's too expensive.",
      },
      {
        id: "a2-rules-advice-06",
        text: "Спрашиваю совета: What should I do? / Should I…? — и отвечаю.",
        example: "What should I do? — You should ask your parents. Should I buy this game? — I don't think so.",
      },
      {
        id: "a2-rules-advice-07",
        text: "Говорю о правилах в школе, дома и на улице с must / mustn't / can't.",
        example: "At school we must be on time. You can't park here. We mustn't run in the corridor.",
      },
      {
        id: "a2-rules-advice-08",
        text: "Пишу короткие правила для класса, лагеря или дома (5–6 предложений).",
        example: "You must listen to the teacher. Don't be late. You should bring a notebook.",
      },
      {
        id: "a2-rules-advice-09",
        text: "Веду диалог: прошу разрешения и объясняю правило.",
        example: "— Can I go home early? — No, you can't. You have to finish your project. — OK, I understand.",
      },
    ],
  },
  {
    slug: "compare-things",
    title: "Сравниваем: -er и more",
    description:
      "Сравниваем людей, предметы и города: сравнительная степень прилагательных, than, as…as.",
    items: [
      {
        id: "a2-compare-things-01",
        text: "Образую сравнительную степень коротких прилагательных с -er.",
        example: "fast → faster, tall → taller, small → smaller, cheap → cheaper",
      },
      {
        id: "a2-compare-things-02",
        text: "Образую сравнительную степень длинных прилагательных с more.",
        example: "expensive → more expensive, interesting → more interesting, beautiful → more beautiful",
      },
      {
        id: "a2-compare-things-03",
        text: "Знаю исключения: good → better, bad → worse, far → farther / further.",
        example: "This film is better than that one. The weather is worse today.",
      },
      {
        id: "a2-compare-things-04",
        text: "Правильно пишу прилагательные с -er: удвоение согласной, -y → -i.",
        example: "big → bigger, hot → hotter, easy → easier, happy → happier",
      },
      {
        id: "a2-compare-things-05",
        text: "Сравниваю людей и вещи с than.",
        example: "My brother is taller than me. This bag is more expensive than that one.",
      },
      {
        id: "a2-compare-things-06",
        text: "Усиливаю сравнение с a bit и much.",
        example: "This test is a bit easier. London is much bigger than my city.",
      },
      {
        id: "a2-compare-things-07",
        text: "Сравниваю с as…as и not as…as.",
        example: "My room is as big as yours. This book isn't as interesting as the film.",
      },
      {
        id: "a2-compare-things-08",
        text: "Сравниваю города, виды транспорта и хобби (5–6 предложений).",
        example: "The metro is faster than the bus. Summer is hotter than spring.",
      },
      {
        id: "a2-compare-things-09",
        text: "Пишу сравнение двух вещей или людей (5–6 предложений).",
        example: "A bike is cheaper than a car, but a bike is slower. A car is more comfortable in winter.",
      },
    ],
  },
  {
    slug: "superlatives",
    title: "Самое-самое",
    description:
      "Говорим о превосходной степени: самый высокий, самый интересный, лучший и худший.",
    items: [
      {
        id: "a2-superlatives-01",
        text: "Образую превосходную степень коротких прилагательных с the …-est.",
        example: "tall → the tallest, cheap → the cheapest, big → the biggest",
      },
      {
        id: "a2-superlatives-02",
        text: "Образую превосходную степень длинных прилагательных с the most.",
        example: "interesting → the most interesting, expensive → the most expensive",
      },
      {
        id: "a2-superlatives-03",
        text: "Знаю исключения: good → the best, bad → the worst, far → the farthest.",
        example: "This is the best film of the year. It's the worst day of my life!",
      },
      {
        id: "a2-superlatives-04",
        text: "Использую превосходную степень с in и of.",
        example: "Mount Everest is the highest mountain in the world. She is the tallest girl in our class.",
      },
      {
        id: "a2-superlatives-05",
        text: "Говорю «один из самых…» с one of the…",
        example: "It's one of the most beautiful cities in Europe. He is one of my best friends.",
      },
      {
        id: "a2-superlatives-06",
        text: "Задаю вопросы о самых-самых вещах и отвечаю на них.",
        example: "What's the longest river in Russia? — The Lena. Who is the best singer in your class?",
      },
      {
        id: "a2-superlatives-07",
        text: "Сравниваю места, книги, фильмы и виды спорта (5–6 предложений).",
        example: "Football is the most popular sport in my country. It's more exciting than chess.",
      },
      {
        id: "a2-superlatives-08",
        text: "Описываю место, которое стоит посетить (4–5 предложений).",
        example: "The park is the biggest place in our town. It's the best place for a walk.",
      },
      {
        id: "a2-superlatives-09",
        text: "Пишу короткий текст «Мой любимый город / вид спорта / фильм» с превосходной степенью.",
        example: "Basketball is the most exciting game for me. It's faster than football.",
      },
    ],
  },
  {
    slug: "adverbs-manner",
    title: "Как мы это делаем",
    description:
      "Говорим, как именно совершается действие: quickly, slowly, well, badly; прилагательные и наречия.",
    items: [
      {
        id: "a2-adverbs-manner-01",
        text: "Образую наречия образа действия от прилагательных с -ly.",
        example: "quick → quickly, slow → slowly, quiet → quietly, careful → carefully",
      },
      {
        id: "a2-adverbs-manner-02",
        text: "Знаю особые формы: good → well, fast → fast, hard → hard, late → late.",
        example: "He is a good player. He plays well. She drives fast.",
      },
      {
        id: "a2-adverbs-manner-03",
        text: "Использую наречия образа действия после глагола.",
        example: "She sings beautifully. They work hard. I speak English slowly.",
      },
      {
        id: "a2-adverbs-manner-04",
        text: "Различаю прилагательное и наречие в предложении.",
        example: "She is a careful driver. She drives carefully.",
      },
      {
        id: "a2-adverbs-manner-05",
        text: "Строю вопросы How…? и отвечаю на них.",
        example: "How did you do it? — Slowly. How well does he play chess? — Very well.",
      },
      {
        id: "a2-adverbs-manner-06",
        text: "Правильно пишу наречия: -y → -ily, -ble → -bly.",
        example: "easy → easily, happy → happily, terrible → terribly, possible → possibly",
      },
      {
        id: "a2-adverbs-manner-07",
        text: "Описываю действия человека на картинке или в жизни (5–6 предложений).",
        example: "My brother plays football well. He runs fast and works hard.",
      },
      {
        id: "a2-adverbs-manner-08",
        text: "Сравниваю действия с наречиями: faster, more slowly, better.",
        example: "He runs faster than me. She speaks English more slowly than her sister.",
      },
      {
        id: "a2-adverbs-manner-09",
        text: "Пишу короткое описание любимого занятия или спортсмена (4–5 предложений).",
        example: "My friend dances beautifully. He trains every day and works hard.",
      },
    ],
  },
  {
    slug: "feelings-people",
    title: "Чувства и настроение",
    description:
      "Говорим об эмоциях, настроении и реакциях: excited, worried, proud, afraid, look / feel + прилагательное, прилагательные на -ed и -ing.",
    items: [
      {
        id: "a2-feelings-people-01",
        text: "Называю чувства и эмоции: excited, worried, nervous, bored, surprised, scared и другие.",
        example: "I'm excited about the trip. She looks worried. He feels bored.",
      },
      {
        id: "a2-feelings-people-02",
        text: "Использую look, feel и seem + прилагательное.",
        example: "You look tired. I feel happy today. She seems nervous.",
      },
      {
        id: "a2-feelings-people-03",
        text: "Говорю, что меня радует, беспокоит или пугает (about / of).",
        example: "I'm worried about the test. I'm afraid of dogs. He is excited about the holidays.",
      },
      {
        id: "a2-feelings-people-04",
        text: "Различаю прилагательные на -ed и -ing о чувствах: bored / boring, excited / exciting, surprised / surprising.",
        example: "I'm bored because the film is boring. She is excited about the trip — the trip is exciting.",
      },
      {
        id: "a2-feelings-people-05",
        text: "Использую quite, very и really для усиления.",
        example: "It's quite cold. She is very kind. I'm really tired.",
      },
      {
        id: "a2-feelings-people-06",
        text: "Рассказываю, как я себя чувствую в разных ситуациях.",
        example: "I feel nervous before exams. I feel proud when I win.",
      },
      {
        id: "a2-feelings-people-07",
        text: "Спрашиваю о чувствах и настроении и отвечаю.",
        example: "How do you feel? — I'm excited. What's wrong? — I'm worried about my cat.",
      },
      {
        id: "a2-feelings-people-08",
        text: "Описываю человека: характер, настроение, поведение (5–6 предложений).",
        example: "My friend is usually cheerful and talkative, but today he looks sad.",
      },
      {
        id: "a2-feelings-people-09",
        text: "Пишу короткое сообщение о своём настроении или о друге (4–5 предложений).",
        example: "Today I feel happy and relaxed. The weekend is coming and I'm excited about it.",
      },
    ],
  },
  {
    slug: "shopping-online",
    title: "Онлайн-покупки и количество",
    description:
      "Покупаем онлайн и говорим о количестве: a few / a little, too much / too many, enough, заказ, доставка и отзывы.",
    items: [
      {
        id: "a2-shopping-online-01",
        text: "Использую исчисляемые и неисчисляемые существительные с a few / a little.",
        example: "I've got a few apples. There is a little milk in the fridge.",
      },
      {
        id: "a2-shopping-online-02",
        text: "Различаю too much (с неисчисляемыми) и too many (с исчисляемыми).",
        example: "I drink too much coffee. There are too many people in the bus.",
      },
      {
        id: "a2-shopping-online-03",
        text: "Использую enough и not enough.",
        example: "I don't have enough money. This coat is big enough.",
      },
      {
        id: "a2-shopping-online-04",
        text: "Называю слова для онлайн-покупок.",
        example: "a website, an online shop, a delivery, an order, a credit card, a discount, a review",
      },
      {
        id: "a2-shopping-online-05",
        text: "Заказываю товар онлайн и говорю о доставке.",
        example: "I'd like to order this T-shirt. They deliver the order in three days.",
      },
      {
        id: "a2-shopping-online-06",
        text: "Говорю о количестве и упаковках продуктов.",
        example: "a packet of biscuits, a carton of juice, a tin of soup, a bag of flour, a box of chocolates",
      },
      {
        id: "a2-shopping-online-07",
        text: "Говорю, где я покупаю вещи: в магазине или онлайн.",
        example: "I usually buy books online. I buy bread at the bakery.",
      },
      {
        id: "a2-shopping-online-08",
        text: "Разыгрываю диалог в магазине или при возврате товара.",
        example: "— Can I help you? — Yes, I'd like to return this shirt. It's too small.",
      },
      {
        id: "a2-shopping-online-09",
        text: "Пишу короткий отзыв о покупке (4–5 предложений).",
        example: "I ordered a new backpack online. It arrived in two days. The bag is nice and not expensive.",
      },
    ],
  },
  {
    slug: "food-recipes",
    title: "Кухня и рецепты",
    description:
      "Готовим по рецепту и говорим о блюдах: повелительное наклонение, глаголы cook / boil / fry / bake, вкусы и посуда.",
    items: [
      {
        id: "a2-food-recipes-01",
        text: "Называю кухонные глаголы: cook, boil, fry, bake, cut, mix, add.",
        example: "Boil the eggs. Fry the potatoes. Bake a cake. Add some salt.",
      },
      {
        id: "a2-food-recipes-02",
        text: "Понимаю и пишу рецепт с глаголами в повелительном наклонении.",
        example: "Wash the tomatoes. Cut them into small pieces. Mix with salt and oil.",
      },
      {
        id: "a2-food-recipes-03",
        text: "Называю посуду и кухонные приборы.",
        example: "a pan, a pot, a frying pan, a kettle, a spoon, a knife",
      },
      {
        id: "a2-food-recipes-04",
        text: "Говорю о вкусах: sweet, salty, spicy, sour, tasty, delicious.",
        example: "The soup is too salty. This cake is very sweet. I like spicy food.",
      },
      {
        id: "a2-food-recipes-05",
        text: "Правильно использую устойчивые сочетания с make и do в теме еды.",
        example: "make a cake, make a sandwich, make breakfast; do the cooking",
      },
      {
        id: "a2-food-recipes-06",
        text: "Использую порядковые слова в рецепте: first, then, next, finally.",
        example: "First boil the water. Then add the pasta. Finally, mix it with cheese.",
      },
      {
        id: "a2-food-recipes-07",
        text: "Заказываю продукты и говорю, сколько нужно.",
        example: "Can I have two kilos of sugar? I need a carton of milk and a bunch of bananas.",
      },
      {
        id: "a2-food-recipes-08",
        text: "Рассказываю, как приготовить моё любимое блюдо (5–6 предложений).",
        example: "First, wash the potatoes. Then cut them and fry them. Add salt. Finally, serve with salad.",
      },
      {
        id: "a2-food-recipes-09",
        text: "Пишу рецепт любимого блюда (5–6 предложений).",
        example: "My favourite salad. You need two tomatoes, a cucumber and some oil. Cut the vegetables and mix them.",
      },
    ],
  },
  {
    slug: "technology",
    title: "Технологии в жизни",
    description:
      "Говорим о гаджетах, интернете и связи: устройства, действия в сети, вежливые просьбы Could you…?, правила безопасности.",
    items: [
      {
        id: "a2-technology-01",
        text: "Называю устройства и гаджеты.",
        example: "a smartphone, a laptop, a tablet, a smartwatch, headphones, a charger",
      },
      {
        id: "a2-technology-02",
        text: "Называю действия в интернете: search, download, upload, text, call, click.",
        example: "I search for information on the internet. She texts her friends every day.",
      },
      {
        id: "a2-technology-03",
        text: "Использую слова для онлайн-жизни: a password, a message, a video, an app, a website.",
        example: "Don't tell anyone your password. This app is free.",
      },
      {
        id: "a2-technology-04",
        text: "Прошу и вежливо предлагаю что-то с Could you…? / Can you…?",
        example: "Could you send me the link? Can you help me with my phone?",
      },
      {
        id: "a2-technology-05",
        text: "Спрашиваю, как часто и сколько времени мы пользуемся технологиями.",
        example: "How often do you use the internet? How long do you spend online?",
      },
      {
        id: "a2-technology-06",
        text: "Говорю о правилах безопасного интернета с should / mustn't.",
        example: "You shouldn't share your password. You mustn't send photos to strangers.",
      },
      {
        id: "a2-technology-07",
        text: "Описываю любимое устройство и объясняю, зачем оно нужно (5–6 предложений).",
        example: "I have got a tablet. I use it for lessons and games.",
      },
      {
        id: "a2-technology-08",
        text: "Говорю о плюсах и минусах технологий.",
        example: "The internet is useful, but it can be dangerous.",
      },
      {
        id: "a2-technology-09",
        text: "Пишу короткое сообщение о том, как я использую телефон или компьютер (4–5 предложений).",
        example: "I use my phone every day. I text my friends and listen to music.",
      },
    ],
  },
  {
    slug: "city-country",
    title: "Жизнь в городе и деревне",
    description:
      "Сравниваем жизнь в городе и деревне, говорим о местах и природе, используем some-, any-, no-, every- местоимения.",
    items: [
      {
        id: "a2-city-country-01",
        text: "Называю места и объекты в городе и деревне.",
        example: "a village, a farm, a field, a forest, a lake, a factory, a block of flats, traffic",
      },
      {
        id: "a2-city-country-02",
        text: "Использую some-, any-, no- местоимения: someone, anything, nowhere.",
        example: "There is someone at the door. I can't see anything. We went nowhere yesterday.",
      },
      {
        id: "a2-city-country-03",
        text: "Использую every- местоимения: everyone, everything, everywhere.",
        example: "Everyone knows him. Everything is ready. There is water everywhere.",
      },
      {
        id: "a2-city-country-04",
        text: "Называю плюсы и минусы жизни в городе и деревне.",
        example: "The city is noisy but exciting. The village is quiet and peaceful.",
      },
      {
        id: "a2-city-country-05",
        text: "Сравниваю город и деревню (повторение сравнительной степени).",
        example: "The village is quieter than the city. The city is more crowded than the village.",
      },
      {
        id: "a2-city-country-06",
        text: "Описываю, что находится в моём районе (there is / there are).",
        example: "There are two parks and a library near my house.",
      },
      {
        id: "a2-city-country-07",
        text: "Говорю, где мне нравится жить и почему.",
        example: "I like living in the city because there is a lot to do.",
      },
      {
        id: "a2-city-country-08",
        text: "Рассказываю о своём городе или деревне (5–6 предложений).",
        example: "I live in a small town. It's quiet and green. There is a river near the town.",
      },
      {
        id: "a2-city-country-09",
        text: "Пишу короткий текст «Город или деревня» (5–6 предложений).",
        example: "I prefer the city because there are more opportunities. But I like visiting my grandparents in the village.",
      },
    ],
  },
  {
    slug: "entertainment",
    title: "Кино, музыка, книги",
    description:
      "Обсуждаем фильмы, книги и музыку: жанры, сюжет, мнение, согласие и рекомендации.",
    items: [
      {
        id: "a2-entertainment-01",
        text: "Называю жанры фильмов, книг и музыки.",
        example: "a comedy, a thriller, science fiction, fantasy, a cartoon, rock, pop, classical music",
      },
      {
        id: "a2-entertainment-02",
        text: "Говорю, о чём фильм или книга: It's about…",
        example: "It's a comedy about a big family. The book is about friendship.",
      },
      {
        id: "a2-entertainment-03",
        text: "Описываю сюжет: главные герои, место действия, конец.",
        example: "The main character is a brave girl. The story takes place in London.",
      },
      {
        id: "a2-entertainment-04",
        text: "Выражаю мнение: I think…, In my opinion…, I like it because…",
        example: "I think this film is great. In my opinion, the book is better.",
      },
      {
        id: "a2-entertainment-05",
        text: "Соглашаюсь и не соглашаюсь: I agree. / I don't agree.",
        example: "— The film is boring. — I agree. / I don't agree. It's exciting!",
      },
      {
        id: "a2-entertainment-06",
        text: "Рекомендую фильм или книгу и объясняю почему.",
        example: "You should watch this cartoon. It's funny and touching.",
      },
      {
        id: "a2-entertainment-07",
        text: "Спрашиваю о предпочтениях и отвечаю.",
        example: "What kind of films do you like? — I like comedies and adventures. Who is your favourite actor?",
      },
      {
        id: "a2-entertainment-08",
        text: "Рассказываю о любимом фильме, книге или песне (5–6 предложений).",
        example: "My favourite book is Harry Potter. It's a fantasy story about a young wizard.",
      },
      {
        id: "a2-entertainment-09",
        text: "Пишу короткую рецензию на фильм или книгу (5–6 предложений).",
        example: "Last week I watched a great cartoon. It's about a robot who finds a friend. I recommend it to everyone.",
      },
    ],
  },
  {
    slug: "world-nature",
    title: "Природа и окружающий мир",
    description:
      "Говорим о животных, природе и экологии: что мы должны делать, чтобы помочь планете.",
    items: [
      {
        id: "a2-world-nature-01",
        text: "Называю диких животных и места их обитания.",
        example: "a bear, a wolf, a fox, a hare, a deer, an eagle, a dolphin, a whale",
      },
      {
        id: "a2-world-nature-02",
        text: "Называю природные объекты и явления.",
        example: "a mountain, a hill, a valley, a waterfall, a desert, an island, an ocean",
      },
      {
        id: "a2-world-nature-03",
        text: "Называю проблемы экологии.",
        example: "pollution, rubbish, plastic, a forest fire, climate change, global warming",
      },
      {
        id: "a2-world-nature-04",
        text: "Говорю, что мы должны и не должны делать для планеты (should / must / mustn't).",
        example: "We should recycle plastic. We mustn't throw rubbish into the river.",
      },
      {
        id: "a2-world-nature-05",
        text: "Использую if-условные на тему природы.",
        example: "If we cut down forests, animals will lose their homes.",
      },
      {
        id: "a2-world-nature-06",
        text: "Говорю, где живут животные, и чем они питаются.",
        example: "Bears live in forests. They eat fish and berries.",
      },
      {
        id: "a2-world-nature-07",
        text: "Описываю природу и погоду родного края в разное время года.",
        example: "There are a lot of forests and a big river near my town. In winter it's cold and snowy, and in summer it's warm and sunny.",
      },
      {
        id: "a2-world-nature-08",
        text: "Рассказываю, как я помогаю природе (4–5 предложений).",
        example: "I always put rubbish in the bin. My family recycles paper and plastic.",
      },
      {
        id: "a2-world-nature-09",
        text: "Пишу короткий плакат или призыв «Защитим природу» (4–5 предложений).",
        example: "Save water! Turn off the lights. Don't litter in the park. Protect wild animals!",
      },
    ],
  },
];

export const A2_TOTAL_ITEMS = A2_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getA2Group(slug: string): A2Group | undefined {
  return A2_GROUPS.find((group) => group.slug === slug);
}
