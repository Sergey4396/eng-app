// Урок B2.2 · Тема «Живопись, скульптура и дизайн» (visual-arts).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const VISUAL_ARTS_LESSON: CourseLesson = {
  slug: "visual-arts",
  title: "Живопись, скульптура и дизайн",
  subtitle:
    "Описываем произведения искусства, обсуждаем стили, техники и дизайн, выражаем впечатления и представляем собственный творческий проект.",
  sections: [
    {
      itemId: "b2b-visual-arts-01",
      title: "Жанры и виды изобразительного искусства",
      summary:
        "Учимся называть жанры живописи, виды искусства и отличать их друг от друга в речи.",
      blocks: [
        p(
          "Изобразительное искусство (fine art) делится на живопись (painting), скульптуру (sculpture), графику (graphics) и декоративно-прикладное искусство (applied art). Внутри живописи есть жанры: портрет (a portrait), автопортрет (a self-portrait), натюрморт (a still life), пейзаж (a landscape) и его разновидность морской пейзаж (a seascape). Отдельно говорят об уличном искусстве (street art) и граффити (graffiti), а также о работах, созданных прямо на стене здания, — муралах (mural).",
        ),
        table(
          ["Жанр или вид", "Что изображает", "Пример"],
          [
            { cells: ["a portrait", "конкретного человека", "The portrait shows an old fisherman with a pipe."], audio: ["The portrait shows an old fisherman with a pipe."] },
            { cells: ["a self-portrait", "самого художника", "Rembrandt painted more than forty self-portraits."], audio: ["Rembrandt painted more than forty self-portraits."] },
            { cells: ["a still life", "неодушевлённые предметы: фрукты, цветы, посуду", "The still life on the wall shows a bowl of fruit and a glass of wine."] },
            { cells: ["a landscape", "природу и вид местности", "The landscape shows a quiet river at sunset."] },
            { cells: ["a seascape", "море и побережье", "Aivazovsky is famous for his dramatic seascapes."] },
            { cells: ["sculpture", "объёмные произведения из камня, металла, дерева", "The sculpture standing in the square was created by a local artist."], audio: ["The sculpture standing in the square was created by a local artist."] },
            { cells: ["street art / graffiti", "изображения на стенах и в общественных местах", "Street art has turned the old factory wall into an open-air gallery."] },
          ],
        ),
        note(
          "Не путай painting (живопись, картина) и drawing (рисунок). Still life в значении жанра — неисчисляемое сочетание, но отдельная работа — a still life, множественное число still lifes. Seascape образовано по модели landscape и обозначает именно морской пейзаж, а cityscape — городской.",
        ),
        list([
          "painting — живопись; картина: I prefer modern painting to classical sculpture.",
          "a landscape / a seascape / a cityscape — пейзаж, морской и городской пейзаж.",
          "a portrait of my grandmother — портрет моей бабушки (предлог of).",
          "sculpture — скульптура как вид искусства (неисчисляемое): an exhibition of marble sculpture.",
          "fine art — изобразительное искусство; applied art — прикладное искусство: pottery, furniture, jewellery.",
          "to depict / to portray somebody — изображать кого-либо: The painting depicts a busy market.",
        ]),
        quiz(
          [
            q("На выставке представлена картина с фруктами, кувшином и скатертью. Какой это жанр?", ["a self-portrait", "a still life", "a seascape", "a cityscape"], 1, "Натюрморт изображает неодушевлённые предметы — a still life."),
            q("Художник написал сам себя в мастерской. Как назвать такую работу?", ["a portrait of a stranger", "a landscape", "a self-portrait", "a mural"], 2, "Изображение самого художника — a self-portrait (автопортрет)."),
            q("Какое слово лучше всего заполнит пропуск: «Pottery and jewellery belong to ___ art»?", ["applied", "abstract", "contemporary", "fine"], 0, "Прикладное искусство, предметы которого полезны в быту, — applied art."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Распредели произведения по жанрам",
          "write",
          "~3 мин",
          "Соотнеси описание с жанром (a portrait, a self-portrait, a still life, a landscape, a seascape, a sculpture):\n1. На картине изображено бурное море и скалы. —\n2. В музее стоит мраморная фигура человека. —\n3. Художник изобразил себя перед мольбертом. —\n4. На полотне — поле, река и деревня вдали. —\n5. На столе лежат яблоки, книга и перо. —",
          { answer: "1. a seascape\n2. a sculpture\n3. a self-portrait\n4. a landscape\n5. a still life" },
        ),
        task(
          "speak-1",
          "Назови жанр по описанию",
          "speak",
          "~2 мин",
          "Послушай описания и назови жанр каждой работы вслух. Затем скажи, какой жанр тебе нравится больше и почему.",
          { audio: ["This work shows a young woman in a blue dress against a dark background.", "The artist painted himself at the age of twenty-five.", "The picture shows roses in a glass vase on a wooden table.", "This bronze figure of a running boy stands in the park."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в названиях жанров",
          "check",
          "~2 мин",
          "В каждом предложении есть одна ошибка. Найди и исправь её:\n1. In the museum we saw a beautiful still life, a portrait and two marble sculptors.\n2. The gallery bought a self-portrait of a famous actor for a million pounds.\n3. In the foreground of the still life we can see a stormy sea.\n4. The artist painted three still life: apples, pears and a blue vase.\n5. We studied a seascape of Aivazovsky at the art lesson.",
          { answer: "1. sculptors → sculptures\n2. a self-portrait of → a portrait of (автопортрет — портрет самого художника)\n3. still life → seascape (описание моря)\n4. still life → still lifes\n5. a seascape of → a seascape by (авторство: by Aivazovsky)" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-02",
      title: "Описание картины: композиция, цвет и настроение",
      summary:
        "Учимся описывать, как построена картина: передний и задний план, композиция, цветовая гамма и настроение.",
      blocks: [
        p(
          "Описывая картину, двигайся от общего к частному: жанр → композиция (composition) → цветовая гамма (colour scheme) → настроение (mood). Полезные выражения: in the foreground / in the background (на переднем / заднем плане), in the centre (в центре), the eye is drawn to… (взгляд притягивает…), warm / cool colours (тёплые / холодные цвета), perspective (перспектива), balanced (уравновешенная), muted tones (приглушённые тона).",
        ),
        table(
          ["Элемент описания", "Полезные выражения", "Пример"],
          [
            { cells: ["Композиция", "balanced, well-organised, in the centre, on the left / right", "The composition is balanced: the main figure stands in the centre."], audio: ["The composition is balanced: the main figure stands in the centre."] },
            { cells: ["Передний и задний план", "in the foreground / in the background", "In the foreground we can see a table with fruit; in the background there is a window."] },
            { cells: ["Цвет", "warm / cool colours, a palette of blue and grey, muted tones", "The artist uses a cool colour scheme of grey, blue and white."], audio: ["The artist uses a cool colour scheme of grey, blue and white."] },
            { cells: ["Свет и тень", "light and shadow, bright, dim, soft light", "The soft light on her face makes the portrait look peaceful."] },
            { cells: ["Перспектива", "depth, perspective, to give the illusion of depth", "The road in the distance gives the painting a sense of depth."] },
            { cells: ["Настроение", "peaceful, gloomy, dramatic, romantic, mysterious", "The dark colours create a gloomy, mysterious mood."] },
          ],
        ),
        note(
          "Не говори «The picture is on the first plan» — по-английски только in the foreground, а «на заднем плане» — in the background. Прилагательные-определения ставятся перед существительным: a balanced composition, a cool colour scheme (не composition balanced).",
        ),
        list([
          "The painting is dominated by warm colours: red, orange and gold.",
          "The composition is simple, but the effect is striking.",
          "The artist uses perspective to create the illusion of depth.",
          "Dark clouds in the background create a feeling of danger.",
          "The eye is immediately drawn to the woman in the white dress.",
          "In the foreground, a little boy is playing with a wooden toy.",
        ]),
        quiz(
          [
            q("Описывая картину, ученик хочет сказать «На переднем плане — стол с фруктами». Выбери правильный вариант.", ["On the first plan there is a table with fruit.", "In the foreground there is a table with fruit.", "At the front side there is a table with fruit.", "In the background there is a table with fruit."], 1, "«На переднем плане» по-английски — in the foreground."),
            q("Картина написана серыми, синими и холодными белыми тонами. Как лучше закончить: «The artist chose a ___ colour scheme»?", ["warm", "cool", "loud", "softly"], 1, "Холодные цвета — cool colours, значит, cool colour scheme."),
            q("Какое предложение правильно описывает композицию картины?", ["The composition is balanced: the main figure stands in the centre.", "The composition balances: the main figure stands in the centre.", "The composition is balancing: the main figure stands in the centre.", "The composition has balance: the main figure stands in centre."], 0, "Нужно прилагательное balanced (уравновешенная) и предлог in the centre."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши картину по плану",
          "write",
          "~4 мин",
          "Выбери любую известную картину и опиши её по плану: жанр → передний и задний план → цветовая гамма → композиция → настроение. Достаточно 4–5 предложений.",
          { answer: "Образец (по «Звёздной ночи» Ван Гога): This is a landscape by Vincent van Gogh. In the foreground we can see a dark village and a tall cypress tree; in the background there are hills under a night sky. The colour scheme is dominated by deep blue and bright yellow. The composition is dynamic because of the swirling brushstrokes. The painting creates a mysterious, almost dreamlike mood." },
        ),
        task(
          "speak-1",
          "Опиши и угадай",
          "speak",
          "~2 мин",
          "Опиши вслух картину из задания write-1, не называя её. После паузы угадай название сам или попроси угадать партнёра. Используй in the foreground, colour scheme, mood, balanced.",
          { audio: ["The painting is dominated by deep blue and bright yellow.", "In the foreground there is a dark village and a tall tree.", "The composition is dynamic and full of movement.", "The mood of the painting is mysterious and peaceful."] },
        ),
        task(
          "check-1",
          "Найди ошибки в описании",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. In the background we can see a girl; the main figure is on the first plan.\n2. The picture has a very warm colour, orange and red.\n3. The composition of the painting is very balance.\n4. The artist used perspective to make the painting looked deep.\n5. On the centre of the canvas there is a small boat.",
          { answer: "1. on the first plan → in the foreground\n2. a very warm colour → warm colours (или a very warm colour scheme)\n3. is very balance → is very balanced\n4. to make the painting looked deep → to give the painting a sense of depth (или to make the painting look deep)\n5. On the centre → In the centre" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-03",
      title: "Материалы и техники: oil on canvas, watercolour, bronze",
      summary:
        "Говорим, чем и на чём создано произведение: масло, акварель, уголь, мрамор, бронза.",
      blocks: [
        p(
          "Материалы живописи — это краски (paints): oil paints, watercolours, gouache, acrylic; основа — canvas (холст), paper, wood. Графические материалы — charcoal (уголь), pastel, pencil. Скульптор работает с marble (мрамор), bronze (бронза), clay (глина), stone или wood. В музейной подписи технику пишут кратко: oil on canvas, watercolour on paper, bronze. Глаголы: to paint in oils, to sketch (делать набросок), to carve (высекать, вырезать), to sculpt (лепить, создавать скульптуру).",
        ),
        table(
          ["Техника / материал", "По-английски", "Пример"],
          [
            { cells: ["Масло, холст", "oil on canvas / oil painting", "The painting is oil on canvas and dates back to 1889."], audio: ["The painting is oil on canvas and dates back to 1889."] },
            { cells: ["Акварель", "in watercolour", "She painted the flowers in watercolour."] },
            { cells: ["Уголь, пастель", "in charcoal / in pastel", "The portrait was drawn in charcoal."] },
            { cells: ["Набросок", "a sketch / to sketch", "The artist made a quick sketch before he started painting."] },
            { cells: ["Мрамор, бронза, глина", "in marble / in bronze / in clay", "The statue was carved in marble by a famous sculptor."] },
            { cells: ["Резьба по дереву", "carving / to carve", "The wooden frame is decorated with delicate carving."] },
          ],
        ),
        note(
          "Предлог материала: in oils, in watercolour, in charcoal, in marble, in bronze; но on canvas, on paper. Canvas — «холст», easel — «мольберт», palette — «палитра». В британском варианте пишется watercolour, в американском — watercolor.",
        ),
        list([
          "The sculpture is made of bronze and stands on a marble base.",
          "Caravaggio painted many of his works in oils on canvas.",
          "He drew the portrait in charcoal and then painted it in watercolours.",
          "The potter shaped the bowl by hand from wet clay.",
          "Watercolour is difficult because you cannot correct a mistake easily.",
          "Bold brushstrokes are typical of Van Gogh's later style.",
        ]),
        quiz(
          [
            q("В музейной подписи нужно указать, что картина написана масляными красками на холсте. Выбери правильную подпись.", ["Oil in canvas", "Oil on canvas", "Oil at canvas", "Oil on the canvas"], 1, "Устойчивая формула: oil on canvas — без артикля."),
            q("Чем работает художник, если картина выполнена «in charcoal»?", ["акварелью", "углём", "маслом", "гуашью"], 1, "Charcoal — уголь для рисования."),
            q("Какое предложение о материале скульптуры верно?", ["The statue was carved in marble.", "The statue was carved on marble.", "The statue was carving in marble.", "The statue was carved with marble."], 0, "Материал скульптуры: carved in marble (или carved from / out of marble)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подпиши работы как в музее",
          "write",
          "~3 мин",
          "Переведи подписи в музейной манере (2–4 слова):\n1. картина маслом на холсте —\n2. портрет, нарисованный углём, —\n3. акварель на бумаге —\n4. скульптура из бронзы —\n5. статуя из мрамора —",
          { answer: "1. oil on canvas\n2. charcoal on paper (или portrait in charcoal)\n3. watercolour on paper\n4. bronze sculpture (или sculpture in bronze)\n5. marble statue (или statue in marble)" },
        ),
        task(
          "speak-1",
          "Расскажи о технике",
          "speak",
          "~2 мин",
          "Послушай фразы и скажи, какой материал или техника упомянуты. Затем расскажи о любом своём рисунке: чем и на чём ты его делал(а).",
          { audio: ["This portrait was drawn in charcoal on paper.", "The museum bought a sculpture in white marble.", "The artist painted the sea in watercolours.", "He made a quick sketch with a pencil before he started."], answer: "1. charcoal on paper\n2. marble\n3. watercolours\n4. pencil" },
        ),
        task(
          "check-1",
          "Исправь ошибки с предлогами",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка в предлоге:\n1. The painting is oil in canvas.\n2. The portrait was drawn by charcoal.\n3. The statue was carved on marble.\n4. You can see the sketch at the artist's notebook.\n5. The vase was made with clay.",
          { answer: "1. oil in canvas → oil on canvas\n2. by charcoal → in charcoal\n3. on marble → in marble (или from marble)\n4. at the artist's notebook → in the artist's notebook\n5. with clay → of clay (или from clay)" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-04",
      title: "Дизайн и эстетика: minimalist design, colour scheme, typography",
      summary:
        "Учимся описывать дизайн: простота, функция, эстетика, шрифт, макет и эргономика.",
      blocks: [
        p(
          "Дизайн — это соединение красоты и пользы. Эстетика (aesthetic / aesthetics) отвечает за то, как вещь выглядит, а функция (function) — за то, как она работает. В описании дизайна пригодятся: minimalist design (минималистичный дизайн), an elegant solution (изящное решение), functional (функциональный), ergonomics (эргономика), layout (макет, вёрстка), typography (типографика), colour scheme (цветовое решение), a striking design (выразительный дизайн), a sense of harmony (ощущение гармонии).",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["aesthetic", "эстетический; эстетика", "The new café has a warm, natural aesthetic."], audio: ["The new café has a warm, natural aesthetic."] },
            { cells: ["minimalist design", "минимум деталей, простые формы", "The phone is an example of minimalist design: one button and a glass screen."] },
            { cells: ["functional", "функциональный, практичный", "The kitchen is small but very functional."] },
            { cells: ["ergonomics", "эргономика — удобство и безопасность", "Good ergonomics means the chair supports your back correctly."] },
            { cells: ["layout", "расположение элементов, макет", "The layout of the poster is clear: a big title and one photograph."] },
            { cells: ["typography", "типографика, работа со шрифтом", "Good typography makes a magazine easy to read."], audio: ["Good typography makes a magazine easy to read."] },
          ],
        ),
        note(
          "Aesthetic — прилагательное «эстетический» и существительное «эстетика»: an aesthetic choice. Aesthetics (с -s) — эстетика как наука или представление о красоте. Minimalist — «минималистичный», а не «минимальный» (minimal — минимальный).",
        ),
        list([
          "The designer chose a calm colour scheme for the hospital waiting room.",
          "Good ergonomics reduces pain for people who work at a computer all day.",
          "Typography plays a key role in advertising: a bad font can ruin a great idea.",
          "The layout of the website is simple, so visitors find information quickly.",
          "Many modern interiors mix minimalist design with warm natural materials.",
          "The chair is not only beautiful but also highly functional.",
        ]),
        quiz(
          [
            q("Описывая новый смартфон, дизайнер говорит, что в нём только самое необходимое. Какая фраза подходит лучше?", ["minimalist design", "ornate decoration", "a gloomy mood", "a rich palette"], 0, "Минимум деталей и простые формы — minimalist design."),
            q("Что изучает ergonomics?", ["правила поведения в музее", "удобство и безопасность предметов для человека", "историю живописи", "жанры литературы"], 1, "Эргономика — наука об удобстве и безопасности предметов в работе и быту."),
            q("Выбери предложение без ошибки: «The poster's ___ makes the text easy to read».", ["typography", "sculpture", "perspective", "portrait"], 0, "О шрифте и вёрстке текста говорят typography."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши дизайн предмета",
          "write",
          "~4 мин",
          "Опиши дизайн любого предмета рядом с тобой (наушников, рюкзака, приложения). Используй 4–5 терминов: minimalist design, functional, ergonomics, colour scheme, layout, typography, aesthetic.",
          { answer: "Образец: My headphones have a simple, minimalist design. They are only black and white, so the colour scheme is very calm. The headband is soft, and the ergonomics are excellent: the headphones stay comfortable for hours. The layout of the buttons is clear, and even the typography on the box looks modern. For me, they are both functional and beautiful." },
        ),
        task(
          "speak-1",
          "Защити свой дизайн",
          "speak",
          "~2 мин",
          "Представь, что ты дизайнер и показываешь заказчику новый плакат. Объясни вслух, почему ты выбрал(а) такие шрифт, цвета и расположение. Используй colour scheme, typography, layout, eye-catching.",
          { audio: ["I chose a cool colour scheme because the poster is for a winter festival.", "The typography is bold and simple, so the title is visible from a distance.", "The layout puts the date and place at the bottom of the poster.", "The design is eye-catching but still minimalist."] },
        ),
        task(
          "check-1",
          "Соотнеси термин и определение",
          "check",
          "~2 мин",
          "Соедини термин с определением:\n1. aesthetics\n2. functional\n3. typography\n4. layout\n5. ergonomics\na) the art of choosing and arranging type / fonts\nb) the way something is arranged on a page or screen\nc) useful and practical\nd) the study of beauty and taste\ne) the study of how objects and furniture can be comfortable and safe",
          { answer: "1. d\n2. c\n3. a\n4. b\n5. e" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-05",
      title: "Впечатление и оценка: The painting made a strong impression on me",
      summary:
        "Учимся выражать своё впечатление и аргументировать оценку произведения искусства.",
      blocks: [
        p(
          "Оценивая работу, важно не ограничиваться словами beautiful или interesting. Используй сильные прилагательные: striking (выразительный), thought-provoking (заставляющий задуматься), moving (трогательный), powerful (сильный), delicate (тонкий, изящный), dull (скучный), overrated (переоценённый). Полезные конструкции: The painting made a strong impression on me; What I like about it is…; It reminds me of…; In my opinion, …; I was particularly impressed by…",
        ),
        table(
          ["Впечатление", "Фразы", "Пример"],
          [
            { cells: ["Сильное впечатление", "make a strong impression on somebody", "The portrait made a strong impression on me."], audio: ["The portrait made a strong impression on me."] },
            { cells: ["Эмоциональная реакция", "It moved me. / It touched me.", "The film about the painter really moved me."] },
            { cells: ["Положительная оценка", "striking, powerful, thought-provoking, beautifully executed", "The exhibition is thought-provoking rather than simply beautiful."], audio: ["The exhibition is thought-provoking rather than simply beautiful."] },
            { cells: ["Критика", "dull, repetitive, overrated, hard to understand", "I found the second room rather dull and repetitive."] },
            { cells: ["Аргумент", "What I like about it is… / The best thing about it is…", "What I like about the mural is its bright colours and simple shapes."] },
            { cells: ["Сравнение", "It reminds me of… / It is similar to…", "The landscape reminds me of the place where I grew up."] },
          ],
        ),
        note(
          "Impression — впечатление; to impress somebody — производить впечатление. Не говори «It made me a big impression»: правильно It made a strong / big impression on me или I was impressed by it. Слово interesting уместно, но звучит слабо; в B2 лучше объяснить почему: The exhibition is interesting because…",
        ),
        list([
          "The sculpture is thought-provoking: it makes visitors think about loneliness.",
          "I was impressed by the way the artist uses light and shadow.",
          "What I don't like about this installation is the noise.",
          "The painting is powerful, but I think it is a little overrated.",
          "The mural is visually striking and immediately catches your eye.",
          "It is a beautifully executed portrait of the artist's mother.",
        ]),
        quiz(
          [
            q("На выставке тебе очень понравилась картина и заставила задуматься. Выбери лучшую фразу для B2.", ["It is a normal picture.", "The painting is thought-provoking and made a strong impression on me.", "It made me a big impression.", "I was impressed by the painting very much."], 1, "Thought-provoking + made a strong impression on me — точная и естественная оценка. В «It made me a big impression» не хватает on me."),
            q("Что означает прилагательное «striking» в описании работы?", ["скучный и повторяющийся", "выразительный, бросающийся в глаза", "тёмный и мрачный", "дешёвый"], 1, "Striking — выразительный, эффектный, сразу привлекающий внимание."),
            q("Тебе не понравилась выставка: она показалась однообразной. Какая оценка звучит по-английски естественно?", ["I was boring at the exhibition.", "The exhibition was rather dull and repetitive.", "The exhibition made me a big impression.", "It was the most interesting thing I never saw."], 1, "Dull and repetitive — скучный и однообразный; остальные варианты содержат ошибки."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай оценку трём работам",
          "write",
          "~4 мин",
          "Напиши по 1–2 предложения о каждой работе, выразив своё впечатление и аргументировав его:\n1. огромная уличная фреска с изображением моря;\n2. минималистичный смартфон;\n3. старый семейный портрет в бабушкиной квартире.",
          { answer: "Образец:\n1. The huge sea mural is visually striking, and it makes the street look bright and cheerful.\n2. The phone has a minimalist design that I find elegant and practical.\n3. The old family portrait touches me because it reminds me of my grandparents." },
        ),
        task(
          "speak-1",
          "Согласен или нет?",
          "speak",
          "~2 мин",
          "Послушай мнения о произведении искусства и отреагируй вслух: согласись или не согласись и объясни почему. Используй I see your point, but…, I couldn't agree more, I'm afraid I don't agree.",
          { audio: ["I think abstract art is just a waste of paint.", "The best thing about this mural is that local people helped to paint it.", "Modern installations are often more interesting than old portraits.", "The portrait is quite dull — nothing happens in it."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в оценках",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The painting made me a strong impression.\n2. I was very impress by the sculpture.\n3. The installation is interested and unusual.\n4. What I like about this artist is that the paintings are very beauty.\n5. The mural is visual striking.",
          { answer: "1. made me a strong impression → made a strong impression on me\n2. impress → impressed\n3. interested → interesting\n4. beauty → beautiful\n5. visual → visually" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-06",
      title: "Относительные придаточные и причастные обороты в описании",
      summary:
        "Учимся соединять простые предложения в описании: which, who, that, where, whose и причастия -ing / -ed.",
      blocks: [
        p(
          "Чтобы описание не рассыпалось на короткие фразы, используй относительные придаточные (relative clauses) и причастные обороты (participle clauses). Например: The painting that hangs in the hall was painted in 1905 → The painting hanging in the hall was painted in 1905. Если действие активное (картина «висит» сама), берём -ing-форму; если пассивное (картину «написали»), — -ed-форму: a painting painted in 1905; a sculpture standing in the square.",
        ),
        table(
          ["Средство связи", "Функция", "Пример"],
          [
            { cells: ["who", "о человеке-подлежащем или дополнении", "The artist who painted this portrait was only twenty years old."] },
            { cells: ["which / that", "о предмете или понятии", "The canvas which hangs in the living room is a copy."] },
            { cells: ["whose", "принадлежность (чей)", "I met a collector whose gallery is in Vienna."] },
            { cells: ["where", "место", "The studio where he worked is now a museum."] },
            { cells: ["-ing participle (актив)", "the painting hanging in the hall", "The painting hanging above the fireplace was a present."], audio: ["The painting hanging above the fireplace was a present."] },
            { cells: ["-ed participle (пассив)", "the sculpture made of bronze", "The sculpture made of bronze stands in front of the station."], audio: ["The sculpture made of bronze stands in front of the station."] },
          ],
        ),
        note(
          "В определяющем придаточном с which / that — никакого it: The painting which I bought at the market is small (не …which I bought it…). Запятая нужна только в уточняющем придаточном: My favourite painting, which I saw in Paris, is a portrait by Renoir.",
        ),
        list([
          "The museum, which opened last year, has already attracted thousands of visitors.",
          "The artist whose work I admire most is Claude Monet.",
          "This is the gallery where the first exhibition took place.",
          "The photograph taken by my grandfather now hangs in my bedroom.",
          "The boy sitting on the left is the painter's younger brother.",
          "A painting stolen from the gallery in 1990 has finally been found.",
        ]),
        quiz(
          [
            q("Соедини два предложения: «The picture hangs in the hall. It was painted in 1905.» Выбери правильный вариант.", ["The picture hangs in the hall was painted in 1905.", "The picture which hangs in the hall was painted in 1905.", "The picture which it hangs in the hall was painted in 1905.", "The picture hanging in the hall painted in 1905 without a verb."], 1, "Определительное придаточное: which hangs in the hall; лишнее it не нужно."),
            q("Выбери правильное причастие: «The sculpture ___ in marble stands in the main square».", ["carving", "carved", "carve", "to carve"], 1, "Скульптуру высекли — пассивное значение, нужна форма V3: carved in marble."),
            q("Какое предложение правильно продолжает: «I have a friend…»?", ["…whose collection of modern art is amazing.", "…who his collection of modern art is amazing.", "…which collection of modern art is amazing.", "…what collection of modern art is amazing."], 0, "Принадлежность выражается через whose: a friend whose collection…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения",
          "write",
          "~3 мин",
          "Соедини пары в одно предложение с помощью who, which, whose, where или причастия:\n1. The gallery is in an old factory. It was built in 1900.\n2. I know a sculptor. Her statues are made of glass.\n3. The artist painted a young girl. She is sitting by the window.\n4. This is the studio. Monet painted his water lilies there.\n5. A painting was stolen from the museum last year. It has been found.",
          { answer: "1. The gallery is in an old factory built in 1900.\n2. I know a sculptor whose statues are made of glass.\n3. The artist painted a young girl sitting by the window.\n4. This is the studio where Monet painted his water lilies.\n5. The painting stolen from the museum last year has been found." },
        ),
        task(
          "speak-1",
          "Опиши место или вещь",
          "speak",
          "~2 мин",
          "Опиши вслух любимую картину или скульптуру, обязательно используя одно придаточное с which / who / where и один причастный оборот.",
          { audio: ["The painting hanging in my parents' living room shows a quiet autumn park.", "The portrait which my sister drew last year is on the wall.", "The museum where I first saw this painting was small and dark.", "The sculpture made of stone stands in the garden."] },
        ),
        task(
          "check-1",
          "Найди лишнее слово",
          "check",
          "~2 мин",
          "В каждом предложении есть лишнее слово. Убери его и при необходимости замени союз:\n1. The painting which it hangs above the sofa is a landscape.\n2. The artist who he painted my portrait was very young.\n3. The gallery where we visited it yesterday was almost empty.\n4. That is the girl whose her self-portrait won the prize.\n5. The statue which was carved it from marble is 300 years old.",
          { answer: "1. it\n2. he\n3. it\n4. her\n5. it" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-07",
      title: "Современное искусство и стрит-арт",
      summary:
        "Учимся обсуждать современное искусство, граффити и стрит-арт, приводя аргументы за и против.",
      blocks: [
        p(
          "Современное искусство (contemporary art) — это не только картины и скульптуры, но и инсталляции (installations), перформансы (performances), видео и цифровые проекты. Стрит-арт (street art) и граффити (graffiti) делят общество: кто-то считает их искусством, кто-то — вандализмом. В дискуссии используй: Some people consider… to be…, while others see it as…; On the one hand…, on the other hand…; to brighten up a neighbourhood (оживить район), to express an idea, public space.",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["contemporary art", "искусство, создаваемое сегодня", "Contemporary art often mixes painting, video and technology."] },
            { cells: ["street art", "уличное искусство, часто согласованное с властями", "Street art has turned the district into an open-air gallery."] },
            { cells: ["graffiti", "надписи и рисунки на стенах, часто нелегальные", "Some people see graffiti as art, while others regard it as vandalism."], audio: ["Some people see graffiti as art, while others regard it as vandalism."] },
            { cells: ["a mural", "большая роспись на стене", "A giant mural of local birds covers the whole wall."] },
            { cells: ["an installation", "инсталляция — пространственная композиция", "The installation fills the whole room with mirrors and light."] },
            { cells: ["a curator", "куратор выставки", "The curator selected works by young artists for the show."] },
          ],
        ),
        note(
          "Graffiti — неисчисляемое: graffiti is (не graffiti are). Installation как вид искусства — «инсталляция», но to install — «устанавливать» (оборудование, программу). Contemporary (современный) не путай с modern (относящийся к стилю XX века).",
        ),
        list([
          "On the one hand, graffiti can make a grey neighbourhood look bright and alive.",
          "On the other hand, many citizens think that painting on walls without permission is vandalism.",
          "Some cities invite street artists to decorate empty walls.",
          "Contemporary art sometimes shocks the public, and that may be the artist's aim.",
          "The curator believes that contemporary art should ask questions, not give answers.",
          "To understand this installation, you need to walk around it and listen.",
        ]),
        quiz(
          [
            q("В дискуссии о граффити ученик хочет сказать: «Одни считают граффити искусством, другие — вандализмом». Выбери правильное предложение.", ["Some people consider graffiti to be art, while others regard it as vandalism.", "Some people consider graffiti to be art, while others regard it like vandalism.", "Some people considers graffiti as art, while others regard it vandalism.", "Some people consider graffiti like art, while others see as vandalism."], 0, "Конструкции: consider something (to be) something; regard something as something."),
            q("Какое утверждение о contemporary art соответствует материалу урока?", ["It includes only oil paintings.", "It can include video, installations and digital projects.", "It was popular in the nineteenth century only.", "It never shocks the public."], 1, "Современное искусство включает видео, инсталляции и цифровые проекты."),
            q("Выбери грамматически верное предложение с graffiti.", ["Graffiti is often seen as a form of street art.", "Graffiti are often seen as a form of street art.", "Graffiti is often seen like a form of street art.", "Graffiti are often seeing as a form of street art."], 0, "Graffiti — неисчисляемое, глагол в единственном числе; see something as something."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Аргументы за и против",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений на тему «Стрит-арт и граффити: искусство или вандализм?». Используй On the one hand…, On the other hand…, consider, regard, contemporary art.",
          { answer: "Образец: On the one hand, street art can brighten up a grey neighbourhood and turn it into an open-air gallery. A large mural can give local people a sense of pride. On the other hand, graffiti that appears on private walls without permission is often regarded as vandalism. In my view, cities should invite street artists to decorate public spaces, while writing on historic buildings should be punished." },
        ),
        task(
          "speak-1",
          "Мини-дебаты",
          "speak",
          "~2 мин",
          "Разыграй вслух короткую дискуссию: один участник защищает современное искусство, другой сомневается в нём. По 3 реплики с каждой стороны.",
          { audio: ["I think contemporary art is often just a way to shock people.", "I see your point, but many installations make us think about serious problems.", "This room is full of rubbish — how can it be called art?", "Well, the curator says the artist wanted us to ask what we throw away every day."] },
        ),
        task(
          "check-1",
          "Соедини термин с описанием",
          "check",
          "~2 мин",
          "Соедини термин с описанием:\n1. contemporary art\n2. street art\n3. an installation\n4. a curator\n5. a mural\na) the person who chooses works for an exhibition\nb) a large painting on a wall\nc) art created today, including video and digital projects\nd) a three-dimensional artwork that fills a space\ne) artistic painting in public places, often on walls",
          { answer: "1. c\n2. e\n3. d\n4. a\n5. b" },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-08",
      title: "Пишу описание любимого произведения искусства",
      summary:
        "Собираем описание картины в связный текст из 7–8 предложений по плану.",
      blocks: [
        p(
          "Описание любимого произведения — это текст из 7–8 предложений, где есть вступление, основная часть и заключение. План: 1) назвать работу, автора и жанр; 2) описать, что изображено (передний и задний план); 3) рассказать о композиции и цвете; 4) упомянуть технику; 5) выразить впечатление и объяснить, почему эта работа тебе нравится.",
        ),
        list(
          [
            "Вступление: One of my favourite paintings is… by… / It is a portrait / landscape / still life.",
            "Что изображено: In the foreground…, in the background…, in the centre…",
            "Композиция и цвет: The composition is…, the colour scheme is dominated by…, the mood is…",
            "Техника и детали: It is oil on canvas / watercolour; the artist uses bold brushstrokes / soft light.",
            "Впечатление: It made a strong impression on me because… / I find it thought-provoking.",
            "Заключение: It reminds me of… / I would recommend seeing it in the original.",
          ],
          true,
        ),
        table(
          ["Связка", "Функция", "Пример"],
          [
            { cells: ["One of my favourite paintings is…", "вступление", "One of my favourite paintings is «Girl with a Pearl Earring» by Johannes Vermeer."], audio: ["One of my favourite paintings is Girl with a Pearl Earring by Johannes Vermeer."] },
            { cells: ["It shows… / The painting depicts…", "что изображено", "It shows a young girl turning to look at the viewer."] },
            { cells: ["The composition is…", "композиция", "The composition is simple: a dark background and a light face."] },
            { cells: ["The artist uses…", "техника и приёмы", "The artist uses soft light and smooth brushstrokes."] },
            { cells: ["What I especially like is…", "выделить деталь", "What I especially like is the shine of the pearl."] },
            { cells: ["It reminds me of…", "личная связь", "It reminds me of a trip to Amsterdam."] },
          ],
        ),
        note(
          "Проверь перед сдачей: 1) названия картин — с заглавных букв и в кавычках; 2) деталь и принадлежность — с предлогом with (a girl with a pearl earring); 3) для связности используй причастия и relative clauses (the girl who looks at us); 4) не начинай каждое предложение с The painting is… — чередуй It shows…, In the foreground…, What I like is…",
        ),
        quiz(
          [
            q("Какое предложение лучше всего начать описание картины?", ["It is painting.", "One of my favourite paintings is «The Ninth Wave» by Ivan Aivazovsky.", "I like the painting because it is nice and beautiful.", "This painting oil on canvas."], 1, "Хорошее вступление называет работу, автора и жанр: One of my favourite paintings is… by…"),
            q("В описании нужно сказать, что в центре картины изображена девушка в жемчужной серёжке. Выбери правильный вариант.", ["In the centre of the painting we can see a girl with a pearl earring.", "In the centre of the painting we can see a girl in a pearl earring.", "In the centre of the painting we can see a girl on a pearl earring.", "In the centre of the painting we can see a girl which has a pearl earring."], 0, "Деталь и принадлежность: a girl with a pearl earring."),
            q("Какое заключение лучше всего подходит для описания любимой картины?", ["In conclusion, it is painting.", "It made a strong impression on me, and I would love to see it in the original one day.", "I don't know what to write.", "The painting is very, very beautiful and nice."], 1, "Сильное заключение связывает впечатление и личное желание; остальные варианты слабые или с ошибками."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши описание любимой картины",
          "write",
          "~6 мин",
          "Напиши 7–8 предложений о любимом произведении искусства по плану из урока. Используй не меньше двух прилагательных из раздела 05 (striking, thought-provoking, moving, delicate), одно причастное определение и in the foreground / in the background.",
          { answer: "Образец: One of my favourite paintings is «Girl with a Pearl Earring» by Johannes Vermeer. It is a portrait of a young girl who turns her head to look at the viewer. In the foreground we see her dark clothes and a bright blue and yellow turban; in the background there is only a plain dark wall. The composition is simple, but the light on her face makes the portrait look alive. Vermeer used soft light and smooth brushstrokes, and the pearl in her ear is just a few bright touches of paint. The painting made a strong impression on me because the girl seems to be about to speak. I would love to see it in the original one day." },
        ),
        task(
          "speak-1",
          "Расскажи о картине",
          "speak",
          "~3 мин",
          "Расскажи свой текст из задания write-1 вслух, не подглядывая. Старайся говорить ровно 1–1,5 минуты и использовать слова-связки.",
          { audio: ["One of my favourite paintings is a portrait by Johannes Vermeer.", "In the foreground we see the girl's dark clothes and bright turban.", "The composition is simple, but the light on her face makes the portrait look alive.", "The painting made a strong impression on me because the girl seems to be about to speak."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день расскажи описание по памяти. Через 3 дня выбери другую картину и опиши её по тому же плану, сохранив структуру из 7–8 предложений.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-visual-arts-09",
      title: "Представляю свой творческий проект",
      summary:
        "Учимся презентовать идею плаката, интерьера или арт-проекта: цель, образ, цвета, материалы и результат.",
      blocks: [
        p(
          "Презентация творческого проекта — это короткий рассказ из 5–6 предложений: что это за проект и для чего он; какая идея или образ лежит в основе; какие цвета, шрифты и материалы ты выбрал(а); в чём его эстетическая и практическая ценность. Полезные фразы: My project is a poster for…; The main idea is to…; I used… to attract attention; The colour scheme is…; I chose… because…; The design is both functional and eye-catching.",
        ),
        table(
          ["Часть презентации", "Фразы", "Пример"],
          [
            { cells: ["Цель проекта", "My project is a… / I created… for…", "My project is a poster for a school art festival."], audio: ["My project is a poster for a school art festival."] },
            { cells: ["Главная идея", "The main idea is to… / It is designed to…", "The main idea is to show that art belongs to everyone."] },
            { cells: ["Визуальные средства", "I used bright colours / simple shapes / bold typography", "I used bright colours and simple shapes to attract attention."], audio: ["I used bright colours and simple shapes to attract attention."] },
            { cells: ["Материалы и техника", "in watercolour / oil on canvas / digital illustration", "The illustration was drawn digitally in a minimalist style."] },
            { cells: ["Эстетика", "eye-catching, harmonious, visually striking, minimalist design", "The layout is simple and harmonious, with a cool colour scheme."] },
            { cells: ["Результат", "I hope it will… / The design makes people…", "I hope the poster will make students stop and look at the festival programme."] },
          ],
        ),
        note(
          "В презентации проекта используй Present Simple и Past Simple: I chose / I used / I designed. Не бойся оценивать свою работу: The design is eye-catching because… I'm especially happy with… — это естественная часть защиты проекта.",
        ),
        list([
          "My project is a poster for a charity concert in our town.",
          "I chose a warm colour scheme of yellow and orange to create a positive mood.",
          "The typography is simple and bold so that the date can be read from far away.",
          "I used the image of a paper crane because it symbolises peace.",
          "The layout is balanced: the main image is on the left, and the text is on the right.",
          "I hope my design will make people think about the problem of loneliness in cities.",
        ]),
        quiz(
          [
            q("Ты представляешь плакат для школьного фестиваля. Какая фраза лучше всего назовёт цель проекта?", ["My project is a poster for a school art festival.", "My project is very beautiful poster.", "I did a poster yesterday.", "The poster is on the table."], 0, "My project is a poster for… — чётко называет проект и его назначение."),
            q("Выбери правильное продолжение: «I used bright colours and simple shapes ___».", ["to attract attention", "for attract attention", "attract attention", "for attracting people attention"], 0, "Цель выражается инфинитивом: to attract attention."),
            q("В презентации дизайна ты хочешь сказать, что плакат и красив, и удобен. Выбери лучшую фразу.", ["The design is both aesthetic and functional.", "The design is aesthetic and function.", "The design is aesthetical and working.", "The design is a aesthetics and functional."], 0, "Both aesthetic and functional — «и эстетичный, и функциональный»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой творческий проект",
          "write",
          "~5 мин",
          "Придумай и опиши собственный творческий проект: плакат, обложку журнала, роспись стены или дизайн комнаты. 5–6 предложений: цель → главная идея → цвета и шрифты → материалы → эстетический результат. Используй не меньше трёх терминов из уроков (minimalist design, colour scheme, typography, layout, mural, contemporary art).",
          { answer: "Образец: My project is a poster for a school eco-festival. The main idea is to show that small green habits can save a lot of water. I chose a cool colour scheme of blue, white and green because it makes the poster look fresh. The typography is bold and simple, and the layout puts a big drop-shaped illustration in the centre. I used recycled paper and printed the poster in two colours, so the design is both aesthetic and environmentally friendly. I hope it will attract attention and make students come to the festival." },
        ),
        task(
          "speak-1",
          "Защити проект",
          "speak",
          "~2 мин",
          "Представь свой проект вслух перед классом за 1 минуту. Не читай с листа: держи в голове план из пяти пунктов. В конце ответь на один вопрос «заказчика».",
          { audio: ["My project is a series of three posters for the school theatre.", "The main idea is to show that modern problems can be expressed through simple shapes.", "I chose a minimalist design and a bold red-and-black colour scheme.", "I hope the posters will make people curious about the performance."] },
        ),
        task(
          "check-1",
          "Проверь презентацию",
          "check",
          "~3 мин",
          "Найди и исправь по одной ошибке в каждом предложении:\n1. My project is poster for a music festival.\n2. I used bright colours for attract attention.\n3. The colour scheme is warm and it is very harmony.\n4. I choose the blue colour because it symbolizes calm.\n5. The design is both beautiful or practical.",
          { answer: "1. is poster → is a poster\n2. for attract → to attract\n3. harmony → harmonious\n4. choose → chose\n5. or → and" },
        ),
      ],
    },
  ],
};
