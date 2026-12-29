// Урок B1.2 · Тема «Поддержка и что сказать в трудной ситуации» (advice-problems).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const ADVICE_PROBLEMS_LESSON: CourseLesson = {
  slug: "advice-problems",
  title: "Поддержка и что сказать в трудной ситуации",
  subtitle:
    "Учимся давать советы (should, ought to, had better, Why don't you…?, How about…?, If I were you…), описывать трудности, сочувствовать, поддерживать и вежливо реагировать на совет.",
  sections: [
    {
      itemId: "b1b-advice-problems-01",
      title: "Даю советы с should и ought to",
      summary: "Используем should и ought to + инфинитив, чтобы дать совет или рекомендацию.",
      blocks: [
        p(
          "Самый универсальный способ дать совет — should + инфинитив без to: You should get more sleep. Отрицание — shouldn't: You shouldn't eat so much fast food. Конструкция ought to + инфинитив означает примерно то же самое («следует, должен по моральному долгу»), но звучит чуть более формально и книжно: You ought to apologise to her. После ought всегда стоит to, а после should — никогда.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["should + глагол", "You should get more sleep.", "Тебе следует больше спать."], audio: ["You should get more sleep."] },
            { cells: ["ought to + глагол", "You ought to apologise to her.", "Тебе следует извиниться перед ней."], audio: ["You ought to apologise to her."] },
            { cells: ["shouldn't + глагол", "You shouldn't eat so much fast food.", "Тебе не следует есть столько фастфуда."], audio: ["You shouldn't eat so much fast food."] },
            { cells: ["ought to для he / she", "He ought to study more.", "Ему следует больше заниматься."], audio: ["He ought to study more."] },
            { cells: ["Вопрос со should", "Should I talk to my parents?", "Мне стоит поговорить с родителями?"], audio: ["Should I talk to my parents?"] },
            { cells: ["Отрицание oughtn't to", "You oughtn't to worry so much.", "Тебе не следует так переживать."], audio: ["You oughtn't to worry so much."] },
          ],
        ),
        note(
          "Сравни формы: should + глагол (без to) — You should see a doctor. Ought to + глагол (с to) — You ought to see a doctor. Оба глагола не меняются по лицам: He should…, He ought to… (без -s). Should и ought to мягче, чем must: must — строгое правило или необходимость, а should / ought to — дружеский совет.",
        ),
        list([
          "You should get more sleep. — Тебе следует больше спать.",
          "You ought to apologise to her. — Тебе следует извиниться перед ней.",
          "You shouldn't eat so much fast food. — Тебе не стоит есть столько фастфуда.",
          "He ought to study more. — Ему следует больше заниматься.",
          "Should I talk to my parents? — Yes, you should. — Мне стоит поговорить с родителями? — Да, стоит.",
        ]),
        quiz(
          [
            q("You look tired. You ___ get more sleep.", ["should to", "should", "shoulds", "are should"], 1, "should + глагол без to: You should get more sleep."),
            q("You ___ apologise to her — she is your friend.", ["ought to", "ought", "ought to apologising", "are ought to"], 0, "После ought всегда ставим to + глагол: You ought to apologise."),
            q("Which sentence with ought to is grammatically correct?", ["He ought study more.", "He oughts to study more.", "He ought to studying more.", "He ought to study more."], 3, "ought to + глагол в начальной форме, без -s: He ought to study more."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши совет с ought to",
          "write",
          "~2 мин",
          "Замени should на ought to, сохранив смысл:\n1. You should apologise to her.\n2. You should get more sleep.\n3. He should study more.\n4. You shouldn't worry so much.",
          { answer: "1. You ought to apologise to her.\n2. You ought to get more sleep.\n3. He ought to study more.\n4. You oughtn't to worry so much." },
        ),
        task(
          "speak-1",
          "Советы другу",
          "speak",
          "~2 мин",
          "Послушай примеры и дай вслух 4 совета (should / ought to) другу, который: много сидит за компьютером, мало спит, боится говорить по-английски, часто ссорится с родителями.",
          { audio: ["You should take breaks from the computer.", "You ought to get more sleep.", "You should practise English every day.", "You ought to talk to your parents calmly."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. You should to see a doctor.\n2. He ought study more.\n3. She shoulds apologise to her friend.\n4. They ought to studying more.",
          { answer: "1. You should see a doctor.\n2. He ought to study more.\n3. She should apologise to her friend.\n4. They ought to study more." },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-02",
      title: "Had better + инфинитив: срочный совет или предупреждение",
      summary: "Используем had better + инфинитив без to для срочного совета и предупреждения о последствиях.",
      blocks: [
        p(
          "Конструкция had better + инфинитив без to означает «лучше бы, следует» и используется, когда совет срочный и если его не выполнить, будет плохо. Форма had одинакова для всех лиц, а в разговорной речи мы обычно сокращаем: I'd better, you'd better, he'd better, we'd better, they'd better. Пример: You had better hurry, or you'll miss the bus.",
        ),
        table(
          ["Ситуация", "Совет с had better", "Последствие, если не сделать"],
          [
            { cells: ["Опаздываешь на автобус", "You'd better hurry.", "…or you'll miss the bus."], audio: ["You'd better hurry, or you'll miss the bus."] },
            { cells: ["Общий секрет", "We'd better not tell anyone.", "……"], audio: ["We'd better not tell anyone."] },
            { cells: ["Плохо себя чувствуешь", "You'd better see a doctor.", "…or it will get worse."], audio: ["You'd better see a doctor."] },
            { cells: ["Собирается дождь", "She'd better take an umbrella.", "…or she'll get wet."], audio: ["She'd better take an umbrella."] },
            { cells: ["Можно опоздать на поезд", "They'd better leave now.", "…or they'll be late."], audio: ["They'd better leave now."] },
          ],
        ),
        note(
          "Три правила: 1) после had better — глагол без to: You'd better hurry. (не You'd better to hurry). 2) Отрицание — had better not + глагол: We'd better not tell anyone. (не hadn't better). 3) Несмотря на слово had, речь идёт о настоящем или будущем, а не о прошлом. Had better звучит настойчивее, чем should, потому что предупреждает о последствиях.",
        ),
        list([
          "You'd better hurry, or you'll miss the bus. — Тебе лучше поторопиться, иначе опоздаешь на автобус.",
          "We'd better not tell anyone. — Нам лучше никому не рассказывать.",
          "You'd better see a doctor. — Тебе лучше показаться врачу.",
          "She'd better take an umbrella. — Ей лучше взять зонт.",
          "They'd better leave now, or they'll be late. — Им лучше выйти сейчас, иначе они опоздают.",
        ]),
        quiz(
          [
            q("You ___ hurry, or you'll miss the bus.", ["had better to", "had better", "have better", "had better not"], 1, "had better + глагол без to: You had better hurry."),
            q("It's a secret. We'd better ___ tell anyone.", ["not", "don't", "not to", "no"], 0, "Отрицание: had better not + глагол — We'd better not tell anyone."),
            q("Which sentence warns a friend about a bad consequence correctly?", ["You'd better to see a doctor.", "You'd better seeing a doctor.", "You'd better not see a doctor.", "You'd better see a doctor — you don't look well."], 3, "had better + глагол без to: You'd better see a doctor — you don't look well."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Срочные советы с had better",
          "write",
          "~3 мин",
          "Напиши совет с had better (или had better not) для каждой ситуации:\n1. Your friend is going to be late for school.\n2. The film starts in ten minutes, and you are still at home.\n3. It's a secret.\n4. Your friend feels sick.",
          { answer: "Образец: 1. You'd better get up now, or you'll be late for school.\n2. We'd better leave now, or we'll miss the beginning of the film.\n3. We'd better not tell anyone.\n4. You'd better see a doctor." },
        ),
        task(
          "speak-1",
          "Предупреди друга",
          "speak",
          "~2 мин",
          "Послушай примеры и произнеси вслух 4 предупреждения с had better: об опоздании, о дожде, о контрольной и о секрете.",
          { audio: ["You'd better hurry, or you'll miss the bus.", "You'd better take an umbrella — it's going to rain.", "You'd better study, or you'll fail the test.", "We'd better not tell anyone about the party."] },
        ),
        task(
          "check-1",
          "Исправь ошибки с had better",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. You'd better to hurry.\n2. We hadn't better tell anyone.\n3. She'd better takes an umbrella.\n4. They'd better not to be late.",
          { answer: "1. You'd better hurry.\n2. We'd better not tell anyone.\n3. She'd better take an umbrella.\n4. They'd better not be late." },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-03",
      title: "Why don't you…? и How about…?: предложения и советы",
      summary: "Учимся мягко предлагать и советовать с помощью вопросов Why don't you…?, How about…? и Why not…?",
      blocks: [
        p(
          "Вопросы — очень вежливый способ дать совет. Why don't you + глагол без to…? буквально значит «почему бы тебе не…?», а How about + глагол с -ing…? — «как насчёт того, чтобы…?». Есть и короткий вариант Why not + глагол…?: Why not ask your teacher? Все эти фразы звучат мягко, не как приказ, и хорошо подходят для дружеского разговора.",
        ),
        table(
          ["Фраза", "Схема", "Пример", "Перевод"],
          [
            { cells: ["Why don't you…?", "Why don't you + глагол…?", "Why don't you talk to your parents?", "Почему бы тебе не поговорить с родителями?"], audio: ["Why don't you talk to your parents?"] },
            { cells: ["How about…?", "How about + V-ing…?", "How about joining a sports club?", "Как насчёт того, чтобы записаться в спортивный клуб?"], audio: ["How about joining a sports club?"] },
            { cells: ["Why not…?", "Why not + глагол…?", "Why not ask your teacher for help?", "Почему бы не попросить учителя о помощи?"], audio: ["Why not ask your teacher for help?"] },
            { cells: ["How about + существительное", "How about + сущ. / местоимение", "How about a cup of tea?", "Как насчёт чашки чая?"], audio: ["How about a cup of tea?"] },
            { cells: ["Совет с перерывом", "Why don't you + глагол", "Why don't you take a break?", "Почему бы тебе не сделать перерыв?"], audio: ["Why don't you take a break?"] },
          ],
        ),
        note(
          "Главное различие: после Why don't you и Why not — глагол без to (Why don't you talk…? не to talk), а после How about — глагол с -ing (How about joining…? не to join / join). Ответ на такой совет: That's a good idea, thanks! / Good idea! / I'm not sure about that. / Maybe later.",
        ),
        list([
          "Why don't you talk to your parents about it? — Почему бы тебе не поговорить об этом с родителями?",
          "How about joining a sports club? — Как насчёт того, чтобы записаться в спортивный клуб?",
          "Why not ask your teacher for help? — Почему бы не попросить учителя о помощи?",
          "Why don't you take a break? You look tired. — Почему бы тебе не сделать перерыв? Ты выглядишь усталым.",
          "How about going to the cinema tonight? — Как насчёт сходить сегодня в кино?",
        ]),
        quiz(
          [
            q("Why don't you ___ to your parents about it?", ["talking", "to talk", "talks", "talk"], 3, "После Why don't you — глагол без to: Why don't you talk…?"),
            q("How about ___ a sports club?", ["joining", "join", "to join", "joins"], 0, "После How about — глагол с -ing: How about joining a sports club?"),
            q("Ты хочешь мягко предложить другу взять перерыв. Выбери правильную фразу.", ["Why you don't take a break?", "Why don't you take a break?", "Why don't you to take a break?", "How about take a break?"], 1, "Правильный порядок слов: Why don't you + глагол без to — Why don't you take a break?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай совет тремя способами",
          "write",
          "~3 мин",
          "Для каждой ситуации напиши три совета: с Why don't you…?, How about…? и Why not…?\n1. Друг не может заснуть перед экзаменом.\n2. Подруга хочет найти новых друзей.\n3. Друг устал от домашней работы.",
          { answer: "Образец: 1. Why don't you turn off your phone an hour before bed? How about drinking some warm milk? Why not go to bed earlier?\n2. Why don't you join a club? How about signing up for a sports team? Why not invite your classmates to the cinema?\n3. Why don't you take a break? How about going for a walk? Why not ask your parents for help?" },
        ),
        task(
          "speak-1",
          "Мягкие советы вслух",
          "speak",
          "~2 мин",
          "Послушай примеры и предложи вслух по два совета друзьям в ситуациях: «Я не понимаю новую тему», «Я поссорился с другом», «У меня нет времени на спорт».",
          { audio: ["Why don't you ask your teacher for help?", "How about watching a video lesson?", "Why don't you talk to your friend?", "How about joining a sports club?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. Why you don't talk to your teacher?\n2. How about to join a sports club?\n3. Why don't you to take a break?\n4. How about go to the cinema?",
          { answer: "1. Why don't you talk to your teacher?\n2. How about joining a sports club?\n3. Why don't you take a break?\n4. How about going to the cinema?" },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-04",
      title: "If I were you, I would…: вежливый совет",
      summary: "Даём советы с конструкцией If I were you, I would… / I wouldn't… и учимся отвечать на них.",
      blocks: [
        p(
          "If I were you, I would + инфинитив — ещё один вежливый способ дать совет: «На твоём месте я бы…». Это second conditional, поэтому в части с if стоит were, а в главной части — would + глагол без to. Отрицательный совет: If I were you, I wouldn't… В разговорной речи часто звучит сокращение I'd: If I were you, I'd ask the teacher for help.",
        ),
        table(
          ["Проблема", "Совет", "Перевод"],
          [
            { cells: ["I can't understand this rule.", "If I were you, I would ask the teacher.", "На твоём месте я бы спросил учителя."], audio: ["If I were you, I would ask the teacher."] },
            { cells: ["I'm afraid to speak English.", "If I were you, I would practise a little every day.", "На твоём месте я бы практиковался понемногу каждый день."], audio: ["If I were you, I would practise a little every day."] },
            { cells: ["I lost my friend's book.", "If I were you, I wouldn't hide it. I'd tell the truth.", "На твоём месте я бы не скрывал. Я бы сказал правду."], audio: ["If I were you, I wouldn't hide it. I'd tell the truth."] },
            { cells: ["I don't know what to choose.", "If I were you, I would talk to your parents.", "На твоём месте я бы поговорил с родителями."], audio: ["If I were you, I would talk to your parents."] },
            { cells: ["I can't fall asleep before exams.", "If I were you, I'd turn off my phone an hour before bed.", "На твоём месте я бы выключал телефон за час до сна."], audio: ["If I were you, I'd turn off my phone an hour before bed."] },
          ],
        ),
        note(
          "Запомни формулу: If I were you, I would + глагол (без to) / I wouldn't + глагол. Ошибки: If I was you… (на экзамене — were), If I were you, I will… (нужно would), I would to… (без to). Этот совет звучит мягче, чем You must…, и личнее, чем You should…, потому что ты как будто ставишь себя на место друга.",
        ),
        list([
          "If I were you, I would ask the teacher for help. — На твоём месте я бы попросил учителя о помощи.",
          "If I were you, I wouldn't give up. — На твоём месте я бы не сдавался.",
          "If I were you, I'd apologise to her. — На твоём месте я бы извинился перед ней.",
          "If I were you, I wouldn't worry about it. — На твоём месте я бы об этом не переживал.",
          "If I were you, I would get more sleep. — На твоём месте я бы больше спал.",
        ]),
        quiz(
          [
            q("I can't understand this rule. — If I ___ you, I would ask the teacher.", ["am", "was", "were", "will be"], 2, "Устойчивая конструкция для совета: If I were you…."),
            q("If I were you, I ___ tell anyone about it.", ["don't", "wouldn't", "won't", "didn't"], 1, "Отрицательный совет: If I were you, I wouldn't tell anyone."),
            q("«Я бы на твоём месте извинился». Выбери правильный вариант.", ["If I were you, I will apologise.", "If I am you, I would apologise.", "If I were you, I would to apologise.", "If I were you, I would apologise."], 3, "If I were you, I would + глагол без to: I would apologise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Советы с If I were you",
          "write",
          "~3 мин",
          "Дай совет с If I were you, I would / I wouldn't для каждой ситуации:\n1. I'm always late for school.\n2. I can't fall asleep before exams.\n3. I spent all my pocket money.\n4. My friend doesn't want to talk to me.",
          { answer: "Образец: 1. If I were you, I would go to bed earlier and set two alarms.\n2. If I were you, I wouldn't use my phone in bed.\n3. If I were you, I would make a budget and save a little every week.\n4. If I were you, I would talk to your friend and ask what's wrong." },
        ),
        task(
          "speak-1",
          "На твоём месте я бы…",
          "speak",
          "~2 мин",
          "Послушай примеры и произнеси вслух 4 совета с If I were you, I would… / I wouldn't… своим друзьям или родственникам.",
          { audio: ["If I were you, I would talk to your teacher.", "If I were you, I wouldn't worry about it.", "If I were you, I'd get more sleep.", "If I were you, I wouldn't give up."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. If I was you, I would ask the teacher.\n2. If I were you, I will talk to her.\n3. If I were you, I would to apologise.\n4. If I were you, I don't worry about it.",
          { answer: "1. If I were you, I would ask the teacher.\n2. If I were you, I would talk to her.\n3. If I were you, I would apologise.\n4. If I were you, I wouldn't worry about it." },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-05",
      title: "Описываю проблемы и трудности",
      summary: "Учимся говорить о трудностях и стрессе: have a problem with, find it difficult to, be stressed out, be in trouble, deal with.",
      blocks: [
        p(
          "Чтобы получить хороший совет, нужно сначала понятно описать проблему. Для этого используем устойчивые выражения: have a problem with something, find it difficult to do something, have difficulty doing something, be stressed out, be in trouble, get into trouble, worry about something, deal with / cope with a problem. Например: I have a problem with maths. I find it difficult to remember new words.",
        ),
        table(
          ["Ситуация", "Выражение", "Пример"],
          [
            { cells: ["Трудность с предметом", "have a problem with", "I have a problem with maths."], audio: ["I have a problem with maths."] },
            { cells: ["Трудно что-то делать", "find it difficult to + глагол", "I find it difficult to remember new words."], audio: ["I find it difficult to remember new words."] },
            { cells: ["Стресс перед экзаменом", "be stressed out", "I'm stressed out before exams."], audio: ["I'm stressed out before exams."] },
            { cells: ["Неприятности", "be in trouble / get into trouble", "He is in trouble at school."], audio: ["He is in trouble at school."] },
            { cells: ["Справляться с проблемой", "deal with / cope with", "How do you deal with stress?"], audio: ["How do you deal with stress?"] },
            { cells: ["Беспокойство", "worry about", "I worry about my test."], audio: ["I worry about my test."] },
          ],
        ),
        note(
          "Запомни модели: find it difficult to do something (не find difficult to do); have difficulty (in) doing something — I have difficulty remembering new words; be stressed out — I'm stressed out (не I have stress out); deal – dealt – dealt with something; cope with a difficult situation. Слово problem исчисляемое: a problem, problems. А вот advice неисчисляемое: нельзя сказать advices или an advice — только some advice / a piece of advice.",
        ),
        list([
          "I have a problem with maths. — У меня проблемы с математикой.",
          "I find it difficult to remember new words. — Мне трудно запоминать новые слова.",
          "I'm stressed out before exams. — Я в стрессе перед экзаменами.",
          "He is in trouble at school. — У него неприятности в школе.",
          "How do you deal with stress? — Как ты справляешься со стрессом?",
          "Don't worry about the test — you'll be fine. — Не волнуйся из-за теста — всё будет хорошо.",
        ]),
        quiz(
          [
            q("I ___ remembering new words. Can you help me?", ["have difficult", "have difficulty", "find difficult", "am difficulty"], 1, "have difficulty + V-ing: I have difficulty remembering new words."),
            q("Don't worry — we can ___ this problem together.", ["deal", "deal with", "deal to", "deal for"], 1, "deal with a problem — справляться с проблемой, разбираться с ней."),
            q("He didn't do his homework three times, so he ___ at school now.", ["is in trouble", "deals with", "copes with", "is on trouble"], 0, "be in trouble — быть в неприятностях, иметь проблемы: He is in trouble at school."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши три проблемы",
          "write",
          "~3 мин",
          "Опиши три проблемы, которые бывают у учеников (учёба, стресс, отношения с друзьями). Используй have a problem with, find it difficult to, be stressed out, be in trouble.",
          { answer: "Образец: 1. I have a problem with chemistry. I find it difficult to understand the formulas. 2. I'm stressed out before exams and I can't sleep. 3. My friend is in trouble because he argues with his teacher." },
        ),
        task(
          "speak-1",
          "Как ты справляешься с трудностями?",
          "speak",
          "~2 мин",
          "Послушай примеры и расскажи вслух о трёх своих трудностях и о том, как ты с ними справляешься (deal with / cope with).",
          { audio: ["I have difficulty remembering new words.", "I'm sometimes stressed out before tests.", "I deal with stress by playing sport.", "I find it difficult to get up early."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании проблем",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. I find difficult to remember new words.\n2. She is stress out before exams.\n3. He is on trouble at school.\n4. How do you deal stress?",
          { answer: "1. I find it difficult to remember new words.\n2. She is stressed out before exams.\n3. He is in trouble at school.\n4. How do you deal with stress?" },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-06",
      title: "Выражаю сочувствие и поддержку",
      summary: "Учимся сочувствовать и поддерживать: I'm sorry to hear that, That sounds difficult, Don't worry, you'll be fine.",
      blocks: [
        p(
          "Когда друг рассказывает о проблеме, важно сначала отреагировать на неё с сочувствием, а уже потом давать совет. Универсальные фразы: I'm sorry to hear that. (Мне жаль это слышать.) That sounds difficult. (Звучит тяжело.) I know how you feel. (Я понимаю, как ты себя чувствуешь.) Don't worry, you'll be fine. (Не волнуйся, всё будет хорошо.)",
        ),
        table(
          ["Ситуация друга", "Сочувствие", "Поддержка"],
          [
            { cells: ["Провалил тест", "I'm sorry to hear that.", "Don't worry, you'll be fine. You can try again."], audio: ["I'm sorry to hear that.", "Don't worry, you'll be fine."] },
            { cells: ["Болеет", "That sounds difficult.", "I hope you feel better soon."], audio: ["That sounds difficult.", "I hope you feel better soon."] },
            { cells: ["Поссорился с другом", "I know how you feel.", "It's not the end of the world. You'll make up soon."], audio: ["I know how you feel.", "It's not the end of the world."] },
            { cells: ["Волнуется перед экзаменом", "I understand. Exams are stressful.", "Take a deep breath. You'll do great!"], audio: ["Take a deep breath. You'll do great!"] },
            { cells: ["Потерял телефон", "Oh no! That's terrible.", "Can I help you? / I'm here if you need me."], audio: ["Oh no! That's terrible.", "I'm here if you need me."] },
          ],
        ),
        note(
          "Полезные фразы поддержки: I'm sorry to hear that. (не I'm sorry to hearing that), That sounds difficult / terrible / awful. Poor you! I know how you feel. Don't worry, you'll be fine. I'm sure you'll pass! You can do it! I'm here if you need me. Look on the bright side. It's not the end of the world. Remember: после Don't worry используем will — you'll be fine.",
        ),
        list([
          "I'm sorry to hear that. — Мне жаль это слышать.",
          "That sounds difficult. — Звучит тяжело.",
          "Don't worry, you'll be fine. — Не волнуйся, всё будет хорошо.",
          "I know how you feel. — Я понимаю, как ты себя чувствуешь.",
          "It's not the end of the world. — Это не конец света.",
          "I know it's hard, but it's worth trying. — Я знаю, это трудно, но стоит попробовать.",
          "Look on the bright side: you've got another chance. — Посмотри на это с хорошей стороны: у тебя есть ещё один шанс.",
        ]),
        quiz(
          [
            q("— I failed my maths test yesterday. — ___", ["That's a good idea!", "You're welcome.", "I'm sorry to hear that.", "Never mind, it's my fault."], 2, "Сочувствие в ответ на плохую новость: I'm sorry to hear that."),
            q("A friend says: «I'm really worried about tomorrow's exam.» Which reply shows support?", ["You should have studied more.", "Don't worry, you'll be fine. I know how you feel.", "That's not my problem.", "Yes, you will probably fail."], 1, "Поддержка: Don't worry, you'll be fine. I know how you feel."),
            q("Which phrase is grammatically correct for showing sympathy?", ["I'm sorry to hearing that.", "I'm sorry hear that.", "I'm sorry for hear that.", "I'm sorry to hear that."], 3, "Устойчивая фраза: I'm sorry to hear that."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Подбери сочувствие",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три ситуации. Для каждой выбери подходящую фразу сочувствия или поддержки: I'm sorry to hear that. / That sounds difficult. / Don't worry, you'll be fine.",
          { audio: ["I lost my favourite headphones on the bus.", "I have a terrible headache and a high temperature.", "I'm really nervous about my English test tomorrow."], answer: "1. I'm sorry to hear that.\n2. That sounds difficult. I hope you feel better soon.\n3. Don't worry, you'll be fine." },
        ),
        task(
          "speak-1",
          "Сочувствие и поддержка вслух",
          "speak",
          "~2 мин",
          "Послушай примеры и отреагируй вслух на три ситуации друга: он не сдал экзамен по вождению, он поссорился с лучшим другом, он не выспался перед контрольной.",
          { audio: ["I'm sorry to hear that.", "That sounds difficult. I know how you feel.", "Don't worry, you'll be fine.", "It's not the end of the world — you can try again."] },
        ),
        task(
          "write-1",
          "Ответь другу",
          "write",
          "~3 мин",
          "Друг написал: «I'm really stressed out. I have three tests this week and I can't sleep.» Напиши ответ из 3–4 предложений: вырази сочувствие, поддержи и дай один совет.",
          { answer: "Образец: I'm sorry to hear that — three tests in one week sounds really difficult. Don't worry, you'll be fine! Why don't you make a small study plan and take breaks? I'm here if you need me." },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-07",
      title: "Реагирую на совет: соглашаюсь, благодарю или вежливо отказываюсь",
      summary: "Учимся по-разному реагировать на совет: принимать его, благодарить или вежливо отказываться.",
      blocks: [
        p(
          "Совет — это ещё не приказ, поэтому на него можно согласиться, поблагодарить или вежливо отказаться. Согласие: That's a good idea, thanks! / Good idea! / You're right, I'll do that. / Sounds good! Благодарность: Thanks, I'll try that. / Thanks for your advice. Вежливый отказ: I'm not sure about that. / Thanks, but I'd rather do it myself. / I see your point, but I don't think it will work.",
        ),
        table(
          ["Реакция", "Фразы", "Пример в диалоге"],
          [
            { cells: ["Согласие", "That's a good idea, thanks! / Good idea!", "— Why don't you ask your teacher? — That's a good idea, thanks!"], audio: ["That's a good idea, thanks!"] },
            { cells: ["Согласие с планом", "You're right, I'll do that. / Sounds good!", "— You should get more sleep. — You're right, I'll do that."], audio: ["You're right, I'll do that."] },
            { cells: ["Благодарность", "Thanks, I'll try that. / Thanks for your advice.", "— How about joining a club? — Thanks, I'll try that."], audio: ["Thanks, I'll try that."] },
            { cells: ["Вежливое сомнение", "I'm not sure about that.", "— Why don't you talk to her? — I'm not sure about that."], audio: ["I'm not sure about that."] },
            { cells: ["Вежливый отказ", "Thanks, but I'd rather do it myself.", "— Let me help you. — Thanks, but I'd rather do it myself."], audio: ["Thanks, but I'd rather do it myself."] },
            { cells: ["Отказ с объяснением", "I see your point, but…", "— How about joining the club? — I see your point, but I'm too busy this year."], audio: ["I see your point, but I'm too busy this year."] },
          ],
        ),
        note(
          "Конструкция I'd rather + глагол без to означает «я бы предпочёл»: I'd rather do it myself. (не I'd rather to do / doing). Вежливый отказ всегда начинается с благодарности или мягкого согласия: Thanks, but… / I see your point, but… / That's true, but…. Грубое «No» или «I don't want» в ответ на совет звучит невежливо.",
        ),
        list([
          "— Why don't you talk to your parents? — That's a good idea, thanks! I'll do that.",
          "— You should get more sleep. — You're right. Thanks, I'll try that.",
          "— How about joining a sports club? — I'm not sure about that. I'm quite busy this year.",
          "— Let me carry your bag. — Thanks, but I'd rather do it myself.",
          "— How about going to the cinema? — I see your point, but I'd rather stay at home tonight.",
        ]),
        quiz(
          [
            q("— Why don't you talk to your parents? — ___ I'll do that.", ["I'm sorry to hear that.", "That's a good idea, thanks.", "You're welcome.", "It's not the end of the world."], 1, "Согласие с советом и благодарность: That's a good idea, thanks."),
            q("— How about joining a sports club? — ___ I'm too busy this year.", ["Thanks, but I'd rather not — I'm too busy this year.", "That's a good idea, thanks! I'll join it today.", "Don't worry, you'll be fine.", "You're right, I'll do it now."], 0, "Вежливый отказ с причиной: Thanks, but I'd rather not — I'm too busy this year."),
            q("Друг вежливо отказывается от совета. Выбери грамматически правильную фразу.", ["Thanks, but I'd rather to do it myself.", "Thanks, but I'd rather doing it myself.", "Thanks, but I'd rather did it myself.", "Thanks, but I'd rather do it myself."], 3, "I'd rather + глагол без to: I'd rather do it myself."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три реакции на совет",
          "write",
          "~3 мин",
          "На каждый совет напиши три реакции: согласие, благодарность и вежливый отказ:\n1. You should join a sports club.\n2. Why don't you talk to your teacher?",
          { answer: "Образец: 1. That's a good idea, thanks! / Thanks, I'll try that. / I'm not sure about that — I don't have much free time.\n2. Good idea, I'll do that. / Thanks for your advice. / I see your point, but I'd rather solve it myself." },
        ),
        task(
          "speak-1",
          "Согласись или откажись вежливо",
          "speak",
          "~2 мин",
          "Послушай примеры реакций и повтори их вслух с подходящей интонацией. Затем отреагируй на совет «Why don't you get up earlier?» — сначала согласием, потом вежливым отказом.",
          { audio: ["That's a good idea, thanks!", "You're right, I'll do that.", "Thanks, but I'd rather do it myself.", "I'm not sure about that.", "I see your point, but I don't think it will work."] },
        ),
        task(
          "listen-1",
          "Согласие или отказ?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай ответы на советы. Определи, соглашается человек или вежливо отказывается.",
          { audio: ["That's a good idea, thanks! I'll try that.", "Thanks, but I'd rather do it myself.", "You're right, I'll do that.", "I'm not sure about that — I need to think."], answer: "1. Согласие.\n2. Вежливый отказ.\n3. Согласие.\n4. Сомнение / вежливый отказ." },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-08",
      title: "Разыгрываю диалог «Проблема и совет»",
      summary: "Строим диалог из 6–8 реплик: описываем проблему, сочувствуем, советуем и реагируем на совет.",
      blocks: [
        p(
          "Диалог «Проблема и совет» состоит из четырёх шагов: 1) человек описывает проблему (I can't…, I have a problem with…, I'm stressed out because…); 2) собеседник выражает сочувствие (I'm sorry to hear that. That sounds difficult.); 3) собеседник даёт совет (Why don't you…? / You should… / How about…? / If I were you, I would… / You'd better…); 4) первый реагирует на совет (That's a good idea, thanks! / I'm not sure about that.) и благодарит.",
        ),
        list(
          [
            "1) Проблема: I can't fall asleep before exams. / I have a problem with my friend. / I'm really stressed out.",
            "2) Сочувствие: I'm sorry to hear that. / That sounds difficult. / I know how you feel.",
            "3) Совет: Why don't you turn off your phone an hour before bed? / You should… / If I were you, I would…",
            "4) Реакция: That's a good idea, thanks! / I'm not sure about that. / Thanks, I'll try that.",
            "5) Благодарность и завершение: Thanks for your advice! / Thanks, I'll let you know how it goes.",
          ],
          true,
        ),
        table(
          ["Этап диалога", "Полезные фразы", "Пример"],
          [
            { cells: ["Проблема", "I can't… / I have a problem with… / I'm stressed out because…", "I can't fall asleep before exams."], audio: ["I can't fall asleep before exams."] },
            { cells: ["Сочувствие", "I'm sorry to hear that. / That sounds difficult.", "That sounds difficult. I know how you feel."], audio: ["That sounds difficult. I know how you feel."] },
            { cells: ["Совет", "Why don't you…? / You should… / If I were you, I would…", "Why don't you turn off your phone an hour before bed?"], audio: ["Why don't you turn off your phone an hour before bed?"] },
            { cells: ["Второй совет", "You could also… / How about…?", "You could also drink some warm milk and read a book."], audio: ["You could also drink some warm milk and read a book."] },
            { cells: ["Реакция", "That's a good idea, thanks! / I'm not sure about that.", "That's a good idea, thanks! I'll try that."], audio: ["That's a good idea, thanks! I'll try that."] },
            { cells: ["Завершение", "Thanks for your advice! / I'll let you know how it goes.", "Thanks for your advice! I'll let you know how it goes."], audio: ["Thanks for your advice! I'll let you know how it goes."] },
          ],
        ),
        note(
          "В диалоге старайся не повторять один и тот же совет: используй разные структуры (Why don't you…? → You should… → How about…? → If I were you…). И обязательно реагируй на совет собеседника — иначе диалог получится односторонним. Обрати внимание: «перед сном» и «перед экзаменами» говорят без артикля — before bed, before exams.",
        ),
        quiz(
          [
            q("— I can't fall asleep before exams. — ___", ["You're welcome.", "Why don't you turn off your phone an hour before bed?", "I'm sorry to hear that, but it's my problem.", "That's a good idea, thanks!"], 1, "Совет в ответ на проблему: Why don't you turn off your phone an hour before bed?"),
            q("Which reply accepts the advice politely?", ["I'm not sure about that.", "Thanks, but I'd rather do it myself.", "That's a good idea, thanks! I'll try it.", "I'm sorry to hear that."], 2, "Согласие с советом: That's a good idea, thanks! I'll try it."),
            q("В диалоге друг говорит: «I'm really stressed out.» Что лучше сказать в ответ, чтобы выразить сочувствие?", ["That's a good idea, thanks.", "You should have known.", "How about not being stressed?", "That sounds difficult. I know how you feel."], 3, "Сочувствие и поддержка: That sounds difficult. I know how you feel."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог",
          "speak",
          "~3 мин",
          "Разыграй вслух диалог из 6–8 реплик «Проблема и совет»: друг не может заснуть перед экзаменами. Используй сочувствие, два разных совета и реакцию на них. Озвучь обе роли, меняя голос.",
          { audio: ["I can't fall asleep before exams. I'm really stressed out.", "I'm sorry to hear that. That sounds difficult.", "Why don't you turn off your phone an hour before bed?", "You could also drink some warm milk and read a book.", "That's a good idea, thanks! I'll try that.", "Thanks for your advice! I'll let you know how it goes."] },
        ),
        task(
          "write-1",
          "Диалог о проблеме с другом",
          "write",
          "~4 мин",
          "Придумай и запиши диалог из 6–8 реплик на другую тему: проблемы с учёбой, с друзьями или со спортом. Используй фразы для сочувствия, совета и реакции на совет.",
          { answer: "Образец:\n— I have a problem with my English homework. I find it difficult to understand this rule.\n— That sounds difficult. I know how you feel.\n— What should I do?\n— Why don't you ask your teacher for help?\n— I'm not sure about that. I'm afraid to ask.\n— If I were you, I would watch a video lesson first and then ask.\n— That's a good idea, thanks! I'll try that." },
        ),
        task(
          "check-1",
          "Исправь ошибки в диалоге",
          "check",
          "~3 мин",
          "В репликах диалога есть ошибки. Исправь:\n1. — Why don't you to talk to her? — I'm not sure about that.\n2. — You should to take a break. — Thanks, I'll try that.\n3. — I'm sorry to hearing that. — Thanks.\n4. — How about join a sports club? — That's a good idea, thanks!",
          { answer: "1. — Why don't you talk to her? — I'm not sure about that.\n2. — You should take a break. — Thanks, I'll try that.\n3. — I'm sorry to hear that. — Thanks.\n4. — How about joining a sports club? — That's a good idea, thanks!" },
        ),
      ],
    },
    {
      itemId: "b1b-advice-problems-09",
      title: "Пишу короткое письмо-совет другу",
      summary: "Собираем всё вместе: пишем короткое письмо-совет другу (5–6 предложений) с сочувствием, советами и поддержкой.",
      blocks: [
        p(
          "Письмо-совет другу — это короткий дружеский текст из 5–6 предложений. Структура такая: приветствие (Hi Kate!), сочувствие в связи с проблемой (I'm sorry you're worried about the test.), 2 совета с разными конструкциями (You should…, Why don't you…?, If I were you, I would…), поддержка (Don't worry, you'll be fine!) и прощание (Take care, Alex).",
        ),
        list(
          [
            "1) Приветствие: Hi Kate! / Dear Ann,",
            "2) Сочувствие: I'm sorry you're worried about the test. / I'm sorry to hear that you have problems with…",
            "3) Совет 1: You should make a study plan and revise a little every day.",
            "4) Совет 2: Why don't you ask your teacher for extra materials? / If I were you, I would…",
            "5) Поддержка: Don't worry, you'll be fine! I'm sure you'll pass.",
            "6) Прощание: Take care, / Best wishes, + твоё имя.",
          ],
          true,
        ),
        table(
          ["Часть письма", "Полезные фразы", "Пример"],
          [
            { cells: ["Приветствие", "Hi…! / Dear…,", "Hi Kate!"], audio: ["Hi Kate!"] },
            { cells: ["Сочувствие", "I'm sorry you're worried about… / I'm sorry to hear that…", "I'm sorry you're worried about the test."], audio: ["I'm sorry you're worried about the test."] },
            { cells: ["Совет со should", "You should + глагол", "You should make a study plan and revise a little every day."], audio: ["You should make a study plan and revise a little every day."] },
            { cells: ["Совет с Why don't you", "Why don't you + глагол…?", "Why don't you ask your teacher for extra materials?"], audio: ["Why don't you ask your teacher for extra materials?"] },
            { cells: ["Совет с If I were you", "If I were you, I would + глагол", "If I were you, I would turn off your phone while you study."], audio: ["If I were you, I would turn off your phone while you study."] },
            { cells: ["Поддержка и прощание", "Don't worry, you'll be fine! / Take care,", "Don't worry, you'll be fine! Take care, Alex"], audio: ["Don't worry, you'll be fine! Take care, Alex"] },
          ],
        ),
        note(
          "Проверь письмо перед отправкой: после should — глагол без to (You should make…), после Why don't you — глагол без to (Why don't you ask…), после If I were you, I would — глагол без to. Слово advice неисчисляемое: нельзя сказать advices или an advice — только some advice / a piece of advice. В дружеском письме уместны сокращения: you're, don't, I'd, I'll.",
        ),
        quiz(
          [
            q("Choose the best opening for a letter of advice to a friend who is worried about a test.", ["I'm sorry to hear that, but I don't care.", "I'm sorry you're worried about the test.", "You must pass the test.", "I'm writing to ask you for advice."], 1, "Дружеское письмо-совет начинается с сочувствия: I'm sorry you're worried about the test."),
            q("Which sentence gives advice correctly in a letter to a friend?", ["You should to make a study plan.", "You should making a study plan.", "You should make a study plan and revise a little every day.", "You should can make a study plan."], 2, "should + глагол без to и без второго модального: You should make a study plan…"),
            q("Choose the best closing for a friendly letter of advice.", ["Yours faithfully,", "Dear Sir or Madam,", "I am writing to complain…", "Take care, and good luck!"], 3, "Дружеское завершение: Take care, and good luck! Остальные варианты — формальные или из письма-жалобы."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши письмо-совет",
          "write",
          "~6 мин",
          "Напиши письмо-совет другу из 5–6 предложений. Ситуация: друг волнуется из-за контрольной по английскому и не знает, как готовиться. Используй сочувствие, два разных совета (should, Why don't you…?, If I were you…) и слова поддержки.",
          { answer: "Образец: Hi Kate! I'm sorry you're worried about the English test. You should make a study plan and revise a little every day. Why don't you ask your teacher for extra exercises? If I were you, I would also watch films in English to hear the language. Don't worry, you'll be fine! Take care, Alex" },
        ),
        task(
          "speak-1",
          "Прочитай письмо вслух",
          "speak",
          "~3 мин",
          "Прочитай своё письмо вслух, как будто говоришь с другом. Постарайся передать голосом сочувствие и поддержку. Затем перескажи его содержание своими словами.",
          { audio: ["I'm sorry you're worried about the test.", "You should make a study plan and revise a little every day.", "Why don't you ask your teacher for extra exercises?", "Don't worry, you'll be fine!"] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи письмо по памяти. Через 3 дня напиши новое письмо-совет другу, который поссорился с родителями (5–6 предложений), используя ought to, had better и How about…?.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
