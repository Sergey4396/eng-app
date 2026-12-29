// Урок B2.1 · Тема «Инверсия и эмфаза: Never have I…» (inversion-emphasis).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const INVERSION_EMPHASIS_LESSON: CourseLesson = {
  slug: "inversion-emphasis",
  title: "Инверсия и эмфаза: Never have I…",
  subtitle:
    "Учимся выделять главное в предложении: инверсия после отрицательных наречий и only / not until, эмфатические конструкции It is… that… и What… is…, so / such… that, усилительное do и выразительный письменный текст.",
  sections: [
    {
      itemId: "b2a-inversion-emphasis-01",
      title: "Что такое инверсия и когда она используется",
      summary: "Понимаем, как обратный порядок слов после отрицательных и ограничительных выражений делает речь выразительнее.",
      blocks: [
        p(
          "Инверсия (inversion) — это обратный порядок слов: вспомогательный глагол стоит перед подлежащим, как в вопросе. Сравни: I have never seen such a beautiful sunset. → Never have I seen such a beautiful sunset. Обычное предложение превращается в выразительное, книжное, эмоциональное. Инверсия характерна для письменной речи, публицистики, речей и экзаменационных эссе.",
        ),
        table(
          ["Обычный порядок", "Инверсия", "Когда используется"],
          [
            { cells: ["I have never seen such a beautiful sunset.", "Never have I seen such a beautiful sunset.", "отрицательное наречие never в начале"], audio: ["Never have I seen such a beautiful sunset."] },
            { cells: ["She had hardly sat down when the phone rang.", "Hardly had she sat down when the phone rang.", "hardly … when"], audio: ["Hardly had she sat down when the phone rang."] },
            { cells: ["We rarely go out on weekdays.", "Rarely do we go out on weekdays.", "rarely + Present Simple → do"], audio: ["Rarely do we go out on weekdays."] },
            { cells: ["He little knew what would happen.", "Little did he know what would happen.", "little + Past Simple → did"], audio: ["Little did he know what would happen."] },
            { cells: ["You should not open this door under any circumstances.", "Under no circumstances should you open this door.", "отрицательная предложная фраза"], audio: ["Under no circumstances should you open this door."] },
            { cells: ["I only then realised how tired I was.", "Only then did I realise how tired I was.", "only then"], audio: ["Only then did I realise how tired I was."] },
          ],
        ),
        note(
          "Формула инверсии: отрицательное или ограничительное выражение + вспомогательный глагол + подлежащее + основной глагол. Вспомогательный глагол зависит от времени: Present Simple → do / does (Rarely does he…), Past Simple → did (Little did she…), Present Perfect → have / has (Never have I…), Past Perfect → had (Hardly had we…), модальный глагол остаётся собой (Under no circumstances should you…). Если в предложении уже есть вспомогательный глагол (have, had, will, can, should, is), он просто выходит вперёд.",
        ),
        list([
          "Never have I tasted such delicious soup.",
          "Rarely does she complain about her job.",
          "Little did we know that we would meet again.",
          "Hardly had he entered the room when everyone stood up.",
          "Under no circumstances should you lend him money.",
        ]),
        quiz(
          [
            q("Какое предложение содержит инверсию?", ["Never have I seen such a beautiful sunset.", "I have never seen such a beautiful sunset.", "I never saw such a beautiful sunset.", "Such a beautiful sunset I have never seen it."], 0, "Вспомогательный глагол have стоит перед подлежащим I — это инверсия."),
            q("Rarely ___ such a moving film.", ["have I watched", "I have watched", "did I watched", "I watched"], 0, "После rarely в начале предложения — инверсия: Rarely have I watched…"),
            q("Little ___ what would happen next.", ["did we know", "we knew", "we did know", "knew we"], 0, "Little + did + подлежащее + начальная форма: Little did we know…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с инверсией",
          "write",
          "~3 мин",
          "Перепиши предложения, поставив выделенное выражение в начало и сделав инверсию:\n1. I have never met such a talented musician.\n2. She rarely eats fast food.\n3. We little suspected the truth.\n4. He had hardly opened the door when the cat ran out.\n5. You should never give up under any circumstances. (→ Under no circumstances…)",
          {
            answer:
              "1. Never have I met such a talented musician.\n2. Rarely does she eat fast food.\n3. Little did we suspect the truth.\n4. Hardly had he opened the door when the cat ran out.\n5. Under no circumstances should you give up.",
          },
        ),
        task(
          "speak-1",
          "Прочитай с выражением",
          "speak",
          "~2 мин",
          "Прочитай вслух пары предложений. Обычный вариант — нейтрально, с инверсией — выразительно, с ударением на первом слове.",
          {
            audio: [
              "I have never seen such a beautiful sunset. Never have I seen such a beautiful sunset.",
              "We rarely go out on weekdays. Rarely do we go out on weekdays.",
              "Hardly had we sat down when the phone rang.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в инверсии",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Исправь ошибки и укажи верное предложение:\n1. Never I have seen such a storm.\n2. Rarely does he arrives late.\n3. Little did she knew what was waiting for her.\n4. Under no circumstances you should open the door.\n5. Hardly had we sat down when the phone rang.",
          {
            answer:
              "1. Never have I seen such a storm.\n2. Rarely does he arrive late.\n3. Little did she know what was waiting for her.\n4. Under no circumstances should you open the door.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-02",
      title: "Инверсия после отрицательных наречий: never, seldom, rarely, hardly, no sooner",
      summary: "Строим инверсию с never, seldom, rarely, scarcely, barely, hardly… when и no sooner… than.",
      blocks: [
        p(
          "Отрицательные и почти отрицательные наречия (never, seldom, rarely, scarcely, barely, hardly, no sooner) в начале предложения требуют инверсии. Особенно часто это встречается в конструкциях «едва… как»: Hardly had we sat down when the phone rang. No sooner had she arrived than the meeting started.",
        ),
        table(
          ["Наречие", "Схема", "Пример"],
          [
            { cells: ["never", "Never + have/has/had + подлежащее + V3", "Never have I seen such a beautiful sunset."], audio: ["Never have I seen such a beautiful sunset."] },
            { cells: ["seldom", "Seldom + do/does/did + подлежащее + глагол", "Seldom does he arrive late."], audio: ["Seldom does he arrive late."] },
            { cells: ["rarely", "Rarely + do/does/did + подлежащее + глагол", "Rarely do we receive so many complaints."], audio: ["Rarely do we receive so many complaints."] },
            { cells: ["scarcely … when", "Scarcely + had + подлежащее + V3 + when …", "Scarcely had she entered the room when the phone rang."], audio: ["Scarcely had she entered the room when the phone rang."] },
            { cells: ["barely … when", "Barely + had + подлежащее + V3 + when …", "Barely had we started the journey when it began to rain."], audio: ["Barely had we started the journey when it began to rain."] },
            { cells: ["hardly … when", "Hardly + had + подлежащее + V3 + when + Past Simple", "Hardly had we sat down when the phone rang."], audio: ["Hardly had we sat down when the phone rang."] },
            { cells: ["no sooner … than", "No sooner + had + подлежащее + V3 + than + Past Simple", "No sooner had she arrived than the meeting started."], audio: ["No sooner had she arrived than the meeting started."] },
          ],
        ),
        note(
          "Запомни пары союзов: hardly / scarcely / barely … WHEN, no sooner … THAN. Ошибки hardly … than или no sooner … when — одни из самых частых. В обеих частях используется прошедшее время: первая часть — Past Perfect (had + V3), вторая — Past Simple (rang, started). Если инверсии нет, порядок слов обычный: I had hardly sat down when the phone rang. — hardly при этом всё равно стоит перед had.",
        ),
        list([
          "Hardly had he closed the door when the lights went out.",
          "No sooner had the film started than the screen went black.",
          "Scarcely had we finished dinner when the guests arrived.",
          "Never have I met such a talented musician.",
          "Seldom do we get the chance to see snow in April.",
        ]),
        quiz(
          [
            q("No sooner ___ the meeting started.", ["had she arrived than", "she had arrived than", "had she arrived when", "she had arrived when"], 0, "no sooner … than: No sooner had she arrived than…"),
            q("Hardly had we sat down ___ the phone rang.", ["when", "than", "that", "as"], 0, "Пара hardly … when; than используется с no sooner."),
            q("Выбери правильное предложение с инверсией.", ["Seldom does he arrive late.", "Seldom he arrives late.", "Seldom does he arrives late.", "Seldom arrives he late."], 0, "Инверсия: seldom + does + подлежащее + начальная форма arrive."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини с hardly… when и no sooner… than",
          "write",
          "~3 мин",
          "Соедини пары предложений двумя способами: с hardly… when и с no sooner… than.\n1. We sat down. The phone rang.\n2. She entered the room. Everyone stopped talking.\n3. I closed my eyes. The alarm went off.\n4. He finished his speech. The audience started clapping.",
          {
            answer:
              "1. Hardly had we sat down when the phone rang. / No sooner had we sat down than the phone rang.\n2. Hardly had she entered the room when everyone stopped talking. / No sooner had she entered the room than everyone stopped talking.\n3. Hardly had I closed my eyes when the alarm went off. / No sooner had I closed my eyes than the alarm went off.\n4. Hardly had he finished his speech when the audience started clapping. / No sooner had he finished his speech than the audience started clapping.",
          },
        ),
        task(
          "speak-1",
          "Опиши неожиданные события",
          "speak",
          "~2 мин",
          "Вспомни 3–4 случая, когда что-то произошло неожиданно, и опиши их вслух с hardly… when, scarcely… when или no sooner… than.",
          {
            audio: [
              "Hardly had I left the house when it started raining.",
              "No sooner had we arrived at the beach than the sun disappeared.",
              "Scarcely had she opened the book when the doorbell rang.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в конструкциях с наречиями",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Hardly had she entered the room than the phone rang.\n2. No sooner we had arrived than it started raining.\n3. Seldom he goes to the theatre.\n4. Never I have tasted such a delicious cake.\n5. No sooner had the bell rung when the pupils ran out.",
          {
            answer:
              "1. Hardly had she entered the room when the phone rang.\n2. No sooner had we arrived than it started raining.\n3. Seldom does he go to the theatre.\n4. Never have I tasted such a delicious cake.\n5. No sooner had the bell rung than the pupils ran out.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-03",
      title: "Инверсия после only when, only after, not until, little",
      summary: "Осваиваем инверсию в главной части после only when / only after / not until и выразительное little did.",
      blocks: [
        p(
          "Выражения only when, only after, only then, only by, not until и little в начале предложения тоже вызывают инверсию в главной части. Здесь легко ошибиться: придаточное с when / after сохраняет обычный порядок слов, а в главном предложении вспомогательный глагол выходит перед подлежащим: Only when the lights went out did we notice the storm.",
        ),
        table(
          ["Начало предложения", "Пример", "Обрати внимание"],
          [
            { cells: ["Only when + придаточное", "Only when the lights went out did we notice the storm.", "инверсия в главной части: did we notice"], audio: ["Only when the lights went out did we notice the storm."] },
            { cells: ["Only after + существительное", "Only after the exam did I realise how tired I was.", "after + сущ.: инверсия сразу после него"], audio: ["Only after the exam did I realise how tired I was."] },
            { cells: ["Only then", "Only then did I understand the real reason.", "then = «только тогда»"], audio: ["Only then did I understand the real reason."] },
            { cells: ["Not until + время", "Not until the next morning did she realise what had happened.", "«только на следующее утро»"], audio: ["Not until the next morning did she realise what had happened."] },
            { cells: ["Not until + придаточное", "Not until she got home did she notice the mistake.", "придаточное с until — в обычном порядке"], audio: ["Not until she got home did she notice the mistake."] },
            { cells: ["Little did + подлежащее", "Little did we know what would happen next.", "«мы и не подозревали»"], audio: ["Little did we know what would happen next."] },
          ],
        ),
        note(
          "Сравни: Not until the next morning did she realise… (инверсия) и She didn't realise what had happened until the next morning. (обычный порядок). В предложении с not until инверсия нужна только тогда, когда not until стоит в самом начале. После only when / only after в придаточной части порядок слов обычный: Only when the lights went out did we… (не Only when did the lights go out).",
        ),
        list([
          "Only after the meeting did I find out the truth.",
          "Only when you lose your health do you understand its value.",
          "Not until I read your message did I understand your plans.",
          "Little did she suspect that her best friend had organised the party.",
          "Only by working hard can you achieve your goals.",
        ]),
        quiz(
          [
            q("Only when the lights went out ___ the storm.", ["did we notice", "we noticed", "we did notice", "noticed we"], 0, "Инверсия в главной части: …did we notice the storm."),
            q("Not until the next morning ___ what had happened.", ["did she realise", "she realised", "she did realise", "realised she"], 0, "Not until в начале → инверсия в главной части."),
            q("Какое предложение с only after построено правильно?", ["Only after the exam did I realise how tired I was.", "Only after the exam I realised how tired I was.", "Only after the exam did I realised how tired I was.", "Only after the exam realised I how tired I was."], 0, "После only after + существительное нужна инверсия did + подлежащее + начальная форма."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с only и not until",
          "write",
          "~3 мин",
          "Перепиши предложения с инверсией, начиная с выделенного выражения:\n1. I realised how tired I was only after the exam.\n2. We noticed the storm only when the lights went out.\n3. She didn't realise what had happened until the next morning.\n4. I only then understood the real reason.\n5. We didn't know what would happen next. (→ Little…)",
          {
            answer:
              "1. Only after the exam did I realise how tired I was.\n2. Only when the lights went out did we notice the storm.\n3. Not until the next morning did she realise what had happened.\n4. Only then did I understand the real reason.\n5. Little did we know what would happen next.",
          },
        ),
        task(
          "speak-1",
          "Когда ты что-то понял",
          "speak",
          "~2 мин",
          "Вспомни 3–4 момента, когда ты что-то осознал только потом. Расскажи вслух, используя Only after…, Only when…, Not until…, Little did I….",
          {
            audio: [
              "Only after the test did I realise how many mistakes I had made.",
              "Not until I got home did I notice that I had lost my keys.",
              "Little did I know that we would become best friends.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с only и not until",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Only when did the lights go out we noticed the storm.\n2. Only after the exam I realised how tired I was.\n3. Not until the next morning she realised what had happened.\n4. Little did we known what would happen.\n5. Only by working hard you can achieve your goals.",
          {
            answer:
              "1. Only when the lights went out did we notice the storm.\n2. Only after the exam did I realise how tired I was.\n3. Not until the next morning did she realise what had happened.\n4. Little did we know what would happen.\n5. Only by working hard can you achieve your goals.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-04",
      title: "Эмфатические предложения: It is… that… и What… is…",
      summary: "Выделяем главную информацию с помощью cleft sentences: It was her smile that I noticed first. What I need is a good rest.",
      blocks: [
        p(
          "Эмфатические конструкции (cleft sentences) позволяют выделить в предложении самое важное. Две самые полезные модели: It is/was + выделяемое + that/who… и What + подлежащее + глагол + is/was…: It was her smile that I noticed first. What I need is a good rest. По-русски мы выделяем это интонацией и порядком слов, а в английском — особой рамкой.",
        ),
        table(
          ["Модель", "Обычное предложение", "Эмфатическое"],
          [
            { cells: ["It is/was + X + that/who…", "I noticed her smile first.", "It was her smile that I noticed first."], audio: ["It was her smile that I noticed first."] },
            { cells: ["It is/was + X + that/who…", "My parents taught me to be patient.", "It was my parents who taught me to be patient."], audio: ["It was my parents who taught me to be patient."] },
            { cells: ["It is/was + X + that…", "I didn't realise my mistake until later.", "It was later that I realised my mistake."], audio: ["It was later that I realised my mistake."] },
            { cells: ["What + S + need + is…", "I need a good rest.", "What I need is a good rest."], audio: ["What I need is a good rest."] },
            { cells: ["What + S + remember most + is…", "I remember the silence of the early morning most.", "What I remember most is the silence of the early morning."], audio: ["What I remember most is the silence of the early morning."] },
            { cells: ["All + S + want + is…", "I only want a quiet evening at home.", "All I want is a quiet evening at home."], audio: ["All I want is a quiet evening at home."] },
          ],
        ),
        note(
          "Правила: 1) в конструкции It is/was… that… глагол be согласуется по времени: It is her eyes that I remember. / It was her smile that I noticed first. 2) для людей можно использовать who: It was my parents who taught me… 3) в модели What… is… глагол be стоит в той же форме, что и в исходном предложении: What I need IS…, What I needed WAS… 4) не добавляй лишнее it: What I need is a rest (не What I need it is a rest).",
        ),
        list([
          "It was her smile that I noticed first.",
          "It was my parents who taught me to be patient.",
          "What I need is a good rest.",
          "All I want is a quiet evening at home.",
          "What I remember most is the silence of the early morning.",
          "The reason why he left is that he found a better job.",
        ]),
        quiz(
          [
            q("___ her smile that I noticed first.", ["It was", "It is", "There was", "That was"], 0, "Действие в прошлом → It was… that…"),
            q("What I need ___ a good rest.", ["is", "are", "it is", "was being"], 0, "В модели What… is… глагол be согласуется со временем: What I need is…"),
            q("Выбери правильное эмфатическое предложение.", ["It was my parents who taught me to be patient.", "It was my parents which taught me to be patient.", "It were my parents who taught me to be patient.", "It was my parents that they taught me to be patient."], 0, "О людях: It was + люди + who…; лишнее they не нужно."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выдели главное",
          "write",
          "~3 мин",
          "Перепиши предложения, используя эмфатические конструкции из скобок:\n1. I noticed her eyes first. (It was… that…)\n2. My grandmother taught me to cook. (It was… who…)\n3. I need a quiet evening. (What I need is…)\n4. I remember the silence of the morning most. (What I remember most is…)\n5. I only want a cup of tea. (All I want is…)",
          {
            answer:
              "1. It was her eyes that I noticed first.\n2. It was my grandmother who taught me to cook.\n3. What I need is a quiet evening.\n4. What I remember most is the silence of the morning.\n5. All I want is a cup of tea.",
          },
        ),
        task(
          "speak-1",
          "Что для тебя важно",
          "speak",
          "~2 мин",
          "Составь вслух 5 эмфатических предложений о себе: What I need most is…, All I want is…, It was my… who…, What I remember most is….",
          {
            audio: [
              "What I need most is a good night's sleep.",
              "All I want is to spend the weekend with my friends.",
              "It was my teacher who encouraged me to learn English.",
              "What I remember most is the smell of my grandmother's kitchen.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в эмфатических конструкциях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It was her eyes what I noticed first.\n2. What I need it is a good rest.\n3. It were my friends who helped me.\n4. All I want is a quiet evening at home.\n5. What I remember most it is the silence of the morning.",
          {
            answer:
              "1. It was her eyes that I noticed first.\n2. What I need is a good rest.\n3. It was my friends who helped me.\n4. Верно.\n5. What I remember most is the silence of the morning.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-05",
      title: "So и such с придаточным следствия: so… that, such… that",
      summary: "Учимся строить предложения со значением «настолько… что»: so + прилагательное/наречие, such + (a/an) + прилагательное + существительное.",
      blocks: [
        p(
          "Чтобы сказать «настолько… что», используем so… that и such… that. So ставим перед прилагательным или наречием: The film was so boring that I fell asleep. Such — перед существительным (с артиклем, если оно исчисляемое в единственном числе): It was such a cold day that we stayed at home. После so артикль не нужен, а после such — нужен.",
        ),
        table(
          ["Конструкция", "Схема", "Пример"],
          [
            { cells: ["so + прилагательное + that", "so + adj + that", "The film was so boring that I fell asleep."], audio: ["The film was so boring that I fell asleep."] },
            { cells: ["so + наречие + that", "so + adv + that", "He spoke so fast that nobody understood him."], audio: ["He spoke so fast that nobody understood him."] },
            { cells: ["such + a/an + прилагательное + сущ. (ед. ч.)", "such + a/an + adj + noun + that", "It was such a cold day that we stayed at home."], audio: ["It was such a cold day that we stayed at home."] },
            { cells: ["such + прилагательное + сущ. (мн. ч. / неисчисл.)", "such + adj + noun + that", "They were such interesting people that we stayed until midnight."], audio: ["They were such interesting people that we stayed until midnight."] },
            { cells: ["so many / so much + сущ. + that", "so + many/much + noun + that", "There were so many people that we couldn't get in."], audio: ["There were so many people that we couldn't get in."] },
            { cells: ["such + неисчисл. сущ. + that", "such + adj + uncountable noun + that", "It was such bad weather that we cancelled the trip."], audio: ["It was such bad weather that we cancelled the trip."] },
          ],
        ),
        note(
          "Частые ошибки: such a cold weather ✗ → such cold weather ✓ (weather неисчисляемое); so cold day ✗ → such a cold day ✓ (или книжное so cold a day); so interesting people ✗ → such interesting people ✓. Сравни: so tired that… (без существительного) и such a tiring day that… (с существительным). После so с прилагательным артикль не ставим: so beautiful a sunset — устаревший книжный вариант, в обычной речи such a beautiful sunset.",
        ),
        list([
          "The coffee was so hot that I burnt my tongue.",
          "It was such a beautiful morning that we decided to walk to work.",
          "There were so many mistakes in the essay that I had to rewrite it.",
          "She had such a lot of energy that she never seemed tired.",
          "The weather was so bad that all the flights were cancelled.",
        ]),
        quiz(
          [
            q("It was ___ cold day that we stayed at home.", ["such a", "so", "such", "so a"], 0, "С исчисляемым существительным в единственном числе — such a cold day."),
            q("The film was ___ boring that I fell asleep.", ["so", "such", "such a", "so a"], 0, "Перед прилагательным без существительного — so boring."),
            q("There were ___ people that we couldn't get in.", ["so many", "so much", "such many", "such a lot"], 0, "People — исчисляемое множественное число, поэтому so many."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини с so / such… that",
          "write",
          "~3 мин",
          "Соедини пары предложений в одно с so… that или such… that:\n1. The film was very boring. I fell asleep.\n2. It was a very cold day. We stayed at home.\n3. He spoke very fast. Nobody understood him.\n4. They were very interesting people. We stayed until midnight.\n5. There were a lot of people. We couldn't get in.",
          {
            answer:
              "1. The film was so boring that I fell asleep.\n2. It was such a cold day that we stayed at home.\n3. He spoke so fast that nobody understood him.\n4. They were such interesting people that we stayed until midnight.\n5. There were so many people that we couldn't get in.",
          },
        ),
        task(
          "speak-1",
          "Настолько… что",
          "speak",
          "~2 мин",
          "Опиши вслух 5 ситуаций из жизни, используя so… that и such… that.",
          {
            audio: [
              "I was so tired that I fell asleep on the sofa.",
              "It was such a hot day that we spent the afternoon in the river.",
              "She spoke so quietly that I could hardly hear her.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с so и such",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It was so cold weather that we stayed at home.\n2. She is such nice person that everybody loves her.\n3. He spoke so fast that nobody understood him.\n4. There were so much people that we couldn't get in.\n5. It was so a boring film that I fell asleep.",
          {
            answer:
              "1. It was such cold weather that we stayed at home.\n2. She is such a nice person that everybody loves her.\n3. Верно.\n4. There were so many people that we couldn't get in.\n5. It was such a boring film that I fell asleep.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-06",
      title: "Do / does / did для усиления утверждения",
      summary: "Используем emphatic do, чтобы подчеркнуть уверенность, вежливость или противопоставление.",
      blocks: [
        p(
          "В утвердительных предложениях вспомогательные глаголы do / does / did обычно не нужны, но если мы хотим подчеркнуть уверенность, вежливую просьбу или противопоставление, они возвращаются: I do hope you'll come. She did call you, but you didn't answer. Это называется emphatic do — «усилительное do». В русском языке ему соответствует интонация и слова «действительно», «ведь», «же».",
        ),
        table(
          ["Функция", "Пример", "Оттенок"],
          [
            { cells: ["уверенность, вежливая просьба", "I do hope you'll come to our party.", "«очень надеюсь»"], audio: ["I do hope you'll come to our party."] },
            { cells: ["противопоставление", "She did call you, but you didn't answer.", "«она ведь звонила»"], audio: ["She did call you, but you didn't answer."] },
            { cells: ["сильное утверждение", "I do like your new haircut!", "«мне очень нравится»"], audio: ["I do like your new haircut!"] },
            { cells: ["противопоставление в прошлом", "He didn't apologise, but he did pay for the damage.", "«зато заплатил»"], audio: ["He didn't apologise, but he did pay for the damage."] },
            { cells: ["усиленная просьба", "Do come in! / Do sit down!", "«проходите же, садитесь»"], audio: ["Do come in!", "Do sit down!"] },
            { cells: ["усиление в настоящем", "She does know a lot about art.", "«она действительно разбирается»"], audio: ["She does know a lot about art."] },
          ],
        ),
        note(
          "Схема: подлежащее + do/does/did + начальная форма глагола. Do / does / did согласуются с подлежащим и временем: I do hope…, He does look tired., They did enjoy the trip. После did глагол стоит в начальной форме: She did call you (не did called). В вопросах и отрицаниях emphatic do не используется: Did you call her? / I didn't call her.",
        ),
        list([
          "I do hope the weather improves soon.",
          "He does look tired after the flight.",
          "We did enjoy the concert last night.",
          "She did warn me about the traffic, but I didn't listen.",
          "Do come and see us again!",
        ]),
        quiz(
          [
            q("I ___ hope you'll come to our party.", ["do", "does", "did", "are"], 0, "Emphatic do с I: I do hope…"),
            q("She ___ call you, but you didn't answer.", ["did", "does", "do", "was"], 0, "Речь о прошлом → did + начальная форма call."),
            q("Выбери правильное усиленное предложение.", ["He did enjoy the trip last weekend.", "He did enjoyed the trip last weekend.", "He does enjoyed the trip last weekend.", "He was enjoy the trip last weekend."], 0, "did + начальная форма глагола: did enjoy."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Усиль утверждения",
          "write",
          "~2 мин",
          "Перепиши предложения, добавив do / does / did для усиления:\n1. I hope you'll come.\n2. She knows a lot about art.\n3. They enjoyed the concert.\n4. He warned me about the traffic.\n5. I like your new haircut.",
          {
            answer:
              "1. I do hope you'll come.\n2. She does know a lot about art.\n3. They did enjoy the concert.\n4. He did warn me about the traffic.\n5. I do like your new haircut.",
          },
        ),
        task(
          "speak-1",
          "Убеди собеседника",
          "speak",
          "~2 мин",
          "Произнеси вслух 5 фраз с emphatic do, подчёркивая глагол голосом: I do hope…, I did tell you…, She does care about…",
          {
            audio: [
              "I do hope you'll join us for dinner.",
              "I did tell you about the meeting yesterday.",
              "She does care about her students.",
              "We did have a wonderful time in Italy.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с усилительным do",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I do hopes you will come.\n2. She did called me yesterday.\n3. He does look tired.\n4. We did had a great time.\n5. They does enjoy the trip.",
          {
            answer:
              "1. I do hope you will come.\n2. She did call me yesterday.\n3. Верно.\n4. We did have a great time.\n5. They did enjoy the trip.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-07",
      title: "Узнаём инверсию и эмфазу в текстах и речи",
      summary: "Тренируем узнавание инверсии и эмфатических конструкций на слух и в тексте.",
      blocks: [
        p(
          "В реальных текстах инверсия и эмфаза встречаются постоянно: в новостях, рекламе, цитатах, песнях и лозунгах. Not only did he apologise, but he also paid for the damage. Такие фразы звучат сильнее и энергичнее. Задача этого раздела — научиться быстро замечать конструкцию и понимать, какое слово в предложении выделено.",
        ),
        table(
          ["Фраза", "Что выделено", "Смысл"],
          [
            { cells: ["Not only did he apologise, but he also paid for the damage.", "инверсия после not only", "«он не только извинился, но и…»"], audio: ["Not only did he apologise, but he also paid for the damage."] },
            { cells: ["It was his honesty that impressed me most.", "cleft sentence", "«именно честность впечатлила меня больше всего»"], audio: ["It was his honesty that impressed me most."] },
            { cells: ["Never before had the city looked so peaceful.", "инверсия после never before", "«никогда прежде город не выглядел таким спокойным»"], audio: ["Never before had the city looked so peaceful."] },
            { cells: ["All she wanted was a quiet life.", "all-cleft", "«всё, чего она хотела, — это спокойная жизнь»"], audio: ["All she wanted was a quiet life."] },
            { cells: ["Hardly had the news appeared when the phone started ringing.", "hardly… when", "«не успела появиться новость, как…»"], audio: ["Hardly had the news appeared when the phone started ringing."] },
            { cells: ["Only by working together can we solve this problem.", "only by + -ing", "«только вместе мы сможем…»"], audio: ["Only by working together can we solve this problem."] },
            { cells: ["The more you practise, the more confident you become.", "двойное сравнение (без инверсии)", "«чем больше практики, тем больше уверенности»"], audio: ["The more you practise, the more confident you become."] },
          ],
        ),
        note(
          "Полезно знать: в конструкции not only… but also… инверсия обязательна, если not only стоит в начале: Not only did she sing, but she also played the guitar. В конструкции the more… the more… инверсии нет, порядок слов обычный: The more I read, the better I understand. В рекламе и поэзии инверсия может встречаться и после «положительных» слов: Amazing was the view! — но это стилистический приём, а не правило.",
        ),
        list([
          "Not only did she sing, but she also played the guitar.",
          "It was his honesty that impressed me most.",
          "What we need is a clear plan.",
          "Never before had the city looked so peaceful.",
          "The more you practise, the more confident you become.",
        ]),
        quiz(
          [
            q("Not only ___ the exam, but she also got the highest mark.", ["did she pass", "she passed", "she did pass", "passed she"], 0, "Not only в начале → инверсия: did she pass."),
            q("Что выделяет предложение «It was his honesty that impressed me most»?", ["именно честность впечатлила меня больше всего", "я впечатлился, потому что он был честным", "он показал себя честным человеком", "мне понравилось, как он признался"], 0, "Cleft sentence It was… that… ставит в фокус his honesty."),
            q("The more you practise, ___.", ["the more confident you become", "the more do you become confident", "the more confident do you become", "you become the more confident"], 0, "В конструкции the more… the more… инверсии нет: the more confident you become."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Найди конструкцию и перепиши",
          "write",
          "~3 мин",
          "В каждом предложении найди инверсию или эмфазу и перепиши предложение в обычном порядке слов:\n1. Not only did he apologise, but he also paid for the damage.\n2. It was his honesty that impressed me most.\n3. Never before had the city looked so peaceful.\n4. All she wanted was a quiet life.\n5. Only by working together can we solve this problem.",
          {
            answer:
              "1. He not only apologised, but he also paid for the damage.\n2. His honesty impressed me most.\n3. The city had never looked so peaceful before.\n4. She only wanted a quiet life.\n5. We can solve this problem only by working together.",
          },
        ),
        task(
          "listen-1",
          "Услышь инверсию",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи, есть ли в предложении инверсия и какое слово или конструкция выделены.",
          {
            audio: [
              "Not only did she sing, but she also played the guitar.",
              "It was his honesty that impressed me most.",
              "The more you practise, the more confident you become.",
            ],
            answer:
              "1. Да, инверсия после not only: did she sing.\n2. Инверсии нет, это cleft sentence It was… that…; выделено his honesty.\n3. Инверсии нет, двойное сравнение the more… the more….",
          },
        ),
        task(
          "speak-1",
          "Прочитай выразительно",
          "speak",
          "~2 мин",
          "Прочитай вслух предложения с инверсией и эмфазой, делая логическое ударение на выделенном слове. Затем произнеси их по памяти.",
          {
            audio: [
              "Not only did she sing, but she also played the guitar.",
              "Never before had the city looked so peaceful.",
              "Only by working together can we solve this problem.",
              "The more you practise, the more confident you become.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-08",
      title: "Составляем 5–6 эмфатических предложений о себе или мире",
      summary: "Переходим от упражнений к речи: строим собственные высказывания с инверсией, cleft sentences, so / such и emphatic do.",
      blocks: [
        p(
          "Теперь наша задача — не просто узнать конструкцию, а сознательно использовать её в собственной речи. Начнём с простых заготовок о себе, своих предпочтениях и убеждениях. Шесть предложений — шесть разных конструкций: Never have I…, It was my… who…, What I need is…, I do…, so… that…, Not only… but also….",
        ),
        table(
          ["Заготовка", "Пример о себе"],
          [
            { cells: ["Never have I + V3…", "Never have I been so proud of my team."], audio: ["Never have I been so proud of my team."] },
            { cells: ["It was my… who…", "It was my parents who taught me to be patient."], audio: ["It was my parents who taught me to be patient."] },
            { cells: ["What I… most is…", "What I enjoy most is walking in the forest after rain."], audio: ["What I enjoy most is walking in the forest after rain."] },
            { cells: ["I do…", "I do believe that hard work pays off."], audio: ["I do believe that hard work pays off."] },
            { cells: ["so… that…", "Last week I was so busy that I didn't have time to call anyone."], audio: ["Last week I was so busy that I didn't have time to call anyone."] },
            { cells: ["Not only… but also…", "Not only did my friend help me with the essay, but she also checked all the grammar."], audio: ["Not only did my friend help me with the essay, but she also checked all the grammar."] },
            { cells: ["All I want is…", "All I want is a quiet evening with a good book."], audio: ["All I want is a quiet evening with a good book."] },
          ],
        ),
        note(
          "Проверь каждое своё предложение по трём пунктам: 1) если в начале отрицательное выражение (Never, Rarely, Not only, Under no circumstances), вспомогательный глагол стоит перед подлежащим; 2) в cleft sentence не потерян ли элемент it was… that/who; 3) после so / such правильно выбрано слово и артикль. Не бойся ошибаться — на этом этапе важнее попробовать все конструкции.",
        ),
        list([
          "Never have I been so proud of my team.",
          "It was my parents who taught me to be patient.",
          "What I enjoy most is walking in the forest after rain.",
          "I do believe that hard work pays off.",
          "Not only did my friend help me with the essay, but she also checked the grammar.",
        ]),
        quiz(
          [
            q("Выбери правильное эмфатическое предложение о себе.", ["Never have I been so proud of my team.", "Never I have been so proud of my team.", "Never have I being so proud of my team.", "Never I was so proud of my team."], 0, "Инверсия: Never have I been…"),
            q("Ты хочешь сказать: «Мне просто нужно немного тишины». Выбери естественное эмфатическое предложение.", ["All I need is a little peace and quiet.", "All what I need is a little peace and quiet.", "All I need it is a little peace and quiet.", "All I need are a little peace and quiet."], 0, "Модель All I need is… — «всё, что мне нужно, — это…»."),
            q("«I ___ believe that sport makes people happier.» Какое слово усиливает утверждение?", ["do", "does", "did", "am"], 0, "С I в настоящем времени усилительное do: I do believe…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Шесть эмфатических предложений",
          "write",
          "~4 мин",
          "Составь 6 предложений о себе или о мире, используя по одному разу: Never have I…, It was… who/that…, What I… most is…, I do…, so… that…, Not only… but also…. Подчеркни конструкцию в каждом предложении.",
          {
            answer:
              "Образец: Never have I been so proud of my team. It was my parents who taught me to be patient. What I enjoy most is walking in the forest. I do believe that hard work pays off. Last week I was so busy that I didn't call anyone. Not only did my friend help me with the essay, but she also checked the grammar.",
          },
        ),
        task(
          "speak-1",
          "Мини-монолог",
          "speak",
          "~2 мин",
          "Произнеси 5–6 эмфатических предложений о себе вслух, не подглядывая. Постарайся, чтобы звучало эмоционально: выделяй голосом первое слово и вспомогательный глагол.",
          {
            audio: [
              "Never have I been so proud of my team.",
              "It was my parents who taught me to be patient.",
              "What I enjoy most is walking in the forest.",
              "I do believe that hard work pays off.",
            ],
          },
        ),
        task(
          "check-1",
          "Проверь себя",
          "check",
          "~2 мин",
          "В трёх предложениях есть ошибки, а два верные. Исправь ошибки и укажи верные предложения:\n1. Never I have felt so happy.\n2. It was my teacher who inspired me.\n3. What I need it is a holiday.\n4. I do hopes you will come.\n5. It was such a wonderful day that we stayed outside until evening.",
          {
            answer:
              "1. Never have I felt so happy.\n2. Верно.\n3. What I need is a holiday.\n4. I do hope you will come.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-inversion-emphasis-09",
      title: "Пишем короткий выразительный текст с инверсией и эмфазой (5–6 предложений)",
      summary: "Собираем всё вместе: пишем мини-текст или речь с инверсией, cleft sentences, so / such и emphatic do.",
      blocks: [
        p(
          "Инверсия и эмфаза особенно хорошо звучат в коротких описательных или публицистических текстах: в речи, блоге, мотивационном посте. Представь, что ты пишешь небольшой текст о запомнившемся дне, месте или человеке. Задача — 5–6 предложений, в которых 3–4 конструкции используются естественно и к месту.",
        ),
        list(
          [
            "1) Начни с сильного образа и инверсии: Never before had the city looked so peaceful.",
            "2) Добавь эмфазу: What I remember most is the silence of the early morning.",
            "3) Опиши чувства или причину: The air was so fresh that I wanted to stay there forever.",
            "4) Выдели человека или деталь: It was my grandfather who taught me to notice small things.",
            "5) Заверши выводом: Only then did I realise how much I loved that place. / All I wanted was to stay a little longer.",
          ],
          true,
        ),
        table(
          ["Средство", "Пример из текста", "Эффект"],
          [
            { cells: ["Инверсия с never before", "Never before had the city looked so peaceful.", "сильное начало"], audio: ["Never before had the city looked so peaceful."] },
            { cells: ["What-cleft", "What I remember most is the silence of the early morning.", "выделение главного"], audio: ["What I remember most is the silence of the early morning."] },
            { cells: ["so… that", "The air was so fresh that I wanted to stay there forever.", "выразительное описание"], audio: ["The air was so fresh that I wanted to stay there forever."] },
            { cells: ["It was… who", "It was my grandfather who taught me to notice small things.", "выделение человека"], audio: ["It was my grandfather who taught me to notice small things."] },
            { cells: ["Only then + инверсия", "Only then did I realise how much I loved that place.", "вывод"], audio: ["Only then did I realise how much I loved that place."] },
            { cells: ["All I wanted was…", "All I wanted was to stay a little longer.", "эмоциональный финал"], audio: ["All I wanted was to stay a little longer."] },
          ],
        ),
        note(
          "Редакторская проверка: 1) инверсия стоит только после отрицательного или ограничительного выражения в начале предложения; 2) в парах hardly… when, no sooner… than, not only… but also союзы не перепутаны; 3) в cleft sentence есть it is/was… that/who; 4) эмфаза не в каждом предложении — иначе текст звучит неестественно. Достаточно 3–4 конструкций на 5–6 предложений.",
        ),
        quiz(
          [
            q("Выбери грамматически правильное предложение для начала текста.", ["Never before had the city looked so peaceful.", "Never before the city had looked so peaceful.", "Never before did the city looked so peaceful.", "Never before looked the city so peaceful."], 0, "После never before — инверсия: had + подлежащее + V3."),
            q("«___ I remember most is the silence of the early morning.» Выбери правильное слово.", ["What", "It", "That", "Which"], 0, "What-cleft: What I remember most is…"),
            q("В тексте есть предложение «Only then I realised how much I loved that place». Как его исправить?", ["Only then did I realise how much I loved that place.", "Only then I did realise how much I loved that place.", "Only then I was realised how much I loved that place.", "Only then realised I did how much I loved that place."], 0, "После only then нужна инверсия: did I realise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши выразительный текст",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о запомнившемся дне, месте или человеке. Используй минимум 3–4 средства выразительности: инверсию (Never before…, Only then…, Not only…), cleft sentence (It was… who…, What I remember most is…), so / such… that, усилительное do.",
          {
            answer:
              "Образец: Never before had the city looked so peaceful. What I remember most is the silence of the early morning. The air was so fresh that I wanted to stay there forever. It was my grandfather who taught me to notice such small things. Only then did I realise how much I loved that place. All I wanted was to stay a little longer.",
          },
        ),
        task(
          "speak-1",
          "Произнеси как речь",
          "speak",
          "~3 мин",
          "Произнеси получившийся текст вслух, как короткую речь или подкаст. Выделяй голосом первое слово и вспомогательный глагол в инверсии, делай паузу после вводных фраз.",
          {
            audio: [
              "Never before had the city looked so peaceful.",
              "What I remember most is the silence of the early morning.",
              "It was my grandfather who taught me to notice such small things.",
              "Only then did I realise how much I loved that place.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 7 дней",
          "repeat",
          "~4 мин за подход",
          "Через 1 день перескажи свой текст по памяти, используя хотя бы три конструкции. Через 7 дней напиши новый короткий текст (5–6 предложений) о другом месте или человеке с инверсией, cleft sentence и so / such… that.",
          { repeat: "2 подхода: через 1 и 7 дней." },
        ),
      ],
    },
  ],
};
