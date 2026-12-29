// Урок B2.1 · Тема «I wish и If only: сожаление и мечта» (wish-if-only).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const WISH_IF_ONLY_LESSON: CourseLesson = {
  slug: "wish-if-only",
  title: "I wish и If only: сожаление и мечта",
  subtitle:
    "Выражаем сожаления, желания и предпочтения: I wish, If only, would rather, it's high time — от теории до короткого текста.",
  sections: [
    {
      itemId: "b2a-wish-if-only-01",
      title: "I wish + Past Simple: сожаление о настоящем",
      summary: "Учимся говорить о том, что нам не нравится сейчас или чего нам не хватает: I wish I spoke Spanish. I wish I had more free time.",
      blocks: [
        p(
          "Конструкция I wish + Past Simple описывает нереальное желание или сожаление о настоящем: то, чего нет сейчас, но мы хотели бы изменить. I wish I spoke Spanish. — Жаль, что я не говорю по-испански (но я могу научиться). I wish I had more free time. — Вот бы у меня было больше свободного времени. Формально глагол стоит в прошедшем времени, но действие относится к настоящему — это «сдвиг» времени после wish.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["I wish + Past Simple", "I wish I knew his phone number.", "Жаль, что я не знаю его номера."], audio: ["I wish I knew his phone number."] },
            { cells: ["I wish + did / didn't", "I wish I didn't have to work on Saturdays.", "Жаль, что мне приходится работать по субботам."], audio: ["I wish I didn't have to work on Saturdays."] },
            { cells: ["I wish + had", "I wish I had more free time.", "Вот бы у меня было больше свободного времени."], audio: ["I wish I had more free time."] },
            { cells: ["I wish + were", "I wish I were taller.", "Вот бы я был повыше."], audio: ["I wish I were taller."] },
            { cells: ["I wish + could", "I wish I could drive a car.", "Жаль, что я не умею водить машину."], audio: ["I wish I could drive a car."] },
            { cells: ["I wish + lived / lived…", "I wish I lived by the sea.", "Жаль, что я не живу у моря."], audio: ["I wish I lived by the sea."] },
          ],
        ),
        note(
          "Частые ошибки: 1) I wish I speak Spanish ✗ → I wish I spoke Spanish (после wish — Past Simple); 2) I wish I can drive ✗ → I wish I could drive; 3) I wish I would have more time ✗ → I wish I had more time (would после wish — только для недовольства другими людьми, этим мы займёмся в третьем разделе); 4) с be используй were для всех лиц: I wish I were taller (в разговорной речи встречается was, но письменная норма — were).",
        ),
        list([
          "I wish I knew what he really thinks about this idea. — Жаль, что я не знаю, что он на самом деле думает об этой идее.",
          "I wish you didn't live so far away. — Жаль, что ты живёшь так далеко.",
          "We wish we had a bigger flat, but prices are too high. — Мы жалеем, что у нас не такая большая квартира, но цены слишком высокие.",
          "Полезные фразы для сожалений: in an ideal world… — «в идеальном мире…», if it were up to me… — «если бы решал я…»",
          "I wish I were… очень часто звучит в мечтах о себе: I wish I were braver / more patient / taller.",
        ]),
        quiz(
          [
            q("I wish I ___ Spanish fluently now.", ["speak", "spoke", "had spoken", "will speak"], 1, "Сожаление о настоящем (now): I wish + Past Simple — spoke."),
            q("I wish I ___ more free time these days.", ["have", "had", "have had", "would have"], 1, "После wish — Past Simple (had). Have had здесь невозможно, а had had означало бы сожаление о прошлом."),
            q("Какое предложение выражает сожаление о настоящем?", ["I wish I had studied harder at school.", "I wish I were taller.", "I wish it would stop raining.", "I hope you have a great trip."], 1, "I wish I were taller — сожаление о настоящем. Первое — о прошлом, третье — недовольство, четвёртое — реальная надежда."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с I wish",
          "write",
          "~3 мин",
          "Перепиши предложения, начиная с I wish:\n1. I don't speak Spanish fluently. → I wish…\n2. I don't have more free time. → I wish…\n3. It's a pity I can't drive. → I wish…\n4. I'm not taller. → I wish…\n5. My flat isn't bigger. → I wish…",
          { answer: "1. I wish I spoke Spanish fluently.\n2. I wish I had more free time.\n3. I wish I could drive.\n4. I wish I were taller.\n5. I wish my flat were bigger." },
        ),
        task(
          "speak-1",
          "Три вещи, которые я бы изменил(а) сейчас",
          "speak",
          "~2 мин",
          "Скажи вслух три предложения с I wish о том, что тебе не нравится в твоей жизни сейчас или чего тебе не хватает. Не забудь про Past Simple.",
          { audio: ["I wish I had more free time during the week.", "I wish I lived closer to the city centre.", "I wish I could play the piano.", "I wish I were a bit more patient."] },
        ),
        task(
          "check-1",
          "Исправь ошибки после I wish",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I wish I speak Spanish.\n2. I wish I have more free time.\n3. I wish I am taller.\n4. I wish I can drive a car.",
          { answer: "1. I wish I spoke Spanish.\n2. I wish I had more free time.\n3. I wish I were taller.\n4. I wish I could drive a car." },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-02",
      title: "I wish + Past Perfect: сожаление о прошлом",
      summary: "Учимся сожалеть о том, что уже произошло: I wish I had worked harder. She wishes she hadn't said that.",
      blocks: [
        p(
          "Если речь идёт о прошлом, которое уже нельзя изменить, после I wish нужен Past Perfect (had + V3): I wish I had worked harder at school. — Жаль, что я не учился усерднее в школе. She wishes she hadn't said that. — Она жалеет, что сказала это. Сравни: I wish I knew him (я не знаю его сейчас) — I wish I had known him (я не был с ним знаком тогда).",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["I wish + had + V3", "I wish I had taken your advice.", "Жаль, что я не послушал твоего совета."], audio: ["I wish I had taken your advice."] },
            { cells: ["I wish + hadn't + V3", "I wish I hadn't bought that phone.", "Жаль, что я купил тот телефон."], audio: ["I wish I hadn't bought that phone."] },
            { cells: ["She / he wishes + had + V3", "He wishes he had studied medicine.", "Он жалеет, что не выучился на врача."], audio: ["He wishes he had studied medicine."] },
            { cells: ["I wish + could have + V3", "I wish I could have stayed longer.", "Жаль, что я не мог остаться подольше."], audio: ["I wish I could have stayed longer."] },
            { cells: ["I wish + hadn't been", "I wish I hadn't been so rude to her.", "Жаль, что я был так груб с ней."], audio: ["I wish I hadn't been so rude to her."] },
          ],
        ),
        note(
          "Ошибки: I wish I would have studied ✗ (в условной части после wish would не нужен) → I wish I had studied; I wish I had knew him ✗ → had known (после had — третья форма); I wish I didn't say that ✗ (это о настоящем) → I wish I hadn't said that. В разговорной речи I wish I had сокращается до I wish I'd: I wish I'd known.",
        ),
        list([
          "I wish I had started learning English earlier. — Жаль, что я не начал учить английский раньше.",
          "We wish we had booked the tickets before the prices went up. — Жаль, что мы не купили билеты до того, как цены выросли.",
          "regret + -ing — ещё один способ сказать о сожалении: I regret not studying harder. = I wish I had studied harder.",
          "Полезные фразы: I could kick myself for… — «я готов кусать локти из-за того, что…»; it's no use crying over spilt milk — «слезами горю не поможешь».",
          "have second thoughts — «начать сомневаться, передумать»: She had second thoughts about selling the house.",
        ]),
        quiz(
          [
            q("I wish I ___ harder for my exams last year.", ["worked", "had worked", "work", "would work"], 1, "Сожаление о прошлом: I wish + Past Perfect — had worked."),
            q("She wishes she ___ such a rude comment at the meeting.", ["didn't make", "hadn't made", "wouldn't make", "hasn't made"], 1, "Отрицание в Past Perfect: hadn't made."),
            q("В чём разница между I wish I took that course и I wish I had taken that course?", ["Первое — о прошлом, второе — о настоящем.", "Первое — о настоящем, второе — о прошлом.", "Оба предложения об одном и том же.", "Первое — реальное желание, второе — приказ."], 1, "Past Simple (took) — сожаление о настоящем, Past Perfect (had taken) — о прошлом."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в I wish + Past Perfect",
          "write",
          "~3 мин",
          "Поставь глагол в нужную форму:\n1. I wish I ___ (work) harder at school.\n2. She wishes she ___ (not / say) that.\n3. I wish we ___ (meet) earlier.\n4. He wishes he ___ (not / buy) that old car.\n5. I wish I ___ (take) your advice.",
          { answer: "1. had worked\n2. hadn't said\n3. had met\n4. hadn't bought\n5. had taken" },
        ),
        task(
          "check-1",
          "Исправь ошибки в сожалениях о прошлом",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I wish I would have studied harder.\n2. I wish I had knew him at school.\n3. I wish I didn't say that yesterday.\n4. She wishes she has taken the offer.",
          { answer: "1. I wish I had studied harder.\n2. I wish I had known him at school.\n3. I wish I hadn't said that yesterday.\n4. She wishes she had taken the offer." },
        ),
        task(
          "speak-1",
          "Три сожаления о прошлом",
          "speak",
          "~2 мин",
          "Скажи вслух три вещи, о которых жалеешь, используя I wish I had… / I wish I hadn't… / I could kick myself for…",
          { audio: ["I wish I had started learning English earlier.", "I wish I hadn't spent so much time on social media yesterday.", "I could kick myself for not buying those concert tickets.", "I wish I had taken my parents' advice."] },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-03",
      title: "I wish + would: недовольство и пожелание изменений",
      summary: "Учимся выражать раздражение чьим-то поведением и просить об изменениях: I wish my neighbour would stop making noise.",
      blocks: [
        p(
          "Конструкция I wish + somebody / something + would + V1 выражает недовольство чьим-то поведением или пожелание, чтобы ситуация изменилась. I wish my neighbour would stop making noise. — Хоть бы сосед наконец перестал шуметь. I wish it would stop raining. — Хоть бы дождь кончился. I wish you would listen to me! — Ну послушай же ты меня! Здесь would — не прошедшее время, а модальный глагол: он вносит оттенок упрёка, нетерпения или просьбы.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            { cells: ["I wish + лицо + would + V1", "I wish my brother would stop borrowing my things.", "Хоть бы брат перестал брать мои вещи."], audio: ["I wish my brother would stop borrowing my things."] },
            { cells: ["I wish + лицо + wouldn't + V1", "I wish people wouldn't park in front of our gate.", "Хотелось бы, чтобы люди не парковались перед нашими воротами."], audio: ["I wish people wouldn't park in front of our gate."] },
            { cells: ["I wish + it + would", "I wish it would stop raining.", "Хоть бы дождь прекратился."], audio: ["I wish it would stop raining."] },
            { cells: ["I wish + you + would", "I wish you would be more careful.", "Хотелось бы, чтобы ты был осторожнее."], audio: ["I wish you would be more careful."] },
            { cells: ["I wish + the bus + would", "I wish the bus would come — we've been waiting for twenty minutes.", "Хоть бы автобус пришёл — мы ждём уже двадцать минут."] },
          ],
        ),
        note(
          "Важное ограничение: I wish + would нельзя использовать, когда речь о себе или о своих собственных действиях. Нельзя сказать I wish I would speak French ✗ — нужно I wish I could speak French или I wish I spoke French. Также I wish + would не относится к прошлому: для прошлого — I wish + Past Perfect.",
        ),
        list([
          "I wish you would stop interrupting me! — Хватит уже меня перебивать!",
          "I wish you wouldn't change the channel every five minutes. — Хотелось бы, чтобы ты не переключал канал каждые пять минут.",
          "I wish the teacher wouldn't give us so much homework at the weekend. — Хотелось бы, чтобы учитель не задавал столько на выходные.",
          "I wish the weather would change — it's been grey all week.",
          "I wish you would be more careful with my things. — Прошу тебя, будь аккуратнее с моими вещами.",
        ]),
        quiz(
          [
            q("I wish my neighbours ___ making noise so late.", ["stop", "would stop", "will stop", "have stopped"], 1, "Недовольство чужим поведением: I wish + would + V1 — would stop."),
            q("I wish you ___ interrupting me!", ["would stop", "stop", "had stopped", "will stop"], 0, "Просьба-упрёк к другому человеку: would stop. Had stopped относило бы всё к прошлому."),
            q("В каком предложении есть ошибка?", ["I wish I could speak French.", "I wish I would speak French.", "I wish I spoke French.", "I wish I had learned French."], 1, "I wish I would… сказать нельзя: о себе используем could (I wish I could speak) или Past Simple (I wish I spoke)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с I wish + would",
          "write",
          "~3 мин",
          "Перепиши предложения, начиная с I wish:\n1. My neighbour plays loud music at night. → I wish my neighbour…\n2. It is still raining. → I wish it…\n3. My brother keeps taking my things. → I wish my brother…\n4. You are always interrupting me. → I wish you…\n5. The bus is late again. → I wish the bus…",
          { answer: "1. I wish my neighbour would stop playing loud music at night.\n2. I wish it would stop raining.\n3. I wish my brother would stop taking my things.\n4. I wish you would stop interrupting me.\n5. I wish the bus would come." },
        ),
        task(
          "speak-1",
          "Что меня раздражает",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения с I wish + would о том, что тебя раздражает в поведении других людей или в погоде.",
          { audio: ["I wish my neighbours would be quieter in the evening.", "I wish people wouldn't talk loudly on the phone on the bus.", "I wish the rain would stop so we could go out.", "I wish you would listen to me more carefully."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I wish I would speak French.\n2. I wish you would to listen to me.\n3. I wish it will stop raining.\n4. I wish my neighbour stops making noise.",
          { answer: "1. I wish I could speak French.\n2. I wish you would listen to me.\n3. I wish it would stop raining.\n4. I wish my neighbour would stop making noise." },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-04",
      title: "If only: усиленные сожаления и желания",
      summary: "Учимся усиливать сожаление или желание с помощью If only: If only I had listened to your advice!",
      blocks: [
        p(
          "If only — более эмоциональный вариант I wish. Он использует те же три формы, но звучит сильнее, часто с восклицательным знаком: If only I had listened to your advice! — Если бы я только послушал твой совет! If only we could stay here longer! — Если бы мы только могли остаться здесь подольше! Если I wish — это тихое сожаление, то If only — это восклицание, которое вырывается вслух.",
        ),
        table(
          ["Форма", "Значение", "Пример"],
          [
            { cells: ["If only + Past Simple", "сильное сожаление о настоящем", "If only I were taller! If only I knew her name!"], audio: ["If only I were taller!"] },
            { cells: ["If only + Past Perfect", "сильное сожаление о прошлом", "If only I had listened to your advice!"], audio: ["If only I had listened to your advice!"] },
            { cells: ["If only + could + V1", "мечта о невозможном сейчас", "If only we could stay here longer!"], audio: ["If only we could stay here longer!"] },
            { cells: ["If only + would + V1", "нетерпение, желание перемен", "If only it would stop raining!"], audio: ["If only it would stop raining!"] },
            { cells: ["If only (отдельной репликой)", "«вот если бы!»", "— You should have called her. — If only!"], audio: ["If only!"] },
          ],
        ),
        note(
          "Не путай if only и only if: if only = «если бы только» (сожаление), only if = «только если» (условие). Сравни: If only I had more time! (жаль, что времени нет) — I will help you only if you ask me. (помогу только при этом условии). Если if only стоит в начале предложения, после придаточной части ставится запятая: If only I had known, I would have come.",
        ),
        list([
          "If only I hadn't been so shy at the party! — Если бы я только не была такой застенчивой на вечеринке!",
          "If only we had booked the tickets earlier — they are so expensive now.",
          "If only I could turn back the clock and start again!",
          "If only he would call me — I can't stop thinking about it.",
          "If only I knew what to say. — Если бы я только знал, что сказать.",
        ]),
        quiz(
          [
            q("___ I had listened to your advice!", ["Only if", "If only", "If so", "What if"], 1, "«Если бы я только послушал твой совет!» — сожаление о прошлом: If only + Past Perfect."),
            q("If only we ___ stay here longer!", ["could", "would", "can", "had could"], 0, "Мечта о невозможном: If only + could + V1 — could stay."),
            q("If only she ___ me the truth before I left!", ["told", "had told", "would tell", "tells"], 1, "Сожаление о прошлом: Past Perfect — had told."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Усиль предложения с If only",
          "write",
          "~3 мин",
          "Переделай предложения с I wish в более эмоциональные — с If only:\n1. I wish I had listened to you.\n2. I wish I could stay longer.\n3. I wish it would stop raining.\n4. I wish I hadn't said that.\n5. I wish I knew what to do.",
          { answer: "1. If only I had listened to you!\n2. If only I could stay longer!\n3. If only it would stop raining!\n4. If only I hadn't said that!\n5. If only I knew what to do!" },
        ),
        task(
          "check-1",
          "Исправь ошибки с if only",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Only if I had known about the concert!\n2. If only I can stay longer.\n3. If only we would have booked earlier.\n4. If only I was taller.\n5. If only I had know the answer.",
          { answer: "1. If only I had known about the concert!\n2. If only I could stay longer.\n3. If only we had booked earlier.\n4. If only I were taller.\n5. If only I had known the answer." },
        ),
        task(
          "speak-1",
          "Четыре восклицания «If only…!»",
          "speak",
          "~2 мин",
          "Произнеси вслух четыре эмоциональных предложения с If only: два — о прошлом (had + V3), одно — о настоящем (could / were), одно — о раздражающей ситуации (would).",
          { audio: ["If only I had started learning English earlier!", "If only I hadn't left my passport at home!", "If only I could speak Japanese!", "If only my computer would stop crashing!"] },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-05",
      title: "I wish или I hope: реальность и нереальность",
      summary: "Учимся различать реальную надежду (I hope) и нереальное желание (I wish) и не путать их формы.",
      blocks: [
        p(
          "I hope мы говорим о реальной, осуществимой возможности: I hope you have a great trip. — Надеюсь, поездка пройдёт отлично. После hope — обычное настоящее или будущее время. I wish — о нереальном, о том, что вряд ли случится или уже не случится: I wish I could go with you. — Жаль, что я не могу поехать с тобой. После wish — «сдвиг» времени назад: Past Simple или Past Perfect. Если ты просто желаешь человеку чего-то хорошего, тоже используется wish, но без глагола: I wish you good luck! / I wish you all the best!",
        ),
        table(
          ["Ситуация", "I hope (реально)", "I wish (нереально)"],
          [
            { cells: ["Погода завтра", "I hope it doesn't rain tomorrow.", "I wish it wouldn't rain — it's been raining all week."], audio: ["I hope it doesn't rain tomorrow.", "I wish it wouldn't rain."] },
            { cells: ["Экзамен", "I hope you pass the exam.", "I wish I could pass the exam without studying."] },
            { cells: ["Поездка", "I hope you have a great trip!", "I wish I could go with you."] },
            { cells: ["Встреча", "I hope to see you at the party.", "I wish I were at the party with you."] },
            { cells: ["Пожелание человеку", "—", "I wish you good luck! / I wish you all the best!"] },
          ],
        ),
        note(
          "Ошибки: I hope I had more free time ✗ (это нереальное желание — I wish I had more free time); I wish you have a nice weekend ✗ → I hope you have a nice weekend (реальная надежда) или I wish you a nice weekend (пожелание без глагола); I wish I can ✗ → I wish I could; I hope I would see you soon ✗ → I hope I will see you soon.",
        ),
        list([
          "I hope you feel better soon. — Надеюсь, ты скоро поправишься. (реально)",
          "I wish I felt better — I've had a headache all day. — Жаль, что я не чувствую себя лучше. (нереально)",
          "I'm dying to see the new series! — Я умираю от желания посмотреть новый сериал!",
          "I'm longing for the summer holidays. — Я очень жду летних каникул (тоскую по ним).",
          "I wish you every success in your new job! — Желаю тебе всяческих успехов на новой работе!",
        ]),
        quiz(
          [
            q("___ you have a great trip!", ["I wish", "I hope", "If only", "I wish to"], 1, "Реальная надежда: I hope you have a great trip!"),
            q("I ___ I could go with you, but I have to work.", ["hope", "wish", "wish to", "want"], 1, "Нереальное желание (я не могу поехать): I wish I could go."),
            q("I hope it ___ tomorrow — we're going hiking.", ["wouldn't rain", "doesn't rain", "didn't rain", "hadn't rained"], 1, "После hope — обычное настоящее время: I hope it doesn't rain."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Hope или wish?",
          "write",
          "~3 мин",
          "Выбери hope или wish и поставь глагол в правильную форму:\n1. I ___ you have a great trip! (have)\n2. I ___ I could go with you. (can)\n3. I ___ it doesn't rain tomorrow. (not / rain)\n4. I ___ I had more time for music. (have)\n5. I ___ to see you at the party. (see)\n6. I ___ you all the best! (no verb)",
          { answer: "1. hope — I hope you have a great trip!\n2. wish — I wish I could go with you.\n3. hope — I hope it doesn't rain tomorrow.\n4. wish — I wish I had more time for music.\n5. hope — I hope to see you at the party.\n6. wish — I wish you all the best!" },
        ),
        task(
          "check-1",
          "Исправь ошибки с hope и wish",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I hope I had more free time.\n2. I wish you have a nice weekend!\n3. I wish I can help you.\n4. I hope I would see you soon.",
          { answer: "1. I wish I had more free time.\n2. I hope you have a nice weekend! (или: I wish you a nice weekend!)\n3. I wish I could help you.\n4. I hope I will see you soon." },
        ),
        task(
          "speak-1",
          "Надежда или мечта?",
          "speak",
          "~2 мин",
          "Скажи вслух по два предложения с hope и wish о своей неделе: одно — реальная надежда, второе — нереальное желание.",
          { audio: ["I hope the weather is good at the weekend. I wish I could spend the whole weekend outdoors.", "I hope I pass my driving test. I wish I could drive without getting nervous.", "I hope my friends come to my birthday party. I wish my cousin could come too, but she lives abroad."] },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-06",
      title: "Would rather и It's (high) time: предпочтения и упрёки",
      summary: "Учимся говорить о предпочтениях (I'd rather…, I'd rather you…), упрекать (It's high time…) и правильно использовать prefer, preferable, preference.",
      blocks: [
        p(
          "Would rather выражает предпочтение в конкретной ситуации: I'd rather stay at home tonight. — Я бы лучше остался сегодня дома. Сравнение строится без to: I'd rather go by train than by plane. Если речь о чужом действии, после would rather ставится Past Simple: I'd rather you didn't smoke here. — Я бы предпочёл, чтобы ты здесь не курил. Конструкция It's (high) time + Past Simple звучит как упрёк: It's high time we booked the tickets. — Нам давно пора забронировать билеты.",
        ),
        table(
          ["Конструкция", "Схема", "Пример"],
          [
            { cells: ["Предпочтение", "would rather + V1", "I'd rather stay at home tonight."], audio: ["I'd rather stay at home tonight."] },
            { cells: ["Сравнение", "would rather + V1 + than + V1", "I'd rather go by train than by plane."], audio: ["I'd rather go by train than by plane."] },
            { cells: ["Чужое действие", "would rather + лицо + Past Simple", "I'd rather you didn't tell anyone."], audio: ["I'd rather you didn't tell anyone."] },
            { cells: ["Упрёк / пора", "It's high time + Past Simple", "It's high time we booked the tickets."], audio: ["It's high time we booked the tickets."] },
            { cells: ["Мягкий упрёк", "It's about time + Past Simple", "It's about time you started taking your studies seriously."] },
            { cells: ["Предпочтение (сущ./прил.)", "prefer / preferable / preference", "For long distances, the train is preferable to the car."] },
          ],
        ),
        note(
          "Ошибки: I'd rather to stay ✗ → I'd rather stay (после would rather — инфинитив без to); She'd rather go than to fly ✗ → than fly; I'd rather you don't smoke ✗ → I'd rather you didn't smoke; It's high time we book ✗ → It's high time we booked (Past Simple). Сравни: It's time to go / It's time for us to go (с инфинитивом) — It's high time we went (с Past Simple, упрёк).",
        ),
        list([
          "I'd rather not talk about it right now. — Я бы предпочёл не говорить об этом сейчас.",
          "I'd rather have tea than coffee, if you don't mind.",
          "Would you rather go out or stay in tonight? — Ты бы предпочёл куда-нибудь выйти или остаться дома?",
          "It's high time you had a proper holiday — you look exhausted.",
          "If it were up to me, we would leave on Friday. — Если бы решал я, мы бы уехали в пятницу.",
          "My preference would be to travel in September; prefer and preferable are more formal than would rather.",
        ]),
        quiz(
          [
            q("I'd rather ___ at home tonight than go to a noisy party.", ["to stay", "stay", "staying", "stayed"], 1, "После would rather — инфинитив без to: stay."),
            q("It's high time we ___ the tickets.", ["book", "booked", "will book", "to book"], 1, "После It's high time — Past Simple: booked."),
            q("I'd rather you ___ this to anyone.", ["don't mention", "didn't mention", "haven't mentioned", "not mention"], 1, "Чужое действие после would rather: Past Simple — didn't mention."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки: would rather / it's high time",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. I'd rather ___ (stay) at home tonight.\n2. I'd rather you ___ (not / tell) anyone.\n3. It's high time we ___ (leave).\n4. I'd rather ___ (go) by train than ___ (fly).\n5. It's about time you ___ (start) taking your studies seriously.",
          { answer: "1. stay\n2. didn't tell\n3. left\n4. go / fly\n5. started" },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I'd rather to stay at home.\n2. It's high time we book the tickets.\n3. I'd rather you don't smoke here.\n4. She'd rather go by train than to fly.\n5. It's high time you will start working properly.",
          { answer: "1. I'd rather stay at home.\n2. It's high time we booked the tickets.\n3. I'd rather you didn't smoke here.\n4. She'd rather go by train than fly.\n5. It's high time you started working properly." },
        ),
        task(
          "speak-1",
          "Мои предпочтения и упрёки себе",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения: два с I'd rather (одно — о себе, одно — о другом человеке) и два с It's high time.",
          { audio: ["I'd rather read a book than watch TV tonight.", "I'd rather you didn't borrow my things without asking.", "It's high time I started saving money for a car.", "It's high time we took a proper holiday."] },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-07",
      title: "Говорим о сожалениях, желаниях и предпочтениях",
      summary: "Практикуемся в живой речи: выражаем сожаление, утешаем собеседника и вежливо сообщаем о своих предпочтениях.",
      blocks: [
        p(
          "В разговоре важно не только правильно построить фразу, но и выбрать подходящую функцию. Сожалеем — I wish I had… / If only…; жалуемся и просим изменить ситуацию — I wish… would…; говорим о предпочтении — I'd rather…; мягко упрекаем — It's high time…; утешаем — Never mind, these things happen, you live and learn. Обрати внимание на интонацию: It's high time и I wish you would могут звучать грубо, если говорящий не улыбается и не смягчает фразу.",
        ),
        table(
          ["Функция", "Полезные фразы", "Пример"],
          [
            { cells: ["Сожаление о прошлом", "I wish I had… / I could kick myself for…", "I could kick myself for not applying earlier."], audio: ["I could kick myself for not applying earlier."] },
            { cells: ["Сильное сожаление", "If only…!", "If only I had listened to you!"] },
            { cells: ["Желание перемен", "I wish… would…", "I wish the rain would stop."] },
            { cells: ["Предпочтение", "I'd rather… / If it were up to me…", "I'd rather we met a bit later."], audio: ["I'd rather we met a bit later."] },
            { cells: ["Упрёк", "It's high time…", "It's high time you apologised."] },
            { cells: ["Утешение", "Never mind. / You live and learn. / It's no use crying over spilt milk.", "Never mind — you live and learn."], audio: ["Never mind — you live and learn."] },
            { cells: ["Сочувствие и совет", "Don't kick yourself. / Try to come to terms with it. / Make the best of it.", "Don't kick yourself — you did your best."] },
          ],
        ),
        note(
          "Как звучать вежливо: I'd rather you didn't… мягче, чем Don't…; It's high time… лучше говорить о себе (It's high time I went home), а не о собеседнике. Сожаления о прошлом уместно поддержать фразами Never mind, These things happen, You live and learn — но не стоит говорить человеку «It's no use crying over spilt milk», если ситуация действительно серьёзна.",
        ),
        list([
          "— I wish I hadn't sold my old guitar. — Never mind — you live and learn.",
          "— I failed my driving test again. — Don't kick yourself. You'll pass it next time.",
          "— I'd rather we didn't invite Tom. — Fair enough. Let's keep it small.",
          "— It's high time you came home. — I know, I know…",
          "— If only I had taken that job! — Well, it's no use crying over spilt milk. Try to make the best of what you have.",
        ]),
        quiz(
          [
            q("A friend says: «I failed my driving test again.» Which reply is the most supportive?", ["It's high time you stopped trying.", "Never mind — you live and learn.", "You should have known better than to try.", "If only you were a better driver."], 1, "Never mind — you live and learn — сочувствие и поддержка; остальные реплики звучат как упрёк."),
            q("Друг говорит: «I wish I hadn't sold my old car.» Какая реплика утешает и советует не жалеть о прошлом?", ["Kick yourself!", "It's no use crying over spilt milk.", "It's high time you sold it.", "You'd rather not."], 1, "It's no use crying over spilt milk — «слезами горю не поможешь»: утешение, а не упрёк."),
            q("Ты хочешь вежливо попросить коллегу не шуметь и выбираешь фразу: «I'd rather you ___ so loudly.»", ["don't talk", "didn't talk", "won't talk", "not talk"], 1, "Чужое действие после would rather: Past Simple — didn't talk."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Сочувствие и совет",
          "speak",
          "~3 мин",
          "Послушай три ситуации и ответь на каждую вслух: сначала посочувствуй (Never mind / Don't kick yourself / You live and learn), потом дай совет с I'd rather, It's high time или If only.",
          { audio: ["I wish I hadn't spent all my savings on that phone.", "I forgot my best friend's birthday again.", "I didn't get the job because I was too nervous at the interview."], answer: "Возможные ответы:\n1. Never mind — these things happen. It's high time you started saving again.\n2. Don't kick yourself. I'd rather you called her and apologised right now.\n3. You live and learn. If only you had practised more before the interview!" },
        ),
        task(
          "write-1",
          "Мини-диалог о сожалении",
          "write",
          "~4 мин",
          "Напиши короткий диалог (6–8 реплик) между двумя друзьями: один делится сожалением (I wish / If only), другой утешает (Never mind, you live and learn, no use crying over spilt milk) и даёт совет (I'd rather, It's high time).",
          { answer: "Образец:\n— I wish I hadn't quit my French classes last year.\n— Never mind — you live and learn. You can always start again.\n— If only I had finished the course! Now I can't speak a word.\n— Don't kick yourself. It's high time you signed up for a new course.\n— I'd rather you helped me choose one.\n— Sure. I'd rather we went together — I want to brush up my French too." },
        ),
        task(
          "listen-1",
          "Определи функцию фразы",
          "listen",
          "~2 мин",
          "Послушай четыре фразы и определи, что выражает каждая: сожаление о прошлом, раздражение, предпочтение или упрёк.",
          { audio: ["If only I had taken that job!", "I wish the neighbours would turn the music down.", "I'd rather we took the train.", "It's high time you apologised to her."], answer: "1. Сожаление о прошлом (If only + Past Perfect).\n2. Раздражение (I wish + would).\n3. Предпочтение (I'd rather).\n4. Упрёк (It's high time + Past Simple)." },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-08",
      title: "Три вещи, которые я хотел(а) бы изменить (5–6 предложений)",
      summary: "Собираем всё вместе и рассказываем о трёх изменениях в прошлом и настоящем по чёткому плану.",
      blocks: [
        p(
          "Рассказ о том, что хотелось бы изменить, строится по плану: одно изменение в характере или навыках (I wish I were more patient / I wish I could drive), одно — в прошлом (I wish I had started playing sports earlier), одно — в привычках или предпочтениях (I'd rather spend less time online / It's high time I started saving money). Добавь одно предложение о другом человеке — I wish my brother would stop… — и связку с выводом.",
        ),
        list(
          [
            "1) Настоящее (характер или навык): I wish I were more patient. / I wish I could draw well.",
            "2) Прошлое: I wish I had started playing sports earlier. / If only I hadn't been so shy at school.",
            "3) Привычка или предпочтение: It's high time I started saving money. / I'd rather spend less time online.",
            "4) Другой человек (по желанию): I wish my brother wouldn't borrow my things without asking.",
            "5) Вывод: In an ideal world… / If only… / Still, I'm trying to make the best of what I have.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            { cells: ["I wish I had more time for…", "жаль, что у меня мало времени на…", "I wish I had more time for reading."], audio: ["I wish I had more time for reading."] },
            { cells: ["I wish I could…", "жаль, что я не умею…", "I wish I could play the guitar."] },
            { cells: ["I wish I were more…", "вот бы я был более…", "I wish I were more organised."] },
            { cells: ["I wish I had…-ed", "жаль, что я не… (тогда)", "I wish I had learned to swim earlier."] },
            { cells: ["I'd rather… than…", "я бы лучше…, чем…", "I'd rather cook at home than order fast food."] },
            { cells: ["It's high time I…", "мне давно пора…", "It's high time I went to bed earlier."] },
          ],
        ),
        note(
          "Чтобы рассказ не превратился в четыре одинаковых I wish, чередуй конструкции: If only…, It's high time…, I'd rather…, I wish… would…. И помни о времени: о прошлом — had + V3, о настоящем — Past Simple / could / were, о раздражении — would. После It's high time — обязательно Past Simple.",
        ),
        quiz(
          [
            q("I wish I ___ more time for reading.", ["have", "had", "would have", "will have"], 1, "Сожаление о настоящем: I wish + Past Simple — had."),
            q("It's high time I ___ saving money.", ["start", "started", "will start", "to start"], 1, "После It's high time — Past Simple: started."),
            q("Какое предложение лучше всего рассказывает о том, что хотелось бы изменить в прошлом?", ["I wish I had started playing sports earlier.", "I wish my brother would stop borrowing my things.", "I'd rather stay at home.", "I hope I will have time to read."], 0, "Именно первое выражает сожаление о прошлом: I wish + Past Perfect (had started)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ «Три вещи, которые я хотел(а) бы изменить»",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о трёх вещах, которые хотел(а) бы изменить: одну — в настоящем (характер или навык), одну — в прошлом, одну — в привычках или предпочтениях. Используй I wish, If only, It's high time и I'd rather.",
          { answer: "Образец: First, I wish I were more patient with my family. I also wish I could play the guitar. Second, I wish I had started playing sports earlier — I would be much fitter now. If only I hadn't been so shy at school. Finally, it's high time I started saving money, and I'd rather spend less time on my phone. In an ideal world, I would have more free time for all of these things." },
        ),
        task(
          "speak-1",
          "Расскажи о трёх изменениях",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая. Обрати внимание на интонацию: сожаления о прошлом — с грустью, I'd rather — спокойно и вежливо.",
          { audio: ["I wish I were more patient with my family.", "I wish I had started playing sports earlier.", "It's high time I started saving money.", "In an ideal world, I would have more free time."] },
        ),
        task(
          "check-1",
          "Найди ошибки в рассказе",
          "check",
          "~3 мин",
          "В тексте пять ошибок. Найди и исправь их:\n1. I wish I am more confident.\n2. I wish I had went to art school.\n3. It's high time I start learning to drive.\n4. I'd rather to stay at home than to go out.\n5. I wish my brother would stops borrowing my laptop.",
          { answer: "1. I wish I were more confident.\n2. I wish I had gone to art school.\n3. It's high time I started learning to drive.\n4. I'd rather stay at home than go out.\n5. I wish my brother would stop borrowing my laptop." },
        ),
      ],
    },
    {
      itemId: "b2a-wish-if-only-09",
      title: "Пишу текст «Если бы только…»",
      summary: "Пишем короткий эмоциональный текст из 5–6 предложений с If only, I wish и условными конструкциями.",
      blocks: [
        p(
          "Текст «Если бы только…» — это маленькая история о моменте, который хотелось бы переиграть. В нём есть завязка (что произошло), сильное сожаление (If only I had…), последствия (I would have… / I could have…) и выход в настоящее (I wish I… now / It's high time I…). Объём — 5–6 предложений, и в каждом должна быть эмоция, а не просто сухая формула.",
        ),
        list(
          [
            "1) Завязка: Last summer I had a chance to go to an English camp, but I said no.",
            "2) Сильное сожаление: If only I had said yes! / If only I had known how much fun it would be!",
            "3) Следствие в прошлом: I would have made friends from all over the world. I could have practised my English every day.",
            "4) Ещё одно сожаление: I wish I hadn't been so shy.",
            "5) Взгляд в настоящее: I wish I were braver now. It's high time I started saying «yes» to new opportunities.",
            "6) Вывод: You live and learn — next time I'll make the best of every chance.",
          ],
          true,
        ),
        table(
          ["Что хотим сказать", "Английская фраза", "Пример"],
          [
            { cells: ["Если бы только я не…", "If only I hadn't + V3", "If only I hadn't been so shy!"], audio: ["If only I hadn't been so shy!"] },
            { cells: ["Жаль, что я не…", "I wish I had + V3", "I wish I had talked to more people."], audio: ["I wish I had talked to more people."] },
            { cells: ["Я бы тогда…", "I would have + V3", "I would have made new friends."] },
            { cells: ["Я мог(ла) бы тогда…", "I could have + V3", "I could have practised my English."] },
            { cells: ["Мне давно пора…", "It's high time I + Past Simple", "It's high time I started saying «yes»."] },
            { cells: ["Жаль, что я не такой сейчас", "I wish I were… now", "I wish I were braver now."] },
          ],
        ),
        note(
          "Проверь себя перед сдачей: 1) после If only и I wish в прошлом — Past Perfect (had + V3), а не would have; 2) в следствии — would have / could have + V3; 3) если появилось now или today, значит, следствие в настоящем и нужен would + V1; 4) после It's high time — Past Simple; 5) восклицательный знак уместен после If only, но не в каждом предложении.",
        ),
        quiz(
          [
            q("If only I ___ so shy at the party! I wish I had talked to more people.", ["weren't", "hadn't been", "wouldn't be", "didn't be"], 1, "Сожаление о прошлом (at the party): If only + Past Perfect — hadn't been."),
            q("I wish I ___ to more people at the party.", ["talked", "had talked", "would talk", "talk"], 1, "Сожаление о прошлом: I wish + Past Perfect — had talked."),
            q("Какое заключение лучше всего подходит для текста «Если бы только…»?", ["In conclusion, I'm trying to make the best of what I have and to live and learn.", "I went to the party with my friends.", "If only I hadn't been so shy at the party!", "My friends are very kind."], 0, "Заключение подводит итог и смотрит вперёд; остальные варианты — факт, сожаление или общая фраза."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Если бы только…»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о моменте в прошлом, который хотелось бы переиграть. Следуй плану: завязка → If only + Past Perfect → следствие (would have / could have) → ещё одно сожаление → взгляд в настоящее → вывод. Используй не меньше трёх разных конструкций из урока.",
          { answer: "Образец: Last summer I had a chance to go to an English camp, but I said no because I was too shy. If only I had said yes! I would have made friends from all over the world, and I could have practised my English every day. I also wish I hadn't listened to my fears. Now I wish I were braver, and it's high time I started saying «yes» to new opportunities. You live and learn — next time I'll make the best of every chance." },
        ),
        task(
          "speak-1",
          "Расскажи текст по памяти",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая. Постарайся передать эмоцию: If only произноси с восклицательной интонацией, а вывод — спокойно и уверенно.",
          { audio: ["If only I had said yes!", "I would have made friends from all over the world.", "I wish I hadn't listened to my fears.", "It's high time I started saying yes to new opportunities."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый вариант на другую тему («Если бы только я не бросил(а) музыку…»), сохранив план и используя не меньше двух предложений с If only + Past Perfect.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
