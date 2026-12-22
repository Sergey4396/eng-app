// Урок A1 · Тема «Покупки и деньги» (shopping-money).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SHOPPING_MONEY_LESSON: CourseLesson = {
  slug: "shopping-money",
  title: "Покупки и деньги",
  subtitle:
    "Учимся называть магазины и отделы, говорить цены и числа от 100 до 1000, спрашивать о цене и количестве, вежливо просить товар, говорить о размере и деньгах и разыгрывать диалог в магазине.",
  sections: [
    {
      itemId: "a1-shopping-money-01",
      title: "Виды магазинов и отделы",
      summary: "Знакомимся с названиями магазинов и отделов и говорим, где что покупаем.",
      blocks: [
        p(
          "В городе много разных магазинов. Чтобы сказать, где что продаётся, используем глагол buy («покупать») и предлог at: buy bread at the bakery, buy shoes at the shoe shop.",
        ),
        table(
          ["Магазин или отдел", "Что там покупают", "Пример"],
          [
            { cells: ["a bakery", "хлеб и булочки", "I buy fresh bread at the bakery."], audio: ["a bakery", "хлеб и булочки", "I buy fresh bread at the bakery."] },
            { cells: ["a clothes shop", "одежду", "Let's go to the clothes shop."], audio: ["a clothes shop", "одежду", "Let's go to the clothes shop."] },
            { cells: ["a shoe shop", "обувь", "The shoe shop is next to the bank."], audio: ["a shoe shop", "обувь", "The shoe shop is next to the bank."] },
            { cells: ["a bookshop", "книги", "There is a bookshop on Green Street."], audio: ["a bookshop", "книги", "There is a bookshop on Green Street."] },
            { cells: ["a supermarket", "продукты", "We go to the supermarket on Saturdays."], audio: ["a supermarket", "продукты", "We go to the supermarket on Saturdays."] },
            { cells: ["a chemist's", "лекарства", "Can I buy vitamins at the chemist's?"], audio: ["a chemist's", "лекарства", "Can I buy vitamins at the chemist's?"] },
            { cells: ["the fruit section", "фрукты и овощи", "The fruit section is over there."], audio: ["the fruit section", "фрукты и овощи", "The fruit section is over there."] },
            { cells: ["the checkout", "оплата покупок", "Let's pay at the checkout."], audio: ["the checkout", "оплата покупок", "Let's pay at the checkout."] },
          ],
        ),
        note(
          "A chemist's — аптека (BrE), в AmE чаще drugstore. The fruit section — отдел фруктов в супермаркете, поэтому с артиклем the. «В магазине» — at the shop / in the shop, «пойти в магазин» — go to the shop.",
        ),
        list([
          "I buy bread at the bakery.",
          "We buy milk and cheese at the supermarket.",
          "She buys books at the bookshop.",
          "Can I buy fruit at the fruit section?",
        ]),
        quiz(
          [
            q("Где купить хлеб?", ["at the bakery", "at the shoe shop", "at the bookshop", "at the chemist's"], 0, "Bakery — булочная, там покупают хлеб."),
            q("We buy shoes at the ___.", ["bakery", "shoe shop", "fruit section", "bookshop"], 1, "Shoes — обувь, её покупают в shoe shop."),
            q("The fruit section is ___ the supermarket.", ["in", "on", "at", "to"], 0, "Отдел находится внутри супермаркета: in the supermarket."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Где это купить?",
          "write",
          "~2 мин",
          "Напиши, в каком магазине или отделе можно купить эти вещи:\n1. bread and cakes — ___\n2. a new dress — ___\n3. books for children — ___\n4. medicine — ___\n5. trainers — ___",
          { answer: "1. a bakery\n2. a clothes shop\n3. a bookshop\n4. a chemist's\n5. a shoe shop" },
        ),
        task(
          "speak-1",
          "Где ты покупаешь продукты?",
          "speak",
          "~2 мин",
          "Скажи 3–4 предложениями, где ты или твоя семья покупает продукты, хлеб, одежду и книги.",
          { audio: ["We buy bread at the bakery.", "We buy milk and cheese at the supermarket.", "I buy books at the bookshop."] },
        ),
        task(
          "listen-1",
          "Отгадай магазин",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три реплики. Догадайся, в каком магазине или отделе находится покупатель.",
          {
            audio: [
              "I want to buy a new jacket and jeans.",
              "We need apples, oranges and bananas.",
              "I'd like some bread and a cake, please.",
            ],
            answer: "1. a clothes shop\n2. the fruit section\n3. a bakery",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-02",
      title: "Числа от 100 до 1000 и цены",
      summary: "Учимся называть сотни, тысячи и цены: twenty-five pounds, a hundred and forty dollars.",
      blocks: [
        p(
          "Сотни и тысячи по-английски образуются просто: a hundred (100), two hundred (200), a thousand (1000). А ещё нужно уметь называть цены в фунтах и долларах.",
        ),
        table(
          ["Число или цена", "Как сказать"],
          [
            { cells: ["100", "a hundred (one hundred)"], audio: ["a hundred", "a hundred (one hundred)"] },
            { cells: ["250", "two hundred and fifty"], audio: ["two hundred and fifty", "two hundred and fifty"] },
            { cells: ["1,000", "a thousand"], audio: ["a thousand", "a thousand"] },
            { cells: ["£25", "twenty-five pounds"], audio: ["twenty-five pounds", "twenty-five pounds"] },
            { cells: ["$140", "a hundred and forty dollars"], audio: ["a hundred and forty dollars", "a hundred and forty dollars"] },
            { cells: ["£3.50", "three pounds fifty"], audio: ["three pounds fifty", "three pounds fifty"] },
            { cells: ["99p", "ninety-nine pence"], audio: ["ninety-nine pence", "ninety-nine pence"] },
          ],
        ),
        note(
          "После числа слова hundred и thousand не получают -s: two hundred, five thousand (не two hundreds). Название валюты после числа больше одного ставим во множественном числе: five pounds, ten dollars, но one pound, one dollar. Pence обычно опускают: £3.50 — three pounds fifty.",
        ),
        list([
          "£25 — twenty-five pounds",
          "$140 — a hundred and forty dollars",
          "£250 — two hundred and fifty pounds",
          "£1,000 — a thousand pounds",
        ]),
        quiz(
          [
            q("250 по-английски:", ["two hundreds and fifty", "two hundred and fifty", "twenty-five", "two hundred fifty and"], 1, "Hundred без -s: two hundred and fifty."),
            q("$140 — a hundred and ___ dollars.", ["fourteen", "forty", "four hundred", "four"], 1, "40 — forty, поэтому a hundred and forty."),
            q("£25 читается:", ["twenty-five pounds", "twenty-five pound", "twenty five pound", "two five pounds"], 0, "25 — twenty-five, а pounds после числа больше одного — с -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Запиши числа словами",
          "write",
          "~3 мин",
          "Запиши числа и суммы словами:\n1. 140\n2. 320\n3. 555\n4. 1,000\n5. £25\n6. $140",
          {
            answer:
              "1. a hundred and forty\n2. three hundred and twenty\n3. five hundred and fifty-five\n4. a thousand\n5. twenty-five pounds\n6. a hundred and forty dollars",
          },
        ),
        task(
          "speak-1",
          "Назови цены вслух",
          "speak",
          "~2 мин",
          "Проговори суммы вслух за диктором (🔊), а затем назови их самостоятельно, не глядя в текст.",
          {
            audio: ["twenty-five pounds", "a hundred and forty dollars", "three pounds fifty", "two hundred and fifty pounds", "ninety-nine pence"],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "listen-1",
          "Запиши цены",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай четыре предложения. Запиши цену каждого товара цифрами.",
          {
            audio: [
              "The jacket is forty pounds.",
              "The shoes are a hundred and twenty dollars.",
              "A cup of coffee is two pounds fifty.",
              "The bag is ninety-nine pounds.",
            ],
            answer: "1. £40\n2. $120\n3. £2.50\n4. £99",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-03",
      title: "How much / How many и вопрос о цене",
      summary: "Спрашиваем цену и количество: How much is…? How much are…? How many…?",
      blocks: [
        p(
          "Чтобы спросить цену, используем How much is…? для одного предмета и How much are…? для нескольких. А чтобы спросить о количестве, выбираем how much (неисчисляемые) или how many (исчисляемые).",
        ),
        table(
          ["Вопрос", "Ответ-образец", "О чём спрашиваем"],
          [
            { cells: ["How much is this T-shirt?", "It's ten pounds.", "цена одного предмета"], audio: ["How much is this T-shirt?", "It's ten pounds.", "цена одного предмета"] },
            { cells: ["How much are these shoes?", "They're twenty-five pounds.", "цена нескольких предметов"], audio: ["How much are these shoes?", "They're twenty-five pounds.", "цена нескольких предметов"] },
            { cells: ["How much milk do we need?", "A bottle, please.", "количество неисчисляемого"], audio: ["How much milk do we need?", "A bottle, please.", "количество неисчисляемого"] },
            { cells: ["How many apples do you want?", "Two kilos, please.", "количество исчисляемого"], audio: ["How many apples do you want?", "Two kilos, please.", "количество исчисляемого"] },
          ],
        ),
        note(
          "This + единственное число → is: How much is this bag? These + множественное число → are: How much are these trainers? How much спрашиваем о цене и о неисчисляемом (milk, sugar, money), How many — только об исчисляемом (apples, eggs, tickets).",
        ),
        list([
          "How much is this T-shirt? — It's ten pounds.",
          "How much are these shoes? — They're twenty-five pounds.",
          "How many apples do you want? — Two kilos, please.",
          "How much sugar is there? — Not much.",
        ]),
        quiz(
          [
            q("How much ___ these shoes?", ["is", "are", "do", "am"], 1, "These shoes — множественное число, поэтому are."),
            q("How ___ apples do you want?", ["much", "many", "a lot", "any"], 1, "Apples — исчисляемые, поэтому how many."),
            q("— How much is this bag? — ___ twelve pounds.", ["They're", "It's", "Are", "Is"], 1, "This bag — один предмет, короткий ответ It's…."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. this jacket / how much / ?\n2. these trainers / how much / ?\n3. apples / how many / you / want / ?\n4. milk / how much / we / need / ?",
          {
            answer:
              "1. How much is this jacket?\n2. How much are these trainers?\n3. How many apples do you want?\n4. How much milk do we need?",
          },
        ),
        task(
          "speak-1",
          "Спроси о цене",
          "speak",
          "~2 мин",
          "Представь, что ты в магазине. Спроси вслух цену футболки, кроссовок и двух килограммов яблок, затем сам(а) ответь на вопросы.",
          {
            audio: [
              "How much is this T-shirt? — It's ten pounds.",
              "How much are these trainers? — They're twenty-five pounds.",
              "How many apples do you want? — Two kilos, please.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. How much are this hat?\n2. How many milk do you want?\n3. They're ten pound.\n4. How much is these shoes?\n5. How much are the bread?",
          {
            answer:
              "1. How much is this hat?\n2. How much milk do you want?\n3. They're ten pounds.\n4. How much are these shoes?\n5. How much is the bread?",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-04",
      title: "Просьбы в магазине: Can I have…? / I'd like…",
      summary: "Учимся вежливо просить товар: Can I have a bottle of water, please? I'd like this bag, please.",
      blocks: [
        p(
          "В магазине вежливо просим то, что нужно: Can I have…, please? или I'd like…, please. Эти фразы звучат гораздо вежливее, чем I want….",
        ),
        table(
          ["Фраза", "Пример", "Когда говорим"],
          [
            { cells: ["Can I have…?", "Can I have a bottle of water, please?", "просим товар"], audio: ["Can I have a bottle of water, please?", "Can I have a bottle of water, please?", "просим товар"] },
            { cells: ["I'd like…", "I'd like this bag, please.", "выбираем товар"], audio: ["I'd like this bag, please.", "I'd like this bag, please.", "выбираем товар"] },
            { cells: ["Can I have…? + количество", "Can I have two apples, please?", "просим несколько штук"], audio: ["Can I have two apples, please?", "Can I have two apples, please?", "просим несколько штук"] },
            { cells: ["I'd like… + количество", "I'd like a kilo of apples, please.", "просим по весу"], audio: ["I'd like a kilo of apples, please.", "I'd like a kilo of apples, please.", "просим по весу"] },
          ],
        ),
        note(
          "I'd like = I would like («я хотел(а) бы»). После Can I have… и I'd like… называем товар и обязательно добавляем please. Количество: a bottle of water, a kilo of apples, two apples, a piece of cheese.",
        ),
        list([
          "— Can I help you?",
          "— I'd like this bag, please.",
          "— Here you are.",
          "— Thank you!",
        ]),
        quiz(
          [
            q("Как вежливо попросить бутылку воды?", ["I want water.", "Can I have a bottle of water, please?", "Give me water, please.", "I have bottle water."], 1, "Вежливая просьба: Can I have…, please?"),
            q("I'd like this bag, ___.", ["please", "thanks", "here", "hello"], 0, "В конце вежливой просьбы — please."),
            q("Can I ___ two apples, please?", ["has", "have", "having", "to have"], 1, "После Can I — have: Can I have…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Попроси то, что нужно",
          "speak",
          "~2 мин",
          "Проговори вслух четыре вежливые просьбы: бутылка воды, эта сумка, два яблока, килограмм конфет.",
          {
            audio: [
              "Can I have a bottle of water, please?",
              "I'd like this bag, please.",
              "Can I have two apples, please?",
              "I'd like a kilo of sweets, please.",
            ],
          },
        ),
        task(
          "write-1",
          "Переведи на английский",
          "write",
          "~3 мин",
          "Запиши по-английски:\n1. Можно мне бутылку воды, пожалуйста?\n2. Я бы хотел это яблоко, пожалуйста.\n3. Можно мне два килограмма яблок, пожалуйста?\n4. Я бы хотела кусок торта, пожалуйста.\n5. Можно мне эту сумку, пожалуйста?",
          {
            answer:
              "1. Can I have a bottle of water, please?\n2. I'd like this apple, please.\n3. Can I have two kilos of apples, please?\n4. I'd like a piece of cake, please.\n5. Can I have this bag, please?",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Can I have a bottle water, please?\n2. I like this bag, please.\n3. I want this bag, please.\n4. Can I have a kilo of apple, please?",
          {
            answer:
              "1. Can I have a bottle of water, please?\n2. I'd like this bag, please.\n3. I'd like this bag, please. (или Can I have this bag, please? — вежливее, чем I want)\n4. Can I have a kilo of apples, please?",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-05",
      title: "Размер, цвет и количество при покупке",
      summary: "Уточняем размер и цвет: Have you got this in size M? Have you got it in blue? Называем количество.",
      blocks: [
        p(
          "В магазине одежды важно уточнить размер и цвет: Have you got this in size M? Have you got this in blue? А в продуктовом — назвать количество: two kilos of apples, please.",
        ),
        table(
          ["О чём говорим", "Вопрос", "Ответ"],
          [
            ["Размер", "Have you got this in size M?", "Yes, here it is."],
            ["Размер", "What size are you?", "I'm size S."],
            ["Цвет", "Have you got this in blue?", "Yes, we have."],
            ["Количество", "How many do you want?", "Two kilos, please."],
            ["Количество", "How much cheese would you like?", "Half a kilo, please."],
          ],
        ),
        note(
          "«В размере M» — in size M, «в синем цвете» — in blue. Количество: two kilos of apples — слово kilo во множественном числе и с предлогом of; a kilo of sugar, half a kilo of cheese. После how many — исчисляемые: two apples.",
        ),
        list([
          "Have you got this jacket in size L?",
          "I'd like two kilos of apples, please.",
          "Have you got this in black?",
          "Half a kilo of cheese, please.",
        ]),
        quiz(
          [
            q("Have you got this jacket ___ size M?", ["on", "in", "at", "for"], 1, "«В размере M» — in size M."),
            q("Как сказать «два килограмма яблок»?", ["two kilo of apples", "two kilos of apples", "two kilos apples", "two kilos of apple"], 1, "Kilo во множественном числе + of + apples."),
            q("What size ___ you? — I'm size S.", ["is", "are", "do", "am"], 1, "С you используем are: What size are you?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя in, of, size или kilos:\n1. Have you got this T-shirt ___ size S?\n2. I'd like two ___ of apples.\n3. Have you got this dress in red? — Yes, we have it ___ red.\n4. I'd like half a kilo ___ cheese.\n5. What ___ are you? — Size M.",
          { answer: "1. in\n2. kilos\n3. in\n4. of\n5. size" },
        ),
        task(
          "speak-1",
          "Уточни размер и цвет",
          "speak",
          "~2 мин",
          "Разыграй короткие реплики: спроси, есть ли куртка в размере M и в синем цвете, и попроси два килограмма яблок.",
          {
            audio: [
              "Have you got this jacket in size M? — Yes, here you are.",
              "Have you got it in blue? — Yes, we have.",
              "I'd like two kilos of apples, please.",
              "What size are you? — I'm size M.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и запиши",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три реплики. Запиши, какой размер, цвет и количество хочет покупатель.",
          {
            audio: [
              "Have you got this jacket in size L? — Yes, here you are.",
              "I'd like this shirt in blue, please.",
              "Can I have two kilos of apples, please?",
            ],
            answer: "1. size L\n2. blue\n3. two kilos of apples",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-06",
      title: "Вежливые вопросы и ответы: Can I…? Here you are",
      summary: "Строим вежливые вопросы с Can I…? и отвечаем на них: Yes, sure. Here you are. You're welcome.",
      blocks: [
        p(
          "Вопрос Can I…? помогает вежливо что-то попросить или спросить разрешения: Can I have this? Can I try on this jacket? Can I pay by card? Продавец отвечает вежливо: Yes, sure. / Yes, of course. / Here you are.",
        ),
        table(
          ["Вопрос или фраза", "Вежливый ответ", "Что происходит"],
          [
            { cells: ["Can I have this, please?", "Here you are.", "продавец передаёт товар"], audio: ["Can I have this, please?", "Here you are.", "продавец передаёт товар"] },
            { cells: ["Can I try on this jacket?", "Yes, sure.", "можно примерить"], audio: ["Can I try on this jacket?", "Yes, sure.", "можно примерить"] },
            { cells: ["Can I pay by card?", "Yes, of course.", "можно заплатить картой"], audio: ["Can I pay by card?", "Yes, of course.", "можно заплатить картой"] },
            { cells: ["Can I help you?", "I'd like a hat, please.", "продавец предлагает помощь"], audio: ["Can I help you?", "I'd like a hat, please.", "продавец предлагает помощь"] },
            { cells: ["Thank you!", "You're welcome.", "ответ на благодарность"], audio: ["Thank you!", "You're welcome.", "ответ на благодарность"] },
          ],
        ),
        note(
          "Here you are. — «Вот, пожалуйста» (когда отдаёшь вещь или деньги). Can I help you? — «Я могу вам помочь?», так спрашивает продавец. Если ты пока ничего не хочешь покупать, ответь: I'm just looking, thanks. — «Я просто смотрю, спасибо».",
        ),
        list([
          "— Can I help you?",
          "— I'm just looking, thanks.",
          "— Can I have this, please?",
          "— Here you are.",
          "— Thank you! — You're welcome.",
        ]),
        quiz(
          [
            q("— Can I have this, please? — ___", ["Here you are.", "You're welcome.", "I'm fine.", "No, I am."], 0, "Когда продавец передаёт товар, он говорит Here you are."),
            q("— Thank you! — ___", ["Here you are.", "You're welcome.", "Yes, please.", "No, thanks."], 1, "Ответ на спасибо — You're welcome."),
            q("Продавец хочет предложить помощь. Что он скажет?", ["Can I help you?", "Can I have you?", "How are you?", "What are you?"], 0, "Can I help you? — «Я могу вам помочь?»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй мини-диалоги",
          "speak",
          "~2 мин",
          "Проговори вслух два мини-диалога: примерка куртки и просьба передать сумку. Не забудь про please, thank you и you're welcome.",
          {
            audio: [
              "Can I have this bag, please? — Here you are. — Thank you! — You're welcome.",
              "Can I try on this jacket? — Yes, sure.",
            ],
          },
        ),
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~3 мин",
          "Вставь слова Here, sure, welcome, Can или by:\n1. — Can I have this bag, please? — ___ you are.\n2. — Can I try on this dress? — Yes, ___.\n3. — Thank you very much! — You're ___.\n4. — ___ I help you? — I'd like a hat, please.\n5. — Can I pay ___ card? — Yes, of course.",
          { answer: "1. Here\n2. sure\n3. welcome\n4. Can\n5. by" },
        ),
        task(
          "check-1",
          "Подбери ответ к реплике",
          "check",
          "~2 мин",
          "Соедини реплику и подходящий ответ:\n1. Can I have this, please?   a) You're welcome.\n2. Can I try on this jacket?   b) Here you are.\n3. Thank you!   c) I'm just looking, thanks.\n4. Can I help you?   d) Yes, sure.",
          { answer: "1 — b\n2 — d\n3 — a\n4 — c" },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-07",
      title: "Деньги: хватает или нет",
      summary: "Говорим, сколько у нас денег и хватает ли их на покупку: It's enough. It's too expensive.",
      blocks: [
        p(
          "Чтобы сказать, сколько у тебя денег и хватает ли их на покупку, используем have got, enough («достаточно»), too («слишком») и expensive («дорогой»).",
        ),
        table(
          ["Фраза", "Пример", "Перевод"],
          [
            { cells: ["have got", "I've got ten pounds.", "У меня есть десять фунтов."], audio: ["have got", "I've got ten pounds.", "У меня есть десять фунтов."] },
            { cells: ["enough", "It's enough. / I haven't got enough money.", "Этого достаточно. / У меня недостаточно денег."], audio: ["enough", "It's enough. / I haven't got enough money.", "Этого достаточно. / У меня недостаточно денег."] },
            { cells: ["too expensive", "It's too expensive.", "Это слишком дорого."], audio: ["too expensive", "It's too expensive.", "Это слишком дорого."] },
            { cells: ["cheap", "The T-shirts are cheap.", "Футболки дешёвые."], audio: ["cheap", "The T-shirts are cheap.", "Футболки дешёвые."] },
            { cells: ["change", "Here is your change.", "Вот ваша сдача."], audio: ["change", "Here is your change.", "Вот ваша сдача."] },
          ],
        ),
        note(
          "Money — неисчисляемое: much money, some money, a lot of money (не moneys). Enough ставится перед существительным (enough money) или после прилагательного (cheap enough). Too — «слишком» — ставится перед прилагательным: too expensive, too big, too small.",
        ),
        list([
          "I've got ten pounds. The book is six pounds. It's enough.",
          "This bike is £1,000. It's too expensive.",
          "I haven't got enough money for this jacket.",
          "Here is your change.",
        ]),
        quiz(
          [
            q("Какая фраза о деньгах правильная?", ["I haven't got enough money.", "I haven't got enough moneys.", "I haven't got money enough.", "I not got enough money."], 0, "Money — неисчисляемое, а enough ставится перед существительным."),
            q("This bike is £1,000. It's too ___.", ["cheap", "expensive", "enough", "change"], 1, "£1,000 — это дорого, поэтому too expensive."),
            q("I've got ten pounds. The ticket is six pounds. It's ___.", ["enough", "too expensive", "not enough", "change"], 0, "Шести фунтов достаточно, денег хватает: It's enough."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Хватает или нет?",
          "write",
          "~3 мин",
          "У тебя есть £10. Посмотри на цены и напиши 4 предложения о том, хватает ли денег на каждую покупку (It's enough. / It's too expensive. / I haven't got enough money.).\na T-shirt — £9, a book — £6, a jacket — £25, a bag — £12",
          {
            answer:
              "Образец: The book is £6. It's enough. The T-shirt is £9. It's enough. The jacket is £25. It's too expensive. I haven't got enough money for the bag.",
          },
        ),
        task(
          "speak-1",
          "Сколько у тебя денег?",
          "speak",
          "~2 мин",
          "Скажи, сколько у тебя карманных денег и что ты можешь на них купить. Используй I've got…, It's enough. / It's too expensive.",
          {
            audio: [
              "I've got ten pounds. A burger is four pounds. It's enough.",
              "This bag is fifty pounds. It's too expensive. I haven't got enough money.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I haven't got enough moneys.\n2. This bag is too much expensive.\n3. How many money have you got?\n4. I've got only two pound.\n5. Here is your changes.",
          {
            answer:
              "1. I haven't got enough money.\n2. This bag is too expensive.\n3. How much money have you got?\n4. I've got only two pounds.\n5. Here is your change.",
          },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-08",
      title: "Диалог в магазине одежды: размер, цена, покупка",
      summary: "Разыгрываем диалог: выбираем вещь, спрашиваем размер, примеряем и покупаем.",
      blocks: [
        p(
          "Разыграем диалог в магазине одежды: продавец предлагает помощь, ты выбираешь вещь, спрашиваешь размер, примеряешь, узнаёшь цену и говоришь, что берёшь её.",
        ),
        table(
          ["Этап", "Реплика"],
          [
            { cells: ["Продавец", "Can I help you?"], audio: ["Can I help you?", "Can I help you?"] },
            { cells: ["Ты", "I'd like this jacket, please. Have you got it in size M?"], audio: ["I'd like this jacket, please. Have you got it in size M?", "I'd like this jacket, please. Have you got it in size M?"] },
            { cells: ["Продавец", "Yes, here you are."], audio: ["Yes, here you are.", "Yes, here you are."] },
            { cells: ["Ты", "Can I try it on?"], audio: ["Can I try it on?", "Can I try it on?"] },
            { cells: ["Продавец", "Yes, sure. How is it?"], audio: ["Yes, sure. How is it?", "Yes, sure. How is it?"] },
            { cells: ["Ты", "It fits! How much is it?"], audio: ["It fits! How much is it?", "It fits! How much is it?"] },
            { cells: ["Продавец", "It's forty pounds."], audio: ["It's forty pounds.", "It's forty pounds."] },
            { cells: ["Ты", "I'll take it. Here you are."], audio: ["I'll take it. Here you are.", "I'll take it. Here you are."] },
          ],
        ),
        note(
          "Try on — «примерять». С местоимением it частица on ставится после него: Can I try it on? (не Can I try on it?). It fits! — «Подходит по размеру!». I'll take it. — «Я возьму это». Too big — слишком большой, too small — слишком маленький.",
        ),
        list([
          "— Can I help you?",
          "— I'd like this jacket, please. Have you got it in size M?",
          "— Yes, here you are.",
          "— Can I try it on?",
          "— Yes, sure.",
          "— It fits! How much is it?",
          "— It's forty pounds.",
          "— I'll take it.",
        ]),
        quiz(
          [
            q("Как попросить примерить куртку?", ["Can I try on this jacket?", "Can I try this jacket on me?", "Can I fit this jacket?", "Can I take on this jacket?"], 0, "«Примерить куртку» — try on this jacket."),
            q("— Can I try on these jeans? — ___", ["Yes, sure. The fitting room is over there.", "I'll take it.", "It's too expensive.", "No, thank you."], 0, "Yes, sure. — «Да, конечно», продавец разрешает примерить."),
            q("It fits! I'll ___ it.", ["make", "take", "try", "have"], 1, "I'll take it. — «Я возьму это»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог в магазине одежды",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или представь оба голоса сам(а): выбор вещи, размер, примерка, цена и покупка. Минимум 8 реплик.",
          {
            audio: [
              "Can I help you?",
              "I'd like this jacket, please. Have you got it in size M?",
              "Yes, here you are.",
              "Can I try it on?",
              "Yes, sure. How is it?",
              "It fits! How much is it?",
              "It's forty pounds.",
              "I'll take it. Here you are.",
            ],
            answer: "Диалог из 8+ реплик.",
          },
        ),
        task(
          "write-1",
          "Расставь реплики по порядку",
          "write",
          "~3 мин",
          "Расставь реплики диалога в правильном порядке:\n1. It's forty pounds.\n2. Can I help you?\n3. It fits! I'll take it.\n4. I'd like this jacket, please. Have you got it in size M?\n5. Yes, here you are.\n6. Can I try it on?",
          { answer: "2 → 4 → 5 → 6 → 1 → 3" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день разыграй диалог в магазине одежды с родственником или другом. Через 3 дня — расскажи этот диалог вслух по памяти, не подглядывая в урок.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "a1-shopping-money-09",
      title: "Список покупок и рассказ о походе в магазин",
      summary: "Составляем список покупок и пишем короткое сообщение о походе в магазин.",
      blocks: [
        p(
          "Перед походом в магазин удобно составить список покупок — a shopping list. А потом можно коротко рассказать, куда ты ходил(а) и что купил(а).",
        ),
        list([
          "1) Список: bread, milk, cheese, two apples.",
          "2) Когда и куда: Yesterday I went to the supermarket.",
          "3) Что купил(а): I bought bread, milk and two apples.",
          "4) Сколько стоило: It was seven pounds.",
          "5) Как я доволен: I was happy because the food is tasty.",
        ], true),
        table(
          ["Настоящее время", "Прошедшее время", "Пример"],
          [
            ["go", "went", "Yesterday I went to the shop."],
            ["buy", "bought", "I bought bread and milk."],
            ["is / are", "was / were", "It was seven pounds."],
          ],
        ),
        note(
          "В списке покупок перед неисчисляемыми словами артикль не ставим: bread, milk, cheese. Количество указываем числом: two apples, a kilo of sugar. В рассказе о прошлом используем went (go), bought (buy), was (be) — это неправильные глаголы, подробнее о них в теме «Вчера: Past Simple».",
        ),
        quiz(
          [
            q("Как правильно записать список покупок?", ["two apples, bread, milk", "two apple, a bread, a milk", "two apples, a breads, milks", "apples two, bread, milk"], 0, "Two apples — с -s, а неисчисляемые bread и milk — без артикля."),
            q("I ___ to the shop and bought bread yesterday.", ["go", "went", "goes", "going"], 1, "Yesterday — прошедшее время, go → went."),
            q("Какое предложение о походе в магазин правильное?", ["I went to the shop and bought two apples.", "I go to the shop and buy two apples yesterday.", "I went to the shop and buy two apples.", "I went to shop and bought two apples."], 0, "Went и bought — прошедшее время, перед shop нужен артикль the."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Список покупок и рассказ",
          "write",
          "~5 мин",
          "Составь список покупок для пикника (5–6 пунктов), а затем напиши 4–5 предложений о походе в магазин: куда ты ходил(а), что купил(а) и сколько это стоило.",
          {
            answer:
              "Образец: Shopping list: bread, cheese, two apples, a bottle of water, a carton of juice.\nYesterday I went to the supermarket. I bought bread, cheese and two apples. I bought a bottle of water too. It was eight pounds. I was happy.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своём походе в магазин",
          "speak",
          "~2 мин",
          "Расскажи вслух, куда ты ходил(а) за покупками, что купил(а) и сколько заплатил(а). Используй went, bought, was.",
          {
            audio: [
              "Yesterday I went to the shop.",
              "I bought bread, milk and two apples.",
              "It was seven pounds.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в рассказе",
          "check",
          "~3 мин",
          "В рассказе четыре ошибки. Найди и исправь их:\nYesterday I go to the supermarket. I buy bread, milk and two apple. It was seven pound. I was happy.",
          {
            answer:
              "Yesterday I went to the supermarket. I bought bread, milk and two apples. It was seven pounds. I was happy.",
          },
        ),
      ],
    },
  ],
};
