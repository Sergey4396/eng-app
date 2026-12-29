// Урок B1.2 · Тема «Рецензии и обсуждение книг и фильмов» (books-films-music).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const BOOKS_FILMS_MUSIC_LESSON: CourseLesson = {
  slug: "books-films-music",
  title: "Рецензии и обсуждение книг и фильмов",
  subtitle:
    "Учимся говорить о книгах, фильмах и музыке: называем жанры, пересказываем сюжет, выражаем мнение и даём рекомендации, описываем и сравниваем произведения, обсуждаем их и пишем рецензию.",
  sections: [
    {
      itemId: "b1b-books-films-music-01",
      title: "Жанры книг, фильмов и музыки",
      summary: "Учимся называть жанры книг, фильмов и музыки и говорить о своих вкусах.",
      blocks: [
        p(
          "Жанр (genre) — это тип книги, фильма или музыки. Чтобы рассказать о своих вкусах, используем конструкции It's a… / It's about… и глаголы like, love, enjoy, can't stand. Названия жанров — исчисляемые существительные, поэтому с ними нужен артикль a / an: a thriller, a documentary, an animated film.",
        ),
        table(
          ["Жанр", "Перевод", "Пример"],
          [
            { cells: ["a detective story", "детектив", "Agatha Christie wrote many famous detective stories."], audio: ["a detective story", "Agatha Christie wrote many famous detective stories."] },
            { cells: ["science fiction", "научная фантастика", "Science fiction is full of robots and space travel."], audio: ["science fiction", "Science fiction is full of robots and space travel."] },
            { cells: ["fantasy", "фэнтези", "The Hobbit is a classic fantasy novel."], audio: ["fantasy", "The Hobbit is a classic fantasy novel."] },
            { cells: ["non-fiction", "документальная литература", "I read non-fiction about history and science."], audio: ["non-fiction", "I read non-fiction about history and science."] },
            { cells: ["a thriller", "триллер", "This thriller keeps you guessing until the last page."], audio: ["a thriller", "This thriller keeps you guessing until the last page."] },
            { cells: ["a romantic comedy", "романтическая комедия", "We watched a romantic comedy about two students."], audio: ["a romantic comedy", "We watched a romantic comedy about two students."] },
            { cells: ["a documentary", "документальный фильм", "The documentary is about life in the Arctic."], audio: ["a documentary", "The documentary is about life in the Arctic."] },
            { cells: ["an animated film", "мультфильм", "Children love animated films about talking animals."], audio: ["an animated film", "Children love animated films about talking animals."] },
            { cells: ["rap / jazz / classical music", "рэп / джаз / классическая музыка", "My brother listens to rap, and my mum prefers classical music."], audio: ["rap, jazz, classical music", "My brother listens to rap, and my mum prefers classical music."] },
          ],
        ),
        note(
          "Названия жанров: с артиклем a / an — a comedy, a thriller, a documentary, an animated film; без артикля, когда речь о жанре в целом: I love jazz. Science fiction is my favourite genre. Сказать «фильм в жанре…» можно через существительное перед словом film: a science fiction film, a detective story, a romantic comedy. Обрати внимание на произношение: genre /ˈʒɒnrə/ звучит примерно как «жанрэ» (первый звук — мягкое «ж»).",
        ),
        list([
          "Что это за фильм? — What kind of film is it? — It's a science fiction film.",
          "Я люблю… — I love… / I really like… / I'm into… (разговорное)",
          "Я не люблю… — I don't like… / I can't stand… / …is not really my thing.",
          "Мой любимый жанр — … — My favourite genre is…",
          "Пример: I love detective stories, but I can't stand horror films.",
        ]),
        quiz(
          [
            q("My sister loves films about the future, space travel and robots. She is into ___.", ["science fiction", "classical music", "a documentary", "a romantic comedy"], 0, "Фильмы о будущем, космосе и роботах — это science fiction (научная фантастика)."),
            q("Agatha Christie is famous for her ___ about Hercule Poirot.", ["detective stories", "cooking shows", "folk songs", "fashion magazines"], 0, "Агата Кристи писала детективные истории — detective stories."),
            q("— What kind of music do you listen to? — I love ___, especially songs with fast, spoken words and a strong rhythm.", ["rap", "a documentary", "a thriller", "an animated film"], 0, "Rap — это музыкальный жанр, в котором текст читают под ритм."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Определи жанр по описанию",
          "write",
          "~2 мин",
          "Назови жанр по описанию. Используй слова: a documentary · a romantic comedy · an animated film · rap · a detective story · classical music.\n1. A film that shows real people and real events. ___\n2. A funny film about two people who fall in love. ___\n3. A film for children with talking animals and magic. ___\n4. Fast music with spoken words and a strong rhythm. ___\n5. A book about a crime that a detective solves. ___\n6. Slow music played by an orchestra. ___",
          { answer: "1. a documentary\n2. a romantic comedy\n3. an animated film\n4. rap\n5. a detective story\n6. classical music" },
        ),
        task(
          "speak-1",
          "Твои любимые жанры",
          "speak",
          "~2 мин",
          "Расскажи вслух, какие книги, фильмы и музыку ты любишь и что не выносишь. Используй My favourite genre is…, I'm into…, I can't stand…, …is not really my thing.",
          { audio: ["My favourite genre is science fiction.", "I'm really into detective stories.", "I can't stand horror films.", "Classical music is not really my thing."] },
        ),
        task(
          "listen-1",
          "Определи жанр",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай короткие описания. Назови жанр каждого произведения: a thriller, a romantic comedy, a documentary, rap.",
          { audio: ["It is a film about a spy who has to stop a dangerous criminal. It is full of surprises.", "Two young people meet in a café, fall in love and get married in the end. It is very funny and sweet.", "It is about real animals in Africa and how they live in the wild.", "This music has a fast rhythm, and the singer speaks the words rather than sings them."], answer: "1. a thriller\n2. a romantic comedy\n3. a documentary\n4. rap" },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-02",
      title: "Как описать сюжет книги или фильма",
      summary: "Учимся пересказывать сюжет: It's about…, It is set in…, be based on…, главные герои и повороты сюжета.",
      blocks: [
        p(
          "Рассказывая о сюжете книги или фильма, мы используем Present Simple: It is set in the future. The main character has to save his family. Ведь сюжет не меняется во времени. Главные фразы для начала: It's about… / The story is about… / It tells the story of…",
        ),
        list([
          "The story begins when… — История начинается, когда…",
          "Then / After that / Suddenly… — Затем / После этого / Внезапно…",
          "The main character wants to… — Главный герой хочет…",
          "There is a problem: … — Есть проблема:…",
          "In the end, … — В конце концов…",
          "The villain is… / The hero is… — Злодей — … / Герой — …",
          "Полезные слова: a scene — сцена, an episode — серия, the ending — концовка, a sequel — продолжение.",
        ]),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["It's about…", "Это о…", "It's about a boy who finds a magic map."], audio: ["It's about a boy who finds a magic map."] },
            { cells: ["The story tells us about…", "История рассказывает о…", "The story tells us about a brave girl and her family."], audio: ["The story tells us about a brave girl and her family."] },
            { cells: ["It is set in…", "Действие происходит в…", "It is set in London in the nineteenth century."], audio: ["It is set in London in the nineteenth century."] },
            { cells: ["It is based on…", "Это основано на…", "The film is based on a true story."], audio: ["The film is based on a true story."] },
            { cells: ["The main character…", "Главный герой…", "The main character has to save his family."], audio: ["The main character has to save his family."] },
            { cells: ["There is a plot twist…", "Есть неожиданный поворот сюжета…", "There is a plot twist at the end of the film."], audio: ["There is a plot twist at the end of the film."] },
            { cells: ["In the end…", "В конце…", "In the end, the hero returns home."], audio: ["In the end, the hero returns home."] },
          ],
        ),
        note(
          "После be set in и be based on не забывай глагол be: The film is set in Paris. The book is based on a true story. Если речь о месте и времени действия книги, используй be set (или take place): The story is set in 1990. В пересказе сюжета не нужен will — только Present Simple: At the end, the hero finds his brother.",
        ),
        quiz(
          [
            q("The novel ___ in a small village in the 1950s.", ["is set", "sets", "is based", "is setting"], 0, "Говорим о месте и времени действия: be set in — «действие происходит в…»."),
            q("The film is based ___ a true story.", ["on", "in", "at", "of"], 0, "Устойчивое выражение: be based on something — быть основанным на чём-либо."),
            q("The story is about a boy ___ finds a magic map in his grandfather's house.", ["who", "which", "where", "whose"], 0, "О человеке (boy) используем who: a boy who finds…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящие слова",
          "write",
          "~3 мин",
          "Дополни предложения словами about, set, based, who, ending.\n1. The film is ___ on a famous novel.\n2. The story is ___ in the future.\n3. The book is ___ a young detective who solves a mystery.\n4. I didn't expect such a sad ___.\n5. It is about a girl ___ has a secret.",
          { answer: "1. based\n2. set\n3. about\n4. ending\n5. who" },
        ),
        task(
          "speak-1",
          "Перескажи сюжет любимого фильма",
          "speak",
          "~3 мин",
          "Перескажи вслух сюжет любимого фильма или книги в 4–5 предложениях. Не называй концовку! Используй It's about…, It is set in…, The main character…, There is a plot twist.",
          { audio: ["It's a science fiction film about a young pilot.", "It is set in the future, on another planet.", "The main character has to save his family.", "There is a plot twist that I didn't expect."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании сюжета",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The film is based in a true story.\n2. The story happens in Paris in 1900.\n3. It is about a girl which finds a magic map.\n4. In the end, the hero will save his family.",
          { answer: "1. The film is based on a true story.\n2. The story is set in Paris in 1900.\n3. It is about a girl who finds a magic map.\n4. In the end, the hero saves his family." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-03",
      title: "Мнение и рекомендации",
      summary: "Учимся выражать мнение, рекомендовать книги и фильмы и вежливо отказываться от рекомендации.",
      blocks: [
        p(
          "Чтобы порекомендовать книгу или фильм, используем несколько конструкций: I'd recommend this film to everyone. It's worth watching. You should definitely read it. Если после recommend стоит человек, нужен предлог to: I'd recommend this film to everyone. С глаголом используем V-ing: I'd recommend watching it.",
        ),
        table(
          ["Ситуация", "Фраза", "Пример"],
          [
            { cells: ["Рекомендуешь", "I'd recommend… / I highly recommend…", "I'd recommend this film to everyone."], audio: ["I'd recommend this film to everyone."] },
            { cells: ["Говоришь, что стоит", "It's worth + V-ing", "It's worth watching. / It's worth reading."], audio: ["It's worth watching.", "It's worth reading."] },
            { cells: ["Уверенный совет", "You should definitely…", "You should definitely read this book."], audio: ["You should definitely read this book."] },
            { cells: ["Не рекомендуешь", "I wouldn't recommend it.", "I wouldn't recommend the sequel — it's boring."], audio: ["I wouldn't recommend the sequel."] },
            { cells: ["Не твоё", "It's not really my thing.", "Thanks, but horror films are not really my thing."], audio: ["Horror films are not really my thing."] },
            { cells: ["Реакция на совет", "Thanks for the recommendation! I'll check it out.", "— Try «Dune»! — Thanks, I'll definitely check it out."], audio: ["Thanks for the recommendation! I'll check it out."] },
          ],
        ),
        note(
          "После recommend не ставим инфинитив с to: I recommend watching this film (не I recommend to watch). Если называем человека, нужен предлог to: I recommend this book to you (не I recommend you this book). После worth — всегда V-ing: It's worth reading (не worth to read). «It's not my thing» — разговорное «это не моё».",
        ),
        list([
          "In my opinion, … — По моему мнению, …",
          "To be honest, … — Честно говоря, …",
          "I thought it was… — Я подумал(а), что это было…",
          "I really enjoyed… — Мне очень понравилось…",
          "I didn't really like… — Мне не очень понравилось…",
          "I'd give it 4 stars out of 5. — Я бы поставил(а) 4 звезды из 5.",
        ]),
        quiz(
          [
            q("Have you read «The Alchemist»? It's really worth ___.", ["reading", "to read", "read", "to reading"], 0, "После worth всегда глагол с -ing: It's worth reading."),
            q("I'd recommend this podcast ___ everyone who is learning English.", ["to", "for", "with", "at"], 0, "recommend something to somebody — рекомендовать что-то кому-то."),
            q("— Let's watch a horror film tonight. — Oh no, thanks. Horror films ___.", ["are not really my thing", "are worth watching", "I'd recommend them", "are a must-see"], 0, "Фраза «It's not really my thing» вежливо говорит, что тебе это не нравится, без категоричного отказа."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Посоветуй другу",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений другу и порекомендуй ему книгу или фильм. Используй I'd recommend…, It's worth…, You should definitely… и объясни, почему.",
          { answer: "Образец: Have you heard of the film «Interstellar»? It's a brilliant science fiction film. I'd recommend it to everyone who likes space. It's worth watching because the soundtrack is amazing and the story is very moving. You should definitely see it!" },
        ),
        task(
          "speak-1",
          "Что тебе не нравится",
          "speak",
          "~2 мин",
          "Вежливо откажись от трёх рекомендаций: друг предлагает посмотреть фильм ужасов, почитать фантастику и послушать рэп. Используй It's not really my thing. / I'm not a big fan of… / I'd rather watch…",
          { audio: ["Thanks, but horror films are not really my thing.", "I'm not a big fan of science fiction.", "I'd rather watch a comedy tonight."] },
        ),
        task(
          "check-1",
          "Найди ошибки в рекомендациях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I recommend you this film.\n2. It's worth to read.\n3. I'd recommend to watch it.\n4. This book is really worth read.",
          { answer: "1. I recommend this film to you.\n2. It's worth reading.\n3. I'd recommend watching it.\n4. This book is really worth reading." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-04",
      title: "Прилагательные для описания и оценки",
      summary: "Расширяем словарь оценок: gripping, moving, catchy, predictable, dull, overrated и другие прилагательные для книг, фильмов и музыки.",
      blocks: [
        p(
          "Чтобы описать произведение, слов good и bad недостаточно. Используем прилагательные, которые говорят и об эмоциях (moving, fascinating), и о сюжете (gripping, predictable), и о музыке (catchy). С прилагательными работают конструкции: It was + прилагательное (It was gripping.) и I found it + прилагательное (I found the ending predictable.).",
        ),
        list([
          "I couldn't put it down. — Я не мог(ла) оторваться (от книги).",
          "The film was a bit slow at the beginning. — Фильм был немного медленным в начале.",
          "The acting was brilliant. / The special effects were amazing. — Игра актёров была блестящей. / Спецэффекты были потрясающими.",
          "The ending was too predictable. — Концовка была слишком предсказуемой.",
          "In my opinion, it's completely overrated. — По-моему, он совершенно переоценён.",
        ]),
        table(
          ["Прилагательное", "Перевод", "Пример"],
          [
            { cells: ["gripping", "захватывающий", "The story is so gripping that I read it in one night."], audio: ["gripping", "The story is so gripping that I read it in one night."] },
            { cells: ["moving / touching", "трогательный, волнующий", "The final scene is very moving."], audio: ["moving", "The final scene is very moving."] },
            { cells: ["catchy", "легко запоминающийся (о мелодии)", "It's a catchy tune — I can't stop singing it."], audio: ["catchy", "It's a catchy tune — I can't stop singing it."] },
            { cells: ["fascinating", "увлекательный, завораживающий", "The documentary about space is fascinating."], audio: ["fascinating", "The documentary about space is fascinating."] },
            { cells: ["hilarious", "очень смешной", "The comedy is hilarious — we laughed all the way home."], audio: ["hilarious", "The comedy is hilarious."] },
            { cells: ["dull", "скучный, унылый", "The first part of the book is a bit dull."], audio: ["dull", "The first part of the book is a bit dull."] },
            { cells: ["predictable", "предсказуемый", "The ending was predictable — I knew what would happen."], audio: ["predictable", "The ending was predictable."] },
            { cells: ["overrated", "переоценённый", "Everyone loves this film, but I think it's overrated."], audio: ["overrated", "I think it's overrated."] },
            { cells: ["underrated", "недооценённый", "This book is really underrated — more people should read it."], audio: ["underrated", "This book is really underrated."] },
          ],
        ),
        note(
          "Catchy говорим о мелодии, песне, рекламе: a catchy song (не catchy film). Moving и touching — о том, что вызывает сильные эмоции: a moving story. Overrated и underrated образованы от rate: over- «слишком» + rated «оценённый». Усилители: so + прилагательное + that (It was so gripping that I couldn't put it down), really, quite, a bit.",
        ),
        quiz(
          [
            q("After the film I couldn't stop singing the main song. The soundtrack is really ___.", ["catchy", "dull", "overrated", "predictable"], 0, "Catchy — легко запоминающийся, «прилипчивый» (о мелодии, песне)."),
            q("The film was so ___ that many people in the cinema cried.", ["moving", "catchy", "dull", "predictable"], 0, "Moving — трогательный, вызывающий сильные эмоции."),
            q("Everybody says this book is a masterpiece, but I think it's boring. In my opinion, it is ___.", ["overrated", "underrated", "gripping", "fascinating"], 0, "Overrated — переоценённый, «не такой хороший, как все говорят»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери прилагательное",
          "write",
          "~2 мин",
          "Замени слово good или bad на подходящее прилагательное из урока:\n1. I couldn't stop reading the book — it's so ___.\n2. The song has a very ___ melody.\n3. The film was so ___ that I fell asleep.\n4. The story made me cry — it was very ___.\n5. The ending was easy to guess. It was ___.",
          { answer: "1. gripping\n2. catchy\n3. dull\n4. moving / touching\n5. predictable" },
        ),
        task(
          "speak-1",
          "Опиши фильм прилагательными",
          "speak",
          "~2 мин",
          "Опиши вслух фильм или сериал, который ты недавно смотрел(а), используя 4–5 прилагательных из урока. Объясни, почему ты выбрал(а) именно их.",
          { audio: ["The film was really gripping.", "The soundtrack is very catchy.", "In my opinion, the ending was too predictable.", "I think this series is underrated."] },
        ),
        task(
          "listen-1",
          "Положительная или отрицательная оценка?",
          "listen",
          "~2 мин",
          "Послушай предложения и скажи, понравилось ли говорящему произведение и какое слово подсказало ответ.",
          { audio: ["The film was so dull that I fell asleep after twenty minutes.", "It's a really moving story, and the acting is brilliant.", "The ending was completely predictable.", "The song is so catchy that I can't stop humming it."], answer: "1. Отрицательная оценка (dull — скучный).\n2. Положительная (moving, brilliant).\n3. Отрицательная (predictable — предсказуемый).\n4. Положительная (catchy)." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-05",
      title: "Любимый автор, режиссёр или исполнитель",
      summary: "Учимся рассказывать о любимом авторе, режиссёре, актёре или исполнителе и использовать пассив: be directed by, be played by, be written by.",
      blocks: [
        p(
          "О создателях книги, фильма или песни удобно говорить в пассивном залоге: The film was directed by Christopher Nolan. The main role is played by… The song was written by… В английском такая конструкция звучит естественнее, чем активная с названием профессии режиссёра.",
        ),
        note(
          "Пассив: be (am / is / are / was / were) + третья форма: The film was directed by… The role was played by… The song was written by… Чтобы сказать «в главной роли», используем: The film stars Tom Hanks. / It stars Tom Hanks as… (star – starred – starred). Выражение a big fan of: I'm a big fan of Coldplay.",
        ),
        list([
          "He is famous for… — Он известен своими…",
          "Her novels have been translated into 30 languages. — Её романы переведены на 30 языков.",
          "He has won several awards. — Он получил несколько премий.",
          "She started acting at the age of ten. — Она начала играть в кино в десять лет.",
          "The film was directed by… / The story was written by… — Режиссёр фильма — … / Автор истории — …",
          "The main character is played by… — В главной роли — …",
        ]),
        table(
          ["Роль", "Пример", "Ключевая фраза"],
          [
            { cells: ["Автор книги", "My favourite author is Stephen King.", "My favourite author is…"], audio: ["My favourite author is Stephen King."] },
            { cells: ["Режиссёр", "The film was directed by Christopher Nolan.", "be directed by"], audio: ["The film was directed by Christopher Nolan."] },
            { cells: ["Актёр", "The main role is played by Tom Hanks.", "be played by"], audio: ["The main role is played by Tom Hanks."] },
            { cells: ["Певец или певица", "My favourite singer is Adele.", "My favourite singer is…"], audio: ["My favourite singer is Adele."] },
            { cells: ["Группа", "My favourite band is Coldplay.", "My favourite band is…"], audio: ["My favourite band is Coldplay."] },
            { cells: ["Композитор", "The soundtrack was composed by Hans Zimmer.", "be composed by"], audio: ["The soundtrack was composed by Hans Zimmer."] },
          ],
        ),
        quiz(
          [
            q("«Inception» ___ by Christopher Nolan in 2010.", ["was directed", "directed", "was directing", "is directing"], 0, "Пассив в Past Simple: was + directed (by Christopher Nolan)."),
            q("The main role ___ by a young unknown actress.", ["was played", "was playing", "played", "plays"], 0, "Роль «играют»: be played by somebody → was played by a young actress."),
            q("My favourite ___ is J. K. Rowling — I've read all her books about Harry Potter.", ["author", "director", "actor", "singer"], 0, "J. K. Rowling — автор книг, поэтому author (писательница)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь предложения о создателях",
          "write",
          "~3 мин",
          "Составь предложения в пассиве, используя слова в скобках:\n1. The film / direct / Steven Spielberg.\n2. The main role / play / Emma Watson.\n3. The song / write / John Lennon.\n4. The story / base on / a real event.\n5. My favourite singer / be / Adele.",
          { answer: "1. The film was directed by Steven Spielberg.\n2. The main role was played by Emma Watson.\n3. The song was written by John Lennon.\n4. The story was based on a real event.\n5. My favourite singer is Adele." },
        ),
        task(
          "speak-1",
          "Расскажи о любимом исполнителе или режиссёре",
          "speak",
          "~2 мин",
          "Расскажи вслух о любимом авторе, режиссёре или певце: кто это, чем известен, какие работы тебе нравятся. Используй be directed by / be written by / be famous for.",
          { audio: ["My favourite director is Christopher Nolan.", "His films are famous for their incredible stories.", "My favourite film was directed by him in 2010.", "I'm a big fan of his work."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассивных конструкциях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The film was direct by a famous director.\n2. The song was wrote by Adele.\n3. The main role played by a young actor.\n4. The book is base on a true story.",
          { answer: "1. The film was directed by a famous director.\n2. The song was written by Adele.\n3. The main role was played by a young actor.\n4. The book is based on a true story." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-06",
      title: "Книга и экранизация: сравниваем",
      summary: "Учимся сравнивать книгу и её экранизацию: сравнительная степень, as… as, unlike, whereas, however.",
      blocks: [
        p(
          "Сравнивая книгу и фильм, используем сравнительную степень: The book was much better than the film. The film wasn't as good as the book. Кроме того, пригодятся связки для контраста: unlike — «в отличие от», whereas — «тогда как», however — «однако».",
        ),
        list([
          "I usually prefer the book to the film. — Я обычно предпочитаю книгу фильму.",
          "The film follows the book quite closely. — Фильм довольно точно следует книге.",
          "The film is very different from the book. — Фильм сильно отличается от книги.",
          "Some important scenes were missing in the film. — В фильме не хватало некоторых важных сцен.",
          "The book has more details and a deeper story. — В книге больше деталей и более глубокий сюжет.",
          "They changed the ending completely. — Концовку полностью изменили.",
        ]),
        table(
          ["Конструкция", "Пример", "Комментарий"],
          [
            { cells: ["much / a lot + сравнительная степень", "The book was much better than the film.", "much усиливает сравнение"], audio: ["The book was much better than the film."] },
            { cells: ["(not) as + прилагательное + as", "The film wasn't as good as the book.", "as… as — «такой же…, как»"], audio: ["The film wasn't as good as the book."] },
            { cells: ["unlike + существительное", "Unlike the book, the film has a happy ending.", "«в отличие от»"], audio: ["Unlike the book, the film has a happy ending."] },
            { cells: ["whereas", "The book is quite slow, whereas the film is fast-paced.", "«тогда как» — сравнение противоположностей"], audio: ["The book is quite slow, whereas the film is fast-paced."] },
            { cells: ["However, …", "However, the special effects were amazing.", "«однако» — в начале предложения, с запятой"], audio: ["However, the special effects were amazing."] },
            { cells: ["Both… and…", "Both the book and the film are worth your time.", "«и то и другое»"], audio: ["Both the book and the film are worth your time."] },
          ],
        ),
        note(
          "good → better → the best; bad → worse → the worst: The film was worse than the book (не more bad). Перед сравнительной степенью не ставим very — только much / a lot / a bit: much better (не very better). После than — местоимение в объектной форме: than me / than I did.",
        ),
        quiz(
          [
            q("The book was ___ than the film — the film missed many important details.", ["much better", "more good", "better much", "as good"], 0, "Сравнительная степень от good — better, усилитель much ставится перед ней: much better than."),
            q("The film is disappointing, and the book is much better. The film isn't ___ the book at all.", ["as good as", "better than", "so good than", "as better as"], 0, "Конструкция равенства: not as + прилагательное + as → not as good as. Книга намного лучше, значит, фильм «не такой хороший, как» книга."),
            q("___ the book, the film has a happy ending. The writer of the novel chose a sad final scene.", ["Unlike", "Like", "Same", "As"], 0, "Unlike — «в отличие от»: Unlike the book, the film… (в книге концовка другая)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сравни книгу и фильм",
          "write",
          "~3 мин",
          "Дополни предложения словами better, worse, as, than, unlike, whereas:\n1. The film was much ___ than the book.\n2. The book isn't as exciting ___ the film.\n3. ___ the novel, the film has no narrator.\n4. The film is very funny, ___ the book is quite sad.\n5. The ending in the film is ___ than in the book — I cried!",
          { answer: "1. better / worse\n2. as\n3. Unlike\n4. whereas\n5. better / worse" },
        ),
        task(
          "speak-1",
          "Книга или фильм?",
          "speak",
          "~2 мин",
          "Сравни вслух книгу и её экранизацию, которые ты знаешь. Скажи, что тебе понравилось больше и почему. Используй much better than, not as… as, unlike, whereas.",
          { audio: ["I usually prefer the book to the film.", "The book was much better than the film.", "The film wasn't as good as the book.", "Unlike the book, the film has a happy ending."] },
        ),
        task(
          "check-1",
          "Найди ошибки в сравнениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The film was more bad than the book.\n2. The book is very better than the film.\n3. The film isn't as good than the book.\n4. Unlike to the book, the film is very short.",
          { answer: "1. The film was worse than the book.\n2. The book is much better than the film.\n3. The film isn't as good as the book.\n4. Unlike the book, the film is very short." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-07",
      title: "Обсуждаем фильм или книгу",
      summary: "Учимся вести обсуждение: спрашивать мнение (What did you think of…?), соглашаться (So did I.) и вежливо возражать.",
      blocks: [
        p(
          "После просмотра фильма или чтения книги хочется обсудить её с друзьями. Важно уметь спросить мнение, высказать своё, согласиться или вежливо возразить, а также объяснить, почему тебе что-то понравилось или нет.",
        ),
        table(
          ["Функция", "Фраза", "Пример"],
          [
            { cells: ["Спрашиваем мнение", "What did you think of…?", "What did you think of the ending?"], audio: ["What did you think of the ending?"] },
            { cells: ["Даём оценку", "I loved it! / It was amazing!", "I loved it! What about you?"], audio: ["I loved it! What about you?"] },
            { cells: ["Негативная оценка", "I didn't really like it.", "To be honest, I didn't really like the acting."], audio: ["I didn't really like the acting."] },
            { cells: ["Соглашаемся", "So did I. / So was I. / I agree with you.", "— I loved the soundtrack. — So did I!"], audio: ["I loved the soundtrack. — So did I!"] },
            { cells: ["Вежливо возражаем", "I'm afraid I don't agree. / I see your point, but…", "I see your point, but I thought the ending was predictable."], audio: ["I see your point, but I thought the ending was predictable."] },
            { cells: ["Возвращаем вопрос", "What about you? / How about you?", "— I thought it was great. What about you?"], audio: ["I thought it was great. What about you?"] },
          ],
        ),
        note(
          "Конструкция So + вспомогательный глагол + I: — I loved the film. — So did I! (did повторяет past simple). — I'm a big fan of the book. — So am I. (am повторяет be). Отрицательное согласие: — I didn't like the ending. — Neither did I. Не говори: I agree you → I agree with you.",
        ),
        list([
          "— What did you think of the main character? — I found him a bit selfish.",
          "— Why didn't you like the film? — The story was too slow for me.",
          "— Was it as good as the book? — Not really, but the acting was brilliant.",
          "— I'd definitely recommend it. — I'm not so sure about that.",
          "— I loved the soundtrack. — Me too! It's so catchy.",
        ]),
        quiz(
          [
            q("— I loved the soundtrack of the film. — ___ It was brilliant!", ["So did I.", "Neither did I.", "So do I.", "I didn't either."], 0, "Согласие с утверждением в Past Simple: So did I (did повторяет loved)."),
            q("— I didn't enjoy the new comedy. — Really? ___ I thought it was hilarious!", ["I'm afraid I don't agree.", "So did I.", "Neither did I.", "I agree with you."], 0, "Ты не согласен с отрицательным мнением — вежливо возражаем: I'm afraid I don't agree."),
            q("— ___ did you think of the new film? — I thought it was great!", ["What", "How", "Which", "Where"], 0, "Устойчивый вопрос о мнении: What did you think of…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь диалог-обсуждение",
          "write",
          "~4 мин",
          "Напиши диалог (6–8 реплик) о книге или фильме, которые вы с другом недавно прочитали или посмотрели. Спроси мнение, выскажи своё, согласись или вежливо возрази и объясни почему.",
          { answer: "Образец:\n— Have you seen the new «Dune»?\n— Yes, I watched it yesterday. What did you think of it?\n— I loved it! The acting was brilliant.\n— So did I. But I thought the ending was a bit predictable.\n— Really? I'm afraid I don't agree. I didn't expect it at all!\n— Well, maybe you're right. Would you recommend it to your friends?\n— Definitely! It's worth watching." },
        ),
        task(
          "speak-1",
          "Поговори о фильме",
          "speak",
          "~3 мин",
          "Разыграй вслух короткий разговор с воображаемым другом: спроси его мнение о фильме, согласись с одним и вежливо возрази в другом.",
          { audio: ["What did you think of the ending?", "I loved it! What about you?", "I see your point, but I thought it was a bit slow.", "So did I! The soundtrack was amazing."] },
        ),
        task(
          "listen-1",
          "Послушай реплики и ответь",
          "listen",
          "~2 мин",
          "Послушай реплики и скажи, соглашается говорящий или возражает.",
          { audio: ["I loved the soundtrack of this film. — So did I!", "I think the book was better than the film. — I'm afraid I don't agree.", "The acting was brilliant. — I agree with you.", "I didn't like the ending. — Neither did I."], answer: "1. Соглашается (So did I).\n2. Возражает (I'm afraid I don't agree).\n3. Соглашается (I agree with you).\n4. Соглашается с отрицанием (Neither did I)." },
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-08",
      title: "Пишем рецензию на книгу или фильм",
      summary: "Собираем рецензию из 6–7 предложений: название и жанр, сюжет без спойлеров, оценка и рекомендация.",
      blocks: [
        p(
          "Рецензия (a review) — это короткий текст, в котором мы рассказываем о книге или фильме и даём свою оценку. Хорошая рецензия на уровне B1 состоит из 6–7 предложений: название и автор или режиссёр, жанр, короткий сюжет без спойлеров, что понравилось и что нет, итоговое мнение и оценка.",
        ),
        table(
          ["Часть рецензии", "Полезные фразы", "Пример"],
          [
            { cells: ["Начало", "…is a gripping thriller written by…", "«The Girl on the Train» is a gripping thriller."], audio: ["«The Girl on the Train» is a gripping thriller."] },
            { cells: ["Сюжет", "The story is set in… / It tells the story of…", "It tells the story of a young detective."], audio: ["It tells the story of a young detective."] },
            { cells: ["Оценка", "What I liked most was… / The acting is…", "What I liked most was the soundtrack."], audio: ["What I liked most was the soundtrack."] },
            { cells: ["Контраст", "However, … / Although the story is simple, …", "However, the ending is a bit predictable."], audio: ["However, the ending is a bit predictable."] },
            { cells: ["Итог", "All in all, … / I would rate it…", "All in all, it's worth watching. I would rate it 4 out of 5."], audio: ["All in all, it's worth watching."] },
          ],
        ),
        note(
          "В рецензии не пересказывай всю концовку: пиши «The film ends with a surprising plot twist», а не «In the end, the hero dies». Связки however и although помогают показать и плюсы, и минусы: The film is long. However, it is never boring. Оценку можно дать в звёздах: I would rate it 4 out of 5.",
        ),
        list(
          [
            "1. Название, автор и жанр: «The Green Mile» is a powerful drama based on Stephen King's novel.",
            "2. Сюжет без спойлеров: It tells the story of a prison guard and a mysterious prisoner.",
            "3. Что понравилось + пример: The acting is brilliant, and the atmosphere is very realistic.",
            "4. Что не понравилось: However, the film is quite long and sometimes slow.",
            "5. Итог: All in all, it is a moving film that makes you think.",
            "6. Рекомендация и оценка: I'd recommend it to everyone who likes dramas. I would rate it 5 out of 5.",
          ],
          true,
        ),
        quiz(
          [
            q("Which sentence is the best opening for a review?", ["«The King's Speech» is a historical drama directed by Tom Hooper.", "I was late for school yesterday morning.", "In my opinion, I think that it is a good film.", "I like pizza with cheese and tomatoes."], 0, "Хорошее начало рецензии называет произведение, жанр и автора или режиссёра."),
            q("What I liked most ___ the soundtrack — the music was really catchy.", ["was", "were", "are", "have been"], 0, "Конструкция What I liked most + was… — подлежащее what требует глагола-связки в единственном числе: was."),
            q("Which phrase is the best way to finish a review with a final opinion?", ["All in all, it's a must-see.", "It is set in 19th-century London.", "For example, there is a big fight scene.", "The main character is a young girl."], 0, "All in all, it's a must-see — итоговая рекомендация; остальные фразы — части описания сюжета."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рецензию",
          "write",
          "~6 мин",
          "Напиши рецензию на книгу или фильм (6–7 предложений) по плану: название, автор или режиссёр, жанр → сюжет без спойлеров → что понравилось → что не понравилось → итог и рекомендация. Используй however и all in all.",
          { answer: "Образец: «The Green Mile» is a powerful drama based on Stephen King's novel. It tells the story of a guard in a prison and a mysterious prisoner with a special gift. The acting is brilliant, and the atmosphere of the prison is very realistic. What I liked most was the relationship between the two main characters. However, the film is quite long, and some scenes are slow. All in all, it is a moving film that makes you think about kindness. I would recommend it to everyone and rate it 5 out of 5." },
        ),
        task(
          "speak-1",
          "Прочитай рецензию вслух",
          "speak",
          "~2 мин",
          "Прочитай свою рецензию вслух, обращая внимание на паузы после however и all in all. Затем перескажи её по памяти в 4–5 предложениях.",
          { audio: ["«The Green Mile» is a powerful drama based on Stephen King's novel.", "The acting is brilliant, and the atmosphere is very realistic.", "However, the film is quite long.", "All in all, it is a moving film that makes you think."] },
        ),
        task(
          "teacher-1",
          "Проверь рецензию с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи рецензию преподавателю. Проверьте вместе: наличие всех частей, правильность Present Simple в пересказе сюжета, пассив be directed by / be based on, связки however / all in all и отсутствие спойлеров.",
        ),
      ],
    },
    {
      itemId: "b1b-books-films-music-09",
      title: "Рассказываю о любимой книге, фильме или песне",
      summary: "Собираем всё вместе: готовим рассказ из 5–6 предложений о любимом произведении и рекомендуем его слушателям.",
      blocks: [
        p(
          "Финальный монолог о любимой книге, фильме или песне — это небольшой рассказ по плану. Важно не только назвать произведение, но и объяснить, чем оно тебе нравится и кому ты его порекомендуешь.",
        ),
        table(
          ["Фраза", "Пример", "Комментарий"],
          [
            { cells: ["My favourite film is…", "My favourite film is «Interstellar».", "название в кавычках «…»"], audio: ["My favourite film is «Interstellar»."] },
            { cells: ["It is a … directed by…", "It is a science fiction film directed by Christopher Nolan.", "жанр + режиссёр"], audio: ["It is a science fiction film directed by Christopher Nolan."] },
            { cells: ["It is about…", "It is about a father who travels into space.", "о чём произведение"], audio: ["It is about a father who travels into space."] },
            { cells: ["I like it because…", "I like it because the story is gripping.", "объясняем причину"], audio: ["I like it because the story is gripping."] },
            { cells: ["The main character is played by…", "The main character is played by Matthew McConaughey.", "актёр"], audio: ["The main character is played by Matthew McConaughey."] },
            { cells: ["I'd recommend it to…", "I'd recommend it to everyone who likes science fiction.", "рекомендация"], audio: ["I'd recommend it to everyone who likes science fiction."] },
          ],
        ),
        note(
          "Частые ошибки в коротком рассказе: I like because… → I like it because… (после like нужен объект it); In my opinion, … (не To my opinion); It is a film which directed by… → It is a film directed by…; The film is about a man who save… → who saves… (глагол с -s).",
        ),
        list(
          [
            "1. Что это: My favourite film is «Interstellar». / My favourite song is «Imagine».",
            "2. Жанр и автор: It is a science fiction film directed by Christopher Nolan.",
            "3. О чём или о ком: It is about a pilot who travels into space to save his family.",
            "4. Почему нравится: I like it because the story is gripping and the soundtrack is catchy.",
            "5. Любимый момент или герой: My favourite scene is… / The main character is played by…",
            "6. Кому рекомендую: I'd recommend it to everyone who likes science fiction.",
          ],
          true,
        ),
        quiz(
          [
            q("I like this film ___ the acting is brilliant and the music is catchy.", ["because", "why", "that", "so"], 0, "Причину вводит союз because: I like it because…"),
            q("My favourite song is «Imagine», which was written ___ John Lennon.", ["by", "of", "from", "with"], 0, "Автор произведения в пассиве: was written by John Lennon."),
            q("Which sentence is the best ending for a talk about your favourite film?", ["That's why I'd recommend it to everyone who likes science fiction.", "At the beginning, I want to say my name.", "First, I will read this text aloud.", "In the future, I will watch it next year."], 0, "That's why I'd recommend it to… — логичное завершение рассказа с рекомендацией."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Рассказ о любимом произведении",
          "write",
          "~5 мин",
          "Напиши рассказ о любимой книге, фильме или песне (5–6 предложений) по плану из урока: что это → жанр → о чём → почему нравится → кому рекомендуешь.",
          { answer: "Образец: My favourite film is «Interstellar». It is a science fiction film directed by Christopher Nolan. It is about a pilot who travels into space to save his family. I like it because the story is gripping and the music is really moving. The main character is played by Matthew McConaughey. I'd recommend it to everyone who likes films about space and time." },
        ),
        task(
          "speak-1",
          "Расскажи о любимом произведении",
          "speak",
          "~3 мин",
          "Расскажи вслух свой рассказ о любимом произведении по памяти, не подглядывая в текст. Старайся использовать because, what's more и I'd recommend.",
          { audio: ["My favourite film is «Interstellar».", "It is a science fiction film directed by Christopher Nolan.", "I like it because the story is gripping.", "I'd recommend it to everyone who likes science fiction."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ о любимом произведении по памяти. Через 3 дня запиши его заново, добавив один новый факт (например, любимого героя или свою оценку).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
