// Урок B2.1 · Тема «Устойчивые сочетания и идиомы» (collocations-idioms).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const COLLOCATIONS_IDIOMS_LESSON: CourseLesson = {
  slug: "collocations-idioms",
  title: "Устойчивые сочетания и идиомы",
  subtitle:
    "Учимся сочетать слова так, как это делают носители языка: коллокации с make, do, take и have, «крепкие» пары прилагательных с существительными, идиомы о чувствах, учёбе и работе, устойчивые сравнения и уместность в формальном и разговорном стиле.",
  sections: [
    {
      itemId: "b2a-collocations-idioms-01",
      title: "Устойчивые сочетания с make, do, take, have",
      summary: "Разбираемся, какие существительные сочетаются с make, do, take и have, и запоминаем самые полезные коллокации.",
      blocks: [
        p(
          "Коллокация (collocation) — это слова, которые привычно употребляются вместе. По-русски мы говорим «принять решение», «сделать фотографию», «совершить ошибку», и часто переводим эти сочетания дословно. В английском это звучит иначе: make a decision, take a photo, make a mistake. Глаголы make, do, take и have особенно часто образуют устойчивые сочетания, и выбор глагола почти никогда нельзя угадать по смыслу — его запоминают вместе с существительным.",
        ),
        table(
          ["Коллокация", "Перевод", "Пример"],
          [
            { cells: ["make a decision", "принять решение", "It took me a long time to make a decision."], audio: ["make a decision", "It took me a long time to make a decision."] },
            { cells: ["make an effort", "прилагать усилия", "You don't have to be perfect — just make an effort."], audio: ["make an effort", "You don't have to be perfect — just make an effort."] },
            { cells: ["make a mistake", "совершить ошибку", "Everyone makes mistakes when they learn a new language."], audio: ["make a mistake", "Everyone makes mistakes when they learn a new language."] },
            { cells: ["make progress", "делать успехи", "My reading is improving and I'm making progress."], audio: ["make progress", "My reading is improving and I'm making progress."] },
            { cells: ["make sense", "иметь смысл", "It doesn't make sense to leave so early."], audio: ["make sense", "It doesn't make sense to leave so early."] },
            { cells: ["do your best", "сделать всё возможное", "I'll do my best to finish the project on time."], audio: ["do your best", "I'll do my best to finish the project on time."] },
            { cells: ["do harm", "причинять вред", "Too much sun can do harm to your skin."], audio: ["do harm", "Too much sun can do harm to your skin."] },
            { cells: ["do a favour", "оказать услугу", "Could you do me a favour and close the window?"], audio: ["do a favour", "Could you do me a favour and close the window?"] },
            { cells: ["take part", "участвовать", "More than 200 students took part in the competition."], audio: ["take part", "More than 200 students took part in the competition."] },
            { cells: ["take steps", "принимать меры", "The school is taking steps to reduce bullying."], audio: ["take steps", "The school is taking steps to reduce bullying."] },
            { cells: ["take a risk", "рисковать", "If you want to start a business, you have to take a risk."], audio: ["take a risk", "If you want to start a business, you have to take a risk."] },
            { cells: ["take responsibility", "взять на себя ответственность", "Someone has to take responsibility for the mistake."], audio: ["take responsibility", "Someone has to take responsibility for the mistake."] },
            { cells: ["have a rest", "отдохнуть", "Let's have a rest before we continue."], audio: ["have a rest", "Let's have a rest before we continue."] },
            { cells: ["have an impact", "оказывать влияние", "Social media has a huge impact on young people."], audio: ["have an impact", "Social media has a huge impact on young people."] },
            { cells: ["have a say", "иметь право голоса", "Students should have a say in how the school is run."], audio: ["have a say", "Students should have a say in how the school is run."] },
            { cells: ["have a look", "взглянуть", "Can I have a look at your notes?"], audio: ["have a look", "Can I have a look at your notes?"] },
          ],
        ),
        note(
          "Типичные ошибки: do a decision → make a decision; make a photo → take a photo; do a mistake → make a mistake; take a rest → have a rest; make an impact → have an impact. Запомни логику глаголов: make — про результат (make a decision, make progress), do — про процесс и работу (do your best, do harm), take — про действие, которое человек «берёт на себя» (take part, take steps, take responsibility), have — про обладание и переживание (have a rest, have an impact, have a say). С глаголом have в этих сочетаниях артикль a обязателен: have a rest, have a look, have a say.",
        ),
        list([
          "make: a decision, an effort, a mistake, progress, sense, a difference, a start, a choice",
          "do: your best, harm, good, a favour, research, the washing-up, your homework",
          "take: part, steps, a risk, responsibility, a photo, a break, care, place",
          "have: a rest, an impact, a say, a look, a go, a word, an effect, a point",
        ]),
        quiz(
          [
            q("После долгого обсуждения мы наконец приняли решение. Выбери правильную коллокацию: After a long discussion, we finally ___ a decision.", ["did", "made", "took", "had"], 1, "Принять решение — make a decision. Слово decision не сочетается с do, take и have."),
            q("I'll ___ my best to finish the project on time.", ["make", "do", "take", "have"], 1, "do your best — сделать всё возможное. Запомни: do your best, а не make your best."),
            q("Солнце может навредить коже. Выбери правильное предложение.", ["Too much sun can do harm to your skin.", "Too much sun can make harm to your skin.", "Too much sun can take harm to your skin.", "Too much sun can have harm to your skin."], 0, "Причинять вред — do harm (to somebody/something)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь make, do, take или have",
          "write",
          "~3 мин",
          "Поставь подходящий глагол в нужной форме:\n1. Could you ___ me a favour and open the window?\n2. Students should ___ a say in how the club is run.\n3. It's important to ___ responsibility for your own mistakes.\n4. I need to ___ a rest — I'm really tired.\n5. Don't be afraid to ___ mistakes when you speak English.\n6. The city is ___ steps to make the streets safer.\n7. She ___ a great impact on my choice of career.\n8. If you want to improve, just ___ your best.",
          { answer: "1. do\n2. have\n3. take\n4. have\n5. make\n6. taking\n7. had\n8. do" },
        ),
        task(
          "speak-1",
          "Расскажи о своей неделе",
          "speak",
          "~2 мин",
          "Расскажи вслух о прошедшей неделе, используя 4–5 коллокаций из таблицы: make an effort, have a rest, take part, make progress, have a say, do a favour.",
          { audio: ["I made an effort to study every day.", "I had a rest on Sunday.", "I took part in an online quiz.", "I'm making progress in English."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в коллокациях",
          "check",
          "~2 мин",
          "В каждом предложении неправильный глагол. Исправь ошибку:\n1. He made a big mistake when he took a decision without asking.\n2. Can you make me a favour?\n3. The new law made a great impact on small businesses.\n4. She did progress in maths this term.",
          { answer: "1. He made a big mistake when he made a decision without asking.\n2. Can you do me a favour?\n3. The new law had a great impact on small businesses.\n4. She made progress in maths this term." },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-02",
      title: "Сочетания с прилагательными и существительными (heavy rain, strong coffee)",
      summary: "Учимся подбирать «правильные» прилагательные к существительным: heavy rain, strong coffee, light breakfast, deep sleep.",
      blocks: [
        p(
          "В русском языке мы говорим «сильный дождь», «крепкий кофе», «лёгкий завтрак», «глубокий сон» — и часто переводим эти сочетания слово в слово. В английском прилагательные соединяются с существительными по-своему: heavy rain, strong coffee, light breakfast, deep sleep. Такие пары тоже относятся к коллокациям, и их лучше запоминать целиком, а не по отдельности.",
        ),
        table(
          ["Сочетание", "Перевод", "Пример"],
          [
            { cells: ["heavy rain", "сильный дождь", "We got caught in heavy rain on the way home."], audio: ["heavy rain", "We got caught in heavy rain on the way home."] },
            { cells: ["heavy traffic", "интенсивное движение", "There's always heavy traffic in the city centre at rush hour."], audio: ["heavy traffic", "There's always heavy traffic in the city centre at rush hour."] },
            { cells: ["strong coffee", "крепкий кофе", "I can't drink strong coffee in the evening."], audio: ["strong coffee", "I can't drink strong coffee in the evening."] },
            { cells: ["strong wind", "сильный ветер", "A strong wind was blowing from the sea."], audio: ["strong wind", "A strong wind was blowing from the sea."] },
            { cells: ["strong accent", "сильный акцент", "The waiter spoke English with a strong accent."], audio: ["strong accent", "The waiter spoke English with a strong accent."] },
            { cells: ["light breakfast", "лёгкий завтрак", "I usually have a light breakfast of yoghurt and fruit."], audio: ["light breakfast", "I usually have a light breakfast of yoghurt and fruit."] },
            { cells: ["deep sleep", "глубокий сон", "After the long walk I fell into a deep sleep."], audio: ["deep sleep", "After the long walk I fell into a deep sleep."] },
            { cells: ["deep snow", "глубокий снег", "The children were playing in the deep snow."], audio: ["deep snow", "The children were playing in the deep snow."] },
            { cells: ["high temperature", "высокая температура", "He stayed at home because he had a high temperature."], audio: ["high temperature", "He stayed at home because he had a high temperature."] },
            { cells: ["fast food", "еда на скорую руку", "We were in a hurry, so we had some fast food."], audio: ["fast food", "We were in a hurry, so we had some fast food."] },
            { cells: ["quick shower", "быстрый душ", "I had a quick shower and ran to the bus stop."], audio: ["quick shower", "I had a quick shower and ran to the bus stop."] },
            { cells: ["great success", "большой успех", "The concert was a great success."], audio: ["great success", "The concert was a great success."] },
          ],
        ),
        note(
          "Запомни пары, которые путают чаще всего: heavy rain, но strong wind; strong coffee, но heavy traffic; high temperature, но a tall building (о здании и человеке — tall, а не high); fast food, но a quick shower (quick — о коротком действии, fast — о скорости). Прилагательное strong не подходит к rain и snow: говорим heavy rain, heavy snow. Слово «сильный» в английском передаётся разными словами в зависимости от существительного.",
        ),
        list([
          "Погода: heavy rain / snow, strong wind, high temperature, bright sun.",
          "Еда и питьё: strong coffee / tea, light breakfast / lunch, heavy meal, fresh fruit.",
          "Люди и вещи: strong accent, great success, deep sleep, high price, tall building.",
          "Действия: have a quick shower, take a short break, make a quick decision, get a quick answer.",
        ]),
        quiz(
          [
            q("We got caught in ___ on our way home and arrived completely wet.", ["strong rain", "heavy rain", "hard rain", "thick rain"], 1, "Сильный дождь по-английски — heavy rain. Strong rain — типичная ошибка из-за русского слова «сильный»."),
            q("I can't sleep if I drink ___ in the evening.", ["strong coffee", "heavy coffee", "thick coffee", "powerful coffee"], 0, "Крепкий кофе — strong coffee."),
            q("После долгой прогулки дети крепко уснули. Выбери правильную фразу: After the long walk the children fell into ___.", ["a deep sleep", "a heavy sleep", "a strong sleep", "a thick sleep"], 0, "Глубокий сон — deep sleep."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери прилагательное к существительному",
          "write",
          "~3 мин",
          "Вставь подходящее прилагательное из списка: heavy, strong, light, deep, high, quick.\n1. ___ rain\n2. ___ coffee\n3. ___ breakfast\n4. ___ sleep\n5. ___ temperature\n6. ___ shower\n7. ___ traffic\n8. ___ wind",
          { answer: "1. heavy\n2. strong\n3. light\n4. deep\n5. high\n6. quick\n7. heavy\n8. strong" },
        ),
        task(
          "check-1",
          "Исправь ошибки в сочетаниях",
          "check",
          "~2 мин",
          "В каждой паре слов ошибка. Запиши правильный вариант:\n1. strong rain\n2. heavy coffee\n3. deep breakfast\n4. quick food\n5. high building\n6. strong traffic",
          { answer: "1. heavy rain\n2. strong coffee\n3. light breakfast\n4. fast food\n5. tall building\n6. heavy traffic" },
        ),
        task(
          "speak-1",
          "Опиши свой день",
          "speak",
          "~2 мин",
          "Опиши вслух свой день, используя 4–5 сочетаний из таблицы: strong wind, light breakfast, quick shower, heavy traffic, deep sleep.",
          { audio: ["It was a cold morning with strong wind.", "I had a light breakfast and a quick shower.", "There was heavy traffic on the way to school.", "After the walk I fell into a deep sleep."] },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-03",
      title: "Идиомы о чувствах и состоянии (over the moon, under the weather, fed up)",
      summary: "Учимся выражать радость, плохое самочувствие, раздражение и сомнение с помощью идиом over the moon, under the weather, fed up и in two minds.",
      blocks: [
        p(
          "Идиома — это устойчивое выражение, значение которого не складывается из значений отдельных слов. Если перевести over the moon дословно («над луной»), смысл потеряется: так говорят о человеке, который очень счастлив. Идиомы делают речь живой и естественной, но важно запоминать не только значение, но и грамматику: с какими предлогами и глаголами они употребляются.",
        ),
        table(
          ["Идиома", "Значение", "Пример"],
          [
            { cells: ["over the moon", "очень счастлив, на седьмом небе", "Mum was over the moon when she heard about my exam results."], audio: ["over the moon", "Mum was over the moon when she heard about my exam results."] },
            { cells: ["on cloud nine", "очень счастлив, вне себя от радости", "She's been on cloud nine since she got the job offer."], audio: ["on cloud nine", "She's been on cloud nine since she got the job offer."] },
            { cells: ["under the weather", "неважно себя чувствует, приболел", "I'm feeling a bit under the weather today, so I'll stay at home."], audio: ["under the weather", "I'm feeling a bit under the weather today, so I'll stay at home."] },
            { cells: ["fed up (with)", "сыт по горло, надоело", "I'm fed up with people who are always late."], audio: ["fed up", "I'm fed up with people who are always late."] },
            { cells: ["in two minds", "сомневается, не может решить", "I'm in two minds about taking a gap year."], audio: ["in two minds", "I'm in two minds about taking a gap year."] },
            { cells: ["on edge", "на взводе, нервничает", "Before the exam I always feel a bit on edge."], audio: ["on edge", "Before the exam I always feel a bit on edge."] },
            { cells: ["down in the dumps", "в подавленном настроении", "He's been down in the dumps since his team lost."], audio: ["down in the dumps", "He's been down in the dumps since his team lost."] },
            { cells: ["a bit off colour", "неважно себя чувствует", "She looks a bit off colour today."], audio: ["a bit off colour", "She looks a bit off colour today."] },
          ],
        ),
        note(
          "Обрати внимание на конструкции: be over the moon about something; feel / be under the weather; be fed up with somebody, something или doing something; be in two minds about something или whether to do something. Нельзя сказать I'm fed up you или I'm in two minds to go. Сравни: I'm fed up with waiting (не with wait) и I'm in two minds about going (не about go).",
        ),
        list([
          "Радость: over the moon, on cloud nine, I couldn't be happier.",
          "Плохое самочувствие: under the weather, a bit off colour, I'm not feeling myself.",
          "Раздражение: fed up with, sick and tired of (разговорное).",
          "Сомнение и стресс: in two minds, on edge, down in the dumps.",
          "Не путай: be over the moon (не be on the moon), under the weather (не in the weather).",
        ]),
        quiz(
          [
            q("Anna got an offer from her dream university. She is ___.", ["under the weather", "over the moon", "fed up", "in two minds"], 1, "over the moon — очень счастлива, на седьмом небе от счастья."),
            q("I can't decide whether to go to the party or stay at home. I'm ___ about it.", ["over the moon", "fed up", "in two minds", "under the weather"], 2, "in two minds about something — сомневаться, не мочь решить."),
            q("Ты хочешь сказать, что сыт по горло постоянным шумом. Выбери правильное предложение.", ["I'm fed up of the constant noise.", "I'm fed up with the constant noise.", "I'm fed up the constant noise.", "I'm fed up to the constant noise."], 1, "fed up with something — сыт по горло чем-либо."),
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
          "Нажми 🔊 и послушай реплики. Определи, что чувствует человек в каждой ситуации: радость, сомнение, раздражение или недомогание.",
          { audio: ["I'm absolutely over the moon — I passed my driving test!", "I'm in two minds about moving to another city.", "I'm so fed up with my neighbour's loud music.", "I feel a bit under the weather today."], answer: "1. Радость (over the moon).\n2. Сомнение (in two minds).\n3. Раздражение (fed up with).\n4. Недомогание (under the weather)." },
        ),
        task(
          "write-1",
          "Закончи предложения о себе",
          "write",
          "~3 мин",
          "Закончи 4 предложения так, чтобы они были правдивыми для тебя:\n1. I was over the moon when…\n2. I'm fed up with…\n3. I'm in two minds about…\n4. I feel a bit under the weather when…",
          { answer: "Образец: 1. I was over the moon when I passed my English exam. 2. I'm fed up with getting up at six every morning. 3. I'm in two minds about going to the party tonight. 4. I feel a bit under the weather when I sleep badly." },
        ),
        task(
          "speak-1",
          "Расскажи о трёх ситуациях",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх случаях из жизни: когда ты был(а) на седьмом небе, когда ты сомневался(-ась) и когда ты был(а) сыт(а) по горло. Используй идиомы из раздела.",
          { audio: ["I was over the moon when I got my first job.", "I'm in two minds about choosing a university.", "I'm fed up with people who don't listen."] },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-04",
      title: "Идиомы о работе и усилиях (break the ice, hit the books, piece of cake)",
      summary: "Осваиваем идиомы об учёбе, работе и усилиях: break the ice, hit the books, a piece of cake, learn by heart, call it a day, go the extra mile.",
      blocks: [
        p(
          "Идиомы об учёбе и работе очень частотны в разговорной речи носителей. Сравни нейтральное The exam was easy и разговорное The exam was a piece of cake — второе звучит эмоциональнее и естественнее в дружеской беседе. Знание таких выражений помогает понимать фильмы, сериалы и живую речь, а также делает твой английский более живым.",
        ),
        table(
          ["Идиома", "Значение", "Пример"],
          [
            { cells: ["break the ice", "растопить лёд, снять напряжение", "She told a funny story to break the ice at the meeting."], audio: ["break the ice", "She told a funny story to break the ice at the meeting."] },
            { cells: ["hit the books", "засесть за учёбу", "Exams are next week, so it's time to hit the books."], audio: ["hit the books", "Exams are next week, so it's time to hit the books."] },
            { cells: ["a piece of cake", "проще простого", "Don't worry about the test — it's a piece of cake."], audio: ["a piece of cake", "Don't worry about the test — it's a piece of cake."] },
            { cells: ["learn by heart", "учить наизусть", "We had to learn the poem by heart for today's lesson."], audio: ["learn by heart", "We had to learn the poem by heart for today's lesson."] },
            { cells: ["call it a day", "на сегодня закончить", "We were tired, so we decided to call it a day."], audio: ["call it a day", "We were tired, so we decided to call it a day."] },
            { cells: ["go the extra mile", "приложить дополнительные усилия", "The staff went the extra mile to make our stay comfortable."], audio: ["go the extra mile", "The staff went the extra mile to make our stay comfortable."] },
            { cells: ["cut corners", "халтурить, экономить на качестве", "Don't cut corners when you write your essay."], audio: ["cut corners", "Don't cut corners when you write your essay."] },
            { cells: ["in the same boat", "в одинаковом положении, в одной лодке", "We both lost our jobs, so we're in the same boat."], audio: ["in the same boat", "We both lost our jobs, so we're in the same boat."] },
          ],
        ),
        note(
          "Грамматические ловушки: a piece of cake — всегда с артиклем a; hit the books — books во множественном числе; learn by heart — не learn by memory; call it a day — местоимение it обязательно, нельзя сказать call a day. Сравни также: a piece of cake (очень легко) и cost an arm and a leg (очень дорого) — это противоположные по смыслу идиомы, и их полезно запомнить вместе.",
        ),
        list([
          "Учёба: hit the books, learn by heart, a piece of cake, cut corners (делать наспех, халтурить).",
          "Работа: go the extra mile, call it a day, in the same boat.",
          "Полезные начала предложений: It's time to… / We decided to… / Don't worry, it's…",
          "Не путай: a piece of cake (легко) и cost an arm and a leg (дорого).",
        ]),
        quiz(
          [
            q("The test was so easy! It was ___.", ["a piece of cake", "a slice of bread", "a cup of tea", "a bit of luck"], 0, "a piece of cake — проще простого, очень легко."),
            q("Exams start on Monday, so I need to ___ this weekend.", ["break the ice", "hit the books", "call it a day", "cut corners"], 1, "hit the books — засесть за учёбу."),
            q("My colleague stayed late and helped me finish the report. She really went ___.", ["the extra mile", "the last straw", "the wrong way", "the whole day"], 0, "go the extra mile — приложить дополнительные усилия."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Переведи, используя идиому",
          "write",
          "~3 мин",
          "Переведи предложения на английский, используя идиомы из таблицы:\n1. Экзамен оказался проще простого.\n2. Пора засесть за учебники.\n3. Нам пришлось выучить стихотворение наизусть.\n4. Давай на сегодня закончим.",
          { answer: "1. The exam was a piece of cake.\n2. It's time to hit the books.\n3. We had to learn the poem by heart.\n4. Let's call it a day." },
        ),
        task(
          "speak-1",
          "Расскажи о недавнем экзамене или проекте",
          "speak",
          "~2 мин",
          "Расскажи вслух о недавнем экзамене, тесте или проекте, используя 4 идиомы: a piece of cake, hit the books, go the extra mile, call it a day.",
          { audio: ["The test wasn't a piece of cake, but I didn't give up.", "I hit the books two weeks before the exam.", "My teacher went the extra mile to help us.", "After the last question we called it a day."] },
        ),
        task(
          "check-1",
          "Найди и исправь ошибку",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка в форме идиомы. Исправь её:\n1. The exam was piece of cake.\n2. It's time to hit the book.\n3. We learned the dialogue by memory.\n4. Let's call a day.",
          { answer: "1. The exam was a piece of cake.\n2. It's time to hit the books.\n3. We learned the dialogue by heart.\n4. Let's call it a day." },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-05",
      title: "Понимаю идиомы по контексту и не перевожу их дословно",
      summary: "Учимся угадывать значение незнакомой идиомы по контексту и отличать буквальный смысл от переносного.",
      blocks: [
        p(
          "Когда ты встречаешь незнакомую идиому, не спеши переводить её дословно и искать каждое слово в словаре. Значение часто подсказывает контекст: соседние предложения, интонация, ситуация. Сравни: I'm in two minds about this offer — здесь речь явно о сомнении, а не о «двух умах». А в предложении He was sitting on the fence and watching the children play выражение употреблено буквально, тогда как The government is still sitting on the fence about the new law — переносно: правительство не решается выбрать сторону.",
        ),
        table(
          ["Предложение", "Буквально или переносно?", "Значение"],
          [
            { cells: ["I'm in two minds about this offer.", "переносно (идиома)", "Я сомневаюсь, не могу решить."], audio: ["I'm in two minds about this offer."] },
            { cells: ["He was sitting on the fence and watching the children.", "буквально", "Он сидел на заборе и смотрел на детей."], audio: ["He was sitting on the fence and watching the children."] },
            { cells: ["The government is sitting on the fence about the law.", "переносно (идиома)", "Правительство не решается выбрать сторону."], audio: ["The government is sitting on the fence about the law."] },
            { cells: ["My feet are killing me after the trip.", "переносно (идиома)", "Ноги ужасно болят после поездки."], audio: ["My feet are killing me after the trip."] },
            { cells: ["She spilled the beans about the surprise party.", "переносно (идиома)", "Она проболталась о вечеринке-сюрпризе."], audio: ["She spilled the beans about the surprise party."] },
            { cells: ["He broke the ice with a joke.", "переносно (идиома)", "Он снял напряжение шуткой."], audio: ["He broke the ice with a joke."] },
          ],
        ),
        note(
          "Переносное значение (figurative meaning) противопоставлено буквальному (literal meaning). Наречие literally — «буквально» — часто используют, чтобы подчеркнуть образность речи: I was literally over the moon. Но в формальном письме идиомы и словечко literally лучше не употреблять: там уместнее нейтральные I was delighted, I was very tired.",
        ),
        list([
          "1) Дочитай предложение до конца: контекст часто сам объясняет чувство или ситуацию.",
          "2) Смотри на соседние слова: over the moon + good news = радость; fed up + always late = раздражение.",
          "3) Проверь, можно ли понять фразу буквально: если нет — перед тобой идиома.",
          "4) Запоминай идиому целиком: с артиклями, предлогами и глаголом.",
          "5) Не переводи идиому слово в слово: in two minds — не «в двух умах», а «в сомнениях».",
        ]),
        quiz(
          [
            q("Что означает идиома в предложении I'm fed up with my neighbour's dog?", ["Я боюсь соседской собаки.", "Мне надоела соседская собака.", "Я подружился с соседской собакой.", "Я присматриваю за соседской собакой."], 1, "fed up with — сыт по горло, надоело. Контекст my neighbour's dog подсказывает раздражение."),
            q("В каком предложении sit on the fence употреблено буквально, а не как идиома?", ["The government is sitting on the fence about the new law.", "My grandpa was sitting on the fence and watching the sunset.", "Stop sitting on the fence and tell me what you think!", "Many voters are still sitting on the fence."], 1, "Только в варианте 2 речь идёт о реальном заборе и закате; в остальных — идиома «не принимать сторону»."),
            q("She spilled the beans about the surprise party. Что произошло?", ["She burnt the beans while cooking.", "She told everyone about the surprise party.", "She forgot about the surprise party.", "She bought beans for the party."], 1, "spill the beans — проболтаться, выдать секрет."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи значение по контексту",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай мини-диалоги. Определи по контексту, что означает выделенная идиома в каждом из них.",
          { audio: ["— Why are you in two minds? — I can't decide between the two universities.", "— He got cold feet before the performance. — Really? He was so excited yesterday!", "— Your bag cost an arm and a leg! — I know, but I saved for months."], answer: "1. Сомневается, не может выбрать.\n2. Струсил, засомневался в последний момент.\n3. Стоила очень дорого." },
        ),
        task(
          "check-1",
          "Буквально или переносно?",
          "check",
          "~2 мин",
          "Определи, где выражение употреблено буквально (Б), а где как идиома (И):\n1. We got cold feet before the final.\n2. After the walk my feet got cold in the snow.\n3. She told a joke to break the ice.\n4. He used a hammer to break the ice on the pond.",
          { answer: "1. И (струсили)\n2. Б (ноги замёрзли)\n3. И (растопить лёд в общении)\n4. Б (разбить лёд на пруду)" },
        ),
        task(
          "write-1",
          "Придумай предложения с идиомами",
          "write",
          "~3 мин",
          "Придумай по одному предложению с идиомами in two minds, spill the beans и the last straw так, чтобы значение было понятно из контекста.",
          { answer: "Образец: 1. I'm in two minds about taking the job because the salary is low. 2. Tom spilled the beans about the party, so it wasn't a surprise any more. 3. He was late again, and that was the last straw — we left without him." },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-06",
      title: "Сравнения и образные выражения (as cold as ice, like a fish out of water)",
      summary: "Используем устойчивые сравнения с as…as и like: as cold as ice, as busy as a bee, as light as a feather, like a fish out of water.",
      blocks: [
        p(
          "Сравнения — это тоже устойчивые выражения, которые делают речь образной. В английском есть два частых шаблона: as + прилагательное + as + существительное (as cold as ice) и like + существительное (like a fish out of water). В устойчивых сравнениях часто используются неожиданные слова, поэтому переводить их дословно не нужно: важно запомнить образ целиком.",
        ),
        table(
          ["Выражение", "Значение", "Пример"],
          [
            { cells: ["as cold as ice", "очень холодный; бесчувственный, ледяной", "Her hands were as cold as ice after the walk."], audio: ["as cold as ice", "Her hands were as cold as ice after the walk."] },
            { cells: ["as busy as a bee", "очень занятой, трудолюбивый", "Mum has been as busy as a bee all morning."], audio: ["as busy as a bee", "Mum has been as busy as a bee all morning."] },
            { cells: ["as light as a feather", "очень лёгкий", "This bag is as light as a feather — it's almost empty."], audio: ["as light as a feather", "This bag is as light as a feather — it's almost empty."] },
            { cells: ["as stubborn as a mule", "упрямый как осёл", "He never changes his mind; he's as stubborn as a mule."], audio: ["as stubborn as a mule", "He never changes his mind; he's as stubborn as a mule."] },
            { cells: ["as hungry as a wolf", "голодный как волк", "After football training I was as hungry as a wolf."], audio: ["as hungry as a wolf", "After football training I was as hungry as a wolf."] },
            { cells: ["as clear as day", "совершенно очевидный", "It was as clear as day that she was lying."], audio: ["as clear as day", "It was as clear as day that she was lying."] },
            { cells: ["like a fish out of water", "не в своей тарелке, чувствует себя чужим", "At my new school I felt like a fish out of water."], audio: ["like a fish out of water", "At my new school I felt like a fish out of water."] },
            { cells: ["like watching paint dry", "смертельно скучно", "The lecture was like watching paint dry."], audio: ["like watching paint dry", "The lecture was like watching paint dry."] },
          ],
        ),
        note(
          "В устойчивых сравнениях с as не заменяй as на like: as cold as ice (не like cold as ice). Наоборот, в конструкции like + существительное не нужен as: like a fish out of water. Сравни: She sings like an angel (поёт как ангел) и She is as busy as a bee (занята как пчела). Помни, что многие сравнения работают и в прямом, и в переносном смысле: Her hands were as cold as ice (прямо) — His voice was as cold as ice (переносно: ледяной, бесчувственный).",
        ),
        list([
          "as + прилагательное + as + существительное: as cold as ice, as busy as a bee, as light as a feather, as hungry as a wolf, as clear as day, as stubborn as a mule, as white as snow, as fit as a fiddle.",
          "like + существительное: like a fish out of water, like watching paint dry, like a broken record (повторять одно и то же), sleep like a log (спать без задних ног).",
          "В предложении сравнение обычно стоит после глагола be или после глагола действия: I felt like a fish out of water. / She works like a horse.",
        ]),
        quiz(
          [
            q("It was the first day at my new job and I didn't know anyone. I felt like ___.", ["a bird in the sky", "a fish out of water", "a bee in the garden", "a cat on the roof"], 1, "like a fish out of water — чувствовать себя не в своей тарелке, чужим."),
            q("The meeting was so boring that it was like ___.", ["watching paint dry", "watching a film", "reading a comic", "singing a song"], 0, "like watching paint dry — смертельно скучно."),
            q("My brother never changes his mind. He is as stubborn as ___.", ["a bee", "a feather", "a mule", "a wolf"], 2, "as stubborn as a mule — упрямый как осёл."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни устойчивые сравнения",
          "write",
          "~3 мин",
          "Закончи сравнения:\n1. as cold as ___\n2. as busy as a ___\n3. as light as a ___\n4. as hungry as a ___\n5. as stubborn as a ___\n6. as clear as ___",
          { answer: "1. ice\n2. bee\n3. feather\n4. wolf\n5. mule\n6. day" },
        ),
        task(
          "speak-1",
          "Опиши три ситуации из жизни",
          "speak",
          "~2 мин",
          "Опиши вслух три ситуации, используя устойчивые сравнения: as busy as a bee, like a fish out of water, like a broken record, as hungry as a wolf.",
          { audio: ["Before the exams I'm as busy as a bee.", "At the party where I knew nobody I felt like a fish out of water.", "After the match I was as hungry as a wolf."] },
        ),
        task(
          "listen-1",
          "Послушай и определи, о чём речь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи, что они описывают: скуку, голод, холод или занятость.",
          { audio: ["The lecture was like watching paint dry.", "After the match I was as hungry as a wolf.", "My hands are as cold as ice — I can't feel them.", "She's as busy as a bee before the trip."], answer: "1. Скука.\n2. Голод.\n3. Холод.\n4. Занятость, хлопоты." },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-07",
      title: "Формальные и разговорные сочетания",
      summary: "Различаем нейтральные, формальные и разговорные сочетания и выбираем подходящие для эссе, письма или дружеского чата.",
      blocks: [
        p(
          "Одно и то же значение можно выразить по-разному в зависимости от ситуации. В эссе и официальном письме уместны нейтральные и формальные сочетания (make a decision, postpone, tolerate, receive), а в дружеской беседе — разговорные (make up your mind, put off, put up with, get). Идиомы вроде over the moon или cost an arm and a leg звучат неформально и в формальном тексте обычно неуместны.",
        ),
        table(
          ["Нейтрально / формально", "Разговорно", "Перевод"],
          [
            { cells: ["make a decision", "make up your mind", "принять решение"], audio: ["make a decision", "make up your mind"] },
            { cells: ["postpone", "put off", "отложить"], audio: ["postpone", "put off"] },
            { cells: ["tolerate", "put up with", "терпеть"], audio: ["tolerate", "put up with"] },
            { cells: ["receive", "get", "получить"], audio: ["receive", "get"] },
            { cells: ["discover", "find out", "узнать, выяснить"], audio: ["discover", "find out"] },
            { cells: ["continue", "go on", "продолжать"], audio: ["continue", "go on"] },
            { cells: ["reply", "get back to somebody", "ответить"], audio: ["reply", "get back to somebody"] },
            { cells: ["delighted", "over the moon", "очень довольный"], audio: ["delighted", "over the moon"] },
            { cells: ["extremely expensive", "cost an arm and a leg", "очень дорогой"], audio: ["extremely expensive", "cost an arm and a leg"] },
            { cells: ["finish work for today", "call it a day", "закончить на сегодня"], audio: ["finish work for today", "call it a day"] },
            { cells: ["children", "kids", "дети"], audio: ["children", "kids"] },
            { cells: ["a great deal of", "loads of", "много"], audio: ["a great deal of", "loads of"] },
          ],
        ),
        note(
          "Как проверить стиль: в эссе с мнением и официальном письме не должно быть кратких форм (I'm, don't), разговорных слов (kids, stuff, get в значении «получить»), идиом и фразовых глаголов там, где есть нейтральный синоним. В личном письме или чате разговорные сочетания, наоборот, делают речь живой. Сравни: Hi Tom, what's up? (другу) — Dear Mr Brown, I am writing to ask… (в официальном письме).",
        ),
        list([
          "Формально / нейтрально: make a decision, postpone, tolerate, receive, discover, reply, continue, extremely expensive, delighted.",
          "Разговорно: make up your mind, put off, put up with, get, find out, get back to, go on, cost an arm and a leg, over the moon.",
          "Сигналы разговорного стиля: краткие формы (I'm, don't), фразовые глаголы, идиомы, слова kids, stuff, loads of, восклицательные предложения.",
          "Сигналы формального стиля: полные формы (I am, do not), пассив, слова moreover, therefore, regarding, I would be grateful if.",
        ]),
        quiz(
          [
            q("Ты пишешь официальное письмо в банк. Какая фраза в нём будет неуместна?", ["I am writing to ask about your services.", "I would be grateful for more information.", "Hi! Could you get back to me ASAP?", "I look forward to hearing from you."], 2, "Hi, get back to me и ASAP — разговорные выражения; в официальном письме они неуместны."),
            q("В разговоре с другом ты хочешь сказать «Я ещё не решил». Выбери самую естественную разговорную фразу.", ["I have not yet made a decision.", "I haven't made up my mind yet.", "I am currently postponing my decision.", "I have not received a decision."], 1, "make up your mind — разговорный вариант «принять решение»."),
            q("Каким глаголом лучше всего заменить разговорное put up with в эссе?", ["tolerate", "put off", "make up", "get back"], 0, "Tolerate — нейтральный и формальный глагол; put up with — разговорный фразовый глагол."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени разговорные сочетания на формальные",
          "write",
          "~3 мин",
          "Перепиши предложения в формальном стиле, заменив разговорные сочетания:\n1. We need to put off the meeting.\n2. I can't put up with this noise.\n3. She got a letter from the university.\n4. We need to make up our minds by Friday.",
          { answer: "1. We need to postpone the meeting.\n2. I cannot tolerate this noise.\n3. She received a letter from the university.\n4. We need to make a decision by Friday." },
        ),
        task(
          "check-1",
          "Найди разговорные элементы в формальном письме",
          "check",
          "~2 мин",
          "В письме ученика слишком много разговорных элементов. Найди их и замени нейтральными или формальными:\n'Hi! I'm writing to say I got your letter. The kids are fine, and I'll get back to you soon. I'm over the moon about the news!'",
          { answer: "Hi! → Dear Mr Brown,\nI'm writing → I am writing;\nI got → I received;\nthe kids → the children;\nI'll get back to you → I will reply to you / I will contact you;\nI'm over the moon → I am delighted." },
        ),
        task(
          "speak-1",
          "Скажи одну мысль двумя способами",
          "speak",
          "~2 мин",
          "Произнеси вслух каждую мысль дважды: сначала разговорно, потом формально. Образец: I'm over the moon about the offer. — I am delighted about the offer.",
          { audio: ["I'm over the moon about the offer. — I am delighted about the offer.", "Let's call it a day. — Let's finish work for today.", "It cost an arm and a leg. — It was extremely expensive."] },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-08",
      title: "Составляю 5–6 предложений с идиомами и устойчивыми сочетаниями",
      summary: "Учимся включать идиомы и коллокации в связные предложения о себе, соблюдая грамматику и уместность.",
      blocks: [
        p(
          "Идиома делает речь выразительной только тогда, когда она стоит в правильном контексте и в правильной форме. Чтобы составить хорошее предложение с идиомой, подумай о трёх вещах: 1) о каком чувстве или ситуации ты говоришь; 2) какая конструкция нужна (предлог + -ing, to-инфинитив и т. д.); 3) не звучит ли идиома слишком разговорно для этой ситуации.",
        ),
        table(
          ["Ситуация", "Готовая опора для предложения", "Пример"],
          [
            { cells: ["Новость, которая обрадовала", "I was over the moon when…", "I was over the moon when I passed my driving test."], audio: ["I was over the moon when I passed my driving test."] },
            { cells: ["Незнакомое место", "I felt like a fish out of water when…", "I felt like a fish out of water when I started at my new school."], audio: ["I felt like a fish out of water when I started at my new school."] },
            { cells: ["Трудное дело", "It wasn't a piece of cake, but…", "It wasn't a piece of cake, but we finished the project on time."], audio: ["It wasn't a piece of cake, but we finished the project on time."] },
            { cells: ["Знакомство с новыми людьми", "To break the ice, I…", "To break the ice, I asked the new student about his hobbies."], audio: ["To break the ice, I asked the new student about his hobbies."] },
            { cells: ["Усталость от чего-то", "I'm fed up with…", "I'm fed up with getting up at six every morning."], audio: ["I'm fed up with getting up at six every morning."] },
            { cells: ["Дорогая покупка", "It cost me an arm and a leg, but…", "It cost me an arm and a leg, but I love my new laptop."], audio: ["It cost me an arm and a leg, but I love my new laptop."] },
          ],
        ),
        note(
          "Следи за формой после идиом: I was over the moon (не I was over moon); I'm fed up with waiting (with + -ing); I'm in two minds about going (about + -ing); I felt like a fish out of water (like + существительное). Если сомневаешься в идиоме, лучше скажи нейтрально: I was very happy / I felt uncomfortable — это тоже правильно.",
        ),
        list([
          "Начни с чувства: I was over the moon / I felt a bit under the weather / I was fed up.",
          "Добавь обстоятельство: when I heard the news / after the long week / about moving to another city.",
          "Свяжи с примером: For example, … / In fact, … / To be honest, …",
          "Закончи выводом: All in all, it was an experience I'll never forget. / In the end, everything worked out well.",
        ]),
        quiz(
          [
            q("Какое предложение с идиомой построено правильно?", ["I was over moon when I won.", "I was over the moon when I won the competition.", "I was on the moon about winning.", "I was under the moon after my win."], 1, "over the moon — на седьмом небе от счастья; артикль the обязателен."),
            q("I'm fed up ___ the same food every day.", ["with", "of", "about", "to"], 0, "fed up with something — сыт по горло чем-либо."),
            q("Ты хочешь сказать, что сомневаешься, стоит ли менять работу. Выбери правильное продолжение: I'm in two minds about ___.", ["change my job", "to change my job", "changing my job", "changed my job"], 2, "После предлога about нужен герундий: in two minds about changing my job."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь 5–6 предложений о себе",
          "write",
          "~4 мин",
          "Составь 5–6 предложений о себе с разными идиомами и устойчивыми сочетаниями из таблицы: over the moon, like a fish out of water, a piece of cake, break the ice, fed up with, cost an arm and a leg.",
          { answer: "Образец: Last summer I was over the moon when I passed my English exam. At first the speaking part wasn't a piece of cake, but I made an effort and did my best. To break the ice with the examiner, I smiled and asked a question. Now I'm fed up with waiting for the results! I'm in two minds about taking the next level, but I think it's worth it." },
        ),
        task(
          "speak-1",
          "Расскажи без подглядывания",
          "speak",
          "~2 мин",
          "Расскажи свои предложения вслух, не подглядывая в тетрадь. Постарайся использовать не меньше пяти идиом и коллокаций.",
          { audio: ["Last summer I was over the moon when I passed my exam.", "At first the speaking part wasn't a piece of cake.", "I made an effort and did my best.", "Now I'm in two minds about taking the next level."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи свои предложения по памяти. Через 3 дня составь ещё 2 предложения с идиомами, которые не использовал(а) в первый раз.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2a-collocations-idioms-09",
      title: "Пишу рассказ с 3–4 идиомами",
      summary: "Собираем всё вместе: пишем короткий рассказ из 5–6 предложений, в котором 3–4 идиомы используются к месту.",
      blocks: [
        p(
          "Идиомы особенно хорошо смотрятся в коротких рассказах о реальных событиях. В рассказе важно не количество идиом, а их уместность: одна-две на абзац — достаточно. Следи за тем, чтобы время повествования было единым (обычно Past Simple и Past Continuous), а каждая идиома соответствовала тому, что происходит с героем.",
        ),
        list(
          [
            "1) Начало: кто, где, когда + первая идиома (I felt like a fish out of water… / I was in two minds about…).",
            "2) Проблема: что пошло не так (It wasn't a piece of cake… / To make things worse…).",
            "3) Поворот: что изменилось (To break the ice, I… / I decided to bite the bullet…).",
            "4) Развязка: чем всё закончилось (In the end… / Every cloud has a silver lining…).",
            "5) Вывод: что ты понял (All in all… / Now I know that…).",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Идиомы, которые подходят", "Пример"],
          [
            { cells: ["Завязка", "in two minds, like a fish out of water", "Last September I felt like a fish out of water at my new job."], audio: ["Last September I felt like a fish out of water at my new job."] },
            { cells: ["Трудность", "not a piece of cake, the last straw", "The first week wasn't a piece of cake: I had to learn dozens of new names."], audio: ["The first week wasn't a piece of cake: I had to learn dozens of new names."] },
            { cells: ["Решение", "bite the bullet, break the ice", "I decided to bite the bullet and invite my colleagues for coffee."], audio: ["I decided to bite the bullet and invite my colleagues for coffee."] },
            { cells: ["Результат", "over the moon, every cloud has a silver lining", "To my surprise, we became friends. Every cloud has a silver lining!"], audio: ["To my surprise, we became friends. Every cloud has a silver lining!"] },
          ],
        ),
        note(
          "Образец рассказа: On the first day at my new job I felt like a fish out of water. Everything seemed so complicated that I was in two minds about staying. To break the ice, I asked my colleague Kate where I could get a good cup of coffee. She smiled and showed me a lovely café round the corner. The first week wasn't a piece of cake, but by Friday I was over the moon — I had made my first real friends at work.\nПроверь рассказ перед сдачей: 1) все идиомы стоят в правильной форме (время глагола, артикли, предлоги); 2) нет идиом, которые не подходят по смыслу; 3) одна и та же идиома не повторяется; 4) в рассказе есть связки at first, then, in the end — они помогают читателю следить за сюжетом.",
        ),
        quiz(
          [
            q("Какая идиома лучше всего подходит для начала рассказа о первом дне в новой школе?", ["cost an arm and a leg", "like a fish out of water", "call it a day", "every cloud has a silver lining"], 1, "like a fish out of water — чувствовать себя чужим, не в своей тарелке; подходит для описания первого дня в новом месте."),
            q("В рассказе о трудном экзамене герой хочет сказать, что всё закончилось хорошо. Какая фраза лучше подойдёт для концовки?", ["It was a piece of cake from the start.", "Every cloud has a silver lining.", "I was fed up with the exam.", "It cost me an arm and a leg."], 1, "Every cloud has a silver lining — нет худа без добра; хорошая концовка для истории, которая плохо началась, а закончилась хорошо."),
            q("Найди предложение без ошибки в форме идиомы.", ["After the exam I was over moon.", "To break ice, she told a joke.", "We were in two minds about moving abroad.", "He was fed up of his old bike."], 2, "in two minds about — сомневаться; в остальных вариантах пропущены артикли (over the moon, break the ice) или неверный предлог (fed up with)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ с идиомами",
          "write",
          "~5 мин",
          "Напиши рассказ из 5–6 предложений о реальном случае из жизни (первый день в новом месте, трудный экзамен, поездка, переезд). Используй 3–4 идиомы из урока и следуй плану: завязка → трудность → поворот → развязка → вывод.",
          { answer: "Образец: Last year I took part in a school debating competition. On the first day I felt like a fish out of water because everyone else seemed so confident. My first speech wasn't a piece of cake, and I was in two minds about continuing. To break the ice, I told a short joke about my fear of public speaking, and the audience laughed. In the end I didn't win, but I was over the moon because I had overcome my fear. Every cloud has a silver lining!" },
        ),
        task(
          "speak-1",
          "Перескажи рассказ вслух",
          "speak",
          "~2 мин",
          "Перескажи свой рассказ вслух, не читая с листа. Постарайся сохранить все идиомы и связки at first, then, in the end.",
          { audio: ["On the first day I felt like a fish out of water.", "My first speech wasn't a piece of cake.", "To break the ice, I told a short joke.", "In the end I was over the moon."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай рассказ и подчеркни в нём идиомы, затем перескажи его по памяти. Через 3 дня напиши новый короткий рассказ (5–6 предложений) с тремя другими идиомами из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
