// Урок A2 · Тема «Как мы это делаем» (adverbs-manner).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const ADVERBS_MANNER_LESSON: CourseLesson = {
  slug: "adverbs-manner",
  title: "Как мы это делаем",
  subtitle:
    "Учимся рассказывать, как именно совершается действие: прилагательное + -ly, особые формы well / fast / hard / late, место наречия, прилагательное или наречие, вопросы How…? и описание действий.",
  sections: [
    {
      itemId: "a2-adverbs-manner-01",
      title: "Прилагательное + -ly = наречие",
      summary: "Учимся образовывать наречия образа действия от прилагательных с помощью окончания -ly.",
      blocks: [
        p(
          "Наречие образа действия отвечает на вопрос «как?» (how?) и показывает, как именно совершается действие. Чаще всего его образуют от прилагательного с помощью окончания -ly: quick → quickly.",
        ),
        table(
          ["Прилагательное", "Наречие", "Пример"],
          [
            { cells: ["quick — быстрый", "quickly — быстро", "She finished the task quickly."], audio: ["quick", "quickly", "She finished the task quickly."] },
            { cells: ["slow — медленный", "slowly — медленно", "Please speak slowly."], audio: ["slow", "slowly", "Please speak slowly."] },
            { cells: ["loud — громкий", "loudly — громко", "Don't talk loudly in the library."], audio: ["loud", "loudly", "Don't talk loudly in the library."] },
            { cells: ["careful — внимательный", "carefully — внимательно", "Read the text carefully."], audio: ["careful", "carefully", "Read the text carefully."] },
            { cells: ["beautiful — красивый", "beautifully — красиво", "My sister sings beautifully."], audio: ["beautiful", "beautifully", "My sister sings beautifully."] },
          ],
        ),
        note(
          "Прилагательное описывает существительное: a quick answer, a careful driver. Наречие описывает глагол: answer quickly, drive carefully. Наречие на -ly не меняется по родам и числам.",
        ),
        list([
          "quick → quickly, loud → loudly, slow → slowly, quiet → quietly",
          "careful → carefully, beautiful → beautifully, wonderful → wonderfully",
          "Слово friendly заканчивается на -ly, но это прилагательное: a friendly smile. Наречие — in a friendly way.",
        ]),
        quiz(
          [
            q("Выберите правильное наречие от прилагательного careful.", ["carefuly", "carefully", "carefulley", "careful"], 1, "careful + ly = carefully: на конце двойная l."),
            q("She is a slow reader. She reads ___.", ["slow", "slows", "slowly", "slowily"], 2, "От прилагательного slow образуем наречие slowly."),
            q("В каком предложении наречие образовано правильно?", ["He speaks very loudli.", "He speaks very loudly.", "He speaks very loudy.", "He speaks very loudness."], 1, "loud → loudly: прилагательное + -ly."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и выпиши наречия",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Запиши наречия, которые ты услышал(а), и переведи их.",
          { audio: ["She speaks quietly.", "They ran quickly.", "He drives carefully."], answer: "quietly — тихо, quickly — быстро, carefully — внимательно" },
        ),
        task(
          "write-1",
          "Образуй наречия",
          "write",
          "~2 мин",
          "Образуй наречия от прилагательных:\n1. quick → ___\n2. loud → ___\n3. careful → ___\n4. slow → ___\n5. beautiful → ___",
          { answer: "1. quickly\n2. loudly\n3. carefully\n4. slowly\n5. beautifully" },
        ),
        task(
          "speak-1",
          "Как ты делаешь домашнюю работу",
          "speak",
          "~2 мин",
          "Скажи вслух 3 предложения о том, как ты делаешь домашнюю работу, используя наречия из таблицы.",
          { audio: ["I read the task carefully.", "I write slowly and carefully.", "I check my answers carefully."] },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-02",
      title: "Особые формы: good → well, fast, hard, late",
      summary: "Запоминаем наречия, которые не образуются с помощью -ly: well, fast, hard, late, early, high.",
      blocks: [
        p(
          "Некоторые наречия не образуются с помощью -ly. Их нужно запомнить: у прилагательного good наречие — well, а слова fast, hard и late остаются без изменений.",
        ),
        table(
          ["Прилагательное", "Наречие", "Пример"],
          [
            { cells: ["good — хороший", "well — хорошо", "She sings well. She is a good singer."], audio: ["good", "well", "She sings well."] },
            { cells: ["fast — быстрый", "fast — быстро", "He runs fast."], audio: ["fast", "He runs fast."] },
            { cells: ["hard — трудный, твёрдый", "hard — усердно, тяжело", "They work hard every day."], audio: ["hard", "They work hard every day."] },
            { cells: ["late — поздний", "late — поздно", "He came home late."], audio: ["late", "He came home late."] },
            { cells: ["early — ранний", "early — рано", "I get up early."], audio: ["early", "I get up early."] },
            { cells: ["high — высокий", "high — высоко", "The bird flies high."], audio: ["high", "The bird flies high."] },
          ],
        ),
        note(
          "Слова hard и hardly — разные слова: work hard — «усердно работать», hardly work — «почти не работать». Наречие от good — только well, формы goodly не существует.",
        ),
        list([
          "be good at something — быть хорошим в чём-то: She is good at maths.",
          "do well, speak well, feel well — хорошо делать, говорить, чувствовать себя.",
          "fast, hard, late, early, high — одинаковые и как прилагательные, и как наречия: a fast car — drive fast.",
        ]),
        quiz(
          [
            q("Выберите правильное наречие к прилагательному good.", ["goodly", "well", "good", "wellly"], 1, "Наречие от good — well. Слова goodly не существует."),
            q("My brother is very fast. He runs ___.", ["fastly", "fast", "fasts", "fasting"], 1, "fast — наречие без -ly, форма fastly ошибочна."),
            q("They ___ hard every day.", ["works", "work", "working", "is work"], 1, "They → work; hard здесь наречие «усердно»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь well, fast или hard",
          "write",
          "~2 мин",
          "Вставь подходящее наречие:\n1. She sings very ___.\n2. He runs very ___.\n3. We work ___ at school.\n4. My mum cooks very ___.\n5. Don't drive too ___.",
          { answer: "1. well\n2. fast\n3. hard\n4. well\n5. fast" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He plays chess good.\n2. She runs fastly.\n3. They work hardly at the factory.\n4. I speak English goodly.\n5. He came home lately.",
          { answer: "1. He plays chess well.\n2. She runs fast.\n3. They work hard at the factory.\n4. I speak English well.\n5. He came home late." },
        ),
        task(
          "speak-1",
          "Расскажи о своих умениях",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о том, что ты делаешь хорошо, быстро или усердно. Используй well, fast и hard.",
          { audio: ["I play football well.", "I run fast.", "I study hard."] },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-03",
      title: "Наречие после глагола",
      summary: "Учимся ставить наречие образа действия после глагола или после глагола с дополнением.",
      blocks: [
        p(
          "В английском предложении наречие образа действия обычно стоит после глагола или после глагола с дополнением: She sings beautifully. They work hard. I speak English slowly.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["Подлежащее + глагол + наречие", "She dances beautifully.", "Она красиво танцует."], audio: ["She dances beautifully."] },
            { cells: ["Подлежащее + глагол + дополнение + наречие", "I read this book quickly.", "Я быстро читаю эту книгу."], audio: ["I read this book quickly."] },
            { cells: ["Подлежащее + глагол + предлог + … + наречие", "He speaks to his mum politely.", "Он вежливо говорит с мамой."], audio: ["He speaks to his mum politely."] },
          ],
        ),
        note(
          "Если у глагола есть прямое дополнение (что?), наречие ставим после него: I speak English slowly. Фраза I slowly speak English грамматически возможна, но звучит книжно — на уровне A2 ставь наречие в конец.",
        ),
        list([
          "He answered the question politely. — Он вежливо ответил на вопрос.",
          "В отрицании место наречия сохраняется: She doesn't sing beautifully.",
          "С глаголом be наречие образа действия встречается редко: It is terribly cold. — Ужасно холодно.",
        ]),
        quiz(
          [
            q("Выберите правильное предложение с наречием образа действия.", ["She sings the song beautifully.", "She sings beautifully the song.", "She beautifully sings the song.", "She sings the beautifully song."], 0, "Наречие стоит после глагола и дополнения the song."),
            q("Он хорошо играет в футбол. Выбери правильный перевод.", ["He well plays football.", "He plays football well.", "He plays well football.", "He is plays football well."], 1, "После play football ставим наречие well."),
            q("She ___ English very ___.", ["speak / clearly", "speaks / clearly", "speaks / clear", "speaking / clearly"], 1, "She → speaks, а после дополнения English — наречие clearly."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Поставь слова в правильном порядке",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. plays / well / she / the piano\n2. English / slowly / speaks / he\n3. carefully / the / read / text\n4. hard / work / they",
          { answer: "1. She plays the piano well.\n2. He speaks English slowly.\n3. Read the text carefully.\n4. They work hard." },
        ),
        task(
          "speak-1",
          "Как это делают твои близкие",
          "speak",
          "~2 мин",
          "Скажи по одному предложению о маме, папе и друге: что они делают и как именно.",
          { audio: ["My mum cooks very well.", "My dad drives carefully.", "My sister sings beautifully."] },
        ),
        task(
          "listen-1",
          "Послушай и определи наречие",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши наречие из каждого предложения.",
          { audio: ["She answered politely.", "He opened the door quietly.", "They danced beautifully."], answer: "1. politely\n2. quietly\n3. beautifully" },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-04",
      title: "Прилагательное или наречие?",
      summary: "Различаем a careful driver и drives carefully: прилагательное описывает человека, наречие — действие.",
      blocks: [
        p(
          "Прилагательное описывает человека или предмет (какой?), а наречие — действие (как?). С глаголом be и глаголами чувств используем прилагательное, с глаголом действия — наречие.",
        ),
        table(
          ["Что описываем", "Прилагательное (с be)", "Наречие (с глаголом действия)"],
          [
            { cells: ["Хороший / хорошо", "He is a good driver.", "He drives well."], audio: ["He is a good driver.", "He drives well."] },
            { cells: ["Быстрый / быстро", "She is a fast runner.", "She runs fast."], audio: ["She is a fast runner.", "She runs fast."] },
            { cells: ["Внимательный / внимательно", "Tom is a careful student.", "Tom reads carefully."], audio: ["Tom is a careful student.", "Tom reads carefully."] },
            { cells: ["Красивый / красиво", "My sister is a beautiful singer.", "My sister sings beautifully."], audio: ["My sister sings beautifully."] },
          ],
        ),
        note(
          "Типичная ошибка: She is a carefully driver. Перед существительным может стоять только прилагательное: a careful driver, a fast runner, a beautiful song.",
        ),
        list([
          "После be, look, feel, seem — прилагательное: You look tired. I feel happy. She seems nervous.",
          "После глагола действия (drive, read, play, speak, sing) — наречие: He drives carefully.",
          "Сравни вопросы: How is he? — He is careful. / How does he work? — He works carefully.",
        ]),
        quiz(
          [
            q("My sister is a ___ dancer. She dances ___ .", ["carefully / careful", "careful / carefully", "careful / careful", "carefully / carefully"], 1, "Перед существительным dancer — прилагательное careful, после глагола dances — наречие carefully."),
            q("Выберите правильное описание водителя с прилагательным.", ["He is a careful driver.", "He is a carefully driver.", "He is a driver careful.", "He careful is a driver."], 0, "Перед существительным driver ставим прилагательное careful."),
            q("Mum looks ___ today.", ["tired", "tiredly", "carefully", "well"], 0, "После look («выглядеть») используем прилагательное tired."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери прилагательное или наречие",
          "write",
          "~2 мин",
          "Выбери правильное слово:\n1. He is a (careful / carefully) driver.\n2. She sings (beautiful / beautifully).\n3. My cat is very (lazy / lazily).\n4. He plays football (good / well).\n5. My brother runs (fast / fastly).",
          { answer: "1. careful\n2. beautifully\n3. lazy\n4. well\n5. fast" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She is a beautifully singer.\n2. He drives very careful.\n3. My sister dances good.\n4. Tom is a very well student.",
          { answer: "1. She is a beautiful singer.\n2. He drives very carefully.\n3. My sister dances well.\n4. Tom is a very good student." },
        ),
        task(
          "speak-1",
          "Сравни два предложения",
          "speak",
          "~2 мин",
          "Прочитай пары предложений вслух и объясни, почему в первом стоит прилагательное, а во втором — наречие.",
          { audio: ["He is a careful driver. He drives carefully.", "She is a fast swimmer. She swims fast."] },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-05",
      title: "Вопросы How…?",
      summary: "Спрашиваем о способе действия: How did you do it? — Slowly. How well does he play? — Very well.",
      blocks: [
        p(
          "Чтобы спросить о способе действия, используем вопросительное слово How? — «Как?». На него отвечаем наречием: How does she sing? — Beautifully. Вопрос о качестве действия строится с How well…?, о скорости — с How fast…?",
        ),
        table(
          ["Вопрос", "Ответ", "Перевод"],
          [
            { cells: ["How did you do it?", "Slowly and carefully.", "Как ты это сделал? — Медленно и осторожно."], audio: ["How did you do it?", "Slowly and carefully."] },
            { cells: ["How does he play chess?", "Very well.", "Как он играет в шахматы? — Очень хорошо."], audio: ["How does he play chess?", "Very well."] },
            { cells: ["How well do you speak English?", "Quite well.", "Насколько хорошо ты говоришь по-английски? — Довольно хорошо."], audio: ["How well do you speak English?", "Quite well."] },
            { cells: ["How fast does your dog run?", "Very fast.", "Как быстро бегает твоя собака? — Очень быстро."], audio: ["How fast does your dog run?", "Very fast."] },
          ],
        ),
        note(
          "В вопросах с глаголом действия нужен вспомогательный глагол do / does / did: How do you speak? How does she drive? How did they play? Порядок слов: How + do / does / did + подлежащее + глагол.",
        ),
        list([
          "How did you open the door? — Quietly with a key.",
          "How well do you know him? — Not very well.",
          "How does your mum cook? — She cooks wonderfully.",
        ]),
        quiz(
          [
            q("___ does your brother drive? — Very carefully.", ["What", "How", "Who", "Where"], 1, "О способе действия спрашиваем How…?"),
            q("Как правильно задать вопрос «Как хорошо она поёт?»", ["How well she sings?", "How she sings well?", "How well does she sing?", "How does she well sing?"], 2, "How well + does + she + sing."),
            q("— How did you finish this exercise? — ___", ["Quickly.", "Yes, I did.", "Yesterday.", "By bus."], 0, "На вопрос How? отвечаем наречием: Quickly."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Задай вопросы и ответь",
          "speak",
          "~2 мин",
          "Задай вслух 3 вопроса с How…? о членах семьи и сам(а) ответь на них.",
          { audio: ["How does your mum cook? — Very well.", "How well do you sing? — Not very well.", "How did you do your homework? — Quickly and carefully."] },
        ),
        task(
          "write-1",
          "Составь вопросы с How",
          "write",
          "~2 мин",
          "Составь вопросы из слов:\n1. you / speak English / how well ?\n2. he / drive / how ?\n3. they / play chess / how well ?\n4. she / sing / how ?",
          { answer: "1. How well do you speak English?\n2. How does he drive?\n3. How well do they play chess?\n4. How does she sing?" },
        ),
        task(
          "listen-1",
          "Послушай и запиши ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай вопросы с ответами. Выпиши наречия из ответов.",
          { audio: ["How does your dad drive? — He drives carefully.", "How well does she sing? — She sings beautifully.", "How did they run? — They ran very fast."], answer: "1. carefully\n2. beautifully\n3. very fast" },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-06",
      title: "Правописание наречий: -y → -ily и -ble → -bly",
      summary: "Учимся правильно писать наречия от прилагательных на -y и -le: easily, happily, terribly, possibly.",
      blocks: [
        p(
          "При образовании наречий некоторые прилагательные меняют написание. Прилагательные на -y меняют y на i и получают -ly: easy → easily, happy → happily. Прилагательные на -le (особенно -ble) меняют -le на -ly: terrible → terribly, possible → possibly.",
        ),
        table(
          ["Прилагательное", "Наречие", "Правило"],
          [
            { cells: ["easy", "easily", "-y → -ily"], audio: ["easy", "easily"] },
            { cells: ["happy", "happily", "-y → -ily"], audio: ["happy", "happily"] },
            { cells: ["noisy", "noisily", "-y → -ily"], audio: ["noisy", "noisily"] },
            { cells: ["terrible", "terribly", "-ble → -bly"], audio: ["terrible", "terribly"] },
            { cells: ["possible", "possibly", "-ble → -bly"], audio: ["possible", "possibly"] },
            { cells: ["gentle", "gently", "-le → -ly"], audio: ["gentle", "gently"] },
          ],
        ),
        note(
          "Внимание: слово friendly — прилагательное, а не наречие. «Дружелюбно» по-английски — in a friendly way. Учите слова сразу парами: easy → easily, happy → happily, terrible → terribly.",
        ),
        list([
          "I easily found the way to the park. — Я легко нашёл дорогу в парк.",
          "The children played happily in the garden. — Дети весело играли в саду.",
          "We were terribly sorry about the mistake. — Нам было ужасно жаль из-за ошибки.",
        ]),
        quiz(
          [
            q("Какое наречие написано правильно?", ["easyly", "easily", "easely", "easyli"], 1, "easy → easily: -y меняется на -ily."),
            q("Образуйте наречие от прилагательного terrible.", ["terriblely", "terribly", "terribely", "terribblely"], 1, "terrible → terribly: -ble меняется на -bly."),
            q("We were ___ surprised by the news. (happy)", ["happyly", "happely", "happily", "happili"], 2, "happy → happily: -y меняется на -ily."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй наречия",
          "write",
          "~2 мин",
          "Образуй наречия от прилагательных:\n1. easy → ___\n2. happy → ___\n3. noisy → ___\n4. terrible → ___\n5. possible → ___\n6. gentle → ___",
          { answer: "1. easily\n2. happily\n3. noisily\n4. terribly\n5. possibly\n6. gently" },
        ),
        task(
          "check-1",
          "Выбери правильное написание",
          "check",
          "~2 мин",
          "В каждой паре выбери правильно написанное наречие:\n1. easily / easyly\n2. terribly / terriblely\n3. happily / happyly\n4. possibly / possibbly\n5. gently / gentlely",
          { answer: "1. easily\n2. terribly\n3. happily\n4. possibly\n5. gently" },
        ),
        task(
          "speak-1",
          "Как ты выполняешь задания",
          "speak",
          "~2 мин",
          "Скажи 3 предложения о себе с наречиями easily, happily, politely или carefully.",
          { audio: ["I do easy tasks easily.", "I always answer politely.", "I work happily and carefully."] },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-07",
      title: "Описываю действия человека",
      summary: "Учимся описывать в 5–6 предложениях, как человек двигается, работает или играет.",
      blocks: [
        p(
          "Когда мы описываем, как человек двигается, работает или играет, каждое предложение строится по схеме «подлежащее + глагол действия + наречие». Наречия делают описание живым: He runs fast. He plays carefully.",
        ),
        table(
          ["Пункт плана", "Пример"],
          [
            { cells: ["Кто это и чем занимается", "My brother is a football player."], audio: ["My brother is a football player."] },
            { cells: ["Что он делает и как", "He plays football very well."], audio: ["He plays football very well."] },
            { cells: ["Как он двигается", "He runs fast and jumps high."], audio: ["He runs fast and jumps high."] },
            { cells: ["Как он тренируется", "He trains hard every day."], audio: ["He trains hard every day."] },
            { cells: ["Моё мнение", "I think he is a great player."], audio: ["I think he is a great player."] },
          ],
        ),
        note(
          "В одном описании используй 4–5 разных наречий: well, fast, hard, carefully, beautifully. Не повторяй одно и то же слово в каждом предложении.",
        ),
        list([
          "1. Назови человека и его занятие.",
          "2. Скажи, как он это делает: He plays well.",
          "3. Добавь, как он двигается и как часто занимается: He runs fast and trains every day.",
          "4. Закончи своим мнением: I'm proud of him.",
        ]),
        quiz(
          [
            q("Какое наречие лучше подходит: «My dad plays chess ___. He never makes mistakes.»", ["badly", "carefully", "loudly", "slowly"], 1, "Он никогда не ошибается, значит, играет внимательно — carefully."),
            q("Вставь подходящее наречие: «The dancer moves ___, like a bird.»", ["beautifully", "terribly", "badly", "politely"], 0, "Танец сравнивают с птицей — красиво, beautifully."),
            q("Выбери правильное окончание описания спортсмена: «He trains hard every day, so he plays ___ .»", ["well", "good", "bad", "a well"], 0, "После глагола plays нужно наречие well, а не прилагательное good."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Опиши действия человека",
          "speak",
          "~3 мин",
          "Опиши 5–6 предложениями, как твой друг, брат, сестра или любимый спортсмен играет, танцует или работает. Используй наречия из таблицы.",
          { audio: ["My brother plays football very well.", "He runs fast and plays carefully.", "He trains hard every day."] },
        ),
        task(
          "write-1",
          "Дополни описание",
          "write",
          "~3 мин",
          "Дополни текст наречиями: quickly, well, hard, carefully, beautifully.\nMy sister is a dancer. She dances ___(1)___. She moves ___(2)___ and never makes mistakes. She trains ___(3)___ every day. She also sings ___(4)___ and learns new dances ___(5)___.",
          { answer: "1. beautifully\n2. carefully\n3. hard\n4. well\n5. quickly" },
        ),
        task(
          "listen-1",
          "Послушай и выбери наречие",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Запиши наречия из них.",
          { audio: ["My cousin dances beautifully.", "My teacher speaks clearly and slowly.", "My grandpa walks slowly."], answer: "1. beautifully\n2. clearly, slowly\n3. slowly" },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-08",
      title: "Сравниваем действия: faster, more slowly, better",
      summary: "Учимся сравнивать действия с наречиями: короткие наречия с -er, длинные с more, исключения better / worse / farther и союз than.",
      blocks: [
        p(
          "Наречия тоже умеют сравнивать действия. Короткие наречия получают окончание -er: fast → faster, hard → harder, late → later. Длинные наречия на -ly берут слово more: slowly → more slowly, carefully → more carefully.",
        ),
        table(
          ["Наречие", "Сравнительная форма", "Пример"],
          [
            { cells: ["fast — быстро", "faster — быстрее", "He runs faster than me."], audio: ["fast", "faster", "He runs faster than me."] },
            { cells: ["hard — усердно", "harder — усерднее", "She works harder than her brother."], audio: ["hard", "harder", "She works harder than her brother."] },
            { cells: ["late — поздно", "later — позже", "He came home later than usual."], audio: ["late", "later", "He came home later than usual."] },
            { cells: ["slowly — медленно", "more slowly — медленнее", "She speaks English more slowly than her sister."], audio: ["slowly", "more slowly", "She speaks English more slowly than her sister."] },
            { cells: ["carefully — внимательно, осторожно", "more carefully — внимательнее, осторожнее", "Please drive more carefully."], audio: ["carefully", "more carefully", "Please drive more carefully."] },
            { cells: ["politely — вежливо", "more politely — вежливее", "He answered more politely this time."], audio: ["politely", "more politely", "He answered more politely this time."] },
            { cells: ["well — хорошо", "better — лучше", "I play chess better than my friend."], audio: ["well", "better", "I play chess better than my friend."] },
            { cells: ["badly — плохо", "worse — хуже", "She sings worse than me."], audio: ["badly", "worse", "She sings worse than me."] },
          ],
        ),
        note(
          "После сравнительной формы наречия ставим than: He runs faster than me. I speak English more slowly than my sister. Нельзя говорить more faster или more better — это двойное сравнение.",
        ),
        list([
          "Короткие наречия без -ly (fast, hard, late, early, high) → -er: faster, harder, later, earlier, higher.",
          "Наречия на -ly (slowly, carefully, politely, beautifully) → more + наречие: more slowly, more carefully, more politely.",
          "Исключения: well → better, badly → worse, far → farther / further.",
          "Прилагательное или наречие: My brother is taller than me (какой?). My brother runs faster than me (как?).",
        ]),
        quiz(
          [
            q("He runs ___ than me. Он бегает быстрее меня.", ["fast", "faster", "more fast", "more faster"], 1, "Fast — короткое наречие, сравнительная форма faster; more fast и more faster неверны."),
            q("She speaks English ___ than her sister. Она говорит по-английски медленнее сестры.", ["more slowly", "slowlier", "more slow", "slowest"], 0, "Slowly — длинное наречие на -ly, поэтому more slowly."),
            q("I play chess ___ than my friend. Я играю в шахматы лучше друга.", ["good", "well", "better", "more good"], 2, "Наречие well образует сравнительную форму better."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй сравнительную форму",
          "write",
          "~2 мин",
          "Образуй сравнительную форму наречий:\n1. fast → ___\n2. hard → ___\n3. slowly → ___\n4. carefully → ___\n5. well → ___\n6. badly → ___",
          { answer: "1. faster\n2. harder\n3. more slowly\n4. more carefully\n5. better\n6. worse" },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "Исправь ошибки в сравнении действий:\n1. He runs more fast than me.\n2. She speaks English slowlier than her sister.\n3. I play chess gooder than my friend.\n4. He works more harder than me.\n5. She sings worse that me.",
          { answer: "1. He runs faster than me.\n2. She speaks English more slowly than her sister.\n3. I play chess better than my friend.\n4. He works harder than me.\n5. She sings worse than me." },
        ),
        task(
          "speak-1",
          "Сравни себя с другом",
          "speak",
          "~2 мин",
          "Сравни себя с другом или членом семьи: скажи 3–4 предложения с наречиями faster, harder, more slowly, better и союзом than.",
          { audio: ["I run faster than my friend.", "My friend plays football better than me.", "I do my homework more carefully than my brother.", "My sister works harder than me at school."] },
        ),
      ],
    },
    {
      itemId: "a2-adverbs-manner-09",
      title: "Пишу описание любимого занятия или спортсмена",
      summary: "Собираем всё вместе: пишем 4–5 предложений о любимом занятии или спортсмене с наречиями образа действия.",
      blocks: [
        p(
          "Короткое описание любимого занятия или спортсмена пишется по плану из 4–5 предложений. В предложениях с глаголами be и look используй прилагательное, а в предложениях с глаголами действия — наречие.",
        ),
        list(
          [
            "1. Кто это или что это: My favourite athlete is… / My favourite hobby is…",
            "2. Что он делает: He plays tennis…",
            "3. Как он это делает: He plays very well. He runs fast.",
            "4. Как часто и усердно занимается: He trains every day and works hard.",
            "5. Моё мнение: I'm proud of him. / It's the best hobby for me.",
          ],
          true,
        ),
        note(
          "Проверь себя перед сдачей: нет ли ошибок good / well, fast / fastly, careful / carefully? Помни: He is a good player. He plays well.",
        ),
        table(
          ["Плохо", "Хорошо"],
          [
            { cells: ["He plays fastly.", "He plays fast."], audio: ["He plays fast."] },
            { cells: ["She sings good.", "She sings well."], audio: ["She sings well."] },
            { cells: ["It is a beautifully song.", "It is a beautiful song."], audio: ["It is a beautiful song."] },
          ],
        ),
        quiz(
          [
            q("Какое предложение о футболисте написано без ошибки?", ["He plays football very good.", "He plays football very well.", "He plays football very goodly.", "He is play football well."], 1, "После глагола plays нужно наречие well."),
            q("Что нужно исправить в предложении «My friend is a quickly runner»?", ["is → are", "quickly → quick", "runner → runners", "ничего, всё верно"], 1, "Перед существительным runner ставим прилагательное quick."),
            q("Выбери лучшее начало описания спортсмена.", ["My favourite athlete is a swimmer. He swims very fast.", "My favourite athlete is a swimmer. He swims very fastly.", "My favourite athlete is a swimmer. He very fast swims.", "My favourite athlete is a swimmer. He is swim fast."], 0, "fast — правильное наречие, и оно стоит после глагола swims."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши описание",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений о любимом занятии или спортсмене по плану из урока. Используй минимум 3 наречия образа действия.",
          { answer: "Образец: My favourite sport is swimming. My cousin is a swimmer. He swims very fast and trains hard every day. He always listens to his coach carefully. I think he is a great athlete." },
        ),
        task(
          "speak-1",
          "Расскажи по памяти",
          "speak",
          "~2 мин",
          "Прочитай своё описание вслух медленно и чётко, затем расскажи его по памяти, не подглядывая.",
          { audio: ["My favourite sport is swimming.", "He swims very fast and trains hard every day.", "I think he is a great athlete."] },
        ),
        task(
          "teacher-1",
          "Проверь описание с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи описание преподавателю. Вместе проверьте: прилагательные перед существительными, наречия после глаголов, нет форм goodly и fastly.",
          { repeat: "1–2 подхода: сегодня и через 2 дня." },
        ),
      ],
    },
  ],
};
