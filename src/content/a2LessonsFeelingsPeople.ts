// Урок A2 · Тема «Люди и чувства» (feelings-people).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FEELINGS_PEOPLE_LESSON: CourseLesson = {
  slug: "feelings-people",
  title: "Чувства и настроение",
  subtitle:
    "Учимся говорить об эмоциях и характере: excited, worried, nervous, bored, look / feel / seem + прилагательное, предлоги about и of, слова усиления quite, very, really и короткие сообщения о настроении.",
  sections: [
    {
      itemId: "a2-feelings-people-01",
      title: "Чувства и эмоции",
      summary: "Называем основные чувства и эмоции: excited, worried, nervous, bored, surprised, scared и другие.",
      blocks: [
        p(
          "Чувства и эмоции мы называем прилагательными. В английском они описывают состояние человека: I'm excited. She is worried. He feels bored. О состоянии говорим с глаголами be или feel.",
        ),
        table(
          ["Чувство", "Перевод", "Пример"],
          [
            { cells: ["excited", "взволнованный, в восторге", "I'm excited about the trip."], audio: ["excited", "I'm excited about the trip."] },
            { cells: ["worried", "обеспокоенный", "She looks worried."], audio: ["worried", "She looks worried."] },
            { cells: ["nervous", "нервный, волнующийся", "He feels nervous before the test."], audio: ["nervous", "He feels nervous before the test."] },
            { cells: ["bored", "скучающий", "The children are bored at home."], audio: ["bored", "The children are bored at home."] },
            { cells: ["surprised", "удивлённый", "We were surprised by the news."], audio: ["surprised", "We were surprised by the news."] },
            { cells: ["scared", "испуганный", "My sister is scared of the dark."], audio: ["scared", "My sister is scared of the dark."] },
            { cells: ["proud", "гордый", "I'm proud of my team."], audio: ["proud", "I'm proud of my team."] },
          ],
        ),
        note(
          "Не путай bored и boring: bored — «скучающий» (о человеке), boring — «скучный» (о фильме или книге). Так же excited — о человеке, exciting — о событии: an exciting game.",
        ),
        list([
          "Простые чувства: happy — счастливый, sad — грустный, angry — сердитый, tired — усталый.",
          "Прилагательные чувств не меняются по родам и числам: He is worried. She is worried. They are worried.",
          "О человеке: interested — interested in, surprised — surprised at, upset — расстроенный.",
        ]),
        quiz(
          [
            q("I'm ___ about the school trip! I can't wait.", ["bored", "excited", "scared", "angry"], 1, "Предстоящая поездка радует — excited about."),
            q("The film was so ___ that I fell asleep.", ["bored", "boring", "excited", "surprised"], 1, "Фильм скучный — boring (о предмете), bored — о человеке."),
            q("My little brother is ___ of dogs. He runs away when he sees one.", ["proud", "bored", "scared", "excited"], 2, "Мальчик боится собак — scared of."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи чувство",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши, какое чувство испытывает человек в каждом из них.",
          { audio: ["I'm excited about my birthday!", "She is worried about the test.", "He is bored at home."], answer: "1. excited\n2. worried\n3. bored" },
        ),
        task(
          "write-1",
          "Вставь подходящее чувство",
          "write",
          "~2 мин",
          "Вставь слово из рамки: excited, worried, bored, scared, proud.\n1. I'm ___ of big dogs.\n2. The film was long and I was ___ .\n3. We are ___ of our team.\n4. She is ___ about her exam.\n5. He is ___ about the trip to the sea.",
          { answer: "1. scared\n2. bored\n3. proud\n4. worried\n5. excited" },
        ),
        task(
          "speak-1",
          "Расскажи о своих чувствах",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, что ты чувствуешь в разные моменты: перед праздником, на уроке, после игры.",
          { audio: ["I'm excited about the weekend.", "I'm nervous before tests.", "I'm proud when I win."] },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-02",
      title: "Look, feel, seem + прилагательное",
      summary: "Учимся говорить, как человек выглядит, что чувствует и каким кажется: You look tired. I feel happy. She seems nervous.",
      blocks: [
        p(
          "После глаголов look (выглядеть), feel (чувствовать себя) и seem (казаться) ставим прилагательное, а не наречие: You look tired. I feel happy. She seems nervous.",
        ),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            { cells: ["look", "выглядеть", "You look tired today."], audio: ["look", "You look tired today."] },
            { cells: ["feel", "чувствовать себя", "I feel happy when I read."], audio: ["feel", "I feel happy when I read."] },
            { cells: ["seem", "казаться", "She seems nervous."], audio: ["seem", "She seems nervous."] },
            { cells: ["be", "быть", "He is excited about the game."], audio: ["be", "He is excited about the game."] },
          ],
        ),
        note(
          "После look, feel и seem НЕ ставим наречие на -ly: You look tired (не tiredly). Но после глагола действия наречие возможно: He looked at me carefully. — Он внимательно посмотрел на меня.",
        ),
        list([
          "You look happy. = You seem happy. = You look like a happy person.",
          "feel + прилагательное: I feel good. / I feel bad. / I feel sick.",
          "Вопросы: How do you feel? — I feel tired. / How does she look? — She looks sad.",
        ]),
        quiz(
          [
            q("You ___ tired. Go to bed!", ["look", "looks", "looking", "to look"], 0, "You → look: после глагола look ставим прилагательное tired."),
            q("She ___ nervous before the concert.", ["seem", "seems", "seemly", "is seem"], 1, "She → seems; после seem — прилагательное."),
            q("Как правильно сказать о самочувствии?", ["I feel happily today.", "I feel happy today.", "I feel happiness today.", "I happily feel today."], 1, "После feel — прилагательное happy, а не наречие."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь look, feel или seem",
          "write",
          "~2 мин",
          "Вставь подходящий глагол в нужной форме:\n1. You ___ tired. Go to bed!\n2. I ___ happy today.\n3. She ___ nervous about the test.\n4. My parents ___ proud of me.\n5. Does he ___ ill?",
          { answer: "1. look\n2. feel\n3. seems\n4. feel\n5. look" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. You look tiredly.\n2. She feels happily today.\n3. He seems nervously before the exam.\n4. They look angryly.",
          { answer: "1. You look tired.\n2. She feels happy today.\n3. He seems nervous before the exam.\n4. They look angry." },
        ),
        task(
          "speak-1",
          "Угадай чувство по картинке",
          "speak",
          "~2 мин",
          "Посмотри на одноклассников или вспомни героев фильмов и скажи, как они выглядят и что чувствуют, с look, feel и seem.",
          { audio: ["He looks tired.", "She seems nervous.", "They feel happy."] },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-03",
      title: "Worried about, afraid of, proud of",
      summary: "Учимся говорить, что нас радует, беспокоит или пугает: предлоги about и of после прилагательных чувств.",
      blocks: [
        p(
          "С прилагательными чувств часто используются предлоги: worried about, excited about, nervous about — о том, что нас беспокоит или радует; afraid of, scared of, proud of — с предлогом of.",
        ),
        table(
          ["Чувство + предлог", "Перевод", "Пример"],
          [
            { cells: ["excited about", "в восторге от", "I'm excited about the holidays."], audio: ["excited about", "I'm excited about the holidays."] },
            { cells: ["worried about", "беспокоюсь о", "She is worried about the test."], audio: ["worried about", "She is worried about the test."] },
            { cells: ["nervous about", "волнуюсь из-за", "He is nervous about the exam."], audio: ["nervous about", "He is nervous about the exam."] },
            { cells: ["afraid of", "бояться", "I'm afraid of spiders."], audio: ["afraid of", "I'm afraid of spiders."] },
            { cells: ["scared of", "испуганно бояться", "My cat is scared of water."], audio: ["scared of", "My cat is scared of water."] },
            { cells: ["proud of", "гордиться", "We are proud of our team."], audio: ["proud of", "We are proud of our team."] },
          ],
        ),
        note(
          "После about и of можно поставить не только существительное, но и глагол с окончанием -ing: I'm excited about going to the sea. She is afraid of flying. Не говори worried for или afraid from.",
        ),
        list([
          "I'm worried about my cat. — Я беспокоюсь о своей кошке.",
          "He is excited about the new game. — Он в восторге от новой игры.",
          "Фраза I'm afraid… может значить «боюсь, что…»: I'm afraid I can't come. — Боюсь, что не смогу прийти.",
        ]),
        quiz(
          [
            q("I'm worried ___ my exam tomorrow.", ["of", "about", "in", "at"], 1, "Беспокоиться о чём-то — worried about."),
            q("My little sister is afraid ___ the dark.", ["about", "of", "for", "with"], 1, "Бояться кого-то или чего-то — afraid of."),
            q("He is excited ___ his birthday party.", ["about", "of", "at", "for"], 0, "Быть в восторге от чего-то — excited about."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь about или of",
          "write",
          "~2 мин",
          "Вставь предлог about или of:\n1. I'm afraid ___ big dogs.\n2. She is excited ___ the trip.\n3. We are proud ___ our school.\n4. He is worried ___ his mum.\n5. My sister is scared ___ the dark.",
          { answer: "1. of\n2. about\n3. of\n4. about\n5. of" },
        ),
        task(
          "speak-1",
          "Чего ты боишься и чем гордишься",
          "speak",
          "~2 мин",
          "Скажи 3 предложения: чего ты боишься (I'm afraid of…), о чём беспокоишься (I'm worried about…) и чем гордишься (I'm proud of…).",
          { audio: ["I'm afraid of big dogs.", "I'm worried about my test.", "I'm proud of my family."] },
        ),
        task(
          "listen-1",
          "Послушай и выбери предлог",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши предлог (about или of) из каждого.",
          { audio: ["She is excited about the new film.", "He is afraid of the dark.", "They are proud of their son."], answer: "1. about\n2. of\n3. of" },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-04",
      title: "Прилагательные на -ed и -ing: bored и boring",
      summary: "Учимся различать прилагательные чувств на -ed (о человеке) и -ing (о том, что вызывает чувство): bored / boring, excited / exciting, surprised / surprising.",
      blocks: [
        p(
          "Прилагательные на -ed говорят, что чувствует человек: I'm bored. She is excited. Прилагательные на -ing говорят, что вызывает это чувство — предмет, событие или ситуация: The film is boring. The trip is exciting.",
        ),
        table(
          ["-ed: как чувствует человек", "-ing: что вызывает чувство", "Пример"],
          [
            { cells: ["bored — скучающий", "boring — скучный", "I'm bored because the film is boring."], audio: ["bored", "boring", "I'm bored because the film is boring."] },
            { cells: ["excited — взволнованный, в восторге", "exciting — увлекательный, захватывающий", "She is excited about the trip. The trip is exciting."], audio: ["excited", "exciting", "The trip is exciting."] },
            { cells: ["surprised — удивлённый", "surprising — удивительный", "We were surprised by the news. The news is surprising."], audio: ["surprised", "surprising", "We were surprised by the news."] },
            { cells: ["interested — заинтересованный", "interesting — интересный", "He is interested in chess. Chess is interesting."], audio: ["interested", "interesting", "He is interested in chess."] },
            { cells: ["tired — усталый", "tiring — утомительный", "I'm tired after the game. It was a tiring game."], audio: ["tired", "tiring", "It was a tiring game."] },
            { cells: ["scared — испуганный", "scary — страшный", "The cat is scared. The big dog is scary."], audio: ["scared", "scary", "The big dog is scary."] },
            { cells: ["relaxed — расслабленный", "relaxing — расслабляющий", "I feel relaxed after a hot bath. It's very relaxing."], audio: ["relaxed", "relaxing", "I feel relaxed after a hot bath."] },
          ],
        ),
        note(
          "О человеке говорим с -ed: I'm bored, She is excited, He is tired. С -ing описываем фильм, книгу, игру, поездку или новость: a boring film, an exciting game, a tiring day. Типичная ошибка: I'm boring. — так говорят «я скучный человек»; если тебе скучно, скажи I'm bored.",
        ),
        list([
          "bored / boring: I'm bored. The lesson is boring.",
          "excited / exciting: She is excited about the holiday. The holiday is exciting.",
          "surprised / surprising: We were surprised by the present. It was a surprising present.",
          "Ещё пары: interested / interesting, tired / tiring, scared / scary, relaxed / relaxing, worried / worrying.",
        ]),
        quiz(
          [
            q("I'm ___ because this film is really boring.", ["bored", "boring", "bore", "bores"], 0, "О человеке говорим bored. Boring описывает фильм."),
            q("The trip to the mountains was very ___ ! We loved it.", ["excited", "exciting", "excite", "excitement"], 1, "Поездка вызывает восторг, поэтому exciting — «увлекательная»."),
            q("She is ___ in art. She draws every day.", ["interesting", "interested", "interest", "interests"], 1, "О человеке — interested: be interested in something."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Выбери -ed или -ing",
          "check",
          "~2 мин",
          "Выбери правильную форму:\n1. I'm (bored / boring) on rainy days.\n2. The book is (bored / boring).\n3. The news was (surprised / surprising).\n4. We were (surprised / surprising) by the news.\n5. The day was (tired / tiring).",
          { answer: "1. bored\n2. boring\n3. surprising\n4. surprised\n5. tiring" },
        ),
        task(
          "write-1",
          "Вставь прилагательное в нужной форме",
          "write",
          "~3 мин",
          "Образуй -ed или -ing форму от глагола в скобках:\n1. The film was ___ (bore).\n2. The children are ___ (bore).\n3. She is ___ (excite) about the trip.\n4. The trip is ___ (excite).\n5. It was a ___ (surprise) answer.",
          { answer: "1. boring\n2. bored\n3. excited\n4. exciting\n5. surprising" },
        ),
        task(
          "speak-1",
          "Что тебя удивляет и утомляет",
          "speak",
          "~2 мин",
          "Скажи 3–4 предложения о том, что тебя удивляет, радует или утомляет, используя пары -ed и -ing.",
          { audio: ["I'm excited about the weekend. The weekend is exciting.", "I'm tired after school. School is tiring sometimes.", "I'm interested in football. Football is interesting."] },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-05",
      title: "Quite, very и really: усиливаем чувства",
      summary: "Учимся усиливать прилагательные: quite — довольно, very — очень, really — действительно, очень.",
      blocks: [
        p(
          "Чтобы усилить или ослабить чувство, используем quite, very и really. Very — «очень», quite — «довольно, вполне» (слабее, чем very), really — «действительно, очень».",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["quite", "довольно, вполне", "It's quite cold today. She is quite calm."], audio: ["quite", "It's quite cold today."] },
            { cells: ["very", "очень", "I'm very tired."], audio: ["very", "I'm very tired."] },
            { cells: ["really", "действительно, очень", "I'm really happy today!"], audio: ["really", "I'm really happy today!"] },
          ],
        ),
        note(
          "Quite ставится перед прилагательным: quite nervous. Сравни: quite good — «довольно хороший» (не отлично), very good — «очень хороший». Really может стоять и перед глаголом: I really like this book.",
        ),
        list([
          "very + прилагательное: very nervous, very proud, very tired.",
          "quite + прилагательное: quite tired, quite brave, quite calm.",
          "really + прилагательное или глагол: really excited, really helped me.",
        ]),
        quiz(
          [
            q("The film was ___ good — not great, but good.", ["very", "quite", "really", "terribly"], 1, "Quite good — довольно хороший, слабее, чем very good."),
            q("Как сказать «Я очень счастлив сегодня»?", ["I'm quite happy today.", "I'm very happy today.", "I'm a bit happy today.", "I'm not happy today."], 1, "Very — «очень»: I'm very happy today."),
            q("She is ___ tired. — Она действительно очень устала.", ["really", "a bit", "not", "quite not"], 0, "Really усиливает прилагательное: really tired."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Добавь quite, very или really",
          "write",
          "~2 мин",
          "Вставь quite, very или really по смыслу:\n1. I'm ___ tired. I can't walk.\n2. The test was ___ easy, not difficult.\n3. She is ___ happy! It's her birthday!\n4. It's ___ cold, but not very cold.\n5. I ___ like this game.",
          { answer: "1. very\n2. quite\n3. really\n4. quite\n5. really" },
        ),
        task(
          "speak-1",
          "Опиши своё состояние",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, как ты себя чувствуешь сейчас или обычно, используя quite, very и really.",
          { audio: ["I'm quite tired today.", "I'm very hungry.", "I'm really happy about the weekend!"] },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-06",
      title: "Как я себя чувствую в разных ситуациях",
      summary: "Учимся рассказывать о чувствах в конкретных ситуациях: When I speak English, I feel nervous.",
      blocks: [
        p(
          "О своих чувствах рассказываем по схеме: ситуация + I feel / I'm + прилагательное. Например: When I speak English, I feel nervous. When I win, I feel proud.",
        ),
        table(
          ["Ситуация", "Чувство", "Пример"],
          [
            { cells: ["перед экзаменом", "nervous, worried", "I feel nervous before exams."], audio: ["I feel nervous before exams."] },
            { cells: ["получил хорошую оценку", "happy, proud", "I feel proud when I get a good mark."], audio: ["I feel proud when I get a good mark."] },
            { cells: ["долго ждать в очереди", "impatient, bored", "I feel bored when I wait."], audio: ["I feel bored when I wait."] },
            { cells: ["в новой компании", "shy, nervous", "I feel nervous with new people."], audio: ["I feel nervous with new people."] },
            { cells: ["дома с семьёй", "calm, relaxed", "I feel relaxed at home."], audio: ["I feel relaxed at home."] },
          ],
        ),
        note(
          "После when и before не ставим будущее время: When I speak English, I feel nervous. Если рассказываем о прошлом, используем прошедшее: I felt nervous when I spoke English.",
        ),
        list([
          "I feel nervous before exams. — Я волнуюсь перед экзаменами.",
          "I feel proud when I win. — Я чувствую гордость, когда побеждаю.",
          "I feel relaxed at the weekend. — На выходных я чувствую себя расслабленно.",
        ]),
        quiz(
          [
            q("I ___ nervous before exams.", ["feel", "feels", "am feel", "feeling"], 0, "I → feel: глагол feel без -s."),
            q("When I win a game, I feel ___ .", ["bored", "proud", "scared", "worried"], 1, "Победа вызывает гордость — proud."),
            q("Выбери правильное предложение о чувствах.", ["When I speak English, I feel nervous.", "When I am speak English, I feel nervous.", "When I speak English, I feel nervously.", "When I speaking English, I feels nervous."], 0, "После when — Present Simple, после feel — прилагательное nervous."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи предложения",
          "write",
          "~3 мин",
          "Закончи предложения о себе:\n1. I feel nervous when ___.\n2. I feel proud when ___.\n3. I feel bored when ___.\n4. I feel relaxed when ___.\n5. I feel happy when ___.",
          { answer: "Образец: 1. I feel nervous when I speak English. 2. I feel proud when I win. 3. I feel bored when it rains. 4. I feel relaxed at the weekend. 5. I feel happy when I see my friends." },
        ),
        task(
          "speak-1",
          "Расскажи о трёх ситуациях",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх ситуациях, когда ты испытываешь разные чувства: на уроке, на соревновании, дома.",
          { audio: ["I feel nervous when I answer at the board.", "I feel proud when I play well.", "I feel relaxed at home with my family."] },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-07",
      title: "Спрашиваем о чувствах и настроении",
      summary: "Учимся задавать вопросы How do you feel? What's wrong? и отвечать на них.",
      blocks: [
        p(
          "Чтобы спросить о самочувствии и настроении, используем How do you feel? — «Как ты себя чувствуешь?» и What's wrong? — «Что случилось?». Ответы строим с I'm или I feel.",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            { cells: ["How do you feel?", "I feel tired. / I'm excited.", "Как ты себя чувствуешь? — Я устал. / Я в восторге."], audio: ["How do you feel?", "I feel tired."] },
            { cells: ["How does he look?", "He looks worried.", "Как он выглядит? — Он выглядит обеспокоенным."], audio: ["How does he look?", "He looks worried."] },
            { cells: ["What's wrong?", "I'm worried about my cat.", "Что случилось? — Я беспокоюсь о своей кошке."], audio: ["What's wrong?", "I'm worried about my cat."] },
            { cells: ["Are you OK?", "No, I'm upset.", "Ты в порядке? — Нет, я расстроен."], audio: ["Are you OK?", "No, I'm upset."] },
          ],
        ),
        note(
          "What's wrong? = What is wrong? Это вопрос о проблеме или плохом настроении. На него не отвечают «I'm fine»: так отвечают на How are you?",
        ),
        list([
          "— How do you feel? — I feel really happy!",
          "— You look sad. What's wrong? — I lost my phone.",
          "— Are you nervous? — Yes, a little.",
        ]),
        quiz(
          [
            q("___ do you feel today? — I feel much better.", ["What", "How", "Who", "Where"], 1, "О самочувствии спрашиваем How do you feel?"),
            q("— What's wrong? — ___", ["I'm fine, thank you.", "I'm worried about my test.", "I'm ten years old.", "Yes, I do."], 1, "What's wrong? — вопрос о проблеме, поэтому подходит ответ о беспокойстве."),
            q("— You look tired. — ___", ["Yes, I feel tired.", "Yes, I do.", "No, I'm not.", "It's my book."], 0, "На замечание You look tired отвечаем I feel tired."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалоги",
          "speak",
          "~3 мин",
          "Разыграй два коротких диалога: 1) спроси друга о самочувствии (How do you feel?); 2) спроси, что случилось (What's wrong?). Ответь на свои вопросы.",
          { audio: ["How do you feel today? — I feel tired.", "What's wrong? — I'm worried about my exam.", "Don't worry! You are ready.", "Are you OK? — Yes, I'm fine!"] },
        ),
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~2 мин",
          "Составь вопросы из слов:\n1. feel / how / you / do ?\n2. wrong / what / is ?\n3. he / look / how / does ?\n4. excited / you / are ?",
          { answer: "1. How do you feel?\n2. What is wrong? / What's wrong?\n3. How does he look?\n4. Are you excited?" },
        ),
        task(
          "listen-1",
          "Послушай и подбери ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай вопросы. Запиши подходящий ответ для каждого из вариантов: I'm fine. / I'm worried about my test. / I'm excited about the trip!",
          { audio: ["How are you?", "What's wrong?", "How do you feel about the trip?"], answer: "1. I'm fine.\n2. I'm worried about my test.\n3. I'm excited about the trip!" },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-08",
      title: "Описываю человека: характер, настроение, поведение",
      summary: "Учимся описывать человека в 5–6 предложениях: какой он обычно, как выглядит сегодня и как себя ведёт.",
      blocks: [
        p(
          "Описание человека включает характер (какой он обычно), настроение (как он себя чувствует сейчас) и поведение (как он поступает и выглядит).",
        ),
        table(
          ["Пункт плана", "Полезные фразы", "Пример"],
          [
            { cells: ["Имя и кто это", "He is my best friend.", "Tom is my best friend."], audio: ["Tom is my best friend."] },
            { cells: ["Характер", "calm, brave, helpful, hard-working", "Tom is usually calm and very helpful."], audio: ["Tom is usually calm and very helpful."] },
            { cells: ["Настроение сейчас", "in a good mood, look worried, feel excited", "Today he is in a good mood."], audio: ["Today he is in a good mood."] },
            { cells: ["Поведение", "speaks politely, smiles, helps", "He always speaks politely and smiles."], audio: ["He always speaks politely and smiles."] },
            { cells: ["Моё отношение", "I'm proud of him. / I like him.", "I'm proud of my friend."], audio: ["I'm proud of my friend."] },
          ],
        ),
        note(
          "Различай usually (обычно) и today (сегодня): My friend is usually cheerful, but today he looks sad. Наречие usually стоит перед глаголом, а today можно поставить в начало или в конец предложения.",
        ),
        list([
          "She is usually cheerful, but today she looks sad.",
          "He is calm and brave. He always helps his friends.",
          "My friend is in a bad mood today. I think he is worried about his cat.",
        ]),
        quiz(
          [
            q("My friend is usually cheerful, but today he ___ sad.", ["look", "looks", "looking", "look like"], 1, "He → looks: после look — прилагательное sad."),
            q("Tom always helps his classmates. He is very ___.", ["helpful", "impatient", "bored", "scared"], 0, "Помогает — значит, helpful."),
            q("Выберите правильное предложение об обычном и сегодняшнем настроении.", ["She usually is in a good mood, but today she is upset.", "She is usually in a good mood, but today she is upset.", "She usually in a good mood, but today she upset.", "She is usually a good mood, but today she is upset."], 1, "Usually стоит после is; сегодня — today she is upset."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Опиши друга или члена семьи",
          "speak",
          "~3 мин",
          "Расскажи 5–6 предложениями о друге или родственнике: характер, настроение сегодня, поведение и твоё отношение.",
          { audio: ["My best friend is Ann.", "She is usually cheerful and helpful.", "Today she is in a good mood.", "She always speaks politely.", "I'm proud of my friend."] },
        ),
        task(
          "write-1",
          "Закончи описание",
          "write",
          "~3 мин",
          "Дополни описание:\nMy friend Tom is my best friend. He is usually ___ and ___ . Today he is in a ___ mood. He always speaks ___ and helps his friends. I'm ___ of him.",
          { answer: "Образец: cheerful, helpful; good; politely; proud" },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описание. Ответь на вопросы: 1) Что он обычно за человек? 2) Какое у него настроение сегодня? 3) Как он себя ведёт?",
          {
            audio: ["Alex is usually calm and hard-working. Today he is worried about a test, but he is in a good mood. He always speaks politely and helps other students."],
            answer: "1. Он спокойный и трудолюбивый.\n2. Он немного беспокоится из-за теста, но в хорошем настроении.\n3. Он всегда вежливо говорит и помогает другим.",
          },
        ),
      ],
    },
    {
      itemId: "a2-feelings-people-09",
      title: "Пишу сообщение о настроении или о друге",
      summary: "Собираем всё вместе: пишем 4–5 предложений о своём настроении или о друге.",
      blocks: [
        p(
          "Короткое сообщение о настроении или о друге — это 4–5 предложений. Начни с того, как ты себя чувствуешь или кто твой друг, добавь причину и как ты себя ведёшь.",
        ),
        list(
          [
            "1. Как я себя чувствую или кто это: I'm really happy today. / My friend Ann is…",
            "2. Почему: … because the weekend is coming.",
            "3. Что я делаю: I'm going to the cinema with my friends.",
            "4. Пожелание или вопрос другу: How are you? Write soon!",
          ],
          true,
        ),
        note(
          "Связки: and, but, because, so. Например: I'm excited because my birthday is coming. I feel happy and I want to see you soon. Не забудь глагол am / is / are: I'm very happy, а не I very happy.",
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            { cells: ["I very excited.", "I'm very excited."], audio: ["I'm very excited."] },
            { cells: ["I feel nervously before the test.", "I feel nervous before the test."], audio: ["I feel nervous before the test."] },
            { cells: ["She is in bad mood.", "She is in a bad mood."], audio: ["She is in a bad mood."] },
          ],
        ),
        quiz(
          [
            q("Какое предложение из сообщения о настроении написано без ошибки?", ["I'm really happy today because it's my birthday.", "I really happy today because it's my birthday.", "I'm really happy today because it's my birthday?", "I am happy really today."], 0, "I'm = I am; really стоит перед прилагательным happy."),
            q("Что нужно добавить в предложение «I feel tired»?", ["Предлог of", "Слово well", "Ничего, оно уже правильное", "Глагол am"], 2, "I feel tired — правильное предложение: после feel прилагательное."),
            q("Выбери правильное начало сообщения о друге.", ["My friend Tom is a very brave and helpful.", "My friend Tom is very brave and helpful.", "My friend Tom very brave and helpful.", "My friend Tom is very brave and help."], 1, "После is ставим прилагательные brave and helpful без артикля a."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение о настроении",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений другу о своём настроении: как ты себя чувствуешь, почему, что ты делаешь и чего ждёшь.",
          { answer: "Образец: Hi, Ann! I'm really happy today. The weekend is coming and I'm excited about our trip. I feel calm and relaxed. How do you feel? Write soon! Max" },
        ),
        task(
          "speak-1",
          "Прочитай сообщение вслух",
          "speak",
          "~2 мин",
          "Прочитай своё сообщение вслух 2 раза: сначала медленно, потом в обычном темпе. Затем расскажи его без текста.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
        task(
          "teacher-1",
          "Проверь сообщение с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи сообщение преподавателю. Проверьте вместе: глагол be после I / he / she, прилагательные после feel и look, предлоги about и of.",
        ),
      ],
    },
  ],
};
