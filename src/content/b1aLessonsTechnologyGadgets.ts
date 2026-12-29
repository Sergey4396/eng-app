// Урок B1.1 · Тема «Устройства и инструкции» (technology-gadgets).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const TECHNOLOGY_GADGETS_LESSON: CourseLesson = {
  slug: "technology-gadgets",
  title: "Устройства и инструкции",
  subtitle:
    "Описываем устройства и их работу, говорим о поломках и инструкциях: Present Simple Passive, детали и характеристики гаджетов, технические проблемы, повелительное наклонение и слова-связки, рассказ о любимом гаджете и инструкция к приложению.",
  sections: [
    {
      itemId: "b1a-technology-gadgets-01",
      title: "Present Simple Passive: am / is / are + V3",
      summary: "Строим страдательный залог настоящего времени: This app is used by millions of people. English is spoken in many countries. The screen is made of glass.",
      blocks: [
        p(
          "Пассивный (страдательный) залог нужен, когда мы говорим о действии или предмете, а не о том, кто его выполняет. Present Simple Passive строится просто: am / is / are + третья форма глагола (V3, Past Participle). Сравни: Millions of people use this app (актив: люди используют) → This app is used by millions of people (пассив: приложение используется).",
        ),
        table(
          ["Активный залог", "Пассивный залог", "Перевод"],
          [
            ["Millions of people use this app.", "This app is used by millions of people.", "Это приложение используют миллионы людей."],
            ["They make these phones in China.", "These phones are made in China.", "Эти телефоны производят в Китае."],
            ["People speak English in many countries.", "English is spoken in many countries.", "На английском говорят во многих странах."],
            ["They design the programme for students.", "The programme is designed for students.", "Программа создана для студентов."],
            ["They don't sell it in shops.", "It isn't sold in shops.", "Это не продаётся в магазинах."],
          ],
        ),
        note(
          "Третья форма глагола: make — made, use — used, design — designed, speak — spoken, write — written, build — built, show — shown, keep — kept, find — found, give — given. Вопрос: Is it made of glass? Are they sold online? Отрицание: isn't / aren't + V3. Тот, кто выполняет действие, вводится предлогом by: by a programmer, by people — но часто его просто опускают.",
        ),
        list([
          "I / he / she / it → is + V3: The camera is used for taking photos.",
          "you / we / they → are + V3: These phones are made in China.",
          "Отрицание: The app isn't used by students. The phones aren't sold online.",
          "Вопрос: Is English spoken here? Are these laptops made in Japan?",
          "by + исполнитель: The song is written by a famous singer.",
        ]),
        quiz(
          [
            q("This app ___ by millions of people.", ["is use", "is used", "uses", "are used"], 1, "Пассив: is + третья форма глагола use → used."),
            q("These phones ___ in China.", ["is made", "are made", "make", "made"], 1, "phones — множественное число → are made."),
            q("Выбери правильный пассив: English ___ in many countries.", ["speaks", "is spoken", "are spoken", "is spoke"], 1, "English — единственное число → is spoken (speak — spoke — spoken)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй в пассив",
          "write",
          "~3 мин",
          "Перепиши предложения в Present Simple Passive:\n1. People use this app every day.\n2. They make these laptops in Taiwan.\n3. People speak English in many countries.\n4. They don't sell this phone in Russia.\n5. Millions of people watch this channel.",
          { answer: "1. This app is used every day.\n2. These laptops are made in Taiwan.\n3. English is spoken in many countries.\n4. This phone isn't sold in Russia.\n5. This channel is watched by millions of people." },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. This app are used by millions of people.\n2. These phones is made in China.\n3. English is speak in many countries.\n4. The screen is make of glass.\n5. These games isn't sold online.",
          { answer: "1. This app is used by millions of people.\n2. These phones are made in China.\n3. English is spoken in many countries.\n4. The screen is made of glass.\n5. These games aren't sold online." },
        ),
        task(
          "speak-1",
          "Расскажи о знакомых технологиях в пассиве",
          "speak",
          "~2 мин",
          "Скажи 4 предложения в Present Simple Passive о вещах, которые тебя окружают: This app is used for… These phones are made in… The screen is made of…",
          { audio: ["This app is used for learning English.", "These headphones are made in China.", "The screen of my phone is made of glass.", "English is spoken in many countries."] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-02",
      title: "Где и кем производятся устройства",
      summary: "Говорим, где и кем сделаны вещи: These phones are made in China. The programme is designed for students.",
      blocks: [
        p(
          "В пассивных предложениях часто важно указать место (where), создателя (who … by) или цель (what … for). Вопросы строим так: Where are these phones made? Who is this app designed by? What is this programme used for?",
        ),
        table(
          ["Вопрос", "Ответ-образец", "Перевод"],
          [
            ["Where are these phones made?", "They are made in China.", "Где делают эти телефоны? — Их делают в Китае."],
            ["Who is this app designed by?", "It is designed by a small team.", "Кем создано это приложение? — Небольшой командой."],
            ["What is this programme used for?", "It is used for learning English.", "Для чего используется эта программа? — Для изучения английского."],
            ["Are these laptops made in Japan?", "No, they aren't. They are made in Taiwan.", "Эти ноутбуки сделаны в Японии? — Нет, на Тайване."],
            ["Is this game designed for children?", "Yes, it is.", "Эта игра создана для детей? — Да."],
          ],
        ),
        note(
          "Запомни четыре предлога: made IN + место (made in China), made OF + материал (made of glass), made BY + человек или компания (made by Samsung), used FOR + -ing (used for taking photos). В вопросе с who предлог by стоит в конце: Who is it designed by? (не By who is it designed?)",
        ),
        list([
          "be made in + страна или город: made in China, made in Moscow",
          "be made of + материал: made of plastic and glass",
          "be made by + человек или компания: made by a small company",
          "be designed for + цель или человек: designed for students",
          "be used for + -ing: used for taking photos",
          "be used by + человек: used by millions of people",
        ]),
        quiz(
          [
            q("This phone is made ___ China.", ["of", "by", "in", "for"], 2, "made in + место производства: made in China."),
            q("The screen is made ___ glass.", ["in", "of", "by", "for"], 1, "made of + материал: made of glass."),
            q("The camera is used ___ taking photos.", ["by", "in", "of", "for"], 3, "used for + глагол с -ing: used for taking photos."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь in, of, by или for",
          "write",
          "~3 мин",
          "Вставь подходящий предлог:\n1. These headphones are made ___ Japan.\n2. The table is made ___ wood.\n3. This game is designed ___ teenagers.\n4. The app is used ___ millions of people.\n5. This programme is designed ___ learning English.\n6. The book is written ___ a famous journalist.",
          { answer: "1. in\n2. of\n3. for\n4. by\n5. for\n6. by" },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопросы",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три факта о вещах. Запиши, где они сделаны, из чего и для чего используются.",
          {
            audio: [
              "These headphones are made in China. They are used for listening to music.",
              "This camera is made in Japan. It is made of metal and glass.",
              "This app is designed by a small team. It is used for learning languages.",
            ],
            answer: "1. Headphones: made in China, used for listening to music.\n2. Camera: made in Japan, made of metal and glass.\n3. App: designed by a small team, used for learning languages.",
          },
        ),
        task(
          "speak-1",
          "Опиши любимое устройство в пассиве",
          "speak",
          "~2 мин",
          "Расскажи о своём телефоне, ноутбуке или наушниках, используя Present Simple Passive: It is made in… It is made of… It is used for… It is designed for…",
          { audio: ["My phone is made in China. It is made of glass and metal.", "It is used for studying, taking photos and talking to friends.", "This model is designed for young people."] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-03",
      title: "Функции устройства в пассиве",
      summary: "Описываем, для чего нужны детали и функции: The camera is used for taking photos. The data is stored in the cloud. The battery is charged in an hour.",
      blocks: [
        p(
          "Описывая, как работает устройство, мы часто используем Present Simple Passive: The camera is used for taking photos. The data is stored in the cloud. The battery is charged in an hour. Такой пассив звучит нейтрально и подходит для инструкций и описаний товаров.",
        ),
        table(
          ["Функция", "Пассивная конструкция", "Пример"],
          [
            ["Камера", "be used for + -ing", "The camera is used for taking photos and videos."],
            ["Динамики", "be used for + -ing", "The speakers are used for playing music."],
            ["Данные", "be stored", "The data is stored in the cloud."],
            ["Батарея", "be charged", "The battery is charged in an hour."],
            ["Интернет", "be connected to", "The laptop is connected to the internet."],
            ["Файлы", "be saved / be sent", "Files are saved on the computer and sent by email."],
          ],
        ),
        note(
          "После is / are глагол ВСЕГДА стоит в третьей форме: The data is stored (не store). Полезные выражения: in the cloud (в облаке), on the screen (на экране), by email (по электронной почте), in an hour (за час). In an hour здесь значит «через час, за час» — о результате: The battery is charged in an hour.",
        ),
        list([
          "be used for + -ing — использоваться для чего-то: used for playing music",
          "be stored in the cloud — храниться в облаке",
          "be charged in an hour — заряжаться за час",
          "be connected to Wi-Fi — быть подключённым к Wi-Fi",
          "be saved on the computer — быть сохранённым на компьютере",
          "be sent by email — быть отправленным по электронной почте",
        ]),
        quiz(
          [
            q("The data ___ in the cloud.", ["stores", "is stored", "are stored", "storing"], 1, "Пассив с data (ед. ч.) → is stored."),
            q("The battery ___ in an hour.", ["charges", "is charged", "are charged", "charged"], 1, "Батарея заряжается → is charged."),
            q("Это приложение используется для изучения языков.", ["This app is used for learning languages.", "This app is use for learning languages.", "This app uses for learning languages.", "This app are used for learning languages."], 0, "is + used + for + -ing: is used for learning."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Собери предложения в пассиве",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. The camera / use / for / take photos.\n2. The data / store / in the cloud.\n3. The battery / charge / in an hour.\n4. Files / save / on the computer.\n5. The laptop / connect / to the internet.",
          { answer: "1. The camera is used for taking photos.\n2. The data is stored in the cloud.\n3. The battery is charged in an hour.\n4. Files are saved on the computer.\n5. The laptop is connected to the internet." },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании устройства",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The camera is use for taking photos.\n2. The data are stored in the cloud.\n3. The battery is charge in an hour.\n4. The speakers is used for playing music.\n5. Files are save on the computer.",
          { answer: "1. The camera is used for taking photos.\n2. The data is stored in the cloud.\n3. The battery is charged in an hour.\n4. The speakers are used for playing music.\n5. Files are saved on the computer." },
        ),
        task(
          "speak-1",
          "Объясни, как работает твой телефон",
          "speak",
          "~2 мин",
          "Опиши 4 функции своего телефона или ноутбука в Present Simple Passive: The camera is used for… The battery is charged… The data is stored…",
          { audio: ["The camera is used for taking photos.", "The battery is charged in an hour.", "My photos are stored in the cloud."] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-04",
      title: "Детали и характеристики гаджетов",
      summary: "Называем детали и характеристики: a screen, a keyboard, a battery, a charger, a cable, memory, storage, a processor, wireless, portable.",
      blocks: [
        p(
          "Чтобы описать гаджет, нужно знать названия его деталей: a screen (экран), a keyboard (клавиатура), a battery (батарея), a charger (зарядное устройство), a cable (кабель), a camera, a microphone, a power button. Характеристики: memory (память), storage (хранилище), a processor (процессор), wireless (беспроводной), portable (портативный).",
        ),
        table(
          ["Деталь / характеристика", "Перевод", "Пример"],
          [
            ["a screen", "экран", "The screen is large and bright."],
            ["a keyboard", "клавиатура", "I use a wireless keyboard with my tablet."],
            ["a battery", "батарея, аккумулятор", "The battery lasts for two days."],
            ["a charger", "зарядное устройство", "Don't forget to take your charger."],
            ["a cable", "кабель", "I need a USB cable to connect the printer."],
            ["storage", "хранилище, память для файлов", "This phone has 128 GB of storage."],
            ["a processor", "процессор", "A faster processor means the laptop works faster."],
            ["wireless", "беспроводной", "Wireless headphones are easy to use."],
            ["portable", "портативный", "A portable speaker is easy to take to the beach."],
          ],
        ),
        note(
          "Memory — память вообще (оперативная память, RAM) или способность запоминать; storage — место для хранения файлов на устройстве. Характеристики удобно описывать через It has…: It has a big screen and a fast processor. It has a lot of storage. It is light and portable.",
        ),
        list([
          "It has a large screen and a fast processor.",
          "It has 128 gigabytes of storage and 8 gigabytes of memory.",
          "It has a long battery life. — У него долго держит батарея.",
          "It is small, light and portable.",
          "It is wireless, so you don't need a cable.",
          "The battery is charged with a USB-C cable.",
        ]),
        quiz(
          [
            q("My phone has only 16 GB of ___, so I can't save many photos.", ["battery", "storage", "cable", "charger"], 1, "Место для файлов → storage."),
            q("The battery is low. Where is the ___?", ["charger", "keyboard", "microphone", "processor"], 0, "Заряжать батарею → charger."),
            q("Выбери правильное описание: у телефона большой экран и быстрый процессор.", ["It has a big screen and a fast processor.", "It has a big screen and a fast battery.", "It have a big screen and a fast processor.", "It is a big screen and a fast processor."], 0, "It has + a big screen + and + a fast processor."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой гаджет",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о своём телефоне, планшете или ноутбуке: экран, процессор, память, батарея, беспроводной или портативный. Используй It has… и It is…",
          { answer: "Образец: I have a smartphone. It has a large screen and a fast processor. It has 128 GB of storage. The battery lasts for two days. It is small and portable, and it is wireless." },
        ),
        task(
          "listen-1",
          "Послушай и определи деталь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описания. Напиши, о какой детали или характеристике гаджета идёт речь.",
          {
            audio: [
              "You use it to type text and numbers.",
              "You need it when the battery is low.",
              "It stores all your photos, videos and files.",
              "It makes your phone work fast, like a brain.",
            ],
            answer: "1. a keyboard\n2. a charger\n3. storage\n4. a processor",
          },
        ),
        task(
          "speak-1",
          "Опиши гаджет друга",
          "speak",
          "~2 мин",
          "Представь, что хочешь купить новый телефон. Опиши, какие характеристики тебе важны: a big screen, a fast processor, a lot of storage, a good battery, wireless charging?",
          { audio: ["I would like a phone with a big screen and a fast processor.", "I need a lot of storage for photos and videos.", "I want a good battery and wireless headphones."] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-05",
      title: "Технические проблемы и поломки",
      summary: "Говорим, что сломалось: The screen is broken. The battery is dead. My phone has crashed. The printer isn't working.",
      blocks: [
        p(
          "Когда устройство не работает, нам нужны фразы: The screen is broken (экран разбит), The battery is dead (батарея села), My phone has crashed (телефон завис), The screen freezes (экран зависает), The printer isn't working (принтер не работает), There is a virus (есть вирус), It won't turn on (не включается).",
        ),
        table(
          ["Проблема", "Английская фраза", "Перевод"],
          [
            ["Экран разбит", "The screen is broken.", "Экран разбит."],
            ["Батарея села", "The battery is dead.", "Батарея разряжена."],
            ["Телефон завис", "My phone has crashed.", "Мой телефон завис."],
            ["Экран зависает", "The screen freezes all the time.", "Экран всё время зависает."],
            ["Принтер не работает", "The printer isn't working.", "Принтер не работает."],
            ["Нет места", "There is no storage left on my phone.", "На телефоне не осталось места."],
            ["Не включается", "It won't turn on.", "Он не включается."],
            ["Вирус", "My computer has a virus.", "На компьютере вирус."],
          ],
        ),
        note(
          "Broken — прилагательное: The screen is broken. Crashed — Present Perfect (has crashed): результат важен сейчас. «Не работает» — isn't working (сейчас) или doesn't work (вообще): The printer isn't working today. It won't turn on — «не включается» (никак не хочет). Не говори «My phone is broken down» — правильно My phone is broken / doesn't work.",
        ),
        list([
          "My laptop has crashed and I can't open my files.",
          "The screen freezes when I watch videos.",
          "The battery is dead, so I can't use it without a charger.",
          "There is a virus on my computer.",
          "The printer isn't working — there is no paper.",
          "Can you repair it? How much does it cost to repair?",
        ]),
        quiz(
          [
            q("I can't use my phone — the battery is ___.", ["broken", "dead", "crashed", "off"], 1, "Батарея разряжена → the battery is dead."),
            q("The printer ___ working. Can you help me?", ["isn't", "doesn't", "hasn't", "not"], 0, "isn't working — не работает сейчас."),
            q("My computer has ___ and I have lost all my photos.", ["crash", "crashed", "crashing", "crashes"], 1, "has + третья форма → has crashed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи проблему",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай, что случилось с устройствами. Напиши проблему для каждого случая.",
          {
            audio: [
              "Oh no! I dropped my phone and now the screen is broken.",
              "I can't use my laptop without a charger — the battery is dead.",
              "My phone has crashed and I can't open any apps.",
              "The printer isn't working again. There is no paper.",
            ],
            answer: "1. The screen is broken.\n2. The battery is dead.\n3. The phone has crashed.\n4. The printer isn't working.",
          },
        ),
        task(
          "write-1",
          "Опиши проблемы с техникой",
          "write",
          "~3 мин",
          "Закончи предложения:\n1. My old phone is very slow and the screen often ___ .\n2. I dropped my tablet and now the screen is ___ .\n3. There is a ___ on my computer, so it doesn't work well.\n4. The battery is ___ — I need a charger.\n5. The printer ___ working. Can you repair it?",
          { answer: "1. freezes\n2. broken\n3. virus\n4. dead\n5. isn't" },
        ),
        task(
          "speak-1",
          "Позвони в сервисный центр",
          "speak",
          "~2 мин",
          "Разыграй разговор с сотрудником сервисного центра: скажи, что случилось с устройством, спроси, можно ли его починить и сколько это стоит.",
          { audio: ["Hello! My laptop has crashed and I can't open my files.", "The screen freezes all the time. Can you repair it?", "How much does it cost to repair?"] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-06",
      title: "Инструкции: как работает устройство",
      summary: "Даём инструкции и объясняем, как пользоваться устройством: First, press the power button. Then, connect to Wi-Fi. Finally, enter your password.",
      blocks: [
        p(
          "Инструкция — это последовательность коротких предложений в повелительном наклонении (Imperative): Press…, Connect…, Enter… Подлежащее не нужно, глагол ставим в начало. Чтобы шаги шли по порядку, используем слова-связки: First, Then / Next, After that, Finally.",
        ),
        table(
          ["Шаг", "Слово-связка", "Пример"],
          [
            ["1", "First,", "First, press the power button."],
            ["2", "Then, / Next,", "Then, connect to Wi-Fi."],
            ["3", "After that,", "After that, enter your password."],
            ["4", "Finally,", "Finally, choose your language and finish the setup."],
          ],
        ),
        note(
          "В инструкциях глагол стоит в начале: Press the button (без you / to). Отрицательная инструкция: Don't forget to save your file. Don't press this button. Порядок слов-связок: First… Then… After that… Finally… Слово Finally — «в конце концов, наконец» в конце списка шагов, а At last — «наконец-то» (с облегчением).",
        ),
        list([
          "First, press and hold the power button for five seconds.",
          "Then, connect your phone to Wi-Fi.",
          "After that, open the app and create an account.",
          "Next, enter your username and password.",
          "Finally, click Save and close the app.",
        ]),
        quiz(
          [
            q("___ , press the power button. ___ , connect to Wi-Fi.", ["First / Then", "Then / First", "Finally / First", "After that / First"], 0, "Сначала First, потом Then."),
            q("Какое предложение правильно составлено как инструкция?", ["Press the power button.", "You pressing the power button.", "To press the power button.", "Pressing the power button."], 0, "Инструкция — глагол в начальной форме без to: Press the power button."),
            q("___ forget to save your file before you close the app.", ["Not", "Don't", "No", "Doesn't"], 1, "Отрицательная инструкция: Don't + глагол."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расставь шаги по порядку",
          "write",
          "~3 мин",
          "Расставь шаги инструкции по порядку и запиши её со словами First, Then, After that, Finally:\n— enter your password\n— press the power button\n— connect to Wi-Fi\n— choose your language",
          { answer: "First, press the power button. Then, connect to Wi-Fi. After that, enter your password. Finally, choose your language." },
        ),
        task(
          "speak-1",
          "Объясни, как подключить телефон к Wi-Fi",
          "speak",
          "~2 мин",
          "Проговори инструкцию из 4–5 шагов: как подключить телефон к Wi-Fi или как сфотографировать что-то на телефон. Используй First, Then, After that, Finally.",
          { audio: ["First, open the settings on your phone.", "Then, choose Wi-Fi and find your network.", "After that, enter the password.", "Finally, check the connection and open a website."] },
        ),
        task(
          "check-1",
          "Исправь инструкции",
          "check",
          "~3 мин",
          "В каждой инструкции есть ошибка. Исправь её:\n1. First you should to press the power button.\n2. Then connecting to Wi-Fi.\n3. After that you entering your password.\n4. Finally choose your language and finish the setup. (без запятой)",
          { answer: "1. First, press the power button.\n2. Then, connect to Wi-Fi.\n3. After that, enter your password.\n4. Finally, choose your language and finish the setup." },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-07",
      title: "Повелительное наклонение и слова-связки",
      summary: "Используем Imperative и связки в инструкциях: Hold the button for five seconds. Don't forget to save your file.",
      blocks: [
        p(
          "Повелительное наклонение (Imperative) — это начальная форма глагола без to и без подлежащего. Оно нужно для инструкций, советов и просьб: Hold the button for five seconds. Отрицание строится через Don't + глагол: Don't turn off the computer. Для вежливой просьбы добавляем please или используем Could you…?",
        ),
        table(
          ["Форма", "Пример", "Перевод"],
          [
            ["Утверждение", "Hold the button for five seconds.", "Удерживай кнопку пять секунд."],
            ["Отрицание", "Don't turn off the computer.", "Не выключай компьютер."],
            ["Вежливая просьба", "Please save your file first.", "Пожалуйста, сначала сохрани файл."],
            ["Совет", "Check the battery before you leave.", "Проверь батарею перед выходом."],
            ["Запрет", "Don't press this button.", "Не нажимай эту кнопку."],
          ],
        ),
        note(
          "После Don't глагол стоит без to: Don't forget… (не Don't to forget). Слова-связки в инструкции: First / Firstly, Then / Next, After that, Finally. «Наконец» в конце списка шагов — Finally, а не At last (At last — «наконец-то», с облегчением: At last I finished my homework!).",
        ),
        list([
          "press — нажми; hold — удерживай",
          "connect — подключи; enter — введи; choose — выбери",
          "click — кликни; turn on / turn off — включи / выключи",
          "check — проверь; save — сохрани; restart — перезапусти",
          "First, … Then, … After that, … Finally, …",
        ]),
        quiz(
          [
            q("___ the button for five seconds to turn on the phone.", ["Hold", "Holding", "To hold", "You hold"], 0, "Инструкция — глагол в начальной форме: Hold the button."),
            q("___ press this button — it can break the programme.", ["Not", "Don't", "No", "Doesn't"], 1, "Отрицание в повелительном наклонении: Don't press."),
            q("Как сказать «Не выключай компьютер»?", ["Don't turn off the computer.", "Not turn off the computer.", "Don't to turn off the computer.", "No turn off the computer."], 0, "Don't + глагол без to: Don't turn off the computer."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй в инструкции",
          "write",
          "~3 мин",
          "Перепиши предложения как инструкции (повелительное наклонение), где нужно — с Don't:\n1. You should press the power button.\n2. You mustn't turn off the computer.\n3. You should save your file.\n4. You mustn't forget your password.\n5. You should check the battery.",
          { answer: "1. Press the power button.\n2. Don't turn off the computer.\n3. Save your file.\n4. Don't forget your password.\n5. Check the battery." },
        ),
        task(
          "speak-1",
          "Дай пять инструкций",
          "speak",
          "~3 мин",
          "Придумай 5 инструкций для того, кто впервые пользуется твоим любимым приложением или устройством. Используй First, Then, After that, Finally и хотя бы одну инструкцию с Don't.",
          { audio: ["First, turn on your phone and connect to Wi-Fi.", "Then, open the app and create an account.", "Don't forget to choose your level.", "Finally, start your first lesson."] },
        ),
        task(
          "repeat-1",
          "Повтори через 2 дня",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня проговори свои 5 инструкций ещё раз, не подглядывая. Постарайся добавить ещё один шаг с Don't и один — с Please.",
          { repeat: "2 подхода: сейчас и через 2 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-08",
      title: "Рассказ о любимом гаджете",
      summary: "Рассказываем о любимом гаджете и о том, как мы им пользуемся (6–7 предложений): It is used for…, I use it to…",
      blocks: [
        p(
          "Рассказ о любимом гаджете строится по плану: что это → как давно он у тебя → какие у него характеристики → для чего он используется → как ты им пользуешься каждый день → почему он тебе нравится → что бы ты в нём улучшил.",
        ),
        list(
          [
            "1) My favourite gadget is my laptop / my smartphone.",
            "2) I have had it for two years. / I got it last year.",
            "3) It has a big screen, a fast processor and a lot of storage.",
            "4) It is used for studying, watching films and talking to friends.",
            "5) I take it to school every day, but I never use it in class.",
            "6) The battery is good, so I only charge it once a day.",
            "7) I think it is a really useful gadget because it helps me with my studies.",
          ],
          true,
        ),
        note(
          "Для функций используем две конструкции: пассив It is used for + -ing (It is used for taking photos) и актив I use it to + глагол (I use it to take photos). Не путай: I use it for taking photos (с for — -ing), I use it to take photos (без for — to + глагол).",
        ),
        table(
          ["Что сказать", "Фраза", "Пример"],
          [
            ["Как давно", "I have had it for…", "I have had it for two years."],
            ["Когда купил", "I bought it…", "I bought it online last year."],
            ["Функции", "It is used for + -ing", "It is used for taking photos."],
            ["Как я использую", "I use it to + глагол", "I use it to read the news."],
            ["Батарея", "The battery lasts…", "The battery lasts for two days."],
            ["Мнение", "I think it's really useful", "I think it's a really useful gadget."],
          ],
        ),
        quiz(
          [
            q("I use my phone ___ to my friends.", ["to talk", "for talk", "talking", "talk"], 0, "use something to + глагол: to talk."),
            q("My tablet is used ___ watching films and reading books.", ["to", "for", "in", "on"], 1, "be used for + -ing: used for watching."),
            q("I have had this laptop ___ two years.", ["since", "for", "ago", "from"], 1, "for + период: for two years."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о любимом гаджете",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о любимом гаджете по плану из урока. Используй Present Simple Passive (is used for…), Present Perfect (I have had it for…) и Present Simple.",
          { answer: "Образец: My favourite gadget is my smartphone. I have had it for two years. It has a large screen, a fast processor and a lot of storage. It is used for studying, watching films and talking to friends. I take it to school every day, but I never use it in class. The battery is good, so I only charge it once a day. I think it is a really useful gadget because it helps me with my studies." },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопросы",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай рассказ Кейт о её планшете. Ответь: 1) Как давно он у неё? 2) Для чего она его использует? 3) Почему он ей нравится?",
          {
            audio: [
              "My favourite gadget is my tablet. I have had it for a year. It has a big screen and a lot of storage. I use it to read books, watch films and draw. It is light and portable, so I take it everywhere. I think it is really useful.",
            ],
            answer: "1. For a year.\n2. To read books, watch films and draw.\n3. Because it is light and portable and really useful.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о любимом гаджете вслух",
          "speak",
          "~3 мин",
          "Расскажи свой текст о любимом гаджете по памяти, затем повтори ещё раз, добавив одно предложение о том, что ты хотел(а) бы улучшить в этом устройстве.",
          { audio: ["My favourite gadget is my laptop. I have had it for two years.", "It is used for studying and watching films.", "I would like to improve the battery, so it lasts longer."] },
        ),
      ],
    },
    {
      itemId: "b1a-technology-gadgets-09",
      title: "Пишу инструкцию «Как пользоваться приложением»",
      summary: "Пишем короткую инструкцию (5–6 предложений): First, download the app. Then, create an account. After that, choose your level and start learning.",
      blocks: [
        p(
          "Инструкция к приложению обычно состоит из заголовка (How to use the app) и 5–6 шагов. Каждый шаг — отдельное короткое предложение в повелительном наклонении. Связки First, Then, After that, Next, Finally помогают показать порядок действий.",
        ),
        list(
          [
            "First, download the app and install it on your phone.",
            "Then, open the app and create an account.",
            "After that, choose your level and your goal.",
            "Next, turn on notifications so you don't miss your lessons.",
            "Finally, start your first lesson and practise every day.",
          ],
          true,
        ),
        note(
          "Заголовок инструкции: How to use the app / How to connect to Wi-Fi. Связки в начале предложения выделяются запятой: First, … Then, … Finally, … После Don't — глагол без to: Don't forget your password. Глаголы в инструкции не получают -s и -ing: Press, not Presses.",
        ),
        table(
          ["Ошибка", "Как правильно", "Почему"],
          [
            ["First download the app.", "First, download the app.", "Связка в начале предложения выделяется запятой."],
            ["Then you should to open the app.", "Then, open the app.", "В инструкции — повелительное наклонение; should без to."],
            ["Finally, install the app. First, start learning.", "First, install the app. Finally, start learning.", "Сначала First, в конце Finally."],
            ["Don't to forget your password.", "Don't forget your password.", "После Don't — глагол без to."],
          ],
        ),
        quiz(
          [
            q("Какая фраза правильно начинает инструкцию к приложению?", ["First, download the app.", "First download the app.", "Firstly downloading the app.", "At first, download the app."], 0, "Связка First в начале предложения выделяется запятой: First, download…"),
            q("Какой шаг логично поставить последним в инструкции?", ["Finally, start your first lesson.", "First, download the app.", "Then, create an account.", "After that, open the app."], 0, "Последний шаг начинается со слова Finally."),
            q("Найди предложение без ошибки.", ["Don't forget to save your password.", "Don't to forget to save your password.", "Not forget to save your password.", "Don't forgetting to save your password."], 0, "Don't + глагол без to: Don't forget."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши инструкцию к приложению",
          "write",
          "~5 мин",
          "Напиши инструкцию «How to use my favourite app» из 5–6 шагов. Начни с заголовка, используй First, Then, After that, Next, Finally и хотя бы один Don't.",
          { answer: "Образец: How to use the English App. First, download the app and install it on your phone. Then, open the app and create an account. After that, choose your level and your goal. Next, turn on notifications. Don't forget to practise every day. Finally, start your first lesson and enjoy learning!" },
        ),
        task(
          "speak-1",
          "Проговори инструкцию",
          "speak",
          "~2 мин",
          "Прочитай свою инструкцию вслух два раза. Затем объясни по памяти, как пользоваться приложением, другу или родственнику.",
          { audio: ["First, download the app and install it on your phone.", "Then, open the app and create an account.", "Finally, start your first lesson."] },
        ),
        task(
          "repeat-1",
          "Повтори через 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 3 дня напиши по памяти эту же инструкцию для другого приложения — например, для музыкального сервиса или онлайн-магазина. Сравни с первым вариантом.",
          { repeat: "2 подхода: сейчас и через 3 дня." },
        ),
      ],
    },
  ],
};
