// Урок B1.2 · Тема «Изобретения и открытия» (inventions-discoveries).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const INVENTIONS_DISCOVERIES_LESSON: CourseLesson = {
  slug: "inventions-discoveries",
  title: "Изобретения и открытия",
  subtitle:
    "Систематизируем пассивный залог (Present, Past и Present Perfect Simple Passive), говорим, кем и когда что-то изобрели, и рассказываем об изобретениях, которые изменили мир.",
  sections: [
    {
      itemId: "b1b-inventions-discoveries-01",
      title: "Present Simple Passive: am / is / are + V3",
      summary: "Учимся описывать регулярные действия и общеизвестные факты в пассивном залоге Present Simple.",
      blocks: [
        p(
          "Пассивный залог (Passive Voice) мы используем, когда важно само действие или его результат, а не тот, кто его выполняет. Present Simple Passive образуется с помощью am / is / are и третьей формы глагола (V3, Past Participle): Millions of emails are sent every day. English is spoken all over the world.",
        ),
        table(
          ["Активный залог (Active)", "Пассивный залог (Passive)", "Перевод"],
          [
            { cells: ["People send millions of emails every day.", "Millions of emails are sent every day.", "Ежедневно отправляются миллионы писем."], audio: ["People send millions of emails every day.", "Millions of emails are sent every day."] },
            { cells: ["They grow tea in India.", "Tea is grown in India.", "Чай выращивают в Индии."], audio: ["Tea is grown in India."] },
            { cells: ["People speak English all over the world.", "English is spoken all over the world.", "На английском говорят по всему миру."], audio: ["English is spoken all over the world."] },
            { cells: ["They make these cars in Japan.", "These cars are made in Japan.", "Эти машины производят в Японии."], audio: ["These cars are made in Japan."] },
            { cells: ["We recycle plastic bottles.", "Plastic bottles are recycled.", "Пластиковые бутылки перерабатываются."], audio: ["Plastic bottles are recycled."] },
            { cells: ["Someone cleans the office every morning.", "The office is cleaned every morning.", "Офис убирают каждое утро."], audio: ["The office is cleaned every morning."] },
          ],
        ),
        note(
          "В пассиве после am / is / are всегда стоит V3 — третья форма глагола: make – made – made, grow – grew – grown, speak – spoke – spoken, send – sent – sent, build – built – built. Глагол be согласуется с новым подлежащим: The letter is sent. (ед. ч.) — The letters are sent. (мн. ч.). Исполнителя действия можно добавить с помощью by, но в Present Simple Passive он часто не нужен.",
        ),
        list([
          "am — только с I: I am invited to the party.",
          "is — he, she, it и существительные в ед. ч.: The museum is opened at ten.",
          "are — you, we, they и существительные во мн. ч.: These songs are played on the radio.",
          "Слова-маркеры Present Simple Passive: every day, usually, often, always, all over the world, in many countries.",
          "Пассив часто встречается в инструкциях, правилах и научных фактах: Water is boiled and then cooled.",
        ]),
        quiz(
          [
            q("Millions of emails ___ every day.", ["send", "are sent", "is sent", "are sending"], 1, "Множественное число (emails) → are + V3: are sent."),
            q("Tea ___ in many hot countries.", ["grows", "is grown", "are grown", "is grow"], 1, "Tea — ед. ч., глагол grow – grew – grown → is grown."),
            q("These cars ___ in Japan.", ["is made", "are made", "make", "are making"], 1, "These cars — мн. ч. → are made. Актив make не подходит: машины сами себя не делают."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй в пассивный залог",
          "write",
          "~3 мин",
          "Перепиши предложения в Present Simple Passive:\n1. People speak Spanish in many countries.\n2. They grow coffee in Brazil.\n3. Someone washes the windows every month.\n4. We use computers in every lesson.\n5. People recycle paper and glass.",
          { answer: "1. Spanish is spoken in many countries.\n2. Coffee is grown in Brazil.\n3. The windows are washed every month.\n4. Computers are used in every lesson.\n5. Paper and glass are recycled." },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассиве",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. English is speak all over the world.\n2. These books is printed in Italy.\n3. Millions of photos are send every day.\n4. The office are cleaned every morning.",
          { answer: "1. English is spoken all over the world.\n2. These books are printed in Italy.\n3. Millions of photos are sent every day.\n4. The office is cleaned every morning." },
        ),
        task(
          "speak-1",
          "Что делают каждый день?",
          "speak",
          "~2 мин",
          "Скажи вслух 5 фактов о том, что происходит каждый день вокруг тебя, в пассивном залоге: Millions of messages are sent every day. Our school is cleaned every evening.",
          { audio: ["Millions of messages are sent every day.", "Our school is cleaned every evening.", "Coffee is grown in Brazil.", "These phones are made in China.", "Many books are printed in this city."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-02",
      title: "Past Simple Passive: was / were + V3",
      summary: "Учимся рассказывать о событиях в прошлом в пассивном залоге: The telephone was invented in 1876.",
      blocks: [
        p(
          "Past Simple Passive образуется с помощью was / were и третьей формы глагола: The telephone was invented in 1876. These houses were built a hundred years ago. Мы используем его, когда говорим о важном действии в прошлом, но не знаем или не хотим называть исполнителя.",
        ),
        table(
          ["Активный залог", "Пассивный залог", "Перевод"],
          [
            { cells: ["Alexander Bell invented the telephone.", "The telephone was invented by Alexander Bell.", "Телефон был изобретён Александром Беллом."], audio: ["Alexander Bell invented the telephone.", "The telephone was invented by Alexander Bell."] },
            { cells: ["Workers built this bridge in 1900.", "This bridge was built in 1900.", "Этот мост был построен в 1900 году."], audio: ["This bridge was built in 1900."] },
            { cells: ["They opened the museum last year.", "The museum was opened last year.", "Музей был открыт в прошлом году."], audio: ["The museum was opened last year."] },
            { cells: ["Marie Curie discovered radium.", "Radium was discovered by Marie Curie.", "Радий был открыт Марией Кюри."], audio: ["Radium was discovered by Marie Curie."] },
            { cells: ["People destroyed the old castle.", "The old castle was destroyed.", "Старый замок был разрушен."], audio: ["The old castle was destroyed."] },
            { cells: ["Someone stole my bike yesterday.", "My bike was stolen yesterday.", "Мой велосипед украли вчера."], audio: ["My bike was stolen yesterday."] },
          ],
        ),
        note(
          "was — с I, he, she, it и существительными в ед. ч.; were — с you, we, they и существительными во мн. ч.: The house was built. — The houses were built. После was / were всегда V3: write – wrote – written, steal – stole – stolen, build – built – built, find – found – found, see – saw – seen, forget – forgot – forgotten.",
        ),
        list([
          "Маркеры Past Simple Passive: in 1928, in the 19th century, last year, a hundred years ago, yesterday, in 2010.",
          "Отрицание: The museum wasn't opened last year. — They weren't invited to the party.",
          "Вопрос: Was the telephone invented by Bell? — Когда? — In 1876.",
          "Сравни: The bridge was built in 1900. (пассив) — They built the bridge in 1900. (актив)",
        ]),
        quiz(
          [
            q("The telephone ___ in 1876.", ["was invented", "were invented", "invented", "was invent"], 0, "The telephone — ед. ч., past passive: was invented."),
            q("These houses ___ a hundred years ago.", ["was built", "were built", "were build", "built"], 1, "These houses — мн. ч., past passive: were built."),
            q("The first bike ___ in Germany.", ["were made", "was made", "was make", "made"], 1, "The first bike — ед. ч.: was made (make – made – made)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Когда это было?",
          "write",
          "~3 мин",
          "Перепиши в Past Simple Passive по образцу: Bell / invent / the telephone / in 1876. → The telephone was invented by Bell in 1876.\n1. Gutenberg / invent / the printing press / in the 15th century.\n2. Workers / build / this cathedral / in 1560.\n3. Fleming / discover / penicillin / in 1928.\n4. They / open / our school / last September.\n5. Someone / steal / my phone / yesterday.",
          { answer: "1. The printing press was invented by Gutenberg in the 15th century.\n2. This cathedral was built in 1560.\n3. Penicillin was discovered by Fleming in 1928.\n4. Our school was opened last September.\n5. My phone was stolen yesterday." },
        ),
        task(
          "check-1",
          "Исправь ошибки в прошлом",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The museum were opened last year.\n2. These songs was written in the 1980s.\n3. My bike was stole yesterday.\n4. The window were broken by the boys.",
          { answer: "1. The museum was opened last year.\n2. These songs were written in the 1980s.\n3. My bike was stolen yesterday.\n4. The window was broken by the boys." },
        ),
        task(
          "speak-1",
          "Мини-экскурсия по городу",
          "speak",
          "~2 мин",
          "Представь, что ты гид. Скажи вслух 5 предложений о зданиях своего города в Past Simple Passive: This bridge was built in 1985. Our school was opened in 1970.",
          { audio: ["This bridge was built in 1985.", "Our school was opened in 1970.", "The cathedral was built three hundred years ago.", "This park was opened last summer.", "Many of these houses were destroyed in the war."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-03",
      title: "Present Perfect Passive: has / have been + V3",
      summary: "Учимся говорить о результате, который важен сейчас, с помощью Present Perfect Passive.",
      blocks: [
        p(
          "Present Perfect Passive образуется с помощью has / have been и третьей формы глагола: A new vaccine has been developed. Many trees have been planted in our park. Мы используем его, когда действие произошло, но важен его результат в настоящем, а исполнитель неважен или неизвестен.",
        ),
        table(
          ["Активный залог", "Пассивный залог", "Комментарий"],
          [
            { cells: ["Scientists have developed a new vaccine.", "A new vaccine has been developed.", "a new vaccine — ед. ч. → has"], audio: ["A new vaccine has been developed."] },
            { cells: ["They have planted many trees in our park.", "Many trees have been planted in our park.", "many trees — мн. ч. → have"], audio: ["Many trees have been planted in our park."] },
            { cells: ["Someone has stolen my wallet.", "My wallet has been stolen.", "результат: кошелёк пропал"], audio: ["My wallet has been stolen."] },
            { cells: ["We have finished the project.", "The project has been finished.", "проект готов"], audio: ["The project has been finished."] },
            { cells: ["The government has built a new hospital.", "A new hospital has been built.", "больница уже работает"], audio: ["A new hospital has been built."] },
            { cells: ["They have already published the results.", "The results have already been published.", "результаты уже доступны"], audio: ["The results have already been published."] },
          ],
        ),
        note(
          "has — с ед. ч. (he, she, it): The letter has been sent. have — с мн. ч. (you, we, they): The letters have been sent. Не забывай про been: The project has finished ✗ (проект сам завершился) → The project has been finished ✓. В отрицании not ставится после has / have: The work hasn't been done yet. В вопросе has / have выходит вперёд: Has the work been done?",
        ),
        list([
          "Маркеры: already, just, yet, recently, so far, this year, this week.",
          "A new road has just been opened in our city.",
          "The problem hasn't been solved yet.",
          "Have all the invitations been sent?",
          "Many new houses have been built in our town recently.",
        ]),
        quiz(
          [
            q("A new medicine ___ recently.", ["has been discovered", "have been discovered", "has discovered", "was discover"], 0, "A new medicine — ед. ч., результат важен сейчас → has been discovered."),
            q("Many trees ___ in our park this year.", ["has been planted", "have been planted", "have planted", "are planted"], 1, "Many trees — мн. ч. → have been planted."),
            q("The results ___ already ___.", ["has / published", "have / been published", "have / published", "been / have published"], 1, "The results — мн. ч.: have + been + V3 → have already been published."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что уже сделано?",
          "write",
          "~3 мин",
          "Преобразуй в Present Perfect Passive:\n1. Scientists have tested the new drug.\n2. We have planted twenty trees at school.\n3. Someone has broken the window in the gym.\n4. They have built a new sports centre in our town.\n5. The teacher hasn't checked our tests yet.",
          { answer: "1. The new drug has been tested.\n2. Twenty trees have been planted at school.\n3. The window in the gym has been broken.\n4. A new sports centre has been built in our town.\n5. Our tests haven't been checked yet." },
        ),
        task(
          "check-1",
          "Найди пропуск been",
          "check",
          "~2 мин",
          "В каждом предложении не хватает слова. Исправь:\n1. The project has just finished.\n2. Many trees have planted in the park.\n3. The invitations have already sent.\n4. Has the report written yet?",
          { answer: "1. The project has just been finished.\n2. Many trees have been planted in the park.\n3. The invitations have already been sent.\n4. Has the report been written yet?" },
        ),
        task(
          "speak-1",
          "Новости города",
          "speak",
          "~2 мин",
          "Расскажи вслух 4 новости о своём городе или школе, используя Present Perfect Passive: A new swimming pool has been opened in our district. Many trees have been planted in our school yard.",
          { audio: ["A new swimming pool has been opened in our district.", "Many trees have been planted in our school yard.", "A new road has been built near my house.", "The school library has just been modernised."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-04",
      title: "by и in: кем и когда",
      summary: "Учимся указывать исполнителя (by) и время (in / on) в пассивных предложениях.",
      blocks: [
        p(
          "В пассивном залоге исполнителя действия вводим предлогом by: Penicillin was discovered by Alexander Fleming in 1928. Время указываем с помощью in + год, век, месяц: in 1928, in the 19th century, in May; или on + день, дата: on 17 December 1903. Инструмент или предмет, с помощью которого что-то сделали, вводим предлогом with: The door was opened with a key.",
        ),
        table(
          ["Вопрос", "Предлог", "Пример"],
          [
            { cells: ["Кем?", "by", "The telephone was invented by Alexander Bell."], audio: ["The telephone was invented by Alexander Bell."] },
            { cells: ["Когда? год, век, месяц", "in", "It was invented in 1876 / in the 19th century / in May."], audio: ["It was invented in 1876."] },
            { cells: ["Когда? день, дата", "on", "The first flight was made on 17 December 1903."], audio: ["The first flight was made on 17 December 1903."] },
            { cells: ["Чем? инструмент", "with", "The door was opened with a key."], audio: ["The door was opened with a key."] },
            { cells: ["Где?", "in / at", "The first car was built in Germany."], audio: ["The first car was built in Germany."] },
            { cells: ["Исполнитель неизвестен или неважен", "by не нужен", "English is spoken all over the world."], audio: ["English is spoken all over the world."] },
          ],
        ),
        note(
          "Типичные ошибки: The telephone was invented from Alexander Bell ✗ → by Alexander Bell ✓. The window was broken by a stone ✗ (камень — инструмент) → with a stone ✓. Сравни: The window was broken by the boys. (кем — мальчики) — The window was broken with a stone. (чем — камнем). Даты: in 1928, но on 17 December 1903, on Monday.",
        ),
        list([
          "Penicillin was discovered by Alexander Fleming in 1928.",
          "The first computer was built in the 1940s.",
          "The Eiffel Tower was opened in 1889.",
          "The picture was painted by a famous artist.",
          "The cake was cut with a sharp knife.",
        ]),
        quiz(
          [
            q("Penicillin was discovered ___ Alexander Fleming ___ 1928.", ["by / in", "from / on", "with / in", "by / on"], 0, "Исполнитель — by, год — in: by Alexander Fleming in 1928."),
            q("The first flight was made ___ 17 December 1903.", ["in", "on", "at", "by"], 1, "С конкретной датой (17 декабря) используем on."),
            q("The window was broken ___ a stone.", ["by", "with", "from", "in"], 1, "Камень — инструмент, поэтому with a stone. By — для исполнителя-человека: by the boys."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь by, in, on или with",
          "write",
          "~3 мин",
          "Допиши предлог:\n1. The novel was written ___ a young writer.\n2. The bridge was built ___ 1998.\n3. Our school was opened ___ 1 September.\n4. The soup was made ___ fresh vegetables.\n5. The picture was painted ___ a famous artist ___ the 19th century.\n6. The first plane was flown ___ the Wright brothers ___ 1903.",
          { answer: "1. by\n2. in\n3. on\n4. with\n5. by / in\n6. by / in" },
        ),
        task(
          "check-1",
          "Исправь предлоги",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The telephone was invented from Bell.\n2. The window was broken by a ball.\n3. The first flight was made in 17 December 1903.\n4. This tower was built on 1895.",
          { answer: "1. The telephone was invented by Bell.\n2. The window was broken with a ball.\n3. The first flight was made on 17 December 1903.\n4. This tower was built in 1895." },
        ),
        task(
          "speak-1",
          "Кто, когда, чем?",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх известных вещах: кто их создал, когда и с помощью чего. Используй by, in / on и with: The first plane was flown by the Wright brothers in 1903.",
          { audio: ["The telephone was invented by Alexander Bell in 1876.", "Penicillin was discovered by Alexander Fleming in 1928.", "The window was broken with a football.", "The first plane was flown by the Wright brothers in 1903."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-05",
      title: "Активный или пассивный залог?",
      summary: "Учимся выбирать между активом и пассивом и строить вопросы и отрицания в пассиве.",
      blocks: [
        p(
          "В активном залоге подлежащее само выполняет действие: Alexander Bell invented the telephone. В пассивном залоге действие направлено на подлежащее: The telephone was invented by Alexander Bell. Выбор зависит от того, о чём мы говорим и что хотим подчеркнуть: если нам важнее, кто сделал, — используем актив, если что было сделано — пассив.",
        ),
        table(
          ["Время / форма", "Активный залог", "Пассивный залог"],
          [
            { cells: ["Present Simple", "People speak English.", "English is spoken."], audio: ["People speak English.", "English is spoken."] },
            { cells: ["Past Simple", "Bell invented it.", "It was invented by Bell."], audio: ["Bell invented it.", "It was invented by Bell."] },
            { cells: ["Present Perfect", "Scientists have found a solution.", "A solution has been found."], audio: ["A solution has been found."] },
            { cells: ["Past Simple, вопрос", "Did they build it?", "Was it built?"], audio: ["Was it built?"] },
            { cells: ["Past Simple, отрицание", "They didn't build it.", "It wasn't built."], audio: ["It wasn't built."] },
            { cells: ["Present Perfect, отрицание", "They haven't finished it.", "It hasn't been finished."], audio: ["It hasn't been finished."] },
          ],
        ),
        note(
          "В вопросах в пассиве be или have / has выходит перед подлежащим: Was the telephone invented by Bell? Have the results been published? В отрицании not ставится после be или have / has: The letter wasn't sent. The letter hasn't been sent. В пассиве после be всегда V3: It was invent ✗ → It was invented ✓.",
        ),
        list([
          "The book was written by a famous writer. (пассив: о книге)",
          "A famous writer wrote this book. (актив: об авторе)",
          "Was this house built in 1990? — Yes, it was. / No, it wasn't.",
          "Were these trees planted last year? — Yes, they were.",
          "Has the project been finished? — No, it hasn't been finished yet.",
        ]),
        quiz(
          [
            q("Ты хочешь сказать, что отель построили в 1990 году, но не знаешь, кто это сделал. Выбери правильное предложение.", ["The hotel was built in 1990.", "The hotel built in 1990.", "The hotel is built in 1990 by.", "The hotel were built in 1990."], 0, "Исполнитель неизвестен, отель — ед. ч.: The hotel was built in 1990."),
            q("___ the first computer invented in the 20th century?", ["Was", "Were", "Did", "Has"], 0, "Вопрос в Past Simple Passive: Was + подлежащее + V3 — Was the first computer invented…?"),
            q("These trees ___ planted last autumn.", ["was not", "were not", "didn't", "haven't"], 1, "These trees — мн. ч.: were not planted."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Актив или пассив?",
          "write",
          "~3 мин",
          "Преобразуй предложения: актив → пассив, пассив → актив.\n1. Someone built this church in 1750.\n2. A new library has been opened in our town.\n3. The teacher checked our tests yesterday.\n4. The window was broken by the boys.\n5. Scientists have discovered a new planet.",
          { answer: "1. This church was built in 1750.\n2. They have opened a new library in our town.\n3. Our tests were checked by the teacher yesterday.\n4. The boys broke the window.\n5. A new planet has been discovered." },
        ),
        task(
          "check-1",
          "Вопросы и отрицания в пассиве",
          "check",
          "~3 мин",
          "Составь вопрос и отрицание в Past Simple Passive:\n1. The museum / open / last year. (вопрос)\n2. These houses / build / in 1900. (отрицание)\n3. The results / publish / yesterday. (вопрос)\n4. The work / finish / yet. (Present Perfect Passive, отрицание)",
          { answer: "1. Was the museum opened last year?\n2. These houses weren't built in 1900.\n3. Were the results published yesterday?\n4. The work hasn't been finished yet." },
        ),
        task(
          "speak-1",
          "Расскажи о себе в пассиве",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о себе или своей школе в пассивном залоге: I was born in 2010. Our school was built in 1985. Our classroom is cleaned every day.",
          { audio: ["I was born in 2010.", "Our school was built in 1985.", "Our classroom is cleaned every day.", "Many new words have been learnt this year."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-06",
      title: "Изобретения и открытия: слова",
      summary: "Расширяем словарь темы: invention, inventor, discovery, to invent, to discover, to create, to develop, breakthrough.",
      blocks: [
        p(
          "Чтобы говорить об изобретениях, нужно различать несколько ключевых слов. To invent — изобретать то, чего раньше не существовало (an invention, an inventor). To discover — открывать то, что уже было в мире, но о нём не знали (a discovery). To create — создавать, творить. To develop — разрабатывать, развивать. A breakthrough — крупный прорыв, важное достижение.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            { cells: ["to invent", "изобретать", "He invented a machine for washing potatoes."], audio: ["to invent", "He invented a machine for washing potatoes."] },
            { cells: ["an invention", "изобретение", "The telephone is a great invention."], audio: ["an invention", "The telephone is a great invention."] },
            { cells: ["an inventor", "изобретатель", "My grandfather was a talented inventor."], audio: ["an inventor", "My grandfather was a talented inventor."] },
            { cells: ["to discover", "открывать", "Columbus discovered America in 1492."], audio: ["to discover", "Columbus discovered America in 1492."] },
            { cells: ["a discovery", "открытие", "The discovery of penicillin saved millions of lives."], audio: ["a discovery", "The discovery of penicillin saved millions of lives."] },
            { cells: ["to create", "создавать", "They created a new app for students."], audio: ["to create", "They created a new app for students."] },
            { cells: ["to develop", "разрабатывать", "The team developed a new vaccine."], audio: ["to develop", "The team developed a new vaccine."] },
            { cells: ["a breakthrough", "прорыв", "The new robot is a real breakthrough."], audio: ["a breakthrough", "The new robot is a real breakthrough."] },
          ],
        ),
        note(
          "Не путай: invent — создать новое (the telephone was invented); discover — найти то, что уже существовало (America was discovered; penicillin was discovered). Устойчивые сочетания: make a discovery — совершить открытие, make a mistake — сделать ошибку, get a patent — получить патент, do research — проводить исследования.",
        ),
        list([
          "an innovation — инновация, новшество; innovative — инновационный, новаторский",
          "a prototype — прототип; a patent — патент; a pioneer — первопроходец",
          "a gadget — устройство, приспособление; an engine — двигатель; a machine — машина, механизм",
          "to improve — улучшать; an improvement — улучшение",
        ]),
        quiz(
          [
            q("The telephone is a great ___.", ["discovery", "invention", "inventor", "development"], 1, "Телефон — изобретение (invention), потому что его создали люди. Discovery — открытие того, что уже существовало."),
            q("Christopher Columbus ___ America in 1492.", ["invented", "discovered", "created", "developed"], 1, "Колумб открыл уже существовавший континент → discovered."),
            q("The scientist made an important ___ in medicine.", ["invention", "discovery", "prototype", "patent"], 1, "Устойчивое сочетание make a discovery — совершить открытие."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "invent или discover?",
          "write",
          "~2 мин",
          "Выбери правильный глагол (invent / discover) в нужной форме:\n1. Who ___ the light bulb?\n2. Marie Curie ___ radium.\n3. The printing press ___ in the 15th century.\n4. Scientists ___ a new planet last week.\n5. The Wright brothers ___ the first plane.",
          { answer: "1. invented\n2. discovered\n3. was invented\n4. discovered\n5. invented" },
        ),
        task(
          "check-1",
          "Исправь слова в предложениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The telephone was a great discovery.\n2. Alexander Fleming invented penicillin.\n3. They made a lot of research last year.\n4. My uncle got a patent for his new invent.",
          { answer: "1. The telephone was a great invention.\n2. Alexander Fleming discovered penicillin.\n3. They did a lot of research last year.\n4. My uncle got a patent for his new invention." },
        ),
        task(
          "speak-1",
          "Слова-пары",
          "speak",
          "~2 мин",
          "Составь вслух по одному предложению с каждым словом: invention, inventor, discovery, develop, breakthrough. Например: My favourite invention is the bicycle.",
          { audio: ["My favourite invention is the bicycle.", "Alexander Bell was a famous inventor.", "The discovery of the X-ray changed medicine.", "Scientists are trying to develop a new vaccine.", "The new smartphone is a real breakthrough."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-07",
      title: "Как рождаются изобретения: процесс",
      summary: "Учимся описывать процесс изобретения и открытия: come up with an idea, do research, test an idea, make a mistake, improve, change the world.",
      blocks: [
        p(
          "Любое изобретение начинается с идеи и долгой работы. Полезные выражения: to come up with an idea (придумать идею), to do research (провести исследование), to test an idea (проверить идею), to make a mistake (сделать ошибку), to improve (улучшить), to change the world (изменить мир). Многие открытия сделаны по случайности: by accident.",
        ),
        table(
          ["Этап работы", "Выражение", "Пример"],
          [
            { cells: ["Придумать идею", "come up with an idea", "He came up with an idea for a new app."], audio: ["come up with an idea", "He came up with an idea for a new app."] },
            { cells: ["Провести исследование", "do research", "The team did a lot of research."], audio: ["do research", "The team did a lot of research."] },
            { cells: ["Проверить идею", "test an idea", "They tested the idea in the laboratory."], audio: ["test an idea", "They tested the idea in the laboratory."] },
            { cells: ["Сделать ошибку", "make a mistake", "Don't be afraid to make mistakes."], audio: ["make a mistake", "Don't be afraid to make mistakes."] },
            { cells: ["Улучшить", "improve something", "They improved the design of the phone."], audio: ["improve something", "They improved the design of the phone."] },
            { cells: ["Случайно", "by accident", "Fleming discovered penicillin by accident."], audio: ["by accident", "Fleming discovered penicillin by accident."] },
            { cells: ["Изменить мир", "change the world", "The internet has changed the world."], audio: ["change the world", "The internet has changed the world."] },
          ],
        ),
        note(
          "Запомни устойчивые глаголы: do research (не make research), make a mistake (не do a mistake), make a discovery, come up with an idea (не come with idea), test an idea, improve something. Слово research неисчисляемое: some research, a lot of research (без -s).",
        ),
        list([
          "First, the inventor comes up with an idea.",
          "Then the team does research and tests the idea.",
          "Of course, they make mistakes — it's normal.",
          "After that, they improve the design and build a prototype.",
          "In the end, the invention turns into a real product.",
        ]),
        quiz(
          [
            q("If you want to develop a new product, you should first ___ an idea.", ["do", "come up with", "make", "take"], 1, "come up with an idea — придумать идею."),
            q("Scientists ___ a lot of research before they created the vaccine.", ["made", "did", "took", "had"], 1, "Устойчивое сочетание: do research — проводить исследование."),
            q("Don't worry if you ___ a mistake — try again.", ["do", "make", "take", "give"], 1, "make a mistake — сделать ошибку."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь глагол",
          "write",
          "~3 мин",
          "Вставь do, make, come up with, test или improve в правильной форме:\n1. Our class ___ up with a great idea for the school fair.\n2. The scientists ___ a lot of research last year.\n3. I always ___ mistakes when I'm in a hurry.\n4. They ___ the new product before selling it.\n5. The company wants to ___ its design.",
          { answer: "1. came\n2. did\n3. make\n4. tested\n5. improve" },
        ),
        task(
          "check-1",
          "Исправь ошибки в процессе",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. He came up with idea for a new game.\n2. They made a lot of research before they built the prototype.\n3. She did a mistake in the test.\n4. The invention turned in a useful tool.",
          { answer: "1. He came up with an idea for a new game.\n2. They did a lot of research before they built the prototype.\n3. She made a mistake in the test.\n4. The invention turned into a useful tool." },
        ),
        task(
          "speak-1",
          "Опиши процесс",
          "speak",
          "~2 мин",
          "Опиши вслух процесс создания любого изобретения (самолёта, телефона, приложения) в 4–5 шагах, используя first, then, after that, in the end и фразы из таблицы.",
          { audio: ["First, the inventors came up with an idea.", "Then they did a lot of research and tested the idea.", "They made many mistakes and improved the design.", "In the end, the invention changed the world."] },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-08",
      title: "Рассказываю об изобретении или открытии",
      summary: "Учимся строить связный рассказ об изобретении или открытии из 6–7 предложений с пассивным залогом.",
      blocks: [
        p(
          "Рассказ об изобретении или открытии строится по плану: что это; кто, когда и где это создал (пассив); как это произошло; как изобретение использовали сначала; что изменилось потом (Present Perfect); почему оно важно. Объём — 6–7 предложений.",
        ),
        list(
          [
            "1) The internet is one of the most important inventions in history.",
            "2) It was developed in the second half of the 20th century.",
            "3) At first, it was used only by universities and scientists.",
            "4) In the 1990s, it became available to everyone.",
            "5) Since then, it has changed the way we learn and communicate.",
            "6) Today, millions of people use it every day.",
            "7) I think it is the most useful invention of our time.",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Фраза-образец", "Пример"],
          [
            { cells: ["Что это", "… is one of the most important inventions…", "The internet is one of the most important inventions in history."], audio: ["The internet is one of the most important inventions in history."] },
            { cells: ["Кто и когда", "It was invented / developed by… in…", "It was developed in the second half of the 20th century."], audio: ["It was developed in the second half of the 20th century."] },
            { cells: ["Сначала", "At first, it was used only by…", "At first, it was used only by universities."], audio: ["At first, it was used only by universities."] },
            { cells: ["Потом", "In the 1990s, it became…", "In the 1990s, it became available to everyone."], audio: ["In the 1990s, it became available to everyone."] },
            { cells: ["Результат", "It has changed the way we…", "It has changed the way we learn and communicate."], audio: ["It has changed the way we learn and communicate."] },
            { cells: ["Вывод", "I think it is…", "I think it is the most useful invention of our time."], audio: ["I think it is the most useful invention of our time."] },
          ],
        ),
        note(
          "Полезные связки: At first…, Then…, Later…, Today…, Since then…, In the end… Ошибки: in 1990s ✗ → in the 1990s ✓; It is changed the world ✗ → It has changed the world ✓; It was invented from Bell ✗ → by Bell ✓. Помни: сначала пассив о самом изобретении, потом актив о людях: People started to use it…",
        ),
        quiz(
          [
            q("The internet ___ in the 20th century.", ["invented", "was invented", "is invent", "has invented"], 1, "Об изобретении говорим в пассиве: was invented (или was developed)."),
            q("Какое предложение лучше всего подходит для вывода в рассказе об изобретении?", ["At first, it was used only by scientists.", "It was invented in 1973.", "It has changed the way we learn and communicate.", "The inventor was a young engineer from London."], 2, "Вывод говорит о значении изобретения: It has changed the way we learn and communicate."),
            q("At first, the telephone ___ only for business.", ["was used", "is used", "has used", "were used"], 0, "At first — прошлое, телефон ед. ч.: was used."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи об изобретении",
          "write",
          "~6 мин",
          "Напиши 6–7 предложений об изобретении, которое ты считаешь важным (телефон, интернет, лампочка, печатный станок, велосипед). Используй план из урока и хотя бы два пассивных предложения.",
          { answer: "Образец: The printing press is one of the most important inventions in history. It was invented by Johannes Gutenberg in the 15th century. At first, only rich people could buy books. Later, printing presses appeared in many countries. It has changed the way people learn and share knowledge. Today, millions of books and newspapers are printed every day. I think it is one of the greatest inventions of all time." },
        ),
        task(
          "speak-1",
          "Расскажи без подглядывания",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая в тетрадь. Используй связки At first, Later, Today, а также It was invented by… и It has changed…",
          { audio: ["It was invented by Johannes Gutenberg in the 15th century.", "At first, only rich people could buy books.", "It has changed the way people learn and share knowledge.", "Today, millions of books are printed every day."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопросы",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три предложения. Ответь: 1) Что за изобретение? 2) Когда его изобрели? 3) Что изменилось?",
          { audio: ["The telephone was invented by Alexander Bell in 1876. At first, it was used only for business, but later it changed the way people talk to each other.", "The light bulb was invented by Thomas Edison. It has changed the way people live and work — now we can read and work at night."], answer: "1. Телефон и лампочка.\n2. Телефон — в 1876 году; лампочка — Томас Эдисон (год в тексте не назван).\n3. Телефон изменил то, как люди общаются; лампочка — то, как люди живут и работают (можно читать и работать ночью)." },
        ),
      ],
    },
    {
      itemId: "b1b-inventions-discoveries-09",
      title: "Пишу заметку «Изобретения, которые изменили мир»",
      summary: "Собираем всё вместе: пишем короткую заметку из 5–6 предложений о двух-трёх изобретениях с пассивным залогом.",
      blocks: [
        p(
          "Заметка «Изобретения, которые изменили мир» — это короткий текст (5–6 предложений), в котором ты называешь 2–3 важных изобретения, говоришь, кем и когда они созданы, и объясняешь, почему они изменили жизнь людей. В заметке уместны пассивные конструкции, Present Perfect и связки.",
        ),
        list(
          [
            "1) Вступление: Throughout history, people have invented many things that changed the world.",
            "2) Изобретение 1: The printing press was invented in the 15th century; it made books cheaper.",
            "3) Изобретение 2: The internet was developed in the 20th century; it has changed the way we communicate.",
            "4) Изобретение 3 (по желанию): The light bulb was invented by Edison; people could work at night.",
            "5) Значение: Without these inventions, our lives would be very different.",
            "6) Вывод: In conclusion, these inventions have made the world better and more connected.",
          ],
          true,
        ),
        table(
          ["Речевой образец", "Пример", "Перевод"],
          [
            { cells: ["One of the most important inventions is…", "One of the most important inventions is the printing press.", "Одно из самых важных изобретений — …"], audio: ["One of the most important inventions is the printing press."] },
            { cells: ["It was invented by… in…", "It was invented by Gutenberg in the 15th century.", "Оно было изобретено … в …"], audio: ["It was invented by Gutenberg in the 15th century."] },
            { cells: ["It made books cheaper / life easier.", "It made books cheaper and helped people learn.", "Оно сделало книги дешевле…"], audio: ["It made books cheaper and helped people learn."] },
            { cells: ["It has changed people's lives because…", "It has changed people's lives because we can talk to anyone.", "Оно изменило жизнь людей, потому что…"], audio: ["It has changed people's lives because we can talk to anyone."] },
            { cells: ["Without it, we couldn't…", "Without it, we couldn't learn from books.", "Без него мы бы не могли…"], audio: ["Without it, we couldn't learn from books."] },
            { cells: ["In conclusion, …", "In conclusion, these inventions have changed the world.", "В заключение, …"], audio: ["In conclusion, these inventions have changed the world."] },
          ],
        ),
        note(
          "Образец заметки: Throughout history, people have invented many things that changed the world. One of the most important inventions is the printing press. It was invented in the 15th century, and it made books cheaper and helped people learn. Another great invention is the internet. It was developed in the 20th century and has changed the way we communicate. Without these inventions, our lives would be very different. Ошибки: be invented by (не from), has changed (не is changed), in the 20th century (не in 20th century).",
        ),
        quiz(
          [
            q("One of the most important inventions in history ___ the printing press.", ["is", "are", "were", "be"], 0, "Подлежащее One (ед. ч.) → is: One of the most important inventions is…"),
            q("Books ___ cheaper after the printing press was invented.", ["become", "became", "was become", "have become"], 1, "after … was invented — прошлое, поэтому became."),
            q("Какое предложение правильно завершает заметку «Изобретения, которые изменили мир»?", ["In conclusion, these inventions have changed people's lives and made the world better.", "I think my phone is very expensive.", "The printing press was invented in the 15th century.", "My favourite subject at school is History."], 0, "Вывод-заключение со связкой In conclusion подводит итог всей заметке."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши заметку",
          "write",
          "~6 мин",
          "Напиши заметку «Изобретения, которые изменили мир» (5–6 предложений). Назови 2–3 изобретения, скажи, кем и когда они созданы (пассив), и объясни, почему они важны (Present Perfect).",
          { answer: "Образец: Throughout history, people have created many inventions that changed the world. One of the most important inventions is the telephone. It was invented by Alexander Bell in 1876 and made communication much easier. Another great invention is the internet. It was developed in the 20th century and has changed the way we learn and work. The light bulb was invented by Thomas Edison and gave people light at night. In conclusion, these inventions have made our lives better and more comfortable." },
        ),
        task(
          "speak-1",
          "Презентация заметки",
          "speak",
          "~2 мин",
          "Представь свою заметку вслух как короткое выступление на уроке. Используй вступление, два-три изобретения и вывод. Постарайся не читать с листа весь текст.",
          { audio: ["Throughout history, people have created many inventions that changed the world.", "The telephone was invented by Alexander Bell in 1876.", "The internet has changed the way we learn and work.", "In conclusion, these inventions have made our lives better."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи заметку по памяти. Через 3 дня прочитай её снова, подчеркни все пассивные конструкции и добавь одно новое изобретение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
