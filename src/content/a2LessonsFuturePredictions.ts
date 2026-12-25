// Урок A2 · Тема «Предсказания и обещания» (future-predictions).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FUTURE_PREDICTIONS_LESSON: CourseLesson = {
  slug: "future-predictions",
  title: "Предсказания и обещания",
  subtitle:
    "Учимся говорить о будущем: Future Simple с will / won't, предсказания, слова probably, definitely и maybe, обещания и предложение помощи, спонтанные решения, вопросы, I think… и разница между will и be going to.",
  sections: [
    {
      itemId: "a2-future-predictions-01",
      title: "Future Simple: will / won't + начальная форма глагола",
      summary: "Учимся строить будущее время: will и won't плюс глагол в начальной форме.",
      blocks: [
        p(
          "Future Simple говорит о том, что произойдёт в будущем. Он строится очень просто: will (или won't для отрицания) + начальная форма глагола. Форма will одинакова для всех лиц.",
        ),
        table(
          ["Тип предложения", "Форма", "Пример"],
          [
            { cells: ["Утверждение", "подлежащее + will + глагол", "I will help you. She will come at six."], audio: ["I will help you.", "She will come at six."] },
            { cells: ["Отрицание", "won't + глагол", "She won't be late. They won't arrive at six."], audio: ["She won't be late."] },
            { cells: ["Вопрос", "Will + подлежащее + глагол…?", "Will they arrive at six? Will you help me?"], audio: ["Will they arrive at six?", "Will you help me?"] },
            { cells: ["Краткий ответ", "Yes, … will. / No, … won't.", "Yes, they will. / No, they won't."], audio: ["Yes, they will.", "No, they won't."] },
          ],
        ),
        note(
          "После will и won't глагол всегда стоит в начальной форме: без -s и без to. Правильно: She will come, They will arrive. Ошибки: She will comes, They will to arrive. Сокращения: I'll, you'll, he'll, she'll, we'll, they'll; won't = will not.",
        ),
        quiz(
          [
            q(
              "She ___ be late.",
              ["willn't", "won't", "don't", "isn't"],
              1,
              "Отрицание от will — won't (= will not): She won't be late.",
            ),
            q(
              "They will ___ at six.",
              ["arrives", "arriving", "arrive", "to arrive"],
              2,
              "После will — начальная форма глагола: will arrive.",
            ),
            q(
              "В каком предложении Future Simple построен правильно?",
              ["I will help you.", "I will helps you.", "I will to help you.", "I will helping you."],
              0,
              "will + начальная форма help: I will help you.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь will или won't",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя will или won't:\n1. I ___ help you with the bags.\n2. She ___ be late. She is never late.\n3. They ___ arrive at six o'clock.\n4. Don't worry, I ___ call you.\n5. It's very cold. I ___ open the window.",
          { answer: "1. will\n2. won't\n3. will\n4. will\n5. won't" },
        ),
        task(
          "check-1",
          "Найди ошибки в Future Simple",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She will comes at six.\n2. They will to arrive at six.\n3. I willn't be late.\n4. He will helps you.\n5. We won't to go home.",
          { answer: "1. She will come at six.\n2. They will arrive at six.\n3. I won't be late.\n4. He will help you.\n5. We won't go home." },
        ),
        task(
          "speak-1",
          "Проговори обещания с will и won't",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения о будущем: 2 с will и 2 с won't. Повтори образцы за диктором.",
          { audio: ["I will help you.", "She won't be late.", "They will arrive at six.", "I won't forget your birthday."] },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-02",
      title: "Предсказания о будущем с will / won't",
      summary: "Делаем прогнозы о будущем: In 2050, cars will fly. I think it will rain tomorrow.",
      blocks: [
        p(
          "Will помогает предсказывать будущее — говорить о том, что, по нашему мнению, произойдёт. Мы используем will, когда это не готовый план, а предположение или прогноз.",
        ),
        table(
          ["Тема", "Предсказание", "Перевод"],
          [
            { cells: ["Погода", "It will rain tomorrow.", "Завтра будет дождь."], audio: ["It will rain tomorrow."] },
            { cells: ["Технологии", "Robots will do the housework.", "Роботы будут делать работу по дому."], audio: ["Robots will do the housework."] },
            { cells: ["Транспорт", "In 2050, cars will fly.", "В 2050 году машины будут летать."], audio: ["In 2050, cars will fly."] },
            { cells: ["Школа", "Schools will be online.", "Школы будут онлайн."], audio: ["Schools will be online."] },
            { cells: ["Космос", "People will travel to space.", "Люди будут летать в космос."], audio: ["People will travel to space."] },
          ],
        ),
        note(
          "В предсказаниях часто встречаются слова tomorrow, next week, in 2050, in 20 years. А слова I think…, probably, maybe показывают, что это только прогноз. С глаголом be после will используем начальную форму: It will be cold. They will be happy.",
        ),
        quiz(
          [
            q(
              "In 2050, cars ___ fly.",
              ["will", "are", "did", "have"],
              0,
              "Предсказание о будущем: cars will fly.",
            ),
            q(
              "I think it ___ rain tomorrow.",
              ["will", "is", "was", "does"],
              0,
              "Прогноз погоды: it will rain.",
            ),
            q(
              "Выберите правильное предсказание о будущем.",
              ["Robots will to do the housework.", "Robots will doing the housework.", "Robots will do the housework.", "Robots will does the housework."],
              2,
              "После will — начальная форма do: Robots will do the housework.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Предскажи 4 вещи о будущем",
          "speak",
          "~2 мин",
          "Придумай и проговори вслух 4 предсказания о будущем: о погоде, школе, транспорте и космосе. Используй will / won't.",
          { audio: ["It will rain tomorrow.", "Robots will do the housework.", "In 2050, cars will fly.", "Schools will be online."] },
        ),
        task(
          "write-1",
          "Напиши 4 предсказания",
          "write",
          "~3 мин",
          "Напиши 4 предложения-предсказания: 2 о погоде на завтра и 2 о жизни через 20 лет. Используй will и won't.",
          {
            answer:
              "Образец: It will rain tomorrow. It won't be cold. In 20 years, robots will help us at home. Cars will fly, and people won't go to shops.",
          },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-03",
      title: "Probably, definitely и maybe: насколько мы уверены",
      summary: "Показываем уверенность в прогнозе: It will probably be cold tomorrow. I'll definitely come. Maybe she'll call later.",
      blocks: [
        p(
          "В предсказаниях важно показать, насколько мы уверены. Для этого есть слова probably (наверное), definitely и certainly (точно, несомненно), maybe и perhaps (может быть).",
        ),
        table(
          ["Слово", "Значение", "Где стоит", "Пример"],
          [
            { cells: ["probably", "наверное, вероятно (70–80%)", "после will, перед глаголом", "It will probably be cold tomorrow."], audio: ["It will probably be cold tomorrow."] },
            { cells: ["definitely", "точно, определённо (100%)", "после will", "I'll definitely come to your party."], audio: ["I'll definitely come to your party."] },
            { cells: ["certainly", "конечно, несомненно", "после will", "She will certainly pass the test."], audio: ["She will certainly pass the test."] },
            { cells: ["maybe", "может быть (50%)", "в начале предложения", "Maybe she'll call later."], audio: ["Maybe she'll call later."] },
            { cells: ["perhaps", "возможно, может быть", "в начале предложения", "Perhaps it will snow tomorrow."], audio: ["Perhaps it will snow tomorrow."] },
          ],
        ),
        note(
          "Порядок слов: will + probably / definitely / certainly + глагол. Правильно: It will probably rain. Ошибка: It probably will rain? В отрицании probably ставим после won't: It probably won't rain. А maybe и perhaps всегда стоят в начале: Maybe she'll call.",
        ),
        quiz(
          [
            q(
              "It ___ probably be cold tomorrow.",
              ["will", "is", "was", "does"],
              0,
              "Probably стоит после will: It will probably be cold.",
            ),
            q(
              "Выберите правильный порядок слов с definitely.",
              ["I'll definitely come to your party.", "I'll come definitely to your party.", "I'll definitely to come to your party.", "I definitely will to come to your party."],
              0,
              "Порядок: will (I'll) + definitely + глагол: I'll definitely come.",
            ),
            q(
              "Какое слово показывает 100% уверенность?",
              ["maybe", "probably", "definitely", "perhaps"],
              2,
              "Definitely — «точно, определённо», это самая высокая уверенность.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь probably, definitely или maybe",
          "write",
          "~3 мин",
          "Вставь подходящее слово: probably, definitely, maybe или certainly.\n1. I ___ will come to your party. I promise! (100%)\n2. It will ___ be cold tomorrow. (70–80%)\n3. ___ she'll call later. I'm not sure. (50%)\n4. She will ___ pass the test — she works very hard. (уверенность)",
          { answer: "1. definitely\n2. probably\n3. Maybe\n4. certainly" },
        ),
        task(
          "speak-1",
          "Оцени свою уверенность",
          "speak",
          "~2 мин",
          "Проговори 4 предсказания о завтрашнем дне с probably, definitely, maybe и certainly. Повтори образцы за диктором.",
          { audio: ["It will probably be cold tomorrow.", "I'll definitely come to your party.", "Maybe she'll call later.", "She will certainly pass the test."] },
        ),
        task(
          "check-1",
          "Найди ошибки с probably и maybe",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. It probably will rain tomorrow.\n2. I'll come definitely to your party.\n3. She will pass certainly the test.\n4. Maybe she will to call later.",
          { answer: "1. It will probably rain tomorrow.\n2. I'll definitely come to your party.\n3. She will certainly pass the test.\n4. Maybe she'll call later." },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-04",
      title: "Обещаю и предлагаю помощь с I'll…",
      summary: "Обещаем и предлагаем помощь: I'll carry your bag. Don't worry, I'll call you.",
      blocks: [
        p(
          "Когда мы обещаем что-то сделать или сразу предлагаем помощь, используем I'll + начальная форма глагола. Это решение появляется прямо в момент разговора.",
        ),
        table(
          ["Ситуация", "Реплика", "Перевод"],
          [
            { cells: ["Тяжёлая сумка", "I'll carry your bag.", "Я донесу твою сумку."], audio: ["I'll carry your bag."] },
            { cells: ["Телефон звонит", "I'll answer it.", "Я отвечу."], audio: ["I'll answer it."] },
            { cells: ["Кто-то стучит в дверь", "I'll open the door.", "Я открою дверь."], audio: ["I'll open the door."] },
            { cells: ["Друг волнуется", "Don't worry, I'll call you.", "Не волнуйся, я позвоню тебе."], audio: ["Don't worry, I'll call you."] },
          ],
        ),
        note(
          "I'll = I will. В разговорной речи почти всегда говорят I'll, а не I will. После I'll глагол стоит в начальной форме: I'll carry (не I'll to carry, не I'll carries). Фраза Don't worry — «Не волнуйся» — часто открывает обещание.",
        ),
        quiz(
          [
            q(
              "— This bag is heavy. — I'll ___ it.",
              ["carry", "carries", "carrying", "to carry"],
              0,
              "После I'll — начальная форма глагола: I'll carry it.",
            ),
            q(
              "— The phone is ringing! — I'll ___ it.",
              ["answer", "answers", "answering", "to answer"],
              0,
              "Предлагаем помощь: I'll answer it. Глагол без -s и без to.",
            ),
            q(
              "«Не волнуйся, я тебе помогу» — выберите правильный вариант.",
              ["Don't worry, I'll help you.", "Don't worry, I'll to help you.", "Don't worry, I help you.", "Don't worry, I'm help you."],
              0,
              "Обещание: I'll help you. После I'll — начальная форма help.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Отреагируй на ситуацию",
          "speak",
          "~3 мин",
          "Представь, что тебе говорят фразы из левой колонки. Ответь вслух предложением с I'll… для каждой ситуации: тяжёлая сумка, звонящий телефон, стук в дверь, волнующийся друг.",
          { audio: ["I'll carry your bag.", "I'll answer it.", "I'll open the door.", "Don't worry, I'll call you."] },
        ),
        task(
          "write-1",
          "Допиши реплики с I'll",
          "write",
          "~3 мин",
          "Допиши ответы с I'll:\n1. — I can't open this box. — Don't worry, I ___ it. (open)\n2. — This box is heavy. — I ___ it. (carry)\n3. — The phone is ringing! — I ___ it. (answer)\n4. — I have no time to cook. — I ___ dinner. (make)",
          { answer: "1. I'll open it.\n2. I'll carry it.\n3. I'll answer it.\n4. I'll make dinner." },
        ),
        task(
          "listen-1",
          "Послушай и выбери, что произошло",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Для каждой запиши, какая ситуация описана: телефон, тяжёлая сумка, дверь или волнение.",
          {
            audio: ["I'll answer it.", "I'll carry it.", "I'll open the door.", "Don't worry, I'll call you."],
            answer: "1) телефон 2) тяжёлая сумка 3) дверь 4) волнение",
          },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-05",
      title: "Спонтанные решения: I'll / I won't",
      summary: "Принимаем решение прямо в момент речи: — Tea or coffee? — I'll have tea, please. — I won't go, I'm tired.",
      blocks: [
        p(
          "Если решение приходит прямо сейчас, во время разговора, мы говорим I'll или I won't. Например, выбираешь напиток: — Tea or coffee? — I'll have tea, please.",
        ),
        table(
          ["Ситуация", "Решение", "Перевод"],
          [
            { cells: ["Выбираешь напиток", "I'll have tea, please.", "Я буду чай, пожалуйста."], audio: ["I'll have tea, please."] },
            { cells: ["В комнате холодно", "I'll close the window.", "Я закрою окно."], audio: ["I'll close the window."] },
            { cells: ["Не хочешь идти на вечеринку", "I won't go to the party. I'm tired.", "Я не пойду на вечеринку. Я устал."], audio: ["I won't go to the party. I'm tired."] },
            { cells: ["Ты передумал(а) брать второе пирожное", "I won't have another cake, thanks.", "Я не буду второе пирожное, спасибо."], audio: ["I won't have another cake, thanks."] },
          ],
        ),
        note(
          "Will / won't — для решения в момент речи. Если решение было принято заранее (это план), используем be going to или Present Continuous: I'm going to visit my grandma on Sunday (я решил заранее).",
        ),
        quiz(
          [
            q(
              "— Tea or coffee? — I ___ have tea, please.",
              ["will", "am", "do", "did"],
              0,
              "Спонтанное решение в момент выбора: I'll have tea, please.",
            ),
            q(
              "— It's cold in here. — I'll ___ the window.",
              ["close", "closes", "closing", "to close"],
              0,
              "После I'll — начальная форма: I'll close the window.",
            ),
            q(
              "В каком диалоге показано спонтанное решение в момент речи?",
              ["— The phone is ringing! — I'll answer it.", "— The phone is ringing! — I answer it.", "— The phone is ringing! — I answered it.", "— The phone is ringing! — I'm answer it."],
              0,
              "Решение принято сейчас, в момент речи: I'll answer it.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Прими решение прямо сейчас",
          "speak",
          "~2 мин",
          "Ответь вслух на 4 ситуации спонтанными решениями с I'll или I won't: выбор напитка, холодная комната, звонящий телефон, нежелание идти на вечеринку.",
          { audio: ["I'll have tea, please.", "I'll close the window.", "I'll answer it.", "I won't go to the party. I'm tired."] },
        ),
        task(
          "write-1",
          "Напиши спонтанные решения",
          "write",
          "~3 мин",
          "Напиши ответы с I'll или I won't:\n1. — Tea or coffee? — I ___ have tea, please.\n2. — It's hot in here. — I ___ open the window.\n3. — I'm very tired. — I ___ go to the party.\n4. — I can't carry this box. — I ___ help you.",
          { answer: "1. I'll have tea, please.\n2. I'll open the window.\n3. I won't go to the party.\n4. I'll help you." },
        ),
        task(
          "check-1",
          "Найди ошибки в спонтанных решениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I will to have tea, please.\n2. I'll closes the window.\n3. I won't to go to the party.\n4. I'm help you with the box.",
          { answer: "1. I'll have tea, please.\n2. I'll close the window.\n3. I won't go to the party.\n4. I'll help you with the box." },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-06",
      title: "Вопросы о будущем с will",
      summary: "Спрашиваем о будущем (Will you come to my party?) и отвечаем кратко: Yes, I will. / No, I won't.",
      blocks: [
        p(
          "Чтобы задать вопрос о будущем, ставим will перед подлежащим: Will you come to my party? — «Ты придёшь на мою вечеринку?». Отвечаем кратко: Yes, I will. / No, I won't.",
        ),
        table(
          ["Вопрос", "Краткий ответ"],
          [
            { cells: ["Will you come to my party?", "Yes, I will. / No, I won't."], audio: ["Will you come to my party?", "Yes, I will. No, I won't."] },
            { cells: ["Will it be cold tomorrow?", "Yes, it will. / No, it won't."], audio: ["Will it be cold tomorrow?"] },
            { cells: ["What will the weather be like tomorrow?", "It will be sunny."], audio: ["What will the weather be like tomorrow?", "It will be sunny."] },
            { cells: ["Where will you go in summer?", "I'll go to the seaside."], audio: ["Where will you go in summer?", "I'll go to the seaside."] },
          ],
        ),
        note(
          "В вопросах с вопросительным словом порядок такой: What / Where / When + will + подлежащее + глагол. Вопрос о погоде: What will the weather be like…? — «Какая будет погода?». В кратком ответе повторяем will: Yes, she will. / No, she won't.",
        ),
        quiz(
          [
            q(
              "___ you come to my party?",
              ["Do", "Will", "Are", "Did"],
              1,
              "Вопрос о будущем: Will you come…?",
            ),
            q(
              "— Will she help us? — Yes, she ___.",
              ["will", "does", "is", "did"],
              0,
              "Краткий ответ повторяет will: Yes, she will.",
            ),
            q(
              "Выберите правильный вопрос о погоде на будущее.",
              ["What will the weather be like tomorrow?", "What the weather will be like tomorrow?", "What will the weather like tomorrow?", "What does the weather will be like tomorrow?"],
              0,
              "What + will + the weather + be like…? — «Какая будет погода?»",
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
          "Составь вопросы:\n1. you / will / come / to my party ?\n2. it / will / be / cold / tomorrow ?\n3. what / the weather / will / be like / tomorrow ?\n4. where / you / will / go / in summer ?",
          { answer: "1. Will you come to my party?\n2. Will it be cold tomorrow?\n3. What will the weather be like tomorrow?\n4. Where will you go in summer?" },
        ),
        task(
          "speak-1",
          "Спроси о будущем и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с will о планах друзей или погоде и кратко ответь на них. Повтори образцы за диктором.",
          { audio: ["Will you come to my party? Yes, I will.", "Will it be cold tomorrow? No, it won't.", "What will the weather be like tomorrow? It will be sunny."] },
        ),
        task(
          "listen-1",
          "Послушай вопросы и подбери ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай 3 вопроса. Для каждого запиши подходящий краткий ответ.",
          {
            audio: ["Will you come to my party?", "Will it be cold tomorrow?", "Will she help us?"],
            answer: "1) Yes, I will. / No, I won't.\n2) Yes, it will. / No, it won't.\n3) Yes, she will.",
          },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-07",
      title: "I think… / I don't think…: мнение о будущем",
      summary: "Выражаем мнение о будущем: I think robots will do the housework. I don't think he'll win.",
      blocks: [
        p(
          "Чтобы высказать мнение о будущем, часто говорят I think… — «Я думаю, …» или I don't think… — «Я не думаю, что…». После них ставим подлежащее и will / won't.",
        ),
        table(
          ["Мнение", "Пример", "Перевод"],
          [
            { cells: ["I think + will", "I think people will live longer.", "Я думаю, люди будут жить дольше."], audio: ["I think people will live longer."] },
            { cells: ["I don't think + will", "I don't think he'll win.", "Я не думаю, что он выиграет."], audio: ["I don't think he'll win."] },
            { cells: ["I think + won't", "I think it won't rain tomorrow.", "Я думаю, завтра дождя не будет."], audio: ["I think it won't rain tomorrow."] },
            { cells: ["Do you think…?", "Do you think it will rain?", "Ты думаешь, будет дождь?"], audio: ["Do you think it will rain?"] },
          ],
        ),
        note(
          "Важно: после I don't think глагол с will стоит в утвердительной форме, без not. Правильно: I don't think he will win. Ошибка: I don't think he won't win. Вопрос: Do you think…? (не Will you think…?).",
        ),
        quiz(
          [
            q(
              "I think robots ___ do the housework.",
              ["will", "are", "did", "do"],
              0,
              "I think + will + глагол: I think robots will do the housework.",
            ),
            q(
              "«Я не думаю, что он выиграет» — выберите правильный вариант.",
              ["I don't think he'll win.", "I don't think he won't win.", "I think not he will win.", "I don't think he win."],
              0,
              "После I don't think — утвердительная форма с will: I don't think he'll win.",
            ),
            q(
              "— ___ you think it will rain? — Yes, I do.",
              ["Do", "Will", "Are", "Did"],
              0,
              "Вопрос к I think строится с do: Do you think…?",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Выскажи своё мнение о будущем",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения-мнения о будущем: 2 с I think… и 2 с I don't think…. Повтори образцы за диктором.",
          { audio: ["I think people will live longer.", "I don't think he'll win.", "I think robots will help us at home.", "I don't think cars will fly soon."] },
        ),
        task(
          "write-1",
          "Перепиши предложения с I don't think",
          "write",
          "~3 мин",
          "Перепиши предложения, используя I don't think…:\n1. He will not win. →\n2. It will not rain tomorrow. →\n3. She will not come. →\n4. They will not buy a new car. →",
          { answer: "1. I don't think he will win.\n2. I don't think it will rain tomorrow.\n3. I don't think she will come.\n4. I don't think they will buy a new car." },
        ),
        task(
          "check-1",
          "Найди ошибки в I think и I don't think",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I don't think he won't come.\n2. I think robots will to help us.\n3. Will you think it will rain?\n4. I don't think she will comes.",
          { answer: "1. I don't think he will come.\n2. I think robots will help us.\n3. Do you think it will rain?\n4. I don't think she will come." },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-08",
      title: "Will или be going to: решение сейчас и план заранее",
      summary: "Различаем will (решение в момент речи, обещание, помощь) и be going to (план или прогноз по явным признакам).",
      blocks: [
        p(
          "Will и be going to оба говорят о будущем, но немного по-разному. Will — это решение прямо сейчас, обещание или предложение помощи. Be going to — план на будущее или прогноз по тому, что мы видим сейчас.",
        ),
        table(
          ["Ситуация", "Правильно сказать", "Почему"],
          [
            { cells: ["Телефон звонит", "I'll answer it.", "решение принято в момент речи"], audio: ["I'll answer it."] },
            { cells: ["План на выходные", "I'm going to visit my grandma.", "план был заранее"], audio: ["I'm going to visit my grandma."] },
            { cells: ["Тёмные тучи", "Look at the clouds! It's going to rain.", "видим признак"], audio: ["Look at the clouds! It's going to rain."] },
            { cells: ["Обещание", "I'll call you tonight.", "обещание"], audio: ["I'll call you tonight."] },
            { cells: ["Покупка билетов заранее", "We're going to fly to Moscow.", "план"], audio: ["We're going to fly to Moscow."] },
          ],
        ),
        note(
          "Be going to строится так: am / is / are going to + начальная форма глагола: I'm going to visit…, It's going to rain. Подсказки для will: I promise, Don't worry, телефон звонит. Подсказки для be going to: планы (tonight, this weekend) и видимые признаки (Look! The clouds!).",
        ),
        quiz(
          [
            q(
              "— The phone is ringing! — I ___ answer it.",
              ["will", "am going to", "was", "did"],
              0,
              "Решение в момент речи: I'll answer it.",
            ),
            q(
              "Look at the clouds! It ___ rain.",
              ["will", "is going to", "was", "did"],
              1,
              "Прогноз по видимому признаку (тучи): It's going to rain.",
            ),
            q(
              "I ___ visit my grandma this weekend. I bought the tickets yesterday.",
              ["will", "am going to", "was", "did"],
              1,
              "План был заранее (билеты куплены вчера): be going to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери will или be going to",
          "write",
          "~3 мин",
          "Выбери will или be going to:\n1. — This box is heavy. — I ___ help you. (will / be going to)\n2. Look at those clouds! It ___ rain.\n3. We ___ visit our grandparents next week. We planned it.\n4. — The phone is ringing! — I ___ answer it.\n5. I ___ buy a new bike. I saved money for it.",
          { answer: "1. will\n2. is going to\n3. are going to\n4. will\n5. am going to" },
        ),
        task(
          "speak-1",
          "Объясни выбор времени",
          "speak",
          "~2 мин",
          "Объясни по-русски разницу между will и be going to в каждой паре и проговори предложения вслух. Затем повтори образцы за диктором.",
          { audio: ["The phone is ringing! I'll answer it.", "Look at the clouds! It's going to rain.", "I'm going to visit my grandma this weekend.", "Don't worry, I'll call you."] },
        ),
        task(
          "check-1",
          "Найди ошибки в will и be going to",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The phone is ringing! I'm going answer it.\n2. Look at the clouds! It will to rain.\n3. I am going to visited my grandma.\n4. It is going to rains.",
          { answer: "1. The phone is ringing! I'll answer it.\n2. Look at the clouds! It's going to rain.\n3. I am going to visit my grandma.\n4. It is going to rain." },
        ),
      ],
    },
    {
      itemId: "a2-future-predictions-09",
      title: "Пишу короткий прогноз «Жизнь через 20 лет»",
      summary: "Пишем 5–6 предложений-предсказаний: I think people will live longer. Schools will be online. Robots will help us at home.",
      blocks: [
        p(
          "Итоговое задание темы — короткий прогноз «Жизнь через 20 лет». Он похож на сочинение-предсказание: вступление, несколько прогнозов о разных сферах жизни и личное мнение в конце.",
        ),
        list(
          [
            "1) Вступление: I think life will change a lot in 20 years.",
            "2) Дом и работа: People will work from home. Robots will help at home.",
            "3) Школа: Schools will be online.",
            "4) Транспорт: Cars will fly. People will travel to space.",
            "5) Здоровье и жизнь: People will live longer.",
            "6) Личное мнение: I'll definitely use a flying car!",
          ],
          true,
        ),
        note(
          "В прогнозе используй will / won't + начальная форма, а также слова probably, definitely, maybe, I think, I don't think. Так текст звучит естественнее: Maybe people will live on the Moon. I don't think robots will replace teachers.",
        ),
        quiz(
          [
            q(
              "Выберите лучшее вступление для прогноза «Жизнь через 20 лет».",
              ["I think life will change a lot in 20 years.", "I think life changes a lot in 20 years.", "I think life will changes a lot in 20 years.", "I think life changed a lot in 20 years."],
              0,
              "Прогноз — о будущем: will change. После will — начальная форма.",
            ),
            q(
              "В каком предложении прогноз построен правильно?",
              ["Schools will be online.", "Schools will are online.", "Schools will online.", "Schools will been online."],
              0,
              "После will — начальная форма be: Schools will be online.",
            ),
            q(
              "Какое предложение показывает, что ты не очень уверен(а) в прогнозе?",
              ["People will definitely live longer.", "People will probably live longer.", "People won't live longer.", "People lived longer."],
              1,
              "Probably — «наверное, вероятно» — показывает, что это только предположение.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши прогноз «Жизнь через 20 лет»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений по плану из урока. Используй will / won't, I think, I don't think, probably или definitely и хотя бы два слова из темы: robots, space, flying car, online school.",
          {
            answer:
              "Образец: I think life will change a lot in 20 years. People will probably work from home. I think schools will be online, and students will study on tablets. Robots will help us at home, and people will travel to space more often. I don't think cars will fly very soon. But I'll definitely try a flying car one day!",
          },
        ),
        task(
          "speak-1",
          "Расскажи свой прогноз",
          "speak",
          "~3 мин",
          "Прочитай прогноз вслух 2 раза, затем расскажи его по памяти, не подглядывая в текст. Повтори образцы за диктором.",
          {
            audio: ["I think people will live longer.", "Schools will be online.", "Robots will help us at home.", "People will travel to space.", "I'll definitely use a flying car!"],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи прогноз вслух без подсказок. Через 3 дня добавь к нему два новых предсказания с probably и won't.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
