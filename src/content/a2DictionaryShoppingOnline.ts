// Словарь A2 · Тема «Покупки и интернет».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const SHOPPING_ONLINE_TOPIC: DictionaryTopicData = {
  slug: "shopping-online",
  title: "Онлайн-покупки и количество",
  description:
    "Покупки в интернет-магазине и в обычном магазине: количество, упаковки, заказ, доставка, скидки и отзывы.",
  words: [
    word("a-few", "a few", "/ə ˈfjuː/", "несколько (исчисляемые)", "I've got a few apples in my bag.", "У меня в сумке несколько яблок.", "с исчисляемыми существительными: a few apples, a few friends"),
    word("a-little", "a little", "/ə ˈlɪtl/", "немного (неисчисляемые)", "There is a little milk in the fridge.", "В холодильнике немного молока.", "с неисчисляемыми существительными: a little milk, a little money"),
    word("too-much", "too much", "/ˌtuː ˈmʌtʃ/", "слишком много (неисчисляемые)", "I drink too much coffee.", "Я пью слишком много кофе.", "too much + неисчисляемое: too much sugar, too much time"),
    word("too-many", "too many", "/ˌtuː ˈmeni/", "слишком много (исчисляемые)", "There are too many people in the bus.", "В автобусе слишком много людей.", "too many + исчисляемое множественное число: too many cars"),
    word("not-enough", "not enough", "/nɒt ɪˈnʌf/", "недостаточно", "We haven't got enough money for the tickets.", "У нас недостаточно денег на билеты.", "enough — «достаточно»; not enough — «недостаточно»"),
    word("delivery", "delivery", "/dɪˈlɪvəri/", "доставка", "The delivery is free for orders over 2000 roubles.", "Доставка бесплатная для заказов от 2000 рублей.", "free delivery — бесплатная доставка"),
    word("deliver", "deliver", "/dɪˈlɪvə/", "доставлять", "They deliver the order in three days.", "Они доставляют заказ за три дня.", "deliver something to a place"),
    word("courier", "courier", "/ˈkʊriə/", "курьер", "A courier brought the parcel to my door.", "Курьер принёс посылку к моей двери.", "a courier — человек, который доставляет заказы"),
    word("parcel", "parcel", "/ˈpɑːsl/", "посылка, бандероль", "I'm waiting for a parcel from my aunt.", "Я жду посылку от тёти.", "BrE parcel; AmE package — тоже «посылка»"),
    word("package", "package", "/ˈpækɪdʒ/", "упаковка, посылка", "The package arrived this morning.", "Посылка пришла сегодня утром.", "package — и упаковка, и посылка"),
    word("online-shop", "online shop", "/ˌɒnlaɪn ˈʃɒp/", "интернет-магазин", "This online shop sells books and toys.", "Этот интернет-магазин продаёт книги и игрушки.", "синоним: online store"),
    word("online-shopping", "online shopping", "/ˌɒnlaɪn ˈʃɒpɪŋ/", "покупки онлайн", "Online shopping saves a lot of time.", "Покупки онлайн экономят много времени.", "без артикля: do online shopping, like online shopping"),
    word("credit-card", "credit card", "/ˈkredɪt kɑːd/", "кредитная карта", "Can I pay by credit card?", "Можно заплатить кредитной картой?", "pay by credit card — платить картой"),
    word("discount", "discount", "/ˈdɪskaʊnt/", "скидка", "Students get a discount in this shop.", "В этом магазине студентам дают скидку.", "a discount of 10% — скидка 10%; get a discount"),
    word("review", "review", "/rɪˈvjuː/", "отзыв, обзор", "I read a good review of this game.", "Я прочитал хороший отзыв об этой игре.", "a review of something — отзыв о чём-то"),
    word("feedback", "feedback", "/ˈfiːdbæk/", "отзыв, обратная связь", "The shop asks customers for feedback.", "Магазин просит покупателей оставить отзыв.", "неисчисляемое: some feedback, give feedback"),
    word("refund", "refund", "/ˈriːfʌnd/", "возврат денег", "The shoes were too small, so I got a refund.", "Туфли были малы, поэтому мне вернули деньги.", "get a refund — получить деньги обратно"),
    word("sold-out", "sold out", "/ˌsəʊld ˈaʊt/", "распродан", "Sorry, this jacket is sold out.", "Извините, эта куртка распродана.", "be sold out — быть распроданным; антоним: in stock"),
    word("in-stock", "in stock", "/ɪn ˈstɒk/", "в наличии", "The new game is in stock now.", "Новая игра сейчас в наличии.", "in stock — есть в магазине; out of stock — нет"),
    word("a-packet-of", "a packet of", "/ə ˈpækɪt əv/", "пачка, пакетик", "I bought a packet of biscuits.", "Я купил пачку печенья.", "для мелких товаров в упаковке: a packet of crisps, a packet of tea"),
    word("a-carton-of", "a carton of", "/ə ˈkɑːtn əv/", "коробка, тетрапак (напитка)", "We need a carton of juice.", "Нам нужна коробка сока.", "жидкости в тетрапаке: a carton of milk, a carton of juice"),
    word("a-tin-of", "a tin of", "/ə ˈtɪn əv/", "банка (консервная)", "Mum opened a tin of soup.", "Мама открыла банку супа.", "BrE tin; AmE can: a can of beans"),
    word("a-jar-of", "a jar of", "/ə ˈdʒɑːr əv/", "банка (стеклянная)", "There is a jar of honey on the table.", "На столе банка мёда.", "стеклянные банки: a jar of jam, a jar of honey"),
    word("a-bunch-of", "a bunch of", "/ə ˈbʌntʃ əv/", "связка, пучок", "Can I have a bunch of bananas, please?", "Можно мне связку бананов, пожалуйста?", "a bunch of bananas — связка бананов; a bunch of flowers — букет"),
    word("a-loaf-of", "a loaf of", "/ə ˈləʊf əv/", "буханка", "My dad buys a loaf of bread every morning.", "Папа каждое утро покупает буханку хлеба.", "только с хлебом: a loaf of bread; две буханки — two loaves"),
    word("a-bar-of", "a bar of", "/ə ˈbɑːr əv/", "плитка, брусок", "He ate a bar of chocolate.", "Он съел плитку шоколада.", "a bar of chocolate — плитка шоколада; a bar of soap — кусок мыла"),
    word("a-bag-of", "a bag of", "/ə ˈbæɡ əv/", "пакет, упаковка", "We need a bag of sugar and a bag of flour.", "Нам нужен пакет сахара и пакет муки.", "a bag of sugar, a bag of apples"),
    word("a-box-of", "a box of", "/ə ˈbɒks əv/", "коробка", "Grandma gave me a box of chocolates.", "Бабушка подарила мне коробку конфет.", "a box of chocolates, a box of tea"),
    word("free-delivery", "free delivery", "/ˌfriː dɪˈlɪvəri/", "бесплатная доставка", "The shop offers free delivery on big orders.", "Магазин предлагает бесплатную доставку на большие заказы.", "free — «бесплатный»: free delivery, free entry"),
    word("out-of-stock", "out of stock", "/ˌaʊt əv ˈstɒk/", "нет в наличии", "This size is out of stock.", "Этого размера нет в наличии.", "антоним: in stock"),
    word("place-an-order", "place an order", "/ˌpleɪs ən ˈɔːdə/", "сделать заказ", "I placed an order for a new backpack.", "Я сделал заказ на новый рюкзак.", "past: placed an order; also: make an order"),
    word("leave-a-review", "leave a review", "/ˌliːv ə rɪˈvjuː/", "оставить отзыв", "Please leave a review about our online shop.", "Пожалуйста, оставьте отзыв о нашем интернет-магазине.", "leave a review about / of something"),
  ],
};
