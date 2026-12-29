// Урок B1.2 · Тема «Достопримечательности и архитектура» (places-sights).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PLACES_SIGHTS_LESSON: CourseLesson = {
  slug: "places-sights",
  title: "Достопримечательности и архитектура",
  subtitle:
    "Учимся описывать города и достопримечательности: defining и non-defining relative clauses с who, which, that, where и whose, лексика архитектуры и тексты о любимых местах.",
  sections: [
    {
      itemId: "b1b-places-sights-01",
      title: "Defining relative clauses: who, which, that",
      summary: "Учимся присоединять к существительному описание с помощью who, which и that: The man who lives next door…",
      blocks: [
        p(
          "Относительные придаточные (relative clauses) дают информацию о человеке или предмете. Defining relative clause называет, о ком или о чём именно идёт речь, поэтому её нельзя убрать из предложения без потери смысла: The man who lives next door is a famous writer. (Какой именно мужчина? Тот, что живёт по соседству.)",
        ),
        table(
          ["О ком / о чём", "Местоимение", "Пример"],
          [
            { cells: ["человек (подлежащее)", "who / that", "The woman who lives next door is a doctor."], audio: ["The woman who lives next door is a doctor."] },
            { cells: ["предмет или место (подлежащее)", "which / that", "This is the building which was built in 1900."], audio: ["This is the building which was built in 1900."] },
            { cells: ["человек (дополнение)", "who / that / можно опустить", "The man (who) we met yesterday is my uncle."], audio: ["The man who we met yesterday is my uncle."] },
            { cells: ["предмет (дополнение)", "which / that / можно опустить", "The film (which) we watched was great."], audio: ["The film which we watched was great."] },
            { cells: ["животное", "which / that", "The dog that lives next door barks all day."], audio: ["The dog that lives next door barks all day."] },
            { cells: ["всё (после superlative и all, only)", "that", "This is the best café that I know."], audio: ["This is the best café that I know."] },
          ],
        ),
        note(
          "Who — только о людях, which — о предметах, местах и животных, that — и о людях, и о предметах (чаще в разговорной речи). Глагол в придаточном согласуется со словом, к которому относится who / which / that: This is the building which was built in 1900. (ед. ч.) — These are the buildings which were built in 1900. (мн. ч.). That не ставим после запятой и после предлога.",
        ),
        list([
          "The street which leads to the river is very narrow.",
          "The tourists who visit our city always take photos of the cathedral.",
          "I like films that have a happy ending.",
          "The museum which we visited last week was fantastic.",
          "The people who live in this district love their quiet streets.",
        ]),
        quiz(
          [
            q("The man ___ lives next door is a famous writer.", ["which", "who", "whose", "where"], 1, "О человеке-подлежащем — who: The man who lives next door…"),
            q("This is the building ___ was built in 1900.", ["who", "which", "where", "whose"], 1, "О здании (предмет, подлежащее придаточного) — which: which was built in 1900."),
            q("The tourists ___ visit our city love the old town.", ["which", "who", "whose", "where"], 1, "The tourists — люди, значит who: The tourists who visit our city…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два предложения",
          "write",
          "~3 мин",
          "Соедини предложения с помощью who или which:\n1. This is the park. It is near our school.\n2. I met a girl. She lives in Paris.\n3. We stayed at a hotel. It had a great view.\n4. The bridge is very old. It crosses the river.\n5. That's the architect. He built our town hall.",
          { answer: "1. This is the park which is near our school.\n2. I met a girl who lives in Paris.\n3. We stayed at a hotel which had a great view.\n4. The bridge which crosses the river is very old.\n5. That's the architect who built our town hall." },
        ),
        task(
          "check-1",
          "who, which или that?",
          "check",
          "~2 мин",
          "Выбери правильное слово:\n1. The woman (which / who) lives next door is an artist.\n2. This is the tower (which / who) we saw from the bus.\n3. The people (which / who) work in this office are very friendly.\n4. That's the restaurant (which / who) has the best pizza in town.",
          { answer: "1. who\n2. which\n3. who\n4. which" },
        ),
        task(
          "speak-1",
          "Опиши свой город",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о своём городе с who / which / that: Our school is a building which was built in 1980. I know a café that makes the best cakes in town.",
          { audio: ["Our school is a building which was built in 1980.", "I know a café that makes the best cakes in town.", "The people who live in my district are very friendly.", "The park which is near my house is my favourite place."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-02",
      title: "where и whose",
      summary: "Учимся использовать where для мест и whose для принадлежности: the street where my grandparents met, the architect whose towers I admire.",
      blocks: [
        p(
          "Для места используем where («где», «в котором»): This is the street where my grandparents met. Также можно сказать which … in: the street which my grandparents met in. Для принадлежности используем whose («чей»): That's the architect whose towers I admire. После whose всегда стоит существительное без артикля: whose towers, whose father.",
        ),
        table(
          ["Значение", "Слово", "Пример"],
          [
            { cells: ["место («где, в котором»)", "where", "This is the house where Pushkin lived."], audio: ["This is the house where Pushkin lived."] },
            { cells: ["место с предлогом в конце", "which … in / that … in", "This is the house which Pushkin lived in."], audio: ["This is the house which Pushkin lived in."] },
            { cells: ["принадлежность (человек и вещь)", "whose + существительное", "That's the writer whose books I love."], audio: ["That's the writer whose books I love."] },
            { cells: ["принадлежность (предмет)", "whose + существительное", "This is the building whose walls are decorated with paintings."], audio: ["This is the building whose walls are decorated with paintings."] },
            { cells: ["сравни: who", "who + глагол", "The girl who lives here is my cousin."], audio: ["The girl who lives here is my cousin."] },
            { cells: ["сравни: whose", "whose + существительное", "The girl whose father is a pilot is my friend."], audio: ["The girl whose father is a pilot is my friend."] },
          ],
        ),
        note(
          "Where — это «где / в котором», а не «куда»: the city where I was born ✓. Whose ставится перед существительным без артикля: whose the towers ✗ → whose towers ✓. Не путай who (кто) и whose (чей): The man who built it… — The man whose brother built it… После where порядок слов обычный: the street where my grandparents met (не where did they meet ✗).",
        ),
        list([
          "This is the street where my grandparents met.",
          "That's the architect whose towers I admire.",
          "We visited a town where every house has a red roof.",
          "I have a friend whose mother works in the town hall.",
          "The café where we had lunch was very charming.",
        ]),
        quiz(
          [
            q("This is the street ___ my grandparents met.", ["which", "where", "who", "whose"], 1, "Речь о месте (где встретились) → where."),
            q("That's the architect ___ towers I admire.", ["who", "which", "whose", "where"], 2, "Принадлежность (чьи башни) → whose + towers."),
            q("The museum ___ we visited yesterday is closed on Mondays.", ["where", "which", "whose", "who"], 1, "После visited нужно дополнение (мы посетили музей), поэтому which, а не where."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь where или whose",
          "write",
          "~2 мин",
          "Допиши where или whose:\n1. That's the writer ___ books I love.\n2. This is the street ___ my grandparents met.\n3. We stayed in a hotel ___ had a panoramic view. (which / where?)\n4. I have a friend ___ father is a famous architect.\n5. The old town is a place ___ you can walk for hours.",
          { answer: "1. whose\n2. where\n3. which\n4. whose\n5. where" },
        ),
        task(
          "check-1",
          "Исправь ошибки с where и whose",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. That's the artist who paintings are famous all over the world.\n2. This is the café where we met there.\n3. The girl whose lives next door is my classmate.\n4. I know a man which brother works in the museum.",
          { answer: "1. That's the artist whose paintings are famous all over the world.\n2. This is the café where we met.\n3. The girl who lives next door is my classmate.\n4. I know a man whose brother works in the museum." },
        ),
        task(
          "speak-1",
          "Мои любимые места",
          "speak",
          "~2 мин",
          "Опиши вслух 4 места или людей с where и whose: This is the park where I walk my dog. I have a friend whose flat is in the old town.",
          { audio: ["This is the park where I walk my dog.", "I have a friend whose flat is in the old town.", "That's the teacher whose lessons I enjoy.", "This is the café where we always meet."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-03",
      title: "Non-defining relative clauses: запятые",
      summary: "Учимся давать дополнительную информацию с помощью non-defining relative clauses, которые выделяются запятыми и не используют that.",
      blocks: [
        p(
          "Non-defining relative clause даёт дополнительную, необязательную информацию. Её можно убрать, и предложение останется понятным. На письме она выделяется запятыми с двух сторон, а слово that в ней не используется: Paris, which is the capital of France, is famous for the Eiffel Tower. My brother, who lives in London, is a doctor.",
        ),
        table(
          ["Правило", "Пример", "Комментарий"],
          [
            { cells: ["Запятые с двух сторон", "The Eiffel Tower, which was built in 1889, is the symbol of Paris.", "дополнительная информация"], audio: ["The Eiffel Tower, which was built in 1889, is the symbol of Paris."] },
            { cells: ["who — о людях", "My sister, who is a teacher, lives in Kazan.", "то же, что и в defining"], audio: ["My sister, who is a teacher, lives in Kazan."] },
            { cells: ["which — о вещах и местах", "The old town, which is full of narrow streets, is always crowded.", "не that!"], audio: ["The old town, which is full of narrow streets, is always crowded."] },
            { cells: ["whose", "Anna, whose father is an architect, wants to be a designer.", "принадлежность"], audio: ["Anna, whose father is an architect, wants to be a designer."] },
            { cells: ["where", "We visited Rome, where my aunt lives.", "место"], audio: ["We visited Rome, where my aunt lives."] },
            { cells: ["that — нельзя", "Paris, that is the capital… ✗ → Paris, which is the capital… ✓", "запятая + that = ошибка"], audio: ["Paris, which is the capital of France, is famous for the Eiffel Tower."] },
            { cells: ["which о целом предложении", "He was late, which made his teacher angry.", "что = тот факт, что"], audio: ["He was late, which made his teacher angry."] },
          ],
        ),
        note(
          "Сравни смысл: The students who passed the exam got a certificate. (сертификат получили только те, кто сдал) — The students, who passed the exam, got a certificate. (все студенты сдали экзамен, и все получили сертификат). В non-defining нельзя использовать that и нельзя опускать who / which. Запятая ставится и перед придаточным, и после него — если оно стоит в середине предложения.",
        ),
        list([
          "Moscow, which is the capital of Russia, is famous for the Kremlin.",
          "My grandmother, who is eighty, still works in her garden.",
          "The cathedral, whose domes are golden, attracts thousands of tourists.",
          "We spent three days in Prague, where my cousin lives.",
          "The film, which lasted three hours, was very exciting.",
        ]),
        quiz(
          [
            q("Paris, ___ is the capital of France, is famous for the Eiffel Tower.", ["that", "which", "where", "who"], 1, "После запятой that не используется → which."),
            q("My sister, ___ lives in London, is a doctor.", ["which", "who", "whose", "that"], 1, "О человеке в non-defining — who (не that)."),
            q("Ты пишешь о Кремле — известном всему миру месте. Выбери предложение с правильным оформлением non-defining relative clause.", ["The Kremlin, which is in the centre of Moscow, attracts millions of tourists.", "The Kremlin which is in the centre of Moscow attracts millions of tourists.", "The Kremlin, that is in the centre of Moscow, attracts millions of tourists.", "The Kremlin which it is in the centre of Moscow, attracts millions of tourists."], 0, "Речь об известном месте (Кремль), поэтому нужны запятые и which, а не that."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Добавь комментарий с запятыми",
          "write",
          "~3 мин",
          "Соедини предложения в non-defining relative clause с запятыми:\n1. The Hermitage / is in St Petersburg / has a huge collection of art.\n2. My uncle / lives in Sochi / works in a hotel.\n3. Red Square / is the heart of Moscow / is always full of tourists.\n4. The old castle / was built in the 13th century / is now a museum.",
          { answer: "1. The Hermitage, which is in St Petersburg, has a huge collection of art.\n2. My uncle, who lives in Sochi, works in a hotel.\n3. Red Square, which is the heart of Moscow, is always full of tourists.\n4. The old castle, which was built in the 13th century, is now a museum." },
        ),
        task(
          "check-1",
          "Расставь запятые",
          "check",
          "~3 мин",
          "Вставь запятые там, где нужно, и исправь that на which:\n1. My friend who lives in Kazan is coming to visit me.\n2. The museum that is in the city centre is very popular with tourists.\n3. The Eiffel Tower that was built in 1889 is the symbol of Paris.\n4. My aunt whose house is by the sea invited us for the weekend.",
          { answer: "1. My friend, who lives in Kazan, is coming to visit me.\n2. The museum that is in the city centre is very popular with tourists. — это defining relative clause (какой именно музей?), запятые не нужны, that возможно.\n3. The Eiffel Tower, which was built in 1889, is the symbol of Paris.\n4. My aunt, whose house is by the sea, invited us for the weekend." },
        ),
        task(
          "speak-1",
          "Дополнительная информация",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о своём городе или знакомых, используя non-defining relative clauses с запятыми: Moscow, which is the capital of Russia, is famous for the Kremlin.",
          { audio: ["Moscow, which is the capital of Russia, is famous for the Kremlin.", "My sister, who lives in Kazan, is a doctor.", "The cathedral, which was built in 1750, is worth visiting.", "My best friend, whose father is a guide, knows a lot about our city."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-04",
      title: "Когда относительное местоимение можно опустить",
      summary: "Учимся определять, можно ли опустить who, which или that: это возможно только в defining relative clause, если местоимение не подлежащее.",
      blocks: [
        p(
          "В defining relative clause относительное местоимение (who, which, that) можно опустить, если оно НЕ является подлежащим придаточного. Значит, после него уже есть другое подлежащее и глагол: The film (which) we watched was great. That's the hotel where we stayed — here where опустить нельзя, потому что без него придаточное станет неполным.",
        ),
        table(
          ["Предложение", "Можно опустить?", "Почему"],
          [
            { cells: ["The film (which) we watched was great.", "да", "после which идёт we watched"], audio: ["The film we watched was great."] },
            { cells: ["The woman who called you is my aunt.", "нет", "who — подлежащее (сразу глагол called)"], audio: ["The woman who called you is my aunt."] },
            { cells: ["The book (that) I bought yesterday is interesting.", "да", "после that идёт I bought"], audio: ["The book I bought yesterday is interesting."] },
            { cells: ["The house which stands on the hill is old.", "нет", "which — подлежащее (сразу глагол stands)"], audio: ["The house which stands on the hill is old."] },
            { cells: ["That's the hotel where we stayed.", "нет", "where — обстоятельство места"], audio: ["That's the hotel where we stayed."] },
            { cells: ["This is the café (which) we had lunch in.", "да (which), но in остаётся", "предлог остаётся в конце"], audio: ["This is the café we had lunch in."] },
            { cells: ["The man (who) I met at the party is a famous actor.", "да", "после who идёт I met"], audio: ["The man I met at the party is a famous actor."] },
            { cells: ["The woman whose son plays football is my neighbour.", "нет", "whose связывает с существительным son"], audio: ["The woman whose son plays football is my neighbour."] },
          ],
        ),
        note(
          "Подсказка: если после who / which / that сразу стоит глагол — это подлежащее, опускать нельзя: the man who lives… Если после них стоит подлежащее + глагол — можно: the man (who) I met… Where и whose опускать нельзя никогда. Когда местоимение опускаем, предлог не исчезает: the café (which) we went to — to остаётся.",
        ),
        list([
          "The book I am reading now is about the history of Moscow.",
          "The people we met in the old town were very friendly.",
          "That's the museum we wanted to visit.",
          "The hotel where we stayed had a panoramic view.",
          "The bridge which connects the two parts of the city is very beautiful.",
        ]),
        quiz(
          [
            q("Ты сокращаешь предложения, чтобы текст звучал естественнее. В каком предложении относительное местоимение можно опустить?", ["The woman who called you is my aunt.", "The book that I bought yesterday is interesting.", "The house which stands on the hill is old.", "That's the hotel where we stayed."], 1, "После that идёт подлежащее I и глагол bought — значит, that можно опустить: The book I bought yesterday…"),
            q("That's the hotel ___ we stayed last summer.", ["which", "where", "whose", "who"], 1, "Гостиница — место (где мы жили) → where."),
            q("The man who lives next door is a famous writer. Можно ли опустить who?", ["Да, можно: The man lives next door is a famous writer.", "Нет, нельзя: who — подлежащее придаточного.", "Да, если заменить who на that.", "Нет, потому что who нельзя опускать никогда."], 1, "После who сразу глагол lives — это подлежащее, поэтому опустить who нельзя."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опусти местоимение, где возможно",
          "write",
          "~3 мин",
          "Перепиши предложения, опустив who / which / that там, где это возможно. Если опустить нельзя, напиши «нельзя»:\n1. The film which we watched yesterday was boring.\n2. The girl who lives next door is my sister.\n3. The pizza that we ordered was delicious.\n4. The tower which stands in the square is very old.\n5. The photo which I took is on my phone.",
          { answer: "1. The film we watched yesterday was boring.\n2. Нельзя (who — подлежащее).\n3. The pizza we ordered was delicious.\n4. Нельзя (which — подлежащее).\n5. The photo I took is on my phone." },
        ),
        task(
          "check-1",
          "Подлежащее или дополнение?",
          "check",
          "~2 мин",
          "В каждой паре предложений определи, где местоимение можно опустить и почему:\n1. a) The woman who called you is my aunt. b) The woman who we met is my aunt.\n2. a) The bridge which was built in 1900 is beautiful. b) The bridge which they built in 1900 is beautiful.",
          { answer: "1. a) нельзя: who — подлежащее (сразу глагол called). b) можно: The woman we met is my aunt (после who — we met).\n2. a) нельзя: which — подлежащее (сразу глагол was built). b) можно: The bridge they built in 1900 is beautiful (после which — they built)." },
        ),
        task(
          "speak-1",
          "Короткие описания",
          "speak",
          "~2 мин",
          "Опиши вслух 4 места или вещи, опустив местоимение: The park I like most is near the river. The café we went to yesterday was great.",
          { audio: ["The park I like most is near the river.", "The café we went to yesterday was great.", "The film we watched last week was about London.", "The street I live in is very quiet."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-05",
      title: "Достопримечательности и архитектура: слова",
      summary: "Расширяем словарь темы: landmark, cathedral, castle, ruins, monument, fountain, architecture, medieval, narrow streets, old town.",
      blocks: [
        p(
          "Чтобы описать город или достопримечательность, нужны точные существительные. A landmark — самая узнаваемая достопримечательность, символ места; a cathedral — собор; a castle — замок; ruins — руины; a monument — памятник; a fountain — фонтан; architecture — архитектура. Прилагательные historic (важный для истории) и medieval (средневековый) помогут описать здание.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["landmark", "достопримечательность, символ", "The Eiffel Tower is the most famous landmark of Paris."], audio: ["landmark", "The Eiffel Tower is the most famous landmark of Paris."] },
            { cells: ["cathedral", "собор", "The cathedral is worth visiting."], audio: ["cathedral", "The cathedral is worth visiting."] },
            { cells: ["castle", "замок", "The old castle stands on a hill."], audio: ["castle", "The old castle stands on a hill."] },
            { cells: ["ruins", "руины", "We walked around the ruins for two hours."], audio: ["ruins", "We walked around the ruins for two hours."] },
            { cells: ["monument", "памятник, монумент", "There is a monument to Pushkin in the square."], audio: ["monument", "There is a monument to Pushkin in the square."] },
            { cells: ["fountain", "фонтан", "Children love playing near the fountain."], audio: ["fountain", "Children love playing near the fountain."] },
            { cells: ["architecture", "архитектура", "The architecture of this town is amazing."], audio: ["architecture", "The architecture of this town is amazing."] },
            { cells: ["medieval / historic", "средневековый / исторический", "The medieval streets are very narrow."], audio: ["medieval", "The medieval streets are very narrow."] },
          ],
        ),
        note(
          "Полезно знать: памятник кому-либо — a monument to somebody (a monument to Pushkin, не of Pushkin); руины — всегда во мн. ч. (ruins); собор — a cathedral, а церковь — a church; замок — a castle, дворец — a palace. Прилагательное historic (важный для истории) не путай с historical (относящийся к истории): a historic building, but historical films.",
        ),
        list([
          "Архитектурные детали: a dome (купол), a spire (шпиль), a facade (фасад), a tower (башня), an arch (арка), a column (колонна), a statue (статуя).",
          "Городские объекты: a town hall (мэрия), a fortress (крепость), an abbey (аббатство), a mosque (мечеть), a temple (храм).",
          "Улицы: narrow streets (узкие улицы), cobbled streets (мощёные улицы), the old town (старый город), the city walls (городские стены).",
        ]),
        quiz(
          [
            q("The Eiffel Tower is the most famous ___ of Paris.", ["monument", "landmark", "fountain", "ruins"], 1, "Landmark — узнаваемая достопримечательность, символ места."),
            q("We walked around the ___ of the ancient city.", ["ruins", "landmark", "cathedral", "architecture"], 0, "Руины — ruins (всегда во мн. ч.)."),
            q("There is a monument ___ Pushkin in the centre of the square.", ["of", "to", "for", "on"], 1, "Устойчивое сочетание: a monument to somebody — памятник кому-либо."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Назови объект по описанию",
          "write",
          "~3 мин",
          "Напиши слово по описанию:\n1. A tall building with a spire that you can see from far away. — ___\n2. The broken walls of an old building. — ___\n3. A place in the square where water comes out. — ___\n4. A large and important church. — ___\n5. A statue or a building that reminds people of a famous person. — ___\n6. The front part of a building. — ___",
          { answer: "1. a tower\n2. ruins\n3. a fountain\n4. a cathedral\n5. a monument\n6. a facade" },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. There is a monument of Lenin in the square.\n2. We visited a beautiful cathedral church in the old town.\n3. The ancient ruin of the castle is on the hill.\n4. The tower has a beautiful spires.",
          { answer: "1. There is a monument to Lenin in the square.\n2. We visited a beautiful cathedral in the old town. (cathedral уже значит «собор», слово church лишнее)\n3. The ancient ruins of the castle are on the hill.\n4. The tower has a beautiful spire." },
        ),
        task(
          "speak-1",
          "Опиши фото",
          "speak",
          "~2 мин",
          "Представь фотографию старого города и опиши её вслух 4 предложениями со словами: cathedral, narrow streets, fountain, medieval.",
          { audio: ["In the photo I can see a beautiful old town.", "There is a big medieval cathedral in the centre.", "Tourists are walking along narrow streets.", "Children are playing near the fountain in the square."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-06",
      title: "Описываю город и его исторические места",
      summary: "Учимся описывать город и его достопримечательности: is full of, is famous for, dates back to, is located, is worth visiting.",
      blocks: [
        p(
          "Описывая город, мы используем устойчивые фразы: The old town is full of narrow streets and small cafés. The cathedral is worth visiting. The fortress dates back to the 12th century. The museum is located in the heart of the city. The tower attracts thousands of tourists. Такие конструкции делают описание живым и связным.",
        ),
        table(
          ["Фраза", "Пример", "Перевод"],
          [
            { cells: ["is full of", "The old town is full of narrow streets.", "полон чего-либо"], audio: ["The old town is full of narrow streets."] },
            { cells: ["is famous for", "The city is famous for its cathedral.", "известен чем-либо"], audio: ["The city is famous for its cathedral."] },
            { cells: ["dates back to", "The fortress dates back to the 12th century.", "восходит к"], audio: ["The fortress dates back to the 12th century."] },
            { cells: ["is located in", "The museum is located in the heart of the city.", "находится в"], audio: ["The museum is located in the heart of the city."] },
            { cells: ["is worth visiting", "The castle is worth visiting.", "стоит посетить"], audio: ["The castle is worth visiting."] },
            { cells: ["attracts", "The tower attracts thousands of tourists.", "привлекает"], audio: ["The tower attracts thousands of tourists."] },
            { cells: ["a must-see", "The new gallery is a must-see.", "то, что обязательно стоит увидеть"], audio: ["The new gallery is a must-see."] },
          ],
        ),
        note(
          "Важные конструкции: be worth + V-ing (не to): The cathedral is worth visiting ✓ (не worth to visit ✗). Be famous for + существительное или V-ing: The city is famous for its parks. Is full of + существительное: The square is full of people. Dates back to + век или год: dates back to the 12th century. Прилагательные для описания: picturesque (живописный), charming (очаровательный), medieval (средневековый), crowded (людный), peaceful (тихий).",
        ),
        list([
          "The old town is full of narrow streets and small cafés.",
          "The city is famous for its medieval walls.",
          "The church dates back to the 16th century.",
          "The hotel is located near the main square.",
          "The park is peaceful in the morning but crowded in the afternoon.",
        ]),
        quiz(
          [
            q("The old town is full ___ narrow streets and small cafés.", ["of", "with", "from", "in"], 0, "Устойчивая фраза: be full of something."),
            q("The cathedral is worth ___.", ["visit", "to visit", "visiting", "visited"], 2, "После worth — герундий: worth visiting."),
            q("The city is famous ___ its medieval castle.", ["of", "for", "with", "by"], 1, "be famous for something — быть известным чем-либо."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши свой город",
          "write",
          "~4 мин",
          "Напиши 5 предложений о своём городе или родном месте, используя фразы: is full of, is famous for, dates back to, is located, is worth visiting.",
          { answer: "Образец: My city is located on the banks of a big river. The old town is full of narrow streets and small cafés. Our city is famous for its beautiful cathedral, which dates back to the 18th century. There is also a picturesque park in the centre. The cathedral is really worth visiting." },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании города",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. The old town is full with tourists in summer.\n2. The castle is worth to visit.\n3. The city is famous of its museums.\n4. The church dates back in the 15th century.\n5. The museum is locate in the city centre.",
          { answer: "1. The old town is full of tourists in summer.\n2. The castle is worth visiting.\n3. The city is famous for its museums.\n4. The church dates back to the 15th century.\n5. The museum is located in the city centre." },
        ),
        task(
          "speak-1",
          "Мини-экскурсия",
          "speak",
          "~2 мин",
          "Представь, что ты гид. Опиши вслух 1–2 достопримечательности своего города, используя is located, dates back to, is famous for, is worth visiting.",
          { audio: ["The cathedral is located in the heart of the city.", "It dates back to the 16th century.", "It is famous for its golden domes.", "It is worth visiting in the evening, when the lights are on."] },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-07",
      title: "Рассказываю о достопримечательностях своего города или страны",
      summary: "Учимся строить рассказ о достопримечательности: где находится, чем известна, когда построена, почему стоит её посетить.",
      blocks: [
        p(
          "Рассказ о достопримечательности строится по плану: название и место; чем она знаменита; когда и кем построена; сколько туристов привлекает; почему её стоит посетить и как ты к ней относишься. Используй пассивный залог (was built), относительные придаточные (which, where) и фразы из предыдущих разделов.",
        ),
        list(
          [
            "1) … is the most famous landmark in my city / country.",
            "2) It is located in… / It stands on the banks of…",
            "3) It was built in… / It dates back to…",
            "4) It is famous for…",
            "5) It attracts thousands of tourists every year.",
            "6) It is worth visiting because… / I like it because…",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Фраза-образец", "Пример"],
          [
            { cells: ["Название и место", "… is the most famous landmark in…", "The Kremlin is the most famous landmark in Moscow."], audio: ["The Kremlin is the most famous landmark in Moscow."] },
            { cells: ["Где находится", "It is located in… / on the banks of…", "It is located in the heart of the city."], audio: ["It is located in the heart of the city."] },
            { cells: ["Когда построено", "It was built in… / It dates back to…", "It dates back to the 15th century."], audio: ["It dates back to the 15th century."] },
            { cells: ["Чем известно", "It is famous for…", "It is famous for its red walls and towers."], audio: ["It is famous for its red walls and towers."] },
            { cells: ["Туристы", "It attracts… tourists every year.", "It attracts millions of tourists every year."], audio: ["It attracts millions of tourists every year."] },
            { cells: ["Почему стоит посетить", "It is worth visiting because…", "It is worth visiting because of its history."], audio: ["It is worth visiting because of its history."] },
          ],
        ),
        note(
          "Полезные выражения: in the centre of — в центре; in the heart of — в самом сердце; on the banks of the river — на берегу реки; in the 12th century — в XII веке; millions of tourists — миллионы туристов. Ошибки: It is located on the centre ✗ → in the centre ✓; It is worth to visit ✗ → worth visiting ✓; The Kremlin attract… ✗ → attracts ✓ (ед. ч.).",
        ),
        quiz(
          [
            q("The Kremlin ___ millions of tourists every year.", ["attract", "attracts", "is attract", "attracting"], 1, "The Kremlin — ед. ч., Present Simple: attracts."),
            q("The fortress dates back ___ the 12th century.", ["in", "to", "on", "at"], 1, "Устойчивая фраза: date back to…"),
            q("Ты рассказываешь туристу, где находится собор. Выбери правильное предложение о достопримечательности.", ["The cathedral is located in the centre of the city.", "The cathedral is located on the centre of the city.", "The cathedral located in the centre of the city.", "The cathedral is locate in the centre of the city."], 0, "Be located in the centre: The cathedral is located in the centre of the city."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о достопримечательности",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о famous landmark своего города или страны. Следуй плану: название → где находится → когда построена → чем известна → сколько туристов привлекает → почему стоит посетить.",
          { answer: "Образец: The Kremlin is the most famous landmark in Moscow. It is located in the heart of the city, on the banks of the Moskva River. It dates back to the 12th century and was rebuilt many times. The Kremlin is famous for its red walls, towers and beautiful cathedrals. It attracts millions of tourists from all over the world every year. It is worth visiting because it is the symbol of Russia and a place full of history." },
        ),
        task(
          "speak-1",
          "Расскажи как гид",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух как гид на экскурсии. Используй фразы It is located…, It dates back to…, It is famous for…, It attracts…, It is worth visiting because…",
          { audio: ["The Kremlin is the most famous landmark in Moscow.", "It is located in the heart of the city.", "It dates back to the 12th century.", "It attracts millions of tourists every year.", "It is worth visiting because it is the symbol of Russia."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай мини-рассказ о достопримечательности. Ответь на вопросы: 1) О каком месте идёт речь? 2) Где оно находится? 3) Почему его стоит посетить?",
          { audio: ["This is the Eiffel Tower, the most famous landmark of Paris. It is located on the banks of the Seine River. It was built in 1889 and is 330 metres tall. The tower attracts millions of tourists every year, and it is worth visiting at night, when it shines with thousands of lights."], answer: "1. Об Эйфелевой башне.\n2. На берегу реки Сены в Париже.\n3. Потому что она привлекает миллионы туристов и особенно красива ночью, когда сияет тысячами огней." },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-08",
      title: "Город моей мечты",
      summary: "Учимся описывать город мечты в 6–7 предложениях: где он находится, какие в нём улицы, здания и люди.",
      blocks: [
        p(
          "Город моей мечты — это творческое описание. Здесь можно использовать всё, что мы выучили: there is / there are, прилагательные picturesque, charming, peaceful, lively, пассивный залог и относительные придаточные. Объём — 6–7 предложений: где находится город → что в нём есть → какие места особенные → какие люди там живут → почему тебе там нравится.",
        ),
        list(
          [
            "1) The city of my dreams is located… / It is by the sea / on the banks of the river.",
            "2) It is famous for…",
            "3) There is a… / There are many…",
            "4) The old town, which…, is…",
            "5) People who live there…",
            "6) I would like to… because…",
            "7) In my opinion, it is…",
          ],
          true,
        ),
        table(
          ["Тема", "Слова и фразы", "Пример"],
          [
            { cells: ["Расположение", "by the sea, on the banks of the river, in the mountains", "The city of my dreams is by the sea."], audio: ["The city of my dreams is by the sea."] },
            { cells: ["Улицы", "narrow cobbled streets, a long promenade", "It has a long promenade and narrow cobbled streets."], audio: ["It has a long promenade and narrow cobbled streets."] },
            { cells: ["Здания", "a picturesque old town, a cathedral, a town hall", "The old town, which is full of small cafés, is very picturesque."], audio: ["The old town, which is full of small cafés, is very picturesque."] },
            { cells: ["Атмосфера", "peaceful, lively, charming, crowded, quiet", "The streets are lively in the evening but peaceful in the morning."], audio: ["The streets are lively in the evening but peaceful in the morning."] },
            { cells: ["Вид", "a panoramic view of…, a viewpoint", "From the viewpoint you can enjoy a panoramic view of the sea."], audio: ["From the viewpoint you can enjoy a panoramic view of the sea."] },
            { cells: ["Люди", "People who live there…", "People who live there are friendly and relaxed."], audio: ["People who live there are friendly and relaxed."] },
          ],
        ),
        note(
          "Ошибки, которых стоит избегать: There is many cafés ✗ → There are many cafés ✓; The city is locate by the sea ✗ → is located by the sea ✓; I would like living there ✗ → I would like to live there ✓. В non-defining relative clause не забывай запятые и which: The old town, which is full of cobbled streets, is always lively.",
        ),
        quiz(
          [
            q("The city of my dreams ___ by the sea.", ["is located", "locates", "is locate", "located"], 0, "Пассивная конструкция: is located by the sea."),
            q("There ___ many cosy cafés in my dream city.", ["is", "are", "has", "have"], 1, "Many cosy cafés — мн. ч. → There are many cosy cafés."),
            q("The old town, ___ is full of cobbled streets, is always lively.", ["that", "which", "where", "who"], 1, "После запятой that не используется: the old town, which is full of…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши город мечты",
          "write",
          "~6 мин",
          "Напиши 6–7 предложений о городе своей мечты. Расскажи, где он находится, какие в нём улицы и здания, какая атмосфера и какие люди там живут. Используй there is / there are, relative clauses и прилагательные picturesque, charming, peaceful, lively.",
          { answer: "Образец: The city of my dreams is located by the sea, on the banks of a small river. It is famous for its picturesque old town, which is full of narrow cobbled streets and small cafés. There is a beautiful cathedral with a tall spire in the main square. From the viewpoint on the hill you can enjoy a panoramic view of the sea. The streets are lively in the evening but peaceful in the morning. People who live there are friendly and relaxed. In my opinion, it is the best place to live because it is charming and quiet." },
        ),
        task(
          "speak-1",
          "Город мечты вслух",
          "speak",
          "~2 мин",
          "Расскажи свой текст вслух, не подглядывая. Постарайся использовать не менее двух relative clauses и слова picturesque, lively, peaceful.",
          { audio: ["The city of my dreams is located by the sea.", "It is famous for its picturesque old town, which is full of narrow cobbled streets.", "There is a beautiful cathedral with a tall spire in the main square.", "People who live there are friendly and relaxed."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. There is many parks in my dream city.\n2. The city is locate in the mountains.\n3. The old town which is full of cafés is very charming. (нужны запятые?)\n4. I would like living in a small house by the sea.",
          { answer: "1. There are many parks in my dream city.\n2. The city is located in the mountains.\n3. The old town, which is full of cafés, is very charming. (non-defining relative clause: запятые с двух сторон)\n4. I would like to live in a small house by the sea." },
        ),
      ],
    },
    {
      itemId: "b1b-places-sights-09",
      title: "Пишу текст о достопримечательности",
      summary: "Собираем всё вместе: пишем короткий текст о достопримечательности (5–6 предложений) с пассивным залогом и relative clauses.",
      blocks: [
        p(
          "Короткий текст о достопримечательности (5–6 предложений) объединяет всё: relative clauses (The Eiffel Tower, which was built in 1889, is the symbol of Paris), пассивный залог (It was built…), лексику (landmark, landmark, tower, dome, cathedral) и фразы (is located, is famous for, is worth visiting, attracts).",
        ),
        list(
          [
            "1) Название и место: The Eiffel Tower, which is located in Paris, is the symbol of the city.",
            "2) Когда и кем построено: It was built in 1889 for the World Exhibition.",
            "3) Описание: It is 330 metres tall and has three levels.",
            "4) Чем известно: It attracts millions of tourists every year.",
            "5) Почему стоит посетить: It is worth visiting because of the panoramic view.",
            "6) Вывод: It is a must-see for everyone who comes to Paris.",
          ],
          true,
        ),
        table(
          ["Речевой образец", "Пример", "Перевод"],
          [
            { cells: ["…, which was built in…, is…", "The Eiffel Tower, which was built in 1889, is the symbol of Paris.", "…, который был построен в …, является …"], audio: ["The Eiffel Tower, which was built in 1889, is the symbol of Paris."] },
            { cells: ["It is … metres tall.", "It is 330 metres tall.", "Его высота — … метров."], audio: ["It is 330 metres tall."] },
            { cells: ["It is located in…", "It is located in the heart of the city.", "Оно находится в …"], audio: ["It is located in the heart of the city."] },
            { cells: ["It attracts… every year.", "It attracts millions of tourists every year.", "Оно привлекает … каждый год."], audio: ["It attracts millions of tourists every year."] },
            { cells: ["…, whose domes can be seen from far away, …", "The cathedral, whose golden domes can be seen from far away, is a must-see.", "…, чьи купола видно издалека, …"], audio: ["The cathedral, whose golden domes can be seen from far away, is a must-see."] },
            { cells: ["It is worth visiting because…", "It is worth visiting because it has a stunning view.", "Его стоит посетить, потому что…"], audio: ["It is worth visiting because it has a stunning view."] },
          ],
        ),
        note(
          "Образец текста: The Eiffel Tower, which was built in 1889, is the symbol of Paris. It is located on the banks of the Seine River and is 330 metres tall. It was designed by Gustave Eiffel and was opened for the World Exhibition. The tower attracts millions of tourists every year, and from the top you can enjoy a panoramic view of the city. It is worth visiting at night, when it shines with thousands of lights. I think it is a must-see for everyone who comes to Paris. Ошибки: It was built in 1889 by… (by — кем, не когда); It is worth visiting (не to visit); запятые вокруг non-defining relative clause.",
        ),
        quiz(
          [
            q("The Eiffel Tower, ___ was built in 1889, is the symbol of Paris.", ["that", "which", "who", "where"], 1, "Non-defining relative clause: после запятой только which."),
            q("The tower ___ in 1889.", ["was built", "built", "were built", "is built"], 0, "Пассив, ед. ч., прошлое: was built."),
            q("The cathedral, whose domes ___ from far away, is a must-see.", ["can see", "can be seen", "can be see", "are see"], 1, "Купола можно увидеть (пассив): can be seen."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о достопримечательности",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о любой достопримечательности (своего города или мира). Используй план из урока, пассивный залог и хотя бы одно relative clause с запятыми.",
          { answer: "Образец: Big Ben, which is located in London, is one of the most famous landmarks in the world. The tower was built in 1859 and is 96 metres tall. It is famous for its big bell and its beautiful clock. Big Ben attracts millions of tourists every year. It is worth visiting because it is a symbol of London and you can enjoy a wonderful view of the River Thames. I think it is a must-see for everyone who visits Britain." },
        ),
        task(
          "speak-1",
          "Презентация достопримечательности",
          "speak",
          "~2 мин",
          "Представь свой текст классу как короткую презентацию. Начни: I would like to tell you about… и используй не менее трёх фраз из таблицы.",
          { audio: ["I would like to tell you about Big Ben.", "It is located in London and was built in 1859.", "The tower, which is 96 metres tall, is famous for its big bell.", "It attracts millions of tourists every year.", "It is worth visiting because it is a symbol of London."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст о достопримечательности по памяти. Через 3 дня прочитай его снова, подчеркни все relative clauses и пассивные конструкции и добавь одно предложение с whose.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
