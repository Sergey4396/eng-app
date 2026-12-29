// Урок B1.1 · Тема «Эмоции и переживания» (feelings-emotions).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FEELINGS_EMOTIONS_LESSON: CourseLesson = {
  slug: "feelings-emotions",
  title: "Эмоции и переживания",
  subtitle:
    "Расширяем словарь эмоций, различаем прилагательные на -ed и -ing, используем feel / get / become, предлоги после прилагательных, make me feel, because / so / that's why и учимся сочувствовать.",
  sections: [
    {
      itemId: "b1a-feelings-emotions-01",
      title: "Более тонкие чувства и эмоции",
      summary: "Учим слова для точного описания чувств: embarrassed, disappointed, grateful, anxious, furious, jealous, relieved, confused.",
      blocks: [
        p(
          "На уровне B1 мы не просто говорим happy или sad, а называем чувство точнее: неловкость, разочарование, благодарность, тревогу, облегчение. Все эти слова — прилагательные, поэтому после глагола be они описывают человека: I was embarrassed. She felt relieved.",
        ),
        table(
          ["Чувство", "Перевод", "Пример"],
          [
            { cells: ["embarrassed", "смущённый, испытывающий неловкость", "I was embarrassed when I forgot her name."], audio: ["embarrassed", "I was embarrassed when I forgot her name."] },
            { cells: ["disappointed", "разочарованный", "We were disappointed with the result."], audio: ["disappointed", "We were disappointed with the result."] },
            { cells: ["grateful", "благодарный, признательный", "I'm grateful for your help."], audio: ["grateful", "I'm grateful for your help."] },
            { cells: ["anxious", "тревожный, беспокойный", "She felt anxious before the exam."], audio: ["anxious", "She felt anxious before the exam."] },
            { cells: ["furious", "в ярости, взбешённый", "He was furious about the broken window."], audio: ["furious", "He was furious about the broken window."] },
            { cells: ["jealous", "ревнивый, завистливый", "He is jealous of his brother's success."], audio: ["jealous", "He is jealous of his brother's success."] },
            { cells: ["relieved", "испытывающий облегчение", "I was relieved to hear the news."], audio: ["relieved", "I was relieved to hear the news."] },
            { cells: ["confused", "в замешательстве, сбитый с толку", "I was confused by the question."], audio: ["confused", "I was confused by the question."] },
          ],
        ),
        note(
          "Полезно знать силу чувства: annoyed (раздражён) → angry (злой) → furious (в ярости); frightened (испуган) → terrified (в ужасе); bored (скучает) → fed up with (сыт по горло). Слово grateful сильнее, чем thankful: так говорят, когда человек правда помог. Anxious — это не только «тревожный», но и «беспокойный»: She felt anxious about the test.",
        ),
        list([
          "Я был в ужасе: I was terrified.",
          "Мне стало неловко: I felt embarrassed.",
          "Я испытал облегчение: I was relieved.",
          "Она сыта по горло этой работой: She is fed up with this job.",
          "Он в слезах: He is in tears. / Она разрыдалась: She burst into tears.",
          "Мне грустно сегодня: I feel down today.",
        ]),
        quiz(
          [
            q("I forgot my words on stage. I was so ___!", ["embarrassed", "grateful", "relieved", "furious"], 0, "Забыл слова на сцене — испытываешь неловкость: embarrassed."),
            q("She passed all her exams and she is ___ to her teachers.", ["grateful", "jealous", "furious", "anxious"], 0, "grateful to somebody — благодарный кому-либо."),
            q("My dad was ___ when he saw the broken window — he shouted for ten minutes.", ["furious", "relieved", "grateful", "delighted"], 0, "furious — в ярости, очень сильный гнев."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши ситуации",
          "write",
          "~3 мин",
          "Закончи предложения подходящими прилагательными из таблицы:\n1. I forgot my friend's birthday. I felt ___ .\n2. We got lost in a big city and didn't understand the map. We were ___ .\n3. My friend helped me with my homework. I'm very ___ to her.\n4. I didn't pass the test. I was ___ with the result.",
          { answer: "1. embarrassed\n2. confused\n3. grateful\n4. disappointed" },
        ),
        task(
          "listen-1",
          "Послушай и определи чувство",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши, какое чувство испытывает человек в каждом из них (по-английски).",
          { audio: ["I was relieved when the exam was cancelled.", "She is jealous of her friend's new bike.", "He felt anxious before the interview.", "They were disappointed with the film."], answer: "1. relieved\n2. jealous\n3. anxious\n4. disappointed" },
        ),
        task(
          "speak-1",
          "Когда ты это чувствовал?",
          "speak",
          "~2 мин",
          "Выбери 4 чувства из таблицы и расскажи по одному предложению из своей жизни: I felt embarrassed when… I was grateful when…",
          { audio: ["I felt embarrassed when I dropped my phone in front of everyone.", "I was grateful when my friend helped me.", "I was relieved when the test was over.", "I was disappointed with the film."] },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-02",
      title: "Прилагательные на -ed и -ing",
      summary: "Различаем I was disappointed (чувство человека) и The result was disappointing (причина чувства).",
      blocks: [
        p(
          "Прилагательные на -ed описывают, что чувствует человек: I was disappointed. Прилагательные на -ing описывают причину этого чувства — предмет, ситуацию или человека: The result was disappointing. Сравни: I was disappointed by the result. — The result was disappointing.",
        ),
        table(
          ["-ed (чувство человека)", "-ing (причина чувства)"],
          [
            { cells: ["I felt embarrassed. — Мне было неловко.", "It was an embarrassing situation. — Это была неловкая ситуация."], audio: ["I felt embarrassed.", "It was an embarrassing situation."] },
            { cells: ["She was disappointed with the film.", "The film was disappointing."], audio: ["She was disappointed with the film.", "The film was disappointing."] },
            { cells: ["He was annoyed with me.", "His behaviour was annoying."], audio: ["He was annoyed with me.", "His behaviour was annoying."] },
            { cells: ["We were confused by the rules.", "The rules were confusing."], audio: ["We were confused by the rules.", "The rules were confusing."] },
            { cells: ["I was frightened by the noise.", "The noise was frightening."], audio: ["I was frightened by the noise.", "The noise was frightening."] },
            { cells: ["They were delighted with the news.", "The news was delightful. (реже)"], audio: ["They were delighted with the news."] },
          ],
        ),
        note(
          "Частая ошибка: I am boring — «я скучный человек». Если тебе скучно, говори I am bored. Так же: interested (мне интересно) — interesting (интересный), excited (я в восторге) — exciting (увлекательный), tired (я устал) — tiring (утомительный), terrified (я в ужасе) — terrifying (ужасный).",
        ),
        list([
          "I was disappointed with the result. The result was disappointing.",
          "I was embarrassed. It was an embarrassing situation.",
          "She was annoyed. Her neighbour was annoying.",
          "The story was confusing, so we were confused.",
        ]),
        quiz(
          [
            q("I felt so ___ when I dropped my plate in the café.", ["embarrassed", "embarrassing", "embarrass", "embarrassment"], 0, "Чувство человека — embarrassed; embarrassing — характеристика ситуации."),
            q("The film was really ___, so we left before the end.", ["bored", "boring", "bore", "boredom"], 1, "Фильм — причина скуки, поэтому boring."),
            q("We were ___ to hear that our team had lost.", ["disappointing", "disappointed", "disappoint", "disappointment"], 1, "Чувство людей — disappointed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери -ed или -ing",
          "write",
          "~3 мин",
          "Вставь правильную форму:\n1. I was ___ (disappointed / disappointing) with my mark.\n2. That was a very ___ (embarrassed / embarrassing) mistake.\n3. The children were ___ (excited / exciting) about the trip.\n4. The trip was really ___ (excited / exciting).\n5. I was ___ (annoyed / annoying) because my friend was late.",
          { answer: "1. disappointed\n2. embarrassing\n3. excited\n4. exciting\n5. annoyed" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I'm boring. Let's go home.\n2. The film was very bored.\n3. She was interesting in the story.\n4. It was an embarrassed moment for me.",
          { answer: "1. I'm bored. Let's go home.\n2. The film was very boring.\n3. She was interested in the story.\n4. It was an embarrassing moment for me." },
        ),
        task(
          "speak-1",
          "Опиши ситуацию и чувство",
          "speak",
          "~2 мин",
          "Опиши вслух 3 ситуации, используя пары: embarrassed / embarrassing, disappointed / disappointing, annoyed / annoying. Например: The film was boring, so I felt bored.",
          { audio: ["The film was boring, so I felt bored.", "It was an embarrassing situation, and I was embarrassed.", "The result was disappointing, and we were disappointed."] },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-03",
      title: "Feel, get и become + прилагательное",
      summary: "Говорим о чувствах и изменениях состояния: I felt really embarrassed. She got angry. He became nervous.",
      blocks: [
        p(
          "Чтобы сказать, что мы чувствуем или как меняется наше состояние, используем глаголы be, feel, get и become + прилагательное. Be описывает состояние, feel — само ощущение, get — изменение состояния (разговорный вариант), become — изменение (более формальный вариант).",
        ),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            { cells: ["be", "быть в состоянии", "I was really embarrassed."], audio: ["I was really embarrassed."] },
            { cells: ["feel", "чувствовать себя", "I felt really embarrassed."], audio: ["I felt really embarrassed."] },
            { cells: ["get", "становиться (разг., изменение)", "She got angry when she heard the news."], audio: ["She got angry when she heard the news."] },
            { cells: ["become", "становиться (формальнее)", "He became nervous before the exam."], audio: ["He became nervous before the exam."] },
            { cells: ["get (в вопросах и отрицаниях)", "с do / does / did", "I didn't get angry. Did you get tired?"], audio: ["Did you get tired?"] },
          ],
        ),
        note(
          "После feel, get и become ставим прилагательное, а не наречие: She got angry (не angrily). I feel happy (не happily). С глаголом get в прошедшем времени: got — She got worried. В вопросах: Did you get bored? После become: became — He became famous.",
        ),
        list([
          "get + прилагательное: get angry, get tired, get bored, get worried, get better, get hungry.",
          "become + прилагательное: become famous, become nervous, become quiet, become popular.",
          "feel + прилагательное: feel happy, feel tired, feel ill, feel nervous, feel better.",
          "I felt nervous at first, but then I got used to it. (get used to — привыкнуть)",
        ]),
        quiz(
          [
            q("She ___ angry when she heard the news.", ["got", "was got", "getting", "did got"], 0, "get + прилагательное в прошедшем времени: got angry."),
            q("He ___ nervous before the exam and couldn't sleep.", ["became", "become", "becoming", "becomes"], 0, "Прошедшее время: became nervous."),
            q("After the long walk I ___ really tired.", ["felt", "feel", "was feel", "feeling"], 0, "Прошедшее время: I felt tired."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни предложения",
          "write",
          "~2 мин",
          "Вставь be, feel, get или become в нужной форме:\n1. When I heard the news, I ___ really surprised.\n2. I usually ___ tired after football training.\n3. She wants to ___ a doctor when she grows up.\n4. Yesterday I ___ angry with my brother.\n5. He didn't ___ nervous before the test.",
          { answer: "1. felt / was\n2. get / feel\n3. become\n4. got / felt\n5. feel" },
        ),
        task(
          "speak-1",
          "Как меняется настроение",
          "speak",
          "~2 мин",
          "Скажи 4 предложения о себе: что ты чувствуешь после учёбы, прогулки с друзьями, хорошей музыки; что тебя злит или делает счастливым. Используй feel, get, become.",
          { audio: ["I feel tired after school.", "I get happy when I listen to music.", "I get angry when people are late.", "I became nervous before the test."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. She got angrily.\n2. I feel happily today.\n3. He becomed nervous.\n4. Do you getted tired?",
          { answer: "1. She got angry.\n2. I feel happy today.\n3. He became nervous.\n4. Did you get tired?" },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-04",
      title: "Конструкции с предлогами: surprised at, worried about, proud of…",
      summary: "Запоминаем, какие предлоги идут после прилагательных чувств: surprised at, worried about, proud of, grateful for, jealous of.",
      blocks: [
        p(
          "Многие прилагательные чувств употребляются с определёнными предлогами. Их нужно запоминать вместе со словом: surprised at (удивлённый чему-то), worried about (обеспокоенный чем-то), proud of (гордый за что-то), grateful for (благодарный за что-то), jealous of (ревнующий или завидующий кому-то).",
        ),
        table(
          ["Конструкция", "Перевод", "Пример"],
          [
            { cells: ["surprised at / by", "удивлённый чем-либо", "She was surprised at the news."], audio: ["surprised at", "She was surprised at the news."] },
            { cells: ["worried about", "обеспокоенный, волнующийся о", "I'm worried about my exam."], audio: ["worried about", "I'm worried about my exam."] },
            { cells: ["proud of", "гордящийся", "We are proud of our team."], audio: ["proud of", "We are proud of our team."] },
            { cells: ["grateful for", "благодарный за", "I'm grateful for your help."], audio: ["grateful for", "I'm grateful for your help."] },
            { cells: ["jealous of", "ревнующий / завидующий", "She is jealous of her sister."], audio: ["jealous of", "She is jealous of her sister."] },
            { cells: ["disappointed with", "разочарованный в", "He was disappointed with the result."], audio: ["disappointed with", "He was disappointed with the result."] },
            { cells: ["annoyed with a person", "недовольный кем-то", "She was annoyed with me."], audio: ["annoyed with", "She was annoyed with me."] },
            { cells: ["excited about", "в восторге от", "They are excited about the trip."], audio: ["excited about", "They are excited about the trip."] },
          ],
        ),
        note(
          "После предлога ставим существительное, местоимение или глагол с -ing: I'm grateful for helping me. (не for help me). Сравни: annoyed WITH a person, annoyed BY / ABOUT a thing. Surprised AT the news и surprised BY the news — оба варианта правильны. Не говори worried for или proud about.",
        ),
        list([
          "What are you worried about? — I'm worried about my test.",
          "What are you proud of? — I'm proud of my family.",
          "What are you grateful for? — I'm grateful for my friends.",
          "Who is she jealous of? — She is jealous of her brother.",
        ]),
        quiz(
          [
            q("I'm grateful ___ your help.", ["for", "of", "at", "with"], 0, "grateful for something — благодарный за что-либо."),
            q("She was surprised ___ the news about their wedding.", ["at", "of", "for", "with"], 0, "surprised at something — удивлённый чему-либо."),
            q("He is jealous ___ his brother's success.", ["of", "for", "at", "with"], 0, "jealous of somebody or something — ревнующий или завидующий."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь предлог",
          "write",
          "~2 мин",
          "Вставь предлог (at, about, of, for, with):\n1. We are proud ___ our school.\n2. My parents are worried ___ my health.\n3. She is grateful ___ her teacher.\n4. I was surprised ___ his answer.\n5. He is jealous ___ his friend.\n6. They were disappointed ___ the film.",
          { answer: "1. of\n2. about\n3. for\n4. at\n5. of\n6. with" },
        ),
        task(
          "check-1",
          "Исправь предлоги",
          "check",
          "~3 мин",
          "В каждом предложении предлог неверный. Исправь:\n1. I'm worried for my sister.\n2. She is proud about her son.\n3. We are grateful of your help.\n4. He was surprised of the news.",
          { answer: "1. I'm worried about my sister.\n2. She is proud of her son.\n3. We are grateful for your help.\n4. He was surprised at (by) the news." },
        ),
        task(
          "speak-1",
          "Мои чувства и предлоги",
          "speak",
          "~2 мин",
          "Ответь вслух на 5 вопросов полными предложениями: What are you proud of? What are you worried about? What are you grateful for? What were you surprised at last week? Who is jealous of whom in your class?",
          { audio: ["I'm proud of my family.", "I'm worried about my exams.", "I'm grateful for my friends' help.", "I was surprised at the news."] },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-05",
      title: "Make me feel…: что нас радует, огорчает и раздражает",
      summary: "Описываем, что вызывает у нас чувства: Loud music makes me feel annoyed. Good news makes me happy.",
      blocks: [
        p(
          "Чтобы сказать, что или кто вызывает у нас то или иное чувство, используем конструкцию make + человек + feel + прилагательное: Loud music makes me feel annoyed. Good news always makes me happy. После make глагол ставится без частицы to.",
        ),
        table(
          ["Причина", "Предложение", "Перевод"],
          [
            { cells: ["Loud music", "Loud music makes me feel annoyed.", "Громкая музыка меня раздражает."], audio: ["Loud music makes me feel annoyed."] },
            { cells: ["Good news", "Good news always makes me happy.", "Хорошие новости всегда меня радуют."], audio: ["Good news always makes me happy."] },
            { cells: ["People who lie", "People who lie make me angry.", "Лгущие люди меня злят."], audio: ["People who lie make me angry."] },
            { cells: ["Exams", "Exams make me anxious.", "Экзамены меня тревожат."], audio: ["Exams make me anxious."] },
            { cells: ["Watching horror films", "Watching horror films makes me terrified.", "От просмотра фильмов ужасов я в ужасе."], audio: ["Watching horror films makes me terrified."] },
            { cells: ["A walk in the park", "A walk in the park makes me feel calm.", "Прогулка в парке меня успокаивает."], audio: ["A walk in the park makes me feel calm."] },
          ],
        ),
        note(
          "Не забывай про согласование: Loud music makes (ед. ч.), Loud noises make (мн. ч.). После make + человек + глагол без to: It makes me laugh (не makes me to laugh). В прошедшем времени: That film made me cry.",
        ),
        list([
          "What makes you feel happy? — Time with my friends makes me feel happy.",
          "What makes you annoyed? — People who are always late make me annoyed.",
          "What makes you anxious? — Tests make me anxious.",
          "This song makes me feel relaxed.",
        ]),
        quiz(
          [
            q("Loud music ___ me feel annoyed.", ["makes", "make", "making", "is make"], 0, "Loud music — ед. ч., поэтому makes: Loud music makes me feel annoyed."),
            q("People who lie ___ me really angry.", ["make", "makes", "is making", "are make"], 0, "People — мн. ч., поэтому make."),
            q("Хорошие новости всегда меня радуют. Какое предложение передаёт это правильно?", ["Good news always makes me happy.", "Good news always makes me to be happy.", "Good news always make me happy.", "Good news always is making me happy."], 0, "make + me + happy (без to), news — ед. ч. → makes."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что вызывает у тебя чувства?",
          "write",
          "~3 мин",
          "Напиши 5 предложений с конструкцией make + me + feel + прилагательное: о музыке, погоде, учёбе, друзьях, фильмах.",
          { answer: "Образец: Loud music makes me feel annoyed. Rainy weather makes me feel sad. Exams make me anxious. Time with my friends makes me happy. Good films make me feel relaxed." },
        ),
        task(
          "speak-1",
          "Что тебя радует и раздражает",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы: What makes you happy? What makes you annoyed? What makes you anxious? What makes you feel calm?",
          { audio: ["Time with my friends makes me happy.", "People who are always late make me annoyed.", "Tests make me anxious.", "A walk in the park makes me feel calm."] },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что чувствует человек",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши прилагательное, которое описывает чувство в каждом из них.",
          { audio: ["Loud music makes me feel annoyed.", "Good news always makes me happy.", "Horror films make me terrified."], answer: "1. annoyed\n2. happy\n3. terrified" },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-06",
      title: "Причина чувств: because, so и that's why",
      summary: "Объясняем причины и следствия: I was relieved because I had passed the exam. I was late, so I felt embarrassed.",
      blocks: [
        p(
          "Чтобы объяснить чувство, нужно уметь назвать его причину и следствие. Because вводит причину: I was relieved because I had passed the exam. So вводит результат: I was late, so I felt embarrassed. That's why («вот почему») начинает отдельное предложение с результатом: I hadn't studied. That's why I was anxious.",
        ),
        table(
          ["Связка", "Что выражает", "Пример"],
          [
            { cells: ["because", "причина", "I was relieved because I had passed the exam."], audio: ["I was relieved because I had passed the exam."] },
            { cells: ["so", "результат", "I was late, so I felt embarrassed."], audio: ["I was late, so I felt embarrassed."] },
            { cells: ["that's why", "«вот почему» + результат", "I hadn't studied. That's why I was anxious."], audio: ["I hadn't studied. That's why I was anxious."] },
            { cells: ["because of + существительное", "из-за чего-то", "We stayed at home because of the rain."], audio: ["We stayed at home because of the rain."] },
          ],
        ),
        note(
          "После because ставим подлежащее и глагол: because it rained. После because of — существительное или -ing: because of the rain, because of the bad weather. Нельзя соединять because и so в одном предложении: Because I was tired, so I went to bed. (неверно) → I was tired, so I went to bed. / I went to bed because I was tired.",
        ),
        list([
          "She was late, so she felt embarrassed.",
          "He was tired because he had slept badly.",
          "I was relieved because I had passed the exam.",
          "I hadn't studied. That's why I was anxious.",
          "We couldn't go out because of the heavy rain.",
        ]),
        quiz(
          [
            q("I was relieved ___ I had passed the exam.", ["because", "so", "that's why", "because of"], 0, "Причина с подлежащим и глаголом → because."),
            q("I didn't sleep well. ___ I'm so tired today.", ["That's why", "Because", "So that", "Because of"], 0, "That's why — «вот почему»: начинает отдельное предложение с результатом."),
            q("We stayed at home ___ the heavy rain.", ["because of", "because", "so", "that's why"], 0, "После because of — существительное: because of the heavy rain."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини причину и результат",
          "write",
          "~3 мин",
          "Соедини предложения с помощью because, so или that's why:\n1. I was very tired. I went to bed early.\n2. She was happy. She had got a good mark.\n3. He didn't revise. He was anxious about the test.\n4. We stayed at home. The weather was terrible.",
          { answer: "1. I was very tired, so I went to bed early.\n2. She was happy because she had got a good mark.\n3. He didn't revise. That's why he was anxious about the test.\n4. We stayed at home because the weather was terrible." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Because I was tired, so I went to bed.\n2. I was late because of I missed the bus.\n3. She was happy so she got a present.\n4. He was anxious because of the test was difficult.",
          { answer: "1. I was tired, so I went to bed. / I went to bed because I was tired.\n2. I was late because I missed the bus.\n3. She was happy because she got a present.\n4. He was anxious because the test was difficult. / …because of the difficult test." },
        ),
        task(
          "speak-1",
          "Почему ты так себя чувствовал?",
          "speak",
          "~2 мин",
          "Расскажи о трёх случаях из своей жизни: что случилось и что ты чувствовал. Используй because, so и that's why.",
          { audio: ["I was happy yesterday because I got a good mark in English.", "I was late for school, so I felt embarrassed.", "I forgot my homework. That's why I was worried."] },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-07",
      title: "Спрашиваем о самочувствии и сочувствуем",
      summary: "Учимся спрашивать, что случилось, и поддерживать друга: What's wrong? I'm a bit anxious. Don't worry, you'll be fine.",
      blocks: [
        p(
          "Когда мы видим, что друг чем-то расстроен или волнуется, важно уметь не только спросить, но и правильно отреагировать. Спросить: What's wrong? / What's the matter? / Are you OK? / You look worried. Успокоить: Don't worry, you'll be fine. / I'm sure everything will be OK. Сочувствовать: I'm sorry to hear that. / That's awful! Подбодрить: Cheer up! / Let's do something fun.",
        ),
        table(
          ["Фраза", "Перевод", "Когда говорить"],
          [
            { cells: ["— What's wrong? — I'm a bit anxious about the test.", "— Что случилось? — Я немного волнуюсь из-за теста.", "видим, что человек расстроен или волнуется"], audio: ["What's wrong?", "I'm a bit anxious about the test."] },
            { cells: ["— Don't worry, you'll be fine.", "— Не волнуйся, всё будет хорошо.", "успокаиваем, поддерживаем"], audio: ["Don't worry, you'll be fine."] },
            { cells: ["— I'm sorry to hear that.", "— Мне очень жаль это слышать.", "узнали плохую новость"], audio: ["I'm sorry to hear that."] },
            { cells: ["— That's great news!", "— Это отличная новость!", "узнали хорошую новость"], audio: ["That's great news!"] },
            { cells: ["— Cheer up! Let's do something fun.", "— Не унывай! Давай займёмся чем-нибудь весёлым.", "подбадриваем друга"], audio: ["Cheer up! Let's do something fun."] },
            { cells: ["— Poor you! / That's awful!", "— Бедняжка! / Это ужасно!", "сочувствуем"], audio: ["Poor you!", "That's awful!"] },
          ],
        ),
        note(
          "Не путай реакции: на плохую новость говорим I'm sorry to hear that. / That's awful! / Poor you!, а на хорошую — That's great news! / Congratulations! / I'm so happy for you! Фраза «I'm sorry» здесь значит «мне жаль», а не «извини». Ответ на «Don't worry»: Thanks, I hope so.",
        ),
        list([
          "— You look worried. What's the matter? — I'm fed up with my homework.",
          "— I feel down today. — Oh no, what happened? Do you want to talk about it?",
          "— I failed my driving test. — I'm sorry to hear that. Don't worry, you can try again.",
          "— I passed my exam! — That's great news! Well done!",
        ]),
        quiz(
          [
            q("— I'm a bit anxious about the test tomorrow. — ___ You have studied a lot.", ["Don't worry, you'll be fine.", "That's great news!", "Congratulations!", "What a pity you failed it."], 0, "Друг волнуется — поддерживаем: Don't worry, you'll be fine."),
            q("— I failed my driving test yesterday. — ___", ["I'm sorry to hear that.", "Good luck!", "That's great news!", "Well done!"], 0, "Плохая новость → I'm sorry to hear that."),
            q("Как спросить друга, почему он выглядит расстроенным?", ["What's wrong? You look sad.", "How much does it cost?", "Where are you from?", "What time is it?"], 0, "What's wrong? — «Что случилось?» — подходит, если друг выглядит расстроенным."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Поддержи друга",
          "speak",
          "~2 мин",
          "Разыграй два коротких диалога: 1) друг волнуется перед контрольной; 2) друг получил плохую новость. Спроси, что случилось, и ответь подходящей фразой.",
          { audio: ["What's wrong? You look worried.", "I'm a bit anxious about the test.", "Don't worry, you'll be fine. You have studied a lot.", "I failed my driving test.", "I'm sorry to hear that. Don't worry, you can try again."] },
        ),
        task(
          "listen-1",
          "Хорошая или плохая новость?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай новости. Скажи, хорошая это новость или плохая, и какую реакцию ты бы выбрал(а).",
          { audio: ["I passed my English exam!", "I lost my phone on the bus.", "My best friend is moving to another city.", "I won a prize in the art competition!"], answer: "1. Хорошая — That's great news! / Well done!\n2. Плохая — I'm sorry to hear that. / That's awful!\n3. Плохая — Poor you! / I'm sorry to hear that.\n4. Хорошая — That's great news! / Congratulations!" },
        ),
        task(
          "write-1",
          "Напиши ответы",
          "write",
          "~2 мин",
          "Напиши подходящую реакцию на каждую реплику:\n1. I'm really anxious about my exam.\n2. I have passed all my tests!\n3. I had a terrible day yesterday.\n4. I'm fed up with this rainy weather.",
          { answer: "1. Don't worry, you'll be fine!\n2. That's great news! Well done!\n3. I'm sorry to hear that. What happened?\n4. Cheer up! The weather will get better soon." },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-08",
      title: "Описываю свои эмоции в ситуации",
      summary: "Рассказываем о чувствах в конкретной ситуации (5–6 предложений): что произошло, что я чувствовал и почему.",
      blocks: [
        p(
          "Чтобы рассказать об эмоциях в конкретной ситуации, используем Past Simple для событий (I felt, I was, I got) и Past Continuous для фона (I was standing… when…). Не забудь назвать причину чувства с помощью because или so.",
        ),
        list(
          [
            "1) Когда и где это было: Last year / At the school concert…",
            "2) Что происходило: I was standing… when… / I had to speak…",
            "3) Что я почувствовал: I felt really nervous / embarrassed / frightened.",
            "4) Почему: because everybody was looking at me.",
            "5) Что было потом: I took a deep breath and calmed down.",
            "6) Итог: In the end, everything was fine.",
          ],
          true,
        ),
        table(
          ["Полезные фразы", "Пример"],
          [
            { cells: ["I had to…", "I had to speak in front of the class."], audio: ["I had to speak in front of the class."] },
            { cells: ["My heart was beating fast.", "My heart was beating fast, and my hands were shaking."], audio: ["My heart was beating fast."] },
            { cells: ["I took a deep breath.", "I took a deep breath and started to speak."], audio: ["I took a deep breath."] },
            { cells: ["I calmed down.", "I was embarrassed, but then I calmed down."], audio: ["I calmed down."] },
            { cells: ["In the end…", "In the end, everything was fine."], audio: ["In the end, everything was fine."] },
          ],
        ),
        note(
          "Связки времени: At first (сначала), Then (затем), Suddenly (внезапно), After that (после этого), In the end (в конце концов). Глаголы в Past Simple: feel → felt, take → took, can → could, begin → began, get → got. После was/were используем -ing, если действие было фоном: I was waiting when they called my name.",
        ),
        quiz(
          [
            q("When I had to speak in front of the class, I felt ___ and my hands were shaking.", ["nervous", "relieved", "bored", "grateful"], 0, "Перед выступлением руки трясутся — nervous."),
            q("I was very ___, but then I took a deep breath and calmed down.", ["frightened", "delighted", "grateful", "proud"], 0, "Испугался, но успокоился — frightened."),
            q("Выбери правильное предложение с Past Continuous для фона.", ["I was waiting for my turn when they called my name.", "I waited for my turn when they called my name.", "I am waiting for my turn when they called my name.", "I was wait for my turn when they called my name."], 0, "Фон в Past Continuous: was waiting… when they called."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "История об одном дне",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о ситуации, когда ты сильно волновался или испугался: где это было, что случилось, что ты чувствовал, почему и чем всё закончилось.",
          { answer: "Образец: Last year I had to speak at the school concert. I was standing behind the stage when I heard my name. My heart was beating fast, and I felt really nervous. I was frightened because there were a lot of people in the hall. Then I took a deep breath and calmed down. In the end, everything was fine, and I was proud of myself." },
        ),
        task(
          "speak-1",
          "Расскажи историю по плану",
          "speak",
          "~3 мин",
          "Расскажи свою историю вслух по плану из урока, не подглядывая в текст. Используй At first, Then, Suddenly, In the end.",
          { audio: ["I was standing behind the stage when I heard my name.", "My heart was beating fast.", "I was frightened because there were a lot of people.", "I took a deep breath and calmed down.", "In the end, everything was fine."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи свою историю по памяти. Через 3 дня напиши новую историю из 5–6 предложений о ситуации, когда ты чувствовал радость или облегчение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-feelings-emotions-09",
      title: "Пишу текст о счастливом или грустном дне",
      summary: "Пишем короткий текст о счастливом или грустном дне (5–6 предложений): событие, чувства, причина, вывод.",
      blocks: [
        p(
          "Текст о счастливом или грустном дне — это 5–6 предложений, в которых есть событие, ваши чувства, их причина и вывод. Начните с того, какой это был день, затем расскажите, что произошло и что вы почувствовали, а в конце подведите итог.",
        ),
        table(
          ["Часть текста", "Полезные фразы"],
          [
            { cells: ["Начало", "Last week was the best / worst day of my year. / I will never forget last Saturday."], audio: ["Last week was the best day of my year."] },
            { cells: ["Событие", "I won a swimming competition. / I didn't get into the team. / My best friend moved to another city."], audio: ["I won a swimming competition."] },
            { cells: ["Чувства", "I felt really proud. / I was delighted. / I was disappointed and upset."], audio: ["I felt really proud."] },
            { cells: ["Причина", "…because I had trained for months. / …so I couldn't stop smiling."], audio: ["I had trained for months."] },
            { cells: ["Реакция близких", "My parents were delighted. / My friends cheered me up."], audio: ["My parents were delighted."] },
            { cells: ["Вывод", "It was an unforgettable day. / I felt happy and grateful."], audio: ["It was an unforgettable day."] },
          ],
        ),
        note(
          "Помни про прилагательные на -ed и -ing: I was delighted (человек), It was a delightful day (реже). Для счастливого дня подходят proud, delighted, grateful, relieved, excited; для грустного — disappointed, upset, ashamed, down. Глаголы в прошедшем времени: win → won, feel → felt, be → was / were, can → could.",
        ),
        list([
          "Счастливый день: I won… / I met… / I got a present… → I felt proud / delighted / happy.",
          "Грустный день: I lost… / I failed… / I argued with… → I felt disappointed / upset / down.",
          "Причина: because… / so… / That's why…",
          "Итог: It was an unforgettable day. / I will never forget it.",
        ]),
        quiz(
          [
            q("Last week I felt really ___ because I won a swimming competition.", ["proud", "ashamed", "jealous", "bored"], 0, "Победа в соревновании → proud (гордость)."),
            q("My parents were ___ when they heard about my success.", ["delighted", "furious", "anxious", "disappointed"], 0, "Успех ребёнка радует родителей → delighted."),
            q("Моя команда проиграла финал, и я был разочарован. Выбери предложение без ошибки.", ["I was disappointed because my team lost the final.", "I was disappointing because my team lost the final.", "I was disappoint because my team lost the final.", "I was disappointed because my team loses the final yesterday."], 0, "Чувство человека — disappointed; прошедшее время — lost."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Текст о дне",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о счастливом или грустном дне из своей жизни. Используй не менее 3 прилагательных чувств и слова because / so / that's why.",
          { answer: "Образец: Last Saturday was the happiest day of my year. I took part in a swimming competition and won first prize. I felt really proud because I had trained for months. My parents were delighted, and my friends cheered me up with a little party. I was also grateful to my coach for his help. It was an unforgettable day." },
        ),
        task(
          "speak-1",
          "Расскажи о своём дне",
          "speak",
          "~2 мин",
          "Расскажи текст о своём счастливом или грустном дне вслух. Постарайся не читать, а говорить по плану: начало → событие → чувства → причина → вывод.",
          { audio: ["Last Saturday was the happiest day of my year.", "I felt really proud because I had trained for months.", "My parents were delighted.", "I was grateful to my coach.", "It was an unforgettable day."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай текст и подчеркни все прилагательные чувств. Через 3 дня напиши похожий текст о дне, который стал для тебя уроком, используя не менее 3 новых слов из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
