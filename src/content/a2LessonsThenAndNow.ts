// Урок A2 · Тема «Раньше и теперь» (then-and-now).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const THEN_AND_NOW_LESSON: CourseLesson = {
  slug: "then-and-now",
  title: "Раньше и теперь",
  subtitle:
    "Учимся рассказывать о прошлых привычках и сравнивать прошлое с настоящим: used to, didn't use to, вопросы Did you use to…?, состояния в прошлом, but now и not any more, воспоминания о детстве.",
  sections: [
    {
      itemId: "a2-then-and-now-01",
      title: "Used to: привычки в прошлом (утверждение)",
      summary: "Говорим о том, что регулярно делали раньше: I used to play with toy cars. She used to live in the country.",
      blocks: [
        p(
          "Конструкция used to + начальная форма глагола говорит о привычке или повторяющемся действии в прошлом. На русский её удобно переводить словом «раньше»: I used to play with toy cars — «Раньше я играл в машинки».",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["I used to + глагол", "I used to play with toy cars.", "Раньше я играл в машинки."], audio: ["I used to play with toy cars."] },
            { cells: ["She used to + глагол", "She used to live in the country.", "Раньше она жила за городом."], audio: ["She used to live in the country."] },
            { cells: ["We used to + глагол", "We used to go to the seaside every summer.", "Раньше мы каждое лето ездили на море."], audio: ["We used to go to the seaside every summer."] },
            { cells: ["He used to + глагол", "He used to play chess with his grandad.", "Раньше он играл в шахматы с дедушкой."], audio: ["He used to play chess with his grandad."] },
          ],
        ),
        note(
          "После used to глагол всегда стоит в начальной форме: без -s, без -ed и без to. Правильно: She used to play. Ошибки: She used to plays, She used to played, She used to to play. Произносим used to как /ˈjuːst tə/.",
        ),
        quiz(
          [
            q(
              "I ___ play with toy cars when I was little.",
              ["used to", "use to", "used", "using to"],
              0,
              "Раньше я играл — I used to play. После used to глагол в начальной форме.",
            ),
            q(
              "She ___ live in the country.",
              ["used to", "use to", "used", "uses to"],
              0,
              "She used to live — «Раньше она жила». Форма used to одинакова для всех лиц.",
            ),
            q(
              "В каком предложении used to употреблён правильно?",
              ["We used to go to the seaside every summer.", "We used to went to the seaside every summer.", "We used to going to the seaside every summer.", "We use to go to the seaside every summer."],
              0,
              "После used to — начальная форма go. Went и going — ошибки.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 4 предложения о детстве с used to",
          "write",
          "~3 мин",
          "Напиши 4 предложения о том, что ты регулярно делал(а) в детстве: с кем играл(а), куда ездил(а), что любил(а), где жил(а).",
          { answer: "Образец: I used to play with toy cars. I used to go to the park with my mum. I used to like cartoons. I used to live in a small town." },
        ),
        task(
          "speak-1",
          "Расскажи, что ты раньше делал",
          "speak",
          "~2 мин",
          "Проговори вслух 3–4 предложения с used to о своём детстве. Затем повтори образцы за диктором.",
          { audio: ["I used to play with toy cars.", "She used to live in the country.", "We used to go to the seaside every summer.", "He used to play chess with his grandad."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки с used to",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I used to played football.\n2. She used to lives in a village.\n3. We use to go to school together.\n4. He used to to play the guitar.",
          { answer: "1. I used to play football.\n2. She used to live in a village.\n3. We used to go to school together.\n4. He used to play the guitar." },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-02",
      title: "Отрицания с didn't use to",
      summary: "Говорим, чего мы раньше не делали: I didn't use to like vegetables. He didn't use to wear glasses.",
      blocks: [
        p(
          "Чтобы сказать, что раньше мы чего-то не делали, используем didn't use to + начальная форма глагола: I didn't use to like vegetables — «Раньше я не любил овощи».",
        ),
        table(
          ["Утверждение", "Отрицание"],
          [
            { cells: ["I used to like vegetables.", "I didn't use to like vegetables."], audio: ["I didn't use to like vegetables."] },
            { cells: ["He used to wear glasses.", "He didn't use to wear glasses."], audio: ["He didn't use to wear glasses."] },
            { cells: ["We used to play chess.", "We didn't use to play chess."], audio: ["We didn't use to play chess."] },
            { cells: ["She used to drink coffee.", "She didn't use to drink coffee."], audio: ["She didn't use to drink coffee."] },
          ],
        ),
        note(
          "В отрицании после didn't пишем use to — без буквы d: didn't use to. Ошибка: I didn't used to like… Правильно: I didn't use to like… После didn't не нужен глагол в прошедшем времени.",
        ),
        quiz(
          [
            q(
              "I ___ use to like vegetables.",
              ["didn't", "don't", "wasn't", "haven't"],
              0,
              "Отрицание о прошлом: didn't use to like vegetables.",
            ),
            q(
              "Выберите правильное отрицание к предложению «He used to wear glasses».",
              ["He didn't used to wear glasses.", "He didn't use to wear glasses.", "He doesn't use to wear glasses.", "He not used to wear glasses."],
              1,
              "После didn't — use to без d: He didn't use to wear glasses.",
            ),
            q(
              "«Раньше мы не играли в шахматы» — выберите правильный перевод.",
              ["We didn't use to play chess.", "We didn't used to play chess.", "We don't use to play chess.", "We used to not play chess."],
              0,
              "didn't + use to + начальная форма глагола: We didn't use to play chess.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в отрицание",
          "write",
          "~3 мин",
          "Перепиши предложения с didn't use to:\n1. I liked vegetables. →\n2. He wore glasses. →\n3. We played chess. →\n4. She drank coffee. →\n5. They lived in the city. →",
          { answer: "1. I didn't use to like vegetables.\n2. He didn't use to wear glasses.\n3. We didn't use to play chess.\n4. She didn't use to drink coffee.\n5. They didn't use to live in the city." },
        ),
        task(
          "speak-1",
          "Расскажи, чего ты раньше не любил",
          "speak",
          "~2 мин",
          "Скажи вслух 3–4 предложения с didn't use to: что ты раньше не любил(а) есть, носить, делать. Затем повтори образцы за диктором.",
          { audio: ["I didn't use to like vegetables.", "I didn't use to wear glasses.", "I didn't use to drink coffee.", "We didn't use to play chess."] },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-03",
      title: "Вопросы о прошлом с Did you use to…?",
      summary: "Спрашиваем о прошлых привычках: Did you use to go to the seaside? — Yes, I did. / No, I didn't.",
      blocks: [
        p(
          "Вопрос о прошлой привычке строится с did: Did + подлежащее + use to + начальная форма глагола? Did you use to go to the seaside? — «Ты раньше ездил на море?».",
        ),
        table(
          ["Вопрос", "Краткий ответ"],
          [
            { cells: ["Did you use to go to the seaside?", "Yes, I did. / No, I didn't."], audio: ["Did you use to go to the seaside?", "Yes, I did. No, I didn't."] },
            { cells: ["Did she use to play the piano?", "Yes, she did. / No, she didn't."], audio: ["Did she use to play the piano?", "Yes, she did. No, she didn't."] },
            { cells: ["Did they use to live in the country?", "Yes, they did. / No, they didn't."], audio: ["Did they use to live in the country?"] },
            { cells: ["What did you use to do in summer?", "I used to play outside all day."], audio: ["What did you use to do in summer?"] },
          ],
        ),
        note(
          "В вопросе тоже пишем use to без -d: Did you use to…? (не Did you used to…?). В кратком ответе повторяем did: Yes, I did. / No, I didn't. После did — начальная форма глагола: Did she use to play…?",
        ),
        quiz(
          [
            q(
              "___ you use to go to the seaside?",
              ["Do", "Did", "Were", "Was"],
              1,
              "Вопрос о прошлом с used to начинается с Did: Did you use to go…?",
            ),
            q(
              "— Did he use to play football? — Yes, he ___.",
              ["did", "used", "was", "does"],
              0,
              "Краткий ответ повторяет did: Yes, he did.",
            ),
            q(
              "Выберите правильный вопрос о прошлой привычке.",
              ["Did she used to wear glasses?", "Did she use to wear glasses?", "Does she use to wear glasses?", "Was she use to wear glasses?"],
              1,
              "После did — use to без d: Did she use to wear glasses?",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Составь вопросы:\n1. you / use to / play / football ?\n2. she / use to / live / in the country ?\n3. they / use to / go / to the seaside ?\n4. what / you / use to / do / in summer ?",
          { answer: "1. Did you use to play football?\n2. Did she use to live in the country?\n3. Did they use to go to the seaside?\n4. What did you use to do in summer?" },
        ),
        task(
          "speak-1",
          "Расспроси родственников о детстве",
          "speak",
          "~3 мин",
          "Задай маме, папе или бабушке 4 вопроса с Did you use to…? о том, что они любили и что носили в детстве. Запиши ответы и расскажи о них.",
          {
            audio: ["Did you use to play football?", "Did you use to wear glasses?", "Did you use to go to the seaside in summer?", "What did you use to do in your free time?"],
            answer: "Образец: My mum used to play with dolls. She didn't use to wear glasses. She used to go to the seaside every summer.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах с use to",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Did you used to like milk?\n2. Did she use to lived in a village?\n3. Were you use to play chess?\n4. — Did they use to have a dog? — Yes, they used.",
          { answer: "1. Did you use to like milk?\n2. Did she use to live in a village?\n3. Did you use to play chess?\n4. — Did they use to have a dog? — Yes, they did." },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-04",
      title: "Used to для состояний и умений в прошлом",
      summary: "Говорим не только о привычках, но и о том, каким я был и что у меня было: I used to be afraid of the dark.",
      blocks: [
        p(
          "Used to описывает не только действия, но и состояния: каким человек был раньше, чего боялся, что у него было. В этих случаях после used to ставим be или have в начальной форме.",
        ),
        table(
          ["Что описываем", "Пример", "Перевод"],
          [
            { cells: ["Характер, состояние", "I used to be shy.", "Раньше я был застенчивым."], audio: ["I used to be shy."] },
            { cells: ["Страх", "I used to be afraid of the dark.", "Раньше я боялся темноты."], audio: ["I used to be afraid of the dark."] },
            { cells: ["Обладание", "My dad used to have a motorbike.", "У папы раньше был мотоцикл."], audio: ["My dad used to have a motorbike."] },
            { cells: ["Умение", "She used to play the piano very well.", "Раньше она очень хорошо играла на пианино."], audio: ["She used to play the piano very well."] },
          ],
        ),
        note(
          "После used to глагол be и have стоят в начальной форме: used to be, used to have. Ошибки: I used to was shy, He used to had a bike. Фраза be afraid of переводится «бояться»: I used to be afraid of dogs.",
        ),
        quiz(
          [
            q(
              "I used to ___ afraid of the dark.",
              ["be", "was", "been", "being"],
              0,
              "После used to — начальная форма be: used to be afraid.",
            ),
            q(
              "My dad used to ___ a motorbike.",
              ["has", "had", "have", "having"],
              2,
              "После used to — начальная форма have: used to have a motorbike.",
            ),
            q(
              "В каком предложении состояние в прошлом описано правильно?",
              ["She used to be very shy.", "She used to was very shy.", "She used to been very shy.", "She use to be very shy."],
              0,
              "used to + be: She used to be very shy.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о себе в детстве: be и have",
          "write",
          "~3 мин",
          "Напиши 5 предложений с used to be и used to have о себе в детстве: каким ты был(а), чего боялся(лась), что у тебя было.",
          { answer: "Образец: I used to be shy. I used to be afraid of dogs. I used to have a lot of toys. I used to have a small bike. I used to be very active." },
        ),
        task(
          "speak-1",
          "Расскажи, каким ты был и что у тебя было",
          "speak",
          "~2 мин",
          "Проговори вслух 3–4 предложения с used to be / used to have. Повтори образцы за диктором.",
          { audio: ["I used to be shy.", "I used to be afraid of the dark.", "My dad used to have a motorbike.", "She used to play the piano very well."] },
        ),
        task(
          "check-1",
          "Найди ошибки с used to be и used to have",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I used to was afraid of dogs.\n2. He used to has a bike.\n3. They used to having a big garden.\n4. She use to be very shy.",
          { answer: "1. I used to be afraid of dogs.\n2. He used to have a bike.\n3. They used to have a big garden.\n4. She used to be very shy." },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-05",
      title: "Сравниваем «раньше» и «теперь»: but now и not any more",
      summary: "Сравниваем прошлое и настоящее: I used to play football, but now I play basketball. I'm not shy any more.",
      blocks: [
        p(
          "Чтобы показать перемену, соединяем прошлое и настоящее в одном предложении. Для этого есть две удобные конструкции: used to…, but now… и not… any more.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["used to …, but now …", "I used to play football, but now I play basketball.", "Раньше я играл в футбол, а теперь играю в баскетбол."], audio: ["I used to play football, but now I play basketball."] },
            { cells: ["not … any more", "I used to be shy, but I'm not shy any more.", "Раньше я стеснялся, но теперь не стесняюсь."], audio: ["I used to be shy, but I'm not shy any more."] },
            { cells: ["used to …, but now …", "She used to have long hair, but now her hair is short.", "Раньше у неё были длинные волосы, а теперь короткие."], audio: ["She used to have long hair, but now her hair is short."] },
            { cells: ["not … any more", "We used to live in a flat, but we don't live there any more.", "Раньше мы жили в квартире, но теперь там не живём."], audio: ["We used to live in a flat, but we don't live there any more."] },
          ],
        ),
        note(
          "После but now используем Present Simple или be в настоящем: now I play…, now I'm…, now she has… Слова any more пишутся раздельно (в два слова) и стоят в конце отрицания: I'm not shy any more. В утверждении и вопросе any more не используем.",
        ),
        quiz(
          [
            q(
              "I used to be shy, but I'm not shy ___.",
              ["any more", "no more", "some more", "more"],
              0,
              "«Больше не» с отрицанием — not … any more, в два слова.",
            ),
            q(
              "I used to play football, ___ now I play basketball.",
              ["but", "so", "because", "while"],
              0,
              "But показывает противопоставление «раньше…, а теперь…».",
            ),
            q(
              "В каком предложении правильно сравнены прошлое и настоящее?",
              ["He used to live in a village, but now he lives in a city.", "He used to live in a village, but now he live in a city.", "He used to living in a village, but now he lives in a city.", "He use to live in a village, but now he lives in a city."],
              0,
              "used to + начальная форма live; now he lives — Present Simple с -s.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раньше…, а теперь…",
          "write",
          "~4 мин",
          "Напиши 4 пары предложений по образцу «Раньше…, а теперь…»: хобби, еда, внешность, характер. Используй used to…, but now… и not… any more.",
          {
            answer:
              "Образец: I used to play football, but now I play basketball. I used to hate vegetables, but now I love salad. I used to have long hair, but now my hair is short. I used to be very shy, but I'm not shy any more.",
          },
        ),
        task(
          "speak-1",
          "Расскажи, что изменилось",
          "speak",
          "~2 мин",
          "Расскажи вслух 3–4 предложения о том, что изменилось в тебе с детства. Повтори образцы за диктором.",
          { audio: ["I used to play football, but now I play basketball.", "I used to be shy, but I'm not shy any more.", "She used to have long hair, but now her hair is short."] },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-06",
      title: "Сколько мне было лет, когда…",
      summary: "Говорим о возрасте: When I was five, I used to live in a village. I was ten when I started swimming.",
      blocks: [
        p(
          "Чтобы сказать, сколько человеку было лет, когда что-то происходило, используем was: When I was five… — «Когда мне было пять…». В английском возраст выражается через be, а не через have.",
        ),
        table(
          ["Фраза", "Пример", "Перевод"],
          [
            { cells: ["When I was five, …", "When I was five, I used to live in a village.", "Когда мне было пять, я жил в деревне."], audio: ["When I was five, I used to live in a village."] },
            { cells: ["I was ten when …", "I was ten when I started swimming.", "Мне было десять, когда я начал плавать."], audio: ["I was ten when I started swimming."] },
            { cells: ["When she was seven, …", "When she was seven, she started school.", "Она пошла в школу, когда ей было семь."], audio: ["When she was seven, she started school."] },
            { cells: ["When we were little, …", "When we were little, we used to play in the yard.", "Когда мы были маленькими, мы играли во дворе."], audio: ["When we were little, we used to play in the yard."] },
          ],
        ),
        note(
          "После when используем was (для I, he, she, it) и were (для you, we, they): When I was seven…, When we were little… Не говори «When I had seven». Если часть с when стоит в начале, после неё ставим запятую.",
        ),
        quiz(
          [
            q(
              "When I ___ five, I used to live in a village.",
              ["had", "was", "were", "am"],
              1,
              "Возраст в прошлом: When I was five. I → was.",
            ),
            q(
              "I was ten when I ___ swimming.",
              ["start", "started", "have started", "was start"],
              1,
              "Событие в прошлом после when — Past Simple: started.",
            ),
            q(
              "Как правильно сказать «Когда мне было семь, я пошёл в школу»?",
              ["When I was seven, I started school.", "When I had seven, I started school.", "When I was seven, I start school.", "When I were seven, I started school."],
              0,
              "Was (I → was) + Past Simple started: When I was seven, I started school.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 4 предложения о возрасте",
          "write",
          "~3 мин",
          "Напиши 4 предложения по схемам When I was five / seven / ten… и I was … when…: что ты делал(а), где жил(а), когда пошёл(ла) в школу, когда научился(лась) плавать.",
          { answer: "Образец: When I was five, I used to live in a village. When I was seven, I started school. I was ten when I learned to swim. When I was eight, I used to play football." },
        ),
        task(
          "listen-1",
          "Послушай и запиши возраст",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай 4 предложения. Запиши, сколько лет было говорящему в каждом случае.",
          {
            audio: ["When I was six, I learned to ride a bike.", "I was eight when I started drawing.", "When I was four, I used to live in a village.", "I was eleven when I visited the sea for the first time."],
            answer: "six (шесть), eight (восемь), four (четыре), eleven (одиннадцать)",
          },
        ),
        task(
          "speak-1",
          "Расскажи о важных событиях детства",
          "speak",
          "~2 мин",
          "Проговори вслух 3 предложения о том, что ты делал(а) в разном возрасте, используя When I was… Повтори образцы за диктором.",
          { audio: ["When I was five, I used to live in a village.", "I was ten when I started swimming.", "When I was seven, I started school."] },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-07",
      title: "Перемены в городе и школе",
      summary: "Описываем, что изменилось вокруг: There used to be a small shop here. Now there is a big supermarket.",
      blocks: [
        p(
          "Чтобы рассказать, что раньше было в городе или школе, используем оборот there used to be: There used to be a small shop here — «Раньше здесь был маленький магазин». А чтобы сказать, что там теперь, — there is / there are.",
        ),
        table(
          ["Раньше", "Теперь"],
          [
            { cells: ["There used to be a small shop here.", "Now there is a big supermarket."], audio: ["There used to be a small shop here.", "Now there is a big supermarket."] },
            { cells: ["There used to be a cinema in our town.", "Now there is a shopping centre."], audio: ["There used to be a cinema in our town.", "Now there is a shopping centre."] },
            { cells: ["There used to be many trees in our street.", "Now there are only a few trees."], audio: ["There used to be many trees in our street."] },
            { cells: ["There used to be an old school here.", "Now there is a new school."], audio: ["There used to be an old school here."] },
          ],
        ),
        note(
          "В обороте there used to be слово be не меняется: There used to be a park. There used to be two shops. Ошибки: There used to was a park, There used to were two shops. Слово now (теперь) — главный помощник для описания настоящего.",
        ),
        quiz(
          [
            q(
              "There ___ to be a small shop here.",
              ["used", "use", "was", "were"],
              0,
              "Оборот в прошлом: There used to be a small shop here.",
            ),
            q(
              "В каком предложении перемены в городе описаны правильно?",
              ["There used to be a cinema in our town.", "There used to was a cinema in our town.", "There used to were a cinema in our town.", "There use to be a cinema in our town."],
              0,
              "There used to be + существительное: There used to be a cinema.",
            ),
            q(
              "Now there ___ a big supermarket near my house.",
              ["used to be", "is", "was", "are"],
              1,
              "Now — настоящее время, a supermarket (ед. ч.) → there is.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раньше и теперь в моём городе",
          "write",
          "~4 мин",
          "Напиши 4 пары предложений о переменах в твоём городе или школе: There used to be… Now there is / there are…",
          {
            answer:
              "Образец: There used to be a small shop here. Now there is a big supermarket. There used to be an old school in our street. Now there is a new school. There used to be many trees near my house. Now there are only a few trees.",
          },
        ),
        task(
          "speak-1",
          "Опиши перемены вокруг",
          "speak",
          "~2 мин",
          "Проговори вслух 3–4 предложения о том, что изменилось в твоём городе. Повтори образцы за диктором.",
          { audio: ["There used to be a small shop here.", "Now there is a big supermarket.", "There used to be many trees in our street.", "Now there are only a few trees."] },
        ),
        task(
          "check-1",
          "Найди ошибки в обороте there used to be",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. There used to was a park here.\n2. There use to be a cinema in our town.\n3. There used to were two shops here.\n4. Now there are a big supermarket.",
          { answer: "1. There used to be a park here.\n2. There used to be a cinema in our town.\n3. There used to be two shops here.\n4. Now there is a big supermarket." },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-08",
      title: "Рассказываю о детстве и о том, что изменилось",
      summary: "Составляем рассказ из 5–6 предложений: где я жил, что любил, что изменилось.",
      blocks: [
        p(
          "Рассказ о детстве и переменах строится по простому плану. Пять-шесть предложений с used to и now — и слушатель уже видит, как ты изменился(лась).",
        ),
        list(
          [
            "1) Где и с кем жил(а): I used to live in a small town with my family.",
            "2) Что было у меня: I used to have a cat and a lot of toys.",
            "3) Что я любил(а) и не любил(а): I used to love cartoons. I didn't use to like vegetables.",
            "4) Каким(ой) был(а): I used to be very shy.",
            "5) Что изменилось: Now I live in a big city. Now I have a dog.",
            "6) Вывод: I'm not shy any more, and I have many friends.",
          ],
          true,
        ),
        note(
          "Не забывай: used to — только для прошлого. Для настоящего используем Present Simple: Now I live…, Now I have…, I'm not… any more. Связки but, but now, and помогут связать предложения.",
        ),
        quiz(
          [
            q(
              "Какое предложение правильно описывает настоящее?",
              ["Now I live in a big city.", "Now I used to live in a big city.", "Now I am live in a big city.", "Now I living in a big city."],
              0,
              "Для настоящего used to не нужен: Now I live…",
            ),
            q(
              "В каком предложении о детстве used to употреблён правильно?",
              ["I used to have a cat.", "I used to had a cat.", "I use to have a cat.", "I used to having a cat."],
              0,
              "used to + have: I used to have a cat.",
            ),
            q(
              "В каком предложении правильно показана перемена?",
              ["I used to live in a small town, but now I live in a big city.", "I used to live in a small town, but now I used to live in a big city.", "I used to live in a small town, but now I living in a big city.", "I used to live in a small town, but now I live in a big city any more."],
              0,
              "Прошлое — used to live, настоящее — now I live. Any more в утверждении не используем.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о детстве и переменах",
          "speak",
          "~3 мин",
          "Расскажи вслух 5–6 предложений по плану из урока. Повтори образцы за диктором, затем расскажи о себе по памяти.",
          {
            audio: ["I used to live in a small town.", "I used to have a cat.", "I used to love cartoons.", "I used to be very shy.", "Now I live in a big city and I have a dog.", "I'm not shy any more."],
          },
        ),
        task(
          "write-1",
          "Напиши рассказ из 5–6 предложений",
          "write",
          "~5 мин",
          "Напиши рассказ о детстве и переменах по плану из урока. Проверь, что в предложениях о прошлом есть used to, а в предложениях о настоящем — Present Simple и now.",
          {
            answer:
              "Образец: I used to live in a small town with my family. I used to have a cat and a lot of toys. I used to love cartoons, but I didn't use to like vegetables. I used to be very shy. Now I live in a big city and I have a dog. I'm not shy any more, and I have many friends.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи рассказ о детстве вслух без подсказок. Через 3 дня спроси кого-то из семьи, что он делал в детстве, и расскажи об этом с used to.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "a2-then-and-now-09",
      title: "Пишу короткий текст «Раньше я…, а теперь…»",
      summary: "Пишем 5–6 предложений о том, как мы изменились: I used to hate reading, but now I love books.",
      blocks: [
        p(
          "Итоговый текст темы — короткий рассказ «Раньше я…, а теперь…». В нём нужно сравнить себя в прошлом и сейчас: привычки, вкусы, характер, умения.",
        ),
        table(
          ["Раньше", "Теперь"],
          [
            { cells: ["I used to hate reading.", "Now I love books."], audio: ["I used to hate reading, but now I love books."] },
            { cells: ["I used to be very shy.", "Now I'm more confident."], audio: ["I used to be very shy, but now I'm more confident."] },
            { cells: ["I used to play computer games all day.", "Now I prefer sport."], audio: ["I used to play computer games all day, but now I prefer sport."] },
            { cells: ["I didn't use to like vegetables.", "Now I eat salad every day."], audio: ["I didn't use to like vegetables, but now I eat salad every day."] },
          ],
        ),
        note(
          "Проверь текст по трём пунктам: 1) после used to — начальная форма глагола; 2) в настоящем — Present Simple или be; 3) not… any more стоит в конце отрицания. Сравнительная степень (more confident, healthier) поможет показать перемену.",
        ),
        quiz(
          [
            q(
              "I used to hate reading, but now I ___ books.",
              ["love", "loved", "used to love", "was loving"],
              0,
              "Now — настоящее время: now I love books.",
            ),
            q(
              "I used to be very shy, but now I'm more ___.",
              ["confident", "confidently", "confidence", "confiding"],
              0,
              "После more нужно прилагательное: more confident — более уверенный в себе.",
            ),
            q(
              "В каком предложении текста «Раньше я…, а теперь…» нет ошибки?",
              ["I didn't use to like vegetables, but now I eat them every day.", "I didn't used to like vegetables, but now I eat them every day.", "I didn't use to liked vegetables, but now I eat them every day.", "I don't use to like vegetables, but now I eat them every day."],
              0,
              "Отрицание: didn't use to like (без d, начальная форма). Теперь — now I eat.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Раньше я…, а теперь…»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о себе: что ты раньше любил(а) и не любил(а), каким(ой) был(а) и что изменилось. Используй used to, didn't use to, but now и not… any more.",
          {
            answer:
              "Образец: I used to hate reading, but now I love books. I used to be very shy, but now I'm more confident. I didn't use to like vegetables, but now I eat salad every day. I used to play computer games all day, but now I prefer sport. I used to be afraid of dogs, but I'm not afraid of them any more.",
          },
        ),
        task(
          "speak-1",
          "Прочитай текст вслух",
          "speak",
          "~2 мин",
          "Прочитай текст из задания write-1 вслух 2 раза: первый раз медленно, второй — в обычном темпе. Затем расскажи его по памяти.",
          { audio: ["I used to hate reading, but now I love books.", "I used to be very shy, but now I'm more confident.", "I didn't use to like vegetables, but now I eat salad every day."] },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Вместе проверьте: правильно ли построены предложения с used to, didn't use to и any more, нет ли ошибок в настоящем времени и согласовании подлежащего и глагола.",
        ),
      ],
    },
  ],
};
