// Урок B2.2 · Тема «Потребление и реклама» (consumer-culture).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CONSUMER_CULTURE_LESSON: CourseLesson = {
  slug: "consumer-culture",
  title: "Потребление и реклама",
  subtitle:
    "Анализируем рекламу и маркетинговые приёмы, обсуждаем импульсивные покупки, минимализм и ответственное потребление.",
  sections: [
    {
      itemId: "b2b-consumer-culture-01",
      title: "Виды рекламы и способы продвижения товаров",
      summary:
        "Учимся называть виды рекламы — от билбордов и роликов до продакт-плейсмента и таргетинга.",
      blocks: [
        p(
          "Реклама окружает нас повсюду, и для разных её видов в английском есть свои слова. Advertising — это реклама как деятельность (неисчисляемое); a commercial — рекламный ролик на телевидении или радио; a billboard — большой рекламный щит на улице; a banner — баннер в интернете или на здании; product placement — когда бренд платит за то, чтобы его товар появился в фильме или сериале. В интернете нам встречаются pop-up ads (всплывающие окна), targeted advertising (таргетированная реклама) и sponsored posts (спонсорские посты).",
        ),
        table(
          ["Вид рекламы", "Значение", "Пример"],
          [
            { cells: ["advertising", "реклама как деятельность", "Advertising is everywhere: on TV, online and even on packaging."], audio: ["Advertising is everywhere: on TV, online and even on packaging."] },
            { cells: ["commercial", "рекламный ролик", "I always make tea during the commercials."], audio: ["I always make tea during the commercials."] },
            { cells: ["billboard", "рекламный щит", "A huge billboard with a smiling model stood next to the road."] },
            { cells: ["banner", "баннер", "I clicked on a banner by mistake and opened a strange website."] },
            { cells: ["product placement", "продакт-плейсмент", "Product placement is when a brand pays for its drink to appear in a film."], audio: ["Product placement is when a brand pays for its drink to appear in a film."] },
            { cells: ["pop-up ad", "всплывающее окно с рекламой", "A pop-up ad covered the whole screen and I couldn't close it."] },
            { cells: ["targeted advertising", "таргетированная реклама", "Targeted advertising shows you products based on your online searches."] },
            { cells: ["sponsored post", "спонсорский пост", "A sponsored post can look like a normal post from a friend."] },
          ],
        ),
        note(
          "Различайте: advertising (деятельность, неисчисляемое), an advertisement / an advert / an ad (конкретное объявление; ad — разговорное), a commercial (ролик на ТВ или радио). Не говорите *an advertisement commercial*. Запомните предлоги: on a billboard, in a commercial, in a film (о продакт-плейсменте), during the commercials.",
        ),
        list([
          "The company launched a new advertising campaign with posters, billboards and online banners.",
          "During the match, the same commercial was shown four times.",
          "Product placement is often so natural that viewers don't notice it.",
          "I installed an ad blocker because pop-up ads made the website impossible to read.",
          "Sponsored posts from bloggers can be more effective than traditional advertising.",
        ]),
        quiz(
          [
            q(
              "Ты описываешь рекламу на улице: «Огромный рекламный щит с новым телефоном стоял у метро». Какое слово нужно вставить?",
              ["billboard", "commercial", "pop-up ad", "jingle"],
              0,
              "billboard — большой уличный рекламный щит; commercial — ролик на ТВ, pop-up ad — всплывающее окно.",
            ),
            q(
              "В эссе ты хочешь сказать: «Реклама — вездесущая часть современной жизни». Выбери правильный вариант с точки зрения исчисляемости.",
              [
                "Advertising is a part of modern life that we cannot escape.",
                "Advertisings are a part of modern life that we cannot escape.",
                "An advertising is a part of modern life that we cannot escape.",
                "Many advertisings are a part of modern life that we cannot escape.",
              ],
              0,
              "advertising в значении «реклама как деятельность» — неисчисляемое: Advertising is…, без артикля и без -s.",
            ),
            q(
              "В сериале герой постоянно пьёт конкретный сок, и зрители понимают, что это оплаченная реклама. Как назвать такой приём?",
              ["product placement", "targeted advertising", "a banner", "a flyer"],
              0,
              "product placement — размещение товара в фильме или сериале за плату; flyer — листовка, banner — баннер.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Где ты встречаешь рекламу",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о том, где ты встречаешь рекламу в течение дня. Используй не меньше четырёх видов рекламы: billboard, banner, commercial, product placement, pop-up ad, targeted advertising, sponsored post.",
          {
            answer:
              "Возможный вариант: In the morning I see targeted advertising on my phone before I even get up. On the way to school there are huge billboards with new phones and clothes. In the evening I watch a film, and I notice product placement every ten minutes. Sometimes a pop-up ad appears when I open a website, and I close it immediately. Advertisers really do find us everywhere.",
          },
        ),
        task(
          "speak-1",
          "Какой вид рекламы самый навязчивый?",
          "speak",
          "~2 мин",
          "Ответь вслух: «Какой вид рекламы раздражает тебя больше всего и почему?» (3–4 предложения). Используй названия видов рекламы и слова annoying, impossible to ignore, everywhere. Послушай образец.",
          {
            audio: [
              "For me, pop-up ads are the most annoying kind of advertising.",
              "They cover the screen and make a website impossible to read.",
              "Targeted advertising follows me everywhere, even after I have bought the product.",
              "I don't mind product placement if it fits the story naturally.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи вид рекламы",
          "listen",
          "~2 мин",
          "Послушай три высказывания и определи, о каком виде рекламы идёт речь: billboard, product placement или targeted advertising.",
          {
            audio: [
              "I keep seeing ads for trainers for a week after I searched for them online.",
              "The hero of the film always drinks a particular brand of coffee.",
              "From the train I can see the same advertisement for a bank for two kilometres.",
            ],
            answer: "1. targeted advertising\n2. product placement\n3. billboard",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-02",
      title: "Потребительское поведение и импульсивные покупки",
      summary:
        "Обсуждаем, как магазины и скидки подталкивают нас к покупкам, и учимся говорить о привычках тратить.",
      blocks: [
        p(
          "Магазины и онлайн-платформы делают всё, чтобы мы покупали не раздумывая. Импульсивные покупки (impulse buying) — это покупки, совершённые под влиянием минуты, без плана. Человека, который не может остановиться, называют shopaholic (шопоголик), а привычку «лечить» плохое настроение шопингом — retail therapy. Яркие скидки, «молниеносные распродажи» (flash sales) и ограниченные по времени предложения создают ощущение срочности: если не купишь сейчас, будет поздно. Полезные выражения: to splash out on something (раскошелиться на что-то), to be tempted by… (поддаться искушению), to buy on impulse (купить под влиянием минуты), window shopping (разглядывание витрин без покупок).",
        ),
        table(
          ["Слово / фраза", "Значение", "Пример"],
          [
            { cells: ["impulse buying", "импульсивные покупки", "Shops are designed to encourage impulse buying near the checkout."], audio: ["Shops are designed to encourage impulse buying near the checkout."] },
            { cells: ["shopaholic", "шопоголик", "My aunt is a real shopaholic: she can't walk past a sale."] },
            { cells: ["retail therapy", "шопинг как «лечение» от стресса", "For some people, retail therapy means buying things to feel better."] },
            { cells: ["to splash out on something", "раскошелиться на что-то", "We decided to splash out on a really good coffee machine."], audio: ["We decided to splash out on a really good coffee machine."] },
            { cells: ["flash sale", "молниеносная распродажа", "Flash sales create a feeling of urgency, so people buy faster."] },
            { cells: ["temptation", "соблазн", "I try not to walk past the bakery because the temptation is too strong."] },
            { cells: ["to buy on impulse", "купить под влиянием минуты", "I bought this jacket on impulse and have never worn it."] },
            { cells: ["window shopping", "разглядывание витрин", "Window shopping is free, and it helps me decide what I really need."] },
          ],
        ),
        note(
          "Запомните конструкции: to splash out on something (не *splash out something*); to be tempted to do something / to be tempted by something; to buy on impulse (без артикля). Shopaholic — исчисляемое: a shopaholic, shopaholics. Слово sale в значении «распродажа» исчисляемое: a sale, on sale (со скидкой), for sale (продаётся).",
        ),
        list([
          "I went to the supermarket for bread and came back with three impulse purchases.",
          "Special offers and flash sales make us buy things we never planned to buy.",
          "She spent her whole salary on clothes again — she is a real shopaholic.",
          "After a hard week, I sometimes treat myself to a coffee, but I try not to splash out on expensive things.",
          "Online shops use countdown timers to increase the temptation to buy.",
        ]),
        quiz(
          [
            q(
              "Ты рассказываешь, что купил дорогой подарок, на который долго копил. Выбери правильную конструкцию с splash out.",
              [
                "I finally splashed out on a new laptop.",
                "I finally splashed out a new laptop.",
                "I finally splashed out to a new laptop.",
                "I finally splashed out of a new laptop.",
              ],
              0,
              "splash out on something — потратить много денег на что-то приятное.",
            ),
            q(
              "Девушка покупает вещи, чтобы поднять себе настроение после stressful дня. Как она сама, скорее всего, назовёт это занятие?",
              ["retail therapy", "window shopping", "product placement", "impulse buying"],
              0,
              "retail therapy — шопинг как способ «лечения» от стресса; window shopping — без покупок.",
            ),
            q(
              "В тексте о покупках ты хочешь сказать: «Я купил этот свитер под влиянием минуты». Выбери правильный вариант.",
              [
                "I bought this sweater on impulse.",
                "I bought this sweater by impulse.",
                "I bought this sweater on an impulse moment.",
                "I bought this sweater in impulse.",
              ],
              0,
              "Устойчивое выражение: to buy something on impulse — купить под влиянием минуты.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Моя последняя импульсивная покупка",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о своей (или придуманной) импульсивной покупке: что случилось, что тебя соблазнило и что ты об этом думаешь сейчас. Используй impulse buying или to buy on impulse, temptation, flash sale, to splash out on, shopaholic.",
          {
            answer:
              "Возможный вариант: Last month I saw a flash sale on my favourite website and bought a pair of shoes on impulse. The temptation was too strong because the price was 50% off and the offer ended in two hours. I didn't really need them, but I couldn't stop myself. My friend says I'm becoming a shopaholic, and maybe she is right. Next time I will wait a day before I splash out on something I didn't plan to buy.",
          },
        ),
        task(
          "speak-1",
          "Как противостоять соблазну",
          "speak",
          "~2 мин",
          "Дай три совета, как не покупать лишнего, вслух (3–4 предложения). Используй impulse buying, temptation, flash sale, to splash out on. Послушай образец.",
          {
            audio: [
              "When you see a flash sale, wait twenty-four hours before you buy.",
              "Make a shopping list, because impulse buying often starts in the supermarket.",
              "Ask yourself: would I buy it if it were not on sale?",
              "Try to splash out only on things you will use for years.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о покупках",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. He splashed out a new car last month.\n2. I was tempting by the flash sale and bought two shirts.\n3. She is a real shopaholic and she can't walk past a sale.\n4. Online shops create a feeling of urgent with countdown timers.",
          {
            answer:
              "1. He splashed out on a new car last month.\n2. I was tempted by the flash sale and bought two shirts.\n3. She is a real shopaholic, and she can't walk past a sale.\n4. Online shops create a feeling of urgency with countdown timers.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-03",
      title: "Бренды и маркетинговые стратегии",
      summary:
        "Говорим о брендах, слоганах, логотипах, рекламных песенках и о том, как компании привлекают покупателей.",
      blocks: [
        p(
          "Компании продают не только товары, но и образ жизни. Чтобы бренд запомнился, используются разные инструменты: a slogan (короткая фраза-слоган), a logo (логотип), a jingle (запоминающаяся песенка из рекламы), brand image (образ бренда), word of mouth (сарафанное радио), an advertising agency (рекламное агентство). Потребительское общество (consumer society) живёт по законам consumerism — культа потребления, когда покупки становятся способом определить, кто ты.",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["slogan", "слоган", "A good slogan is short, easy to remember and easy to repeat."], audio: ["A good slogan is short, easy to remember and easy to repeat."] },
            { cells: ["logo", "логотип", "You can recognise the company's logo from far away."] },
            { cells: ["jingle", "рекламная песенка, джингл", "I still remember the jingle from a sweets advert I heard as a child."], audio: ["I still remember the jingle from a sweets advert I heard as a child."] },
            { cells: ["consumerism", "консьюмеризм, культ потребления", "Consumerism encourages us to buy things we don't really need."] },
            { cells: ["consumer / consumption", "потребитель / потребление", "The average consumer sees thousands of adverts every day."] },
            { cells: ["word of mouth", "сарафанное радио", "Word of mouth is still the most trusted form of advertising."] },
            { cells: ["an advertising agency", "рекламное агентство", "An advertising agency creates slogans, logos and whole campaigns."] },
            { cells: ["status symbol", "символ статуса", "For some people, an expensive watch is a status symbol."] },
          ],
        ),
        note(
          "consumer — «потребитель», consumption — «потребление» (неисчисляемое), consumerism — «культ потребления, консьюмеризм». Slogan и logo часто путают: slogan — это фраза («Just do it»), logo — графический знак. Word of mouth употребляется без артикля в значении «сарафанное радио»: by word of mouth, through word of mouth.",
        ),
        list([
          "The advertising agency came up with a slogan that everyone in the country knows.",
          "A simple logo can be more powerful than a long description of the product.",
          "Word of mouth is free advertising: satisfied customers bring their friends.",
          "Many people buy designer brands because they see them as status symbols.",
          "Critics of consumerism say that we work too much just to buy things we don't need.",
        ]),
        quiz(
          [
            q(
              "Компания придумала короткую фразу «Think different!» для рекламы своих компьютеров. Как назвать эту фразу?",
              ["a slogan", "a logo", "a jingle", "a billboard"],
              0,
              "slogan — короткая фраза-лозунг; logo — графический знак, jingle — песенка.",
            ),
            q(
              "Выберите грамматически правильное предложение о потребителях и потреблении.",
              [
                "Consumerism encourages people to buy more than they need.",
                "Consumerism encourage people to buy more than they need.",
                "The consumerism encourages people to buy more than they need.",
                "Consumerisms encourage people to buy more than they need.",
              ],
              0,
              "consumerism — неисчисляемое существительное, без артикля и без -s; согласуется с глаголом в единственном числе: encourages.",
            ),
            q(
              "Ты пишешь: «Люди доверяют рекомендациям друзей больше, чем рекламе». Какое выражение лучше всего подойдёт?",
              [
                "Word of mouth is more trusted than advertising.",
                "A word of mouth is more trusted than an advertising.",
                "Words of mouths are more trusted than advertising.",
                "The word of the mouth is more trusted than the advertising.",
              ],
              0,
              "word of mouth — устойчивое выражение без артикля: «сарафанное радио».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Бренд, который я запомнил",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о бренде, чей слоган или логотип ты хорошо помнишь. Используй slogan, logo, jingle, word of mouth, consumerism или status symbol.",
          {
            answer:
              "Возможный вариант: I still remember the slogan and the jingle of a chocolate bar I loved as a child. The logo is simple — a red circle with white letters — and I can recognise it from far away. I have never seen a commercial for it recently, but I still buy it because of word of mouth: my friends recommend it. For some people, certain brands are status symbols, but for me this chocolate is simply a pleasant memory. Advertising agencies know how to make us feel connected to a brand.",
          },
        ),
        task(
          "speak-1",
          "Придумай слоган",
          "speak",
          "~2 мин",
          "Придумай слоган для вымышленного продукта (например, школьного кафе или приложения для спорта) и произнеси его вслух. Затем объясни, почему он сработает (2–3 предложения): slogan, word of mouth, consumerism, brand image.",
          {
            audio: [
              "Our slogan is: 'Study hard, eat smart!'",
              "A short slogan stays in your head and spreads by word of mouth.",
              "A good slogan should promise something that people really want.",
              "The best advertising agencies test dozens of slogans before they choose one.",
            ],
          },
        ),
        task(
          "listen-1",
          "Услышь маркетинговый термин",
          "listen",
          "~2 мин",
          "Послушай три предложения и запиши, о каком маркетинговом понятии идёт речь: slogan, word of mouth, status symbol или consumerism.",
          {
            audio: [
              "The phrase 'Because you're worth it' has been used in their adverts for years.",
              "Most of our new customers come because a friend recommended us.",
              "Owning the newest phone is for many young people a sign of success.",
            ],
            answer: "1. slogan\n2. word of mouth\n3. status symbol",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-04",
      title: "Рекламные приёмы и манипуляции",
      summary:
        "Анализируем, как реклама убеждает нас: эмоции, знаменитости, скрытые сигналы и недостоверные обещания.",
      blocks: [
        p(
          "Реклама редко обращается к нашей логике — чаще она играет на эмоциях. Специалисты используют emotional appeal (апелляцию к чувствам), приглашают знаменитостей (celebrity endorsement), добавляют subliminal (подсознательные) сигналы и делают рекламу максимально persuasive (убедительной). К сожалению, не вся реклама честна: misleading (вводящие в заблуждение) обещания и false advertising (недостоверная реклама) могут стоить компании денег и репутации. Критическое мышление помогает нам не попадать под влияние — особенно когда реклама обещает, что товар сделает нас счастливее или успешнее.",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["emotional appeal", "воздействие на эмоции", "Adverts often rely on emotional appeal instead of facts."], audio: ["Adverts often rely on emotional appeal instead of facts."] },
            { cells: ["celebrity endorsement", "реклама со знаменитостью", "Celebrity endorsement works because fans trust their favourite actor or singer."], audio: ["Celebrity endorsement works because fans trust their favourite actor or singer."] },
            { cells: ["subliminal", "подсознательный, скрытый", "Some people believe that subliminal advertising can make us want a product."] },
            { cells: ["persuasive", "убедительный", "The advertisement is persuasive because it uses a warm family story."] },
            { cells: ["misleading", "вводящий в заблуждение", "The slogan was misleading because it promised more than the product could give."] },
            { cells: ["false advertising", "недостоверная реклама", "Making false claims about a product can be punished as false advertising."] },
            { cells: ["status symbol", "символ статуса", "The advert suggests that the watch is a status symbol for successful people."] },
          ],
        ),
        note(
          "Слово persuasive — «убедительный» (a persuasive argument, a persuasive advert), а persuade — «убеждать»: to persuade somebody to do something. Misleading — причастие от to mislead (вводить в заблуждение). False advertising — неисчисляемое: punish false advertising, be accused of false advertising (без an). Emotional appeal to — апелляция к чему-то: an appeal to fear, an appeal to emotions.",
        ),
        list([
          "Many adverts for perfume don't show the product at all — they sell a feeling, an image and a lifestyle.",
          "Using doctors or actors in white coats is a common way to make a commercial more persuasive.",
          "The advert was banned because its claims about the drink were misleading.",
          "Companies often use celebrity endorsement to make products seem more trustworthy.",
          "Bright colours, happy families and catchy music are all part of emotional appeal.",
        ]),
        quiz(
          [
            q(
              "В рекламе показывают улыбающуюся семью за завтраком, и голос говорит: «Это то, что важно в жизни». Какой приём используются?",
              ["emotional appeal", "false advertising", "product placement", "window shopping"],
              0,
              "emotional appeal — обращение к чувствам и образам, а не к фактам; остальные варианты — другие понятия.",
            ),
            q(
              "Выберите правильное предложение об убедительной рекламе.",
              [
                "The advertisement is persuasive because it tells a warm family story.",
                "The advertisement is persuaded because it tells a warm family story.",
                "The advertisement is persuade because it tells a warm family story.",
                "The advertisement is persuasion because it tells a warm family story.",
              ],
              0,
              "persuasive — прилагательное «убедительный»; persuaded — «убеждённый», persuasion — «убеждение».",
            ),
            q(
              "Товар обещает результат, которого не может дать, и это запрещено законом. Как назвать такую рекламу?",
              [
                "false advertising",
                "a false advertising",
                "falsely advertising",
                "advertising false",
              ],
              0,
              "false advertising — неисчисляемое словосочетание «недостоверная реклама»: без артикля a и без -ly.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Приёмы одной рекламы",
          "write",
          "~3 мин",
          "Вспомни любую рекламу (плакат, ролик, пост) и опиши её приёмы в 4–5 предложениях. Используй emotional appeal, celebrity endorsement, persuasive, misleading, subliminal или false advertising.",
          {
            answer:
              "Возможный вариант: Recently I saw a commercial for a sports drink. It used celebrity endorsement: a famous footballer was drinking it after a match. The emotional appeal was strong too — the music and the happy faces made the product look like the key to success. The advert was very persuasive, but I doubt that the drink makes anyone faster. I would call it misleading if the company promised amazing results. In general, I try to ignore subliminal signals and check the facts.",
          },
        ),
        task(
          "speak-1",
          "Согласен ли ты?",
          "speak",
          "~2 мин",
          "Выскажись вслух: «Реклама со знаменитостями манипулирует молодёжью». Согласен ты или нет? Приведи два аргумента. Используй celebrity endorsement, persuasive, misleading, emotional appeal. Послушай образец.",
          {
            audio: [
              "I think celebrity endorsement is especially powerful with young people.",
              "Fans trust their favourite singer, so the product seems more reliable.",
              "However, a famous face does not prove that the product is good.",
              "Adverts can be misleading even when they use no false facts at all.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи приём",
          "listen",
          "~2 мин",
          "Послушай три фрагмента рекламы и определи приём: celebrity endorsement, emotional appeal или misleading claim.",
          {
            audio: [
              "I'm a top model, and I use this shampoo every day.",
              "Imagine a warm summer evening with the people you love the most.",
              "This cream will make you look ten years younger in one week.",
            ],
            answer: "1. celebrity endorsement\n2. emotional appeal\n3. misleading claim (false advertising)",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-05",
      title: "Ответственное потребление и минимализм",
      summary:
        "Обсуждаем минимализм, разбор вещей, одноразовые товары и этичное потребление.",
      blocks: [
        p(
          "Всё больше людей задумываются о том, зачем им столько вещей. Минимализм (minimalism) — это философия, согласно которой важно не количество вещей, а то, что действительно имеет значение. Сторонники осознанного потребления регулярно устраивают declutter (разбирают и избавляются от лишнего), выбирают товары многоразового использования вместо одноразовых (disposable, single-use), избегают избыточной упаковки (excessive packaging) и критикуют культуру одноразового потребления (throwaway culture). Многие компании специально делают товары недолговечными — это называется planned obsolescence (запланированное устаревание).",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["minimalism", "минимализм", "Minimalism is about owning fewer things and focusing on what really matters."], audio: ["Minimalism is about owning fewer things and focusing on what really matters."] },
            { cells: ["declutter", "разбирать вещи, избавляться от хлама", "Every spring I declutter my wardrobe and give old clothes to charity."] },
            { cells: ["disposable / single-use", "одноразовый", "Disposable cups create a huge amount of rubbish."] },
            { cells: ["throwaway culture", "культура одноразового потребления", "Throwaway culture makes people replace things instead of repairing them."] },
            { cells: ["planned obsolescence", "запланированное устаревание", "Planned obsolescence means that products are designed to break after a few years."] },
            { cells: ["excessive packaging", "избыточная упаковка", "Many customers complain about excessive packaging and tiny products in huge boxes."] },
            { cells: ["ethical consumption", "этичное потребление", "Ethical consumption means thinking about people and the planet before you buy."] },
            { cells: ["fair trade", "справедливая торговля", "Fair trade guarantees a fair price for farmers in developing countries."] },
          ],
        ),
        note(
          "Minimalism — неисчисляемое: to practise minimalism, a fan of minimalism. Declutter — глагол (to declutter a room), не «to make declutter». Слово disposable — «одноразовый, выбрасываемый»: disposable plates, disposable income (свободные деньги). Single-use пишется через дефис: single-use plastic. Fair trade — «справедливая торговля», без артикля: buy fair trade coffee.",
        ),
        list([
          "Minimalism doesn't mean living with nothing — it means knowing what you really need.",
          "Last weekend I decluttered my room and found three bags of clothes I never wear.",
          "Single-use plastic bags are banned in many countries because of their environmental impact.",
          "Planned obsolescence is bad for both the planet and the customer's wallet.",
          "Buying fair trade products is one small step towards ethical consumption.",
        ]),
        quiz(
          [
            q(
              "Ты хочешь сказать: «Минимализм — это не про бедность, а про осознанный выбор». Выбери правильное предложение.",
              [
                "Minimalism is about choosing what really matters, not about being poor.",
                "Minimalism are about choosing what really matters, not about being poor.",
                "A minimalism is about choosing what really matters, not about being poor.",
                "Minimalisms are about choosing what really matters, not about being poor.",
              ],
              0,
              "minimalism — неисчисляемое существительное: Minimalism is…, без артикля и без -s.",
            ),
            q(
              "Компания выпускает телефон, который специально перестаёт получать обновления через два года, чтобы люди покупали новый. Как называется это явление?",
              ["planned obsolescence", "ethical consumption", "fair trade", "retail therapy"],
              0,
              "planned obsolescence — запланированное устаревание товара; остальные варианты — другие понятия.",
            ),
            q(
              "Выберите естественное предложение о разборе вещей.",
              [
                "I declutter my room every spring.",
                "I make a declutter in my room every spring.",
                "I declutter my room every spring with a declutter.",
                "I am declutter my room every spring.",
              ],
              0,
              "declutter — глагол «разбирать, избавляться от лишнего»: to declutter a room; без make и без am.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мой план осознанного потребления",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о том, что ты можешь изменить в своих привычках. Используй minimalism, declutter, disposable или single-use, excessive packaging, ethical consumption или fair trade.",
          {
            answer:
              "Возможный вариант: I would like to practise minimalism in my daily life. This month I am going to declutter my wardrobe and give the clothes I don't wear to charity. I will stop buying disposable cups and carry a reusable bottle instead. It is also important to avoid products with excessive packaging and choose items made in a fair trade system. I believe that ethical consumption starts with small daily decisions.",
          },
        ),
        task(
          "speak-1",
          "Минимализм: за и против",
          "speak",
          "~2 мин",
          "Выскажись вслух: «Минимализм делает жизнь лучше или беднее?» Приведи два аргумента (3–4 предложения). Послушай образец.",
          {
            audio: [
              "For me, minimalism makes life calmer and cheaper.",
              "When I declutter my flat, I feel like I can breathe again.",
              "However, a minimalist lifestyle is not for everyone.",
              "Some people enjoy collecting things, and that is not necessarily bad.",
            ],
          },
        ),
        task(
          "listen-1",
          "О каком понятии речь?",
          "listen",
          "~2 мин",
          "Послушай три предложения и запиши понятие: minimalism, planned obsolescence или throwaway culture.",
          {
            audio: [
              "Instead of buying a new phone every year, she keeps the old one as long as possible.",
              "The printer is designed to stop working after 5,000 pages, so customers have to buy a new one.",
              "We use something once, throw it away and never think about where it goes.",
            ],
            answer: "1. minimalism (сознательное потребление)\n2. planned obsolescence\n3. throwaway culture",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-06",
      title: "Реклама в школе и в интернете",
      summary:
        "Обсуждаем, где реклама уместна, а где нет: в школах, социальных сетях и мобильных приложениях.",
      blocks: [
        p(
          "Интернет сделал рекламу более точной и более навязчивой. Targeted advertising анализирует наши поисковые запросы и лайки; sponsored posts выглядят как обычные публикации друзей; pop-up ads и баннеры отвлекают во время чтения; блогеры получают деньги за рекламу товаров, особенно если их аудитория — подростки. В школе реклама особенно спорна: одни считают, что спонсорские плакаты и автоматы с газировкой нарушают учебную атмосферу, другие видят в этом источник финансирования. Важный аргумент — дети и подростки более уязвимы для манипуляций, поэтому реклама не должна быть нацелена на них.",
        ),
        table(
          ["Выражение", "Значение", "Пример"],
          [
            { cells: ["to target children", "ориентироваться на детей", "Many parents believe that adverts should not target children."], audio: ["Many parents believe that adverts should not target children."] },
            { cells: ["sponsored post", "спонсорский пост", "A sponsored post is often marked with the word 'ad'."] },
            { cells: ["pop-up ad / banner", "всплывающая реклама / баннер", "A pop-up ad covered the whole screen, and I couldn't close it."] },
            { cells: ["targeted advertising", "таргетированная реклама", "Targeted advertising uses your personal data to show you relevant products."] },
            { cells: ["influencer", "инфлюенсер, блогер с аудиторией", "Young influencers often advertise toys and clothes to their followers."] },
            { cells: ["to be exposed to advertising", "подвергаться воздействию рекламы", "Children are exposed to thousands of adverts a year."] },
            { cells: ["to ban advertising", "запрещать рекламу", "Some countries ban advertising of unhealthy food during children's programmes."] },
          ],
        ),
        note(
          "Запомните: to be aimed at / targeted at (children) — «нацеленный на»; to advertise something to somebody — «рекламировать что-то кому-то» (без предлога to после advertise). Пассив: Advertising should not be allowed in schools; Children should not be targeted by advertisers. Слово influencer — исчисляемое: an influencer, social media influencers.",
        ),
        list([
          "In my opinion, there should be no advertising in schools, because children cannot always recognise manipulation.",
          "Sponsored posts from influencers are often difficult to tell apart from honest reviews.",
          "Many parents are worried that online ads target young children.",
          "If pop-up ads were banned completely, websites would become much more pleasant to use.",
          "Some schools accept sponsorship from companies, but they should choose their partners carefully.",
        ]),
        quiz(
          [
            q(
              "В дискуссии ты хочешь сказать: «Реклама не должна быть нацелена на детей». Выбери правильный вариант с пассивом и предлогом.",
              [
                "Advertising should not be aimed at children.",
                "Advertising should not aimed at children.",
                "Advertising should not be aim at children.",
                "Advertising should not be aimed on children.",
              ],
              0,
              "Пассив с модальным глаголом: should not be aimed at — «не должна быть нацелена на».",
            ),
            q(
              "Блогер публикует фото новых кроссовок и получает за это деньги от бренда. Как называется такая публикация?",
              ["a sponsored post", "a billboard", "a jingle", "a flyer"],
              0,
              "sponsored post — спонсорский пост, оплаченный брендом; остальные варианты — другие виды рекламы.",
            ),
            q(
              "Выберите грамматически правильное предложение о детях и рекламе.",
              [
                "Children are exposed to thousands of adverts every year.",
                "Children are expose to thousands of adverts every year.",
                "Children expose to thousands of adverts every year.",
                "Children are exposed on thousands of adverts every year.",
              ],
              0,
              "be exposed to something — «подвергаться воздействию чего-то»: are exposed to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Реклама в школе: мнение",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений «Нужна ли реклама в школе?». Используй targeted advertising, sponsored post, to target children, to ban advertising, to be exposed to advertising.",
          {
            answer:
              "Возможный вариант: In my opinion, advertising should not be allowed in schools. Children are exposed to thousands of adverts online every day, and school should be a safe place without them. If companies target children with sweets and toys, it can affect their health and spending habits. Sponsored posts and banners in apps are especially difficult to recognise. That is why I believe schools should ban advertising completely.",
          },
        ),
        task(
          "speak-1",
          "Спор о рекламе в интернете",
          "speak",
          "~2 мин",
          "Ответь вслух: «Должны ли онлайн-платформы запрещать рекламу для пользователей младше 18 лет?» Приведи два аргумента (3–4 предложения). Послушай образец.",
          {
            audio: [
              "I think platforms should not show targeted advertising to teenagers.",
              "Young people cannot always understand that a sponsored post is paid for.",
              "On the other hand, advertising pays for free services that everyone uses.",
              "Perhaps a better solution is to make all adverts clearly marked.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в высказываниях о рекламе",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Many adverts are aimed on young children.\n2. Influencers should always mark their sponsored posts, because teenagers can't always recognise them like advertising.\n3. Some people think that advertising should not allowed in schools.\n4. Children are expose to too many adverts on the internet.",
          {
            answer:
              "1. Many adverts are aimed at young children.\n2. Influencers should always mark their sponsored posts, because teenagers can't always recognise them as advertising.\n3. Some people think that advertising should not be allowed in schools.\n4. Children are exposed to too many adverts on the internet.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-07",
      title: "Пассив и условные предложения в анализе рекламы",
      summary:
        "Учимся описывать рекламу в пассиве и рассуждать о её последствиях с помощью условных предложений.",
      blocks: [
        p(
          "В анализе рекламы пассивный залог незаменим: он позволяет говорить о том, что происходит с потребителем, не называя виновника. Adverts are designed to attract attention; Products are advertised as the best on the market; Shoppers are made to feel special; Children are influenced by colourful characters. В условных предложениях мы обсуждаем последствия: If people were better informed, they wouldn't be tricked by misleading advertising (Second Conditional); If the company had been honest, it wouldn't have lost its customers (Third Conditional).",
        ),
        table(
          ["Конструкция", "Форма", "Пример"],
          [
            { cells: ["Present Simple Passive", "am / is / are + V3", "Adverts are designed to attract our attention."], audio: ["Adverts are designed to attract our attention."] },
            { cells: ["Present Perfect Passive", "has / have been + V3", "The product has been advertised as a healthy choice."] },
            { cells: ["Modal Passive", "can / should + be + V3", "Subliminal messages should be banned completely."] },
            { cells: ["Second Conditional (пассив)", "If + Past Simple Passive, would(n't) be + V3", "If people were better informed, they wouldn't be tricked by misleading advertising."], audio: ["If people were better informed, they wouldn't be tricked by misleading advertising."] },
            { cells: ["Third Conditional (пассив)", "If + Past Perfect Passive, would(n't) have been + V3", "If the claim had been checked, the company wouldn't have been fined."] },
            { cells: ["Second Conditional (активный)", "If + Past Simple, would + V1", "If adverts told the whole truth, they would be less effective."] },
            { cells: ["Conditional с want", "If + Past Simple, … would want", "If companies wanted to sell more, they would study consumer behaviour."] },
          ],
        ),
        note(
          "Не забывайте про правило Second Conditional: в условной части — Past Simple (не would). В пассиве: If people were better informed (было бы), They wouldn't be tricked (их бы не обманывали). Ошибки: *If people would be better informed* и *they wouldn't be trick* недопустимы. В Present Simple Passive не путайте is и are: Adverts are designed…; The slogan is repeated…",
        ),
        list([
          "Every day, we are exposed to hundreds of adverts without even noticing them.",
          "The drink is advertised as a source of energy, although it is full of sugar.",
          "If adverts were completely honest, they would be much less persuasive.",
          "If the company had not used false advertising, it would not have been fined.",
          "Children should be protected from adverts that target them online.",
        ]),
        quiz(
          [
            q(
              "Закончите предложение в пассиве: «Многие рекламные ролики ___ для того, чтобы вызвать сильные эмоции».",
              ["are designed", "is designed", "design", "are design"],
              0,
              "Present Simple Passive с множественным числом: are designed to do something.",
            ),
            q(
              "Выберите правильное условное предложение о рекламе.",
              [
                "If people were better informed, they wouldn't be tricked by misleading advertising.",
                "If people would be better informed, they wouldn't be tricked by misleading advertising.",
                "If people were better informed, they wouldn't be trick by misleading advertising.",
                "If people are better informed, they wouldn't be tricked by misleading advertising.",
              ],
              0,
              "Second Conditional: If + Past Simple (were), следствие — wouldn't be + V3 (tricked).",
            ),
            q(
              "Перепишите в пассив: «The company repeated the slogan many times». Выберите правильный вариант.",
              [
                "The slogan was repeated many times.",
                "The slogan was repeat many times.",
                "The slogan repeated many times.",
                "The slogan is repeated many times by the company.",
              ],
              0,
              "Past Simple Passive: was + V3 (repeated); вариант D меняет время на Present Simple.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши в пассиве",
          "write",
          "~3 мин",
          "Перепиши предложения в пассивном залоге:\n1. Advertisers target children with bright colours. → Children…\n2. Companies make consumers buy things they don't need. → Consumers…\n3. The agency has created a new slogan. → A new slogan…\n4. People should ban misleading adverts. → Misleading adverts…\n5. The company had checked the claim before the advert appeared. → The claim…",
          {
            answer:
              "1. Children are targeted with bright colours.\n2. Consumers are made to buy things they don't need.\n3. A new slogan has been created by the agency.\n4. Misleading adverts should be banned.\n5. The claim had been checked before the advert appeared.",
          },
        ),
        task(
          "speak-1",
          "Что было бы, если бы…",
          "speak",
          "~2 мин",
          "Закончи вслух четыре условных предложения о рекламе. Обрати внимание на пассив в следствии. Послушай образцы.",
          {
            audio: [
              "If people were better informed, they wouldn't be tricked by misleading advertising.",
              "If adverts were banned completely, the internet would be much calmer.",
              "If the company had been honest, it wouldn't have lost its customers.",
              "If children were protected from targeted ads, they would spend less money online.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассиве и условных предложениях",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Adverts are design to attract our attention.\n2. The drink is advertised like a healthy choice.\n3. If people would be better informed, they wouldn't be tricked by misleading advertising.\n4. The company didn't use false advertising, otherwise it wouldn't have been fine.",
          {
            answer:
              "1. Adverts are designed to attract our attention.\n2. The drink is advertised as a healthy choice.\n3. If people were better informed, they wouldn't be tricked by misleading advertising.\n4. The company didn't use false advertising, otherwise it would have been fined.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-08",
      title: "Пишу анализ рекламного ролика или плаката",
      summary:
        "Учимся разбирать рекламу по плану: что изображено, какая идея, какие приёмы и кому она адресована.",
      blocks: [
        p(
          "Анализ рекламы — это короткий текст из 7–8 предложений, в котором ты не пересказываешь ролик, а объясняешь, как он работает. Полезная структура: 1) что изображено (The advertisement shows…); 2) какой продукт рекламируется (It advertises…); 3) главное сообщение (Its main message is…); 4) приёмы (It uses emotional appeal, celebrity endorsement…); 5) на кого рассчитана (The advert targets…); 6) насколько она убедительна и честна (I find it persuasive / misleading because…); 7) вывод (In my opinion, …).",
        ),
        list(
          [
            "1) Описание: The advertisement shows a happy family having breakfast in a bright kitchen.",
            "2) Продукт: It advertises a brand of orange juice that is sold in every supermarket.",
            "3) Главное сообщение: Its main message is that the product brings people together and gives them energy.",
            "4) Приёмы: The advert uses emotional appeal, warm colours and a catchy jingle that is easy to remember.",
            "5) Аудитория: It targets busy parents who want their children to eat healthily.",
            "6) Оценка: I find the advert persuasive, but some of its health claims are slightly misleading.",
            "7) Вывод: In my opinion, it is an effective piece of advertising, although viewers should check the facts.",
          ],
          true,
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["The advertisement shows…", "в рекламе показано…", "The advertisement shows a happy family at breakfast."], audio: ["The advertisement shows a happy family at breakfast."] },
            { cells: ["Its main message is that…", "главное сообщение — что…", "Its main message is that the product brings people together."] },
            { cells: ["It uses…", "в нём используется…", "It uses emotional appeal and a catchy jingle."] },
            { cells: ["It targets…", "он рассчитан на…", "It targets busy parents with young children."] },
            { cells: ["I find it persuasive / misleading because…", "я нахожу его убедительным / вводящим в заблуждение, потому что…", "I find it misleading because it hides the amount of sugar."] },
            { cells: ["In my opinion, …", "по моему мнению, …", "In my opinion, it is an effective advert."] },
          ],
        ),
        note(
          "Перед сдачей проверьте: 1) 7–8 предложений; 2) есть описание, сообщение, приёмы, аудитория и оценка; 3) использованы не меньше двух терминов (slogan, logo, emotional appeal, celebrity endorsement, targeted advertising, subliminal); 4) есть пассив (is shown, is aimed at, are used) и хотя бы одно условное предложение; 5) оценка подкреплена аргументом, а не просто «I like it».",
        ),
        quiz(
          [
            q(
              "Как лучше всего начать анализ плаката, на котором изображена семья на пляже с бутылкой лимонада?",
              [
                "The advertisement shows a smiling family on a beach with a bottle of lemonade.",
                "I liked this advertisement very much.",
                "In conclusion, the advertisement is good.",
                "Lemonade is a popular summer drink.",
              ],
              0,
              "Анализ начинается с описания того, что изображено; остальные варианты — оценка, вывод или общее утверждение.",
            ),
            q(
              "Тебе нужно сказать, на кого рассчитана реклама спортивного питания. Выбери правильный вариант.",
              [
                "The advert targets young people who go to the gym.",
                "The advert targets on young people who go to the gym.",
                "The advert is target young people who go to the gym.",
                "The advert targets to young people who go to the gym.",
              ],
              0,
              "to target somebody — «быть рассчитанным на кого-то», без предлога: targets young people.",
            ),
            q(
              "Найди предложение, которое уместно в выводе анализа рекламы.",
              [
                "In my opinion, the advert is effective, although its health claims are slightly misleading.",
                "For example, the family is having breakfast.",
                "The advertisement shows a bright kitchen.",
                "It advertises orange juice.",
              ],
              0,
              "Вывод содержит оценку с аргументом; остальные варианты — описание или факт из основной части.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Анализ рекламы",
          "write",
          "~6 мин",
          "Выбери любой рекламный ролик или плакат и напиши анализ из 7–8 предложений по плану: описание → продукт → главное сообщение → приёмы → аудитория → оценка → вывод. Используй не меньше двух терминов и одну пассивную конструкцию.",
          {
            answer:
              "Образец: The advertisement shows a group of friends laughing in a sunny park with bottles of a new soft drink. It advertises a low-sugar drink that is sold in supermarkets and schools. Its main message is that the product gives you energy and helps you enjoy time with friends. The advert uses emotional appeal and celebrity endorsement: a famous young singer is holding the bottle. It targets teenagers and students who care about sports and fashion. I find the advert persuasive, but I think it is slightly misleading because the drink still contains a lot of sugar. In my opinion, it is an effective piece of advertising, although viewers should check the facts before they believe the health claims.",
          },
        ),
        task(
          "speak-1",
          "Расскажи анализ вслух",
          "speak",
          "~3 мин",
          "Перескажи свой анализ вслух (7–8 предложений), не подглядывая. Не забудь назвать приёмы и объяснить, на кого рассчитана реклама. Послушай фразы-опоры.",
          {
            audio: [
              "The advertisement shows a group of friends in a sunny park.",
              "Its main message is that the product gives you energy.",
              "The advert uses emotional appeal and celebrity endorsement.",
              "It targets teenagers and students who care about sports.",
              "I find the advert persuasive, but some claims are slightly misleading.",
              "In my opinion, it is an effective piece of advertising.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи анализ по памяти. Через 3 дня напиши анализ другой рекламы (например, плаката в метро) в 7–8 предложениях, сохранив структуру и использовав другие приёмы.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-consumer-culture-09",
      title: "Представляю рекламу собственного продукта",
      summary:
        "Учимся придумывать и презентовать рекламу собственного продукта: слоган, выгода, призыв к действию.",
      blocks: [
        p(
          "Рекламная презентация продукта (a pitch) — это короткий монолог из 5–6 предложений, который строится по формуле: проблема → решение → выгода → доказательство → призыв к действию. Сначала задайте вопрос, который знаком аудитории (Are you tired of…?), затем представьте продукт (Our new…), назовите главную выгоду (It will help you…), добавьте причину поверить (Unlike other products, it…), а в конце — призыв к действию (Try it today! Order now!). Слоган (slogan) должен быть коротким и запоминающимся, логотип (logo) — простым, а всё сообщение — убедительным (persuasive), но не вводящим в заблуждение (misleading).",
        ),
        list(
          [
            "1) Проблема: Are you tired of boring notebooks that fall apart after a month?",
            "2) Решение: Meet our new smart notebook — the only notebook you will need this year.",
            "3) Выгода: It helps you organise your notes, remember deadlines and study faster.",
            "4) Доказательство: Unlike ordinary notebooks, it is made from recycled paper and comes with a five-year guarantee.",
            "5) Призыв к действию: Order before Friday and get a free set of colourful stickers!",
            "6) Слоган: Smart notebook — smart student.",
          ],
          true,
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["Are you tired of…?", "Вам надоело…?", "Are you tired of boring notebooks?"], audio: ["Are you tired of boring notebooks?"] },
            { cells: ["Meet our new…", "знакомьтесь с нашим новым…", "Meet our new smart notebook!"], audio: ["Meet our new smart notebook!"] },
            { cells: ["It helps you…", "он помогает вам…", "It helps you organise your notes."] },
            { cells: ["Unlike other products, …", "в отличие от других товаров, …", "Unlike other notebooks, it is made from recycled paper."] },
            { cells: ["Order before Friday and get…", "закажите до пятницы и получите…", "Order before Friday and get a free gift!"], audio: ["Order before Friday and get a free gift!"] },
            { cells: ["Try it today!", "попробуйте сегодня!", "Try it today and see the difference!"] },
          ],
        ),
        note(
          "В рекламном тексте уместны императивы (Try it today! Order now!) и обращения к зрителю (you), но избегайте ложных обещаний: если продукт не может «изменить жизнь за один день», скажите честнее — it will help you save time. Не путайте persuasive (убедительный) и convincing (убедительный в споре); misleading (вводящий в заблуждение) — то, чего в хорошей рекламе быть не должно.",
        ),
        quiz(
          [
            q(
              "Ты презентуешь приложение для изучения английского. Какая первая фраза лучше всего подойдёт для рекламного ролика?",
              [
                "Are you tired of forgetting new words as soon as you learn them?",
                "Our app was developed in 2021 by a small team.",
                "I would like to tell you about our application.",
                "This is an application that helps people learn English words.",
              ],
              0,
              "Реклама начинается с проблемы, близкой аудитории; остальные варианты — сухие факты или нейтральное представление.",
            ),
            q(
              "Выбери грамматически правильный призыв к действию в рекламе.",
              [
                "Try it today and see the difference!",
                "Try it today and see the different!",
                "Try it today and see a difference thing!",
                "Trying it today and seeing the difference!",
              ],
              0,
              "Императив Try… and see…; difference — существительное «разница».",
            ),
            q(
              "Чем отличается убедительная реклама от вводящей в заблуждение?",
              [
                "A persuasive advert gives real reasons to buy the product, while a misleading advert promises things that are not true.",
                "A persuasive advert always lies, while a misleading advert tells the truth.",
                "A persuasive advert is always long, while a misleading advert is always short.",
                "A persuasive advert never uses a slogan, while a misleading advert always uses one.",
              ],
              0,
              "persuasive — убедительный, опирается на реальные аргументы; misleading — вводит в заблуждение, обещая то, чего продукт не может дать.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Придумай рекламу продукта",
          "write",
          "~4 мин",
          "Придумай свой продукт (можно фантастический) и напиши его рекламу из 5–6 предложений по схеме: проблема → решение → выгода → доказательство → призыв к действию. Придумай слоган и опиши логотип. Используй не меньше трёх фраз из таблицы.",
          {
            answer:
              "Образец: Are you tired of losing your keys every morning? Meet our new KeyFinder — a small device that helps you find anything in seconds. Unlike other trackers, it works without the internet and its battery lasts a whole year. It is made from recycled plastic and comes in five bright colours. Order before Sunday and get a free keyring with your logo. KeyFinder — find it, don't lose it!",
          },
        ),
        task(
          "speak-1",
          "Презентуй продукт",
          "speak",
          "~3 мин",
          "Представь свою рекламу вслух (40–60 секунд): проблема → продукт → выгода → призыв к действию. Говори энергично и уверенно, как в настоящей рекламе. Послушай образец.",
          {
            audio: [
              "Are you tired of boring notebooks?",
              "Meet our new smart notebook — the only notebook you will need this year.",
              "It helps you organise your notes and remember deadlines.",
              "Unlike ordinary notebooks, it is made from recycled paper.",
              "Order before Friday and get a free set of stickers!",
              "Smart notebook — smart student.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь рекламу по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь свою рекламу: 1) 5–6 предложений; 2) есть проблема, продукт, выгода, доказательство и призыв к действию; 3) придуман слоган; 4) нет ложных обещаний (misleading claims); 5) использованы не меньше трёх фраз из таблицы; 6) есть хотя бы одно предложение в пассиве (is made from, is designed for). Представь рекламу преподавателю или другу и спроси, купил бы он этот продукт и почему.",
        ),
      ],
    },
  ],
};
