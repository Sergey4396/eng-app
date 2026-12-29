// Урок B1.1 · Тема «Отношения и конфликты» (friends-relationships).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FRIENDS_RELATIONSHIPS_LESSON: CourseLesson = {
  slug: "friends-relationships",
  title: "Отношения и конфликты",
  subtitle:
    "Говорим о дружбе и отношениях, различаем Present Simple и Present Continuous, изучаем глаголы состояния, этапы отношений, конфликты, советы и пишем сообщение другу.",
  sections: [
    {
      itemId: "b1a-friends-relationships-01",
      title: "Present Simple и Present Continuous в речи о людях",
      summary: "Различаем привычные действия и то, что происходит сейчас или временно, когда рассказываем о друзьях и отношениях.",
      blocks: [
        p(
          "Когда мы говорим о людях и отношениях, Present Simple описывает привычки, обычные действия и факты: I usually meet my friends at the weekend. Present Continuous — то, что происходит сейчас, вокруг текущего момента или временно: Look! He is talking to his new neighbour.",
        ),
        table(
          ["Present Simple (привычка, факт)", "Present Continuous (сейчас, временно)"],
          [
            { cells: ["I usually meet my friends at the weekend.", "Look! He is talking to his new neighbour."], audio: ["I usually meet my friends at the weekend.", "Look! He is talking to his new neighbour."] },
            { cells: ["She always helps me with my homework.", "She is staying with her cousin this week."], audio: ["She always helps me with my homework.", "She is staying with her cousin this week."] },
            { cells: ["We play football every Sunday.", "We are playing football in the park now."], audio: ["We play football every Sunday.", "We are playing football in the park now."] },
            { cells: ["They don't live together.", "They are looking for a flat together at the moment."], audio: ["They don't live together.", "They are looking for a flat together at the moment."] },
            { cells: ["Does he call you every day?", "Is he calling you right now?"], audio: ["Does he call you every day?", "Is he calling you right now?"] },
          ],
        ),
        note(
          "Слова-подсказки: usually, always, often, every day, at the weekend, on Sundays → Present Simple; now, right now, at the moment, today, this week, look!, listen! → Present Continuous. Обрати внимание на форму: he goes (не he gos), she is chatting (chat → chatting, удваиваем t).",
        ),
        list([
          "Привычка: I meet my best friend twice a week.",
          "Факт: My sister lives in another city.",
          "Сейчас: I'm waiting for my friend near the cinema.",
          "Временная ситуация: This month we are preparing for the exams together.",
          "Раздражение с always: He is always losing his keys! (жалоба на привычку)",
        ]),
        quiz(
          [
            q("Look! Dan ___ to his new classmate.", ["talks", "is talking", "talk", "was talking"], 1, "Look! — сигнал Present Continuous: is talking."),
            q("My friends and I usually ___ at the park on Saturdays.", ["meets", "meet", "are meeting", "met"], 1, "usually → Present Simple; friends and I = we → meet."),
            q("— Where is Kate? — She ___ for her friend at the café right now.", ["waits", "is waiting", "wait", "waited"], 1, "right now → Present Continuous: is waiting."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь глагол в нужную форму",
          "write",
          "~3 мин",
          "Раскрой скобки, выбрав Present Simple или Present Continuous:\n1. My sister usually ___ (study) in the evening.\n2. Look! The boys ___ (play) football in the yard.\n3. She ___ (not / like) noisy parties.\n4. We ___ (stay) with our aunt this week.\n5. ___ he ___ (call) you every evening?",
          { answer: "1. studies\n2. are playing\n3. doesn't like\n4. are staying\n5. Does … call" },
        ),
        task(
          "speak-1",
          "Что обычно и что сейчас",
          "speak",
          "~2 мин",
          "Скажи по 2 предложения в Present Simple (что ты и твои друзья обычно делаете вместе) и в Present Continuous (что вы делаете сегодня или на этой неделе).",
          { audio: ["I usually meet my friends at the weekend.", "We often play board games together.", "This week we are preparing for the English test.", "Right now I am waiting for my friend."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She is knowing my brother well.\n2. Look! He talks to his new neighbour.\n3. They are live together now.\n4. He go to the gym every day.",
          { answer: "1. She knows my brother well.\n2. Look! He is talking to his new neighbour.\n3. They are living together now.\n4. He goes to the gym every day." },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-02",
      title: "Глаголы состояния (state verbs)",
      summary: "Узнаём глаголы, которые описывают состояние и не употребляются в Continuous: know, like, believe, want, need и другие.",
      blocks: [
        p(
          "Глаголы состояния (state verbs) описывают не действие, а состояние, чувство, мнение или принадлежность: знать, любить, верить, хотеть, нуждаться. В этих значениях они обычно не употребляются в Present Continuous — только в Present Simple: I know him well. She likes music.",
        ),
        table(
          ["Глагол состояния", "Пример", "Типичная ошибка"],
          [
            { cells: ["know — знать", "I know him well.", "I am knowing him."] },
            { cells: ["like / love / hate — нравиться / любить / ненавидеть", "She likes music. He hates lies.", "She is liking music."] },
            { cells: ["believe — верить, полагать", "I don't believe this story.", "I am not believing this story."] },
            { cells: ["want — хотеть", "He wants to meet you.", "He is wanting to meet you."] },
            { cells: ["need — нуждаться", "We need more time.", "We are needing more time."] },
            { cells: ["understand — понимать", "Do you understand the question?", "Are you understanding…?"] },
            { cells: ["belong — принадлежать", "This bike belongs to my brother.", "This bike is belonging to…"] },
            { cells: ["cost — стоить", "It costs too much.", "It is costing too much."] },
            { cells: ["seem — казаться", "He seems friendly.", "He is seeming friendly."] },
            { cells: ["remember — помнить", "I remember her name.", "I am remembering her name."] },
          ],
        ),
        note(
          "С глаголами состояния в вопросах и отрицаниях нужны do / does / did, а не be: Do you know him? (не Are you knowing him?) She doesn't like coffee. I didn't understand the question. В Present Simple не забывай окончание -s: He knows. She wants.",
        ),
        list([
          "I know him well. — Я хорошо его знаю.",
          "She likes music. — Ей нравится музыка.",
          "I don't believe this story. — Я не верю этой истории.",
          "This soup tastes delicious. — Этот суп вкусный.",
          "The bag belongs to my sister. — Сумка принадлежит моей сестре.",
        ]),
        quiz(
          [
            q("I ___ him very well — we went to the same school.", ["know", "am knowing", "knows", "knowing"], 0, "know — глагол состояния, только Present Simple: I know."),
            q("___ you believe his story?", ["Are", "Do", "Does", "Is"], 1, "С глаголом состояния вопрос строится через do: Do you believe…?"),
            q("This bag ___ to my sister.", ["is belonging", "belongs", "belong", "is belong"], 1, "belong — глагол состояния; this bag = it → belongs."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь глагол в Present Simple",
          "write",
          "~2 мин",
          "Раскрой скобки:\n1. He ___ (know) my cousin.\n2. They ___ (not / believe) this story.\n3. She ___ (want) to go out with him.\n4. ___ you ___ (understand) the rule?\n5. This car ___ (cost) a lot of money.",
          { answer: "1. knows\n2. don't believe\n3. wants\n4. Do … understand\n5. costs" },
        ),
        task(
          "check-1",
          "Исправь ошибки с state verbs",
          "check",
          "~3 мин",
          "Найди и исправь ошибки:\n1. I am knowing his brother.\n2. She is liking Italian food.\n3. Are you understanding me?\n4. He is wanting to make friends with you.\n5. This book is belonging to me.",
          { answer: "1. I know his brother.\n2. She likes Italian food.\n3. Do you understand me?\n4. He wants to make friends with you.\n5. This book belongs to me." },
        ),
        task(
          "speak-1",
          "Правда или нет?",
          "speak",
          "~2 мин",
          "Закончи вслух 5 предложений о себе и друзьях, используя know, like, want, need, remember: I know…, I don't believe…",
          { audio: ["I know my best friend very well.", "I don't believe stories about ghosts.", "I want to meet my friends this weekend.", "I need more free time for sport."] },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-03",
      title: "State verbs: состояние и действие",
      summary: "Различаем глаголы think, have, see, taste, smell, look в значении состояния (Simple) и действия (Continuous).",
      blocks: [
        p(
          "Некоторые глаголы могут быть и глаголами состояния, и глаголами действия. В значении состояния используем Present Simple, а в значении действия — Present Continuous. Смысл предложения при этом меняется.",
        ),
        table(
          ["Глагол", "Состояние → Present Simple", "Действие → Present Continuous"],
          [
            { cells: ["think", "I think he is right. (считаю, полагаю)", "I'm thinking about the weekend. (обдумываю)"], audio: ["I think he is right.", "I'm thinking about the weekend."] },
            { cells: ["have", "He has a car. (владеет)", "He's having lunch. (обедает)"], audio: ["He has a car.", "He's having lunch."] },
            { cells: ["see", "I see her every day. (вижу)", "I'm seeing the doctor tomorrow. (иду на приём)"], audio: ["I see her every day.", "I'm seeing the doctor tomorrow."] },
            { cells: ["taste", "This soup tastes delicious. (на вкус)", "The chef is tasting the soup. (пробует)"], audio: ["This soup tastes delicious.", "The chef is tasting the soup."] },
            { cells: ["smell", "The flowers smell nice. (пахнут)", "She is smelling the flowers. (нюхает)"], audio: ["The flowers smell nice.", "She is smelling the flowers."] },
            { cells: ["look", "You look happy. (выглядишь)", "He is looking at the photo. (смотрит)"], audio: ["You look happy.", "He is looking at the photo."] },
          ],
        ),
        note(
          "Запомни пары: I think (я считаю) ≠ I'm thinking (я обдумываю); He has a sister (у него есть сестра) ≠ He's having a shower (он принимает душ); It tastes sweet (оно сладкое на вкус) ≠ She is tasting it (она его пробует). В значении состояния эти глаголы не ставятся в Continuous.",
        ),
        list([
          "I think it's a great idea. — I'm thinking about your idea.",
          "She has two brothers. — She's having lunch with her aunt now.",
          "This cake tastes sweet. — She is tasting the cake.",
          "You look tired today. — He is looking at his new bike.",
        ]),
        quiz(
          [
            q("I ___ about our holiday in Italy at the moment.", ["think", "am thinking", "thinks", "thinking"], 1, "at the moment + «обдумываю» → Present Continuous: am thinking."),
            q("He can't come to the phone now — he ___ a shower.", ["has", "is having", "have", "having"], 1, "have a shower = принимать душ, действие сейчас → is having."),
            q("This soup ___ delicious! Can I have some more?", ["tastes", "is tasting", "taste", "tasting"], 0, "taste в значении «быть на вкус» — глагол состояния: tastes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери правильную форму",
          "write",
          "~3 мин",
          "Выбери Present Simple или Present Continuous:\n1. I think / am thinking this film is boring.\n2. She has / is having a new bike.\n3. Look! He tastes / is tasting the soup.\n4. We see / are seeing our grandparents every Sunday.\n5. You look / are looking great today!",
          { answer: "1. think\n2. has\n3. is tasting\n4. see\n5. look" },
        ),
        task(
          "speak-1",
          "Объясни разницу",
          "speak",
          "~2 мин",
          "Придумай и скажи вслух по одному предложению с каждой парой: think / am thinking, has / is having, tastes / is tasting, look / am looking.",
          { audio: ["I think he is a good friend.", "I'm thinking about the weekend.", "She has a lot of friends.", "She is having dinner with us.", "This ice cream tastes great.", "He is looking at the photos."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I am thinking he is right.\n2. Look! He is have lunch.\n3. This tea is tasting very sweet.\n4. She is having a lot of friends.",
          { answer: "1. I think he is right.\n2. Look! He is having lunch.\n3. This tea tastes very sweet.\n4. She has a lot of friends." },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-04",
      title: "Этапы и виды отношений",
      summary: "Называем этапы отношений: meet someone, make friends, go out with, fall in love, get married, break up.",
      blocks: [
        p(
          "Отношения между людьми проходят разные этапы. Важно не только знать слова, но и правильно использовать предлоги: go out with somebody, fall in love with somebody, get married to somebody, break up with somebody.",
        ),
        table(
          ["Этап", "Фраза", "Пример"],
          [
            { cells: ["1. Познакомиться", "meet someone", "We met at a friend's birthday party."], audio: ["meet someone", "We met at a friend's birthday party."] },
            { cells: ["2. Подружиться", "make friends (with)", "They made friends at the sports camp."], audio: ["make friends", "They made friends at the sports camp."] },
            { cells: ["3. Узнать поближе", "get to know each other", "It took them a year to get to know each other well."], audio: ["get to know each other"] },
            { cells: ["4. Встречаться", "go out with somebody", "She has been going out with Tom for a year."], audio: ["go out with somebody", "She has been going out with Tom for a year."] },
            { cells: ["5. Влюбиться", "fall in love with somebody", "He fell in love with her at first sight."], audio: ["fall in love with somebody", "He fell in love with her at first sight."] },
            { cells: ["6. Пожениться", "get married (to somebody)", "They got married last June."], audio: ["get married", "They got married last June."] },
            { cells: ["7. Расстаться", "break up (with somebody)", "After two years together they broke up."], audio: ["break up", "After two years together they broke up."] },
            { cells: ["Снова сойтись", "get back together", "A month later they got back together."], audio: ["get back together", "A month later they got back together."] },
          ],
        ),
        note(
          "Запомни предлоги: go out WITH somebody, fall in love WITH somebody, get married TO somebody, break up WITH somebody. После get married не говорим with: They got married to each other. Также: a couple — пара, a partner — партнёр, a close friend — близкий друг, a relationship — отношения.",
        ),
        list([
          "They met at university, fell in love and got married two years later.",
          "We have been friends since primary school.",
          "My cousin is going out with a boy from her college.",
          "He broke up with his girlfriend, but they got back together in the summer.",
          "It is important to have a good relationship with your partner.",
        ]),
        quiz(
          [
            q("They met at university, ___ in love and got married.", ["fall", "fell", "falling", "fallen"], 1, "Прошедшее время от fall — fell: fell in love."),
            q("She has been going out ___ Mark for six months.", ["with", "to", "for", "on"], 0, "go out with somebody — встречаться с кем-либо."),
            q("После трёх лет вместе они расстались. Выбери правильное предложение.", ["After three years together they broke up.", "After three years together they got married.", "After three years together they made friends.", "After three years together they went out for the first time."], 0, "break up — расстаться."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "История отношений",
          "write",
          "~3 мин",
          "Составь историю из 5–6 предложений о выдуманной паре, используя этапы из таблицы: met → got to know each other → fell in love → got married → …",
          { answer: "Образец: Anna and Tom met at a friend's birthday party. They made friends quickly and got to know each other well. A year later Tom fell in love with Anna. They got married in June, and now they are very happy together." },
        ),
        task(
          "speak-1",
          "Как всё началось",
          "speak",
          "~2 мин",
          "Расскажи вслух о том, как познакомились твои родители или друзья (или придумай историю): где встретились, сколько лет вместе, какие этапы прошли.",
          { audio: ["They met at work.", "They made friends first and then fell in love.", "They have been together for fifteen years.", "They got married in a small town."] },
        ),
        task(
          "check-1",
          "Вставь правильный предлог",
          "check",
          "~2 мин",
          "Вставь предлог (with, to, with, of):\n1. He fell in love ___ her at first sight.\n2. They got married ___ each other last year.\n3. She broke up ___ her boyfriend.\n4. I have been going out ___ Alex since May.",
          { answer: "1. with\n2. to\n3. with\n4. with" },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-05",
      title: "Качества хорошего друга",
      summary: "Описываем качества хорошего друга и объясняем свой выбор: loyal, supportive, reliable, honest.",
      blocks: [
        p(
          "Чтобы рассказать, каким должен быть настоящий друг, используем прилагательные loyal (верный), supportive (поддерживающий), reliable (надёжный), honest (честный), caring (заботливый), patient (терпеливый). Важно не только назвать качество, но и объяснить его примером.",
        ),
        table(
          ["Качество", "Перевод", "Как объяснить"],
          [
            { cells: ["loyal", "верный, преданный", "A loyal friend never talks about you behind your back."], audio: ["loyal", "A loyal friend never talks about you behind your back."] },
            { cells: ["supportive", "поддерживающий", "A supportive friend helps you and believes in you."], audio: ["supportive", "A supportive friend helps you and believes in you."] },
            { cells: ["reliable", "надёжный", "A reliable friend keeps promises and is always there for you."], audio: ["reliable", "A reliable friend keeps promises and is always there for you."] },
            { cells: ["honest", "честный", "An honest friend always tells you the truth."], audio: ["honest", "An honest friend always tells you the truth."] },
            { cells: ["caring", "заботливый", "A caring friend notices when you feel down."], audio: ["caring", "A caring friend notices when you feel down."] },
            { cells: ["patient", "терпеливый", "A patient friend listens to you without interrupting."], audio: ["patient", "A patient friend listens to you without interrupting."] },
          ],
        ),
        note(
          "Для объяснения выбора используй конструкции: A good friend should be… / For me, … is the most important thing. / I think a real friend is someone who… / What I value most in a friend is… После should глагол ставится без to: A friend should listen (не should to listen).",
        ),
        list([
          "A good friend should be loyal, supportive and honest.",
          "For me, trust is the most important thing in a friendship.",
          "I think a real friend is always there for you in difficult times.",
          "I don't like people who are selfish or unreliable.",
          "My best friend is very patient: she always listens to my problems.",
        ]),
        quiz(
          [
            q("A good friend ___ keep your secrets.", ["should", "should to", "is should", "shoulds"], 0, "После should — глагол без to: should keep."),
            q("My friend never lies and always tells the truth. He is ___.", ["honest", "selfish", "jealous", "stubborn"], 0, "honest — честный, говорит правду."),
            q("Выбери правильное объяснение слова supportive.", ["A supportive friend always talks only about himself.", "A supportive friend helps you and believes in you.", "A supportive friend never has time for you.", "A supportive friend often breaks his promises."], 1, "supportive — поддерживающий: помогает и верит в тебя."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Качества моего друга",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о качествах своего друга или подруги: 3 качества + объяснение каждого. Используй should be, because, for example.",
          { answer: "Образец: My best friend is loyal and supportive. He never talks about me behind my back. He is also very honest: he always tells me the truth. For me, these qualities are the most important in a friendship." },
        ),
        task(
          "speak-1",
          "Кто для тебя настоящий друг?",
          "speak",
          "~2 мин",
          "Ответь вслух на вопрос: What makes a good friend? Назови 3–4 качества и объясни, почему они важны для тебя.",
          { audio: ["For me, a good friend should be loyal and honest.", "A real friend is always there for you.", "Trust is the most important thing in a friendship.", "I think a good friend should never lie."] },
        ),
        task(
          "check-1",
          "Найди лишнее качество",
          "check",
          "~2 мин",
          "В каждой строке одно слово лишнее — оно называет плохое качество. Найди его:\n1. loyal, reliable, selfish, caring\n2. honest, supportive, arrogant, patient\n3. kind, loyal, unreliable, sociable",
          { answer: "1. selfish\n2. arrogant\n3. unreliable" },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-06",
      title: "Конфликты и примирение",
      summary: "Говорим о ссорах и примирении: have an argument, fall out, apologise, make up, forgive.",
      blocks: [
        p(
          "Даже близкие друзья иногда ссорятся. Чтобы рассказать о конфликте и примирении, нужны глаголы и существительные: have an argument (поссориться, поспорить), fall out (поссориться, перестать общаться), apologise (извиниться), make up (помириться), forgive (простить).",
        ),
        table(
          ["Фраза", "Значение", "Пример"],
          [
            { cells: ["have an argument (with somebody about something)", "поссориться, поспорить из-за чего-то", "They had an argument about money."], audio: ["have an argument", "They had an argument about money."] },
            { cells: ["fall out (with somebody)", "поссориться, перестать общаться", "She fell out with her best friend last week."], audio: ["fall out", "She fell out with her best friend last week."] },
            { cells: ["apologise (to somebody for something)", "извиняться перед кем-то за что-то", "I apologised to her for being rude."], audio: ["apologise", "I apologised to her for being rude."] },
            { cells: ["make up (with somebody)", "помириться", "They made up the next day."], audio: ["make up", "They made up the next day."] },
            { cells: ["forgive (somebody for something)", "прощать", "She forgave him for his mistake."], audio: ["forgive", "She forgave him for his mistake."] },
            { cells: ["break up (with somebody)", "расстаться (о паре)", "They broke up after a big argument."], audio: ["break up", "They broke up after a big argument."] },
          ],
        ),
        note(
          "Сравни: apologise TO somebody FOR something; say sorry TO somebody FOR something; argue WITH somebody ABOUT something. Глагол argue и существительное argument различаются ударением и написанием: /ˈɑːɡjuː/ — /ˈɑːɡjumənt/. После fall out и make up часто используем with: fall out with a friend, make up with a friend.",
        ),
        list([
          "I'm really sorry for being rude. It was my fault.",
          "I didn't mean to upset you.",
          "Can we talk about it? Let's make up.",
          "That's OK. Don't worry about it. I'm sorry too.",
          "We had an argument, but we made up the same day.",
        ]),
        quiz(
          [
            q("I apologised ___ my sister ___ being late.", ["to … for", "with … about", "for … to", "to … about"], 0, "apologise to somebody for something."),
            q("They fell out last week, but they ___ yesterday.", ["made up", "broke up", "got married", "went out"], 0, "make up — помириться после ссоры."),
            q("Как правильно сказать, что вы поссорились с Томом из-за денег? Выбери правильное предложение.", ["I had an argument with Tom about money.", "I had an argument Tom with about money.", "I had an argument about Tom with money.", "I had an argument with Tom for money."], 0, "have an argument with somebody about something."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Помирись с другом",
          "write",
          "~3 мин",
          "Представь, что ты поссорился с другом. Напиши 4–5 предложений: из-за чего была ссора, кто виноват, как ты извинился и чем всё закончилось.",
          { answer: "Образец: Last week my friend and I had an argument about a football match. I said some rude words, and we fell out. The next day I apologised to him for being rude. Luckily, he forgave me, and we made up quickly." },
        ),
        task(
          "speak-1",
          "Разыграй примирение",
          "speak",
          "~2 мин",
          "Разыграй диалог примирения из 6 реплик: извинение, объяснение, ответ, предложение помириться.",
          { audio: ["I'm really sorry for being rude yesterday.", "It's OK. I was rude too. I'm sorry.", "Let's forget about it and make up.", "Good idea! Friends again?"] },
        ),
        task(
          "listen-1",
          "Что произошло?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три ситуации. Скажи, помирились ли друзья или нет.",
          { audio: ["They had an argument, but they made up the next day.", "She fell out with her friend and they haven't spoken for a month.", "I apologised to my sister, and she forgave me."], answer: "1. Да, помирились (made up).\n2. Нет, не общаются уже месяц.\n3. Да, помирились (forgave)." },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-07",
      title: "Советы в отношениях: should, could, Why don't you…?",
      summary: "Даём советы друзьям с помощью should, could и Why don't you…?, а также вежливо реагируем на них.",
      blocks: [
        p(
          "Когда у друга проблемы в отношениях, мы даём советы. Самые полезные конструкции: should / shouldn't + глагол (You should talk to her.), could + глагол (You could write him a message.) и Why don't you…? (Why don't you invite them over?).",
        ),
        table(
          ["Конструкция", "Пример", "Оттенок"],
          [
            { cells: ["should / shouldn't", "You should talk to her. You shouldn't be angry with him."], audio: ["You should talk to her.", "You shouldn't be angry with him."] },
            { cells: ["could", "You could write him a message.", "мягкий совет, один из вариантов"] },
            { cells: ["Why don't you…?", "Why don't you invite them over?", "дружеское предложение"] },
            { cells: ["How about + -ing?", "How about saying sorry first?", "идея, вариант"] },
            { cells: ["Ответ на совет", "That's a good idea! / I'll try that. / Maybe you're right.", "показываем, что приняли совет"] },
          ],
        ),
        note(
          "После should, could и Why don't you…? глагол ставится в начальной форме, без to и без окончания -s: She should talk (не should to talk, не should talks). Why don't you…? — это вопрос о тебе, а не о третьем лице: Why don't you call her? Слово shouldn't = should not.",
        ),
        list([
          "You should talk to her about your feelings.",
          "You could write him a message and say sorry.",
          "Why don't you invite them over for dinner?",
          "You shouldn't argue about small things.",
          "How about meeting in a café and talking calmly?",
        ]),
        quiz(
          [
            q("You ___ talk to your friend instead of being angry.", ["should", "should to", "shoulds", "are should"], 0, "should + глагол без to: should talk."),
            q("___ invite them over for dinner?", ["Why don't you", "Why you don't", "Why not you", "Why don't to"], 0, "Why don't you + глагол? — вежливый совет."),
            q("My friend is upset with me. Which advice is the most suitable?", ["You could send her a message and say sorry.", "You should forget about her forever.", "You shouldn't talk to her.", "Why don't you tell her you don't care?"], 0, "Совет помириться: You could send her a message and say sorry."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай три совета",
          "write",
          "~3 мин",
          "Друг пишет: I had a big argument with my best friend and now she doesn't answer my calls. Напиши ему ответ из 4–5 предложений с советами (should, could, Why don't you…?).",
          { answer: "Образец: Hi! Don't worry, you can fix this. You should wait a day and then call her again. You could write her a message and say sorry for your words. Why don't you invite her for a coffee and talk calmly? I'm sure she will forgive you." },
        ),
        task(
          "speak-1",
          "Разговор с другом",
          "speak",
          "~2 мин",
          "Разыграй диалог: друг жалуется на ссору с подругой, а ты даёшь 3 совета и он реагирует (That's a good idea! I'll try that.).",
          { audio: ["I had an argument with my friend.", "You should talk to her about it.", "You could write her a message.", "Why don't you invite her over?", "That's a good idea! I'll try that."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. You should to call your friend.\n2. Why you don't invite them over?\n3. She coulds write him a message.\n4. You shouldn't to be angry.",
          { answer: "1. You should call your friend.\n2. Why don't you invite them over?\n3. She could write him a message.\n4. You shouldn't be angry." },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-08",
      title: "Рассказываю о друзьях и отношениях",
      summary: "Учимся рассказывать о друзьях и отношениях: 6–7 предложений по плану с Present Perfect и Present Simple.",
      blocks: [
        p(
          "Рассказ о друге или отношениях — это 6–7 предложений о том, кто этот человек, как давно вы знакомы, что вас объединяет и почему вы друзья. В нём соединяем Present Perfect (опыт, начало дружбы) и Present Simple (привычки, качества).",
        ),
        list(
          [
            "1) Кто это: I have a close friend. Her name is…",
            "2) Как давно знаете: I have known her since primary school / for five years.",
            "3) Как познакомились: We met at… / We made friends at…",
            "4) Что общего: We have a lot in common: we both…",
            "5) Что делаете вместе: We usually hang out… / We often meet up…",
            "6) Качества друга: She is loyal and supportive; she is always there for me.",
            "7) Как поддерживаете связь: We keep in touch online / We never lose touch.",
          ],
          true,
        ),
        note(
          "Обрати внимание: I have known him for ten years / since 2016 (не I know him for ten years). После for — промежуток времени (for three years), после since — точка отсчёта (since primary school, since 2016). Ещё: I have been friends with her since… (не am friends since).",
        ),
        table(
          ["Полезные фразы", "Пример"],
          [
            { cells: ["We have a lot in common.", "We have a lot in common: we both love music and sport."], audio: ["We have a lot in common."] },
            { cells: ["We are always there for each other.", "We are always there for each other in difficult times."], audio: ["We are always there for each other."] },
            { cells: ["We keep in touch online.", "We live in different cities now, but we keep in touch online."], audio: ["We keep in touch online."] },
            { cells: ["We fell out once, but we made up.", "We fell out over a small thing last year, but we made up quickly."], audio: ["We fell out once, but we made up."] },
          ],
        ),
        quiz(
          [
            q("We ___ friends since primary school.", ["have been", "are", "were", "have being"], 0, "since primary school → Present Perfect: have been."),
            q("I have known him ___ ten years.", ["since", "for", "from", "during"], 1, "for + промежуток времени: for ten years."),
            q("Выбери предложение, которое лучше всего подходит для рассказа о том, что объединяет друзей.", ["We have a lot in common: we both love football and music.", "We have a lot in common: I like football and she hates it.", "We have a lot in common: we never talk to each other.", "We have a lot in common: he lives in another city."], 0, "have a lot in common — иметь много общего: we both love…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Рассказ о друге или подруге",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своём лучшем друге или подруге по плану из урока. Используй Present Perfect (have known, have been friends) и Present Simple.",
          { answer: "Образец: My best friend is Dima. I have known him since primary school, and we have been friends for eight years. We met in the school playground and made friends quickly. We have a lot in common: we both love football and computer games. We usually hang out at the sports ground at the weekend. Dima is loyal and supportive — he is always there for me. Now we study in different schools, but we keep in touch every day." },
        ),
        task(
          "speak-1",
          "Расскажи о друге вслух",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух по плану, не подглядывая. Постарайся использовать 5 фраз из таблицы: have a lot in common, keep in touch, be there for, fall out, make up.",
          { audio: ["I have known my best friend since primary school.", "We have a lot in common: we both love music.", "She is loyal and supportive.", "She is always there for me.", "We fell out once, but we made up the next day."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ о друге по памяти. Через 3 дня запиши его на диктофон и проверь: правильно ли ты используешь have known / have been friends и предлоги for / since.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-friends-relationships-09",
      title: "Пишу короткое сообщение другу",
      summary: "Пишем неформальное сообщение другу: новости, приглашение или извинение (5–6 предложений).",
      blocks: [
        p(
          "Сообщение другу — это короткий неформальный текст из 5–6 предложений. В нём есть приветствие, причина, по которой мы пишем (новость, приглашение или извинение), детали, вопрос и дружеское прощание.",
        ),
        table(
          ["Часть сообщения", "Примеры фраз"],
          [
            { cells: ["Приветствие", "Hi Tom! / Hello Anna! / Dear Kate,"], audio: ["Hi Tom!", "Hello Anna!"] },
            { cells: ["Начало и причина", "Sorry I haven't called you. I was busy with my exams. / Thanks for your message!"], audio: ["Sorry I haven't called you. I was busy with my exams."] },
            { cells: ["Новость", "I have great news! I passed my English exam!"], audio: ["I have great news! I passed my English exam!"] },
            { cells: ["Приглашение", "Do you want to meet on Saturday? / I'd love to invite you to my birthday party."], audio: ["Do you want to meet on Saturday?"] },
            { cells: ["Детали", "Let's meet at the café near the station at five o'clock."], audio: ["Let's meet at the café near the station at five o'clock."] },
            { cells: ["Вопрос", "Are you free on Saturday? / Can you come?"], audio: ["Are you free on Saturday?"] },
            { cells: ["Прощание", "Write back soon! See you soon! Take care!"], audio: ["Write back soon!", "Take care!"] },
          ],
        ),
        note(
          "Неформальный стиль: Hi / Hello + имя, сокращения (I'm, don't, let's, I'd love to), восклицательные знаки и короткие фразы. Не используй Dear Sir or Madam, Best regards, Yours faithfully — это формальный стиль. После «Sorry» о пропущенном звонке используем Present Perfect: Sorry I haven't called you.",
        ),
        list([
          "Извинение: Sorry I haven't written for a while. I was busy with my exams.",
          "Приглашение: Do you want to come to my birthday party on Saturday?",
          "Планы: Let's meet at six o'clock near the cinema.",
          "Прощание: Write back soon! / See you soon! / Take care!",
        ]),
        quiz(
          [
            q("Hi Ben! Sorry I ___ called you yet. I was busy with my exams.", ["haven't", "didn't", "don't", "wasn't"], 0, "yet и Sorry о пропущенном звонке → Present Perfect: haven't called."),
            q("Какое окончание лучше всего подходит для неформального сообщения другу?", ["Best regards, Tom Smith", "See you soon! Take care!", "Yours faithfully,", "Dear Sir or Madam,"], 1, "See you soon! Take care! — неформальное дружеское прощание."),
            q("Ты хочешь пригласить друга в кино. Выбери лучшее предложение.", ["Do you want to go to the cinema on Saturday?", "I would like to inform you about the cinema.", "You must go to the cinema with me.", "The cinema is an interesting place."], 0, "Вежливое неформальное приглашение: Do you want to go…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение другу",
          "write",
          "~5 мин",
          "Напиши короткое сообщение другу (5–6 предложений). Выбери одну цель: новость, приглашение на день рождения или извинение за то, что давно не звонил(а). Используй план из таблицы.",
          { answer: "Образец: Hi Tom! Sorry I haven't called you. I was busy with my exams. I have great news — I passed all of them! Do you want to meet on Saturday? We can go to the park and play football. Write back soon! Max" },
        ),
        task(
          "speak-1",
          "Прочитай сообщение вслух",
          "speak",
          "~2 мин",
          "Прочитай своё сообщение вслух два раза, а потом расскажи его содержание другу без подглядывания, как будто вы разговариваете по телефону.",
          { audio: ["Hi Tom! Sorry I haven't called you.", "I have great news!", "Do you want to meet on Saturday?", "Let's meet at the café near the station at five o'clock.", "Write back soon!"] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай сообщение и проверь сокращения (I'm, haven't, let's). Через 3 дня напиши новое сообщение тому же другу, но уже с другой целью — например, извинись за ссору.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
