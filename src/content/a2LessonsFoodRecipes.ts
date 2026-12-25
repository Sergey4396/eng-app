// Урок A2 · Тема «Еда и рецепты» (food-recipes).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FOOD_RECIPES_LESSON: CourseLesson = {
  slug: "food-recipes",
  title: "Кухня и рецепты",
  subtitle:
    "Учимся готовить по рецепту и говорить о еде: кухонные глаголы, повелительное наклонение, посуда, вкусы, make и do, шаги рецепта, продукты по количеству и рецепт любимого блюда.",
  sections: [
    {
      itemId: "a2-food-recipes-01",
      title: "Кухонные глаголы: cook, boil, fry, bake, cut, mix, add",
      summary: "Знакомимся с основными кухонными глаголами и учимся употреблять их в речи.",
      blocks: [
        p(
          "Готовить еду помогают кухонные глаголы. Они отвечают на вопрос «что делать?»: cook — готовить, boil — кипятить, варить, fry — жарить, bake — печь, запекать, cut — резать, mix — смешивать, add — добавлять.",
        ),
        table(
          ["Глагол", "Перевод", "Пример"],
          [
            { cells: ["cook", "готовить", "My dad cooks dinner every evening."], audio: ["cook", "My dad cooks dinner every evening."] },
            { cells: ["boil", "кипятить, варить", "Boil the eggs for five minutes."], audio: ["boil", "Boil the eggs for five minutes."] },
            { cells: ["fry", "жарить", "Fry the potatoes with oil."], audio: ["fry", "Fry the potatoes with oil."] },
            { cells: ["bake", "печь, запекать", "We bake a cake every Sunday."], audio: ["bake", "We bake a cake every Sunday."] },
            { cells: ["cut", "резать", "Cut the bread, please."], audio: ["cut", "Cut the bread, please."] },
            { cells: ["mix", "смешивать", "Mix the flour and milk."], audio: ["mix", "Mix the flour and milk."] },
            { cells: ["add", "добавлять", "Add some salt to the soup."], audio: ["add", "Add some salt to the soup."] },
          ],
        ),
        note(
          "В рецепте эти глаголы стоят в начале предложения в повелительном наклонении, без частицы to: Boil the water. Cut the onion. Фразы To boil the water в инструкции не используют.",
        ),
        list([
          "boil the water — вскипятить воду; boiled eggs — варёные яйца",
          "fry an egg — пожарить яйцо; fried potatoes — жареная картошка",
          "bake bread — испечь хлеб; baked fish — запечённая рыба",
        ]),
        quiz(
          [
            q("Чтобы сварить яйца, нужно их ___ .", ["fry", "boil", "bake", "mix"], 1, "Варить — boil: boil the eggs."),
            q("Bake the cake in the oven. — Что значит bake?", ["жарить на сковороде", "печь в духовке", "смешивать", "добавлять"], 1, "Bake — печь, запекать в духовке."),
            q("Выбери правильную инструкцию в рецепте.", ["To boil the water.", "Boil the water.", "You boiling the water.", "Boils the water."], 1, "В рецепте — повелительное наклонение без to: Boil the water."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи глагол",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши кухонный глагол из каждого предложения.",
          { audio: ["Boil the water for the pasta.", "Fry the onions in oil.", "Bake the fish for twenty minutes."], answer: "1. boil\n2. fry\n3. bake" },
        ),
        task(
          "write-1",
          "Вставь глагол",
          "write",
          "~2 мин",
          "Вставь подходящий глагол: boil, fry, bake, cut, mix, add.\n1. ___ the eggs for five minutes.\n2. ___ the bread with a knife.\n3. ___ the flour and milk in a bowl.\n4. ___ some salt to the soup.\n5. ___ the potatoes in a frying pan.",
          { answer: "1. Boil\n2. Cut\n3. Mix\n4. Add\n5. Fry" },
        ),
        task(
          "speak-1",
          "Что ты умеешь готовить",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, что ты умеешь или любишь готовить, используя кухонные глаголы.",
          { audio: ["I can cook pasta.", "I fry eggs for breakfast.", "My mum bakes a cake every Sunday."] },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-02",
      title: "Рецепт: повелительное наклонение",
      summary: "Учимся писать шаги рецепта с глаголами в повелительном наклонении: Wash the tomatoes. Cut them into small pieces.",
      blocks: [
        p(
          "Рецепт — это инструкция. В ней глаголы стоят в повелительном наклонении: в начале предложения, без подлежащего и без частицы to. Wash the tomatoes. Cut them into small pieces. Mix with salt and oil.",
        ),
        table(
          ["Шаг", "Пример", "Перевод"],
          [
            { cells: ["помыть", "Wash the vegetables.", "Помой овощи."], audio: ["Wash the vegetables."] },
            { cells: ["нарезать", "Cut them into small pieces.", "Нарежь их на маленькие кусочки."], audio: ["Cut them into small pieces."] },
            { cells: ["положить в миску", "Put the salad into a bowl.", "Положи салат в миску."], audio: ["Put the salad into a bowl."] },
            { cells: ["смешать", "Mix with salt and oil.", "Смешай с солью и маслом."], audio: ["Mix with salt and oil."] },
            { cells: ["подавать", "Serve with fresh bread.", "Подавай со свежим хлебом."], audio: ["Serve with fresh bread."] },
          ],
        ),
        note(
          "В рецепте не нужно подлежащее you. Сначала глагол, потом предмет: Cut two tomatoes (а не Two tomatoes cut). Если просишь вежливо, добавь please: Cut the bread, please.",
        ),
        list([
          "Wash the tomatoes. Then cut them into small pieces.",
          "Put the vegetables into a bowl and add some salt.",
          "Mix everything well and serve with meat or fish.",
        ]),
        quiz(
          [
            q("Выбери правильную фразу для рецепта.", ["Cut the tomatoes into pieces.", "You cut the tomatoes into pieces?", "To cut the tomatoes.", "Tomatoes cut into pieces."], 0, "В рецепте глагол стоит в начале: Cut the tomatoes…"),
            q("— What should I do with the onion? — ___ it into small pieces.", ["Cut", "Cuts", "Cutting", "To cut"], 0, "Инструкция — повелительное наклонение: Cut it into small pieces."),
            q("Какое предложение лишнее в рецепте салата?", ["Wash the tomatoes.", "Cut the cucumber.", "Mix with salt and oil.", "I am eating the salad now."], 3, "В рецепте — инструкции, а не описание того, что я делаю сейчас."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь глаголы в повелительное наклонение",
          "write",
          "~2 мин",
          "Перепиши шаги рецепта правильно:\n1. You wash the tomatoes.\n2. To cut them into pieces.\n3. You mix with salt and oil.\n4. To serve with bread.",
          { answer: "1. Wash the tomatoes.\n2. Cut them into pieces.\n3. Mix with salt and oil.\n4. Serve with bread." },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки в рецепте:\n1. Wash the potatoes and cut they into pieces.\n2. Add some salt and mix at a spoon.\n3. Serve the salad with fresh breads.\n4. Put the vegetables in bowl.",
          { answer: "1. Wash the potatoes and cut them into pieces.\n2. Add some salt and mix with a spoon.\n3. Serve the salad with fresh bread.\n4. Put the vegetables in a bowl." },
        ),
        task(
          "speak-1",
          "Продиктуй рецепт салата",
          "speak",
          "~3 мин",
          "Проговори вслух рецепт простого салата из 4–5 шагов: помыть, нарезать, смешать, добавить соль и масло, подать.",
          { audio: ["Wash the tomatoes and the cucumber.", "Cut them into small pieces.", "Put them in a bowl and mix with salt and oil.", "Serve with fresh bread."] },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-03",
      title: "Посуда и кухонные приборы",
      summary: "Называем посуду на кухне: a pan, a pot, a frying pan, a kettle, a spoon, a knife, a fork.",
      blocks: [
        p(
          "Для готовки нужна посуда: a pan и a pot, a frying pan, a kettle, а также приборы: a spoon, a knife, a fork. Важно различать, где что варят и жарят.",
        ),
        table(
          ["Посуда", "Перевод", "Пример"],
          [
            { cells: ["a pan", "сковорода, низкая кастрюля", "Put the pan on the stove."], audio: ["a pan", "Put the pan on the stove."] },
            { cells: ["a pot", "кастрюля", "Boil the water in a big pot."], audio: ["a pot", "Boil the water in a big pot."] },
            { cells: ["a frying pan", "сковорода", "Fry the eggs in the frying pan."], audio: ["a frying pan", "Fry the eggs in the frying pan."] },
            { cells: ["a kettle", "чайник (для кипячения воды)", "Put the kettle on. Let's make tea."], audio: ["a kettle", "Put the kettle on. Let's make tea."] },
            { cells: ["a spoon", "ложка", "Mix the soup with a spoon."], audio: ["a spoon", "Mix the soup with a spoon."] },
            { cells: ["a knife", "нож", "Cut the bread with a knife."], audio: ["a knife", "Cut the bread with a knife."] },
            { cells: ["a fork", "вилка", "Eat the salad with a fork."], audio: ["a fork", "Eat the salad with a fork."] },
          ],
        ),
        note(
          "Разница: a pot — глубокая кастрюля для супа и макарон, a frying pan — сковорода для жарки. На сковороде — in the frying pan, в кастрюле — in the pot, на плите — on the stove.",
        ),
        list([
          "The water is boiling in the pot.",
          "Cut the bread with a knife and put it on a plate.",
          "The kettle is boiling. — Чайник кипит (вода в чайнике).",
        ]),
        quiz(
          [
            q("Boil the water in a ___ .", ["frying pan", "pot", "kettle", "plate"], 1, "Воду для супа или макарон кипятят в кастрюле — in a pot."),
            q("Fry the eggs in the ___ .", ["pot", "kettle", "frying pan", "cup"], 2, "Яичницу жарят на сковороде — in the frying pan."),
            q("Чем режут хлеб?", ["with a knife", "with a spoon", "with a fork", "with a kettle"], 0, "Хлеб режут ножом — with a knife."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и выпиши посуду",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Выпиши посуду или прибор из каждого предложения.",
          { audio: ["Boil the pasta in a big pot.", "Fry the fish in the frying pan.", "Put the kettle on for tea."], answer: "1. pot\n2. frying pan\n3. kettle" },
        ),
        task(
          "write-1",
          "Вставь посуду или прибор",
          "write",
          "~2 мин",
          "Вставь слово: pot, frying pan, kettle, spoon, knife, fork.\n1. Boil the soup in a ___ .\n2. Fry the potatoes in a ___ .\n3. Cut the meat with a ___ .\n4. Eat the salad with a ___ .\n5. Mix the tea with a ___ .",
          { answer: "1. pot\n2. frying pan\n3. knife\n4. fork\n5. spoon" },
        ),
        task(
          "speak-1",
          "Что стоит у меня на кухне",
          "speak",
          "~2 мин",
          "Расскажи, какая посуда есть у тебя на кухне, и что в ней готовят.",
          { audio: ["We have a big pot. My mum boils soup in it.", "We have a frying pan. I fry eggs in it.", "Our kettle is new."] },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-04",
      title: "Вкусы: sweet, salty, spicy, sour",
      summary: "Описываем вкус блюд прилагательными: sweet, salty, spicy, sour, tasty, delicious.",
      blocks: [
        p(
          "О вкусе еды говорим прилагательными: sweet — сладкий, salty — солёный, spicy — острый, пряный, sour — кислый. Вкусное блюдо называют tasty или delicious.",
        ),
        table(
          ["Прилагательное", "Перевод", "Пример"],
          [
            { cells: ["sweet", "сладкий", "This cake is very sweet."], audio: ["sweet", "This cake is very sweet."] },
            { cells: ["salty", "солёный", "The soup is too salty."], audio: ["salty", "The soup is too salty."] },
            { cells: ["spicy", "острый, пряный", "I like spicy food."], audio: ["spicy", "I like spicy food."] },
            { cells: ["sour", "кислый", "The lemon is sour."], audio: ["sour", "The lemon is sour."] },
            { cells: ["tasty", "вкусный", "This pizza is very tasty."], audio: ["tasty", "This pizza is very tasty."] },
            { cells: ["delicious", "очень вкусный, восхитительный", "The cake is delicious!"], audio: ["delicious", "The cake is delicious!"] },
          ],
        ),
        note(
          "Tasty и delicious — «вкусный», но delicious сильнее: The soup is delicious! — «Суп восхитительный!». Too salty / too sweet значит «слишком солёный / сладкий».",
        ),
        list([
          "sweet: a cake, chocolate, honey, sugar",
          "sour: a lemon, a green apple, vinegar",
          "spicy: chilli, curry, mustard; salty: soup, crisps, cheese",
        ]),
        quiz(
          [
            q("I don't like ___ food. It's too hot for me.", ["sweet", "spicy", "sour", "salty"], 1, "Острая еда — spicy; «too hot» подсказывает остроту."),
            q("The soup is too ___ . Add some water.", ["salty", "sweet", "sour", "fresh"], 0, "Если суп пересолен, он too salty."),
            q("A lemon is ___ .", ["sweet", "salty", "sour", "spicy"], 2, "Лимон кислый — sour."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь прилагательное вкуса",
          "write",
          "~2 мин",
          "Вставь слово: sweet, salty, spicy, sour, delicious.\n1. I love ___ food with chilli.\n2. The lemon is very ___ .\n3. This cake is too ___ . Put less sugar next time.\n4. The soup is too ___ . Add some water.\n5. Try this cake! It's ___ !",
          { answer: "1. spicy\n2. sour\n3. sweet\n4. salty\n5. delicious" },
        ),
        task(
          "speak-1",
          "Какие вкусы я люблю",
          "speak",
          "~2 мин",
          "Расскажи, какие вкусы ты любишь и не любишь, и приведи примеры блюд.",
          { audio: ["I like sweet food. I love cakes and honey.", "I don't like sour food. Lemons are too sour for me.", "I like a little spicy food."] },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждой строке одно слово лишнее по смыслу. Найди его:\n1. sweet, salty, sour, kettle\n2. lemon, cake, honey, sugar\n3. delicious, tasty, spicy, frying pan",
          { answer: "1. kettle — это посуда, а не вкус\n2. lemon — это кислый продукт, остальные сладкие\n3. frying pan — это посуда, а не вкус" },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-05",
      title: "Make и do в теме еды",
      summary: "Различаем устойчивые сочетания с make (make a cake, make a sandwich) и do (do the cooking, do the washing-up).",
      blocks: [
        p(
          "Глаголы make и do оба значат «делать», но с едой есть устойчивые сочетания. Make — «готовить, создавать что-то»: make a cake, make a sandwich, make breakfast. Do — «заниматься работой»: do the cooking, do the washing-up.",
        ),
        table(
          ["Сочетание", "Перевод", "Пример"],
          [
            { cells: ["make a cake", "испечь пирог", "My mum makes a cake every Sunday."], audio: ["make a cake", "My mum makes a cake every Sunday."] },
            { cells: ["make a sandwich", "сделать бутерброд", "I can make a sandwich in two minutes."], audio: ["make a sandwich", "I can make a sandwich in two minutes."] },
            { cells: ["make breakfast", "приготовить завтрак", "Dad makes breakfast for us."], audio: ["make breakfast", "Dad makes breakfast for us."] },
            { cells: ["do the cooking", "готовить, заниматься готовкой", "It's my turn to do the cooking today."], audio: ["do the cooking", "It's my turn to do the cooking today."] },
            { cells: ["do the washing-up", "мыть посуду", "I do the washing-up after dinner."], audio: ["do the washing-up", "I do the washing-up after dinner."] },
            { cells: ["do the shopping", "ходить за покупками", "We do the shopping on Saturdays."], audio: ["do the shopping", "We do the shopping on Saturdays."] },
          ],
        ),
        note(
          "С готовыми блюдами и напитками используем make: make a cake, make soup, make tea, make coffee. С работой по дому — do: do the cooking, do the washing-up. Не говори do a cake.",
        ),
        list([
          "make: make a cake, make a sandwich, make a salad, make soup, make tea",
          "do: do the cooking, do the washing-up, do the shopping, do your homework",
          "Типичная ошибка: I do a cake. → I make a cake.",
        ]),
        quiz(
          [
            q("My sister ___ a cake for my birthday every year.", ["does", "makes", "do", "making"], 1, "Пирог пекут — make a cake; my sister → makes."),
            q("After dinner I usually ___ the washing-up.", ["make", "do", "cook", "bake"], 1, "Мыть посуду — do the washing-up."),
            q("Выбери правильное словосочетание с make или do.", ["do a sandwich", "make a sandwich", "do a cake", "make the washing-up"], 1, "Бутерброд делают — make a sandwich; посуду моют — do the washing-up."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь make или do",
          "write",
          "~2 мин",
          "Вставь make или do в нужной форме:\n1. I ___ a sandwich for lunch.\n2. My brother ___ the washing-up every evening.\n3. She ___ a cake for the party.\n4. We ___ the shopping on Sundays.\n5. Dad ___ breakfast on Saturdays.",
          { answer: "1. make\n2. does\n3. makes\n4. do\n5. makes" },
        ),
        task(
          "speak-1",
          "Кто что делает дома",
          "speak",
          "~2 мин",
          "Расскажи, кто в семье готовит, моет посуду и ходит за продуктами, используя make и do.",
          { audio: ["My mum does the cooking on weekdays.", "My dad makes breakfast on Sundays.", "I do the washing-up after dinner."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. My mum does a cake every Sunday.\n2. I make the washing-up after dinner.\n3. Let's make the shopping together.\n4. Dad does a sandwich for me.",
          { answer: "1. My mum makes a cake every Sunday.\n2. I do the washing-up after dinner.\n3. Let's do the shopping together.\n4. Dad makes a sandwich for me." },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-06",
      title: "Порядковые слова в рецепте: first, then, next, finally",
      summary: "Учимся связывать шаги рецепта словами first, then, next, finally и after that.",
      blocks: [
        p(
          "В рецепте шаги идут по порядку. Слова-связки помогают показать последовательность: first (сначала), then (затем), next (далее), finally (наконец). Они стоят в начале предложения и выделяются запятой.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["First,", "сначала", "First, boil the water."], audio: ["First, boil the water."] },
            { cells: ["Then,", "затем", "Then, add the pasta and cook it for ten minutes."], audio: ["Then, add the pasta and cook it for ten minutes."] },
            { cells: ["Next,", "потом, далее", "Next, put the pasta on a plate."], audio: ["Next, put the pasta on a plate."] },
            { cells: ["Finally,", "наконец", "Finally, mix it with cheese and serve."], audio: ["Finally, mix it with cheese and serve."] },
          ],
        ),
        note(
          "After that тоже значит «после этого»: After that, add the sauce. В рецепте эти слова не требуют подлежащего: First, boil the water (а не First you boil the water — короче и естественнее).",
        ),
        list([
          "First, wash the vegetables.",
          "Then, cut them into pieces.",
          "Next, put them in a pot.",
          "Finally, boil them for ten minutes and serve.",
        ]),
        quiz(
          [
            q("___ , wash the potatoes. ___ , cut them into pieces.", ["First / Then", "Then / First", "Finally / Next", "Next / First"], 0, "Сначала — First, затем — Then."),
            q("Какое слово показывает последний шаг рецепта?", ["First", "Next", "Finally", "Then"], 2, "Finally — «наконец», последний шаг."),
            q("Выбери правильный порядок рецепта.", ["First, cut the potatoes. Then, wash them.", "First, wash the potatoes. Then, cut them.", "First, wash the potatoes? Then cut they.", "Next, wash potatoes. Finally, first cut."], 1, "Сначала моем картошку, затем режем: First… Then…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расставь шаги по порядку",
          "write",
          "~3 мин",
          "Расставь шаги рецепта по порядку и вставь first, then, next, finally:\n___ , boil the water.\n___ , add the pasta.\n___ , cook it for ten minutes.\n___ , serve it with cheese.",
          { answer: "1. First, boil the water.\n2. Then, add the pasta.\n3. Next, cook it for ten minutes.\n4. Finally, serve it with cheese." },
        ),
        task(
          "speak-1",
          "Приготовь бутерброд по шагам",
          "speak",
          "~2 мин",
          "Расскажи, как сделать бутерброд, используя first, then, next, finally.",
          { audio: ["First, take two pieces of bread.", "Then, put some butter on the bread.", "Next, add cheese and a tomato.", "Finally, put the second piece of bread on top and serve."] },
        ),
        task(
          "listen-1",
          "Послушай и определи шаг",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рецепт. Выпиши слова-связки по порядку.",
          { audio: ["First, wash the apples. Then, cut them into pieces. Next, add some sugar. Finally, put the apples in the oven and bake for twenty minutes."], answer: "First, Then, Next, Finally" },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-07",
      title: "Заказываю продукты: сколько нужно",
      summary: "Учимся говорить о количестве продуктов: two kilos of sugar, a carton of milk, a bunch of bananas.",
      blocks: [
        p(
          "В магазине можно попросить продукты в нужном количестве: Can I have two kilos of sugar? I need a carton of milk and a bunch of bananas. После слов количества всегда ставим of.",
        ),
        table(
          ["Сколько", "Перевод", "Пример"],
          [
            { cells: ["Can I have…?", "Можно мне…?", "Can I have two kilos of sugar, please?"], audio: ["Can I have two kilos of sugar, please?"] },
            { cells: ["a kilo of", "килограмм", "We need a kilo of potatoes."], audio: ["a kilo of", "We need a kilo of potatoes."] },
            { cells: ["two kilos of", "два килограмма", "Can I have two kilos of apples?"], audio: ["two kilos of", "Can I have two kilos of apples?"] },
            { cells: ["half a kilo of", "полкило", "I'd like half a kilo of cheese."], audio: ["half a kilo of", "I'd like half a kilo of cheese."] },
            { cells: ["a carton of", "коробка, тетрапак", "I need a carton of milk."], audio: ["a carton of", "I need a carton of milk."] },
            { cells: ["a bunch of", "связка", "A bunch of bananas, please."], audio: ["a bunch of", "A bunch of bananas, please."] },
            { cells: ["a loaf of", "буханка", "We need a loaf of bread."], audio: ["a loaf of", "We need a loaf of bread."] },
          ],
        ),
        note(
          "После количественных слов (a kilo of, a carton of, a bunch of, a loaf of) всегда используем of: two kilos of sugar. В разговорной речи kilogram часто сокращают до kilo.",
        ),
        list([
          "Can I have a kilo of apples, please?",
          "I need a carton of milk and a loaf of bread.",
          "How much is a bunch of bananas? — 120 roubles.",
        ]),
        quiz(
          [
            q("— Can I have two ___ of sugar, please?", ["kilo", "kilos", "kiloes", "kilogram"], 1, "Два килограмма — two kilos of sugar."),
            q("I need a ___ of milk.", ["bunch", "carton", "loaf", "packet"], 1, "Молоко продают в тетрапаке — a carton of milk."),
            q("Выбери правильное словосочетание с количеством продуктов.", ["a bunch of bananas", "a bunch bananas", "a bunch of banana", "a bunch from bananas"], 0, "Связка бананов — a bunch of bananas."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Сделай заказ в магазине",
          "speak",
          "~2 мин",
          "Представь, что ты в магазине. Закажи 4 продукта с количеством: килограмм, два килограмма, полкило, связку или буханку.",
          { audio: ["Can I have a kilo of apples, please?", "I'd like two kilos of potatoes.", "Half a kilo of cheese, please.", "And a loaf of bread."] },
        ),
        task(
          "write-1",
          "Составь список продуктов",
          "write",
          "~3 мин",
          "Напиши список покупок для семейного ужина из 6 продуктов с количеством и упаковками.",
          { answer: "Образец: We need a kilo of potatoes, two kilos of apples, a carton of milk, a loaf of bread, a bunch of bananas and half a kilo of cheese." },
        ),
        task(
          "listen-1",
          "Послушай и запиши покупки",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай диалог. Выпиши, что и сколько покупает покупатель.",
          { audio: ["— Good morning! Can I help you? — Yes, can I have two kilos of sugar and a carton of milk, please? — Sure. Anything else? — No, thank you."], answer: "two kilos of sugar, a carton of milk" },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-08",
      title: "Рассказываю, как приготовить любимое блюдо",
      summary: "Учимся рассказывать о приготовлении любимого блюда в 5–6 предложениях по плану.",
      blocks: [
        p(
          "Когда рассказываем, как приготовить любимое блюдо, используем рецепт из 5–6 предложений: сначала называем блюдо и продукты, потом шаги с first, then, next, finally, и в конце — как подавать.",
        ),
        list(
          [
            "1. Название блюда и продукты: My favourite dish is… You need…",
            "2. Первый шаг: First, wash and cut…",
            "3. Второй шаг: Then, boil / fry / mix…",
            "4. Третий шаг: Next, add some salt and…",
            "5. Последний шаг: Finally, serve with…",
          ],
          true,
        ),
        note(
          "Помни про повелительное наклонение: Wash the potatoes. Cut them into pieces. Fry them with oil. Не забывай слова-упаковки: a packet of, a tin of, a bunch of.",
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            { cells: ["First you wash potatoes.", "First, wash the potatoes."], audio: ["First, wash the potatoes."] },
            { cells: ["Cut they into pieces.", "Cut them into pieces."], audio: ["Cut them into pieces."] },
            { cells: ["Then add salt and mix at a spoon.", "Then add salt and mix with a spoon."], audio: ["Then add salt and mix with a spoon."] },
          ],
        ),
        quiz(
          [
            q("Какое предложение о картошке из рецепта написано без ошибки?", ["First, wash the potatoes and cut them into pieces.", "First, wash the potatoes and cut they into pieces.", "First, you wash the potatoes and cutting them.", "First wash the potatoes and cut them into pieces?"], 0, "Повелительное наклонение без to и подлежащего, местоимение them после cut."),
            q("Как закончить рассказ о приготовлении супа?", ["Serve the soup with fresh bread.", "Wash the soup in the sink.", "Peel the soup.", "Cut the soup into pieces."], 0, "В конце рецепта блюдо подают на стол: Serve the soup with fresh bread."),
            q("Выбери правильное слово: «Then, add some salt and mix ___ a spoon.»", ["on", "with", "in", "at"], 1, "Смешивать чем-то — with a spoon."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи рецепт любимого блюда",
          "speak",
          "~3 мин",
          "Расскажи 5–6 предложениями, как приготовить твоё любимое блюдо: продукты, шаги с first, then, next, finally, как подавать.",
          { audio: ["My favourite dish is fried potatoes.", "You need potatoes, oil and some salt.", "First, wash the potatoes and peel them.", "Then, cut them into pieces.", "Next, fry them with oil for ten minutes.", "Finally, add some salt and serve with salad."] },
        ),
        task(
          "write-1",
          "Соедини шаги рецепта",
          "write",
          "~3 мин",
          "Соедини начало и конец каждого шага:\n1. First, wash…   a) …add some salt.\n2. Then, cut…   b) …serve with fresh bread.\n3. Next, …   c) …the potatoes.\n4. Finally, …   d) …them into pieces.",
          { answer: "1 — c\n2 — d\n3 — a\n4 — b" },
        ),
        task(
          "listen-1",
          "Послушай рецепт и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рецепт. Ответь: 1) Какие продукты нужны? 2) Сколько минут жарить? 3) С чем подавать?",
          {
            audio: ["My favourite dish is fried potatoes. You need five potatoes, some oil and salt. First, wash and peel the potatoes. Then, cut them into pieces. Next, fry them with oil for ten minutes. Finally, add some salt and serve with vegetables."],
            answer: "1. Пять картофелин, масло и соль.\n2. Десять минут.\n3. С овощами.",
          },
        ),
      ],
    },
    {
      itemId: "a2-food-recipes-09",
      title: "Пишу рецепт любимого блюда",
      summary: "Собираем всё вместе: пишем рецепт любимого блюда из 5–6 предложений.",
      blocks: [
        p(
          "Рецепт любимого блюда — это 5–6 предложений-инструкций. Сначала перечисли продукты, затем шаги по порядку и в конце — как подавать.",
        ),
        list(
          [
            "1. Название: My favourite salad / cake / soup.",
            "2. Ингредиенты: You need… (two tomatoes, a cucumber, some oil).",
            "3. Шаги: First, wash… Then, cut… Next, mix…",
            "4. Финал: Add some salt. Serve with…",
            "5. Совет или мнение: It's easy and very tasty!",
          ],
          true,
        ),
        note(
          "Перед сдачей проверь: 1) глаголы в повелительном наклонении без to; 2) слова-связки first, then, next, finally; 3) прилагательные вкуса salty, sweet, sour, spicy; 4) артикли a / an и слова количества: two tomatoes, a cucumber, some oil.",
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            { cells: ["You need two tomato and a cucumber.", "You need two tomatoes and a cucumber."], audio: ["You need two tomatoes and a cucumber."] },
            { cells: ["First, wash the vegetables?", "First, wash the vegetables."], audio: ["First, wash the vegetables."] },
            { cells: ["Mix them and serve at bread.", "Mix them and serve with bread."], audio: ["Mix them and serve with bread."] },
          ],
        ),
        quiz(
          [
            q("Какое предложение о продуктах для салата написано без ошибки?", ["You need two tomatoes, a cucumber and some oil.", "You need two tomato, a cucumber and some oil.", "You need two tomatoes, a cucumber and any oil.", "You need two tomatoes and cucumber."], 0, "После two — множественное tomatoes; some oil — немного масла."),
            q("Что нужно добавить в рецепт, чтобы шаги шли по порядку?", ["Слова first, then, next, finally", "Глагол be в каждое предложение", "Слово please в конце", "Местоимение I"], 0, "Слова first, then, next, finally показывают порядок шагов."),
            q("Выбери правильную концовку рецепта.", ["Serve the salad with fresh bread.", "Serve the salad on fresh bread?", "Serve the salad in fresh bread.", "Serve the salad with fresh breads."], 0, "«Подавать с чем-то» — serve with; bread неисчисляемое, без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рецепт любимого блюда",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений — рецепт любимого блюда: название, продукты, шаги с first, then, next, finally, как подавать. Используй не меньше трёх кухонных глаголов.",
          { answer: "Образец: My favourite salad. You need two tomatoes, a cucumber, some oil and salt. First, wash the vegetables. Then, cut them into small pieces. Next, put them in a bowl, add some salt and mix with oil. Finally, serve with fresh bread. It's easy and very tasty!" },
        ),
        task(
          "speak-1",
          "Прочитай и перескажи рецепт",
          "speak",
          "~2 мин",
          "Прочитай свой рецепт вслух 2 раза: медленно и в обычном темпе. Затем перескажи его по памяти.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
        task(
          "teacher-1",
          "Проверь рецепт с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи рецепт преподавателю. Проверьте вместе: повелительное наклонение, слова-связки, вкусы, артикли и слова количества (a packet of, a jar of, a bunch of).",
        ),
      ],
    },
  ],
};
