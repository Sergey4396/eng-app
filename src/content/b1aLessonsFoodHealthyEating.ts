// Урок B1.1 · Тема «Здоровое питание и диеты» (food-healthy-eating).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FOOD_HEALTHY_EATING_LESSON: CourseLesson = {
  slug: "food-healthy-eating",
  title: "Здоровое питание и диеты",
  subtitle:
    "Учимся говорить о цели (to, in order to, so that), о здоровом и вредном питании, диетах, способах приготовления и порциях, даём советы с should и рассказываем о своих пищевых привычках и меню на день.",
  sections: [
    {
      itemId: "b1a-food-healthy-eating-01",
      title: "Говорю о цели с to, in order to и so that",
      summary: "Учимся отвечать на вопрос «зачем?»: to + глагол, in order to + глагол и so that + подлежащее + глагол.",
      blocks: [
        p(
          "Чтобы сказать, зачем мы что-то делаем, в английском есть три основные конструкции: to + глагол, in order to + глагол и so that + подлежащее + глагол. Выбор зависит от того, насколько формальна речь и есть ли в придаточной части своё подлежащее.",
        ),
        table(
          ["Конструкция", "Когда используем", "Пример"],
          [
            ["to + глагол", "простая цель, обычная речь", "I eat fruit every day to stay healthy."],
            ["in order to + глагол", "то же самое, но более формально и подчёркнуто", "She got up early in order to cook breakfast."],
            ["so that + подлежащее + глагол (часто can / could)", "в придаточной части есть подлежащее", "Eat more vegetables so that you have enough energy."],
            ["so that + подлежащее + don't / can't", "цель «чтобы не…»", "I drink water instead of cola so that I don't have problems with my teeth."],
          ],
        ),
        note(
          "После to и in order to глагол стоит в начальной форме: to stay, in order to cook (не to staying, не in order to cooking). После so that — целое предложение с подлежащим и глаголом: so that you can sleep well, so that she doesn't get ill.",
        ),
        list([
          "I drink water to keep fit. — Я пью воду, чтобы оставаться в форме.",
          "We cook at home in order to save money. — Мы готовим дома, чтобы экономить деньги.",
          "I always have breakfast so that I have energy for school. — Я всегда завтракаю, чтобы у меня были силы для школы.",
          "Don't eat sweets before dinner so that you can enjoy your meal. — Не ешь сладкое перед ужином, чтобы получить удовольствие от еды.",
          "I turned off my phone so that I wouldn't be distracted. — Я выключил телефон, чтобы меня не отвлекали.",
        ]),
        quiz(
          [
            q("«Я ем овощи каждый день, чтобы быть здоровым» — выбери правильный вариант.", ["I eat vegetables every day to be healthy.", "I eat vegetables every day to being healthy.", "I eat vegetables every day for to be healthy.", "I eat vegetables every day so that be healthy."], 0, "После to — глагол в начальной форме: to be healthy."),
            q("She got up early ___ cook breakfast for the whole family.", ["for", "in order to", "so that", "to not"], 1, "Перед глаголом cook в начальной форме ставим in order to (или to)."),
            q("Eat more vegetables ___ you have enough energy.", ["so that", "in order to", "to", "for"], 0, "После so that идёт подлежащее you и глагол have — это придаточная часть цели."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два предложения в одно",
          "write",
          "~3 мин",
          "Объедини пары в одно предложение с to / in order to или so that:\n1. I eat fruit every day. I want to stay healthy.\n2. She got up early. She wanted to cook breakfast.\n3. Eat more vegetables. Then you will have enough energy.\n4. I don't eat sweets. I want to keep my teeth healthy.\n5. We cook at home. We want to save money.",
          {
            answer:
              "1. I eat fruit every day to stay healthy.\n2. She got up early in order to cook breakfast.\n3. Eat more vegetables so that you have enough energy.\n4. I don't eat sweets so that I keep my teeth healthy.\n5. We cook at home in order to save money.",
          },
        ),
        task(
          "speak-1",
          "Зачем ты так делаешь",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы полными предложениями с to / in order to / so that:\n1. Why do you drink water every day?\n2. Why do you always have breakfast?\n3. Why do children need fruit and vegetables?",
          {
            audio: [
              "I drink water every day to stay healthy.",
              "I always have breakfast so that I have energy for school.",
              "Children need fruit and vegetables in order to grow well.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I eat fruit every day to staying healthy.\n2. She got up early for to cook breakfast.\n3. Eat more vegetables so that you can enough energy.\n4. I go to bed early so that I can get enough sleep.\n5. We cook at home in order to saving money.",
          {
            answer:
              "1. I eat fruit every day to stay healthy.\n2. She got up early in order to cook breakfast.\n3. Eat more vegetables so that you have enough energy.\n4. Правильно.\n5. We cook at home in order to save money.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-02",
      title: "Слова и фразы о здоровом питании",
      summary: "Осваиваем лексику здорового рациона: a healthy diet, a balanced meal, dairy products, protein, fibre, vitamins, calories.",
      blocks: [
        p(
          "Здоровое питание — это не только «не есть сладкое». В сбалансированном рационе есть белки (protein), клетчатка (fibre), витамины (vitamins), минералы (minerals) и углеводы. Также полезно знать, что такое калории (calories) и молочные продукты (dairy products).",
        ),
        table(
          ["Слово / фраза", "Перевод", "Пример"],
          [
            ["a healthy diet", "здоровое питание", "A healthy diet includes a lot of vegetables and fruit."],
            ["a balanced meal", "сбалансированный приём пищи", "A balanced meal should have vegetables, some protein and a little carbohydrate."],
            ["fresh fruit and vegetables", "свежие фрукты и овощи", "We buy fresh fruit and vegetables at the market."],
            ["dairy products", "молочные продукты", "Milk, cheese and yoghurt are dairy products."],
            ["protein", "белок", "Chicken, fish, eggs and beans are rich in protein."],
            ["fibre", "клетчатка", "Wholegrain bread and vegetables give your body enough fibre."],
            ["vitamins and minerals", "витамины и минералы", "Fresh fruit and vegetables are full of vitamins and minerals."],
            ["calories", "калории", "Fizzy drinks contain a lot of empty calories."],
          ],
        ),
        note(
          "Protein, fibre и food — неисчисляемые существительные: Protein is important for your muscles. Dairy products и vegetables — во множественном числе: Dairy products are good for your bones. Слово calories обычно тоже во множественном числе: a lot of calories.",
        ),
        list([
          "A healthy diet includes fresh fruit and vegetables. — Здоровое питание включает свежие фрукты и овощи.",
          "Chicken, fish and eggs give us protein. — Курица, рыба и яйца дают нам белок.",
          "Wholegrain bread and vegetables are rich in fibre. — Цельнозерновой хлеб и овощи богаты клетчаткой.",
          "Vitamins and minerals help your body work well. — Витамины и минералы помогают организму работать хорошо.",
          "Milk, cheese and yoghurt are dairy products. — Молоко, сыр и йогурт — молочные продукты.",
        ]),
        quiz(
          [
            q("Chicken, fish and beans are rich in ___.", ["fibre", "protein", "calories", "sugar"], 1, "Белок — protein: мясо, рыба, яйца и бобовые богаты белком."),
            q("Milk, cheese and yoghurt are ___.", ["fresh vegetables", "dairy products", "junk food", "sugary drinks"], 1, "Молочные продукты — dairy products."),
            q("Fruit and vegetables are full of ___ that help your body work well.", ["calories", "vitamins", "fat", "salt"], 1, "Фрукты и овощи богаты витаминами."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слова о здоровом питании",
          "write",
          "~3 мин",
          "Вставь подходящие слова: fibre, dairy products, protein, calories, vitamins, healthy diet.\n1. ___ like milk and cheese are good for your bones.\n2. Wholegrain bread and vegetables are rich in ___.\n3. A ___ includes a lot of fresh fruit and vegetables.\n4. Fish and eggs give you ___.\n5. Fresh fruit and vegetables are full of ___.\n6. Fizzy drinks contain a lot of empty ___.",
          {
            answer:
              "1. Dairy products\n2. fibre\n3. healthy diet\n4. protein\n5. vitamins\n6. calories",
          },
        ),
        task(
          "listen-1",
          "Послушай и определи тему",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши, о каком продукте питания или веществе идёт речь: protein, dairy products, fibre, vitamins.",
          {
            audio: [
              "It helps your muscles grow. You can find it in fish, eggs and beans.",
              "These include milk, cheese and yoghurt. They are good for your bones.",
              "It helps your stomach work well. You can find it in wholegrain bread and vegetables.",
              "These are found in fruit and vegetables. They help your body work well.",
            ],
            answer: "1. protein\n2. dairy products\n3. fibre\n4. vitamins",
          },
        ),
        task(
          "speak-1",
          "Что входит в здоровое питание",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями, что, по твоему мнению, входит в здоровое питание. Используй слова: a healthy diet, a balanced meal, vegetables, protein, dairy products.",
          {
            audio: [
              "In my opinion, a healthy diet includes a lot of fresh fruit and vegetables.",
              "A balanced meal should have some protein, for example fish or chicken.",
              "Dairy products are good for your bones.",
              "I also try to eat food with a lot of fibre.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-03",
      title: "Вредные и полезные привычки в еде",
      summary: "Учимся говорить о привычках: junk food, sugary drinks, fizzy drinks, snacks; cut down on sugar, give up fizzy drinks, eat out.",
      blocks: [
        p(
          "Привычки в еде бывают полезными и вредными. К вредной еде относят junk food (фастфуд, чипсы, сладости), sugary drinks (сладкие напитки) и fizzy drinks (газировку). Полезные привычки — есть больше овощей и фруктов, меньше есть вне дома и сокращать количество сахара.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["junk food", "вредная еда (фастфуд, снеки)", "Junk food is high in fat, sugar and salt."],
            ["sugary drinks", "сладкие напитки", "Sugary drinks are bad for your teeth."],
            ["fizzy drinks", "газированные напитки", "She has decided to give up fizzy drinks."],
            ["cut down on", "сократить потребление", "I'm trying to cut down on sugar."],
            ["give up", "бросить, отказаться совсем", "He gave up coffee and now he drinks green tea."],
            ["eat out", "есть в кафе или ресторане", "We don't eat out very often because it's expensive."],
          ],
        ),
        note(
          "После cut down on и give up ставим существительное или глагол с -ing: cut down on sweets, cut down on eating sweets; give up fizzy drinks, give up drinking coffee. Give up — «бросить совсем», cut down on — «сократить, но не обязательно бросать».",
        ),
        list([
          "I'm trying to cut down on sugar. — Я стараюсь сократить потребление сахара.",
          "She gave up fizzy drinks last month. — В прошлом месяце она отказалась от газировки.",
          "We don't eat out very often because it's expensive. — Мы не очень часто едим в кафе, потому что это дорого.",
          "Instead of a sugary drink, I have a glass of water with lemon. — Вместо сладкого напитка я пью стакан воды с лимоном.",
          "I try not to eat junk food more than once a week. — Я стараюсь есть вредную еду не чаще раза в неделю.",
        ]),
        quiz(
          [
            q("Что значит выражение cut down on?", ["полностью отказаться от чего-то", "сократить потребление чего-то", "есть больше чего-то", "готовить дома"], 1, "Cut down on — сократить, уменьшить количество чего-либо."),
            q("Выбери правильное предложение с give up.", ["He gave up to drink coffee.", "He gave up drinking coffee.", "He gave up drink coffee.", "He gave up for drinking coffee."], 1, "После give up — глагол с -ing: give up drinking coffee."),
            q("Врач советует тебе есть меньше сахара. Как сказать это с cut down on?", ["You should cut down on sugar.", "You should give up sugar.", "You should cut sugar down on.", "You should cut down sugar."], 0, "Cut down on + существительное: cut down on sugar."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Полезная или вредная привычка",
          "write",
          "~3 мин",
          "Напиши фразой, полезная привычка или вредная, и исправь вредные привычки на полезные:\n1. skip breakfast\n2. eat fruit every day\n3. drink fizzy drinks every day\n4. eat out three times a week\n5. eat junk food every evening\n6. have a glass of water instead of cola",
          {
            answer:
              "1. Вредная. → You shouldn't skip breakfast. Have a healthy breakfast every day.\n2. Полезная.\n3. Вредная. → Give up fizzy drinks and drink water.\n4. Вредная. → Eat out less often and cook at home.\n5. Вредная. → Cut down on junk food.\n6. Полезная.",
          },
        ),
        task(
          "speak-1",
          "Мои вредные и полезные привычки",
          "speak",
          "~2 мин",
          "Расскажи о трёх своих привычках в еде: одна полезная, две вредные. Используй cut down on, give up, eat out, junk food.",
          {
            audio: [
              "I have a good habit: I eat fruit every day.",
              "I have a bad habit: I drink too many sugary drinks. I'm trying to cut down on them.",
              "We eat out a lot at the weekend.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и выбери ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай советы. Напиши, о чём говорится: junk food, sugary drinks, eating out или skipping breakfast.",
          {
            audio: [
              "Try not to eat burgers and chips too often.",
              "Remember that cola and sweet juice are bad for your teeth.",
              "You can cook at home more often. Restaurants are expensive.",
              "You shouldn't go to school on an empty stomach.",
            ],
            answer: "1. junk food\n2. sugary drinks\n3. eating out\n4. skipping breakfast",
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-04",
      title: "Говорю о диетах и предпочтениях в еде",
      summary: "Учимся рассказывать о диетах и ограничениях: vegetarian, vegan, gluten-free, low-fat, organic, be on a diet.",
      blocks: [
        p(
          "У людей бывают разные предпочтения и ограничения в еде. Кто-то не ест мясо (vegetarian), кто-то отказывается от всей пищи животного происхождения (vegan), кто-то не может есть глютен (gluten-free) или выбирает маложирные (low-fat) и органические (organic) продукты. А кто-то просто «сидит на диете».",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            ["vegetarian", "вегетарианец; не ест мясо и рыбу", "My aunt is a vegetarian, so she doesn't eat meat or fish."],
            ["vegan", "веган; не ест ничего животного происхождения", "A vegan doesn't eat milk, cheese, eggs or honey."],
            ["gluten-free", "без глютена", "This bread is gluten-free, so it's safe for people with a gluten allergy."],
            ["low-fat", "обезжиренный, с низким содержанием жира", "I usually buy low-fat milk and yoghurt."],
            ["organic", "органический, экологически чистый", "Organic vegetables are more expensive, but they taste better."],
            ["be on a diet", "сидеть на диете", "My sister is on a diet, so she doesn't eat sweets."],
          ],
        ),
        note(
          "Vegetarian не ест мясо и рыбу, но может есть молочные продукты и яйца. Vegan не ест ничего животного происхождения: ни мяса, ни рыбы, ни молока, ни сыра, ни яиц, ни мёда. Если у человека аллергия или непереносимость, говорим: He has a food allergy. / She is lactose intolerant.",
        ),
        list([
          "My cousin is a vegetarian, so she doesn't eat meat or fish. — Моя двоюродная сестра вегетарианка, поэтому она не ест мясо и рыбу.",
          "A vegan diet includes only plant-based food. — Веганский рацион включает только растительную пищу.",
          "Do you have any gluten-free bread? — У вас есть хлеб без глютена?",
          "I prefer low-fat yoghurt. — Я предпочитаю обезжиренный йогурт.",
          "He is lactose intolerant, so he doesn't drink milk. — У него непереносимость лактозы, поэтому он не пьёт молоко.",
        ]),
        quiz(
          [
            q("Кто не ест ничего животного происхождения: ни мяса, ни рыбы, ни молока, ни яиц?", ["a vegetarian", "a vegan", "a person on a diet", "a person with a gluten allergy"], 1, "Vegan не ест никакой пищи животного происхождения; vegetarian может есть молочные продукты и яйца."),
            q("В кофейне ты не ешь глютен. Какую еду попросить?", ["low-fat food", "organic food", "gluten-free food", "spicy food"], 2, "Без глютена — gluten-free."),
            q("Выбери правильное предложение о диете.", ["She is on a diet, so she doesn't eat sweets.", "She is in a diet, so she doesn't eat sweets.", "She is on diet, so she doesn't eat sweets.", "She on a diet, so she doesn't eat sweets."], 0, "Сидеть на диете — be on a diet, с глаголом be: She is on a diet."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери слово",
          "write",
          "~3 мин",
          "Вставь подходящее слово: vegetarian, vegan, gluten-free, low-fat, organic, on a diet.\n1. My friend doesn't eat meat, but she eats fish and eggs. She is a ___.\n2. We buy ___ vegetables because we want to eat healthy food.\n3. This cake is ___, so it has no butter or cream.\n4. He doesn't eat bread if it isn't ___ because he has a gluten allergy.\n5. My sister is ___ because she wants to lose weight.\n6. A ___ doesn't eat cheese or yoghurt.",
          {
            answer:
              "1. vegetarian\n2. organic\n3. low-fat\n4. gluten-free\n5. on a diet\n6. vegan",
          },
        ),
        task(
          "speak-1",
          "Твои предпочтения в еде",
          "speak",
          "~2 мин",
          "Расскажи 3–4 предложениями о своих предпочтениях в еде: что ты любишь, что не ешь и почему, есть ли у тебя ограничения или диета.",
          {
            audio: [
              "I love pasta and pizza, but I try to eat them less often.",
              "I don't eat meat, so I'm a vegetarian.",
              "I prefer low-fat milk and organic vegetables.",
              "I have a friend who is a vegan, so we often cook plant-based dishes together.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Запомни пары слов",
          "repeat",
          "~2 мин за подход",
          "Проговори вслух пары слов с переводом: vegetarian — вегетарианец, vegan — веган, gluten-free — без глютена, low-fat — обезжиренный, organic — органический, be on a diet — сидеть на диете. Повтори через день.",
          { repeat: "2 подхода: сегодня и через 1 день." },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-05",
      title: "Описываю способ приготовления блюда",
      summary: "Учимся называть способы приготовления: boil, fry, bake, grill, steam, chop, mix, add и описывать рецепт по шагам.",
      blocks: [
        p(
          "Чтобы рассказать, как готовить блюдо, нужно знать глаголы способа приготовления: boil (варить), fry (жарить), bake (запекать в духовке), grill (готовить на гриле), steam (готовить на пару). Для здорового питания лучше выбирать grill, steam, bake и boil, а не fry.",
        ),
        table(
          ["Глагол", "Перевод", "Пример"],
          [
            ["boil", "варить, кипятить", "Boil the eggs for five minutes."],
            ["fry", "жарить (на масле)", "Fry the potatoes in a little oil."],
            ["bake", "запекать, выпекать (в духовке)", "Bake the cake in the oven for thirty minutes."],
            ["grill", "готовить на гриле", "Grill the chicken for fifteen minutes."],
            ["steam", "готовить на пару", "Steam the vegetables for ten minutes."],
            ["chop", "резать, рубить на кусочки", "Chop the vegetables into small pieces."],
            ["mix", "смешивать", "Mix the eggs and milk in a bowl."],
            ["add", "добавлять", "Add a little salt and mix again."],
          ],
        ),
        note(
          "Bake — запекать в духовке (чаще выпечку и блюда в форме), roast — запекать мясо или овощи в духовке. Steam — готовить на пару, /stiːm/. Chop — резать на кусочки: chop the onions. После first, then, after that, finally глагол ставим в повелительное наклонение (начальную форму без to): First, boil the rice. Then, chop the vegetables.",
        ),
        list([
          "First, boil the rice for fifteen minutes. — Сначала вари рис пятнадцать минут.",
          "Then, chop the vegetables and fry them for five minutes. — Затем нарежь овощи и жарь их пять минут.",
          "After that, steam the fish for ten minutes. — После этого готовь рыбу на пару десять минут.",
          "Finally, mix everything together and serve. — Наконец, всё перемешай и подай на стол.",
          "For a healthy dinner, grill the chicken and steam the vegetables. — Для здорового ужина приготовь курицу на гриле и овощи на пару.",
        ]),
        quiz(
          [
            q("Как сказать «приготовить овощи на пару»?", ["fry the vegetables", "steam the vegetables", "chop the vegetables", "bake the vegetables"], 1, "На пару — steam."),
            q("Где мы запекаем пирог?", ["in a frying pan", "in the oven", "in a bowl", "on the grill"], 1, "Bake — запекать в духовке, in the oven."),
            q("Что значит глагол chop?", ["смешивать", "добавлять", "нарезать на кусочки", "кипятить"], 2, "Chop — рубить, нарезать на кусочки: chop the onions."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рецепт по шагам",
          "write",
          "~4 мин",
          "Напиши 5–6 шагов рецепта овощного супа или салата, используя first, then, after that, finally и глаголы chop, boil, add, mix, steam.",
          {
            answer:
              "Образец: First, chop the vegetables into small pieces. Then, boil some water in a big pan. After that, add the vegetables and boil them for fifteen minutes. Finally, add a little salt and mix everything together. Serve the soup with fresh bread.",
          },
        ),
        task(
          "speak-1",
          "Как приготовить твоё любимое блюдо",
          "speak",
          "~3 мин",
          "Расскажи вслух, как приготовить твоё любимое блюдо (5–6 шагов). Используй глаголы: chop, boil / fry / bake / grill / steam, add, mix.",
          {
            audio: [
              "First, chop the vegetables and the chicken.",
              "Then, fry the chicken in a little oil for ten minutes.",
              "After that, add the vegetables and mix everything.",
              "Finally, steam the rice for fifteen minutes and serve.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждой строке одно слово не подходит по смыслу. Найди его:\n1. boil, fry, bake, chop\n2. grill, steam, roast, mix\n3. oven, pan, bowl, recipe",
          {
            answer:
              "1. chop (это способ нарезки, а не приготовления)\n2. mix (это смешивание, а не способ тепловой обработки)\n3. recipe (это рецепт, а не посуда)",
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-06",
      title: "Говорю о количестве и порциях",
      summary: "Учимся называть порции и количество еды: a portion, a serving, a slice, a bowl of salad, a glass of water, a handful of nuts.",
      blocks: [
        p(
          "С неисчисляемыми продуктами (вода, хлеб, салат, рис) количество считают с помощью слов-порций: a glass of water, a bowl of salad, a slice of bread, a handful of nuts. Чтобы сказать, много это или мало, добавляют прилагательные: a big bowl, a small glass, a few slices.",
        ),
        table(
          ["Выражение", "Перевод", "Пример"],
          [
            ["a portion", "порция", "Restaurant portions are often too big for me."],
            ["a serving", "порция, подача (в рецепте, на упаковке)", "One serving of this cereal contains ten grams of sugar."],
            ["a slice of", "ломтик, кусок (хлеба, сыра, мяса)", "I had two slices of bread with cheese for breakfast."],
            ["a bowl of", "миска, тарелка (супа, салата, риса)", "I usually have a bowl of salad for lunch."],
            ["a glass of", "стакан (воды, сока, молока)", "Drink a glass of water after breakfast."],
            ["a handful of", "горсть (орехов, ягод)", "Add a handful of nuts to your salad."],
            ["a piece of", "кусок, штука (фрукта, торта)", "Would you like a piece of cake?"],
          ],
        ),
        note(
          "С исчисляемыми продуктами слово-порция не нужно: an apple, two apples, three eggs. Но если мы не называем, какой именно это фрукт, говорим a piece of fruit; также a slice of bread, a glass of milk. В вопросе о количестве: How much water do you drink? (неисчисляемое) / How many apples do you eat? (исчисляемое).",
        ),
        list([
          "For breakfast I usually have a bowl of porridge and a glass of milk. — На завтрак у меня обычно миска овсянки и стакан молока.",
          "Add a handful of nuts to your salad. — Добавь в салат горсть орехов.",
          "I ate two slices of bread with cheese. — Я съел два ломтика хлеба с сыром.",
          "One serving of this cereal contains ten grams of sugar. — В одной порции этих хлопьев десять граммов сахара.",
          "Would you like a piece of fruit? — Хочешь фрукт?",
        ]),
        quiz(
          [
            q("Что говорят, когда хотят предложить одно яблоко или один банан, не называя продукт?", ["a piece of fruit", "a glass of fruit", "a slice of fruit", "a bowl of fruit"], 0, "A piece of fruit — один фрукт, когда не уточняем какой."),
            q("Drink a ___ of water after breakfast.", ["piece", "slice", "glass", "handful"], 2, "Стакан воды — a glass of water."),
            q("I had two ___ of bread with cheese.", ["glasses", "slices", "bowls", "servings"], 1, "Ломтики хлеба — slices of bread."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слово-порцию",
          "write",
          "~3 мин",
          "Вставь подходящее слово: glass, bowl, slice, handful, portion, serving.\n1. I usually have a ___ of salad with my lunch.\n2. Would you like a ___ of juice?\n3. Add a ___ of nuts to the salad.\n4. One ___ of these crisps has 150 calories.\n5. I ate a ___ of bread with butter.\n6. The ___ in this restaurant is too big for me.",
          {
            answer:
              "1. bowl\n2. glass\n3. handful\n4. serving\n5. slice\n6. portion",
          },
        ),
        task(
          "listen-1",
          "Послушай и запиши порции",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши, какое количество еды или напитка названо.",
          {
            audio: [
              "I drink a glass of water before every meal.",
              "For breakfast I eat a bowl of porridge with fruit.",
              "Add a handful of nuts to your salad.",
              "I usually eat two slices of bread with cheese.",
            ],
            answer: "1. a glass of water\n2. a bowl of porridge\n3. a handful of nuts\n4. two slices of bread",
          },
        ),
        task(
          "speak-1",
          "Что ты съел(а) вчера",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями, что ты ел(а) вчера на завтрак, обед и ужин, используя слова-порции: a bowl of, a glass of, a slice of, a handful of, a serving of.",
          {
            audio: [
              "For breakfast I had a bowl of porridge and a glass of milk.",
              "For lunch I ate a bowl of soup and two slices of bread.",
              "As a snack I had a handful of nuts.",
              "For dinner I had a portion of fish with vegetables.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-07",
      title: "Даю советы по здоровому питанию с should / shouldn't",
      summary: "Учимся давать советы и рекомендации по питанию: You should eat more vegetables. You shouldn't skip breakfast.",
      blocks: [
        p(
          "Чтобы дать совет по здоровому питанию, используем should («следует») и shouldn't («не следует»). Например: You should eat more vegetables. You shouldn't skip breakfast. Это мягкий совет, а не строгий приказ.",
        ),
        table(
          ["Ситуация", "Совет", "Перевод"],
          [
            ["Друг не завтракает", "You shouldn't skip breakfast.", "Тебе не следует пропускать завтрак."],
            ["Ест много сладкого", "You should cut down on sweets.", "Тебе стоит сократить сладкое."],
            ["Пьёт газировку каждый день", "You should give up fizzy drinks.", "Тебе стоит отказаться от газировки."],
            ["Часто ест фастфуд", "You should eat out less often.", "Тебе стоит реже есть вне дома."],
            ["Не любит овощи", "You should try new vegetables and fruit.", "Тебе стоит попробовать новые овощи и фрукты."],
            ["Чувствует усталость утром", "You should have a healthy breakfast.", "Тебе стоит полноценно завтракать."],
          ],
        ),
        note(
          "Should не меняется по лицам: I should, he should, she should, we should, they should. После should — глагол в начальной форме без to: You should eat (не should to eat, не should eating). Вопрос: Should I give up coffee? — Yes, you should. / No, you shouldn't.",
        ),
        list([
          "You should eat more vegetables. — Тебе следует есть больше овощей.",
          "You shouldn't skip breakfast. — Тебе не следует пропускать завтрак.",
          "You should drink more water. — Тебе стоит пить больше воды.",
          "Should I cut down on sugar? — Yes, you should. / No, you shouldn't.",
          "You should have a balanced meal with vegetables and protein. — Тебе стоит есть сбалансированную пищу с овощами и белком.",
        ]),
        quiz(
          [
            q("Друг говорит, что никогда не завтракает. Что посоветовать?", ["You should skip breakfast.", "You shouldn't skip breakfast.", "You should to skip breakfast.", "You shouldn't to skip breakfast."], 1, "Пропускать завтрак вредно, поэтому shouldn't skip breakfast."),
            q("You ___ eat more vegetables and fruit.", ["should", "should to", "shoulds", "are should"], 0, "После should — глагол в начальной форме без to."),
            q("— Should I give up fizzy drinks? — Yes, you ___.", ["should", "shouldn't", "do", "are"], 0, "Короткий ответ на вопрос с should: Yes, you should."),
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
          "Дай совет каждому человеку с should или shouldn't:\n1. Tom eats junk food every day.\n2. Anna never eats vegetables.\n3. Mike drinks three cans of cola every day.\n4. Liz doesn't have breakfast before school.\n5. Dan eats out five times a week.",
          {
            answer:
              "1. He should cut down on junk food.\n2. She should eat more vegetables.\n3. He should give up fizzy drinks.\n4. She shouldn't skip breakfast.\n5. He should eat out less often and cook at home.",
          },
        ),
        task(
          "speak-1",
          "Советы для здорового питания",
          "speak",
          "~2 мин",
          "Дай 4–5 советов, как питаться здоровее. Используй should / shouldn't, cut down on, give up, eat more…, drink more…",
          {
            audio: [
              "You should eat more fruit and vegetables.",
              "You shouldn't skip breakfast.",
              "You should cut down on sugar and salt.",
              "You should give up fizzy drinks and drink more water.",
              "You should eat out less often and cook at home.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~3 мин",
          "В советах есть ошибки. Исправь их:\n1. You should to eat more vegetables.\n2. He shoulds drink more water.\n3. You shouldn't skipping breakfast.\n4. Should I to give up sweets?\n5. She should eats more fruit.",
          {
            answer:
              "1. You should eat more vegetables.\n2. He should drink more water.\n3. You shouldn't skip breakfast.\n4. Should I give up sweets?\n5. She should eat more fruit.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-08",
      title: "Рассказываю о своих пищевых привычках",
      summary: "Собираем рассказ из 6–7 предложений: что едим на завтрак, обед и ужин, какие привычки полезные, а какие хотим изменить.",
      blocks: [
        p(
          "Рассказ о пищевых привычках строится по плану: что ты обычно ешь на завтрак, обед и ужин, какие продукты любишь, какие привычки у тебя полезные, а какие вредные и что ты хотел(а) бы изменить. Для привычек используем Present Simple и слова usually, often, sometimes, never.",
        ),
        list(
          [
            "1) Завтрак: For breakfast I usually have porridge with fruit and a glass of milk.",
            "2) Обед: For lunch I eat soup, salad and some chicken.",
            "3) Ужин: For dinner I prefer fish with vegetables.",
            "4) Перекусы: As a snack I have an apple or a handful of nuts.",
            "5) Полезная привычка: I try to drink two litres of water a day.",
            "6) Вредная привычка: I have a sweet tooth, so I eat too many sweets.",
            "7) Что хочу изменить: I'm trying to cut down on sugar and eat out less often.",
          ],
          true,
        ),
        table(
          ["Что сказать", "Полезные фразы"],
          [
            ["Что я обычно ем", "I usually have… for breakfast. / I often eat… for lunch."],
            ["Что я люблю и не люблю", "I love… / I don't eat much… / I prefer home-made food."],
            ["Полезные привычки", "I try to eat… / I always have breakfast because…"],
            ["Вредные привычки", "I have a bad habit: I… / I eat too many sweets."],
            ["Что хочу изменить", "I'm trying to cut down on… / I want to give up…"],
          ],
        ),
        note(
          "Не говори «I am usually have breakfast»: глагол have в Present Simple не требует am. Правильно: I usually have breakfast. Для привычек и расписания — Present Simple: I eat, I don't eat, Do you eat…?",
        ),
        quiz(
          [
            q("Какое предложение о пищевых привычках правильное?", ["I am usually have porridge for breakfast.", "I usually have porridge for breakfast.", "I usually having porridge for breakfast.", "I have usually porridge for breakfast."], 1, "Present Simple: I usually have porridge — без am и без -ing."),
            q("Как сказать «Я стараюсь есть больше овощей»?", ["I try to eat more vegetables.", "I try eat more vegetables.", "I'm trying eat more vegetables.", "I try to eating more vegetables."], 0, "Try + to + глагол: I try to eat."),
            q("Какое предложение говорит о вредной привычке, которую хочется изменить?", ["I always have breakfast.", "I'm trying to cut down on sweets.", "I drink two litres of water a day.", "I eat a lot of vegetables."], 1, "Cut down on sweets — сократить сладкое, это попытка изменить вредную привычку."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о своих пищевых привычках",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своих пищевых привычках по плану в уроке: завтрак, обед, ужин, перекусы, полезная привычка, вредная привычка, что хочешь изменить.",
          {
            answer:
              "Образец: For breakfast I usually have porridge with fruit and a glass of milk. For lunch I eat soup, salad and some chicken. For dinner I prefer fish with vegetables. As a snack I have an apple or a handful of nuts. I try to drink two litres of water a day. I have a sweet tooth, so I eat too many sweets. I'm trying to cut down on sugar and eat out less often.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своих привычках",
          "speak",
          "~3 мин",
          "Расскажи вслух 6–7 предложений о своих пищевых привычках. Постарайся не подглядывать в текст. Используй usually, try to, cut down on, skip breakfast.",
          {
            audio: [
              "For breakfast I usually have porridge with fruit.",
              "I never skip breakfast because it gives me energy.",
              "For lunch I eat soup and salad.",
              "I try to drink two litres of water a day.",
              "I'm trying to cut down on sweets.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Перескажи через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи рассказ о своих пищевых привычках вслух. Через 3 дня добавь два новых предложения о том, что ты уже изменил(а) в своём питании.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-food-healthy-eating-09",
      title: "Пишу короткий текст «Здоровое питание» или меню на день",
      summary: "Пишем 5–6 предложений о здоровом питании или составляем меню на день и объясняем, почему оно полезное.",
      blocks: [
        p(
          "Короткий текст «Здоровое питание» или меню на день пишется по плану: что ты ешь на завтрак, обед, ужин и перекусы; из каких продуктов состоит твой рацион; почему это полезно; какой совет ты дашь другим. Пиши каждое блюдо с новой строки, чтобы меню было удобно читать.",
        ),
        table(
          ["Приём пищи", "Пример меню", "Полезная фраза"],
          [
            ["Breakfast", "porridge with fruit, a glass of milk", "For breakfast I usually have…"],
            ["Lunch", "soup, salad and chicken", "For lunch I eat…"],
            ["Dinner", "fish with vegetables", "For dinner I prefer…"],
            ["Snack", "an apple or a handful of nuts", "As a snack I have…"],
            ["Drinks", "water, green tea", "I drink water instead of fizzy drinks."],
          ],
        ),
        list([
          "For breakfast I eat porridge with fruit and drink a glass of milk. — На завтрак я ем овсянку с фруктами и пью стакан молока.",
          "Lunch is usually soup and salad. — На обед обычно суп и салат.",
          "For dinner I prefer fish with vegetables. — На ужин я предпочитаю рыбу с овощами.",
          "I think this menu is healthy because it has a lot of vegetables, protein and fibre. — Я думаю, это меню полезное, потому что в нём много овощей, белка и клетчатки.",
          "It gives me energy for the whole day. — Это даёт мне энергию на весь день.",
        ]),
        note(
          "В меню на день используем Present Simple и связки first, then, after that, finally. Предлог с приёмами пищи — for: for breakfast, for lunch, for dinner. Не говори «on breakfast» или «in the breakfast».",
        ),
        quiz(
          [
            q("Какое предложение подходит для меню на день?", ["For breakfast I eat porridge with fruit.", "On breakfast I eat porridge with fruit.", "In breakfast I eating porridge with fruit.", "For breakfast I am eat porridge with fruit."], 0, "For breakfast + Present Simple: I eat porridge."),
            q("Как сказать «На обед у меня обычно суп и салат»?", ["On lunch I usually have soup and salad.", "For lunch I usually have soup and salad.", "For lunch I usually has soup and salad.", "In lunch I usually have soup and salad."], 1, "For lunch + I usually have."),
            q("Какая связка подходит для меню на день?", ["After that, I have a snack.", "After that I having a snack.", "After that, I am snack.", "After that, snack I have."], 0, "After that, I have a snack — правильный порядок слов."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь меню на день",
          "write",
          "~5 мин",
          "Напиши меню здорового питания на день (5–6 предложений): завтрак, обед, ужин, перекус и напитки. В конце объясни, почему это меню полезное.",
          {
            answer:
              "Образец: For breakfast I eat porridge with fruit and drink a glass of milk. For lunch I have soup, salad and some chicken. For dinner I prefer fish with vegetables. As a snack I have an apple or a handful of nuts. I drink water and green tea instead of fizzy drinks. I think this menu is healthy because it has protein, fibre and a lot of vitamins.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в меню",
          "check",
          "~3 мин",
          "В тексте о здоровом питании есть ошибки. Найди и исправь их:\n1. On breakfast I usually eat porridge with fruit.\n2. For lunch I have a soup and salad.\n3. I drink a glass of water after breakfast.\n4. I am usually eat fish for dinner.\n5. This menu is healthy because it has a lot of vegetables and protein.",
          {
            answer:
              "1. For breakfast I usually eat porridge with fruit.\n2. For lunch I have soup and salad.\n3. Правильно.\n4. I usually eat fish for dinner.\n5. Правильно.",
          },
        ),
        task(
          "teacher-1",
          "Проверь меню с преподавателем",
          "teacher",
          "~5 мин",
          "Прочитай своё меню или текст о здоровом питании преподавателю. Проверьте вместе: правильные ли предлоги (for breakfast), есть ли глагол в каждом предложении, все ли слова о еде написаны без ошибок.",
        ),
      ],
    },
  ],
};
