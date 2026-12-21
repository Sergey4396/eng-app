// Урок уровня A0 к теме «Предметы и еда» (slug: "everyday-words", 8 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const EVERYDAY_WORDS_LESSON: A0Lesson = {
  slug: "everyday-words",
  title: "Урок: предметы и еда",
  subtitle:
    "Полный курс по теме «Предметы и еда»: учебные предметы (book, pen, pencil, table, chair, bag, phone…), предметы дома (house, flat, door, window, car, key…), базовая еда и напитки (water, tea, coffee, milk, bread, apple, egg, fish…), вопрос «Что это?» (What's this? — It's a book.), фразы «Я люблю… / Я не люблю…», «Я голоден / хочу пить» (I'm hungry. / I'm thirsty.), вежливые просьбы (Can I have some water, please? / A cup of tea, please.) и команды на уроке (Open your book. Read. Write. Listen. Repeat, please.). Теория с озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "everyday-words-01",
      title: "Учебные предметы",
      summary:
        "Book, pen, pencil, notebook, table, desk, chair, bag, phone, computer: таблица с переводом, транскрипцией и заметками; разница table и desk, pen и pencil.",
      blocks: [
        {
          type: "paragraph",
          text: "Начнём с того, что окружает на уроке и дома: книга, ручка, карандаш, тетрадь, стол, стул, сумка, телефон. Эти слова встречаются каждый день, поэтому их нужно знать наизусть — и узнавать на слух, и писать без ошибок.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["book", "книга", "/bʊk/", "краткое /ʊ/ — не «буук»"], audio: ["book"] },
            { cells: ["pen", "ручка (пишущая)", "/pen/", "короткое /e/"], audio: ["pen"] },
            { cells: ["pencil", "карандаш", "/ˈpensl/", "два слога, ударение на первый"], audio: ["pencil"] },
            { cells: ["notebook", "тетрадь", "/ˈnəʊtbʊk/", "note + book; ударение на первый слог"], audio: ["notebook"] },
            { cells: ["table", "стол", "/ˈteɪbl/", "обеденный или журнальный стол"], audio: ["table"] },
            { cells: ["desk", "письменный стол", "/desk/", "учебный или рабочий стол"], audio: ["desk"] },
            { cells: ["chair", "стул", "/tʃeə/", "ch = /tʃ/, в конце /eə/"], audio: ["chair"] },
            { cells: ["bag", "сумка", "/bæɡ/", "широкое /æ/"], audio: ["bag"] },
            { cells: ["phone", "телефон", "/fəʊn/", "ph = /f/; phone = telephone"], audio: ["phone"] },
            { cells: ["computer", "компьютер", "/kəmˈpjuːtə/", "ударение на второй слог"], audio: ["computer"] },
          ],
        },
        {
          type: "note",
          text: "Table или desk? Table — это обычный стол (обеденный, журнальный, кухонный). Desk — письменный, учебный или рабочий стол, за которым ты пишешь, читаешь или работаешь за компьютером. В школе и дома для уроков — desk: I sit at my desk. — «Я сижу за своим письменным столом.»",
        },
        {
          type: "note",
          text: "Pen или pencil? Pen /pen/ — ручка (пишет чернилами), pencil /ˈpensl/ — карандаш (пишет графитом). Слово pencil не произносится как «пенсил»: /ˈpensl/ — два слога, второй почти без гласного. А слово book /bʊk/ — с кратким /ʊ/, как в look, good.",
        },
        {
          type: "note",
          text: "Произношение: chair /tʃeə/ — в начале «ч» (/tʃ/), в конце дифтонг /eə/ (британский вариант); phone /fəʊn/ — ph читается как /f/, o даёт /əʊ/; notebook /ˈnəʊtbʊk/ — ударение на note; computer /kəmˈpjuːtə/ — главное ударение на -pu-; bag /bæɡ/ — с широким /æ/ и звонким /ɡ/ на конце.",
        },
        {
          type: "note",
          text: "Все эти предметы исчисляемые, поэтому с ними используют артикль a/an или множественное число: a book — books, a pen — pens, a pencil — pencils, a bag — bags, a phone — phones. «Это книга» — It's a book. (подробнее — в разделе 4).",
        },
        {
          type: "quiz",
          title: "Проверь себя: учебные предметы",
          questions: [
            {
              prompt: "Что такое pencil?",
              options: ["ручка", "карандаш", "тетрадь", "сумка"],
              correct: 1,
            },
            {
              prompt: "Как по-английски «сумка»?",
              options: ["bag", "box", "book", "desk"],
              correct: 0,
            },
            {
              prompt: "Что такое chair?",
              options: ["стол", "стул", "сумка", "телефон"],
              correct: 1,
            },
            {
              prompt: "Как правильно пишется слово «телефон»?",
              options: ["fone", "phone", "phon", "phonne"],
              correct: 1,
              explain: "phone /fəʊn/: ph = /f/, буква o даёт /əʊ/.",
            },
            {
              prompt: "Что такое notebook?",
              options: ["книга", "тетрадь", "карандаш", "стол"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори учебные предметы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Следи за произношением: book /bʊk/, pencil /ˈpensl/, chair /tʃeə/, phone /fəʊn/, computer /kəmˈpjuːtə/.",
          audio: ["book", "pen", "pencil", "notebook", "table", "desk", "chair", "bag", "phone", "computer"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Переведи предметы на английский",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши слова по-английски: 1. книга  2. ручка  3. карандаш  4. тетрадь  5. стол  6. стул  7. сумка  8. телефон",
          answer: "1. book\n2. pen\n3. pencil\n4. notebook\n5. table\n6. chair\n7. bag\n8. phone",
        },
        {
          id: "check-1",
          title: "Выбери правильный перевод",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный перевод слова и проверь себя по ответу.\n1. chair (стул / стол / сумка / ручка)\n2. bag (сумка / книга / телефон / тетрадь)\n3. phone (телефон / карандаш / стол / стул)\n4. desk (письменный стол / стул / карандаш / сумка)\n5. notebook (тетрадь / книга / ручка / компьютер)",
          answer: "1. стул\n2. сумка\n3. телефон\n4. письменный стол\n5. тетрадь",
        },
        {
          id: "speak-1",
          title: "Назови предметы вокруг",
          kind: "speak",
          duration: "~2 мин",
          body: "Посмотри на свой стол или загляни в сумку и назови вслух по-английски всё, что видишь: a book, a pen, a pencil, a notebook, a phone, a bag, a chair, a table. Повтори список 3 раза, пока слова не будут получаться без запинки.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 8 предметов из таблицы и напиши 5 из них по памяти (book, pen, pencil, chair, phone). Через 3 дня назови по-английски 7 предметов, которые видишь вокруг, и повтори разницу table / desk и pen / pencil.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-02",
      title: "Предметы дома",
      summary:
        "House, flat (apartment), door, window, car, key, room, bed, lamp, kitchen: таблица с переводом и транскрипцией, разница house и flat, выражение at home («дома»).",
      blocks: [
        {
          type: "paragraph",
          text: "Дома нас окружают другие предметы: дом или квартира, дверь, окно, комната, кровать, лампа, кухня, ключ. А ещё рядом с домом — машина. Выучим 10 слов, без которых не рассказать, где ты живёшь.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["house", "дом (отдельный)", "/haʊs/", "мн. число houses /ˈhaʊzɪz/"], audio: ["house"] },
            { cells: ["flat (BrE) / apartment (AmE)", "квартира", "/flæt/ (BrE), /əˈpɑːrtmənt/ (AmE)", "в Британии flat, в США apartment"], audio: ["flat", "apartment"] },
            { cells: ["door", "дверь", "/dɔː/", "долгий /ɔː/, r не читается"], audio: ["door"] },
            { cells: ["window", "окно", "/ˈwɪndəʊ/", "w — губы трубочкой"], audio: ["window"] },
            { cells: ["car", "машина, автомобиль", "/kɑː/", "долгий /ɑː/ (BrE)"], audio: ["car"] },
            { cells: ["key", "ключ", "/kiː/", "долгий /iː/"], audio: ["key"] },
            { cells: ["room", "комната", "/ruːm/", "долгий /uː/"], audio: ["room"] },
            { cells: ["bed", "кровать", "/bed/", "короткое /e/"], audio: ["bed"] },
            { cells: ["lamp", "лампа", "/læmp/", "/æ/ и /mp/ на конце"], audio: ["lamp"] },
            { cells: ["kitchen", "кухня", "/ˈkɪtʃɪn/", "ch = /tʃ/, два слога"], audio: ["kitchen"] },
          ],
        },
        {
          type: "note",
          text: "House или flat? House — отдельный дом (со своей крышей и двором), flat — квартира в многоквартирном доме. В британском английском говорят flat, в американском — apartment. Сравни: I live in a house. — «Я живу в доме (в своём доме).» I live in a flat. — «Я живу в квартире.»",
        },
        {
          type: "note",
          text: "«Дома» — at home. Если хочешь сказать «я дома», «он дома», используй at home без артикля: I'm at home. — «Я дома.» She is at home. — «Она дома.» Не говори «in home». А «в доме» или «в квартире» — in the house / in the flat: in my flat — «в моей квартире».",
        },
        {
          type: "note",
          text: "«На машине» — by car: I go to school by car. — «Я езжу в школу на машине.» (предлог by, без артикля). А «в машине» — in the car: She is in the car. — «Она в машине.»",
        },
        {
          type: "note",
          text: "Произношение: house /haʊs/ — в конце глухой /s/ (в единственном числе), а во множественном houses /ˈhaʊzɪz/ — звонкий /z/; window /ˈwɪndəʊ/ — ударение на первый слог; key /kiː/; kitchen /ˈkɪtʃɪn/ — «ки-тчин»; door /dɔː/ и car /kɑː/ — r в британском варианте не произносится.",
        },
        {
          type: "quiz",
          title: "Проверь себя: предметы дома",
          questions: [
            {
              prompt: "Что такое window?",
              options: ["дверь", "окно", "стена", "ключ"],
              correct: 1,
            },
            {
              prompt: "Как по-английски «квартира»?",
              options: ["house", "flat", "room", "door"],
              correct: 1,
              explain: "flat — британский вариант, apartment — американский; house — отдельный дом.",
            },
            {
              prompt: "Что такое key?",
              options: ["машина", "ключ", "кровать", "лампа"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я дома»?",
              options: ["I'm at home.", "I'm in home.", "I'm at house.", "I'm home in."],
              correct: 0,
            },
            {
              prompt: "Что означает car?",
              options: ["квартира", "машина", "комната", "кухня"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова о доме",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Следи за произношением: house /haʊs/, door /dɔː/, window /ˈwɪndəʊ/, key /kiː/, kitchen /ˈkɪtʃɪn/.",
          audio: ["house", "flat", "apartment", "door", "window", "car", "key", "room", "bed", "lamp", "kitchen"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Переведи слова о доме",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши слова по-английски: 1. дом  2. квартира (BrE)  3. дверь  4. окно  5. машина  6. ключ  7. комната  8. кровать",
          answer: "1. house\n2. flat (BrE) / apartment (AmE)\n3. door\n4. window\n5. car\n6. key\n7. room\n8. bed",
        },
        {
          id: "check-1",
          title: "Вставь пропущенное слово",
          kind: "check",
          duration: "~3 мин",
          body: "Вставь подходящее слово из таблицы и проверь себя по ответу.\n1. I open the ___ and go out.\n2. I look out of the ___.\n3. I live in a ___.\n4. I sleep in my ___.\n5. I open the door with my ___.\n6. My car is near the ___.",
          answer: "1. door — I open the door and go out.\n2. window — I look out of the window.\n3. flat / house — I live in a flat.\n4. bed — I sleep in my bed.\n5. key — I open the door with my key.\n6. house — My car is near the house.",
        },
        {
          id: "speak-1",
          title: "Расскажи, что есть у тебя дома",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух 8 слов из таблицы, затем скажи 3–4 предложения о своём доме или квартире: I live in a flat. I have got a bed, a lamp and a desk. I have got a key. I'm at home. Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 8 слов о доме и напиши 5 из них (house, door, window, key, kitchen). Через 3 дня опиши свою комнату или квартиру 3–4 предложениями (I have got a bed, a lamp… I'm at home.) и повтори разницу house / flat и at home.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-03",
      title: "Еда и напитки",
      summary:
        "Water, tea, coffee, milk, juice, bread, cheese, egg, fish, meat, soup, apple, banana: таблица с переводом и транскрипцией, a/an или some, исчисляемые и неисчисляемые продукты.",
      blocks: [
        {
          type: "paragraph",
          text: "Базовая еда и напитки нужны каждый день: попросить воды, заказать чай, сказать, что ты любишь на завтрак. Запомни 13 слов — и ты сможешь говорить о еде в кафе, дома и в магазине.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["water", "вода", "/ˈwɔːtə/", "неисчисляемое: some water"], audio: ["water"] },
            { cells: ["tea", "чай", "/tiː/", "a cup of tea — чашка чая"], audio: ["tea"] },
            { cells: ["coffee", "кофе", "/ˈkɒfi/", "a cup of coffee"], audio: ["coffee"] },
            { cells: ["milk", "молоко", "/mɪlk/", "неисчисляемое: some milk"], audio: ["milk"] },
            { cells: ["juice", "сок", "/dʒuːs/", "orange juice — апельсиновый сок"], audio: ["juice"] },
            { cells: ["bread", "хлеб", "/bred/", "ea = /e/ (исключение); неисчисляемое"], audio: ["bread"] },
            { cells: ["cheese", "сыр", "/tʃiːz/", "ch = /tʃ/, долгий /iː/"], audio: ["cheese"] },
            { cells: ["egg", "яйцо", "/eɡ/", "исчисляемое: an egg"], audio: ["egg"] },
            { cells: ["fish", "рыба", "/fɪʃ/", "как еда — без артикля; одна рыбка — a fish"], audio: ["fish"] },
            { cells: ["meat", "мясо", "/miːt/", "долгий /iː/; неисчисляемое"], audio: ["meat"] },
            { cells: ["soup", "суп", "/suːp/", "долгий /uː/"], audio: ["soup"] },
            { cells: ["apple", "яблоко", "/ˈæpl/", "исчисляемое: an apple"], audio: ["apple"] },
            { cells: ["banana", "банан", "/bəˈnɑːnə/", "ударение на второй слог"], audio: ["banana"] },
          ],
        },
        {
          type: "note",
          text: "A / an или some? Исчисляемые продукты (можно посчитать: одно яблоко, одно яйцо, один банан) — с артиклем a/an: an apple, an egg, a banana. Неисчисляемые (вода, молоко, чай, кофе, хлеб, сыр, мясо, суп, сок — их нельзя посчитать по одному) — без артикля a: some water, some milk, some bread, some cheese. Не говори «a water», «a milk», «a bread».",
        },
        {
          type: "note",
          text: "Bread /bred/ — «хлеб»: сочетание ea здесь читается /e/ (как в head, weather), а не /iː/. Cheese /tʃiːz/ — долгий /iː/ и звонкий /z/ на конце. Juice /dʒuːs/ — начинается с /dʒ/ («дж»), в конце глухой /s/. Soup /suːp/ — долгий /uː/. Banana /bəˈnɑːnə/ — ударение на второй слог, первая и последняя a звучат как /ə/.",
        },
        {
          type: "note",
          text: "Fish — «рыба» и как еда, и как животное. Как еда — неисчисляемое, без артикля: I like fish. — «Я люблю рыбу (как еду).» Одна рыбка — a fish, много рыбок — fish (или fishes в специальном значении видов). Для A0 достаточно: fish как еда — без артикля.",
        },
        {
          type: "note",
          text: "Cup и glass: чай и кофе обычно пьют из чашки — a cup of tea, a cup of coffee; воду и сок — из стакана: a glass of water, a glass of juice. «Чашка чая, пожалуйста» — A cup of tea, please.",
        },
        {
          type: "quiz",
          title: "Проверь себя: еда и напитки",
          questions: [
            {
              prompt: "Что такое bread?",
              options: ["сыр", "хлеб", "масло", "суп"],
              correct: 1,
            },
            {
              prompt: "Как по-английски «вода»?",
              options: ["water", "milk", "juice", "tea"],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «яйцо» с артиклем?",
              options: ["a egg", "an egg", "some egg", "egg a"],
              correct: 1,
              explain: "egg начинается с гласного звука /e/ → an egg.",
            },
            {
              prompt: "Как правильно попросить «немного воды»?",
              options: ["some water", "a water", "a waters", "waters"],
              correct: 0,
            },
            {
              prompt: "Что такое cheese?",
              options: ["сыр", "мясо", "рыба", "сок"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова о еде и напитках",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Обрати внимание на «коварные»: bread /bred/, cheese /tʃiːz/, juice /dʒuːs/, soup /suːp/, banana /bəˈnɑːnə/.",
          audio: ["water", "tea", "coffee", "milk", "juice", "bread", "cheese", "egg", "fish", "meat", "soup", "apple", "banana"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Раздели слова на еду и напитки",
          kind: "write",
          duration: "~4 мин",
          body: "Выпиши слова в две группы — «Напитки» и «Еда»: water, bread, tea, cheese, coffee, egg, milk, fish, juice, apple, meat, soup.",
          answer: "Напитки: water, tea, coffee, milk, juice.\nЕда: bread, cheese, egg, fish, apple, meat, soup.",
        },
        {
          id: "check-1",
          title: "Вставь a, an или some",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски: a, an или some.\n1. ___ apple\n2. ___ egg\n3. ___ water\n4. ___ banana\n5. ___ milk\n6. ___ bread\n7. ___ cup of tea",
          answer: "1. an apple\n2. an egg\n3. some water\n4. a banana\n5. some milk\n6. some bread\n7. a cup of tea",
        },
        {
          id: "speak-1",
          title: "Назови продукты и напитки",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух 5 напитков (water, tea, coffee, milk, juice) и 5 продуктов (bread, cheese, egg, fish, apple). Затем скажи, что ты пьёшь утром и днём: I drink tea in the morning. I drink water in the afternoon. Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 8 слов из таблицы и напиши 5 из них (water, tea, bread, cheese, apple). Через 3 дня посмотри на еду дома и назови по-английски 5 продуктов и напитков, повтори a / an / some: an apple, an egg, some water, some bread, a cup of tea.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-04",
      title: "Что это? — What's this?",
      summary:
        "What's this? — It's a book. / What's that? — It's a car. This и that, ответ It's a/an…, обязательный артикль и вопросы о нескольких предметах (What are these? — They're books.).",
      blocks: [
        {
          type: "paragraph",
          text: "Вопрос «Что это?» по-английски звучит так: What's this? /wɒts ˈðɪs/ — о предмете рядом и What's that? /wɒts ˈðæt/ — о предмете вдали. Ответ строится просто: It's + a/an + предмет. It's a book. — «Это книга.» It's a phone. — «Это телефон.» It's an apple. — «Это яблоко.»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["What's this?", "Что это? (рядом)", "this /ðɪs/ — этот"], audio: ["What's this?"] },
            { cells: ["What's that?", "Что это там? (вдали)", "that /ðæt/ — тот"], audio: ["What's that?"] },
            { cells: ["It's a book.", "Это книга.", "ответ: It's + a + предмет"], audio: ["It's a book."] },
            { cells: ["It's an apple.", "Это яблоко.", "an — перед гласным звуком"], audio: ["It's an apple."] },
            { cells: ["This is a phone.", "Это телефон (вот он).", "This is… — указываем на предмет"], audio: ["This is a phone."] },
            { cells: ["That is a car.", "То — машина (вон там).", "That is… — о предмете вдали"], audio: ["That is a car."] },
            { cells: ["What are these?", "Что это? (о нескольких)", "these /ðiːz/ — эти"], audio: ["What are these?"] },
            { cells: ["They're books.", "Это книги.", "They're = They are; books с -s"], audio: ["They're books."] },
          ],
        },
        {
          type: "note",
          text: "This, that, it. «Это» по-английски — не одно слово. This — «этот» (предмет рядом): What's this? — It's a book. That — «тот» (предмет вдали): What's that? — It's a car. А в ответе на вопрос о предмете говорят it: It's a book. (не «This is a book» в коротком ответе, хотя This is a book. тоже правильное предложение).",
        },
        {
          type: "note",
          text: "Артикль a/an в ответе обязателен: It's a pen. It's a chair. It's a key. It's an egg. It's an apple. Не говори «It's pen» или «It's apple» — без артикля ответ звучит неправильно. Выбор a или an зависит от первого звука слова: a book, a car, a phone — но an apple, an egg, an orange, an old book.",
        },
        {
          type: "note",
          text: "О нескольких предметах: What are these? — «Что это?» (об этих, рядом) — They're books. — «Это книги.» What are those? — «Что то?» (о тех, вдали) — They're cars. — «Это машины.» В ответе множественное число с -s: books, cars, pens.",
        },
        {
          type: "note",
          text: "Произношение: What's /wɒts/ — w губы трубочкой; this /ðɪs/, that /ðæt/, these /ðiːz/, those /ðəʊz/ — все начинаются со звонкого /ð/ (язык между зубами, с голосом), не с русского «з»; It's /ɪts/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: What's this?",
          questions: [
            {
              prompt: "Как спросить «Что это?» (о предмете рядом)?",
              options: ["What's this?", "What's that?", "What this?", "What colour is it?"],
              correct: 0,
            },
            {
              prompt: "Как ответить на What's this? (книга)?",
              options: ["It's a book.", "It's book.", "This book.", "It's books."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «Это яблоко»?",
              options: ["It's a apple.", "It's an apple.", "It's apple.", "It's some apple."],
              correct: 1,
            },
            {
              prompt: "Что значит What's that?",
              options: ["Что это? (рядом)", "Что это там? (вдали)", "Где это?", "Который час?"],
              correct: 1,
            },
            {
              prompt: "Вставь нужное слово: This ___ a phone.",
              options: ["is", "are", "am", "—"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы и ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на звук /ð/ в this / that (язык между зубами) и на артикль a/an в ответах: It's a book. It's an apple.",
          audio: ["What's this?", "What's that?", "It's a book.", "It's a pen.", "It's an apple.", "It's a phone.", "This is a chair.", "That is a car."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Ответь на вопрос: What's this?",
          kind: "write",
          duration: "~4 мин",
          body: "Ответь на вопрос What's this? по-английски (It's a… / It's an…):\n1. книга (book)\n2. ручка (pen)\n3. яйцо (egg)\n4. стул (chair)\n5. сумка (bag)\n6. окно (window)\n7. стол (table)\n8. ключ (key)",
          answer: "1. It's a book.\n2. It's a pen.\n3. It's an egg.\n4. It's a chair.\n5. It's a bag.\n6. It's a window.\n7. It's a table.\n8. It's a key.",
        },
        {
          id: "check-1",
          title: "Вставь a или an",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски артиклем a или an:\n1. It's ___ book.\n2. It's ___ apple.\n3. It's ___ egg.\n4. It's ___ chair.\n5. It's ___ key.\n6. It's ___ orange.",
          answer: "1. a — It's a book.\n2. an — It's an apple.\n3. an — It's an egg.\n4. a — It's a chair.\n5. a — It's a key.\n6. an — It's an orange.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог «Что это?»",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— What's this?\n— It's a book.\n— What's that?\n— It's a car.\nЗатем возьми 5 предметов рядом (book, pen, phone, chair, window) и по очереди спрашивай о каждом: What's this? — It's a….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день задай вслух вопросы What's this? / What's that? о пяти предметах вокруг и ответь: It's a… / It's an…. Через 3 дня повтори разницу this / that и these / those: What's this? — It's a book. What are these? — They're books. И проверь себя: It's an apple. (an перед гласным).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-05",
      title: "Что я люблю есть и пить",
      summary:
        "I like tea. / I like apples. / I don't like coffee. / Do you like tea? — Yes, I do. / No, I don't. / She likes milk. — like + напитки без артикля и продукты во множественном числе, like и love, Would you like…?",
      blocks: [
        {
          type: "paragraph",
          text: "Рассказать о любимой еде просто: I like tea. — «Я люблю чай.» I like apples. — «Я люблю яблоки.» I don't like coffee. — «Я не люблю кофе.» Спросить о вкусах: Do you like tea? — «Ты любишь чай?»; ответ: Yes, I do. / No, I don't. Если что-то очень нравится, говорят love: I love apples! — «Я обожаю яблоки!»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["I like tea.", "Я люблю чай.", "напиток — без артикля"], audio: ["I like tea."] },
            { cells: ["I like apples.", "Я люблю яблоки.", "продукты во множественном числе: apples"], audio: ["I like apples."] },
            { cells: ["I like bread and cheese.", "Я люблю хлеб и сыр.", "два продукта через and"], audio: ["I like bread and cheese."] },
            { cells: ["I don't like coffee.", "Я не люблю кофе.", "отрицание: don't like"], audio: ["I don't like coffee."] },
            { cells: ["I like tea, but I don't like coffee.", "Я люблю чай, но не люблю кофе.", "but /bʌt/ — но"], audio: ["I like tea, but I don't like coffee."] },
            { cells: ["Do you like tea?", "Ты любишь чай?", "вопрос о предпочтениях"], audio: ["Do you like tea?"] },
            { cells: ["Yes, I do. / No, I don't.", "Да. / Нет.", "краткий ответ"], audio: ["Yes, I do.", "No, I don't."] },
            { cells: ["She likes milk. / He likes apples.", "Она любит молоко. / Он любит яблоки.", "для he / she: likes с -s"], audio: ["She likes milk.", "He likes apples."] },
          ],
        },
        {
          type: "note",
          text: "С артиклями и без. Напитки и неисчисляемые продукты — без артикля: I like tea. I like milk. I like bread. (не «I like a tea»). Фрукты и другие исчисляемые продукты — во множественном числе, когда говорим о них вообще: I like apples. I like eggs. I like bananas. (не «I like apple» в значении «люблю яблоки»).",
        },
        {
          type: "note",
          text: "Like и love. Like — «нравится, люблю»: I like tea. Love — «очень люблю, обожаю»: I love apples! Оба глагола работают одинаково, но с he / she / it добавляется -s: She likes milk. He loves fish. Не говори «She like milk».",
        },
        {
          type: "note",
          text: "Do you like…? или Would you like…? Do you like tea? — «Ты любишь чай?» (о предпочтениях вообще; ответ: Yes, I do. / No, I don't.). Would you like some tea? — «Хочешь чая?» (вежливое предложение угостить; ответ: Yes, please. / No, thanks.). Не путай эти вопросы — они звучат похоже, но значат разное.",
        },
        {
          type: "note",
          text: "Произношение: like /laɪk/ — дифтонг /aɪ/; apples /ˈæplz/ — два слога, на конце /z/; tea /tiː/; coffee /ˈkɒfi/ — ударение на первый слог; bread /bred/; cheese /tʃiːz/; milk /mɪlk/; but /bʌt/; likes /laɪks/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: I like…",
          questions: [
            {
              prompt: "Как сказать «Я люблю чай»?",
              options: ["I like tea.", "I like a tea.", "I like teas.", "I likes tea."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я люблю яблоки»?",
              options: ["I like apples.", "I like apple.", "I like an apples.", "I like a apples."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я не люблю кофе»?",
              options: ["I don't like coffee.", "I not like coffee.", "I don't likes coffee.", "I like not coffee."],
              correct: 0,
            },
            {
              prompt: "Что ответить на Do you like milk? (нет)",
              options: ["No, I'm not.", "No, I don't.", "No, I haven't.", "No, I like."],
              correct: 1,
            },
            {
              prompt: "Что сказать, если хочешь угостить гостя чаем?",
              options: ["Would you like some tea?", "Do you like tea?", "You like tea?", "Are you tea?"],
              correct: 0,
              explain: "Would you like…? — «Хочешь…?» (предложение); Do you like…? — «Ты любишь…?» (о предпочтениях).",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о еде",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание: I like tea. (без артикля), I like apples. (множественное число), She likes milk. (likes с -s).",
          audio: ["I like tea.", "I like apples.", "I like bread and cheese.", "I don't like coffee.", "I like tea, but I don't like coffee.", "Do you like tea?", "Yes, I do.", "No, I don't.", "She likes milk."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Напиши о своих любимых продуктах",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради 4–5 предложений о том, что ты любишь и не любишь есть и пить, по образцу: I like… I love… I don't like… I like…, but I don't like…. Затем прочитай вслух.",
          answer: "Пример: I like tea. I like apples and bananas. I love cheese. I don't like coffee. I like tea, but I don't like milk.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Я люблю чай. (I like tea. / I like a tea. / I like teas.)\n2. Я люблю яблоки. (I like apples. / I like apple. / I like an apples.)\n3. Я не люблю кофе. (I don't like coffee. / I not like coffee. / I don't likes coffee.)\n4. Ты любишь молоко? (Do you like milk? / You like milk? / Are you like milk?)\n5. Она любит сыр. (She likes cheese. / She like cheese. / She likes a cheese.)",
          answer: "1. I like tea.\n2. I like apples.\n3. I don't like coffee.\n4. Do you like milk?\n5. She likes cheese.",
        },
        {
          id: "speak-1",
          title: "Расскажи о еде и спроси друга",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух 3 раза: I like tea. I like apples. I love cheese! I don't like coffee. I like tea, but I don't like coffee. Затем задай 4 вопроса о еде (Do you like tea? Do you like apples? Do you like coffee? Do you like fish?) и кратко ответь на каждый: Yes, I do. / No, I don't.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 4 предложения о любимых и нелюбимых продуктах с like / love / don't like и прочитай их вслух. Через 3 дня составь 5 вопросов Do you like…? о еде и напитках и кратко ответь на них; повтори: I like tea. (без артикля), I like apples. (мн. число), She likes milk. (likes с -s).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-06",
      title: "Я голоден / Я хочу пить: I'm hungry. / I'm thirsty.",
      summary:
        "I'm hungry. (Я голоден.) / I'm thirsty. (Я хочу пить.) / Are you hungry? — Yes, I am. / No, I'm not. / He's hungry. / She's thirsty. — без артикля, глагол be и связка с просьбой.",
      blocks: [
        {
          type: "paragraph",
          text: "Если ты хочешь есть, скажи I'm hungry. /aɪm ˈhʌŋɡri/ — «Я голоден / голодна». Если хочешь пить — I'm thirsty. /aɪm ˈθɜːsti/ — «Я хочу пить» (дословно «я испытываю жажду»). Это простые и естественные фразы: не нужно говорить «I want to eat» или «I have hunger».",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["I'm hungry.", "Я голоден / голодна (хочу есть).", "hungry /ˈhʌŋɡri/"], audio: ["I'm hungry."] },
            { cells: ["I'm thirsty.", "Я хочу пить.", "thirsty /ˈθɜːsti/ — th глухой"], audio: ["I'm thirsty."] },
            { cells: ["Are you hungry?", "Ты голоден / голодна?", "вопрос с are"], audio: ["Are you hungry?"] },
            { cells: ["Yes, I am. / No, I'm not.", "Да. / Нет.", "краткий ответ"], audio: ["Yes, I am.", "No, I'm not."] },
            { cells: ["Are you thirsty?", "Ты хочешь пить?", "вопрос с are"], audio: ["Are you thirsty?"] },
            { cells: ["He's hungry. / She's thirsty.", "Он голоден. / Она хочет пить.", "He's = He is, She's = She is"], audio: ["He's hungry.", "She's thirsty."] },
            { cells: ["I'm fine. / I'm tired.", "Я в порядке. / Я устал(а).", "другие состояния"], audio: ["I'm fine.", "I'm tired."] },
            { cells: ["I'm hungry. Can I have some bread, please?", "Я голоден. Можно мне хлеба, пожалуйста?", "связка с вежливой просьбой (раздел 7)"], audio: ["I'm hungry. Can I have some bread, please?"] },
          ],
        },
        {
          type: "note",
          text: "I'm = I am. Глагол be в английском обязателен: I'm hungry. (не «I hungry»), He's hungry. (не «He hungry»), Are you hungry? (не «You hungry?»). Артикль a не нужен: I'm hungry. (не «I'm a hungry»).",
        },
        {
          type: "note",
          text: "Hungry или thirsty? Hungry — «голодный», хочешь есть (еда, food): I want some bread. I'm hungry. Thirsty — «хочу пить» (питьё, drink): I want some water. I'm thirsty. Слова легко перепутать, поэтому запомни: hungry — про еду, thirsty — про воду.",
        },
        {
          type: "note",
          text: "«Я хочу есть» по-английски — I'm hungry. (дословно «я голоден»), а не «I want to eat» (это звучит прямолинейно, как требование). «Я хочу пить» — I'm thirsty. Связка с вежливой просьбой: I'm hungry. Can I have some bread, please? — «Я хочу есть. Можно мне хлеба, пожалуйста?» I'm thirsty. Can I have some water, please? — «Я хочу пить. Можно мне воды, пожалуйста?»",
        },
        {
          type: "note",
          text: "Произношение: hungry /ˈhʌŋɡri/ — в середине /ŋɡ/ (как в English), ударение на первый слог; thirsty /ˈθɜːsti/ — начинается с глухого /θ/ (язык между зубами, без голоса; не «сёрсти» и не «тёрсти»), долгий /ɜː/; tired /ˈtaɪəd/ (BrE); fine /faɪn/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: hungry и thirsty",
          questions: [
            {
              prompt: "Что значит I'm hungry?",
              options: ["Я хочу пить.", "Я хочу есть.", "Я устал(а).", "Я в порядке."],
              correct: 1,
            },
            {
              prompt: "Что значит I'm thirsty?",
              options: ["Я голоден.", "Я хочу пить.", "Мне холодно.", "Я счастлив."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Он голоден»?",
              options: ["He's hungry.", "He hungry.", "His hungry.", "He's a hungry."],
              correct: 0,
            },
            {
              prompt: "— Are you thirsty? — Нет. Выбери ответ.",
              options: ["No, I'm not.", "No, I don't.", "No, I haven't.", "No, I am."],
              correct: 0,
            },
            {
              prompt: "Какой звук в начале слова thirsty?",
              options: ["/θ/ глухой", "/ð/ звонкий", "/t/", "/s/"],
              correct: 0,
              explain: "thirsty /ˈθɜːsti/ — th глухой /θ/, язык между зубами.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о голоде и жажде",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за произношением: hungry /ˈhʌŋɡri/ (с /ŋɡ/), thirsty /ˈθɜːsti/ (th глухой, язык между зубами), Are you…? — голос вверх.",
          audio: ["I'm hungry.", "I'm thirsty.", "Are you hungry?", "Yes, I am.", "No, I'm not.", "Are you thirsty?", "He's hungry.", "She's thirsty.", "I'm tired."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь hungry или thirsty",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски словами hungry или thirsty:\n1. I want some water. I'm ___.\n2. I want a sandwich. I'm ___.\n3. The cat is ___. It wants some fish.\n4. It's hot. I'm ___.\n5. — Are you ___? — Yes, I am. I want some bread.",
          answer: "1. thirsty — I want some water. I'm thirsty.\n2. hungry — I want a sandwich. I'm hungry.\n3. hungry — The cat is hungry. It wants some fish.\n4. thirsty — It's hot. I'm thirsty.\n5. hungry — Are you hungry? — Yes, I am. I want some bread.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Я хочу есть. (I'm hungry. / I'm thirsty. / I have hunger.)\n2. Я хочу пить. (I'm thirsty. / I'm hungry. / I'm a thirsty.)\n3. Ты голоден? (Are you hungry? / You hungry? / Are you a hungry?)\n4. — Are you thirsty? — Нет. (No, I'm not. / No, I don't. / No, I am.)\n5. Он голоден. (He's hungry. / He hungry. / His hungry.)",
          answer: "1. I'm hungry.\n2. I'm thirsty.\n3. Are you hungry?\n4. No, I'm not.\n5. He's hungry.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог о голоде и жажде",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— Hi! Are you hungry?\n— Yes, I am.\n— Are you thirsty?\n— Yes, I am. I'm thirsty.\nЗатем скажи 4 предложения о себе и последи за интонацией вопросов: I'm hungry. I'm thirsty. I'm fine. I'm tired.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови вслух 5 фраз (I'm hungry. / I'm thirsty. / Are you hungry? / Yes, I am. / No, I'm not.) Через 3 дня разыграй диалог из задания «Разыграй диалог» и составь 4 предложения: I'm hungry. Can I have some bread, please? / I'm thirsty. Can I have some water, please? / He's hungry. / She's thirsty.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-07",
      title: "Вежливая просьба: Can I have…? / A cup of tea, please.",
      summary:
        "Can I have some water, please? / A cup of tea, please. / Can I have an apple, please? / A glass of water, please. — заказ и просьба, a / an / some, ответы Sure. Here you are. — Thank you! — You're welcome.",
      blocks: [
        {
          type: "paragraph",
          text: "Попросить еду или напиток можно двумя способами. Полная вежливая просьба: Can I have some water, please? — «Можно мне воды, пожалуйста?» Короткий заказ: A cup of tea, please. — «Чашку чая, пожалуйста.» Оба варианта звучат вежливо и естественно — выбирай тот, что удобнее.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["Can I have some water, please?", "Можно мне воды, пожалуйста?", "неисчисляемое: some water"], audio: ["Can I have some water, please?"] },
            { cells: ["A cup of tea, please.", "Чашку чая, пожалуйста.", "короткий заказ"], audio: ["A cup of tea, please."] },
            { cells: ["Can I have a cup of coffee, please?", "Можно чашку кофе, пожалуйста?", "полная форма"], audio: ["Can I have a cup of coffee, please?"] },
            { cells: ["Can I have some bread, please?", "Можно мне хлеба, пожалуйста?", "bread — неисчисляемое: some bread"], audio: ["Can I have some bread, please?"] },
            { cells: ["Can I have an apple, please?", "Можно мне яблоко, пожалуйста?", "apple исчисляемое: an apple"], audio: ["Can I have an apple, please?"] },
            { cells: ["A glass of water, please.", "Стакан воды, пожалуйста.", "glass /ɡlɑːs/ — стакан"], audio: ["A glass of water, please."] },
            { cells: ["Sure. Here you are.", "Конечно. Вот, пожалуйста.", "ответ на просьбу"], audio: ["Sure. Here you are."] },
            { cells: ["Thank you! — You're welcome.", "Спасибо! — Пожалуйста.", "благодарность и ответ"], audio: ["Thank you!", "You're welcome."] },
          ],
        },
        {
          type: "note",
          text: "A cup of… / a glass of…: чай и кофе — a cup of tea, a cup of coffee; вода и сок — a glass of water, a glass of juice. «Чашка» и «стакан» здесь считаются: одна чашка, два стакана — two cups of tea, two glasses of water.",
        },
        {
          type: "note",
          text: "Some, a или an? Неисчисляемые продукты и напитки — some: some water, some tea, some bread, some cheese, some soup, some milk. Исчисляемые — a/an: an apple, an egg, a banana, an orange, a cup of tea. Не говори «a water» или «a bread».",
        },
        {
          type: "note",
          text: "Вежливость. «Give me water!» звучит как приказ — так просить невежливо. Вежливо: Can I have some water, please? / A glass of water, please. / Could I have some water, please? (ещё вежливее). Не забывай please — оно делает просьбу мягкой.",
        },
        {
          type: "note",
          text: "Ответы. Когда тебе подают что-то, говорят Here you are. — «Вот, пожалуйста» (или Sure. Here you are. — «Конечно. Вот, пожалуйста»). Ты благодаришь: Thank you! / Thanks! В ответ слышишь: You're welcome. / No problem! Произношение: cup /kʌp/, glass /ɡlɑːs/ (BrE), water /ˈwɔːtə/, please /pliːz/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: заказ еды и напитков",
          questions: [
            {
              prompt: "Как вежливо попросить чашку чая?",
              options: ["A cup of tea, please.", "Tea!", "Give me tea.", "I have a tea."],
              correct: 0,
            },
            {
              prompt: "Как вежливо попросить воды?",
              options: ["Can I have some water, please?", "Give me water!", "Water!", "I like water."],
              correct: 0,
            },
            {
              prompt: "Что ответить, когда тебе говорят «Thank you!»?",
              options: ["You're welcome.", "Here you are.", "Sure.", "Yes, please."],
              correct: 0,
            },
            {
              prompt: "Что сказать, когда подаёшь что-то?",
              options: ["Here you are.", "You're welcome.", "No, thanks.", "Good night!"],
              correct: 0,
            },
            {
              prompt: "Вставь пропущенное: Can I have ___ apple, please?",
              options: ["a", "an", "some", "—"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вежливые просьбы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за интонацией вопроса (голос вверх) и за произношением: cup /kʌp/, glass /ɡlɑːs/, water /ˈwɔːtə/, please /pliːz/.",
          audio: ["Can I have some water, please?", "A cup of tea, please.", "Can I have a cup of coffee, please?", "Can I have some bread, please?", "Can I have an apple, please?", "A glass of water, please.", "Sure. Here you are.", "Thank you!", "You're welcome."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Собери заказ из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова по порядку и запиши фразы в тетрадь:\n1. cup / A / tea / of / please / ,\n2. have / Can / I / some water / please / , / ?\n3. glass / A / of / water / please / ,\n4. have / Can / I / an apple / please / , / ?\n5. some bread / Can / have / I / please / , / ?",
          answer: "1. A cup of tea, please.\n2. Can I have some water, please?\n3. A glass of water, please.\n4. Can I have an apple, please?\n5. Can I have some bread, please?",
        },
        {
          id: "check-1",
          title: "Вставь a, an или some",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски: a, an или some.\n1. Can I have ___ water, please?\n2. Can I have ___ apple, please?\n3. ___ cup of coffee, please.\n4. Can I have ___ bread, please?\n5. ___ glass of juice, please.\n6. Can I have ___ egg, please?",
          answer: "1. some water\n2. an apple\n3. A cup of coffee, please.\n4. some bread\n5. A glass of juice, please.\n6. an egg",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог в кафе",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалоги вслух по 3 раза:\n1. — Hello! Can I have a cup of tea, please? — Sure. Here you are. — Thank you! — You're welcome.\n2. — Can I have some water, please? — Of course. Here you are. — Thanks!\nЗатем закажи то, что любишь: A cup of coffee, please. / Can I have some juice, please?",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 4 просьбы из таблицы (Can I have some water, please? / A cup of tea, please. / Can I have an apple, please? / A glass of water, please.) и ответы Sure. Here you are. — Thank you! — You're welcome. Через 3 дня разыграй диалог в кафе без подсказки и повтори: some water, some bread — но an apple, a cup of tea.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "everyday-words-08",
      title: "Команды и просьбы на уроке",
      summary:
        "Open your book. Close your book. Read. Write. Listen. Repeat, please. Look. Stand up. Sit down. Listen and repeat. — понимаем и выполняем команды учителя, вежливое please и немые буквы в write и listen.",
      blocks: [
        {
          type: "paragraph",
          text: "На уроке английского учитель часто даёт короткие команды по-английски. Их нужно не только понимать на слух, но и уметь сказать самому: Open your book. — «Открой(те) книгу.» Read. — «Читай(те).» Write. — «Пиши(те).» Listen. — «Слушай(те).» Repeat, please. — «Повтори(те), пожалуйста.»",
        },
        {
          type: "table",
          headers: ["Команда", "Перевод", "Заметка"],
          rows: [
            { cells: ["Open your book.", "Открой(те) книгу.", "open /ˈəʊpən/"], audio: ["Open your book."] },
            { cells: ["Close your book.", "Закрой(те) книгу.", "close /kləʊz/ — звонкий /z/"], audio: ["Close your book."] },
            { cells: ["Read.", "Читай(те).", "read /riːd/ — долгий /iː/"], audio: ["Read."] },
            { cells: ["Write.", "Пиши(те).", "write /raɪt/ — w не читается"], audio: ["Write."] },
            { cells: ["Listen.", "Слушай(те).", "listen /ˈlɪsn/ — t не читается"], audio: ["Listen."] },
            { cells: ["Repeat, please.", "Повтори(те), пожалуйста.", "repeat /rɪˈpiːt/ — ударение на 2-й слог"], audio: ["Repeat, please."] },
            { cells: ["Look. / Look at me.", "Посмотри(те). / Посмотри(те) на меня.", "look /lʊk/"], audio: ["Look.", "Look at me."] },
            { cells: ["Stand up. / Sit down.", "Встань(те). / Сядь(те).", "stand up, sit down"], audio: ["Stand up.", "Sit down."] },
            { cells: ["Listen and repeat.", "Слушайте и повторяйте.", "главная команда на уроке"], audio: ["Listen and repeat."] },
          ],
        },
        {
          type: "note",
          text: "Повелительное наклонение. Команда в английском — это глагол без подлежащего: Open your book. / Read. / Write. / Listen. / Look. / Stand up. / Sit down. Слово please делает команду вежливой просьбой: Open your book, please. / Listen, please. / Repeat, please.",
        },
        {
          type: "note",
          text: "Your — «твой / ваш»: your book — «твоя / ваша книга», your notebook — «твоя / ваша тетрадь». Не говори «Open book» — нужен your: Open your book. Close your book.",
        },
        {
          type: "note",
          text: "Немые буквы: write /raɪt/ — буква w в начале не читается (как в who, wrong); listen /ˈlɪsn/ — буква t не читается (как в often); read /riːd/ — долгий /iː/, а в прошедшем времени read пишется так же, но читается /red/ (пока достаточно узнавать); close /kləʊz/ — в конце звонкий /z/.",
        },
        {
          type: "note",
          text: "Полезные связки: Listen and repeat. — «Слушайте и повторяйте.» Read and write. — «Читайте и пишите.» Open your book at page…? — «Откройте книгу на странице…» (пригодится позже). Stand up! / Sit down! — «Встаньте! / Сядьте!» — обычные команды в классе.",
        },
        {
          type: "quiz",
          title: "Проверь себя: команды на уроке",
          questions: [
            {
              prompt: "Что значит Open your book?",
              options: ["Закрой книгу.", "Открой книгу.", "Прочитай книгу.", "Возьми книгу."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Слушай и повторяй»?",
              options: ["Listen and repeat.", "Read and write.", "Stand up.", "Sit down."],
              correct: 0,
            },
            {
              prompt: "Что значит Repeat, please?",
              options: ["Повтори, пожалуйста.", "Читай, пожалуйста.", "Пиши, пожалуйста.", "Слушай, пожалуйста."],
              correct: 0,
            },
            {
              prompt: "В каком слове первая буква не читается?",
              options: ["read", "write", "repeat", "open"],
              correct: 1,
              explain: "write /raɪt/ — буква w в начале не читается (так же t не читается в listen).",
            },
            {
              prompt: "Как сказать «Сядь»?",
              options: ["Sit down.", "Stand up.", "Listen.", "Look."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори команды",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй команды 2–3 раза. Следи за произношением: write /raɪt/ (w не читается), listen /ˈlɪsn/ (t не читается), read /riːd/, close /kləʊz/.",
          audio: ["Open your book.", "Close your book.", "Read.", "Write.", "Listen.", "Repeat, please.", "Look at me.", "Stand up.", "Sit down.", "Listen and repeat."],
          repeat: "Повтори каждую команду 2 раза.",
        },
        {
          id: "write-1",
          title: "Переведи команды на английский",
          kind: "write",
          duration: "~4 мин",
          body: "Переведи команды на английский:\n1. Открой книгу.\n2. Закрой книгу.\n3. Читай.\n4. Пиши.\n5. Слушай и повторяй.\n6. Повтори, пожалуйста.\n7. Встань.\n8. Сядь.",
          answer: "1. Open your book.\n2. Close your book.\n3. Read.\n4. Write.\n5. Listen and repeat.\n6. Repeat, please.\n7. Stand up.\n8. Sit down.",
        },
        {
          id: "check-1",
          title: "Выбери подходящую команду",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери команду, которая подходит к ситуации, и проверь себя по ответу.\n1. Учитель хочет, чтобы ты открыл(а) книгу. (Open your book. / Close your book. / Stand up.)\n2. Учитель хочет, чтобы ты слушал(а). (Listen. / Write. / Read.)\n3. Учитель просит повторить. (Repeat, please. / Read, please. / Open, please.)\n4. Учитель хочет, чтобы ты записал(а) слова. (Write. / Listen. / Sit down.)\n5. Учитель хочет, чтобы ты прочитал(а) текст. (Read. / Write. / Stand up.)\n6. Учитель хочет, чтобы ты закрыл(а) книгу. (Close your book. / Open your book. / Look at me.)",
          answer: "1. Open your book.\n2. Listen.\n3. Repeat, please.\n4. Write.\n5. Read.\n6. Close your book.",
        },
        {
          id: "speak-1",
          title: "Представь, что ты учитель",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух команды для класса 3 раза, а потом сам(а) выполни их: Open your book. Read. Write. Listen. Repeat, please. Stand up. Sit down. Close your book. Следи за вежливой интонацией в Repeat, please.",
        },
        {
          id: "teacher-1",
          title: "Выполни команды преподавателя",
          kind: "teacher",
          duration: "~3 мин",
          body: "Попроси преподавателя (или друга) давать команды из таблицы в случайном порядке: Open your book! Read! Write! Listen! Repeat, please! Stand up! Sit down! Close your book! — а ты выполняй их без подсказки. Потом поменяйтесь ролями: командуй ты, а преподаватель пусть проверит произношение write, listen, read, repeat.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 6 команд (Open your book. / Close your book. / Read. / Write. / Listen. / Repeat, please.) и проверь правописание write и listen. Через 3 дня пусть кто-то даёт тебе эти команды по-английски, а ты выполняй их; потом поменяйтесь ролями. Повтори: please делает команду вежливой просьбой (Repeat, please.).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },
  ],
};
