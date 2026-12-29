// Урок B1.1 · Тема «Аренда жилья и бытовые дела» (home-living).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const HOME_LIVING_LESSON: CourseLesson = {
  slug: "home-living",
  title: "Аренда жилья и бытовые дела",
  subtitle:
    "Повторяем артикли в разговоре о доме и городе, учимся говорить об аренде жилья, поломках и ремонте, бытовой технике и домашних обязанностях, описывать квартиру и район и писать объявление о сдаче жилья.",
  sections: [
    {
      itemId: "b1a-home-living-01",
      title: "Артикли a / an, the и нулевой артикль в разговоре о доме и городе",
      summary: "Повторяем, когда ставить a / an, the или не ставить артикль вообще, когда говорим о доме, квартире и районе.",
      blocks: [
        p(
          "В разговоре о доме и городе артикли встречаются в каждом предложении. Важно различать три случая: неопределённый артикль a / an (один из многих, впервые упоминаем), определённый the (тот самый, уже известный или единственный) и отсутствие артикля (нулевой артикль) с обобщениями и в устойчивых выражениях.",
        ),
        table(
          ["Ситуация", "Артикль", "Пример"],
          [
            ["Первое упоминание предмета", "a / an", "There is a park near my house."],
            ["Повторное упоминание", "the", "The park is very big."],
            ["Предмет или место известно собеседнику", "the", "Could you close the door, please?"],
            ["Обобщение: мн. число, неисчисляемое", "нулевой", "I like modern houses. Water is important for life."],
            ["Устойчивые выражения с by, at home, go to school", "нулевой", "I go to school by bus. My dad is at home."],
          ],
        ),
        note(
          "Артикль ставится перед прилагательным, а не перед существительным: a big flat, an old house, the small kitchen. Перед гласным ЗВУКОМ (не буквой) — an: an attic, an hour. Сравни: an hour /əʊə/ — h не читается, но a house /haʊs/ — h читается.",
        ),
        list([
          "There is a park near my house. The park is very big. — Рядом с моим домом есть парк. Парк очень большой.",
          "I live in a flat. The flat is on the third floor. — Я живу в квартире. Квартира на третьем этаже.",
          "We have a cat. The cat sleeps in the kitchen. — У нас есть кошка. Кошка спит на кухне.",
          "I go to school by bus. — Я езжу в школу на автобусе (устойчивое выражение, без артикля).",
          "She is at home. — Она дома. / I go to bed at ten. — Я ложусь спать в десять.",
        ]),
        quiz(
          [
            q("I live in ___ flat. ___ flat is on the third floor.", ["a / The", "the / A", "a / A", "the / The"], 0, "Первое упоминание — a flat, повторное — the flat."),
            q("Как правильно сказать «Я езжу в школу на автобусе»?", ["I go to school by a bus.", "I go to school by bus.", "I go to the school by bus.", "I go to school on bus."], 1, "С транспортом: by bus, by car, by train — без артикля."),
            q("There is ___ old bookcase in my room.", ["a", "an", "the", "—"], 1, "Old начинается с гласного звука, поэтому a → an."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь a, an, the или —",
          "write",
          "~3 мин",
          "Вставь нужный артикль (a, an, the) или поставь «—», если артикль не нужен:\n1. We have ___ cat. ___ cat is white.\n2. I live in ___ old house near ___ park.\n3. My brother goes to ___ school by ___ bus.\n4. There is ___ attic and ___ basement in our house.\n5. ___ water in ___ kitchen is cold.\n6. She is at ___ home now.",
          {
            answer:
              "1. a, The\n2. an, the\n3. —, —\n4. an, a\n5. The, the\n6. —",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки с артиклями",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка с артиклем. Исправь её:\n1. I have a dog. Dog is very friendly.\n2. There is an big wardrobe in my room.\n3. I go to school by a bus.\n4. She is an hour late for the dinner.\n5. We live in the flat on the fifth floor.",
          {
            answer:
              "1. I have a dog. The dog is very friendly.\n2. There is a big wardrobe in my room.\n3. I go to school by bus.\n4. She is an hour late for dinner.\n5. We live in a flat on the fifth floor.",
          },
        ),
        task(
          "speak-1",
          "Опиши свою комнату",
          "speak",
          "~2 мин",
          "Скажи 4–5 предложений о своей комнате: сначала назови предметы с a / an (There is a…), потом скажи о них с the (The… is…).",
          {
            audio: [
              "There is a desk and a big window in my room.",
              "The desk is next to the window.",
              "There is an old armchair in the corner.",
              "The armchair is very comfortable.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-02",
      title: "Артикль the с уникальными объектами и местами в городе",
      summary: "Запоминаем, когда the обязателен: единственные в мире вещи (the sun, the sky) и привычные места в городе (the bank, the station, the cinema).",
      blocks: [
        p(
          "С предметами и местами, которые единственны в своём роде или в данной ситуации, всегда употребляется определённый артикль the. Это солнце и небо, центр города, а также привычные места, о которых мы говорим без уточнения: банк, станция, кинотеатр, магазины, врач.",
        ),
        table(
          ["Группа", "Примеры", "Пример в предложении"],
          [
            ["Единственные в мире или в данной ситуации", "the sun, the sky, the moon, the world, the weather", "The sun is shining. The sky is blue."],
            ["Места в городе", "the city centre, the bank, the station, the post office", "I'm going to the bank. Is the station far from here?"],
            ["Развлечения и услуги", "the cinema, the theatre, the doctor's, the hairdresser's", "Shall we go to the cinema tonight?"],
            ["Части света и стороны", "the north, the south, the left, the right", "The bank is on the left."],
            ["Единственное в доме", "the door, the kitchen, the bathroom", "Close the door, please."],
          ],
        ),
        note(
          "Сравни: go to school — учиться, go to the school — идти в здание школы (например, к родителям на собрание); go to bed — спать, go to the doctor — к врачу. В выражении at home артикля нет, а в go to the cinema — есть.",
        ),
        list([
          "The weather is nice today. — Сегодня хорошая погода.",
          "What's the time? — Который час?",
          "I live in the city centre. — Я живу в центре города.",
          "The supermarket is on the right. — Супермаркет справа.",
          "The shops close at nine. — Магазины закрываются в девять.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о погоде.", ["Sun is shining today.", "The sun is shining today.", "A sun is shining today.", "Sun shines today."], 1, "Sun — единственное в своём роде, поэтому the sun."),
            q("Куда ты идёшь, если хочешь снять деньги? — I'm going to ___.", ["a bank", "bank", "the bank", "the banks"], 2, "Привычное место в городе — the bank."),
            q("My mum is a teacher. She goes to ___ every morning to work.", ["the school", "a school", "school", "schools"], 0, "Она идёт в здание школы на работу, поэтому the school. Go to school без артикля — «учиться»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь the там, где нужно",
          "write",
          "~3 мин",
          "Вставь the, где это необходимо, или напиши «—»:\n1. ___ sky is grey today.\n2. I'm going to ___ station to meet my aunt.\n3. Let's meet at ___ cinema at seven.\n4. My grandfather goes to ___ bed at ten.\n5. The bank is on ___ left.\n6. We usually do our shopping in ___ city centre.",
          { answer: "1. The\n2. the\n3. the\n4. —\n5. the\n6. the" },
        ),
        task(
          "speak-1",
          "Куда ты собираешься?",
          "speak",
          "~2 мин",
          "Скажи 4 предложения, куда ты обычно ходишь в своём городе: the bank, the station, the cinema, the supermarket, the doctor's. Не забудь артикль the.",
          {
            audio: [
              "I'm going to the station to meet my friend.",
              "We often go to the cinema on Saturdays.",
              "My dad is at the bank now.",
              "The supermarket is on the left.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и закончи предложения",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Какое слово пропущено: the sun, the sky, the city centre или the cinema?",
          {
            audio: [
              "Look! The sun is shining. Let's go for a walk.",
              "The sky is full of stars tonight.",
              "There are a lot of shops in the city centre.",
              "Shall we go to the cinema this evening?",
            ],
            answer: "1. the sun\n2. the sky\n3. the city centre\n4. the cinema",
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-03",
      title: "Говорим о жилье и аренде",
      summary: "Осваиваем слова для аренды жилья: landlord, tenant, flatmate, rent, deposit, furnished, estate agent, utility bills.",
      blocks: [
        p(
          "Если ты снимаешь жильё, тебе понадобятся слова landlord (арендодатель), tenant (арендатор), flatmate (сосед по квартире), rent (арендная плата) и deposit (залог). Квартира может быть furnished (с мебелью) или unfurnished (без мебели), а искать её помогают estate agent и объявления.",
        ),
        table(
          ["Слово / фраза", "Значение", "Пример"],
          [
            ["landlord", "арендодатель, хозяин квартиры", "Our landlord is very friendly."],
            ["tenant", "арендатор, съёмщик", "The tenants pay the rent on the first day of the month."],
            ["flatmate", "сосед по квартире", "My flatmate and I share the kitchen."],
            ["rent", "арендная плата; снимать", "The rent is 700 pounds a month."],
            ["deposit", "залог (возвращается при выезде)", "We paid a deposit of one month's rent."],
            ["furnished / unfurnished", "с мебелью / без мебели", "We're looking for a furnished flat."],
            ["estate agent", "агент по недвижимости", "The estate agent showed us two flats."],
            ["utility bill", "счёт за коммунальные услуги", "Water and electricity are not included, so we pay the utility bills."],
          ],
        ),
        note(
          "Различай: to rent a flat — снимать квартиру, to let a flat — сдавать квартиру (в Британии). Арендная плата: the rent is 700 pounds a month. коммунальные услуги: bills included — «счета включены» или not included — «не включены».",
        ),
        list([
          "We are looking for a two-room flat in the city centre. — Мы ищем двухкомнатную квартиру в центре города.",
          "The rent is 900 pounds a month, bills included. — Аренда — 900 фунтов в месяц, счета включены.",
          "How much is the deposit? — Какой размер залога?",
          "We are moving in on the first of September. — Мы въезжаем первого сентября.",
          "I share a flat with two students. — Я снимаю квартиру вместе с двумя студентами.",
        ]),
        quiz(
          [
            q("Кто такой landlord?", ["Жилец, который снимает квартиру", "Хозяин квартиры, который сдаёт её", "Сосед по квартире", "Агент по недвижимости"], 1, "Landlord — арендодатель, хозяин жилья; tenant — арендатор."),
            q("В объявлении написано: «Furnished flat». Что это значит?", ["Квартира без мебели", "Квартира с мебелью", "Квартира с оплаченными счетами", "Квартира на первом этаже"], 1, "Furnished — меблированная, с мебелью; unfurnished — без мебели."),
            q("Ты платишь 700 фунтов в месяц за съём квартиры. Как называется эта плата?", ["deposit", "rent", "bill", "fine"], 1, "Арендная плата — rent. Deposit — это залог, он обычно возвращается."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай объявление об аренде",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай объявление. Ответь на вопросы: 1) Сколько комнат в квартире? 2) Сколько стоит аренда? 3) Квартира с мебелью или без? 4) Включены ли счета?",
          {
            audio: [
              "A bright two-room flat is available in the city centre. The rent is 800 pounds a month, bills included. The flat is furnished and has a big balcony.",
            ],
            answer: "1. Две комнаты.\n2. 800 фунтов в месяц.\n3. С мебелью (furnished).\n4. Да, счета включены (bills included).",
          },
        ),
        task(
          "write-1",
          "Заполни пропуски словами об аренде",
          "write",
          "~3 мин",
          "Вставь подходящие слова: rent, deposit, landlord, flatmate, furnished, utility bills.\n1. Our ___ lives next door and always helps us.\n2. My ___ is a student from my university.\n3. We pay the ___ on the first day of every month.\n4. The flat is ___ — there is a sofa, a bed and a wardrobe.\n5. Electricity and water are expensive, so we try to save on ___.\n6. You get the ___ back when you move out.",
          {
            answer:
              "1. landlord\n2. flatmate\n3. rent\n4. furnished\n5. utility bills\n6. deposit",
          },
        ),
        task(
          "speak-1",
          "Ты ищешь квартиру",
          "speak",
          "~3 мин",
          "Представь, что ты звонишь агенту по недвижимости. Спроси о квартире: сколько комнат, есть ли мебель, сколько стоит аренда, включены ли счета, какой залог.",
          {
            audio: [
              "Hello, I'm calling about the flat in the city centre. How many rooms are there?",
              "Is the flat furnished?",
              "How much is the rent? Are the bills included?",
              "How much is the deposit?",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-04",
      title: "Проблемы в доме и ремонт",
      summary: "Описываем поломки и протечки (The tap is leaking. The heating isn't working.) и говорим, кого вызвать: plumber, electrician.",
      blocks: [
        p(
          "В доме всегда может что-то сломаться: течёт кран, не работает отопление, перегорел свет. Чтобы описать проблему, используем Present Continuous (действие происходит сейчас) или Present Perfect (результат): The tap is leaking. The lights have gone out. Затем говорим, что нужно сделать и кого вызвать.",
        ),
        table(
          ["Проблема", "Как сказать", "Кого вызвать"],
          [
            ["Течёт кран", "The tap is leaking.", "a plumber"],
            ["Не работает отопление", "The heating isn't working.", "a heating engineer / a plumber"],
            ["Сломана стиральная машина", "The washing machine is broken.", "a repairman / an electrician"],
            ["Погас свет", "The lights have gone out.", "an electrician"],
            ["Течёт крыша", "The roof is leaking.", "a builder / a roofer"],
            ["Забита раковина", "The sink is blocked.", "a plumber"],
          ],
        ),
        note(
          "Полезные глаголы: to leak — протекать, to repair / to fix — чинить, to decorate — делать ремонт (красить, клеить обои), to renovate — ремонтировать, обновлять. Фраза «нам нужно вызвать сантехника» — We need to call a plumber (need + to + глагол).",
        ),
        list([
          "The tap in the kitchen is leaking. Can you turn it off? — На кухне течёт кран. Можешь его закрыть?",
          "The heating isn't working, and the house is very cold. — Отопление не работает, и в доме очень холодно.",
          "We need to call a plumber. — Нам нужно вызвать сантехника.",
          "The radiator in my room is broken. — Радиатор в моей комнате сломан.",
          "We are decorating the living room this weekend. — Мы в эти выходные делаем ремонт в гостиной.",
        ]),
        quiz(
          [
            q("Из крана на кухне течёт вода. Как сказать это по-английски?", ["The tap is leaking.", "The tap is repairing.", "The tap is decorating.", "The tap has water."], 0, "The tap is leaking — «кран течёт»."),
            q("В доме не работает отопление, и стало холодно. Кого разумнее вызвать?", ["an electrician", "a plumber or a heating engineer", "an estate agent", "a flatmate"], 1, "Отопление и радиаторы — это plumber / heating engineer."),
            q("The lights have gone out. What do we need to do?", ["call an electrician", "call a plumber", "decorate the room", "turn off the tap"], 0, "Свет погас — нужен электрик."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши проблемы и предложи решение",
          "write",
          "~3 мин",
          "Напиши, что случилось, и кого нужно вызвать:\n1. Вода под раковиной. (the sink / leak)\n2. Не работает отопление. (the heating / not work)\n3. Погас свет. (the lights / go out)\n4. Радиатор в спальне не греет. (the radiator / cold)",
          {
            answer:
              "1. The sink is leaking. We need to call a plumber.\n2. The heating isn't working. We need to call a plumber.\n3. The lights have gone out. We need to call an electrician.\n4. The radiator in the bedroom isn't working. The room is very cold.",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки в предложениях о проблемах в доме:\n1. The tap is leak.\n2. The heating not is working.\n3. We need call a plumber.\n4. The lights has gone out.\n5. The roof is leaking, so we need call a builder.",
          {
            answer:
              "1. The tap is leaking.\n2. The heating isn't working.\n3. We need to call a plumber.\n4. The lights have gone out.\n5. The roof is leaking, so we need to call a builder.",
          },
        ),
        task(
          "speak-1",
          "Позвони арендодателю",
          "speak",
          "~2 мин",
          "Представь, что у тебя в квартире течёт кран и не работает отопление. Позвони арендодателю и вежливо объясни проблему. Используй фразы из таблицы.",
          {
            audio: [
              "Hello, Mr Brown. This is Kate, your tenant.",
              "The tap in the kitchen is leaking.",
              "The heating isn't working either, and the flat is very cold.",
              "Could you call a plumber, please?",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-05",
      title: "Бытовая техника и предметы обихода",
      summary: "Называем бытовую технику и предметы обихода: washing machine, dishwasher, fridge, vacuum cleaner, iron, kettle.",
      blocks: [
        p(
          "Бытовая техника (household appliances) делает нашу жизнь проще. В каждом доме есть стиральная машина, холодильник, утюг и пылесос, а на кухне — чайник, микроволновка и духовка. Для каждого прибора важно знать не только название, но и глагол, с которым он используется.",
        ),
        table(
          ["Прибор", "Перевод", "Что с ним делают"],
          [
            { cells: ["a washing machine", "стиральная машина", "do the washing / wash clothes"], audio: ["a washing machine", "I do the washing in the washing machine."] },
            { cells: ["a dishwasher", "посудомоечная машина", "load / unload the dishwasher"], audio: ["a dishwasher", "Please load the dishwasher."] },
            { cells: ["a fridge", "холодильник", "keep food in the fridge"], audio: ["a fridge", "Keep the milk in the fridge."] },
            { cells: ["a vacuum cleaner", "пылесос", "vacuum the carpet / the floor"], audio: ["a vacuum cleaner", "I vacuum the carpet with the vacuum cleaner."] },
            { cells: ["an iron", "утюг", "iron clothes / do the ironing"], audio: ["an iron", "The iron is on the ironing board."] },
            { cells: ["a kettle", "чайник (электрический)", "boil water in the kettle"], audio: ["a kettle", "Put some water in the kettle."] },
            { cells: ["a microwave", "микроволновая печь", "heat food in the microwave"], audio: ["a microwave", "Heat the soup in the microwave."] },
            { cells: ["an oven", "духовка", "bake / roast in the oven"], audio: ["an oven", "The pie is in the oven."] },
          ],
        ),
        note(
          "Слово iron — и существительное «утюг», и глагол «гладить»: I need to iron my shirt. «Пылесосить» — to vacuum /ˈvækjuːm/ или в британском английском to hoover. Не забывай артикль: a washing machine, an iron, an oven.",
        ),
        list([
          "The fridge is empty. Let's go shopping. — Холодильник пустой. Пойдём за покупками.",
          "I can't find the vacuum cleaner. Where is it? — Я не могу найти пылесос. Ты его не видишь?",
          "Could you put the kettle on? — Не мог бы ты поставить чайник?",
          "The dishwasher isn't working again. — Посудомоечная машина опять не работает.",
          "Be careful! The iron is still hot. — Осторожно! Утюг ещё горячий.",
        ]),
        quiz(
          [
            q("Какой прибор помогает помыть посуду автоматически?", ["a washing machine", "a dishwasher", "a fridge", "a kettle"], 1, "Dishwasher — посудомоечная машина; washing machine — стиральная машина."),
            q("Нужно погладить рубашку. Что тебе понадобится?", ["a vacuum cleaner", "an iron", "a kettle", "a microwave"], 1, "Iron — утюг; to iron — гладить."),
            q("Как правильно сказать «Я пылесошу ковёр пылесосом»?", ["I vacuum the carpet with a vacuum cleaner.", "I vacuum the carpet with a fridge.", "I vacuum cleaner the carpet.", "I do the vacuum cleaner the carpet."], 0, "To vacuum — пылесосить, vacuum cleaner — пылесос."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Угадай прибор",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай, что говорят люди. Напиши, о каком приборе идёт речь.",
          {
            audio: [
              "Put some water in it and boil it for tea.",
              "It keeps the food cold and fresh.",
              "You use it to clean the carpets.",
              "You can heat soup or pizza in it in two minutes.",
            ],
            answer: "1. a kettle\n2. a fridge\n3. a vacuum cleaner\n4. a microwave",
          },
        ),
        task(
          "write-1",
          "Вставь подходящий прибор",
          "write",
          "~3 мин",
          "Вставь слова из списка: washing machine, fridge, iron, kettle, oven, vacuum cleaner.\n1. I can't bake this cake — there's something wrong with the ___.\n2. The ___ is full. Don't put any more clothes in it.\n3. We need to buy milk — there's nothing in the ___.\n4. Don't put the ___ on the wet clothes — it's dangerous.\n5. Let's make some tea. I'll put the ___ on.\n6. My room is dirty. I'll use the ___.",
          {
            answer:
              "1. oven\n2. washing machine\n3. fridge\n4. iron\n5. kettle\n6. vacuum cleaner",
          },
        ),
        task(
          "speak-1",
          "Какая техника есть у тебя дома",
          "speak",
          "~2 мин",
          "Назови 5 приборов, которые есть у тебя дома, и скажи, для чего они нужны: I have… / We use it to…",
          {
            audio: [
              "We have a washing machine. We use it to wash our clothes.",
              "There is a microwave in our kitchen. We heat food in it.",
              "I use the vacuum cleaner to clean my room every Saturday.",
              "My dad puts the kettle on every morning.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-06",
      title: "Обязанности по дому",
      summary: "Говорим о домашних обязанностях: do the washing-up, take out the rubbish, walk the dog, share the chores.",
      blocks: [
        p(
          "Домашние обязанности (chores) есть в каждой семье. Кто-то моет посуду, кто-то выносит мусор, гуляет с собакой или гладит бельё. О своих обязанностях говорим с глаголами have to / has to (обязан, приходится) и словами every day, usually, after dinner.",
        ),
        table(
          ["Обязанность", "Английская фраза", "Пример"],
          [
            ["Мыть посуду", "do the washing-up / do the dishes", "I usually do the washing-up after dinner."],
            ["Гладить бельё", "do the ironing", "My sister does the ironing on Sundays."],
            ["Выносить мусор", "take out the rubbish", "It's your turn to take out the rubbish."],
            ["Гулять с собакой", "walk the dog", "I have to walk the dog every morning."],
            ["Пылесосить", "vacuum the floor", "We vacuum the floors at the weekend."],
            ["Заправлять кровать", "make the bed", "I make my bed every morning."],
            ["Поливать цветы", "water the plants", "Don't forget to water the plants."],
          ],
        ),
        note(
          "Обрати внимание на глаголы: do the washing-up, do the ironing, do the shopping, но make the bed. «Прибираться» — do the housework / do the chores. «Мы делим домашние обязанности» — We share the chores.",
        ),
        list([
          "I have to do the washing-up after dinner. — Мне приходится мыть посуду после ужина.",
          "We share the chores: I take out the rubbish and my sister walks the dog. — Мы делим обязанности: я выношу мусор, а сестра гуляет с собакой.",
          "Who is going to do the ironing today? — Кто сегодня будет гладить?",
          "Could you walk the dog, please? I'm busy. — Не мог бы ты погулять с собакой? Я занят.",
          "I don't have to cook on Fridays because we order pizza. — По пятницам мне не нужно готовить, потому что мы заказываем пиццу.",
        ]),
        quiz(
          [
            q("Выбери правильное выражение: «вынести мусор».", ["take out the rubbish", "take off the rubbish", "make the rubbish", "do the rubbish"], 0, "Take out the rubbish — вынести мусор."),
            q("Как правильно сказать «заправлять кровать»?", ["do the bed", "make the bed", "take the bed", "clean the bed up"], 1, "Заправлять кровать — make the bed."),
            q("It's your turn to ___ the dog.", ["do", "make", "walk", "take"], 2, "Гулять с собакой — walk the dog."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои домашние обязанности",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о своих домашних обязанностях: что ты делаешь обычно, что тебе приходится делать, чего ты не обязан(а) делать и как вы делите обязанности в семье.",
          {
            answer:
              "Образец: I have to make my bed every morning. After dinner I usually do the washing-up. My brother takes out the rubbish and walks the dog. I don't have to cook, but I can make a simple breakfast. We share the chores and help our parents.",
          },
        ),
        task(
          "speak-1",
          "Кто что делает дома",
          "speak",
          "~2 мин",
          "Расскажи вслух, кто в твоей семье что делает по дому: мама, папа, ты, брат или сестра. Используй usually, have to, every day.",
          {
            audio: [
              "My mum usually cooks dinner.",
              "I have to do the washing-up after dinner.",
              "My dad takes out the rubbish every evening.",
              "My sister does the ironing at the weekend.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди лишнее словосочетание",
          "check",
          "~2 мин",
          "В каждой строке одно словосочетание не подходит по смыслу (не является домашней обязанностью или не сочетается). Найди его:\n1. do the washing-up, do the ironing, do the dog, do the shopping\n2. walk the dog, feed the cat, take out the rubbish, sleep the dog\n3. make the bed, make the chores, make breakfast, make a cake",
          {
            answer:
              "1. do the dog (так не говорят; собаку — walk the dog)\n2. sleep the dog\n3. make the chores (правильно: do the chores)",
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-07",
      title: "Описываю свой дом или квартиру и район",
      summary: "Собираем рассказ из 6–7 предложений: где я живу, этаж, комнаты, любимая комната, мебель и район.",
      blocks: [
        p(
          "Рассказ о своём доме или квартире строится по плану: где находится жильё, на каком оно этаже, сколько в нём комнат, какая комната любимая и почему, какая там мебель и что находится в районе. Для описания используем there is / there are, предлоги места и прилагательные.",
        ),
        list(
          [
            "1) Где я живу: I live in a flat / a house in…",
            "2) Этаж и размер: It is on the third floor. It's small but comfortable.",
            "3) Комнаты: There is a living room, a kitchen, two bedrooms and a bathroom.",
            "4) Любимая комната: My favourite room is my bedroom because it's quiet and bright.",
            "5) Мебель и техника: There is a big wardrobe, a desk and a bookcase. We have a new washing machine.",
            "6) Район: The flat is close to the metro station. There is a park and a supermarket near my house.",
            "7) Моё отношение: I like my home because it's cosy and my family is here.",
          ],
          true,
        ),
        table(
          ["Что описать", "Полезные фразы"],
          [
            ["Расположение", "in the city centre, on the third floor, near the metro, next to a park, opposite the school"],
            ["Комнаты и мебель", "There is a sofa and two armchairs in the living room. There are three rooms in our flat."],
            ["Впечатление", "It's bright and comfortable. It's a bit small, but I love it."],
            ["Район", "The neighbours are friendly. There is a lot of noise from the street. Everything is close."],
          ],
        ),
        note(
          "Правильно: in a flat, on the third floor (в квартире, но на этаже). Не забудь про there is (для ед. ч.) и there are (для мн. ч.): There is a balcony. There are two rooms.",
        ),
        quiz(
          [
            q("Выбери правильное предложение о квартире на третьем этаже.", ["I live in a flat in the third floor.", "I live in a flat on the third floor.", "I live in a flat at the third floor.", "I live on a flat in the third floor."], 1, "В квартире — in a flat, на этаже — on the third floor."),
            q("___ three rooms in our flat.", ["There is", "There are", "There has", "It is"], 1, "Rooms — множественное число, поэтому There are."),
            q("Какое предложение правильно описывает район?", ["There is a park near my house.", "There are a park near my house.", "There is a park near my house is it.", "A park there is near my house."], 0, "There is + единственное число: a park."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой дом или квартиру",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своём доме или квартире по плану из урока: где живёшь, этаж, комнаты, любимая комната и почему, мебель, район, что нравится.",
          {
            answer:
              "Образец: I live in a two-room flat on the third floor. The flat is small but very comfortable. There is a living room, a kitchen, a bedroom and a bathroom. My favourite room is my bedroom because it is bright and quiet. In my room there is a desk, a bookcase and a big bed. The flat is close to the metro station, and there is a park near my house. I love my home because it's cosy.",
          },
        ),
        task(
          "speak-1",
          "Проведи экскурсию по дому",
          "speak",
          "~3 мин",
          "Представь, что ты показываешь гостю свою квартиру. Проговори вслух 6–7 предложений: начни с расположения, перечисли комнаты, опиши любимую комнату и район. Не подглядывай в текст!",
          {
            audio: [
              "Welcome to my flat! We live on the fifth floor.",
              "There is a living room, a kitchen, two bedrooms and a bathroom.",
              "This is my room. There is a desk, a wardrobe and a bookcase here.",
              "There is a park near our house, and the metro station is not far away.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Расскажи о доме через день",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи рассказ о своём жилье вслух, не подглядывая в текст. Через 3 дня добавь 2 новых предложения о районе.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-08",
      title: "Правила общежития и соседи",
      summary: "Учимся говорить о правилах с must, mustn't, can и should: что нужно, можно и нельзя делать в общежитии и с соседями.",
      blocks: [
        p(
          "В общежитии, съёмной квартире или в собственном доме есть правила, которые помогают всем жить дружно. Чтобы сказать «должен / нужно», используем must, «нельзя / запрещено» — mustn't, «можно» — can, «следует» — should.",
        ),
        table(
          ["Правило", "Пример", "Значение"],
          [
            ["Обязанность, правило", "You must respect your neighbours.", "Ты должен уважать соседей."],
            ["Запрет", "We mustn't make noise after ten o'clock.", "Нельзя шуметь после десяти часов."],
            ["Разрешение", "You can use the kitchen at any time.", "Ты можешь пользоваться кухней в любое время."],
            ["Совет", "You should clean up after yourself.", "Тебе следует убирать за собой."],
            ["Обязанность по правилам", "We have to pay the rent on time.", "Мы должны вовремя платить за аренду."],
          ],
        ),
        note(
          "Не путай mustn't и don't have to. Mustn't — «нельзя, запрещено»: You mustn't smoke here. Don't have to — «не обязательно»: You don't have to wash the dishes, there's a dishwasher. Mustn't — строгий запрет, а не просто отсутствие обязанности.",
        ),
        list([
          "You must respect your neighbours. — Ты должен уважать соседей.",
          "We mustn't make noise after ten o'clock. — Мы не должны шуметь после десяти часов.",
          "You don't have to be quiet in the morning. — Утром не обязательно соблюдать тишину.",
          "You can invite friends, but you mustn't have big parties. — Ты можешь приглашать друзей, но нельзя устраивать большие вечеринки.",
          "You should take out the rubbish every evening so that the kitchen smells fresh. — Тебе следует выносить мусор каждый вечер, чтобы на кухне свеже пахло.",
        ]),
        quiz(
          [
            q("В общежитии после десяти вечера нельзя шуметь. Выбери правильную фразу.", ["We mustn't make noise after ten o'clock.", "We don't have to make noise after ten o'clock.", "We must make noise after ten o'clock.", "We should make noise after ten o'clock."], 0, "Запрет — mustn't: нельзя шуметь."),
            q("В твоей квартире есть посудомоечная машина, и тебе не обязательно мыть посуду руками. Как сказать?", ["You mustn't wash the dishes.", "You don't have to wash the dishes.", "You can't wash the dishes.", "You must wash the dishes."], 1, "Don't have to — не обязательно."),
            q("В каком предложении правило с must построено правильно?", ["You must to respect your neighbours.", "You must respecting your neighbours.", "You must respect your neighbours.", "You must respects your neighbours."], 2, "После must — глагол в начальной форме без to и без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Правила для студенческого общежития",
          "write",
          "~4 мин",
          "Напиши 5 правил для студенческого общежития с must / mustn't / can / should. Используй идеи: шум после 23:00, гости, курение, уборка, оплата.",
          {
            answer:
              "Образец: 1. You must respect your neighbours. 2. You mustn't make noise after eleven o'clock. 3. You can invite friends, but you mustn't have big parties. 4. You should clean the kitchen after cooking. 5. You mustn't smoke in the rooms.",
          },
        ),
        task(
          "speak-1",
          "Правила моей семьи",
          "speak",
          "~2 мин",
          "Расскажи о правилах в своём доме: что ты должен делать, что нельзя, что можно. Используй must, mustn't, can, have to.",
          {
            audio: [
              "In my family we have to make our beds every morning.",
              "We mustn't watch TV after ten o'clock.",
              "We can invite friends at the weekend.",
              "I should help my mum with the housework.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в правилах",
          "check",
          "~3 мин",
          "В правилах общежития есть ошибки. Исправь их:\n1. You must to respect your neighbours.\n2. We mustn't to make noise after ten.\n3. You don't must smoke in the rooms.\n4. Students can using the kitchen at any time.\n5. You should cleaning up after yourself.",
          {
            answer:
              "1. You must respect your neighbours.\n2. We mustn't make noise after ten.\n3. You mustn't smoke in the rooms.\n4. Students can use the kitchen at any time.\n5. You should clean up after yourself.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-home-living-09",
      title: "Пишу короткое объявление о сдаче жилья",
      summary: "Пишем объявление из 5–6 предложений: тип жилья, район, комнаты, мебель, цена, залог и контакты.",
      blocks: [
        p(
          "Объявление о сдаче жилья (a flat to let) должно быть коротким и понятным: читатель сразу должен узнать, что предлагается, где, за сколько и как связаться. В нём есть свои стандартные фразы: available — «сдаётся», bills included — «счета включены», furnished — «с мебелью».",
        ),
        table(
          ["Что пишем", "Стандартные фразы", "Пример"],
          [
            ["Что сдаётся и где", "A two-room flat is available in… / A bright room to let near…", "A bright two-room flat is available in the city centre."],
            ["Этаж и удобства", "on the third floor, with a big balcony, with new furniture", "It is on the third floor and has a big balcony."],
            ["Мебель и техника", "It is furnished and has a new kitchen.", "The kitchen has a washing machine and a dishwasher."],
            ["Цена и счета", "The rent is… a month. Bills are included / not included.", "The rent is 800 pounds a month, bills included."],
            ["Условия", "The deposit is one month's rent. Available from…", "Available from 1 September."],
            ["Контакты", "Call or text Anna at… / Contact me by email.", "Call or text Anna at 8 900 123 45 67."],
          ],
        ),
        list([
          "A bright two-room flat is available in the city centre. — Светлая двухкомнатная квартира сдаётся в центре города.",
          "It is furnished and has a big balcony. — Она меблирована, и в ней есть большой балкон.",
          "There is a new kitchen with a washing machine and a dishwasher. — Есть новая кухня со стиральной и посудомоечной машиной.",
          "The rent is 25,000 roubles a month, bills included. — Аренда — 25 000 рублей в месяц, счета включены.",
          "The deposit is one month's rent. — Залог — одна месячная плата.",
        ]),
        note(
          "В коротких объявлениях в газетах и на сайтах допустимы неполные предложения: Two-room flat, city centre, furnished, 800 pounds a month. Но в учебном объявлении из 5–6 предложений лучше писать полными предложениями с глаголом is / has / There is.",
        ),
        quiz(
          [
            q("Какая фраза уместна в объявлении о сдаче квартиры?", ["A bright two-room flat is available in the city centre.", "We mustn't make noise in the flat.", "I have to do the washing-up.", "The tap is leaking."], 0, "Available — «сдаётся, свободна» — стандартное слово для объявления."),
            q("В объявлении нужно сказать, что мебель уже есть. Как написать?", ["It is furnished.", "It is unfurnished.", "It is decorated.", "It is empty."], 0, "Furnished — с мебелью."),
            q("Выбери правильную фразу о цене и счетах.", ["The rent is 700 pounds a month, bills included.", "The rent are 700 pounds a month, bills include.", "The rent is 700 pounds a month and bills are including.", "The rent has 700 pounds, bills included."], 0, "The rent is… + bills included (счета включены)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши объявление о сдаче квартиры",
          "write",
          "~5 мин",
          "Напиши объявление из 5–6 предложений: сдаётся двухкомнатная квартира в центре, третий этаж, меблирована, есть балкон, аренда 800 фунтов в месяц (счета включены), залог — месячная плата. Укажи телефон для связи.",
          {
            answer:
              "Образец: A bright two-room flat is available in the city centre. It is on the third floor and has a big balcony. The flat is furnished and has a new kitchen with a washing machine. The rent is 800 pounds a month, bills included. The deposit is one month's rent. Call or text Anna at 8 900 123 45 67.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в объявлении",
          "check",
          "~3 мин",
          "В объявлении есть ошибки. Найди и исправь их:\n1. A bright two-rooms flat is available in city centre.\n2. It is on the third floor and has a big balcony.\n3. The flat is furnish and has a new kitchen.\n4. The rent is 800 pounds a month, bills including.\n5. Call or text Anna at 8 900 123 45 67.",
          {
            answer:
              "1. A bright two-room flat is available in the city centre.\n2. Правильно.\n3. The flat is furnished and has a new kitchen.\n4. The rent is 800 pounds a month, bills included.\n5. Правильно.",
          },
        ),
        task(
          "teacher-1",
          "Проверь объявление с преподавателем",
          "teacher",
          "~5 мин",
          "Прочитай своё объявление преподавателю или запиши его на диктофон. Проверьте вместе: все ли предложения полные, правильно ли употреблены артикли, верно ли названы комнаты, мебель и цена.",
        ),
      ],
    },
  ],
};
