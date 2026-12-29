// Урок B2.1 · Тема «Third Conditional и mixed conditionals» (third-conditional).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const THIRD_CONDITIONAL_LESSON: CourseLesson = {
  slug: "third-conditional",
  title: "Third Conditional и mixed conditionals",
  subtitle:
    "Говорим о нереальном прошлом: Third Conditional, mixed conditionals, союзы условия и тексты о том, что могло бы быть иначе.",
  sections: [
    {
      itemId: "b2a-third-conditional-01",
      title: "Нереальное прошлое: If + Past Perfect, would have + V3",
      summary: "Разбираем форму и значение Third Conditional: условие в прошлом, которое уже нельзя изменить, и его воображаемое следствие.",
      blocks: [
        p(
          "Third Conditional описывает нереальную ситуацию в прошлом: условие не выполнилось (или, наоборот, выполнилось), поэтому и следствие осталось только в воображении. Мы как будто переписываем прошлое: If I had known about the concert, I would have bought tickets. — Если бы я знал о концерте, я бы купил билеты (но я не знал и не купил). Время изменить нельзя, поэтому такие предложения часто звучат как сожаление или упрёк.",
        ),
        table(
          ["Часть предложения", "Форма", "Пример"],
          [
            { cells: ["Условие (if-clause)", "If + Past Perfect (had + V3)", "If I had known about the concert…"], audio: ["If I had known about the concert"] },
            { cells: ["Следствие (main clause)", "would have + V3", "…I would have bought tickets."], audio: ["I would have bought tickets."] },
            { cells: ["Отрицание", "hadn't + V3 / wouldn't have + V3", "If they hadn't invited us, we wouldn't have gone."], audio: ["If they hadn't invited us, we wouldn't have gone."] },
            { cells: ["Вопрос", "Would + подлежащее + have + V3…?", "Would you have helped if I had asked?"], audio: ["Would you have helped if I had asked?"] },
            { cells: ["Порядок частей", "следствие + if-clause (без запятой)", "I would have bought tickets if I had known."], audio: ["I would have bought tickets if I had known."] },
            { cells: ["Краткая форма", "would've / wouldn't have (в речи)", "I would've called you."], audio: ["I would've called you."] },
          ],
        ),
        note(
          "Три главные ошибки: 1) в условной части нельзя ставить would — If I had known… (не If I would have known…); 2) после had нужен V3 (третья форма), а не Past Simple — If she had known… (не had knew); 3) в следствии would have + V3, а не would had — I would have told you (не would had told).",
        ),
        list([
          "If he had told the truth, I would have forgiven him. — Если бы он сказал правду, я бы его простил.",
          "If we had left earlier, we would have caught the train. — Если бы мы вышли раньше, мы бы успели на поезд.",
          "If I had seen you at the station, I would have said hello. — Если бы я увидел тебя на вокзале, я бы поздоровался.",
          "В неформальной речи would have часто звучит как «would've» /ˈwʊdəv/, а в письме сокращается до I'd have…",
          "В книжной речи if можно опустить и вынести had вперёд: Had I known… = If I had known…",
        ]),
        quiz(
          [
            q("If I ___ about the concert earlier, I would have bought tickets.", ["knew", "had known", "have known", "would know"], 1, "В условной части Third Conditional — Past Perfect: had known."),
            q("If she had studied harder, she ___ the exam.", ["would pass", "would have passed", "had passed", "will pass"], 1, "Следствие в прошлом: would have + V3 — would have passed."),
            q("Какое предложение описывает нереальную ситуацию в прошлом (Third Conditional)?", ["If I had more time, I would learn to surf.", "If we had left earlier, we would have caught the train.", "If it rains, we will stay at home.", "If I were you, I would apologise."], 1, "Только во втором предложении условие в Past Perfect (had left), а следствие — would have caught: речь о нереальном прошлом."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в Third Conditional",
          "write",
          "~3 мин",
          "Поставь глаголы в правильную форму:\n1. If I ___ (know) about the concert, I would have bought tickets.\n2. If she ___ (not / miss) the bus, she would have arrived on time.\n3. We ___ (catch) the train if we had left earlier.\n4. If they had invited us, we ___ (come) to the party.\n5. He wouldn't have made that mistake if he ___ (read) the instructions.",
          { answer: "1. had known\n2. hadn't missed\n3. would have caught\n4. would have come\n5. had read" },
        ),
        task(
          "speak-1",
          "Что было бы, если бы…",
          "speak",
          "~2 мин",
          "Закончи вслух четыре предложения о себе, используя структуру If + Past Perfect, would have + V3. Следи за третьей формой глагола.",
          { audio: ["If I had been born in another city, I would have grown up differently.", "If I hadn't started learning English, I wouldn't have met my best friend.", "If I had gone to bed earlier last night, I would have felt better this morning.", "If I had known about this course a year ago, I would have joined it earlier."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If I would have known, I would have helped you.\n2. If she had knew the answer, she would have told us.\n3. He would have came if we had invited him.\n4. If we would have left earlier, we would have caught the train.",
          { answer: "1. If I had known, I would have helped you.\n2. If she had known the answer, she would have told us.\n3. He would have come if we had invited him.\n4. If we had left earlier, we would have caught the train." },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-02",
      title: "Утверждения, отрицания и вопросы",
      summary: "Учимся строить отрицательные и вопросительные предложения в Third Conditional и давать краткие ответы.",
      blocks: [
        p(
          "В утверждении схема такая: If + подлежащее + had + V3, подлежащее + would have + V3. Отрицание строится с помощью hadn't в условии и wouldn't have в следствии: If she hadn't missed the bus, she wouldn't have been late. В вопросе would выносится перед подлежащим, а условная часть остаётся в Past Perfect: Would you have helped if I had asked?",
        ),
        table(
          ["Тип предложения", "Схема", "Пример"],
          [
            { cells: ["Утверждение", "If + Past Perfect, would have + V3", "If they had offered me the job, I would have accepted it."], audio: ["If they had offered me the job, I would have accepted it."] },
            { cells: ["Отрицание в условии", "If + hadn't + V3, …", "If she hadn't missed the bus, she wouldn't have been late."], audio: ["If she hadn't missed the bus, she wouldn't have been late."] },
            { cells: ["Отрицание в следствии", "… wouldn't have + V3", "I wouldn't have known about the sale if you hadn't told me."], audio: ["I wouldn't have known about the sale if you hadn't told me."] },
            { cells: ["Общий вопрос", "Would + подлежащее + have + V3…?", "Would you have helped if I had asked?"], audio: ["Would you have helped if I had asked?"] },
            { cells: ["Вопрос с вопросительным словом", "What / Where / How + would + подлежащее + have + V3…?", "What would you have done in my place?"], audio: ["What would you have done in my place?"] },
            { cells: ["Краткий ответ", "Yes, … would. / No, … wouldn't.", "— Would she have come? — Yes, she would."], audio: ["Would she have come? Yes, she would."] },
          ],
        ),
        note(
          "В вопросе и отрицании глагол остаётся в третьей форме: Would you have taken the job? (не Would you have took…), I wouldn't have gone there (не wouldn't have went). Если вопрос задаётся к подлежащему, порядок слов другой: Who would have helped us? — Кто бы нам помог?",
        ),
        list([
          "— Would you have helped if I had asked? — Of course I would have!",
          "— Would they have won if they had practised more? — Maybe. But they didn't.",
          "What would you have said if you had been in her place? — I would have said nothing.",
          "She wouldn't have believed the story if she hadn't seen it with her own eyes.",
          "How would you have felt if you had lost your passport abroad?",
        ]),
        quiz(
          [
            q("If she hadn't missed the bus, she ___ late for the interview.", ["wouldn't have been", "wouldn't be", "hadn't been", "won't have been"], 0, "Отрицательное следствие в прошлом: wouldn't have + V3 — wouldn't have been."),
            q("___ you have helped me if I had asked you?", ["Would", "Did", "Had", "Were"], 0, "Общий вопрос в Third Conditional начинается с would: Would you have helped…?"),
            q("Ты хочешь вежливо спросить: «Ты бы помог, если бы я попросил?» Выбери грамматически верный вопрос.", ["Would you have helped if I had asked?", "Would you helped if I had asked?", "Would you have help if I asked?", "Did you would have helped if I asked?"], 0, "Схема: Would + you + have + helped + if I had asked? В условной части — Past Perfect."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы в Third Conditional",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. you / help / me / if I had asked ?\n2. what / you / do / if you had seen the accident ?\n3. she / take / the job / if they had offered it ?\n4. where / you / go / if you had had a free year ?",
          { answer: "1. Would you have helped me if I had asked?\n2. What would you have done if you had seen the accident?\n3. Would she have taken the job if they had offered it?\n4. Where would you have gone if you had had a free year?" },
        ),
        task(
          "speak-1",
          "Ответь на вопросы",
          "speak",
          "~2 мин",
          "Послушай вопросы и ответь на каждый вслух сначала кратко (Yes, I would. / No, I wouldn't.), а потом полным предложением.",
          { audio: ["Would you have helped a stranger if they had asked you for money?", "Would you have taken the job if they had offered it to you last year?", "What would you have done if you had missed your flight?", "Would you have told your parents if you had failed the test?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки в вопросах и отрицаниях",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. She wouldn't have went to the party.\n2. Would you have took the job?\n3. Would they had come if we had called them?\n4. What you would have done in my place?",
          { answer: "1. She wouldn't have gone to the party.\n2. Would you have taken the job?\n3. Would they have come if we had called them?\n4. What would you have done in my place?" },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-03",
      title: "Сожаления и упущенные возможности",
      summary: "Учимся выражать сожаление о прошлом: could have, might have, missed opportunity, in hindsight, make up for и другие полезные фразы.",
      blocks: [
        p(
          "Third Conditional — главный способ пожалеть о прошлом. Чтобы точнее передать оттенок, меняем глагол в следствии: would have + V3 — результат, could have + V3 — была возможность или способность (но мы ею не воспользовались), might have + V3 — была вероятность (возможно, и случилось бы). Сравни: If we had left earlier, we could have caught the train. — Если бы мы вышли раньше, мы могли бы успеть на поезд (такая возможность была).",
        ),
        table(
          ["Конструкция", "Оттенок", "Пример"],
          [
            { cells: ["would have + V3", "результат", "If I had accepted the offer, I would have moved to Canada."], audio: ["If I had accepted the offer, I would have moved to Canada."] },
            { cells: ["could have + V3", "была возможность / способность", "We could have caught the train if we had left earlier."], audio: ["We could have caught the train if we had left earlier."] },
            { cells: ["might have + V3", "вероятность, неуверенность", "If I had known you were in town, I might have called you."], audio: ["If I had known you were in town, I might have called you."] },
            { cells: ["should have + V3", "упрёк, критика", "I should have booked the tickets earlier."], audio: ["I should have booked the tickets earlier."] },
            { cells: ["if only / I wish + Past Perfect", "сильное сожаление", "If only I had listened to your advice!"], audio: ["If only I had listened to your advice!"] },
          ],
        ),
        note(
          "Конструкции couldn't have + V3 тоже полезны: I couldn't have done it without you. — Я бы не смог сделать это без тебя. А вот после could have глагол всегда в третьей форме: could have gone (не could have went), could have been (не could have was).",
        ),
        list([
          "in hindsight / with hindsight / in retrospect — по прошествии времени, задним умом: In hindsight, I should have taken the job.",
          "a missed opportunity — упущенная возможность: Not applying for that scholarship was a missed opportunity.",
          "to look back on — вспоминать, оглядываться на: Looking back on it, I could have handled the situation better.",
          "to turn back the clock — повернуть время вспять: If I could turn back the clock, I would have studied architecture.",
          "to make up for — наверстать, компенсировать: Now I'm trying to make up for the years I wasted.",
          "to make amends (for) — загладить вину: He wrote to her to make amends for what he had said.",
        ]),
        quiz(
          [
            q("If we had left earlier, we ___ the train. (у нас была возможность успеть)", ["could have caught", "can catch", "could catch", "had caught"], 0, "could have + V3 передаёт упущенную возможность в прошлом: could have caught."),
            q("Not applying for that job was a missed ___.", ["opportunity", "hindsight", "purpose", "attempt"], 0, "Устойчивое сочетание: a missed opportunity — упущенная возможность."),
            q("In hindsight, I ___ have booked the tickets earlier.", ["should", "must", "can", "will"], 0, "should have + V3 — упрёк себе, сожаление о том, что надо было сделать раньше."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с could have и might have",
          "write",
          "~3 мин",
          "Перепиши предложения в Third Conditional, используя подсказку:\n1. We didn't leave earlier, so we didn't catch the train. (возможность) → If we had left earlier, …\n2. I didn't know you were ill, so I didn't visit you. (вероятность) → If I had known you were ill, …\n3. She didn't see the sign, so she didn't turn left. (возможность) → …\n4. He didn't ask for help, so he didn't finish on time. (вероятность) → …",
          { answer: "1. If we had left earlier, we could have caught the train.\n2. If I had known you were ill, I might have visited you.\n3. If she had seen the sign, she could have turned left.\n4. If he had asked for help, he might have finished on time." },
        ),
        task(
          "speak-1",
          "Три сожаления о прошлом",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, о которых жалеешь. Используй If I had…, could have, in hindsight или a missed opportunity.",
          { audio: ["If I had started playing sport earlier, I could have become really good at it.", "In hindsight, not taking that trip was a missed opportunity.", "If only I had listened to my parents!", "Looking back on my school years, I could have studied much harder."] },
        ),
        task(
          "listen-1",
          "Услышь сожаление",
          "listen",
          "~2 мин",
          "Послушай три предложения. Определи, какое из них выражает сожаление об упущенной возможности, какое — упрёк другому человеку, а какое — просто констатацию факта.",
          { audio: ["If I had taken that course, I could have found a better job.", "You should have told me the truth!", "She had already left when I called her."], answer: "1. Сожаление об упущенной возможности (could have found).\n2. Упрёк другому человеку (should have told).\n3. Констатация факта в прошлом (Past Perfect, не условное предложение)." },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-04",
      title: "Mixed conditionals: прошлое условие → настоящее следствие",
      summary: "Соединяем нереальное условие в прошлом с результатом в настоящем: If I had studied medicine, I would be a doctor now.",
      blocks: [
        p(
          "В реальной речи прошлое часто влияет на настоящее. Чтобы это показать, мы берём условие из Third Conditional (If + Past Perfect), а следствие — из Second Conditional (would + инфинитив): If I had studied medicine, I would be a doctor now. — Если бы я тогда выучился на врача, я бы сейчас был врачом. Условие уже в прошлом, а результат виден сегодня.",
        ),
        table(
          ["Смысл", "Условие", "Следствие", "Пример"],
          [
            { cells: ["Прошлое → настоящее", "If + Past Perfect", "would + V1", "If I had taken that job in London, I would live there now."], audio: ["If I had taken that job in London, I would live there now."] },
            { cells: ["Прошлое → настоящее", "If + Past Perfect", "would be + …", "If she hadn't moved abroad, she would be here with us today."], audio: ["If she hadn't moved abroad, she would be here with us today."] },
            { cells: ["Прошлое → настоящее", "If + Past Perfect", "could / might + V1", "If I had learned Spanish, I could work in Madrid now."], audio: ["If I had learned Spanish, I could work in Madrid now."] },
            { cells: ["Прошлое → настоящее", "If + hadn't + V3", "wouldn't + V1", "If he hadn't been so rude, we wouldn't have a problem now."] },
          ],
        ),
        note(
          "Маркеры настоящего — now, today, at the moment, these days, still — подсказывают, что следствие относится к настоящему и нужен would + инфинитив, а не would have + V3. Сравни: If I had taken the job, I would have moved to London (тогда) — If I had taken the job, I would live in London now (сейчас).",
        ),
        list([
          "If I had been born in another country, my life would be completely different today.",
          "If she had studied English at school, she wouldn't need a translator now.",
          "If we hadn't bought this flat ten years ago, we couldn't afford it today.",
          "If he had listened to the doctor, he wouldn't be in hospital now.",
          "If I hadn't broken my leg last month, I would be playing football with you tonight.",
        ]),
        quiz(
          [
            q("If I had studied medicine, I ___ a doctor now.", ["would be", "would have been", "will be", "am"], 0, "Следствие в настоящем (now) → would + инфинитив: would be."),
            q("If I had taken that job in London, I ___ there now.", ["would live", "would have lived", "lived", "will live"], 0, "Прошлое условие (had taken) + настоящее следствие (now) → would live."),
            q("Какое предложение — mixed conditional «прошлое условие → настоящее следствие»?", ["If I had known you were in town, I would have called you.", "If I had known you were in town, I would call you now.", "If I knew you were in town, I would call you.", "If I know you are in town, I will call you."], 1, "Условие в прошлом (had known), а следствие в настоящем (now) — значит, нужен would + инфинитив: would call."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй предложения в mixed conditionals",
          "write",
          "~3 мин",
          "Соедини две мысли в одно mixed conditional «прошлое условие → настоящее следствие»:\n1. I didn't ask her name. I don't know it now. → If I had asked her name, …\n2. He didn't study English at school. He doesn't speak it now. → …\n3. We didn't buy a flat in 2015. We can't afford one now. → …\n4. She missed the training. She isn't ready for the match today. → …",
          { answer: "1. If I had asked her name, I would know it now.\n2. If he had studied English at school, he would speak it now.\n3. If we had bought a flat in 2015, we could afford one now.\n4. If she hadn't missed the training, she would be ready for the match today." },
        ),
        task(
          "check-1",
          "Найди ошибки в mixed conditionals",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If I had taken that job, I would have been in London now.\n2. If she had known your address, she will write to you now.\n3. If I would have studied medicine, I would be a doctor now.\n4. If he has taken the offer, he would be rich today.",
          { answer: "1. If I had taken that job, I would be in London now.\n2. If she had known your address, she would write to you now.\n3. If I had studied medicine, I would be a doctor now.\n4. If he had taken the offer, he would be rich today." },
        ),
        task(
          "speak-1",
          "Прошлое, которое изменило настоящее",
          "speak",
          "~2 мин",
          "Составь вслух четыре mixed conditional о своей жизни: как одно событие в прошлом изменило то, что у тебя есть сейчас.",
          { audio: ["If I hadn't moved to this city, I would live somewhere much quieter now.", "If I had chosen a different university, I would have a different job today.", "If I had never met my best friend, I wouldn't be the person I am today.", "If I hadn't started learning English, I couldn't watch films in the original now."] },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-05",
      title: "Mixed conditionals: настоящее условие → прошлое следствие",
      summary: "Строим предложения, где нереальное условие относится к настоящему, а следствие — к прошлому: If I were braver, I would have spoken to her.",
      blocks: [
        p(
          "Второй тип mixed conditional работает наоборот: условие описывает то, что нереально сейчас (If + Past Simple, с be — were для всех лиц), а следствие относится к прошлому (would have + V3). If I were braver, I would have spoken to her at the party. — Если бы я был смелее (вообще, по характеру), я бы тогда на вечеринке подошёл к ней. Сейчас я не такой смелый, и из-за этого тогда всё вышло иначе.",
        ),
        table(
          ["Смысл", "Условие", "Следствие", "Пример"],
          [
            { cells: ["Настоящее → прошлое", "If + Past Simple", "would have + V3", "If I were braver, I would have spoken to her at the party."], audio: ["If I were braver, I would have spoken to her at the party."] },
            { cells: ["Настоящее → прошлое", "If + didn't / weren't", "wouldn't have + V3", "If he weren't so stubborn, he wouldn't have argued with the boss."], audio: ["If he weren't so stubborn, he wouldn't have argued with the boss."] },
            { cells: ["Настоящее → прошлое", "If + Past Simple", "could have + V3", "If she spoke French, she could have got that job in Paris."], audio: ["If she spoke French, she could have got that job in Paris."] },
            { cells: ["Настоящее → прошлое", "If + were", "might have + V3", "If I were more organised, I might have remembered your birthday."] },
          ],
        ),
        note(
          "С глаголом be в настоящем условии используем were для всех лиц: If I were…, If he were…, If we were… В разговорной речи можно услышать was с I / he / she, но на экзамене и в письменной речи правильнее were. Не путай: If he were braver… — о характере сейчас, If he had been braver… — о прошлом.",
        ),
        list([
          "If I were more patient, I wouldn't have shouted at the children yesterday.",
          "If she didn't have a fear of flying, she would have come with us to Italy.",
          "If you were a bit more careful, you wouldn't have lost your wallet.",
          "If we lived closer to the station, we could have walked there instead of taking a taxi.",
          "Сравни: If I were you, I would have accepted that offer. — На твоём месте я бы тогда согласился.",
        ]),
        quiz(
          [
            q("If I were braver, I ___ to her at the party.", ["would have spoken", "would speak", "spoke", "will speak"], 0, "Условие о настоящем (were), а следствие — о прошлом (at the party): would have + V3."),
            q("If he ___ afraid of flying, he would have travelled to Japan.", ["weren't", "hadn't been", "isn't", "didn't"], 0, "Настоящее условие о характере: weren't (were + not). Hadn't been — это нереальное условие в прошлом."),
            q("Какое предложение верно передаёт смысл «Если бы я не боялась воды, я бы тогда нырнула»?", ["If I weren't afraid of water, I would have dived.", "If I hadn't been afraid of water, I would dive.", "If I am not afraid of water, I would have dived.", "If I weren't afraid of water, I would dive."], 0, "Страх воды — это настоящее условие (weren't afraid), а нырок остался в прошлом (would have dived)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини настоящее условие с прошлым следствием",
          "write",
          "~3 мин",
          "Составь одно mixed conditional из двух предложений:\n1. I'm not good at maths. I didn't pass the test. → If I were better at maths, …\n2. She doesn't have a driving licence. She didn't rent a car. → …\n3. We don't live near the sea. We didn't go swimming every day. → …\n4. He isn't interested in art. He didn't visit the gallery. → …",
          { answer: "1. If I were better at maths, I would have passed the test.\n2. If she had a driving licence, she would have rented a car.\n3. If we lived near the sea, we would have gone swimming every day.\n4. If he were interested in art, he would have visited the gallery." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. If I was braver, I would have spoken to her.\n2. If he didn't be afraid of heights, he would have climbed that mountain last year.\n3. If she would be more careful, she wouldn't have made that mistake.\n4. If we didn't miss the bus, we would have arrived earlier.",
          { answer: "1. If I were braver, I would have spoken to her.\n2. If he weren't afraid of heights, he would have climbed that mountain last year.\n3. If she were more careful, she wouldn't have made that mistake.\n4. If we hadn't missed the bus, we would have arrived earlier." },
        ),
        task(
          "speak-1",
          "Характер и прошлое",
          "speak",
          "~2 мин",
          "Скажи вслух четыре предложения о себе: как черта характера или привычка в настоящем повлияла на прошлое. Начни с If I were… или If I didn't…",
          { audio: ["If I were braver, I would have tried bungee jumping last summer.", "If I didn't get nervous so easily, I would have spoken better at the interview.", "If I were more organised, I wouldn't have missed my friend's birthday.", "If I spoke English fluently, I would have taken that course in London."] },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-06",
      title: "Second или Third Conditional: чувствуем разницу",
      summary: "Сравниваем second и third conditional по форме и смыслу и учимся не путать «сейчас» и «тогда».",
      blocks: [
        p(
          "Second и third conditional похожи: оба описывают нереальное. Но второй — это нереальное настоящее или будущее (If I had more time, I would learn to surf), а третий — нереальное прошлое (If I had had more time, I would have learned to surf). Разница в форме всего в одном слове had, но смысл меняется полностью: в первом случае речь о том, чего нет сейчас, во втором — о том, чего не случилось тогда.",
        ),
        table(
          ["Тип", "Условие", "Следствие", "Время", "Пример"],
          [
            { cells: ["Second Conditional", "If + Past Simple", "would + V1", "настоящее / будущее", "If I had more time, I would learn to surf."], audio: ["If I had more time, I would learn to surf."] },
            { cells: ["Third Conditional", "If + Past Perfect", "would have + V3", "прошлое", "If I had had more time, I would have learned to surf."], audio: ["If I had had more time, I would have learned to surf."] },
            { cells: ["Mixed (прошлое → настоящее)", "If + Past Perfect", "would + V1", "прошлое → настоящее", "If I had learned to surf last summer, I would be ready for the trip now."], audio: ["If I had learned to surf last summer, I would be ready for the trip now."] },
            { cells: ["Mixed (настоящее → прошлое)", "If + Past Simple", "would have + V3", "настоящее → прошлое", "If I were braver, I would have tried surfing in Portugal."] },
          ],
        ),
        note(
          "У глагола have в Past Perfect форма had had: If I had had more time… Первое had — вспомогательный глагол, второе — смысловой. В разговорной речи это звучит как /ˈhædəd/ или сокращается: If I'd had more time… Ошибка «If I would have more time» невозможна: would не ставится в условную часть.",
        ),
        list([
          "Сейчас: If I lived near the mountains, I would go skiing every weekend. — Если бы я жил рядом с горами (сейчас), я бы каждые выходные катался на лыжах.",
          "Тогда: If I had lived near the mountains as a child, I would have learned to ski. — Если бы я жил рядом с горами в детстве, я бы научился кататься.",
          "Сейчас: If she spoke Chinese, she would work in Shanghai. — Она не говорит по-китайски.",
          "Тогда: If she had spoken Chinese, she would have got that job in Shanghai. — Она не говорила по-китайски и не получила ту работу.",
          "Подсказки времени: now, today, usually → second; last year, at school, then, when I was ten → third.",
        ]),
        quiz(
          [
            q("If I had more time, I ___ to surf. (сейчас)", ["would learn", "would have learned", "learned", "will learn"], 0, "Речь о настоящем: Second Conditional — would + инфинитив (would learn)."),
            q("If I had had more time, I ___ to surf. (тогда)", ["would learn", "would have learned", "had learned", "would have learn"], 1, "Речь о прошлом: Third Conditional — would have + V3 (would have learned)."),
            q("В каком предложении действие относится к прошлому?", ["If I spoke Spanish, I would work in Madrid.", "If I had spoken Spanish, I would have worked in Madrid.", "If I speak Spanish, I will work in Madrid.", "If I were in Madrid, I would work there."], 1, "Только здесь и условие, и следствие в прошлом: had spoken / would have worked."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Second или Third? Раскрой скобки",
          "write",
          "~3 мин",
          "Выбери правильную форму, ориентируясь на смысл:\n1. If I ___ (have) more free time, I would learn to play the guitar.\n2. If I ___ (have) more free time last year, I would have learned to play the guitar.\n3. If she ___ (not / be) so busy, she would have come to the party last night.\n4. If she ___ (not / be) so busy, she would come to the party tonight.\n5. If we ___ (live) closer, we would walk to the cinema.\n6. If we ___ (live) closer, we would have walked to the cinema yesterday.",
          { answer: "1. had\n2. had had\n3. hadn't been\n4. weren't\n5. lived\n6. had lived" },
        ),
        task(
          "speak-1",
          "Сейчас и тогда",
          "speak",
          "~2 мин",
          "Для каждой пары скажи вслух два предложения о себе: одно про сейчас (Second Conditional), другое — про прошлое (Third Conditional).",
          { audio: ["If I had more free time, I would learn to draw. If I had had more free time last year, I would have learned to draw.", "If I lived in a big city, I would go to concerts every week. If I had lived in a big city as a student, I would have gone to concerts every week.", "If I knew Italian, I would watch films without subtitles. If I had known Italian last summer, I would have understood the locals."] },
        ),
        task(
          "check-1",
          "Объясни разницу",
          "check",
          "~2 мин",
          "Прочитай пары предложений и объясни по-русски, чем они различаются:\n1. If I had more time, I would learn to surf. — If I had had more time, I would have learned to surf.\n2. If she weren't so shy, she would talk to him. — If she hadn't been so shy, she would have talked to him.",
          { answer: "1. Первое — Second Conditional: времени нет сейчас, поэтому речь о нереальном настоящем. Второе — Third Conditional: времени не было тогда (например, в отпуске), поэтому речь о нереальном прошлом.\n2. Первое: она стеснительная сейчас, поэтому не заговаривает с ним (настоящее). Второе: она постеснялась в прошлом, поэтому тогда не заговорила (прошлое)." },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-07",
      title: "Союзы условия: unless, provided that, as long as, suppose",
      summary: "Расширяем набор условных союзов и учимся правильно строить предложения с unless, provided that, as long as, suppose и even if.",
      blocks: [
        p(
          "Условие можно ввести не только словом if. Союзы unless (если не), provided that / providing that (при условии что), as long as (при условии что, пока), on condition that (при условии что), suppose / supposing (предположим, что), only if (только если), even if (даже если), whether or not (независимо от того) делают речь точнее и формальнее. Главное правило: после них в придаточной части не ставим will / would — только Present или Past Simple.",
        ),
        table(
          ["Союз", "Значение", "Пример"],
          [
            { cells: ["unless", "если не", "You won't pass the exam unless you work harder."], audio: ["You won't pass the exam unless you work harder."] },
            { cells: ["provided that / providing that", "при условии что", "We will go hiking tomorrow provided that the weather is fine."], audio: ["We will go hiking tomorrow provided that the weather is fine."] },
            { cells: ["as long as", "при условии что; пока", "You can stay here as long as you keep the room tidy."], audio: ["You can stay here as long as you keep the room tidy."] },
            { cells: ["on condition that", "при условии что (формально)", "He agreed to help on condition that we paid for the materials."], audio: ["He agreed to help on condition that we paid for the materials."] },
            { cells: ["suppose / just suppose", "предположим, что", "Suppose you had won the lottery — what would you have done?"], audio: ["Suppose you had won the lottery — what would you have done?"] },
            { cells: ["only if", "только если", "You'll pass the exam only if you revise every day."], audio: ["You'll pass the exam only if you revise every day."] },
            { cells: ["even if", "даже если", "Even if he had apologised, she wouldn't have forgiven him."], audio: ["Even if he had apologised, she wouldn't have forgiven him."] },
            { cells: ["whether or not", "независимо от того, … ли", "Whether or not it rains, we are going for a walk."], audio: ["Whether or not it rains, we are going for a walk."] },
          ],
        ),
        note(
          "Unless уже содержит отрицание: You won't pass unless you work harder (не unless you don't work). С suppose / suppose you had… можно строить гипотезы о прошлом: Suppose you had accepted the offer — how would your life have changed? A provided that и as long as — взаимозаменяемые синонимы в значении «при условии что».",
        ),
        list([
          "Unless you book now, you won't get a ticket. = If you don't book now, you won't get a ticket.",
          "We'll play football at the weekend provided that it doesn't rain.",
          "She wouldn't have gone to the party even if she had been invited.",
          "Suppose you had been offered a job abroad — would you have taken it?",
          "You can use my laptop as long as you don't change any settings.",
        ]),
        quiz(
          [
            q("We will go hiking tomorrow ___ the weather is fine.", ["unless", "provided that", "suppose", "as if"], 1, "provided that — «при условии что». Unless дало бы обратный смысл: «если погода не будет хорошей»."),
            q("You won't pass the exam ___ you work harder.", ["unless", "if", "provided that", "as long as"], 0, "unless = if not: «если не будешь заниматься — не сдашь»."),
            q("Suppose you ___ the lottery — what would you have done?", ["win", "had won", "would win", "have won"], 1, "Гипотеза о прошлом после suppose: Past Perfect — had won."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящий союз",
          "write",
          "~3 мин",
          "Допиши союз (unless, provided that, suppose, even if, whether or not):\n1. You can borrow my laptop ___ you bring it back by Monday.\n2. ___ you had won the lottery, what would you have done?\n3. I won't call him ___ you ask me to.\n4. He wouldn't have told you ___ you had asked him.\n5. ___ you agree with me, the rule applies to everyone.",
          { answer: "1. provided that\n2. Suppose\n3. unless\n4. even if\n5. Whether or not" },
        ),
        task(
          "check-1",
          "Исправь ошибки после условных союзов",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She will pass the exam provided that she will study hard.\n2. Unless you don't hurry, we'll miss the train.\n3. Suppose you would win the lottery — what would you do?\n4. If the weather will be fine, we'll go hiking.\n5. You can go out as long as you will be back by ten.",
          { answer: "1. She will pass the exam provided that she studies hard.\n2. Unless you hurry, we'll miss the train.\n3. Suppose you won the lottery — what would you do?\n4. If the weather is fine, we'll go hiking.\n5. You can go out as long as you are back by ten." },
        ),
        task(
          "speak-1",
          "Придумай условия",
          "speak",
          "~2 мин",
          "Закончи вслух четыре предложения своими идеями. Обрати внимание на форму глагола после союза.",
          { audio: ["I'll come to the party provided that…", "I wouldn't have got this job if it hadn't been for…", "Suppose you had met your favourite actor yesterday — what would you have said?", "Even if I had known about the risk, I…"] },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-08",
      title: "Сложные условные предложения о прошлом и настоящем",
      summary: "Собираем Third и mixed conditionals в связный текст из 5–6 предложений по плану.",
      blocks: [
        p(
          "Сложное высказывание о прошлом — это не просто набор условных предложений, а цепочка «причина → следствие → влияние на сегодня». Сначала назови событие в прошлом (If I had chosen…), потом его ближайший результат (I would have…), затем отдалённое последствие (I might have…) и, наконец, свяжи всё с настоящим (…today / now).",
        ),
        list(
          [
            "1) Условие в прошлом: If I had accepted that offer / If I hadn't moved to…",
            "2) Ближайшее следствие: I would have earned more / I wouldn't have met…",
            "3) Дополнительное следствие: I could have travelled… / I might have learned…",
            "4) Связка с настоящим: As a result, I would be… now.",
            "5) Сожаления и вывод: In hindsight, … / Looking back on it, …",
            "6) Завершение: Either way, … / If it hadn't been for…, …",
          ],
          true,
        ),
        table(
          ["Связка", "Функция", "Пример"],
          [
            { cells: ["As a result, …", "результат", "As a result, I would be living by the sea now."], audio: ["As a result, I would be living by the sea now."] },
            { cells: ["Otherwise, …", "иначе", "I had to work hard. Otherwise, I would have failed the exam."], audio: ["Otherwise, I would have failed the exam."] },
            { cells: ["Either way, …", "в любом случае", "Either way, I would have missed my old friends."], audio: ["Either way, I would have missed my old friends."] },
            { cells: ["In hindsight, …", "задним умом", "In hindsight, it was a missed opportunity."], audio: ["In hindsight, it was a missed opportunity."] },
            { cells: ["If it hadn't been for…", "если бы не…", "If it hadn't been for my teacher, I wouldn't have chosen this career."], audio: ["If it hadn't been for my teacher, I wouldn't have chosen this career."] },
          ],
        ),
        note(
          "Следи за составным условием: сначала идёт if-часть в Past Perfect, затем would have + V3 для прошлого или would + V1 для настоящего. Не смешивай половины: If I had been born in another country, my life would be completely different today (не would have been, если есть today).",
        ),
        quiz(
          [
            q("If I had been born in another country, my life ___ completely different today.", ["would be", "would have been", "will be", "had been"], 0, "Есть указатель today — это mixed conditional «прошлое → настоящее»: would be."),
            q("If I hadn't met my best friend, I ___ here with you now.", ["wouldn't be", "wouldn't have been", "won't be", "hadn't been"], 0, "Условие в прошлом (hadn't met), следствие в настоящем (now) → wouldn't be."),
            q("Какая связка лучше всего соединит результат с причиной в предложении: «Я много занимался. ___, я бы провалил экзамен»?", ["Otherwise", "As a result", "In hindsight", "Either way"], 0, "Otherwise — «иначе»: много занимался, иначе бы провалил экзамен."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Цепочка «если бы…»",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о воображаемом повороте в твоей жизни: «Если бы я не переехал(а) в этот город…». Используй Third Conditional, один mixed conditional и 2 связки (as a result, otherwise, in hindsight, either way).",
          { answer: "Образец: If I hadn't moved to this city five years ago, I would have stayed in my hometown. I would have found a quieter job and I might have bought a small flat there. As a result, I would live near my parents now. On the other hand, I wouldn't have met my wife / husband. If it hadn't been for the move, my life would be completely different today. In hindsight, it was the best decision I have ever made." },
        ),
        task(
          "speak-1",
          "Расскажи цепочку вслух",
          "speak",
          "~3 мин",
          "Расскажи свою историю из задания write-1 вслух, не подглядывая. Следи за интонацией и паузами перед if-частью и после неё.",
          { audio: ["If I hadn't moved to this city, I would have stayed in my hometown.", "As a result, my life would be completely different now.", "In hindsight, it was the best decision I have ever made."] },
        ),
        task(
          "listen-1",
          "Определи тип условного предложения",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи: third conditional, mixed «прошлое → настоящее» или mixed «настоящее → прошлое».",
          { audio: ["If I had taken that job, I would have earned much more.", "If I had taken that job, I would be rich now.", "If I were more confident, I would have taken that job."], answer: "1. Third Conditional (прошлое → прошлое).\n2. Mixed: прошлое условие → настоящее следствие (now).\n3. Mixed: настоящее условие (were) → прошлое следствие (would have taken)." },
        ),
      ],
    },
    {
      itemId: "b2a-third-conditional-09",
      title: "Пишу текст «Если бы я тогда…»",
      summary: "Пишем короткий текст из 5–6 предложений о нереальном повороте в прошлом: структура, полезные фразы и самопроверка.",
      blocks: [
        p(
          "Текст «Если бы я тогда…» строится по простому плану: вступление с событием в прошлом → условие и его результат → ещё одно последствие → связка с настоящим → вывод-сожаление или благодарность судьбе. Объём — 5–6 предложений. Важно не просто перечислить формулы, а рассказать маленькую историю: читатель должен понять, что именно произошло и почему ты об этом думаешь.",
        ),
        list(
          [
            "Вступление: Sometimes I think about the choice I made when I was seventeen…",
            "Условие и результат: If I had chosen a different faculty, I would have studied design.",
            "Второе следствие: I could have learned to draw properly, and I might have found a creative job.",
            "Связка с настоящим: As a result, I would be working in a studio now.",
            "Сожаление или вывод: In hindsight, not applying was a missed opportunity. / Still, if it hadn't been for that decision, I wouldn't have met my best friends.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Куда поставить"],
          [
            { cells: ["If I had known…", "если бы я знал(а)…", "в условие"], audio: ["If I had known…"] },
            { cells: ["I would have… / I could have…", "я бы… / я мог(ла) бы…", "в следствие"], audio: ["I would have… I could have…"] },
            { cells: ["As a result, … now", "в результате сейчас…", "в связку с настоящим"], audio: ["As a result, I would be… now."] },
            { cells: ["In hindsight, …", "задним умом…", "в вывод"], audio: ["In hindsight, it was a missed opportunity."] },
            { cells: ["If it hadn't been for…", "если бы не…", "в заключение"], audio: ["If it hadn't been for that decision, I wouldn't have met my best friends."] },
            { cells: ["I'm trying to make up for…", "я стараюсь наверстать…", "в финал"], audio: ["Now I'm trying to make up for lost time."] },
          ],
        ),
        note(
          "Перед сдачей проверь три вещи: 1) в каждом if-предложении — Past Perfect (had + V3) без would; 2) в следствии о прошлом — would / could / might + have + V3; 3) если в предложении есть now или today, значит, следствие в настоящем и нужно would + V1. Полезно вслух прочитать текст: «would have» часто произносится как «would've».",
        ),
        quiz(
          [
            q("If I had started learning English earlier, I ___ it more fluently now.", ["would speak", "would have spoken", "spoke", "will speak"], 0, "Слово now подсказывает настоящее следствие: would speak (mixed conditional)."),
            q("Какое предложение лучше всего подойдёт для заключения текста «Если бы я тогда…»?", ["If I had started earlier, I would speak English more fluently now.", "In conclusion, my past taught me a lot, and I'm trying to make up for lost time.", "Last summer I went to the sea with my family.", "I like English very much."], 1, "Заключение подводит итог и смотрит в будущее; остальные варианты — условие, факт или банальность."),
            q("If I had worked harder at school, I ___ extra courses now.", ["wouldn't have to take", "wouldn't have had to take", "won't have to take", "hadn't had to take"], 0, "Условие в прошлом (had worked), следствие в настоящем (now) → wouldn't have to take."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Если бы я тогда…»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о выборе или событии в прошлом, которое изменило твою жизнь. Следуй плану из урока: вступление → условие и результат → второе следствие → связка с настоящим → вывод. Используй не меньше трёх разных конструкций: Third Conditional, mixed conditional, in hindsight / a missed opportunity / make up for.",
          { answer: "Образец: Sometimes I think about the year I spent in another city. If I had stayed at home, I would have finished university earlier. I would have found a job sooner, and I might have saved enough money for a flat. As a result, I would own my own home now. In hindsight, that year wasn't a waste of time — if it hadn't been for it, I wouldn't have met my closest friends." },
        ),
        task(
          "speak-1",
          "Расскажи текст без подсказок",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая в тетрадь. Старайся произносить would've / could've естественно и делать паузу после if-части.",
          { audio: ["If I had stayed at home, I would have finished university earlier.", "As a result, I would own my own home now.", "In hindsight, it wasn't a waste of time."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти, не подглядывая. Через 3 дня напиши новый вариант на другую тему («Если бы я не начал(а) учить английский…»), сохранив структуру и не меньше двух mixed conditionals.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
