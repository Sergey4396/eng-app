// Уровень A1: чек-лист «что нужно знать и уметь» по 16 темам.
// Продолжение A0: бытовые ситуации, настоящее, прошедшее и будущее время, ~500 новых слов.
// id пунктов стабильные (a1-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type A1Item = {
  id: string;
  text: string;
  example?: string;
};

export type A1Group = {
  slug: string;
  title: string;
  description: string;
  items: A1Item[];
};

export const A1_GROUPS: A1Group[] = [
  {
    slug: "about-me",
    title: "Обо мне",
    description:
      "Личные данные, характер, умения и увлечения: рассказываем о себе 5–7 предложениями и поддерживаем разговор.",
    items: [
      {
        id: "a1-about-me-01",
        text: "Рассказываю о себе: имя, возраст, город, национальность.",
        example: "My name is Anna. I'm twelve. I'm from Russia. I live in Moscow.",
      },
      {
        id: "a1-about-me-02",
        text: "Правильно использую am / is / are в рассказе о себе и других.",
        example: "I am a student. He is my friend. We are from Russia.",
      },
      {
        id: "a1-about-me-03",
        text: "Говорю, что у меня есть и чего нет, с помощью have got / has got.",
        example: "I have got a bike. I haven't got a pet. She has got a cat.",
      },
      {
        id: "a1-about-me-04",
        text: "Спрашиваю и отвечаю про умения с can / can't.",
        example: "Can you swim? — Yes, I can. / No, I can't.",
      },
      {
        id: "a1-about-me-05",
        text: "Называю профессии и говорю, где работают люди.",
        example: "My mum is a doctor. She works in a hospital.",
      },
      {
        id: "a1-about-me-06",
        text: "Описываю характер и увлечения простыми прилагательными.",
        example: "I'm friendly and funny. I like sport and music.",
      },
      {
        id: "a1-about-me-07",
        text: "Говорю о любимых вещах: like / love / hate + существительное или -ing.",
        example: "I like pizza. I love reading. I hate getting up early.",
      },
      {
        id: "a1-about-me-08",
        text: "Задаю общие вопросы о собеседнике и отвечаю на них.",
        example: "What's your name? How old are you? Where are you from? What's your favourite colour?",
      },
      {
        id: "a1-about-me-09",
        text: "Пишу короткий рассказ о себе (5–7 предложений) без ошибок.",
        example: "My name is Tom. I'm eleven. I'm from London. I've got a sister. I like football.",
      },
      {
        id: "a1-about-me-10",
        text: "Веду небольшой диалог-знакомство: спрашиваю и отвечаю по очереди.",
        example: "— Hi! I'm Kate. — Nice to meet you, Kate. I'm Leo.",
      },
    ],
  },
  {
    slug: "family-friends",
    title: "Внешность и характер близких",
    description:
      "Члены семьи, внешность и характер близких: рассказываем о семье и друзьях и расспрашиваем о них.",
    items: [
      {
        id: "a1-family-friends-01",
        text: "Называю членов семьи и говорю, кто кому кем приходится.",
        example: "My mum's sister is my aunt. My dad's brother is my uncle.",
      },
      {
        id: "a1-family-friends-02",
        text: "Использую притяжательные 's и притяжательные местоимения.",
        example: "This is my sister's room. Her name is Lena. Our parents are at work.",
      },
      {
        id: "a1-family-friends-03",
        text: "Описываю внешность человека: рост, волосы, глаза, возраст.",
        example: "He is tall and slim. She has got long dark hair and brown eyes.",
      },
      {
        id: "a1-family-friends-04",
        text: "Описываю характер: говорю, какой человек по характеру.",
        example: "My friend is kind and funny, but sometimes he is lazy.",
      },
      {
        id: "a1-family-friends-05",
        text: "Использую объектные местоимения me, you, him, her, us, them.",
        example: "I love my grandparents. I often visit them. Come with me!",
      },
      {
        id: "a1-family-friends-06",
        text: "Говорю, есть ли у меня братья и сёстры, и сколько кому лет.",
        example: "I've got a younger brother. He is five years old.",
      },
      {
        id: "a1-family-friends-07",
        text: "Задаю вопросы о семье и друзьях с who, how old, what.",
        example: "Who is this man? How old is your sister? What is her name?",
      },
      {
        id: "a1-family-friends-08",
        text: "Рассказываю о лучшем друге или подруге: 5–6 предложений о нём или о ней.",
        example: "My best friend is Max. He is twelve. He is tall and funny. We play football together.",
      },
      {
        id: "a1-family-friends-09",
        text: "Пишу короткое сообщение о своей семье или друге (5–6 предложений).",
        example: "This is my family. We are four. My mum is a teacher. She is kind. I love my family.",
      },
    ],
  },
  {
    slug: "clothes-things",
    title: "Вещи и одежда",
    description:
      "Одежда, предметы и любимые вещи: говорим, чьи они, какого цвета, размера и из чего сделаны.",
    items: [
      {
        id: "a1-clothes-things-01",
        text: "Называю основную одежду и обувь по-английски.",
        example: "a T-shirt, jeans, a dress, a skirt, shoes, a jacket, a coat, socks",
      },
      {
        id: "a1-clothes-things-02",
        text: "Говорю, какого цвета вещь, и ставлю прилагательное перед существительным.",
        example: "a blue jumper, black shoes, a long red dress",
      },
      {
        id: "a1-clothes-things-03",
        text: "Использую this / that / these / those, когда показываю на вещи.",
        example: "This is my pen. Those are your shoes. These jeans are new.",
      },
      {
        id: "a1-clothes-things-04",
        text: "Говорю, что у меня есть и что на мне надето (have got / wear).",
        example: "I've got a green cap. Today I'm wearing jeans and a white T-shirt.",
      },
      {
        id: "a1-clothes-things-05",
        text: "Употребляю притяжательные местоимения mine, yours, his, hers.",
        example: "This ball is mine. That bag is hers. Is this cap yours?",
      },
      {
        id: "a1-clothes-things-06",
        text: "Описываю, из чего сделана вещь, и называю материалы.",
        example: "a wooden table, a metal key, a plastic bottle, a cotton T-shirt",
      },
      {
        id: "a1-clothes-things-07",
        text: "Называю размеры и говорю, подходит ли вещь.",
        example: "What size is it? — Size M. It's too big. It's too small. It fits!",
      },
      {
        id: "a1-clothes-things-08",
        text: "Рассказываю о любимой вещи: цвет, размер, из чего она и откуда.",
        example: "This is my favourite hoodie. It's black and it's big. I wear it every day.",
      },
      {
        id: "a1-clothes-things-09",
        text: "Пишу короткое описание своей одежды на сегодня (4–5 предложений).",
        example: "Today I am wearing blue jeans, a grey T-shirt and white trainers.",
      },
    ],
  },
  {
    slug: "my-day",
    title: "Мой день",
    description:
      "Распорядок дня, время и Present Simple: рассказываем, что делаем обычно, и спрашиваем о чужом дне.",
    items: [
      {
        id: "a1-my-day-01",
        text: "Называю время: o'clock, half past, quarter past, quarter to.",
        example: "It's seven o'clock. It's half past eight. It's quarter to nine.",
      },
      {
        id: "a1-my-day-02",
        text: "Называю ежедневные действия и глаголы распорядка дня.",
        example: "get up, have breakfast, go to school, do homework, go to bed",
      },
      {
        id: "a1-my-day-03",
        text: "Использую Present Simple с he / she / it (окончание -s / -es).",
        example: "He gets up at seven. She watches TV. It starts at nine.",
      },
      {
        id: "a1-my-day-04",
        text: "Строю отрицания и вопросы в Present Simple с do / does.",
        example: "I don't go to school on Sunday. Does she like tea? — Yes, she does.",
      },
      {
        id: "a1-my-day-05",
        text: "Использую наречия частотности always, usually, often, sometimes, never.",
        example: "I usually get up at seven. He never eats fish.",
      },
      {
        id: "a1-my-day-06",
        text: "Правильно ставлю предлоги времени at, in, on.",
        example: "at seven o'clock, in the morning, on Monday, at night",
      },
      {
        id: "a1-my-day-07",
        text: "Правильно ставлю наречия частотности в предложении (перед глаголом, после be).",
        example: "She is always late. I often play football.",
      },
      {
        id: "a1-my-day-08",
        text: "Рассказываю о своём распорядке дня (6–7 предложений).",
        example: "I get up at seven. I have breakfast and go to school. In the evening I do my homework.",
      },
      {
        id: "a1-my-day-09",
        text: "Спрашиваю о распорядке дня друга: What time…? When…?",
        example: "What time do you get up? When do you do your homework?",
      },
      {
        id: "a1-my-day-10",
        text: "Пишу короткий текст «Мой день» (5–6 предложений) с наречиями частотности.",
        example: "I usually get up at seven. I never watch TV in the morning. I often read before bed.",
      },
    ],
  },
  {
    slug: "my-home",
    title: "Мой дом",
    description:
      "Комнаты, мебель и предметы в доме: описываем квартиру и комнату и говорим, где что находится.",
    items: [
      {
        id: "a1-my-home-01",
        text: "Называю комнаты в доме и предметы мебели.",
        example: "a living room, a bedroom, a kitchen, a bathroom; a sofa, a bed, a wardrobe, a desk",
      },
      {
        id: "a1-my-home-02",
        text: "Использую there is / there are для описания комнаты.",
        example: "There is a sofa in the living room. There are two chairs in the kitchen.",
      },
      {
        id: "a1-my-home-03",
        text: "Строю вопросы и отрицания с there is / there are.",
        example: "Is there a lamp on the desk? — Yes, there is. There isn't a TV in my room.",
      },
      {
        id: "a1-my-home-04",
        text: "Правильно использую предлоги места in, on, under, behind, next to, between, in front of.",
        example: "The cat is under the table. The picture is on the wall.",
      },
      {
        id: "a1-my-home-05",
        text: "Употребляю some / any с исчисляемыми и неисчисляемыми существительными.",
        example: "There are some books on the shelf. Is there any milk? — No, there isn't any.",
      },
      {
        id: "a1-my-home-06",
        text: "Описываю свою комнату: мебель, вещи, расположение.",
        example: "My room is small but cosy. There is a bed, a desk and a wardrobe in it.",
      },
      {
        id: "a1-my-home-07",
        text: "Говорю, что находится рядом с домом и в каком районе я живу.",
        example: "I live in a flat in the centre of the city. There is a park near my house.",
      },
      {
        id: "a1-my-home-08",
        text: "Задаю вопросы о доме собеседника и отвечаю на них.",
        example: "Do you live in a house or a flat? How many rooms are there?",
      },
      {
        id: "a1-my-home-09",
        text: "Пишу описание своей комнаты (5–6 предложений).",
        example: "My room is small and bright. There is a bed under the window and a desk next to it.",
      },
    ],
  },
  {
    slug: "food-drinks",
    title: "Кафе, меню и любимые блюда",
    description:
      "Продукты, блюда и заказ еды: говорим о любимой еде, составляем меню и заказываем в кафе.",
    items: [
      {
        id: "a1-food-drinks-01",
        text: "Называю основные продукты, блюда и напитки.",
        example: "bread, cheese, eggs, meat, rice, soup, salad, juice, tea, coffee",
      },
      {
        id: "a1-food-drinks-02",
        text: "Различаю исчисляемые и неисчисляемые существительные.",
        example: "an apple — two apples; milk, water, bread, rice (неисчисляемые)",
      },
      {
        id: "a1-food-drinks-03",
        text: "Использую some / any и much / many / a lot of.",
        example: "There is some cheese. How many eggs? How much sugar? I drink a lot of water.",
      },
      {
        id: "a1-food-drinks-04",
        text: "Говорю о вкусах: like / love / hate + существительное или -ing.",
        example: "I love pasta. She hates soup. They don't like coffee.",
      },
      {
        id: "a1-food-drinks-05",
        text: "Заказываю еду и напитки в кафе вежливыми фразами.",
        example: "Can I have a burger and a glass of juice, please? I'd like a salad, please.",
      },
      {
        id: "a1-food-drinks-06",
        text: "Спрашиваю о цене и считаю стоимость заказа.",
        example: "How much is it? — It's four pounds fifty. How much are the sandwiches?",
      },
      {
        id: "a1-food-drinks-07",
        text: "Составляю простое меню: завтрак, обед и ужин.",
        example: "Breakfast: porridge and tea. Lunch: soup and bread. Dinner: chicken and rice.",
      },
      {
        id: "a1-food-drinks-08",
        text: "Говорю о предпочтениях в еде и спрашиваю о вкусах друга.",
        example: "Do you like fish? — Yes, I do. / No, I don't. What's your favourite food?",
      },
      {
        id: "a1-food-drinks-09",
        text: "Разыгрываю диалог в кафе: заказ, вопрос о цене, спасибо.",
        example: "— What would you like? — I'd like a sandwich and a cup of tea, please. — That's £3.50.",
      },
    ],
  },
  {
    slug: "places-town",
    title: "Город и направления",
    description:
      "Места в городе и как до них добраться: объясняем дорогу и понимаем указания.",
    items: [
      {
        id: "a1-places-town-01",
        text: "Называю места в городе: магазин, школа, парк, банк, аптека и другие.",
        example: "a shop, a supermarket, a school, a park, a bank, a pharmacy, a hospital, a café",
      },
      {
        id: "a1-places-town-02",
        text: "Спрашиваю, где находится место, и отвечаю с there is / there are.",
        example: "Is there a bank near here? — Yes, there is. It's next to the shop.",
      },
      {
        id: "a1-places-town-03",
        text: "Использую предлоги места: next to, opposite, between, behind, near.",
        example: "The café is opposite the park. The bank is between the school and the shop.",
      },
      {
        id: "a1-places-town-04",
        text: "Понимаю и даю указания повелительным наклонением.",
        example: "Go straight on. Turn left. Turn right at the traffic lights. Stop here.",
      },
      {
        id: "a1-places-town-05",
        text: "Говорю, сколько времени займёт путь и как далеко находится место.",
        example: "It's a five-minute walk. It's not far. It's about ten minutes on foot.",
      },
      {
        id: "a1-places-town-06",
        text: "Объясняю дорогу от дома до трёх мест в городе.",
        example: "Go out of the house and turn right. Go straight on. The park is on your left.",
      },
      {
        id: "a1-places-town-07",
        text: "Читаю простой план или карту и нахожу нужное место.",
        example: "The museum is on Green Street, between the bank and the post office.",
      },
      {
        id: "a1-places-town-08",
        text: "Разыгрываю диалог: как пройти? — объяснение дороги.",
        example: "— Excuse me, how do I get to the station? — Go straight on and turn left.",
      },
      {
        id: "a1-places-town-09",
        text: "Пишу короткое описание своего района (5–6 предложений).",
        example: "I live in a small town. There is a big park near my house. There are shops and a café.",
      },
    ],
  },
  {
    slug: "shopping-money",
    title: "Покупки и деньги",
    description:
      "Магазины, цены, размеры и покупки: делаем покупку и вежливо просим то, что нужно.",
    items: [
      {
        id: "a1-shopping-money-01",
        text: "Называю виды магазинов и отделы.",
        example: "a bakery, a clothes shop, a shoe shop, a supermarket, the fruit section",
      },
      {
        id: "a1-shopping-money-02",
        text: "Называю числа от 100 до 1000 и говорю цены.",
        example: "£25 — twenty-five pounds; $140 — a hundred and forty dollars",
      },
      {
        id: "a1-shopping-money-03",
        text: "Использую how much / how many и спрашиваю цену.",
        example: "How much is this T-shirt? How much are these shoes? How many apples do you want?",
      },
      {
        id: "a1-shopping-money-04",
        text: "Прошу вещь в магазине: Can I have…? / I'd like…, please.",
        example: "Can I have a bottle of water, please? I'd like this bag, please.",
      },
      {
        id: "a1-shopping-money-05",
        text: "Говорю о размере, цвете и количестве при покупке.",
        example: "Have you got this in size M? I want two kilos of apples, please.",
      },
      {
        id: "a1-shopping-money-06",
        text: "Строю вежливые вопросы и отвечаю на них: Can I…? Here you are.",
        example: "— Can I have this, please? — Here you are. — Thank you!",
      },
      {
        id: "a1-shopping-money-07",
        text: "Говорю, сколько у меня денег и хватает ли их на покупку.",
        example: "I've got ten pounds. It's enough. It's too expensive — I haven't got enough money.",
      },
      {
        id: "a1-shopping-money-08",
        text: "Разыгрываю диалог в магазине одежды: размер, цена, покупка.",
        example: "— Can I try on this jacket? — Yes, sure. — It fits! I'll take it.",
      },
      {
        id: "a1-shopping-money-09",
        text: "Пишу список покупок и короткое сообщение о походе в магазин.",
        example: "I went to the shop and bought bread, milk and two apples.",
      },
    ],
  },
  {
    slug: "transport-travel",
    title: "Транспорт и путешествия",
    description:
      "Транспорт, билеты, вокзал и отель: спрашиваем время, покупаем билет и заселяемся в отель.",
    items: [
      {
        id: "a1-transport-travel-01",
        text: "Называю виды транспорта и говорю, как я путешествую.",
        example: "a bus, a train, a plane, a car, a bike, the metro; by bus, by train, on foot",
      },
      {
        id: "a1-transport-travel-02",
        text: "Использую предлоги by / on / in с транспортом.",
        example: "by bus, by plane, on foot; in a car, on the train, on the bus",
      },
      {
        id: "a1-transport-travel-03",
        text: "Покупаю билет и спрашиваю время отправления и прибытия.",
        example: "Can I have a ticket to London, please? What time does the train leave? When does it arrive?",
      },
      {
        id: "a1-transport-travel-04",
        text: "Называю места на вокзале и в аэропорту.",
        example: "a ticket office, a platform, luggage, passport control, a departure board",
      },
      {
        id: "a1-transport-travel-05",
        text: "Заселяюсь в отель и решаю простые вопросы на ресепшене.",
        example: "I have got a reservation. My name is Anna. Is breakfast included?",
      },
      {
        id: "a1-transport-travel-06",
        text: "Спрашиваю, как добраться до нужного места, и понимаю ответ.",
        example: "How do I get to the airport? — Take the train from platform 2.",
      },
      {
        id: "a1-transport-travel-07",
        text: "Использую Present Continuous для действий в пути и в поездке.",
        example: "We are flying to Paris now. Look! The bus is coming.",
      },
      {
        id: "a1-transport-travel-08",
        text: "Разыгрываю диалог на вокзале: билет, платформа, время.",
        example: "— A ticket to York, please. — Single or return? — Single, please.",
      },
      {
        id: "a1-transport-travel-09",
        text: "Пишу короткое сообщение о поездке или плане путешествия (5–6 предложений).",
        example: "Next summer I am going to visit my grandmother in Sochi. We are going by plane.",
      },
    ],
  },
  {
    slug: "weather-seasons",
    title: "Погода и времена года",
    description:
      "Погода, сезоны, месяцы и действия сейчас: описываем погоду и что происходит вокруг.",
    items: [
      {
        id: "a1-weather-seasons-01",
        text: "Называю погоду с помощью it's + прилагательное.",
        example: "It's sunny. It's rainy. It's hot. It's cold. It's windy. It's cloudy.",
      },
      {
        id: "a1-weather-seasons-02",
        text: "Называю времена года, месяцы и погоду в разное время года.",
        example: "winter, spring, summer, autumn; December, January, February",
      },
      {
        id: "a1-weather-seasons-03",
        text: "Спрашиваю о погоде и отвечаю на вопрос.",
        example: "What's the weather like today? — It's warm and sunny.",
      },
      {
        id: "a1-weather-seasons-04",
        text: "Использую Present Continuous для того, что происходит сейчас.",
        example: "It's raining. The sun is shining. The birds are singing. I am wearing a coat.",
      },
      {
        id: "a1-weather-seasons-05",
        text: "Правильно образую -ing формы глаголов.",
        example: "rain → raining, shine → shining, run → running, make → making, lie → lying",
      },
      {
        id: "a1-weather-seasons-06",
        text: "Строю вопросы и отрицания в Present Continuous.",
        example: "Is it raining? — No, it isn't. They aren't playing outside. What are you doing?",
      },
      {
        id: "a1-weather-seasons-07",
        text: "Описываю, что происходит на картинке или за окном (4–5 предложений).",
        example: "It's winter. It's snowing. Children are playing in the snow. I'm sitting at home.",
      },
      {
        id: "a1-weather-seasons-08",
        text: "Говорю, что я делаю в разную погоду и в разное время года.",
        example: "When it's hot, I go to the beach. When it's rainy, I stay at home.",
      },
      {
        id: "a1-weather-seasons-09",
        text: "Пишу короткий прогноз погоды или описание любимого сезона (4–5 предложений).",
        example: "My favourite season is summer. It's hot and sunny. I swim and ride my bike.",
      },
    ],
  },
  {
    slug: "school-work",
    title: "Учёба и работа",
    description:
      "Школьные предметы, профессии и обязанности: рассказываем о школе, работе и профессии мечты.",
    items: [
      {
        id: "a1-school-work-01",
        text: "Называю школьные предметы, дни недели и части урока.",
        example: "Maths, English, Science, Art, PE; a timetable, a lesson, a break, a test",
      },
      {
        id: "a1-school-work-02",
        text: "Называю профессии и говорю, где люди работают.",
        example: "a teacher — at school, a doctor — in a hospital, a cook — in a café, a driver — in a car",
      },
      {
        id: "a1-school-work-03",
        text: "Использую Present Simple в рассказе об учёбе и работе.",
        example: "We have Maths on Monday. My mum works in a bank. She starts at nine.",
      },
      {
        id: "a1-school-work-04",
        text: "Задаю вопросы о школе и работе с who, what, where, when.",
        example: "What's your favourite subject? Who is your teacher? Where does your dad work?",
      },
      {
        id: "a1-school-work-05",
        text: "Говорю о своих обязанностях: have to / must.",
        example: "I have to do my homework. I must be at school at eight. You mustn't be late.",
      },
      {
        id: "a1-school-work-06",
        text: "Рассказываю, что я умею делать хорошо и что мне нравится в учёбе.",
        example: "I can draw well. I like English, but I don't like Maths.",
      },
      {
        id: "a1-school-work-07",
        text: "Говорю о будущей профессии: I want to be a…",
        example: "I want to be a doctor. I want to help people. I'm good at Science.",
      },
      {
        id: "a1-school-work-08",
        text: "Рассказываю о школе или работе (6–7 предложений).",
        example: "My school is big. I study five days a week. My favourite subject is History.",
      },
      {
        id: "a1-school-work-09",
        text: "Пишу короткий текст «Моя школа» или «Профессия моей мечты» (5–6 предложений).",
        example: "I want to be an engineer. I like Maths and computers. I study hard at school.",
      },
    ],
  },
  {
    slug: "hobbies-free-time",
    title: "Хобби и свободное время",
    description:
      "Увлечения, спорт и умения: рассказываем, что любим делать, и приглашаем друзей.",
    items: [
      {
        id: "a1-hobbies-free-time-01",
        text: "Называю хобби, игры и виды спорта.",
        example: "drawing, dancing, singing, playing chess, football, swimming, cycling",
      },
      {
        id: "a1-hobbies-free-time-02",
        text: "Использую play / go / do с видами спорта и увлечениями.",
        example: "play football, play chess; go swimming, go cycling; do karate, do yoga",
      },
      {
        id: "a1-hobbies-free-time-03",
        text: "Говорю об умениях с can / can't и спрашиваю о них.",
        example: "I can ride a bike. She can't skate. Can you play the guitar?",
      },
      {
        id: "a1-hobbies-free-time-04",
        text: "Говорю о вкусах: like / love / enjoy / hate + -ing.",
        example: "I like playing computer games. He loves swimming. I hate running.",
      },
      {
        id: "a1-hobbies-free-time-05",
        text: "Использую Present Simple и Present Continuous: что я делаю обычно и что сейчас.",
        example: "I usually play football on Saturday. Look! He is playing football now.",
      },
      {
        id: "a1-hobbies-free-time-06",
        text: "Приглашаю друга и предлагаю планы: Let's… / Do you want to…?",
        example: "Let's go to the park! Do you want to play basketball? — Good idea!",
      },
      {
        id: "a1-hobbies-free-time-07",
        text: "Спрашиваю о свободном времени и хобби собеседника.",
        example: "What do you do in your free time? Do you like music? What's your hobby?",
      },
      {
        id: "a1-hobbies-free-time-08",
        text: "Рассказываю о своих увлечениях (6–7 предложений).",
        example: "In my free time I like drawing and playing football. I can swim well.",
      },
      {
        id: "a1-hobbies-free-time-09",
        text: "Пишу короткое сообщение о своём хобби (4–5 предложений).",
        example: "My hobby is photography. I like taking photos of nature and my friends.",
      },
    ],
  },
  {
    slug: "body-health",
    title: "Тело и здоровье",
    description:
      "Части тела, самочувствие и визит к врачу: говорим, что болит, и даём простой совет.",
    items: [
      {
        id: "a1-body-health-01",
        text: "Называю части тела.",
        example: "a head, a face, an eye, an ear, a nose, a mouth, a tooth, an arm, a leg, a back",
      },
      {
        id: "a1-body-health-02",
        text: "Говорю, что у меня болит: What's the matter? — I've got a headache.",
        example: "I've got a headache. She's got a toothache. He's got a stomachache.",
      },
      {
        id: "a1-body-health-03",
        text: "Описываю самочувствие: I feel…, I'm ill, I'm tired.",
        example: "I don't feel well. I feel tired. She is ill. He has got a cold.",
      },
      {
        id: "a1-body-health-04",
        text: "Использую have got для описания самочувствия.",
        example: "I've got a temperature. Have you got a sore throat? — Yes, I have.",
      },
      {
        id: "a1-body-health-05",
        text: "Даю простой совет с should / shouldn't.",
        example: "You should go to bed. You shouldn't eat sweets. You should drink warm water.",
      },
      {
        id: "a1-body-health-06",
        text: "Разыгрываю диалог у врача: жалоба, осмотр, совет.",
        example: "— What's the matter? — I've got a sore throat. — Open your mouth, please. You should stay in bed.",
      },
      {
        id: "a1-body-health-07",
        text: "Говорю о здоровых привычках.",
        example: "I eat fruit and vegetables. I sleep eight hours. I don't eat much fast food.",
      },
      {
        id: "a1-body-health-08",
        text: "Пишу короткий совет другу, который заболел (3–4 предложения).",
        example: "Hi, Sam! Sorry you are ill. You should drink warm tea and stay in bed.",
      },
    ],
  },
  {
    slug: "holidays-dates",
    title: "Праздники и даты",
    description:
      "Даты, праздники, подарки и прошлое с was / were: рассказываем, как прошёл праздник.",
    items: [
      {
        id: "a1-holidays-dates-01",
        text: "Называю даты и порядковые числительные.",
        example: "the first of May, the eighth of March, the twenty-third of February",
      },
      {
        id: "a1-holidays-dates-02",
        text: "Правильно говорю даты с предлогами on / in.",
        example: "on the fifth of May, in January, in 2024, at the weekend",
      },
      {
        id: "a1-holidays-dates-03",
        text: "Называю праздники и связанные с ними слова.",
        example: "a birthday, New Year, Christmas, a present, a card, a party, a cake, balloons",
      },
      {
        id: "a1-holidays-dates-04",
        text: "Использую was / were, чтобы говорить о прошлом.",
        example: "I was at home yesterday. We were at the party. It was fun. They were happy.",
      },
      {
        id: "a1-holidays-dates-05",
        text: "Строю вопросы и отрицания с was / were.",
        example: "Were you at school yesterday? — No, I wasn't. Was the weather cold? — Yes, it was.",
      },
      {
        id: "a1-holidays-dates-06",
        text: "Использую could / couldn't для прошлых умений и возможностей.",
        example: "I could swim at five. She couldn't come yesterday.",
      },
      {
        id: "a1-holidays-dates-07",
        text: "Поздравляю с праздником и дарю подарок.",
        example: "Happy birthday! This is for you. — Thank you! It's great!",
      },
      {
        id: "a1-holidays-dates-08",
        text: "Рассказываю, как прошёл мой праздник или выходной (5–6 предложений).",
        example: "My birthday was on the fifth of May. I was happy. We were at home. It was fun.",
      },
      {
        id: "a1-holidays-dates-09",
        text: "Пишу короткое поздравление или открытку (3–4 предложения).",
        example: "Dear Ann, Happy birthday! I wish you all the best! Your friend, Tom.",
      },
    ],
  },
  {
    slug: "yesterday-past",
    title: "Вчера: Past Simple",
    description:
      "Правильные и неправильные глаголы, вопросы и отрицания: рассказываем, что делали вчера и на выходных.",
    items: [
      {
        id: "a1-yesterday-past-01",
        text: "Образую Past Simple правильных глаголов с -ed.",
        example: "play → played, watch → watched, like → liked, study → studied, stop → stopped",
      },
      {
        id: "a1-yesterday-past-02",
        text: "Знаю и употребляю 20 самых важных неправильных глаголов в Past Simple.",
        example: "go → went, see → saw, have → had, do → did, get → got, eat → ate, come → came, make → made",
      },
      {
        id: "a1-yesterday-past-03",
        text: "Строю отрицания в Past Simple с didn't + начальная форма.",
        example: "I didn't go to school yesterday. She didn't watch TV. They didn't play football.",
      },
      {
        id: "a1-yesterday-past-04",
        text: "Задаю вопросы в Past Simple с did и даю короткие ответы.",
        example: "Did you go to the park? — Yes, I did. / No, I didn't. Where did you go?",
      },
      {
        id: "a1-yesterday-past-05",
        text: "Использую слова-маркеры прошлого: yesterday, last week, two days ago, in 2020.",
        example: "yesterday morning, last weekend, two days ago, in 2023",
      },
      {
        id: "a1-yesterday-past-06",
        text: "Рассказываю, что я делал(а) вчера и на выходных (6–7 предложений).",
        example: "Yesterday I got up at eight. I had breakfast and went to the park. I played football with my friends.",
      },
      {
        id: "a1-yesterday-past-07",
        text: "Спрашиваю друга о его прошлых выходных и отвечаю на вопросы.",
        example: "What did you do at the weekend? — I went to the cinema. Did you like it? — Yes, I did!",
      },
      {
        id: "a1-yesterday-past-08",
        text: "Правильно пишу -ed формы и слова-исключения.",
        example: "watched, played, studied, stopped, visited; went, saw, had, did, said",
      },
      {
        id: "a1-yesterday-past-09",
        text: "Пишу короткий рассказ «Вчера» или «Мои выходные» (5–6 предложений).",
        example: "Last Sunday I visited my grandmother. We had a big dinner. I helped her in the garden.",
      },
      {
        id: "a1-yesterday-past-10",
        text: "Разыгрываю диалог о прошлых выходных.",
        example: "— Hi! Where were you yesterday? — I was at my grandmother's. — What did you do? — We cooked dinner.",
      },
    ],
  },
  {
    slug: "plans-future",
    title: "Планы на будущее",
    description:
      "Планы, каникулы и договорённости: рассказываем, что собираемся делать, и приглашаем друзей.",
    items: [
      {
        id: "a1-plans-future-01",
        text: "Использую be going to для планов и намерений.",
        example: "I'm going to visit my grandparents on Sunday. She is going to buy a new bike.",
      },
      {
        id: "a1-plans-future-02",
        text: "Строю вопросы и отрицания с be going to.",
        example: "Are you going to watch a film? — Yes, I am. He isn't going to come tomorrow.",
      },
      {
        id: "a1-plans-future-03",
        text: "Использую Present Continuous для договорённостей на будущее.",
        example: "I'm meeting Tom at five. We are going to the cinema on Saturday.",
      },
      {
        id: "a1-plans-future-04",
        text: "Называю каникулы, выходные и занятия на будущее.",
        example: "on the weekend, next week, next month, next year, in summer, a holiday, a trip",
      },
      {
        id: "a1-plans-future-05",
        text: "Говорю о планах на выходные и каникулы (5–6 предложений).",
        example: "This weekend I'm going to relax. I'm going to ride my bike and read a book.",
      },
      {
        id: "a1-plans-future-06",
        text: "Приглашаю друга и договариваюсь о встрече.",
        example: "Let's meet at six near the cinema. Are you free on Saturday? — Yes, I am!",
      },
      {
        id: "a1-plans-future-07",
        text: "Спрашиваю о чужих планах и отвечаю на вопросы.",
        example: "What are you going to do this weekend? Are you going to the party?",
      },
      {
        id: "a1-plans-future-08",
        text: "Пишу короткое сообщение о планах на выходные (4–5 предложений).",
        example: "On Saturday I'm going to visit my friend. We are going to play computer games.",
      },
    ],
  },
];

export const A1_TOTAL_ITEMS = A1_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getA1Group(slug: string): A1Group | undefined {
  return A1_GROUPS.find((group) => group.slug === slug);
}
