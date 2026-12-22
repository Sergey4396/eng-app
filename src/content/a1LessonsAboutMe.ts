// Урок A1 · Тема «Обо мне» (about-me).
// Образец для уроков A1: раздел на каждый пункт чек-листа, теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const ABOUT_ME_LESSON: CourseLesson = {
  slug: "about-me",
  title: "Обо мне",
  subtitle:
    "Учимся рассказывать о себе: имя, возраст, город и страна, have got и can, характер и увлечения, like + -ing и вопросы о собеседнике.",
  sections: [
    {
      itemId: "a1-about-me-01",
      title: "Имя, возраст, город и страна",
      summary: "Первые предложения о себе: My name is…, I'm … years old, I'm from…, I live in…",
      blocks: [
        p(
          "Рассказ о себе начинается с четырёх простых фраз. Обрати внимание на порядок слов: в английском предложении обязательно есть подлежащее (I, my name) и глагол (am, is, live).",
        ),
        table(
          ["Что говорим", "Английская фраза", "Пример"],
          [
            ["Имя", "My name is… / I'm…", "My name is Anna. I'm Anna."],
            ["Возраст", "I'm … years old.", "I'm twelve years old."],
            ["Страна / город", "I'm from… / I live in…", "I'm from Russia. I live in Moscow."],
            ["Национальность", "I'm Russian.", "I'm Russian."],
          ],
        ),
        note(
          "Слово years в ответе о возрасте можно опустить в разговорной речи: I'm twelve. Но в полном ответе говорим I'm twelve years old. Слово year в единственном числе: I'm one year old.",
        ),
        quiz(
          [
            q("Как правильно сказать «Меня зовут Том»?", ["My name is Tom.", "I name Tom.", "Me is Tom.", "I am name Tom."], 0, "Конструкция My name is… — «Меня зовут…»."),
            q("Выбери правильный вопрос о возрасте.", ["How old you are?", "How old are you?", "How are you old?", "What old are you?"], 1, "В вопросе глагол are стоит перед подлежащим you."),
            q("«Я из России» по-английски:", ["I from Russia.", "I'm from Russia.", "I am Russia.", "I live Russia."], 1, "I'm = I am; после from страна без артикля."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о себе по схеме",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения о себе: имя, возраст, страна, город. Повтори запись-образец за диктором (кнопки 🔊), затем скажи то же самое про себя.",
          { audio: ["My name is Anna.", "I'm twelve years old.", "I'm from Russia.", "I live in Moscow."] },
        ),
        task(
          "write-1",
          "Вставь am, is или are",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя am / is / are:\n1. My name ___ Tom.\n2. I ___ eleven.\n3. We ___ from Russia.\n4. My friend ___ from London.\n5. They ___ at school.",
          { answer: "1. is\n2. am\n3. are\n4. is\n5. are" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-02",
      title: "Глагол be: am / is / are",
      summary: "Когда ставить am, is и are, и почему в английском предложении нельзя обойтись без глагола.",
      blocks: [
        p(
          "В русском языке мы говорим «Я ученик» без глагола. В английском так нельзя: обязательно нужен глагол be — am, is или are. Выбор зависит от подлежащего.",
        ),
        table(
          ["Подлежащее", "Глагол", "Пример"],
          [
            { cells: ["I", "am", "I am a student."], audio: ["I", "am", "I am a student."] },
            { cells: ["he / she / it", "is", "She is my friend."], audio: ["he", "she", "it", "is", "She is my friend."] },
            { cells: ["you / we / they", "are", "We are from Russia."], audio: ["you", "we", "they", "are", "We are from Russia."] },
          ],
        ),
        list([
          "Утверждение: I am → I'm; he is → he's; we are → we're.",
          "Отрицание: am not (I'm not), is not (isn't), are not (aren't).",
          "Вопрос: Am I…? Is he…? Are they…? — глагол встаёт перед подлежащим.",
        ]),
        quiz(
          [
            q("My sister ___ ten.", ["am", "is", "are", "be"], 1, "My sister = she → is."),
            q("Выбери правильное отрицание.", ["I not tired.", "I amn't tired.", "I'm not tired.", "I don't tired."], 2, "Сокращение от am not — I'm not."),
            q("___ you from London?", ["Is", "Am", "Are", "Do"], 2, "You → are, в вопросе Are you…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She are my sister.\n2. I is a student.\n3. They is from Russia.\n4. He not is my friend.\n5. Is you at home?",
          { answer: "1. She is my sister.\n2. I am a student.\n3. They are from Russia.\n4. He is not (isn't) my friend.\n5. Are you at home?" },
        ),
        task(
          "speak-1",
          "Скажи о себе и о друге",
          "speak",
          "~2 мин",
          "Составь по два предложения о себе (с am) и о друге или подруге (с is): имя, возраст или город.",
          { audio: ["I am a student. I'm from Russia.", "He is my friend. He's eleven."] },
        ),
      ],
    },
    {
      itemId: "a1-about-me-03",
      title: "Have got / has got: что у меня есть",
      summary: "Говорим о том, что у нас есть, и спрашиваем об этом: have got, has got, haven't got, Have you got…?",
      blocks: [
        p(
          "Чтобы сказать «у меня есть…», используем have got или has got. В разговорной речи чаще всего берут сокращения: I've got, she's got.",
        ),
        table(
          ["Форма", "Кто", "Пример"],
          [
            ["have got", "I, you, we, they", "I've got a bike."],
            ["has got", "he, she, it", "She's got a cat."],
            ["haven't got", "I, you, we, they", "They haven't got a car."],
            ["hasn't got", "he, she, it", "He hasn't got a dog."],
          ],
        ),
        note(
          "Вопрос: Have you got…? / Has she got…? — глагол have/has выходит на первое место. Короткие ответы: Yes, I have. / No, I haven't. Yes, she has. / No, she hasn't.",
        ),
        quiz(
          [
            q("He ___ got a new bike.", ["have", "has", "is", "are"], 1, "He → has got."),
            q("Как спросить «У тебя есть кошка?»", ["You have got a cat?", "Have you got a cat?", "Do you got a cat?", "Has you got a cat?"], 1, "Вопрос: Have you got…?"),
            q("They ___ got a pet.", ["haven't", "hasn't", "aren't", "don't"], 0, "They → haven't got."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши, что есть у тебя и у твоих близких",
          "write",
          "~3 мин",
          "Напиши 4 предложения: что есть у тебя, чего у тебя нет, что есть у мамы/папы/друга и чего у них нет.",
          { answer: "Образец: I've got a bike. I haven't got a dog. My mum has got a car. My friend hasn't got a pet." },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с Have you got…? про вещи и питомцев и сам(а) ответь на них: Yes, I have. / No, I haven't.",
          { audio: ["Have you got a bike?", "Have you got a pet?", "Have you got a favourite toy?"] },
        ),
      ],
    },
    {
      itemId: "a1-about-me-04",
      title: "Can / can't: что я умею",
      summary: "Говорим об умениях: I can swim. She can't skate. Can you draw?",
      blocks: [
        p(
          "Глагол can показывает умение или возможность. После can глагол всегда стоит в начальной форме, без частицы to и без окончания -s.",
        ),
        table(
          ["Тип предложения", "Пример", "Перевод"],
          [
            ["Утверждение", "I can swim. She can draw.", "Я умею плавать. Она умеет рисовать."],
            ["Отрицание", "I can't swim. He can't skate.", "Я не умею плавать. Он не умеет кататься на коньках."],
            ["Вопрос", "Can you ride a bike?", "Ты умеешь кататься на велосипеде?"],
            ["Короткий ответ", "Yes, I can. / No, I can't.", "Да, умею. / Нет, не умею."],
          ],
        ),
        note("Can't = cannot /kænɒt/ — пишется слитно, произносится с долгим /ɑː/: /kɑːnt/."),
        quiz(
          [
            q("Выбери правильное предложение про умения с can.", ["She can swims.", "She cans swim.", "She can swim.", "She can to swim."], 2, "После can глагол в начальной форме."),
            q("«Я не умею кататься на коньках»:", ["I don't can skate.", "I can't skate.", "I not skate.", "I can't to skate."], 1, "Отрицание: can't + глагол."),
            q("— Can he play football? — Yes, he ___.", ["does", "is", "can", "has"], 2, "Короткий ответ повторяет глагол can."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи, что ты умеешь и не умеешь",
          "speak",
          "~2 мин",
          "Назови 3 вещи, которые ты умеешь делать (I can…), и 2, которые не умеешь (I can't…). Запиши их в тетрадь и проговори вслух.",
          { audio: ["I can swim. I can ride a bike.", "I can't skate. I can't play the guitar."] },
        ),
        task(
          "write-1",
          "Вопросы с Can",
          "write",
          "~2 мин",
          "Составь вопросы из слов:\n1. you / swim / can ?\n2. she / draw / can ?\n3. they / play chess / can ?\n4. he / ride a bike / can ?",
          { answer: "1. Can you swim?\n2. Can she draw?\n3. Can they play chess?\n4. Can he ride a bike?" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-05",
      title: "Профессии: кто где работает",
      summary: "Называем профессии и говорим о работе людей: a doctor, a teacher, works in a hospital.",
      blocks: [
        p(
          "Чтобы сказать о профессии человека, используем глагол be: She is a doctor. Слово-профессия в единственном числе берёт артикль a или an.",
        ),
        table(
          ["Профессия", "Где работает", "Пример"],
          [
            { cells: ["a doctor", "in a hospital", "My mum is a doctor. She works in a hospital."], audio: ["a doctor", "in a hospital"] },
            { cells: ["a teacher", "at school", "Mr Brown is a teacher."], audio: ["a teacher"] },
            { cells: ["a driver", "—", "My dad is a driver."], audio: ["a driver"] },
            { cells: ["a cook", "in a café", "She is a cook."], audio: ["a cook"] },
            { cells: ["a shop assistant", "in a shop", "He is a shop assistant."], audio: ["a shop assistant"] },
          ],
        ),
        note(
          "Перед профессией ставим a: a doctor, a pupil. Если слово начинается с гласного звука — an: an engineer, an actor, an artist. После he / she глагол work получает окончание -s: works.",
        ),
        quiz(
          [
            q("My sister ___ a teacher.", ["am", "is", "are", "do"], 1, "My sister = she → is."),
            q("Выбери правильную фразу о профессии.", ["He is engineer.", "He is a engineer.", "He is an engineer.", "He an engineer."], 2, "Перед гласным звуком ставим an."),
            q("My uncle ___ in a hospital.", ["work", "works", "is work", "working"], 1, "He → works."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о профессиях в семье",
          "speak",
          "~2 мин",
          "Скажи, кем работают 3 человека из твоей семьи или знакомых, и где они работают.",
          { audio: ["My mum is a teacher. She works at school.", "My dad is a driver."] },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждой строке одно слово лишнее по смыслу. Найди его:\n1. doctor, teacher, hospital, driver\n2. a, an, is, the\n3. works, lives, is, am",
          { answer: "1. hospital (это место, а не профессия)\n2. is (это глагол, а не артикль)\n3. am (не имеет формы с -s)" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-06",
      title: "Характер и увлечения",
      summary: "Прилагательные для описания себя: friendly, funny, kind, clever, shy, lazy, active.",
      blocks: [
        p(
          "В английском прилагательное ставится перед существительным или после глагола be: a kind person — She is kind. Прилагательное не меняется по родам и числам.",
        ),
        table(
          ["Прилагательное", "Перевод", "Пример"],
          [
            { cells: ["friendly", "дружелюбный", "I'm friendly and active."], audio: ["friendly"] },
            { cells: ["funny", "смешной, весёлый", "My brother is funny."], audio: ["funny"] },
            { cells: ["kind", "добрый", "My grandma is very kind."], audio: ["kind"] },
            { cells: ["clever", "умный", "She is clever."], audio: ["clever"] },
            { cells: ["shy", "застенчивый", "I'm a bit shy."], audio: ["shy"] },
            { cells: ["lazy", "ленивый", "Our cat is lazy."], audio: ["lazy"] },
          ],
        ),
        note(
          "Чтобы сказать «очень», используем very: very kind. «Немного» — a bit: a bit shy. «Но» — but: I'm shy, but I'm friendly.",
        ),
        quiz(
          [
            q("She is a very ___ girl. She always helps people.", ["lazy", "kind", "shy", "funny"], 1, "kind — добрый, помогает людям."),
            q("Выбери правильный порядок слов: прилагательное и существительное.", ["a friendly boy", "a boy friendly", "boy a friendly", "friendly a boy"], 0, "Прилагательное перед существительным."),
            q("My friend doesn't like to study. He is ___.", ["clever", "active", "lazy", "friendly"], 2, "lazy — ленивый."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши себя тремя прилагательными",
          "write",
          "~2 мин",
          "Напиши 3–4 предложения о своём характере, используя прилагательные из таблицы и союз but.",
          { answer: "Образец: I'm friendly and funny. I'm a bit shy, but I'm active. I'm not lazy." },
        ),
        task(
          "listen-1",
          "Послушай и выбери прилагательное",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Для каждого определи, о каком характере идёт речь: kind, funny, clever или lazy.",
          { audio: ["He always helps his friends. He is kind.", "She tells great jokes. She is funny.", "My brother sleeps all day. He is lazy."], answer: "kind, funny, lazy" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-07",
      title: "Like, love, hate + существительное или -ing",
      summary: "Говорим о том, что любим, и о том, что не любим: like / love / hate / enjoy + -ing.",
      blocks: [
        p(
          "После like, love, hate и enjoy можно поставить существительное (I like pizza) или глагол с окончанием -ing (I like swimming). После enjoy — только -ing.",
        ),
        list([
          "I like tea. / I like drinking tea.",
          "She loves cats. / She loves playing with her cat.",
          "He hates washing the dishes.",
          "We enjoy walking in the park.",
        ]),
        note(
          "Порядок слов: подлежащее → like/love/hate → что именно. Если хотим сказать «очень нравится», используем very much в конце: I like football very much.",
        ),
        quiz(
          [
            q("I like ___ books.", ["read", "reading", "to reading", "reads"], 1, "После like — глагол с -ing."),
            q("Выбери правильное предложение с enjoy.", ["She enjoys to dance.", "She enjoy dancing.", "She enjoys dancing.", "She enjoys dance."], 2, "She → enjoys; после enjoy — dancing."),
            q("I ___ getting up early. It's terrible!", ["love", "like", "enjoy", "hate"], 3, "getting up early — вставать рано; «terrible» подсказывает hate."),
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
          "Составь по одному предложению с like, love, hate, enjoy о еде, музыке и занятиях. Проговори их вслух.",
          { audio: ["I like pizza. I love listening to music.", "I hate getting up early. I enjoy drawing."] },
        ),
        task(
          "write-1",
          "Образуй -ing форму",
          "write",
          "~2 мин",
          "Напиши -ing форму глаголов:\n1. read → ___\n2. swim → ___\n3. play → ___\n4. dance → ___\n5. get → ___",
          { answer: "1. reading\n2. swimming\n3. playing\n4. dancing\n5. getting" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-08",
      title: "Вопросы о собеседнике",
      summary: "Учимся расспрашивать: What's your name? How old are you? Where are you from?",
      blocks: [
        p(
          "Чтобы познакомиться, достаточно нескольких простых вопросов. В английском вопросе вспомогательный или основной глагол выходит перед подлежащим.",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["What's your name?", "My name is Anna. / I'm Anna."], audio: ["What's your name?"] },
            { cells: ["How old are you?", "I'm twelve."], audio: ["How old are you?"] },
            { cells: ["Where are you from?", "I'm from Russia."], audio: ["Where are you from?"] },
            { cells: ["Where do you live?", "I live in Moscow."], audio: ["Where do you live?"] },
            { cells: ["What's your favourite colour?", "My favourite colour is blue."], audio: ["What's your favourite colour?"] },
            { cells: ["Have you got a pet?", "Yes, I have. / No, I haven't."], audio: ["Have you got a pet?"] },
          ],
        ),
        note(
          "Слово What's = What is. В вопросах Where…? и What…? порядок слов: вопросительное слово → глагол → подлежащее.",
        ),
        quiz(
          [
            q("___ do you live?", ["What", "Who", "Where", "How"], 2, "Where — где; Where do you live?"),
            q("Выбери правильный вопрос об имени.", ["What your name is?", "What is your name?", "How is your name?", "What name you?"], 1, "What is your name? / What's your name?"),
            q("— ___ colour is your favourite? — Blue.", ["Where", "How", "Who", "What"], 3, "What colour…? — какой цвет."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Проведи опрос",
          "speak",
          "~3 мин",
          "Расспроси 3 человек (родственников или друзей) по вопросам из таблицы и запиши их ответы. Затем расскажи о них в третьем лице: His name is…, He is….",
          { audio: ["What's your name?", "How old are you?", "Where are you from?", "What's your favourite colour?"] },
        ),
        task(
          "check-1",
          "Подбери ответ к вопросу",
          "check",
          "~2 мин",
          "Соедини вопрос и подходящий ответ:\n1. What's your name?   a) I'm from London.\n2. How old are you?   b) My name is Leo.\n3. Where are you from?   c) I've got a cat.\n4. Have you got a pet?   d) I'm ten.",
          { answer: "1 — b\n2 — d\n3 — a\n4 — c" },
        ),
      ],
    },
    {
      itemId: "a1-about-me-09",
      title: "Пишу рассказ о себе",
      summary: "Собираем всё вместе: 5–7 предложений о себе по плану, без ошибок в порядке слов.",
      blocks: [
        p(
          "Короткий рассказ о себе пишется по плану. Каждое предложение начинается с заглавной буквы и заканчивается точкой. Не забудь глагол в каждом предложении!",
        ),
        list(
          [
            "1) Имя: My name is… / I'm…",
            "2) Возраст: I'm … years old.",
            "3) Откуда ты: I'm from… / I live in…",
            "4) Семья: I've got a brother / a sister / a pet…",
            "5) Умения и увлечения: I can… / I like… / I love…",
            "6) Планы или мечта: I want to be a…",
          ],
          true,
        ),
        note(
          "Полезные связки: and (и), but (но), because (потому что). Например: I like sport because it's fun.",
        ),
        quiz(
          [
            q("Какое предложение о себе написано без ошибки?", ["I'm from Russia.", "I from Russia.", "I am Russia.", "My from Russia."], 0, "I'm from Russia."),
            q("Что нужно добавить в предложение «I like drawing»?", ["Глагол be", "Ничего, оно уже правильное", "Артикль a", "Окончание -s"], 1, "I like drawing — правильное предложение."),
            q("Выбери правильное начало рассказа.", ["My name is Anna. I'm eleven years old.", "My name Anna. I'm eleven year old.", "I name is Anna. I am eleven years.", "My name are Anna. I am eleven."], 0, "My name is… + I'm eleven years old."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о себе",
          "write",
          "~5 мин",
          "Напиши 5–7 предложений о себе по плану из урока. Проверь: в каждом ли предложении есть глагол (am / is / have got / can / like)?",
          { answer: "Образец: My name is Tom. I'm eleven years old. I'm from Russia. I live in Moscow. I've got a sister. I can swim well. I like football and drawing." },
        ),
        task(
          "speak-1",
          "Прочитай рассказ вслух",
          "speak",
          "~2 мин",
          "Прочитай свой рассказ вслух 2 раза: первый раз медленно, второй — в обычном темпе. Затем расскажи его по памяти.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
      ],
    },
    {
      itemId: "a1-about-me-10",
      title: "Диалог-знакомство",
      summary: "Разыгрываем короткий диалог: поздороваться, представиться, спросить имя и возраст, попрощаться.",
      blocks: [
        p(
          "Знакомство — это короткий диалог из 4–6 реплик. Важно не только правильно строить вопросы, но и реагировать на ответы: Nice to meet you! — Nice to meet you too!",
        ),
        table(
          ["Реплика", "Пример"],
          [
            ["Приветствие и имя", "— Hi! I'm Kate. — Hello, Kate! I'm Leo."],
            ["Приятно познакомиться", "— Nice to meet you. — Nice to meet you too."],
            ["Вопросы о собеседнике", "— How old are you? — I'm ten. Where are you from? — I'm from Russia."],
            ["Прощание", "— Goodbye! See you! — Bye!"],
          ],
        ),
        note(
          "Слово I'm = I am, What's = What is, He's = He is. В речи сокращения звучат естественнее, чем полные формы.",
        ),
        quiz(
          [
            q("— Nice to meet you! — ___", ["I'm fine.", "Nice to meet you too.", "See you.", "Yes, I am."], 1, "Ответ на Nice to meet you — Nice to meet you too."),
            q("Что сказать при прощании?", ["How are you?", "Nice to meet you.", "See you later!", "What's your name?"], 2, "See you later! — увидимся позже."),
            q("Кто-то говорит: «I'm Kate». Как лучше ответить?", ["Hello, Kate! I'm Leo.", "I'm fine, thanks.", "She is Kate.", "Yes, I am."], 0, "Поздоровайся и назови себя."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог",
          "speak",
          "~3 мин",
          "Разыграй диалог-знакомство с другом или представь оба голоса сам(а): приветствие, имена, возраст, город, прощание. Минимум 6 реплик.",
          { audio: ["Hi! I'm Kate. What's your name?", "Hello, Kate! I'm Leo. Nice to meet you.", "How old are you?", "I'm ten. Where are you from?", "I'm from Russia.", "See you later!"], answer: "Диалог из 6+ реплик." },
        ),
        task(
          "teacher-1",
          "Проверь диалог с преподавателем",
          "teacher",
          "~5 мин",
          "Расскажи диалог преподавателю или запиши его на диктофон. Проверьте вместе: все ли вопросы построены с правильным порядком слов, прозвучали ли сокращения I'm / What's.",
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи рассказ о себе вслух. Через 3 дня — разыграй диалог с родственником или другом без подглядывания.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
