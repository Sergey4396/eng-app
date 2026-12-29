// Урок B1.1 · Тема «Экология и забота о планете» (nature-environment).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const NATURE_ENVIRONMENT_LESSON: CourseLesson = {
  slug: "nature-environment",
  title: "Экология и забота о планете",
  subtitle:
    "Говорим об экологии: первое условное, модальные глаголы правил природы, проблемы и их причины, способы решения, природные зоны, исчезающие виды, личные привычки и призыв «Защитим планету».",
  sections: [
    {
      itemId: "b1a-nature-environment-01",
      title: "Первое условное: последствия действий человека",
      summary: "Строим First Conditional: If + Present Simple, will + глагол — и говорим, что произойдёт, если мы будем беречь или загрязнять природу.",
      blocks: [
        p(
          "Первое условное (First Conditional) описывает реальные последствия в будущем: If we cut down forests, many animals will lose their homes. Условие стоит в Present Simple, а результат — в will + инфинитив.",
        ),
        table(
          ["Часть предложения", "Форма", "Пример"],
          [
            ["Условие (if)", "If + Present Simple", "If you recycle paper…"],
            ["Результат", "will + инфинитив", "…you will save trees."],
            ["Если условие первым", "If-часть, запятая, результат", "If we pollute rivers, fish will die."],
            ["Если результат первым", "Результат без запятой, if-часть", "Fish will die if we pollute rivers."],
          ],
        ),
        note(
          "После if НЕ используем will: If it rains (не If it will rain). В главной части вместо will можно поставить can / may / must: If you use public transport, you can reduce air pollution. В главной части возможен и императив: If you see rubbish in the forest, pick it up.",
        ),
        list([
          "If we cut down forests, many animals will lose their homes. — Если мы вырубим леса, многие животные потеряют свои дома.",
          "If you recycle paper, you will save trees. — Если ты будешь сдавать бумагу в переработку, ты спасёшь деревья.",
          "If factories pollute the air, people will get ill. — Если заводы будут загрязнять воздух, люди будут болеть.",
          "We will have less clean water if we waste it. — У нас будет меньше чистой воды, если мы будем тратить её впустую.",
        ]),
        quiz(
          [
            q("If we ___ down forests, many animals will lose their homes.", ["cut", "will cut", "cuts", "cutting"], 0, "В if-части — Present Simple, без will: if we cut down."),
            q("If you ___ paper, you will save trees.", ["will recycle", "recycle", "recycles", "recycling"], 1, "Условие с if: Present Simple, you recycle."),
            q("We will have less clean water if we ___ water.", ["will waste", "waste", "wastes", "wasting"], 1, "В части с if после we — Present Simple: if we waste."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в First Conditional",
          "write",
          "~3 мин",
          "Запиши предложения полностью:\n1. If it ___ (rain) tomorrow, we ___ (stay) at home.\n2. If you ___ (not / turn off) the lights, you ___ (waste) electricity.\n3. If we ___ (plant) trees, birds ___ (have) new homes.\n4. If people ___ (use) public transport, the air ___ (be) cleaner.",
          { answer: "1. rains; will stay\n2. don't turn off; will waste\n3. plant; will have\n4. use; will be" },
        ),
        task(
          "speak-1",
          "Что произойдёт, если…?",
          "speak",
          "~3 мин",
          "Составь 4–5 предложений с First Conditional о природе: что будет, если мы вырубим леса, если будем больше перерабатывать, если машины станут электрическими.",
          { audio: ["If we cut down forests, many animals will lose their homes.", "If we recycle more, we will produce less waste.", "If people use electric cars, the air will be cleaner."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If it will rain, we will stay at home.\n2. If you will recycle paper, you save trees.\n3. If factories pollute the air, people will gets ill.\n4. We will have less water if we will waste it.",
          { answer: "1. If it rains, we will stay at home.\n2. If you recycle paper, you will save trees.\n3. If factories pollute the air, people will get ill.\n4. We will have less water if we waste it." },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-02",
      title: "Правила защиты природы: should, must, mustn't, can",
      summary: "Используем модальные глаголы для советов и правил: We should…, We must…, You mustn't…, You don't have to…, We can…",
      blocks: [
        p(
          "Чтобы говорить о правилах защиты природы, нам нужны модальные глаголы. Should / shouldn't дают совет, must / mustn't выражают обязанность и строгий запрет, can — возможность, have to — необходимость.",
        ),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            ["should", "совет: следует", "We should use public transport."],
            ["shouldn't", "совет не делать", "We shouldn't leave rubbish in the forest."],
            ["must", "обязанность, строгое правило", "We must protect wild animals."],
            ["mustn't", "запрет", "You mustn't cut down trees in the park."],
            ["don't have to", "не обязательно", "You don't have to bring a bag — we have some."],
            ["can", "возможность", "We can save water by taking short showers."],
          ],
        ),
        note(
          "После must, should и can глагол стоит в инфинитиве без to: We must protect… (не must to protect). Не путай mustn't (запрещено) и don't have to (не обязательно): You mustn't drop litter here — это запрещено. You don't have to come early — можешь прийти попозже.",
        ),
        list([
          "We should use public transport to reduce air pollution. — Нам следует пользоваться общественным транспортом, чтобы уменьшить загрязнение воздуха.",
          "We must protect wild animals. — Мы должны защищать диких животных.",
          "You mustn't leave rubbish in the forest. — Нельзя оставлять мусор в лесу.",
          "You don't have to print this poster — we can send it by email. — Тебе не обязательно печатать этот плакат — мы можем отправить его по почте.",
        ]),
        quiz(
          [
            q("You ___ leave rubbish in the forest — it's forbidden.", ["mustn't", "don't have to", "should", "can"], 0, "Строгий запрет — mustn't: оставлять мусор запрещено."),
            q("I think people ___ use public transport more often — it's a good idea.", ["should", "mustn't", "can't", "haven't"], 0, "Совет, хорошая идея — should."),
            q("You ___ bring your own bag — it isn't necessary, we have some.", ["mustn't", "don't have to", "shouldn't", "can't"], 1, "Не обязательно — don't have to; mustn't означало бы «нельзя»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь модальный глагол",
          "write",
          "~3 мин",
          "Вставь should, must, mustn't или don't have to.\n1. You ___ drop litter in the park — it's against the rules.\n2. We ___ protect endangered species; it's our duty.\n3. You ___ take a bus; the museum is a five-minute walk from here.\n4. I think you ___ turn off the lights when you leave the room.",
          { answer: "1. mustn't\n2. must\n3. don't have to\n4. should" },
        ),
        task(
          "listen-1",
          "Правила национального парка",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай правила парка. Ответь: 1) Что здесь запрещено? 2) Что советуют делать посетителям? 3) Что не обязательно?",
          {
            audio: [
              "Welcome to Green Valley National Park! You mustn't make fires here. You mustn't take flowers or plants home. You should stay on the paths and take your rubbish with you. You don't have to pay for parking today — it's free.",
            ],
            answer: "1. Разводить костры и уносить цветы и растения.\n2. Оставаться на тропах и забирать мусор с собой.\n3. Платить за парковку — сегодня она бесплатная.",
          },
        ),
        task(
          "speak-1",
          "Правила для нашего класса",
          "speak",
          "~3 мин",
          "Составь 5 правил «Как защитить природу» для своего класса с should, must, mustn't и can.",
          {
            audio: [
              "We mustn't leave rubbish in the classroom.",
              "We should recycle paper.",
              "We can save water by bringing our own bottles.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-03",
      title: "Экологические проблемы на уровне B1",
      summary: "Называем проблемы: air and water pollution, deforestation, plastic waste, global warming, endangered species — и говорим об их причинах и результатах.",
      blocks: [
        p(
          "На уровне B1 мы называем не только сам факт загрязнения, но и разные экологические проблемы: air and water pollution, deforestation, plastic waste, global warming, endangered species. О проблемах говорим с there is / there are и too much / too many.",
        ),
        table(
          ["Проблема", "Причина", "Результат"],
          [
            ["air pollution", "cars and factories", "people have health problems"],
            ["water pollution", "chemicals from factories", "fish die in rivers and lakes"],
            ["deforestation", "cutting down trees", "animals lose their homes"],
            ["plastic waste", "plastic bags and bottles", "the sea and beaches are dirty"],
            ["global warming", "greenhouse gases", "the ice is melting, sea levels are rising"],
            ["endangered species", "hunting and habitat loss", "animals become extinct"],
          ],
        ),
        note(
          "Pollution и waste — неисчисляемые: much pollution, a lot of plastic waste (не many pollutions). Но: too many cars, too many plastic bags. Environment употребляется с the: protect the environment. Global warming и climate change — устойчивые сочетания: because of global warming.",
        ),
        list([
          "Air pollution from cars and factories causes health problems.",
          "There is too much plastic waste in the sea.",
          "Because of global warming, the ice in the Arctic is melting.",
          "Thousands of species are endangered because they are losing their natural habitat.",
        ]),
        quiz(
          [
            q("There is too ___ plastic waste in our rivers.", ["many", "much", "a lot", "few"], 1, "Waste неисчисляемое, поэтому too much plastic waste."),
            q("___ is caused by rubbish and chemicals from factories in rivers and lakes.", ["Air pollution", "Water pollution", "Deforestation", "Noise"], 1, "Речь о реках и озёрах — загрязнение воды, water pollution."),
            q("Because of ___, the ice in the Arctic is melting and sea levels are rising.", ["global warming", "deforestation", "water pollution", "plastic waste"], 0, "Таяние льдов и подъём уровня моря — следствие глобального потепления."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соотнеси проблему и причину",
          "write",
          "~4 мин",
          "Напиши предложения о каждой проблеме, используя because, because of, so.\n1. air pollution — cars and factories\n2. deforestation — people cut down trees\n3. plastic waste — people use too many plastic bags\n4. endangered species — hunting and habitat loss",
          { answer: "Образец: 1. Air pollution happens because of cars and factories. / Air pollution is caused by cars and factories.\n2. Deforestation happens because people cut down trees.\n3. There is a lot of plastic waste because people use too many plastic bags.\n4. Many species are endangered because of hunting and habitat loss." },
        ),
        task(
          "listen-1",
          "Определи проблему",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три факта. Назови экологическую проблему, о которой идёт речь в каждом.",
          {
            audio: [
              "Every year people cut down millions of trees in the Amazon. Without the trees, many animals lose their homes.",
              "Cars, buses and factories produce gases that make the air in big cities dirty.",
              "Every minute, a truck full of plastic rubbish goes into the sea.",
            ],
            answer: "1. deforestation\n2. air pollution\n3. plastic waste / water pollution",
          },
        ),
        task(
          "speak-1",
          "Главная проблема твоего региона",
          "speak",
          "~3 мин",
          "Какая экологическая проблема самая серьёзная в твоём регионе? Расскажи 4–5 предложениями: в чём проблема, почему она возникла и что происходит из-за неё.",
          {
            audio: [
              "The biggest problem in my region is air pollution.",
              "There are a lot of cars and a big factory near the city.",
              "Because of the dirty air, people often get ill.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-04",
      title: "Причины и последствия экологических проблем",
      summary: "Объясняем причины и следствия: because, because of, so, that's why, cause и lead to.",
      blocks: [
        p(
          "Чтобы объяснить, почему возникла проблема и к чему она приводит, используем союзы because, so, that's why и предлог because of, а также глаголы cause и lead to.",
        ),
        table(
          ["Конструкция", "Что после неё", "Пример"],
          [
            ["because", "подлежащее + глагол", "People get ill because factories pollute the air."],
            ["because of", "существительное или местоимение", "People get ill because of air pollution."],
            ["so", "результат, следствие", "Factories pollute the air, so people get ill."],
            ["that's why", "результат (в начале предложения)", "Factories pollute the air. That's why people get ill."],
            ["cause + существительное", "что вызывает", "Dirty air causes health problems."],
            ["lead to + существительное", "к чему приводит", "Air pollution leads to health problems."],
          ],
        ),
        note(
          "Because of ставим только перед существительным: because of the rain, because of global warming. Если дальше идёт предложение с глаголом — нужен because: because it was raining. Глагол cause требует дополнения: cause problems / cause damage. Melt — «таять»: The ice is melting.",
        ),
        list([
          "Factories pollute the air, so people get ill.",
          "Because of global warming, the ice is melting and sea levels are rising.",
          "Deforestation leads to the loss of natural habitats.",
          "Plastic waste causes serious damage to sea animals.",
        ]),
        quiz(
          [
            q("Because of ___, the ice is melting.", ["the climate is getting warmer", "global warming", "it is warm", "the gases are growing"], 1, "После because of нужно существительное: because of global warming."),
            q("Factories pollute the air, ___ people get ill.", ["because", "so", "because of", "why"], 1, "Следствие после запятой вводит союз so."),
            q("Deforestation ___ the loss of thousands of animal habitats.", ["causes", "because", "so", "leads"], 0, "Cause + существительное: causes the loss. Leads требует to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения",
          "write",
          "~3 мин",
          "Соедини пары предложений с помощью so, because или because of.\n1. Factories pollute rivers. Fish die.\n2. Many animals lose their homes. People cut down forests.\n3. The sea is dirty. There is a lot of plastic waste.\n4. People use too many cars. The air is dirty.",
          { answer: "1. Factories pollute rivers, so fish die.\n2. Many animals lose their homes because people cut down forests.\n3. The sea is dirty because of plastic waste.\n4. People use too many cars. That's why the air is dirty." },
        ),
        task(
          "speak-1",
          "Три последствия действий человека",
          "speak",
          "~3 мин",
          "Объясни три последствия: что происходит, если люди вырубают леса, загрязняют воду и используют слишком много пластика. Используй because, so, that's why, lead to.",
          {
            audio: [
              "If people cut down forests, animals lose their homes.",
              "Factories pollute rivers, so fish die.",
              "Plastic waste in the sea leads to the death of sea animals.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. People get ill because of factories pollute the air.\n2. The river is dirty because the chemicals.\n3. Deforestation cause the loss of habitats.\n4. It was very hot because of it was sunny.",
          { answer: "1. People get ill because factories pollute the air.\n2. The river is dirty because of the chemicals.\n3. Deforestation causes the loss of habitats.\n4. It was very hot because it was sunny." },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-05",
      title: "Способы решения экологических проблем",
      summary: "Говорим о решениях: reduce, reuse, recycle, renewable energy, solar power, wind power, save water and electricity, by + -ing.",
      blocks: [
        p(
          "Экологические проблемы можно решать. В английском есть три слова на букву R: reduce (сокращать), reuse (использовать повторно) и recycle (перерабатывать). Ещё один способ — переходить на renewable energy: solar power и wind power.",
        ),
        table(
          ["Проблема", "Решение", "Пример"],
          [
            ["too much plastic", "reduce / reuse / recycle", "We should reduce plastic waste and reuse our bags."],
            ["air pollution", "renewable energy, public transport", "Solar power and wind power are clean sources of energy."],
            ["too much rubbish", "recycle paper, glass and plastic", "We recycle paper and glass at school."],
            ["wasting water", "save water", "Turn off the tap while brushing your teeth."],
            ["wasting electricity", "save energy", "Turn off the lights when you leave the room."],
          ],
        ),
        note(
          "После предлога by способ действия выражаем через -ing: We can save water by taking short showers (не by take). Reduce + существительное: reduce waste; reuse + существительное: reuse bags. Не путай reuse (использовать ещё раз) и recycle (перерабатывать): You can reuse a jar, but factories recycle plastic.",
        ),
        list([
          "We can reduce plastic waste by using reusable bags.",
          "You can reuse old jars to store food.",
          "Solar power and wind power are renewable sources of energy.",
          "We can save electricity by turning off the lights.",
        ]),
        quiz(
          [
            q("We can save water by ___ short showers.", ["take", "taking", "to take", "took"], 1, "После предлога by — глагол с -ing: by taking."),
            q("___ energy comes from the sun, the wind and the water.", ["Renewable", "Recycled", "Reusable", "Electrical"], 0, "Возобновляемая энергия — renewable energy."),
            q("Instead of throwing away old jars, you can ___ them to store food.", ["recycle", "reuse", "reduce", "pollute"], 1, "Использовать банку ещё раз — reuse (recycle — перерабатывать на заводе)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени действие советом с by + -ing",
          "write",
          "~3 мин",
          "Закончи предложения:\n1. Take short showers. → We can save water by ___.\n2. Turn off the lights. → We can save energy by ___.\n3. Reuse shopping bags. → We can reduce plastic waste by ___.\n4. Ride a bike to school. → We can reduce air pollution by ___.",
          { answer: "1. taking short showers.\n2. turning off the lights.\n3. reusing shopping bags.\n4. riding a bike to school." },
        ),
        task(
          "listen-1",
          "Reduce, reuse или recycle?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай, что делают люди. Определи, о чём речь в каждом случае: reduce, reuse или recycle.",
          {
            audio: [
              "I always take my own bag to the shop instead of buying a new plastic bag.",
              "We collect old newspapers, bottles and tins and take them to the recycling centre.",
              "My mum turns the heating down by one degree to use less gas.",
            ],
            answer: "1. reuse\n2. recycle\n3. reduce",
          },
        ),
        task(
          "speak-1",
          "Что мы делаем для природы",
          "speak",
          "~3 мин",
          "Составь 5–6 предложений о том, что ты и твоя семья делаете для природы. Используй reduce, reuse, recycle, save energy, save water и by + -ing.",
          {
            audio: [
              "We recycle paper, glass and plastic at home.",
              "I reuse my shopping bags.",
              "We save energy by turning off the lights.",
              "My dad cycles to work to reduce air pollution.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-06",
      title: "Природные зоны и ландшафты",
      summary: "Описываем природу: rainforest, savannah, coastline, glacier, volcano, desert, valley, island — и говорим, где они находятся.",
      blocks: [
        p(
          "Наша планета удивительна: есть тропические леса и бескрайние саванны, ледники и вулканы, побережья и долины. Чтобы описывать их, нужны географические слова и прилагательные.",
        ),
        table(
          ["Природная зона", "Описание", "Пример"],
          [
            ["rainforest", "тропический лес, где идёт много дождей", "The Amazon rainforest is home to millions of species."],
            ["savannah", "тропическая степь с травой и редкими деревьями", "Lions and elephants live in the African savannah."],
            ["coastline", "линия берега", "The country has a long coastline with beautiful beaches."],
            ["glacier", "ледник в горах", "The glacier is melting because of global warming."],
            ["volcano", "гора, из которой выходит лава", "The volcano hasn't erupted for a hundred years."],
            ["desert / valley / island", "пустыня / долина / остров", "A desert is the driest place on Earth."],
          ],
        ),
        note(
          "С названиями рек, морей, океанов и некоторых регионов используем the: the Amazon, the Sahara, the Pacific. В горах — in the mountains, у моря — by the sea / on the coast, в лесу — in the forest. Превосходная степень: the highest mountain, the longest river, the biggest desert.",
        ),
        list([
          "The Amazon rainforest is the largest tropical forest in the world.",
          "The Sahara is the biggest hot desert in the world.",
          "We walked through a deep valley between two mountains.",
          "The glacier is melting because of global warming.",
        ]),
        quiz(
          [
            q("The Amazon ___ is the largest tropical forest in the world.", ["desert", "rainforest", "glacier", "savannah"], 1, "Тропический лес с большим количеством дождей — rainforest."),
            q("A ___ is a large area of land with grass and a few trees, typical of Africa.", ["savannah", "coastline", "glacier", "volcano"], 0, "Африканская степь с травой и редкими деревьями — savannah."),
            q("The river flows through a deep ___ between two mountains.", ["volcano", "valley", "glacier", "coastline"], 1, "Низина между горами — valley."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Отгадай природную зону или объект",
          "write",
          "~3 мин",
          "Напиши слово по описанию:\n1. A very dry place where almost no plants grow. — ___\n2. A large area of tropical forest with a lot of rain. — ___\n3. A line where the land meets the sea. — ___\n4. A large mass of ice that moves slowly down a mountain. — ___\n5. Land with water all around it. — ___\n6. A mountain with a hole at the top where hot rock comes out. — ___",
          {
            answer: "1. a desert\n2. a rainforest\n3. a coastline\n4. a glacier\n5. an island\n6. a volcano",
          },
        ),
        task(
          "listen-1",
          "Угадай природную зону",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описания. Определи природную зону в каждом случае.",
          {
            audio: [
              "This is a hot place with a long dry season and grass, with only a few trees. Giraffes and lions live here.",
              "This place is full of tall trees, and it rains almost every day. It is home to monkeys, snakes and colourful birds.",
              "This is frozen water that moves slowly down a mountain. It is melting faster because of global warming.",
            ],
            answer: "1. savannah\n2. rainforest\n3. glacier",
          },
        ),
        task(
          "speak-1",
          "Природа России и моего края",
          "speak",
          "~3 мин",
          "Какие природные зоны есть в России или в твоём крае? Опиши 3–4 из них: леса, горы, море, озеро, долину, вулкан.",
          {
            audio: [
              "In Russia there are large forests, high mountains and long rivers.",
              "There are volcanoes on the Kamchatka Peninsula.",
              "The coastline of the Black Sea is very popular with tourists.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-07",
      title: "Дикие животные и исчезающие виды",
      summary: "Говорим о животных и исчезающих видах: tiger, elephant, panda, polar bear, species, in danger, become extinct, habitat.",
      blocks: [
        p(
          "Дикие животные живут в разных природных зонах: тигры — в лесах Азии, слоны — в саванне, панды — в бамбуковых лесах Китая, белые медведи — в Арктике. Некоторые виды находятся в опасности и могут исчезнуть.",
        ),
        table(
          ["Животное", "Где живёт", "Чем питается", "Почему в опасности"],
          [
            ["tiger", "forests of Asia", "meat", "hunting and deforestation"],
            ["elephant", "African savannah", "plants and leaves", "habitat loss"],
            ["panda", "bamboo forests of China", "bamboo", "few forests left"],
            ["polar bear", "the Arctic", "fish and seals", "melting ice"],
          ],
        ),
        note(
          "Species — и единственное, и множественное число: this species, many species. «Находиться под угрозой» — be in danger / be endangered. «Вымереть» — become extinct (become — became — become). «Питаться чем-то» — feed on: Pandas feed on bamboo.",
        ),
        list([
          "Tigers are in danger because people hunt them and cut down their forests.",
          "The giant panda feeds on bamboo and lives in the mountains of China.",
          "If we don't protect polar bears, they may become extinct.",
          "This species of bird lives only on one island.",
        ]),
        quiz(
          [
            q("Many species ___ danger because their habitat is disappearing.", ["in", "on", "of", "at"], 0, "Устойчивое выражение: be in danger — быть в опасности."),
            q("If we don't protect polar bears, they may ___ extinct.", ["get", "become", "take", "make"], 1, "Стать исчезающим видом — become extinct."),
            q("The giant panda feeds ___ bamboo.", ["on", "in", "of", "to"], 0, "Питаться чем-то — feed on."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски",
          "write",
          "~2 мин",
          "Вставь слова: in danger, habitat, extinct, species, feed.\n1. The tiger is an endangered ___ .\n2. Polar bears are ___ because the ice is melting.\n3. Pandas ___ on bamboo.\n4. Deforestation destroys the natural ___ of many animals.\n5. If we don't protect these animals, they will become ___.",
          { answer: "1. species\n2. in danger\n3. feed\n4. habitat\n5. extinct" },
        ),
        task(
          "listen-1",
          "Белые медведи",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рассказ. Ответь: 1) Где живут белые медведи? 2) Чем они питаются? 3) Почему они в опасности?",
          {
            audio: [
              "Polar bears live in the Arctic, on the ice near the sea. They hunt seals and fish. Today polar bears are in danger because the ice is melting and their habitat is getting smaller.",
            ],
            answer: "1. В Арктике, на льду.\n2. Тюленями и рыбой.\n3. Лёд тает, и среда обитания становится меньше.",
          },
        ),
        task(
          "speak-1",
          "Расскажи об исчезающем виде",
          "speak",
          "~3 мин",
          "Расскажи об одном исчезающем виде животных (5–6 предложений): где он живёт, чем питается, почему он в опасности и как мы можем ему помочь.",
          {
            audio: [
              "The tiger lives in the forests of Asia.",
              "It feeds on meat and needs a large territory.",
              "Tigers are in danger because people hunt them and cut down forests.",
              "We must protect their habitat.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-08",
      title: "Что я и моя семья делаем для природы",
      summary: "Рассказываем о своих привычках: recycle, reuse, save water, save energy, by + -ing, наречия частоты always, usually, sometimes, never.",
      blocks: [
        p(
          "Личный рассказ о том, что мы делаем для природы, — это 5–6 предложений в Present Simple. Используем наречия частоты always, usually, often, sometimes, never и фразы recycle, reuse, save water, save energy, by + -ing.",
        ),
        list(
          [
            "1. Что мы делаем с мусором: We always recycle paper, glass and plastic.",
            "2. Как мы экономим воду: We save water by taking short showers.",
            "3. Как мы экономим электричество: We turn off the lights when we leave a room.",
            "4. Как мы покупаем продукты: We try to buy eco-friendly products and reuse our bags.",
            "5. Как мы добираемся: My dad often cycles to work, and we use public transport.",
            "6. Вывод: These small things help us protect the environment.",
          ],
          true,
        ),
        table(
          ["Сфера", "Полезные фразы", "Пример"],
          [
            ["Мусор", "recycle, sort, reuse bags", "We recycle paper and glass."],
            ["Вода", "save water, take short showers", "I save water by taking short showers."],
            ["Электричество", "save energy, turn off the lights", "We always turn off the lights."],
            ["Транспорт", "walk, cycle, take the bus", "My dad cycles to work."],
            ["Покупки", "eco-friendly products, reusable bags", "We buy eco-friendly products."],
          ],
        ),
        note(
          "Present Simple + наречия частоты: always, usually, often, sometimes, never. Они стоят перед основным глаголом, но после be: We always recycle paper. We are always careful with water. После try ставим to + инфинитив: I try to save water (я стараюсь экономить воду).",
        ),
        quiz(
          [
            q("We ___ turn off the lights when we leave a room.", ["always", "are always", "always are", "be always"], 0, "Always стоит перед основным глаголом: we always turn off."),
            q("I try ___ water by taking short showers.", ["save", "to save", "saving", "saved"], 1, "Try + to + инфинитив — «стараться что-то делать»: try to save."),
            q("We recycle paper and glass, and we never ___ plastic bags — we reuse them.", ["throw away", "throw", "away", "take off"], 0, "Выбрасывать — throw away (фразовый глагол)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о своей семье",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о том, что ты и твоя семья делаете для природы. Используй always / usually / sometimes / never и фразы из таблицы.",
          { answer: "Образец: In my family we always recycle paper, glass and plastic. We never throw away plastic bags — we reuse them. I save water by taking short showers and turning off the tap. My dad usually cycles to work, and we often go to school on foot. We try to save energy by turning off the lights. These small things help us protect the environment." },
        ),
        task(
          "speak-1",
          "Расскажи, что ты делаешь для природы",
          "speak",
          "~2 мин",
          "Расскажи о том, что ты делаешь для природы, по памяти. Используй не меньше пяти фраз из урока.",
          {
            audio: [
              "We always recycle paper and glass.",
              "I save water by taking short showers.",
              "We turn off the lights to save energy.",
              "My family tries to use less plastic.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня и через неделю",
          "repeat",
          "~2 мин за подход",
          "Расскажи этот текст через 2 дня и через неделю, каждый раз добавляя по одному новому примеру.",
          { repeat: "2 подхода: через 2 дня и через неделю." },
        ),
      ],
    },
    {
      itemId: "b1a-nature-environment-09",
      title: "Пишу призыв или плакат «Защитим планету»",
      summary: "Пишем 5–6 коротких предложений-призывов: императив, Don't…, Let's…, Together we can make a difference!",
      blocks: [
        p(
          "Призыв или плакат «Защитим планету» — это 5–6 коротких предложений. Сначала называем проблему, потом призываем к действию с помощью императива, Let's или We must, и заканчиваем вдохновляющей фразой.",
        ),
        list(
          [
            "1. Заголовок-призыв: Protect our planet! / Save the Earth!",
            "2. Проблема: Every year people cut down millions of trees and pollute the seas.",
            "3. Призыв 1: Recycle paper, glass and plastic!",
            "4. Призыв 2: Don't leave rubbish in the forest! Save water and electricity!",
            "5. Призыв 3: Let's use public transport and plant trees together.",
            "6. Вывод: Together we can make a difference!",
          ],
          true,
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            ["Protect planet!", "Protect our planet!"],
            ["Don't leaving rubbish in the forest!", "Don't leave rubbish in the forest!"],
            ["Let's to plant trees!", "Let's plant trees!"],
            ["Together we can do a difference!", "Together we can make a difference!"],
          ],
        ),
        note(
          "Императив (повелительное наклонение) — это глагол без подлежащего: Recycle paper! Save water! Отрицание: Don't leave rubbish! После Let's — глагол без to: Let's protect the planet! Полезная фраза: Together we can make a difference — Вместе мы можем изменить ситуацию к лучшему.",
        ),
        quiz(
          [
            q("___ water! Turn off the tap.", ["Save", "Saves", "Saving", "To save"], 0, "Повелительное наклонение — глагол без подлежащего и без -s: Save water!"),
            q("___ leave rubbish in the forest!", ["Don't", "Not", "No", "Doesn't"], 0, "Отрицательный императив: Don't + глагол."),
            q("Together we can make a ___.", ["difference", "different", "differently", "differences"], 0, "Устойчивое выражение: make a difference — изменить ситуацию к лучшему."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши призыв «Защитим планету»",
          "write",
          "~5 мин",
          "Напиши призыв или плакат «Защитим планету» (5–6 предложений) по плану из урока: заголовок, проблема, 2–3 призыва и вывод.",
          { answer: "Образец: Protect our planet! Every year people cut down millions of trees and pollute the seas with plastic. Recycle paper, glass and plastic! Don't leave rubbish in the forest! Save water and electricity! Let's plant trees and use public transport. Together we can make a difference!" },
        ),
        task(
          "speak-1",
          "Прочитай призыв вслух",
          "speak",
          "~2 мин",
          "Прочитай свой призыв вслух громко и с выражением, как на митинге. Затем запиши себя на диктофон и проверь произношение.",
          {
            audio: [
              "Protect our planet!",
              "Recycle paper, glass and plastic!",
              "Don't leave rubbish in the forest!",
              "Together we can make a difference!",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь призыв с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи призыв преподавателю. Проверьте вместе: императив, отрицание с Don't, Let's + глагол без to и правильное написание difference.",
        ),
      ],
    },
  ],
};
