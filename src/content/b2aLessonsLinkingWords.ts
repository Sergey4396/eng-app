// Урок B2.1 · Тема «Связки и логика текста» (linking-words).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const LINKING_WORDS_LESSON: CourseLesson = {
  slug: "linking-words",
  title: "Связки и логика текста",
  subtitle:
    "Учимся связывать мысли по смыслу: контраст и уступка, причина и следствие, цель, добавление, примеры и вывод. Разбираем пунктуацию, типичные ошибки и собираем связный текст из 5–6 предложений.",
  sections: [
    {
      itemId: "b2a-linking-words-01",
      title: "Связки контраста: although, though, even though, while, whereas",
      summary: "Учимся противопоставлять две мысли в одном предложении с помощью although, though, even though, while и whereas.",
      blocks: [
        p(
          "Уступительные и противительные союзы соединяют две части сложного предложения и показывают, что одна информация противоречит другой или сравнивается с ней. Главное правило: although, though, even though, while и whereas стоят перед придаточным предложением (подлежащее + глагол), а в главной части нельзя добавлять but.",
        ),
        table(
          ["Союз", "Оттенок значения", "Пример"],
          [
            { cells: ["although", "хотя, несмотря на то что (нейтрально)", "Although it was raining, we went for a walk."], audio: ["although", "Although it was raining, we went for a walk."] },
            { cells: ["though", "хотя (разговорнее; может стоять в конце предложения)", "The film was long. It wasn't boring, though."], audio: ["though", "The film was long. It wasn't boring, though."] },
            { cells: ["even though", "даже несмотря на то что (сильный контраст)", "Even though I was tired, I finished the report."], audio: ["even though", "Even though I was tired, I finished the report."] },
            { cells: ["while", "в то время как; хотя (часто при сравнении)", "While I understand your point, I still disagree."], audio: ["while", "While I understand your point, I still disagree."] },
            { cells: ["whereas", "тогда как (сравнение двух фактов)", "I like tea, whereas my sister prefers coffee."], audio: ["whereas", "I like tea, whereas my sister prefers coffee."] },
          ],
        ),
        note(
          "Типичные ошибки: Although it was raining, but we went out. → Although it was raining, we went out. После although нужно подлежащее и глагол (although it rained), а не существительное: although the rain → despite the rain. Союз though удобен в конце предложения: The hotel was cheap. The rooms were clean, though. Однако в начале предложения лучше хотя бы раз употребить although или even though, чтобы речь звучала разнообразнее.",
        ),
        list([
          "although / though / even though + придаточное: Although the hotel was cheap, the rooms were clean.",
          "though может стоять в конце: The hotel was cheap. The rooms were clean, though.",
          "while / whereas — для сравнения двух фактов: My brother loves sport, whereas I prefer reading.",
          "even though часто вводит факт, который особенно удивляет: Even though he had no experience, he got the job.",
        ]),
        quiz(
          [
            q("___ it was raining, we went for a walk.", ["Although", "Despite", "However", "Because of"], 0, "После although идёт придаточное с подлежащим и глаголом (it was raining). Despite требует существительного или -ing."),
            q("I like tea, ___ my sister prefers coffee.", ["although", "whereas", "even though", "despite"], 1, "Whereas — тогда как; сравнивает два факта в одном предложении."),
            q("Какое предложение с although построено без ошибки?", ["Although the hotel was expensive, but we enjoyed our stay.", "Although the hotel was expensive, we enjoyed our stay.", "Although the expensive hotel, we enjoyed our stay.", "Despite the hotel was expensive, we enjoyed our stay."], 1, "После although — придаточное (the hotel was expensive), а but в главной части не нужен. Despite не может вводить придаточное с глаголом."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения союзами контраста",
          "write",
          "~3 мин",
          "Соедини пары предложений с помощью although, even though или whereas:\n1. The ticket was expensive. We decided to buy it. (although)\n2. She was tired. She finished the project. (even though)\n3. I like tea. My sister prefers coffee. (whereas)\n4. He had no experience. He got the job. (although)",
          { answer: "1. Although the ticket was expensive, we decided to buy it.\n2. Even though she was tired, she finished the project.\n3. I like tea, whereas my sister prefers coffee.\n4. Although he had no experience, he got the job." },
        ),
        task(
          "speak-1",
          "Сравни себя с родственником",
          "speak",
          "~2 мин",
          "Расскажи вслух о себе и кем-то из семьи или друзей, используя 3–4 связки: although, even though, whereas, though.",
          { audio: ["Although my dad likes sport, he never watches football.", "I like tea, whereas my sister prefers coffee.", "Even though I was tired, I finished my homework."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях с контрастом",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. Although it was cold, but we went to the beach.\n2. Although the heavy rain, we went out.\n3. Even although she was tired, she finished the report.\n4. I like tea, although my sister prefers coffee.",
          { answer: "1. Although it was cold, we went to the beach.\n2. Despite the heavy rain, we went out. / Although it was raining heavily, we went out.\n3. Even though she was tired, she finished the report.\n4. I like tea, whereas my sister prefers coffee." },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-02",
      title: "despite и in spite of + существительное или -ing",
      summary: "Учимся противопоставлять следствие причине с помощью despite и in spite of и не путать их с although.",
      blocks: [
        p(
          "Предлоги despite и in spite of значат «несмотря на» и противопоставляют следствие причине. В отличие от although, после них нельзя ставить подлежащее и глагол: нужен только существительное, местоимение (despite this / despite that) или герундий (-ing). Если же хочется сохранить придаточное, используем despite the fact that + подлежащее + глагол.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["despite + существительное", "Despite the rain, the match went ahead.", "Несмотря на дождь, матч состоялся."], audio: ["Despite the rain, the match went ahead."] },
            { cells: ["in spite of + существительное", "In spite of the traffic, we arrived on time.", "Несмотря на пробки, мы приехали вовремя."], audio: ["In spite of the traffic, we arrived on time."] },
            { cells: ["despite + -ing", "Despite being tired, she finished the project.", "Несмотря на усталость, она закончила проект."], audio: ["Despite being tired, she finished the project."] },
            { cells: ["in spite of + -ing", "In spite of feeling ill, he went to work.", "Несмотря на плохое самочувствие, он пошёл на работу."], audio: ["In spite of feeling ill, he went to work."] },
            { cells: ["despite the fact that + придаточное", "We enjoyed the trip despite the fact that the hotel was awful.", "Нам понравилась поездка, несмотря на то что отель был ужасным."], audio: ["We enjoyed the trip despite the fact that the hotel was awful."] },
            { cells: ["despite this / despite that", "The flat was small. Despite this, we liked it.", "Квартира была маленькой. Несмотря на это, она нам понравилась."], audio: ["The flat was small. Despite this, we liked it."] },
          ],
        ),
        note(
          "Типичные ошибки: despite of the rain → despite the rain; in spite the rain → in spite of the rain; despite it was raining → despite the rain или despite the fact that it was raining; despite the rain was heavy → despite the heavy rain. Запомни написание: despite — слитно, in spite of — в три слова. Оба варианта взаимозаменяемы, но in spite of звучит чуть более разговорно.",
        ),
        list([
          "Сравни: Although it was raining… = Despite the rain… = In spite of the rain… = Despite the fact that it was raining…",
          "Сравни: Although she was tired… = Despite being tired… = In spite of her tiredness…",
          "После despite / in spite of: существительное (the rain), местоимение (this, that) или -ing (being tired).",
          "Если дальше идёт подлежащее и глагол, добавляем the fact that: despite the fact that she was tired.",
        ]),
        quiz(
          [
            q("___ the heavy traffic, we arrived at the airport on time.", ["Although", "Despite", "Even though", "However"], 1, "После despite — существительное (the heavy traffic). Although и even though требуют придаточного с подлежащим и глаголом."),
            q("In spite of ___ very tired, she kept working.", ["she was", "being", "be", "to be"], 1, "In spite of + -ing: in spite of being tired."),
            q("Какое предложение с despite или in spite of построено без ошибки?", ["Despite of the rain, we went out.", "Despite the fact that it was raining, we went out.", "Despite it was raining, we went out.", "In spite the rain, we went out."], 1, "Despite the fact that + придаточное — правильный вариант; в остальных ошибки: despite of, despite + придаточное, in spite без of."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с despite / in spite of",
          "write",
          "~3 мин",
          "Перепиши предложения с although, используя despite или in spite of:\n1. Although the weather was cold, we went hiking.\n2. Although she had little experience, she got the job.\n3. Although he was ill, he came to the meeting.\n4. Although the prices were high, we bought the tickets.",
          { answer: "1. Despite the cold weather, we went hiking.\n2. In spite of having little experience, she got the job.\n3. Despite being ill, he came to the meeting.\n4. In spite of the high prices, we bought the tickets." },
        ),
        task(
          "check-1",
          "Исправь ошибки с despite и in spite of",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. Despite of the noise, I fell asleep.\n2. In spite of she was tired, she stayed.\n3. Despite the hotel was expensive, we liked it.\n4. Even although the plan was risky, they tried it.",
          { answer: "1. Despite the noise, I fell asleep.\n2. In spite of being tired, she stayed. / Despite the fact that she was tired, she stayed.\n3. Despite the fact that the hotel was expensive, we liked it. / Despite the high price of the hotel, we liked it.\n4. Even though the plan was risky, they tried it." },
        ),
        task(
          "speak-1",
          "Несмотря на препятствия",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, которые ты сделал(а) несмотря на препятствия. Используй despite, in spite of и despite the fact that.",
          { audio: ["Despite the bad weather, I went for a run.", "In spite of being busy, I finished the book.", "Despite the fact that the exam was difficult, I passed it."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-03",
      title: "however, nevertheless, on the other hand, in contrast",
      summary: "Учимся противопоставлять самостоятельные предложения и абзацы с помощью however, nevertheless, on the other hand, in contrast и on the contrary.",
      blocks: [
        p(
          "Связки-наречия (however, nevertheless, on the other hand, in contrast, on the contrary) соединяют не части одного предложения, а самостоятельные предложения или абзацы. Они показывают, что новая мысль противопоставлена предыдущей или рассматривает её с другой стороны. Здесь особенно важна пунктуация: however и nevertheless обычно выделяются запятой и стоят в начале предложения или после точки с запятой.",
        ),
        table(
          ["Связка", "Значение", "Позиция и пример"],
          [
            { cells: ["however", "однако, тем не менее", "The hotel was cheap. However, the rooms were clean and comfortable."], audio: ["however", "The hotel was cheap. However, the rooms were clean and comfortable."] },
            { cells: ["nevertheless", "тем не менее (формальное)", "The task was difficult. Nevertheless, we finished it on time."], audio: ["nevertheless", "The task was difficult. Nevertheless, we finished it on time."] },
            { cells: ["on the other hand", "с другой стороны", "Renting a flat is flexible. On the other hand, it can be expensive."], audio: ["on the other hand", "Renting a flat is flexible. On the other hand, it can be expensive."] },
            { cells: ["in contrast", "напротив, для контраста", "In contrast, the second study showed no improvement."], audio: ["in contrast", "In contrast, the second study showed no improvement."] },
            { cells: ["on the contrary", "напротив, наоборот (опровергает отрицание)", "The film wasn't boring. On the contrary, it was one of the best I've seen."], audio: ["on the contrary", "The film wasn't boring. On the contrary, it was one of the best I've seen."] },
            { cells: ["in contrast to / with", "в отличие от (перед существительным)", "In contrast to her sister, Anna is very quiet."], audio: ["in contrast to", "In contrast to her sister, Anna is very quiet."] },
          ],
        ),
        note(
          "However не ставится там, где в русском «однако» стоит внутри предложения без пауз: The hotel was cheap, however the rooms were clean — так писать не стоит. Правильно: The hotel was cheap. However, the rooms were clean. Или: The hotel was cheap; however, the rooms were clean. Не путай on the other hand (другая сторона вопроса) и on the contrary (опровержение: «как раз наоборот»).",
        ),
        list([
          "however: в начале предложения (However, …) или после точки с запятой (…; however, …); не после запятой между подлежащим и сказуемым.",
          "nevertheless / nonetheless — формальные синонимы however: Nevertheless, the plan has one serious drawback.",
          "on the other hand — с другой стороны (часто в паре с on the one hand).",
          "in contrast — напротив, для резкой смены картины; in contrast to + существительное.",
          "on the contrary — только когда мы говорим «нет, как раз наоборот»: It wasn't cold. On the contrary, it was very warm.",
        ]),
        quiz(
          [
            q("The hotel was cheap. ___, the rooms were clean and comfortable.", ["However", "Although", "Despite", "Whereas"], 0, "However — однако; стоит в начале предложения и выделяется запятой. Although, despite и whereas так не употребляются."),
            q("The film wasn't boring at all. ___, it was one of the best I've seen.", ["On the other hand", "On the contrary", "In contrast to", "Nevertheless"], 1, "On the contrary — напротив, как раз наоборот: опровергает отрицание wasn't boring."),
            q("В каком предложении however стоит на месте и выделено запятой?", ["The flat is small, however it is cosy.", "The flat is small. However, it is cosy.", "The flat is small. However it is cosy.", "However the flat is small, it is cosy."], 1, "However открывает новое предложение и выделяется запятой: The flat is small. However, it is cosy."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения связками-наречиями",
          "write",
          "~3 мин",
          "Соедини две мысли с помощью however, nevertheless, on the other hand или on the contrary:\n1. The exam was difficult. We all passed it. (nevertheless)\n2. Living in the city is convenient. It can be very noisy. (on the other hand)\n3. He is not lazy. He is one of the hardest-working people I know. (on the contrary)\n4. The first hotel was full. We found another one. (however)",
          { answer: "1. The exam was difficult. Nevertheless, we all passed it.\n2. Living in the city is convenient. On the other hand, it can be very noisy.\n3. He is not lazy. On the contrary, he is one of the hardest-working people I know.\n4. The first hotel was full. However, we found another one." },
        ),
        task(
          "check-1",
          "Исправь ошибки в пунктуации и выборе связки",
          "check",
          "~2 мин",
          "В каждом предложении ошибка: пунктуация или неподходящая связка. Исправь:\n1. The hotel was cheap, however the rooms were small.\n2. It wasn't expensive. On the other hand, it was quite cheap.\n3. She was tired. Nevertheless she stayed.\n4. The film was boring. In contrast, it was one of the funniest films I've seen.",
          { answer: "1. The hotel was cheap. However, the rooms were small.\n2. It wasn't expensive. On the contrary, it was quite cheap.\n3. She was tired. Nevertheless, she stayed.\n4. The film wasn't boring. On the contrary, it was one of the funniest films I've seen." },
        ),
        task(
          "speak-1",
          "Сравни два варианта",
          "speak",
          "~2 мин",
          "Сравни вслух два варианта (поезд или самолёт, онлайн или офлайн, город или деревня), используя however, on the other hand и nevertheless.",
          { audio: ["Going by train is cheap. On the other hand, it takes much longer.", "Online lessons are convenient. However, they need a lot of self-discipline.", "The first plan wasn't perfect. Nevertheless, we decided to try it."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-04",
      title: "therefore, as a result, consequently, due to, owing to",
      summary: "Различаем связки причины и следствия и учимся правильно выбирать, что стоит после них: существительное или целое предложение.",
      blocks: [
        p(
          "Связки причины и следствия отвечают на вопросы «почему?» и «что случилось в результате?». Важно различать, что стоит после связки: после due to, owing to, because of и as a result of нужно существительное или -ing (due to the storm), а therefore, consequently, as a result и as a consequence соединяют самостоятельные предложения (The flight was cancelled. As a result, we had to stay overnight).",
        ),
        table(
          ["Связка", "Что после неё", "Пример"],
          [
            { cells: ["due to", "существительное", "The flight was cancelled due to the storm."], audio: ["due to", "The flight was cancelled due to the storm."] },
            { cells: ["owing to", "существительное", "Owing to the storm, all flights were cancelled."], audio: ["owing to", "Owing to the storm, all flights were cancelled."] },
            { cells: ["as a result of", "существительное", "The road was closed as a result of the accident."], audio: ["as a result of", "The road was closed as a result of the accident."] },
            { cells: ["therefore, …", "самостоятельное предложение", "He missed the deadline. Therefore, the project was delayed."], audio: ["therefore", "He missed the deadline. Therefore, the project was delayed."] },
            { cells: ["consequently, …", "самостоятельное предложение", "He missed the deadline; consequently, the project was delayed."], audio: ["consequently", "He missed the deadline; consequently, the project was delayed."] },
            { cells: ["as a result, …", "самостоятельное предложение", "The flight was cancelled. As a result, we had to stay overnight."], audio: ["as a result", "The flight was cancelled. As a result, we had to stay overnight."] },
            { cells: ["as a consequence, …", "самостоятельное предложение", "The road was closed, and as a consequence we had to take a detour."], audio: ["as a consequence", "The road was closed, and as a consequence we had to take a detour."] },
          ],
        ),
        note(
          "Типичные ошибки: due to the flight was cancelled → the flight was cancelled due to the storm (или due to the fact that…). После due to и owing to не может стоять придаточное с подлежащим и глаголом без the fact that. Сравни: The match was cancelled because of the rain (нейтрально) = due to the rain (формально) = owing to the rain (формально, книжное).",
        ),
        list([
          "Причина + существительное: due to, owing to, because of, as a result of, thanks to (положительный оттенок).",
          "Следствие + предложение: therefore, consequently, as a result, as a consequence, thus.",
          "Позиция: связки следствия обычно стоят в начале предложения после точки или после точки с запятой: The road was closed; therefore, we had to take a detour.",
          "Формальные варианты с придаточным: due to the fact that / owing to the fact that + подлежащее + глагол.",
        ]),
        quiz(
          [
            q("The flight was cancelled ___ the storm.", ["due to", "therefore", "consequently", "as a result"], 0, "После due to идёт существительное (the storm). Therefore, consequently и as a result соединяют предложения."),
            q("He missed the deadline; ___, the project was delayed.", ["due to", "owing to", "consequently", "because of"], 2, "Consequently — следовательно, в результате; стоит после точки с запятой и вводит следствие."),
            q("Какое предложение с owing to построено без ошибки?", ["Owing to the weather was bad, we stayed at home.", "Owing to the bad weather, we stayed at home.", "Owing to it rained, we stayed at home.", "Owing to of the bad weather, we stayed at home."], 1, "После owing to — существительное (the bad weather); лишнее of и придаточное с глаголом недопустимы."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени причину и следствие формальными связками",
          "write",
          "~3 мин",
          "Перепиши предложения, используя связку в скобках:\n1. The match was cancelled because of the rain. (due to)\n2. He didn't study, so he failed the test. (consequently)\n3. The company lost money because of the crisis. (owing to)\n4. The road was closed, so we had to take a detour. (as a result)",
          { answer: "1. The match was cancelled due to the rain.\n2. He didn't study. Consequently, he failed the test.\n3. Owing to the crisis, the company lost money.\n4. The road was closed. As a result, we had to take a detour." },
        ),
        task(
          "check-1",
          "Исправь ошибки со связками причины и следствия",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. The flight was delayed due to the weather was bad.\n2. Owing to the rain, but we continued the match.\n3. He was ill, as a result he didn't come to school.\n4. Due to of the strike, the trains stopped.",
          { answer: "1. The flight was delayed due to the bad weather. / …due to the fact that the weather was bad.\n2. Owing to the rain, we continued the match.\n3. He was ill. As a result, he didn't come to school.\n4. Due to the strike, the trains stopped." },
        ),
        task(
          "speak-1",
          "Причина и следствие",
          "speak",
          "~2 мин",
          "Придумай и произнеси вслух 4 предложения с причиной и следствием: два с due to / owing to, два с as a result / consequently.",
          { audio: ["Due to heavy traffic, I was late for school.", "The match was cancelled due to the storm.", "The road was closed. As a result, we had to take a detour.", "He didn't study. Consequently, he failed the test."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-05",
      title: "in order to, so as to, so that, to + инфинитив",
      summary: "Учимся выражать цель: to + инфинитив, in order to, so as to и so that с придаточным предложением.",
      blocks: [
        p(
          "Связки цели отвечают на вопрос «зачем?». Самый простой способ — to + инфинитив (I came to help you). Более формальные варианты — in order to и so as to + инфинитив. Если же после «чтобы» нужно подлежащее с глаголом (кто-то что-то может или сможет сделать), используем so that + придаточное (Speak louder so that everyone can hear you).",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["to + инфинитив", "I got up early to catch the first train.", "Я встал рано, чтобы успеть на первый поезд."], audio: ["I got up early to catch the first train."] },
            { cells: ["in order to + инфинитив", "I got up early in order to catch the first train.", "Я встал рано, чтобы успеть на первый поезд."], audio: ["I got up early in order to catch the first train."] },
            { cells: ["so as to + инфинитив", "She spoke slowly so as to be understood.", "Она говорила медленно, чтобы её поняли."], audio: ["She spoke slowly so as to be understood."] },
            { cells: ["so that + подлежащее + can / could / will / would", "Speak louder so that everyone can hear you.", "Говори громче, чтобы все тебя слышали."], audio: ["Speak louder so that everyone can hear you."] },
            { cells: ["in order not to / so as not to + инфинитив", "I left early in order not to miss the bus.", "Я вышел рано, чтобы не пропустить автобус."], audio: ["I left early in order not to miss the bus."] },
            { cells: ["so that … not / wouldn't", "I left early so that I wouldn't miss the bus.", "Я вышел рано, чтобы не пропустить автобус."], audio: ["I left early so that I wouldn't miss the bus."] },
          ],
        ),
        note(
          "После so that нельзя поставить голый инфинитив: Speak louder so that everyone can hear you (не so that hear you). После in order to и so as to частицу to не забываем: in order to catch (не in order catch). Для цели не используем for + -ing: I came for helping → I came to help / I came in order to help. Отрицание: in order not to, so as not to, so that … not.",
        ),
        list([
          "to + инфинитив: самый частый и нейтральный вариант.",
          "in order to + инфинитив: формальнее, можно в начале предложения.",
          "so as to + инфинитив: формально, обычно в середине предложения (She spoke slowly so as to…).",
          "so that + подлежащее + can / could / will / would: когда действуют разные лица (I'll text you so that you know the time).",
          "Отрицание: in order not to miss… / so as not to miss… / so that I wouldn't miss…",
        ]),
        quiz(
          [
            q("I got up early ___ catch the first train.", ["so as", "in order to", "so that", "for"], 1, "In order to + инфинитив: in order to catch. So as требует to, so that — подлежащее и глагол, for — существительное."),
            q("Speak louder ___ everyone can hear you.", ["so as to", "in order to", "so that", "to"], 2, "После so that нужно придаточное с подлежащим и глаголом: so that everyone can hear you."),
            q("Какое предложение с so as to построено без ошибки?", ["She spoke slowly so as to be understood.", "She spoke slowly so as be understood.", "She spoke slowly in order be understood.", "She spoke slowly for being understood."], 0, "So as to + инфинитив: so as to be understood."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вырази цель",
          "write",
          "~3 мин",
          "Соедини предложения с помощью in order to, so that или so as not to:\n1. I went to the library. I wanted to find a book. (in order to)\n2. I'll send you a message. You will know the time. (so that)\n3. She left quietly. She didn't want to wake the baby. (so as not to)\n4. He took a taxi. He wanted to arrive on time. (so that)",
          { answer: "1. I went to the library in order to find a book.\n2. I'll send you a message so that you will know the time.\n3. She left quietly so as not to wake the baby.\n4. He took a taxi so that he could arrive on time." },
        ),
        task(
          "check-1",
          "Исправь ошибки со связками цели",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. I came in order help you.\n2. Speak slowly so that everyone can understands you.\n3. She left early so as not miss the bus.\n4. I'm studying hard for to pass the exam.",
          { answer: "1. I came in order to help you.\n2. Speak slowly so that everyone can understand you.\n3. She left early so as not to miss the bus.\n4. I'm studying hard to pass the exam. (или in order to pass / so as to pass)" },
        ),
        task(
          "speak-1",
          "Зачем ты это делаешь?",
          "speak",
          "~2 мин",
          "Назови вслух три цели: зачем ты учишь английский, зачем ставишь будильник и зачем записал(а) адрес. Используй in order to, so that и so as not to.",
          { audio: ["I'm learning English in order to get a better job.", "I always set two alarms so that I don't oversleep.", "I wrote the address down so as not to forget it."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-06",
      title: "besides, moreover, furthermore, in addition",
      summary: "Учимся добавлять аргументы и информацию с помощью besides, moreover, furthermore, in addition, in addition to и what is more.",
      blocks: [
        p(
          "Связки добавления помогают не просто перечислить факты, а показать, что новая мысль усиливает или дополняет предыдущую. Besides, moreover, furthermore, in addition и what is more вводят дополнительный аргумент и обычно стоят в начале предложения или после точки с запятой. Слова in addition to и besides могут быть и предлогами со значением «помимо».",
        ),
        table(
          ["Связка", "Оттенок и позиция", "Пример"],
          [
            { cells: ["moreover", "более того (формальное, усиливает аргумент)", "The plan is expensive. Moreover, it may not solve the problem."], audio: ["moreover", "The plan is expensive. Moreover, it may not solve the problem."] },
            { cells: ["furthermore", "кроме того, в дополнение (формальное)", "Furthermore, the survey showed that students sleep less than they should."], audio: ["furthermore", "Furthermore, the survey showed that students sleep less than they should."] },
            { cells: ["in addition", "в дополнение, кроме того", "In addition, the museum offers free guided tours."], audio: ["in addition", "In addition, the museum offers free guided tours."] },
            { cells: ["in addition to + существительное / -ing", "помимо (перед существительным или герундием)", "In addition to being cheap, the hotel was very clean."], audio: ["in addition to being cheap, the hotel was very clean."] },
            { cells: ["besides", "кроме того; к тому же (чуть разговорнее)", "The flat is too small. Besides, it's too expensive for us."], audio: ["besides", "The flat is too small. Besides, it's too expensive for us."] },
            { cells: ["besides + существительное / -ing", "помимо (как предлог)", "Besides playing football, he goes swimming twice a week."], audio: ["besides playing football, he goes swimming twice a week."] },
            { cells: ["what is more", "более того, к тому же", "The course is free. What is more, it's available online."], audio: ["what is more", "The course is free. What is more, it's available online."] },
          ],
        ),
        note(
          "Пунктуация: moreover, furthermore, in addition, what is more и besides в начале предложения выделяются запятой: Moreover, the plan is risky. После in addition to и besides (как предлогов) нужно существительное или -ing: in addition to being cheap (не to be cheap). Помни, что besides имеет два значения: «кроме того» (в начале предложения) и «помимо» (перед существительным).",
        ),
        list([
          "Усиление: moreover, furthermore, what is more — «более того».",
          "Простое добавление: in addition, additionally, also, as well.",
          "Помимо чего-то: in addition to + существительное / -ing, apart from + существительное / -ing, besides + существительное / -ing.",
          "Позиция: связки-наречия открывают предложение и выделяются запятой; also обычно стоит перед смысловым глаголом или после be.",
        ]),
        quiz(
          [
            q("The plan is expensive. ___, it may not solve the problem.", ["Besides playing", "Moreover", "In addition to", "Despite"], 1, "Moreover — более того; вводит дополнительный аргумент и выделяется запятой. In addition to требует существительного или -ing."),
            q("___ being cheap, the hotel was very clean.", ["In addition", "Moreover", "In addition to", "What is more"], 2, "После in addition to нужен герундий (being cheap): in addition to being cheap."),
            q("В каком предложении besides употреблено правильно?", ["Besides, playing football, he goes swimming.", "Besides playing football, he goes swimming twice a week.", "Besides to play football, he goes swimming.", "Besides play football, he goes swimming."], 1, "Besides как предлог «помимо» + -ing: besides playing football. Если besides = «кроме того», оно открывает предложение и выделяется запятой: Besides, he plays football."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни предложения",
          "write",
          "~3 мин",
          "Заполни пропуски: besides, moreover, in addition to, what is more.\n1. The course is free. ___, it's available online.\n2. ___ having a great view, the flat is very quiet.\n3. The hotel was cheap. ___, the staff were friendly.\n4. She's a good student. ___, she plays the violin.",
          { answer: "1. What is more,\n2. In addition to\n3. Moreover, / Besides,\n4. Moreover, / What is more, / Besides," },
        ),
        task(
          "check-1",
          "Исправь ошибки со связками добавления",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. Moreover the plan is expensive, it may not work.\n2. In addition to be cheap, the hotel was clean.\n3. Besides to play football, he goes swimming.\n4. The course is free, moreover, it's available online.",
          { answer: "1. Moreover, the plan is expensive, and it may not work. / Moreover, the plan is expensive; it may not work.\n2. In addition to being cheap, the hotel was clean.\n3. Besides playing football, he goes swimming.\n4. The course is free. Moreover, it's available online." },
        ),
        task(
          "speak-1",
          "Три аргумента в пользу английского",
          "speak",
          "~2 мин",
          "Приведи вслух три дополнительных аргумента в пользу изучения английского, используя moreover, in addition to и besides.",
          { audio: ["Learning English is useful for travel. Moreover, it opens career opportunities.", "In addition to helping with work, English gives access to films and books.", "Besides, it's a great way to train your memory."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-07",
      title: "for example, for instance, such as, in particular",
      summary: "Учимся приводить примеры и уточнения с помощью for example, for instance, such as, in particular и namely.",
      blocks: [
        p(
          "Связки примера помогают сделать утверждение конкретным. For example и for instance вводят целое предложение или пример-факт; such as и like стоят перед перечислением существительных; in particular выделяет один яркий пример; namely уточняет и называет что-то точно.",
        ),
        table(
          ["Связка", "Что после неё", "Пример"],
          [
            { cells: ["for example / for instance", "предложение или пример; выделяется запятыми", "Many students work part-time. For example, my cousin has a job in a café."], audio: ["for example", "Many students work part-time. For example, my cousin has a job in a café."] },
            { cells: ["such as", "существительное или список существительных (без запятой после)", "Many sports, such as swimming and cycling, are good for your health."], audio: ["such as", "Many sports, such as swimming and cycling, are good for your health."] },
            { cells: ["in particular", "существительное; выделяется запятыми", "I love fruit, in particular peaches."], audio: ["in particular", "I love fruit, in particular peaches."] },
            { cells: ["namely", "«а именно», уточняет сказанное", "Only one student passed, namely Tom."], audio: ["namely", "Only one student passed, namely Tom."] },
            { cells: ["like", "разговорный аналог such as", "Many sports like swimming and cycling are good for you."], audio: ["like", "Many sports like swimming and cycling are good for you."] },
          ],
        ),
        note(
          "Типичные ошибки: после such as не ставим запятую и не используем целое предложение с глаголом: such as swimming and cycling (не such as you swim). For example и for instance обычно выделяются запятыми: For example, my cousin has a job in a café. Сравни: such as — перед перечислением внутри предложения; for example — перед отдельным примером или в начале предложения.",
        ),
        list([
          "for example / for instance: в начале предложения (For example, …) или внутри него (…, for instance, …).",
          "such as: перед существительными, без запятой после: Many sports, such as swimming and cycling, are healthy.",
          "in particular: чтобы выделить один пример из группы: I love fruit, in particular peaches.",
          "namely: чтобы назвать что-то точно: Only one student passed, namely Tom.",
          "like: разговорный вариант such as; в формальном тексте лучше such as.",
        ]),
        quiz(
          [
            q("Many sports, ___ swimming and cycling, are good for your health.", ["for example", "such as", "in particular", "namely"], 1, "Such as стоит перед перечислением существительных: such as swimming and cycling."),
            q("I love fruit, ___ peaches.", ["such as", "in particular", "for instance", "namely"], 1, "In particular выделяет один конкретный пример из группы: in particular peaches."),
            q("В каком варианте for example и such as употреблены правильно?", ["Many students work part-time, for example my cousin has a job in a café.", "Many students work part-time. For example, my cousin has a job in a café.", "Many students work part-time, such as my cousin has a job in a café.", "Many students work part-time such as my cousin has a job in a café."], 1, "For example вводит отдельное предложение и выделяется запятой. Such as не может вводить целое предложение с глаголом, а вариант 1 неверен по пунктуации."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски",
          "write",
          "~3 мин",
          "Вставь for example, such as, in particular или namely:\n1. Many countries, ___ Japan and Norway, have long coastlines.\n2. I prefer fruit, ___ peaches and cherries.\n3. Only one person knew the answer, ___ Anna.\n4. Some students spend too much time online. ___, my little brother plays games for hours.",
          { answer: "1. such as\n2. in particular\n3. namely\n4. For example" },
        ),
        task(
          "check-1",
          "Исправь ошибки в примерах",
          "check",
          "~2 мин",
          "В каждом предложении ошибка. Исправь её:\n1. Many sports, such as, swimming and cycling, are good for your health.\n2. Many students work part-time, for example my cousin has a job in a café.\n3. Only one student passed, such as Tom.\n4. I love fruit, particular peaches.",
          { answer: "1. Many sports, such as swimming and cycling, are good for your health.\n2. Many students work part-time. For example, my cousin has a job in a café.\n3. Only one student passed, namely Tom.\n4. I love fruit, in particular peaches." },
        ),
        task(
          "speak-1",
          "Приведи примеры",
          "speak",
          "~2 мин",
          "Приведи вслух 3–4 примера на разные темы, используя for example, such as, in particular и namely.",
          { audio: ["Many sports, such as swimming and cycling, are good for your health.", "I love fruit, in particular peaches and cherries.", "For example, my cousin learned more from books than from videos."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-08",
      title: "Логически связываю абзацы текста",
      summary: "Учимся строить абзац: тематическое предложение, подкрепляющие аргументы, контраст, следствие и вывод — с подходящими связками.",
      blocks: [
        p(
          "Связки работают не только внутри предложения, но и между предложениями и абзацами. Хороший абзац состоит из тематического предложения (topic sentence), нескольких подкрепляющих предложений (supporting sentences) и вывода или перехода к следующей мысли. Чтобы текст был связным, связки подбирают по смыслу: для перечисления — firstly, in addition; для контраста — however; для следствия — as a result; для вывода — all in all.",
        ),
        list(
          [
            "Тематическое предложение: называет главную мысль абзаца (Sport is one of the best ways to stay healthy).",
            "Подкрепление: Firstly, … / For example, … / In addition, …",
            "Контраст или ограничение: However, … / Nevertheless, … / On the other hand, …",
            "Следствие: As a result, … / Consequently, …",
            "Вывод абзаца или текста: All in all, … / To sum up, … / Overall, …",
          ],
          true,
        ),
        table(
          ["Функция", "Связки", "Пример"],
          [
            { cells: ["Перечисление", "firstly, secondly, finally, last but not least", "Firstly, sport keeps us healthy."], audio: ["Firstly, sport keeps us healthy."] },
            { cells: ["Добавление", "in addition, moreover, furthermore, what is more", "In addition, it teaches teamwork."], audio: ["In addition, it teaches teamwork."] },
            { cells: ["Контраст", "however, nevertheless, on the other hand", "However, it can be dangerous without a coach."], audio: ["However, it can be dangerous without a coach."] },
            { cells: ["Следствие", "as a result, therefore, consequently", "As a result, players learn to respect rules."], audio: ["As a result, players learn to respect rules."] },
            { cells: ["Вывод", "all in all, to sum up, overall", "All in all, sport is worth the effort."], audio: ["All in all, sport is worth the effort."] },
          ],
        ),
        note(
          "Образец абзаца: Firstly, sport keeps us healthy. In addition, it teaches us to work in a team. However, it can be dangerous without a good coach. As a result, many schools offer special safety lessons. All in all, sport is worth the effort if we are careful.\nНе ставьте связку в каждый слот: если предложения и так логично следуют друг за другом, связка не нужна. Старайтесь не повторять одно и то же слово (in addition… in addition…): используйте синонимы (moreover, furthermore, what is more). И следите, чтобы связка подходила по смыслу: however — для контраста, as a result — для следствия, for example — для примера. Слова-ссылки this, these, such, it тоже помогают связывать предложения: This is why…",
        ),
        quiz(
          [
            q("Sport is fun. ___, it can be dangerous without a coach. Какая связка лучше всего подходит для контраста?", ["In addition", "However", "As a result", "For example"], 1, "However — однако; вводит противопоставление: спорт весёлый, но без тренера может быть опасен."),
            q("В абзаце: Firstly, sport keeps us healthy. ___, it teaches teamwork. Какая связка лучше всего дополнит перечисление?", ["Nevertheless", "In addition", "On the contrary", "Due to"], 1, "In addition — кроме того; добавляет второй аргумент к первому."),
            q("Что обычно НЕ стоит в конце абзаца-вывода?", ["All in all, sport is worth the effort.", "To sum up, both options have advantages.", "Overall, the results were positive.", "However, it can be dangerous without a coach."], 3, "However вводит контраст и новую мысль, а не подводит итог; вывод подводят all in all, to sum up, overall."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши абзац о спорте в школе",
          "write",
          "~4 мин",
          "Напиши абзац из 5–6 предложений на тему «Нужен ли спорт в школе?». Используй связки firstly, in addition, however, as a result, all in all.",
          { answer: "Образец: Firstly, sport keeps students healthy and active. In addition, it teaches them to work in a team. However, sport can be dangerous without a good coach. As a result, schools should offer safety lessons and the right equipment. All in all, sport is worth the effort if it is organised properly." },
        ),
        task(
          "check-1",
          "Замени неподходящие связки",
          "check",
          "~2 мин",
          "В каждом предложении связка не подходит по смыслу. Замени её:\n1. Sport is fun. In addition, it can be dangerous without a coach.\n2. Sport is healthy. However, it teaches teamwork.\n3. He was ill. For example, he stayed at home.\n4. She was tired. On the contrary, she finished the report.",
          { answer: "1. However, it can be dangerous without a coach.\n2. In addition, it teaches teamwork.\n3. As a result, he stayed at home.\n4. Nevertheless, she finished the report. / However, she finished the report." },
        ),
        task(
          "speak-1",
          "Расскажи абзац по памяти",
          "speak",
          "~2 мин",
          "Расскажи вслух абзац о спорте из образца, не подглядывая. Следи за паузами после связок.",
          { audio: ["Firstly, sport keeps us healthy.", "In addition, it teaches teamwork.", "However, it can be dangerous without a coach.", "All in all, sport is worth the effort."] },
        ),
      ],
    },
    {
      itemId: "b2a-linking-words-09",
      title: "Пишу короткий текст с разнообразными связками",
      summary: "Собираем всё вместе: пишем короткий текст из 5–6 предложений с разнообразными связками и проверяем его по чек-листу.",
      blocks: [
        p(
          "Итоговый навык — связать в коротком тексте разные по функции связки: контраст, причину, следствие, добавление, пример и вывод. Хороший текст из 5–6 предложений не перенасыщен связками: одна-две на предложение, без повторов, и каждая — к месту.\nОбразец текста: Although online learning is convenient, it is not suitable for everyone. Firstly, it requires a lot of self-discipline. In addition, students miss live communication with their classmates. However, it is becoming more popular because it saves time and money. As a result, many schools now offer both online and offline lessons. All in all, the best option depends on the student.",
        ),
        table(
          ["Что проверить", "Вопрос", "Пример"],
          [
            { cells: ["Контраст", "есть ли противопоставление?", "Although… / However, … / Despite…"], audio: ["Although it was raining, we went out."] },
            { cells: ["Причина и следствие", "понятно ли, почему что-то произошло?", "because of / due to / as a result / consequently"], audio: ["The flight was cancelled due to the storm."] },
            { cells: ["Добавление", "добавляют ли предложения новую мысль?", "In addition, … / Moreover, …"], audio: ["In addition, it teaches teamwork."] },
            { cells: ["Пример", "подкреплены ли утверждения примерами?", "For example, … / such as…"], audio: ["For example, my cousin learned more from books."] },
            { cells: ["Цель", "объяснено ли, зачем?", "in order to / so that"], audio: ["I got up early in order to catch the train."] },
            { cells: ["Вывод", "подведён ли итог?", "All in all, … / To sum up, …"], audio: ["All in all, sport is worth the effort."] },
          ],
        ),
        note(
          "Частые ошибки в текстах уровня B2: 1) although…, but…; 2) despite + придаточное с глаголом; 3) however внутри предложения без знаков препинания; 4) so that + инфинитив; 5) for + -ing для цели (для цели — to / in order to); 6) повтор одних и тех же связок. Проверь свой текст по этим пунктам перед сдачей.",
        ),
        list([
          "План текста: 1) вступление с главной мыслью; 2) первый аргумент + пример (Firstly, … For example, …); 3) второй аргумент (In addition, …); 4) противоположная точка зрения или ограничение (However, …); 5) следствие (As a result, …); 6) вывод (All in all, …).",
          "Объём: 5–6 предложений; связки не должны повторяться.",
          "Проверка: каждая связка подходит по смыслу, пунктуация на месте, нет although… but… и despite + придаточное.",
        ]),
        quiz(
          [
            q("В тексте: Online learning is convenient. ___, it is not suitable for everyone. Какая связка лучше всего подходит?", ["For example", "However", "In addition", "So that"], 1, "However — однако; здесь противопоставление: удобно, но подходит не всем."),
            q("Какая связка выражает цель в предложении I took a part-time job ___ earn some money?", ["so that", "in order to", "despite", "as a result"], 1, "In order to + инфинитив выражает цель; so that требует подлежащего и глагола."),
            q("Найди предложение с ошибкой.", ["Although online lessons are convenient, they require discipline.", "Despite the bad weather, we had a great trip.", "Although it was late, but we decided to continue.", "The road was closed; as a result, we took a detour."], 2, "После although (как и после though) в главной части не ставится but: Although it was late, we decided to continue."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст с разнообразными связками",
          "write",
          "~5 мин",
          "Напиши короткий текст (5–6 предложений) на одну из тем: «Онлайн-обучение», «Жизнь в большом городе», «Социальные сети». Используй не меньше пяти разных связок из урока: although / however / in addition / for example / as a result / all in all.",
          { answer: "Образец: Although social media helps people stay in touch, it has some serious drawbacks. Firstly, it can take up a lot of time. For example, many students spend hours scrolling instead of studying. In addition, false information spreads very quickly online. However, social media also helps people share ideas and find new friends. As a result, we should use it carefully and think about what we read. All in all, social media is a useful tool if we control the time we spend on it." },
        ),
        task(
          "speak-1",
          "Расскажи текст вслух",
          "speak",
          "~2 мин",
          "Расскажи свой текст вслух, не читая с листа. Постарайся сохранить все связки и не делать длинных пауз перед ними.",
          { audio: ["Although social media helps people stay in touch, it has some drawbacks.", "For example, many students spend hours scrolling.", "In addition, false information spreads very quickly.", "All in all, social media is a useful tool."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перечитай свой текст и подчеркни связки. Через 3 дня напиши новый текст на 5–6 предложений на другую тему, используя не меньше пяти связок, и проверь его по чек-листу из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
