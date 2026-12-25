// Урок A2 · Тема «Город и деревня» (city-country).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CITY_COUNTRY_LESSON: CourseLesson = {
  slug: "city-country",
  title: "Жизнь в городе и деревне",
  subtitle:
    "Учимся говорить о городе и деревне: места и объекты, местоимения some-, any-, no-, every-, плюсы и минусы жизни, сравнения, there is / there are, рассказ о своём городе или деревне и текст «Город или деревня».",
  sections: [
    {
      itemId: "a2-city-country-01",
      title: "Места в городе и деревне",
      summary: "Называем места и объекты вокруг нас: a village, a farm, a field, a block of flats, traffic, the countryside, a corner shop, a skyscraper.",
      blocks: [
        p(
          "В городе и в деревне нас окружают разные места. В деревне это поля, фермы и природа, а в городе — многоэтажные дома, магазины, улицы с оживлённым движением. Выучи базовые слова темы.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["a village", "деревня, село", "My grandparents live in a small village."], audio: ["a village"] },
            { cells: ["a farm", "ферма", "We saw cows and sheep on the farm."], audio: ["a farm"] },
            { cells: ["a field", "поле", "There are horses in the field."], audio: ["a field"] },
            { cells: ["a block of flats", "многоквартирный дом", "I live in a tall block of flats."], audio: ["a block of flats"] },
            { cells: ["traffic", "дорожное движение, поток машин", "The traffic is terrible in the morning."], audio: ["traffic"] },
            { cells: ["the countryside", "сельская местность, загород", "We often go to the countryside at the weekend."], audio: ["the countryside"] },
            { cells: ["a corner shop", "магазинчик на углу", "I buy bread at the corner shop."], audio: ["a corner shop"] },
            { cells: ["a skyscraper", "небоскрёб", "There are many skyscrapers in Dubai."], audio: ["a skyscraper"] },
          ],
        ),
        note(
          "Запомни предлоги: live in a village, in a town, in the city, in the countryside, но on a farm (на ферме). Слово traffic неисчисляемое: The traffic is bad (не The traffic are bad). Во множественном числе говорим blocks of flats: two blocks of flats.",
        ),
        list([
          "a neighbourhood — район, соседство: Our neighbourhood is clean and quiet.",
          "fresh air — свежий воздух: I love the fresh air in the countryside.",
          "public transport — общественный транспорт: The city has good public transport.",
          "a traffic jam — пробка на дороге: We were in a traffic jam for an hour.",
          "a suburb — пригород: They live in a quiet suburb of London.",
        ]),
        quiz(
          [
            q("Выбери слово для «многоквартирный дом».", ["a block of flats", "a farm", "a field", "a skyscraper"], 0, "a block of flats — многоквартирный дом."),
            q("My grandparents live in a small ___. There are only ten houses there.", ["capital", "village", "suburb", "traffic"], 1, "village — деревня, небольшой населённый пункт."),
            q("Выбери правильную фразу о ферме.", ["on the farm", "in farm", "at farm", "on farm the"], 0, "На ферме — on a farm / on the farm."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и скажи, город это или деревня",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Для каждого скажи: city или village?",
          { audio: ["There are tall blocks of flats and many skyscrapers. The streets are full of traffic.", "There is one corner shop and a lot of fields around. A farm is near my house.", "There are a lot of cars and buses. The traffic is very bad in the morning."], answer: "1. city\n2. village\n3. city" },
        ),
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя слова: village, farm, field, traffic, countryside.\n1. My aunt lives in a small ___ in the north.\n2. Cows and sheep live on the ___ .\n3. There are a lot of flowers in the ___ .\n4. The ___ is bad in the city centre in the morning.\n5. We go to the ___ to get some fresh air.",
          { answer: "1. village\n2. farm\n3. field\n4. traffic\n5. countryside" },
        ),
        task(
          "speak-1",
          "Опиши, что находится рядом с тобой",
          "speak",
          "~2 мин",
          "Назови 4 места из таблицы, которые есть рядом с твоим домом: There is a… / There are… Проговори их вслух.",
          { audio: ["There is a corner shop near my house.", "There are two blocks of flats in my neighbourhood.", "There is a big field and a farm near my village."] },
        ),
      ],
    },
    {
      itemId: "a2-city-country-02",
      title: "Some-, any-, no-: кто-то, что-то, где-то",
      summary: "Учимся говорить о неизвестных людях, предметах и местах: someone, anything, nowhere — и различать some-, any- и no-.",
      blocks: [
        p(
          "Когда мы не знаем точно, кто, что или где, на помощь приходят местоимения с some-, any- и no-. Они заменяют людей (someone), предметы (something) и места (somewhere).",
        ),
        table(
          ["", "Люди", "Предметы", "Места"],
          [
            { cells: ["some- (утверждение)", "someone", "something", "somewhere"], audio: ["someone", "something", "somewhere"] },
            { cells: ["any- (вопрос, отрицание)", "anyone", "anything", "anywhere"], audio: ["anyone", "anything", "anywhere"] },
            { cells: ["no- (отрицание без not)", "no one", "nothing", "nowhere"], audio: ["no one", "nothing", "nowhere"] },
          ],
        ),
        note(
          "Правило простое: some- — в утвердительных предложениях (There is someone at the door); any- — в вопросах и отрицаниях (Is there anyone at home? I can't see anything); no- — в утвердительном предложении, но с отрицательным смыслом (There is nothing in the box = There isn't anything in the box). Двойное отрицание запрещено: «I can't see nothing» — ошибка!",
        ),
        list([
          "Someone is waiting for you at the door. — Кто-то ждёт тебя у двери.",
          "I can't see anything. — Я ничего не вижу.",
          "We went nowhere yesterday. — Вчера мы никуда не ходили.",
          "There is something sweet in the bag. — В сумке есть что-то сладкое.",
          "No one knows the answer. — Никто не знает ответа.",
        ]),
        quiz(
          [
            q("There is ___ at the door. (предложение утвердительное)", ["anyone", "someone", "nothing", "anywhere"], 1, "В утвердительном предложении — someone."),
            q("I can't see ___ in the dark.", ["something", "anything", "nothing", "someone"], 1, "После can't (отрицание) → anything; nothing дало бы двойное отрицание."),
            q("We didn't go ___ yesterday. The weather was bad.", ["somewhere", "anywhere", "nowhere", "everything"], 1, "Отрицание didn't → anywhere."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь some-, any- или no-",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя подходящее местоимение (some-, any- или no-):\n1. Is there ___ in the fridge?\n2. There is ___ at the door. Open it!\n3. I can't find my keys. They are ___!\n4. I want to go ___ warm this weekend.\n5. There is ___ in the box. It is empty.\n6. I don't know ___ here.",
          { answer: "1. anything\n2. someone\n3. nowhere\n4. somewhere\n5. nothing\n6. anyone" },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I can't see nothing.\n2. Someone are at the door.\n3. Anybody is here?\n4. We went to nowhere yesterday.",
          { answer: "1. I can't see anything. (или I see nothing.)\n2. Someone is at the door.\n3. Is anybody here?\n4. We went nowhere yesterday." },
        ),
        task(
          "speak-1",
          "Составь три предложения о своём доме",
          "speak",
          "~2 мин",
          "Скажи вслух три предложения: одно с someone, одно с anything и одно с somewhere. Ориентируйся на образец.",
          { audio: ["Someone is in the garden.", "I can't see anything from my window.", "I want to go somewhere quiet at the weekend."] },
        ),
      ],
    },
    {
      itemId: "a2-city-country-03",
      title: "Every-: все, всё, везде",
      summary: "Говорим обо всех людях, всех предметах и всех местах сразу: everyone, everything, everywhere.",
      blocks: [
        p(
          "Местоимения с every- объединяют всех или всё: everyone — все люди, everything — все предметы и вещи, everywhere — все места. Они очень частые в рассказах о городе и деревне.",
        ),
        table(
          ["Местоимение", "Перевод", "Пример"],
          [
            { cells: ["everyone / everybody", "все, каждый", "Everyone in my class likes this game."], audio: ["everyone", "Everyone in my class likes this game."] },
            { cells: ["everything", "всё", "Everything is ready for the trip."], audio: ["everything", "Everything is ready for the trip."] },
            { cells: ["everywhere", "везде, повсюду", "There is water everywhere after the rain."], audio: ["everywhere", "There is water everywhere after the rain."] },
          ],
        ),
        note(
          "Важно: everyone и everything — это слова в единственном числе, поэтому глагол после них тоже в единственном числе: Everyone is here (не Everyone are here), Everything is ready (не Everything are ready). Слово everywhere употребляется без предлога: There is water everywhere (не in everywhere).",
        ),
        list([
          "Everyone knows this song. — Все знают эту песню.",
          "Is everything ready? — Всё готово?",
          "I looked for my phone everywhere. — Я везде искал свой телефон.",
          "In summer there are flowers everywhere in the village. — Летом в деревне везде цветы.",
        ]),
        quiz(
          [
            q("___ in my class likes football.", ["Everyone", "Everything", "Everywhere", "No one"], 0, "Everyone — все (о людях); глагол в единственном числе likes."),
            q("Выбери правильное предложение о поездке.", ["Everything are ready.", "Everything is ready.", "Everything be ready.", "Everything is readies."], 1, "Everything — единственное число → is."),
            q("There is water ___ after the rain.", ["everywhere", "everyone", "everything", "every"], 0, "everywhere — везде, без предлога."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь everyone, everything или everywhere",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя нужное слово:\n1. ___ knows this song.\n2. Is ___ ready for the trip?\n3. I looked ___ for my keys.\n4. ___ in the park is green in summer.",
          { answer: "1. Everyone\n2. everything\n3. everywhere\n4. Everything" },
        ),
        task(
          "listen-1",
          "Замени слова на everyone / everything / everywhere",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения со словами all the people, all the things, in all places. Замени их на everyone, everything или everywhere и запиши получившиеся предложения.",
          { audio: ["All the people in my class like this game.", "All the things are ready for the trip.", "You can see water in all places after the rain."], answer: "1. Everyone in my class likes this game.\n2. Everything is ready for the trip.\n3. There is water everywhere after the rain." },
        ),
        task(
          "speak-1",
          "Расскажи о своём районе",
          "speak",
          "~2 мин",
          "Составь и проговори вслух три предложения о своём районе или деревне, используя everyone, everything и everywhere.",
          { audio: ["Everyone in my street knows each other.", "Everything in our park is clean.", "In spring there are flowers everywhere."] },
        ),
      ],
    },
    {
      itemId: "a2-city-country-04",
      title: "Плюсы и минусы: город или деревня?",
      summary: "Описываем жизнь в городе и в деревне: noisy, crowded, a lot to do — peaceful, fresh air, nature.",
      blocks: [
        p(
          "У жизни в городе и в деревне есть свои плюсы и минусы. Город шумный, многолюдный и оживлённый, зато в нём много всего происходит. Деревня тихая и спокойная, там свежий воздух и природа.",
        ),
        table(
          ["В городе (in the city)", "В деревне (in the village / in the countryside)"],
          [
            { cells: ["noisy and crowded", "peaceful and quiet"], audio: ["noisy and crowded", "peaceful and quiet"] },
            { cells: ["a lot of traffic and traffic jams", "fresh air and nature"], audio: ["traffic jams", "fresh air and nature"] },
            { cells: ["there is a lot to do", "there is a lot of open space"], audio: ["there is a lot to do"] },
            { cells: ["lively streets, shops and cafés", "fields, forests and farms"], audio: ["lively streets"] },
          ],
        ),
        note(
          "Полезные слова: crowded — многолюдный (The city centre is always crowded), peaceful — спокойный, тихий (Life in the village is peaceful), lively — оживлённый (The streets are lively at night), fresh air — свежий воздух. «В городе» — in the city, «за городом, в деревне» — in the countryside, in the village.",
        ),
        list([
          "The city is noisy but exciting. — Город шумный, но интересный.",
          "The village is quiet and peaceful. — Деревня тихая и спокойная.",
          "There is fresh air and beautiful nature in the countryside. — За городом свежий воздух и красивая природа.",
          "There is always a lot to do in the city. — В городе всегда есть много чем заняться.",
        ]),
        quiz(
          [
            q("Life in the village is very ___.", ["crowded", "peaceful", "noisy", "lively"], 1, "peaceful — спокойная, тихая."),
            q("Как сказать «Город шумный и многолюдный»?", ["The city is noisy and crowded.", "The city is peaceful and quiet.", "The city is quiet and fresh.", "The city is a village."], 0, "noisy — шумный, crowded — многолюдный."),
            q("Какое слово НЕ описывает деревню?", ["peaceful", "fresh air", "traffic jam", "nature"], 2, "traffic jam — пробка, это жизнь в городе."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Город или деревня?",
          "check",
          "~2 мин",
          "Распредели словосочетания на две группы — city и village:\ncrowded streets, fresh air, traffic jams, a lot to do, peaceful life, beautiful nature",
          { answer: "city: crowded streets, traffic jams, a lot to do\nvillage: fresh air, peaceful life, beautiful nature" },
        ),
        task(
          "speak-1",
          "Назови плюсы и минусы",
          "speak",
          "~2 мин",
          "Проговори вслух по два плюса и минуса жизни в городе и в деревне. Используй слова noisy, crowded, peaceful, fresh air, a lot to do.",
          { audio: ["The city is lively and there is a lot to do, but it is noisy and crowded.", "The village is peaceful and there is fresh air, but there isn't a lot to do."] },
        ),
        task(
          "write-1",
          "Напиши 4 предложения о городе и деревне",
          "write",
          "~4 мин",
          "Напиши два предложения о плюсах и минусах города и два — о деревне. Используй but и слова из таблицы.",
          { answer: "Образец: The city is crowded and noisy, but there is a lot to do. There are traffic jams in the morning. The village is peaceful and there is fresh air. There is beautiful nature around the village." },
        ),
      ],
    },
    {
      itemId: "a2-city-country-05",
      title: "Сравниваем город и деревню",
      summary: "Повторяем сравнительную степень прилагательных и сравниваем жизнь в городе и деревне: quieter than, more crowded than.",
      blocks: [
        p(
          "Чтобы сравнить город и деревню, нам нужна сравнительная степень прилагательных. Короткие прилагательные получают -er, длинные — слово more, а после сравнения всегда стоит слово than (чем).",
        ),
        table(
          ["Прилагательное", "Сравнительная степень", "Пример"],
          [
            { cells: ["quiet", "quieter", "The village is quieter than the city."], audio: ["quieter", "The village is quieter than the city."] },
            { cells: ["noisy", "noisier", "The city is noisier than the village."], audio: ["noisier"] },
            { cells: ["crowded", "more crowded", "The city is more crowded than the village."], audio: ["more crowded", "The city is more crowded than the village."] },
            { cells: ["peaceful", "more peaceful", "The countryside is more peaceful than the city."], audio: ["more peaceful"] },
            { cells: ["good", "better", "The air in the village is better than in the city."], audio: ["better"] },
            { cells: ["bad", "worse", "The traffic is worse today."], audio: ["worse"] },
          ],
        ),
        note(
          "Правописание: big → bigger (удваиваем согласную), noisy → noisier (-y меняется на -i), peaceful → more peaceful (длинное слово). Не говори «more quieter» или «more quiet» — правильно quieter. Усилить сравнение помогут a bit (немного) и much (намного): much quieter, a bit more crowded.",
        ),
        list([
          "The village is safer and quieter than the city. — В деревне безопаснее и тише, чем в городе.",
          "The city is much bigger than my village. — Город намного больше моей деревни.",
          "Life in the countryside is more peaceful than life in the city. — Жизнь за городом спокойнее, чем в городе.",
        ]),
        quiz(
          [
            q("The village is ___ than the city.", ["quiet", "quieter", "more quiet", "quietest"], 1, "quiet — короткое прилагательное → quieter."),
            q("The city is ___ than the village.", ["crowdeder", "more crowded", "more crowding", "most crowded"], 1, "crowded — длинное прилагательное → more crowded."),
            q("Выбери правильное предложение о жизни за городом.", ["Life in the countryside is more peaceful than in the city.", "Life in the countryside is peacefuler than in the city.", "Life in the countryside is more peacefull than in the city.", "Life in the countryside is most peaceful than in the city."], 0, "peaceful → more peaceful; than — чем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй сравнительную степень",
          "write",
          "~2 мин",
          "Напиши сравнительную степень прилагательных:\n1. quiet → ___\n2. noisy → ___\n3. big → ___\n4. peaceful → ___\n5. good → ___\n6. crowded → ___",
          { answer: "1. quieter\n2. noisier\n3. bigger\n4. more peaceful\n5. better\n6. more crowded" },
        ),
        task(
          "speak-1",
          "Сравни город и деревню",
          "speak",
          "~2 мин",
          "Составь и проговори вслух три предложения, сравнивая город и деревню. Используй than, quieter, more crowded, better.",
          { audio: ["The village is quieter than the city.", "The city is more crowded than the village.", "The air in the village is better than in the city."] },
        ),
        task(
          "check-1",
          "Найди ошибку и исправь",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The village is quiet than the city.\n2. The city is more crowded that the village.\n3. The village is peacefuler than the city.\n4. The air in the village is gooder than in the city.",
          { answer: "1. The village is quieter than the city.\n2. The city is more crowded than the village.\n3. The village is more peaceful than the city.\n4. The air in the village is better than in the city." },
        ),
      ],
    },
    {
      itemId: "a2-city-country-06",
      title: "Что находится в моём районе: there is / there are",
      summary: "Описываем свой район: There is a park near my house. There are two shops in my neighbourhood.",
      blocks: [
        p(
          "Чтобы рассказать, что находится в твоём районе, нужна конструкция there is / there are. Она говорит о том, что где-то что-то есть. Выбор зависит от числа: there is — для единственного числа и неисчисляемых слов, there are — для множественного.",
        ),
        table(
          ["Форма", "Когда используем", "Пример"],
          [
            { cells: ["There is + ед. ч.", "один предмет", "There is a park near my house."], audio: ["There is a park near my house."] },
            { cells: ["There are + мн. ч.", "несколько предметов", "There are two shops and a library in my neighbourhood."], audio: ["There are two shops and a library in my neighbourhood."] },
            { cells: ["There isn't / There aren't", "отрицание", "There isn't a cinema here. There aren't any parks."], audio: ["There isn't a cinema here."] },
            { cells: ["Is there…? / Are there…?", "вопрос", "Is there a shop near here? — Yes, there is."], audio: ["Is there a shop near here?", "Yes, there is."] },
          ],
        ),
        note(
          "В вопросе и отрицании с there are часто появляется any: Are there any parks in your neighbourhood? There aren't any parks near my house. Сравни: It is a park (это парк) и There is a park (здесь есть парк). В первом случае мы называем предмет, во втором сообщаем, что он где-то находится.",
        ),
        list([
          "There is fresh air and nature around my house. — Вокруг моего дома свежий воздух и природа.",
          "There are two blocks of flats in my neighbourhood. — В моём районе два многоквартирных дома.",
          "Is there a corner shop near here? — Yes, there is. / No, there isn't.",
          "There isn't a skyscraper in my town. — В моём городе нет небоскрёба.",
        ]),
        quiz(
          [
            q("___ two parks near my house.", ["There is", "There are", "It is", "There have"], 1, "two parks — множественное число → There are."),
            q("___ a big shop in our neighbourhood?", ["Is there", "Are there", "There is", "Has there"], 0, "a big shop — единственное число; вопрос → Is there…?"),
            q("Выбери правильное предложение о районе.", ["There are a lot of people in the street.", "There is a lot of people in the street.", "There are much people in the street.", "There have a lot of people in the street."], 0, "people — множественное число → There are."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой район",
          "write",
          "~3 мин",
          "Напиши 4 предложения о своём районе: используй There is / There are и одно отрицание There isn't / There aren't.",
          { answer: "Образец: There is a park near my house. There are two shops and a corner shop in my neighbourhood. There is a school next to the park. There isn't a cinema in my area." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. There is two schools in my area.\n2. There are a big supermarket near my house.\n3. Is there any parks in your neighbourhood?\n4. There aren't a cinema here.",
          { answer: "1. There are two schools in my area.\n2. There is a big supermarket near my house.\n3. Are there any parks in your neighbourhood?\n4. There isn't a cinema here." },
        ),
        task(
          "speak-1",
          "Расскажи, что есть в твоём районе",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения о своём районе с there is / there are. Повтори образец за диктором, затем скажи о себе.",
          { audio: ["There is a park near my house.", "There are two shops in my neighbourhood.", "There isn't a museum in my town.", "Is there a library near here? — Yes, there is."] },
        ),
      ],
    },
    {
      itemId: "a2-city-country-07",
      title: "Где мне нравится жить и почему",
      summary: "Говорим о своих предпочтениях: I like living in the city because there is a lot to do. I prefer the countryside because it is peaceful.",
      blocks: [
        p(
          "Чтобы сказать, где тебе нравится жить, используй I like living in… или I prefer…, а причину назови с помощью because (потому что). После like и prefer глагол получает окончание -ing: like living, prefer living.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["I like living in…", "Мне нравится жить в…", "I like living in the city."], audio: ["I like living in the city."] },
            { cells: ["I prefer…", "Я предпочитаю…", "I prefer the countryside."], audio: ["I prefer the countryside."] },
            { cells: ["… because…", "… потому что…", "I like living in the city because there is a lot to do."], audio: ["I like living in the city because there is a lot to do."] },
            { cells: ["There is a lot to do.", "Есть много чем заняться.", "In the city there is a lot to do."], audio: ["There is a lot to do."] },
            { cells: ["… because it is peaceful.", "… потому что там спокойно.", "I love the village because it is peaceful."], audio: ["I love the village because it is peaceful."] },
          ],
        ),
        note(
          "После because всегда идёт подлежащее и глагол: because it is peaceful (не because is peaceful), because there is a lot to do. Фраза a lot to do — «много чем заняться»: There is a lot to do in the city. Не забудь предлог в конце вопроса: Where do you like living? — Где тебе нравится жить?",
        ),
        list([
          "I like living in the city because there is a lot to do. — Мне нравится жить в городе, потому что там есть много чем заняться.",
          "I don't like living in a noisy city. — Мне не нравится жить в шумном городе.",
          "I prefer the village because there is fresh air and nature. — Я предпочитаю деревню, потому что там свежий воздух и природа.",
          "Where do you like living? — Где тебе нравится жить?",
        ]),
        quiz(
          [
            q("I like ___ in the city because there is a lot to do.", ["live", "living", "to living", "lives"], 1, "После like — глагол с -ing: like living."),
            q("Выбери правильное предложение с because.", ["I like the village because it is peaceful.", "I like the village because is peaceful.", "I like the village because it peaceful.", "I like the village why it is peaceful."], 0, "После because нужно подлежащее и глагол: because it is peaceful."),
            q("«В городе есть много чем заняться» по-английски:", ["There is a lot to do in the city.", "There are a lot to do in the city.", "There is a lot to doing in the city.", "There has a lot to do in the city."], 0, "There is a lot to do — устойчивая фраза."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Где тебе нравится жить?",
          "speak",
          "~2 мин",
          "Скажи вслух три предложения: где тебе нравится жить, где не нравится и почему. Используй like living, because и a lot to do.",
          { audio: ["I like living in the city because there is a lot to do.", "I like living in the country because it is peaceful and there is fresh air.", "I don't like living in a noisy city."] },
        ),
        task(
          "listen-1",
          "Послушай и скажи: city или country?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три мнения. Для каждого скажи, о чём говорит человек: city или country?",
          { audio: ["I love the fresh air and the nature. I don't like noisy streets.", "There is a lot to do here. I can go to a concert or a café with my friends.", "I live on a farm. I see fields and cows every day."], answer: "1. country\n2. city\n3. country" },
        ),
        task(
          "write-1",
          "Напиши, где ты хочешь жить",
          "write",
          "~4 мин",
          "Напиши 4 предложения о том, где тебе нравится жить и почему. Используй I like living in…, because, there is / there are, a lot to do.",
          { answer: "Образец: I like living in the city because there is a lot to do. There are many shops and parks. I also like visiting my grandparents in the village because it is peaceful and there is fresh air." },
        ),
      ],
    },
    {
      itemId: "a2-city-country-08",
      title: "Рассказываю о своём городе или деревне",
      summary: "Составляем рассказ из 5–6 предложений: где мы живём, какое это место, что там есть и почему оно нам нравится.",
      blocks: [
        p(
          "Рассказ о своём городе или деревне строится по простому плану: где ты живёшь → какое это место → что в нём есть → что ты там делаешь → почему тебе нравится. Каждое предложение должно быть полным: с подлежащим и глаголом.",
        ),
        list(
          [
            "1) Где живу: I live in a small town / a big city / a village.",
            "2) Какое место: It is quiet and green. / It is big and lively.",
            "3) Что есть: There is a park. / There are two schools and a museum.",
            "4) Что я делаю: In the evening I walk with my friends.",
            "5) Почему нравится: I like my town because it is peaceful.",
          ],
          true,
        ),
        note(
          "Полезные фразы для рассказа: near my house (рядом с домом), in the centre (в центре), in the south of Russia (на юге России), The capital of Russia is… В рассказе чередуй There is и There are, а в конце обязательно объясни причину с because.",
        ),
        table(
          ["Фраза", "Пример"],
          [
            { cells: ["I live in…", "I live in a small town."], audio: ["I live in a small town."] },
            { cells: ["It is… and…", "It is quiet and green."], audio: ["It is quiet and green."] },
            { cells: ["There is / There are…", "There is a river and two parks near the town."], audio: ["There is a river and two parks near the town."] },
            { cells: ["I like my town because…", "I like my town because it is peaceful."], audio: ["I like my town because it is peaceful."] },
          ],
        ),
        quiz(
          [
            q("Выбери правильное начало рассказа о своём городе.", ["I live in a small town.", "I living in a small town.", "I am live in a small town.", "I live on a small town."], 0, "I live in… — я живу в…"),
            q("Какое предложение правильно описывает, что есть в городе?", ["There is a river and two parks in my town.", "There are a river and two parks in my town.", "There have a river and two parks in my town.", "There is a river and two park in my town."], 0, "Первое существительное a river в единственном числе → There is."),
            q("Чем лучше закончить рассказ о своём городе?", ["I like my town because it is peaceful.", "My town is in Russia and.", "I like my town because is peaceful.", "I like my town because it peaceful."], 0, "because + подлежащее + глагол: because it is peaceful."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о своём городе или деревне",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока. Проверь: чередуются ли There is и There are, есть ли because в конце.",
          { answer: "Образец: I live in a small town. It is quiet and green. There is a river and a park near my house. There are two schools and a small museum in my town. In the evening I walk with my friends. I like my town because it is peaceful." },
        ),
        task(
          "speak-1",
          "Расскажи о своём городе вслух",
          "speak",
          "~2 мин",
          "Проговори свой рассказ из задания write-1 вслух 2 раза. Ориентируйся на образец и повтори его за диктором.",
          { audio: ["I live in a small town.", "It is quiet and green.", "There are two parks near my house.", "I like my town because it is peaceful."] },
        ),
        task(
          "listen-1",
          "Послушай рассказ и ответь на вопросы",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай рассказ. Ответь на вопросы: 1) Где живёт девочка? 2) Что находится за деревней? 3) Какой магазин там есть? 4) Почему ей нравится деревня?",
          { audio: ["I live in a small village near the forest. There is a lake behind the village. There are no big shops, but there is a corner shop. I like my village because it is peaceful and there is fresh air."], answer: "1. In a small village near the forest.\n2. A lake.\n3. A corner shop.\n4. Because it is peaceful and there is fresh air." },
        ),
      ],
    },
    {
      itemId: "a2-city-country-09",
      title: "Пишу текст «Город или деревня»",
      summary: "Пишем короткий текст из 5–6 предложений: что мы выбираем, почему, чем город и деревня отличаются и что нам в них нравится.",
      blocks: [
        p(
          "В коротком тексте «Город или деревня» мало назвать свой выбор — нужно объяснить его и сравнить два места. Собери текст из пяти частей: мнение → причина → сравнение → пример → вывод.",
        ),
        list(
          [
            "1) Мнение: I prefer the city / the village / the countryside.",
            "2) Причина: … because there is a lot to do / because it is peaceful.",
            "3) Сравнение: The city is more crowded than the village.",
            "4) Пример: There is fresh air and nature in the village.",
            "5) Вывод: But I like visiting my grandparents in the village.",
          ],
          true,
        ),
        note(
          "Полезные конструкции: prefer + существительное или -ing (I prefer the city, I prefer living in the city); there are more opportunities — здесь больше возможностей; more crowded than, quieter than — сравнения. Союз but помогает показать другую сторону: The city is crowded, but there is a lot to do.",
        ),
        table(
          ["Что пишем", "Образец предложения"],
          [
            { cells: ["Мнение и причина", "I prefer the city because there are more opportunities."], audio: ["I prefer the city because there are more opportunities."] },
            { cells: ["Сравнение", "The city is more crowded than the village."], audio: ["The city is more crowded than the village."] },
            { cells: ["Пример", "There are many schools and clubs for children."], audio: ["There are many schools and clubs for children."] },
            { cells: ["Вывод", "But I like visiting my grandparents in the village because it is peaceful."], audio: ["But I like visiting my grandparents in the village because it is peaceful."] },
          ],
        ),
        quiz(
          [
            q("Выбери правильное начало текста «Город или деревня».", ["I prefer the city because there are more opportunities.", "I prefer the city because there is more opportunities.", "I prefer the city because are more opportunities.", "I prefer the city because more opportunities."], 0, "opportunities — множественное число → there are."),
            q("Какое предложение правильно сравнивает город и деревню?", ["The city is more crowded than the village.", "The city is more crowded that the village.", "The city is crowdeder than the village.", "The city is more crowded of the village."], 0, "more crowded than — более многолюдный, чем…"),
            q("Выбери правильное предложение о деревне.", ["The village is quieter than the city.", "The village is more quiet than the city.", "The village is quieter that the city.", "The village is quiet than the city."], 0, "quiet → quieter than."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Город или деревня»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений по плану из урока: мнение, причина, сравнение, пример и вывод. Используй there is / there are, because и сравнительную степень.",
          { answer: "Образец: I prefer the city because there are more opportunities. There are many schools and clubs for children. The city is more crowded than the village, but there is a lot to do. I also like visiting my grandparents in the village. It is quieter than the city and there is fresh air. I like both places!" },
        ),
        task(
          "check-1",
          "Найди три ошибки в тексте",
          "check",
          "~3 мин",
          "В тексте три ошибки. Найди и исправь их:\nI prefer the village. It is more quiet than the city. There is fresh air and nature everywhere. There is many fields near my grandparents' farm. I like visit them in summer.",
          { answer: "1. It is quieter than the city.\n2. There are many fields near my grandparents' farm.\n3. I like visiting them in summer." },
        ),
        task(
          "repeat-1",
          "Повтори через 2 и 5 дней",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня перечитай свой текст вслух и исправь ошибки. Через 5 дней напиши новый текст «Город или деревня» на ту же тему, но с противоположным мнением.",
          { repeat: "2 подхода: через 2 и 5 дней." },
        ),
      ],
    },
  ],
};
