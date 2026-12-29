// Урок B1.2 · Тема «Степень уверенности: may, might, probably» (predictions-probability).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PREDICTIONS_PROBABILITY_LESSON: CourseLesson = {
  slug: "predictions-probability",
  title: "Степень уверенности: may, might, probably",
  subtitle:
    "Делаем прогнозы и говорим о вероятности: will и won't, may, might и could, наречия вероятности и их место в предложении, be likely to и фразы для разной степени уверенности.",
  sections: [
    {
      itemId: "b1b-predictions-probability-01",
      title: "Will и won't для предсказаний и уверенности",
      summary: "Учимся делать предсказания с will и won't и выражать уверенность или её отсутствие.",
      blocks: [
        p(
          "Когда мы предсказываем будущее, опираясь на своё мнение, опыт или ощущение, используем will для утверждения и won't (= will not) для отрицания. Схема простая: подлежащее + will / won't + глагол в начальной форме. После will никогда не ставим to и не добавляем окончание -s: People will live longer. (не will to live, не will lives).",
        ),
        table(
          ["Ситуация", "Схема", "Пример"],
          [
            { cells: ["Уверенный прогноз", "will + глагол", "In the future, cars will fly."], audio: ["In the future, cars will fly."] },
            { cells: ["Отрицательный прогноз", "won't + глагол", "I think our team won't win today."], audio: ["I think our team won't win today."] },
            { cells: ["Мнение + прогноз", "I think + will", "I think our team will win."], audio: ["I think our team will win."] },
            { cells: ["Отрицание мнения", "I don't think + will", "I don't think he will come."], audio: ["I don't think he will come."] },
            { cells: ["Вопрос о будущем", "Will + подлежащее + глагол?", "Will people live on Mars one day?"], audio: ["Will people live on Mars one day?"] },
            { cells: ["Краткий ответ", "Yes, … will. / No, … won't.", "— Will it rain? — Yes, it will."], audio: ["Will it rain? Yes, it will."] },
          ],
        ),
        note(
          "Важная особенность: после I think, I believe, I'm sure в отрицательном прогнозе will остаётся утвердительным, а отрицание переносится в главную часть: I don't think he will come. (естественнее, чем I think he won't come). Сокращения: I'll, she'll, they'll — для утверждения; won't — для отрицания. Вопрос строится без do: Will you help me? (не Do you will help me?).",
        ),
        list([
          "In the future, people will live longer. — В будущем люди будут жить дольше.",
          "Robots will do the housework for us. — Роботы будут делать домашнюю работу за нас.",
          "I think our team will win the match. — Я думаю, наша команда выиграет матч.",
          "I don't think it will rain tomorrow. — Я не думаю, что завтра пойдёт дождь.",
          "I'm sure she won't be late again. — Я уверен, она больше не опоздает.",
        ]),
        quiz(
          [
            q("In the future, people ___ longer because of modern medicine.", ["will to live", "will live", "will lives", "live will"], 1, "После will глагол ставится в начальной форме: will live."),
            q("Выбери грамматически правильный перевод фразы «Я не думаю, что он придёт».", ["I don't think he comes.", "I think not he will come.", "I don't think he will come.", "I don't think he won't come."], 2, "Отрицание переносим в главную часть, а после will — утвердительная форма: I don't think he will come."),
            q("The weather is terrible. We ___ have a picnic today.", ["aren't", "will", "don't", "won't"], 3, "Плохая погода — отрицательный прогноз: We won't have a picnic today."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три прогноза о школе и жизни",
          "write",
          "~3 мин",
          "Напиши 3 предложения-предсказания о будущем: одно с will, одно с won't и одно с I don't think… will. Используй темы «школа», «транспорт», «технологии».",
          { answer: "Образец: In the future, schools will use more computers. I think our school won't give so much homework. I don't think we will go to school on Saturdays." },
        ),
        task(
          "speak-1",
          "Предскажи будущее вслух",
          "speak",
          "~2 мин",
          "Послушай образец и повтори три прогноза вслух, затем придумай свои два: одно с I think… will, одно с I'm sure… won't.",
          { audio: ["In the future, cars will fly.", "I think our team will win.", "I don't think it will rain tomorrow.", "I'm sure she won't be late again."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в прогнозах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Найди и исправь её:\n1. People will to live longer.\n2. It will rains tomorrow.\n3. I don't think he will comes.\n4. She won't to tell anyone.",
          { answer: "1. People will live longer.\n2. It will rain tomorrow.\n3. I don't think he will come.\n4. She won't tell anyone." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-02",
      title: "May, might и could: вероятность в настоящем и будущем",
      summary: "Используем may, might и could, чтобы сказать, что что-то возможно сейчас или в будущем.",
      blocks: [
        p(
          "Если мы не уверены в том, что происходит или произойдёт, мы используем модальные глаголы may, might и could. Они показывают вероятность — «может быть, возможно». После них глагол всегда стоит в начальной форме, без to и без окончания -s: She may come later. It might rain tomorrow. This could be a good idea.",
        ),
        table(
          ["Предложение", "Перевод", "Оттенок значения"],
          [
            { cells: ["It might rain tomorrow.", "Завтра, возможно, пойдёт дождь.", "будущее, неуверенность"], audio: ["It might rain tomorrow."] },
            { cells: ["She may come later.", "Она, может быть, придёт позже.", "будущее, нейтрально"], audio: ["She may come later."] },
            { cells: ["This could be a good idea.", "Это, возможно, хорошая идея.", "возможность в принципе"], audio: ["This could be a good idea."] },
            { cells: ["He may be at home now.", "Он, может быть, сейчас дома.", "настоящее время"], audio: ["He may be at home now."] },
            { cells: ["They might not know about it.", "Они могут об этом не знать.", "отрицание: might not"], audio: ["They might not know about it."] },
            { cells: ["Could it be true?", "Может ли это быть правдой?", "вопрос о вероятности"], audio: ["Could it be true?"] },
          ],
        ),
        note(
          "После may, might и could глагол be тоже стоит в начальной форме: He might be at home. (не He mights be, не He might is). Отрицание строим с помощью not после модального глагола: may not / might not. Для предположения о прошлом позже ты выучишь might have + V3, а пока говорим только о настоящем и будущем.",
        ),
        list([
          "It might snow at the weekend. — На выходных, возможно, пойдёт снег.",
          "She may come later. — Она, может быть, придёт позже.",
          "This could be a good idea. — Это, возможно, хорошая идея.",
          "He might not like coffee. — Может быть, он не любит кофе.",
          "We could go to the park after school. — Мы могли бы сходить в парк после школы.",
        ]),
        quiz(
          [
            q("Take an umbrella. It ___ rain this afternoon.", ["mights", "might", "might to", "is might"], 1, "might + глагол в начальной форме, без to и без -s: It might rain."),
            q("— Where is Anna? — She ___ be in the library; she often studies there.", ["may to", "mays", "may", "does may"], 2, "После may глагол be ставится без to: She may be in the library."),
            q("Какое предложение правильно говорит о возможном будущем?", ["This coulds be a good idea.", "This could to be a good idea.", "This could is a good idea.", "This could be a good idea."], 3, "could + be (начальная форма, без to и без -s): This could be a good idea."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени might на may и could",
          "write",
          "~3 мин",
          "Перепиши предложения, заменяя модальный глагол: 1) It might rain. (may) 2) He might be at school. (could) 3) They might not come. (may not) 4) She might know the answer. (could)",
          { answer: "1. It may rain.\n2. He could be at school.\n3. They may not come.\n4. She could know the answer." },
        ),
        task(
          "speak-1",
          "Возможные планы на завтра",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о том, что может произойти завтра: погода, друзья, школа, выходные. Используй might, may и could.",
          { audio: ["It might rain tomorrow.", "My friend may come later.", "We could go to the cinema.", "I might not have time to finish my homework."] },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждом предложении одно слово лишнее. Убери его:\n1. She might to be at home now.\n2. He mays come later.\n3. This could is be true.\n4. They might not to know.",
          { answer: "1. She might be at home now.\n2. He may come later.\n3. This could be true.\n4. They might not know." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-03",
      title: "May, might и could: разница и типичные ошибки",
      summary: "Разбираемся, чем may, might и could отличаются друг от друга, и запоминаем, что после них не ставится to.",
      blocks: [
        p(
          "Все три глагола переводятся как «может быть, возможно», но есть нюансы. May звучит чуть более официально и нейтрально. Might выражает чуть меньше уверенности: говорящий считает, что шансов маловато. Could подчёркивает, что ситуация возможна в принципе или является одним из вариантов. На экзамене и в обычной речи взаимозаменяемость высокая, но важно помнить: после всех трёх — глагол без to и без -s.",
        ),
        table(
          ["Модальный глагол", "Степень уверенности", "Пример", "Перевод"],
          [
            ["may", "возможно (нейтрально, чуть формально)", "She may be at home.", "Она, может быть, дома."],
            ["might", "возможно, но менее уверенно", "He might be at home.", "Он, может быть, дома (но вряд ли)."],
            ["could", "возможно в принципе / один из вариантов", "This could be the answer.", "Это, возможно, и есть ответ."],
            ["will", "уверенность (для сравнения)", "He will be at home.", "Он будет дома."],
            ["won't", "уверенное отрицание (для сравнения)", "He won't be at home.", "Его не будет дома."],
          ],
        ),
        note(
          "Типичные ошибки: He mights be at home. → He might be at home. He might to be at home. → He might be at home. He might is at home. → He might be at home. Не путай may (глагол) и maybe (наречие «может быть»): Maybe he is at home. = He may be at home. May I…? — это не вероятность, а вежливая просьба разрешения: May I open the window?",
        ),
        list([
          "He might be at home. (не mights / might to be)",
          "She may not like the idea. — Возможно, ей не понравится эта идея.",
          "This could be the last train. — Возможно, это последний поезд.",
          "Maybe they are lost. = They might be lost. — Может быть, они заблудились.",
          "May I ask you a question? — Можно мне задать вам вопрос? (просьба, а не вероятность)",
        ]),
        quiz(
          [
            q("Выбери правильное предложение о том, что Анна, возможно, сейчас дома.", ["She might at home now.", "She mights be at home now.", "She might be at home now.", "She might is at home now."], 2, "might + be, без -s и без второго глагола: She might be at home now."),
            q("___ I ask you a question? — вежливо спрашиваем разрешения.", ["May to", "Might to", "Do may", "May"], 3, "Для вежливой просьбы разрешения используем May I…? без to."),
            q("Maybe he is busy. — выбери предложение с тем же значением.", ["He may to be busy.", "He may be busy.", "He may is busy.", "He mays be busy."], 1, "Maybe + предложение = may + глагол: He may be busy."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Переведи с may, might и could",
          "write",
          "~3 мин",
          "Переведи на английский, используя подсказанный модальный глагол:\n1. Возможно, она дома. (may)\n2. Может быть, они не знают. (might not)\n3. Это, возможно, лучший вариант. (could)\n4. Можно мне войти? (May I…?)",
          { answer: "1. She may be at home.\n2. They might not know.\n3. This could be the best option.\n4. May I come in?" },
        ),
        task(
          "speak-1",
          "Степень уверенности",
          "speak",
          "~2 мин",
          "Послушай пары предложений и повтори их. Затем скажи вслух, какое из них звучит увереннее: с will или с might?",
          { audio: ["He will be at home.", "He might be at home.", "This is the answer.", "This could be the answer.", "She may come later.", "She will come later."] },
        ),
        task(
          "check-1",
          "Найди ошибки с модальными глаголами",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He mights be tired.\n2. She may to come later.\n3. This could is be true.\n4. Maybe he is busy. — Yes, he mays be busy.",
          { answer: "1. He might be tired.\n2. She may come later.\n3. This could be true.\n4. Maybe he is busy. — Yes, he may be busy." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-04",
      title: "Наречия вероятности: probably, definitely, certainly, perhaps, maybe",
      summary: "Выстраиваем наречия вероятности по степени уверенности и учимся использовать их в речи.",
      blocks: [
        p(
          "Наречия вероятности помогают показать, насколько мы уверены в том, что говорим. Definitely и certainly — почти 100% уверенности («точно, несомненно»). Probably — «вероятно, скорее всего» (примерно 80–90%). Perhaps и maybe — «возможно, может быть» (около 50%). Возможно и менее уверенное possibly, но на уровне B1 достаточно этих пяти.",
        ),
        table(
          ["Наречие", "Уверенность", "Пример", "Перевод"],
          [
            { cells: ["definitely", "100%", "She will definitely pass the exam.", "Она точно сдаст экзамен."], audio: ["definitely", "She will definitely pass the exam."] },
            { cells: ["certainly", "100% (чуть формальнее)", "He will certainly help you.", "Он несомненно поможет тебе."], audio: ["certainly", "He will certainly help you."] },
            { cells: ["probably", "80–90%", "It will probably rain tomorrow.", "Завтра, скорее всего, пойдёт дождь."], audio: ["probably", "It will probably rain tomorrow."] },
            { cells: ["perhaps", "50%, часто в начале", "Perhaps he forgot about the meeting.", "Возможно, он забыл о встрече."], audio: ["perhaps", "Perhaps he forgot about the meeting."] },
            { cells: ["maybe", "50%, разговорное", "Maybe she is at home.", "Может быть, она дома."], audio: ["maybe", "Maybe she is at home."] },
          ],
        ),
        note(
          "Различай maybe (одно слово, наречие «может быть») и may be (два слова: модальный глагол may + глагол be): Maybe he is busy. = He may be busy. Не путай definitely (точно) и definite (определённый): He is definitely right. — Он точно прав. Also: definitely и certainly можно ставить в конце предложения для краткого ответа: — Will you come? — Definitely! / Certainly!",
        ),
        list([
          "She will definitely pass the exam. — Она точно сдаст экзамен.",
          "He probably knows the answer. — Он, наверное, знает ответ.",
          "Perhaps he forgot about our meeting. — Возможно, он забыл о нашей встрече.",
          "Maybe I'll go to bed early tonight. — Может быть, я лягу спать пораньше.",
          "She has studied hard, so she will almost certainly pass the exam. — Она усердно занималась, поэтому почти наверняка сдаст экзамен.",
          "— Are you coming? — Certainly! — Ты идёшь? — Конечно!",
        ]),
        quiz(
          [
            q("She is a very strong student. She will ___ pass the exam.", ["perhaps", "definitely", "maybe", "possibly"], 1, "100% уверенность — definitely: She will definitely pass the exam."),
            q("___ it will rain tomorrow, I'm not sure.", ["Perhaps", "Definitely", "Certainly", "Surely"], 0, "Неуверенность («я не уверен») — perhaps: Возможно, завтра пойдёт дождь."),
            q("Look at those black clouds! It will ___ rain.", ["perhaps", "maybe", "probably", "possibly"], 2, "Тёмные тучи — высокая степень уверенности, а после will ставим probably: It will probably rain."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расставь наречия по уверенности",
          "write",
          "~2 мин",
          "Расположи наречия от самой высокой уверенности к самой низкой: maybe, definitely, probably, perhaps, certainly. Затем придумай по одному предложению с definitely и perhaps.",
          { answer: "definitely / certainly (100%) → probably (80–90%) → perhaps / maybe (50%).\nОбразец: I will definitely come to your party. Perhaps she will call later." },
        ),
        task(
          "speak-1",
          "Насколько ты уверен?",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о своей неделе: что ты точно сделаешь, что скорее всего сделаешь и что, возможно, не сделаешь. Используй definitely, probably, perhaps или maybe.",
          { audio: ["I will definitely finish my homework tonight.", "It will probably rain at the weekend.", "Perhaps I'll go to the cinema on Sunday.", "Maybe I'll stay at home."] },
        ),
        task(
          "check-1",
          "Maybe или may be?",
          "check",
          "~2 мин",
          "Вставь maybe (одно слово) или may be (два слова):\n1. ___ he is at home now.\n2. He ___ at home now.\n3. ___ she will come later.\n4. She ___ busy today.",
          { answer: "1. Maybe he is at home now.\n2. He may be at home now.\n3. Maybe she will come later.\n4. She may be busy today." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-05",
      title: "Место наречий вероятности в предложении",
      summary: "Запоминаем, куда ставить probably, definitely и certainly: перед смысловым глаголом, после be и после will.",
      blocks: [
        p(
          "В английском предложении у наречий вероятности есть своё место. Главное правило: наречие стоит перед смысловым глаголом (He probably knows), но после глагола be (He is definitely right) и после вспомогательного или модального глагола — will, have, can (He will probably come. She has certainly passed). Perhaps и maybe чаще всего стоят в начале предложения.",
        ),
        table(
          ["Что в предложении", "Куда ставим наречие", "Пример"],
          [
            { cells: ["Смысловой глагол", "перед глаголом", "He probably knows the answer."], audio: ["He probably knows the answer."] },
            { cells: ["Глагол be (am / is / are)", "после be", "He is definitely right."], audio: ["He is definitely right."] },
            { cells: ["will + глагол", "после will", "He will probably come later."], audio: ["He will probably come later."] },
            { cells: ["have + V3", "после have", "She has certainly passed the test."], audio: ["She has certainly passed the test."] },
            { cells: ["Отрицание с don't / doesn't", "перед don't / doesn't", "He probably doesn't know."], audio: ["He probably doesn't know."] },
            { cells: ["Perhaps / Maybe", "в начале предложения", "Perhaps he forgot. Maybe she is busy."], audio: ["Perhaps he forgot.", "Maybe she is busy."] },
          ],
        ),
        note(
          "Частые ошибки: He knows probably. → He probably knows. He is probably right. (правильно), но He probably is right. — звучит неуклюже, лучше после be. В отрицании с won't наречие ставим после won't: He definitely won't come. (Он точно не придёт.) Запомни ритм фразы: will + definitely / probably / certainly + глагол.",
        ),
        list([
          "He probably knows. — Он, наверное, знает.",
          "He is definitely right. — Он определённо прав.",
          "He will probably come. — Он, скорее всего, придёт.",
          "She has certainly passed the exam. — Она несомненно сдала экзамен.",
          "He definitely won't agree. — Он точно не согласится.",
          "Perhaps he forgot. — Возможно, он забыл.",
        ]),
        quiz(
          [
            q("He is ___ right — he always checks his facts.", ["definite", "definitely", "definitely not", "certainly not"], 1, "После be ставим наречие definitely: He is definitely right."),
            q("Выбери предложение, где наречие probably стоит на правильном месте.", ["He will come probably to the party.", "He probably will comes to the party.", "He will probably come to the party.", "He probably come to the party."], 2, "После will и перед смысловым глаголом: He will probably come to the party."),
            q("Выбери грамматически правильное предложение с наречием certainly.", ["She will pass certainly the exam.", "She certainly will passes the exam.", "She is pass the exam certainly.", "She will certainly pass the exam."], 3, "will + certainly + глагол в начальной форме: She will certainly pass the exam."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь наречие на место",
          "write",
          "~3 мин",
          "Вставь наречие из скобок в правильное место и запиши предложение:\n1. He knows the answer. (probably)\n2. She is tired after the trip. (definitely)\n3. They will arrive at six. (probably)\n4. I have finished my homework. (certainly)\n5. He doesn't want to go. (probably)",
          { answer: "1. He probably knows the answer.\n2. She is definitely tired after the trip.\n3. They will probably arrive at six.\n4. I have certainly finished my homework.\n5. He probably doesn't want to go." },
        ),
        task(
          "speak-1",
          "Расскажи о своём дне с наречиями",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о себе: что ты наверняка сделаешь сегодня, где ты точно будешь и чего, скорее всего, не сделаешь.",
          { audio: ["I will definitely do my homework.", "I am certainly hungry now.", "I probably won't watch TV tonight.", "He probably doesn't know about the test."] },
        ),
        task(
          "check-1",
          "Исправь порядок слов",
          "check",
          "~2 мин",
          "Наречие стоит не на месте. Исправь предложения:\n1. He knows probably the answer.\n2. She is tired definitely.\n3. They will arrive probably late.\n4. He doesn't probably want to go.",
          { answer: "1. He probably knows the answer.\n2. She is definitely tired.\n3. They will probably arrive late.\n4. He probably doesn't want to go." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-06",
      title: "Be likely to и be unlikely to",
      summary: "Говорим о вероятности с конструкциями be likely to и be unlikely to и сравниваем их с probably.",
      blocks: [
        p(
          "Конструкция be likely to + инфинитив означает «вероятно, скорее всего (что-то произойдёт)», а be unlikely to + инфинитив — «вряд ли, маловероятно». Глагол be меняется по лицам и временам: I am likely to…, He is likely to…, They are likely to…, It was likely to…. В отрицании и вопросах используем be: He isn't likely to agree. Is she likely to come?",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["be likely to + глагол", "It is likely to snow tonight.", "Сегодня вечером, вероятно, пойдёт снег."], audio: ["It is likely to snow tonight."] },
            { cells: ["be unlikely to + глагол", "He is unlikely to agree.", "Он вряд ли согласится."], audio: ["He is unlikely to agree."] },
            { cells: ["It is likely that + предложение", "It is likely that they will come.", "Вероятно, они придут."], audio: ["It is likely that they will come."] },
            { cells: ["It is unlikely that + предложение", "It is unlikely that she will call.", "Маловероятно, что она позвонит."], audio: ["It is unlikely that she will call."] },
            { cells: ["be likely to = will probably", "It is likely to rain. = It will probably rain.", "Скорее всего, пойдёт дождь."], audio: ["It is likely to rain.", "It will probably rain."] },
          ],
        ),
        note(
          "Сравни: It is likely to snow. = It will probably snow. = It is likely that it will snow. После be likely to всегда стоит инфинитив с to: He is likely to win. (не He is likely win / He is likely winning). Не путай likely (прилагательное «вероятный») и probably (наречие): He will probably come. = He is likely to come.",
        ),
        list([
          "It is likely to snow tonight. — Сегодня вечером, вероятно, пойдёт снег.",
          "She is likely to win the prize. — Она, скорее всего, выиграет приз.",
          "We are unlikely to finish on time. — Мы вряд ли закончим вовремя.",
          "He is unlikely to agree to our plan. — Он вряд ли согласится на наш план.",
          "Is it likely to rain tomorrow? — Вероятно ли, что завтра пойдёт дождь?",
        ]),
        quiz(
          [
            q("It's very cold outside. It ___ snow tonight.", ["is likely", "is likely to", "likely to", "is likely that"], 1, "be likely to + инфинитив: It is likely to snow tonight."),
            q("He doesn't like parties, so he ___ come.", ["is unlikely", "unlikely to", "is unlikely to", "is unlikely that"], 2, "Отрицательная вероятность: be unlikely to + инфинитив — he is unlikely to come."),
            q("Какое предложение с be likely to построено правильно?", ["It is likely that prices rise will.", "It is likely to prices will rise.", "It is likely that prices will rise.", "Prices are likely rise."], 2, "После It is likely that идёт целое предложение с will: It is likely that prices will rise; или Prices are likely to rise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с be likely to / be unlikely to",
          "write",
          "~3 мин",
          "Замени предложения с probably на конструкции с likely:\n1. It will probably rain. → It is likely to rain.\n2. He will probably agree. → He is likely…\n3. They probably won't come. → They are unlikely…\n4. She will probably pass the test. → She is likely…",
          { answer: "1. It is likely to rain.\n2. He is likely to agree.\n3. They are unlikely to come.\n4. She is likely to pass the test." },
        ),
        task(
          "speak-1",
          "Вероятно или вряд ли?",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 своих прогноза с be likely to и be unlikely to: о погоде, учёбе, друзьях и своих планах.",
          { audio: ["It is likely to rain tomorrow.", "He is unlikely to agree with us.", "I am likely to finish school next year.", "We are unlikely to go abroad this summer."] },
        ),
        task(
          "listen-1",
          "Послушай и определи степень вероятности",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи по-русски, что произойдёт скорее всего, а что — вряд ли.",
          { audio: ["It is likely to snow tonight.", "He is unlikely to come to the party.", "They are likely to win the match.", "She is unlikely to be late."], answer: "1. Скорее всего, пойдёт снег.\n2. Он вряд ли придёт на вечеринку.\n3. Они, скорее всего, выиграют матч.\n4. Она вряд ли опоздает." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-07",
      title: "Погода и события с разной степенью уверенности",
      summary: "Учимся описывать прогноз погоды и события, выбирая подходящую степень уверенности: от will до might и unlikely.",
      blocks: [
        p(
          "В прогнозе погоды и в разговоре о событиях мы почти никогда не говорим только «будет» или «не будет» — мы показываем степень уверенности. Для этого соединяем изученные средства: will / won't, will probably / definitely, may / might / could, be likely to / be unlikely to, perhaps / maybe и выражения there might be…, there is a chance of….",
        ),
        table(
          ["Уверенность", "Конструкция", "Пример"],
          [
            { cells: ["100%", "will / won't", "It will be sunny tomorrow."], audio: ["It will be sunny tomorrow."] },
            { cells: ["80–90%", "will probably / definitely", "It will probably be sunny tomorrow."], audio: ["It will probably be sunny tomorrow."] },
            { cells: ["~50%", "might / may / could", "There might be a storm in the mountains."], audio: ["There might be a storm in the mountains."] },
            { cells: ["небольшая вероятность", "be unlikely to", "It is unlikely to rain at the weekend."], audio: ["It is unlikely to rain at the weekend."] },
            { cells: ["один из вариантов", "could", "It could be windy later."], audio: ["It could be windy later."] },
            { cells: ["мнение", "Perhaps / Maybe / I doubt", "Perhaps it will snow. I doubt it will snow."], audio: ["Perhaps it will snow.", "I doubt it will snow."] },
          ],
        ),
        note(
          "Полезные погодные фразы: it will be sunny / cloudy / windy / foggy; it might rain / snow; there might be a storm / fog; temperatures will rise / drop; the weather forecast says…. Обрати внимание: после there might be существительное стоит с артиклем a/an или во множественном числе: There might be a storm. There might be problems on the roads.",
        ),
        list([
          "It will probably be sunny tomorrow. — Завтра, скорее всего, будет солнечно.",
          "There might be a storm in the mountains. — В горах, возможно, будет гроза.",
          "It is unlikely to rain at the weekend. — На выходных вряд ли пойдёт дождь.",
          "There could be fog in the morning. — Утром, возможно, будет туман.",
          "There is a chance that it will snow at the weekend. — Есть вероятность, что на выходных пойдёт снег.",
          "I doubt it will snow tonight. — Сомневаюсь, что сегодня вечером пойдёт снег.",
        ]),
        quiz(
          [
            q("The forecast says it ___ sunny tomorrow.", ["probably will is", "will probably be", "will be probably", "probably be will"], 1, "will + probably + be: It will probably be sunny tomorrow."),
            q("Look at the dark clouds! There ___ a storm.", ["might", "mights be", "might be", "might to be"], 2, "После there — might be + существительное: There might be a storm."),
            q("It's very warm and the sky is clear. It ___ rain today.", ["is likely to", "will definitely", "might to", "is unlikely to"], 3, "Ясно и тепло — дождь маловероятен: It is unlikely to rain today."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Прогноз погоды для своего города",
          "write",
          "~3 мин",
          "Напиши прогноз погоды на завтра (4–5 предложений). Используй will probably, might, be unlikely to и there might be.",
          { answer: "Образец: Tomorrow it will probably be cloudy in the morning. There might be some rain in the afternoon. It is unlikely to be cold, about 15 degrees. In the evening it could be windy." },
        ),
        task(
          "listen-1",
          "Послушай прогноз и скажи: точно или возможно?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай четыре фразы о погоде. Для каждой скажи, насколько уверенно говорит диктор: точно, скорее всего, возможно или вряд ли.",
          { audio: ["It will be sunny tomorrow.", "It will probably rain in the evening.", "There might be a storm in the mountains.", "It is unlikely to snow this week."], answer: "1. Точно (will be).\n2. Скорее всего (will probably).\n3. Возможно (might be).\n4. Вряд ли (is unlikely to)." },
        ),
        task(
          "speak-1",
          "Прогноз на выходные",
          "speak",
          "~2 мин",
          "Послушай образец и расскажи вслух прогноз погоды на выходные для своего города. Используй не менее трёх разных конструкций из таблицы.",
          { audio: ["At the weekend it will probably be sunny.", "There might be a little rain on Saturday.", "It is unlikely to be cold.", "The weather forecast says temperatures will rise."] },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-08",
      title: "Делаю прогнозы о будущем (6–7 предложений)",
      summary: "Учимся строить связный устный прогноз о будущем из 6–7 предложений с разной степенью уверенности.",
      blocks: [
        p(
          "Связный прогноз о будущем — это не просто набор фраз с will. В нём есть структура: сначала мы называем тему (туризм, образование, семья, технологии), затем даём уверенные предсказания с will, добавляем менее уверенные с might / may / could и фразы вероятности (probably, be likely to, perhaps), а в конце — пример или вывод. Объём — 6–7 предложений.",
        ),
        list(
          [
            "1) Тема прогноза: I want to talk about the future of schools. / In my opinion, our city will change a lot.",
            "2) Уверенные предсказания: I think schools will change a lot. Students will use tablets instead of books.",
            "3) Менее уверенные: Students might study at home more often. There could be no homework at all.",
            "4) Вероятность: It is likely that teachers will use more technology. They will probably work with small groups.",
            "5) Пример или причина: For example, AI will help teachers check tests. / because technology is getting cheaper.",
            "6) Вывод: In the long run, school will be different, but it won't disappear.",
          ],
          true,
        ),
        table(
          ["Цель", "Полезные фразы", "Пример"],
          [
            { cells: ["Начать прогноз", "I think… / In my opinion… / I'm going to talk about…", "I think schools will change a lot."], audio: ["I think schools will change a lot."] },
            { cells: ["Уверенный прогноз", "will / won't / definitely / certainly", "Robots will certainly do most of the housework."], audio: ["Robots will certainly do most of the housework."] },
            { cells: ["Неуверенный прогноз", "might / may / could / perhaps", "Students might study at home more often."], audio: ["Students might study at home more often."] },
            { cells: ["Вероятность", "probably / be likely to", "People will probably live longer."], audio: ["People will probably live longer."] },
            { cells: ["Сомнение", "I doubt / It is unlikely that…", "I doubt people will stop using cars."], audio: ["I doubt people will stop using cars."] },
            { cells: ["Вывод", "In the long run… / To sum up…", "In the long run, life will be easier."], audio: ["In the long run, life will be easier."] },
          ],
        ),
        note(
          "Нельзя соединять два модальных глагола подряд: Students might will study… → Students might study… / Students will probably study…. Наречие probably ставим после will, а не перед ним: They will probably travel. После be likely to — инфинитив с to: Cities are likely to get bigger. Следи за этим в своём рассказе.",
        ),
        quiz(
          [
            q("I'm sure people ___ live longer in the future.", ["might to", "may will", "will", "are likely"], 2, "Уверенный прогноз — will + глагол: people will live longer."),
            q("Which sentence is grammatically correct for a prediction about schools?", ["Students might to study at home more often.", "Students might study at home more often.", "Students might will study at home more often.", "Students mights study at home more often."], 1, "После might — глагол без to, без -s и без второго модального: Students might study…"),
            q("I'm not sure, but robots ___ do most of the housework.", ["will definitely", "must", "certainly will", "could"], 3, "Неуверенность («я не уверен») передаёт could: robots could do…. will definitely и certainly will звучат слишком уверенно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Прогноз о будущем школы",
          "write",
          "~4 мин",
          "Напиши 6–7 предложений о том, какой будет школа через 20 лет. Используй will, might, will probably, be likely to и одну фразу для вывода (In the long run… / To sum up…).",
          { answer: "Образец: I think schools will change a lot. Students will not carry heavy bags of books. They will probably use tablets and computers for every lesson. Students might study at home more often. Teachers could be robots or AI assistants. It is likely that there will be fewer tests. In the long run, school will be more personal and more interesting." },
        ),
        task(
          "speak-1",
          "Расскажи прогноз вслух",
          "speak",
          "~3 мин",
          "Послушай образец и запиши свой прогноз о будущем (6–7 предложений) на диктофон, а затем перескажи его вслух без подглядывания. Используй разные степени уверенности.",
          { audio: ["I think schools will change a lot.", "Students will use tablets instead of books.", "Students might study at home more often.", "It is likely that teachers will use more technology.", "In the long run, school will be different, but it won't disappear."] },
        ),
        task(
          "check-1",
          "Найди ошибки в прогнозе ученика",
          "check",
          "~2 мин",
          "Вот прогноз ученика. В каждом предложении есть ошибка. Исправь:\n1. Students will to use tablets.\n2. Teachers might will work less.\n3. Schools are likely change a lot.\n4. Robots will probable do the housework.",
          { answer: "1. Students will use tablets.\n2. Teachers might work less.\n3. Schools are likely to change a lot.\n4. Robots will probably do the housework." },
        ),
      ],
    },
    {
      itemId: "b1b-predictions-probability-09",
      title: "Пишу короткий прогноз «Каким будет мир через 20 лет»",
      summary: "Собираем всё вместе: пишем короткий письменный прогноз о мире через 20 лет (5–6 предложений).",
      blocks: [
        p(
          "Письменный прогноз о будущем строится по плану: вступление (общая мысль о будущем), 2–3 прогноза с разной степенью уверенности, пример или объяснение и короткий вывод. Объём — 5–6 предложений. Важно не только правильно использовать will, might, probably и be likely to, но и связать предложения словами-связками: also, but, however, because, for example, in the long run.",
        ),
        list(
          [
            "1) Вступление: In twenty years, the world will probably be very different.",
            "2) Уверенный прогноз: People will definitely use more robots at home and at work.",
            "3) Средняя уверенность: Many people might work from home. / Flying cars could become normal.",
            "4) Вероятность: It is likely that energy will be cheaper and cleaner.",
            "5) Пример или причина: For example, robots might do most of the housework, because they will be smarter.",
            "6) Вывод: In the long run, life will be easier, but some things will never change.",
          ],
          true,
        ),
        table(
          ["Средство", "Как использовать", "Пример"],
          [
            { cells: ["will / won't", "уверенный прогноз", "People will live longer."], audio: ["People will live longer."] },
            { cells: ["might / could", "менее уверенный прогноз", "Robots might do most of the housework."], audio: ["Robots might do most of the housework."] },
            { cells: ["probably / definitely", "после will, перед глаголом", "People will probably travel to space."], audio: ["People will probably travel to space."] },
            { cells: ["be likely to", "вероятность с to + глагол", "Electric cars are likely to become cheaper."], audio: ["Electric cars are likely to become cheaper."] },
            { cells: ["in twenty years / by 2050", "через 20 лет / к 2050 году", "By 2050, many cities will use only green energy."], audio: ["By 2050, many cities will use only green energy."] },
            { cells: ["however / because / for example", "связки текста", "However, some things will never change."], audio: ["However, some things will never change."] },
          ],
        ),
        note(
          "Помни о разнице: in twenty years — «через 20 лет» (спустя этот срок), by 2050 — «к 2050 году» (не позднее этого момента). Сравни: In twenty years, people will live longer. — By 2050, cities will be greener. И не забывай: после be likely to — инфинитив с to, после will — глагол без to, после might — глагол без to и без -s.",
        ),
        quiz(
          [
            q("Choose the best opening sentence for the essay «The world in 20 years».", ["In twenty years ago people travelled to space.", "In twenty years, people will probably travel to space.", "By 2050 people will probably travelled to space.", "Twenty years later people are probably travel to space."], 1, "in twenty years — «через 20 лет»; для прогноза нужно will + probably + глагол: people will probably travel."),
            q("By 2050, robots ___ most of the housework.", ["probably do will", "will do probably", "will probably do", "will probably doing"], 2, "will + probably + глагол в начальной форме: will probably do."),
            q("Выбери правильное предложение с be likely to для текста о будущем.", ["Electric cars are likely become cheaper.", "Electric cars likely to become cheaper.", "Electric cars are likely to becoming cheaper.", "Electric cars are likely to become cheaper."], 3, "be likely to + инфинитив: are likely to become."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши прогноз «Каким будет мир через 20 лет»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о мире через 20 лет по плану из урока. Используй will, might или could, will probably, be likely to и одну связку (however, for example, in the long run).",
          { answer: "Образец: In twenty years, the world will probably be very different. People will definitely use robots at home and at work. Many people might work from home, and flying cars could become normal. It is likely that energy will be cleaner and cheaper. However, not everything will change: people will still need friends and family. In the long run, life will be easier and more comfortable." },
        ),
        task(
          "speak-1",
          "Представь свой прогноз",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух, затем перескажи его по памяти. Постарайся произнести фразы с will probably и might be слитно и естественно.",
          { audio: ["In twenty years, the world will probably be very different.", "People will definitely use more robots.", "Many people might work from home.", "By 2050, many cities will use only green energy."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи прогноз по памяти, не подглядывая в тетрадь. Через 3 дня напиши новый прогноз на ту же тему, но добавь два новых предсказания с might и be likely to.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
