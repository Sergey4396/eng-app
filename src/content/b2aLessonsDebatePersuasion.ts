// Урок B2.1 · Тема «Дискуссия и убеждение: аргументы и уступки» (debate-persuasion).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const DEBATE_PERSUASION_LESSON: CourseLesson = {
  slug: "debate-persuasion",
  title: "Дискуссия и убеждение: аргументы и уступки",
  subtitle:
    "Учимся вежливо соглашаться и возражать, аргументировать и уступать, перебивать по-английски, задавать риторические вопросы, использовать условные предложения и модальные глаголы, участвовать в дискуссии и писать письмо в редакцию.",
  sections: [
    {
      itemId: "b2a-debate-persuasion-01",
      title: "Выражаю согласие, несогласие и частичное согласие вежливо",
      summary: "Учимся выражать полное согласие, частичное согласие и вежливое несогласие, не переходя на грубость.",
      blocks: [
        p(
          "В дискуссии важно не только то, что ты говоришь, но и как. Прямое You're wrong или No, I don't think so звучит грубо и обрывает разговор. Носители языка используют более мягкие формулы: I see your point, but…, I'm afraid I can't agree, I'm not so sure about that, I couldn't agree more. Они показывают уважение к собеседнику и помогают продолжить обсуждение.",
        ),
        table(
          ["Функция", "Фразы", "Сила / оттенок"],
          [
            { cells: ["Полное согласие", "I completely agree. / I couldn't agree more. / That's exactly how I feel.", "сильно, уверенно"], audio: ["I completely agree.", "I couldn't agree more."] },
            { cells: ["Частичное согласие", "I see your point, but… / I agree up to a point, but… / That may be true, but…", "вежливо, с оговоркой"], audio: ["I see your point, but homework also teaches discipline."] },
            { cells: ["Вежливое несогласие", "I'm afraid I can't agree. / I'm not so sure about that. / I take your point, but…", "мягко"], audio: ["I'm afraid I can't agree."] },
            { cells: ["Более твёрдое несогласие", "I beg to differ. / I have to disagree. / With all due respect, …", "твёрдо, но вежливо"], audio: ["I beg to differ.", "With all due respect, I disagree."] },
          ],
        ),
        note(
          "Типичные ошибки: I with you agree → I agree with you. Фраза I don't think so звучит резковато; лучше I'm afraid I can't agree. После I see your point почти всегда ставим but и своё возражение: I see your point, but homework also teaches discipline. Слова I'm afraid… и I take your point… смягчают несогласие и показывают, что ты услышал собеседника.",
        ),
        list([
          "Согласие: I completely agree. / I couldn't agree more. / That's a good point.",
          "Частичное согласие: I see your point, but… / I agree up to a point, but… / That may be true, but…",
          "Несогласие: I'm afraid I can't agree. / I'm not so sure about that. / I take your point, but… / I beg to differ.",
          "Не говори: You're wrong. / That's nonsense. / No, I don't think so.",
          "Продолжай мысль: …because… / …for example… / …The main reason is…",
        ]),
        quiz(
          [
            q("Собеседник говорит, что домашние задания нужно отменить. Ты согласен лишь частично. Выбери лучшую реплику.", ["You're wrong. Homework is useful.", "I see your point, but homework also teaches students to work independently.", "I couldn't agree more.", "No, I don't think so."], 1, "I see your point, but… — вежливое частичное согласие с возражением; остальные варианты либо грубы, либо выражают полное согласие."),
            q("— I think sport is the best way to stay healthy. — ___: I've never felt better since I started running. Выбери фразу для полного согласия.", ["I'm afraid I can't agree", "I couldn't agree more", "I beg to differ", "I take your point, but"], 1, "I couldn't agree more — полностью согласен; вторая часть реплики подтверждает согласие."),
            q("Как вежливо не согласиться с утверждением Exams are always stressful?", ["Exams are not stressful. You're wrong.", "I'm afraid I can't agree — some exams can be quite motivating.", "No way!", "I don't think so."], 1, "I'm afraid I can't agree — вежливая формула несогласия; остальные варианты звучат грубо или слишком разговорно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Допиши вежливые реплики",
          "write",
          "~3 мин",
          "Допиши реплики так, чтобы они звучали вежливо и по-английски естественно:\n1. — Homework should be banned. — I see your point, but …\n2. — Social media is a waste of time. — I'm afraid …\n3. — Sport is the best hobby. — I agree up to a point, but …",
          { answer: "Образцы:\n1. I see your point, but homework also teaches students to work independently.\n2. I'm afraid I can't agree — social media helps people stay in touch with friends.\n3. I agree up to a point, but not everyone enjoys competitive sport." },
        ),
        task(
          "listen-1",
          "Полное, частичное или никакого согласия?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай мини-диалоги. Определи, согласен ли второй собеседник полностью (П), частично (Ч) или не согласен (Н).",
          { audio: ["— Exams are useless. — I couldn't agree more.", "— Online lessons are better than offline ones. — I see your point, but students need live communication.", "— Homework should be banned. — I'm afraid I can't agree."], answer: "1. П (полное согласие)\n2. Ч (частичное согласие)\n3. Н (несогласие)" },
        ),
        task(
          "speak-1",
          "Согласись, поспорь, уступи",
          "speak",
          "~2 мин",
          "Ответь вслух на три утверждения: 1) Exams are the best way to check knowledge. 2) Social media does more harm than good. 3) Sport should be compulsory at school. В первом случае согласись, во втором — не согласись вежливо, в третьем — согласись частично.",
          { audio: ["I couldn't agree more — exams are a fair way to check knowledge.", "I'm afraid I can't agree — social media also helps people find friends and useful information.", "I see your point, but not every student enjoys competitive sport."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-02",
      title: "Использую фразы для аргументации: The main reason is…, For one thing…, Besides…",
      summary: "Учимся выстраивать аргументы: главная причина, дополнительные доводы, самый важный довод и пример.",
      blocks: [
        p(
          "Аргументация — это умение объяснить, почему ты так считаешь. В дискуссии недостаточно сказать I think so. Нужно назвать главную причину (The main reason is that…), добавить ещё один довод (For one thing…, for another…; Besides, …; What is more, …) и подкрепить примером. Так твоя позиция звучит убедительно и логично.",
        ),
        table(
          ["Функция", "Фразы", "Пример"],
          [
            { cells: ["Назвать главный аргумент", "The main reason is that… / The most important point is…", "The main reason is that sport teaches discipline."], audio: ["The main reason is that sport teaches discipline."] },
            { cells: ["Добавить первый довод", "For one thing, … / Firstly, …", "For one thing, it keeps us healthy."], audio: ["For one thing, it keeps us healthy."] },
            { cells: ["Добавить второй довод", "For another, … / Secondly, … / Besides, … / What is more, …", "For another, it teaches us to work in a team."], audio: ["For another, it teaches us to work in a team."] },
            { cells: ["Подчеркнуть главное", "Above all, … / Most importantly, …", "Above all, sport teaches us to respect rules."], audio: ["Above all, sport teaches us to respect rules."] },
            { cells: ["Подкрепить примером", "For example, … / For instance, … / Take… for example.", "For example, my cousin learned to be more organised after he joined the basketball team."], audio: ["For example, my cousin learned to be more organised after he joined the basketball team."] },
          ],
        ),
        note(
          "Типичные ошибки: The main reason is because… → The main reason is that…; At first, sport is healthy → Firstly, sport is healthy (at first значит «сначала», а не «во-первых»). For one thing почти всегда предполагает продолжение: For one thing…, for another… Не начинай каждый аргумент с I think — используй разные формулы.",
        ),
        list([
          "The main reason is that + придаточное: The main reason is that sport teaches students to work in a team.",
          "For one thing… for another… — пара для двух доводов.",
          "Besides, … / What is more, … / Moreover, … — добавить ещё один довод.",
          "Above all, … — выделить самый важный аргумент.",
          "For example, … / For instance, … / Take… for example. — пример.",
          "Связки порядка: Firstly, … Secondly, … Finally, …",
        ]),
        quiz(
          [
            q("Какое предложение правильно вводит главную причину?", ["The main reason is because sport is healthy.", "The main reason is that sport teaches discipline.", "The main reason it's sport teaches discipline.", "The main reason is sport teaches discipline."], 1, "The main reason is that + придаточное: The main reason is that sport teaches discipline."),
            q("Ты приводишь два довода. Выбери правильную пару связок.", ["For one thing, … For another, …", "At first, … At last, …", "Firstly, … At first, …", "On the one hand, … For one thing, …"], 0, "For one thing… for another… — устойчивая пара для двух доводов; at first значит «сначала» и для аргументов не подходит."),
            q("— Why do you think students should learn a foreign language? — ___ it opens career opportunities. Выбери лучшее начало ответа.", ["The main reason is that", "For example", "I'm afraid", "On the contrary"], 0, "The main reason is that… — прямое и убедительное начало для главного аргумента."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три аргумента в пользу английского",
          "write",
          "~3 мин",
          "Составь 3 аргумента в пользу изучения английского языка. Начни с The main reason is that…, добавь For one thing… и Besides, …, затем приведи пример с For example.",
          { answer: "Образец: The main reason is that English opens career opportunities. For one thing, many companies work with international clients. Besides, English gives you access to films, books and courses in the original language. For example, my aunt got a better job after she improved her English." },
        ),
        task(
          "check-1",
          "Исправь ошибки в аргументации",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. The main reason is because it's cheap.\n2. At first, sport keeps us healthy. Secondly, it teaches teamwork.\n3. For one thing it's cheap For another it's fast.\n4. Besides of that, it's very convenient.",
          { answer: "1. The main reason is that it's cheap.\n2. Firstly, sport keeps us healthy. Secondly, it teaches teamwork.\n3. For one thing, it's cheap. For another, it's fast.\n4. Besides, it's very convenient. / Besides that, it's very convenient." },
        ),
        task(
          "speak-1",
          "Убеди друга",
          "speak",
          "~2 мин",
          "Убеди друга начать заниматься спортом. Используй The main reason is that…, For one thing…, Besides… и Above all….",
          { audio: ["The main reason is that sport teaches discipline.", "For one thing, it keeps us healthy.", "Besides, it's a great way to meet new people.", "Above all, sport teaches us to respect rules."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-03",
      title: "Признаю точку зрения собеседника и делаю уступку: I see your point, but…, Admittedly…",
      summary: "Учимся делать уступку: признавать правоту собеседника, а затем объяснять, почему наша позиция всё равно сильнее.",
      blocks: [
        p(
          "Уступка (concession) — это признание того, что в словах собеседника есть доля правды. Она делает твою позицию более зрелой и убедительной: вместо того чтобы отрицать всё, ты соглашаешься с частью аргумента, а затем объясняешь, почему твоя точка зрения всё равно сильнее. Пример: Admittedly, online shopping saves time, but it also reduces social contact.",
        ),
        table(
          ["Шаг", "Фразы", "Пример"],
          [
            { cells: ["Признать правоту", "I see your point. / I take your point. / That's a good point. / You have a point there.", "That's a good point — I hadn't thought about the cost."], audio: ["That's a good point — I hadn't thought about the cost."] },
            { cells: ["Сделать уступку", "Admittedly, … / Granted, … / It is true that… / I must admit (that)…", "Admittedly, online shopping saves time."], audio: ["Admittedly, online shopping saves time."] },
            { cells: ["Возразить", "but… / However, … / Nevertheless, … / Even so, …", "…but it also reduces social contact."], audio: ["…but it also reduces social contact."] },
            { cells: ["Признать частично", "I agree up to a point, but… / That may be true, but…", "That may be true, but we can't ignore the risks."], audio: ["That may be true, but we can't ignore the risks."] },
          ],
        ),
        note(
          "Admittedly, Granted и It is true that… обычно стоят в начале предложения и выделяются запятой: Admittedly, online shopping saves time. После уступки обязательно нужен контраст (but / however): Admittedly, it's cheap, but… Без второй части предложение звучит незаконченным. Granted чаще используется в разговорной речи, но в дискуссии звучит естественно.",
        ),
        list([
          "Признание: I see your point. / I take your point. / That's a good point.",
          "Уступка: Admittedly, … / Granted, … / It is true that… / I must admit that…",
          "Ответный контраст: but… / however… / even so… / nevertheless…",
          "Формула: [уступка] + [твоя позиция]: Admittedly, homework takes time, but it teaches students to plan their day.",
        ]),
        quiz(
          [
            q("Какое слово лучше всего заполнит пропуск: ___, online shopping saves time, but it also reduces social contact.", ["Admittedly", "Therefore", "For instance", "Moreover"], 0, "Admittedly — «положим, признаю»: вводит уступку перед but."),
            q("Какая реплика правильно делает уступку и затем возражает?", ["Admittedly, the plan is expensive.", "Admittedly, the plan is expensive, but it may be the only solution.", "Admittedly, the plan is expensive, so we will do it.", "Admittedly the plan is expensive and it is the only solution."], 1, "После уступки нужен контраст с but / however: Admittedly, the plan is expensive, but…."),
            q("Собеседник говорит: Sport is dangerous. Ты признаёшь, что травмы случаются, но считаешь пользу важнее. Выбери лучшую реплику.", ["You're wrong. Sport is safe.", "That's a good point — injuries do happen. However, the benefits of sport are much bigger.", "I couldn't agree more.", "Sport is not dangerous at all."], 1, "That's a good point… However… — уступка + возражение; это вежливо и убедительно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Допиши уступку и возражение",
          "write",
          "~3 мин",
          "Закончи предложения так, чтобы получилась уступка и возражение:\n1. Admittedly, social media helps people stay in touch, but …\n2. Granted, exams are stressful, however …\n3. It is true that fast food is cheap. Nevertheless, …",
          { answer: "Образцы:\n1. Admittedly, social media helps people stay in touch, but it can also make us feel lonely.\n2. Granted, exams are stressful, however they motivate students to revise regularly.\n3. It is true that fast food is cheap. Nevertheless, it is not good for your health." },
        ),
        task(
          "check-1",
          "Исправь ошибки в уступках",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. Admittedly the plan is cheap, but it is also risky.\n2. Admittedly, social media is useful, so it can be addictive.\n3. Granted, he is young.\n4. I see your point, however I still think homework is necessary.",
          { answer: "1. Admittedly, the plan is cheap, but it is also risky.\n2. Admittedly, social media is useful, but it can be addictive.\n3. Granted, he is young, but he has a lot of experience.\n4. I see your point, but I still think homework is necessary. / I see your point. However, I still think homework is necessary." },
        ),
        task(
          "speak-1",
          "Уступи и возрази",
          "speak",
          "~2 мин",
          "Ответь на три утверждения по схеме «уступка + возражение»: 1) Online shopping is better than going to shops. 2) Homework is a waste of time. 3) Social media is bad for teenagers.",
          { audio: ["Admittedly, online shopping saves time, but it reduces social contact.", "That's a good point, but homework also teaches students to plan their time.", "It is true that social media can be distracting. However, it also helps teenagers stay in touch with friends."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-04",
      title: "Вежливо перебиваю и возвращаю себе слово",
      summary: "Учимся вежливо перебивать, просить дать договорить и продолжаться прерванную мысль.",
      blocks: [
        p(
          "В любой дискуссии кто-то говорит больше, а кто-то пытается вставить слово. Перебивать грубо (Hey! Wait! Listen to me!) невежливо. Вежливое перебивание показывает, что ты уважаешь собеседника, но хочешь добавить важную мысль: Sorry to interrupt, but…; Could I just say something?; If I may, …",
        ),
        table(
          ["Ситуация", "Фраза", "Комментарий"],
          [
            { cells: ["Перебиваешь вежливо", "Sorry to interrupt, but… / Could I just say something?", "извинение + твоя мысль"], audio: ["Sorry to interrupt, but I'd like to add something."] },
            { cells: ["Просишь слово", "If I may, … / May I add something?", "формально и вежливо"], audio: ["If I may, I'd like to add one more example."] },
            { cells: ["Возвращаешь себе слово", "If I may just finish… / If you'd let me finish, …", "если тебя перебили"], audio: ["If I may just finish my point…"] },
            { cells: ["Продолжаешь прерванную мысль", "As I was saying, … / Coming back to what I was saying, …", "после того как ты вернул слово"], audio: ["As I was saying, the problem has two sides."] },
            { cells: ["Соглашаешься подождать", "Sorry, go ahead. / Please, go on.", "вежливо уступить"], audio: ["Sorry, go ahead. / Please, go on."] },
          ],
        ),
        note(
          "Тон имеет значение: Sorry to interrupt, but… звучит мягко, а If I may just finish? — настойчивее, когда собеседник не даёт договорить. Не используй Hold on! / Wait! / Let me speak! — по-английски это звучит резко. После того как тебя перебили и ты получил слово обратно, начни с As I was saying, … — так слушатели поймут, что ты продолжаешь прежнюю мысль.",
        ),
        list([
          "Перебить: Sorry to interrupt, but… / Could I just say something? / If I may, …",
          "Вернуть слово: If I may just finish… / If you'd let me finish…",
          "Продолжить: As I was saying, … / Coming back to what I was saying, …",
          "Уступить: Sorry, go ahead. / Please, go on.",
          "Не говори: Wait! / Hold on! / Let me speak! — звучит грубо.",
        ]),
        quiz(
          [
            q("Ты хочешь перебить коллегу на совещании и добавить важный факт. Выбери вежливую фразу.", ["Wait! I have a fact.", "Sorry to interrupt, but I'd like to add something important.", "Hold on! Listen to me.", "You're wrong, let me speak."], 1, "Sorry to interrupt, but… — стандартная вежливая формула; остальные варианты звучат резко."),
            q("Собеседник перебил тебя на середине фразы. Как вежливо попросить дать договорить?", ["If I may just finish my point…", "Shut up and listen!", "You never listen to me.", "Anyway, I'm right."], 0, "If I may just finish… — вежливая просьба дать закончить мысль."),
            q("Ты получил слово обратно после того, как тебя перебили. Какая фраза лучше всего подойдёт для продолжения?", ["As I was saying, the problem has two sides.", "As I will say before…", "I said what I said.", "Coming back to the future…"], 0, "As I was saying, … — «как я говорил(а)», возвращает слушателей к прерванной мысли."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Что делает говорящий?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Определи, что делает говорящий: перебивает (П), просит дать договорить (Д) или продолжает прерванную мысль (М).",
          { audio: ["Sorry to interrupt, but could I add one more example?", "If I may just finish my point, I'll answer your question in a moment.", "As I was saying, the new policy has both advantages and disadvantages."], answer: "1. П (перебивает)\n2. Д (просит дать договорить)\n3. М (продолжает прерванную мысль)" },
        ),
        task(
          "write-1",
          "Составь диалог с вежливым перебиванием",
          "write",
          "~3 мин",
          "Напиши короткий диалог (6 реплик) на тему «Нужно ли задавать домашние задания?». Один участник перебивает, другой просит дать договорить, затем первый продолжает мысль с As I was saying….",
          { answer: "Образец:\n— I think homework should be banned because students are tired.\n— Sorry to interrupt, but don't you think homework helps them revise?\n— If I may just finish my point… I wanted to say that homework should be shorter, not banned.\n— Sorry, go ahead.\n— As I was saying, students need time to rest, so twenty minutes of homework is enough.\n— That's a good point. I agree with you." },
        ),
        task(
          "speak-1",
          "Разыграй мини-диалог",
          "speak",
          "~3 мин",
          "Разыграй диалог из задания write-1 вслух, меняя роли. Следи за вежливой интонацией и паузами после Sorry to interrupt и If I may just finish.",
          { audio: ["Sorry to interrupt, but don't you think homework helps students revise?", "If I may just finish my point…", "As I was saying, students need time to rest.", "Sorry, go ahead."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-05",
      title: "Задаю риторические вопросы и привожу примеры для убедительности",
      summary: "Учимся использовать риторические вопросы и конкретные примеры, чтобы сделать аргументы ярче и убедительнее.",
      blocks: [
        p(
          "Риторический вопрос (rhetorical question) — это вопрос, на который не ждут ответа: он нужен, чтобы подчеркнуть мысль и заставить слушателя задуматься. Сравни: Students spend too much time online (утверждение) и Why should students spend six hours a day online? (риторический вопрос: звучит сильнее и эмоциональнее).",
        ),
        table(
          ["Риторический вопрос", "Какую мысль он подчёркивает"],
          [
            { cells: ["Why should students spend six hours a day online?", "слишком много времени онлайн — это неправильно"], audio: ["Why should students spend six hours a day online?"] },
            { cells: ["Isn't it time we took climate change seriously?", "призыв действовать"], audio: ["Isn't it time we took climate change seriously?"] },
            { cells: ["How can we expect children to read if they have no libraries?", "без библиотек любовь к чтению не воспитать"], audio: ["How can we expect children to read if they have no libraries?"] },
            { cells: ["What would happen if every family had a garden?", "гипотетические последствия"], audio: ["What would happen if every family had a garden?"] },
            { cells: ["Who doesn't want clean air and green parks?", "общепризнанная идея"], audio: ["Who doesn't want clean air and green parks?"] },
          ],
        ),
        note(
          "Примеры (examples) делают аргумент конкретным. Вводи их фразами For example, For instance, Take… for example, A good example of this is…, …such as… Пример из жизни или статистика работают лучше, чем общие слова: For example, my cousin learned more from books than from videos.\nРиторические вопросы звучат убедительно, но если использовать их в каждом предложении, речь становится агрессивной. Одного вопроса на выступление достаточно. Помни также, что в формальном эссе риторические вопросы допустимы в ограниченном количестве, а в устной дискуссии — вполне естественны. После риторического вопроса можно сразу дать ответ: Who doesn't want clean air? Nobody.",
        ),
        list([
          "Начать риторический вопрос: Why should…? / Why would…? / How can…? / Isn't it…? / What would happen if…? / Who doesn't…?",
          "Ввести пример: For example, … / For instance, … / Take… for example. / A good example of this is…",
          "Добавить статистику: According to recent research, … / Statistics show that…",
          "Связать пример с аргументом: This shows that… / This proves that…",
        ]),
        quiz(
          [
            q("Какое предложение является риторическим вопросом?", ["Why should students spend six hours a day online?", "Where is the library?", "Do you have a pen?", "When does the lesson start?"], 0, "Why should students spend six hours a day online? — риторический вопрос: говорящий не ждёт ответа, а подчёркивает мысль о вреде долгого времени онлайн."),
            q("Ты хочешь подкрепить мысль «чтение развивает воображение» примером. Выбери лучшую фразу.", ["For example, children who read stories often invent their own games.", "Do you like reading?", "Reading is good.", "I don't want to talk about it."], 0, "For example вводит конкретный пример, который подтверждает мысль."),
            q("Какой риторический вопрос лучше всего подходит для защиты парков в городе?", ["Who doesn't want clean air and green places to relax?", "How many parks are there in the city?", "What time does the park close?", "Where is the nearest park?"], 0, "Who doesn't want…? — риторический вопрос, который подчёркивает общепризнанную идею; остальные вопросы требуют конкретного ответа."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Риторический вопрос или обычный?",
          "check",
          "~2 мин",
          "Определи, где вопрос риторический (Р), а где обычный (О):\n1. Why should students spend six hours a day online?\n2. Excuse me, could you tell me where the library is?\n3. Who doesn't want clean air and green parks?\n4. What time does the meeting start?",
          { answer: "1. Р\n2. О\n3. Р\n4. О" },
        ),
        task(
          "write-1",
          "Риторический вопрос и пример",
          "write",
          "~3 мин",
          "Придумай по одному риторическому вопросу и примеру к каждой теме:\n1. Здоровое питание в школах.\n2. Чтение книг.\n3. Спорт для подростков.",
          { answer: "Образцы:\n1. Why should children eat fast food every day? For example, many students buy chips and sweet drinks at lunchtime.\n2. How can we learn to think deeply without books? For example, my cousin discovered history through historical novels.\n3. Who doesn't want to feel strong and healthy? For example, my friend joined a swimming club and now trains three times a week." },
        ),
        task(
          "speak-1",
          "Задай вопрос и приведи пример",
          "speak",
          "~2 мин",
          "Произнеси вслух риторический вопрос о любви к чтению и подкрепи его примером из жизни. Затем повтори с темой спорта.",
          { audio: ["Why should students spend six hours a day online? For example, my little brother plays games instead of reading.", "How can we expect children to read if they have no libraries?", "For example, my cousin learned more from books than from videos."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-06",
      title: "Использую условные предложения и модальные глаголы в дискуссии",
      summary: "Учимся предлагать решения, говорить о гипотетических ситуациях и смягчать утверждения с помощью условных предложений и модальных глаголов.",
      blocks: [
        p(
          "В дискуссии важно говорить не только о том, что есть, но и о том, что могло бы быть, а также предлагать решения. Для этого используем условные предложения и модальные глаголы. Second Conditional (If + Past Simple, would + инфинитив) — для гипотетических ситуаций в настоящем и будущем: If we invested more in public transport, there would be fewer traffic jams.",
        ),
        table(
          ["Конструкция", "Функция", "Пример"],
          [
            { cells: ["Second Conditional", "гипотеза о настоящем или будущем", "If we invested more in public transport, there would be fewer traffic jams."], audio: ["If we invested more in public transport, there would be fewer traffic jams."] },
            { cells: ["Third Conditional", "нереальное прошлое", "If the city had built more parks ten years ago, the air would have been cleaner."], audio: ["If the city had built more parks ten years ago, the air would have been cleaner."] },
            { cells: ["First Conditional", "реальное следствие", "If we ban cars from the centre, the air will improve."], audio: ["If we ban cars from the centre, the air will improve."] },
            { cells: ["should / ought to", "рекомендация", "We should consider all the options."], audio: ["We should consider all the options."] },
            { cells: ["could / might", "возможность", "This measure could reduce traffic by 20%."], audio: ["This measure could reduce traffic by 20%."] },
            { cells: ["must / have to", "необходимость", "We must protect green spaces."], audio: ["We must protect green spaces."] },
          ],
        ),
        note(
          "Типичные ошибки: If we will invest more… → If we invested more…; If the city would build… → If the city built…; после модальных глаголов не ставим to (кроме ought to и have to): We should to consider → We should consider. Second Conditional часто используется в дебатах как вежливое предложение: If we spent more money on schools, the results would improve.",
        ),
        list([
          "Гипотеза: If + Past Simple, would + инфинитив: If we invested more in public transport, there would be fewer traffic jams.",
          "Нереальное прошлое: If + Past Perfect, would have + V3.",
          "Реальное следствие: If + Present Simple, will + инфинитив.",
          "Рекомендация: should / ought to / had better + инфинитив.",
          "Возможность: could / might / may + инфинитив.",
          "Необходимость: must / have to + инфинитив.",
        ]),
        quiz(
          [
            q("If we ___ more in public transport, there would be fewer traffic jams.", ["invest", "invested", "will invest", "would invest"], 1, "Second Conditional: If + Past Simple (invested), would + инфинитив (would be)."),
            q("Какое предложение выражает вежливую рекомендацию в дискуссии?", ["We should consider all the options.", "We considered all the options yesterday.", "We are considering all the options now.", "We will consider all the options."], 0, "Should + инфинитив (без to) выражает рекомендацию: We should consider…."),
            q("Какое предложение с условными предложениями построено без ошибки?", ["If the city will build more parks, the air will improve.", "If the city builds more parks, the air will improve.", "If the city would build more parks, the air will improve.", "If the city builds more parks, the air would improve."], 1, "First Conditional: If + Present Simple (builds), will + инфинитив (will improve)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни условные предложения и рекомендации",
          "write",
          "~4 мин",
          "Раскрой скобки или вставь нужный модальный глагол:\n1. If we ___ (invest) more in public transport, there ___ (be) fewer traffic jams.\n2. If the city ___ (build) more parks, people ___ (have) more places to relax.\n3. We should ___ (consider) all the options.\n4. This measure could ___ (reduce) traffic by 20%.",
          { answer: "1. invested; would be\n2. built; would have\n3. consider\n4. reduce" },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. If we will ban cars, the air will improve.\n2. We should to consider all options.\n3. If the city would build more parks, the air would be cleaner.\n4. We must to protect green spaces.",
          { answer: "1. If we ban cars, the air will improve.\n2. We should consider all options.\n3. If the city built more parks, the air would be cleaner.\n4. We must protect green spaces." },
        ),
        task(
          "speak-1",
          "Предложи решения",
          "speak",
          "~2 мин",
          "Предложи вслух три решения городских проблем (пробки, мало парков, грязный воздух), используя Second Conditional, should и could.",
          { audio: ["If we invested more in public transport, there would be fewer traffic jams.", "We should consider all the options.", "This measure could reduce traffic by 20%.", "We must protect green spaces."] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-07",
      title: "Участвую в дискуссии на знакомую тему (5–6 реплик)",
      summary: "Учимся строить связные реплики в дискуссии: мнение, вопрос, аргумент, уступка с возражением и вывод.",
      blocks: [
        p(
          "Дискуссия — это не монолог. В ней важно слушать собеседника и реагировать на его слова: соглашаться, возражать, задавать вопросы, делать уступки. Хорошая реплика обычно состоит из двух частей: реакция на слова собеседника + твоя мысль. Например: I see your point, but homework teaches students to plan their time.",
        ),
        table(
          ["Ход дискуссии", "Что делает собеседник", "Пример реплики"],
          [
            { cells: ["1. Мнение", "высказывает позицию", "I think homework should be banned."], audio: ["I think homework should be banned."] },
            { cells: ["2. Вопрос", "просит объяснить", "Why do you think so?"], audio: ["Why do you think so?"] },
            { cells: ["3. Аргумент", "объясняет причину", "Because students need free time after school."], audio: ["Because students need free time after school."] },
            { cells: ["4. Уступка + возражение", "признаёт часть правды", "I see your point, but homework also teaches responsibility."], audio: ["I see your point, but homework also teaches responsibility."] },
            { cells: ["5. Контраргумент", "приводит свой довод", "For example, my cousin learned to plan his day thanks to homework."], audio: ["For example, my cousin learned to plan his day thanks to homework."] },
            { cells: ["6. Вывод", "подводит итог", "So we agree that homework should be shorter, not banned?"], audio: ["So we agree that homework should be shorter, not banned?"] },
          ],
        ),
        note(
          "Образец диалога: — I think homework should be banned. — Why do you think so? — Because students need free time after school. — I see your point, but homework also teaches responsibility. — Maybe, but students have six lessons a day. They are already tired. — That's true. So perhaps homework should be shorter, not banned. — Yes, I think that's a fair solution.\nВ дискуссии не нужно соглашаться со всем, но и спорить ради спора тоже не стоит. Слушай собеседника: отвечай на его аргументы (I see your point, but…), задавай уточняющие вопросы (What do you mean by…? / Could you give an example?), при необходимости уступай (That's a good point). Если ты не понял, переспроси: Sorry, what do you mean? / Do you mean that…?",
        ),
        list([
          "Высказать мнение: I think… / In my view, … / I strongly believe that…",
          "Спросить: Why do you think so? / What do you mean by…? / Could you give an example?",
          "Согласиться и уступить: That's a good point. / I see your point, but… / Admittedly, …",
          "Возразить: I'm afraid I can't agree. / I take your point, but…",
          "Сделать вывод: So we agree that…? / It seems we both think that…",
        ]),
        quiz(
          [
            q("В дискуссии собеседник говорит: I think homework should be banned. Какая реплика реагирует на его слова и продолжает разговор?", ["I'm tired.", "Why do you think so?", "Homework is a word.", "You're wrong."], 1, "Why do you think so? — уточняющий вопрос, который приглашает собеседника объяснить позицию; остальные реплики не поддерживают разговор."),
            q("— Online lessons are better because they save time. — ___ They also need a lot of self-discipline. Выбери реплику, которая признаёт правоту и добавляет возражение.", ["I see your point, but", "I couldn't agree more", "You're completely wrong", "No way"], 0, "I see your point, but… — уступка с последующим возражением; вторая часть реплики как раз содержит возражение."),
            q("Чем лучше всего закончить дискуссию, где участники почти договорились?", ["So we agree that homework should be shorter, not banned?", "I don't want to talk to you.", "You are all wrong.", "Homework should be banned!"], 0, "So we agree that…? — вежливый способ подвести итог и проверить, пришли ли участники к общему выводу."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Определи функцию реплики",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Определи, что делает говорящий: высказывает мнение, делает уступку с возражением, возражает или задаёт вопрос.",
          { audio: ["I think schools should teach students how to manage money.", "That's a good point, but not every family can afford a computer.", "I'm afraid I can't agree with you.", "Why do you think so?"], answer: "1. Мнение\n2. Уступка + возражение\n3. Возражение\n4. Вопрос" },
        ),
        task(
          "write-1",
          "Напиши диалог-дискуссию",
          "write",
          "~4 мин",
          "Напиши диалог из 6–8 реплик на тему «Нужно ли запретить смартфоны в школе?». Используй мнение, вопрос, аргумент, уступку с возражением и вывод.",
          { answer: "Образец:\n— I think smartphones should be banned at school.\n— Why do you think so?\n— Because they distract students during lessons.\n— I see your point, but smartphones can be useful for research and dictionaries.\n— That's true, but students often use them for games and messages.\n— So perhaps schools should allow them only during breaks?\n— Yes, that sounds like a fair solution." },
        ),
        task(
          "speak-1",
          "Разыграй дискуссию",
          "speak",
          "~4 мин",
          "Разыграй диалог из задания write-1 вслух с другом или сам(а), меняя роли. Постарайся не читать с листа и реагировать на реплики собеседника.",
          { audio: ["I think smartphones should be banned at school.", "Why do you think so?", "I see your point, but smartphones can be useful for research.", "So perhaps schools should allow them only during breaks?"] },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-08",
      title: "Готовлю и произношу короткое убеждающее выступление (5–6 предложений)",
      summary: "Учимся строить убеждающую речь: крючок, позиция, аргументы с примерами, уступка и призыв к действию.",
      blocks: [
        p(
          "Убеждающее выступление (a persuasive speech) — это короткая речь, цель которой изменить мнение слушателей или побудить их к действию. В ней есть чёткая структура: крючок (hook) → позиция → 2–3 аргумента с примерами → уступка и ответ → призыв (call to action).",
        ),
        list(
          [
            "Крючок: вопрос или факт, который привлекает внимание (Have you ever counted how many hours you spend in traffic?).",
            "Позиция: I strongly believe that… / In my view, …",
            "Аргумент 1 + пример: Firstly, … For example, …",
            "Аргумент 2 + пример: Moreover, … According to recent research, …",
            "Уступка и ответ: Admittedly, … However, …",
            "Призыв: So let's… / I urge you to… / We should…",
          ],
          true,
        ),
        table(
          ["Приём", "Как использовать", "Пример"],
          [
            { cells: ["Риторический вопрос", "привлечь внимание", "Why should our children breathe dirty air?"], audio: ["Why should our children breathe dirty air?"] },
            { cells: ["Три элемента подряд (rule of three)", "усилить мысль", "Parks are healthy, beautiful and free."], audio: ["Parks are healthy, beautiful and free."] },
            { cells: ["Повтор", "запомниться", "More parks, more sport, more life."], audio: ["More parks, more sport, more life."] },
            { cells: ["Инклюзивное we / us", "объединить слушателей", "We all want a cleaner city."], audio: ["We all want a cleaner city."] },
            { cells: ["Статистика", "убедить фактами", "According to recent research, green spaces reduce stress."], audio: ["According to recent research, green spaces reduce stress."] },
            { cells: ["Призыв к действию", "побудить", "Let's write to the city council today."], audio: ["Let's write to the city council today."] },
          ],
        ),
        note(
          "Образец выступления: Have you ever thought about how much time you spend indoors? I strongly believe that every city needs more parks. Firstly, parks improve air quality and help us stay healthy. For example, in my district there is only one small park, and it is always crowded. Moreover, green spaces bring people together: children play, neighbours talk and older people relax. Admittedly, parks cost money, but they are an investment in our future. So let's ask our local council to create more green spaces — not tomorrow, but today.\nКак произносить: 1) делай паузу перед важными словами и после риторических вопросов; 2) выделяй голосом ключевые слова (every city, today); 3) смотри на слушателей, а не в листок; 4) не торопись — лучше говорить медленнее, но уверенно; 5) в конце сделай короткую паузу перед призывом. Убеждает не громкость, а ясность и уверенность.",
        ),
        quiz(
          [
            q("Какая часть убеждающего выступления идёт первой?", ["Призыв к действию", "Крючок — вопрос или факт, привлекающий внимание", "Уступка и ответ", "Заключение"], 1, "Выступление начинается с крючка (hook) — вопроса или факта, который привлекает внимание слушателей."),
            q("Какой приём использует фраза Parks are healthy, beautiful and free?", ["Риторический вопрос", "Перечисление из трёх элементов (rule of three)", "Статистика", "Уступка"], 1, "Три элемента подряд — приём rule of three; он делает фразу ритмичной и запоминающейся."),
            q("Какая концовка лучше всего подходит для убеждающего выступления о спорте в школах?", ["That's all I wanted to say.", "So let's support school sport — our health is worth it.", "Sport is good, I think.", "Thank you for listening to my story about my cousin."], 1, "So let's… — призыв к действию, который связывает тему с конкретным шагом; остальные варианты не завершают речь убедительно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши убеждающее выступление",
          "write",
          "~5 мин",
          "Напиши убеждающее выступление из 5–6 предложений на одну из тем: «Городу нужны парки», «Спорт обязателен в школе», «Школьникам нужны уроки финансовой грамотности». Используй крючок, позицию, два аргумента с примерами, уступку и призыв.",
          { answer: "Образец: Have you ever counted how many hours you spend in front of a screen? I strongly believe that every school should have a compulsory sports programme. Firstly, regular exercise improves health and concentration. For example, my cousin started running three times a week and now studies much better. Moreover, sport teaches students to work in a team. Admittedly, some teenagers dislike physical education, but they can choose a sport they enjoy. So let's make school sport varied and interesting — our health is worth it." },
        ),
        task(
          "speak-1",
          "Произнеси выступление",
          "speak",
          "~3 мин",
          "Произнеси своё выступление вслух без текста. Следи за паузами, выделяй голосом ключевые слова и сделай короткую паузу перед призывом.",
          { audio: ["Have you ever counted how many hours you spend in front of a screen?", "I strongly believe that every school should have a compulsory sports programme.", "Admittedly, some teenagers dislike physical education, but they can choose a sport they enjoy.", "So let's make school sport varied and interesting — our health is worth it."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день произнеси выступление по памяти, заглядывая только в план. Через 3 дня запиши выступление на диктофон, прослушай и отметь, где ты делал(а) паузы и где торопился(-ась).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2a-debate-persuasion-09",
      title: "Пишу короткое письмо в редакцию или пост с аргументированной позицией (6–7 предложений)",
      summary: "Учимся письменно излагать аргументированную позицию: письмо в редакцию, блог или пост в соцсети.",
      blocks: [
        p(
          "Аргументированная позиция нужна не только в устной дискуссии, но и в письменной форме — в письме в редакцию газеты, в блоге или в посте в социальной сети. Структура похожа на эссе с мнением, но тон может быть более личным и эмоциональным: тема → твоя позиция → аргументы с примерами → уступка → призыв.",
        ),
        table(
          ["Часть текста", "Содержание", "Полезные фразы"],
          [
            { cells: ["Заголовок", "привлекает внимание", "Why our city needs more parks"], audio: ["Why our city needs more parks"] },
            { cells: ["Начало", "проблема или событие", "I am writing to express my concern about… / Recently our city decided to…"], audio: ["I am writing to express my concern about the plan to build a new road through our park."] },
            { cells: ["Позиция", "твоё мнение", "In my view, … / I strongly believe that…"], audio: ["In my view, the money should be spent on public transport instead."] },
            { cells: ["Аргументы", "2 довода + примеры", "Firstly, … For example, … Moreover, …"], audio: ["Firstly, the park is the only green space in our area."] },
            { cells: ["Уступка + ответ", "признание другой точки зрения", "Admittedly, … However, …"], audio: ["Admittedly, the road might reduce traffic jams, but there are cheaper solutions."] },
            { cells: ["Вывод", "призыв или итог", "So let's… / I hope the council will… / In conclusion, …"], audio: ["So I urge the council to reconsider the plan and protect our park."] },
          ],
        ),
        note(
          "Образец письма в редакцию: Dear Editor, I am writing to express my concern about the plan to build a new road through our park. In my view, the money should be spent on public transport instead. Firstly, the park is the only green space in our area, and families with children use it every day. Moreover, cleaner air would improve people's health. Admittedly, the road might reduce traffic jams, but there are cheaper solutions. So I urge the council to reconsider the plan and protect our park. Yours faithfully, Ivan Petrov.\nПроверь текст перед публикацией: 1) есть ли чёткая позиция в начале; 2) подкреплён ли каждый аргумент примером или фактом; 3) признаёшь ли ты другую точку зрения (Admittedly… However…); 4) есть ли вывод или призыв; 5) уместен ли стиль: для письма в редакцию — формальный, для поста в соцсети — более свободный, но без оскорблений.",
        ),
        list([
          "Письмо в редакцию: Dear Editor, / I am writing to express my concern about… / I urge the council to… / Yours faithfully,",
          "Пост в соцсети: заголовок-вопрос, короткие абзацы, личный пример, призыв",
          "Аргументы: Firstly, … Moreover, … For example, … According to…",
          "Уступка: Admittedly, … However, …",
          "Призыв: So let's… / We should… / I urge…",
        ]),
        quiz(
          [
            q("Какое начало лучше всего подойдёт для письма в редакцию о новой дороге в парке?", ["Hey folks! Wanna hear my opinion?", "I am writing to express my concern about the plan to build a new road through our park.", "I'm writing because I'm angry.", "In today's world, roads are built everywhere."], 1, "I am writing to express my concern about… — стандартное формальное начало письма в редакцию; остальные варианты слишком разговорные или общие."),
            q("Какая часть письма с аргументированной позицией здесь пропущена: позиция → аргументы → заключение?", ["Пример", "Уступка (признание другой точки зрения)", "Заголовок", "Обращение"], 1, "В аргументированном тексте важно признать другую точку зрения (Admittedly… However…), чтобы позиция звучала убедительно."),
            q("Выбери корректную концовку письма в редакцию.", ["So I urge the council to reconsider the plan. Yours faithfully, Ivan Petrov.", "That's it. Bye!", "So let's maybe do something. Ivan.", "I'm done. Cheers, Ivan."], 0, "I urge the council to… — призыв к действию; Yours faithfully — формальная подпись для письма в редакцию."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши письмо в редакцию",
          "write",
          "~5 мин",
          "Напиши письмо в редакцию (6–7 предложений) о проблеме твоего района или города: новая дорога через парк, закрытие библиотеки, нехватка спортивных площадок. Используй структуру: начало → позиция → аргументы с примерами → уступка → призыв.",
          { answer: "Образец: Dear Editor, I am writing to express my concern about the plan to build a new road through our park. In my view, the money should be spent on public transport instead. Firstly, the park is the only green space in our area, and families with children use it every day. Moreover, cleaner air would improve people's health. Admittedly, the road might reduce traffic jams, but there are cheaper solutions. So I urge the council to reconsider the plan and protect our park. Yours faithfully, Ivan Petrov." },
        ),
        task(
          "check-1",
          "Проверь письмо по чек-листу",
          "check",
          "~2 мин",
          "Перечитай своё письмо и ответь на вопросы:\n1. Есть ли чёткая позиция в начале?\n2. Есть ли два аргумента с примерами?\n3. Признаёшь ли ты другую точку зрения?\n4. Есть ли призыв к действию?\n5. Соответствует ли стиль формальному письму?",
          { answer: "1. Да: In my view, …\n2. Да: Firstly, … For example, … Moreover, …\n3. Да: Admittedly, … However, …\n4. Да: So I urge the council to…\n5. Да: Dear Editor, I am writing to…, Yours faithfully, без кратких форм и сленга." },
        ),
        task(
          "speak-1",
          "Прочитай письмо вслух",
          "speak",
          "~2 мин",
          "Прочитай своё письмо вслух, как будто выступаешь на радио. Затем кратко перескажи его позицию в двух предложениях без текста.",
          { audio: ["I am writing to express my concern about the plan to build a new road through our park.", "In my view, the money should be spent on public transport instead.", "Admittedly, the road might reduce traffic jams, but there are cheaper solutions.", "So I urge the council to reconsider the plan and protect our park."] },
        ),
      ],
    },
  ],
};
