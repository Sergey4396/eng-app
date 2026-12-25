// Урок A2 · Тема «Природа и окружающий мир» (world-nature).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const WORLD_NATURE_LESSON: CourseLesson = {
  slug: "world-nature",
  title: "Природа и окружающий мир",
  subtitle:
    "Учимся говорить о природе и экологии: дикие животные и их дома, горы, моря и пустыни, экологические проблемы, правила защиты планеты, условные предложения с if, погода и призывы «Защитим природу!».",
  sections: [
    {
      itemId: "a2-world-nature-01",
      title: "Дикие животные и места их обитания",
      summary: "Называем диких животных: a bear, a wolf, a fox, a hare, a deer, an eagle, a dolphin, a whale — и говорим, где они живут.",
      blocks: [
        p(
          "В лесах, горах и океанах живёт много диких животных. В английском их названия — исчисляемые существительные: a bear, a wolf, a fox, a hare, a deer, an eagle, a dolphin, a whale. Запомни артикль an перед словами, которые начинаются с гласного звука: an eagle.",
        ),
        table(
          ["Животное", "Где живёт", "Пример"],
          [
            { cells: ["a bear — медведь", "in forests", "Bears sleep in winter."], audio: ["a bear", "Bears sleep in winter."] },
            { cells: ["a wolf — волк", "in forests and mountains", "A wolf lives in the forest with its family."], audio: ["a wolf"] },
            { cells: ["a fox — лиса", "in forests and fields", "A red fox ran across the field."], audio: ["a fox"] },
            { cells: ["a hare — заяц", "in fields and forests", "The hare is a wild animal with long ears."], audio: ["a hare"] },
            { cells: ["a deer — олень", "in forests", "We saw a deer in the forest."], audio: ["a deer"] },
            { cells: ["an eagle — орёл", "in the mountains", "An eagle flew over the mountains."], audio: ["an eagle"] },
            { cells: ["a dolphin — дельфин", "in the ocean", "Dolphins are clever and friendly."], audio: ["a dolphin"] },
            { cells: ["a whale — кит", "in the ocean", "The blue whale is the biggest animal on the planet."], audio: ["a whale"] },
          ],
        ),
        note(
          "Множественное число: wolf → wolves, fox → foxes, но deer → deer (без -s: two deer). Слово hare звучит как /heə/ и похоже на hear /hɪə/ — «слышать». Wild animal — дикое животное, wildlife — дикая природа (неисчисляемое: Wildlife is in danger).",
        ),
        list([
          "A bear is a big wild animal. — Медведь — большое дикое животное.",
          "Wolves live in forests and mountains. — Волки живут в лесах и горах.",
          "Dolphins and whales live in the ocean. — Дельфины и киты живут в океане.",
          "Eagles fly high in the mountains. — Орлы высоко летают в горах.",
        ]),
        quiz(
          [
            q("Какое животное самое большое на планете?", ["a whale", "a bear", "an eagle", "a hare"], 0, "a whale — кит, самое большое животное на планете."),
            q("Выбери правильное множественное число слова wolf.", ["wolfs", "wolves", "wolfes", "wolf"], 1, "wolf → wolves /wʊlvz/."),
            q("We saw two ___ in the forest. (deer)", ["deers", "deer", "deeres", "a deer"], 1, "Слово deer во множественном числе не меняется: two deer."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь артикль a или an",
          "write",
          "~2 мин",
          "Запиши названия животных с правильным артиклем:\n1. ___ bear\n2. ___ eagle\n3. ___ fox\n4. ___ whale\n5. ___ hare",
          { answer: "1. a bear\n2. an eagle\n3. a fox\n4. a whale\n5. a hare" },
        ),
        task(
          "check-1",
          "Соедини животное и место обитания",
          "check",
          "~2 мин",
          "Соедини животное и место, где оно живёт:\n1. a dolphin    a) in the mountains\n2. an eagle     b) in the ocean\n3. a bear       c) in the forest\n4. a hare       d) in the field",
          { answer: "1 — b\n2 — a\n3 — c\n4 — d" },
        ),
        task(
          "speak-1",
          "Где живут эти животные?",
          "speak",
          "~2 мин",
          "Назови 4 диких животных и скажи, где они живут: Bears live in forests. Проговори предложения вслух.",
          { audio: ["Bears live in forests.", "Dolphins live in the ocean.", "Eagles live in the mountains.", "Hares live in fields and forests."] },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-02",
      title: "Природные объекты: горы, моря, пустыни",
      summary: "Называем природные места: a mountain, a hill, a valley, a waterfall, a desert, an island, an ocean, a lake, a forest.",
      blocks: [
        p(
          "Природа вокруг нас очень разная: высокие горы и маленькие холмы, глубокие долины, водопады, жаркие пустыни, острова и океаны. Выучи слова, которые описывают эти места.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a mountain", "гора", "We climbed a high mountain."], audio: ["a mountain"] },
            { cells: ["a hill", "холм", "There is an old house on the hill."], audio: ["a hill"] },
            { cells: ["a valley", "долина", "A river runs through the valley."], audio: ["a valley"] },
            { cells: ["a waterfall", "водопад", "The waterfall is thirty metres high."], audio: ["a waterfall"] },
            { cells: ["a desert", "пустыня", "Very few plants grow in the desert."], audio: ["a desert"] },
            { cells: ["an island", "остров", "We travelled to a small island by boat."], audio: ["an island"] },
            { cells: ["an ocean", "океан", "The Pacific Ocean is the largest ocean in the world."], audio: ["an ocean"] },
            { cells: ["a lake", "озеро", "We swim in the lake in summer."], audio: ["a lake"] },
            { cells: ["a forest", "лес", "Many animals live in the forest."], audio: ["a forest"] },
          ],
        ),
        note(
          "Запомни: a mountain — большая гора, a hill — холм (он меньше). Desert /ˈdezət/ — пустыня, а dessert /dɪˈzɜːt/ — десерт. В слове island буква s не читается: /ˈaɪlənd/. Предлоги: in the mountains, in the desert, in the valley, on the island, in the lake.",
        ),
        list([
          "The waterfall is higher than the hill. — Водопад выше холма.",
          "We saw dolphins near the island. — Мы видели дельфинов возле острова.",
          "There are no trees in the desert. — В пустыне нет деревьев.",
          "A lake is smaller than an ocean. — Озеро меньше океана.",
        ]),
        quiz(
          [
            q("Что больше: a hill или a mountain?", ["a hill", "a mountain", "они одинаковые", "a lake"], 1, "Mountain — гора, hill — холм."),
            q("Выбери правильное предложение об острове.", ["We travelled to an island small by boat.", "We travelled to a small island by boat.", "We travelled to a island small by boat.", "We travelled to small island by boat."], 1, "an island (гласный звук) и прилагательное перед существительным: a small island."),
            q("Где растёт очень мало растений?", ["in the desert", "in the ocean", "in the valley", "on the island"], 0, "in the desert — в пустыне."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь артикль a или an",
          "write",
          "~2 мин",
          "Запиши слова с правильным артиклем:\n1. ___ island\n2. ___ ocean\n3. ___ mountain\n4. ___ desert\n5. ___ forest",
          { answer: "1. an island\n2. an ocean\n3. a mountain\n4. a desert\n5. a forest" },
        ),
        task(
          "check-1",
          "Раздели слова на две группы",
          "check",
          "~2 мин",
          "Распредели слова на две группы — water и land:\nocean, lake, waterfall, mountain, hill, valley, desert, island, forest",
          { answer: "water: ocean, lake, waterfall\nland: mountain, hill, valley, desert, island, forest" },
        ),
        task(
          "speak-1",
          "Опиши природу вокруг себя",
          "speak",
          "~2 мин",
          "Скажи, какие природные места есть в твоём регионе: There is a lake… / There are mountains… Используй 3–4 слова из таблицы.",
          { audio: ["There is a lake near my village.", "There are mountains and forests in my region.", "There is a beautiful valley and a waterfall here."] },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-03",
      title: "Проблемы экологии",
      summary: "Называем экологические проблемы: pollution, rubbish, litter, a forest fire, climate change, global warming.",
      blocks: [
        p(
          "У нашей планеты есть проблемы: загрязнение воздуха и воды, мусор, лесные пожары, изменение климата и глобальное потепление. Слова pollution, rubbish и litter неисчисляемые, поэтому они не имеют множественного числа и артикля a.",
        ),
        table(
          ["Проблема", "Английское слово", "Пример"],
          [
            { cells: ["загрязнение", "pollution", "Air pollution is a big problem in cities."], audio: ["pollution", "Air pollution is a big problem in cities."] },
            { cells: ["мусор", "rubbish", "Don't leave rubbish in the forest."], audio: ["rubbish"] },
            { cells: ["мусор на улице", "litter", "There is a lot of litter in the park."], audio: ["litter"] },
            { cells: ["лесной пожар", "a forest fire", "A forest fire started after a very hot summer."], audio: ["a forest fire"] },
            { cells: ["изменение климата", "climate change", "Climate change is a serious problem."], audio: ["climate change"] },
            { cells: ["глобальное потепление", "global warming", "Global warming makes the planet hotter."], audio: ["global warming"] },
          ],
        ),
        note(
          "Не говори «rubbishes» или «a pollution» — эти слова неисчисляемые: much pollution, a lot of rubbish, a lot of litter. Глаголы с этими словами: throw rubbish (бросать мусор), leave rubbish (оставлять мусор), drop litter (мусорить). Окружающая среда — the environment (с артиклем the): We must protect the environment.",
        ),
        list([
          "throw rubbish into the river — бросать мусор в реку",
          "leave rubbish in the forest — оставлять мусор в лесу",
          "drop litter in the park — мусорить в парке",
          "cut down trees — вырубать деревья",
          "The planet is in danger. — Планета в опасности.",
        ]),
        quiz(
          [
            q("Выбери слово для «загрязнение».", ["pollution", "rubbish", "litter", "wildlife"], 0, "pollution — загрязнение."),
            q("Выбери правильное предложение о мусоре.", ["Don't leave rubbish in the forest.", "Don't leave rubbishes in the forest.", "Don't leave a rubbish in the forest.", "Don't leave many rubbish in the forest."], 0, "rubbish — неисчисляемое: без артикля a и без -es."),
            q("Что означает «global warming»?", ["глобальное потепление", "лесной пожар", "изменение климата", "загрязнение воздуха"], 0, "global warming — глобальное потепление."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соотнеси слово и перевод",
          "write",
          "~2 мин",
          "Соедини английское слово и перевод:\n1. pollution          a) лесной пожар\n2. a forest fire       b) глобальное потепление\n3. climate change      c) загрязнение\n4. global warming      d) изменение климата",
          { answer: "1 — c\n2 — a\n3 — d\n4 — b" },
        ),
        task(
          "listen-1",
          "Послушай и назови проблему",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Назови проблему для каждого: pollution, a forest fire или global warming?",
          { audio: ["The air in big cities is very dirty. People can't breathe easily.", "The planet is getting hotter and hotter every year.", "A lot of trees are burning because the summer is very hot and dry."], answer: "1. pollution\n2. global warming\n3. a forest fire" },
        ),
        task(
          "speak-1",
          "Назови три проблемы экологии",
          "speak",
          "~2 мин",
          "Проговори вслух три предложения о проблемах экологии: почему они опасны для людей, животных и планеты?",
          { audio: ["Air pollution is bad for people and animals.", "Forest fires kill animals and trees.", "Climate change makes the weather very strange."] },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-04",
      title: "Что мы должны делать для планеты",
      summary: "Даём советы и говорим о правилах: We should recycle plastic. We mustn't throw rubbish into the river.",
      blocks: [
        p(
          "Что мы можем сделать для планеты? Для советов используем should / shouldn't, для важных обязанностей — must, для строгих запретов — mustn't. После этих глаголов смысловой глагол стоит в начальной форме, без to.",
        ),
        table(
          ["Правило", "Английская фраза", "Перевод"],
          [
            { cells: ["Совет", "We should recycle plastic and paper.", "Нам следует перерабатывать пластик и бумагу."], audio: ["We should recycle plastic and paper."] },
            { cells: ["Совет-отрицание", "We shouldn't throw rubbish into the river.", "Нам не следует бросать мусор в реку."], audio: ["We shouldn't throw rubbish into the river."] },
            { cells: ["Обязанность", "We must protect wild animals.", "Мы должны защищать диких животных."], audio: ["We must protect wild animals."] },
            { cells: ["Строгий запрет", "We mustn't cut down forests.", "Нельзя вырубать леса."], audio: ["We mustn't cut down forests."] },
            { cells: ["Совет", "We should clean up the park.", "Нам следует убрать парк."], audio: ["We should clean up the park."] },
          ],
        ),
        note(
          "После should, must и mustn't частица to не нужна: We should recycle (не should to recycle). Глагол protect употребляется без предлога: protect nature, protect the environment. Различай: mustn't — нельзя (запрет), don't have to — не обязательно.",
        ),
        list([
          "throw rubbish in the bin — бросай мусор в урну",
          "save water — экономь воду",
          "save energy — экономь энергию",
          "plant trees — сажай деревья",
          "turn off the lights — выключай свет",
        ]),
        quiz(
          [
            q("Выбери правильный совет эколога.", ["We should to recycle plastic.", "We should recycle plastic.", "We should recycling plastic.", "We should recycles plastic."], 1, "После should — глагол без to и без -s: should recycle."),
            q("Как сказать «Нельзя бросать мусор в реку»?", ["We mustn't throw rubbish into the river.", "We must throw rubbish into the river.", "We don't must throw rubbish into the river.", "We mustn't to throw rubbish into the river."], 0, "mustn't — нельзя (запрет); после mustn't глагол без to."),
            q("Какое предложение призывает защищать животных?", ["We must protect wild animals.", "We must to protect wild animals.", "We must protecting wild animals.", "We should protects wild animals."], 0, "must protect — должны защищать; без to и без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь should, shouldn't, must или mustn't",
          "write",
          "~3 мин",
          "Вставь подходящий глагол по подсказке в скобках:\n1. We ___ recycle paper and plastic. (следует)\n2. We ___ throw rubbish into the river. (нельзя)\n3. We ___ cut down forests. (нельзя)\n4. We ___ protect wild animals. (должны)\n5. We ___ clean up the park after the picnic. (следует)",
          { answer: "1. should\n2. mustn't\n3. mustn't\n4. must\n5. should" },
        ),
        task(
          "check-1",
          "Исправь ошибки в правилах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. We should to recycle plastic.\n2. We mustn't to cut down forests.\n3. We should protects the environment.\n4. We mustn't protect wild animals.",
          { answer: "1. We should recycle plastic.\n2. We mustn't cut down forests.\n3. We should protect the environment.\n4. We must protect wild animals." },
        ),
        task(
          "speak-1",
          "Дай три совета, как помочь природе",
          "speak",
          "~2 мин",
          "Проговори вслух три совета о том, как помочь природе. Используй should, must и mustn't. Ориентируйся на образец.",
          { audio: ["We should recycle plastic and paper.", "We mustn't throw rubbish into the river.", "We should clean up the park."] },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-05",
      title: "Условные предложения о природе: if…",
      summary: "Говорим о последствиях: If we cut down forests, animals will lose their homes. If we plant trees, the air will be cleaner.",
      blocks: [
        p(
          "Чтобы сказать, что произойдёт, если мы будем (или не будем) что-то делать, используем условные предложения: в части с if — Present Simple, в главной части — will + глагол. Например: If we cut down forests, animals will lose their homes.",
        ),
        table(
          ["Условие (if + Present Simple)", "Результат (will + глагол)"],
          [
            { cells: ["If we cut down forests,", "animals will lose their homes."], audio: ["If we cut down forests, animals will lose their homes."] },
            { cells: ["If we throw rubbish into the river,", "the water will be dirty."], audio: ["If we throw rubbish into the river, the water will be dirty."] },
            { cells: ["If we plant trees,", "the air will be cleaner."], audio: ["If we plant trees, the air will be cleaner."] },
            { cells: ["If we recycle paper,", "we will save trees."], audio: ["If we recycle paper, we will save trees."] },
            { cells: ["If we don't save water,", "there will be a problem."], audio: ["If we don't save water, there will be a problem."] },
          ],
        ),
        note(
          "Главная ошибка — ставить will после if: «If we will cut down forests…» — неверно. После if будет Present Simple: If we cut down forests, animals will lose their homes. Если условие стоит в начале, после него ставим запятую; если в конце — запятой нет: Animals will lose their homes if we cut down forests.",
        ),
        list([
          "If we recycle plastic, there will be less pollution. — Если мы будем перерабатывать пластик, будет меньше загрязнения.",
          "If people don't protect forests, many animals will die. — Если люди не будут защищать леса, многие животные погибнут.",
          "There will be less litter if we clean up the park. — Мусора будет меньше, если мы уберём парк.",
        ]),
        quiz(
          [
            q("Выбери правильное условное предложение.", ["If we cut down forests, animals will lose their homes.", "If we will cut down forests, animals will lose their homes.", "If we cut down forests, animals lose will their homes.", "If we cutting down forests, animals will lose their homes."], 0, "В if-части — Present Simple без will; в главной — will + глагол."),
            q("If we recycle paper, ___.", ["we will save trees", "we save trees will", "we will saving trees", "we are save trees"], 0, "Главная часть: will + глагол в начальной форме."),
            q("Как сказать «Если мы не будем экономить воду, будет проблема»?", ["If we don't save water, there will be a problem.", "If we not save water, there will be a problem.", "If we don't save water, there is will be a problem.", "If we won't save water, there will be a problem."], 0, "Отрицание в if-части: don't + глагол; will после if не ставится."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини условие и результат",
          "write",
          "~3 мин",
          "Соедини начало и конец предложения:\n1. If we cut down forests,            a) the air will be cleaner.\n2. If we throw rubbish into the river,  b) animals will lose their homes.\n3. If we plant trees,                 c) we will save trees.\n4. If we recycle paper,               d) the water will be dirty.",
          { answer: "1 — b\n2 — d\n3 — a\n4 — c" },
        ),
        task(
          "speak-1",
          "Придумай три предложения с if",
          "speak",
          "~3 мин",
          "Скажи вслух три предложения о природе с if: If we…, … will… Ориентируйся на образец.",
          { audio: ["If we plant trees, the air will be cleaner.", "If we cut down forests, animals will lose their homes.", "If we recycle plastic, the planet will be cleaner."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If we will recycle paper, we will save trees.\n2. If we cut down forests, animals lose their homes will.\n3. If we will plant trees, the air will be cleaner.",
          { answer: "1. If we recycle paper, we will save trees.\n2. If we cut down forests, animals will lose their homes.\n3. If we plant trees, the air will be cleaner." },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-06",
      title: "Где живут животные и чем они питаются",
      summary: "Составляем предложения о животных: Bears live in forests. They eat fish and berries. A fox lives in fields.",
      blocks: [
        p(
          "О животных мы говорим в Present Simple: где они живут и что едят. Во множественном числе глагол идёт без -s: Bears live in forests. They eat fish and berries. В единственном числе — с -s: A bear lives in the forest. It eats fish.",
        ),
        table(
          ["Животное", "Где живёт", "Что ест"],
          [
            { cells: ["a bear", "in forests", "fish and berries"], audio: ["Bears live in forests. They eat fish and berries."] },
            { cells: ["a fox", "in forests and fields", "small animals and birds"], audio: ["Foxes live in forests and fields."] },
            { cells: ["an eagle", "in the mountains", "fish and small animals"], audio: ["Eagles live in the mountains."] },
            { cells: ["a dolphin", "in the ocean", "fish"], audio: ["Dolphins live in the ocean. They eat fish."] },
            { cells: ["a hare", "in fields and forests", "grass and plants"], audio: ["Hares live in fields and forests. They eat grass and plants."] },
            { cells: ["a whale", "in the ocean", "small fish"], audio: ["Whales live in the ocean."] },
          ],
        ),
        note(
          "Обрати внимание на окончание -s: A bear lives… It eats… Но: Bears live… They eat… В вопросах нужен вспомогательный глагол do или does: Where do bears live? What does a fox eat? После do и does основной глагол — без -s.",
        ),
        list([
          "— Where does a fox live? — It lives in forests and fields.",
          "— What do dolphins eat? — They eat fish.",
          "— Does a hare eat meat? — No, it doesn't. It eats grass and plants.",
          "Wild animals eat different food. — Дикие животные едят разную еду.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о медведях.", ["Bears live in forests and eat fish.", "Bears lives in forests and eat fish.", "Bears live in forests and eats fish.", "Bears are live in forests and eat fish."], 0, "Bears — множественное число → live, eat без -s."),
            q("A fox ___ in forests and fields.", ["live", "lives", "living", "is live"], 1, "A fox = it → lives."),
            q("— What ___ eagles eat? — Fish and small animals.", ["do", "does", "are", "is"], 0, "eagles — множественное число → do; после do глагол eat без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь глагол в правильной форме",
          "write",
          "~3 мин",
          "Раскрой скобки и запиши предложения:\n1. A bear ___ (live) in the forest.\n2. Bears ___ (eat) fish and berries.\n3. An eagle ___ (live) in the mountains.\n4. A hare ___ (eat) grass and plants.\n5. Dolphins ___ (live) in the ocean.",
          { answer: "1. lives\n2. eat\n3. lives\n4. eats\n5. live" },
        ),
        task(
          "speak-1",
          "Расскажи о трёх животных",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх диких животных: где они живут и что едят. Используй модели Bears live… They eat… / A fox lives… It eats…",
          { audio: ["Bears live in forests. They eat fish and berries.", "Dolphins live in the ocean. They eat fish.", "Eagles live in the mountains. They eat fish and small animals."] },
        ),
        task(
          "check-1",
          "Составь вопросы о животных",
          "check",
          "~2 мин",
          "Составь вопросы из слов:\n1. do / where / foxes / live ?\n2. a whale / what / eat / does ?\n3. do / what / bears / eat ?",
          { answer: "1. Where do foxes live?\n2. What does a whale eat?\n3. What do bears eat?" },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-07",
      title: "Природа и погода родного края",
      summary: "Описываем природу и погоду родного края в разное время года: There are a lot of forests and a big river near my town. In winter it's cold and snowy.",
      blocks: [
        p(
          "Чтобы описать родной край, расскажи о двух вещах: что находится вокруг (леса, реки, горы, озёра, поля) и какая погода бывает в разные времена года. Для природы используем there is / there are, а для погоды — it is или it rains / it snows.",
        ),
        table(
          ["Природа родного края", "Перевод", "Пример"],
          [
            { cells: ["a forest", "лес", "There are a lot of forests near my town."], audio: ["a forest", "There are a lot of forests near my town."] },
            { cells: ["a river", "река", "There is a big river near my town."], audio: ["a river"] },
            { cells: ["a field", "поле", "There are green fields around the village."], audio: ["a field"] },
            { cells: ["a mountain", "гора", "There are high mountains in the south of my region."], audio: ["a mountain"] },
            { cells: ["a hill", "холм", "There is a small hill behind our school."], audio: ["a hill"] },
            { cells: ["a valley", "долина", "A river runs through the valley."], audio: ["a valley"] },
            { cells: ["a lake", "озеро", "There is a lake in the forest."], audio: ["a lake"] },
          ],
        ),
        table(
          ["Время года", "Погода", "Пример"],
          [
            { cells: ["winter", "cold and snowy", "In winter it's cold and snowy."], audio: ["In winter it's cold and snowy."] },
            { cells: ["spring", "warm and rainy", "In spring it's warm and rainy."], audio: ["In spring it's warm and rainy."] },
            { cells: ["summer", "warm and sunny", "In summer it's warm and sunny."], audio: ["In summer it's warm and sunny."] },
            { cells: ["autumn", "cool and windy", "In autumn it's cool and windy."], audio: ["In autumn it's cool and windy."] },
          ],
        ),
        note(
          "Запомни два правила. О природе говорим с there is / there are: There is a big river near my town. There are a lot of forests and lakes in my region. О погоде — с it: In winter it's cold and snowy. It often rains in autumn. It snows in winter (после it глагол получает -s). Времена года — с предлогом in и без артикля: in winter, in summer. Образец рассказа: There are a lot of forests and a big river near my town. In winter it's cold and snowy, and in summer it's warm and sunny.",
        ),
        quiz(
          [
            q("Как сказать «В моём регионе много лесов и озёр»?", ["There are a lot of forests and lakes in my region.", "There is a lot of forests and lakes in my region.", "There are a lot of forests and lake in my region.", "There are a lot of forests and lakes on my region."], 0, "forests и lakes — множественное число → There are; in my region — в моём регионе."),
            q("Выбери правильное начало предложения: ___ a big river near my town.", ["There is", "There are", "There have", "It is"], 0, "a big river — единственное число → There is."),
            q("Закончи предложение о погоде осенью: In autumn it often ___.", ["rains", "rain", "raining", "is rain"], 0, "It rains — идёт дождь; после it глагол получает -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши природу и погоду своего края",
          "write",
          "~4 мин",
          "Напиши 4 предложения о родном крае: что находится рядом (леса, реки, горы, озёра, поля) и какая погода бывает зимой и летом. Используй There is / There are и it's.",
          { answer: "Образец: There are a lot of forests and a big river near my town. There are high mountains in the south of my region. In winter it's cold and snowy. In summer it's warm and sunny." },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании родного края",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. There is a lot of forests near my town.\n2. There are a big lake in the forest.\n3. In winter it's a cold and snowy.\n4. In summer it often rain in my region.",
          { answer: "1. There are a lot of forests near my town.\n2. There is a big lake in the forest.\n3. In winter it's cold and snowy.\n4. In summer it often rains in my region." },
        ),
        task(
          "listen-1",
          "Послушай и назови время года",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания природы и погоды. Назови время года для каждого: winter, summer или autumn?",
          { audio: ["There is a lot of snow in the forests and fields. The river is white and cold.", "It's warm and sunny. There are a lot of flowers in the fields, and people swim in the lake.", "It's cool and windy. The forests are yellow and red, and it often rains."], answer: "1. winter\n2. summer\n3. autumn" },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-08",
      title: "Как я помогаю природе",
      summary: "Рассказываем о своих полезных привычках в 4–5 предложениях: I always put rubbish in the bin. My family recycles paper and plastic.",
      blocks: [
        p(
          "Рассказ «Как я помогаю природе» — это 4–5 предложений о твоих привычках: что ты делаешь всегда, что делает твоя семья, что ты никогда не делаешь и почему это важно. Говорим в Present Simple.",
        ),
        list(
          [
            "1) Что я всегда делаю: I always put rubbish in the bin.",
            "2) Что делает моя семья: My family recycles paper and plastic.",
            "3) Что я никогда не делаю: I never leave rubbish in the forest.",
            "4) Что мы делаем в школе: At school we plant trees and clean up the park.",
            "5) Почему это важно: It is important because we must protect nature.",
          ],
          true,
        ),
        table(
          ["Полезная привычка", "Пример"],
          [
            { cells: ["put rubbish in the bin", "I always put rubbish in the bin."], audio: ["I always put rubbish in the bin."] },
            { cells: ["recycle paper and plastic", "My family recycles paper and plastic."], audio: ["My family recycles paper and plastic."] },
            { cells: ["save water and energy", "We save water and turn off the lights."], audio: ["We save water and turn off the lights."] },
            { cells: ["plant trees", "We plant trees near our school every spring."], audio: ["We plant trees near our school every spring."] },
            { cells: ["clean up the park", "We clean up the park at the weekend."], audio: ["We clean up the park at the weekend."] },
          ],
        ),
        note(
          "С словами always и never глагол стоит в начальной форме, если подлежащее I, we, you, they: I always put…, I never leave… С he, she, it глагол получает -s: My brother always puts rubbish in the bin. He never leaves litter in the park.",
        ),
        quiz(
          [
            q("Выбери правильное предложение о помощи природе.", ["I always put rubbish in the bin.", "I always puts rubbish in the bin.", "I always putting rubbish in the bin.", "I always am put rubbish in the bin."], 0, "После I глагол без -s: I put."),
            q("We ___ paper and plastic at home.", ["recycle", "recycles", "recycling", "are recycle"], 0, "We → глагол без -s: recycle."),
            q("Как сказать «Я никогда не оставляю мусор в лесу»?", ["I never leave rubbish in the forest.", "I never leaves rubbish in the forest.", "I don't never leave rubbish in the forest.", "I never leaving rubbish in the forest."], 0, "never + глагол без -s после I."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши, как ты помогаешь природе",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений по плану из урока. Используй always, never и слова recycle, rubbish, save water, clean up.",
          { answer: "Образец: I always put rubbish in the bin. My family recycles paper and plastic. I never leave rubbish in the forest. I save water and turn off the lights. I think it is important to help our planet." },
        ),
        task(
          "check-1",
          "Найди ошибку в каждом предложении",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I always puts rubbish in the bin.\n2. We never throw rubbish to the river.\n3. My brother recycle paper.\n4. We should to save water.",
          { answer: "1. I always put rubbish in the bin.\n2. We never throw rubbish into the river.\n3. My brother recycles paper.\n4. We should save water." },
        ),
        task(
          "speak-1",
          "Расскажи, как ты помогаешь природе",
          "speak",
          "~2 мин",
          "Проговори свой рассказ из задания write-1 вслух 2 раза. Ориентируйся на образец и повтори его за диктором.",
          { audio: ["I always put rubbish in the bin.", "My family recycles paper and plastic.", "I never leave rubbish in the forest.", "I save water and turn off the lights."] },
        ),
      ],
    },
    {
      itemId: "a2-world-nature-09",
      title: "Пишу плакат «Защитим природу!»",
      summary: "Составляем короткий плакат из 4–5 призывов: Save water! Turn off the lights. Don't litter in the park. Protect wild animals!",
      blocks: [
        p(
          "Плакат «Защитим природу!» — это короткие призывы и лозунги. В них используется повелительное наклонение: глагол в начальной форме без подлежащего. Например: Save water! Turn off the lights. Don't litter in the park. Protect wild animals!",
        ),
        table(
          ["Призыв", "Перевод", "Что важно запомнить"],
          [
            { cells: ["Save water!", "Экономьте воду!", "глагол + объект, без подлежащего"], audio: ["Save water!"] },
            { cells: ["Turn off the lights.", "Выключайте свет.", "фразовый глагол turn off"], audio: ["Turn off the lights."] },
            { cells: ["Don't litter in the park.", "Не мусорите в парке.", "отрицание: Don't + глагол"], audio: ["Don't litter in the park."] },
            { cells: ["Plant trees and clean up your neighbourhood.", "Сажайте деревья и убирайте свой район.", "два призыва через and"], audio: ["Plant trees and clean up your neighbourhood."] },
            { cells: ["Protect wild animals!", "Защищайте диких животных!", "protect + объект без предлога"], audio: ["Protect wild animals!"] },
          ],
        ),
        note(
          "Отрицательный призыв строится так: Don't + глагол в начальной форме. Не говори «Don't to litter» или «Don't littering». Для сильного призыва можно добавить should / must: We must protect nature. Не забывай восклицательный знак — это плакат!",
        ),
        list([
          "Save water! Don't waste it. — Экономьте воду! Не тратьте её зря.",
          "Turn off the lights. Save energy! — Выключайте свет. Экономьте энергию!",
          "Don't cut down forests! — Не вырубайте леса!",
          "Recycle paper and plastic! — Сдавайте бумагу и пластик в переработку!",
        ]),
        quiz(
          [
            q("Выбери правильный призыв эколога.", ["Don't litter in the park!", "Don't to litter in the park!", "Don't littering in the park!", "Not litter in the park!"], 0, "Отрицательный призыв: Don't + глагол в начальной форме."),
            q("Как написать на плакате «Экономьте воду!»", ["Save water!", "You save water!", "Saving water!", "To save water!"], 0, "Призыв: глагол в начальной форме + объект: Save water!"),
            q("Выбери правильный призыв о животных.", ["Protect wild animals!", "Protect wilds animals!", "Protect to wild animals!", "Protecting wild animals!"], 0, "Protect wild animals! — Защищайте диких животных!"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши плакат «Защитим природу!»",
          "write",
          "~5 мин",
          "Напиши 4–5 призывов для плаката. Используй Save…, Turn off…, Don't…, Plant…, Protect… и восклицательные знаки.",
          { answer: "Образец: Save water! Turn off the lights. Don't litter in the park. Plant trees in spring. Protect wild animals and forests!" },
        ),
        task(
          "check-1",
          "Исправь ошибки в плакате",
          "check",
          "~2 мин",
          "В каждом призыве есть ошибка. Исправь её:\n1. Not litter in the park!\n2. Don't to cut down forests!\n3. Protect to the planet!",
          { answer: "1. Don't litter in the park!\n2. Don't cut down forests!\n3. Protect the planet!" },
        ),
        task(
          "repeat-1",
          "Выучи плакат наизусть",
          "repeat",
          "~2 мин за подход",
          "Выучи свой плакат наизусть. Через 1 день произнеси его вслух по памяти, через 3 дня напиши по памяти новый плакат из 4 призывов.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
