// Урок B2.1 · Тема «Причастные обороты: -ing и -ed» (participle-clauses).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PARTICIPLE_CLAUSES_LESSON: CourseLesson = {
  slug: "participle-clauses",
  title: "Причастные обороты: -ing и -ed",
  subtitle:
    "Учимся сокращать предложения с помощью причастных оборотов: present participle для одновременных действий, past participle для пассива, having + V3 для последовательности, отрицательные обороты и главное правило о подлежащем.",
  sections: [
    {
      itemId: "b2a-participle-clauses-01",
      title: "Что такое participle clauses и зачем они нужны",
      summary: "Понимаем, как причастные обороты сокращают придаточные предложения и почему они так важны в письменной речи.",
      blocks: [
        p(
          "Причастный оборот (participle clause) — это сокращённое придаточное предложение, в котором нет подлежащего и союза, а вместо глагола стоит причастие: Walking home, I met my old friend. = When I was walking home, I met my old friend. Оборот делает речь компактнее и формальнее, поэтому он очень популярен в статьях, эссе, рассказах и инструкциях.",
        ),
        table(
          ["Полное предложение", "С причастным оборотом", "Что изменилось"],
          [
            { cells: ["When I was walking home, I met my old friend.", "Walking home, I met my old friend.", "убрали союз when и подлежащее I, was + -ing → -ing"], audio: ["Walking home, I met my old friend."] },
            { cells: ["Because she was tired, she went to bed early.", "Being tired, she went to bed early.", "because + she was → being"], audio: ["Being tired, she went to bed early."] },
            { cells: ["After he had finished the report, he went home.", "Having finished the report, he went home.", "had finished → having + V3"], audio: ["Having finished the report, he went home."] },
            { cells: ["The house, which was built in 1900, is now a museum.", "Built in 1900, the house is now a museum.", "пассив which was built → built"], audio: ["Built in 1900, the house is now a museum."] },
            { cells: ["If you are given more time, you can finish it.", "Given more time, you can finish it.", "пассив if you are given → given"], audio: ["Given more time, you can finish it."] },
            { cells: ["The man who was driving the car was drunk.", "The man driving the car was drunk.", "who was driving → driving"], audio: ["The man driving the car was drunk."] },
          ],
        ),
        note(
          "Важно: причастный оборот и главное предложение должны относиться к одному и тому же подлежащему-исполнителю. Если в обороте -ing, подлежащее главного предложения само выполняет действие: Walking home, I… (я шёл). Если в обороте V3 (-ed), подлежащее испытывает действие на себе: Built in 1900, the house… (дом построили). В устной речи такие обороты тоже встречаются, но особенно характерны они для письменного стиля.",
        ),
        list([
          "Having a lot of free time, she decided to learn Italian. (= Because she had…)",
          "Opened in 2010, the gallery attracts thousands of visitors. (= The gallery, which was opened…)",
          "Not knowing the answer, he kept silent. (= Because he didn't know…)",
          "First published in 1890, the book is still popular. (= The book, which was first published…)",
          "Before leaving the house, turn off the lights. (= Before you leave…)",
        ]),
        quiz(
          [
            q("Какое предложение правильно сокращает «When she was walking home, she met an old friend»?", ["Walking home, she met an old friend.", "Walked home, she met an old friend.", "Walking home, an old friend was met by her.", "When walking home, an old friend was met."], 0, "She шла сама → активный -ing-оборот: Walking home, she met…"),
            q("«Because he felt tired, he went to bed early.» — выбери правильный причастный оборот.", ["Feeling tired, he went to bed early.", "Felt tired, he went to bed early.", "Feeling tired, his bed was warm.", "To feel tired, he went to bed early."], 0, "Он сам чувствовал усталость → Feeling tired; подлежащее he сохраняется."),
            q("Почему автор статьи выбирает «Built in 1900, the house is now a museum» вместо «The house, which was built in 1900, is now a museum»?", ["Так текст становится компактнее и формальнее.", "Так предложение превращается в вопрос.", "Так глагол переходит в будущее время.", "Так подлежащее заменяется союзом."], 0, "Причастный оборот убирает лишние слова и делает письменную речь более компактной."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сократи предложения",
          "write",
          "~3 мин",
          "Перепиши предложения, заменив придаточные на причастные обороты:\n1. When I was leaving the house, I noticed a letter on the floor.\n2. Because the film was boring, we left early.\n3. After she had read the message, she called her sister.\n4. The bridge, which was opened in 2010, is the longest in the region.\n5. The girl who is standing by the door is my sister.",
          {
            answer:
              "1. Leaving the house, I noticed a letter on the floor.\n2. Being boring, the film made us leave early. / Finding the film boring, we left early.\n3. Having read the message, she called her sister.\n4. Opened in 2010, the bridge is the longest in the region.\n5. The girl standing by the door is my sister.",
          },
        ),
        task(
          "speak-1",
          "Произнеси обороты вслух",
          "speak",
          "~2 мин",
          "Прочитай вслух пары предложений: сначала полное, потом сокращённое. Обрати внимание на паузу после оборота.",
          {
            audio: [
              "When I was walking home, I met my old friend. Walking home, I met my old friend.",
              "After he had finished the report, he went home. Having finished the report, he went home.",
              "The house, which was built in 1900, is now a museum. Built in 1900, the house is now a museum.",
            ],
          },
        ),
        task(
          "check-1",
          "Убери лишнее из оборотов",
          "check",
          "~2 мин",
          "В каждом предложении в причастном обороте осталось лишнее слово. Убери его и запиши предложение целиком:\n1. Walking home, which I met an old friend.\n2. Built in 1900, the house that is now a museum.\n3. Having finished the report, she went home after that.\n4. Not knowing what to say, he was kept silent.",
          {
            answer:
              "1. Walking home, I met an old friend.\n2. Built in 1900, the house is now a museum.\n3. Having finished the report, she went home.\n4. Not knowing what to say, he kept silent.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-02",
      title: "Present participle (-ing) для одновременных действий",
      summary: "Употребляем -ing-оборот, когда два действия происходят одновременно или одно является частью другого.",
      blocks: [
        p(
          "Present participle (-ing) используем, когда действие в обороте идёт одновременно с главным действием или является его обстоятельством (образа действия, причины). Оборот может стоять и перед подлежащим, и после него: She sat by the window, reading a magazine. Reading a magazine, she sat by the window. Часто такие обороты отвечают на вопросы «что делая?», «как?», «почему?».",
        ),
        table(
          ["Тип отношения", "Полное предложение", "С причастным оборотом"],
          [
            { cells: ["одновременно", "She sat by the window and read a magazine.", "She sat by the window, reading a magazine."], audio: ["She sat by the window, reading a magazine."] },
            { cells: ["образ действия", "He walked down the street and whistled a song.", "He walked down the street, whistling a song."], audio: ["He walked down the street, whistling a song."] },
            { cells: ["причина", "Because she didn't want to wake the baby, she closed the door quietly.", "Not wanting to wake the baby, she closed the door quietly."], audio: ["Not wanting to wake the baby, she closed the door quietly."] },
            { cells: ["одновременно, перед главным", "As he was looking for his keys, he found an old photo.", "Looking for his keys, he found an old photo."], audio: ["Looking for his keys, he found an old photo."] },
            { cells: ["два действия рядом", "The children ran out of the house and laughed loudly.", "Laughing loudly, the children ran out of the house."], audio: ["Laughing loudly, the children ran out of the house."] },
          ],
        ),
        note(
          "Если действия полностью совпадают по времени, используем просто -ing: She smiled, opening the door. Перед -ing-оборотом не нужно ставить союз when / while / because — в сокращённом обороте союза уже нет. Не путай два разных -ing: в обороте (Walking home, I met…) и после некоторых глаголов (She enjoys reading — герундий). В первом случае -ing-оборот можно заменить придаточным с when / while / because, во втором — нельзя.",
        ),
        list([
          "The children ran out of the school, laughing and shouting.",
          "Holding the map in his hand, he tried to find the right street.",
          "Hoping to catch the early train, we left home at five.",
          "The old man sat on the bench, feeding the pigeons.",
          "Smiling happily, she showed us her new bike.",
        ]),
        quiz(
          [
            q("She sat by the window, ___ a magazine.", ["reading", "read", "to read", "was reading"], 0, "Одновременное действие → present participle reading."),
            q("___ that he would be late, he sent his boss a message.", ["Realising", "Realised", "To realise", "Being realised"], 0, "Он сам осознал → активный -ing-оборот: Realising…"),
            q("Какое предложение правильно описывает одновременные действия?", ["He walked down the street, whistling a song.", "He walked down the street, whistled a song.", "Walked down the street, he whistling a song.", "He walked down the street, to whistled a song."], 0, "Второстепенное одновременное действие → -ing-оборот whistling."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини предложения с -ing",
          "write",
          "~3 мин",
          "Соедини пары предложений в одно с помощью -ing-оборота:\n1. She sat on the sofa. She watched TV.\n2. He was looking for his glasses. He found an old photo.\n3. The boys ran to the river. They were shouting loudly.\n4. Because she didn't want to be late, she took a taxi.\n5. They stood at the bus stop. They talked about football.",
          {
            answer:
              "1. Sitting on the sofa, she watched TV. / She sat on the sofa, watching TV.\n2. Looking for his glasses, he found an old photo.\n3. Shouting loudly, the boys ran to the river. / The boys ran to the river, shouting loudly.\n4. Not wanting to be late, she took a taxi.\n5. Standing at the bus stop, they talked about football.",
          },
        ),
        task(
          "speak-1",
          "Опиши, что происходит вокруг",
          "speak",
          "~2 мин",
          "Расскажи вслух 5 предложений о том, что ты видишь вокруг себя прямо сейчас, используя -ing-обороты. Например: Sitting at my desk, I can see a tree outside the window.",
          {
            audio: [
              "Sitting at my desk, I can see a tree outside the window.",
              "Looking out of the window, I watch people walking their dogs.",
              "Holding a cup of tea, I think about the weekend.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в -ing-оборотах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She sat by the window, read a magazine.\n2. He was walking down the street, whistled a song.\n3. Because not wanting to wake the baby, she closed the door quietly.\n4. Smile happily, she showed us her photos.\n5. Hoping to catch the train, we left home at five. (это предложение верное — проверь себя!)",
          {
            answer:
              "1. She sat by the window, reading a magazine.\n2. He walked down the street, whistling a song.\n3. Not wanting to wake the baby, she closed the door quietly.\n4. Smiling happily, she showed us her photos.\n5. Верно: Hoping to catch the train, we left home at five.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-03",
      title: "Past participle (-ed) для пассивного значения и завершённых действий",
      summary: "Учимся использовать V3-оборот, когда подлежащее испытывает на себе действие, а также с завершёнными действиями.",
      blocks: [
        p(
          "Past participle (третья форма глагола) в начале предложения обычно имеет пассивное значение: действие совершается над подлежащим. Built in 1900, the house is now a museum. = The house, which was built in 1900, is now a museum. Written in a hurry, the letter had many mistakes. = Because the letter had been written in a hurry… Такие обороты часто встречаются после существительных (the book written by him) и в начале предложения.",
        ),
        table(
          ["Полное предложение", "Сокращённый оборот", "Значение"],
          [
            { cells: ["The house, which was built in 1900, is now a museum.", "Built in 1900, the house is now a museum.", "пассив"], audio: ["Built in 1900, the house is now a museum."] },
            { cells: ["Because the letter had been written in a hurry, it had many mistakes.", "Written in a hurry, the letter had many mistakes.", "пассив + причина"], audio: ["Written in a hurry, the letter had many mistakes."] },
            { cells: ["The book, which was written by a famous author, became a bestseller.", "Written by a famous author, the book became a bestseller.", "пассив"], audio: ["Written by a famous author, the book became a bestseller."] },
            { cells: ["If the medicine is taken twice a day, it works faster.", "Taken twice a day, the medicine works faster.", "пассив + условие"], audio: ["Taken twice a day, the medicine works faster."] },
            { cells: ["The woman, who was shocked by the news, couldn't speak.", "Shocked by the news, the woman couldn't speak.", "состояние (пассив)"], audio: ["Shocked by the news, the woman couldn't speak."] },
          ],
        ),
        note(
          "Как выбрать -ing или -ed? Задай вопрос: подлежащее само делает действие (активное) → -ing; действие делают с подлежащим (пассивное) → V3. Сравни: Exciting news surprised us. — We were excited by the news. В обороте: Excited by the news, she called her mother. (её взволновала новость → -ed). Не забывай: неправильные глаголы образуют V3 особо: write — wrote — written, build — built — built, make — made — made, break — broke — broken.",
        ),
        list([
          "Made of glass, the vase is quite fragile.",
          "Surprised by the question, he didn't know what to say.",
          "Filled with excitement, the fans waited for the concert to start.",
          "Written in simple language, the book is suitable for beginners.",
          "Left alone in the dark, the child began to cry.",
        ]),
        quiz(
          [
            q("___ in 1900, the house is now a museum.", ["Built", "Building", "Having built", "To build"], 0, "Дом построили → пассивное значение → past participle built."),
            q("___ in a hurry, the letter had many mistakes.", ["Written", "Writing", "To write", "Wrote"], 0, "Письмо написали → V3 written."),
            q("Выбери правильную форму: «___ by the news, she couldn't say a word».", ["Shocked", "Shocking", "Shock", "To shocking"], 0, "Новость шокировала её → пассивное значение → Shocked."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с V3-оборотом",
          "write",
          "~3 мин",
          "Перепиши предложения, используя past participle (-ed / V3) в начале предложения:\n1. The letter, which was sent yesterday, arrived this morning.\n2. The bridge, which was built in 1990, is being repaired.\n3. Because the room was decorated with flowers, it looked beautiful.\n4. The novel, which was written by a famous author, became a bestseller.\n5. If the tickets are booked online, they are usually cheaper.",
          {
            answer:
              "1. Sent yesterday, the letter arrived this morning.\n2. Built in 1990, the bridge is being repaired.\n3. Decorated with flowers, the room looked beautiful.\n4. Written by a famous author, the novel became a bestseller.\n5. Booked online, the tickets are usually cheaper.",
          },
        ),
        task(
          "speak-1",
          "Опиши любимый предмет",
          "speak",
          "~2 мин",
          "Опиши вслух любимую вещь, используя 3–4 -ed-оборота: Made of…, Bought in…, Given to me by…, Used every day…",
          {
            audio: [
              "Made of leather, this bag was bought in Italy.",
              "Given to me by my grandmother, the watch is very old.",
              "Used every day, the phone battery runs out quickly.",
            ],
          },
        ),
        task(
          "check-1",
          "Выбери -ing или -ed",
          "check",
          "~2 мин",
          "Выбери правильную форму причастия и объясни выбор:\n1. (Built / Building) in 2010, the school is one of the largest in the city.\n2. (Written / Writing) by a young author, the story won a prize.\n3. (Shocked / Shocking) by the news, she couldn't speak.\n4. (Filled / Filling) with water, the bottle became very heavy.",
          {
            answer:
              "1. Built — школу построили (пассив).\n2. Written — рассказ написали (пассив).\n3. Shocked — её шокировала новость (пассив, состояние).\n4. Filled — бутылку наполнили водой (пассив).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-04",
      title: "Perfect participle (having + V3) для действия, которое произошло раньше",
      summary: "Используем having + V3, когда действие оборота завершилось до главного действия.",
      blocks: [
        p(
          "Когда одно действие в предложении явно произошло раньше другого, используем perfect participle: having + V3 (причастие прошедшего времени). Having finished the report, she went home. = After she had finished the report, she went home. Такой оборот показывает последовательность: сначала одно, потом другое, и делает текст более связным.",
        ),
        table(
          ["Полное предложение", "С perfect participle", "Значение"],
          [
            { cells: ["After she had finished the report, she went home.", "Having finished the report, she went home.", "сначала отчёт, потом домой"], audio: ["Having finished the report, she went home."] },
            { cells: ["Because he had lost his passport, he couldn't board the plane.", "Having lost his passport, he couldn't board the plane.", "причина"], audio: ["Having lost his passport, he couldn't board the plane."] },
            { cells: ["After they had eaten their lunch, they went for a walk.", "Having eaten their lunch, they went for a walk.", "последовательность"], audio: ["Having eaten their lunch, they went for a walk."] },
            { cells: ["When she had checked all the doors, she went to bed.", "Having checked all the doors, she went to bed.", "последовательность"], audio: ["Having checked all the doors, she went to bed."] },
            { cells: ["Because I had not been there before, I got lost.", "Not having been there before, I got lost.", "отрицание + пассив"], audio: ["Not having been there before, I got lost."] },
          ],
        ),
        note(
          "Пиши having + V3 (именно третья форма!): having finished, having gone, having written, having done. Ошибки having finish или having went — типичны. После having нельзя ставить -ing: having finishing ✗. Если подчёркивать очерёдность не обязательно, в разговорной речи проще использовать after + -ing: After finishing the report, she went home. = Having finished the report, she went home.",
        ),
        list([
          "Having read the instructions, he started the task.",
          "Having lived in London for ten years, she knew the city very well.",
          "Not having seen the film, I can't give my opinion.",
          "Having been told the truth, she calmed down a little.",
          "Never having flown before, the boy was a bit nervous.",
        ]),
        quiz(
          [
            q("___ the report, she went home.", ["Having finished", "Have finished", "Having finish", "Finished having"], 0, "Действие раньше главного → having + V3: having finished."),
            q("Ты сначала сделал уроки, а потом пошёл гулять. Выбери правильное предложение.", ["Having done my homework, I went out.", "Doing my homework, I went out.", "Done my homework, I went out.", "Having do my homework, I went out."], 0, "Сначала сделал уроки, потом пошёл гулять → perfect participle having done."),
            q("___ there before, she didn't know the way.", ["Not having been", "Not been", "Not having be", "Not being"], 0, "Действие раньше главного + отрицание + пассив → Not having been."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини с having + V3",
          "write",
          "~3 мин",
          "Соедини пары предложений в одно с помощью having + V3:\n1. She had checked her notes. She closed the notebook and went to bed.\n2. He had lost his keys. He couldn't get into the flat.\n3. They had booked the tickets. They started packing.\n4. I had never been to Rome. I was surprised by its size.\n5. She had been told the news. She called her brother.",
          {
            answer:
              "1. Having checked her notes, she closed the notebook and went to bed.\n2. Having lost his keys, he couldn't get into the flat.\n3. Having booked the tickets, they started packing.\n4. Never having been to Rome, I was surprised by its size.\n5. Having been told the news, she called her brother.",
          },
        ),
        task(
          "speak-1",
          "Опиши своё утро",
          "speak",
          "~2 мин",
          "Опиши вслух 5 шагов своего обычного утра, используя Having + V3: Having had breakfast, I… / Having checked my messages, I…",
          {
            audio: [
              "Having had breakfast, I brushed my teeth.",
              "Having checked my messages, I left home.",
              "Having missed the bus, I had to take a taxi.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в перфектных оборотах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Having finish my work, I went out.\n2. Having went home, she called me.\n3. Have read the book, he gave it to me.\n4. Having been repaired, the car looked like new. (это предложение верное — проверь себя!)",
          {
            answer:
              "1. Having finished my work, I went out.\n2. Having gone home, she called me.\n3. Having read the book, he gave it to me.\n4. Верно: Having been repaired, the car looked like new.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-05",
      title: "Отрицательные причастные обороты: not knowing, not having seen",
      summary: "Учимся строить отрицательные обороты: not ставится перед причастием, а не после вспомогательного глагола.",
      blocks: [
        p(
          "Чтобы сделать причастный оборот отрицательным, частицу not ставим в самое начало оборота — перед причастием: Not knowing what to say, he kept silent. Not having seen the film, I can't give my opinion. Отрицание не отделяется от причастия вспомогательным глаголом, как в обычном предложении, ведь вспомогательного глагола в обороте нет.",
        ),
        table(
          ["Утвердительный оборот", "Отрицательный оборот", "Пример"],
          [
            { cells: ["Knowing what to say…", "Not knowing what to say…", "Not knowing what to say, he kept silent."], audio: ["Not knowing what to say, he kept silent."] },
            { cells: ["Having seen the film…", "Not having seen the film…", "Not having seen the film, I can't give my opinion."], audio: ["Not having seen the film, I can't give my opinion."] },
            { cells: ["Having been told about the changes…", "Not having been told about the changes…", "Not having been told about the changes, we arrived at the wrong time."], audio: ["Not having been told about the changes, we arrived at the wrong time."] },
            { cells: ["Feeling tired…", "Not feeling tired…", "Not feeling tired, she decided to go for a run."], audio: ["Not feeling tired, she decided to go for a run."] },
            { cells: ["Given enough time…", "Not given enough time…", "Not given enough time, we couldn't finish the test."], audio: ["Not given enough time, we couldn't finish the test."] },
          ],
        ),
        note(
          "Запомни порядок слов: not + -ing (not knowing), not + having + V3 (not having seen), not + V3 (not given). Если в предложении есть вспомогательный глагол, отрицание ставится после него: She didn't know…, но в причастном обороте вспомогательного глагола нет, поэтому not идёт первым. Сравни: Not being a native speaker, she… (Она сама не носитель) и Not having been invited, he… (Его не пригласили — пассив).",
        ),
        list([
          "Not wanting to wake the children, they spoke in whispers.",
          "Not having eaten since morning, I felt really hungry.",
          "Not being a native speaker, she still speaks English fluently.",
          "Not given enough time, we couldn't finish the test.",
          "Not having read the book, he couldn't answer the question.",
        ]),
        quiz(
          [
            q("___ what to say, he kept silent.", ["Not knowing", "Knowing not", "Not known", "Don't know"], 0, "Отрицание перед причастием: Not knowing…"),
            q("Выбери правильный отрицательный перфектный оборот: «___ the film, I can't give my opinion».", ["Not having seen", "Not having saw", "Having not saw", "Not seen having"], 0, "not + having + V3: Not having seen…"),
            q("«___ enough time, we couldn't finish the test» — выбери правильную форму для пассивного отрицательного оборота.", ["Not given", "Not giving", "Giving not", "Not gave"], 0, "Нас не обеспечили временем → пассив → Not given…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай обороты отрицательными",
          "write",
          "~3 мин",
          "Замени придаточные на отрицательные причастные обороты:\n1. Because he didn't know what to say, he kept silent.\n2. Because I hadn't seen the film, I can't give my opinion.\n3. As she wasn't invited to the party, she stayed at home.\n4. We weren't given enough time, so we couldn't finish the test.\n5. Because he hadn't eaten since morning, he felt really hungry.",
          {
            answer:
              "1. Not knowing what to say, he kept silent.\n2. Not having seen the film, I can't give my opinion.\n3. Not having been invited to the party, she stayed at home. / Not invited to the party, she stayed at home.\n4. Not given enough time, we couldn't finish the test.\n5. Not having eaten since morning, he felt really hungry.",
          },
        ),
        task(
          "speak-1",
          "Найди оправдания",
          "speak",
          "~2 мин",
          "Придумай вслух 5 оправданий, используя Not knowing…, Not having seen…, Not having received…, Not being…",
          {
            audio: [
              "Not knowing the rules, I made a few mistakes.",
              "Not having seen the film, I can't join the discussion.",
              "Not having received your message, I didn't come to the meeting.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь порядок слов в отрицательных оборотах",
          "check",
          "~2 мин",
          "В трёх предложениях есть ошибки, а два — верные. Найди ошибки, исправь их и укажи верные предложения:\n1. Knowing not the answer, he kept silent.\n2. Not having saw the film, I can't give my opinion.\n3. Not given enough time, we couldn't finish the test.\n4. Not wanting to wake the baby, she closed the door quietly.\n5. He kept silent, not know what to say.",
          {
            answer:
              "1. Not knowing the answer, he kept silent.\n2. Not having seen the film, I can't give my opinion.\n3. Верно.\n4. Верно.\n5. He kept silent, not knowing what to say.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-06",
      title: "Сокращаем relative clauses с помощью причастий",
      summary: "Заменяем who / which / that + be на -ing или V3: the girl sitting next to me, the book written by him.",
      blocks: [
        p(
          "Относительные придаточные с who / which + be можно сократить до причастного оборота. Активный залог → -ing: The girl who is sitting next to me → The girl sitting next to me. Пассивный залог → V3: The book which was written by him → The book written by him. Такой приём часто встречается после существительных с артиклем the: the people waiting outside, the letter sent yesterday.",
        ),
        table(
          ["Relative clause", "Сокращённый оборот", "Правило"],
          [
            { cells: ["The girl who is sitting next to me", "The girl sitting next to me", "who + is + -ing → -ing"], audio: ["The girl sitting next to me"] },
            { cells: ["The people who were waiting outside", "The people waiting outside", "who + were + -ing → -ing"], audio: ["The people waiting outside"] },
            { cells: ["The book which was written by him", "The book written by him", "which + was + V3 → V3"], audio: ["The book written by him"] },
            { cells: ["The letter that was sent yesterday", "The letter sent yesterday", "that + was + V3 → V3"], audio: ["The letter sent yesterday"] },
            { cells: ["The road which connects the two villages", "The road connecting the two villages", "which + глагол в настоящем → -ing"], audio: ["The road connecting the two villages"] },
            { cells: ["The money that was stolen from the safe", "The money stolen from the safe", "that + was + V3 → V3"], audio: ["The money stolen from the safe"] },
          ],
        ),
        note(
          "Сокращать можно придаточные с формами be (is / are / was / were) и придаточные, где подлежащее выполняет действие в настоящем времени (which connects → connecting). Нельзя сократить придаточное с модальным глаголом (can, must), с will или с глаголом в простом прошедшем без be: the book which you can buy → the book you can buy (без which, но не buying). Сокращённый оборот ставим сразу после существительного и не выделяем запятыми, если придаточное определяющее.",
        ),
        list([
          "The man standing at the door is my uncle.",
          "The emails sent this morning have already been answered.",
          "The students taking part in the competition are from Year 11.",
          "The cake made by my sister was delicious.",
          "The river flowing through the city is the Volga.",
        ]),
        quiz(
          [
            q("The girl ___ next to me is my cousin.", ["sitting", "sat", "who sitting", "is sitting"], 0, "The girl who is sitting → the girl sitting."),
            q("The book ___ by him became a bestseller.", ["written", "writing", "which written", "was written"], 0, "Пассив: which was written → written."),
            q("Какое сокращение правильное?", ["The letter sent yesterday arrived this morning.", "The letter sending yesterday arrived this morning.", "The letter which sent yesterday arrived this morning.", "The letter was sent yesterday arrived this morning."], 0, "Письмо отправили → пассив → V3 sent: the letter sent yesterday."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сократи relative clauses",
          "write",
          "~3 мин",
          "Замени придаточные определительные на причастные обороты:\n1. The woman who is standing by the window is my teacher.\n2. The pizza which was made by my dad was delicious.\n3. The students who are taking the exam must arrive early.\n4. The emails that were sent this morning have been answered.\n5. The river which flows through our city is very dirty.",
          {
            answer:
              "1. The woman standing by the window is my teacher.\n2. The pizza made by my dad was delicious.\n3. The students taking the exam must arrive early.\n4. The emails sent this morning have been answered.\n5. The river flowing through our city is very dirty.",
          },
        ),
        task(
          "speak-1",
          "Опиши людей и предметы",
          "speak",
          "~2 мин",
          "Опиши вслух 5 человек или предметов вокруг себя, используя сокращённые обороты: the boy sitting next to me, the phone made in China, the song played on the radio…",
          {
            audio: [
              "The boy sitting next to me is my best friend.",
              "The phone made in China is very cheap.",
              "The song played on the radio is my favourite.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в сокращении",
          "check",
          "~2 мин",
          "В трёх предложениях есть ошибки, а два — верные. Найди ошибки, исправь их и укажи верные предложения:\n1. The man who standing at the door is my uncle.\n2. The pizza making by my mum was delicious.\n3. The emails sent this morning have already been answered.\n4. The river flowing through the city is very polluted.\n5. The students taken part in the competition are from Year 11.",
          {
            answer:
              "1. The man standing at the door is my uncle.\n2. The pizza made by my mum was delicious.\n3. Верно.\n4. Верно.\n5. The students taking part in the competition are from Year 11.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-07",
      title: "Подлежащее главного предложения и причастного оборота",
      summary: "Разбираем главное правило: исполнитель действия в обороте должен быть подлежащим главного предложения — иначе получится «висячее» причастие.",
      blocks: [
        p(
          "Главное правило причастных оборотов: подлежащее главного предложения должно быть исполнителем действия в обороте. Driving home, I saw an accident. ✓ (я вёл машину и я увидел аварию). Driving home, an accident happened. ✗ — авария не может водить машину. Такая ошибка называется dangling participle (или dangling modifier) — «висячее» причастие.",
        ),
        table(
          ["Неправильно (dangling)", "Правильно", "Почему"],
          [
            { cells: ["Driving home, an accident happened.", "Driving home, I saw an accident.", "водитель — I, а не accident"], audio: ["Driving home, I saw an accident."] },
            { cells: ["Walking in the park, the trees were beautiful.", "Walking in the park, we admired the beautiful trees.", "гуляли мы, а не деревья"], audio: ["Walking in the park, we admired the beautiful trees."] },
            { cells: ["Built in 1900, the family moved into the house.", "Built in 1900, the house is now a museum.", "дом построили, а не семья"], audio: ["Built in 1900, the house is now a museum."] },
            { cells: ["Having finished the report, the computer was switched off.", "Having finished the report, she switched off the computer.", "отчёт закончила она"], audio: ["Having finished the report, she switched off the computer."] },
            { cells: ["Not knowing the answer, the question was difficult.", "Not knowing the answer, he found the question difficult.", "не знал он, а не вопрос"], audio: ["Not knowing the answer, he found the question difficult."] },
          ],
        ),
        note(
          "Как проверить себя: задай вопрос «кто?» к действию в обороте. Если ответ не совпадает с подлежащим главного предложения, перепиши фразу: 1) сделай подлежащим того, кто выполняет действие (Driving home, I…); или 2) преврати оборот в придаточное (When I was driving home, an accident happened. / While I was walking in the park, …). В формальном письме «висячие» причастия считаются грубой ошибкой.",
        ),
        list([
          "Looking out of the window, I saw a rainbow. ✓",
          "Looking out of the window, the rain had stopped. ✗ → Looking out of the window, I noticed that the rain had stopped.",
          "Exhausted by the journey, the travellers fell asleep immediately. ✓",
          "Waiting for the bus, she started to feel cold. ✓",
          "Waiting for the bus, the rain began to fall. ✗ → Waiting for the bus, she felt the first drops of rain.",
        ]),
        quiz(
          [
            q("Какое предложение с -ing-оборотом правильно описывает прогулку домой?", ["Walking home, I met an old friend.", "Walking home, an old friend was met by me.", "Walking home, the rain started.", "Walking home, it was very late."], 0, "Иду я → подлежащее главного предложения I."),
            q("Какое предложение содержит dangling participle?", ["Driving home, an accident happened.", "Driving home, I saw an accident.", "Driving home, she noticed a strange noise.", "Driving home, he felt tired."], 0, "Авария не может вести машину — оборот не относится к подлежащему."),
            q("«___ , the travellers fell asleep immediately.» Выбери вариант, где оборот относится к подлежащему.", ["Exhausted by the journey", "Exhausting the journey", "The journey exhausted", "To exhaust the journey"], 0, "Уставшие путешественники → пассивный оборот Exhausted by the journey."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Исправь «висячие» причастия",
          "write",
          "~3 мин",
          "В каждом предложении есть «висячее» причастие. Исправь предложения двумя способами: через придаточное и через правильный причастный оборот:\n1. Driving home, an accident happened.\n2. Walking in the park, the trees were beautiful.\n3. Having finished the report, the computer was switched off.\n4. Waiting for the bus, the rain began to fall.\n5. Not knowing the answer, the question was difficult.",
          {
            answer:
              "1. When I was driving home, an accident happened. / Driving home, I saw an accident.\n2. While we were walking in the park, the trees were beautiful. / Walking in the park, we admired the beautiful trees.\n3. After she had finished the report, she switched off the computer. / Having finished the report, she switched off the computer.\n4. While she was waiting for the bus, the rain began to fall. / Waiting for the bus, she felt the first drops of rain.\n5. Because he didn't know the answer, the question was difficult for him. / Not knowing the answer, he found the question difficult.",
          },
        ),
        task(
          "speak-1",
          "Опиши свой день без ошибок",
          "speak",
          "~2 мин",
          "Расскажи вслух 5 предложений с причастными оборотами о своём дне, каждый раз называя подлежащее-исполнителя: Leaving home, I remembered… / Walking to school, I saw…",
          {
            audio: [
              "Leaving home, I remembered that I hadn't taken my keys.",
              "Walking to school, I saw my best friend.",
              "Having finished my lessons, I went to the gym.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверка у преподавателя",
          "teacher",
          "~5 мин",
          "Напиши 5 предложений с причастными оборотами и попроси преподавателя проверить, нет ли «висячих» причастий. Перед этим подчеркни подлежащее в каждом предложении и стрелкой покажи, к какому слову относится оборот.",
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-08",
      title: "Соединяем пары предложений с помощью причастных оборотов",
      summary: "Практикуем главный навык: из двух простых предложений делаем одно с причастным оборотом, выбирая -ing, V3 или having + V3.",
      blocks: [
        p(
          "Соединение двух предложений в одно — классическое упражнение на причастные обороты. Алгоритм: 1) определи, какое действие главное, а какое второстепенное; 2) реши, активное оно или пассивное; 3) уточни, происходит ли действие оборота раньше, одновременно или позже; 4) выбери форму (-ing, V3 или having + V3) и поставь запятую.",
        ),
        table(
          ["Отношение", "Два предложения", "Одно с оборотом"],
          [
            { cells: ["одновременно, актив", "He was waiting for the bus. He read a newspaper.", "Waiting for the bus, he read a newspaper."], audio: ["Waiting for the bus, he read a newspaper."] },
            { cells: ["пассив", "The cathedral was built in the 15th century. It attracts thousands of tourists.", "Built in the 15th century, the cathedral attracts thousands of tourists."], audio: ["Built in the 15th century, the cathedral attracts thousands of tourists."] },
            { cells: ["раньше главного", "She checked her notes. She closed the notebook and went to bed.", "Having checked her notes, she closed the notebook and went to bed."], audio: ["Having checked her notes, she closed the notebook and went to bed."] },
            { cells: ["причина, актив", "I didn't want to be late. I took a taxi.", "Not wanting to be late, I took a taxi."], audio: ["Not wanting to be late, I took a taxi."] },
            { cells: ["одновременно", "The children ran out of the house. They were laughing loudly.", "Laughing loudly, the children ran out of the house."], audio: ["Laughing loudly, the children ran out of the house."] },
            { cells: ["пассив, раньше", "The letter had been posted. It reached her two days later.", "Having been posted, the letter reached her two days later."], audio: ["Having been posted, the letter reached her two days later."] },
          ],
        ),
        note(
          "Классические ошибки при соединении: 1) забыли запятую после оборота в начале предложения; 2) выбрали неверную форму (having finishing ✗); 3) не поменяли подлежащее (Having finished the report, the computer was switched off ✗); 4) оставили в обороте союз или местоимение (After she had finished the report…). После оборота не ставим лишних слов: Having opened the window, she… (не Having opened the window, then she…).",
        ),
        list([
          "He picked up his phone. He called his mother. → Picking up his phone, he called his mother.",
          "They were tired. They went straight to bed. → Feeling tired, they went straight to bed.",
          "The film was made in 2020. It won several awards. → Made in 2020, the film won several awards.",
          "I hadn't seen the film before. I didn't understand the joke. → Not having seen the film before, I didn't understand the joke.",
          "She had prepared dinner. She waited for her guests. → Having prepared dinner, she waited for her guests.",
        ]),
        quiz(
          [
            q("Соедини в одно предложение: «He was walking down the street. He was singing a song.»", ["Walking down the street, he was singing a song.", "Walked down the street, he was singing a song.", "Walking down the street, a song was sung.", "Having walked down the street, he sings a song."], 0, "Одновременные действия, актив → Walking down the street, he was singing…"),
            q("Соедини в одно предложение: «She had bought the tickets. She went to the theatre.»", ["Having bought the tickets, she went to the theatre.", "Buying the tickets, she went to the theatre.", "Bought the tickets, she went to the theatre.", "Having buy the tickets, she went to the theatre."], 0, "Сначала купила билеты, потом пошла в театр → having + V3."),
            q("Соедини в одно предложение: «The letter was written in pencil. It was hard to read.»", ["Written in pencil, the letter was hard to read.", "Writing in pencil, the letter was hard to read.", "Having written in pencil, the letter was hard to read.", "Write in pencil, the letter was hard to read."], 0, "Письмо написали карандашом → пассивный оборот Written in pencil."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини пять пар предложений",
          "write",
          "~4 мин",
          "Соедини каждую пару в одно предложение с причастным оборотом:\n1. She was sitting on the sofa. She was reading a magazine.\n2. The museum was opened in 2015. It quickly became popular.\n3. He had saved enough money. He bought a new bike.\n4. I didn't know the way. I asked a policeman for help.\n5. The children were excited by the trip. They couldn't sleep.\n6. She had never spoken French before. She was nervous at the interview.",
          {
            answer:
              "1. Sitting on the sofa, she was reading a magazine.\n2. Opened in 2015, the museum quickly became popular.\n3. Having saved enough money, he bought a new bike.\n4. Not knowing the way, I asked a policeman for help.\n5. Excited by the trip, the children couldn't sleep.\n6. Never having spoken French before, she was nervous at the interview.",
          },
        ),
        task(
          "speak-1",
          "Расскажи историю из пяти предложений",
          "speak",
          "~3 мин",
          "Расскажи вслух короткую историю о своём утре или вчерашнем дне (5 предложений). В каждом предложении используй причастный оборот: Having had breakfast, I… / Walking to the bus stop, I…",
          {
            audio: [
              "Having had breakfast, I left home.",
              "Walking to the bus stop, I met my neighbour.",
              "Waiting for the bus, I checked my messages.",
              "Having arrived at school, I went straight to the classroom.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в соединённых предложениях",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Having finish my homework, I went out.\n2. Waiting for the bus, the rain started.\n3. Built in 1990, the school is still in good condition.\n4. Not want to be late, I took a taxi.\n5. Having checked her notes, she closed the notebook.",
          {
            answer:
              "1. Having finished my homework, I went out.\n2. Waiting for the bus, I felt the first drops of rain.\n3. Верно.\n4. Not wanting to be late, I took a taxi.\n5. Верно.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-participle-clauses-09",
      title: "Пишем короткий текст с причастными оборотами (5–6 предложений)",
      summary: "Собираем всё вместе: пишем мини-текст с -ing, -ed и having + V3, следя за подлежащим и пунктуацией.",
      blocks: [
        p(
          "Пришло время собрать все приёмы в одном небольшом тексте. Хороший текст с причастными оборотами звучит как отрывок из журнальной статьи: Standing at the top of the hill, we could see the whole city. Excited by the view, we took lots of photos. Обрати внимание на разнообразие: не стоит начинать каждое предложение с одного и того же типа оборота.",
        ),
        list(
          [
            "1) Начни с картины места: Standing at the top of the hill, we could see…",
            "2) Опиши чувства пассивным оборотом: Excited by the view, we…",
            "3) Добавь последовательность: Having taken lots of photos, we…",
            "4) Опиши одновременное действие: Walking down to the lake, we noticed…",
            "5) Причина или условие: Not wanting to be late, we…",
            "6) Вывод: Looking back, I can say that… / It was a day I will never forget.",
          ],
          true,
        ),
        table(
          ["Тип оборота", "Форма", "Пример из текста"],
          [
            { cells: ["Одновременное активное действие", "-ing", "Standing at the top of the hill, we could see the whole city."], audio: ["Standing at the top of the hill, we could see the whole city."] },
            { cells: ["Чувство или состояние (пассив)", "-ed / V3", "Excited by the view, we took lots of photos."], audio: ["Excited by the view, we took lots of photos."] },
            { cells: ["Действие раньше главного", "having + V3", "Having taken lots of photos, we started to walk back."], audio: ["Having taken lots of photos, we started to walk back."] },
            { cells: ["Отрицание", "not + -ing / not having", "Not wanting to be late, we hurried back to the car."], audio: ["Not wanting to be late, we hurried back to the car."] },
            { cells: ["Сокращённое relative clause", "-ing / V3 после существительного", "The path leading to the lake was muddy and slippery."], audio: ["The path leading to the lake was muddy and slippery."] },
          ],
        ),
        note(
          "Редакторская проверка текста: 1) в каждом обороте подчеркни причастие и определи, кто выполняет действие; 2) проверь, совпадает ли этот исполнитель с подлежащим главного предложения; 3) убедись, что после оборота стоит запятая, а в обороте нет союзов (because, when) и лишних местоимений; 4) не злоупотребляй: двух-трёх оборотов на 5–6 предложений вполне достаточно.",
        ),
        quiz(
          [
            q("Выбери правильное продолжение: «Standing at the top of the hill, ___».", ["we could see the whole city", "the whole city was seen", "the view was beautiful", "it was very windy"], 0, "Стояли мы → подлежащее главного предложения we."),
            q("«___ by the view, we took lots of photos.» Выбери правильную форму.", ["Excited", "Exciting", "Excite", "To excite"], 0, "Нас взволновал вид → пассивное значение → Excited."),
            q("Какое предложение о фото и возвращении домой построено без ошибок?", ["Having taken lots of photos, we started to walk back.", "Having took lots of photos, we started to walk back.", "Taking lots of photos, the camera was full.", "Taken lots of photos, we started to walk back."], 0, "Сначала сделали фото, потом пошли обратно → having + V3; исполнитель we."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст с причастными оборотами",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о прогулке, поездке или концерте. Используй минимум 4 причастных оборота: -ing, V3, having + V3 и отрицательный. Не забудь про запятые и подлежащее-исполнителя.",
          {
            answer:
              "Образец: Standing at the top of the hill, we could see the whole city. Excited by the view, we took lots of photos. Having taken enough pictures, we started to walk down to the lake. Walking along the narrow path, we noticed a small café hidden in the trees. Not wanting to miss the last bus, we hurried back to the station. Looking back, I can say that it was one of the best days of the summer.",
          },
        ),
        task(
          "speak-1",
          "Расскажи текст вслух",
          "speak",
          "~3 мин",
          "Расскажи получившийся текст вслух, не подглядывая в тетрадь. Старайся произносить каждый причастный оборот как единую фразу, с паузой после него.",
          {
            audio: [
              "Standing at the top of the hill, we could see the whole city.",
              "Excited by the view, we took lots of photos.",
              "Not wanting to miss the last bus, we hurried back to the station.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 7 дней",
          "repeat",
          "~4 мин за подход",
          "Через 1 день перескажи свой текст по памяти. Через 7 дней напиши новый короткий текст (5–6 предложений) о любимом месте, используя все четыре типа оборотов: -ing, V3, having + V3 и отрицательный.",
          { repeat: "2 подхода: через 1 и 7 дней." },
        ),
      ],
    },
  ],
};
