// Урок A1 · Тема «Мой дом» (my-home).
// 9 разделов — по одному на каждый пункт чек-листа a1-my-home-01…09.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const MY_HOME_LESSON: CourseLesson = {
  slug: "my-home",
  title: "Мой дом",
  subtitle:
    "Учимся описывать дом и комнату: комнаты и мебель, there is / there are, вопросы и отрицания с ними, предлоги места, some / any, описание своей комнаты, район города и вопросы о доме собеседника.",
  sections: [
    {
      itemId: "a1-my-home-01",
      title: "Комнаты и мебель",
      summary: "Называем комнаты в доме и предметы мебели: a living room, a bedroom, a kitchen, a bathroom; a sofa, a bed, a wardrobe, a desk.",
      blocks: [
        p(
          "Дом или квартира состоит из комнат. В каждой комнате есть мебель и предметы. Чтобы сказать, где что находится, используем there is / there are и предлоги места, но сначала выучим сами слова.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            ["a living room", "гостиная", "There is a sofa in the living room."],
            ["a bedroom", "спальня", "My bed is in the bedroom."],
            ["a kitchen", "кухня", "We have dinner in the kitchen."],
            ["a bathroom", "ванная комната", "There is a mirror in the bathroom."],
            ["a sofa", "диван", "The sofa is big and grey."],
            ["a bed", "кровать", "The cat is under the bed."],
            ["a wardrobe", "шкаф для одежды", "My clothes are in the wardrobe."],
            ["a desk", "письменный стол", "I do my homework at my desk."],
            ["a chair", "стул", "There is a chair next to the desk."],
            ["a shelf", "полка", "The books are on the shelf."],
          ],
        ),
        note(
          "Flat (британский английский) = apartment (американский) — квартира. House — отдельный дом. A room — любая комната, a living room — именно гостиная. Слово furniture (мебель) неисчисляемое: говорим some furniture, а не «a furniture».",
        ),
        list([
          "There is a sofa in the living room.",
          "My bed is in the bedroom.",
          "The wardrobe is in my room.",
          "I do my homework at my desk.",
          "The books are on the shelf.",
        ]),
        quiz(
          [
            q("Where do you sleep? — In the ___.", ["living room", "kitchen", "bedroom", "bathroom"], 2, "Спальня — bedroom, там стоит кровать."),
            q("You can sit on a ___ in the living room.", ["bed", "sofa", "wardrobe", "fridge"], 1, "В гостиной сидят на диване — sofa."),
            q("My clothes are in the ___.", ["wardrobe", "desk", "sofa", "bathroom"], 0, "Одежда хранится в шкафу — wardrobe."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Назови комнаты и мебель",
          "speak",
          "~2 мин",
          "Послушай и повтори слова, затем назови вслух комнаты своей квартиры и мебель в них.",
          {
            audio: ["a living room", "a bedroom", "a kitchen", "a bathroom", "a sofa", "a bed", "a wardrobe", "a desk", "a shelf"],
          },
        ),
        task(
          "write-1",
          "Вставь подходящее слово",
          "write",
          "~2 мин",
          "Допиши слово по-английски:\n1. I sleep in the ___.\n2. We cook in the ___.\n3. I sit on the ___ and watch TV.\n4. My books are on the ___.\n5. I do my homework at my ___.",
          {
            answer:
              "1. bedroom\n2. kitchen\n3. sofa\n4. shelf\n5. desk",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-02",
      title: "There is / there are: что есть в комнате",
      summary: "Говорим, что в комнате что-то есть: There is a sofa in the living room. There are two chairs in the kitchen.",
      blocks: [
        p(
          "Чтобы сказать, что где-то что-то есть, используем оборот there is / there are. There is — для одного предмета, there are — для двух и больше. Порядок слов: there is / there are → предмет → где.",
        ),
        table(
          ["Предложение", "Перевод", "Когда используем"],
          [
            ["There is a sofa in the living room.", "В гостиной есть диван.", "один предмет"],
            ["There are two chairs in the kitchen.", "На кухне два стула.", "два и больше"],
            ["There is a lamp on the desk.", "На столе есть лампа.", "один предмет"],
            ["There are some books on the shelf.", "На полке есть несколько книг.", "несколько предметов"],
          ],
        ),
        note(
          "There is можно сократить: There's a sofa. There are не сокращается. После there is / there are сначала называем предмет, а потом место: There is a lamp on the desk.",
        ),
        list([
          "There is a sofa in the living room.",
          "There is a lamp on the desk.",
          "There are two chairs in the kitchen.",
          "There are some books on the shelf.",
          "There is a mirror in the bathroom.",
        ]),
        quiz(
          [
            q("___ a big sofa in the living room.", ["There is", "There are", "There have", "It is"], 0, "Один предмет (a sofa) → There is."),
            q("___ three chairs in the kitchen.", ["There is", "There are", "There be", "It are"], 1, "Три стула → There are."),
            q("В каком предложении с there is / there are нет ошибки?", [ "There are a lamp on the desk.", "There is a lamp on the desk.", "There is two lamps on the desk.", "There a lamp on the desk.", ], 1, "Одна лампа (a lamp) → There is a lamp on the desk."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь there is или there are",
          "write",
          "~2 мин",
          "Запиши предложения с there is или there are:\n1. ___ a bed in my room.\n2. ___ two windows in the bedroom.\n3. ___ a table in the kitchen.\n4. ___ some pictures on the wall.\n5. ___ a mirror in the bathroom.",
          {
            answer:
              "1. There is\n2. There are\n3. There is\n4. There are\n5. There is",
          },
        ),
        task(
          "speak-1",
          "Опиши, что есть в комнате",
          "speak",
          "~2 мин",
          "Послушай образец и опиши вслух свою комнату или гостиную: 4–5 предложений с there is / there are.",
          {
            audio: ["There is a sofa in the living room.", "There are two chairs in the kitchen.", "There is a lamp on the desk.", "There are some books on the shelf."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-03",
      title: "Вопросы и отрицания с there is / there are",
      summary: "Спрашиваем и отрицаем: Is there a lamp on the desk? — Yes, there is. There isn't a TV in my room.",
      blocks: [
        p(
          "Чтобы задать вопрос, ставим is или are перед there: Is there…? Are there…? В отрицании добавляем not: There isn't…, There aren't…",
        ),
        table(
          ["Предложение", "Перевод", "Тип"],
          [
            ["Is there a lamp on the desk? — Yes, there is.", "На столе есть лампа? — Да, есть.", "вопрос, один предмет"],
            ["Are there any books on the shelf? — Yes, there are.", "На полке есть книги? — Да, есть.", "вопрос, несколько предметов"],
            ["There isn't a TV in my room.", "В моей комнате нет телевизора.", "отрицание, один предмет"],
            ["There aren't any chairs in the hall.", "В коридоре нет стульев.", "отрицание, несколько предметов"],
          ],
        ),
        note(
          "Is there…? — Yes, there is. / No, there isn't. Are there…? — Yes, there are. / No, there aren't. В вопросах и отрицаниях вместо some часто используем any: Are there any books…? There aren't any chairs…",
        ),
        list([
          "Is there a lamp on the desk? — Yes, there is.",
          "Is there a TV in your room? — No, there isn't.",
          "Are there any pictures on the wall? — Yes, there are.",
          "There isn't a TV in my room.",
          "There aren't any chairs in the hall.",
        ]),
        quiz(
          [
            q("___ there a lamp on the desk?", ["Is", "Are", "Do", "Have"], 0, "Один предмет (a lamp) → Is there…?"),
            q("— Is there a TV in your room? — No, there ___.", ["isn't", "aren't", "is", "don't"], 0, "Короткий ответ на Is there…? — No, there isn't."),
            q("There ___ any chairs in the hall.", ["isn't", "aren't", "not", "is not"], 1, "Chairs — множественное число → There aren't any chairs."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Найди ошибки в вопросах и отрицаниях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Is there two chairs in the kitchen?\n2. Are there a lamp on the desk?\n3. There aren't a sofa in the living room.\n4. Is there any books on the shelf?\n5. There isn't any chairs in the hall.",
          {
            answer:
              "1. Are there two chairs in the kitchen?\n2. Is there a lamp on the desk?\n3. There isn't a sofa in the living room.\n4. Are there any books on the shelf?\n5. There aren't any chairs in the hall.",
          },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Послушай вопросы и ответы, затем задай свои вопросы о своей комнате и ответь на них вслух.",
          {
            audio: ["Is there a lamp on the desk? — Yes, there is.", "Is there a TV in your room? — No, there isn't.", "Are there any books on the shelf? — Yes, there are.", "There isn't a TV in my room."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-04",
      title: "Предлоги места: in, on, under, behind, next to, between, in front of",
      summary: "Говорим, где что находится: The cat is under the table. The picture is on the wall. The lamp is next to the bed.",
      blocks: [
        p(
          "Предлоги места отвечают на вопрос where? — «где?» и обычно стоят после глагола be: The cat is under the table. Сначала называем предмет, потом предлог и место.",
        ),
        table(
          ["Предлог", "Перевод", "Пример"],
          [
            ["in", "в (внутри)", "The cat is in the box."],
            ["on", "на (на поверхности)", "The picture is on the wall."],
            ["under", "под", "The cat is under the table."],
            ["behind", "за, позади", "The garden is behind the house."],
            ["next to", "рядом с", "The lamp is next to the bed."],
            ["between", "между", "The desk is between the bed and the wardrobe."],
            ["in front of", "перед", "The car is in front of the house."],
          ],
        ),
        note(
          "Between — «между» двумя предметами: between the bed and the desk. In front of — «перед» (перед домом), behind — «за» (за домом). Next to = near — «рядом с».",
        ),
        list([
          "The cat is under the table.",
          "The picture is on the wall.",
          "The lamp is next to the bed.",
          "The desk is between the bed and the wardrobe.",
          "The car is in front of the house.",
        ]),
        quiz(
          [
            q("The cat is ___ the table. (под столом)", ["on", "in", "under", "behind"], 2, "«Под» — under: The cat is under the table."),
            q("The picture is ___ the wall.", ["on", "in", "under", "between"], 0, "Картина висит на стене — on the wall."),
            q("The desk is ___ the bed and the wardrobe.", ["next to", "between", "under", "in front of"], 1, "Между двумя предметами — between."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Скажи, где находятся вещи",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 5 предложений о том, где находятся вещи в твоей комнате. Используй разные предлоги места.",
          {
            audio: ["The cat is under the table.", "The picture is on the wall.", "The lamp is next to the bed.", "The desk is between the bed and the wardrobe.", "The car is in front of the house."],
          },
        ),
        task(
          "write-1",
          "Вставь предлог места",
          "write",
          "~3 мин",
          "Допиши предлог:\n1. The books are ___ the shelf.\n2. The cat is ___ the box.\n3. The ball is ___ the bed. (под)\n4. The lamp is ___ ___ the bed. (рядом с)\n5. The garden is ___ the house. (за)",
          {
            answer:
              "1. on\n2. in\n3. under\n4. next to\n5. behind",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-05",
      title: "Some / any: несколько, немного",
      summary: "Используем some в утверждениях, any — в вопросах и отрицаниях: There are some books. Is there any milk? — No, there isn't any.",
      blocks: [
        p(
          "Слова some и any значат «несколько, немного». Some ставим в утверждениях, any — в вопросах и отрицаниях. Они работают и с исчисляемыми, и с неисчисляемыми существительными.",
        ),
        table(
          ["Тип предложения", "Слово", "Пример"],
          [
            ["Утверждение", "some", "There are some books on the shelf."],
            ["Утверждение", "some", "There is some milk in the fridge."],
            ["Вопрос", "any", "Is there any milk in the fridge?"],
            ["Отрицание", "any", "There isn't any milk in the fridge."],
          ],
        ),
        note(
          "Some и any не переводим, если уже есть число или артикль: There are two chairs (не «some two chairs»). С неисчисляемыми словами milk, water, bread тоже используем some / any: Is there any milk? — No, there isn't any.",
        ),
        list([
          "There are some books on the shelf.",
          "There is some milk in the fridge.",
          "Is there any milk? — No, there isn't any.",
          "Are there any apples? — Yes, there are some apples.",
          "There aren't any chairs in the hall.",
        ]),
        quiz(
          [
            q("There are ___ books on the shelf.", ["any", "some", "a", "an"], 1, "Утвердительное предложение → some."),
            q("Is there ___ milk in the fridge?", ["some", "any", "a", "an"], 1, "Вопрос → any."),
            q("«В комнате есть несколько стульев» — выбери правильный перевод.", [ "There are some chairs in the room.", "There are any chairs in the room.", "There is some chairs in the room.", "There aren't any chairs in the room.", ], 0, "Утверждение + несколько стульев (chairs) → There are some chairs in the room."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь some или any",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя some или any:\n1. There are ___ books on the shelf.\n2. Is there ___ milk in the fridge?\n3. There isn't ___ bread on the table.\n4. There is ___ cheese in the fridge.\n5. Are there ___ pictures on the wall?\n6. There aren't ___ chairs in the hall.",
          {
            answer:
              "1. some\n2. any\n3. any\n4. some\n5. any\n6. any",
          },
        ),
        task(
          "speak-1",
          "Опиши комнату с some и any",
          "speak",
          "~2 мин",
          "Послушай образец и скажи вслух 4 предложения о своей комнате: что в ней есть (some) и чего нет (any).",
          {
            audio: ["There are some books on the shelf.", "There is some milk in the fridge.", "Is there any milk? — No, there isn't any.", "There aren't any chairs in the hall."],
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-06",
      title: "Описываю свою комнату",
      summary: "Собираем описание комнаты: размер, мебель, где что стоит, и говорим, нравится ли она нам.",
      blocks: [
        p(
          "Описание комнаты идёт от общего к частному: сначала размер и настроение (My room is small but cosy), потом мебель (There is a bed, a desk and a wardrobe in it), потом где что стоит.",
        ),
        list([
          "1) My room is small but cosy.",
          "2) There is a bed, a desk and a wardrobe in it.",
          "3) There is a lamp on the desk.",
          "4) My bed is under the window.",
          "5) There are some pictures on the wall.",
          "6) I like my room because it's bright.",
        ]),
        table(
          ["Полезная фраза", "Пример"],
          [
            ["My room is…", "My room is small and bright."],
            ["There is / There are…", "There is a bed under the window."],
            ["…is next to / under / on…", "The desk is next to the bed."],
            ["I like my room because…", "I like my room because it's cosy."],
          ],
        ),
        note(
          "В описании комнаты пригодятся слова-связки: and (и), but (но), because (потому что). Рассказ о комнате — это всегда there is для одного предмета и there are для нескольких.",
        ),
        quiz(
          [
            q("There is a desk and a bed ___ my room.", ["in", "on", "under", "at"], 0, "В комнате — in my room."),
            q("There is a lamp ___ the desk.", ["in", "on", "between", "under"], 1, "Лампа на столе — on the desk."),
            q("I like my room ___ it's bright and cosy.", ["and", "but", "because", "on"], 2, "Причина — because: I like my room because it's bright and cosy."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Опиши свою комнату",
          "speak",
          "~3 мин",
          "Послушай образец и опиши вслух свою комнату 5–6 предложениями по плану из урока.",
          {
            audio: ["My room is small but cosy.", "There is a bed, a desk and a wardrobe in it.", "There is a lamp on the desk.", "There are some pictures on the wall.", "I like my room because it's bright."],
          },
        ),
        task(
          "write-1",
          "Напиши описание своей комнаты",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своей комнате: размер, мебель, где что находится и почему она тебе нравится.",
          {
            answer:
              "Образец: My room is small but cosy. There is a bed, a desk and a wardrobe in it. My bed is under the window. There is a lamp on the desk. There are some books on the shelf. I like my room because it's bright.",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-07",
      title: "Рядом с домом и район города",
      summary: "Говорим, где живём и что находится рядом: I live in a flat in the centre of the city. There is a park near my house.",
      blocks: [
        p(
          "Чтобы рассказать, где ты живёшь, используем I live in… + место. А чтобы сказать, что находится рядом, — there is / there are + предлог места: near, next to, opposite, in front of.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["in a flat", "в квартире", "I live in a flat."],
            ["in the centre of the city", "в центре города", "I live in a flat in the centre of the city."],
            ["near", "рядом с, недалеко от", "There is a park near my house."],
            ["next to", "рядом с", "There is a shop next to my house."],
            ["opposite", "напротив", "The school is opposite the park."],
            ["in front of", "перед", "There is a garden in front of the house."],
          ],
        ),
        note(
          "«В центре города» — in the centre of the city (в Америке — in the center of the city). House — свой отдельный дом, flat — квартира. После opposite предлог не нужен: opposite the park.",
        ),
        list([
          "I live in a flat in the centre of the city.",
          "There is a park near my house.",
          "There is a shop next to my house.",
          "The school is opposite the park.",
          "There is a garden in front of the house.",
        ]),
        quiz(
          [
            q("I live ___ a flat in the centre of the city.", ["on", "at", "in", "to"], 2, "Жить в квартире — live in a flat."),
            q("There is a park ___ my house. (рядом с)", ["under", "near", "between", "on"], 1, "«Рядом с» — near: near my house."),
            q("«В центре города» — выбери правильную фразу.", [ "in the centre of the city", "on the centre of the city", "in the city centre of", "at the centre city", ], 0, "In the centre of the city — в центре города."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи, что находится рядом с твоим домом",
          "speak",
          "~2 мин",
          "Послушай образец и расскажи вслух, где ты живёшь и что есть рядом с твоим домом: 4 предложения.",
          {
            audio: ["I live in a flat in the centre of the city.", "There is a park near my house.", "There is a shop next to my house.", "The school is opposite the park."],
          },
        ),
        task(
          "write-1",
          "Напиши 4 предложения о своём районе",
          "write",
          "~3 мин",
          "Напиши, где ты живёшь и что находится рядом с твоим домом. Используй near, next to и opposite.",
          {
            answer:
              "Образец: I live in a flat. There is a park near my house. The shop is next to my house. The school is opposite the park.",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-08",
      title: "Вопросы о доме собеседника",
      summary: "Спрашиваем о доме: Do you live in a house or a flat? How many rooms are there? Is there a park near your house?",
      blocks: [
        p(
          "О доме собеседника спрашивают по-разному: Do you live…? — «Ты живёшь…?», How many…? — «Сколько…?», Is there…? — «Есть ли…?», What is…? — «Какой…?».",
        ),
        table(
          ["Вопрос", "Перевод", "Ответ-образец"],
          [
            ["Do you live in a house or a flat?", "Ты живёшь в доме или в квартире?", "I live in a flat."],
            ["How many rooms are there?", "Сколько там комнат?", "There are three rooms."],
            ["Is there a park near your house?", "Рядом с твоим домом есть парк?", "Yes, there is. / No, there isn't."],
            ["What is your favourite room?", "Какая твоя любимая комната?", "My bedroom."],
            ["Where is your room?", "Где твоя комната?", "It's next to the kitchen."],
          ],
        ),
        note(
          "После How many существительное ставим во множественном числе: How many rooms are there? Ответ: There are three rooms. / There is one room. Вопрос Do you live…? начинается с Do, потому что речь идёт о тебе: «Ты живёшь…?».",
        ),
        list([
          "Do you live in a house or a flat? — I live in a flat.",
          "How many rooms are there? — There are three rooms.",
          "Is there a park near your house? — Yes, there is.",
          "What is your favourite room? — My bedroom.",
          "Where is your room? — It's next to the kitchen.",
        ]),
        quiz(
          [
            q("___ you live in a house or a flat?", ["Do", "Does", "Are", "Is"], 0, "You → Do: Do you live…?"),
            q("___ many rooms are there in your flat?", ["What", "How", "Where", "Who"], 1, "«Сколько» — How many…?"),
            q("— Is there a park near your house? — Yes, there ___.", ["is", "are", "does", "isn't"], 0, "Короткий ответ на Is there…? — Yes, there is."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расспроси друга о доме",
          "speak",
          "~2 мин",
          "Послушай вопросы и задай их вслух другу или родственнику. Затем ответь на них о своём доме.",
          {
            audio: ["Do you live in a house or a flat?", "How many rooms are there?", "Is there a park near your house?", "What is your favourite room?"],
          },
        ),
        task(
          "check-1",
          "Составь вопросы из слов",
          "check",
          "~3 мин",
          "Составь вопросы:\n1. you / do / in a flat / live / ?\n2. many / how / rooms / are there / ?\n3. near / is / a park / there / your house / ?\n4. favourite / what / your / room / is / ?\n5. your / where / room / is / ?",
          {
            answer:
              "1. Do you live in a flat?\n2. How many rooms are there?\n3. Is there a park near your house?\n4. What is your favourite room?\n5. Where is your room?",
          },
        ),
        task(
          "write-1",
          "Ответь на вопросы о своём доме",
          "write",
          "~3 мин",
          "Напиши ответы на вопросы:\n1. Do you live in a house or a flat?\n2. How many rooms are there?\n3. Is there a park near your house?\n4. What is your favourite room?",
          {
            answer:
              "Образец: 1. I live in a flat. 2. There are three rooms. 3. Yes, there is. 4. My bedroom.",
          },
        ),
      ],
    },
    {
      itemId: "a1-my-home-09",
      title: "Пишу описание своей комнаты",
      summary: "Пишем 5–6 предложений о своей комнате: размер, мебель, расположение вещей и отношение.",
      blocks: [
        p(
          "Описание комнаты — это 5–6 предложений. Начни с общего предложения о комнате, затем назови мебель и скажи, где что находится, а в конце напиши, почему тебе нравится твоя комната.",
        ),
        list([
          "1) My room is small and bright.",
          "2) There is a bed, a desk and a wardrobe in it.",
          "3) My bed is under the window.",
          "4) The desk is next to the bed.",
          "5) There are some books on the shelf.",
          "6) I like my room because it's cosy.",
        ]),
        table(
          ["Что проверить", "Пример"],
          [
            ["There is + один предмет", "There is a bed under the window."],
            ["There are + несколько предметов", "There are some books on the shelf."],
            ["Предлоги места", "on the desk, under the window, next to the bed"],
            ["Связки and, but, because", "My room is small but cosy."],
          ],
        ),
        note(
          "Перед сдачей проверь: 1) There is для одного предмета, There are для нескольких; 2) предлоги in / on / under / next to / behind; 3) some в утверждениях: There are some books…; 4) заглавная буква и точка в каждом предложении.",
        ),
        quiz(
          [
            q("Выбери правильное начало описания комнаты.", [ "My room is small and bright.", "My room small and bright.", "In my room are small.", "My room is a small.", ], 0, "В предложении нужен глагол is: My room is small and bright."),
            q("There ___ a bed under the window.", ["are", "is", "have", "has"], 1, "Один предмет (a bed) → There is."),
            q("The desk is ___ the bed.", ["next to", "on", "between", "in"], 0, "Стол стоит рядом с кроватью — next to the bed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши описание комнаты",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своей комнате по плану из урока. Проверь себя по таблице «Что проверить».",
          {
            answer:
              "Образец: My room is small and bright. There is a bed, a desk and a wardrobe in it. My bed is under the window. The desk is next to the bed. There are some books on the shelf. I like my room because it's cosy.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в описании комнаты",
          "check",
          "~3 мин",
          "В тексте есть ошибки. Найди и исправь их:\n«My room is small and bright. There are a bed and a desk in my room. The desk is next the bed. There is some books on the shelf. I like my room because it's cosy.»",
          {
            answer:
              "There is a bed and a desk in my room. The desk is next to the bed. There are some books on the shelf. Первое и последнее предложения правильные.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи описание комнаты вслух по памяти. Через 3 дня напиши новое описание, добавив два новых предмета мебели, и сравни с первым.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
