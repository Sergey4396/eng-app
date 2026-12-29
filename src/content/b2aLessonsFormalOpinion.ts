// Урок B2.1 · Тема «Эссе с мнением и формальный стиль» (formal-opinion).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FORMAL_OPINION_LESSON: CourseLesson = {
  slug: "formal-opinion",
  title: "Эссе с мнением и формальный стиль",
  subtitle:
    "Учимся различать формальный и неформальный стиль, строить эссе с мнением (тезис, аргументы, контраргумент, вывод), использовать формальные фразы, пассив и продвинутую лексику, а также писать официальные письма и заявления.",
  sections: [
    {
      itemId: "b2a-formal-opinion-01",
      title: "Отличаю формальный и неформальный стиль в письме и речи",
      summary: "Сравниваем формальный и неформальный стиль: какие слова, грамматические конструкции и знаки препинания уместны в эссе и официальном письме.",
      blocks: [
        p(
          "Стиль, или регистр (register), — это выбор слов и грамматических конструкций в зависимости от ситуации, адресата и цели. Сравни: Hi Tom, what's up? и Dear Mr Brown, I am writing to ask… Оба варианта правильные, но первый уместен в сообщении другу, а второй — в официальном письме. В эссе с мнением, заявлении, письме в редакцию и деловом письме нужен формальный или нейтрально-формальный стиль.",
        ),
        table(
          ["Неформально", "Формально", "Перевод"],
          [
            { cells: ["Hi Tom, what's up?", "Dear Mr Brown,", "Привет, Том, как дела? — Уважаемый господин Браун,"], audio: ["Hi Tom, what's up?", "Dear Mr Brown,"] },
            { cells: ["I wanna ask…", "I would like to ask…", "Я хочу спросить…"], audio: ["I wanna ask…", "I would like to ask…"] },
            { cells: ["Can you send me…?", "I would be grateful if you could send me…", "Не могли бы вы прислать мне…"], audio: ["Can you send me…?", "I would be grateful if you could send me…"] },
            { cells: ["Thanks a lot!", "Thank you very much for…", "Большое спасибо за…"], audio: ["Thanks a lot!", "Thank you very much for…"] },
            { cells: ["a lot of people", "a great number of people", "много людей"], audio: ["a lot of people", "a great number of people"] },
            { cells: ["get", "receive", "получить"], audio: ["get", "receive"] },
            { cells: ["tell", "inform", "сообщить"], audio: ["tell", "inform"] },
            { cells: ["find out", "discover", "выяснить"], audio: ["find out", "discover"] },
            { cells: ["put off", "postpone", "отложить"], audio: ["put off", "postpone"] },
            { cells: ["kids", "children", "дети"], audio: ["kids", "children"] },
            { cells: ["stuff", "things / materials", "вещи"], audio: ["stuff", "things"] },
            { cells: ["but", "however", "но, однако"], audio: ["but", "however"] },
            { cells: ["so", "therefore", "поэтому"], audio: ["so", "therefore"] },
            { cells: ["I think", "In my view", "по моему мнению"], audio: ["I think", "In my view"] },
            { cells: ["Cheers", "Yours sincerely", "С уважением"], audio: ["Cheers", "Yours sincerely"] },
          ],
        ),
        note(
          "Формальный стиль — это не просто «длинные слова». В нём избегают кратких форм (I'm, don't, can't), разговорных слов (kids, stuff, get, a lot of), идиом и фразовых глаголов (put off → postpone, find out → discover), восклицательных знаков, прямых вопросов к читателю и сленга. Зато используют пассив (It is believed that…), причастные обороты, формальные связки (moreover, consequently) и полные формы (I am, do not).",
        ),
        list([
          "Неформальные сигналы: I'm, don't, kids, stuff, a lot of, get, find out, put off, so, but, восклицательные знаки, прямые вопросы (What do you think?).",
          "Формальные сигналы: I am, do not, children, materials, a great deal of, receive, discover, postpone, therefore, however, пассив, формальные связки.",
          "Проверь адресата: другу — неформально, учителю или редакции — формально, незнакомой организации — официально.",
          "Цель и аудитория определяют стиль: письмо-заявление — строго формально, личный блог — свободнее.",
        ]),
        quiz(
          [
            q("Ты пишешь заявление на летний курс в университет. Какое приветствие подходит?", ["Hi guys!", "Dear Sir or Madam,", "What's up?", "Hey there!"], 1, "Dear Sir or Madam — стандартное формальное обращение, если имя адресата неизвестно."),
            q("Какое слово лучше заменить в формальном письме: We got your letter yesterday.", ["received", "grabbed", "picked up", "took"], 0, "Get в значении «получить» в формальном стиле заменяется на receive: We received your letter."),
            q("Выбери фразу, уместную в эссе с мнением.", ["I think it's kinda cool.", "In my view, schools should teach financial literacy.", "Loads of kids hate homework.", "Homework is a total nightmare!"], 1, "In my view, schools should teach financial literacy — нейтрально-формальная фраза без разговорных слов и идиом."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в формальном стиле",
          "write",
          "~3 мин",
          "Перепиши предложения так, чтобы они подошли для официального письма:\n1. Hi! Can you send me more info about the course?\n2. I wanna apply for the summer school.\n3. Thanks a lot for your letter. I got it yesterday.\n4. Kids should do more sport, so they'll be healthier.",
          { answer: "1. Dear Sir or Madam, I would be grateful if you could send me more information about the course.\n2. I would like to apply for the summer school.\n3. Thank you very much for your letter. I received it yesterday.\n4. Children should do more sport; therefore, they will be healthier." },
        ),
        task(
          "check-1",
          "Найди разговорные элементы в письме",
          "check",
          "~2 мин",
          "В письме слишком много разговорных элементов. Найди их и замени формальными:\n'Hi! I'm writing because I wanna join your club. I got your email and I think it's great. Can you tell me when it starts? Thanks!'",
          { answer: "Hi! → Dear Sir or Madam,; I'm → I am; wanna join → would like to join; got → received; I think it's great → I find it very interesting; Can you tell me → Could you please inform me / I would be grateful if you could let me know; Thanks! → Thank you for your help." },
        ),
        task(
          "listen-1",
          "Формально или неформально?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай пары предложений. Определи, какое предложение в каждой паре неформальное (Н), а какое формальное (Ф).",
          { audio: ["Can you send me the info? — I would be grateful if you could send me the information.", "I wanna join the course. — I would like to apply for the course.", "Thanks a lot! — Thank you very much for your help."], answer: "1. Н, Ф\n2. Н, Ф\n3. Н, Ф" },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-02",
      title: "Знаю структуру эссе с мнением: введение, аргументы, противоположная точка зрения, вывод",
      summary: "Разбираем структуру эссе с мнением: введение с тезисом, аргументы с примерами, контраргумент и заключение.",
      blocks: [
        p(
          "Эссе с мнением (opinion essay) строится по чёткой схеме. Во введении (introduction) ты знакомишь читателя с темой и формулируешь свою позицию. В основной части (body paragraphs) приводишь 2–3 аргумента, каждый в отдельном абзаце, с примерами. Затем признаёшь противоположную точку зрения (counter-argument) и объясняешь, почему с ней нельзя полностью согласиться. В заключении (conclusion) повторяешь свою позицию другими словами и подводишь итог.",
        ),
        table(
          ["Часть эссе", "Функция", "Полезные фразы"],
          [
            { cells: ["Введение (Introduction)", "тема + позиция (тезис)", "In today's world, … / In my view, … / This essay will discuss…"], audio: ["In my view, technology brings more advantages than disadvantages."] },
            { cells: ["Основная часть (Body paragraphs)", "аргумент + пример", "Firstly, … / For example, … / Moreover, …"], audio: ["Firstly, digital tools help students understand difficult topics."] },
            { cells: ["Контраргумент (Counter-argument)", "чужая точка зрения + ответ", "Opponents argue that… / However, … / Admittedly, … but…"], audio: ["Opponents argue that technology distracts students from learning."] },
            { cells: ["Заключение (Conclusion)", "итог + позиция", "In conclusion, … / All in all, … / To sum up, …"], audio: ["In conclusion, technology should be part of modern education."] },
          ],
        ),
        note(
          "Запомни порядок: Introduction → arguments for → counter-argument → conclusion. Не начинай эссе сразу с аргументов и не вводи новые аргументы в заключении. В каждом абзаце — одна главная мысль. Объём абзаца — 3–5 предложений; всё эссе — 8–10 предложений для формата B2.",
        ),
        list([
          "Введение: 2–3 предложения — общий контекст + тема + тезис.",
          "Основная часть: 2 абзаца по схеме «тезис абзаца (topic sentence) → объяснение → пример».",
          "Контраргумент: 1 абзац — «Некоторые считают, что… Однако…».",
          "Заключение: 2 предложения — вывод + итоговая позиция (без новых аргументов).",
        ]),
        quiz(
          [
            q("В какой части эссе с мнением обычно формулируется тезис (thesis statement)?", ["В заключении", "Во введении", "В контраргументе", "В заголовке"], 1, "Тезис — главное утверждение эссе — обычно стоит в конце введения."),
            q("Какая часть эссе должна идти сразу после аргументов «за»?", ["Введение", "Контраргумент", "Заключение", "Заголовок"], 1, "После аргументов «за» признаём противоположную точку зрения (контраргумент), а затем подводим итог в заключении."),
            q("Что НЕ стоит делать в заключении эссе?", ["Повторить свою позицию другими словами", "Подвести итог аргументам", "Вводить новый сильный аргумент", "Дать итоговую оценку"], 2, "В заключении нельзя вводить новые аргументы — для них не остаётся места и доказательств; лучше повторить позицию и подвести итог."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь план эссе «Нужны ли домашние задания?»",
          "write",
          "~3 мин",
          "Составь план эссе из четырёх частей: введение с тезисом, два аргумента с примерами, контраргумент с ответом и заключение. Напиши по 1–2 предложения для каждой части.",
          { answer: "Образец плана:\n1. Введение: Nowadays, many schools are discussing whether homework is useful. In my view, a small amount of homework can be very beneficial.\n2. Аргумент 1: Firstly, homework helps students revise what they learned in class. For example, doing maths exercises at home makes the rules easier to remember.\n3. Аргумент 2: Moreover, it teaches responsibility: students learn to plan their time.\n4. Контраргумент: Opponents argue that homework causes stress. However, this can be avoided if the tasks are short and clear.\n5. Заключение: In conclusion, homework should be limited to twenty minutes a day." },
        ),
        task(
          "check-1",
          "Расставь части эссе в правильном порядке",
          "check",
          "~2 мин",
          "Расставь предложения в правильном порядке (введение → аргумент → контраргумент → заключение):\n1. In conclusion, homework should be limited to twenty minutes a day.\n2. Some people argue that homework is unnecessary. However, it teaches students to work independently.\n3. Nowadays, many schools are discussing whether homework is useful. In my view, a small amount of homework can be very beneficial.\n4. Firstly, homework helps students revise what they learned in class. For example, doing maths exercises at home makes the rules easier to remember.",
          { answer: "3 → 4 → 2 → 1" },
        ),
        task(
          "speak-1",
          "Проговори структуру эссе",
          "speak",
          "~2 мин",
          "Назови вслух четыре части эссе с мнением и по одной фразе-подсказке для каждой. Затем скажи, в какой части находится контраргумент.",
          { audio: ["Introduction: In my view, …", "Body paragraph: Firstly, … For example, …", "Counter-argument: Opponents argue that… However, …", "Conclusion: In conclusion, …"] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-03",
      title: "Формулирую тезис и аргументы чётко и логично",
      summary: "Учимся писать сильный тезис и строить аргумент по схеме Point → Example → Explanation.",
      blocks: [
        p(
          "Тезис (thesis statement) — это одно предложение, в котором ясно выражена твоя позиция по теме. Хороший тезис конкретный и часто содержит причину или основной довод. Сравни: I think school is important (слишком общо) и In my view, schools should teach financial literacy because it prepares students for adult life (сильный тезис: позиция + причина).",
        ),
        table(
          ["Слабый тезис", "Сильный тезис", "Почему"],
          [
            { cells: ["I think technology is good.", "In my view, schools should use technology because it makes lessons more interactive.", "конкретная позиция + причина"], audio: ["In my view, schools should use technology because it makes lessons more interactive."] },
            { cells: ["Sport is important for everyone.", "I strongly believe that sport should be compulsory at school because it improves both health and concentration.", "конкретика и два довода"], audio: ["I strongly believe that sport should be compulsory at school because it improves both health and concentration."] },
            { cells: ["Homework is bad.", "From my point of view, homework should be limited because students need time to rest.", "чёткая позиция + аргумент"], audio: ["From my point of view, homework should be limited because students need time to rest."] },
            { cells: ["Reading is useful.", "I would argue that reading is the best way to learn a language.", "спорная позиция, которую можно защищать"], audio: ["I would argue that reading is the best way to learn a language."] },
          ],
        ),
        note(
          "Аргумент — это не просто мнение, а мысль, которую можно объяснить и подтвердить. Строим его по схеме PEE: Point (что утверждаю) → Example / Evidence (пример или факт) → Explanation (почему это доказывает тезис). Например: Firstly, homework teaches responsibility (Point). For example, students learn to plan their time and meet deadlines (Example). This helps them in adult life (Explanation).",
        ),
        list([
          "Тезис: In my view, … should … because …",
          "Тезис не должен превращаться в список: одна главная мысль + одна причина.",
          "Аргумент 1: Firstly, … For example, …",
          "Аргумент 2: Moreover, … In addition, …",
          "Проверка: могу ли я объяснить, почему этот аргумент доказывает мою позицию?",
        ]),
        quiz(
          [
            q("Какой тезис самый сильный для эссе «Нужны ли технологии в школе?»", ["I think technology is okay.", "In my view, schools should use technology because it makes lessons more interactive and prepares students for the future.", "Today I want to talk about technology.", "Technology is a topic that many people discuss."], 1, "Сильный тезис называет позицию и причину; остальные варианты слишком общие или не выражают мнения."),
            q("Что из перечисленного — аргумент, а не просто пример?", ["For example, my cousin studies online.", "Homework teaches students to plan their time and meet deadlines.", "In conclusion, homework should be shorter.", "Nowadays many schools discuss homework."], 1, "Аргумент — это утверждение, которое можно объяснить и доказать: Homework teaches students to plan their time… Остальные варианты — пример, вывод или введение темы."),
            q("Какая схема правильно описывает структуру аргумента?", ["Example → Point → Conclusion", "Point → Example → Explanation", "Conclusion → Point → Example", "Explanation → Conclusion → Example"], 1, "Схема PEE: сначала утверждение (Point), затем пример (Example), потом объяснение, почему аргумент работает (Explanation)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сформулируй тезисы к трём темам",
          "write",
          "~4 мин",
          "Сформулируй сильный тезис (позиция + причина) для каждой темы:\n1. Нужны ли технологии в школе?\n2. Должны ли подростки работать?\n3. Стоит ли отменить домашние задания?",
          { answer: "Образцы:\n1. In my view, schools should use technology because it makes lessons more interactive and prepares students for the future.\n2. From my point of view, teenagers should be allowed to work part-time because it teaches them responsibility and financial skills.\n3. I strongly believe that homework should be limited because students need time to rest and pursue their hobbies." },
        ),
        task(
          "check-1",
          "Сделай тезисы сильнее",
          "check",
          "~3 мин",
          "Улучши слабые тезисы: добавь конкретную позицию и причину.\n1. I think reading is good.\n2. Sport is important.\n3. Online shopping has problems.\n4. Exams are stressful.",
          { answer: "Образцы:\n1. In my view, reading is the best way to learn a language because it shows how words are used in real life.\n2. I strongly believe that sport should be compulsory at school because it improves health and concentration.\n3. From my point of view, online shopping should be better regulated because it creates too much packaging waste.\n4. I would argue that exams should be shorter because long tests cause unnecessary stress." },
        ),
        task(
          "speak-1",
          "Тезис и два аргумента",
          "speak",
          "~2 мин",
          "Произнеси вслух свой тезис о технологиях в школе и два аргумента к нему по схеме Point → Example → Explanation.",
          { audio: ["In my view, schools should use technology because it makes lessons more interactive.", "Firstly, digital tools help students understand difficult topics.", "For example, videos make abstract ideas easier to grasp.", "Moreover, technology prepares students for the future."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-04",
      title: "Использую формальные фразы для выражения мнения: In my opinion, I strongly believe, It seems to me",
      summary: "Различаем формальные фразы мнения по силе и оттенку и выбираем подходящую для эссе или официального письма.",
      blocks: [
        p(
          "В эссе и формальном письме важно выражать мнение не слишком категорично и не слишком разговорно. Фразы I think и I feel звучат нейтрально и уместны в речи, но в эссе лучше использовать In my view, From my point of view, As far as I am concerned, It seems to me, I strongly believe, I would argue that. Они различаются по силе и оттенку.",
        ),
        table(
          ["Фраза", "Сила / оттенок", "Пример"],
          [
            { cells: ["I strongly believe", "сильная уверенность", "I strongly believe that reading is the best way to learn a language."], audio: ["I strongly believe that reading is the best way to learn a language."] },
            { cells: ["In my view / From my point of view", "нейтрально-формальное мнение", "In my view, students should have more choice of subjects."], audio: ["In my view, students should have more choice of subjects."] },
            { cells: ["As far as I am concerned", "«что касается меня»", "As far as I am concerned, homework should be optional."], audio: ["As far as I am concerned, homework should be optional."] },
            { cells: ["It seems to me", "мягкое, осторожное мнение", "It seems to me that schools don't teach enough practical skills."], audio: ["It seems to me that schools don't teach enough practical skills."] },
            { cells: ["I would argue that", "мягкое, но уверенное утверждение", "I would argue that the benefits of sport outweigh its risks."], audio: ["I would argue that the benefits of sport outweigh its risks."] },
            { cells: ["There is no doubt that", "уверенность, основанная на фактах", "There is no doubt that climate change is a serious problem."], audio: ["There is no doubt that climate change is a serious problem."] },
          ],
        ),
        note(
          "Русские кальки, которых стоит избегать: According to me → In my view / From my point of view; As for me → As far as I am concerned (или просто In my view). И ещё: не повторяй одно и то же мнение в каждом предложении (In my opinion…, I think…, I believe…). В одном абзаце достаточно одной фразы мнения, остальные предложения — объяснения и примеры.",
        ),
        list([
          "In my opinion — тоже правильно, но в формальном эссе его часто заменяют на In my view / From my point of view.",
          "According to — только для источника: According to the survey…, а не According to me.",
          "It seems to me that + придаточное; From my point of view, + запятая.",
          "I strongly believe that… / I would argue that… / There is no doubt that…",
          "Порядок: мнение → аргумент → пример.",
        ]),
        quiz(
          [
            q("Какая фраза НЕ подходит для формального эссе?", ["In my view, …", "According to me, …", "From my point of view, …", "I strongly believe that…"], 1, "According to me — типичная ошибка-калька; according to используется только с источником (according to the survey). Говорим In my view / From my point of view."),
            q("Выбери фразу, которая звучит мягче и осторожнее всего.", ["There is no doubt that…", "I strongly believe that…", "It seems to me that…", "I am absolutely sure that…"], 2, "It seems to me that… — самое мягкое, осторожное выражение мнения; остальные варианты — сильная уверенность."),
            q("Тебе нужно осторожно выразить несогласие с идеей, что книги скоро исчезнут. Выбери самую удачную фразу.", ["I strongly believe books are the best.", "I would argue that books still have an important place in our lives.", "Obviously, books will never disappear.", "I think books are better than films."], 1, "I would argue that… — вежливая и уверенная формула для спорного утверждения; остальные варианты либо слишком категоричны, либо слишком разговорны."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши мнения в формальном стиле",
          "write",
          "~3 мин",
          "Перепиши предложения, используя формальные фразы из таблицы:\n1. I think online shopping is good.\n2. As for me, homework is a waste of time.\n3. According to me, sport is very important.\n4. I'm sure that technology will change education.",
          { answer: "1. In my view, online shopping has clear advantages.\n2. As far as I am concerned, homework is not the best use of students' time.\n3. From my point of view, sport is extremely important.\n4. There is no doubt that technology will change education." },
        ),
        task(
          "check-1",
          "Исправь ошибки в выражении мнения",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. According to me, exams are stressful.\n2. In my point of view, the rule is unfair.\n3. From my point of view, I strongly believe that reading is the best way to learn.\n4. It seems to me that schools doesn't teach enough practical skills.",
          { answer: "1. In my view, exams are stressful. / From my point of view, …\n2. From my point of view, the rule is unfair.\n3. From my point of view, reading is the best way to learn. / I strongly believe that reading is the best way to learn.\n4. It seems to me that schools do not teach enough practical skills." },
        ),
        task(
          "speak-1",
          "Вырази мнение о трёх вещах",
          "speak",
          "~2 мин",
          "Вырази вслух своё мнение о трёх вещах (домашние задания, социальные сети, спорт), используя три разные фразы: In my view, It seems to me, I strongly believe.",
          { audio: ["In my view, social media has more advantages than disadvantages.", "It seems to me that schools should teach financial literacy.", "I strongly believe that sport should be compulsory at school."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-05",
      title: "Использую фразы для аргументации и примеров: for instance, furthermore, according to",
      summary: "Учимся подкреплять мнение аргументами, примерами и данными с помощью furthermore, for instance, according to, research shows.",
      blocks: [
        p(
          "Чтобы эссе звучало убедительно, одного мнения мало: нужны аргументы, факты и примеры. Для этого используем связки furthermore, moreover, in addition (добавление), for instance, for example, take, for example (пример), according to + источник (ссылка на источник), research shows / statistics show (данные исследований).",
        ),
        table(
          ["Фраза", "Как использовать", "Пример"],
          [
            { cells: ["furthermore / moreover", "начало предложения, запятая после", "Furthermore, according to recent research, sport improves memory."], audio: ["Furthermore, according to recent research, sport improves memory."] },
            { cells: ["for instance / for example", "выделяются запятыми", "For instance, many students learn better in small groups."], audio: ["For instance, many students learn better in small groups."] },
            { cells: ["according to + источник", "не «according to me»", "According to the survey, 70% of students feel stressed before exams."], audio: ["According to the survey, 70% of students feel stressed before exams."] },
            { cells: ["research shows that", "research неисчисляемое", "Research shows that regular exercise improves memory."], audio: ["Research shows that regular exercise improves memory."] },
            { cells: ["statistics show that", "со статистикой", "Statistics show that fewer teenagers read books in their free time."], audio: ["Statistics show that fewer teenagers read books in their free time."] },
            { cells: ["take, for example,", "конкретный пример", "Take, for example, my cousin, who learned English from films."], audio: ["Take, for example, my cousin, who learned English from films."] },
            { cells: ["for one thing", "один из аргументов, часто с for another", "For one thing, sport keeps us healthy."], audio: ["For one thing, sport keeps us healthy."] },
          ],
        ),
        note(
          "Типичные ошибки: according to me → in my view; researches show → research shows; furthermore ставим в начале предложения с запятой (Furthermore, the results were positive), а не в конце. После research shows и statistics show — придаточное с that: Research shows that… Research — неисчисляемое существительное, формы researches в этом значении нет.",
        ),
        list([
          "Добавление: furthermore, moreover, in addition.",
          "Пример: for instance, for example, take… for example, a good example of this is…",
          "Источник и данные: according to the survey, research shows that…, statistics show that…",
          "Один из аргументов: for one thing…, for another…",
        ]),
        quiz(
          [
            q("___ recent research, young people sleep less than before.", ["According to", "According to me", "For instance", "Furthermore"], 0, "According to + источник (recent research): согласно недавним исследованиям."),
            q("Какое предложение с research shows построено без ошибки?", ["Researches show that sport improves memory.", "Research shows that sport improves memory.", "Research show that sport improves memory.", "Research shows that sport improve memory."], 1, "Research — неисчисляемое, глагол в единственном числе: research shows that…; в придаточном sport improves (3-е л. ед. ч.)."),
            q("Какая связка НЕ подходит для добавления аргумента в формальном эссе?", ["Furthermore,", "Moreover,", "In addition,", "For instance,"], 3, "For instance вводит пример, а не новый аргумент. Furthermore, moreover и in addition — связки добавления."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски в аргументах",
          "write",
          "~3 мин",
          "Вставь furthermore, for instance, according to или research shows:\n1. ___, the survey, most students have a smartphone.\n2. ___ that sport improves memory.\n3. Many teenagers spend too much time online. ___, my cousin plays games for three hours a day.\n4. The project is expensive. ___, it will take at least two years.",
          { answer: "1. According to\n2. Research shows\n3. For instance,\n4. Furthermore," },
        ),
        task(
          "check-1",
          "Исправь ошибки в аргументации",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. According to me, the survey is wrong.\n2. Researches show that students need more sleep.\n3. Furthermore the plan is expensive and it is also risky.\n4. For instance swimming and cycling are good for your health.",
          { answer: "1. In my view, the survey is wrong. (according to + источник, не «me»)\n2. Research shows that students need more sleep.\n3. Furthermore, the plan is expensive, and it is also risky.\n4. For instance, swimming and cycling are good for your health. / Swimming and cycling, for instance, are good for your health." },
        ),
        task(
          "speak-1",
          "Аргумент с примером",
          "speak",
          "~2 мин",
          "Приведи вслух аргумент в пользу изучения иностранных языков и подкрепи его примером. Используй furthermore, for instance и according to.",
          { audio: ["Learning a foreign language opens career opportunities. Furthermore, it improves memory.", "For instance, my aunt got a better job after she learned English.", "According to recent research, bilingual people find it easier to focus."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-06",
      title: "Пишу введение и заключение к эссе с мнением",
      summary: "Учимся писать введение с тезисом и заключение с итогом: готовые фразы, образцы и типичные ошибки.",
      blocks: [
        p(
          "Введение и заключение — «рамка» эссе. Введение из 2–3 предложений вводит тему и формулирует тезис: In today's world, … / At present, … / It is often argued that… В заключении мы возвращаемся к тезису другими словами, подводим итог аргументам и даём итоговую оценку: In conclusion, … / To conclude, … / To sum up, …",
        ),
        table(
          ["Часть", "Шаги", "Примеры фраз"],
          [
            { cells: ["Введение, шаг 1", "общий контекст", "In today's world, … / At present, … / It is often argued that…"], audio: ["In today's world, technology is used in almost every classroom."] },
            { cells: ["Введение, шаг 2", "тема и вопрос", "This essay will discuss whether… / To what extent…?"], audio: ["This essay will discuss whether technology really helps students learn."] },
            { cells: ["Введение, шаг 3", "тезис", "In my view, … / I strongly believe that…"], audio: ["In my view, technology brings more advantages than disadvantages."] },
            { cells: ["Заключение, шаг 1", "итог", "In conclusion, / To sum up, / All in all,"], audio: ["In conclusion, technology should be part of modern education."] },
            { cells: ["Заключение, шаг 2", "позиция другими словами", "I believe that… / In my view, …"], audio: ["I believe that its benefits are more important than its drawbacks."] },
            { cells: ["Заключение, шаг 3", "итоговая оценка или рекомендация", "Therefore, schools should… / I would recommend that…"], audio: ["Therefore, schools should use technology wisely."] },
          ],
        ),
        p(
          "Образец введения: In today's world, technology is used in almost every classroom. However, some people doubt whether it really helps students learn. In my view, technology brings more advantages than disadvantages because it makes lessons more interesting and prepares students for the future.\nОбразец заключения: In conclusion, technology makes lessons more interesting and prepares students for their future careers. Although it has some drawbacks, I strongly believe that schools should continue to use it wisely.",
        ),
        note(
          "Типичные ошибки: в заключении нельзя вводить новые аргументы; не начинай его с As I said before или As I wrote above — лучше To sum up / In conclusion. Не пиши In a conclusion (без артикля a). Во введении не давай сразу вывод — только тему и позицию. Фразы Nowadays и Currently в эссе допустимы, но не в каждом предложении; к тому же в учебных текстах часто уместнее In today's world / At present.\nПолезные советы: введение не должно быть длиннее 3–4 предложений; заключение не должно содержать новых фактов и примеров; не повторяй тезис слово в слово — перефразируй (schools should teach financial literacy → financial education should be part of the school curriculum); проверь, понятна ли твоя позиция из введения и главный вывод из заключения.",
        ),
        quiz(
          [
            q("Какое предложение лучше всего подойдёт для начала введения к эссе о технологиях в школе?", ["In conclusion, technology is useful.", "In today's world, technology is used in almost every classroom.", "For example, my school has tablets.", "However, some people disagree."], 1, "Введение начинается с общего контекста: In today's world, technology is used… Остальные варианты — вывод, пример или контраст, а не начало введения."),
            q("Какая фраза лучше всего подходит для начала заключения?", ["Firstly,", "In conclusion,", "For instance,", "On the other hand,"], 1, "In conclusion — типичное начало заключения; firstly и for instance уместны в основной части, on the other hand — для противопоставления."),
            q("Что не так с этим заключением: In conclusion, online learning is cheaper. Also, my sister likes it. Finally, we should ban traditional schools.", ["Оно слишком короткое", "В нём появляется новый личный пример и необоснованное требование, а не итог аргументов", "В нём нет слова In conclusion", "В нём слишком много аргументов"], 1, "В заключении не должно быть новых личных примеров (my sister likes it) и неожиданных требований; там подводят итог уже сказанному."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши введение и заключение к эссе о технологиях",
          "write",
          "~4 мин",
          "Напиши введение (3 предложения: контекст, вопрос, тезис) и заключение (2–3 предложения: итог, позиция, рекомендация) к эссе «Нужны ли технологии в школе?».",
          { answer: "Образец введения: In today's world, technology is used in almost every classroom. However, some people doubt whether it really helps students learn. In my view, technology brings more advantages than disadvantages because it makes lessons more interesting and prepares students for the future.\nОбразец заключения: In conclusion, technology makes lessons more interesting and prepares students for their future careers. Although it has some drawbacks, I strongly believe that schools should continue to use it wisely." },
        ),
        task(
          "check-1",
          "Исправь ошибки во введении и заключении",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. In a conclusion, schools should teach financial literacy.\n2. In today's world, in today's world technology is used everywhere.\n3. In conclusion, I think that my cousin learned a lot from online lessons.\n4. To sum up, In my view, in my opinion, schools should offer more choice.",
          { answer: "1. In conclusion, schools should teach financial literacy.\n2. In today's world, technology is used everywhere.\n3. In conclusion, online lessons can be as effective as traditional ones. (без нового личного примера)\n4. To sum up, schools should offer more choice." },
        ),
        task(
          "speak-1",
          "Проговори введение и заключение",
          "speak",
          "~2 мин",
          "Проговори вслух своё введение и заключение, не подглядывая. Следи за интонацией и паузами после связок In conclusion, Although, However.",
          { audio: ["In today's world, technology is used in almost every classroom.", "In my view, technology brings more advantages than disadvantages.", "In conclusion, technology should be part of modern education.", "Although it has some drawbacks, I strongly believe that its benefits are more important."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-07",
      title: "Использую пассив, связки и продвинутую лексику в формальном тексте",
      summary: "Повышаем формальность текста с помощью пассива, безличных конструкций, номинализаций и продвинутой лексики.",
      blocks: [
        p(
          "Формальный текст отличается не только длиной слов, но и грамматикой. Во-первых, в нём чаще используют пассив: It is widely believed that…, Technology is used in every classroom, All options should be considered. Во-вторых, — безличные конструкции и номинализации: people think → it is believed; to develop → the development of. В-третьих, — формальные связки: despite, therefore, consequently, moreover, nevertheless.",
        ),
        table(
          ["Разговорно / просто", "Формально", "Что изменилось"],
          [
            { cells: ["People think that…", "It is widely believed that…", "безличная конструкция с пассивом"], audio: ["People think that…", "It is widely believed that…"] },
            { cells: ["Technology helps students learn.", "Technology can improve students' learning.", "точнее и формальнее глагол"], audio: ["Technology helps students learn.", "Technology can improve students' learning."] },
            { cells: ["There are a lot of problems.", "There are numerous problems.", "продвинутая лексика"], audio: ["There are a lot of problems.", "There are numerous problems."] },
            { cells: ["It is very important.", "It is essential / crucial.", "точнее, формальнее"], audio: ["It is very important.", "It is essential."] },
            { cells: ["Kids get better results.", "Students achieve better results.", "нейтральная лексика + продвинутый глагол"], audio: ["Kids get better results.", "Students achieve better results."] },
            { cells: ["but", "however / nevertheless", "формальная связка"], audio: ["but", "however"] },
            { cells: ["so", "therefore / consequently", "формальная связка"], audio: ["so", "therefore"] },
            { cells: ["because of", "due to / owing to", "формальный предлог"], audio: ["because of", "due to"] },
            { cells: ["We should think about…", "…should be considered.", "пассив"], audio: ["We should think about this problem.", "This problem should be considered."] },
          ],
        ),
        note(
          "Не перегружай текст: пассив и «умные» слова должны быть уместны. Не превращай каждое предложение в пассив — иногда активный залог яснее: Students use computers every day. Проверь, понимаешь ли ты разницу: People believe (разговорно) → It is believed (формально); a lot of → a great deal of / numerous; very important → essential; get → receive / obtain; show → demonstrate.",
        ),
        list([
          "Безличные конструкции: It is believed that…, It is said that…, It is often argued that…",
          "Пассив: should be considered, can be improved, is used, must be protected.",
          "Номинализации: to develop → the development of; to educate → education; to pollute → pollution.",
          "Продвинутая лексика: essential, significant, beneficial, numerous, drawback, advantage, solution.",
        ]),
        quiz(
          [
            q("Замени разговорное People think that… на формальный вариант.", ["People are thinking that…", "It is widely believed that…", "We think that…", "Everybody says…"], 1, "It is widely believed that… — безличная конструкция с пассивом, типичная для формального текста."),
            q("Выбери самое формальное предложение.", ["The new rule should be considered carefully.", "We should think about the new rule.", "Let's have a look at the new rule.", "The new rule is kinda important."], 0, "Пассив should be considered и наречие carefully делают предложение формальным; остальные варианты разговорные."),
            q("Какая замена НЕ делает текст более формальным?", ["a lot of → numerous", "get → receive", "very important → essential", "help → lend a hand"], 3, "Lend a hand — разговорная идиома; остальные замены действительно повышают формальность."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в формальном стиле",
          "write",
          "~4 мин",
          "Перепиши предложения, используя пассив, безличные конструкции и формальную лексику:\n1. People think that smartphones are bad for kids.\n2. There are a lot of problems with the new system.\n3. We should think about this problem.\n4. So the plan is very important.",
          { answer: "1. It is widely believed that smartphones have a negative effect on children.\n2. There are numerous problems with the new system.\n3. This problem should be considered.\n4. Therefore, the plan is essential." },
        ),
        task(
          "check-1",
          "Найди разговорные элементы в тексте",
          "check",
          "~2 мин",
          "В тексте слишком много разговорных элементов. Найди их и замени формальными:\n'People say that online learning is good, but some kids get worse results because of a lot of distractions.'",
          { answer: "People say → It is said; good → effective / beneficial; but → however; kids → students / children; get → achieve / receive; because of → due to; a lot of → numerous / a great deal of." },
        ),
        task(
          "speak-1",
          "Перефразируй формально",
          "speak",
          "~2 мин",
          "Перефразируй вслух разговорные предложения в формальном стиле.",
          { audio: ["People think that reading is useful. — It is widely believed that reading is beneficial.", "We should consider the problem. — The problem should be considered.", "There are a lot of advantages. — There are numerous advantages."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-08",
      title: "Пишу эссе с мнением «Нужны ли технологии в школе?»",
      summary: "Собираем всё вместе: пишем эссе с мнением из 8–10 предложений по теме «Нужны ли технологии в школе?».",
      blocks: [
        p(
          "Сейчас соберём всё вместе и напишем эссе из 8–10 предложений по теме «Нужны ли технологии в школе?». Сначала план, потом черновик, потом проверка. Помни структуру: введение с тезисом → два аргумента с примерами → контраргумент с ответом → заключение.\nПолный образец эссе: In today's world, technology is used in almost every classroom. However, some people doubt whether it really helps students learn. In my view, technology brings more advantages than disadvantages because it makes lessons more interesting and prepares students for the future. Firstly, digital tools help students understand difficult topics. For example, videos and interactive tasks make abstract ideas easier to grasp. Moreover, technology prepares young people for the job market. According to recent research, most jobs now require basic digital skills. Opponents argue that technology distracts students from learning. However, this problem can be solved if teachers give clear rules and use special programmes. In conclusion, technology should be part of modern education. Although it has some drawbacks, I strongly believe that its benefits are more important.",
        ),
        list(
          [
            "Введение: In today's world, technology is used in almost every classroom. In my view, it brings more advantages than disadvantages because it makes lessons more interesting.",
            "Аргумент 1: Firstly, digital tools help students understand difficult topics. For example, videos and interactive tasks make abstract ideas easier to grasp.",
            "Аргумент 2: Moreover, technology prepares young people for the future. According to recent research, most jobs now require basic digital skills.",
            "Контраргумент: Opponents argue that technology distracts students from learning. However, this problem can be solved if teachers give clear rules and use special programmes.",
            "Заключение: In conclusion, technology should be part of modern education. Although it has some drawbacks, its benefits are more important.",
          ],
          true,
        ),
        table(
          ["Критерий", "Что должно быть в эссе", "Проверь себя"],
          [
            { cells: ["Тезис", "чёткая позиция во введении", "In my view, … because …"], audio: ["In my view, technology brings more advantages than disadvantages."] },
            { cells: ["Аргументы", "2 аргумента с примерами", "Firstly, … For example, … Moreover, …"], audio: ["Firstly, digital tools help students understand difficult topics."] },
            { cells: ["Контраргумент", "чужая точка зрения + ответ", "Opponents argue that… However, …"], audio: ["Opponents argue that technology distracts students from learning."] },
            { cells: ["Формальный стиль", "без кратких форм, сленга и идиом", "It is believed, should be considered, therefore"], audio: ["According to recent research, most jobs now require basic digital skills."] },
            { cells: ["Заключение", "итог без новых аргументов", "In conclusion, …"], audio: ["In conclusion, technology should be part of modern education."] },
          ],
        ),
        note(
          "Перед сдачей проверь: 1) есть ли тезис во введении; 2) подтверждён ли каждый аргумент примером; 3) есть ли контраргумент и ответ на него; 4) нет ли в заключении новых аргументов; 5) нет ли разговорных слов (kids, a lot of, get, stuff) и идиом; 6) правильно ли расставлены запятые после связок (However, … / Moreover, …).",
        ),
        quiz(
          [
            q("Какая часть эссе пропущена в плане: введение → аргумент 1 → аргумент 2 → заключение?", ["Контраргумент", "Тезис", "Заголовок", "Пример"], 0, "В эссе с мнением между аргументами и заключением должен быть контраргумент — признание противоположной точки зрения и ответ на неё."),
            q("Какое предложение лучше всего подходит для контраргумента?", ["Firstly, technology makes lessons more interesting.", "Opponents argue that technology distracts students from learning.", "In conclusion, technology should be part of education.", "In my view, technology brings more advantages."], 1, "Opponents argue that… вводит мнение противников — это контраргумент; остальные варианты — аргументы или вывод."),
            q("Какая фраза нарушает формальный стиль эссе?", ["It is widely believed that technology improves learning.", "Students should be taught digital skills.", "Technology is kinda useful for kids.", "Moreover, it prepares students for the future."], 2, "Kinda и kids — разговорные слова; в формальном эссе их заменяют на rather / students (children)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе «Нужны ли технологии в школе?»",
          "write",
          "~6 мин",
          "Напиши эссе из 8–10 предложений по теме «Нужны ли технологии в школе?». Следуй плану: введение с тезисом → аргумент 1 с примером → аргумент 2 с примером → контраргумент с ответом → заключение.",
          { answer: "Образец — см. полный образец в разделе: In today's world, technology is used in almost every classroom. However, some people doubt whether it really helps students learn. In my view, technology brings more advantages than disadvantages because it makes lessons more interesting and prepares students for the future. Firstly, digital tools help students understand difficult topics. For example, videos and interactive tasks make abstract ideas easier to grasp. Moreover, technology prepares young people for the job market. According to recent research, most jobs now require basic digital skills. Opponents argue that technology distracts students from learning. However, this problem can be solved if teachers give clear rules and use special programmes. In conclusion, technology should be part of modern education. Although it has some drawbacks, I strongly believe that its benefits are more important." },
        ),
        task(
          "check-1",
          "Проверь эссе по чек-листу",
          "check",
          "~3 мин",
          "Перечитай своё эссе и ответь на вопросы чек-листа:\n1. Есть ли во введении тезис с причиной?\n2. Есть ли два аргумента с примерами?\n3. Есть ли контраргумент и ответ на него?\n4. Есть ли в заключении новые аргументы?\n5. Есть ли разговорные слова (kids, a lot of, get, stuff)?\n6. Стоят ли запятые после However, Moreover, In conclusion?",
          { answer: "1. Да: In my view, … because …\n2. Да: Firstly, … For example, … Moreover, …\n3. Да: Opponents argue that… However, …\n4. Нет, в заключении только итог.\n5. Нет, они заменены формальными словами.\n6. Да, связки в начале предложения выделены запятой." },
        ),
        task(
          "speak-1",
          "Прочитай эссе вслух",
          "speak",
          "~3 мин",
          "Прочитай своё эссе вслух, делая паузу после каждой связки. Затем перескажи его основную мысль в двух предложениях без текста.",
          { audio: ["In today's world, technology is used in almost every classroom.", "Firstly, digital tools help students understand difficult topics.", "Opponents argue that technology distracts students from learning.", "In conclusion, technology should be part of modern education."] },
        ),
      ],
    },
    {
      itemId: "b2a-formal-opinion-09",
      title: "Пишу формальное письмо или заявление (6–7 предложений)",
      summary: "Учимся писать официальное письмо: обращение, цель письма, основная часть, просьба, завершение и подпись.",
      blocks: [
        p(
          "Формальное письмо (a formal letter) — это заявление, запрос, жалоба или письмо в редакцию. Оно строится по схеме: обращение (salutation) → зачем ты пишешь (I am writing to…) → основная часть с деталями → просьба или ожидание ответа (I would be grateful if… / I look forward to hearing from you) → подпись (Yours faithfully / Yours sincerely).",
        ),
        table(
          ["Часть письма", "Функция", "Фразы"],
          [
            { cells: ["Обращение", "приветствие", "Dear Sir or Madam, / Dear Mr Brown,"], audio: ["Dear Sir or Madam,", "Dear Mr Brown,"] },
            { cells: ["Начало", "цель письма", "I am writing to apply for… / I am writing to enquire about… / I am writing to express my concern about…"], audio: ["I am writing to apply for the summer course."] },
            { cells: ["Основная часть", "детали, аргументы", "I am particularly interested in… / According to your website, … / I would also like to know…"], audio: ["I am particularly interested in the speaking module."] },
            { cells: ["Просьба", "что ты хочешь", "I would be grateful if you could… / Could you please send me…?"], audio: ["I would be grateful if you could send me more information."] },
            { cells: ["Завершение", "ожидание ответа", "I look forward to hearing from you."], audio: ["I look forward to hearing from you."] },
            { cells: ["Подпись", "завершение письма", "Yours faithfully, (если Dear Sir or Madam) / Yours sincerely, (если Dear Mr Brown)"], audio: ["Yours faithfully,", "Yours sincerely,"] },
          ],
        ),
        note(
          "Образец письма: Dear Sir or Madam, I am writing to apply for the summer English course advertised on your website. I am a sixteen-year-old student and I have been studying English for five years. I am particularly interested in the speaking and presentation modules. I would be grateful if you could send me more information about the dates and the fees. I look forward to hearing from you. Yours faithfully, Anna Petrova.\nПравила формального письма: 1) не используй краткие формы (I'm, I'd) — пиши I am, I would; 2) не используй идиомы и сленг; 3) обращение и подпись должны соответствовать друг другу: Dear Sir or Madam → Yours faithfully; Dear Mr Brown → Yours sincerely; 4) после I look forward to нужен -ing: to hearing from you; 5) после I would be grateful if — could/would, а не can/will.",
        ),
        list([
          "Заявление на курс: I am writing to apply for… + расскажи о себе + спроси о деталях.",
          "Запрос информации: I am writing to enquire about… + конкретные вопросы.",
          "Жалоба: I am writing to express my concern about… / I am writing to complain about… + факты + просьба о решении.",
          "Проверка: обращение ↔ подпись, нет кратких форм, есть I would be grateful if…, есть I look forward to hearing from you.",
        ]),
        quiz(
          [
            q("Ты пишешь письмо в организацию и не знаешь имени адресата. Какое обращение и подпись выбрать?", ["Dear Mr Brown, … Yours faithfully", "Dear Sir or Madam, … Yours faithfully", "Dear Sir or Madam, … Yours sincerely", "Hi there, … Cheers"], 1, "Если имя неизвестно, пишем Dear Sir or Madam, а в конце — Yours faithfully."),
            q("Какое предложение лучше всего начать письмо-заявление на летний курс?", ["I wanna join your course.", "I am writing to apply for the summer course advertised on your website.", "Hi! Tell me about the course.", "I think your course is cool."], 1, "I am writing to apply for… — стандартное формальное начало письма-заявления."),
            q("Какое предложение правильно завершает формальное письмо: I look forward to…?", ["I look forward to hear from you.", "I look forward to hearing from you.", "I look forward to hear you.", "I'm looking forward to hear from you."], 1, "После look forward to нужен герундий: to hearing from you."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши формальное письмо",
          "write",
          "~5 мин",
          "Напиши формальное письмо (6–7 предложений) на одну из тем: заявление на летний языковой курс, запрос информации о курсе или жалоба на онлайн-магазин. Используй обращение, I am writing to…, I would be grateful if…, I look forward to hearing from you и подпись.",
          { answer: "Образец: Dear Sir or Madam, I am writing to apply for the summer English course advertised on your website. I am a sixteen-year-old student and I have been studying English for five years. I am particularly interested in the speaking and presentation modules. I would be grateful if you could send me more information about the dates and the fees. I look forward to hearing from you. Yours faithfully, Anna Petrova." },
        ),
        task(
          "check-1",
          "Исправь ошибки в формальном письме",
          "check",
          "~2 мин",
          "В письме пять ошибок. Исправь их:\n1. Dear Sir or Madam, I'm writing to apply for the course.\n2. I wanna know the price.\n3. I would be grateful if you can send me more details.\n4. I look forward to hear from you.\n5. Yours sincerely, Anna Petrova.",
          { answer: "1. Dear Sir or Madam, I am writing to apply for the course.\n2. I would like to know the price. / I would be grateful if you could tell me the price.\n3. I would be grateful if you could send me more details.\n4. I look forward to hearing from you.\n5. Yours faithfully, Anna Petrova." },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай своё письмо и проверь, нет ли в нём кратких форм и разговорных слов. Через 3 дня напиши новое письмо на другую тему (запрос информации или жалоба) по той же структуре.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
