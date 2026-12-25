// Урок A2 · Тема «Покупки и интернет» (shopping-online).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SHOPPING_ONLINE_LESSON: CourseLesson = {
  slug: "shopping-online",
  title: "Онлайн-покупки и количество",
  subtitle:
    "Учимся говорить о количестве и покупках: a few / a little, too much / too many, enough, слова для онлайн-заказа, упаковки продуктов, диалог в магазине и отзыв о покупке.",
  sections: [
    {
      itemId: "a2-shopping-online-01",
      title: "A few и a little: несколько и немного",
      summary: "Учимся выбирать a few с исчисляемыми существительными и a little с неисчисляемыми.",
      blocks: [
        p(
          "A few и a little значат «несколько, немного». Выбор зависит от существительного: a few — с исчисляемыми (теми, что можно посчитать по одному), a little — с неисчисляемыми (которые нельзя посчитать по одному).",
        ),
        table(
          ["Выражение", "С чем", "Пример"],
          [
            { cells: ["a few", "исчисляемые, множественное число", "I've got a few apples in my bag."], audio: ["a few", "I've got a few apples in my bag."] },
            { cells: ["a little", "неисчисляемые", "There is a little milk in the fridge."], audio: ["a little", "There is a little milk in the fridge."] },
            { cells: ["a few", "несколько друзей", "I met a few friends in the park."], audio: ["a few", "I met a few friends in the park."] },
            { cells: ["a little", "немного денег", "I have a little money. Let's buy an ice cream."], audio: ["a little", "I have a little money."] },
          ],
        ),
        note(
          "Неисчисляемые существительные не имеют множественного числа: milk, water, sugar, money, time, bread, coffee. С ними говорим a little milk, a little time. Исчисляемые можно посчитать: an apple → apples, a book → books, a friend → friends.",
        ),
        list([
          "a few apples — несколько яблок (немного, но больше двух)",
          "a little sugar — немного сахара",
          "a few + существительное во множественном числе: a few books, a few friends",
          "a little + неисчисляемое: a little water, a little coffee",
        ]),
        quiz(
          [
            q("I've got ___ apples in my bag.", ["a little", "a few", "much", "a little of"], 1, "Apples — исчисляемое множественное число, поэтому a few."),
            q("There is ___ milk in the fridge.", ["a few", "a little", "many", "few"], 1, "Milk — неисчисляемое, поэтому a little."),
            q("Выбери правильное предложение с a few и a little.", ["There are a little books on the table.", "There are a few books on the table.", "There are a few milk in the cup.", "There is a few water in the bottle."], 1, "Books — исчисляемое множественное, a few books."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь a few или a little",
          "write",
          "~2 мин",
          "Вставь a few или a little:\n1. There is ___ juice in the glass.\n2. I have ___ friends in London.\n3. She bought ___ bananas.\n4. We need ___ sugar for the cake.\n5. He has ___ books about animals.",
          { answer: "1. a little\n2. a few\n3. a few\n4. a little\n5. a few" },
        ),
        task(
          "speak-1",
          "Что у тебя есть",
          "speak",
          "~2 мин",
          "Скажи 4 предложения о том, что есть у тебя дома: два с a few и два с a little.",
          { audio: ["I've got a few apples in the kitchen.", "There is a little milk in the fridge.", "I have a few comics on my shelf.", "There is a little juice in the bottle."] },
        ),
        task(
          "listen-1",
          "Послушай и выбери",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши, какое слово ты услышал(а): a few или a little.",
          { audio: ["There are a few biscuits on the plate.", "I need a little salt.", "She has a few questions."], answer: "1. a few\n2. a little\n3. a few" },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-02",
      title: "Too much и too many: слишком много",
      summary: "Различаем too much с неисчисляемыми и too many с исчисляемыми существительными.",
      blocks: [
        p(
          "Too much и too many значат «слишком много» и говорят об избытке или проблеме. Too much используется с неисчисляемыми существительными, too many — с исчисляемыми во множественном числе.",
        ),
        table(
          ["Выражение", "С чем", "Пример"],
          [
            { cells: ["too much", "неисчисляемые", "I drink too much coffee."], audio: ["too much", "I drink too much coffee."] },
            { cells: ["too many", "исчисляемые во множественном числе", "There are too many people in the bus."], audio: ["too many", "There are too many people in the bus."] },
            { cells: ["too much", "время, шум, сахар", "We have too much homework today."], audio: ["too much", "We have too much homework today."] },
            { cells: ["too many", "машины, вопросы, ошибки", "He asks too many questions."], audio: ["too many", "He asks too many questions."] },
          ],
        ),
        note(
          "Сравни: a lot of — «много» (нейтрально), too much / too many — «слишком много» (это плохо или мешает). Не говори too many coffee или too much people.",
        ),
        list([
          "too much + неисчисляемое: too much sugar, too much noise, too much time.",
          "too many + исчисляемое множественное: too many cars, too many mistakes, too many questions.",
          "После too much можно поставить глагол без существительного: He talks too much. — Он слишком много говорит.",
        ]),
        quiz(
          [
            q("I drink ___ coffee. It's bad for me.", ["too many", "too much", "too", "many"], 1, "Coffee — неисчисляемое, поэтому too much coffee."),
            q("There are ___ people in the bus.", ["too much", "too many", "much", "a little"], 1, "People — множественное число, поэтому too many people."),
            q("Выбери правильное предложение с too much и too many.", ["He has too much friends.", "He has too many friends.", "He has too many money.", "He has too many homework."], 1, "Friends — исчисляемое множественное: too many friends."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь too much или too many",
          "write",
          "~2 мин",
          "Вставь too much или too many:\n1. You eat ___ sweets.\n2. There is ___ noise in the classroom.\n3. I have ___ homework today.\n4. There are ___ cars in the city centre.\n5. Don't drink ___ cola.",
          { answer: "1. too many\n2. too much\n3. too much\n4. too many\n5. too much" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. There are too much people in the shop.\n2. I have too many homework.\n3. She drinks too many milk.\n4. He has too much toys.",
          { answer: "1. There are too many people in the shop.\n2. I have too much homework.\n3. She drinks too much milk.\n4. He has too many toys." },
        ),
        task(
          "speak-1",
          "Слишком много или слишком мало",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, чего в твоей жизни или в городе слишком много.",
          { audio: ["There are too many cars in my city.", "I have too much homework today.", "My little brother plays too many computer games."] },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-03",
      title: "Enough и not enough",
      summary: "Учимся говорить «достаточно» и «недостаточно»: enough money, big enough, not enough time.",
      blocks: [
        p(
          "Enough значит «достаточно». Оно ставится перед существительным (enough money), но после прилагательного или наречия (big enough, fast enough). Отрицание — not enough.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["enough + существительное", "We have enough time.", "У нас достаточно времени."], audio: ["enough time", "We have enough time."] },
            { cells: ["прилагательное + enough", "This coat is big enough.", "Это пальто достаточно большое."], audio: ["big enough", "This coat is big enough."] },
            { cells: ["not enough + существительное", "I don't have enough money.", "У меня недостаточно денег."], audio: ["not enough money", "I don't have enough money."] },
            { cells: ["not + прилагательное + enough", "The room isn't big enough.", "Комната недостаточно большая."], audio: ["not big enough", "The room isn't big enough."] },
          ],
        ),
        note(
          "Запомни два места для enough: перед существительным (enough money, не money enough) и после прилагательного (big enough, не enough big). Сравни: enough money — достаточно денег, not enough money — недостаточно денег.",
        ),
        list([
          "enough + существительное: enough time, enough food, enough money.",
          "прилагательное + enough: warm enough, old enough, fast enough.",
          "Вопрос: Have you got enough money? — Yes, I have. / No, I haven't.",
        ]),
        quiz(
          [
            q("We don't have ___ time.", ["enough", "too many", "few", "a few"], 0, "Достаточно времени — enough time, перед существительным."),
            q("This coat is ___ for winter.", ["enough warm", "warm enough", "too warm", "many warm"], 1, "После прилагательного warm ставим enough."),
            q("There is ___ milk for the cake.", ["enough not", "not enough", "no enough", "not many"], 1, "«Недостаточно молока» — not enough milk."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь enough на нужное место",
          "write",
          "~2 мин",
          "Перепиши предложения, вставив enough:\n1. I have money for the ticket.\n2. This bag isn't big for my books.\n3. We have time before the lesson.\n4. The soup isn't hot.",
          { answer: "1. I have enough money for the ticket.\n2. This bag isn't big enough for my books.\n3. We have enough time before the lesson.\n4. The soup isn't hot enough." },
        ),
        task(
          "speak-1",
          "Достаточно или недостаточно",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о себе: чего у тебя достаточно (I have enough…) и чего недостаточно (I don't have enough…).",
          { audio: ["I have enough time for my homework today.", "I don't have enough money for a new phone.", "I'm not old enough to drive a car."] },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I have money enough.\n2. She is enough old to go to school.\n3. We don't have enough of time.\n4. This room isn't enough big.",
          { answer: "1. I have enough money.\n2. She is old enough to go to school.\n3. We don't have enough time.\n4. This room isn't big enough." },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-04",
      title: "Слова для онлайн-покупок",
      summary: "Знакомимся со словами интернет-магазина: order, delivery, credit card, discount, review, parcel, courier.",
      blocks: [
        p(
          "В интернет-магазине тебе встретятся слова order, delivery, credit card, discount, review и другие. Они помогут оформить заказ, узнать цену и понять, когда придёт покупка.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a website", "веб-сайт", "This website sells books and toys."], audio: ["a website", "This website sells books and toys."] },
            { cells: ["an online shop", "интернет-магазин", "I buy clothes in an online shop."], audio: ["an online shop", "I buy clothes in an online shop."] },
            { cells: ["an order", "заказ", "My order arrived yesterday."], audio: ["an order", "My order arrived yesterday."] },
            { cells: ["a delivery", "доставка", "The delivery is free."], audio: ["a delivery", "The delivery is free."] },
            { cells: ["a credit card", "кредитная карта", "Can I pay by credit card?"], audio: ["a credit card", "Can I pay by credit card?"] },
            { cells: ["a discount", "скидка", "There is a 10% discount on all toys."], audio: ["a discount", "There is a 10% discount on all toys."] },
            { cells: ["a review", "отзыв", "I read a good review about this game."], audio: ["a review", "I read a good review about this game."] },
          ],
        ),
        note(
          "Полезные сочетания: place an order — сделать заказ, pay by credit card — платить кредитной картой, get a discount — получить скидку, leave a review — оставить отзыв, free delivery — бесплатная доставка.",
        ),
        list([
          "a parcel — посылка; a courier — курьер; a package — упаковка, посылка.",
          "in stock — в наличии; out of stock — нет в наличии; sold out — распродан.",
          "a refund — возврат денег; feedback — отзыв, обратная связь.",
        ]),
        quiz(
          [
            q("I'd like to ___ this T-shirt. How much is it?", ["order", "deliver", "refund", "discount"], 0, "Заказать товар — order."),
            q("There is a 20% ___ on all backpacks this week.", ["delivery", "discount", "review", "courier"], 1, "Скидка 20% — a 20% discount."),
            q("The shop has a lot of good ___ about this game.", ["reviews", "deliveries", "orders", "discounts"], 0, "Отзывы о товаре — reviews."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и выпиши слово",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Выпиши слово по теме покупок из каждого предложения.",
          { audio: ["The delivery is free for this order.", "I paid by credit card.", "I read a good review about this online shop."], answer: "1. delivery, order\n2. credit card\n3. review, online shop" },
        ),
        task(
          "write-1",
          "Вставь слово",
          "write",
          "~2 мин",
          "Вставь подходящее слово: delivery, discount, review, credit card, order.\n1. Our ___ arrived in two days.\n2. Students get a ___ in this shop.\n3. Can I pay by ___?\n4. The ___ of the parcel is free.\n5. Please leave a ___ about our shop.",
          { answer: "1. order\n2. discount\n3. credit card\n4. delivery\n5. review" },
        ),
        task(
          "speak-1",
          "Опиши любимый интернет-магазин",
          "speak",
          "~2 мин",
          "Расскажи о любимом интернет-магазине: что там продают, есть ли доставка и скидки.",
          { audio: ["I like this online shop. It sells books and games.", "The delivery is fast and free.", "They often have a big discount."] },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-05",
      title: "Заказываю товар и говорю о доставке",
      summary: "Учимся оформлять заказ онлайн: I'd like to order…, How much is the delivery?, They deliver the order in three days.",
      blocks: [
        p(
          "Чтобы заказать товар, используем I'd like to order… или Can I order…? Затем спрашиваем о доставке: How much is the delivery? When will it arrive? На вопрос о сроке отвечаем: They deliver the order in three days.",
        ),
        table(
          ["Что хотим сказать", "Английская фраза"],
          [
            { cells: ["Хочу заказать…", "I'd like to order this backpack, please."], audio: ["I'd like to order this backpack, please."] },
            { cells: ["Сколько стоит доставка?", "How much is the delivery?"], audio: ["How much is the delivery?"] },
            { cells: ["Когда доставят заказ?", "When will my order arrive?"], audio: ["When will my order arrive?"] },
            { cells: ["Доставка через три дня", "They deliver the order in three days."], audio: ["They deliver the order in three days."] },
            { cells: ["Можно оплатить картой?", "Can I pay by credit card?"], audio: ["Can I pay by credit card?"] },
          ],
        ),
        note(
          "I'd like = I would like — вежливое «я хотел(а) бы». После I'd like ставим существительное или глагол с to: I'd like this bag. / I'd like to order this bag. Срок «через три дня» — in three days, а не after three days.",
        ),
        list([
          "The courier delivers the parcel to your door. — Курьер доставляет посылку к двери.",
          "Delivery is free for big orders. — Доставка бесплатна для больших заказов.",
          "My order is in stock, so it will arrive soon. — Мой заказ есть в наличии, поэтому он скоро придёт.",
        ]),
        quiz(
          [
            q("— How much is the delivery? — ___", ["In three days.", "It's free.", "Yes, please.", "By credit card."], 1, "Вопрос о цене доставки — ответ о её стоимости: It's free."),
            q("I'd like ___ this T-shirt in size M.", ["order", "to order", "ordering", "orders"], 1, "После I'd like — глагол с to: I'd like to order."),
            q("They deliver the order ___ three days.", ["on", "in", "at", "for"], 1, "«Через три дня» — in three days."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй заказ по телефону",
          "speak",
          "~3 мин",
          "Разыграй диалог: поздоровайся, скажи, что хочешь заказать, спроси о цене доставки и сроке, уточни, можно ли заплатить картой.",
          { audio: ["Hello! I'd like to order a new backpack, please.", "How much is the delivery?", "They deliver the order in three days.", "Can I pay by credit card?"] },
        ),
        task(
          "write-1",
          "Составь вопросы о заказе",
          "write",
          "~2 мин",
          "Составь вопросы из слов:\n1. delivery / how much / is / the ?\n2. arrive / when / will / my order ?\n3. pay / I / can / by credit card ?\n4. this jacket / order / I'd like / to",
          { answer: "1. How much is the delivery?\n2. When will my order arrive?\n3. Can I pay by credit card?\n4. I'd like to order this jacket." },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Что хочет заказать покупатель? 2) Сколько стоит доставка? 3) Когда придёт заказ?",
          {
            audio: ["— Hello! I'd like to order this blue backpack. — Sure. The delivery is free. — When will it arrive? — In three days."],
            answer: "1. Синий рюкзак.\n2. Доставка бесплатная.\n3. Через три дня.",
          },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-06",
      title: "Количество и упаковки продуктов",
      summary: "Учимся называть количество продуктов через упаковки: a packet of, a carton of, a tin of, a jar of, a bunch of, a loaf of, a bar of, a bag of, a box of.",
      blocks: [
        p(
          "Количество продуктов мы выражаем через упаковки: a packet of biscuits, a carton of juice, a tin of soup, a bunch of bananas. У каждой упаковки своё слово — их нужно запомнить.",
        ),
        table(
          ["Упаковка", "Что в ней", "Пример"],
          [
            { cells: ["a packet of", "пачка, пакетик", "a packet of biscuits, a packet of crisps, a packet of tea"], audio: ["a packet of", "a packet of biscuits"] },
            { cells: ["a carton of", "коробка, тетрапак", "a carton of milk, a carton of juice"], audio: ["a carton of", "a carton of juice"] },
            { cells: ["a tin of", "банка (консервная)", "a tin of soup, a tin of beans"], audio: ["a tin of", "a tin of soup"] },
            { cells: ["a jar of", "банка (стеклянная)", "a jar of jam, a jar of honey"], audio: ["a jar of", "a jar of jam"] },
            { cells: ["a bunch of", "связка, пучок", "a bunch of bananas, a bunch of grapes"], audio: ["a bunch of", "a bunch of bananas"] },
            { cells: ["a loaf of", "буханка", "a loaf of bread"], audio: ["a loaf of", "a loaf of bread"] },
            { cells: ["a bar of", "плитка, брусок", "a bar of chocolate, a bar of soap"], audio: ["a bar of", "a bar of chocolate"] },
            { cells: ["a bag of", "пакет", "a bag of sugar, a bag of flour"], audio: ["a bag of", "a bag of sugar"] },
            { cells: ["a box of", "коробка", "a box of chocolates, a box of tea"], audio: ["a box of", "a box of chocolates"] },
          ],
        ),
        note(
          "Запомни типичные сочетания: a loaf of bread (две буханки — two loaves of bread), a bar of chocolate, a jar of honey, a tin of soup, a carton of milk, a packet of biscuits, a bunch of bananas. Слово a bunch of flowers значит «букет цветов».",
        ),
        list([
          "Can I have a carton of milk and a loaf of bread, please?",
          "I bought a packet of biscuits and a bar of chocolate for the party.",
          "We need a bag of sugar and a jar of jam.",
        ]),
        quiz(
          [
            q("I'd like a ___ of bread, please.", ["packet", "loaf", "bar", "jar"], 1, "Хлеб продают буханками: a loaf of bread."),
            q("Mum opened a ___ of soup for lunch.", ["tin", "loaf", "bunch", "bar"], 0, "Консервный суп — в банке: a tin of soup."),
            q("He gave her a ___ of chocolate.", ["packet", "bar", "carton", "loaf"], 1, "Шоколад — плитками: a bar of chocolate."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слово-упаковку",
          "write",
          "~3 мин",
          "Вставь подходящее слово: packet, carton, tin, jar, bunch, loaf, bar, bag, box.\n1. a ___ of milk\n2. a ___ of honey\n3. a ___ of bananas\n4. a ___ of sugar\n5. a ___ of chocolates\n6. a ___ of biscuits",
          { answer: "1. carton\n2. jar\n3. bunch\n4. bag\n5. box\n6. packet" },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~3 мин",
          "В каждом словосочетании есть ошибка. Исправь её:\n1. a packet of milk\n2. a loaf of chocolate\n3. a bunch of bread\n4. a jar of soup\n5. a bar of biscuits",
          { answer: "1. a carton of milk\n2. a bar of chocolate\n3. a loaf of bread\n4. a tin of soup\n5. a packet of biscuits" },
        ),
        task(
          "speak-1",
          "Список покупок",
          "speak",
          "~2 мин",
          "Составь список покупок из 6 продуктов с упаковками и проговори его вслух: We need…",
          { audio: ["We need a loaf of bread, a carton of milk and a packet of biscuits.", "We also need a bunch of bananas and a jar of jam."] },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-07",
      title: "Где я покупаю вещи: в магазине или онлайн",
      summary: "Учимся рассказывать, где мы покупаем продукты и вещи: in a shop, at the supermarket, at the bakery, online.",
      blocks: [
        p(
          "Одни вещи мы покупаем в обычном магазине, другие — онлайн. Чтобы рассказать, где ты покупаешь что-то, используй buy something in a shop, at the supermarket, at the bakery или online.",
        ),
        table(
          ["Где", "По-английски", "Пример"],
          [
            { cells: ["в магазине", "in a shop", "I buy sweets in a shop near my school."], audio: ["in a shop", "I buy sweets in a shop near my school."] },
            { cells: ["в супермаркете", "at the supermarket", "My mum buys food at the supermarket."], audio: ["at the supermarket", "My mum buys food at the supermarket."] },
            { cells: ["в пекарне", "at the bakery", "We buy bread at the bakery."], audio: ["at the bakery", "We buy bread at the bakery."] },
            { cells: ["онлайн", "online", "I usually buy books online."], audio: ["online", "I usually buy books online."] },
            { cells: ["в интернет-магазине", "in an online shop", "She buys clothes in an online shop."], audio: ["in an online shop", "She buys clothes in an online shop."] },
          ],
        ),
        note(
          "Слово online пишется слитно и не требует предлога: buy online (не in online, не on online). Слово shop — британский вариант, store — американский.",
        ),
        list([
          "I usually buy books online. They are cheaper.",
          "I buy bread at the bakery near my house.",
          "My dad buys food at the supermarket every Saturday.",
        ]),
        quiz(
          [
            q("I usually buy books ___ .", ["online", "in online", "on online", "at online"], 0, "«Онлайн» — online, без предлога."),
            q("We buy bread at the ___ .", ["bakery", "chemist", "library", "courier"], 0, "Хлеб покупают в пекарне — at the bakery."),
            q("Выбери правильное предложение о том, где покупают одежду.", ["My mum buys clothes in an online shop.", "My mum buys clothes in online.", "My mum buy clothes online.", "My mum buying clothes online."], 0, "My mum → buys; in an online shop — в интернет-магазине."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Где я это покупаю",
          "speak",
          "~2 мин",
          "Скажи 4 предложения о том, где ты или твоя семья покупает разные вещи: хлеб, книги, одежду, продукты.",
          { audio: ["I buy bread at the bakery.", "I usually buy books online.", "My mum buys clothes in an online shop.", "We buy food at the supermarket."] },
        ),
        task(
          "write-1",
          "Закончи предложения",
          "write",
          "~2 мин",
          "Закончи предложения:\n1. I buy bread at ___ .\n2. I usually buy games ___ .\n3. My parents buy food ___ .\n4. My sister buys clothes ___ .",
          { answer: "Образец: 1. the bakery\n2. online\n3. at the supermarket\n4. in an online shop" },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-08",
      title: "Диалог в магазине и возврат товара",
      summary: "Разыгрываем диалог в магазине и учимся вежливо вернуть товар: I'd like to return this shirt. It's too small. Can I have a refund?",
      blocks: [
        p(
          "Диалог в магазине состоит из коротких реплик: продавец предлагает помощь (Can I help you?), покупатель говорит, что хочет (I'd like…), спрашивает цену и размер, платит или возвращает товар.",
        ),
        table(
          ["Реплика", "Перевод"],
          [
            { cells: ["Can I help you?", "Я могу вам помочь?"], audio: ["Can I help you?"] },
            { cells: ["Yes, I'd like to return this shirt. It's too small.", "Да, я хотел бы вернуть эту рубашку. Она слишком мала."], audio: ["I'd like to return this shirt. It's too small."] },
            { cells: ["Have you got it in size M?", "У вас есть размер M?"], audio: ["Have you got it in size M?"] },
            { cells: ["Can I have a refund, please?", "Могу я получить возврат денег?"], audio: ["Can I have a refund, please?"] },
            { cells: ["Yes, of course. Here is your receipt.", "Да, конечно. Вот ваш чек."], audio: ["Yes, of course. Here is your receipt."] },
          ],
        ),
        note(
          "При возврате товара говорим: I'd like to return this… because it's too small / too big / broken. Затем просим возврат денег: Can I have a refund, please? Перед возвратом товар должен быть в упаковке, а чек — у вас.",
        ),
        list([
          "— Can I help you? — Yes, I'd like this backpack, please.",
          "— Can I try it on? — Sure, the fitting room is over there.",
          "— How much is it? — It's 1,500 roubles.",
          "— Can I pay by card? — Yes, of course.",
        ]),
        quiz(
          [
            q("— Can I help you? — ___", ["Yes, I'd like this T-shirt, please.", "Yes, I go to school.", "No, it's too small.", "You are welcome."], 0, "На Can I help you? вежливо отвечаем, что хотим купить."),
            q("Ты хочешь вернуть товар. Что сказать?", ["I'd like to return this shirt, please.", "Can I try it on?", "Have you got it in size M?", "How much is the delivery?"], 0, "Вернуть товар — return: I'd like to return this shirt."),
            q("— Can I have a refund, please? — ___", ["Yes, of course. Here is your receipt.", "No, I'm fine.", "It's 1,500 roubles.", "In two days."], 0, "На просьбу о возврате денег продавец отвечает согласием и просит чек."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй возврат товара",
          "speak",
          "~3 мин",
          "Разыграй диалог в магазине: поздоровайся, скажи, что хочешь вернуть рубашку, объясни причину, попроси возврат денег.",
          { audio: ["Hello! Can I help you?", "Yes, I'd like to return this shirt. It's too small.", "Have you got the receipt?", "Yes, here it is. Can I have a refund, please?", "Yes, of course."] },
        ),
        task(
          "write-1",
          "Вставь реплики",
          "write",
          "~3 мин",
          "Заполни пропуски в диалоге:\nSeller: Can I ___ you?\nCustomer: Yes, I'd like to ___ this shirt. It's too small.\nSeller: Have you got the ___?\nCustomer: Yes. Can I have a ___ , please?\nSeller: Yes, of ___ .",
          { answer: "help; return; receipt; refund; course" },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Что покупатель хочет вернуть? 2) Почему? 3) Что просит покупатель?",
          {
            audio: ["— Can I help you? — I'd like to return this dress. It's too big. — Have you got the receipt? — Yes. Can I have a refund, please?"],
            answer: "1. Платье.\n2. Оно слишком большое.\n3. Возврат денег.",
          },
        ),
      ],
    },
    {
      itemId: "a2-shopping-online-09",
      title: "Пишу отзыв о покупке",
      summary: "Собираем всё вместе: пишем короткий отзыв о покупке в 4–5 предложениях.",
      blocks: [
        p(
          "Отзыв о покупке — это 4–5 предложений: что ты купил(а), где и когда заказал(а), как быстро пришла доставка, понравился ли товар и что ты советуешь другим.",
        ),
        list(
          [
            "1. Что я купил(а): I ordered a new backpack online.",
            "2. Когда пришёл заказ: It arrived in two days.",
            "3. Описание товара: The bag is nice and not expensive.",
            "4. Плюс или минус: It's a bit small, but I like it.",
            "5. Совет другим: I recommend this online shop to everyone.",
          ],
          true,
        ),
        note(
          "В отзыве пригодятся слова: delivery — доставка, discount — скидка, sold out — распродан, out of stock — нет в наличии, leave a review — оставить отзыв. Не забывай прошедшее время: ordered, arrived, was, were.",
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            { cells: ["I order a backpack online.", "I ordered a backpack online."], audio: ["I ordered a backpack online."] },
            { cells: ["It arrive in two days.", "It arrived in two days."], audio: ["It arrived in two days."] },
            { cells: ["I recommend to everyone this shop.", "I recommend this shop to everyone."], audio: ["I recommend this shop to everyone."] },
          ],
        ),
        quiz(
          [
            q("Какое предложение из отзыва о рюкзаке написано без ошибки?", ["I ordered a new backpack online. It arrived in two days.", "I order a new backpack online. It arrived in two days.", "I ordered a new backpack online. It arrive in two days.", "I ordered a new backpack online. It was arrive in two days."], 0, "О покупке в прошлом — Past Simple: ordered, arrived."),
            q("Что нужно сказать, если товар понравился?", ["It's terrible.", "It's great! I like it.", "It's sold out.", "I want a refund."], 1, "Если товар понравился, хвалим его: It's great! I like it."),
            q("Выбери правильное окончание отзыва.", ["I recommend this shop to everyone.", "I recommend to everyone this shop.", "I recommend this shop for everyone.", "I recommend this shop everyone."], 0, "Конструкция: recommend something to someone."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши отзыв о покупке",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений — отзыв о покупке в интернет-магазине: что заказал(а), когда пришла доставка, понравился ли товар, советуешь ли магазин.",
          { answer: "Образец: I ordered a new backpack online. It arrived in two days. The delivery was free. The bag is nice and not expensive. I recommend this online shop to everyone." },
        ),
        task(
          "speak-1",
          "Расскажи о покупке",
          "speak",
          "~2 мин",
          "Расскажи свой отзыв вслух, не подглядывая. Старайся говорить чётко и не забывай окончание -ed у глаголов в прошедшем времени.",
          { audio: ["I ordered a new backpack online.", "It arrived in two days.", "The bag is nice and not expensive.", "I recommend this online shop to everyone."] },
        ),
        task(
          "teacher-1",
          "Проверь отзыв с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи отзыв преподавателю. Проверьте вместе: глаголы в Past Simple, слова order, delivery, discount, review и правильные предлоги.",
        ),
      ],
    },
  ],
};
