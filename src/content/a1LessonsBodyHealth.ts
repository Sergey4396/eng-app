// Урок A1 · Тема «Тело и здоровье» (body-health).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const BODY_HEALTH_LESSON: CourseLesson = {
  slug: "body-health",
  title: "Тело и здоровье",
  subtitle:
    "Учимся говорить о самочувствии: части тела, что болит (I've got a headache), have got, советы с should / shouldn't, диалог у врача, здоровые привычки и записка больному другу.",
  sections: [
    {
      itemId: "a1-body-health-01",
      title: "Части тела",
      summary: "Называем части тела по-английски: head, face, eye, ear, nose, mouth, tooth, arm, leg, back и другие.",
      blocks: [
        p(
          "Чтобы рассказать, что у тебя болит, нужно сначала выучить части тела. Многие из них — короткие слова из одного слога: head, face, eye, ear, nose, mouth, arm, leg, back.",
        ),
        table(
          ["Часть тела", "Перевод", "Пример"],
          [
            { cells: ["head", "голова", "Put your hands on your head."], audio: ["head"] },
            { cells: ["face", "лицо", "Wash your face in the morning."], audio: ["face"] },
            { cells: ["eye", "глаз", "Close your eyes."], audio: ["eye"] },
            { cells: ["ear", "ухо", "My ears are cold."], audio: ["ear"] },
            { cells: ["nose", "нос", "Touch your nose."], audio: ["nose"] },
            { cells: ["mouth", "рот", "Open your mouth, please."], audio: ["mouth"] },
            { cells: ["tooth", "зуб", "I brush my teeth every morning."], audio: ["tooth"] },
            { cells: ["arm", "рука (от плеча до кисти)", "He has got strong arms."], audio: ["arm"] },
            { cells: ["leg", "нога", "My legs are tired."], audio: ["leg"] },
            { cells: ["back", "спина", "My back hurts."], audio: ["back"] },
          ],
        ),
        table(
          ["Ещё слова", "Перевод", "Пример"],
          [
            { cells: ["hair", "волосы", "She has got long dark hair."], audio: ["hair"] },
            { cells: ["hand", "кисть руки", "Wash your hands before dinner."], audio: ["hand"] },
            { cells: ["foot", "ступня", "My left foot hurts."], audio: ["foot"] },
            { cells: ["stomach", "желудок, живот", "I've got a stomachache."], audio: ["stomach"] },
            { cells: ["throat", "горло", "My throat hurts."], audio: ["throat"] },
          ],
        ),
        note(
          "Запомни два исключения во множественном числе: tooth → teeth (зубы), foot → feet (ступни). Слово hair — неисчисляемое: long dark hair, без -s. Слова eye, ear, arm начинаются с гласного звука, поэтому a превращается в an: an eye, an ear, an arm.",
        ),
        quiz(
          [
            q(
              "Как по-английски «зубы» (множественное число)?",
              ["tooths", "teeth", "teeths", "tooth"],
              1,
              "tooth → teeth — исключение, как foot → feet.",
            ),
            q("She has got long dark ___.", ["hair", "hairs", "a hair", "hair's"], 0, "hair — неисчисляемое: long dark hair."),
            q("Какой артикль нужен: ___ ear?", ["a", "an", "the", "—"], 1, "ear начинается с гласного звука → an ear."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и покажи часть тела",
          "listen",
          "~2 мин",
          "Послушай 4 команды и выполни их. Затем запиши по-русски, какая часть тела называлась.",
          {
            audio: ["Touch your head.", "Touch your nose.", "Touch your left ear.", "Touch your right foot."],
            answer: "1. голова\n2. нос\n3. левое ухо\n4. правая ступня",
          },
        ),
        task(
          "write-1",
          "Вставь a или an",
          "write",
          "~2 мин",
          "Запиши словосочетания, вставляя a или an:\n1. ___ eye\n2. ___ ear\n3. ___ arm\n4. ___ face\n5. ___ tooth\n6. ___ nose\n7. ___ hand",
          { answer: "1. an eye\n2. an ear\n3. an arm\n4. a face\n5. a tooth\n6. a nose\n7. a hand" },
        ),
        task(
          "speak-1",
          "Опиши себя",
          "speak",
          "~2 мин",
          "Проговори 5–6 предложений о себе с частями тела: I've got…, My… is / are… Послушай образец.",
          {
            audio: [
              "This is my head. I've got two eyes and a nose.",
              "My hair is dark. My hands are small.",
              "My feet are cold.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-02",
      title: "Что болит: What's the matter? — I've got a headache",
      summary: "Учимся говорить, что у нас болит: I've got a headache. She's got a toothache. He's got a stomachache.",
      blocks: [
        p(
          "Когда человеку плохо, его спрашивают: What's the matter? — «Что случилось? Что с тобой?» Самый простой ответ — I've got + название боли: I've got a headache. — «У меня болит голова».",
        ),
        table(
          ["Что болит", "Как сказать", "Перевод"],
          [
            { cells: ["голова", "I've got a headache.", "У меня болит голова."], audio: ["I've got a headache."] },
            { cells: ["зуб", "She's got a toothache.", "У неё болит зуб."], audio: ["She's got a toothache."] },
            { cells: ["живот", "He's got a stomachache.", "У него болит живот."], audio: ["He's got a stomachache."] },
            { cells: ["горло", "I've got a sore throat.", "У меня болит горло."], audio: ["I've got a sore throat."] },
            { cells: ["спина", "My back hurts.", "У меня болит спина."], audio: ["My back hurts."] },
            { cells: ["ухо", "My ear hurts.", "У меня болит ухо."], audio: ["My ear hurts."] },
          ],
        ),
        note(
          "Слова headache, toothache и stomachache образованы по схеме «часть тела + ache» (боль). Окончание -ache читается /eɪk/: headache /ˈhedeɪk/, toothache /ˈtuːθeɪk/, stomachache /ˈstʌməkeɪk/.",
        ),
        list([
          "— What's the matter? — I've got a headache.",
          "She's got a toothache. — У неё болит зуб.",
          "He's got a stomachache. — У него болит живот.",
          "I've got a sore throat. — У меня болит горло.",
        ]),
        quiz(
          [
            q(
              "— What's the matter? — ___",
              ["I've got a headache.", "I'm ten.", "Yes, I do.", "It's sunny."],
              0,
              "На вопрос о самочувствии отвечаем: I've got a headache.",
            ),
            q(
              "«У неё болит зуб». Выбери правильное предложение.",
              ["She's got a toothache.", "She's got a headache.", "He's got a toothache.", "She've got a toothache."],
              0,
              "tooth + ache = toothache; she → she's got.",
            ),
            q(
              "Выбери правильное предложение: «У меня болит живот».",
              ["I've got a stomachache.", "I've got a headache.", "I've got a toothache.", "I've got a sore throat."],
              0,
              "stomach — живот, stomachache — боль в животе.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и скажи, что болит",
          "listen",
          "~2 мин",
          "Послушай 4 предложения и запиши по-русски, что болит у человека.",
          {
            audio: [
              "I've got a headache.",
              "She's got a toothache.",
              "He's got a stomachache.",
              "I've got a sore throat.",
            ],
            answer: "1. голова\n2. зуб\n3. живот\n4. горло",
          },
        ),
        task(
          "write-1",
          "Составь предложения",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. got / I've / headache / a .\n2. got / She's / toothache / a .\n3. got / He's / stomachache / a .\n4. got / I've / sore throat / a .",
          {
            answer:
              "1. I've got a headache.\n2. She's got a toothache.\n3. He's got a stomachache.\n4. I've got a sore throat.",
          },
        ),
        task(
          "speak-1",
          "Разыграй диалог",
          "speak",
          "~2 мин",
          "Послушай образец и разыграй короткий диалог: спроси, что случилось, пожалей собеседника и дай простой совет.",
          {
            audio: ["What's the matter?", "I've got a headache.", "Poor you! You should go to bed."],
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-03",
      title: "Самочувствие: I feel…, I'm ill, I'm tired",
      summary: "Описываем, как мы себя чувствуем: I don't feel well. I feel tired. She is ill. He has got a cold.",
      blocks: [
        p(
          "На вопрос How do you feel? — «Как ты себя чувствуешь?» — можно ответить по-разному: I feel tired. (Я чувствую себя усталым.) I don't feel well. (Я плохо себя чувствую.) I'm ill. (Я болен.)",
        ),
        table(
          ["Фраза", "Перевод", "Когда говорим"],
          [
            { cells: ["I feel tired.", "Я чувствую себя усталым.", "много дел, хочется спать"], audio: ["I feel tired."] },
            { cells: ["I don't feel well.", "Я плохо себя чувствую.", "что-то не так со здоровьем"], audio: ["I don't feel well."] },
            { cells: ["I'm ill.", "Я болен(а).", "болею, не могу идти в школу"], audio: ["I'm ill."] },
            { cells: ["She is ill.", "Она больна.", "о другом человеке"], audio: ["She is ill."] },
            { cells: ["He has got a cold.", "Он простудился.", "кашель, насморк"], audio: ["He has got a cold."] },
            { cells: ["I've got a temperature.", "У меня температура.", "жар"], audio: ["I've got a temperature."] },
            { cells: ["I've got a cough.", "У меня кашель.", "кашляю"], audio: ["I've got a cough."] },
          ],
        ),
        note(
          "Слово ill в английском используют только после глагола be: She is ill. Не говорим an ill boy. Слово sick в британском английском чаще значит «которому плохо, тошнит»: I feel sick. В Америке sick = ill.",
        ),
        list([
          "— How are you? — I'm fine, thank you.",
          "— How do you feel? — I feel tired.",
          "— I'm ill. — Sorry to hear that. Get well soon!",
          "He has got a cold and a cough.",
        ]),
        quiz(
          [
            q("How do you ___? — I feel tired.", ["feel", "feels", "feeling", "to feel"], 0, "После do глагол в начальной форме: How do you feel?"),
            q("She is ___. She has got a cold.", ["ill", "illness", "not", "well"], 0, "ill — больной: She is ill."),
            q(
              "«Я плохо себя чувствую» по-английски:",
              ["I don't feel well.", "I not feel well.", "I feel not well.", "I'm not feel well."],
              0,
              "Отрицание с do: I don't feel well.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи предложения по-английски",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя пропущенные слова:\n1. Я устал. — I'm ___.\n2. Я плохо себя чувствую. — I don't feel ___.\n3. Она больна. — She is ___.\n4. Он простудился. — He's got a ___.",
          { answer: "1. tired\n2. well\n3. ill\n4. cold" },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что чувствует человек",
          "listen",
          "~2 мин",
          "Послушай 3 предложения и опиши по-русски самочувствие говорящего.",
          {
            audio: [
              "I feel tired. I want to sleep.",
              "I'm ill. I've got a cold.",
              "I don't feel well. I've got a cough.",
            ],
            answer: "1. Устал, хочет спать.\n2. Болен, простуда.\n3. Плохо себя чувствует, кашель.",
          },
        ),
        task(
          "speak-1",
          "Как ты себя чувствуешь?",
          "speak",
          "~2 мин",
          "Ответь на вопрос How do you feel? тремя разными способами: когда ты бодр, когда устал и когда заболел. Послушай образец.",
          {
            audio: [
              "How do you feel? — I feel tired.",
              "I don't feel well. I've got a cold.",
              "I'm fine, thank you.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-04",
      title: "Have got для самочувствия",
      summary: "Спрашиваем и отвечаем о болезнях: Have you got a temperature? — Yes, I have. / No, I haven't.",
      blocks: [
        p(
          "О симптомах болезней мы говорим с помощью have got: I've got a temperature. — «У меня температура». Чтобы спросить, есть ли температура или болит ли горло, выносим have или has в начало: Have you got a temperature?",
        ),
        table(
          ["Тип", "Пример", "Перевод"],
          [
            ["Утверждение (I, you, we, they)", "I've got a temperature.", "У меня температура."],
            ["Утверждение (he, she, it)", "She's got a sore throat.", "У неё болит горло."],
            ["Вопрос (I, you, we, they)", "Have you got a temperature?", "У тебя есть температура?"],
            ["Вопрос (he, she, it)", "Has he got a cough?", "У него есть кашель?"],
            ["Короткий ответ", "Yes, I have. / No, I haven't.", "Да. / Нет."],
            ["Короткий ответ (he, she)", "Yes, she has. / No, she hasn't.", "Да. / Нет."],
          ],
        ),
        note(
          "В вопросах Have you got…? и Has she got…? глагол have / has стоит перед подлежащим. В коротком ответе повторяем have / has: Yes, I have. No, she hasn't. Сокращение I've нельзя использовать в коротком ответе: Yes, I have. ✅ Yes, I've. ❌",
        ),
        list([
          "Have you got a sore throat? — Yes, I have.",
          "Has he got a temperature? — No, he hasn't.",
          "They haven't got a cold.",
          "My sister has got a bad cough.",
        ]),
        quiz(
          [
            q("— Have you got a temperature? — Yes, ___.", ["I have", "I've", "I do", "I am"], 0, "В коротком ответе нужна полная форма: Yes, I have."),
            q("She ___ got a sore throat.", ["have", "has", "is", "are"], 1, "She → has got."),
            q("___ he got a cough?", ["Does", "Is", "Has", "Have"], 2, "Вопрос с he: Has he got…?"),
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
          "Составь вопросы из слов:\n1. you / got / a temperature / have ?\n2. she / got / a cold / has ?\n3. he / got / a cough / has ?\n4. they / got / a sore throat / have ?",
          {
            answer:
              "1. Have you got a temperature?\n2. Has she got a cold?\n3. Has he got a cough?\n4. Have they got a sore throat?",
          },
        ),
        task(
          "write-2",
          "Ответь кратко",
          "write",
          "~2 мин",
          "Дай краткие ответы:\n1. Have you got a cold? (нет)\n2. Has she got a temperature? (да)\n3. Have they got a cough? (нет)\n4. Has he got a sore throat? (да)",
          {
            answer: "1. No, I haven't.\n2. Yes, she has.\n3. No, they haven't.\n4. Yes, he has.",
          },
        ),
        task(
          "speak-1",
          "Спроси и ответь",
          "speak",
          "~2 мин",
          "Задай вслух вопросы из образца и ответь на них кратко.",
          {
            audio: [
              "Have you got a temperature? — No, I haven't.",
              "Has she got a sore throat? — Yes, she has.",
              "Have they got a cold? — No, they haven't.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-05",
      title: "Советы: should / shouldn't",
      summary: "Даём простой совет: You should go to bed. You shouldn't eat sweets. You should drink warm water.",
      blocks: [
        p(
          "Чтобы дать совет, используем should — «следует, стоит» — и shouldn't — «не следует». После них глагол всегда стоит в начальной форме, без частицы to: You should go to bed. You shouldn't eat sweets.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["should + глагол", "You should go to bed.", "Тебе следует лечь в постель."], audio: ["You should go to bed."] },
            { cells: ["should + глагол", "You should drink warm water.", "Тебе следует пить тёплую воду."], audio: ["You should drink warm water."] },
            { cells: ["shouldn't + глагол", "You shouldn't eat sweets.", "Тебе не следует есть сладости."], audio: ["You shouldn't eat sweets."] },
            { cells: ["shouldn't + глагол", "You shouldn't drink cold water.", "Тебе не следует пить холодную воду."], audio: ["You shouldn't drink cold water."] },
          ],
        ),
        note(
          "Should не меняется по лицам: I should, he should, she should, they should. После should и shouldn't никогда не ставим to: You should drink warm water. ✅ You should to drink warm water. ❌",
        ),
        list([
          "You should stay in bed. — Тебе следует оставаться в постели.",
          "You should take the medicine. — Тебе следует принять лекарство.",
          "You should see a doctor. — Тебе следует обратиться к врачу.",
          "You shouldn't go to school today. — Тебе не следует сегодня идти в школу.",
        ]),
        quiz(
          [
            q("You ___ go to bed. You are ill.", ["should", "shoulds", "should to", "are should"], 0, "should + глагол без to."),
            q("You ___ eat many sweets.", ["shouldn't", "should", "don't should", "aren't should"], 0, "shouldn't — не следует."),
            q(
              "Как правильно посоветовать: «Тебе следует пить тёплую воду»?",
              [
                "You should drink warm water.",
                "You should to drink warm water.",
                "You should drinking warm water.",
                "You should drinks warm water.",
              ],
              0,
              "После should глагол в начальной форме: should drink.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь should или shouldn't",
          "write",
          "~3 мин",
          "Запиши предложения, вставляя should или shouldn't:\n1. You ___ go to bed. You are ill. (следует)\n2. You ___ eat many sweets. (не следует)\n3. He ___ drink warm water. (следует)\n4. They ___ go to school today. They are ill. (не следует)\n5. You ___ take the medicine. (следует)",
          {
            answer: "1. should\n2. shouldn't\n3. should\n4. shouldn't\n5. should",
          },
        ),
        task(
          "speak-1",
          "Дай советы больному другу",
          "speak",
          "~2 мин",
          "Проговори 3–4 совета с should и shouldn't для друга, который простудился. Послушай образец.",
          {
            audio: [
              "You should stay in bed.",
              "You should drink warm water.",
              "You shouldn't eat sweets.",
              "You should go to bed early.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. You should to go to bed.\n2. He should drinks warm tea.\n3. You shouldn't eats sweets.\n4. She should to rest.",
          {
            answer:
              "1. You should go to bed.\n2. He should drink warm tea.\n3. You shouldn't eat sweets.\n4. She should rest.",
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-06",
      title: "Диалог у врача",
      summary: "Разыгрываем разговор с врачом: жалоба, вопрос о температуре, осмотр и совет.",
      blocks: [
        p(
          "На приёме у врача разговор строится по простому плану. Врач спрашивает: What's the matter? Пациент отвечает: I've got a sore throat. Потом врач может спросить о температуре и попросить открыть рот: Open your mouth, please. В конце врач даёт совет: You should stay in bed.",
        ),
        table(
          ["Врач", "Пациент"],
          [
            { cells: ["What's the matter?", "I've got a sore throat."], audio: ["What's the matter?", "I've got a sore throat."] },
            { cells: ["Have you got a temperature?", "Yes, I have."], audio: ["Have you got a temperature?", "Yes, I have."] },
            { cells: ["Open your mouth, please.", "Okay, doctor."], audio: ["Open your mouth, please.", "Okay, doctor."] },
            { cells: ["You should stay in bed.", "Thank you, doctor."], audio: ["You should stay in bed.", "Thank you, doctor."] },
          ],
        ),
        note(
          "Слово doctor — это и «врач», и вежливое обращение: Thank you, doctor. На приёме врач может сказать: Say «Ah». — «Скажи „А-а“». Take this medicine. — «Принимай это лекарство».",
        ),
        list([
          "What's the matter? — I've got a sore throat.",
          "Have you got a temperature? — Yes, I have.",
          "Open your mouth, please.",
          "You should stay in bed and drink warm water.",
        ]),
        quiz(
          [
            q(
              "Что говорит врач, когда спрашивает о самочувствии?",
              ["What's the matter?", "What's the weather like?", "What's your name?", "How old are you?"],
              0,
              "What's the matter? — «Что случилось? Что с тобой?»",
            ),
            q(
              "Что говорит врач, когда просит открыть рот?",
              ["Open your mouth, please.", "Close your eyes, please.", "Go to bed, please.", "Have you got a temperature?"],
              0,
              "Open your mouth, please. — «Откройте рот, пожалуйста».",
            ),
            q("— I've got a sore throat. — You should ___.", ["stay in bed", "to stay in bed", "staying in bed", "stays in bed"], 0, "После should — глагол без to: stay in bed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог у врача",
          "speak",
          "~3 мин",
          "Разыграй диалог с другом или родственником: врач спрашивает, что случилось, пациент жалуется, врач даёт совет. Минимум 6 реплик. Послушай образец.",
          {
            audio: [
              "What's the matter?",
              "I've got a sore throat.",
              "Have you got a temperature?",
              "Yes, I have.",
              "Open your mouth, please. You should stay in bed.",
              "Thank you, doctor.",
            ],
            answer: "Диалог из 6+ реплик.",
          },
        ),
        task(
          "write-1",
          "Составь реплики врача и пациента",
          "write",
          "~3 мин",
          "Составь реплики из слов:\n1. the / what's / matter ?\n2. got / I've / sore throat / a .\n3. you / got / a temperature / have ?\n4. your / open / mouth / please .",
          {
            answer:
              "1. What's the matter?\n2. I've got a sore throat.\n3. Have you got a temperature?\n4. Open your mouth, please.",
          },
        ),
        task(
          "listen-1",
          "Послушай диалог и ответь на вопросы",
          "listen",
          "~3 мин",
          "Послушай диалог у врача и ответь по-русски: 1) Что болит у пациента? 2) Есть ли у него температура? 3) Что советует врач?",
          {
            audio: [
              "— What's the matter? — I've got a headache and a sore throat.",
              "— Have you got a temperature? — Yes, I have.",
              "— You should stay in bed and drink warm water.",
            ],
            answer: "1. Голова и горло.\n2. Да, есть.\n3. Оставаться в постели и пить тёплую воду.",
          },
        ),
      ],
    },
    {
      itemId: "a1-body-health-07",
      title: "Здоровые привычки",
      summary: "Рассказываем о полезных привычках: I eat fruit and vegetables. I sleep eight hours. I don't eat much fast food.",
      blocks: [
        p(
          "Здоровые привычки — healthy habits — помогают редко болеть. О том, что мы делаем для здоровья, говорим в Present Simple: I eat fruit and vegetables. I sleep eight hours. I don't eat much fast food.",
        ),
        table(
          ["Полезные привычки", "Вредные привычки"],
          [
            ["I eat fruit and vegetables.", "I eat many sweets."],
            ["I sleep eight hours.", "I go to bed late."],
            ["I drink water.", "I drink a lot of cola."],
            ["I play sport.", "I play computer games all day."],
            ["I wash my hands before dinner.", "I don't eat breakfast."],
          ],
        ),
        note(
          "Слово much используем с неисчисляемыми существительными: much fast food, much sugar, much time. С исчисляемыми — many: many sweets, many apples. В утвердительных предложениях чаще говорят a lot of.",
        ),
        list([
          "I eat fruit and vegetables every day. — Я ем фрукты и овощи каждый день.",
          "I sleep eight hours every night. — Я сплю восемь часов каждую ночь.",
          "I don't eat much fast food. — Я не ем много фастфуда.",
          "Vegetables are good for you. — Овощи полезны для тебя.",
        ]),
        quiz(
          [
            q(
              "Что из этого — полезная привычка?",
              ["I eat fruit and vegetables.", "I go to bed late.", "I eat many sweets.", "I don't sleep eight hours."],
              0,
              "Fruit and vegetables — фрукты и овощи, это полезно.",
            ),
            q("I sleep eight ___ every night.", ["hour", "hours", "a hour", "hourse"], 1, "После числа больше одного — hours."),
            q("I don't eat ___ fast food.", ["many", "much", "a many", "few"], 1, "fast food — неисчисляемое, поэтому much."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о своих здоровых привычках",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о своих привычках: что ты ешь, сколько спишь, занимаешься ли спортом, что не ешь.",
          {
            answer:
              "Образец: I eat fruit and vegetables every day. I sleep eight hours. I drink water. I play football. I don't eat much fast food.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о здоровых привычках",
          "speak",
          "~2 мин",
          "Проговори 4 предложения о своих здоровых привычках. Послушай образец.",
          {
            audio: [
              "I eat fruit and vegetables every day.",
              "I sleep eight hours every night.",
              "I don't eat much fast food.",
              "I play football on Saturdays.",
            ],
          },
        ),
        task(
          "check-1",
          "Полезно или вредно?",
          "check",
          "~2 мин",
          "Прочитай привычки и напиши good или bad:\n1. I eat fruit and vegetables.\n2. I go to bed late.\n3. I sleep eight hours.\n4. I eat many sweets.\n5. I drink water.",
          { answer: "1. good\n2. bad\n3. good\n4. bad\n5. good" },
        ),
      ],
    },
    {
      itemId: "a1-body-health-08",
      title: "Пишу совет другу, который заболел",
      summary: "Пишем короткую записку из 3–4 предложений: сочувствие, совет с should и пожелание выздороветь.",
      blocks: [
        p(
          "Короткую записку больному другу пишут по простому плану: обращение, слова сочувствия, 1–2 совета с should или shouldn't и доброе пожелание в конце.",
        ),
        table(
          ["Часть записки", "Пример"],
          [
            ["Обращение", "Hi, Sam!"],
            ["Сочувствие", "Sorry you are ill."],
            ["Совет", "You should drink warm tea and stay in bed."],
            ["Совет-запрет", "You shouldn't go to school."],
            ["Пожелание", "Get well soon!"],
            ["Подпись", "Your friend, Tom."],
          ],
        ),
        note(
          "Полезные фразы: Get well soon! — «Выздоравливай скорее!» Sorry you are ill. — «Жаль, что ты заболел». После императива Don't… to не нужен to: Don't go to school. — «Не ходи в школу».",
        ),
        list([
          "Hi, Sam! Sorry you are ill.",
          "You should drink warm tea and stay in bed.",
          "You shouldn't go to school today.",
          "Take your medicine and rest.",
          "Get well soon! Your friend, Tom.",
        ]),
        quiz(
          [
            q(
              "Как начать записку больному другу?",
              [
                "Hi, Sam! Sorry you are ill.",
                "Dear doctor, I've got a cold.",
                "Hi, Sam! I'm fine, thank you.",
                "Get well soon, doctor!",
              ],
              0,
              "Начинаем с обращения и сочувствия: Hi, Sam! Sorry you are ill.",
            ),
            q(
              "Какое пожелание подходит для конца записки?",
              ["Get well soon!", "Good night!", "Happy birthday!", "Good idea!"],
              0,
              "Get well soon! — «Выздоравливай скорее!»",
            ),
            q(
              "Выбери правильный совет больному другу.",
              [
                "You should stay in bed and drink warm tea.",
                "You should to stay in bed and drink warm tea.",
                "You should staying in bed and drink warm tea.",
                "You shouldn't stay in bed and drink warm tea.",
              ],
              0,
              "После should — глагол без to: stay, drink.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши записку больному другу",
          "write",
          "~5 мин",
          "Напиши 3–4 предложения другу, который заболел: сочувствие, два совета с should / shouldn't и пожелание в конце.",
          {
            answer:
              "Образец: Hi, Sam! Sorry you are ill. You should drink warm tea and stay in bed. You shouldn't go to school. Get well soon! Your friend, Tom.",
          },
        ),
        task(
          "speak-1",
          "Прочитай записку вслух",
          "speak",
          "~2 мин",
          "Прочитай свою записку вслух 2 раза. Послушай образец и проверь, прозвучали ли should и shouldn't без to.",
          {
            audio: [
              "Hi, Sam! Sorry you are ill.",
              "You should drink warm tea and stay in bed.",
              "You shouldn't go to school.",
              "Get well soon!",
            ],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день напиши по памяти 3 совета больному с should и shouldn't. Через 3 дня разыграй с родственником диалог у врача без подсказки.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
