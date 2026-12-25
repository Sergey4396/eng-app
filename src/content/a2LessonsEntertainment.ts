// Урок A2 · Тема «Кино, музыка, книги» (entertainment).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const ENTERTAINMENT_LESSON: CourseLesson = {
  slug: "entertainment",
  title: "Кино, музыка, книги",
  subtitle:
    "Учимся обсуждать фильмы, книги и музыку: жанры, сюжет и главные герои, мнение и согласие, рекомендации, вопросы о вкусах, рассказ о любимом фильме и короткая рецензия.",
  sections: [
    {
      itemId: "a2-entertainment-01",
      title: "Жанры фильмов, книг и музыки",
      summary: "Называем жанры кино и книг (a comedy, a thriller, science fiction, fantasy, a cartoon) и стили музыки (rock, pop, jazz, classical music).",
      blocks: [
        p(
          "У каждого фильма, книги и песни есть свой жанр. Одни любят смешные комедии, другие — страшные триллеры, третьи не могут жить без фантастики. В английском названия жанров кино и книг — исчисляемые существительные: a comedy, a thriller, a cartoon.",
        ),
        table(
          ["Жанр", "Перевод", "Пример"],
          [
            { cells: ["a comedy", "комедия", "We watched a funny comedy last night."], audio: ["a comedy"] },
            { cells: ["a thriller", "триллер", "This thriller is about a detective and a dangerous criminal."], audio: ["a thriller"] },
            { cells: ["science fiction", "научная фантастика", "My dad loves science fiction about space."], audio: ["science fiction"] },
            { cells: ["fantasy", "фэнтези", "Harry Potter is a famous fantasy story."], audio: ["fantasy"] },
            { cells: ["a cartoon", "мультфильм", "Children love cartoons about animals."], audio: ["a cartoon"] },
            { cells: ["classical music", "классическая музыка", "My mum plays classical music in the morning."], audio: ["classical music"] },
          ],
        ),
        note(
          "Слова music, rock, pop, jazz, classical music неисчисляемые, поэтому перед ними не ставим a: I listen to rock. I like jazz. Но жанры кино и книг исчисляемые: a comedy, a thriller, a cartoon, a fantasy story. «Слушать музыку» — listen to music (не listen music).",
        ),
        list([
          "I like comedies and cartoons. — Мне нравятся комедии и мультфильмы.",
          "My brother listens to rock and pop. — Мой брат слушает рок и поп.",
          "We often read fantasy and science fiction. — Мы часто читаем фэнтези и научную фантастику.",
          "This film is a thriller, not a comedy. — Этот фильм — триллер, а не комедия.",
        ]),
        quiz(
          [
            q("Какой жанр рассказывает о будущем, космосе и роботах?", ["science fiction", "a comedy", "a cartoon", "classical music"], 0, "science fiction — научная фантастика."),
            q("Выбери правильное предложение о музыке.", ["I listen to rock music.", "I listen to rock musics.", "I listen rock music.", "I listen to a rock music."], 0, "listen to music — без артикля; слово music не имеет множественного числа."),
            q("«Мультфильм» по-английски — это…", ["a cartoon", "a comedy", "a thriller", "a novel"], 0, "a cartoon — мультфильм."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Распредели слова по группам",
          "check",
          "~2 мин",
          "Запиши слова в три колонки — films and books, music:\ncomedy, thriller, rock, science fiction, jazz, cartoon, fantasy, pop, classical music",
          { answer: "films and books: comedy, thriller, science fiction, cartoon, fantasy\nmusic: rock, jazz, pop, classical music" },
        ),
        task(
          "listen-1",
          "Послушай и назови жанр",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания. Назови жанр для каждого: a comedy, science fiction или classical music?",
          { audio: ["It is a funny story. I laugh a lot when I watch it.", "It is about the future, space and robots.", "It is music by Mozart and Beethoven. My grandpa loves it."], answer: "1. a comedy\n2. science fiction\n3. classical music" },
        ),
        task(
          "speak-1",
          "Расскажи о своих любимых жанрах",
          "speak",
          "~2 мин",
          "Скажи, какие жанры кино, книг и музыки тебе нравятся: I like…, I listen to… Проговори 3–4 предложения вслух.",
          { audio: ["I like comedies and fantasy films.", "I listen to pop and rock music.", "I don't like thrillers."] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-02",
      title: "О чём фильм или книга: It's about…",
      summary: "Говорим о теме фильма или книги: It's a comedy about a big family. The book is about friendship.",
      blocks: [
        p(
          "Чтобы рассказать, о чём фильм или книга, используем фразу It's about… («Это о…») или The film / The book is about… Слово about означает «о, об».",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["It's a comedy about…", "Это комедия о…", "It's a comedy about a big family."], audio: ["It's a comedy about a big family."] },
            { cells: ["It's a fantasy story about…", "Это история в жанре фэнтези о…", "It's a fantasy story about a young wizard."], audio: ["It's a fantasy story about a young wizard."] },
            { cells: ["It's a cartoon about…", "Это мультфильм о…", "It's a cartoon about a robot who finds a friend."], audio: ["It's a cartoon about a robot who finds a friend."] },
            { cells: ["The film is about…", "Фильм о…", "The film is about friendship."], audio: ["The film is about friendship."] },
            { cells: ["The book is about…", "Книга о…", "The book is about a brave girl."], audio: ["The book is about a brave girl."] },
          ],
        ),
        note(
          "После about не нужен предлог of: «It's a comedy about of a family» — ошибка. Правильно: It's a comedy about a big family. Чтобы спросить, о чём фильм, говорим: What is it about? / What's the film about? Сокращение It's = It is.",
        ),
        list([
          "— What's the film about? — It's about a boy and his dog. — О чём фильм? — О мальчике и его собаке.",
          "— What's the book about? — It's about friendship and school. — О чём книга? — О дружбе и школе.",
          "It's a thriller about a detective. — Это триллер о детективе.",
        ]),
        quiz(
          [
            q("Как спросить «О чём этот фильм?»", ["What is this film about?", "What about is this film?", "About what this film is?", "What this film is about?"], 0, "What is … about? — вопрос о теме фильма или книги."),
            q("Выбери правильное предложение о фильме.", ["It's a comedy about a big family.", "It's a comedy about of a big family.", "It's about a comedy a big family.", "It's a comedy a big family about."], 0, "It's a comedy about… — комедия о…; без of после about."),
            q("«Книга о дружбе» по-английски:", ["The book is about friendship.", "The book is about of friendship.", "The book about friendship is.", "The book is friendship about."], 0, "The book is about friendship — книга о дружбе."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи предложения о фильмах и книгах",
          "write",
          "~3 мин",
          "Допиши предложения по смыслу (можно использовать свои идеи):\n1. It's a comedy about ___ .\n2. It's a fantasy story about ___ .\n3. It's a cartoon about ___ .\n4. The book is about ___ .",
          { answer: "Образец: 1. It's a comedy about a big family. 2. It's a fantasy story about a young wizard. 3. It's a cartoon about a robot who finds a friend. 4. The book is about friendship." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It's a cartoon about of a robot.\n2. It's an comedy about a big family.\n3. The book is friendship about.\n4. What is this film?",
          { answer: "1. It's a cartoon about a robot.\n2. It's a comedy about a big family.\n3. The book is about friendship.\n4. What is this film about?" },
        ),
        task(
          "speak-1",
          "Расскажи о двух фильмах или книгах",
          "speak",
          "~2 мин",
          "Скажи вслух, о чём два твоих любимых фильма или книги: It's a … about… Ориентируйся на образец.",
          { audio: ["It's a comedy about a big family.", "It's a fantasy story about a young wizard.", "The book is about friendship."] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-03",
      title: "Сюжет: главный герой, место действия, конец",
      summary: "Описываем сюжет: The main character is a brave girl. The story takes place in London. In the end, they go home together.",
      blocks: [
        p(
          "Чтобы пересказать сюжет фильма или книги, нужно назвать четыре вещи: главного героя, место действия, что происходит и чем всё заканчивается. Для каждой из них есть своя удобная фраза.",
        ),
        table(
          ["Что описываем", "Фраза", "Пример"],
          [
            { cells: ["Главный герой", "The main character is…", "The main character is a brave girl."], audio: ["The main character is a brave girl."] },
            { cells: ["Место действия", "The story takes place in…", "The story takes place in London."], audio: ["The story takes place in London."] },
            { cells: ["Что происходит", "…helps… / …finds…", "Her friends help her and she finds her family."], audio: ["Her friends help her."] },
            { cells: ["Конец", "In the end, … / It has a happy ending.", "In the end, they go home together."], audio: ["In the end, they go home together."] },
            { cells: ["Сюжет в целом", "The plot is…", "The plot of the book is very interesting."], audio: ["The plot of the book is very interesting."] },
          ],
        ),
        note(
          "The main character — главный герой (main — главный). The story takes place in… — действие происходит в… (глагол take получает -s, потому что story = it). In the end — в конце истории (не «on the end»). Слово plot — сюжет: The plot is exciting, but the ending is sad.",
        ),
        list([
          "The main character is a young wizard. — Главный герой — юный волшебник.",
          "The story takes place in a magic school. — Действие происходит в волшебной школе.",
          "It has a happy ending. — У неё счастливый конец.",
          "Don't tell me the ending! — Не рассказывай мне конец!",
        ]),
        quiz(
          [
            q("«Главный герой» по-английски:", ["the main character", "the main director", "the main plot", "the main actress"], 0, "the main character — главный герой."),
            q("Выбери правильное предложение о месте действия.", ["The story takes place in London.", "The story takes place on London.", "The story take place in London.", "The story is take place in London."], 0, "take place — происходить; story = it → takes; in + город."),
            q("В конце истории они возвращаются домой. Выбери правильную фразу.", ["In the end, they go home.", "In the end, they goes home.", "At the end, they goes home.", "On the end, they go home."], 0, "In the end — в конце; they → go без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши сюжет любимой истории",
          "write",
          "~4 мин",
          "Ответь на 4 вопроса о любимом фильме или книге:\n1. Who is the main character?\n2. Where does the story take place?\n3. What happens?\n4. How does it end?",
          { answer: "Образец: The main character is a brave girl. The story takes place in a small village. Her friends help her, and she finds her family. In the end, they go home together." },
        ),
        task(
          "speak-1",
          "Расскажи сюжет мультфильма",
          "speak",
          "~2 мин",
          "Перескажи сюжет любимого мультфильма в 3–4 предложениях: главный герой, место, что происходит, конец. Проговори вслух.",
          { audio: ["The main character is a little lion. The story takes place in Africa.", "His friends help him, and he becomes a king.", "In the end, they are happy together."] },
        ),
        task(
          "listen-1",
          "Послушай и определи жанр",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три описания сюжета. Определи жанр для каждого: a fantasy story, a cartoon или a thriller?",
          { audio: ["The main character is a young wizard. The story takes place at a magic school.", "The main character is a robot who finds a friend. The story is funny and touching.", "The story takes place on a big ship, and there is a lot of danger."], answer: "1. a fantasy story\n2. a cartoon\n3. a thriller" },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-04",
      title: "Выражаю мнение: I think…, In my opinion…",
      summary: "Учимся говорить, что мы думаем о фильме или книге: In my opinion, this film is great. I like it because it is funny.",
      blocks: [
        p(
          "Когда мы хотим сказать, что думаем о фильме, книге или песне, используем фразы In my opinion… («По моему мнению…») и I think… («Я думаю…»), а причину называем с помощью because.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["In my opinion, …", "По моему мнению, …", "In my opinion, this film is great."], audio: ["In my opinion, this film is great."] },
            { cells: ["I think (that) …", "Я думаю, что …", "I think the book is better than the film."], audio: ["I think the book is better than the film."] },
            { cells: ["I like it because…", "Мне это нравится, потому что…", "I like it because it is funny and touching."], audio: ["I like it because it is funny and touching."] },
            { cells: ["I don't like it because…", "Мне это не нравится, потому что…", "I don't like it because the plot is boring."], audio: ["I don't like it because the plot is boring."] },
            { cells: ["For me, …", "Для меня…", "For me, the ending is a bit sad."], audio: ["For me, the ending is a bit sad."] },
          ],
        ),
        note(
          "После In my opinion ставим запятую и дальше обычное предложение: In my opinion, the film is great. Не говори «On my opinion» или «In my opinion, I think…» — выбери что-то одно. После I think порядок слов прямой: I think it is interesting (не I think is interesting).",
        ),
        list([
          "In my opinion, comedies are the best films. — По моему мнению, комедии — лучшие фильмы.",
          "I think this song is very romantic. — Я думаю, эта песня очень романтичная.",
          "I like this cartoon because it is touching. — Мне нравится этот мультфильм, потому что он трогательный.",
          "— What do you think of the book? — I think it is exciting! — Что ты думаешь о книге? — Думаю, она захватывающая!",
        ]),
        quiz(
          [
            q("Выбери правильное предложение с мнением.", ["In my opinion, this film is great.", "On my opinion, this film is great.", "In my opinion this film great is.", "At my opinion, this film is great."], 0, "In my opinion — по моему мнению; после него ставим запятую."),
            q("— What do you think of the book? — ___", ["I think it is very interesting.", "I think is very interesting.", "I think it very interesting.", "I think it interesting is."], 0, "I think + подлежащее + глагол: I think it is…"),
            q("Выбери правильное предложение о причине.", ["I like this cartoon because it is touching.", "I like this cartoon because is touching.", "I like this cartoon because it touching.", "I like this cartoon why it is touching."], 0, "because + it is + прилагательное."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выскажи мнение о трёх вещах",
          "write",
          "~3 мин",
          "Напиши по одному предложению о любимом фильме, книге и песне. Используй In my opinion…, I think… и I like it because…",
          { answer: "Образец: In my opinion, this film is great. I think the book is better than the film. I like this song because it is romantic and touching." },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о мнении",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. On my opinion, the film is boring.\n2. I think the book is more better.\n3. I like this song because is romantic.\n4. In my opinion, the plot very interesting.",
          { answer: "1. In my opinion, the film is boring.\n2. I think the book is better.\n3. I like this song because it is romantic.\n4. In my opinion, the plot is very interesting." },
        ),
        task(
          "speak-1",
          "Скажи, что ты думаешь",
          "speak",
          "~2 мин",
          "Выбери фильм или книгу и выскажи о ней мнение вслух: 3 предложения с In my opinion, I think и because.",
          { audio: ["In my opinion, this film is great.", "I think the plot is very exciting.", "I like it because the main character is brave and funny."] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-05",
      title: "Соглашаюсь и не соглашаюсь: I agree / I don't agree",
      summary: "Учимся реагировать на чужое мнение: I agree with you. I don't agree. It's exciting! I think so too.",
      blocks: [
        p(
          "В разговоре о фильмах и книгах важно не только высказать своё мнение, но и отреагировать на чужое. Согласие выражаем фразой I agree, несогласие — I don't agree или I disagree.",
        ),
        table(
          ["Собеседник говорит", "Согласие", "Несогласие"],
          [
            { cells: ["The film is boring.", "I agree. It's boring.", "I don't agree. It's exciting!"], audio: ["The film is boring.", "I agree.", "I don't agree. It's exciting!"] },
            { cells: ["This book is better than the film.", "I agree with you.", "I don't agree. The film is better."], audio: ["This book is better than the film.", "I agree with you."] },
            { cells: ["The song is touching.", "I think so too.", "Really? I think it is a bit sad."], audio: ["The song is touching.", "I think so too."] },
          ],
        ),
        note(
          "Слово agree — это глагол, поэтому «я согласен» — I agree (без am): не «I am agree». Несогласие: I don't agree (нейтрально) или I disagree (более категорично). Вопрос: Do you agree? — Yes, I do. / No, I don't. Согласие с человеком: I agree with you.",
        ),
        list([
          "You are right. — Ты прав.",
          "I agree with you. — Я согласен с тобой.",
          "I don't agree. The film is exciting! — Я не согласен. Фильм захватывающий!",
          "I'm not sure. — Я не уверен.",
        ]),
        quiz(
          [
            q("Выбери правильное согласие.", ["I agree with you.", "I am agree with you.", "I agree you.", "I'm agree with you."], 0, "agree — глагол: I agree (with you)."),
            q("Ты не согласен, что фильм скучный. Что скажешь?", ["I don't agree. It's exciting!", "I agree. It's boring.", "I am agree. It's boring.", "Yes, it is boring."], 0, "Несогласие: I don't agree + своя оценка: It's exciting!"),
            q("— Do you agree? — ___", ["Yes, I do.", "Yes, I am.", "Yes, I agree am.", "Yes, I does."], 0, "Короткий ответ на вопрос с Do you…? — Yes, I do."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй мини-диалог",
          "speak",
          "~2 мин",
          "Выскажи мнение о фильме, а затем согласись или не согласись. Разыграй оба голоса: 4–5 реплик. Ориентируйся на образец.",
          { audio: ["— The film is boring. — I don't agree. It's exciting!", "— This book is better than the film. — I agree with you.", "— Do you agree? — Yes, I do."] },
        ),
        task(
          "write-1",
          "Согласись или не согласись",
          "write",
          "~3 мин",
          "Напиши ответ на каждое утверждение: согласись или не согласись и добавь свою причину.\n1. Comedies are boring. (не согласись)\n2. This song is great. (согласись)\n3. The book is better than the film. (согласись)\n4. Pop music is terrible. (не согласись)",
          { answer: "Образец: 1. I don't agree. Comedies are funny! 2. I agree. It's beautiful. 3. I agree with you. The book is more interesting. 4. I don't agree. Pop music is exciting!" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I am agree with you.\n2. He don't agree.\n3. Do you agree? — Yes, I am.",
          { answer: "1. I agree with you.\n2. He doesn't agree.\n3. Do you agree? — Yes, I do." },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-06",
      title: "Рекомендую фильм или книгу",
      summary: "Советуем посмотреть или прочитать: You should watch this cartoon. It's funny and touching. I recommend it to everyone.",
      blocks: [
        p(
          "Когда фильм или книга тебе понравились, хочется порекомендовать их другу. Для совета используем You should + глагол, а для рекомендации — I recommend… Обязательно объясни почему: It's funny and touching.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["You should watch…", "Тебе стоит посмотреть…", "You should watch this cartoon."], audio: ["You should watch this cartoon."] },
            { cells: ["You should read…", "Тебе стоит прочитать…", "You should read this book."], audio: ["You should read this book."] },
            { cells: ["I recommend this film to everyone.", "Я рекомендую этот фильм всем.", "I recommend this film to everyone."], audio: ["I recommend this film to everyone."] },
            { cells: ["It's funny and touching.", "Он смешной и трогательный.", "It's funny and touching."], audio: ["It's funny and touching."] },
            { cells: ["Don't miss it!", "Не пропусти!", "Don't miss it!"], audio: ["Don't miss it!"] },
          ],
        ),
        note(
          "После should глагол стоит без to: You should watch (не should to watch). Глагол recommend требует предлога to перед человеком: recommend this film to everyone, recommend it to my friends. «Почему?» — because it is exciting / It's funny and touching.",
        ),
        list([
          "You should listen to this song. It's very romantic. — Тебе стоит послушать эту песню. Она очень романтичная.",
          "I recommend this book to all my friends. — Я рекомендую эту книгу всем своим друзьям.",
          "This series is exciting and funny. — Этот сериал захватывающий и смешной.",
          "I think you should watch it! — Я думаю, тебе стоит его посмотреть!",
        ]),
        quiz(
          [
            q("Выбери правильную рекомендацию.", ["You should watch this cartoon.", "You should to watch this cartoon.", "You should watching this cartoon.", "You should watches this cartoon."], 0, "После should — глагол в начальной форме без to."),
            q("Как сказать «Я рекомендую этот фильм всем»?", ["I recommend this film to everyone.", "I recommend this film everyone.", "I recommend to everyone this film.", "I recommend for everyone this film."], 0, "recommend something to someone: recommend this film to everyone."),
            q("Ты советуешь другу книгу и объясняешь почему. Выбери правильное продолжение.", ["You should read this book. It's very exciting.", "You should read this book. It very exciting.", "You should read this book. It's very excite.", "You should read this book. It exciting."], 0, "It's (It is) + прилагательное: It's very exciting."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Порекомендуй фильм или книгу",
          "write",
          "~3 мин",
          "Напиши 3–4 предложения: что рекомендуешь, какого это жанра, о чём и почему стоит посмотреть или прочитать. Используй should и I recommend…",
          { answer: "Образец: You should watch this cartoon. It's a fantasy story about a young wizard. It's exciting and touching. I recommend it to everyone." },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что советуют",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три рекомендации. Скажи, что советует человек: a film (a cartoon), a book (a novel) или a song?",
          { audio: ["You should watch this cartoon. It's funny and touching.", "You should read this novel. The plot is very exciting.", "Listen to this song! It's romantic and touching."], answer: "1. a film / a cartoon\n2. a book / a novel\n3. a song" },
        ),
        task(
          "speak-1",
          "Порекомендуй любимый фильм вслух",
          "speak",
          "~2 мин",
          "Порекомендуй другу любимый фильм, книгу или песню вслух: You should… It's… I recommend it to…",
          { audio: ["You should watch this cartoon. It's funny and touching.", "I recommend this film to everyone.", "Don't miss it!"] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-07",
      title: "Спрашиваю о предпочтениях: What kind of…?",
      summary: "Учимся спрашивать о вкусах: What kind of films do you like? What kind of music do you listen to? Who is your favourite actor?",
      blocks: [
        p(
          "Чтобы узнать вкусы собеседника, задаём вопросы с What kind of…? («Какой вид / какие…?»), Who is your favourite…? и Do you like…? Отвечаем кратко: I like comedies. I listen to jazz.",
        ),
        table(
          ["Вопрос", "Ответ-образец"],
          [
            { cells: ["What kind of films do you like?", "I like comedies and fantasy."], audio: ["What kind of films do you like?", "I like comedies and fantasy."] },
            { cells: ["What kind of music do you listen to?", "I listen to pop and rock."], audio: ["What kind of music do you listen to?"] },
            { cells: ["Who is your favourite actress?", "My favourite actress is Emma Watson."], audio: ["Who is your favourite actress?"] },
            { cells: ["What's your favourite book?", "My favourite book is Harry Potter."], audio: ["What's your favourite book?"] },
            { cells: ["Do you like thrillers?", "Yes, I do. / No, I don't."], audio: ["Do you like thrillers?", "Yes, I do."] },
          ],
        ),
        note(
          "После What kind of название жанра во множественном числе — без артикля: What kind of films…? А слово music неисчисляемое: What kind of music do you listen to? Не говори «What kind of films are you like?» — нужен вспомогательный глагол do: What kind of films do you like?",
        ),
        list([
          "— Do you like science fiction? — Yes, I do. I love space stories.",
          "— Who is your favourite director? — My favourite director is Steven Spielberg.",
          "— What kind of books do you read? — I read fantasy and detective stories.",
          "— What's your favourite song? — It's a pop song.",
        ]),
        quiz(
          [
            q("Выбери правильный вопрос о любимых фильмах.", ["What kind of films do you like?", "What kind of films you like?", "What kind of films are you like?", "What kind films do you like?"], 0, "What kind of films do you like? — Какие фильмы тебе нравятся?"),
            q("— What kind of music do you listen to? — ___", ["I listen to jazz and classical music.", "I listening to jazz and classical music.", "I listen jazz and classical music.", "I am listen to jazz and classical music."], 0, "listen to + музыка; ответ в Present Simple: I listen to…"),
            q("Как спросить о любимом актёре?", ["Who is your favourite actor?", "Who your favourite actor is?", "What is your favourite actor?", "Whose is your favourite actor?"], 0, "Who — о человеке; Who is your favourite actor?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы о вкусах",
          "write",
          "~3 мин",
          "Составь 4 вопроса: о фильмах, музыке, книге и любимом актёре или актрисе.",
          { answer: "1. What kind of films do you like?\n2. What kind of music do you listen to?\n3. What's your favourite book?\n4. Who is your favourite actor / actress?" },
        ),
        task(
          "check-1",
          "Соедини вопрос и ответ",
          "check",
          "~2 мин",
          "Соедини вопрос с подходящим ответом:\n1. What kind of films do you like?     a) I listen to rock.\n2. What kind of music do you listen to?  b) My favourite actress is Emma Watson.\n3. Who is your favourite actress?      c) I like comedies and cartoons.\n4. What's your favourite book?       d) It's Harry Potter.",
          { answer: "1 — c\n2 — a\n3 — b\n4 — d" },
        ),
        task(
          "speak-1",
          "Проведи мини-опрос",
          "speak",
          "~2 мин",
          "Задай вслух 4 вопроса о вкусах и сам(а) ответь на них. Проговори вопросы из таблицы и свои ответы.",
          { audio: ["What kind of films do you like? — I like comedies and fantasy.", "What kind of music do you listen to? — I listen to pop and rock.", "Who is your favourite actor? — My favourite actor is Tom Holland."] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-08",
      title: "Рассказываю о любимом фильме, книге или песне",
      summary: "Составляем рассказ из 5–6 предложений: название и жанр, о чём, главный герой, почему нравится и кому рекомендуем.",
      blocks: [
        p(
          "Рассказ о любимом фильме, книге или песне — это 5–6 предложений по плану. Сначала назови произведение и жанр, потом скажи, о чём оно, опиши главного героя, объясни, почему тебе нравится, и дай рекомендацию.",
        ),
        list(
          [
            "1) Название и жанр: My favourite film is… It's a comedy / a fantasy story.",
            "2) О чём: It's about…",
            "3) Главный герой: The main character is…",
            "4) Место действия и сюжет: The story takes place in… The plot is…",
            "5) Почему нравится: I like it because it is exciting / funny / touching.",
            "6) Рекомендация: I recommend it to everyone.",
          ],
          true,
        ),
        table(
          ["Фраза", "Пример"],
          [
            { cells: ["My favourite book is…", "My favourite book is Harry Potter."], audio: ["My favourite book is Harry Potter."] },
            { cells: ["It's a fantasy story about…", "It's a fantasy story about a young wizard."], audio: ["It's a fantasy story about a young wizard."] },
            { cells: ["The main character is…", "The main character is a brave boy."], audio: ["The main character is a brave boy."] },
            { cells: ["I like it because…", "I like it because it is exciting."], audio: ["I like it because it is exciting."] },
            { cells: ["I recommend it to everyone.", "I recommend it to everyone."], audio: ["I recommend it to everyone."] },
          ],
        ),
        note(
          "Следи за артиклями: It's a fantasy story (не It's fantasy story), a comedy, a cartoon. Перед favourite артикль не нужен: My favourite book is… В конце рассказа обязательно объясни причину with because и добавь фразу I recommend it to everyone.",
        ),
        quiz(
          [
            q("Выбери правильное начало рассказа о любимом фильме.", ["My favourite film is a cartoon about a robot.", "My favourite film is cartoon about a robot.", "My favourite film it is a cartoon about a robot.", "My favourite film are a cartoon about a robot."], 0, "My favourite film is a cartoon about… — без артикля перед favourite."),
            q("Какое предложение правильно описывает жанр?", ["It's a fantasy story about a young wizard.", "It's fantasy story about a young wizard.", "It's a fantasy story about young wizard.", "It is fantasy story about a young wizard."], 0, "It's a fantasy story about a young wizard — нужны оба артикля a."),
            q("Чем лучше закончить рассказ о любимой книге?", ["I recommend it to everyone.", "I recommend it everyone.", "I recommend to everyone it.", "I recommend for everyone it."], 0, "recommend something to someone: I recommend it to everyone."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о любимом фильме, книге или песне",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока. Проверь: есть ли жанр с артиклем, фраза It's about…, the main character и I recommend…",
          { answer: "Образец: My favourite book is Harry Potter. It's a fantasy story about a young wizard. The main character is a brave boy. The story takes place in a magic school. I like it because it is exciting and funny. I recommend it to everyone." },
        ),
        task(
          "listen-1",
          "Послушай рассказ и ответь на вопросы",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай рассказ Тома. Ответь на вопросы: 1) Какой у Тома любимый фильм? 2) Какой это жанр? 3) О чём он? 4) Почему Тому нравится этот фильм? 5) Что Том советует?",
          { audio: ["My favourite film is 'The Lion King'. It's a cartoon about a little lion. The main character is brave and kind. I like it because it is touching and funny. I recommend it to everyone."], answer: "1. 'The Lion King'.\n2. A cartoon.\n3. About a little lion.\n4. Because it is touching and funny.\n5. He recommends it to everyone." },
        ),
        task(
          "speak-1",
          "Расскажи о любимом фильме вслух",
          "speak",
          "~2 мин",
          "Проговори свой рассказ из задания write-1 вслух 2 раза. Ориентируйся на образец.",
          { audio: ["My favourite film is a cartoon about a robot.", "It's a fantasy story about a young wizard.", "The main character is a brave girl.", "I like it because it is exciting.", "I recommend it to everyone."] },
        ),
      ],
    },
    {
      itemId: "a2-entertainment-09",
      title: "Пишу короткую рецензию на фильм или книгу",
      summary: "Пишем рецензию из 5–6 предложений: что посмотрели, жанр, о чём, герой и сюжет, мнение и рекомендация.",
      blocks: [
        p(
          "Короткая рецензия — это не просто «мне понравилось», а рассказ с мнением и аргументом. В ней есть шесть частей: что и когда ты посмотрел или прочитал, жанр, о чём произведение, герой и сюжет, твоё мнение и рекомендация.",
        ),
        list(
          [
            "1) Что и когда: Last week I watched / read…",
            "2) Жанр: It's a comedy / a thriller / a fantasy story.",
            "3) О чём: It's about…",
            "4) Герой и сюжет: The main character is… The plot is…",
            "5) Мнение: I think it is… because…",
            "6) Рекомендация: I recommend it to everyone / to all my friends.",
          ],
          true,
        ),
        note(
          "В рецензии два времени: факт просмотра — Past Simple (Last week I watched…, I read…), а описание сюжета и мнение — Present Simple (The main character is…, It's about…, I think it is…). Связки and, but, because помогают сделать текст плавным.",
        ),
        table(
          ["Часть рецензии", "Образец"],
          [
            { cells: ["Начало", "Last week I watched a great cartoon."], audio: ["Last week I watched a great cartoon."] },
            { cells: ["Жанр и тема", "It's about a robot who finds a friend."], audio: ["It's about a robot who finds a friend."] },
            { cells: ["Сюжет и мнение", "The plot is exciting and touching. I think it is a wonderful film."], audio: ["The plot is exciting and touching.", "I think it is a wonderful film."] },
            { cells: ["Рекомендация", "I recommend it to everyone."], audio: ["I recommend it to everyone."] },
          ],
        ),
        quiz(
          [
            q("Выбери правильное первое предложение рецензии.", ["Last week I watched a great cartoon.", "Last week I watch a great cartoon.", "Last week I watching a great cartoon.", "Last week I am watched a great cartoon."], 0, "Last week → Past Simple: watched."),
            q("Какое предложение правильно выражает мнение в рецензии?", ["I think it is a wonderful film.", "I think it a wonderful film.", "I think is a wonderful film.", "I think it wonderful film is."], 0, "I think + it is + a wonderful film."),
            q("Как правильно порекомендовать фильм друзьям?", ["I recommend it to all my friends.", "I recommend it all my friends.", "I recommend to all my friends it.", "I recommend for all my friends it."], 0, "recommend something to someone: I recommend it to all my friends."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рецензию на фильм или книгу",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений по плану из урока. Используй Past Simple в первом предложении, Present Simple в описании и фразу I recommend… в конце.",
          { answer: "Образец: Last week I watched a great cartoon. It's about a robot who finds a friend. The main character is a funny robot. The plot is exciting and touching. I think it is a wonderful film. I recommend it to everyone." },
        ),
        task(
          "check-1",
          "Найди три ошибки в рецензии",
          "check",
          "~3 мин",
          "В рецензии три ошибки. Найди и исправь их:\nLast week I watch a great comedy. It's about a big family. The main character are a funny grandma. The plot is touching and funny. I think it is a great film. I recommend it for everyone.",
          { answer: "1. Last week I watched a great comedy.\n2. The main character is a funny grandma.\n3. I recommend it to everyone." },
        ),
        task(
          "repeat-1",
          "Повтори через 2 и 5 дней",
          "repeat",
          "~2 мин за подход",
          "Через 2 дня перечитай свою рецензию вслух и проверь времена. Через 5 дней напиши короткую рецензию на другой фильм или книгу по памяти, без плана перед глазами.",
          { repeat: "2 подхода: через 2 и 5 дней." },
        ),
      ],
    },
  ],
};
