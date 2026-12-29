// Урок B1.2 · Тема «used to, would, be used to и get used to» (used-to-now).
// Раздел на каждый пункт чек-листа: теория, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const USED_TO_NOW_LESSON: CourseLesson = {
  slug: "used-to-now",
  title: "used to, would, be used to и get used to",
  subtitle:
    "Говорим о прошлых привычках и переменах в жизни: used to и would для прошлого, be used to и get used to для привычек настоящего, а также рассказываем и пишем о том, что изменилось.",
  sections: [
    {
      itemId: "b1b-used-to-now-01",
      title: "used to + инфинитив: привычки и состояния в прошлом",
      summary: "Учимся говорить о том, что раньше было привычным, но больше не происходит, с помощью used to + инфинитив.",
      blocks: [
        p(
          "Конструкция used to + начальная форма глагола (без to перед смысловым глаголом) говорит о прошлых привычках и состояниях, которых больше нет. I used to live in a small village. — Раньше я жил в маленькой деревне (а теперь нет). Она подходит и для действий (I used to play outside every evening), и для состояний (She used to be afraid of dogs).",
        ),
        table(
          ["Что описываем", "Пример", "Перевод"],
          [
            { cells: ["Прошлая привычка", "I used to play football every evening after school.", "Раньше я каждый вечер после школы играл в футбол."], audio: ["I used to play football every evening after school."] },
            { cells: ["Прошлое состояние", "She used to be afraid of dogs.", "Раньше она боялась собак."] },
            { cells: ["Место жительства", "We used to live in a small village.", "Раньше мы жили в маленькой деревне."], audio: ["We used to live in a small village."] },
            { cells: ["Наличие чего-то", "There used to be a cinema near my house.", "Раньше рядом с моим домом был кинотеатр."] },
            { cells: ["Внешность и вещи", "He used to have long hair.", "Раньше у него были длинные волосы."] },
          ],
        ),
        note(
          "Важно: после used to глагол стоит в начальной форме, без -ing и без to: I used to play (не used to playing, не used to to play). В настоящем времени used to не используется: если привычка есть сейчас, говорим usually или Present Simple. И не путай used to + глагол («раньше делал») с be used to + существительное или V-ing («быть привыкшим к», раздел 05).",
        ),
        list([
          "I used to live in a small village. — Раньше я жил в маленькой деревне.",
          "She used to be afraid of dogs. — Раньше она боялась собак.",
          "We used to spend every summer at our grandparents' house. — Раньше мы каждое лето проводили у бабушки с дедушкой.",
          "He used to have long hair, but now he has short hair. — Раньше у него были длинные волосы, а теперь короткие.",
          "There used to be a big tree in front of our school. — Раньше перед нашей школой росло большое дерево.",
        ]),
        quiz(
          [
            q("I ___ live in a small village when I was a child.", ["used to", "use to", "am used to", "was used to"], 0, "Прошлая привычка без вспомогательного did → used to + инфинитив (used to live)."),
            q("She ___ be afraid of dogs, but now she has two of them.", ["used to", "use to", "is used to", "gets used to"], 0, "Раньше было состояние (была afraid), сейчас уже нет → used to be."),
            q("Какое предложение с used to грамматически правильное?", ["I used to playing football every day.", "I used to play football every day.", "I use to play football every day.", "I am used to play football every day."], 1, "После used to — начальная форма глагола: used to play."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что было раньше?",
          "write",
          "~2 мин",
          "Напиши 5 предложений с used to о том, что было привычным в твоём детстве: место, любимое занятие, еда, внешность, страх или привычка.",
          { answer: "Образец: I used to live in a small town. I used to play outside every evening. I used to hate broccoli. I used to have short hair. I used to be afraid of the dark." },
        ),
        task(
          "check-1",
          "Исправь ошибки с used to",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I use to play chess every day when I was ten.\n2. She used to playing the piano.\n3. There used to having a small shop here.\n4. We used to lived in the countryside.",
          { answer: "1. I used to play chess every day when I was ten.\n2. She used to play the piano.\n3. There used to be a small shop here.\n4. We used to live in the countryside." },
        ),
        task(
          "speak-1",
          "Раньше я…",
          "speak",
          "~2 мин",
          "Расскажи вслух 4–5 фактов о своём детстве: где ты жил(а), что любил(а) делать, каким(ой) был(а), кого боялся или о чём мечтал(а). Используй used to.",
          { audio: ["I used to live in a small town.", "I used to play football every evening.", "I used to be very shy.", "I used to have a big bicycle."] },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-02",
      title: "Отрицания и вопросы с used to: didn't use to, Did you use to…?",
      summary: "Строим отрицательные и вопросительные предложения с used to и запоминаем, что в них пишется use to без -d.",
      blocks: [
        p(
          "В отрицаниях и вопросах used to работает как обычный глагол в Past Simple: вспомогательный did забирает себе прошедшее время, поэтому от used to остаётся use to. Отрицание: didn't use to + инфинитив. Вопрос: Did + подлежащее + use to + инфинитив?",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "подлежащее + used to + V", "She used to like coffee."], audio: ["She used to like coffee."] },
            { cells: ["–", "подлежащее + didn't use to + V", "She didn't use to like coffee."], audio: ["She didn't use to like coffee."] },
            { cells: ["? (да / нет)", "Did + подлежащее + use to + V?", "Did she use to like coffee?"], audio: ["Did she use to like coffee?"] },
            { cells: ["Краткий ответ", "Yes, … did. / No, … didn't.", "— Did you use to play football? — Yes, I did."], audio: ["Did you use to play football?", "Yes, I did."] },
            { cells: ["? (специальный)", "Слово + did + подлежащее + use to + V?", "What did you use to do in summer?"], audio: ["What did you use to do in summer?"] },
          ],
        ),
        note(
          "Типичные ошибки: I didn't used to like coffee. → I didn't use to like coffee. Did you used to play football? → Did you use to play football? В отрицании и вопросе после did пишем use to — без -d. В утверждении, наоборот, только used to: I used to like coffee. Произношение: в утверждении used to звучит как /ˈjuːstə/, а в didn't use to — /ˈjuːs tə/.",
        ),
        list([
          "I didn't use to like coffee, but now I drink it every morning. — Раньше я не любил кофе, а теперь пью каждое утро.",
          "Did you use to play football when you were a child? — Ты играл в футбол в детстве?",
          "She didn't use to be so confident. — Раньше она не была такой уверенной.",
          "Where did you use to live before you moved here? — Где ты жил раньше, до переезда?",
          "What did you use to do in summer? — Что ты обычно делал летом?",
        ]),
        quiz(
          [
            q("I ___ like coffee when I was a child.", ["didn't use to", "didn't used to", "don't use to", "wasn't used to"], 0, "После didn't — use to без -d: didn't use to like."),
            q("___ you use to play football when you were a child?", ["Did", "Do", "Were", "Had"], 0, "Вопрос в прошедшем времени → Did you use to…?"),
            q("— Did she use to live in London? — Yes, she ___.", ["used", "did", "was", "use"], 1, "Краткий ответ на вопрос с Did: Yes, she did."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай отрицание и вопрос",
          "write",
          "~3 мин",
          "Преобразуй предложения: I used to like coffee. → I didn't use to like coffee. / Did I use to like coffee?\n1. He used to play hockey.\n2. They used to live in the city centre.\n3. She used to be shy.\n4. You used to have a bike.",
          { answer: "1. He didn't use to play hockey. / Did he use to play hockey?\n2. They didn't use to live in the city centre. / Did they use to live in the city centre?\n3. She didn't use to be shy. / Did she use to be shy?\n4. You didn't use to have a bike. / Did you use to have a bike?" },
        ),
        task(
          "check-1",
          "Найди ошибки в вопросах и отрицаниях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I didn't used to eat vegetables.\n2. Did you used to have a pet?\n3. What did you use to did in summer?\n4. She didn't use to being afraid of the dark.",
          { answer: "1. I didn't use to eat vegetables.\n2. Did you use to have a pet?\n3. What did you use to do in summer?\n4. She didn't use to be afraid of the dark." },
        ),
        task(
          "listen-1",
          "Утверждение или отрицание?",
          "listen",
          "~2 мин",
          "Послушай предложения и напиши, что человек делал раньше, а что — нет.",
          { audio: ["I used to like coffee, but now I prefer tea.", "I didn't use to like coffee when I was a child.", "She used to play the violin at school.", "They didn't use to live in this city."], answer: "1. Раньше любил кофе\n2. Раньше не любил кофе\n3. Раньше играла на скрипке\n4. Раньше не жили в этом городе" },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-03",
      title: "would для повторяющихся действий в прошлом",
      summary: "Учимся использовать would для повторяющихся действий в прошлом и узнаём, почему would нельзя ставить с состояниями.",
      blocks: [
        p(
          "Would + начальная форма глагола тоже говорит о повторяющихся действиях в прошлом: Every summer we would go to our grandparents' house. В этом значении would близок к used to, но есть важное различие: would используется только для действий (ходил, играл, писал), а для состояний (был, имел, боялся, жил) нужно used to.",
        ),
        table(
          ["Ситуация", "Можно ли would?", "Пример"],
          [
            { cells: ["Повторяющееся действие в прошлом", "да", "Every summer we would go to the sea."], audio: ["Every summer we would go to the sea."] },
            { cells: ["Ещё одно повторяющееся действие", "да", "My grandfather would tell us stories before bed."], audio: ["My grandfather would tell us stories before bed."] },
            { cells: ["Состояние: быть", "нет, только used to", "She used to be afraid of dogs. (не would be)"], audio: ["She used to be afraid of dogs."] },
            { cells: ["Состояние: иметь", "нет, только used to", "He used to have long hair. (не would have)"], audio: ["He used to have long hair."] },
            { cells: ["Состояние: жить", "нет, только used to", "We used to live in a village. (не would live)"], audio: ["We used to live in a village."] },
          ],
        ),
        note(
          "Would в значении «бывало» обычно звучит в рассказах и историях, часто со словами every day, every summer, always, often: When we were children, we would play in the yard for hours. В вопросах и отрицаниях в этом значении would не используют — там нужны used to или Past Simple: Did you use to play in the yard? I didn't use to play…",
        ),
        list([
          "Every summer we would go to our grandparents' house. — Каждое лето мы, бывало, ездили к бабушке с дедушкой.",
          "When I was a child, my dad would read me stories every night. — В детстве папа, бывало, читал мне сказки каждый вечер.",
          "We would play football in the yard until it got dark. — Мы, бывало, играли в футбол во дворе, пока не стемнеет.",
          "She would always bring sweets when she visited us. — Она всегда приносила сладости, когда приезжала к нам.",
          "On Sundays we would go to the market with my mum. — По воскресеньям мы с мамой, бывало, ходили на рынок.",
        ]),
        quiz(
          [
            q("Every summer we ___ go to our grandparents' house in the countryside.", ["would", "will", "are used to", "use to"], 0, "Повторяющееся действие в прошлом → would go."),
            q("Какое предложение с would НЕВЕРНО?", ["Every summer we would go to the sea.", "She would bake biscuits every Sunday.", "I would be afraid of dogs when I was five.", "He would walk to school with his brother."], 2, "Would не используется для состояний: нужно I used to be afraid of dogs."),
            q("When we were children, we ___ play in the yard for hours.", ["would", "will", "are used to", "were used"], 0, "Повторяющееся действие в детстве → would play."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "would или used to?",
          "write",
          "~2 мин",
          "Выбери would или used to (иногда возможны оба варианта):\n1. My grandfather ___ tell us funny stories.\n2. I ___ have a red bicycle.\n3. She ___ be very shy at school.\n4. Every Sunday we ___ visit our aunt.\n5. There ___ be a small park near our house.",
          { answer: "1. would (или used to)\n2. used to\n3. used to\n4. would (или used to)\n5. used to" },
        ),
        task(
          "speak-1",
          "Детские привычки",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, которые ты регулярно делал(а) в детстве. Используй would, например: Every summer I would spend hours at the river.",
          { audio: ["Every summer I would spend hours at the river.", "My grandmother would bake us pancakes on Sundays.", "We would play hide and seek until it got dark."] },
        ),
        task(
          "check-1",
          "Исправь ошибки с would",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. My uncle would be a pilot when he was young.\n2. She would has long hair when she was a child.\n3. Did you would go to the sea every summer?\n4. We would went to the park on Saturdays.",
          { answer: "1. My uncle used to be a pilot when he was young.\n2. She used to have long hair when she was a child.\n3. Did you use to go to the sea every summer?\n4. We would go to the park on Saturdays." },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-04",
      title: "used to и Past Simple: в чём разница",
      summary: "Различаем used to и Past Simple: привычка, которой больше нет, против отдельного события или факта в прошлом.",
      blocks: [
        p(
          "Past Simple сообщает, что произошло: одно действие (I played chess yesterday) или факт в прошлом. Used to подчёркивает, что так было раньше, но теперь всё иначе: I used to play chess every day, but now I don't have time. Поэтому в предложениях с конкретным временем (yesterday, last week, at five o'clock) используем Past Simple.",
        ),
        table(
          ["Сравнение", "Past Simple", "used to"],
          [
            { cells: ["Одно событие / привычка сейчас не", "I played chess yesterday.", "I used to play chess every day."], audio: ["I played chess yesterday.", "I used to play chess every day."] },
            { cells: ["Место жительства", "She lived in Paris in 2020.", "She used to live in Paris."], audio: ["She lived in Paris in 2020."] },
            { cells: ["Летние каникулы", "We went to the sea last summer.", "We used to go to the sea every summer."], audio: ["We went to the sea last summer.", "We used to go to the sea every summer."] },
            { cells: ["Общий факт", "He walked to school with his brother.", "He used to walk to school with his brother, but now he goes by bus."] },
          ],
        ),
        note(
          "Если указано конкретное время в прошлом (yesterday, last night, two days ago, in 2020), used to обычно не используют: I used to play football yesterday — неверно, нужно I played football yesterday. Сравни: I used to play football when I was ten. (привычка в детстве, сейчас нет) — здесь «when I was ten» обозначает период, а не момент.",
        ),
        list([
          "I used to play chess every day when I was at school. — Раньше я каждый день играл в шахматы в школе (сейчас не играю).",
          "I played chess with my dad yesterday. — Вчера я играл в шахматы с папой.",
          "She used to live in Paris. — Раньше она жила в Париже.",
          "She lived in Paris for two years before she moved to Rome. — Она прожила в Париже два года, прежде чем переехала в Рим.",
          "We used to go to the sea every summer, but now we travel to the mountains. — Раньше мы каждое лето ездили на море, а теперь путешествуем в горы.",
        ]),
        quiz(
          [
            q("I ___ chess with my grandfather yesterday.", ["used to play", "played", "would play", "was used to playing"], 1, "Конкретное время в прошлом (yesterday) → Past Simple: played."),
            q("My brother ___ be very shy, but now he talks to everyone.", ["used to", "was", "did", "played"], 0, "Раньше было состояние (был стеснительным), сейчас нет → used to be."),
            q("Какое предложение говорит о прошлой привычке, которой больше нет?", ["I played football yesterday.", "I used to play football every day, but now I prefer swimming.", "I play football every day.", "I am playing football now."], 1, "Used to + контраст с настоящим (but now…) показывает, что привычка осталась в прошлом."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "used to или Past Simple?",
          "write",
          "~2 мин",
          "Выбери правильную форму:\n1. I ___ (play) chess yesterday evening.\n2. When I was seven, I ___ (play) chess every day.\n3. We ___ (go) to the sea last summer.\n4. My sister ___ (have) long hair when she was a child, but now it is short.\n5. She ___ (call) me two hours ago.",
          { answer: "1. played\n2. used to play\n3. went\n4. used to have\n5. called" },
        ),
        task(
          "check-1",
          "Найди ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I used to played football yesterday.\n2. We used to went to the sea every summer.\n3. She used to lives in Paris.\n4. Did you use to played chess when you were a child?",
          { answer: "1. I played football yesterday.\n2. We used to go to the sea every summer.\n3. She used to live in Paris.\n4. Did you use to play chess when you were a child?" },
        ),
        task(
          "speak-1",
          "Раньше и сейчас",
          "speak",
          "~2 мин",
          "Скажи вслух по два предложения о каждом времени года или виде спорта: что ты делал(а) раньше (used to) и что случилось однажды (Past Simple).",
          { audio: ["I used to play football every day when I was ten. I played football with my friends last Saturday.", "We used to go to the sea every summer. We went to the sea last summer.", "I used to read comics when I was a child. I read a comic yesterday."] },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-05",
      title: "be used to + герундий или существительное",
      summary: "Учимся говорить о привычном состоянии с помощью be used to + существительное или V-ing.",
      blocks: [
        p(
          "Конструкция be used to означает «быть привыкшим к чему-то». После неё стоит существительное, местоимение или герундий (V-ing): I am used to getting up early. She is used to the cold weather. Здесь to — предлог, поэтому после него глагол получает форму -ing.",
        ),
        table(
          ["Форма", "Схема", "Пример"],
          [
            { cells: ["+", "am / is / are + used to + существительное / V-ing", "I am used to getting up early."], audio: ["I am used to getting up early."] },
            { cells: ["–", "am / is / are + not + used to + …", "He isn't used to spicy food."], audio: ["He isn't used to spicy food."] },
            { cells: ["?", "Am / is / are + … + used to + …?", "Are you used to working late?"], audio: ["Are you used to working late?"] },
            { cells: ["Прошедшее", "was / were + used to + …", "I was used to getting up early when I worked in a bakery."] },
            { cells: ["С существительным", "used to + существительное", "She is used to the cold weather."], audio: ["She is used to the cold weather."] },
          ],
        ),
        note(
          "Главная ошибка — забыть -ing после be used to: I am used to get up early (✗) → I am used to getting up early (✓). Сравни: I used to get up early. (раньше вставал рано, сейчас нет) — I am used to getting up early. (я привык рано вставать, и сейчас тоже). Состояние можно описать короче: I am used to it.",
        ),
        list([
          "I am used to getting up early. — Я привык рано вставать.",
          "She is used to the cold weather. — Она привыкла к холодной погоде.",
          "He isn't used to living alone. — Он не привык жить один.",
          "Are you used to working at night? — Ты привык работать по ночам?",
          "After a month, I was used to the noise of the busy street. — Через месяц я привык к шуму оживлённой улицы.",
        ]),
        quiz(
          [
            q("I ___ getting up early because I start school at eight.", ["am used to", "used to", "use to", "get used to"], 0, "Привычное состояние сейчас + V-ing → am used to getting up."),
            q("She is used to ___ in a cold climate.", ["live", "living", "lived", "she lives"], 1, "После be used to — герундий (V-ing): used to living."),
            q("He had lived in a village all his life, so he ___ the noise of the big city at first.", ["wasn't used to", "didn't use to", "wasn't use to", "not used to"], 0, "Он не был привыкшим к шуму → wasn't used to the noise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Я привык к…",
          "write",
          "~2 мин",
          "Допиши предложения, используя be used to + V-ing или существительное:\n1. I am used to ___ (get up) at seven.\n2. She is used to ___ (work) with children.\n3. They aren't used to ___ (live) in a noisy city.\n4. He is used to ___ (the cold weather).\n5. Are you used to ___ (study) in the evening?",
          { answer: "1. getting up\n2. working\n3. living\n4. the cold weather\n5. studying" },
        ),
        task(
          "check-1",
          "Исправь ошибки с be used to",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I am used to get up early.\n2. She is used to work at night.\n3. They didn't used to the noise.\n4. Is he used to live alone?",
          { answer: "1. I am used to getting up early.\n2. She is used to working at night.\n3. They aren't used to the noise.\n4. Is he used to living alone?" },
        ),
        task(
          "speak-1",
          "К чему ты привык?",
          "speak",
          "~2 мин",
          "Расскажи вслух о четырёх вещах, к которым ты привык(ла): режим дня, еда, погода, учёба. Используй I am used to… и I'm not used to….",
          { audio: ["I am used to getting up early.", "I am used to the cold weather in my city.", "I am not used to eating spicy food.", "I am used to studying in the evening."] },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-06",
      title: "get used to + герундий или существительное",
      summary: "Учимся описывать процесс привыкания к чему-то с помощью get used to + существительное или V-ing.",
      blocks: [
        p(
          "Get used to означает «привыкать, приспосабливаться к чему-то новому». В отличие от be used to (уже привык), get used to показывает процесс: привыкаю прямо сейчас или привыкал какое-то время. После get used to также стоит существительное или V-ing: He is getting used to his new school. I can't get used to waking up at six.",
        ),
        table(
          ["Форма", "Пример", "Перевод"],
          [
            { cells: ["Настоящее: процесс", "He is getting used to his new school.", "Он понемногу привыкает к новой школе."] },
            { cells: ["Прошедшее", "It took me a month to get used to the new timetable.", "Мне понадобился месяц, чтобы привыкнуть к новому расписанию."] },
            { cells: ["Отрицание", "I can't get used to the food here.", "Я никак не могу привыкнуть к здешней еде."] },
            { cells: ["Вопрос", "Have you got used to living alone?", "Ты уже привык жить один?"] },
            { cells: ["С существительным", "She got used to the noise quickly.", "Она быстро привыкла к шуму."] },
          ],
        ),
        note(
          "Сравни: I am used to the noise. — Я уже привык к шуму (состояние). I am getting used to the noise. — Я постепенно привыкаю к шуму (процесс). После get used to — только V-ing или существительное: I can't get used to wake up at six (✗) → I can't get used to waking up at six (✓). Выражение it took me… to get used to… помогает сказать, сколько времени заняло привыкание.",
        ),
        list([
          "He is getting used to his new school. — Он понемногу привыкает к новой школе.",
          "I can't get used to waking up at six. — Я никак не могу привыкнуть вставать в шесть.",
          "It took her two months to get used to living alone. — Ей понадобилось два месяца, чтобы привыкнуть жить одной.",
          "Have you got used to your new timetable? — Ты уже привык к новому расписанию?",
          "The children soon got used to their new teacher. — Дети скоро привыкли к новой учительнице.",
        ]),
        quiz(
          [
            q("He is slowly ___ his new school.", ["getting used to", "used to", "use to", "get used to"], 0, "Процесс привыкания прямо сейчас → is slowly getting used to."),
            q("I can't get used to ___ at six in the morning.", ["wake up", "waking up", "woke up", "wakes up"], 1, "После get used to — герундий: getting used to waking up."),
            q("After two months in Spain, she finally ___ the hot weather.", ["got used to", "used to", "was use to", "get used"], 0, "Она наконец привыкла к жаре → got used to the hot weather."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Привыкаю!",
          "write",
          "~3 мин",
          "Допиши предложения с get used to в нужной форме:\n1. He ___ (get) used to his new job at the moment.\n2. It took me a week ___ (get) used to the new timetable.\n3. I can't get used to ___ (eat) so early.\n4. Have you got used to ___ (live) in a big city?\n5. The children soon got used to ___ (their new teacher).",
          { answer: "1. is getting\n2. to get\n3. eating\n4. living\n5. their new teacher" },
        ),
        task(
          "listen-1",
          "Привык или привыкает?",
          "listen",
          "~2 мин",
          "Послушай предложения и напиши по-русски: человек уже привык или ещё привыкает?",
          { audio: ["I am used to getting up early.", "He is getting used to his new school.", "She can't get used to the food here.", "We got used to the noise after a month."], answer: "1. Уже привык\n2. Ещё привыкает\n3. Ещё не привыкла (никак не может привыкнуть)\n4. Уже привыкли (понадобился месяц)" },
        ),
        task(
          "speak-1",
          "К чему ты привыкаешь?",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, к которым ты сейчас привыкаешь или недавно привык(ла). Используй I'm getting used to…, I can't get used to…, I got used to….",
          { audio: ["I'm getting used to my new timetable.", "I can't get used to waking up at six.", "I got used to working with a computer."] },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-07",
      title: "used to do, be used to doing и get used to doing",
      summary: "Сравниваем три конструкции и учимся не путать их по форме и смыслу.",
      blocks: [
        p(
          "Три похожие конструкции легко перепутать, поэтому сравним их в одной таблице. used to + инфинитив — действие или состояние в прошлом, которого больше нет. be used to + существительное / V-ing — быть привыкшим (состояние). get used to + существительное / V-ing — привыкать (процесс).",
        ),
        table(
          ["Конструкция", "Смысл", "Пример"],
          [
            { cells: ["used to + V (инфинитив)", "раньше делал, теперь нет", "I used to walk to school."], audio: ["I used to walk to school."] },
            { cells: ["be used to + V-ing / сущ.", "быть привыкшим (уже)", "I am used to walking to school."], audio: ["I am used to walking to school."] },
            { cells: ["get used to + V-ing / сущ.", "привыкать (процесс)", "I am getting used to walking a lot."], audio: ["I am getting used to walking a lot."] },
            { cells: ["didn't use to + V", "раньше не делал", "I didn't use to walk to school."], audio: ["I didn't use to walk to school."] },
            { cells: ["wasn't used to + V-ing / сущ.", "не был привыкшим", "I wasn't used to walking so much."] },
            { cells: ["couldn't get used to + V-ing / сущ.", "не мог привыкнуть", "I couldn't get used to carrying a heavy bag."] },
          ],
        ),
        note(
          "Проверь себя по форме: после used to (без be / get) — инфинитив без to и без -ing: I used to walk. После be / get used to — существительное или V-ing: I am used to walking; I am getting used to walking. Если после used to стоит V-ing, значит, пропущено be или get: I used to walking (✗) → I used to walk (раньше) или I am used to walking (привык).",
        ),
        list([
          "I used to walk to school. — Раньше я ходил в школу пешком (теперь не хожу).",
          "I am used to walking to school. — Я привык ходить в школу пешком (и сейчас так делаю).",
          "I am getting used to walking a lot. — Я понемногу привыкаю много ходить.",
          "She used to get up late, but now she is used to getting up at six. — Раньше она вставала поздно, а теперь привыкла вставать в шесть.",
          "At first I couldn't get used to the cold, but now I'm used to it. — Сначала я не мог привыкнуть к холоду, но теперь я к нему привык.",
        ]),
        quiz(
          [
            q("I ___ in a small village, but now I live in a big city.", ["used to live", "am used to living", "am used to live", "get used to living"], 0, "Контраст с настоящим (раньше жил, теперь нет) → used to live."),
            q("Don't worry, you will soon ___ your new classmates.", ["get used to", "used to", "use to", "be use to"], 0, "Будущее привыкание → will soon get used to."),
            q("Какое предложение грамматически правильное?", ["I am used to get up early.", "I am used to getting up early.", "I used to getting up early.", "I get used to get up early."], 1, "После be used to нужен герундий: am used to getting up early."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три конструкции — три предложения",
          "write",
          "~3 мин",
          "Заполни пропуски формой used to, be used to или get used to:\n1. I ___ (live) in a village when I was a child.\n2. She is already ___ (live) alone.\n3. It takes time to ___ (live) in a new country.\n4. They ___ (not / have) a car, but now they do.",
          { answer: "1. used to live\n2. used to living\n3. get used to living\n4. didn't use to have" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I used to walking to school when I was a child.\n2. She is used to get up early.\n3. He is getting used to use a new computer.\n4. Did you used to go hiking?",
          { answer: "1. I used to walk to school when I was a child.\n2. She is used to getting up early.\n3. He is getting used to using a new computer.\n4. Did you use to go hiking?" },
        ),
        task(
          "speak-1",
          "Раньше, привык, привыкаю",
          "speak",
          "~2 мин",
          "Скажи вслух по одному предложению с used to, be used to и get used to на одну тему — например, спорт, учёба или еда.",
          { audio: ["I used to eat a lot of sweets. I am used to eating healthy food now.", "I used to be shy. I am getting used to speaking in public.", "I used to hate mornings. Now I am used to waking up at six."] },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-08",
      title: "Рассказываю, что изменилось в моей жизни (6–7 предложений)",
      summary: "Строим рассказ из 6–7 предложений о том, что изменилось в жизни, с used to, would, be used to и get used to.",
      blocks: [
        p(
          "Чтобы рассказать, что изменилось в жизни, удобно использовать контраст «раньше — теперь». Сначала расскажи, что ты делал(а) и каким(им) был(а) раньше (used to / would), потом — что происходит сейчас (Present Simple, be used to) и к чему ты ещё только привыкаешь (get used to).",
        ),
        table(
          ["Предложение рассказа", "Что показывает", "Конструкция"],
          [
            { cells: ["I used to spend hours playing computer games when I was twelve.", "привычка в прошлом", "used to + V"], audio: ["I used to spend hours playing computer games when I was twelve."] },
            { cells: ["I didn't use to like reading, and I used to be quite lazy.", "отрицание + состояние", "didn't use to + V, used to be"], audio: ["I didn't use to like reading, and I used to be quite lazy."] },
            { cells: ["Every evening I would play with my friends in the yard.", "повторяющееся действие", "would + V"], audio: ["Every evening I would play with my friends in the yard."] },
            { cells: ["Now things are different: I am used to studying every evening.", "привычка сейчас", "be used to + V-ing"], audio: ["Now things are different: I am used to studying every evening."] },
            { cells: ["I am also getting used to getting up early.", "процесс привыкания", "get used to + V-ing"], audio: ["I am also getting used to getting up early."] },
            { cells: ["I haven't got used to my new school yet, but I like it.", "ещё не привык(ла)", "haven't got used to"], audio: ["I haven't got used to my new school yet, but I like it."] },
            { cells: ["Looking back, I am happy that my habits have changed.", "вывод", "Present Perfect"], audio: ["Looking back, I am happy that my habits have changed."] },
          ],
        ),
        note(
          "Слова-помощники для контраста: in the past, when I was a child, ten years ago, in those days, back then — для прошлого; now, nowadays, these days, today, at the moment, currently — для настоящего. Слова-помощники для привыкания: already (уже привык), still (всё ещё привыкаю), not… yet (ещё не привык), at first (сначала).",
        ),
        list([
          "I used to…, but now I… — Раньше я…, а теперь я…",
          "I didn't use to… — Раньше я не…",
          "I'm already used to… — Я уже привык(ла) к…",
          "I'm still getting used to… — Я всё ещё привыкаю к…",
          "I can't get used to… — Я никак не могу привыкнуть к…",
          "Compared to ten years ago, my life has changed a lot. — По сравнению с тем, что было десять лет назад, моя жизнь сильно изменилась.",
        ]),
        quiz(
          [
            q("Какое предложение лучше всего показывает контраст между прошлым и настоящим?", ["I used to spend hours playing computer games. Now I am used to studying every evening.", "I am used to getting up early.", "I used to be a child.", "I will get used to the new school."], 0, "Первое предложение показывает прошлую привычку, второе — привычку настоящего, контраст очевиден."),
            q("I ___ play outside every day when I was a child, but now I prefer reading.", ["used to", "am used to", "use to", "getting used to"], 0, "Прошлая привычка с контрастом в настоящем → used to play."),
            q("After the move, I am still ___ the new routine.", ["used to", "getting used to", "use to", "get used"], 1, "Still + процесс привыкания → am still getting used to the new routine."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что изменилось в моей жизни",
          "write",
          "~4 мин",
          "Напиши рассказ (6–7 предложений) о том, что изменилось в твоей жизни: что ты делал(а) раньше (used to / would), что сейчас (be used to) и к чему ещё привыкаешь (get used to).",
          { answer: "Образец: I used to spend hours playing computer games when I was twelve. I didn't use to like reading, and I used to be quite lazy. Every evening I would play with my friends in the yard. Now things are different: I am used to studying every evening. I am also getting used to getting up early. I haven't got used to my new school yet, but I like it. Looking back, I am happy that my habits have changed." },
        ),
        task(
          "speak-1",
          "Расскажи без тетради",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая. Используй слова now, these days, in the past, still, already, at first.",
          { audio: ["In the past, I used to spend hours playing computer games.", "Now I am used to studying every evening.", "I am still getting used to getting up early.", "Looking back, I am happy that my habits have changed."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ по памяти. Через 3 дня запиши его и добавь ещё одно изменение: что ещё было раньше и что стало теперь.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-used-to-now-09",
      title: "Пишу короткий текст «Раньше и теперь»",
      summary: "Пишем короткий текст из 5–6 предложений о том, что изменилось в городе, школе или семье, и проверяем его по чек-листу.",
      blocks: [
        p(
          "Текст «Раньше и теперь» строится на противопоставлении двух планов: как было раньше (used to, would, there used to be) и как стало теперь (Present Simple, Present Perfect, be used to). Можно писать о своём городе, школе, семье или о себе. Объём — 5–6 предложений.",
        ),
        table(
          ["Предложение текста", "Что показывает", "Грамматика"],
          [
            { cells: ["Ten years ago my town used to be quiet and small.", "как было раньше", "used to be (состояние)"], audio: ["Ten years ago my town used to be quiet and small."] },
            { cells: ["There used to be a small market in the centre, and we would go there every Saturday.", "детали прошлого", "there used to be + would go"], audio: ["There used to be a small market in the centre, and we would go there every Saturday."] },
            { cells: ["Now there are new shops, a big park and a modern cinema.", "как стало теперь", "Present Simple"], audio: ["Now there are new shops, a big park and a modern cinema."] },
            { cells: ["The streets have become busier, and I am used to the noise.", "перемены + привычка", "Present Perfect + be used to"], audio: ["The streets have become busier, and I am used to the noise."] },
            { cells: ["My grandparents are still getting used to all the changes.", "кто ещё привыкает", "get used to"], audio: ["My grandparents are still getting used to all the changes."] },
            { cells: ["I sometimes miss the old days, but I like my town today.", "вывод", "Present Simple"], audio: ["I sometimes miss the old days, but I like my town today."] },
          ],
        ),
        note(
          "Чек-лист перед сдачей текста: 1) для прошлого — used to / would (не would с состояниями: used to be, used to have); 2) в отрицаниях и вопросах — didn't use to, Did you use to…?; 3) для привычки сейчас — be used to + V-ing / существительное; 4) для процесса — get used to + V-ing / существительное; 5) есть слова-связки now, these days, ten years ago, but, still.",
        ),
        list([
          "Ten years ago… — Десять лет назад…",
          "In those days… / Back then… — В те дни… / Тогда…",
          "Now… / These days… / Nowadays… — Теперь… / В наши дни…",
          "Compared to ten years ago… — По сравнению с тем, что было десять лет назад…",
          "On the one hand…, on the other hand… — С одной стороны…, с другой стороны…",
        ]),
        quiz(
          [
            q("Какое предложение правильно описывает то, что было раньше, но уже нет?", ["My town is used to be quiet.", "My town used to be quiet and small.", "My town used to being quiet and small.", "My town gets used to be quiet."], 1, "Прошлое состояние → used to be + прилагательное."),
            q("There ___ a small cinema in our street, but it closed last year.", ["used to be", "used to being", "is used to", "would be"], 0, "Раньше существовало, теперь нет → there used to be."),
            q("Now I ___ the noise of the busy streets.", ["am used to", "used to", "use to", "get used to"], 0, "Привычное состояние сейчас → am used to the noise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Раньше и теперь»",
          "write",
          "~6 мин",
          "Напиши текст (5–6 предложений) о том, что изменилось в твоём городе, школе или семье. Используй used to, would, there used to be, be used to и get used to.",
          { answer: "Образец: Ten years ago my town used to be quiet and small. There used to be a small market in the centre, and we would go there every Saturday. Now there are new shops, a big park and a modern cinema. The streets have become busier, and I am used to the noise. My grandparents are still getting used to all the changes. I sometimes miss the old days, but I like my town today." },
        ),
        task(
          "check-1",
          "Отредактируй текст",
          "check",
          "~3 мин",
          "В тексте 5 ошибок. Найди и исправь их:\n«Ten years ago my town use to be quiet. There used to being a small market in the centre, and we would went there every Saturday. Now there is new shops and a big park. The streets have become busier, and I am used to live with the noise. My grandparents are still getting used to all the changes.»",
          { answer: "1. use to be → used to be\n2. used to being → used to be\n3. would went → would go\n4. there is new shops → there are new shops\n5. am used to live → am used to living" },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай текст и перескажи его по памяти. Через 3 дня напиши новый вариант о другом месте (школе, районе, стране) с теми же конструкциями.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
