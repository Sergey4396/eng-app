// Урок уровня A0 к теме «Артикли и множественное число» (slug: "nouns", 8 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const NOUNS_LESSON: A0Lesson = {
  slug: "nouns",
  title: "Урок: артикли и множественное число",
  subtitle:
    "Полный курс по теме «Артикли и множественное число»: неопределённый артикль a перед согласным звуком, an перед гласным, отсутствие артикля с именами и городами, множественное число с -s и -es, особые формы (men, women, children, people…), притяжательные местоимения my, your, his, her, our, their и счёт «один — много». Теория с таблицами и озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "nouns-01",
      title: "Артикль a перед согласным звуком",
      summary:
        "Неопределённый артикль a: a book, a cat, a student, a table. Когда он нужен (один предмет, профессия), почему его не ставят с множественным числом и неисчисляемыми словами и как он произносится.",
      blocks: [
        {
          type: "paragraph",
          text: "В русском языке артиклей нет: мы говорим просто «книга», «стол», «студент». В английском перед исчисляемым существительным в единственном числе почти всегда нужен артикль. Неопределённый артикль a /ə/ ставится перед словом, которое начинается с согласного звука: a book, a cat, a student, a table.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "С артиклем", "Звук в начале"],
          rows: [
            { cells: ["book", "книга", "a book", "/b/ — согласный"], audio: ["a book"] },
            { cells: ["cat", "кошка", "a cat", "/k/ — согласный"], audio: ["a cat"] },
            { cells: ["student", "студент", "a student", "/s/ — согласный"], audio: ["a student"] },
            { cells: ["table", "стол", "a table", "/t/ — согласный"], audio: ["a table"] },
            { cells: ["pen", "ручка", "a pen", "/p/ — согласный"], audio: ["a pen"] },
            { cells: ["house", "дом", "a house", "/h/ — согласный"], audio: ["a house"] },
            { cells: ["window", "окно", "a window", "/w/ — согласный"], audio: ["a window"] },
            { cells: ["car", "машина", "a car", "/k/ — согласный"], audio: ["a car"] },
            { cells: ["teacher", "учитель", "a teacher", "/t/ — согласный"], audio: ["a teacher"] },
            { cells: ["doctor", "врач", "a doctor", "/d/ — согласный"], audio: ["a doctor"] },
          ],
        },
        {
          type: "note",
          text: "Что значит a? Артикль a (перед гласным звуком — an, раздел 2) означает «один, какой-то, какой-нибудь»: a book — «книга (одна, какая-то)». Отдельным словом он не переводится, но показывает, что речь об одном предмете или человеке. Сравни: This is a book. — «Это книга.» I'm a student. — «Я студент (один из студентов).»",
        },
        {
          type: "note",
          text: "Когда нужен a: 1) называем один предмет: It's a pen. This is a table. 2) говорим, кто человек по профессии или роли: She is a teacher. I'm a student. He is a doctor. 3) после have got: I have got a cat. — «У меня есть кошка.»",
        },
        {
          type: "note",
          text: "Когда a НЕ нужен: 1) с множественным числом: books, cats (нельзя «a books»); 2) с неисчисляемыми: water, milk, bread (нельзя «a water»); 3) с именами и городами: Anna, Tom, Moscow (раздел 3). С неисчисляемыми словами и во множественном числе артикля a нет; если нужно сказать «немного» или «несколько», используют some: some water, some books.",
        },
        {
          type: "note",
          text: "Звук, а не буква. Артикль a выбирают по первому ЗВУКУ слова: a house /haʊs/ (h звучит), a window /ˈwɪndəʊ/ (w — согласный звук), a student /ˈstjuːdnt/. А если слово начинается с гласного звука, нужен an: an apple, an egg (раздел 2).",
        },
        {
          type: "note",
          text: "Произношение: a /ə/ — очень короткое, безударное «э» (не «эй»!); a book — /ə ˈbʊk/. В беглой речи a сливается со словом: a cat /əˈkæt/, a table /əˈteɪbl/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: артикль a",
          questions: [
            {
              prompt: "Как сказать «книга» (одна, какая-то) с артиклем?",
              options: ["a book", "an book", "a books", "book"],
              correct: 0,
            },
            {
              prompt: "Что показывает артикль a в словосочетании a cat?",
              options: ["один, какой-то", "и", "глагол", "вопрос"],
              correct: 0,
            },
            {
              prompt: "Вставь артикль: I'm ___ student.",
              options: ["a", "an", "—", "some"],
              correct: 0,
            },
            {
              prompt: "Вставь артикль: It's ___ table.",
              options: ["an table", "a table", "table", "some table"],
              correct: 1,
            },
            {
              prompt: "В каком варианте есть ошибка?",
              options: ["a books", "a cat", "a table", "a pen"],
              correct: 0,
              explain: "С множественным числом артикль a не ставят: books, cats (не «a books»).",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова с артиклем a",
          kind: "listen",
          duration: "~2 мин",
          body: "Нажимай 🔊 и повторяй словосочетания 3 раза: a book, a cat, a student, a table, a pen, a house, a window, a car, a teacher, a doctor. Следи, чтобы a звучало коротко: /ə/.",
          audio: ["a book", "a cat", "a student", "a table", "a pen", "a house", "a window", "a car", "a teacher", "a doctor"],
          repeat: "Повтори каждое словосочетание 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь артикль a, где нужно",
          kind: "write",
          duration: "~3 мин",
          body: "Вставь a, где это нужно; если артикль не нужен, поставь «—»:\n1. ___ book\n2. ___ cat\n3. ___ student\n4. ___ table\n5. ___ books\n6. ___ water\n7. ___ pen\n8. ___ house",
          answer: "1. a book\n2. a cat\n3. a student\n4. a table\n5. — books (множественное число)\n6. — water (неисчисляемое)\n7. a pen\n8. a house",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. It's ___ book. (a / an / —)\n2. She is ___ teacher. (a / an / —)\n3. It's ___ table. (a / an / —)\n4. I'm ___ student. (a / an / —)\n5. It's ___ cat. (a / an / —)\n6. I have got ___ dog. (a / an / —)",
          answer: "1. a — It's a book.\n2. a — She is a teacher.\n3. a — It's a table.\n4. a — I'm a student.\n5. a — It's a cat.\n6. a — I have got a dog.",
        },
        {
          id: "speak-1",
          title: "Назови слова с артиклем a",
          kind: "speak",
          duration: "~2 мин",
          body: "Проговори вслух 3 раза: a book, a cat, a student, a table, a pen, a house, a window, a car, a teacher, a doctor. Потом назови 5 предметов вокруг себя с артиклем a: a table, a chair, a book, a phone….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 6 слов с артиклем a (a book, a cat, a student, a table, a pen, a house) и проверь себя. Через 3 дня составь 5 предложений с a (It's a…, I'm a…, I have got a…) и повтори: a — только с единственным числом; с множественным и неисчисляемыми — без a (books, water).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-02",
      title: "Артикль an перед гласным звуком",
      summary:
        "An apple, an orange, an egg, an arm, an aunt, an uncle, an engineer, an old book: когда нужен an, почему yellow — это a yellow bag, и произношение an /ən/.",
      blocks: [
        {
          type: "paragraph",
          text: "Если слово начинается с гласного звука, вместо a ставят an /ən/: an apple /ən ˈæpl/, an orange, an egg, an arm. Правило простое: согласный звук в начале → a, гласный звук в начале → an.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "С артиклем", "Звук в начале"],
          rows: [
            { cells: ["apple", "яблоко", "an apple", "/æ/ — гласный"], audio: ["an apple"] },
            { cells: ["orange", "апельсин", "an orange", "/ɒ/ — гласный"], audio: ["an orange"] },
            { cells: ["egg", "яйцо", "an egg", "/e/ — гласный"], audio: ["an egg"] },
            { cells: ["arm", "рука (от плеча до кисти)", "an arm", "/ɑː/ — гласный"], audio: ["an arm"] },
            { cells: ["aunt", "тётя", "an aunt", "/ɑː/ — гласный"], audio: ["an aunt"] },
            { cells: ["uncle", "дядя", "an uncle", "/ʌ/ — гласный"], audio: ["an uncle"] },
            { cells: ["engineer", "инженер", "an engineer", "/e/ — гласный"], audio: ["an engineer"] },
            { cells: ["old book", "старая книга", "an old book", "/əʊ/ — гласный"], audio: ["an old book"] },
          ],
        },
        {
          type: "note",
          text: "An ставится перед гласным ЗВУКОМ, а не буквой. An apple, an egg, an orange, an arm, an aunt, an uncle, an engineer. И перед прилагательным, которое начинается с гласного звука: an old book, an old house, an orange bag (смотрим на первое слово после артикля).",
        },
        {
          type: "note",
          text: "Сравни: an apple — но a yellow apple. Слово yellow начинается со звука /j/ («й») — это согласный звук, поэтому a yellow bag, a yellow car (не «an yellow»). Главное — слушай первый звук слова, а не смотри на букву.",
        },
        {
          type: "note",
          text: "An и a — это один и тот же артикль в двух формах: a book — an apple. Выбирай форму по первому звуку следующего слова: a book, a cat, a table, a teacher — но an apple, an egg, an old house, an engineer.",
        },
        {
          type: "note",
          text: "Произношение: an /ən/ — короткое, безударное (не «эн» с ударением); an apple /ən ˈæpl/, an egg /ən eɡ/, an orange /ən ˈɒrɪndʒ/. В беглой речи an сливается со словом: an apple звучит как «энапл».",
        },
        {
          type: "quiz",
          title: "Проверь себя: артикль an",
          questions: [
            {
              prompt: "Выбери правильный вариант с артиклем:",
              options: ["a apple", "an apple", "apple", "an apples"],
              correct: 1,
            },
            {
              prompt: "Как сказать «яйцо» (одно, какое-то)?",
              options: ["a egg", "an egg", "egg", "an eggs"],
              correct: 1,
            },
            {
              prompt: "Как сказать «старый дом» (один, какой-то)?",
              options: ["a old house", "an old house", "old house", "old houses"],
              correct: 1,
              explain: "old начинается с гласного звука /əʊ/ → an old house.",
            },
            {
              prompt: "Какой артикль нужен: ___ yellow bag?",
              options: ["a", "an", "—", "some"],
              correct: 0,
              explain: "yellow начинается с согласного звука /j/ («й»), поэтому a yellow bag.",
            },
            {
              prompt: "Как сказать «инженер» (один, какой-то)?",
              options: ["a engineer", "an engineer", "engineer", "engineers"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова с артиклем an",
          kind: "listen",
          duration: "~2 мин",
          body: "Нажимай 🔊 и повторяй словосочетания 3 раза: an apple, an orange, an egg, an arm, an aunt, an uncle, an engineer, an old book. Следи, чтобы an звучало коротко: /ən/.",
          audio: ["an apple", "an orange", "an egg", "an arm", "an aunt", "an uncle", "an engineer", "an old book"],
          repeat: "Повтори каждое словосочетание 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь a или an",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски артиклем a или an:\n1. ___ apple\n2. ___ egg\n3. ___ orange\n4. ___ book\n5. ___ table\n6. ___ old house\n7. ___ aunt\n8. ___ uncle\n9. ___ teacher\n10. ___ engineer",
          answer: "1. an apple\n2. an egg\n3. an orange\n4. a book\n5. a table\n6. an old house\n7. an aunt\n8. an uncle\n9. a teacher\n10. an engineer",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный артикль и проверь себя по ответу.\n1. It's ___ apple. (a / an)\n2. It's ___ egg. (a / an)\n3. She is ___ teacher. (a / an)\n4. It's ___ old book. (a / an)\n5. It's ___ orange. (a / an)\n6. It's ___ yellow bag. (a / an)\n7. He is ___ engineer. (a / an)",
          answer: "1. an — It's an apple.\n2. an — It's an egg.\n3. a — She is a teacher.\n4. an — It's an old book.\n5. an — It's an orange.\n6. a — It's a yellow bag. (yellow начинается с /j/)\n7. an — He is an engineer.",
        },
        {
          id: "speak-1",
          title: "Назови слова с правильным артиклем",
          kind: "speak",
          duration: "~2 мин",
          body: "Проговори вслух 3 раза: an apple, an egg, an orange, an arm, an uncle, an aunt, an engineer, an old book, a yellow bag, a book. Потом назови 3 предмета вокруг с a или an: an orange, an apple, a table….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 6 слов с an (an apple, an egg, an orange, an arm, an aunt, an uncle) и проверь себя. Через 3 дня составь 5 словосочетаний с a или an (an old house, a yellow bag, an engineer, a teacher, an orange) и повтори правило: гласный звук → an, согласный звук → a.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-03",
      title: "Без артикля: имена, города, страны",
      summary:
        "Anna, Tom, Moscow, London, Russia — без a/an. Сравнение: He is Tom. (имя) и He is a student. (профессия). Почему с именами и городами не ставят a/an и когда всё же нужен артикль.",
      blocks: [
        {
          type: "paragraph",
          text: "С именами людей, фамилиями, кличками животных и названиями городов (а также большинства стран) артикль a/an не ставится: He is Tom. — «Он Том.» She is Anna. — «Она Анна.» I am from Moscow. — «Я из Москвы.» They are from London. — «Они из Лондона.» We live in Russia. — «Мы живём в России.»",
        },
        {
          type: "table",
          headers: ["Правильно", "Неправильно", "Почему"],
          rows: [
            { cells: ["He is Tom.", "He is a Tom.", "имя человека — без артикля"], audio: ["He is Tom."] },
            { cells: ["She is Anna.", "She is an Anna.", "имя человека — без артикля"], audio: ["She is Anna."] },
            { cells: ["I am from Moscow.", "I am from a Moscow.", "город — без артикля"], audio: ["I am from Moscow."] },
            { cells: ["They are from London.", "They are from a London.", "город — без артикля"], audio: ["They are from London."] },
            { cells: ["We live in Russia.", "We live in a Russia.", "страна — без артикля"], audio: ["We live in Russia."] },
            { cells: ["It's Rex.", "It's a Rex.", "кличка животного — без артикля"], audio: ["It's Rex."] },
            { cells: ["He is a student.", "He is student.", "профессия/роль — с артиклем a!"], audio: ["He is a student."] },
            { cells: ["This is my friend Tom.", "This is my friend a Tom.", "имя после friend — без артикля"], audio: ["This is my friend Tom."] },
          ],
        },
        {
          type: "note",
          text: "Имя или профессия? «Он Том» — He is Tom. (имя, без артикля). «Он студент» — He is a student. (роль/профессия, с артиклем a). «Она врач» — She is a doctor. «Она Анна» — She is Anna. Сравни: I am Anna. (имя) — I am a student. (кто я по роли/занятию).",
        },
        {
          type: "note",
          text: "Города и страны. С городами a/an не ставят: Moscow, London, Paris. С большинством стран — тоже: Russia, France, China, Germany. Исключения с артиклем the (не a/an): the USA, the UK — мы уже встречали их в уроке «Знакомство». Главное сейчас: не говори «a Moscow» или «a Russia».",
        },
        {
          type: "note",
          text: "Клички животных — как имена: It's Rex. — «Это Рекс.» My dog is Rex. — «Мою собаку зовут Рекс.» А слово dog — обычное существительное: It's a dog. — «Это собака.» I have got a dog. — «У меня есть собака.»",
        },
        {
          type: "note",
          text: "«Я из Москвы» — I'm from Moscow. «Я живу в Москве» — I live in Moscow. «Они из Лондона» — They are from London. С именами и городами артикль не нужен ни после be, ни после from, ни после in.",
        },
        {
          type: "note",
          text: "Произношение: Anna /ˈænə/, Tom /tɒm/, Moscow /ˈmɒskəʊ/, London /ˈlʌndən/, Russia /ˈrʌʃə/, Rex /reks/. Имена и названия городов, стран, языков и национальностей в английском всегда пишутся с заглавной буквы.",
        },
        {
          type: "quiz",
          title: "Проверь себя: без артикля",
          questions: [
            {
              prompt: "Как правильно сказать «Он Том»?",
              options: ["He is Tom.", "He is a Tom.", "He is an Tom.", "He Tom is."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «Я из Москвы»?",
              options: ["I am from Moscow.", "I am from a Moscow.", "I am from the Moscow.", "I am from an Moscow."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «Она врач»?",
              options: ["She is a doctor.", "She is doctor.", "She is an doctor.", "She a doctor."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «Это Рекс»?",
              options: ["It's Rex.", "It's a Rex.", "It's an Rex.", "Rex is a."],
              correct: 0,
            },
            {
              prompt: "Почему в «He is Tom» нет артикля a?",
              options: ["Потому что Tom — имя человека", "Потому что Tom — профессия", "Потому что Tom — город", "Потому что это вопрос"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы с именами и городами",
          kind: "listen",
          duration: "~2 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Обрати внимание: с именами и городами артикля нет, а с профессией — есть: He is Tom. — He is a student.",
          audio: ["He is Tom.", "She is Anna.", "I am from Moscow.", "They are from London.", "We live in Russia.", "This is my friend Tom.", "It's Rex.", "He is a student.", "She is a doctor."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь a/an, если нужно",
          kind: "write",
          duration: "~3 мин",
          body: "Вставь a или an, где это нужно; если артикль не нужен, поставь «—»:\n1. He is ___ Tom.\n2. She is ___ Anna.\n3. I am from ___ Moscow.\n4. He is ___ student.\n5. She is ___ doctor.\n6. We live in ___ Russia.\n7. It's ___ Rex.\n8. They are from ___ London.\n9. It's ___ cat.\n10. My friend is ___ Tom.",
          answer: "1. — He is Tom.\n2. — She is Anna.\n3. — I am from Moscow.\n4. a — He is a student.\n5. a — She is a doctor.\n6. — We live in Russia.\n7. — It's Rex.\n8. — They are from London.\n9. a — It's a cat.\n10. — My friend is Tom.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. (He is Tom. / He is a Tom.)\n2. (She is a student. / She is student.)\n3. (I am from Moscow. / I am from a Moscow.)\n4. (We live in Russia. / We live in a Russia.)\n5. (It's Rex. / It's a Rex.)\n6. (They are from London. / They are from a London.)",
          answer: "1. He is Tom.\n2. She is a student.\n3. I am from Moscow.\n4. We live in Russia.\n5. It's Rex.\n6. They are from London.",
        },
        {
          id: "speak-1",
          title: "Скажи о себе и знакомых",
          kind: "speak",
          duration: "~2 мин",
          body: "Проговори вслух 3 раза: I'm Anna. I'm from Moscow. He's Tom. She's Anna. We live in Russia. This is my friend Tom. He's a student. She's a doctor. Затем скажи 3 своих предложения с именами и 1 с профессией.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 предложений: 2 с именами без артикля (He is…, She is…), 2 с городами (I am from…, They are from…), 1 с профессией (He is a…). Через 3 дня проверь себя: «Он Том» — He is Tom. (без a), «Он студент» — He is a student. (с a); с городами и странами a/an не ставят.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-04",
      title: "Множественное число: окончание -s",
      summary:
        "Book — books, cat — cats, friend — friends, student — students: как образуется множественное число, когда -s читается /s/, а когда /z/, почему с числами 2+ нужен -s и почему a с множественным числом не ставят.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы сказать, что предметов или людей несколько, к существительному добавляют окончание -s: book → books, cat → cats, friend → friends, student → students. Это самое обычное правило — оно работает для большинства английских существительных. Исключения изучим в разделах 5 и 6.",
        },
        {
          type: "table",
          headers: ["Один", "Много", "Перевод", "Окончание"],
          rows: [
            { cells: ["a book", "books", "книга — книги", "+s"], audio: ["a book", "books"] },
            { cells: ["a cat", "cats", "кошка — кошки", "+s"], audio: ["a cat", "cats"] },
            { cells: ["a friend", "friends", "друг — друзья", "+s"], audio: ["a friend", "friends"] },
            { cells: ["a student", "students", "студент — студенты", "+s"], audio: ["a student", "students"] },
            { cells: ["a table", "tables", "стол — столы", "+s"], audio: ["a table", "tables"] },
            { cells: ["a pen", "pens", "ручка — ручки", "+s"], audio: ["a pen", "pens"] },
            { cells: ["a bag", "bags", "сумка — сумки", "+s"], audio: ["a bag", "bags"] },
            { cells: ["a dog", "dogs", "собака — собаки", "+s"], audio: ["a dog", "dogs"] },
            { cells: ["a phone", "phones", "телефон — телефоны", "+s"], audio: ["a phone", "phones"] },
            { cells: ["a car", "cars", "машина — машины", "+s"], audio: ["a car", "cars"] },
          ],
        },
        {
          type: "note",
          text: "С числами 2 и больше — множественное число: two books, three cats, five apples. Нельзя «two book» или «three cat». С числом 1 — единственное: one book = a book. Сравни: one apple — three apples; a box — five boxes (про boxes — в разделе 5).",
        },
        {
          type: "note",
          text: "Артикль a с множественным числом не ставят: books, cats, friends (нельзя «a books»). Множественность показывают окончание -s, число или местоимение: two books, my books, they are books. Если нужно сказать «какие-то книги» — some books.",
        },
        {
          type: "note",
          text: "Как читается -s? После глухих согласных звуков — /s/: books /bʊks/, cats /kæts/. После гласных и звонких согласных — /z/: dogs /dɒɡz/, friends /frendz/, pens /penz/, tables /ˈteɪblz/, apples /ˈæplz/. После шипящих и свистящих (s, x, ch, sh) появляется -es и звук /ɪz/: boxes, buses (раздел 5).",
        },
        {
          type: "note",
          text: "This → these: This is a book. → These are books. — «Это книга. → Это книги.» Заметь, как меняется всё предложение: this → these, is → are, a book → books.",
        },
        {
          type: "quiz",
          title: "Проверь себя: множественное число на -s",
          questions: [
            {
              prompt: "Как правильно сказать «две книги»?",
              options: ["two book", "two books", "two bookes", "a two books"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «одна кошка»?",
              options: ["a cat", "a cats", "cat a", "one cats"],
              correct: 0,
            },
            {
              prompt: "Как звучит -s в слове books?",
              options: ["/s/", "/z/", "/ɪz/", "не читается"],
              correct: 0,
              explain: "После глухого /k/ окончание -s читается /s/: books /bʊks/.",
            },
            {
              prompt: "Как звучит -s в слове dogs?",
              options: ["/s/", "/z/", "/ɪz/", "не читается"],
              correct: 1,
              explain: "После звонкого /ɡ/ окончание -s читается /z/: dogs /dɒɡz/.",
            },
            {
              prompt: "Какой вариант неправильный?",
              options: ["a books", "two books", "my books", "some books"],
              correct: 0,
              explain: "С множественным числом артикль a не ставят: books, two books, my books, some books.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори пары «один — много»",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: book — books, cat — cats, friend — friends, student — students, table — tables, pen — pens, bag — bags, dog — dogs, phone — phones, car — cars. Слушай, как звучит -s: /s/ после глухих и /z/ после звонких и гласных.",
          audio: ["book", "books", "cat", "cats", "friend", "friends", "student", "students", "table", "tables", "pen", "pens", "bag", "bags", "dog", "dogs", "phone", "phones", "car", "cars"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши множественное число",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши слова во множественном числе:\n1. book → ___\n2. cat → ___\n3. friend → ___\n4. student → ___\n5. table → ___\n6. pen → ___\n7. bag → ___\n8. dog → ___\n9. phone → ___\n10. apple → ___",
          answer: "1. books\n2. cats\n3. friends\n4. students\n5. tables\n6. pens\n7. bags\n8. dogs\n9. phones\n10. apples",
        },
        {
          id: "check-1",
          title: "Выбери правильную форму",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильную форму и проверь себя по ответу.\n1. two (book / books)\n2. three (cat / cats)\n3. one (pen / pens)\n4. five (apple / apples)\n5. a (dog / dogs)\n6. six (car / cars)",
          answer: "1. two books\n2. three cats\n3. one pen\n4. five apples\n5. a dog\n6. six cars",
        },
        {
          id: "speak-1",
          title: "Назови множественное число и посчитай",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух множественное число: books, cats, friends, students, tables, pens, bags, dogs. Затем посчитай: one apple, two apples, three apples, four apples, five apples. Повтори 2 раза, выделяя -s.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти множественное число 8 слов (books, cats, friends, students, tables, pens, bags, dogs). Через 3 дня составь 5 предложений с числами: I have got two books. I have got three cats… и повтори: с 2+ — множественное число с -s; с a — только единственное.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-05",
      title: "Множественное число: окончание -es",
      summary:
        "Bus — buses, box — boxes, watch — watches, dish — dishes, class — classes: когда после -s, -x, -ch, -sh добавляется -es и почему оно читается /ɪz/.",
      blocks: [
        {
          type: "paragraph",
          text: "Если существительное оканчивается на -s, -x, -ch или -sh, простое -s не добавляют — иначе было бы трудно произнести. Вместо этого добавляют -es: bus → buses, box → boxes, watch → watches, dish → dishes. Окончание -es читается /ɪz/.",
        },
        {
          type: "table",
          headers: ["Один", "Много", "Перевод", "На что оканчивается"],
          rows: [
            { cells: ["a bus", "buses", "автобус — автобусы", "-s"], audio: ["a bus", "buses"] },
            { cells: ["a box", "boxes", "коробка — коробки", "-x"], audio: ["a box", "boxes"] },
            { cells: ["a watch", "watches", "часы (наручные) — часы", "-ch"], audio: ["a watch", "watches"] },
            { cells: ["a dish", "dishes", "тарелка, блюдо — тарелки", "-sh"], audio: ["a dish", "dishes"] },
            { cells: ["a class", "classes", "класс — классы", "-ss"], audio: ["a class", "classes"] },
            { cells: ["a fox", "foxes", "лиса — лисы", "-x"], audio: ["a fox", "foxes"] },
            { cells: ["a sandwich", "sandwiches", "бутерброд — бутерброды", "-ch"], audio: ["a sandwich", "sandwiches"] },
          ],
        },
        {
          type: "note",
          text: "Почему -es? Звуки /s/, /z/, /ʃ/, /tʃ/ — «шипящие и свистящие». После них окончание -s слилось бы с концом слова, поэтому добавляют гласный: -es. Оно читается /ɪz/: boxes /ˈbɒksɪz/, watches /ˈwɒtʃɪz/, buses /ˈbʌsɪz/, dishes /ˈdɪʃɪz/, classes /ˈklɑːsɪz/.",
        },
        {
          type: "note",
          text: "Сравни: cat → cats (просто -s, звук /s/), dog → dogs (-s, звук /z/), но box → boxes, watch → watches, bus → buses, dish → dishes (-es, звук /ɪz/). Слово book заканчивается на /k/ — это не шипящий, поэтому books (без -es).",
        },
        {
          type: "note",
          text: "Основа слова сохраняется: watch → watches (не «watchs»), box → boxes (не «boxs»), bus → buses (не «buss»), dish → dishes (не «dishs»). Слова на -e (например, orange → oranges) просто получают -s: oranges.",
        },
        {
          type: "note",
          text: "Произношение: bus /bʌs/ → buses /ˈbʌsɪz/; box /bɒks/ → boxes /ˈbɒksɪz/; watch /wɒtʃ/ → watches /ˈwɒtʃɪz/; dish /dɪʃ/ → dishes /ˈdɪʃɪz/; class /klɑːs/ → classes /ˈklɑːsɪz/; fox /fɒks/ → foxes /ˈfɒksɪz/; sandwich /ˈsænwɪtʃ/ → sandwiches /ˈsænwɪtʃɪz/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: окончание -es",
          questions: [
            {
              prompt: "Как правильно множественное число от box?",
              options: ["boxs", "boxes", "boxies", "box"],
              correct: 1,
            },
            {
              prompt: "Как правильно множественное число от watch?",
              options: ["watchs", "watches", "watchies", "watch"],
              correct: 1,
            },
            {
              prompt: "Как правильно множественное число от bus?",
              options: ["buss", "buses", "busies", "bus"],
              correct: 1,
            },
            {
              prompt: "Как правильно множественное число от dish?",
              options: ["dishs", "dishes", "dishies", "dish"],
              correct: 1,
            },
            {
              prompt: "Как читается -es в слове boxes?",
              options: ["/s/", "/z/", "/ɪz/", "не читается"],
              correct: 2,
              explain: "box /bɒks/ → boxes /ˈbɒksɪz/.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова с -es",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: bus — buses, box — boxes, watch — watches, dish — dishes, class — classes, fox — foxes, sandwich — sandwiches. Выделяй голосом /ɪz/ в конце.",
          audio: ["bus", "buses", "box", "boxes", "watch", "watches", "dish", "dishes", "class", "classes", "fox", "foxes", "sandwich", "sandwiches"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши множественное число",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши множественное число:\n1. bus → ___\n2. box → ___\n3. watch → ___\n4. dish → ___\n5. class → ___\n6. fox → ___\n7. sandwich → ___\n8. cat → ___\n9. book → ___\n10. apple → ___",
          answer: "1. buses\n2. boxes\n3. watches\n4. dishes\n5. classes\n6. foxes\n7. sandwiches\n8. cats\n9. books\n10. apples",
        },
        {
          id: "check-1",
          title: "Выбери правильную форму",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильную форму и проверь себя по ответу.\n1. two (box / boxes)\n2. three (bus / buses)\n3. two (cat / cats)\n4. four (dish / dishes)\n5. two (watch / watches)\n6. five (book / books)\n7. a (fox / foxes)",
          answer: "1. two boxes\n2. three buses\n3. two cats\n4. four dishes\n5. two watches\n6. five books\n7. a fox",
        },
        {
          id: "speak-1",
          title: "Назови множественное число с -es",
          kind: "speak",
          duration: "~2 мин",
          body: "Проговори вслух 3 раза: buses, boxes, watches, dishes, classes, foxes, sandwiches, cats, books. Следи за окончанием /ɪz/ в первых семи словах.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти множественное число: buses, boxes, watches, dishes, classes, foxes, sandwiches. Через 3 дня составь 5 словосочетаний с числами (two boxes, three buses, four dishes, two watches, five sandwiches) и повтори правило: после -s, -x, -ch, -sh добавляем -es, и оно читается /ɪz/.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-06",
      title: "Особые формы множественного числа",
      summary:
        "Man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice, wife → wives, fish → fish, sheep → sheep: таблица исключений, произношение и типичные ошибки.",
      blocks: [
        {
          type: "paragraph",
          text: "Некоторые очень частые слова образуют множественное число не по общему правилу. Их нужно просто выучить: man → men (мужчина — мужчины), woman → women (женщина — женщины), child → children (ребёнок — дети), person → people (человек — люди). Ошибки в этих словах слышны сразу, поэтому удели им особое внимание.",
        },
        {
          type: "table",
          headers: ["Один", "Много", "Перевод", "Заметка"],
          rows: [
            { cells: ["a man", "men", "мужчина — мужчины", "/mæn/ → /men/"], audio: ["a man", "men"] },
            { cells: ["a woman", "women", "женщина — женщины", "/ˈwʊmən/ → /ˈwɪmɪn/"], audio: ["a woman", "women"] },
            { cells: ["a child", "children", "ребёнок — дети", "/ˈtʃɪldrən/"], audio: ["a child", "children"] },
            { cells: ["a person", "people", "человек — люди", "/ˈpɜːsn/ → /ˈpiːpl/"], audio: ["a person", "people"] },
            { cells: ["a foot", "feet", "ступня — ступни", "/fʊt/ → /fiːt/"], audio: ["a foot", "feet"] },
            { cells: ["a tooth", "teeth", "зуб — зубы", "/tuːθ/ → /tiːθ/"], audio: ["a tooth", "teeth"] },
            { cells: ["a mouse", "mice", "мышь — мыши", "/maʊs/ → /maɪs/"], audio: ["a mouse", "mice"] },
            { cells: ["a wife", "wives", "жена — жёны", "/waɪf/ → /waɪvz/"], audio: ["a wife", "wives"] },
            { cells: ["a sheep", "sheep", "овца — овцы", "без изменений"], audio: ["a sheep", "sheep"] },
            { cells: ["a fish", "fish", "рыба — рыбы", "обычно без изменений"], audio: ["a fish", "fish"] },
          ],
        },
        {
          type: "note",
          text: "Самые важные исключения: men, women, children, people. Не говори «mans», «womans», «childs», «persons» (в значении «люди» — people). С числами: two men, three women, four children, five people (не «five peoples»).",
        },
        {
          type: "note",
          text: "Woman и women — разные гласные! Woman /ˈwʊmən/ — «ву-мэн» (одна женщина). Women /ˈwɪmɪn/ — «уи-мин» (несколько женщин). Man /mæn/ — men /men/: здесь тоже меняется гласный. Сравни: one woman — two women; one man — three men.",
        },
        {
          type: "note",
          text: "Слова на -f/-fe иногда меняют f на v и получают -es: wife → wives /waɪvz/, knife → knives /naɪvz/, leaf → leaves /liːvz/. Запомни хотя бы wife → wives.",
        },
        {
          type: "note",
          text: "Fish и sheep не меняются: one sheep — two sheep, a fish — two fish. Не говори «two sheeps» или «two fishs». (У слова fish есть редкая форма fishes для разных видов рыб, но на старте она не нужна.)",
        },
        {
          type: "quiz",
          title: "Проверь себя: особые формы",
          questions: [
            {
              prompt: "Как правильно множественное число от man?",
              options: ["mans", "men", "mens", "manes"],
              correct: 1,
            },
            {
              prompt: "Как правильно множественное число от child?",
              options: ["childs", "children", "childes", "childrens"],
              correct: 1,
            },
            {
              prompt: "Как правильно множественное число от woman?",
              options: ["womans", "womens", "women", "wimen"],
              correct: 2,
            },
            {
              prompt: "Как правильно множественное число от person?",
              options: ["persons", "people", "peoples", "person"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «две жены»?",
              options: ["two wifes", "two wives", "two wife", "two wive"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори особые формы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: man — men, woman — women, child — children, person — people, foot — feet, tooth — teeth, mouse — mice, wife — wives, sheep — sheep, fish — fish. Слушай, как меняются гласные в woman — women и man — men.",
          audio: ["a man", "men", "a woman", "women", "a child", "children", "a person", "people", "a foot", "feet", "a tooth", "teeth", "a mouse", "mice", "a wife", "wives", "a sheep", "sheep", "a fish", "fish"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши множественное число",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши слова во множественном числе:\n1. man → ___\n2. woman → ___\n3. child → ___\n4. person → ___\n5. foot → ___\n6. tooth → ___\n7. mouse → ___\n8. wife → ___\n9. sheep → ___\n10. fish → ___",
          answer: "1. men\n2. women\n3. children\n4. people\n5. feet\n6. teeth\n7. mice\n8. wives\n9. sheep\n10. fish",
        },
        {
          id: "check-1",
          title: "Выбери правильную форму",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильную форму и проверь себя по ответу.\n1. two (man / men)\n2. three (woman / women)\n3. four (child / children)\n4. five (person / people)\n5. six (foot / feet)\n6. two (mouse / mice)\n7. three (wife / wives)",
          answer: "1. two men\n2. three women\n3. four children\n4. five people\n5. six feet\n6. two mice\n7. three wives",
        },
        {
          id: "speak-1",
          title: "Проговори исключения и посчитай",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори пары вслух 3 раза: man — men, woman — women, child — children, person — people, foot — feet, tooth — teeth, mouse — mice, wife — wives, fish — fish, sheep — sheep. Затем посчитай: one man — two men; one woman — four women; one child — three children.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти: men, women, children, people, feet, teeth, mice, wives — и проверь себя. Через 3 дня составь 5 словосочетаний с числами (two men, three women, four children, five people, two mice). Через 7 дней повтори произношение: woman /ˈwʊmən/ — women /ˈwɪmɪn/, man /mæn/ — men /men/.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-07",
      title: "Притяжательные местоимения: my, your, his, her, our, their",
      summary:
        "My mum, your friend, his sister, her cat, our family, their house, its name: чьё? Притяжательные местоимения не меняются по родам, артикль после них не нужен; пары you're — your, they're — their, it's — its.",
      blocks: [
        {
          type: "paragraph",
          text: "Притяжательные местоимения отвечают на вопрос «чей?» и показывают, кому принадлежит предмет или человек: my mum — «моя мама», your friend — «твой друг», his sister — «его сестра», her cat — «её кошка», our family — «наша семья», their house — «их дом».",
        },
        {
          type: "table",
          headers: ["Местоимение", "Перевод", "Пример", "О ком"],
          rows: [
            { cells: ["my /maɪ/", "мой, моя, моё, мои", "my name, my mum, my friends", "о себе"], audio: ["my name", "my mum", "my friends"] },
            { cells: ["your /jɔː/", "твой, твоя…; ваш, ваша…", "your friend, your book", "о собеседнике"], audio: ["your friend", "your book"] },
            { cells: ["his /hɪz/", "его", "his sister, his name", "о мужчине, мальчике"], audio: ["his sister", "his name"] },
            { cells: ["her /hɜː/", "её", "her cat, her name", "о женщине, девочке"], audio: ["her cat", "her name"] },
            { cells: ["its /ɪts/", "его, её (о предмете, животном)", "its name (о кошке, собаке)", "о предмете или животном"], audio: ["its name"] },
            { cells: ["our /ˈaʊə/ (BrE), /ˈaʊər/ (AmE)", "наш, наша, наше, наши", "our family, our house", "о нас"], audio: ["our family", "our house"] },
            { cells: ["their /ðeə/ (BrE), /ðer/ (AmE)", "их", "their house, their friends", "о них"], audio: ["their house", "their friends"] },
          ],
        },
        {
          type: "note",
          text: "В английском притяжательные местоимения не меняются по родам и числам. В русском: мой брат — моя сестра — мои друзья. В английском везде my: my brother, my sister, my friends. Так же his sister — his brother — his friends (везде his).",
        },
        {
          type: "note",
          text: "His или her? His — о мужчине, мальчике: Tom is my friend. His sister is Anna. Her — о женщине, девочке: Anna is my friend. Her brother is Tom. Its — о предмете или животном: a cat — its name; a house — its windows. «Его» и «её» в русском зависят от того, о ком речь: о Томе — his, об Анне — her.",
        },
        {
          type: "note",
          text: "Your — и «твой», и «ваш»: your book — «твоя / ваша книга». Our — «наш»: our family. Their — «их»: their house. После притяжательных местоимений артикль НЕ ставится: my book (нельзя «a my book» или «the my book»).",
        },
        {
          type: "note",
          text: "Не путай по звучанию: you're = you are («ты / вы») — your = «твой / ваш»; they're = they are («они») — their = «их»; it's = it is («это») — its = «его, её» (о предмете, животном). Пиши с апострофом, когда это сокращение с be, и без апострофа, когда «чей?».",
        },
        {
          type: "note",
          text: "Произношение: my /maɪ/, your /jɔː/, his /hɪz/, her /hɜː/, its /ɪts/, our /ˈaʊə/ (BrE), their /ðeə/ (BrE — звонкий /ð/, язык между зубами).",
        },
        {
          type: "quiz",
          title: "Проверь себя: притяжательные местоимения",
          questions: [
            {
              prompt: "Как сказать «моя мама»?",
              options: ["my mum", "mum my", "I mum", "me mum"],
              correct: 0,
            },
            {
              prompt: "Какое слово значит «его» (о мужчине)?",
              options: ["her", "his", "its", "their"],
              correct: 1,
            },
            {
              prompt: "Какое слово значит «их»?",
              options: ["our", "your", "their", "they"],
              correct: 2,
            },
            {
              prompt: "Выбери правильные предложения.",
              options: ["Tom is my friend. His sister is Anna.", "Tom is my friend. Her sister is Anna.", "Tom is my friend. He sister is Anna.", "Tom is my friend. Its sister is Anna."],
              correct: 0,
            },
            {
              prompt: "Как сказать «наша семья»?",
              options: ["our family", "we family", "us family", "ours family"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори местоимения и словосочетания",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй 3 раза: my name, your friend, his sister, her cat, our family, their house, my friends, its name. Следи за звонким /ð/ в their и /h/ в his, her.",
          audio: ["my name", "your friend", "his sister", "her cat", "our family", "their house", "my friends", "its name"],
          repeat: "Повтори каждое словосочетание 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь нужное местоимение",
          kind: "write",
          duration: "~4 мин",
          body: "Вставь my, your, his, her, our или their:\n1. This is ___ mum. (моя)\n2. Tom is my friend. ___ sister is Anna. (его)\n3. Anna is my friend. ___ brother is Tom. (её)\n4. We are from Russia. ___ family is big. (наша)\n5. Tom and Anna are friends. ___ house is big. (их)\n6. What's ___ name? (твоё)\n7. A cat is in the house. ___ name is Murka. (её — о кошке)",
          answer: "1. my — This is my mum.\n2. His — His sister is Anna.\n3. Her — Her brother is Tom.\n4. Our — Our family is big.\n5. Their — Their house is big.\n6. your — What's your name?\n7. Its — Its name is Murka.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. (My / I) name is Anna.\n2. (He / His) sister is a doctor.\n3. (She / Her) cat is black.\n4. (We / Our) family is from Russia.\n5. (They / Their) friends are students.\n6. (You / Your) friend is Tom.",
          answer: "1. My name is Anna.\n2. His sister is a doctor.\n3. Her cat is black.\n4. Our family is from Russia.\n5. Their friends are students.\n6. Your friend is Tom.",
        },
        {
          id: "speak-1",
          title: "Расскажи, чьи это вещи и люди",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: This is my mum. Her name is Anna. This is my friend Tom. His sister is a student. Our family is big. Their house is new. Затем составь 4 своих предложения с my, his, her, our или their.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти все 7 притяжательных местоимений с переводом (my — мой, your — твой/ваш, his — его, her — её, its — его/её, our — наш, their — их). Через 3 дня составь по одному предложению с my, his, her, our, their. Через 7 дней повтори пары: you're — your, they're — their, it's — its.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "nouns-08",
      title: "Один предмет — много предметов",
      summary:
        "One apple — three apples; a box — five boxes; a child — two children; a man — three men: сводная таблица всех способов образовать множественное число, выбор -s / -es / особой формы и вопрос How many…?",
      blocks: [
        {
          type: "paragraph",
          text: "Теперь соберём всё вместе. Чтобы сказать «один предмет — много предметов», выбери нужное окончание: -s для большинства слов, -es после -s, -x, -ch, -sh и особую форму для исключений. «Один» — one или a/an, «много» (2 и больше) — множественное число без артикля a/an.",
        },
        {
          type: "table",
          headers: ["Один", "Много", "Что произошло"],
          rows: [
            { cells: ["one apple = an apple", "three apples", "+s"], audio: ["an apple", "three apples"] },
            { cells: ["a book", "ten books", "+s"], audio: ["a book", "ten books"] },
            { cells: ["a box", "five boxes", "+es"], audio: ["a box", "five boxes"] },
            { cells: ["a watch", "two watches", "+es"], audio: ["a watch", "two watches"] },
            { cells: ["a bus", "four buses", "+es"], audio: ["a bus", "four buses"] },
            { cells: ["a dish", "six dishes", "+es"], audio: ["a dish", "six dishes"] },
            { cells: ["a child", "two children", "особая форма"], audio: ["a child", "two children"] },
            { cells: ["a man", "three men", "особая форма"], audio: ["a man", "three men"] },
            { cells: ["a woman", "six women", "особая форма"], audio: ["a woman", "six women"] },
            { cells: ["a person", "five people", "особая форма"], audio: ["a person", "five people"] },
          ],
        },
        {
          type: "note",
          text: "Как выбрать окончание: 1) слово оканчивается на -s, -x, -ch, -sh → -es: bus → buses, box → boxes, watch → watches, dish → dishes; 2) особые слова (man, woman, child, person, foot, tooth, mouse, wife, fish, sheep) → учим наизусть; 3) все остальные → -s: book → books, cat → cats, apple → apples.",
        },
        {
          type: "note",
          text: "«Один» — one или a/an: one apple = an apple, one book = a book. «Много» (2 и больше) — без a/an: three apples, ten books. Нельзя «a three books», «two book», «three childrens», «five peoples».",
        },
        {
          type: "note",
          text: "Спросить количество: How many…? /ˌhaʊ ˈmeni/ — «Сколько…?» (о том, что можно посчитать): How many apples? — Five apples. / Five. How many books? — Ten books. How many children? — Two children. После How many существительное всегда во множественном числе: How many books? (не «How many book?»).",
        },
        {
          type: "note",
          text: "Запомни готовые примеры: one apple — three apples; a box — five boxes; a child — two children; a man — three men; a woman — six women; a person — five people; a bus — four buses; a watch — two watches; a book — ten books; a dish — six dishes.",
        },
        {
          type: "quiz",
          title: "Проверь себя: один — много",
          questions: [
            {
              prompt: "Как правильно сказать «пять коробок»?",
              options: ["five box", "five boxs", "five boxes", "five boxeses"],
              correct: 2,
            },
            {
              prompt: "Как правильно сказать «два ребёнка»?",
              options: ["two childs", "two children", "two child", "two childrens"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «три мужчины»?",
              options: ["three mans", "three men", "three mens", "three man"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «четыре автобуса»?",
              options: ["four bus", "four buses", "four buss", "four busies"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «десять книг»?",
              options: ["ten book", "ten books", "a ten books", "ten bookes"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори пары «один — много»",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары 2 раза: an apple — three apples, a book — ten books, a box — five boxes, a watch — two watches, a bus — four buses, a dish — six dishes, a child — two children, a man — three men, a woman — six women, a person — five people.",
          audio: ["an apple", "three apples", "a book", "ten books", "a box", "five boxes", "a watch", "two watches", "a bus", "four buses", "a dish", "six dishes", "a child", "two children", "a man", "three men", "a woman", "six women", "a person", "five people"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши «один — много»",
          kind: "write",
          duration: "~4 мин",
          body: "Допиши множественное число:\n1. one apple — three ___\n2. a box — five ___\n3. a child — two ___\n4. a man — three ___\n5. a bus — four ___\n6. a watch — two ___\n7. a woman — six ___\n8. a person — five ___\n9. a book — ten ___\n10. a dish — six ___",
          answer: "1. three apples\n2. five boxes\n3. two children\n4. three men\n5. four buses\n6. two watches\n7. six women\n8. five people\n9. ten books\n10. six dishes",
        },
        {
          id: "check-1",
          title: "Найди ошибку и исправь",
          kind: "check",
          duration: "~4 мин",
          body: "В каждом словосочетании есть ошибка. Исправь её и проверь себя по ответу.\n1. two book\n2. a boxes\n3. three childs\n4. five womans\n5. four bus\n6. a two apples\n7. one books\n8. two watchs",
          answer: "1. two books\n2. a box\n3. three children\n4. five women\n5. four buses\n6. two apples\n7. one book / a book\n8. two watches",
        },
        {
          id: "speak-1",
          title: "Посчитай предметы вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Посчитай вслух: one apple, two apples, three apples, four apples, five apples. Затем проговори: a box — five boxes; a child — two children; a man — three men; a woman — six women; a person — five people. И скажи 3 предложения: I have got two apples. I have got three books. I have got… Повтори 2 раза.",
        },
        {
          id: "teacher-1",
          title: "Проверь «один — много» с преподавателем",
          kind: "teacher",
          duration: "~3 мин",
          body: "Назови преподавателю 10 пар «один — много» без подсказки (book — books, box — boxes, child — children, man — men, woman — women, bus — buses, watch — watches, dish — dishes, person — people, apple — apples). Попроси поправить окончания и произношение: boxes /ˈbɒksɪz/, children /ˈtʃɪldrən/, women /ˈwɪmɪn/.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 10 пар «один — много» (по 2 на каждое правило: -s, -es, особая форма). Через 3 дня составь 5 предложений с числами и множественным числом (I have got two books. I have got five boxes.) и задай вопрос How many…?: How many apples? — Three apples. Через 7 дней повтори все три правила и слова-исключения: men, women, children, people.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },
  ],
};
