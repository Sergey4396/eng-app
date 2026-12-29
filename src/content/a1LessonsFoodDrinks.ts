// Урок A1 · Тема «Кафе, меню и любимые блюда» (food-drinks).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FOOD_DRINKS_LESSON: CourseLesson = {
  slug: "food-drinks",
  title: "Кафе, меню и любимые блюда",
  subtitle:
    "Учимся называть продукты, блюда и напитки, различать исчисляемые и неисчисляемые существительные, использовать some / any и much / many / a lot of, говорить о вкусах и заказывать еду в кафе.",
  sections: [
    {
      itemId: "a1-food-drinks-01",
      title: "Продукты, блюда и напитки",
      summary: "Знакомимся со словами по группам: продукты, блюда, напитки и сладости.",
      blocks: [
        p(
          "Сначала выучим слова по группам: продукты, блюда, напитки и сладости. Так их легче запомнить, а ещё сразу видно, с какими словами можно сказать a, а с какими — нет.",
        ),
        table(
          ["Группа", "Слова", "Пример"],
          [
            { cells: ["Продукты", "bread, cheese, eggs, meat, rice", "I have bread and cheese for breakfast."], audio: ["food", "bread", "cheese", "eggs", "meat", "rice", "I have bread and cheese for breakfast."] },
            { cells: ["Блюда", "soup, salad, pasta, burger, porridge", "She likes soup and salad for lunch."], audio: ["dishes", "soup", "salad", "pasta", "burger", "porridge", "She likes soup and salad for lunch."] },
            { cells: ["Напитки", "juice, tea, coffee, water, milk", "We drink tea and juice in the morning."], audio: ["drinks", "juice", "tea", "coffee", "water", "milk", "We drink tea and juice in the morning."] },
            { cells: ["Сладости", "cake, chocolate, ice cream, biscuits, honey", "Children love ice cream and biscuits."], audio: ["sweets", "cake", "chocolate", "ice cream", "biscuits", "honey", "Children love ice cream and biscuits."] },
          ],
        ),
        note(
          "Перед исчисляемым существительным в единственном числе ставим a или an: a burger, an egg, an apple. Напитки и многие продукты (milk, water, juice, bread, cheese, rice) неисчисляемые: говорим some juice, some bread или a glass of juice.",
        ),
        list([
          "I have porridge and tea for breakfast.",
          "He would like a burger and chips.",
          "Would you like a cup of coffee?",
          "This soup is very tasty.",
        ]),
        quiz(
          [
            q("Какое слово обозначает напиток?", ["cheese", "porridge", "juice", "salad"], 2, "Juice — сок, это напиток."),
            q("Как правильно сказать «Я ем яйцо на завтрак»?", ["I have an egg for breakfast.", "I have a egg for breakfast.", "I have egg for breakfast.", "I have the egg for breakfast."], 0, "Перед гласным звуком ставим an: an egg."),
            q("What is the first meal of the day?", ["breakfast", "lunch", "dinner", "dessert"], 0, "Breakfast — завтрак, первый приём пищи."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Назови продукты по группам",
          "speak",
          "~2 мин",
          "Проговори вслух по 4 слова из каждой группы: продукты, блюда, напитки. Затем составь 2 предложения о том, что ты ешь и пьёшь на завтрак.",
          { audio: ["bread, cheese, eggs, meat, rice", "soup, salad, pasta, burger", "juice, tea, coffee, water, milk", "I have porridge and tea for breakfast."] },
        ),
        task(
          "write-1",
          "Распредели слова по группам",
          "write",
          "~3 мин",
          "Запиши слова в три колонки: продукты (products), напитки (drinks), блюда (dishes).\ncheese, juice, soup, eggs, coffee, salad, meat, tea, porridge, rice, milk, pasta",
          { answer: "Продукты: cheese, eggs, meat, rice\nНапитки: juice, coffee, tea, milk\nБлюда: soup, salad, porridge, pasta" },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три реплики. Ответь: 1) Что человек ест на завтрак? 2) Что заказывает первый покупатель? 3) Что хочет второй покупатель?",
          {
            audio: [
              "I have porridge and tea for breakfast.",
              "Can I have a burger and a glass of juice, please?",
              "I'd like a salad and a cup of coffee.",
            ],
            answer: "1. porridge and tea\n2. a burger and a glass of juice\n3. a salad and a cup of coffee",
          },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-02",
      title: "Исчисляемые и неисчисляемые существительные",
      summary: "Учимся различать то, что можно посчитать, и то, что нельзя, и правильно говорить о количестве.",
      blocks: [
        p(
          "В английском существительные делятся на исчисляемые и неисчисляемые. Исчисляемые можно посчитать: one apple, two apples. Неисчисляемые посчитать поштучно нельзя: milk, water, bread, rice, cheese. У них нет множественного числа, и с ними не ставят a или an.",
        ),
        table(
          ["Исчисляемые", "Пример", "Неисчисляемые", "Пример"],
          [
            { cells: ["an apple", "two apples", "milk", "some milk"], audio: ["an apple", "two apples", "milk", "some milk"] },
            { cells: ["an egg", "three eggs", "bread", "some bread"], audio: ["an egg", "three eggs", "bread", "some bread"] },
            { cells: ["a tomato", "five tomatoes", "rice", "a lot of rice"], audio: ["a tomato", "five tomatoes", "rice", "a lot of rice"] },
            { cells: ["a sandwich", "two sandwiches", "cheese", "a piece of cheese"], audio: ["a sandwich", "two sandwiches", "cheese", "a piece of cheese"] },
          ],
        ),
        note(
          "Чтобы «посчитать» неисчисляемое, используем стакан, чашку, бутылку или кусок: a glass of milk, a cup of tea, a bottle of water, a piece of cheese, a bowl of soup. Само слово после of при этом не меняется: two glasses of milk.",
        ),
        list([
          "tomato → tomatoes, potato → potatoes",
          "sandwich → sandwiches, dish → dishes",
          "a apple → an apple (перед гласным звуком)",
          "a bread → some bread / a piece of bread",
        ]),
        quiz(
          [
            q("Какое существительное неисчисляемое?", ["apple", "egg", "rice", "banana"], 2, "Rice — рис, неисчисляемое: some rice."),
            q("Как сказать «два яблока»?", ["two apple", "two apples", "two apple's", "two a apples"], 1, "Исчисляемое во множественном числе получает -s: two apples."),
            q("Какая фраза со словом bread правильная?", ["a bread", "two breads", "some bread", "many bread"], 2, "Bread — неисчисляемое, поэтому some bread."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Две колонки",
          "write",
          "~2 мин",
          "Раздели слова на две колонки: исчисляемые (countable) и неисчисляемые (uncountable).\napple, milk, egg, bread, tomato, rice, banana, cheese",
          { answer: "Исчисляемые: apple, egg, tomato, banana\nНеисчисляемые: milk, bread, rice, cheese" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I'd like a milk, please.\n2. There are three apple on the plate.\n3. Can I have a bread, please?\n4. She has got two sandwich.\n5. These tomatos are red.",
          {
            answer:
              "1. I'd like some milk, please. (или a glass of milk)\n2. There are three apples on the plate.\n3. Can I have some bread, please?\n4. She has got two sandwiches.\n5. These tomatoes are red.",
          },
        ),
        task(
          "speak-1",
          "Что у тебя есть дома?",
          "speak",
          "~2 мин",
          "Посмотри на кухню или представь свой холодильник и скажи 3–4 предложения: что там есть и в каком количестве. Используй some и числа.",
          { audio: ["There is some cheese in the fridge.", "There are two eggs and three apples on the table.", "There is a bottle of water in my bag."] },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-03",
      title: "Some / any и much / many / a lot of",
      summary: "Говорим о количестве: some и any, much и many, a lot of.",
      blocks: [
        p(
          "Слова some и any помогают сказать о количестве, когда оно неточное: «немного, сколько-то». Some обычно стоит в утвердительных предложениях, any — в вопросах и отрицаниях.",
        ),
        table(
          ["Слово", "С какими существительными", "Где используем", "Пример"],
          [
            { cells: ["some", "исчисляемые и неисчисляемые", "утверждение, вежливая просьба", "There is some cheese. Can I have some water?"], audio: ["some", "исчисляемые и неисчисляемые", "утверждение, вежливая просьба", "There is some cheese. Can I have some water?"] },
            { cells: ["any", "исчисляемые и неисчисляемые", "вопрос и отрицание", "Is there any milk? I haven't got any apples."], audio: ["any", "исчисляемые и неисчисляемые", "вопрос и отрицание", "Is there any milk? I haven't got any apples."] },
            { cells: ["many", "только исчисляемые", "вопрос и отрицание", "How many eggs? There aren't many eggs."], audio: ["many", "только исчисляемые", "вопрос и отрицание", "How many eggs? There aren't many eggs."] },
            { cells: ["much", "только неисчисляемые", "вопрос и отрицание", "How much sugar? There isn't much milk."], audio: ["much", "только неисчисляемые", "вопрос и отрицание", "How much sugar? There isn't much milk."] },
            { cells: ["a lot of", "исчисляемые и неисчисляемые", "утверждение", "I drink a lot of water. She has got a lot of friends."], audio: ["a lot of", "исчисляемые и неисчисляемые", "утверждение", "I drink a lot of water. She has got a lot of friends."] },
          ],
        ),
        note(
          "В утвердительных предложениях вместо much обычно говорим a lot of: I drink a lot of water. Слова much и many чаще встречаются в вопросах и отрицаниях: How much sugar? How many eggs? There isn't much milk. В вежливых просьбах и предложениях тоже используем some: Would you like some tea? Can I have some juice?",
        ),
        list([
          "There is some cheese on the plate.",
          "Is there any juice in the fridge? — No, there isn't any.",
          "How many eggs do we need? — Six, please.",
          "How much sugar is there? — Not much.",
          "I drink a lot of water every day.",
        ]),
        quiz(
          [
            q("There is ___ cheese on the plate.", ["any", "some", "many", "a"], 1, "Утвердительное предложение, неисчисляемое слово — some."),
            q("How ___ sugar do you want?", ["many", "much", "a lot", "some"], 1, "Sugar — неисчисляемое, в вопросе о количестве — how much."),
            q("Is there ___ juice in the fridge?", ["some", "any", "many", "a"], 1, "В вопросе используем any."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь some или any",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя some или any:\n1. I've got ___ bread.\n2. Is there ___ juice?\n3. There isn't ___ milk in my coffee.\n4. Would you like ___ tea?\n5. There are ___ apples on the table.",
          { answer: "1. some\n2. any\n3. any\n4. some\n5. some" },
        ),
        task(
          "write-2",
          "Выбери much, many или a lot of",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя much, many или a lot of:\n1. How ___ bananas are there?\n2. How ___ water do you drink?\n3. I drink ___ water every day.\n4. There aren't ___ eggs in the fridge.\n5. She has got ___ friends.",
          { answer: "1. many\n2. much\n3. a lot of\n4. many\n5. a lot of" },
        ),
        task(
          "speak-1",
          "Мой холодильник",
          "speak",
          "~2 мин",
          "Расскажи 3–4 предложениями, что есть и чего нет в твоём холодильнике. Используй some, any и a lot of.",
          { audio: ["There is some milk in my fridge.", "There are some apples and two eggs.", "There isn't any juice.", "I've got a lot of cheese."] },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-04",
      title: "Вкусы: like / love / hate + существительное или -ing",
      summary: "Говорим, что любим и чего не любим: like, love, hate, enjoy + существительное или глагол с -ing.",
      blocks: [
        p(
          "После like, love, hate и enjoy можно поставить существительное (I like pizza) или глагол с окончанием -ing (I like cooking). После enjoy — только глагол с -ing: She enjoys swimming.",
        ),
        table(
          ["Кто", "Утверждение", "Отрицание", "Вопрос"],
          [
            ["I / you / we / they", "I love pasta. They like soup.", "I don't like coffee.", "Do you like fish?"],
            ["he / she / it", "She loves salad. He likes rice.", "She doesn't like coffee.", "Does he like fish?"],
            ["+ глагол", "I like cooking. She loves reading.", "He doesn't like washing the dishes.", "Do you like cooking?"],
          ],
        ),
        note(
          "После he / she / it глаголы like, love, hate, enjoy получают окончание -s: She likes soup. He hates coffee. В вопросе и отрицании появляется does / doesn't, а окончание -s исчезает: Does she like soup? She doesn't like coffee.",
        ),
        list([
          "I love pasta. — Я обожаю макароны.",
          "She hates soup. — Она терпеть не может суп.",
          "They don't like coffee. — Они не любят кофе.",
          "I hate washing the dishes. — Я ненавижу мыть посуду.",
        ]),
        quiz(
          [
            q("She ___ coffee. — Она не любит кофе.", ["don't like", "doesn't likes", "doesn't like", "not like"], 2, "She → doesn't like (без -s)."),
            q("I love ___. — Я обожаю готовить.", ["cook", "cooking", "to cooking", "cooks"], 1, "После love — глагол с -ing."),
            q("— Do you like fish? — Yes, I ___.", ["do", "does", "like", "am"], 0, "Краткий ответ на вопрос с do: Yes, I do."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о своих вкусах",
          "speak",
          "~2 мин",
          "Составь по одному предложению с like, love, don't like и hate о еде и напитках. Проговори их вслух.",
          { audio: ["I like fish.", "I love pizza.", "I don't like coffee.", "I hate washing the dishes."] },
        ),
        task(
          "write-1",
          "Образуй -ing форму",
          "write",
          "~2 мин",
          "Напиши -ing форму глаголов:\n1. cook → ___\n2. make → ___\n3. swim → ___\n4. wash → ___\n5. eat → ___\n6. sit → ___",
          { answer: "1. cooking\n2. making\n3. swimming\n4. washing\n5. eating\n6. sitting" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He like pizza.\n2. I don't likes soup.\n3. She enjoys to cook.\n4. Does they like tea?\n5. My mum love reading.",
          {
            answer:
              "1. He likes pizza.\n2. I don't like soup.\n3. She enjoys cooking.\n4. Do they like tea?\n5. My mum loves reading.",
          },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-05",
      title: "Заказываем еду и напитки в кафе",
      summary: "Учимся вежливо делать заказ: Can I have…, please? / I'd like…, please.",
      blocks: [
        p(
          "В кафе и ресторане вежливость важнее всего. Вместо I want… говори I'd like… или Can I have…? И не забывай слово please в конце просьбы.",
        ),
        table(
          ["Кто говорит", "Фраза", "Перевод"],
          [
            { cells: ["Официант", "Hello! What would you like?", "Что вы хотели бы?"], audio: ["waiter", "Hello! What would you like?", "Что вы хотели бы?"] },
            { cells: ["Официант", "Are you ready to order?", "Вы готовы сделать заказ?"], audio: ["waiter", "Are you ready to order?", "Вы готовы сделать заказ?"] },
            { cells: ["Ты", "Can I have a burger and a glass of juice, please?", "Можно мне бургер и стакан сока, пожалуйста?"], audio: ["you", "Can I have a burger and a glass of juice, please?", "Можно мне бургер и стакан сока, пожалуйста?"] },
            { cells: ["Ты", "I'd like a salad, please.", "Я бы хотела салат, пожалуйста."], audio: ["you", "I'd like a salad, please.", "Я бы хотела салат, пожалуйста."] },
            { cells: ["Официант", "Anything else? — No, thank you. That's all.", "Что-нибудь ещё? — Нет, спасибо. Это всё."], audio: ["waiter", "Anything else?", "No, thank you. That's all.", "Что-нибудь ещё? — Нет, спасибо. Это всё."] },
          ],
        ),
        note(
          "I'd like = I would like — «я хотел(а) бы». Это вежливее, чем I want. После Can I have… и I'd like… называем блюдо или напиток и добавляем please: Can I have a cup of tea, please? Для напитков используем a glass of juice, a cup of tea, a bottle of water.",
        ),
        list([
          "— Hello! What would you like?",
          "— I'd like a sandwich and a cup of tea, please.",
          "— Anything else?",
          "— No, thank you. That's all.",
        ]),
        quiz(
          [
            q("Как вежливо заказать салат?", ["I want salad.", "I'd like a salad, please.", "Give me a salad.", "Can I salad, please?"], 1, "Вежливая просьба: I'd like…, please."),
            q("— What would you like? — ___ a sandwich and a cup of tea, please.", ["I'd like", "I like", "I would like to", "Do you like"], 0, "I'd like… — «Я бы хотел(а)…»."),
            q("Официант спрашивает: Are you ready to order? Что ты ответишь?", ["Yes, I'd like a pizza, please.", "No, I am.", "I'm fine, thanks.", "Here you are."], 0, "Так ты соглашаешься и сразу делаешь заказ."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Сделай заказ",
          "speak",
          "~2 мин",
          "Представь, что ты в кафе. Проговори вслух заказ из трёх блюд или напитков, используя I'd like… и Can I have…, please?",
          { audio: ["I'd like a salad, please.", "Can I have a burger and a glass of juice, please?", "Can I have a piece of cake, please?"] },
        ),
        task(
          "listen-1",
          "Что заказал каждый гость?",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай три заказа. Запиши, что заказал каждый гость.",
          {
            audio: [
              "Can I have a burger and a glass of juice, please?",
              "I'd like a bowl of soup and some bread, please.",
              "Can I have a piece of cake and a cup of coffee, please?",
            ],
            answer: "1. a burger and a glass of juice\n2. a bowl of soup and some bread\n3. a piece of cake and a cup of coffee",
          },
        ),
        task(
          "write-1",
          "Заполни пропуски в диалоге",
          "write",
          "~2 мин",
          "Вставь пропущенные слова:\n— Hello! What would you ___?\n— I'd ___ a salad and a cup of tea, please.\n— Anything ___?\n— No, thank you. That's ___.",
          { answer: "1. like\n2. like\n3. else\n4. all" },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-06",
      title: "Сколько это стоит? Считаем заказ",
      summary: "Спрашиваем цену и называем стоимость: How much is it? — It's four pounds fifty.",
      blocks: [
        p(
          "Чтобы узнать цену, задаём вопрос How much is it? — «Сколько это стоит?». Если речь о нескольких предметах, используем How much are…? и в ответе They're….",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            { cells: ["How much is it?", "It's four pounds fifty.", "Сколько это стоит? — Четыре фунта пятьдесят."], audio: ["How much is it?", "It's four pounds fifty.", "Сколько это стоит? — Четыре фунта пятьдесят."] },
            { cells: ["How much is a cup of tea?", "It's two pounds.", "Сколько стоит чашка чая? — Два фунта."], audio: ["How much is a cup of tea?", "It's two pounds.", "Сколько стоит чашка чая? — Два фунта."] },
            { cells: ["How much are the sandwiches?", "They're six pounds twenty.", "Сколько стоят сэндвичи? — Шесть фунтов двадцать."], audio: ["How much are the sandwiches?", "They're six pounds twenty.", "Сколько стоят сэндвичи? — Шесть фунтов двадцать."] },
            { cells: ["How much are the cakes?", "They're three pounds fifty.", "Сколько стоят пирожные? — Три фунта пятьдесят."], audio: ["How much are the cakes?", "They're three pounds fifty.", "Сколько стоят пирожные? — Три фунта пятьдесят."] },
          ],
        ),
        note(
          "Суммы по-английски: £4.50 — four pounds fifty (слово pence можно не говорить), £3.15 — three pounds fifteen. Если предмет один, отвечаем It's…, если несколько — They're…: It's four pounds. They're six pounds.",
        ),
        list([
          "A burger is £4.50. — Бургер стоит четыре фунта пятьдесят.",
          "A glass of juice is £2.00. — Стакан сока стоит два фунта.",
          "Two sandwiches are £6.00. — Два сэндвича стоят шесть фунтов.",
          "Total: £6.50. — Итого: шесть фунтов пятьдесят.",
        ]),
        quiz(
          [
            q("How much ___ the sandwiches?", ["is", "are", "am", "do"], 1, "Sandwiches — множественное число, поэтому are."),
            q("£4.50 по-английски:", ["four pounds fifty", "four pound fifty", "forty-five pounds", "four and fifty pounds"], 0, "Four pounds fifty — четыре фунта пятьдесят (пенсов)."),
            q("— How much is a cup of tea? — ___ two pounds.", ["They're", "It's", "Are", "They is"], 1, "Один предмет — It's…."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы и ответы о ценах",
          "write",
          "~3 мин",
          "Посмотри на меню и напиши 4 вопроса с How much и ответа на них:\na burger — £3.50, a salad — £4.00, two sandwiches — £6.00, a cup of tea — £1.50",
          {
            answer:
              "1. How much is a burger? — It's three pounds fifty.\n2. How much is a salad? — It's four pounds.\n3. How much are two sandwiches? — They're six pounds.\n4. How much is a cup of tea? — It's one pound fifty.",
          },
        ),
        task(
          "speak-1",
          "Посчитай заказ",
          "speak",
          "~2 мин",
          "Представь, что ты заказываешь бургер и стакан сока. Спроси цену и назови общую стоимость вслух.",
          { audio: ["Can I have a burger and a glass of juice, please?", "How much is it?", "A burger is four pounds fifty and a glass of juice is two pounds. That's six pounds fifty."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. How much is the sandwiches?\n2. How much are the burger?\n3. They're two pound.\n4. How much is it? — They're four pounds.\n5. How much are the apples? — It's two pounds.",
          {
            answer:
              "1. How much are the sandwiches?\n2. How much is the burger?\n3. They're two pounds.\n4. How much is it? — It's four pounds.\n5. How much are the apples? — They're two pounds.",
          },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-07",
      title: "Составляю меню: завтрак, обед и ужин",
      summary: "Планируем меню на день: breakfast, lunch, dinner и полезный перекус.",
      blocks: [
        p(
          "Меню на день удобно составлять по трём приёмам пищи: breakfast (завтрак), lunch (обед) и dinner (ужин). Между ними можно сделать лёгкий перекус — a snack.",
        ),
        table(
          ["Приём пищи", "Когда", "Пример меню"],
          [
            { cells: ["Breakfast", "утро", "porridge, an egg, bread and butter, tea"], audio: ["breakfast", "утро", "porridge, an egg, bread and butter, tea"] },
            { cells: ["Lunch", "день", "soup, a salad, chicken and rice"], audio: ["lunch", "день", "soup, a salad, chicken and rice"] },
            { cells: ["Dinner", "вечер", "fish and potatoes, pasta, vegetables"], audio: ["dinner", "вечер", "fish and potatoes, pasta, vegetables"] },
            { cells: ["Dessert", "после еды", "a piece of cake, ice cream, fruit"], audio: ["dessert", "после еды", "a piece of cake, ice cream, fruit"] },
            { cells: ["Snack", "перекус", "an apple, a banana, a biscuit, yoghurt"], audio: ["snack", "перекус", "an apple, a banana, a biscuit, yoghurt"] },
          ],
        ),
        note(
          "С приёмами пищи артикль не нужен: have breakfast, have lunch, have dinner. «На завтрак» — for breakfast: I have porridge for breakfast. Так же говорим for lunch и for dinner.",
        ),
        list([
          "Breakfast: porridge and tea.",
          "Lunch: soup and bread.",
          "Dinner: chicken and rice.",
          "Snack: an apple.",
        ]),
        quiz(
          [
            q("Как сказать «Я ем суп на обед»?", ["I have soup for lunch.", "I have soup in lunch.", "I have a lunch soup.", "I soup for lunch."], 0, "«На обед» — for lunch, глагол have обязателен."),
            q("We have ___ at eight o'clock in the morning.", ["breakfast", "lunch", "dinner", "dessert"], 0, "Утром в восемь часов — завтрак, breakfast."),
            q("I have porridge ___ breakfast.", ["on", "at", "for", "in"], 2, "«На завтрак» — for breakfast."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь своё меню на день",
          "write",
          "~4 мин",
          "Напиши меню на день: Breakfast, Lunch, Dinner и Snack. В каждом пункте — 2–3 продукта или блюда. Одно блюдо опиши предложением: I have … for breakfast.",
          { answer: "Образец: Breakfast: porridge, an egg and tea. Lunch: soup, bread and a salad. Dinner: chicken and rice. Snack: an apple. I have porridge and tea for breakfast." },
        ),
        task(
          "check-1",
          "Исправь ошибки в меню",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I have a breakfast at eight.\n2. She has soup in lunch.\n3. For dinner we have chicken and rices.\n4. I'd like a porridge for breakfast.\n5. My favourite snack is a apple.",
          {
            answer:
              "1. I have breakfast at eight.\n2. She has soup for lunch.\n3. For dinner we have chicken and rice.\n4. I'd like some porridge (или porridge) for breakfast.\n5. My favourite snack is an apple.",
          },
        ),
        task(
          "speak-1",
          "Расскажи своё меню",
          "speak",
          "~2 мин",
          "Расскажи своё меню вслух: что ты ешь на завтрак, на обед и на ужин. Используй for breakfast, for lunch, for dinner.",
          { audio: ["I have porridge and tea for breakfast.", "I have soup and bread for lunch.", "I have chicken and rice for dinner."] },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-08",
      title: "Предпочтения в еде: спрашиваем о вкусах друга",
      summary: "Расспрашиваем о любимой еде: Do you like…? What's your favourite food?",
      blocks: [
        p(
          "Чтобы узнать о вкусах друга, задаём общие вопросы с do или does: Do you like…? Does your friend like…? На такие вопросы отвечают кратко: Yes, I do. / No, I don't.",
        ),
        table(
          ["Вопрос", "Короткий ответ", "Пример"],
          [
            { cells: ["Do you like fish?", "Yes, I do. / No, I don't.", "Do you like fish? — Yes, I do."], audio: ["Do you like fish?", "Yes, I do. / No, I don't.", "Do you like fish? — Yes, I do."] },
            { cells: ["Does she like coffee?", "Yes, she does. / No, she doesn't.", "Does your sister like coffee? — No, she doesn't."], audio: ["Does she like coffee?", "Yes, she does. / No, she doesn't.", "Does your sister like coffee? — No, she doesn't."] },
            { cells: ["What's your favourite food?", "My favourite food is pizza.", "What's your favourite food? — Pizza!"], audio: ["What's your favourite food?", "My favourite food is pizza.", "What's your favourite food? — Pizza!"] },
            { cells: ["What do you have for breakfast?", "I usually have porridge.", "What do you have for breakfast? — I have porridge and tea."], audio: ["What do you have for breakfast?", "I usually have porridge.", "What do you have for breakfast? — I have porridge and tea."] },
            { cells: ["Would you like some tea?", "Yes, please. / No, thanks.", "Would you like some tea? — Yes, please."], audio: ["Would you like some tea?", "Yes, please. / No, thanks.", "Would you like some tea? — Yes, please."] },
          ],
        ),
        note(
          "Вопрос «Ты любишь…?» начинается с Do: Do you like…? Нельзя сказать You like…? без do. С he / she / it используем does, а смысловой глагол теряет окончание -s: Does he like soup? (не Does he likes). Favourite food — «любимая еда», без артикля a.",
        ),
        list([
          "— Do you like porridge? — Yes, I do.",
          "— Does your mum like coffee? — No, she doesn't.",
          "— What's your favourite food? — I love pizza!",
          "— What's your favourite drink? — Orange juice.",
        ]),
        quiz(
          [
            q("— Do you like cheese? — No, I ___.", ["don't", "doesn't", "do", "am not"], 0, "Краткий отрицательный ответ на вопрос с do: No, I don't."),
            q("— ___ your sister like tea? — Yes, she does.", ["Do", "Is", "Does", "Are"], 2, "Sister = she, в вопросе используем does."),
            q("What's your favourite ___? — I love orange juice!", ["food", "drink", "dish", "dessert"], 1, "Orange juice — напиток, поэтому drink."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расспроси родных и друзей",
          "speak",
          "~3 мин",
          "Задай по 5 вопросов о еде трём родственникам или друзьям: Do you like…? What's your favourite food? Запиши ответы, а потом расскажи о них: He likes…, She doesn't like….",
          { audio: ["Do you like fish?", "What's your favourite food?", "Do you like coffee?", "What do you have for breakfast?"] },
        ),
        task(
          "write-1",
          "Расскажи о вкусах семьи",
          "write",
          "~3 мин",
          "Напиши 4 предложения о том, что любят и не любят члены твоей семьи. Используй likes, doesn't like, loves, hates.",
          { answer: "Образец: My mum likes salad. She doesn't like coffee. My dad loves meat. My brother hates soup." },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Ответь: 1) Что человек любит? 2) Какое у него любимое блюдо? 3) Что он ненавидит?",
          {
            audio: [
              "I like fish, but I don't like meat.",
              "My favourite food is pasta.",
              "I love ice cream, but I hate soup.",
            ],
            answer: "1. fish\n2. pasta\n3. soup",
          },
        ),
      ],
    },
    {
      itemId: "a1-food-drinks-09",
      title: "Диалог в кафе: заказ, цена, спасибо",
      summary: "Собираем всё вместе: разыгрываем диалог в кафе от заказа до оплаты.",
      blocks: [
        p(
          "Соберём всё вместе и разыграем диалог в кафе от начала до конца: официант предлагает сделать заказ, ты заказываешь, узнаёшь цену, благодаришь и прощаешься.",
        ),
        table(
          ["Этап", "Официант", "Ты"],
          [
            ["Заказ", "Hello! What would you like?", "I'd like a sandwich and a cup of tea, please."],
            ["Уточнение", "Anything else?", "No, thank you. That's all."],
            ["Цена", "That's three pounds fifty.", "Here you are."],
            ["Благодарность", "Thank you! Enjoy your meal!", "Thank you very much!"],
          ],
        ),
        note(
          "Полезные фразы для диалога: Here you are. — «Вот, пожалуйста» (когда передаёшь деньги или вещь). You're welcome. — «Пожалуйста» (ответ на спасибо). Can I have the bill, please? — «Можно счёт, пожалуйста?». Enjoy your meal! — «Приятного аппетита!».",
        ),
        list([
          "— Hello! What would you like?",
          "— I'd like a sandwich and a cup of tea, please.",
          "— Anything else?",
          "— No, thank you. That's all.",
          "— That's three pounds fifty.",
          "— Here you are.",
          "— Thank you! Enjoy your meal!",
          "— Thank you very much!",
        ]),
        quiz(
          [
            q("Официант приносит заказ. Что он говорит?", ["Here you are.", "That's all.", "You're welcome.", "How much is it?"], 0, "Here you are. — «Вот, пожалуйста»."),
            q("Что ответить на Thank you very much!?", ["Here you are.", "You're welcome.", "No, thank you.", "I'd like it."], 1, "Ответ на благодарность — You're welcome."),
            q("Ты хочешь попросить счёт. Что скажешь?", ["Can I have the bill, please?", "I'd like a bill, thanks.", "It's too expensive.", "Anything else?"], 0, "«Можно счёт, пожалуйста?» — Can I have the bill, please?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог в кафе",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или представь оба голоса сам(а): приветствие, заказ еды и напитка, вопрос о цене, оплата, спасибо и прощание. Минимум 8 реплик.",
          {
            audio: [
              "Hello! What would you like?",
              "I'd like a sandwich and a cup of tea, please.",
              "Anything else?",
              "No, thank you. That's all.",
              "That's three pounds fifty.",
              "Here you are.",
              "Thank you! Enjoy your meal!",
              "Thank you very much!",
            ],
            answer: "Диалог из 8+ реплик.",
          },
        ),
        task(
          "write-1",
          "Восстанови диалог",
          "write",
          "~3 мин",
          "Вставь пропущенные слова:\n— Hello! What would you like?\n— I'd ___ a burger and a glass of juice, please.\n— Anything else?\n— No, ___ you. That's all.\n— That's five pounds fifty.\n— Here you ___ .\n— Thank you! Enjoy your ___!",
          { answer: "1. like\n2. thank\n3. are\n4. meal" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день разыграй диалог в кафе с родственником или другом. Через 3 дня — закажи еду в кафе или представь этот диалог вслух по памяти, не подглядывая в урок.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
