// Урок B1.1 · Тема «Личный бюджет и банк» (money-shopping).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const MONEY_SHOPPING_LESSON: CourseLesson = {
  slug: "money-shopping",
  title: "Личный бюджет и банк",
  subtitle:
    "Говорим о деньгах, покупках и банковских услугах: all, both, none, each, every, too и enough, количественные слова, банк, цены и скидки, покупки онлайн, финансовые привычки и диалог в магазине.",
  sections: [
    {
      itemId: "b1a-money-shopping-01",
      title: "All, both, none, each, every",
      summary: "Говорим обо всех, обоих и ни одном: Both dresses are nice. All the shops are closed. None of the shops were open. Each bag has a price tag.",
      blocks: [
        p(
          "Слова all, both, none, each и every помогают говорить о количестве и группе предметов. All — «все» (три и больше) или «всё»; both — «оба» (ровно два); none — «ни один, нисколько»; each — «каждый по отдельности»; every — «каждый» (все без исключения).",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            ["all", "все (3+), всё", "All the shops are closed today. — Все магазины сегодня закрыты."],
            ["both", "оба, обе", "Both dresses are nice, but I prefer the blue one. — Оба платья хорошие…"],
            ["none", "ни один, нисколько", "None of the shops were open. — Ни один из магазинов не работал."],
            ["each", "каждый (по отдельности)", "Each bag has a price tag. — На каждой сумке есть ценник."],
            ["every", "каждый (все без исключения)", "I check prices in every shop. — Я проверяю цены в каждом магазине."],
          ],
        ),
        note(
          "После each и every глагол и существительное стоят в единственном числе: Every shop is closed. Each bag has a price tag (не Every shops are…). None — уже отрицательное слово, поэтому глагол с ним не отрицаем: None of the shops were open (не None of the shops weren't open).",
        ),
        list([
          "all the money — все деньги; all of us — мы все; all day — весь день",
          "both of them — оба из них; both dresses — оба платья",
          "none of them — никто из них; none of the shops — ни один из магазинов",
          "each of my friends — каждый из моих друзей; each bag — каждая сумка",
          "every day — каждый день; every customer — каждый покупатель",
        ]),
        quiz(
          [
            q("___ of the shops were open, so I couldn't buy anything.", ["All", "Both", "None", "Each"], 2, "«Ни один не был открыт» → None of the shops were open."),
            q("___ dresses are nice, but I like the red one more.", ["Both", "Every", "None", "Each"], 0, "Речь о двух платьях → Both dresses are nice."),
            q("___ bag has a price tag — you can see the price on all of them.", ["Each", "All", "Both", "None"], 0, "Перед существительным в единственном числе (bag has) → Each bag."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь all, both, none, each или every",
          "write",
          "~3 мин",
          "Вставь подходящее слово:\n1. ___ my sisters like shopping — we are three girls in the family.\n2. ___ of the two dresses was too expensive.\n3. ___ of the shops were open, so we went home.\n4. ___ bag in the shop has a price tag.\n5. I go to the supermarket ___ Saturday.",
          { answer: "1. All\n2. Both\n3. None\n4. Each\n5. every" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Every shops in the centre are open.\n2. None of the shops weren't open.\n3. Both of my sister like sweets.\n4. Each the bag has a price tag.\n5. All shop is closed today.",
          { answer: "1. Every shop in the centre is open.\n2. None of the shops were open.\n3. Both of my sisters like sweets.\n4. Each bag has a price tag.\n5. All the shops are closed today." },
        ),
        task(
          "speak-1",
          "Опиши свои покупки",
          "speak",
          "~2 мин",
          "Посмотри на вещи у себя в комнате и скажи 4 предложения с all, both, none, each или every: Both my trainers are white. Each book on my shelf has a price tag…",
          { audio: ["Both of my bags are black.", "All the shops in my street are small.", "None of my friends likes shopping.", "Every Saturday I go shopping with my mum."] },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-02",
      title: "Too и enough",
      summary: "Говорим, что «слишком» или «недостаточно»: This T-shirt is too expensive. I'm not old enough to drive. He doesn't have enough money.",
      blocks: [
        p(
          "Too + прилагательное или наречие значит «слишком» — больше, чем нужно, и обычно это мешает: This T-shirt is too expensive (я не могу его купить). Enough значит «достаточно». С прилагательными и наречиями enough ставится ПОСЛЕ слова (old enough, fast enough), а с существительными — ПЕРЕД ним (enough money, enough time).",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            ["too + прилагательное", "This T-shirt is too expensive.", "Эта футболка слишком дорогая."],
            ["too + наречие", "He drives too fast.", "Он ездит слишком быстро."],
            ["too much + неисчисляемое", "I spend too much money on sweets.", "Я трачу слишком много денег на сладости."],
            ["too many + исчисляемое", "There are too many people in the shop.", "В магазине слишком много людей."],
            ["прилагательное + enough", "I'm not old enough to drive.", "Я ещё недостаточно взрослый, чтобы водить машину."],
            ["enough + существительное", "He doesn't have enough money.", "У него недостаточно денег."],
          ],
        ),
        note(
          "Запомни порядок слов: enough money (не money enough), old enough (не enough old). Отрицание «недостаточно» — not + прилагательное + enough: The coat isn't warm enough. Too не означает «очень»: very expensive — очень дорогой (может, куплю), too expensive — слишком дорогой (не куплю).",
        ),
        list([
          "too expensive — слишком дорогой; too small — слишком маленький",
          "not cheap enough — недостаточно дешёвый",
          "enough time — достаточно времени; enough money — достаточно денег",
          "too much sugar — слишком много сахара",
          "too many things — слишком много вещей",
          "old enough to buy a bike — достаточно взрослый, чтобы купить велосипед",
        ]),
        quiz(
          [
            q("This bag is ___ expensive for me. I can't buy it.", ["very", "too", "enough", "many"], 1, "«Слишком дорогой, не могу купить» → too expensive."),
            q("I'm not old ___ to get a bank card.", ["enough", "too", "much", "many"], 0, "enough ставится после прилагательного: old enough."),
            q("He doesn't have ___ money to buy a new phone.", ["enough", "too", "many", "much"], 0, "Перед существительным money → enough money."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь too или enough",
          "write",
          "~3 мин",
          "Вставь too, enough, too much или too many:\n1. These jeans are ___ small for me.\n2. I don't have ___ time to go shopping today.\n3. The coffee is ___ hot to drink.\n4. There is ___ sugar in my tea.\n5. She isn't tall ___ to reach the top shelf.\n6. I have ___ things to do before the weekend.",
          { answer: "1. too\n2. enough\n3. too\n4. too much\n5. enough\n6. too many" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This coat is too much expensive.\n2. I don't have money enough.\n3. He isn't enough old to work.\n4. There are too much people in the shop.\n5. The bag is enough big for my laptop.",
          { answer: "1. This coat is too expensive.\n2. I don't have enough money.\n3. He isn't old enough to work.\n4. There are too many people in the shop.\n5. The bag is big enough for my laptop." },
        ),
        task(
          "speak-1",
          "Объясни, почему не купил(а)",
          "speak",
          "~2 мин",
          "Представь три вещи, которые тебе нравятся, но ты не можешь их купить. Скажи, почему: too expensive, not big enough, too many…",
          { audio: ["I like this jacket, but it's too expensive.", "This bag isn't big enough for my books.", "I don't have enough money for these trainers."] },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-03",
      title: "A few, a little, much, many, a lot of",
      summary: "Говорим о количестве денег и вещей: a few coins, a little money, How many coins…? How much money…? a lot of.",
      blocks: [
        p(
          "В английском существительные делятся на исчисляемые (coins, shops, items — можно посчитать) и неисчисляемые (money, time, information — нельзя посчитать по одному). От этого зависит выбор слова: a few — с исчисляемыми, a little — с неисчисляемыми; much — с неисчисляемыми, many — с исчисляемыми; a lot of — с теми и другими.",
        ),
        table(
          ["Слова", "С существительными", "Примеры"],
          [
            ["a few", "исчисляемые, мн. ч.", "a few coins, a few shops, a few items"],
            ["a little", "неисчисляемые", "a little money, a little time"],
            ["many", "исчисляемые (вопросы, отрицания)", "How many coins do you have? I don't have many coins."],
            ["much", "неисчисляемые (вопросы, отрицания)", "How much money do you have? I don't have much money."],
            ["a lot of / lots of", "и те и другие (утверждения)", "a lot of money, a lot of people, a lot of shops"],
          ],
        ),
        note(
          "В утверждениях чаще говорим a lot of: I have a lot of coins. Многие носители скажут I have many coins только в официальной речи. В вопросах и отрицаниях — many / much: Do you have many coins? I don't have much money. «Сколько стоит?» — How much is it? (не How many, ведь money неисчисляемое).",
        ),
        list([
          "How much is this bag? — Сколько стоит эта сумка?",
          "How much money do you need? — Сколько денег тебе нужно?",
          "How many shops did you visit? — Сколько магазинов ты посетил?",
          "There are a few coins in my pocket. — В моём кармане несколько монет.",
          "There is a little money left. — Осталось немного денег.",
          "a lot of people — много людей; a lot of work — много работы",
        ]),
        quiz(
          [
            q("There are ___ coins in my pocket — about five.", ["a little", "a few", "much", "a lot"], 1, "coins исчисляемое, «около пяти» → a few."),
            q("How ___ money have you got?", ["many", "much", "few", "lot"], 1, "money неисчисляемое → How much money."),
            q("I can't buy it. I don't have ___ money.", ["many", "a few", "much", "few"], 2, "Отрицание с неисчисляемым → much."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь a few, a little, much, many или a lot of",
          "write",
          "~3 мин",
          "Вставь подходящее слово:\n1. There are ___ coins on the table — maybe four or five.\n2. We don't have ___ time before the shop closes.\n3. She spends ___ of money on clothes.\n4. How ___ shops are there in your street?\n5. I have ___ money in my wallet, so I can pay for the coffee.\n6. How ___ does this jumper cost?",
          { answer: "1. a few\n2. much\n3. a lot\n4. many\n5. a little\n6. much" },
        ),
        task(
          "speak-1",
          "Посчитай свои вещи и деньги",
          "speak",
          "~2 мин",
          "Скажи 4 предложения о том, что у тебя есть: сколько у тебя карманных денег, сколько монет в кошельке или копилке, сколько магазинов рядом с домом. Используй a few, a little, a lot of, not much, not many.",
          { audio: ["I have a little pocket money with me.", "There are a few coins in my piggy bank.", "There are a lot of small shops near my house.", "I don't have much money this week."] },
        ),
        task(
          "listen-1",
          "Послушай и выбери слово",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши, сколько денег или вещей в каждом из них (немного, несколько, много).",
          {
            audio: [
              "I have a little money in my wallet.",
              "There are a few coins in my pocket.",
              "My mum spends a lot of money on food.",
              "There aren't many shops in our village.",
            ],
            answer: "1. немного денег\n2. несколько монет\n3. много денег\n4. мало магазинов",
          },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-04",
      title: "Банк и деньги: действия с деньгами",
      summary: "Называем банковские услуги и действия с деньгами: open a bank account, withdraw cash, borrow or lend money, save money, pay back a loan.",
      blocks: [
        p(
          "В банке и в жизни нам нужны глаголы: borrow (взять в долг), lend (дать в долг), owe (быть должным), save (копить), withdraw (снять со счёта), pay back (вернуть долг), afford (позволить себе). Они часто путаются, поэтому запомни, кто что делает.",
        ),
        table(
          ["Слово / фраза", "Перевод", "Пример"],
          [
            ["a bank account", "банковский счёт", "I'd like to open a bank account."],
            ["a cash machine", "банкомат", "You can withdraw cash at the cash machine."],
            ["a loan", "кредит, заём", "They took out a loan to buy a flat."],
            ["withdraw cash", "снять наличные", "I withdrew 50 pounds at the bank."],
            ["borrow money", "взять деньги в долг", "Can I borrow 10 pounds from you?"],
            ["lend money", "дать деньги в долг", "She lent me some money."],
            ["owe money", "быть должным", "I owe my brother 20 pounds."],
            ["pay back", "вернуть (долг)", "I'll pay you back tomorrow."],
          ],
        ),
        note(
          "Borrow и lend — противоположные слова: I borrow FROM someone (я беру), I lend TO someone (я даю). Не говори «Can you borrow me money?» — правильно «Can you lend me money?». Owe + человек + сумма: I owe you 5 pounds. Pay back + человек: I'll pay you back. Или pay back a loan. Withdraw — неправильный глагол: withdraw — withdrew — withdrawn.",
        ),
        list([
          "open / close a bank account — открыть / закрыть счёт",
          "take out a loan — взять кредит",
          "withdraw cash — снять наличные",
          "save money for something — копить на что-то",
          "pay by card / pay in cash — заплатить картой / наличными",
          "be in debt — быть в долгах",
        ]),
        quiz(
          [
            q("I want to buy a bike, but I don't have enough money. Can I ___ 100 pounds from you?", ["lend", "borrow", "owe", "withdraw"], 1, "Взять в долг у кого-то → borrow from someone."),
            q("I ___ my friend 20 pounds. I must pay it back.", ["lend", "borrow", "owe", "save"], 2, "Быть должным → owe."),
            q("Where can I withdraw cash?", ["At a cash machine.", "At a shopping list.", "At a price tag.", "At a special offer."], 0, "Наличные снимают в банкомате — at a cash machine."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь borrow, lend, owe, pay back, save или withdraw",
          "write",
          "~3 мин",
          "Вставь подходящий глагол в нужной форме:\n1. Can I ___ your pen? I forgot mine.\n2. He ___ me 10 pounds last week and he hasn't paid it back yet.\n3. I ___ you 5 pounds. I'll give them to you tomorrow.\n4. She is ___ money to buy a new laptop.\n5. You can ___ cash at the bank or at the cash machine.\n6. I promise I'll ___ you back next week.",
          { answer: "1. borrow\n2. lent\n3. owe\n4. saving\n5. withdraw\n6. pay" },
        ),
        task(
          "listen-1",
          "Послушай и выбери глагол",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши глагол, который описывает действие с деньгами, и переведи предложение.",
          {
            audio: [
              "I need to withdraw some cash from my bank account.",
              "My sister borrowed 20 pounds from me yesterday.",
              "He still owes me 50 pounds.",
              "They are saving money for a new car.",
            ],
            answer: "1. withdraw — Мне нужно снять наличные со счёта.\n2. borrowed — Моя сестра вчера заняла у меня 20 фунтов.\n3. owes — Он всё ещё должен мне 50 фунтов.\n4. saving — Они копят деньги на новую машину.",
          },
        ),
        task(
          "speak-1",
          "Диалог в банке",
          "speak",
          "~3 мин",
          "Разыграй короткий диалог в банке: ты хочешь открыть банковский счёт и снять наличные. Сотрудник задаёт вопросы, ты отвечаешь. Минимум 6 реплик.",
          { audio: ["Good morning! I'd like to open a bank account, please.", "Here is my passport.", "Can I withdraw some cash from my new account?", "Thank you very much!"] },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-05",
      title: "Цены, скидки и выгода",
      summary: "Говорим о ценах и выгоде: a bargain, a special offer, get a refund, cost a fortune, be worth it, afford.",
      blocks: [
        p(
          "Чтобы оценить покупку, нам нужны фразы: a bargain (выгодная покупка), a special offer (акция), get a refund (получить возврат денег), cost a fortune (стоить целое состояние), be worth it (стоить того), afford (позволить себе), value for money (выгодно по цене и качеству).",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["a bargain", "выгодная покупка", "This coat was a real bargain!"],
            ["a special offer", "специальное предложение, акция", "The shop has a special offer on trainers this week."],
            ["a price tag", "ценник", "There was no price tag on the jacket."],
            ["get a refund", "получить возврат денег", "If the jumper doesn't fit, you can get a refund."],
            ["cost a fortune", "стоить целое состояние", "That new phone costs a fortune!"],
            ["be worth it", "стоить того", "The tickets are expensive, but the show is worth it."],
            ["afford", "позволить себе", "We can't afford a new car this year."],
            ["value for money", "выгода по цене и качеству", "The hotel was good value for money."],
          ],
        ),
        note(
          "Afford обычно используется с can / can't: I can't afford this dress. После afford можно поставить to + глагол: I can't afford to buy it. После worth — существительное или глагол с -ing, но без to: It's worth buying (не It's worth to buy). Be worth it — «стоить затраченных денег или усилий»: The trip was expensive, but it was worth it.",
        ),
        list([
          "on special offer — по акции, по специальному предложению",
          "at half price — за полцены",
          "get a discount — получить скидку",
          "The price is too high. — Цена слишком высокая.",
          "It's not worth it. — Это того не стоит.",
          "It costs a fortune. — Это стоит целое состояние.",
        ]),
        quiz(
          [
            q("The tickets cost 100 pounds, but the concert was amazing. It was ___ it.", ["worth", "afford", "cost", "value"], 0, "«Стоило того» → be worth it."),
            q("These shoes were only 10 pounds! What a ___!", ["fortune", "refund", "bargain", "price tag"], 2, "Очень выгодная покупка → a bargain."),
            q("I can't ___ a new phone right now.", ["afford", "worth", "cost", "spend"], 0, "Позволить себе → can't afford + существительное."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слово из рамки",
          "write",
          "~3 мин",
          "Вставь подходящее слово: bargain, refund, fortune, worth, afford, special offer.\n1. This dress was only 15 pounds — a real ___ !\n2. The new smartphone costs a ___ .\n3. The film was long, but it was ___ it.\n4. We can't ___ a holiday this year.\n5. The shop has a ___ on winter coats this week.\n6. The shoes were too small, so I asked for a ___ .",
          { answer: "1. bargain\n2. fortune\n3. worth\n4. afford\n5. special offer\n6. refund" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This bike is worth to buy.\n2. I can't afford buying a new laptop.\n3. This bag costs a fortune? — No, it's only 10 pounds.\n4. She got a refund because the dress didn't fit to her.\n5. It's a good value for money.",
          { answer: "1. This bike is worth buying.\n2. I can't afford to buy a new laptop. (или I can't afford a new laptop.)\n3. Does this bag cost a fortune? — No, it's only 10 pounds.\n4. She got a refund because the dress didn't fit her.\n5. It's good value for money." },
        ),
        task(
          "speak-1",
          "Расскажи о выгодной покупке",
          "speak",
          "~2 мин",
          "Вспомни вещь, которую ты купил(а) выгодно. Расскажи: что это, сколько стоило, почему это была выгодная покупка, стоило ли оно того.",
          { audio: ["Last month I bought a jacket at half price. It was a real bargain.", "The trainers were expensive, but they are really good, so they were worth it."] },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-06",
      title: "Покупки в магазине и онлайн",
      summary: "Описываем покупки в магазине и онлайн: order online, pay by card, return an item, a shopping list, try on.",
      blocks: [
        p(
          "Покупки в магазине и в интернете описываются похожими фразами: make a shopping list, try on clothes, pay by card or in cash, order online, return an item, get a refund. В онлайн-магазине добавляются шаги: add to basket, pay online, wait for the delivery.",
        ),
        table(
          ["Где", "Действие", "Пример"],
          [
            ["В магазине", "make a shopping list", "I always make a shopping list before I go shopping."],
            ["В магазине", "try on", "Can I try on these jeans?"],
            ["На кассе", "pay by card / pay in cash", "Do you want to pay by card or in cash?"],
            ["Онлайн", "order online", "I often order online because it's cheaper."],
            ["Онлайн", "return an item", "You can return any item within 30 days."],
            ["Проблема", "get a refund", "If the item is broken, you can get a refund."],
          ],
        ),
        note(
          "Говорим pay BY card и pay IN cash — без артикля. Если называем покупку, добавляем for: I paid for the tickets by card. Глагол return уже значит «вернуть», поэтому не говори return back an item — просто return an item. Ещё: try on — примерить (одежду), wear — носить (быть одетым).",
        ),
        list(
          [
            "1) choose the item and add it to your basket",
            "2) pay by card / pay online",
            "3) wait for the delivery",
            "4) check the item when it arrives",
            "5) return it or get a refund if something is wrong",
          ],
          true,
        ),
        quiz(
          [
            q("Do you want to pay ___ card or ___ cash?", ["by / in", "in / by", "by / on", "with / in"], 0, "pay by card, pay in cash — устойчивые сочетания."),
            q("Can I ___ these jeans, please? I want to check the size.", ["try on", "try", "put on", "wear"], 0, "Примерить одежду → try on."),
            q("I often ___ online because the prices are lower.", ["order", "make", "do", "get"], 0, "Заказывать онлайн → order online."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Шаги онлайн-покупки",
          "write",
          "~3 мин",
          "Напиши 5 предложений — шаги покупки в интернет-магазине. Используй слова: choose, add to basket, pay by card, delivery, return an item.",
          { answer: "Образец: First, choose the item and add it to your basket. Then, pay by card online. After that, wait for the delivery. When the item arrives, check it. If something is wrong, return the item and get a refund." },
        ),
        task(
          "listen-1",
          "Послушай и определи, где происходит разговор",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три коротких диалога. Напиши, где происходит каждый разговор: в магазине или онлайн.",
          {
            audio: [
              "Can I try on this jacket? — Of course, the changing room is over there.",
              "I ordered these trainers online, but they are too small. Can I return them? — Yes, of course.",
              "Do you want to pay by card or in cash? — By card, please.",
            ],
            answer: "1. В магазине\n2. В магазине (возврат товара, заказанного онлайн)\n3. И в магазине, и онлайн (чаще в магазине)",
          },
        ),
        task(
          "speak-1",
          "Разыграй диалог в магазине",
          "speak",
          "~3 мин",
          "Разыграй диалог с продавцом: ты хочешь примерить вещь, спрашиваешь цену, платишь картой. Используй Can I try on…? How much is…? I'll pay by card.",
          { audio: ["Excuse me, can I try on these jeans?", "How much are they?", "I'll take them. Can I pay by card?", "Here you are. Thank you!"] },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-07",
      title: "Финансовые привычки и планы",
      summary: "Говорим о том, как мы тратим и копим: I try to save a little every month. I never spend all my pocket money at once.",
      blocks: [
        p(
          "О привычках говорим в Present Simple с наречиями частоты: always, usually, often, sometimes, never. О том, что происходит в этот период (например, копишь на вещь), — в Present Continuous: I'm saving up for a new bike. Полезные глаголы: spend (тратить), save (копить), save up (накопить), waste (тратить впустую).",
        ),
        list([
          "I get pocket money from my parents every week.",
          "I try to save a little every month.",
          "I never spend all my pocket money at once.",
          "I'm saving up for a new bike.",
          "I don't waste money on things I don't need.",
          "I write down my expenses in a notebook.",
        ]),
        note(
          "Запомни предлоги: spend + деньги + ON + существительное: I spend a lot of money on books (не for books). Spend + время + -ing: I spend too much time playing games. Save up FOR — копить на: I'm saving up for a laptop. Waste money ON — тратить впустую на.",
        ),
        table(
          ["Глагол + предлог", "Пример", "Перевод"],
          [
            ["spend money on", "She spends too much money on clothes.", "Она тратит слишком много денег на одежду."],
            ["save money for", "I'm saving money for a holiday.", "Я коплю деньги на отпуск."],
            ["save up for", "He is saving up for a new phone.", "Он копит на новый телефон."],
            ["waste money on", "Don't waste money on cheap things.", "Не трать деньги впустую на дешёвые вещи."],
            ["pay for", "Who paid for the pizza?", "Кто заплатил за пиццу?"],
          ],
        ),
        quiz(
          [
            q("I spend a lot of money ___ books and films.", ["for", "on", "at", "in"], 1, "spend money on something."),
            q("She is saving ___ a new laptop.", ["on", "for", "at", "with"], 1, "save (up) for something — копить на что-то."),
            q("I never spend all my money ___ once.", ["at", "in", "on", "for"], 0, "at once — сразу, за один раз."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои финансовые привычки",
          "write",
          "~4 мин",
          "Напиши 5 предложений о своих финансовых привычках: откуда берёшь деньги, на что тратишь, как копишь, на что копишь сейчас, чего никогда не делаешь.",
          { answer: "Образец: I get pocket money from my parents every week. I spend some of it on snacks and transport, but I try not to waste money. I usually save a little every month. At the moment I am saving up for a new bike. I never spend all my money at once." },
        ),
        task(
          "speak-1",
          "На что ты копишь",
          "speak",
          "~2 мин",
          "Расскажи вслух, на что ты копишь или хотел(а) бы накопить, сколько это стоит и сколько времени тебе нужно. Используй save up for, afford, a bargain.",
          { audio: ["I am saving up for a new phone. It costs a fortune, so I save a little every week.", "I hope to buy it next year."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рассказ Тома о его финансовых привычках. Ответь: 1) Сколько денег он получает? 2) На что он тратит? 3) На что он копит?",
          {
            audio: [
              "I get 20 pounds of pocket money every week. I usually spend some of it on snacks and bus tickets, and I save the rest. At the moment I am saving up for a new skateboard.",
            ],
            answer: "1. 20 pounds a week.\n2. On snacks and bus tickets.\n3. For a new skateboard.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-08",
      title: "Диалог в банке или магазине",
      summary: "Разыгрываем диалог: I'd like to open a bank account, please. Can I see your passport? — Can I pay by card?",
      blocks: [
        p(
          "В банке и магазине диалог строится просто: сначала сотрудник спрашивает «How can I help you?», затем клиент вежливо говорит, что ему нужно (I'd like to…), потом сотрудник задаёт уточняющий вопрос и клиент отвечает. Вежливые фразы I'd like…, Could you…?, Can I…? звучат лучше, чем прямые I want.",
        ),
        table(
          ["Ситуация", "Сотрудник", "Клиент"],
          [
            ["Начало", "Good morning! How can I help you?", "I'd like to open a bank account, please."],
            ["Документы", "Can I see your passport, please?", "Here you are."],
            ["Покупка", "Do you want to pay by card or in cash?", "By card, please."],
            ["Примерка", "Can I help you?", "Can I try on this jacket?"],
            ["Возврат", "Would you like a refund?", "Yes, I'd like a refund, please."],
            ["Отказ от помощи", "Can I help you?", "I'm just looking, thanks."],
          ],
        ),
        note(
          "I'd like = I would like — вежливее, чем I want. После I'd like — to + глагол (I'd like to open…) или существительное (I'd like a refund). Сотрудник отвечает: Of course. / Certainly. / Here you are. Если не можете помочь: I'm afraid I can't. В магазине, если просто смотрите: I'm just looking, thanks.",
        ),
        list([
          "I'd like to open a bank account, please.",
          "I'd like to withdraw some cash.",
          "Can I try on these trainers?",
          "I'd like to return this item. It doesn't fit.",
          "Could I have a refund, please?",
          "Do you want to pay by card or in cash? — In cash, please.",
        ]),
        quiz(
          [
            q("— Good morning! How can I help you? — ___ open a bank account, please.", ["I'd like to", "I'd like", "I want", "I like"], 0, "После I'd like перед глаголом ставим to: I'd like to open…"),
            q("— Can I see your passport, please? — ___", ["Yes, I do.", "Here you are.", "No, I don't.", "Of course not."], 1, "Отдавая документ, говорим Here you are."),
            q("Вы хотите вернуть вещь и получить деньги обратно. Что сказать?", ["Can I try it on?", "I'd like a refund, please.", "I'm just looking, thanks.", "Can I pay by card?"], 1, "Возврат денег → I'd like a refund, please."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Диалог в банке",
          "speak",
          "~3 мин",
          "Разыграй диалог в банке: открой счёт, сыми наличные. Проговори обе роли: сотрудника и клиента. Минимум 6 реплик.",
          { audio: ["Good morning! How can I help you?", "I'd like to open a bank account, please.", "Can I see your passport? — Here you are.", "I'd also like to withdraw some cash."] },
        ),
        task(
          "speak-2",
          "Диалог в магазине",
          "speak",
          "~3 мин",
          "Разыграй диалог в магазине одежды: поздоровайся, попроси примерить вещь, спроси цену, заплати картой. Затем поменяйся ролями с партнёром.",
          { audio: ["Hello! Can I help you?", "Yes, can I try on this jacket in size M?", "How much is it?", "I'll take it. Can I pay by card?"] },
        ),
        task(
          "check-1",
          "Соедини реплики",
          "check",
          "~2 мин",
          "Соедини вопрос сотрудника и ответ клиента:\n1. How can I help you?   a) By card, please.\n2. Can I see your passport?   b) I'd like to open a bank account.\n3. Do you want to pay by card or in cash?   c) Here you are.\n4. Would you like a refund?   d) Yes, please. The shoes are too small.",
          { answer: "1 — b\n2 — c\n3 — a\n4 — d" },
        ),
      ],
    },
    {
      itemId: "b1a-money-shopping-09",
      title: "Пишу о своих финансовых привычках",
      summary: "Пишем короткий текст о финансовых привычках (5–6 предложений): I usually get pocket money…, I try to save…, I spend…",
      blocks: [
        p(
          "Текст о финансовых привычках строится по плану: откуда деньги → на что тратишь → как копишь → на что хочешь накопить → какая покупка была выгодной → чему хочешь научиться. О привычках пишем в Present Simple, о том, что происходит в этот период, — в Present Continuous: I'm saving up for a new laptop.",
        ),
        list(
          [
            "1) I usually get pocket money from my parents.",
            "2) I spend some of it on snacks and transport, but I try not to waste money.",
            "3) I try to save a little every month.",
            "4) I'm saving up for a new bike / a laptop.",
            "5) Last month I bought… — it was a real bargain.",
            "6) I would like to learn how to plan my budget better.",
          ],
          true,
        ),
        note(
          "Связки для текста: usually, every week, sometimes, at the moment, but, because, so. Не забывай предлоги: spend on, save up for, pay for. Слово money неисчисляемое, поэтому не говори «a money» или «monies».",
        ),
        table(
          ["Что хочу сказать", "Фраза", "Пример"],
          [
            ["Откуда деньги", "get pocket money", "I get pocket money every week."],
            ["На что трачу", "spend money on", "I spend some money on snacks."],
            ["Экономия", "save a little / save up for", "I'm saving up for a new laptop."],
            ["Выгодная покупка", "a real bargain", "My new trainers were a real bargain."],
            ["Возврат", "get a refund", "If I don't like it, I can get a refund."],
          ],
        ),
        quiz(
          [
            q("I usually ___ pocket money from my parents.", ["get", "gets", "am getting", "got"], 0, "usually → Present Simple; I → get."),
            q("At the moment I ___ up for a new bike.", ["save", "saves", "am saving", "saved"], 2, "At the moment → Present Continuous: am saving."),
            q("Какое предложение правильно продолжает текст о финансовых привычках?", ["I try to spend it wisely and save for things I really want.", "I try to spend it wisely and saving for things I really want.", "I try spend it wisely and save for things I really want.", "I try to spending it wisely and save for things I really want."], 0, "try to + глагол, save — вторая часть с try to: try to spend… and save…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о финансовых привычках",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока. Проверь предлоги (spend on, save up for) и времена (Present Simple для привычек, Present Continuous для того, что происходит сейчас).",
          { answer: "Образец: I usually get pocket money from my parents every week. I spend some of it on snacks and transport, but I try not to waste money. I try to save a little every month. At the moment I am saving up for a new laptop. Last month I bought a jumper at half price — it was a real bargain. I would like to learn how to plan my budget better." },
        ),
        task(
          "speak-1",
          "Расскажи текст вслух",
          "speak",
          "~2 мин",
          "Прочитай свой текст вслух два раза, затем расскажи его по памяти. Начни с фразы I usually get pocket money…",
          { audio: ["I usually get pocket money from my parents.", "I try to save a little every month.", "At the moment I am saving up for a new laptop."] },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня вернись к тексту и добавь одно предложение: что ты купил(а) в прошлом месяце и стоило ли оно того.",
          { repeat: "2 подхода: сейчас и через 2 дня." },
        ),
      ],
    },
  ],
};
