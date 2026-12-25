// Урок A2 · Тема «Опыт и достижения» (experiences).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const EXPERIENCES_LESSON: CourseLesson = {
  slug: "experiences",
  title: "Опыт и достижения",
  subtitle:
    "Учимся говорить о жизненном опыте и результатах: Present Perfect, три формы глаголов, ever и never, just, already, yet, been to и gone to, вопросы и рассказ о достижениях.",
  sections: [
    {
      itemId: "a2-experiences-01",
      title: "Present Perfect: have / has + третья форма глагола",
      summary: "Учимся строить Present Perfect: have или has плюс past participle (третья форма глагола).",
      blocks: [
        p(
          "Present Perfect связывает прошлое с настоящим: действие произошло раньше, но нам важен результат сейчас. Например, I have visited London — «Я бывал в Лондоне» (и сейчас могу рассказать об этом).",
        ),
        table(
          ["Тип предложения", "Кто", "Пример"],
          [
            { cells: ["Утверждение", "I / you / we / they", "I have visited London. We have seen this film."], audio: ["I have visited London.", "We have seen this film."] },
            { cells: ["Утверждение", "he / she / it", "She has finished her homework."], audio: ["She has finished her homework."] },
            { cells: ["Отрицание", "все", "I haven't visited London. She hasn't finished."], audio: ["I haven't visited London.", "She hasn't finished."] },
            { cells: ["Вопрос", "have / has перед подлежащим", "Have you visited London? Has she finished?"], audio: ["Have you visited London?", "Has she finished?"] },
          ],
        ),
        note(
          "После have / has глагол стоит в третьей форме (past participle): visit → visited, finish → finished, see → seen. Сокращения: I've, you've, we've, they've, he's, she's. Помни: she's может значить и she is, и she has.",
        ),
        quiz(
          [
            q(
              "My sister ___ finished her homework.",
              ["have", "has", "is", "was"],
              1,
              "My sister = she → has finished.",
            ),
            q(
              "We ___ seen this film.",
              ["has", "have", "are", "did"],
              1,
              "We → have seen (третья форма глагола see — seen).",
            ),
            q(
              "В каком предложении Present Perfect построен правильно?",
              ["I have visit London.", "I has visited London.", "I have visited London.", "I visited have London."],
              2,
              "I have + третья форма глагола: have visited.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь have или has",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя have или has:\n1. I ___ visited London.\n2. She ___ finished her homework.\n3. We ___ seen this film.\n4. Tom ___ eaten sushi.\n5. They ___ done their homework.",
          { answer: "1. have\n2. has\n3. have\n4. has\n5. have" },
        ),
        task(
          "check-1",
          "Найди ошибки в Present Perfect",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She have visited Paris.\n2. I has finished my homework.\n3. We have visit this museum.\n4. He have seen this film.\n5. They has done the project.",
          { answer: "1. She has visited Paris.\n2. I have finished my homework.\n3. We have visited this museum.\n4. He has seen this film.\n5. They have done the project." },
        ),
        task(
          "speak-1",
          "Скажи, что уже сделано",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения в Present Perfect о себе: что ты уже сделал(а) сегодня или в этом году. Повтори образцы за диктором.",
          { audio: ["I have finished my homework.", "I have visited London.", "She has finished her homework.", "We have seen this film."] },
        ),
      ],
    },
    {
      itemId: "a2-experiences-02",
      title: "Три формы важных глаголов и их past participle",
      summary: "Запоминаем три формы глаголов: be — was/were — been, go — went — been/gone, see — saw — seen и другие.",
      blocks: [
        p(
          "У каждого английского глагола есть три формы: первая (V1) — начальная, вторая (V2) — для Past Simple, третья (V3, past participle) — для Present Perfect. У правильных глаголов вторая и третья формы совпадают: visit — visited — visited.",
        ),
        table(
          ["V1", "V2 (Past Simple)", "V3 (past participle)", "Пример в Present Perfect"],
          [
            { cells: ["be", "was / were", "been", "I have been to London."], audio: ["be, was, were, been", "I have been to London."] },
            { cells: ["go", "went", "been / gone", "She has gone home."], audio: ["go, went, been, gone", "She has gone home."] },
            { cells: ["see", "saw", "seen", "We have seen this film."], audio: ["see, saw, seen", "We have seen this film."] },
            { cells: ["do", "did", "done", "I've done my homework."], audio: ["do, did, done", "I've done my homework."] },
            { cells: ["eat", "ate", "eaten", "Have you eaten sushi?"], audio: ["eat, ate, eaten", "Have you eaten sushi?"] },
            { cells: ["write", "wrote", "written", "He has written a letter."], audio: ["write, wrote, written", "He has written a letter."] },
            { cells: ["take", "took", "taken", "She has taken my pen."], audio: ["take, took, taken", "She has taken my pen."] },
            { cells: ["win", "won", "won", "Our team has won the game."], audio: ["win, won, won", "Our team has won the game."] },
            { cells: ["read", "read /red/", "read /red/", "I've read three books."], audio: ["read, read, read", "I've read three books."] },
          ],
        ),
        note(
          "Учить формы лучше сразу тройками: go — went — gone, see — saw — seen, write — wrote — written. В Present Perfect используем только третью форму: She has written (не She has wrote).",
        ),
        quiz(
          [
            q(
              "Какая третья форма у глагола eat?",
              ["ate", "eaten", "eat", "eating"],
              1,
              "eat — ate — eaten. Для Present Perfect нужна форма eaten.",
            ),
            q(
              "Выберите правильное предложение с третьей формой глагола write.",
              ["She has wrote a letter.", "She has written a letter.", "She has write a letter.", "She have written a letter."],
              1,
              "She → has; write — wrote — written. She has written a letter.",
            ),
            q(
              "В какой строке формы глагола записаны с ошибкой?",
              ["see — saw — seen", "do — did — done", "go — went — gone", "take — took — taked"],
              3,
              "Правильно: take — took — taken.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни таблицу трёх форм",
          "write",
          "~3 мин",
          "Напиши вторую и третью формы глаголов:\n1. be — ___ — ___\n2. go — ___ — ___\n3. see — ___ — ___\n4. do — ___ — ___\n5. eat — ___ — ___\n6. write — ___ — ___\n7. take — ___ — ___\n8. win — ___ — ___",
          { answer: "1. be — was/were — been\n2. go — went — gone (been)\n3. see — saw — seen\n4. do — did — done\n5. eat — ate — eaten\n6. write — wrote — written\n7. take — took — taken\n8. win — won — won" },
        ),
        task(
          "repeat-1",
          "Повтори формы глаголов вслух",
          "repeat",
          "~2 мин за подход",
          "Послушай и повтори тройки глаголов за диктором. Повтори их через 1 день и через 3 дня, закрывая глаза и вспоминая формы по памяти.",
          { audio: ["be — was, were — been", "go — went — gone", "see — saw — seen", "do — did — done", "eat — ate — eaten", "write — wrote — written", "take — took — taken", "win — won — won"], repeat: "3 подхода: сегодня, через 1 день и через 3 дня." },
        ),
        task(
          "check-1",
          "Найди ошибки в третьей форме",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I have ate sushi.\n2. She has wrote a letter.\n3. We have did our homework.\n4. He has took my pen.\n5. They have goed home.",
          { answer: "1. I have eaten sushi.\n2. She has written a letter.\n3. We have done our homework.\n4. He has taken my pen.\n5. They have gone home." },
        ),
      ],
    },
    {
      itemId: "a2-experiences-03",
      title: "Ever и never: спрашиваем и рассказываем об опыте",
      summary: "Спрашиваем о жизненном опыте: Have you ever…? и отвечаем: I've never… / Yes, I have.",
      blocks: [
        p(
          "Чтобы спросить, случалось ли что-то в жизни человека, используем Have you ever…? — «Ты когда-нибудь…?». Слово ever значит «когда-либо» и стоит между have / has и третьей формой глагола.",
        ),
        table(
          ["Тип", "Пример", "Перевод"],
          [
            { cells: ["Вопрос", "Have you ever been to Egypt?", "Ты когда-нибудь бывал в Египте?"], audio: ["Have you ever been to Egypt?"] },
            { cells: ["Вопрос", "Has she ever tried sushi?", "Она когда-нибудь пробовала суши?"], audio: ["Has she ever tried sushi?"] },
            { cells: ["Ответ «да»", "Yes, I have. / Yes, she has.", "Да, бывал. / Да, пробовала."], audio: ["Yes, I have.", "Yes, she has."] },
            { cells: ["Ответ «нет»", "No, I haven't. I've never been there.", "Нет, не бывал. Я никогда там не был."], audio: ["No, I haven't. I've never been there."] },
          ],
        ),
        note(
          "Never значит «никогда» и тоже ставится между have / has и глаголом: I've never tried sushi. После ever и never — третья форма: Have you ever gone…? (не Have you ever went…?).",
        ),
        quiz(
          [
            q(
              "Have you ever ___ to Egypt?",
              ["go", "went", "been", "be"],
              2,
              "После ever — третья форма: been to Egypt.",
            ),
            q(
              "Как сказать «Я никогда не пробовал суши»?",
              ["I've never tried sushi.", "I've never try sushi.", "I've tried never sushi.", "I never have try sushi."],
              0,
              "have + never + третья форма глагола: I've never tried sushi.",
            ),
            q(
              "— Has she ever ridden a horse? — Yes, she ___.",
              ["has", "have", "did", "is"],
              0,
              "She → has. Краткий ответ: Yes, she has.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Поиграй в «Have you ever…?»",
          "speak",
          "~3 мин",
          "Задай 5 вопросов с Have you ever…? другу или родственнику и запиши ответы. Затем расскажи о нём: He / She has never… / has been…",
          {
            audio: ["Have you ever been to Egypt?", "Have you ever tried sushi?", "Have you ever ridden a horse?", "Have you ever seen a real elephant?"],
            answer: "Образец ответа: My friend has been to Egypt. He has tried sushi. He has never ridden a horse.",
          },
        ),
        task(
          "write-1",
          "Напиши 5 фактов о своём опыте",
          "write",
          "~4 мин",
          "Напиши 5 предложений о своём жизненном опыте: 2 с I've been / I've tried, 2 с I've never… и 1 с I've… (что ты уже сделал).",
          {
            answer:
              "Образец: I've been to St Petersburg. I've tried Thai food. I've never ridden a horse. I've never seen the sea. I've already visited five cities.",
          },
        ),
        task(
          "listen-1",
          "Послушай и ответь «да» или «нет»",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай 4 вопроса. Запиши для каждого ответ «да» или «нет» по образцу, затем проверь себя.",
          {
            audio: ["Have you ever been to London?", "Have you ever eaten sushi?", "Have you ever ridden a horse?", "Have you ever seen a rainbow?"],
            answer: "Ответы индивидуальны: Yes, I have. или No, I haven't. I've never…",
          },
        ),
      ],
    },
    {
      itemId: "a2-experiences-04",
      title: "Just, already и yet в утверждениях, вопросах и отрицаниях",
      summary: "Показываем, что действие только что произошло (just), уже случилось (already) или ещё не произошло (yet).",
      blocks: [
        p(
          "Три маленьких слова делают рассказ о результате точнее. Just — «только что», already — «уже», yet — «уже» в вопросе и «ещё» в отрицании.",
        ),
        table(
          ["Слово", "Значение", "Где стоит", "Пример"],
          [
            { cells: ["just", "только что", "между have / has и глаголом", "I've just finished my homework."], audio: ["I've just finished my homework."] },
            { cells: ["already", "уже", "между have / has и глаголом", "She has already packed her bag."], audio: ["She has already packed her bag."] },
            { cells: ["yet", "уже? (вопрос)", "в конце вопроса", "Have you seen the film yet?"], audio: ["Have you seen the film yet?"] },
            { cells: ["yet", "ещё не (отрицание)", "в конце отрицания", "I haven't seen the film yet."], audio: ["I haven't seen the film yet."] },
            { cells: ["not yet", "ещё нет, пока нет", "короткий ответ", "— Have you finished? — Not yet."], audio: ["Have you finished? Not yet."] },
          ],
        ),
        note(
          "В вопросах и отрицаниях «уже» — это yet, а не already: Have you packed your bag yet? I haven't packed it yet. Just и already не ставим в конец предложения: I've just come home (не I've come home just).",
        ),
        quiz(
          [
            q(
              "Как сказать «Она уже собрала сумку»?",
              ["She has already packed her bag.", "She has already pack her bag.", "She already has pack her bag.", "She has packed already her bag."],
              0,
              "have / has + already + третья форма глагола: has already packed.",
            ),
            q(
              "— Have you seen the film ___? — No, not ___.",
              ["already … yet", "yet … yet", "just … yet", "yet … already"],
              1,
              "В вопросе «уже» — yet, в ответе «ещё нет» — not yet.",
            ),
            q(
              "I've ___ come home from school. I'm very tired.",
              ["yet", "already", "just", "never"],
              2,
              "«Я только что пришёл домой» — just: I've just come home.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь just, already или yet",
          "write",
          "~3 мин",
          "Вставь just, already или yet:\n1. I've ___ finished my homework. I finished it a minute ago.\n2. Have you seen this film ___?\n3. She has ___ cooked dinner. Come and eat!\n4. I haven't done my project ___.\n5. — Have you packed your bag? — Not ___.",
          { answer: "1. just\n2. yet\n3. already\n4. yet\n5. yet" },
        ),
        task(
          "speak-1",
          "Расскажи, что ты только что сделал",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о том, что ты только что сделал(а), что уже сделал(а) и чего ещё не сделал(а). Повтори образцы за диктором.",
          { audio: ["I've just finished my homework.", "I've already cleaned my room.", "I haven't had dinner yet.", "She has already packed her bag."] },
        ),
        task(
          "check-1",
          "Найди ошибки с just, already и yet",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I've already ate lunch.\n2. Have you already finished your homework yet?\n3. She hasn't cooked dinner already.\n4. I've come home just.",
          { answer: "1. I've already eaten lunch.\n2. Have you finished your homework yet?\n3. She hasn't cooked dinner yet.\n4. I've just come home." },
        ),
      ],
    },
    {
      itemId: "a2-experiences-05",
      title: "Been to и gone to: побывал или уехал",
      summary: "Различаем been to (побывал и вернулся) и gone to (уехал и ещё там).",
      blocks: [
        p(
          "Сравни две фразы: Tom has been to Italy — «Том бывал в Италии» (он съездил и вернулся). Tom has gone to Italy — «Том уехал в Италию» (сейчас он там).",
        ),
        table(
          ["Фраза", "Значение", "Пример"],
          [
            { cells: ["has / have been to", "побывал, съездил и вернулся", "Tom has been to Italy twice. He knows Rome well."], audio: ["Tom has been to Italy twice."] },
            { cells: ["has / have gone to", "уехал, сейчас он там", "Tom has gone to Italy. He isn't at home."], audio: ["Tom has gone to Italy."] },
            { cells: ["Вопрос с been", "спрашиваем об опыте", "Have you ever been to Spain?"], audio: ["Have you ever been to Spain?"] },
            { cells: ["Вопрос с gone", "спрашиваем, где человек сейчас", "Where has Tom gone?"], audio: ["Where has Tom gone?"] },
          ],
        ),
        note(
          "Подсказка: если человек сейчас рядом или вернулся — been to. Если его нет на месте — gone to. Сравни: My mum has gone to the shop. She will be back soon. / I have been to the shop. I bought bread.",
        ),
        quiz(
          [
            q(
              "Tom isn't at home. He has ___ to the shop.",
              ["been", "gone", "went", "go"],
              1,
              "Тома нет дома — он ушёл в магазин: has gone to.",
            ),
            q(
              "My sister has ___ to Paris three times. She loves this city.",
              ["gone", "been", "go", "went"],
              1,
              "Она бывала там три раза и возвращалась: has been to.",
            ),
            q(
              "— Where is Anna? — She ___ to the library.",
              ["has been", "has gone", "has went", "have gone"],
              1,
              "Анны сейчас нет — она ушла в библиотеку: has gone to.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери been to или gone to",
          "write",
          "~3 мин",
          "Вставь been to или gone to:\n1. My friend has ___ to London. He is back now.\n2. Dad isn't at home. He has ___ to work.\n3. Have you ever ___ to the sea?\n4. — Where is Kate? — She has ___ to the park.\n5. I have ___ to this museum twice.",
          { answer: "1. been\n2. gone\n3. been\n4. gone\n5. been" },
        ),
        task(
          "speak-1",
          "Объясни разницу на примерах",
          "speak",
          "~2 мин",
          "Придумай по 2 предложения с has / have been to и has / have gone to. Проговори их вслух, затем повтори образцы за диктором.",
          { audio: ["Tom has been to Italy twice.", "Tom has gone to Italy. He isn't at home.", "Have you ever been to Spain?", "Where has Tom gone?"] },
        ),
        task(
          "check-1",
          "Найди ошибки в been to и gone to",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. My sister has gone to Paris three times.\n2. Where is mum? She has been to the shop.\n3. I have gone to this museum twice.\n4. They has gone home.",
          { answer: "1. My sister has been to Paris three times.\n2. Where is mum? She has gone to the shop.\n3. I have been to this museum twice.\n4. They have gone home." },
        ),
      ],
    },
    {
      itemId: "a2-experiences-06",
      title: "Вопросы и краткие ответы в Present Perfect",
      summary: "Строим вопросы Have you…? / Has he…? и отвечаем: Yes, I have. / No, she hasn't.",
      blocks: [
        p(
          "В вопросах в Present Perfect вспомогательный глагол have или has выходит на первое место: Have you ever eaten sushi? Has he called you? Смысловой глагол остаётся в третьей форме.",
        ),
        table(
          ["Тип вопроса", "Форма", "Пример"],
          [
            { cells: ["Общий вопрос", "Have / Has + подлежащее + V3…?", "Have you ever eaten sushi?"], audio: ["Have you ever eaten sushi?"] },
            { cells: ["Краткий ответ «да»", "Yes, I have. / Yes, she has.", "Yes, I have."], audio: ["Yes, I have."] },
            { cells: ["Краткий ответ «нет»", "No, I haven't. / No, he hasn't.", "No, I haven't."], audio: ["No, I haven't."] },
            { cells: ["Со словом where", "Where + have / has + … V3?", "Where have you been?"], audio: ["Where have you been?"] },
            { cells: ["Со словом what", "What + have / has + … V3?", "What has she done?"], audio: ["What has she done?"] },
          ],
        ),
        note(
          "В вопросах и кратких ответах используем have / has, а не did: Have you seen…? (не Did you seen…?), Yes, I have (не Yes, I did). В кратком ответе не повторяем смысловой глагол.",
        ),
        quiz(
          [
            q(
              "___ you ever eaten sushi?",
              ["Did", "Have", "Has", "Are"],
              1,
              "You → have. Вопрос в Present Perfect: Have you ever eaten…?",
            ),
            q(
              "— Has he called you? — No, he ___.",
              ["hasn't", "haven't", "didn't", "isn't"],
              0,
              "He → has. Отрицательный краткий ответ: No, he hasn't.",
            ),
            q(
              "Выберите правильный вопрос в Present Perfect.",
              ["Where you have been?", "Where have you been?", "Where did you been?", "Where has you been?"],
              1,
              "Вопросительное слово + have + подлежащее + третья форма: Where have you been?",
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
          "Составь вопросы:\n1. you / ever / eat / sushi ?\n2. she / finish / her homework ?\n3. where / you / be ?\n4. they / see / this film ?\n5. he / call / you ?",
          { answer: "1. Have you ever eaten sushi?\n2. Has she finished her homework?\n3. Where have you been?\n4. Have they seen this film?\n5. Has he called you?" },
        ),
        task(
          "speak-1",
          "Задай вопросы и ответь кратко",
          "speak",
          "~2 мин",
          "Задай вслух 4 вопроса в Present Perfect о себе и друге и ответь на них краткими ответами Yes, I have. / No, I haven't. Повтори образцы за диктором.",
          { audio: ["Have you ever eaten sushi? Yes, I have.", "Has your friend called you? Yes, he has.", "Have they seen this film? No, they haven't.", "Where have you been? I have been to the park."] },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах и кратких ответах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Did you ever eaten sushi?\n2. Has you finished your homework?\n3. — Have they seen the film? — Yes, they did.\n4. Where you have been?",
          { answer: "1. Have you ever eaten sushi?\n2. Have you finished your homework?\n3. — Have they seen the film? — Yes, they have.\n4. Where have you been?" },
        ),
      ],
    },
    {
      itemId: "a2-experiences-07",
      title: "Present Perfect или Past Simple",
      summary: "Видим разницу: Present Perfect — результат сейчас, Past Simple — факт в прошлом с точным временем.",
      blocks: [
        p(
          "Present Perfect и Past Simple часто переводятся на русский одинаково, но по-английски выбор зависит от смысла. Если важен результат сейчас — Present Perfect. Если мы просто рассказываем о факте в прошлом и знаем когда — Past Simple.",
        ),
        table(
          ["Сравниваем", "Present Perfect", "Past Simple"],
          [
            ["Пример", "I've lost my key! (ключ потерян сейчас)", "I lost my key yesterday. (просто факт)"],
            ["Связь с настоящим", "есть результат сейчас", "прошлое закончилось"],
            ["Слова-подсказки", "ever, never, just, already, yet, so far", "yesterday, last week, two days ago, in 2020, when I was five"],
          ],
        ),
        list([
          "We have seen this film. — Мы (уже) видели этот фильм. (опыт)",
          "We saw this film last week. — Мы смотрели этот фильм на прошлой неделе. (когда — известно)",
          "She has cooked dinner. — Она приготовила ужин. (ужин готов, можно есть)",
          "She cooked dinner at six o'clock. — Она приготовила ужин в шесть часов. (когда — известно)",
        ]),
        note(
          "Если в предложении есть точное время в прошлом (yesterday, last summer, at six o'clock, in 2020), используем только Past Simple: I saw him yesterday (не I have seen him yesterday).",
        ),
        quiz(
          [
            q(
              "I ___ my key yesterday.",
              ["have lost", "lost", "has lost", "lose"],
              1,
              "Есть слово yesterday → Past Simple: lost.",
            ),
            q(
              "I can't open the door. I ___ my key!",
              ["lost", "have lost", "has lost", "lose"],
              1,
              "Важен результат сейчас — ключ потерян, дверь открыть нельзя: I have lost my key!",
            ),
            q(
              "Какое предложение правильное?",
              ["We have seen this film last week.", "We saw this film last week.", "We have saw this film last week.", "We seen this film last week."],
              1,
              "Со словом last week — только Past Simple: We saw this film last week.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери Present Perfect или Past Simple",
          "write",
          "~3 мин",
          "Раскрой скобки в Present Perfect или Past Simple:\n1. I (lose) my key yesterday.\n2. She (finish) her homework. Let's play! She is free now.\n3. We (see) this film last week.\n4. He (go) to London in 2020.\n5. I (not / finish) my project yet.",
          { answer: "1. lost\n2. has finished\n3. saw\n4. went\n5. haven't finished" },
        ),
        task(
          "check-1",
          "Найди ошибки выбора времени",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I have seen him yesterday.\n2. She has cooked dinner at six o'clock.\n3. We have gone to the cinema last Sunday.\n4. He didn't come home yet.\n5. I have lost my key yesterday.",
          { answer: "1. I saw him yesterday.\n2. She cooked dinner at six o'clock.\n3. We went to the cinema last Sunday.\n4. He hasn't come home yet.\n5. I lost my key yesterday." },
        ),
        task(
          "speak-1",
          "Сравни два предложения",
          "speak",
          "~2 мин",
          "Объясни по-русски разницу между парами предложений и проговори их вслух. Затем повтори образцы за диктором.",
          { audio: ["I've lost my key! / I lost my key yesterday.", "We have seen this film. / We saw this film last week.", "She has cooked dinner. / She cooked dinner at six o'clock."] },
        ),
      ],
    },
    {
      itemId: "a2-experiences-08",
      title: "Рассказываю о своих достижениях и опыте",
      summary: "Составляем 5–6 предложений о том, что мы уже сделали и чего ещё не пробовали.",
      blocks: [
        p(
          "О своих достижениях и опыте без проблем можно рассказать в Present Perfect. Сначала скажи, что ты уже сделал(а) или попробовал(а), затем — чего ты ещё не делал(а), и добавь детали.",
        ),
        list([
          "I've visited five cities. — Я побывал(а) в пяти городах.",
          "I've never tried horse riding. — Я никогда не пробовал(а) ездить верхом.",
          "I've just started a new hobby. — Я только что начал(а) новое хобби.",
          "I've learned to swim this year. — В этом году я научился(лась) плавать.",
          "So far, I've read three books. — Пока что я прочитал(а) три книги.",
          "I took part in a competition. — Я участвовал(а) в конкурсе. (когда — известно, Past Simple)",
        ]),
        note(
          "Связки для рассказа о достижениях: also (также), so far (пока что), this year (в этом году), already (уже), just (только что), never (никогда). Помни: после never глагол стоит в третьей форме: I've never tried…",
        ),
        quiz(
          [
            q(
              "Какое предложение лучше всего рассказать о своём опыте?",
              ["I have visited five cities.", "I visit five cities yesterday.", "I am visit five cities.", "I has visited five cities."],
              0,
              "Опыт без точного времени — Present Perfect: I have visited five cities.",
            ),
            q(
              "«Я никогда не пробовал ездить верхом» — выберите правильный вариант.",
              ["I've never tried horse riding.", "I've never try horse riding.", "I've tried never horse riding.", "I has never tried horse riding."],
              0,
              "have + never + третья форма: I've never tried horse riding.",
            ),
            q(
              "В каком предложении порядок слов в Present Perfect правильный?",
              ["I've just started a new hobby.", "I've started just a new hobby.", "Just I've started a new hobby.", "I've started a new hobby just."],
              0,
              "Just стоит между have и смысловым глаголом: I've just started.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о своих достижениях",
          "speak",
          "~3 мин",
          "Расскажи вслух 5–6 предложений о своих достижениях и опыте: что уже сделал(а), что пробовал(а), чего ещё не делал(а). Повтори образцы за диктором.",
          {
            audio: ["I've visited five cities.", "I've tried horse riding.", "I've never tried sushi.", "I've just started a new hobby.", "So far, I've read three books."],
          },
        ),
        task(
          "write-1",
          "Напиши 5 предложений о своём опыте",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о своих достижениях с Present Perfect: используй already, never, just, so far и this year.",
          {
            answer:
              "Образец: This year I've learned to swim. I've already visited three new cities. I've just started a drawing club. I've never tried horse riding. So far, I've read four books. I'm proud of my achievements!",
          },
        ),
        task(
          "repeat-1",
          "Повтори рассказ вслух",
          "repeat",
          "~2 мин за подход",
          "Прочитай свой рассказ вслух 2 раза. Через 1 день расскажи его по памяти, а через 3 дня добавь ещё одно достижение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "a2-experiences-09",
      title: "Расспрашиваю друга о его опыте и подробности",
      summary: "Учимся задавать уточняющие вопросы о конкретном случае в прошлом (When did you go there? Where did you try it?) и отвечать на них.",
      blocks: [
        p(
          "Когда друг говорит, что он что-то делал, хочется узнать подробности: когда? где? с кем? Первый вопрос — о жизненном опыте (Present Perfect), а уточняющий вопрос — о конкретном случае в прошлом (Past Simple).",
        ),
        table(
          ["Первый вопрос (Present Perfect)", "Уточнение (Past Simple)"],
          [
            { cells: ["— Have you ever been to the sea? — Yes, I have.", "— When did you go there? — Last summer."], audio: ["Have you ever been to the sea?", "When did you go there? Last summer."] },
            { cells: ["— Have you ever tried sushi? — Yes, I have.", "— Where did you try it? — In a café in Moscow."], audio: ["Have you ever tried sushi?", "Where did you try it?"] },
            { cells: ["— Have you ever ridden a horse? — Yes, I have.", "— Who did you go with? — With my uncle."], audio: ["Have you ever ridden a horse?", "Who did you go with?"] },
            { cells: ["— Has she been to Egypt? — Yes, she has.", "— When did she go there? — Two years ago."], audio: ["Has she been to Egypt?", "When did she go there?"] },
          ],
        ),
        note(
          "В уточняющих вопросах с did глагол стоит в начальной форме: When did you go…? (не When did you went…?), Where did you try…? В ответе — Past Simple: I went there last summer. I tried it in a café.",
        ),
        quiz(
          [
            q(
              "— Have you ever been to the sea? — Yes, I have. — When ___ there?",
              ["have you gone", "did you go", "you went", "were you go"],
              1,
              "Уточняем конкретный случай в прошлом — Past Simple: When did you go there?",
            ),
            q(
              "— I've tried sushi. — Where ___ it?",
              ["have you tried", "did you tried", "did you try", "you tried"],
              2,
              "Уточняющий вопрос в Past Simple: Where did you try it? После did — начальная форма try.",
            ),
            q(
              "Какой вопрос уточняет, с кем человек ездил?",
              ["Who did you go with?", "Who you went with?", "Who have you gone with?", "With who you go?"],
              0,
              "Правильный порядок: вопросительное слово + did + подлежащее + глагол + with: Who did you go with?",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог-расспрос",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или родственником: сначала спроси о его опыте (Have you ever…?), затем уточни подробности (When? Where? Who with?). Минимум 6 реплик.",
          {
            audio: ["Have you ever been to the sea?", "Yes, I have.", "When did you go there?", "Last summer. I went there with my family.", "Where did you stay?", "In a small hotel near the beach."],
            answer: "Диалог из 6+ реплик: вопрос в Present Perfect + уточнение в Past Simple.",
          },
        ),
        task(
          "write-1",
          "Составь 4 уточняющих вопроса",
          "write",
          "~2 мин",
          "Составь уточняющие вопросы в Past Simple:\n1. you / where / go / last summer ?\n2. what / you / try / at the café ?\n3. who / you / go / with ?\n4. when / she / visit / Egypt ?",
          { answer: "1. Where did you go last summer?\n2. What did you try at the café?\n3. Who did you go with?\n4. When did she visit Egypt?" },
        ),
      ],
    },
    {
      itemId: "a2-experiences-10",
      title: "Пишу короткое сообщение «Мои достижения за год»",
      summary: "Пишем 5–6 предложений о своих достижениях за год с Present Perfect, already, just и so far.",
      blocks: [
        p(
          "Итоговое задание темы — короткое сообщение о том, что ты сделал(а) за год. Это отличный повод собрать вместе Present Perfect, три формы глаголов и слова just, already, never, so far.",
        ),
        list(
          [
            "1) Что я сделал(а) в этом году: This year I've…",
            "2) Чему научился(лась): I've learned to swim / to draw…",
            "3) Что прочитал(а) или посетил(а): I've read… / I've visited…",
            "4) Что я также сделал(а): I've also made new friends.",
            "5) Чего пока не сделал(а): I haven't… yet.",
            "6) Что только что начал(а) и вывод: I've just started… I'm proud of my year!",
          ],
          true,
        ),
        note(
          "Порядок слов: have / has + (also / already / just / never) + третья форма глагола. Слово also ставим перед смысловым глаголом: I've also made new friends. Слова yet — в самом конце: I haven't finished my project yet.",
        ),
        quiz(
          [
            q(
              "Выберите лучшее начало сообщения «Мои достижения за год».",
              ["This year I've learned to swim.", "This year I learn to swim.", "This year I've learn to swim.", "This year I am learned to swim."],
              0,
              "This year + Present Perfect: I've learned to swim.",
            ),
            q(
              "В каком предложении правильно сказано, что ты ещё не сделал(а) что-то?",
              ["I haven't finished my project yet.", "I haven't finished my project already.", "I didn't finished my project yet.", "I not have finished my project yet."],
              0,
              "Отрицание в Present Perfect + yet в конце: I haven't finished my project yet.",
            ),
            q(
              "Куда правильно поставить also в предложении «Я также завёл новых друзей»?",
              ["I've also made new friends.", "I've made new friends also.", "I've made also new friends.", "I've made new also friends."],
              0,
              "Also стоит между have и смысловым глаголом: I've also made new friends.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение «Мои достижения за год»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений по плану из урока. Используй Present Perfect (have / has + третья форма), слова already, just, also, never, yet и хотя бы одну связку so far или this year.",
          {
            answer:
              "Образец: This year I've learned to swim. I've read three books. I've also made new friends at school. I've just started a new hobby — photography. So far, I've taken part in one competition. I haven't learned to ride a horse yet, but I want to try it!",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своих достижениях",
          "speak",
          "~2 мин",
          "Прочитай своё сообщение вслух 2 раза, затем расскажи его по памяти. Повтори образцы за диктором.",
          {
            audio: ["This year I've learned to swim.", "I've read three books.", "I've also made new friends.", "I haven't learned to ride a horse yet."],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи сообщение о достижениях вслух без подсказок. Через 3 дня добавь к нему ещё одно достижение с I've just…",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
