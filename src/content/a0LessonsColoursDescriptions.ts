// Урок уровня A0 к теме «Цвета и простые описания» (slug: "colours-descriptions", 7 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const COLOURS_DESCRIPTIONS_LESSON: A0Lesson = {
  slug: "colours-descriptions",
  title: "Урок: цвета и простые описания",
  subtitle:
    "Полный курс по теме «Цвета и простые описания»: 10 основных цветов, вопросы и ответы о цвете (What colour is it? — It's red.), прилагательные размера и качества (big, small, good, bad…), пары противоположностей, описание людей и предметов (It's big and red. She is happy.), фразы «Мне нравится…» (I like red. I like big dogs.) и оттенки (light blue, dark green). Теория с озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "colours-descriptions-01",
      title: "10 основных цветов",
      summary:
        "Red, blue, green, yellow, black, white, orange, brown, grey, pink: таблица с переводом, транскрипцией и заметками; британское написание colour/grey и разница с американским.",
      blocks: [
        {
          type: "paragraph",
          text: "Цвета — одни из первых слов, которые нужны, чтобы описать что угодно вокруг: предмет, человека, животное. В английском 10 основных цветов, и их удобно запоминать небольшими группами по два: black — white (чёрный — белый), red — green (красный — зелёный), blue — yellow (синий — жёлтый), orange — grey (оранжевый — серый), brown — pink (коричневый — розовый).",
        },
        {
          type: "table",
          headers: ["Цвет", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["red", "красный", "/red/", "короткое /e/"], audio: ["red"] },
            { cells: ["blue", "синий, голубой", "/bluː/", "один цвет — и синий, и голубой"], audio: ["blue"] },
            { cells: ["green", "зелёный", "/ɡriːn/", "долгий /iː/"], audio: ["green"] },
            { cells: ["yellow", "жёлтый", "/ˈjeləʊ/", "начинается с /j/ («й»)"], audio: ["yellow"] },
            { cells: ["black", "чёрный", "/blæk/", "широкое /æ/"], audio: ["black"] },
            { cells: ["white", "белый", "/waɪt/", "w — губы трубочкой, /aɪ/"], audio: ["white"] },
            { cells: ["orange", "оранжевый", "/ˈɒrɪndʒ/", "и цвет, и апельсин"], audio: ["orange"] },
            { cells: ["brown", "коричневый", "/braʊn/", "дифтонг /aʊ/"], audio: ["brown"] },
            { cells: ["grey (BrE) / gray (AmE)", "серый", "/ɡreɪ/", "в Британии grey, в США gray"], audio: ["grey", "gray"] },
            { cells: ["pink", "розовый", "/pɪŋk/", "на конце /ŋk/"], audio: ["pink"] },
          ],
        },
        {
          type: "note",
          text: "Британское и американское написание. В британском английском (BrE) пишут colour, favourite, grey, а в американском (AmE) — color, favorite, gray. В этом курсе мы используем британское написание, но узнавать американское тоже нужно: в книгах и интернете встречаются оба варианта.",
        },
        {
          type: "note",
          text: "Blue — это и «синий», и «голубой»: английский язык не различает эти оттенки отдельными словами. Если нужно уточнить, используют light blue («светло-голубой») и dark blue («тёмно-синий») — подробнее в разделе 7.",
        },
        {
          type: "note",
          text: "Orange — и цвет, и фрукт: an orange /ˈɒrɪndʒ/ — «апельсин», orange — «оранжевый». Сравни: It's orange. — «Он оранжевый.» It's an orange. — «Это апельсин.»",
        },
        {
          type: "note",
          text: "Произношение: yellow /ˈjeləʊ/ — начинается со звука /j/ («й»), а не с русского «йэ»; white /waɪt/ — первый звук /w/ (губы трубочкой, не «в»), дифтонг /aɪ/; grey /ɡreɪ/ — дифтонг /eɪ/; brown /braʊn/ — /aʊ/; green /ɡriːn/ — долгий /iː/; black /blæk/ и red /red/ — короткие гласные; pink /pɪŋk/ — в конце носовое /ŋ/ и /k/; orange /ˈɒrɪndʒ/ — ударение на первый слог, в конце /dʒ/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: цвета",
          questions: [
            {
              prompt: "Как по-английски «зелёный»?",
              options: ["red", "green", "grey", "brown"],
              correct: 1,
            },
            {
              prompt: "Что означает blue?",
              options: ["синий", "зелёный", "жёлтый", "белый"],
              correct: 0,
            },
            {
              prompt: "Как правильно написать «серый» в британском английском?",
              options: ["gray", "grey", "grei", "gre"],
              correct: 1,
              explain: "BrE grey, AmE gray.",
            },
            {
              prompt: "Какой цвет означает orange?",
              options: ["оранжевый", "красный", "розовый", "коричневый"],
              correct: 0,
            },
            {
              prompt: "Что такое white?",
              options: ["белый", "чёрный", "жёлтый", "серый"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори 10 цветов",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй цвета по порядку: red, blue, green, yellow, black, white, orange, brown, grey, pink. Следи за звуками: yellow начинается с /j/, white — с /w/, green — долгий /iː/.",
          audio: ["red", "blue", "green", "yellow", "black", "white", "orange", "brown", "grey", "pink"],
          repeat: "Повтори каждый цвет 3 раза.",
        },
        {
          id: "write-1",
          title: "Переведи цвета на английский",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши цвета по-английски: 1. красный  2. синий  3. зелёный  4. жёлтый  5. чёрный  6. белый  7. оранжевый  8. коричневый  9. серый  10. розовый",
          answer: "1. red\n2. blue\n3. green\n4. yellow\n5. black\n6. white\n7. orange\n8. brown\n9. grey (BrE) / gray (AmE)\n10. pink",
        },
        {
          id: "check-1",
          title: "Назови цвет по подсказке",
          kind: "check",
          duration: "~3 мин",
          body: "Напиши цвет по-английски по подсказке-ассоциации:\n1. цвет солнца — ___\n2. цвет неба — ___\n3. цвет травы — ___\n4. цвет снега — ___\n5. цвет ночи — ___\n6. цвет крови — ___",
          answer: "1. yellow\n2. blue\n3. green\n4. white\n5. black\n6. red",
        },
        {
          id: "speak-1",
          title: "Назови цвета вокруг",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух все 10 цветов по-английски. Затем посмотри вокруг и назови цвет пяти предметов: a book, a pen, a bag, a table, a chair. Например: my book — blue, my pen — black. Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти все 10 цветов по-английски и напиши 5 из них по памяти (red, green, yellow, brown, pink). Через 3 дня посмотри на предметы вокруг и назови их цвета по-английски (5–7 предметов). Через 7 дней повтори «коварные» слова: yellow, white, grey, brown, orange, pink.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-02",
      title: "Спрашиваю цвет: What colour is it?",
      summary:
        "What colour is it? — It's red. / What colour is the bag? / What's your favourite colour? — Blue. / My favourite colour is blue. / What colour are your eyes? — They're blue.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы спросить о цвете, говорят What colour is it? /wɒt ˈkʌlə ɪz ɪt/ — «Какого это цвета?». Короткий ответ: It's red. /ɪts ˈred/ — «Он красный.» Вместо it можно назвать предмет: What colour is the bag? — It's black. / The bag is black. — «Сумка чёрная.» А о любимом цвете спрашивают так: What's your favourite colour? — «Какой твой любимый цвет?»",
        },
        {
          type: "table",
          headers: ["Вопрос / ответ", "Перевод", "Заметка"],
          rows: [
            { cells: ["What colour is it?", "Какого это цвета?", "вопрос об одном предмете"], audio: ["What colour is it?"] },
            { cells: ["It's red.", "Он красный.", "короткий ответ: It's = It is"], audio: ["It's red."] },
            { cells: ["What colour is the bag?", "Какого цвета сумка?", "What colour + предмет"], audio: ["What colour is the bag?"] },
            { cells: ["It's black. / The bag is black.", "Она чёрная. / Сумка чёрная.", "два способа ответить"], audio: ["It's black.", "The bag is black."] },
            { cells: ["What colour are your eyes?", "Какого цвета у тебя глаза?", "глаза — множественное число: are"], audio: ["What colour are your eyes?"] },
            { cells: ["They're blue.", "Они голубые.", "They're = They are"], audio: ["They're blue."] },
            { cells: ["What's your favourite colour?", "Какой твой любимый цвет?", "favourite (BrE) / favorite (AmE)"], audio: ["What's your favourite colour?"] },
            { cells: ["My favourite colour is blue.", "Мой любимый цвет — синий.", "полный ответ; коротко: Blue."], audio: ["My favourite colour is blue."] },
          ],
        },
        {
          type: "note",
          text: "Порядок слов в вопросе. What colour is it? — глагол is стоит перед it, а не после: нельзя «What colour it is?». С предметом — так же: What colour is the bag? Ответ: It's black. / The bag is black. Общий вопрос: Is the bag red? — Yes, it is.",
        },
        {
          type: "note",
          text: "It's = It is. О предметах и животных в английском говорят it — «оно»: It's red. (о стуле, книге, машине). Не говори he или she о предметах. А если предмет назван, можно сказать и без it: The bag is black. — «Сумка чёрная.»",
        },
        {
          type: "note",
          text: "О глазах — are. Eyes — множественное число («глаза»), поэтому What colour are your eyes? — They're blue. — «Они голубые.» (They're = They are). Так же о волосах: What colour is your hair? — It's brown. — «Какого цвета у тебя волосы? — Каштановые (коричневые).» (hair — единственное число: is).",
        },
        {
          type: "note",
          text: "Favourite — «любимый»: favourite colour, favourite book. В британском английском — favourite /ˈfeɪvərɪt/, в американском — favorite (без u). Colour /ˈkʌlə/ — ударение на первый слог; в AmE — color /ˈkʌlər/. Ответ о любимом цвете может быть коротким: Blue. / It's blue. / My favourite colour is blue. / I like blue. — все варианты правильные.",
        },
        {
          type: "quiz",
          title: "Проверь себя: вопрос о цвете",
          questions: [
            {
              prompt: "Как спросить «Какого это цвета?»",
              options: ["What colour is it?", "What is colour it?", "What colour it is?", "How colour is it?"],
              correct: 0,
            },
            {
              prompt: "Как ответить «Он красный»?",
              options: ["It's red.", "It red.", "He's red.", "It's a red."],
              correct: 0,
            },
            {
              prompt: "Как спросить «Какой твой любимый цвет?»",
              options: ["What's your favourite colour?", "What colour your favourite?", "What's your favourite?", "How is your favourite colour?"],
              correct: 0,
            },
            {
              prompt: "Вставь нужное слово: What colour ___ your eyes?",
              options: ["is", "are", "am", "be"],
              correct: 1,
              explain: "Eyes — множественное число, поэтому are: What colour are your eyes?",
            },
            {
              prompt: "Что ответить на What's your favourite colour?",
              options: ["Blue. / My favourite colour is blue.", "Blue is blue.", "I'm blue.", "Yes, blue."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы и ответы о цвете",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на интонацию вопроса (голос вверх) и на краткие ответы: It's red. / They're blue. / It's black.",
          audio: ["What colour is it?", "It's red.", "What colour is the bag?", "It's black.", "What colour are your eyes?", "They're blue.", "What's your favourite colour?", "My favourite colour is blue."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Ответь на вопросы о цвете",
          kind: "write",
          duration: "~4 мин",
          body: "Ответь на вопросы полными предложениями (It's… / They're…):\n1. What colour is the sun? (жёлтое)\n2. What colour is the grass? (зелёная)\n3. What colour is the snow? (белый)\n4. What colour is the night? (чёрная)\n5. What colour are your eyes? (твой ответ)\n6. What's your favourite colour? (твой ответ)",
          answer: "1. It's yellow.\n2. It's green.\n3. It's white.\n4. It's black.\n5. They're blue. / They're brown. / They're grey. (подставь свой цвет)\n6. My favourite colour is blue. / It's blue. / Blue. (подставь свой любимый цвет)",
        },
        {
          id: "check-1",
          title: "Вставь is или are",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски глаголом is или are:\n1. What colour ___ it?\n2. What colour ___ the bag?\n3. What colour ___ your eyes?\n4. My favourite colour ___ blue.\n5. They ___ green.\n6. It ___ red.",
          answer: "1. is — What colour is it?\n2. is — What colour is the bag?\n3. are — What colour are your eyes?\n4. is — My favourite colour is blue.\n5. are — They are green. / They're green.\n6. is — It is red. / It's red.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог о цветах",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— What colour is it?\n— It's red.\n— What's your favourite colour?\n— My favourite colour is blue. And you?\n— I like green.\nЗатем ответь правду о себе: What's your favourite colour? — … What colour are your eyes? — They're….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день задай вслух 4 вопроса (What colour is it?, What colour is the bag?, What colour are your eyes?, What's your favourite colour?) и ответь на каждый. Через 3 дня опиши цвет пяти предметов вокруг: It's… / The … is…. И повтори разницу is / are: What colour is it? — What colour are your eyes?",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-03",
      title: "Какой предмет: размер и качество",
      summary:
        "Big, small, good, bad, new, old, hot, cold, nice: прилагательные перед существительным (a big house, a small cat, a good book), артикль a/an (an old house) и неизменяемость прилагательного во множественном числе.",
      blocks: [
        {
          type: "paragraph",
          text: "Прилагательные описывают предмет: какой он по размеру (big — большой, small — маленький) и по качеству (good — хороший, bad — плохой, new — новый, old — старый, hot — горячий, cold — холодный, nice — приятный). В английском прилагательное всегда стоит ПЕРЕД существительным: a big house — «большой дом», a good book — «хорошая книга».",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Пример"],
          rows: [
            { cells: ["big", "большой", "/bɪɡ/", "a big house — большой дом"], audio: ["big", "a big house"] },
            { cells: ["small", "маленький", "/smɔːl/", "a small cat — маленькая кошка"], audio: ["small", "a small cat"] },
            { cells: ["good", "хороший", "/ɡʊd/", "a good book — хорошая книга"], audio: ["good", "a good book"] },
            { cells: ["bad", "плохой", "/bæd/", "a bad day — плохой день"], audio: ["bad", "a bad day"] },
            { cells: ["new", "новый", "/njuː/ (BrE), /nuː/ (AmE)", "a new phone — новый телефон"], audio: ["new", "a new phone"] },
            { cells: ["old", "старый", "/əʊld/", "an old house — старый дом"], audio: ["old", "an old house"] },
            { cells: ["hot", "горячий, жаркий", "/hɒt/", "a hot day — жаркий день"], audio: ["hot", "a hot day"] },
            { cells: ["cold", "холодный", "/kəʊld/", "cold water — холодная вода"], audio: ["cold", "cold water"] },
            { cells: ["nice", "приятный, красивый, вкусный", "/naɪs/", "a nice day — приятный день"], audio: ["nice", "a nice day"] },
          ],
        },
        {
          type: "note",
          text: "Порядок слов: артикль + прилагательное + существительное: a big house, a small cat, a good book, a bad day. Нельзя сказать «a house big» или «a book good». Если прилагательное стоит после be, артикль не нужен: The house is big. — «Дом большой.» It's a big house. — «Это большой дом.»",
        },
        {
          type: "note",
          text: "a или an? Артикль зависит от первого звука прилагательного (или существительного, если прилагательного нет): a big house, a small cat, a good book, a new car — но an old house, an old book, an old man (old начинается с гласного звука /əʊld/), an orange bag. Сравни: a big old house — «большой старый дом» (артикль смотрит на первое слово big).",
        },
        {
          type: "note",
          text: "Прилагательные не меняются по родам и числам: a big dog — two big dogs (не «bigs»), a big house — big houses. Окончание -s появляется только у существительного во множественном числе. И никакого артикля перед прилагательным без существительного: The cat is small. (не «The cat is a small»).",
        },
        {
          type: "note",
          text: "Произношение: big /bɪɡ/ — краткое /ɪ/; small /smɔːl/ — долгий /ɔːl/; good /ɡʊd/ — краткое /ʊ/ (как в book); bad /bæd/ — широкое /æ/; new /njuː/ (BrE), /nuː/ (AmE); old /əʊld/ — дифтонг /əʊ/; hot /hɒt/; cold /kəʊld/; nice /naɪs/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: прилагательные",
          questions: [
            {
              prompt: "Как сказать «большой дом»?",
              options: ["a big house", "a house big", "a bigs house", "big a house"],
              correct: 0,
            },
            {
              prompt: "Вставь артикль a или an: ___ old house",
              options: ["a", "an", "—", "some"],
              correct: 1,
              explain: "an — перед гласным звуком: an old house /ən ˈəʊld haʊs/.",
            },
            {
              prompt: "Как сказать «два больших стола»?",
              options: ["two big tables", "two bigs table", "two bigs tables", "two big table"],
              correct: 0,
              explain: "Прилагательное не меняется: big; -s добавляется к существительному: tables.",
            },
            {
              prompt: "Что значит bad?",
              options: ["хороший", "плохой", "новый", "горячий"],
              correct: 1,
            },
            {
              prompt: "Как сказать «холодная вода»?",
              options: ["cold water", "a cold water", "water cold", "colds water"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы с прилагательными",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на артикль a/an: a big house, a small cat, a good book, a bad day, a new phone, an old house, a hot day, cold water, a nice day.",
          audio: ["a big house", "a small cat", "a good book", "a bad day", "a new phone", "an old house", "a hot day", "cold water", "a nice day"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь a или an",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски артиклем a или an:\n1. ___ big house\n2. ___ small cat\n3. ___ good book\n4. ___ old house\n5. ___ new car\n6. ___ orange bag\n7. ___ old man\n8. ___ bad day",
          answer: "1. a big house\n2. a small cat\n3. a good book\n4. an old house\n5. a new car\n6. an orange bag\n7. an old man\n8. a bad day",
        },
        {
          id: "check-1",
          title: "Переведи словосочетания",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи на английский и проверь себя по ответу.\n1. большой дом\n2. маленькая кошка\n3. хорошая книга\n4. плохой день\n5. новый телефон\n6. старый дом\n7. холодная вода\n8. жаркий день",
          answer: "1. a big house\n2. a small cat\n3. a good book\n4. a bad day\n5. a new phone\n6. an old house\n7. cold water\n8. a hot day",
        },
        {
          id: "speak-1",
          title: "Опиши предметы вокруг",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: a big house, a small cat, a good book, a bad day, a new phone, an old house, cold water, a hot day. Затем назови три предмета вокруг себя и опиши каждый двумя словами: a table — big, brown; a book — good, new; a phone — small, black.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 6 прилагательных из таблицы (big, small, good, bad, new, old) и составь с каждым словосочетание с a/an (a big house, an old book…). Через 3 дня опиши 5 предметов вокруг: It's a big table. It's brown. И повтори правило: прилагательное перед существительным и не меняется во множественном числе (two big tables).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-04",
      title: "Противоположные слова",
      summary:
        "Big — small, good — bad, hot — cold, new — old, happy — sad и ещё пары: long — short, fast — slow, young — old, black — white, light — dark. Разница old — new (вещи) и old — young (люди).",
      blocks: [
        {
          type: "paragraph",
          text: "Противоположные слова (антонимы) удобно учить парами — так они быстрее запоминаются и сразу дают тебе двойной запас слов. Пять главных пар: big — small (большой — маленький), good — bad (хороший — плохой), hot — cold (горячий — холодный), new — old (новый — старый), happy — sad (счастливый, весёлый — грустный).",
        },
        {
          type: "table",
          headers: ["Пара", "Перевод", "Примеры"],
          rows: [
            { cells: ["big — small", "большой — маленький", "a big house — a small house"], audio: ["big", "small"] },
            { cells: ["good — bad", "хороший — плохой", "a good day — a bad day"], audio: ["good", "bad"] },
            { cells: ["hot — cold", "горячий, жаркий — холодный", "hot tea — cold water"], audio: ["hot", "cold"] },
            { cells: ["new — old", "новый — старый", "a new phone — an old phone"], audio: ["new", "old"] },
            { cells: ["happy — sad", "счастливый, весёлый — грустный", "She is happy. — He is sad."], audio: ["happy", "sad"] },
          ],
        },
        {
          type: "paragraph",
          text: "Ещё несколько полезных пар:",
        },
        {
          type: "list",
          items: [
            "long — short /lɒŋ — ʃɔːt/ — длинный — короткий: a long table — a short text.",
            "fast — slow /fɑːst — sləʊ/ — быстрый — медленный: a fast car — a slow bus.",
            "young — old /jʌŋ — əʊld/ — молодой — старый (о людях): a young man — an old man.",
            "black — white /blæk — waɪt/ — чёрный — белый: a black cat — a white cat.",
            "light — dark /laɪt — dɑːk/ — светлый — тёмный: a light room — a dark room.",
          ],
        },
        {
          type: "note",
          text: "Old — new или old — young? О вещах говорят new — old: a new phone — an old phone («новый — старый телефон»). О людях — young — old: a young man — an old man («молодой — старый человек»). Не говори «a new man» в значении «молодой человек» — это значит «новый человек» (например, новый сотрудник).",
        },
        {
          type: "note",
          text: "Happy — «счастливый, довольный, весёлый»: I'm happy. — «Я счастлив(а).» She is happy. — «Она счастлива.» Sad /sæd/ — «грустный»: He is sad. — «Он грустный.» Не забудь глагол is: She is happy. (не «She happy»).",
        },
        {
          type: "note",
          text: "Hot — «горячий» (hot tea — горячий чай) и «жаркий» (a hot day — жаркий день; It's hot. — «Жарко.»). Cold — «холодный» (cold water) и «холодно» (It's cold. — «Холодно.»). Русскому «мне холодно / мне жарко» соответствуют I'm cold. / I'm hot. (дословно «я холодный / я горячий»).",
        },
        {
          type: "note",
          text: "Произношение: happy /ˈhæpi/ — ударение на первый слог; sad /sæd/; long /lɒŋ/ — носовое /ŋ/ в конце; short /ʃɔːt/ — sh = /ʃ/; fast /fɑːst/ (BrE); slow /sləʊ/; young /jʌŋ/ — /ʌ/ и /ŋ/; hot /hɒt/; cold /kəʊld/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: противоположности",
          questions: [
            {
              prompt: "Что противоположно слову big?",
              options: ["small", "good", "old", "sad"],
              correct: 0,
            },
            {
              prompt: "Что противоположно слову cold?",
              options: ["hot", "new", "big", "bad"],
              correct: 0,
            },
            {
              prompt: "Что противоположно слову old, если речь о телефоне?",
              options: ["young", "new", "small", "bad"],
              correct: 1,
              explain: "Для вещей old — new (новый); для людей old — young (молодой).",
            },
            {
              prompt: "Что значит sad?",
              options: ["счастливый", "грустный", "злой", "голодный"],
              correct: 1,
            },
            {
              prompt: "Какая пара — противоположные слова?",
              options: ["good — bad", "good — big", "bad — hot", "big — new"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори пары противоположностей",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: big — small, good — bad, hot — cold, new — old, happy — sad, long — short, fast — slow, young — old. Следи за звуками: happy /ˈhæpi/, sad /sæd/, young /jʌŋ/, short /ʃɔːt/.",
          audio: ["big", "small", "good", "bad", "hot", "cold", "new", "old", "happy", "sad", "long", "short", "fast", "slow", "young"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Допиши противоположное слово",
          kind: "write",
          duration: "~3 мин",
          body: "Допиши антоним к каждому слову:\n1. big — ___\n2. good — ___\n3. hot — ___\n4. new — ___\n5. happy — ___\n6. long — ___\n7. fast — ___\n8. young — ___",
          answer: "1. big — small\n2. good — bad\n3. hot — cold\n4. new — old\n5. happy — sad\n6. long — short\n7. fast — slow\n8. young — old",
        },
        {
          id: "check-1",
          title: "Выбери противоположное слово",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери антоним и проверь себя по ответу.\n1. big: (a) small  (b) bad  (c) cold\n2. cold: (a) hot  (b) new  (c) sad\n3. old (о вещи): (a) new  (b) big  (c) good\n4. happy: (a) sad  (b) bad  (c) small\n5. fast: (a) slow  (b) short  (c) cold\n6. long: (a) short  (b) small  (c) new",
          answer: "1. a — small\n2. a — hot\n3. a — new\n4. a — sad\n5. a — slow\n6. a — short",
        },
        {
          id: "speak-1",
          title: "Проговори пары и составь предложения",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: big — small, good — bad, hot — cold, new — old, happy — sad, long — short, fast — slow, young — old. Затем составь по одному предложению с тремя парами, например: The house is big. The cat is small. / A good day. A bad day. / I'm happy. I'm sad.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 5 главных пар (big — small, good — bad, hot — cold, new — old, happy — sad) и проверь себя. Через 3 дня назови ещё 4 пары (long — short, fast — slow, young — old, light — dark) и повтори правило: old — new для вещей, old — young для людей.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-05",
      title: "Описываю человека или предмет",
      summary:
        "It's big. It's red. It's a big red bag. She is happy. He is tall. — как описать предмет или человека одним-двумя словами, порядок «размер → цвет → предмет», it / she / he.",
      blocks: [
        {
          type: "paragraph",
          text: "Описывать просто: используй It's + прилагательное или цвет для предмета (It's big. It's red.) и She is / He is + прилагательное для человека (She is happy. He is tall.). Можно соединить размер и цвет: It's a big red bag. — «Это большая красная сумка.» Порядок слов: размер → цвет → предмет.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Кто / что"],
          rows: [
            { cells: ["It's big.", "Он большой.", "о предмете: It's = It is"], audio: ["It's big."] },
            { cells: ["It's red.", "Он красный.", "о цвете предмета"], audio: ["It's red."] },
            { cells: ["It's a big red bag.", "Это большая красная сумка.", "размер → цвет → предмет"], audio: ["It's a big red bag."] },
            { cells: ["It's a small white cat.", "Это маленькая белая кошка.", "о животном или предмете — it"], audio: ["It's a small white cat."] },
            { cells: ["She is happy.", "Она счастлива.", "о девочке или женщине: She is / She's"], audio: ["She is happy."] },
            { cells: ["He is sad.", "Он грустный.", "о мальчике или мужчине: He is / He's"], audio: ["He is sad."] },
            { cells: ["She is tall.", "Она высокая.", "tall — о росте человека"], audio: ["She is tall."] },
            { cells: ["He is young.", "Он молодой.", "young — о возрасте"], audio: ["He is young."] },
          ],
        },
        {
          type: "note",
          text: "Порядок прилагательных: размер → цвет → существительное: a big red ball, a small black cat, a long white table, a big brown box. Не говори «a red big bag» — по-английски размер всегда идёт перед цветом.",
        },
        {
          type: "note",
          text: "It / she / he. О предметах и животных говорят it: It's big. It's a cat. О людях — he (мальчик, мужчина) или she (девочка, женщина): She is happy. He is tall. Не забудь is: She is happy. (не «She happy»), He is sad. (не «He sad»). It's = It is, She's = She is, He's = He is.",
        },
        {
          type: "note",
          text: "Tall — «высокий» только о людях (и о зданиях): She is tall. He is tall. О длине предмета говорят long: a long table («длинный стол»), а о маленьком росте — short: He is short. («Он невысокий.»).",
        },
        {
          type: "note",
          text: "Без артикля a перед прилагательным, если нет существительного: She is happy. (не «She is a happy»). It's big. (не «It's a big»). А с существительным — нужен a/an: It's a big bag. / It's an old bag.",
        },
        {
          type: "quiz",
          title: "Проверь себя: описание",
          questions: [
            {
              prompt: "Как правильно описать большую красную сумку?",
              options: ["a big red bag", "a red big bag", "a bag big red", "a bigs red bag"],
              correct: 0,
            },
            {
              prompt: "Как сказать «Она счастлива»?",
              options: ["She is happy.", "She happy.", "She is a happy.", "Her is happy."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Он высокий»?",
              options: ["He is tall.", "He is long.", "He is high.", "He tall."],
              correct: 0,
              explain: "О росте человека говорят tall; long — о длине предмета.",
            },
            {
              prompt: "Как сказать «Он красный» (о столе)?",
              options: ["It's red.", "He's red.", "She's red.", "It red."],
              correct: 0,
            },
            {
              prompt: "Вставь артикль a или an: It's ___ small white cat.",
              options: ["a", "an", "—", "some"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори описания",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за порядком слов: a big red bag, a small white cat — размер перед цветом; She is happy. / He is tall. — не забывай is.",
          audio: ["It's big.", "It's red.", "It's a big red bag.", "She is happy.", "He is sad.", "She is tall.", "He is young.", "It's a small white cat."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Опиши предметы по-английски",
          kind: "write",
          duration: "~4 мин",
          body: "Опиши предметы по-английски (It's… / It's a…):\n1. стол большой и коричневый\n2. сумка маленькая и чёрная\n3. книга новая и хорошая\n4. кошка маленькая и белая\n5. телефон новый и чёрный",
          answer: "1. It's big. It's brown. / It's a big brown table.\n2. It's small. It's black. / It's a small black bag.\n3. It's new. It's good. / It's a good new book.\n4. It's small. It's white. / It's a small white cat.\n5. It's new. It's black. / It's a new black phone.",
        },
        {
          id: "check-1",
          title: "Составь предложение правильно",
          kind: "check",
          duration: "~3 мин",
          body: "Расставь слова в правильном порядке и запиши предложения:\n1. a / red / big / bag\n2. white / small / cat / a\n3. She / happy / is\n4. is / He / young\n5. It / big / is",
          answer: "1. a big red bag\n2. a small white cat\n3. She is happy. / She's happy.\n4. He is young. / He's young.\n5. It is big. / It's big.",
        },
        {
          id: "speak-1",
          title: "Опиши предметы и людей",
          kind: "speak",
          duration: "~3 мин",
          body: "Опиши вслух 3 предмета вокруг и 2 человек (друга или родных), по два признака на каждого. Образцы: It's a black phone. It's small and new. She is Anna. She is happy. He is Tom. He is tall and young. Повтори 2 раза.",
        },
        {
          id: "teacher-1",
          title: "Опиши преподавателю предметы и людей",
          kind: "teacher",
          duration: "~3 мин",
          body: "Опиши преподавателю 3 предмета рядом (It's a… It's… and…) и двух человек (She is… / He is…). Попроси поправить порядок слов (размер → цвет → предмет) и не забывать is: She is happy, It's big.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день опиши вслух 5 предметов вокруг двумя словами каждый (It's big. It's brown.) и двух человек (She is happy. He is tall.). Через 3 дня составь 4 фразы вида a + размер + цвет + предмет (a big red bag, a small white cat, a long black table, a new brown phone) и проверь порядок слов.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-06",
      title: "Что мне нравится: I like red.",
      summary:
        "I like red. / I like big dogs. / I like this colour. / I don't like orange. / Do you like red? — Yes, I do. / No, I don't. / She likes pink. — like + цвет или предмет, like/love и артикли.",
      blocks: [
        {
          type: "paragraph",
          text: "Сказать о предпочтении просто: I like + цвет или предмет. I like red. — «Мне нравится красный.» I like big dogs. — «Мне нравятся большие собаки.» I like this colour. — «Мне нравится этот цвет.» Отрицание: I don't like orange. — «Мне не нравится оранжевый.» Вопрос: Do you like red? — «Тебе нравится красный?»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["I like red.", "Мне нравится красный.", "о цвете — без артикля"], audio: ["I like red."] },
            { cells: ["I like big dogs.", "Мне нравятся большие собаки.", "о собаках вообще — множественное число"], audio: ["I like big dogs."] },
            { cells: ["I like this colour.", "Мне нравится этот цвет.", "this /ðɪs/ — этот"], audio: ["I like this colour."] },
            { cells: ["I love blue!", "Я обожаю синий!", "love сильнее, чем like"], audio: ["I love blue!"] },
            { cells: ["I don't like orange.", "Мне не нравится оранжевый.", "отрицание: don't like"], audio: ["I don't like orange."] },
            { cells: ["Do you like red?", "Тебе нравится красный?", "вопрос"], audio: ["Do you like red?"] },
            { cells: ["Yes, I do. / No, I don't.", "Да. / Нет.", "краткий ответ"], audio: ["Yes, I do.", "No, I don't."] },
            { cells: ["She likes pink. / He likes blue.", "Ей нравится розовый. / Ему нравится синий.", "для he / she: likes с -s"], audio: ["She likes pink.", "He likes blue."] },
          ],
        },
        {
          type: "note",
          text: "Like или love? Like — «нравится»: I like tea. Love — «очень нравится, обожаю»: I love blue! — «Я обожаю синий!» Оба глагола работают одинаково: I like / I love, но с he / she добавляется -s: She likes pink. He loves dogs.",
        },
        {
          type: "note",
          text: "С цветами — без артикля: I like red. (не «I like a red» и не «I like the red»). О предметах во множественном числе (о собаках, кошках, книгах вообще): I like big dogs. / I like cats. (не «I like a big dogs»). А если предмет один конкретный — с артиклем или this: I like this colour. — «Мне нравится этот цвет.»",
        },
        {
          type: "note",
          text: "Вопрос и краткий ответ: Do you like red? — Yes, I do. / No, I don't. (не «Yes, I like»). Do you like…? спрашивают о предпочтениях вообще («Ты любишь…?»). Не путай с Would you like…? — «Хочешь…?» (вежливое предложение): Would you like some tea? — Yes, please. / No, thanks.",
        },
        {
          type: "note",
          text: "Произношение: like /laɪk/ — дифтонг /aɪ/; likes /laɪks/; love /lʌv/ — звонкий /v/ в конце; colour /ˈkʌlə/; favourite /ˈfeɪvərɪt/; this /ðɪs/ — звонкий /ð/, язык между зубами; don't /dəʊnt/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: I like…",
          questions: [
            {
              prompt: "Как сказать «Мне нравится красный»?",
              options: ["I like red.", "I like a red.", "I like the red.", "I like reds."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Мне нравятся большие собаки»?",
              options: ["I like big dogs.", "I like big dog.", "I likes big dogs.", "I like a big dogs."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Ей нравится розовый»?",
              options: ["She likes pink.", "She like pink.", "She likes a pink.", "She is likes pink."],
              correct: 0,
            },
            {
              prompt: "Как спросить «Тебе нравится синий?»",
              options: ["Do you like blue?", "You like blue?", "Are you like blue?", "Does you like blue?"],
              correct: 0,
            },
            {
              prompt: "Что ответить на Do you like red? (нет)",
              options: ["No, I don't.", "No, I'm not.", "No, I haven't.", "No, I like."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы «Мне нравится…»",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание: I like red. (без артикля), I like big dogs. (множественное число), She likes pink. (likes с -s).",
          audio: ["I like red.", "I like big dogs.", "I like this colour.", "I love blue!", "I don't like orange.", "Do you like red?", "Yes, I do.", "No, I don't.", "She likes pink."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Переведи на английский",
          kind: "write",
          duration: "~4 мин",
          body: "Переведи фразы на английский:\n1. Мне нравится красный.\n2. Мне нравятся большие собаки.\n3. Мне не нравится оранжевый.\n4. Мне нравится этот цвет.\n5. Тебе нравится синий? — Да.\n6. Ей нравится розовый.",
          answer: "1. I like red.\n2. I like big dogs.\n3. I don't like orange.\n4. I like this colour.\n5. Do you like blue? — Yes, I do.\n6. She likes pink.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Мне нравится синий. (I like blue. / I like a blue. / I like the blue.)\n2. Мне нравятся кошки. (I like cats. / I like cat. / I likes cats.)\n3. Ей нравится красный. (She likes red. / She like red. / She likes a red.)\n4. Тебе нравится зелёный? (Do you like green? / You like green? / Are you like green?)\n5. — Do you like coffee? — Нет. (No, I don't. / No, I haven't. / No, I'm not.)",
          answer: "1. I like blue.\n2. I like cats.\n3. She likes red.\n4. Do you like green?\n5. No, I don't.",
        },
        {
          id: "speak-1",
          title: "Расскажи о любимых цветах",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: I like red. I love blue! I don't like orange. My favourite colour is blue. Do you like green? — Yes, I do. Затем составь 4 своих предложения о цветах (I like… / I don't like… / I love… / My favourite colour is…).",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 4 предложения о своих любимых и нелюбимых цветах с like / love / don't like и прочитай их вслух. Через 3 дня задай 5 вопросов Do you like…? о цветах и вещах (Do you like red? Do you like big dogs? Do you like tea?) и кратко ответь: Yes, I do. / No, I don't. Повтори: She likes pink. (likes с -s).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "colours-descriptions-07",
      title: "Светлый и тёмный: light blue, dark green",
      summary:
        "Light — светлый, dark — тёмный: light blue, dark blue, light green, dark green, light brown, dark brown, light grey, dark grey, dark red. Порядок слов «оттенок + цвет» и отличие от blue light («голубой свет»).",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы назвать оттенок, перед цветом ставят слово light /laɪt/ («светлый») или dark /dɑːk/ («тёмный»): light blue — «светло-голубой», dark blue — «тёмно-синий», light green — «светло-зелёный», dark green — «тёмно-зелёный». На письме эти сочетания пишутся раздельно, без дефиса, в отличие от русского «светло-голубой».",
        },
        {
          type: "table",
          headers: ["Цвет", "Светлый оттенок", "Тёмный оттенок"],
          rows: [
            { cells: ["blue — синий, голубой", "light blue — светло-голубой", "dark blue — тёмно-синий"], audio: ["light blue", "dark blue"] },
            { cells: ["green — зелёный", "light green — светло-зелёный", "dark green — тёмно-зелёный"], audio: ["light green", "dark green"] },
            { cells: ["brown — коричневый", "light brown — светло-коричневый", "dark brown — тёмно-коричневый"], audio: ["light brown", "dark brown"] },
            { cells: ["grey — серый", "light grey — светло-серый", "dark grey — тёмно-серый"], audio: ["light grey", "dark grey"] },
            { cells: ["red — красный", "light red — бледно-красный", "dark red — тёмно-красный"], audio: ["light red", "dark red"] },
            { cells: ["pink — розовый", "light pink — бледно-розовый", "dark pink — ярко-розовый"], audio: ["light pink", "dark pink"] },
          ],
        },
        {
          type: "paragraph",
          text: "Примеры: a light blue bag — «светло-голубая сумка»; a dark blue car — «тёмно-синяя машина»; a light green apple — «светло-зелёное яблоко»; a dark brown table — «тёмно-коричневый стол»; light grey eyes — «светло-серые глаза»; a dark red bag — «тёмно-красная сумка».",
        },
        {
          type: "note",
          text: "Порядок слов: light / dark всегда стоит ПЕРЕД цветом: light blue, dark green. Если поменять их местами, получится другое значение: blue light — это «голубой свет» (о свете), а не цвет предмета. Сравни: a dark blue car — «тёмно-синяя машина» и a blue light — «голубой свет».",
        },
        {
          type: "note",
          text: "Light — не только «светлый»: оно также значит «свет» (light and dark — «свет и тьма») и «лёгкий» (a light bag — «лёгкая сумка»). Dark — «тёмный»: a dark room — «тёмная комната», dark blue — «тёмно-синий». Понимать эти значения полезно, но в описании цвета light и dark — просто «светлый» и «тёмный».",
        },
        {
          type: "note",
          text: "Артикль и цвет: если называем только цвет — без артикля: It's light blue. — «Он светло-голубой.» Если называем предмет — артикль перед прилагательным: It's a light blue bag. — «Это светло-голубая сумка.» (a относится к bag). Сравни: It's dark green. / It's a dark green car.",
        },
        {
          type: "note",
          text: "Произношение: light /laɪt/ — дифтонг /aɪ/; dark /dɑːk/ (BrE) — долгий /ɑː/, буква r не произносится; light blue /ˌlaɪt ˈbluː/; dark green /ˌdɑːk ˈɡriːn/; brown /braʊn/; grey /ɡreɪ/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: оттенки",
          questions: [
            {
              prompt: "Как по-английски «светло-голубой»?",
              options: ["light blue", "blue light", "dark blue", "light green"],
              correct: 0,
              explain: "light blue — светло-голубой; blue light — «голубой свет».",
            },
            {
              prompt: "Что значит dark green?",
              options: ["светло-зелёный", "тёмно-зелёный", "зелёный свет", "ярко-зелёный"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «тёмно-синяя машина»?",
              options: ["a dark blue car", "a blue dark car", "a dark car blue", "a dark blue's car"],
              correct: 0,
            },
            {
              prompt: "Что значит light в слове light brown?",
              options: ["лёгкий", "светлый", "тёмный", "яркий"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Оно светло-серое»?",
              options: ["It's light grey.", "It's grey light.", "It's a light grey.", "It light grey."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори оттенки",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй оттенки: light blue, dark blue, light green, dark green, light brown, dark brown, light grey, dark grey, dark red. Следи за порядком слов: сначала light или dark, потом цвет.",
          audio: ["light blue", "dark blue", "light green", "dark green", "light brown", "dark brown", "light grey", "dark grey", "dark red", "light pink"],
          repeat: "Повтори каждый оттенок 2 раза.",
        },
        {
          id: "write-1",
          title: "Переведи оттенки на английский",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши оттенки по-английски:\n1. светло-голубой\n2. тёмно-синий\n3. тёмно-зелёный\n4. светло-коричневый\n5. тёмно-серый\n6. тёмно-красный",
          answer: "1. light blue\n2. dark blue\n3. dark green\n4. light brown\n5. dark grey\n6. dark red",
        },
        {
          id: "check-1",
          title: "Выбери правильный порядок слов",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. «светло-голубая сумка»: (a) a light blue bag  (b) a blue light bag  (c) a bag light blue)\n2. «тёмно-зелёная машина»: (a) a dark green car  (b) a green dark car  (c) a car dark green)\n3. «тёмно-синие глаза»: (a) dark blue eyes  (b) blue dark eyes  (c) eyes dark blue)\n4. «светло-серый стол»: (a) a light grey table  (b) a grey light table  (c) a table grey light)\n5. «Он тёмно-синий» (о цвете): (a) It's dark blue.  (b) It's blue dark.  (c) It's a dark blue.)",
          answer: "1. a — a light blue bag\n2. a — a dark green car\n3. a — dark blue eyes\n4. a — a light grey table\n5. a — It's dark blue.",
        },
        {
          id: "speak-1",
          title: "Опиши цвета с оттенками",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: light blue, dark blue, light green, dark green, light brown, dark brown, light grey, dark grey. Затем опиши три предмета вокруг с оттенками: The bag is dark blue. The table is light brown. My phone is black. Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 6 оттенков (light blue, dark blue, light green, dark green, light brown, dark brown) и проверь себя. Через 3 дня опиши 5 предметов вокруг, используя цвета и оттенки (It's light blue. It's a dark green bag.), и повтори: light blue — «светло-голубой», blue light — «голубой свет».",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },
  ],
};
