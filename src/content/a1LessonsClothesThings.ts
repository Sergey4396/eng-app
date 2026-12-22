// Урок A1 · Тема «Вещи и одежда» (clothes-things).
// 9 разделов — по одному на каждый пункт чек-листа a1-clothes-things-01…09.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CLOTHES_THINGS_LESSON: CourseLesson = {
  slug: "clothes-things",
  title: "Вещи и одежда",
  subtitle:
    "Учимся называть одежду и обувь, цвета и материалы, правильно ставить прилагательное перед существительным, использовать this / that / these / those, have got и wear, mine / yours / his / hers, говорить о размере и писать об одежде на сегодня.",
  sections: [
    {
      itemId: "a1-clothes-things-01",
      title: "Одежда и обувь",
      summary: "Называем основную одежду и обувь: a T-shirt, jeans, a dress, a skirt, shoes, a jacket, a coat, socks.",
      blocks: [
        p(
          "Основные слова темы — это названия одежды и обуви. С большинством слов используем артикль a / an: a T-shirt, a dress, a jacket, an old coat. Но некоторые слова употребляются только во множественном числе.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            ["a T-shirt", "футболка", "I've got a white T-shirt."],
            ["jeans", "джинсы", "These jeans are new."],
            ["a dress", "платье", "She is wearing a red dress."],
            ["a skirt", "юбка", "My skirt is blue."],
            ["a jacket", "куртка", "Put on your jacket!"],
            ["a coat", "пальто", "My coat is warm."],
            ["shoes", "туфли, обувь", "My shoes are black."],
            ["socks", "носки", "My socks are white."],
            ["trainers", "кроссовки", "I'm wearing white trainers."],
            ["a cap", "кепка", "I've got a green cap."],
          ],
        ),
        note(
          "Слова jeans, trousers, shoes, socks, trainers, clothes — только множественного числа. С ними ставим are, а не is: These jeans are new. My shoes are white. Одна пара обуви — a pair of shoes.",
        ),
        list([
          "I've got a blue T-shirt and a green cap.",
          "She is wearing a dress and shoes.",
          "My socks are white.",
          "Put on your jacket! It's cold.",
          "These trainers are new.",
        ]),
        quiz(
          [
            q("Как по-английски «джинсы»?", ["jeans", "a jeans", "jean", "jeanes"], 0, "Jeans — только множественное число, без артикля a."),
            q("My new shoes ___ white.", ["is", "are", "am", "has"], 1, "Shoes — множественное число, поэтому are."),
            q("Что мы надеваем на ноги?", ["a cap", "socks", "a skirt", "a jacket"], 1, "Socks — носки, их надевают на ноги."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Назови одежду и обувь",
          "speak",
          "~2 мин",
          "Послушай и повтори слова, затем назови вслух 5 вещей, которые есть у тебя дома.",
          {
            audio: ["a T-shirt", "jeans", "a dress", "a skirt", "a jacket", "a coat", "shoes", "socks", "trainers"],
          },
        ),
        task(
          "write-1",
          "Допиши слова",
          "write",
          "~2 мин",
          "Допиши английские слова:\n1. футболка — a T-___\n2. юбка — a sk___\n3. куртка — a ja___\n4. носки — so___\n5. кроссовки — tra___",
          {
            answer:
              "1. T-shirt\n2. skirt\n3. jacket\n4. socks\n5. trainers",
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-02",
      title: "Цвет и порядок слов: a blue jumper",
      summary: "Ставим цвет перед существительным: a blue jumper, black shoes, a long red dress.",
      blocks: [
        p(
          "В английском прилагательное-цвет всегда стоит перед существительным: a blue jumper (синий свитер), black shoes (чёрные туфли). Артикль ставится ещё раньше — перед прилагательным: a red dress.",
        ),
        table(
          ["Цвет", "Перевод", "Пример"],
          [
            ["blue", "синий, голубой", "a blue jumper"],
            ["red", "красный", "a red dress"],
            ["green", "зелёный", "a green cap"],
            ["yellow", "жёлтый", "a yellow T-shirt"],
            ["black", "чёрный", "black shoes"],
            ["white", "белый", "white trainers"],
            ["grey", "серый", "grey trousers"],
          ],
        ),
        note(
          "Порядок слов: артикль → цвет → существительное. Правильно: a blue jumper. Неправильно: a jumper blue, blue a jumper. Если предметов несколько, артикль не нужен: black shoes, blue jeans.",
        ),
        list([
          "a long red dress",
          "a blue jumper",
          "black shoes",
          "white trainers",
          "grey trousers",
          "a green cap",
        ]),
        quiz(
          [
            q("Как правильно сказать «синий свитер»?", ["a blue jumper", "a jumper blue", "blue a jumper", "jumper a blue"], 0, "Артикль a → цвет blue → предмет jumper."),
            q("«чёрные туфли» по-английски:", ["shoes black", "black shoes", "black shoe", "a black shoes"], 1, "Цвет перед существительным, без артикля во множественном числе: black shoes."),
            q("Bananas are ___.", ["blue", "yellow", "black", "grey"], 1, "Бананы жёлтые — yellow."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь слова по порядку",
          "write",
          "~2 мин",
          "Запиши словосочетания в правильном порядке:\n1. dress / red / a\n2. shoes / black\n3. T-shirt / white / a\n4. cap / green / a\n5. jeans / blue",
          {
            answer:
              "1. a red dress\n2. black shoes\n3. a white T-shirt\n4. a green cap\n5. blue jeans",
          },
        ),
        task(
          "speak-1",
          "Назови цвета вещей вокруг",
          "speak",
          "~2 мин",
          "Посмотри вокруг и назови вслух 5 вещей с цветом: This is a black bag. My pen is blue. I've got a white T-shirt.",
          {
            audio: ["a blue jumper", "a red dress", "black shoes", "grey trousers", "white trainers"],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-03",
      title: "This / that / these / those",
      summary: "Показываем на вещи: this и these — близко, that и those — далеко; this is / these are.",
      blocks: [
        p(
          "Указательные слова помогают показать на предмет. This и these — про то, что близко; that и those — про то, что далеко. Для одного предмета используем this / that с глаголом is, для нескольких — these / those с глаголом are.",
        ),
        table(
          ["Слово", "Предметов", "Расстояние", "Пример"],
          [
            ["this", "один", "близко", "This is my pen."],
            ["these", "несколько", "близко", "These jeans are new."],
            ["that", "один", "далеко", "That is your bag."],
            ["those", "несколько", "далеко", "Those are your shoes."],
          ],
        ),
        note(
          "Запомни пары: this is — эти слова с is; these are — с are; that is — тоже с is; those are — с are. Вопрос: Is this your pen? Are these your jeans? What's this? What are these?",
        ),
        list([
          "This is my pen.",
          "These jeans are new.",
          "That is your bag.",
          "Those are your shoes.",
          "Are these your trainers? — Yes, they are.",
        ]),
        quiz(
          [
            q("___ are my new shoes. (показываем на обувь рядом)", ["This", "These", "That", "Those"], 1, "Shoes — несколько предметов, рядом → these."),
            q("Look at that car over there. ___ is my dad's car.", ["These", "This", "That", "Those"], 2, "Один предмет далеко → that."),
            q("«Те туфли» (далеко) по-английски:", ["these shoes", "that shoes", "those shoes", "this shoes"], 2, "Несколько предметов далеко → those shoes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Выбери this, these, that или those",
          "check",
          "~3 мин",
          "Запиши предложения с правильным словом:\n1. (This / These) is my pen.\n2. (This / These) are my shoes.\n3. (That / Those) is your coat over there.\n4. (That / Those) are her jeans.\n5. Is (this / these) your cap?",
          {
            answer: "1. This\n2. These\n3. That\n4. Those\n5. this",
          },
        ),
        task(
          "speak-1",
          "Покажи на вещи и назови их",
          "speak",
          "~2 мин",
          "Возьми в руки ручку и тетрадь, покажи на вещи в другом конце комнаты и скажи 4 предложения с this, these, that, those.",
          {
            audio: ["This is my pen.", "These are my books.", "That is your bag.", "Those are your shoes."],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-04",
      title: "Have got и wear: что есть и что надето",
      summary: "Различаем «у меня есть» (I've got…) и «сегодня на мне» (Today I'm wearing…).",
      blocks: [
        p(
          "Have got говорит о том, что у нас есть вообще: I've got a green cap. Глагол wear — о том, что мы носим: I wear jeans every day. А если хотим сказать, что надето сейчас или сегодня, используем Present Continuous: Today I'm wearing jeans and a white T-shirt.",
        ),
        table(
          ["Что говорим", "Конструкция", "Пример"],
          [
            ["У меня есть вещь", "have got / has got", "I've got a green cap. She's got a new dress."],
            ["Я обычно ношу", "wear", "I wear a uniform at school."],
            ["Сегодня на мне", "am / is / are + wearing", "Today I'm wearing jeans and a white T-shirt."],
            ["На нём / на ней", "is wearing", "He is wearing black shoes."],
          ],
        ),
        note(
          "После wear не ставим got: не «I wear got a cap». И не забывай -ing после am / is / are: I'm wearing a dress (не «I'm wear a dress»).",
        ),
        list([
          "I've got a green cap.",
          "Today I'm wearing jeans and a white T-shirt.",
          "She's got a new dress. She is wearing it today.",
          "He is wearing black shoes and grey trousers.",
          "In winter I wear a warm coat.",
        ]),
        quiz(
          [
            q("I ___ got a new jacket.", ["have", "has", "am", "wear"], 0, "I → have got: I've got a new jacket."),
            q("Today I'm ___ a red dress.", ["wear", "wears", "wearing", "have"], 2, "После am нужна форма с -ing: I'm wearing a red dress."),
            q("«У меня есть зелёная кепка» — выбери правильный перевод.", [ "I wear a green cap.", "I've got a green cap.", "I'm wearing a green cap.", "I has got a green cap.", ], 1, "«У меня есть» — have got: I've got a green cap."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи, что ты носишь",
          "speak",
          "~2 мин",
          "Скажи вслух 2 предложения о том, что у тебя есть, и 2 предложения о том, что на тебе надето сегодня.",
          {
            audio: ["I've got a warm coat.", "Today I'm wearing blue jeans and a white T-shirt.", "I'm wearing white trainers.", "I've got a green cap."],
          },
        ),
        task(
          "write-1",
          "Напиши, что на тебе надето сегодня",
          "write",
          "~3 мин",
          "Напиши 3–4 предложения: что на тебе надето сегодня и какие вещи у тебя есть. Используй I'm wearing… и I've got…",
          {
            answer:
              "Образец: Today I'm wearing blue jeans and a grey T-shirt. I'm wearing white trainers. I've got a warm jacket.",
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-05",
      title: "Mine, yours, his, hers: чьи вещи?",
      summary: "Заменяем «my + предмет» одним словом: This ball is mine. That bag is hers. Is this cap yours?",
      blocks: [
        p(
          "Притяжательные местоимения mine, yours, his, hers, ours, theirs заменяют собой «притяжательное + предмет»: my ball → mine. Они стоят без существительного, обычно после глагола be: This ball is mine.",
        ),
        table(
          ["Чей?", "С существительным", "Без существительного"],
          [
            ["мой", "my ball", "This ball is mine."],
            ["твой, ваш", "your cap", "Is this cap yours?"],
            ["его", "his bike", "That bike is his."],
            ["её", "her bag", "That bag is hers."],
            ["наш", "our house", "This house is ours."],
            ["их", "their car", "That car is theirs."],
          ],
        ),
        note(
          "После mine, yours, his, hers существительное не нужно: This ball is mine (не «mine ball»). Сравни: This is my ball. = This ball is mine.",
        ),
        list([
          "This ball is mine.",
          "That bag is hers.",
          "Is this cap yours? — Yes, it's mine.",
          "That bike is his.",
          "These shoes are ours.",
        ]),
        quiz(
          [
            q("This is my cap. It's ___.", ["my", "mine", "me", "I"], 1, "Вместо my cap говорим mine: It's mine."),
            q("This bag is ___. (у неё)", ["her", "his", "hers", "she"], 2, "«Её» без существительного — hers."),
            q("— Is this pen yours? — ___", ["Yes, it's mine.", "Yes, it's yours.", "Yes, it's my.", "Yes, it's me."], 0, "Вопрос «твоя ли ручка?» — ответ «да, моя»: Yes, it's mine."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени по образцу",
          "write",
          "~2 мин",
          "Замени словосочетания на местоимение с -s:\n1. my pen → ___\n2. your shoes → ___\n3. his jacket → ___\n4. her dress → ___\n5. our ball → ___\n6. their house → ___",
          {
            answer:
              "1. mine\n2. yours\n3. his\n4. hers\n5. ours\n6. theirs",
          },
        ),
        task(
          "speak-1",
          "Скажи, чьи это вещи",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 4 предложения о своих и чужих вещах: It's mine. It's hers.",
          {
            audio: ["This is my book. It's mine.", "That is her bag. It's hers.", "Is this cap yours?", "That bike is his."],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-06",
      title: "Из чего сделана вещь: материалы",
      summary: "Называем материалы и ставим их перед существительным: a wooden table, a metal key, a plastic bottle, a cotton T-shirt.",
      blocks: [
        p(
          "Чтобы сказать, из чего сделана вещь, ставим название материала перед существительным: a wooden table, a metal key, a plastic bottle, a cotton T-shirt. Название материала ведёт себя как прилагательное.",
        ),
        table(
          ["Материал", "Перевод", "Пример"],
          [
            ["wooden", "деревянный", "a wooden table"],
            ["metal", "металлический", "a metal key"],
            ["plastic", "пластиковый", "a plastic bottle"],
            ["cotton", "хлопковый", "a cotton T-shirt"],
            ["leather", "кожаный", "leather shoes"],
          ],
        ),
        note(
          "Слово wood — «дерево (материал)», а «деревянный» — wooden: a wooden table. «Из чего это сделано?» — What is it made of? — It's made of wood. Но на уровне A1 достаточно говорить a wooden table, a metal key.",
        ),
        list([
          "This is a wooden table.",
          "My key is metal.",
          "It's a plastic bottle.",
          "I've got a cotton T-shirt.",
          "He is wearing leather shoes.",
        ]),
        quiz(
          [
            q("«Это деревянный стол» — This is a ___ table.", ["wood", "wooden", "metal", "plastic"], 1, "Деревянный — wooden: a wooden table."),
            q("Выбери правильную фразу о материале вещи.", ["a plastic bottle", "a bottle plastic", "plastic a bottle", "a plastic's bottle"], 0, "Материал стоит перед существительным: a plastic bottle."),
            q("My T-shirt is made of ___. It's light and soft.", ["metal", "wooden", "cotton", "plastic"], 2, "Футболка лёгкая и мягкая — значит, из хлопка: cotton."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери материал",
          "write",
          "~2 мин",
          "Вставь подходящий материал: wooden, metal, plastic, cotton или leather.\n1. a ___ key\n2. a ___ bottle\n3. a ___ table\n4. a ___ T-shirt\n5. ___ shoes",
          {
            answer:
              "1. metal\n2. plastic\n3. wooden\n4. cotton\n5. leather",
          },
        ),
        task(
          "speak-1",
          "Назови материалы",
          "speak",
          "~2 мин",
          "Послушай и повтори словосочетания, затем назови 3 вещи у себя дома и скажи, из чего они.",
          {
            audio: ["a wooden table", "a metal key", "a plastic bottle", "a cotton T-shirt", "leather shoes"],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-07",
      title: "Размер и посадка: too big, too small, it fits",
      summary: "Спрашиваем размер и говорим, подходит ли вещь: What size is it? — Size M. It's too big. It fits!",
      blocks: [
        p(
          "В магазине важно спросить размер и сказать, подходит ли вещь. Вопрос: What size is it? Ответ: Size S / M / L / XL. Если вещь не подходит, говорим too big или too small. Если подходит — It fits!",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["What size is it?", "Какой это размер?", "— What size is it? — Size M."],
            ["It's too big.", "Оно слишком большое.", "This jacket is too big for me."],
            ["It's too small.", "Оно слишком маленькое.", "These shoes are too small."],
            ["It fits!", "Оно как раз по размеру!", "It fits! I'll take it."],
            ["Can I try it on?", "Можно примерить?", "Can I try this dress on?"],
          ],
        ),
        note(
          "Too значит «слишком»: too big — слишком большой (не подходит). Very big — просто «очень большой». Сравни: The coat is very big. — Пальто большое (так бывает). The coat is too big. — Пальто слишком большое (мне не подходит).",
        ),
        list([
          "— What size is your T-shirt? — Size M.",
          "These jeans are too small. I'm size L.",
          "This cap is too big for me.",
          "— Can I try it on? — Yes, sure.",
          "It fits! I'll take it.",
        ]),
        quiz(
          [
            q("These jeans are too ___. They are size S, and I'm size L.", ["big", "small", "fits", "long"], 1, "Размер S меньше, чем L, значит джинсы слишком маленькие — too small."),
            q("«Оно как раз по размеру!» — выбери фразу.", ["It's too big!", "It fits!", "It's too small!", "It's a size!"], 1, "«Как раз по размеру» — It fits!"),
            q("— ___ size are your shoes? — Size 38.", ["What", "How", "Who", "Where"], 0, "Какой размер: What size…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь too big, too small или fits",
          "write",
          "~2 мин",
          "Закончи предложения:\n1. My shoes are size 36, and I'm size 38. They are ___.\n2. This jacket is size XL, and I'm size M. It's ___.\n3. This dress is size M, and I'm size M. It ___!\n4. These trainers are size 42, and I'm size 39. They are ___.",
          {
            answer:
              "1. too small\n2. too big\n3. fits\n4. too big",
          },
        ),
        task(
          "speak-1",
          "Разыграй диалог в магазине",
          "speak",
          "~3 мин",
          "Послушай образец и разыграй свой диалог: спроси размер, примерь вещь и скажи, подходит ли она.",
          {
            audio: ["What size is it?", "It's size M.", "Can I try it on?", "It's too big. It's too small. It fits!"],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-08",
      title: "Моя любимая вещь",
      summary: "Описываем любимую вещь: что это, цвет, размер, материал, когда и почему её носишь.",
      blocks: [
        p(
          "Рассказ о любимой вещи строится по вопросам: What is it? What colour is it? Is it big or small? What is it made of? When do you wear it? Why do you like it?",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            ["What is your favourite thing?", "It's my black hoodie."],
            ["What colour is it?", "It's black."],
            ["Is it big or small?", "It's big and warm."],
            ["What is it made of?", "It's made of cotton."],
            ["When do you wear it?", "I wear it every day."],
            ["Why do you like it?", "I like it because it's warm and soft."],
          ],
        ),
        note(
          "Слова-связки: and — «и», but — «но», because — «потому что», comfortable — «удобный». I wear it every day because it's warm. My hoodie is black and big, but my shoes are white.",
        ),
        list([
          "This is my favourite hoodie. It's black and it's big.",
          "It's made of cotton. It's warm and soft.",
          "I wear it every day.",
          "It's a present from my mum.",
          "I like it because it's comfortable.",
        ]),
        quiz(
          [
            q("Какое предложение говорит, из чего сделана вещь?", [ "It's a cotton T-shirt.", "I wear it every day.", "It's blue.", "It's too big.", ], 0, "Cotton — материал: It's a cotton T-shirt."),
            q("My favourite hoodie is black ___ warm.", ["but", "and", "because", "too"], 1, "Два признака соединяем словом and: black and warm."),
            q("Выбери правильное предложение о любимой вещи.", [ "I wear it every day.", "I wear it every days.", "I'm wear it every day.", "I wearing it every day.", ], 0, "Every day — каждый день; I wear it every day."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши любимую вещь",
          "write",
          "~4 мин",
          "Напиши 5 предложений о своей любимой вещи: что это, цвет, размер, из чего она и когда ты её носишь.",
          {
            answer:
              "Образец: This is my favourite hoodie. It's black and big. It's made of cotton and it's warm. I wear it every day. I like it because it's comfortable.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о любимой вещи",
          "speak",
          "~2 мин",
          "Послушай образец и расскажи вслух о своей любимой вещи по плану из таблицы.",
          {
            audio: ["My favourite thing is my black hoodie.", "It's big and warm. It's made of cotton.", "I wear it every day.", "I like it because it's comfortable."],
          },
        ),
      ],
    },
    {
      itemId: "a1-clothes-things-09",
      title: "Пишу об одежде на сегодня",
      summary: "Пишем 4–5 предложений о своей одежде: Today I am wearing blue jeans, a grey T-shirt and white trainers.",
      blocks: [
        p(
          "Короткое описание одежды на сегодня начинается с Today I am wearing… Дальше перечисляем вещи с цветами, добавляем любимую вещь и объясняем, почему она нравится.",
        ),
        list([
          "1) Today I am wearing… + вещи и цвета.",
          "2) I've got… + тёплая вещь или аксессуар.",
          "3) It's… + цвет, размер, материал.",
          "4) I like it because… + причина (warm, nice, comfortable).",
        ]),
        note(
          "После am / is / are глагол получает -ing: I am wearing jeans (не «I am wear jeans»). Цвет и материал стоят перед существительным: blue jeans, a white cotton T-shirt.",
        ),
        table(
          ["Начало предложения", "Пример"],
          [
            ["Today I am wearing…", "Today I am wearing blue jeans."],
            ["I've got…", "I've got a warm jacket."],
            ["It's…", "It's black and big."],
            ["I like it because…", "I like it because it's warm."],
          ],
        ),
        quiz(
          [
            q("Какое предложение об одежде на сегодня написано без ошибки?", [ "Today I am wearing a white T-shirt.", "Today I wear white T-shirt.", "Today I am wear a white T-shirt.", "Today I wearing a white T-shirt.", ], 0, "«Сегодня на мне»: am + wearing; перед предметом нужен артикль a."),
            q("Выбери правильное словосочетание.", ["blue jeans", "jeans blue", "jean blue", "blue jean"], 0, "Цвет перед существительным, jeans — всегда множественное число: blue jeans."),
            q("I've got a warm ___. It's grey.", ["jeans", "jacket", "shoes", "socks"], 1, "Артикль a показывает один предмет, а из вариантов только jacket — единственное число."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 4–5 предложений об одежде на сегодня",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о том, что на тебе надето сегодня. Используй Today I am wearing…, I've got…, It's…, I like it because….",
          {
            answer:
              "Образец: Today I am wearing blue jeans, a grey T-shirt and white trainers. I've got a warm jacket. It's black and big. I like my jacket because it's warm and nice.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании одежды",
          "check",
          "~3 мин",
          "Найди и исправь ошибки:\n«Today I am wear blue jeans and a white T-shirt. My trainers is white. I've got a black jacket. It's too big, but I like it. I wear it every day because it's warm.»",
          {
            answer:
              "Today I am wearing blue jeans and a white T-shirt. My trainers are white. Остальные предложения правильные.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день опиши вслух одежду, которая на тебе в этот момент. Через 3 дня напиши новое описание из 5 предложений и проверь по заметке из раздела.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
