// Урок A1 · Тема «Погода и времена года» (weather-seasons).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const WEATHER_SEASONS_LESSON: CourseLesson = {
  slug: "weather-seasons",
  title: "Погода и времена года",
  subtitle:
    "Учимся говорить о погоде: it's + прилагательное, времена года и месяцы, вопросы What's the weather like?, Present Continuous и -ing формы, описание картинки и любимого сезона.",
  sections: [
    {
      itemId: "a1-weather-seasons-01",
      title: "Погода: it's + прилагательное",
      summary: "Говорим о погоде простыми фразами: It's sunny. It's rainy. It's hot. It's cold.",
      blocks: [
        p(
          "Когда мы говорим о погоде, в английском предложении всегда есть it и глагол is. Вместе они дают It's: It's sunny. Буквально — «это есть солнечно», а на русский переводим одним словом: «Солнечно».",
        ),
        table(
          ["Погода", "По-английски", "Перевод"],
          [
            { cells: ["☀️", "It's sunny.", "Солнечно."], audio: ["It's sunny."] },
            { cells: ["🌧️", "It's rainy.", "Дождливо."], audio: ["It's rainy."] },
            { cells: ["🔥", "It's hot.", "Жарко."], audio: ["It's hot."] },
            { cells: ["🥶", "It's cold.", "Холодно."], audio: ["It's cold."] },
            { cells: ["💨", "It's windy.", "Ветрено."], audio: ["It's windy."] },
            { cells: ["☁️", "It's cloudy.", "Облачно."], audio: ["It's cloudy."] },
            { cells: ["🌤️", "It's warm.", "Тепло."], audio: ["It's warm."] },
          ],
        ),
        note(
          "Слова sunny, rainy, windy, cloudy образованы от существительных sun, rain, wind, cloud с помощью -y. А вот hot, cold и warm — просто прилагательные, их надо запомнить.",
        ),
        list([
          "It's sunny. ✅ — It sunny. ❌ (нужен глагол is)",
          "It's rainy. ✅ — It's rain. ❌ (rain — дождь, rainy — дождливый)",
          "It's cold. ✅ — It's a cold. ❌ (артикль a не нужен)",
          "Отрицание: It isn't cold. — Не холодно.",
        ]),
        quiz(
          [
            q(
              "Как сказать «Сегодня солнечно»?",
              ["It sunny today.", "It's sunny today.", "Today sunny is.", "It's sun today."],
              1,
              "О погоде говорим It's + прилагательное: It's sunny.",
            ),
            q(
              "It's ___ today. Take an umbrella.",
              ["sunny", "rainy", "windy", "hot"],
              1,
              "rainy — дождливый, поэтому нужен зонт.",
            ),
            q(
              "Выбери правильное отрицание: «Сегодня не холодно».",
              ["It cold not today.", "It isn't cold today.", "It not cold today.", "It doesn't cold today."],
              1,
              "isn't = is not: It isn't cold today.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи погоду",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай 4 описания. Запиши, какая это погода: sunny, rainy, windy или cold.",
          {
            audio: [
              "Take an umbrella! It's rainy today.",
              "I'm wearing a warm coat. It's cold.",
              "Look at the trees! It's windy.",
              "Let's go to the beach! It's sunny.",
            ],
            answer: "1. rainy\n2. cold\n3. windy\n4. sunny",
          },
        ),
        task(
          "write-1",
          "Составь предложения из слов",
          "write",
          "~3 мин",
          "Запиши предложения, поставив слова в правильном порядке:\n1. is / It / today / sunny .\n2. cold / It / isn't / today .\n3. windy / It's / and / cloudy .\n4. warm / It's / sunny / and .",
          {
            answer: "1. It is sunny today.\n2. It isn't cold today.\n3. It's windy and cloudy.\n4. It's warm and sunny.",
          },
        ),
        task(
          "speak-1",
          "Опиши погоду за окном",
          "speak",
          "~2 мин",
          "Посмотри в окно и проговори вслух 3–4 предложения о погоде: It's… / It isn't… Сначала послушай образец.",
          { audio: ["It's cloudy today. It isn't sunny.", "It's warm. It isn't windy."] },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-02",
      title: "Времена года и месяцы",
      summary: "Называем четыре сезона и двенадцать месяцев и говорим, какая погода бывает в каждый из них.",
      blocks: [
        p(
          "В году четыре времени года — seasons: winter, spring, summer и autumn. В каждом сезоне три месяца. Названия времён года и месяцев в английском пишутся с маленькой буквы, если не стоят в начале предложения.",
        ),
        table(
          ["Время года", "Месяцы", "Погода"],
          [
            { cells: ["winter", "December, January, February", "cold, snowy"], audio: ["winter", "December", "January", "February"] },
            { cells: ["spring", "March, April, May", "warm, rainy, windy"], audio: ["spring", "March", "April", "May"] },
            { cells: ["summer", "June, July, August", "hot, sunny"], audio: ["summer", "June", "July", "August"] },
            { cells: ["autumn", "September, October, November", "rainy, cloudy, windy"], audio: ["autumn", "September", "October", "November"] },
          ],
        ),
        table(
          ["Месяц", "Месяц", "Месяц"],
          [
            { cells: ["December", "January", "February"], audio: ["December", "January", "February"] },
            { cells: ["March", "April", "May"], audio: ["March", "April", "May"] },
            { cells: ["June", "July", "August"], audio: ["June", "July", "August"] },
            { cells: ["September", "October", "November"], audio: ["September", "October", "November"] },
          ],
        ),
        note(
          "С временами года и месяцами используем предлог in: in winter, in July, in December. Не говорим on winter или at August. В Америке вместо autumn часто говорят fall.",
        ),
        quiz(
          [
            q(
              "Какой месяц идёт сразу после February?",
              ["January", "March", "April", "December"],
              1,
              "Порядок месяцев: January, February, March…",
            ),
            q(
              "In winter in Russia it's usually ___.",
              ["hot and sunny", "cold and snowy", "warm and rainy", "very hot"],
              1,
              "Зимой в России обычно холодно и снежно: cold and snowy.",
            ),
            q(
              "Как правильно сказать: «В августе жарко»?",
              ["It's hot in August.", "It's hot on August.", "It's hot at August.", "Hot in August."],
              0,
              "С месяцами предлог in, и не забываем It's: It's hot in August.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и выпиши месяц",
          "listen",
          "~2 мин",
          "Послушай предложения и запиши месяц, о котором идёт речь.",
          {
            audio: [
              "It's cold and snowy in December.",
              "It's hot in July.",
              "It's rainy in October.",
              "It's warm and sunny in May.",
            ],
            answer: "1. December\n2. July\n3. October\n4. May",
          },
        ),
        task(
          "write-1",
          "Раздели месяцы по временам года",
          "write",
          "~3 мин",
          "Напиши 12 месяцев в четыре столбика: winter, spring, summer, autumn. В каждом столбике должно быть по три месяца.",
          {
            answer:
              "winter: December, January, February\nspring: March, April, May\nsummer: June, July, August\nautumn: September, October, November",
          },
        ),
        task(
          "speak-1",
          "Назови месяцы по порядку",
          "speak",
          "~2 мин",
          "Прослушай и повтори названия всех месяцев, начиная с January. Затем назови их по памяти.",
          {
            audio: [
              "January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December",
            ],
            repeat: "Повтори 2 раза: по порядку и с конца.",
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-03",
      title: "What's the weather like? — спрашиваем о погоде",
      summary: "Учимся задавать вопросы о погоде и отвечать на них: What's the weather like today? — It's warm and sunny.",
      blocks: [
        p(
          "Чтобы спросить «Какая сегодня погода?», говорим: What's the weather like today? Слово like здесь не значит «нравиться» — вместе с what оно помогает спросить «какая». Дословно вопрос звучит «На что похожа погода?».",
        ),
        table(
          ["Вопрос", "Ответ"],
          [
            { cells: ["What's the weather like today?", "It's warm and sunny."], audio: ["What's the weather like today?"] },
            { cells: ["What's the weather like in winter?", "It's cold and snowy."], audio: ["What's the weather like in winter?"] },
            { cells: ["Is it cold today?", "Yes, it is. / No, it isn't."], audio: ["Is it cold today?"] },
            { cells: ["Is it rainy in London?", "Yes, it is. It's often rainy."], audio: ["Is it rainy in London?"] },
          ],
        ),
        note(
          "What's = What is. В вопросе о погоде не обойтись без the: What's the weather like? Слово weather не ставим во множественное число.",
        ),
        list([
          "What's the weather like today? ✅ — What weather like today? ❌",
          "What's the weather like in Moscow? ✅ — What's the weather like Moscow? ❌ (нужен in)",
          "Короткие ответы: Yes, it is. / No, it isn't.",
        ]),
        quiz(
          [
            q(
              "Выбери правильный вопрос о погоде.",
              [
                "What weather like today?",
                "What's the weather like today?",
                "How weather today?",
                "What's weather today like?",
              ],
              1,
              "Нужны What's, the и like: What's the weather like today?",
            ),
            q(
              "— What's the weather like? — ___ warm and sunny.",
              ["He's", "It's", "They're", "She's"],
              1,
              "О погоде говорим it: It's warm and sunny.",
            ),
            q(
              "— Is it cold today? — Yes, ___.",
              ["it is", "it does", "is it", "it isn't"],
              0,
              "Короткий ответ на вопрос с is: Yes, it is.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог о погоде",
          "speak",
          "~2 мин",
          "Послушай образец, затем разыграй похожий диалог: спроси о погоде сегодня и в другое время года и ответь.",
          {
            audio: [
              "What's the weather like today?",
              "It's warm and sunny. Is it cold in winter?",
              "Yes, it is. It's very cold and snowy.",
            ],
            answer: "Диалог из 4–6 реплик.",
          },
        ),
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Запиши вопросы, поставив слова в правильном порядке:\n1. the / what's / like / weather / today ?\n2. it / is / cold / today ?\n3. weather / what's / the / like / in winter ?\n4. it / rainy / is / in autumn ?",
          {
            answer:
              "1. What's the weather like today?\n2. Is it cold today?\n3. What's the weather like in winter?\n4. Is it rainy in autumn?",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. What weather like today?\n2. It's rain today.\n3. Is it cold? — Yes, it's.\n4. What's the weather like? — He's sunny.",
          {
            answer:
              "1. What's the weather like today?\n2. It's rainy today.\n3. Is it cold? — Yes, it is.\n4. What's the weather like? — It's sunny.",
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-04",
      title: "Present Continuous: что происходит сейчас",
      summary: "Описываем то, что происходит прямо сейчас: It's raining. The sun is shining. The birds are singing.",
      blocks: [
        p(
          "Когда мы смотрим в окно и рассказываем, что происходит сейчас, в этот момент, используем Present Continuous: am / is / are + глагол с -ing. It's raining. — «Идёт дождь» (прямо сейчас).",
        ),
        table(
          ["Кто / что", "Форма", "Пример", "Перевод"],
          [
            ["I", "am + -ing", "I am wearing a coat.", "Я в пальто (надето сейчас)."],
            ["It", "is + -ing", "It is raining.", "Идёт дождь."],
            ["The sun", "is + -ing", "The sun is shining.", "Солнце светит."],
            ["The birds", "are + -ing", "The birds are singing.", "Птицы поют."],
            ["We", "are + -ing", "We are playing outside.", "Мы играем на улице."],
          ],
        ),
        note(
          "Подсказки Present Continuous: now (сейчас), Look! (смотри!), Listen! (послушай!). Например: Look! It's snowing. — Смотри! Идёт снег.",
        ),
        list([
          "rain → It's raining. — Идёт дождь.",
          "snow → It's snowing. — Идёт снег.",
          "shine → The sun is shining. — Солнце светит.",
          "blow → The wind is blowing. — Ветер дует.",
          "wear → I'm wearing a warm coat. — На мне тёплое пальто.",
        ]),
        quiz(
          [
            q(
              "Look! It ___ now.",
              ["rain", "rains", "is raining", "raining"],
              2,
              "Слова now и Look! подсказывают Present Continuous: is raining.",
            ),
            q("The sun ___ shining.", ["am", "is", "are", "do"], 1, "The sun = it → is shining."),
            q("The birds ___ singing.", ["is", "am", "are", "does"], 2, "The birds = they → are singing."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки",
          "write",
          "~3 мин",
          "Составь предложения в Present Continuous (am / is / are + глагол с -ing):\n1. Look! It ___ (rain).\n2. The sun ___ (shine).\n3. The birds ___ (sing).\n4. I ___ (wear) a warm coat.\n5. We ___ (play) in the park.",
          {
            answer:
              "1. Look! It is raining.\n2. The sun is shining.\n3. The birds are singing.\n4. I am wearing a warm coat.\n5. We are playing in the park.",
          },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что происходит",
          "listen",
          "~2 мин",
          "Послушай 4 предложения и переведи их на русский. Проверь себя по ответу.",
          {
            audio: [
              "Look! It's snowing.",
              "Listen! The birds are singing.",
              "The sun is shining. It's warm.",
              "I'm wearing a warm coat.",
            ],
            answer: "1. Смотри! Идёт снег.\n2. Послушай! Птицы поют.\n3. Солнце светит. Тепло.\n4. На мне тёплое пальто.",
          },
        ),
        task(
          "speak-1",
          "Что происходит сейчас за окном?",
          "speak",
          "~2 мин",
          "Проговори 3–4 предложения о том, что происходит прямо сейчас: It's… / The sun is… / The birds are… Сначала послушай образец.",
          {
            audio: [
              "It's raining now. The sky is grey.",
              "The sun is shining and the birds are singing.",
              "I'm sitting at home and drinking tea.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-05",
      title: "-ing формы глаголов: правила написания",
      summary: "Учимся правильно прибавлять -ing: raining, shining, running, making, lying — и не путать удвоение согласных.",
      blocks: [
        p(
          "Чтобы образовать Present Continuous, к глаголу прибавляют -ing. Обычно просто добавляем окончание: rain → raining, shine → shining. Но есть три важных правила, которые нужно запомнить.",
        ),
        table(
          ["Правило", "Что происходит", "Примеры"],
          [
            ["1. Обычное окончание", "просто + -ing", "rain → raining, watch → watching, play → playing"],
            ["2. Немая -e", "-e убирается", "make → making, skate → skating, dance → dancing"],
            ["3. Краткий гласный + согласная", "согласная удваивается", "run → running, swim → swimming, sit → sitting"],
            ["4. Окончание -ie", "-ie меняется на -y", "lie → lying, die → dying"],
          ],
        ),
        note(
          "Буква -y при прибавлении -ing не меняется: play → playing, fly → flying, study → studying. А вот глаголы на -ee сохраняют -e: see → seeing.",
        ),
        list([
          "НЕ: runing, swiming, siting ❌ → НУЖНО: running, swimming, sitting ✅",
          "НЕ: makeing, shineing, danceing ❌ → НУЖНО: making, shining, dancing ✅",
          "НЕ: lieing ❌ → НУЖНО: lying ✅",
        ]),
        quiz(
          [
            q(
              "Как образуется -ing форма глагола run?",
              ["runing", "running", "runeing", "runnning"],
              1,
              "Краткий гласный + одна согласная → согласная удваивается: running.",
            ),
            q(
              "Выбери правильную -ing форму глагола make.",
              ["makeing", "makking", "making", "macing"],
              2,
              "Немая -e убирается: making.",
            ),
            q(
              "Как пишется -ing форма глагола lie?",
              ["lieing", "lying", "liing", "lyeing"],
              1,
              "-ie меняется на -y: lying.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй -ing форму",
          "write",
          "~3 мин",
          "Напиши -ing форму глаголов:\n1. rain → ___\n2. shine → ___\n3. run → ___\n4. make → ___\n5. lie → ___\n6. swim → ___\n7. watch → ___\n8. sit → ___\n9. dance → ___\n10. play → ___",
          {
            answer:
              "1. raining\n2. shining\n3. running\n4. making\n5. lying\n6. swimming\n7. watching\n8. sitting\n9. dancing\n10. playing",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в -ing формах",
          "check",
          "~2 мин",
          "В каждой строке -ing форма написана с ошибкой. Исправь:\n1. runing\n2. makeing\n3. swiming\n4. lieing\n5. shineing\n6. playng",
          {
            answer: "1. running\n2. making\n3. swimming\n4. lying\n5. shining\n6. playing",
          },
        ),
        task(
          "listen-1",
          "Послушай и повтори пары",
          "listen",
          "~2 мин",
          "Нажми 🔊 и повторяй за диктором пары «глагол — -ing форма». Обрати внимание на удвоение согласных.",
          {
            audio: ["rain — raining", "shine — shining", "run — running", "make — making", "lie — lying", "swim — swimming"],
            repeat: "Повтори каждую пару 2 раза.",
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-06",
      title: "Вопросы и отрицания в Present Continuous",
      summary: "Строим вопросы Is it raining? What are you doing? и отрицания It isn't raining. They aren't playing.",
      blocks: [
        p(
          "Чтобы задать вопрос в Present Continuous, выносим am / is / are перед подлежащим: It is raining → Is it raining? В отрицании к am / is / are просто добавляем not: isn't, aren't.",
        ),
        table(
          ["Тип", "It", "They"],
          [
            ["Утверждение", "It is raining.", "They are playing outside."],
            ["Вопрос", "Is it raining?", "Are they playing outside?"],
            ["Отрицание", "It isn't raining.", "They aren't playing outside."],
            ["Короткий ответ", "Yes, it is. / No, it isn't.", "Yes, they are. / No, they aren't."],
          ],
        ),
        note(
          "В вопросе с вопросительным словом порядок такой: вопросительное слово → am / is / are → подлежащее → глагол с -ing. What are you doing? Where is he going?",
        ),
        list([
          "Is it raining? ✅ — It is raining? ❌ (в вопросе is впереди)",
          "I'm not wearing a coat. — am not сокращается в I'm not, а не в amn't.",
          "They aren't playing outside. = They are not playing outside.",
        ]),
        quiz(
          [
            q("___ it raining? — No, it isn't.", ["Is", "Are", "Does", "Do"], 0, "It → is; в вопросе Is it raining?"),
            q("They ___ playing outside.", ["isn't", "aren't", "don't", "is not"], 1, "They → are → aren't."),
            q(
              "Как спросить «Что сейчас делает твой друг?»",
              [
                "What your friend is doing?",
                "What is your friend doing?",
                "What does your friend doing?",
                "What your friend doing is?",
              ],
              1,
              "Порядок: what → is → your friend → doing.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы в Present Continuous:\n1. it / is / raining ?\n2. they / are / playing outside ?\n3. what / you / are / doing ?\n4. he / is / wearing a coat ?",
          {
            answer:
              "1. Is it raining?\n2. Are they playing outside?\n3. What are you doing?\n4. Is he wearing a coat?",
          },
        ),
        task(
          "write-2",
          "Сделай предложения отрицательными",
          "write",
          "~2 мин",
          "Перепиши предложения в отрицательной форме:\n1. It is raining.\n2. They are playing outside.\n3. I am wearing a coat.\n4. She is reading a book.",
          {
            answer:
              "1. It isn't raining.\n2. They aren't playing outside.\n3. I'm not wearing a coat.\n4. She isn't reading a book.",
          },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух вопросы из образца и ответь на них коротко: Yes, it is. / No, it isn't. / I'm…",
          {
            audio: [
              "Is it raining? — No, it isn't.",
              "Are the birds singing? — Yes, they are.",
              "What are you doing? — I'm doing my homework.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-07",
      title: "Описываю картинку или вид за окном",
      summary: "Составляем описание из 4–5 предложений: какая погода, что делают люди и звери, что делаю я.",
      blocks: [
        p(
          "Описание картинки или вида за окном — это 4–5 предложений в Present Continuous. Сначала называем время года и погоду, потом рассказываем, что делают люди или животные, и в конце можно сказать, что делаем мы.",
        ),
        list(
          [
            "1) Время года и погода: It's winter. It's snowing.",
            "2) Кто и что делает: Children are playing in the snow.",
            "3) Подробности: They are wearing warm coats.",
            "4) Я: I'm sitting at home and looking out of the window.",
          ],
          true,
        ),
        table(
          ["Образец описания", "Перевод"],
          [
            ["It's winter. It's snowing.", "Зима. Идёт снег."],
            ["Children are playing in the snow.", "Дети играют в снегу."],
            ["A dog is running in the park.", "Собака бегает в парке."],
            ["I'm sitting at home and looking out of the window.", "Я сижу дома и смотрю в окно."],
          ],
        ),
        note(
          "Полезные начала: Look at the picture! / In the picture… / In the photo… Действия на картинке описываем в Present Continuous: are playing, is running, is shining.",
        ),
        quiz(
          [
            q(
              "Выбери лучшее описание картинки: идёт снег, дети играют.",
              [
                "It's snowing. Children are playing.",
                "It snows. Children play.",
                "It's snow. Children are play.",
                "It's snowing. Children are play.",
              ],
              0,
              "Что происходит на картинке — Present Continuous: It's snowing. Children are playing.",
            ),
            q(
              "Как сказать «Я сижу дома»?",
              ["I am sitting at home.", "I sitting at home.", "I is sitting at home.", "I'm sit at home."],
              0,
              "С I используем am + -ing: I am sitting.",
            ),
            q(
              "Как сказать «Я сижу дома и смотрю в окно»?",
              [
                "I sit at home and look out of the window.",
                "I'm sitting at home and looking out of the window.",
                "I sitting at home and look out of the window.",
                "I am sit at home and looking out of the window.",
              ],
              1,
              "Оба действия происходят сейчас: I'm sitting… and looking…",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай описание и назови время года",
          "listen",
          "~2 мин",
          "Послушай 3 описания и определи, о каком времени года идёт речь: winter, summer или autumn.",
          {
            audio: [
              "It's winter. It's snowing. Children are playing in the snow. I'm sitting at home.",
              "It's summer. The sun is shining. People are swimming in the sea.",
              "It's autumn. It's raining. People are walking with umbrellas.",
            ],
            answer: "1. winter\n2. summer\n3. autumn",
          },
        ),
        task(
          "write-1",
          "Опиши вид из окна",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о том, что ты видишь за окном (или на любой картинке). Используй план из урока и Present Continuous.",
          {
            answer:
              "Образец: It's autumn. It's raining. People are walking with umbrellas. A dog is running in the park. I'm sitting at home and looking out of the window.",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В описании 4 ошибки. Найди и исправь их:\n1. It's winter. It snowing.\n2. Children playing in the snow.\n3. They is wearing warm coats.\n4. I am sit at home.",
          {
            answer:
              "1. It's winter. It's snowing.\n2. Children are playing in the snow.\n3. They are wearing warm coats.\n4. I am sitting at home.",
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-08",
      title: "Что я делаю в разную погоду",
      summary: "Говорим о своих занятиях в зависимости от погоды: When it's hot, I go to the beach. When it's rainy, I stay at home.",
      blocks: [
        p(
          "О любимых занятиях в разную погоду удобно говорить с союзом when — «когда»: When it's hot, I go to the beach. When it's rainy, I stay at home. После when ставим Present Simple, потому что речь идёт о том, что бывает обычно.",
        ),
        table(
          ["Погода", "Что я делаю"],
          [
            { cells: ["It's hot.", "I go to the beach. I swim in the sea."], audio: ["When it's hot, I go to the beach."] },
            { cells: ["It's rainy.", "I stay at home. I read a book."], audio: ["When it's rainy, I stay at home."] },
            { cells: ["It's snowy.", "I play in the snow. I make a snowman."], audio: ["When it's snowy, I play in the snow."] },
            { cells: ["It's windy.", "I fly a kite."], audio: ["When it's windy, I fly a kite."] },
            { cells: ["It's warm and sunny.", "I walk in the park."], audio: ["When it's warm and sunny, I walk in the park."] },
          ],
        ),
        note(
          "Если предложение начинается с when, после первой части ставим запятую: When it's hot, I go to the beach. Можно поменять части местами: I go to the beach when it's hot. — тогда запятая не нужна.",
        ),
        list([
          "go to the beach — ходить на пляж",
          "stay at home — оставаться дома",
          "play in the snow — играть в снегу",
          "make a snowman — лепить снеговика",
          "fly a kite — запускать воздушного змея",
          "walk in the park — гулять в парке",
        ]),
        quiz(
          [
            q("When it's hot, I ___ to the beach.", ["go", "goes", "going", "am go"], 0, "I → go, Present Simple."),
            q("When it's rainy, I ___ at home.", ["stays", "stay", "staying", "am stay"], 1, "I → stay, Present Simple."),
            q(
              "Что ты делаешь, когда идёт снег?",
              [
                "When it's snowy, I play in the snow.",
                "When it's snowy, I go to the beach.",
                "When it's hot, I play in the snow.",
                "When it's snowy, I swim in the sea.",
              ],
              0,
              "snowy — снежный: в снежную погоду играем в снегу.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи, что ты делаешь в разную погоду",
          "speak",
          "~3 мин",
          "Проговори 3–4 предложения с when о том, что ты делаешь в жару, в дождь и в снег. Сначала послушай образец.",
          {
            audio: [
              "When it's hot, I go to the beach.",
              "When it's rainy, I stay at home and read a book.",
              "When it's snowy, I play in the snow.",
            ],
          },
        ),
        task(
          "write-1",
          "Закончи предложения по смыслу",
          "write",
          "~3 мин",
          "Закончи предложения своими словами:\n1. When it's hot, I ___.\n2. When it's rainy, I ___.\n3. When it's snowy, I ___.\n4. When it's windy, I ___.",
          {
            answer:
              "Образец: 1. When it's hot, I go to the beach and swim. 2. When it's rainy, I stay at home and read a book. 3. When it's snowy, I play in the snow. 4. When it's windy, I fly a kite.",
          },
        ),
        task(
          "listen-1",
          "Послушай и выбери занятие",
          "listen",
          "~2 мин",
          "Послушай 4 фразы и запиши по-английски, что предлагают сделать.",
          {
            audio: [
              "It's very hot. Let's go to the beach!",
              "It's rainy. Take an umbrella!",
              "It's snowy. Let's play in the snow!",
              "It's windy. Let's fly a kite!",
            ],
            answer: "1. go to the beach\n2. take an umbrella\n3. play in the snow\n4. fly a kite",
          },
        ),
      ],
    },
    {
      itemId: "a1-weather-seasons-09",
      title: "Пишу прогноз погоды или о любимом сезоне",
      summary: "Собираем всё вместе: пишем 4–5 предложений о любимом времени года или прогноз погоды без ошибок.",
      blocks: [
        p(
          "Короткий текст о любимом времени года состоит из 4–5 предложений. В первом называем сезон, во втором описываем погоду, в третьем говорим, что делаем, и в конце объясняем, почему он нам нравится.",
        ),
        table(
          ["Часть текста", "Пример"],
          [
            ["Время года", "My favourite season is summer."],
            ["Погода", "It's hot and sunny."],
            ["Что я делаю", "I swim and ride my bike."],
            ["Почему нравится", "I love summer because it's fun."],
          ],
        ),
        note(
          "Слова-связки: and (и), but (но), because (потому что). После because должно быть целое предложение с глаголом: I like winter because it's beautiful. Нельзя сказать because beautiful.",
        ),
        list([
          "My favourite season is… — Моё любимое время года…",
          "In summer, it's often… — Летом часто…",
          "I swim and ride my bike. — Я плаваю и катаюсь на велосипеде.",
          "I love… because… — Я люблю…, потому что…",
        ]),
        quiz(
          [
            q(
              "Какое предложение — хорошее начало текста о любимом времени года?",
              [
                "My favourite season is summer.",
                "My favourite season summer.",
                "I favourite season is summer.",
                "Summer my favourite season is.",
              ],
              0,
              "Нужна конструкция My favourite season is + сезон.",
            ),
            q(
              "Выбери правильное предложение о том, что я делаю летом.",
              [
                "In summer I swim and ride my bike.",
                "In summer I swimming and ride my bike.",
                "In summer I swims and ride my bike.",
                "In summer I am swim and ride my bike.",
              ],
              0,
              "О том, что бывает обычно, — Present Simple: I swim and ride.",
            ),
            q(
              "Как сказать «Я люблю лето, потому что оно весёлое»?",
              [
                "I love summer but it's fun.",
                "I love summer because it's fun.",
                "I love summer and it's fun.",
                "I love summer because it fun.",
              ],
              1,
              "because — потому что; после it нужен глагол is → it's.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о любимом времени года",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений о любимом времени года по плану: сезон → погода → что ты делаешь → почему он тебе нравится. Проверь глаголы: is / are, -ing или Present Simple.",
          {
            answer:
              "Образец: My favourite season is summer. It's hot and sunny. I swim in the sea and ride my bike. I love summer because it's fun.",
          },
        ),
        task(
          "speak-1",
          "Дай прогноз погоды для трёх городов",
          "speak",
          "~2 мин",
          "Представь, что ты ведущий прогноза погоды. Послушай образец и скажи 3 предложения о погоде в разных городах.",
          {
            audio: [
              "It's sunny and warm in Sochi today.",
              "It's rainy and cold in London.",
              "It's snowing in Moscow.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори текст через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст о любимом сезоне вслух по памяти. Через 3 дня напиши новый текст о другом времени года и проверь его по плану из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
