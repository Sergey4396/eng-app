// Урок B2.2 · Тема «Мода и самовыражение» (fashion-style).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FASHION_STYLE_LESSON: CourseLesson = {
  slug: "fashion-style",
  title: "Мода и самовыражение",
  subtitle:
    "Описываем одежду и стили, обсуждаем моду как способ самовыражения, показы, дресс-код и устойчивую моду.",
  sections: [
    {
      itemId: "b2b-fashion-style-01",
      title: "Одежда, аксессуары и материалы: описываем образ",
      summary:
        "Учимся называть элементы одежды, аксессуары и ткани и правильно описывать, из чего состоит образ.",
      blocks: [
        p(
          "Чтобы описать, во что одет человек, недостаточно знать отдельные слова — важно соединить их в естественное описание. Сначала назовите вещь (a blazer, a trench coat, a tailored suit, a handbag), затем материал (denim, silk, velvet, cashmere) и посадку (loose-fitting, oversized, tailored). Помните, что outfit — это весь образ целиком, а garment — формальное слово для отдельного предмета одежды: Every garment in this collection is made from natural fabric.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            {
              cells: ["outfit", "весь образ, комплект", "She put together a simple outfit: a white blouse and wide trousers."],
              audio: ["She put together a simple outfit: a white blouse and wide trousers."],
            },
            {
              cells: ["garment", "предмет одежды (формально)", "Each garment is checked before it goes to the shop."],
              audio: ["Each garment is checked before it goes to the shop."],
            },
            {
              cells: ["capsule wardrobe", "капсульный гардероб", "A capsule wardrobe saves time in the morning."],
            },
            {
              cells: ["blazer, trench coat, tailored suit", "пиджак, тренч, костюм по фигуре", "He wore a tailored suit and a classic trench coat."],
              audio: ["He wore a tailored suit and a classic trench coat."],
            },
            {
              cells: ["handbag, jewellery", "сумка, украшения", "She doesn't wear much jewellery, only a silver ring."],
              audio: ["She doesn't wear much jewellery, only a silver ring."],
            },
            {
              cells: ["denim, silk, velvet, cashmere", "деним, шёлк, бархат, кашемир", "This scarf is pure silk, and the jacket is made of denim."],
              audio: ["This scarf is pure silk, and the jacket is made of denim."],
            },
            {
              cells: ["loose-fitting, oversized", "свободный, на размер больше", "Oversized sweaters look cosy with loose-fitting trousers."],
            },
          ],
        ),
        note(
          "Типичные ошибки: 1) названия тканей работают как прилагательные, без предлога и апострофа: a silk dress, a velvet jacket (не a silk's dress); 2) clothes и jeans — только множественное число: clothes are…, a pair of jeans; 3) jewellery неисчисляемое: some jewellery, much jewellery (не a jewellery, не jewelleries); 4) outfit — это образ, а не одна вещь.",
        ),
        list([
          "For the interview, I chose a tailored suit and a plain white shirt.",
          "A capsule wardrobe usually includes a blazer, a trench coat and two pairs of jeans.",
          "Cashmere is warmer than wool, but it is much more expensive.",
          "She was wearing a loose-fitting silk dress and carrying a small velvet handbag.",
          "He never wears jewellery except for a simple silver ring.",
        ]),
        quiz(
          [
            q(
              "Опишите наряд подруги: «На ней было бархатное платье и маленькая кожаная сумочка». Выберите правильный вариант.",
              [
                "She was wearing a velvet dress and a small leather handbag.",
                "She was wearing a velvet's dress and a small leather's handbag.",
                "She was wearing a dress of velvet and a handbag of small leather.",
                "She was wearing a velvets dress and a small leathers handbag.",
              ],
              0,
              "velvet и leather работают как прилагательные без предлога, апострофа и -s: a velvet dress, a leather handbag.",
            ),
            q(
              "Продавец в магазине говорит о каждой вещи отдельно: «Каждое изделие сшито вручную». Какое слово уместно в формальном описании?",
              ["outfit", "garment", "wardrobe", "look"],
              1,
              "garment — формальное слово «предмет одежды»; outfit — весь образ, wardrobe — гардероб, look — образ, вид.",
            ),
            q(
              "Вы описываете подарок: «Я почти не ношу украшения, только серебряное кольцо». Выберите грамматически верное предложение.",
              [
                "I don't wear much jewellery, only a silver ring.",
                "I don't wear many jewelleries, only a silver ring.",
                "I don't wear many jewellery, only a silver ring.",
                "I don't wear a jewellery, only a silver ring.",
              ],
              0,
              "jewellery — неисчисляемое существительное: much jewellery, без артикля a и без -s.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши три образа",
          "write",
          "~3 мин",
          "Опиши три образа из своей жизни (учёба, прогулка, праздник) по 2 предложения каждый: назови 3–4 вещи, материал хотя бы одной из них и посадку. Используй outfit, garment, denim, silk, velvet, cashmere, loose-fitting, oversized, jewellery.\nОбразец: For a walk I wear an oversized cashmere sweater and loose-fitting jeans. This outfit is comfortable and looks stylish.",
          {
            answer:
              "Возможный вариант:\n1. For a family dinner I wore a tailored suit, a silk blouse and a small handbag. Every garment was simple but elegant.\n2. At the weekend I prefer a denim jacket and loose-fitting trousers. This outfit is perfect for long walks.\n3. At the party she wore a velvet dress and silver jewellery. The dress was vintage, so nobody else had the same one.",
          },
        ),
        task(
          "speak-1",
          "Опиши, во что одет человек рядом",
          "speak",
          "~2 мин",
          "Посмотри на фото или вспомни знакомого и опиши его образ вслух: 4–5 предложений с названиями вещей, тканей и посадкой. Затем послушай образец и повтори его.",
          {
            audio: [
              "My friend is wearing a loose-fitting denim jacket and a plain white T-shirt.",
              "He has a vintage leather bag and a pair of trainers.",
              "Her outfit is simple, but the silk scarf makes it look elegant.",
              "She prefers oversized clothes because they are comfortable.",
            ],
          },
        ),
        task(
          "listen-1",
          "Услышь вещи и материалы",
          "listen",
          "~2 мин",
          "Послушай три описания и запиши, какие вещи и материалы в них названы.",
          {
            audio: [
              "He was wearing a tailored suit and a silk tie.",
              "She bought a cashmere sweater and a velvet scarf.",
              "My denim jacket is loose-fitting and very comfortable.",
            ],
            answer:
              "1. tailored suit, silk (tie).\n2. cashmere sweater, velvet scarf.\n3. denim jacket (loose-fitting).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-02",
      title: "Стили и направления в моде",
      summary:
        "Учимся описывать стили: классика, кэжуал, спорт, винтаж, стритстайл, оверсайз и другие направления.",
      blocks: [
        p(
          "Стиль (style) — это не одна вещь, а общее впечатление от образа: сочетание одежды, цветов и аксессуаров. Чтобы описать стиль, нам нужны прилагательные: classic, casual, sporty, vintage, street style, retro, oversized, loose-fitting, minimalist, extravagant, flamboyant. Слово vintage означает настоящую вещь прошлых лет, retro — стилизацию под прошлое, а old-fashioned — «старомодный» и часто звучит как критика.",
        ),
        table(
          ["Стиль", "Как описать", "Пример"],
          [
            { cells: ["classic", "строгая классика, простые линии", "A classic style means simple cuts and neutral colours."], audio: ["A classic style means simple cuts and neutral colours."] },
            { cells: ["casual", "повседневный, удобный", "For a casual look, wear jeans and a plain T-shirt."], audio: ["For a casual look, wear jeans and a plain T-shirt."] },
            { cells: ["sporty", "спортивный", "Sportswear has become part of everyday street style."] },
            { cells: ["vintage / retro", "винтаж / ретро", "She mixes vintage dresses with modern trainers."], audio: ["She mixes vintage dresses with modern trainers."] },
            { cells: ["street style", "уличный стиль", "Street style is a mix of comfort, music and youth culture."] },
            { cells: ["minimalist / understated", "минималистичный, сдержанный", "His outfits are minimalist: no bright colours, no logos."] },
            { cells: ["extravagant / flamboyant", "экстравагантный, яркий", "Flamboyant costumes suit the stage better than the office."], audio: ["Flamboyant costumes suit the stage better than the office."] },
          ],
        ),
        note(
          "Порядок прилагательных перед существительным: сначала оценка (beautiful), потом размер и посадка (oversized), затем возраст (vintage), цвет (black) и материал (silk). Поэтому естественно звучит an oversized vintage black jacket. Различайте fashionable — «модный, следующий моде» и stylish — «стильный, со вкусом одетый»: fashionable clothes могут быть неудобными, а stylish outfit всегда выглядит цельно.",
        ),
        list([
          "She prefers a minimalist style: plain cuts and neutral colours.",
          "A retro football shirt looks great with wide jeans.",
          "He is known for his flamboyant style and bright patterned jackets.",
          "Smart casual is a safe choice for an interview in a modern office.",
          "Vintage jeans are often better quality than new fast-fashion ones.",
        ]),
        quiz(
          [
            q(
              "Друг спрашивает, как ты относишься к яркой одежде. Ты хочешь сказать, что его экстравагантный стиль тебе нравится: «I like his ___ style — he isn't afraid of bright colours and unusual shapes.»",
              ["flamboyant", "understated", "plain", "muted"],
              0,
              "flamboyant — яркий, экстравагантный; understated, plain и muted — сдержанный, однотонный.",
            ),
            q(
              "Ты описываешь платье, которое купила на блошином рынке и которому больше тридцати лет. Какое слово точнее всего?",
              ["vintage", "old-fashioned", "casual", "sporty"],
              0,
              "vintage — настоящая вещь прошлых лет; old-fashioned звучит как критика, casual и sporty — о другом стиле.",
            ),
            q(
              "Выберите предложение с правильным порядком прилагательных: «Она надела свободный винтажный чёрный пиджак».",
              [
                "She wore a loose-fitting vintage black blazer.",
                "She wore a black vintage loose-fitting blazer.",
                "She wore a vintage loose-fitting black blazer.",
                "She wore a loose-fitting black vintage blazer.",
              ],
              0,
              "Порядок: посадка → возраст → цвет → существительное: loose-fitting vintage black blazer.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши три стиля",
          "write",
          "~3 мин",
          "Опиши три стиля из таблицы (например, classic, street style, flamboyant) по одному предложению. В каждом предложении должны быть название стиля, деталь одежды и цвет или материал.\nОбразец: Street style mixes oversized hoodies with expensive trainers and bright backpacks.",
          {
            answer:
              "Возможные варианты:\n1. Classic style means tailored suits, trench coats and neutral colours.\n2. Street style mixes oversized hoodies with expensive trainers and bright backpacks.\n3. Flamboyant style is full of velvet jackets, bold prints and statement accessories.",
          },
        ),
        task(
          "speak-1",
          "Опиши стиль знаменитости",
          "speak",
          "~2 мин",
          "Выбери известного человека и опиши его стиль вслух (4–5 предложений). Используй не меньше трёх прилагательных из урока. Послушай образец.",
          {
            audio: [
              "She often wears classic clothes: a tailored suit and a plain white shirt.",
              "Her style is minimalist, but she always looks elegant.",
              "He is famous for his flamboyant outfits and bright colours.",
              "I would describe her style as casual with a vintage touch.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании стиля",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She is very fashion: she always knows the latest trends.\n2. A vintage's dress from the 1970s can be expensive.\n3. He bought an oversized black nice hoodie.\n4. The retro style are popular among young people again.",
          {
            answer:
              "1. She is very fashionable: she always knows the latest trends.\n2. A vintage dress from the 1970s can be expensive.\n3. He bought a nice oversized black hoodie.\n4. The retro style is popular among young people again.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-03",
      title: "Мода как способ самовыражения",
      summary:
        "Обсуждаем, как одежда выражает личность, настроение и ценности человека.",
      blocks: [
        p(
          "Одежда — один из самых простых способов сказать что-то о себе, не произнося ни слова. Для многих людей это форма самовыражения (self-expression): через стиль мы показываем характер, настроение, принадлежность к группе или отношение к миру. Важно различать выражения: to express yourself through clothes (выражать себя через одежду), to stand out (выделяться), to fit in (быть как все), to feel comfortable in your own skin (чувствовать себя уверенно), a statement piece (вещь-акцент), to dress for yourself (одеваться для себя).",
        ),
        table(
          ["Выражение", "Значение", "Пример"],
          [
            { cells: ["self-expression", "самовыражение", "For many teenagers, fashion is a form of self-expression."], audio: ["For many teenagers, fashion is a form of self-expression."] },
            { cells: ["to express yourself", "выражать себя", "She expresses herself through bright colours and unusual accessories."], audio: ["She expresses herself through bright colours and unusual accessories."] },
            { cells: ["to stand out", "выделяться", "A statement piece helps you stand out in a crowd."] },
            { cells: ["to fit in", "быть как все, вписываться", "Some students wear a uniform because they want to fit in."] },
            { cells: ["to feel comfortable in your own skin", "чувствовать себя уверенно", "Fashion should help you feel comfortable in your own skin."] },
            { cells: ["a statement piece", "вещь-акцент", "His red jacket is a real statement piece."], audio: ["His red jacket is a real statement piece."] },
            { cells: ["to dress for yourself", "одеваться для себя", "My rule is simple: dress for yourself, not for others."] },
            { cells: ["identity", "самоощущение, идентичность", "Clothes can be an important part of a young person's identity."] },
          ],
        ),
        note(
          "После глагола express возвратное местоимение обязательно: to express yourself (не express you). Говорим express yourself through clothes / in the way you dress, а не by clothes. Слово identity — «самоощущение, идентичность», а не «личность» в бытовом смысле: a sense of identity — ощущение себя.",
        ),
        list([
          "For me, clothes are a way to express my mood: when I feel happy, I wear bright colours.",
          "He doesn't follow trends; he dresses for himself, and that is why his style is so original.",
          "A simple white shirt can be a statement piece if you wear it with confidence.",
          "Some people use fashion to fit in, while others use it to stand out.",
          "Self-expression doesn't have to be expensive: a hand-made scarf can say more than a designer bag.",
        ]),
        quiz(
          [
            q(
              "Ты пишешь в эссе: «Одежда помогает мне выразить себя». Выберите грамматически правильный вариант.",
              [
                "Clothes help me express myself.",
                "Clothes help me express me.",
                "Clothes help me to express my person.",
                "Clothes help me express by clothes.",
              ],
              0,
              "После express в значении «выражать себя» нужно возвратное местоимение: express myself.",
            ),
            q(
              "Девушка не любит выделяться и одевается так же, как её одноклассники. Какое выражение лучше всего описывает её поведение?",
              ["She wants to fit in.", "She wants to stand out.", "She dresses for herself.", "She is a fashion victim."],
              0,
              "to fit in — быть как все, не выделяться; to stand out — наоборот, выделяться.",
            ),
            q(
              "В тексте о самовыражении ты хочешь сказать: «Через одежду люди показывают, кто они». Выберите правильный предлог и формулировку.",
              [
                "People express themselves through clothes.",
                "People express themselves by clothes.",
                "People express them through clothes.",
                "People express theirselves through clothes.",
              ],
              0,
              "through clothes — «через одежду»; возвратное местоимение — themselves, а не theirselves.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что моя одежда говорит обо мне",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Что моя одежда говорит обо мне». Используй self-expression, to express yourself, to stand out или to fit in, a statement piece.",
          {
            answer:
              "Возможный вариант: For me, clothes are a form of self-expression. I express myself through simple colours and comfortable cuts. I don't try to stand out; I just want to feel comfortable in my own skin. My statement piece is my grandfather's vintage watch, which I wear every day. It reminds me that style is about personal meaning, not price.",
          },
        ),
        task(
          "speak-1",
          "Одежда и настроение",
          "speak",
          "~2 мин",
          "Ответь вслух на вопрос: «Меняется ли твой стиль в зависимости от настроения?» Приведи два примера. Послушай образец и повтори интонацию.",
          {
            audio: [
              "When I feel confident, I wear a bright shirt or a statement piece.",
              "On quiet days I choose loose-fitting clothes in neutral colours.",
              "I don't dress to fit in; I dress for myself.",
              "Clothes are a simple way to express yourself without words.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи отношение к моде",
          "listen",
          "~2 мин",
          "Послушай три высказывания о моде и определи: А — одежда как самовыражение, Б — желание быть как все, В — критика увлечения брендами.",
          {
            audio: [
              "I wear what I feel like wearing; my clothes show my mood.",
              "I bought these trainers because everyone in my class has them.",
              "People spend too much money on logos just to impress others.",
            ],
            answer: "1. А — самовыражение.\n2. Б — быть как все (to fit in).\n3. В — критика увлечения брендами.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-04",
      title: "Модная индустрия и показы",
      summary:
        "Знакомимся с лексикой о показах мод, подиуме, модных домах и дизайнерах.",
      blocks: [
        p(
          "Модная индустрия (the fashion industry) — это не только одежда, но и показы, журналы, реклама и огромные компании. Новая коллекция (a collection) рождается в модном доме (a fashion house) или в мастерской независимого дизайнера (a designer), а затем её представляют на показе мод (a fashion show) во время недели моды (fashion week). Модели идут по подиуму — runway (общее и AmE) или catwalk (BrE), — а фотографы и блогеры создают вокруг этого шум.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["fashion house", "модный дом", "The young designer worked for a famous fashion house in Paris."], audio: ["The young designer worked for a famous fashion house in Paris."] },
            { cells: ["designer", "дизайнер", "A good designer knows how to mix comfort and beauty."] },
            { cells: ["collection", "коллекция", "The spring collection was inspired by nature."] },
            { cells: ["fashion show", "показ мод", "Tickets for the fashion show sold out in minutes."], audio: ["Tickets for the fashion show sold out in minutes."] },
            { cells: ["runway / catwalk", "подиум", "The model walked down the runway in a long velvet dress."], audio: ["The model walked down the runway in a long velvet dress."] },
            { cells: ["fashion week", "неделя моды", "Fashion week brings designers, models and journalists to the city."] },
            { cells: ["supermodel", "супермодель", "She became a supermodel before she was twenty."] },
            { cells: ["trendsetter", "законодатель моды", "Street style bloggers have become real trendsetters."] },
          ],
        ),
        note(
          "Запомните устойчивые предлоги: on the catwalk / on the runway, at a fashion show, at fashion week. Слово model может быть и «модель» (человек), и «модель» (образец): a role model — пример для подражания. Designer как прилагательное означает «дизайнерский»: designer clothes, a designer bag.",
        ),
        list([
          "The fashion house presented its new collection at a fashion show in Milan.",
          "Everything changed when a famous supermodel wore that dress on the catwalk.",
          "Designers often look at street style for ideas, and then street style copies them back.",
          "During fashion week, the city is full of photographers and journalists.",
          "She dreams of working as a fashion designer, so she is learning to sew.",
        ]),
        quiz(
          [
            q(
              "Вы готовите сообщение о показе: «Новая коллекция модного дома была показана на подиуме в Париже». Выберите правильный вариант.",
              [
                "The fashion house showed its new collection on the catwalk in Paris.",
                "The fashion house showed its new collection in the catwalk in Paris.",
                "The fashion house showed its new collection at the catwalk in Paris.",
                "The fashion house showed its new collection to the catwalk in Paris.",
              ],
              0,
              "Подиум — on the catwalk / on the runway; at употребляется с событием: at a fashion show.",
            ),
            q(
              "Ты рассказываешь о человеке, который задаёт тренды, а не копирует их. Какое слово подойдёт?",
              ["a trendsetter", "a shopaholic", "a fashion victim", "an outfit"],
              0,
              "trendsetter — тот, кто задаёт моду; fashion victim — тот, кто слепо следует моде.",
            ),
            q(
              "Вопрос к тексту о неделе моды: «Что происходит на fashion week?» Выберите логичный и грамматически верный ответ.",
              [
                "Designers present their new collections at fashion shows.",
                "Designers present their new collections in fashion shows.",
                "Designers present their new collections on fashion shows.",
                "Designers present their new collections to fashion shows.",
              ],
              0,
              "С событиями show и week употребляется предлог at: at fashion shows, at fashion week.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Как создаётся коллекция",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о том, как создаётся коллекция: дизайнер → модный дом → показ → подиум → зрители. Используй fashion house, collection, fashion show, catwalk или runway, designer.",
          {
            answer:
              "Возможный вариант: A famous fashion house invited a young designer to create a new collection. She was inspired by street style and vintage clothes. The collection was shown at a fashion show during fashion week. Models walked down the catwalk in loose-fitting suits and silk dresses. The audience loved it, and the collection sold out in a week.",
          },
        ),
        task(
          "speak-1",
          "Опиши показ мод",
          "speak",
          "~2 мин",
          "Представь, что ты смотришь показ мод. Опиши вслух, что происходит (4–5 предложений): кто выходит на подиум, что на моделях, как реагируют зрители.",
          {
            audio: [
              "The fashion show started with a collection of oversized coats.",
              "Models walked down the runway in silk dresses and denim jackets.",
              "The designer came out at the end, and the audience stood up and clapped.",
              "Fashion week always turns the whole city into a catwalk.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о показе",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The model walked in the catwalk in a silk dress.\n2. A famous fashion house presented it's new collection.\n3. The show took place on the fashion week.\n4. She wants to become a fashion's designer.",
          {
            answer:
              "1. The model walked on the catwalk in a silk dress.\n2. A famous fashion house presented its new collection.\n3. The show took place at fashion week.\n4. She wants to become a fashion designer.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-05",
      title: "Ответственное потребление и устойчивая мода",
      summary:
        "Говорим о быстрой и устойчивой моде, апсайклинге, секонд-хенде и осознанном выборе одежды.",
      blocks: [
        p(
          "Модная индустрия — один из заметных источников отходов, поэтому всё больше людей выбирают ответственное потребление. Быстрая мода (fast fashion) предлагает дешёвые вещи, которые быстро выходят из моды, а устойчивая мода (sustainable fashion) призывает покупать меньше, выбирать качество и продлевать жизнь одежде: сдавать её в секонд-хенд (a thrift store), перешивать, заниматься апсайклингом (upcycling) или покупать винтаж.",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["fast fashion", "быстрая мода", "Fast fashion produces cheap clothes that are worn a few times."], audio: ["Fast fashion produces cheap clothes that are worn a few times."] },
            { cells: ["sustainable fashion", "устойчивая мода", "Sustainable fashion encourages people to buy less and choose quality."], audio: ["Sustainable fashion encourages people to buy less and choose quality."] },
            { cells: ["slow fashion", "медленная мода", "Slow fashion is about timeless pieces, not this week's trends."] },
            { cells: ["ethical fashion", "этичная мода", "Ethical fashion means fair pay for the people who make clothes."] },
            { cells: ["upcycling", "апсайклинг", "Upcycling turns old jeans into a new bag."], audio: ["Upcycling turns old jeans into a new bag."] },
            { cells: ["second-hand / thrift store", "секонд-хенд", "Most of my wardrobe comes from a local thrift store."] },
            { cells: ["to repair", "чинить, ремонтировать", "If a button falls off, repair the shirt instead of throwing it away."] },
            { cells: ["quality over quantity", "качество важнее количества", "My grandmother taught me to choose quality over quantity."], audio: ["My grandmother taught me to choose quality over quantity."] },
          ],
        ),
        note(
          "Полезные конструкции: to be made of / from (be made of silk, be made from recycled plastic), to be made by, to last longer. Сравните: recycle — перерабатывать промышленно (бутылка → новая бутылка), upcycle — превращать старую вещь в новую, более ценную (джинсы → сумка). Слово sustainable не переводится как «поддерживаемый»: sustainable fashion — экологичная и этичная мода.",
        ),
        list([
          "Instead of buying new clothes every month, try to choose quality over quantity.",
          "This jacket is made from recycled plastic bottles, and it looks surprisingly good.",
          "Upcycling is creative: you can turn an old shirt into a tote bag.",
          "Second-hand shops are popular with students because the prices are low and the clothes are unique.",
          "A sustainable wardrobe doesn't mean boring clothes — it means thinking before you buy.",
        ]),
        quiz(
          [
            q(
              "В эссе о моде ты хочешь подчеркнуть, что качество важнее количества. Выберите естественное предложение.",
              [
                "Sustainable fashion is about buying less and choosing quality over quantity.",
                "Sustainable fashion is about buying less and choosing quality over amount.",
                "Sustainable fashion is about buying fewer and choosing quality over quantity.",
                "Sustainable fashion is about buying less and choosing a quality over the quantity.",
              ],
              0,
              "Устойчивое сочетание quality over quantity; less относится к неисчисляемому buying.",
            ),
            q(
              "Мастер превращает старые джинсы в модную сумку. Как назвать это занятие?",
              ["upcycling", "fast fashion", "fashion week", "dress code"],
              0,
              "upcycling — вторая жизнь старой вещи; fast fashion — массовое дешёвое производство.",
            ),
            q(
              "Закончите предложение о материалах: «This sweater ___ cashmere, and it ___ in Scotland.»",
              ["is made of … was made", "is made from … made", "makes of … is made", "is made of … is make"],
              0,
              "Материал, который виден и сохраняется: be made of; страдательный залог в прошлом: was made.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Как продлить жизнь одежде",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Что я делаю, чтобы моя одежда служила дольше». Используй upcycling, second-hand или thrift store, to repair, quality over quantity.",
          {
            answer:
              "Возможный вариант: I try to choose quality over quantity, so I buy fewer but better clothes. I often buy second-hand jeans in a local thrift store because they are cheap and unique. When a button falls off, I repair it myself instead of throwing the shirt away. Last month I tried upcycling: I turned my old denim jacket into a bag. I think sustainable fashion starts with small habits.",
          },
        ),
        task(
          "speak-1",
          "Быстрая или устойчивая мода?",
          "speak",
          "~2 мин",
          "Выскажи своё мнение вслух: «Что важнее для студентов — дешёвая быстрая мода или более дорогая устойчивая одежда?» Приведи два аргумента. Послушай образец.",
          {
            audio: [
              "Fast fashion is cheap, but the clothes lose their shape after a few washes.",
              "Sustainable fashion is more expensive, but the pieces last for years.",
              "I prefer to buy second-hand because it is both cheap and eco-friendly.",
              "Quality over quantity is my rule for shopping.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи подход к одежде",
          "listen",
          "~2 мин",
          "Послушай три высказывания и определи: какое из них о быстрой моде, какое — об устойчивой моде, какое — об апсайклинге.",
          {
            audio: [
              "This dress cost ten euros and lost its shape after two washes.",
              "I only buy clothes that I can wear for years.",
              "I turned my old jeans into a bag for my laptop.",
            ],
            answer: "1. Быстрая мода (fast fashion).\n2. Устойчивая мода (sustainable / slow fashion).\n3. Апсайклинг (upcycling).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-06",
      title: "Школьная форма и дресс-код",
      summary:
        "Учимся обсуждать школьную форму и дресс-код: аргументы за и против, правила и исключения.",
      blocks: [
        p(
          "Школьная форма (school uniform) и дресс-код (dress code) — темы, которые вызывают споры почти в каждой стране. Одни считают, что форма помогает чувствовать равенство и экономит время утром, другие уверены, что она ограничивает самовыражение и мешает подросткам чувствовать себя собой. Для обсуждения нужны выражения: to follow a dress code, a strict dress code, formal wear, casual wear, smart casual, to be allowed, to be forbidden, to feel equal.",
        ),
        table(
          ["Выражение", "Значение", "Пример"],
          [
            { cells: ["a school uniform", "школьная форма", "In many British schools, students wear a school uniform."], audio: ["In many British schools, students wear a school uniform."] },
            { cells: ["a strict dress code", "строгий дресс-код", "The restaurant has a strict dress code: no sportswear."], audio: ["The restaurant has a strict dress code: no sportswear."] },
            { cells: ["to follow a dress code", "соблюдать дресс-код", "Employees are expected to follow the dress code."] },
            { cells: ["formal wear", "официальная, классическая одежда", "Formal wear is required for the ceremony."] },
            { cells: ["casual wear", "повседневная одежда", "On Fridays, casual wear is allowed."] },
            { cells: ["smart casual", "«умный кэжуал»", "Smart casual means jeans are fine, but sportswear is not."], audio: ["Smart casual means jeans are fine, but sportswear is not."] },
            { cells: ["to be allowed / forbidden", "разрешаться / запрещаться", "Bright colours are forbidden at our school."] },
          ],
        ),
        note(
          "School uniform — исчисляемое: a school uniform, school uniforms. Обратите внимание на пассив с глаголом allow: Students are allowed to wear… / Students are not allowed to wear… После must не ставится to: we must wear a uniform (не must to wear). Запрет можно выразить и так: This is forbidden / This is not allowed.",
        ),
        list([
          "In my opinion, a school uniform helps students feel equal, but it limits self-expression.",
          "If the school allowed casual wear, students would feel more comfortable.",
          "Some companies have a strict dress code, so workers have to wear a suit.",
          "Smart casual is a good choice for a school that wants both style and comfort.",
          "Uniforms should be comfortable and affordable for every family.",
        ]),
        quiz(
          [
            q(
              "Вы участвуете в дискуссии о форме. Выберите грамматически верное предложение «ученикам не разрешают носить шорты».",
              [
                "Students are not allowed to wear shorts.",
                "Students are not allowed wearing shorts.",
                "Students are not allow to wear shorts.",
                "Students do not allowed to wear shorts.",
              ],
              0,
              "be allowed to do something: are not allowed to wear.",
            ),
            q(
              "Отель просит гостей соблюдать дресс-код на ужине. Какое предложение звучит естественно?",
              [
                "Guests are expected to follow the dress code in the restaurant.",
                "Guests are expected to make the dress code in the restaurant.",
                "Guests are expected to do the dress code in the restaurant.",
                "Guests are expected to follow the dress uniform in the restaurant.",
              ],
              0,
              "Устойчивое сочетание to follow a dress code — соблюдать дресс-код.",
            ),
            q(
              "Что означает «smart casual» в объявлении о дресс-коде?",
              [
                "Neat, comfortable clothes such as jeans and a shirt, but not sportswear.",
                "A school uniform with a tie and a blazer.",
                "Only evening dresses and formal suits.",
                "Any clothes at all, including shorts and sandals.",
              ],
              0,
              "smart casual — аккуратная, но удобная одежда: джинсы, рубашка, пиджак; не спорт и не вечерний наряд.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Школьная форма: за и против",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений «Школьная форма: за и против». Используй school uniform, strict dress code, to be allowed или to be forbidden, self-expression. Приведи по одному аргументу за и против.",
          {
            answer:
              "Возможный вариант: In my opinion, a school uniform has both advantages and disadvantages. On the one hand, it helps students feel equal and saves time in the morning. On the other hand, a strict dress code limits self-expression. If students were allowed to choose some clothes, they would feel more comfortable. I believe a school uniform should be simple and affordable.",
          },
        ),
        task(
          "speak-1",
          "Твоё отношение к дресс-коду",
          "speak",
          "~2 мин",
          "Выскажи свою позицию: «Нужен ли строгий дресс-код в школе и на работе?» (4–5 предложений). Послушай образец и обрати внимание на условные предложения.",
          {
            audio: [
              "In my opinion, a school uniform helps students feel equal.",
              "However, a strict dress code can limit self-expression.",
              "If students were allowed to choose their clothes, they would feel more comfortable.",
              "Smart casual seems like a good compromise for many schools.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в высказываниях о форме",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Students are not allowed wearing sportswear at our school.\n2. Our school has a very strict dress code, so we must to wear a uniform.\n3. A school uniform help students feel equal.\n4. Smart casual are a good choice for a modern school.",
          {
            answer:
              "1. Students are not allowed to wear sportswear at our school.\n2. Our school has a very strict dress code, so we must wear a uniform.\n3. A school uniform helps students feel equal.\n4. Smart casual is a good choice for a modern school.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-07",
      title: "Мода прошлого и настоящего",
      summary:
        "Сравниваем, как одевались раньше и как одеваются сегодня, используя used to, while и лексику о трендах.",
      blocks: [
        p(
          "Чтобы сравнить моду прошлого и настоящего, нам нужны конструкции привычки в прошлом (used to + инфинитив, would + инфинитив для действий) и настоящего (now, today, these days, nowadays). Полезны и фразы о трендах: to go out of fashion (выходить из моды), to come back into fashion (снова входить в моду), to be in fashion / out of fashion, timeless (вне времени), a trend (тенденция), a fashion cycle (цикл моды).",
        ),
        table(
          ["Смысл", "Конструкция", "Пример"],
          [
            { cells: ["привычка в прошлом", "used to + V1", "In the past, people used to wear formal clothes every day."], audio: ["In the past, people used to wear formal clothes every day."] },
            { cells: ["привычка в прошлом (в рассказе)", "would + V1", "On Sundays, my grandfather would put on his best suit."] },
            { cells: ["сейчас", "now / today / these days", "Today, sportswear is everywhere."], audio: ["Today, sportswear is everywhere."] },
            { cells: ["сравнение", "while / whereas", "In the past, people wore hats, while today nobody does."] },
            { cells: ["выйти из моды", "to go out of fashion", "Long skirts went out of fashion, then came back again."] },
            { cells: ["снова войти в моду", "to come back into fashion", "Denim jackets have come back into fashion this spring."], audio: ["Denim jackets have come back into fashion this spring."] },
            { cells: ["вне времени", "timeless", "A classic trench coat is timeless."] },
          ],
        ),
        note(
          "Used to не имеет настоящего времени: формы use to для привычки сейчас нет — говорим usually или normally. В вопросах и отрицаниях: Did people use to wear…? / People didn't use to wear… Ошибка *In the past people used to wearing hats* недопустима: после used to — только инфинитив. Сочетание be used to + V-ing означает «привыкнуть к чему-то» и не имеет отношения к прошлому.",
        ),
        list([
          "Fifty years ago, men used to wear hats and suits even on weekends.",
          "Young people today wear sportswear to school, to the cinema and even to the office.",
          "Fashion is a cycle: what goes out of fashion usually comes back twenty years later.",
          "While our grandparents dressed formally, our generation prefers comfort.",
          "Nowadays, people choose trainers over high heels because they walk a lot.",
        ]),
        quiz(
          [
            q(
              "Вы пишете о прошлом: «Пятьдесят лет назад люди носили шляпы гораздо чаще». Выберите правильную конструкцию.",
              [
                "Fifty years ago, people used to wear hats much more often.",
                "Fifty years ago, people used to wearing hats much more often.",
                "Fifty years ago, people were used to wear hats much more often.",
                "Fifty years ago, people use to wear hats much more often.",
              ],
              0,
              "Привычка в прошлом: used to + инфинитив; в утверждении форма use to не используется.",
            ),
            q(
              "Ты рассказываешь, что джинсовые куртки снова популярны. Какое выражение выбрать?",
              [
                "Denim jackets have come back into fashion.",
                "Denim jackets have gone out of fashion.",
                "Denim jackets are out of fashion.",
                "Denim jackets used to come back into fashion.",
              ],
              0,
              "come back into fashion — снова войти в моду; have come back показывает результат сейчас.",
            ),
            q(
              "Сравнивая поколения, выберите правильный союз: «Раньше люди одевались формально, ___ сегодня спортзал и офис выглядят одинаково».",
              ["while", "despite", "because of", "unless"],
              0,
              "while / whereas подчёркивают контраст между прошлым и настоящим.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мода моих бабушки и дедушки и моя",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Мода моих бабушки и дедушки и моя». Используй used to, while или whereas, nowadays, go out of fashion или come back into fashion.",
          {
            answer:
              "Возможный вариант: In the past, people used to wear formal clothes every day, even to the market. My grandmother would put on a hat and a tailored coat before leaving home. Nowadays, young people prefer sportswear and oversized hoodies. Some old trends come back into fashion: for example, denim jackets and wide trousers are popular again. Fashion really is a cycle.",
          },
        ),
        task(
          "speak-1",
          "Как одевались раньше",
          "speak",
          "~2 мин",
          "Опиши вслух, как одевались люди 50 лет назад и как одеваются сегодня (4–5 предложений). Используй used to и nowadays. Послушай образец.",
          {
            audio: [
              "Fifty years ago, people used to wear suits and hats every day.",
              "Women would wear dresses even in winter.",
              "Nowadays, sportswear is everywhere, and comfort comes first.",
              "Some styles go out of fashion and come back again twenty years later.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в сравнении прошлого и настоящего",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. In the past, people used to wearing formal clothes every day.\n2. Today sportswear are everywhere.\n3. Denim has came back into fashion.\n4. Did people used to wear hats in the summer?",
          {
            answer:
              "1. In the past, people used to wear formal clothes every day.\n2. Today sportswear is everywhere.\n3. Denim has come back into fashion.\n4. Did people use to wear hats in the summer?",
          },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-08",
      title: "Пишу текст «Одежда говорит о человеке»",
      summary:
        "Учимся строить короткий текст из 7–8 предложений о том, что одежда говорит о личности, по плану.",
      blocks: [
        p(
          "Текст «Одежда говорит о человеке» — это рассуждение с элементами описания. Объём — 7–8 предложений. Хорошая структура такая: вступление (тезис: одежда действительно многое говорит о нас) → 2–3 аргумента с примерами (стиль, цвет, аккуратность, отношение к трендам) → уступка (иногда одежда обманчива) → вывод. Не перечисляйте слова из списка — вплетайте их в предложения.",
        ),
        list(
          [
            "1) Вступление: The way we dress can say a lot about our personality, lifestyle and mood.",
            "2) Аргумент 1: Bright colours and statement pieces often show a creative, confident character.",
            "3) Аргумент 2: People who choose neutral colours and simple cuts may value practicality and calm.",
            "4) Аргумент 3: Our attitude to fast fashion shows what we care about — money, comfort or the planet.",
            "5) Уступка: Of course, clothes can be misleading: a shy person may wear a bright outfit to feel braver.",
            "6) Вывод: In conclusion, clothing is not the whole person, but it is definitely a form of self-expression.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Где использовать"],
          [
            { cells: ["The way we dress says a lot about…", "то, как мы одеваемся, говорит о…", "вступление"], audio: ["The way we dress says a lot about our personality."] },
            { cells: ["On the one hand… On the other hand…", "с одной стороны… с другой стороны…", "аргументы и уступка"] },
            { cells: ["For example, a person who…", "например, человек, который…", "пример"] },
            { cells: ["This does not mean that…", "это не значит, что…", "уступка"] },
            { cells: ["In conclusion, …", "в заключение…", "вывод"], audio: ["In conclusion, clothing is a form of self-expression."] },
          ],
        ),
        note(
          "Проверьте перед сдачей: 1) в каждом предложении есть подлежащее и сказуемое; 2) clothes — множественное число (clothes are / say / show), а не *clothes is*; 3) прилагательные стоят в правильном порядке; 4) слова self-expression, outfit, garment, statement piece употреблены по смыслу; 5) текст связан словами on the one hand, however, for example, in conclusion.",
        ),
        quiz(
          [
            q(
              "Выберите лучшее вступление для текста «Одежда говорит о человеке».",
              [
                "The way we dress can say a lot about our personality, lifestyle and even our mood.",
                "I like clothes very much and I have a lot of them.",
                "Clothes are things that people wear.",
                "In conclusion, clothes are important for everyone.",
              ],
              0,
              "Вступление задаёт тему и тезис; остальные варианты — банальность, определение или преждевременный вывод.",
            ),
            q(
              "Вам нужна фраза для уступки перед выводом. Какой вариант лучше?",
              [
                "Of course, clothes can be misleading, and a shy person may wear bright colours to feel more confident.",
                "For example, I have a red jacket.",
                "Clothes are clothes.",
                "In conclusion, I like fashion.",
              ],
              0,
              "Уступка признаёт ограничение тезиса и подготавливает вывод; остальные варианты не связаны с аргументом.",
            ),
            q(
              "Какое предложение содержит грамматическую ошибку, которую нужно исправить перед сдачей?",
              [
                "Clothes is an important part of our identity.",
                "Clothes are an important part of our identity.",
                "The way we dress says a lot about us.",
                "A statement piece can express your mood.",
              ],
              0,
              "clothes — множественное число: Clothes are…, а не *Clothes is…*.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Одежда говорит о человеке»",
          "write",
          "~6 мин",
          "Напиши 7–8 предложений по плану из урока: вступление → два-три аргумента с примерами → уступка → вывод. Используй не меньше четырёх выражений из темы: self-expression, outfit, statement piece, fast fashion, quality over quantity, to fit in, to stand out.",
          {
            answer:
              "Образец: The way we dress can say a lot about our personality, lifestyle and even our mood. Bright colours and statement pieces often show a creative and confident character. For example, a person who wears an oversized red jacket is probably not afraid of attention. On the other hand, people who choose neutral colours and simple cuts may value practicality and calm. Our attitude to fast fashion also shows what we care about — money, comfort or the planet. Of course, clothes can be misleading, because a shy person may wear a bright outfit to feel braver. In conclusion, clothing is not the whole person, but it is definitely an important form of self-expression.",
          },
        ),
        task(
          "speak-1",
          "Перескажи текст вслух",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая. Старайся говорить связно: используй on the one hand, for example, of course, in conclusion. Послушай фразы-опоры.",
          {
            audio: [
              "The way we dress says a lot about our personality.",
              "For example, bright colours often show a creative character.",
              "On the other hand, neutral colours may show practicality.",
              "Of course, clothes can be misleading.",
              "In conclusion, clothing is an important form of self-expression.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый вариант на тему «Одежда говорит о человеке» с другим примером (например, о школьной форме или спортивном стиле), сохранив структуру и не меньше четырёх выражений из темы.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-fashion-style-09",
      title: "Представляю свой образ или коллекцию",
      summary:
        "Готовим короткую презентацию образа или мини-коллекции: идея, материалы, цвета, детали.",
      blocks: [
        p(
          "Презентация образа или коллекции — это короткий монолог из 5–6 предложений, построенный по схеме: идея → материалы и цвета → ключевые вещи → детали → кому подходит → вывод. Полезные фразы: I was inspired by…, I chose…, The main idea is…, The collection includes…, It combines comfort with elegance, It is designed for…, The key piece is…",
        ),
        list(
          [
            "1) Идея: My collection is called «City Spring», and I was inspired by the streets of my hometown in April.",
            "2) Материалы и цвета: I chose natural fabrics such as linen and cashmere, and a palette of neutral colours — grey, beige and soft white.",
            "3) Ключевые вещи: The key piece is an oversized trench coat, which can be worn with both a tailored suit and denim.",
            "4) Детали: A silk scarf and a vintage handbag add a touch of elegance to the casual look.",
            "5) Назначение: The collection is designed for young professionals who want to look smart and feel comfortable.",
            "6) Вывод: For me, fashion is a form of self-expression, and my collection proves that comfort and style can go together.",
          ],
          true,
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["I was inspired by…", "меня вдохновило…", "I was inspired by the streets of my hometown."], audio: ["I was inspired by the streets of my hometown."] },
            { cells: ["The main idea is…", "главная идея…", "The main idea is comfort combined with elegance."] },
            { cells: ["It combines comfort with elegance.", "он сочетает комфорт и элегантность", "The outfit combines comfort with elegance."] },
            { cells: ["The key piece is…", "ключевая вещь…", "The key piece is an oversized trench coat."] },
            { cells: ["It is designed for…", "он предназначен для…", "It is designed for young professionals."] },
            { cells: ["neutral colours / natural fabrics", "нейтральные цвета / натуральные ткани", "I chose natural fabrics and neutral colours."] },
          ],
        ),
        note(
          "В презентации используйте Present Simple для описания коллекции (The collection includes…, The coat is made of…), Past Simple для источника вдохновения (I was inspired by…) и Present Perfect для уже сделанного (I have chosen natural fabrics). Не забудьте произношение: comfortable /ˈkʌmftəbəl/ — «ком-фтэ-бл».",
        ),
        quiz(
          [
            q(
              "Вы начинаете презентацию коллекции. Выберите грамматически правильную первую фразу.",
              [
                "My collection is called «Northern Wind», and it was inspired by the sea.",
                "My collection is called «Northern Wind», and it was inspire by the sea.",
                "My collection is called «Northern Wind», and it was inspired of the sea.",
                "My collection is called «Northern Wind», and it is inspire by the sea.",
              ],
              0,
              "Пассив: was inspired by — «был вдохновлён чем-то»; inspire of и is inspire — ошибки.",
            ),
            q(
              "Ты описываешь материалы коллекции. Выбери правильное предложение.",
              [
                "I have chosen natural fabrics such as linen and cashmere.",
                "I have chosen natural fabrics such as linen and cashmeres.",
                "I have chosen natural fabrics such as linen and a cashmere.",
                "I have chosen natural fabrics such as linen and the cashmere.",
              ],
              0,
              "Названия тканей и материалов неисчисляемы: linen, cashmere — без артикля и без -s.",
            ),
            q(
              "Чем закончить презентацию образа? Выбери самую сильную заключительную фразу.",
              [
                "For me, fashion is a form of self-expression, and this collection shows that style and comfort can go together.",
                "And that's all about my collection.",
                "I think it is good.",
                "My collection includes a coat, a scarf and a bag.",
              ],
              0,
              "Сильный вывод возвращает к идее самовыражения и подводит итог; остальные варианты — перечисление или пустая оценка.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой образ или коллекцию",
          "write",
          "~4 мин",
          "Опиши свой образ или мини-коллекцию (5–6 предложений) по плану из урока: идея → материалы и цвета → ключевые вещи → детали → назначение → вывод. Используй не меньше четырёх фраз из таблицы.",
          {
            answer:
              "Образец: My collection is called «Autumn in the City», and I was inspired by long walks in the park. I chose natural fabrics such as cashmere and denim, and a palette of neutral colours: grey, brown and cream. The key piece is an oversized trench coat, which goes well with both a tailored suit and loose-fitting jeans. A silk scarf and a vintage handbag add a touch of elegance. The collection is designed for students and young professionals who want to look smart and feel comfortable. For me, fashion is a form of self-expression, and this collection shows that comfort and style can go together.",
          },
        ),
        task(
          "speak-1",
          "Презентуй коллекцию вслух",
          "speak",
          "~3 мин",
          "Представь свою коллекцию вслух (40–60 секунд), не подглядывая в текст. Следи за логикой: идея → материалы → ключевые вещи → вывод. Послушай фразы-опоры.",
          {
            audio: [
              "My collection is called «Autumn in the City».",
              "I was inspired by long walks in the park.",
              "I chose natural fabrics and a palette of neutral colours.",
              "The key piece is an oversized trench coat.",
              "The collection is designed for young professionals.",
              "For me, fashion is a form of self-expression.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь презентацию по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь свою презентацию: 1) 5–6 предложений; 2) есть идея, материалы, ключевая вещь и вывод; 3) использованы не меньше четырёх фраз из таблицы; 4) есть минимум одна пассивная конструкция (was inspired by, is made of, is designed for); 5) прилагательные стоят в правильном порядке; 6) нет ошибок в словах outfit, garment, wardrobe, jewellery. Затем прочитай текст преподавателю или сильному знакомому и попроси оценить произношение и беглость.",
        ),
      ],
    },
  ],
};
