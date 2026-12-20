// Урок уровня A0 к теме «Present Simple и простые вопросы» (slug: "present-simple", 10 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const PRESENT_SIMPLE_LESSON: A0Lesson = {
  slug: "present-simple",
  title: "Урок: Present Simple и простые вопросы",
  subtitle:
    "Полный курс по теме «Present Simple и простые вопросы»: базовые глаголы действия (go, live, like, read, speak, work, study…), утверждения в Present Simple, окончание -s / -es с he, she, it, отрицания don't / doesn't, вопросы Do / Does и краткие ответы, специальные вопросы с what, where, who, вопросительные слова what, who, where, when, why, how, рассказ о привычках и фактах и ответы на вопросы о себе. Теория с таблицами и озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "present-simple-01",
      title: "Базовые глаголы действия",
      summary:
        "Go, come, live, like, love, eat, drink, read, write, speak, watch, work, study и ещё 6 частых глаголов: таблица с переводом, транскрипцией и примерами; разница watch / look / see, speak / say, eat / drink.",
      blocks: [
        {
          type: "paragraph",
          text: "Present Simple (простое настоящее время) — это время для того, что мы делаем обычно, регулярно или всегда: живём, любим, читаем, ходим в школу, работаем. Чтобы строить предложения в этом времени, сначала нужны сами глаголы действия. Выучим 13 основных и ещё несколько частых.",
        },
        {
          type: "table",
          headers: ["Глагол", "Перевод", "Транскрипция", "Пример"],
          rows: [
            { cells: ["go", "идти, ходить, ездить", "/ɡəʊ/", "I go to school. — Я хожу в школу."], audio: ["go", "I go to school."] },
            { cells: ["come", "приходить", "/kʌm/", "Come in! — Войди(те)!"], audio: ["come", "Come in!"] },
            { cells: ["live", "жить", "/lɪv/", "I live in Moscow. — Я живу в Москве."], audio: ["live", "I live in Moscow."] },
            { cells: ["like", "нравиться, любить", "/laɪk/", "We like tea. — Мы любим чай."], audio: ["like", "We like tea."] },
            { cells: ["love", "очень любить, обожать", "/lʌv/", "I love cats! — Я обожаю кошек!"], audio: ["love", "I love cats!"] },
            { cells: ["eat", "есть, кушать", "/iːt/", "They eat apples. — Они едят яблоки."], audio: ["eat", "They eat apples."] },
            { cells: ["drink", "пить", "/drɪŋk/", "I drink water. — Я пью воду."], audio: ["drink", "I drink water."] },
            { cells: ["read", "читать", "/riːd/", "I read books. — Я читаю книги."], audio: ["read", "I read books."] },
            { cells: ["write", "писать", "/raɪt/", "Write your name. — Напиши своё имя."], audio: ["write", "Write your name."] },
            { cells: ["speak", "говорить (на языке)", "/spiːk/", "They speak English. — Они говорят по-английски."], audio: ["speak", "They speak English."] },
            { cells: ["watch", "смотреть (ТВ, фильм)", "/wɒtʃ/", "I watch TV. — Я смотрю телевизор."], audio: ["watch", "I watch TV."] },
            { cells: ["work", "работать", "/wɜːk/", "They work in a bank. — Они работают в банке."], audio: ["work", "They work in a bank."] },
            { cells: ["study", "учиться, изучать", "/ˈstʌdi/", "We study English. — Мы изучаем английский."], audio: ["study", "We study English."] },
            { cells: ["play", "играть", "/pleɪ/", "They play football. — Они играют в футбол."], audio: ["play", "They play football."] },
            { cells: ["sleep", "спать", "/sliːp/", "Cats sleep a lot. — Кошки много спят."], audio: ["sleep", "Cats sleep a lot."] },
            { cells: ["cook", "готовить", "/kʊk/", "I cook dinner. — Я готовлю ужин."], audio: ["cook", "I cook dinner."] },
            { cells: ["help", "помогать", "/help/", "I help my mum. — Я помогаю маме."], audio: ["help", "I help my mum."] },
            { cells: ["listen", "слушать", "/ˈlɪsn/", "Listen! — Слушай(те)!"], audio: ["listen", "Listen!"] },
            { cells: ["get up", "вставать (с постели)", "/ɡet ˈʌp/", "I get up at seven. — Я встаю в семь."], audio: ["get up", "I get up at seven."] },
          ],
        },
        {
          type: "note",
          text: "Watch, look или see? Watch — смотреть что-то, что движется (телевизор, фильм, матч): watch TV, watch a film. Look — посмотреть, взглянуть: Look at me! — «Посмотри на меня!» See — видеть: I see a cat. — «Я вижу кошку.»",
        },
        {
          type: "note",
          text: "Speak, say или talk? Speak — говорить на языке: speak English, speak Russian. Say — сказать что-то конкретное: say «hello», say «thank you». Talk — разговаривать, беседовать: talk to a friend. Для «я говорю по-английски» нужно speak: I speak a little English.",
        },
        {
          type: "note",
          text: "Eat или drink? Eat — есть (твёрдую пищу): eat an apple, eat bread. Drink — пить: drink water, drink tea. Study или learn? Study — учиться, изучать (в школе, вузе, предмет): study English, study at school. Learn — учить, осваивать: learn English, learn new words.",
        },
        {
          type: "note",
          text: "Глаголы лучше запоминать сразу с фразой: go to school (ходить в школу), live in Moscow (жить в Москве), drink tea (пить чай), read books (читать книги), watch TV (смотреть телевизор), speak English (говорить по-английски), get up at seven (вставать в семь).",
        },
        {
          type: "note",
          text: "Произношение: live /lɪv/ — краткое /ɪ/ и звонкий /v/ в конце (не «лиф»); read /riːd/ — долгий /iː/; write /raɪt/ — w не читается; speak /spiːk/ — долгий /iː/; watch /wɒtʃ/; work /wɜːk/ — долгий /ɜː/; study /ˈstʌdi/; listen /ˈlɪsn/ — t не читается; get up /ɡet ˈʌp/ — ударение на up; go /ɡəʊ/.",
        },
        {
          type: "note",
          text: "В Present Simple глаголы почти не меняются: с I, you, we, they — начальная форма (I live, we like, they speak), и только с he, she, it появляется окончание -s (he lives, she likes). Как оно добавляется — в разделе 3.",
        },
        {
          type: "quiz",
          title: "Проверь себя: глаголы действия",
          questions: [
            {
              prompt: "Что значит live?",
              options: ["жить", "любить", "читать", "пить"],
              correct: 0,
            },
            {
              prompt: "Как по-английски «говорить (на языке)»?",
              options: ["speak", "watch", "work", "sleep"],
              correct: 0,
            },
            {
              prompt: "Что значит watch в словосочетании watch TV?",
              options: ["читать", "писать", "слушать", "смотреть"],
              correct: 3,
            },
            {
              prompt: "Какой глагол значит «пить»?",
              options: ["eat", "drink", "sleep", "come"],
              correct: 1,
            },
            {
              prompt: "В каком слове первая буква не читается?",
              options: ["read", "write", "speak", "love"],
              correct: 1,
              explain: "write /raɪt/ — w в начале не читается (так же t не читается в listen).",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори глаголы действия",
          kind: "listen",
          duration: "~4 мин",
          body: "Нажимай 🔊 и повторяй глаголы 2–3 раза: go, come, live, like, love, eat, drink, read, write, speak, watch, work, study, play, sleep, cook, help, listen, get up. Обрати внимание на произношение: live /lɪv/, read /riːd/, write /raɪt/ (w не читается), listen /ˈlɪsn/ (t не читается).",
          audio: ["go", "come", "live", "like", "love", "eat", "drink", "read", "write", "speak", "watch", "work", "study", "play", "sleep", "cook", "help", "listen", "get up"],
          repeat: "Повтори каждый глагол 2 раза.",
        },
        {
          id: "write-1",
          title: "Переведи глаголы на английский",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши глаголы по-английски: 1. жить  2. читать  3. писать  4. говорить (на языке)  5. смотреть (ТВ)  6. работать  7. учиться, изучать  8. есть  9. пить  10. вставать (с постели)",
          answer: "1. live\n2. read\n3. write\n4. speak\n5. watch\n6. work\n7. study\n8. eat\n9. drink\n10. get up",
        },
        {
          id: "check-1",
          title: "Выбери правильный глагол",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери подходящий по смыслу глагол и проверь себя по ответу.\n1. Я живу в Москве. (live / eat / drink)\n2. Я читаю книгу. (read / write / watch)\n3. Мы говорим по-английски. (speak / eat / sleep)\n4. Я смотрю телевизор. (watch / read / help)\n5. Я работаю. (work / drink / sleep)\n6. Они едят яблоки. (eat / drink / read)\n7. Я встаю в семь часов. (get up / come / play)\n8. Она готовит ужин. (cook / listen / sleep)",
          answer: "1. live — I live in Moscow.\n2. read — I read a book.\n3. speak — We speak English.\n4. watch — I watch TV.\n5. work — I work.\n6. eat — They eat apples.\n7. get up — I get up at seven.\n8. cook — She cooks dinner.",
        },
        {
          id: "speak-1",
          title: "Назови глаголы и свои действия",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори 10 глаголов вслух 3 раза: go, live, like, eat, drink, read, write, speak, watch, work. Затем назови 5 действий, которые ты делаешь каждый день: I go to school. I read books. I drink tea. I eat apples. I sleep. Проговори их ещё 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 8 глаголов из таблицы (go, live, like, eat, drink, read, write, speak) и проверь себя. Через 3 дня составь 5 фраз с глаголами: go to school, live in Moscow, drink tea, read books, watch TV. Через 7 дней повтори «коварные» слова: live, read, write, listen, work, study, get up.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-02",
      title: "Утвердительные предложения в Present Simple",
      summary:
        "Подлежащее + глагол + остальное: I live in Moscow. We like tea. They speak English. Глагол не меняется с I, you, we, they; окончание -s появляется только с he, she, it; предлоги live in, go to, speak English.",
      blocks: [
        {
          type: "paragraph",
          text: "Present Simple говорит о том, что происходит вообще, обычно, регулярно или всегда: о привычках, фактах, вкусах. I live in Moscow. — «Я живу в Москве.» We like tea. — «Мы любим чай.» They speak English. — «Они говорят по-английски.» Схема утверждения простая: подлежащее + глагол + остальное.",
        },
        {
          type: "table",
          headers: ["Подлежащее", "Схема", "Пример", "Перевод"],
          rows: [
            { cells: ["I", "I + глагол", "I live in Moscow.", "Я живу в Москве."], audio: ["I live in Moscow."] },
            { cells: ["you", "you + глагол", "You speak English.", "Ты говоришь по-английски."], audio: ["You speak English."] },
            { cells: ["we", "we + глагол", "We like tea.", "Мы любим чай."], audio: ["We like tea."] },
            { cells: ["they", "they + глагол", "They go to school.", "Они ходят в школу."], audio: ["They go to school."] },
            { cells: ["he / she / it", "he / she / it + глагол + -s", "He lives here. She likes coffee.", "Он живёт здесь. Она любит кофе."], audio: ["He lives here.", "She likes coffee."] },
          ],
        },
        {
          type: "note",
          text: "Порядок слов: подлежащее + глагол + остальное: I live in Moscow. We like tea. They speak English. В обычном утверждении do / does не нужны: I live in Moscow. He lives here. (Не «I do live in Moscow».) Вопросы и отрицания строятся с do / does (разделы 4–5).",
        },
        {
          type: "note",
          text: "Глагол не меняется с I, you, we, they: I go, you go, we go, they go; I like, we like, they like; I live, you live, we live, they live. Никаких окончаний: не «I lives» и не «they goes». А с he, she, it появляется -s: he goes, she likes, it works (подробно — в разделе 3).",
        },
        {
          type: "note",
          text: "Полезные сочетания: live in Moscow (in + город или страна), go to school (to + место), like tea / like apples, speak English (без in и без the), drink water, read books, work in a bank. Сравни: I live in Russia. — «Я живу в России.» I go to school. — «Я хожу в школу.»",
        },
        {
          type: "note",
          text: "Present Simple — это не «прямо сейчас». I read books — «Я читаю книги (вообще, обычно)». I watch TV — «Я смотрю телевизор (бывает, часто)». Если действие происходит прямо в эту минуту, в английском используют другое время — Present Continuous (I am reading), о нём позже.",
        },
        {
          type: "note",
          text: "Произношение: live /lɪv/, like /laɪk/, speak /spiːk/, tea /tiː/, English /ˈɪŋɡlɪʃ/, Moscow /ˈmɒskəʊ/, Russia /ˈrʌʃə/, school /skuːl/, bank /bæŋk/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: утверждения",
          questions: [
            {
              prompt: "Как сказать «Я живу в Москве»?",
              options: ["I live in Moscow.", "I lives in Moscow.", "Live I in Moscow.", "I living in Moscow."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Мы любим чай»?",
              options: ["We likes tea.", "We are like tea.", "We like tea.", "Like we tea."],
              correct: 2,
            },
            {
              prompt: "Как сказать «Они говорят по-английски»?",
              options: ["They speaks English.", "They speak English.", "They speaking English.", "Speak they English."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я хожу в школу»?",
              options: ["I go in school.", "I go school.", "I go to school.", "I going to school."],
              correct: 2,
              explain: "go to school — «ходить в школу» (to + место).",
            },
            {
              prompt: "Как сказать «Мы живём в России»?",
              options: ["We lives in Russia.", "We live Russia.", "We are live in Russia.", "We live in Russia."],
              correct: 3,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори утверждения в Present Simple",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Обрати внимание: с I, we, they глагол стоит без окончания, а с he и she — с -s: He lives here. She likes coffee.",
          audio: ["I live in Moscow.", "You speak English.", "We like tea.", "They go to school.", "I read books.", "We study English.", "They work in a bank.", "I drink tea.", "They play football.", "He lives here.", "She likes coffee."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Составь предложения из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова в правильном порядке и запиши предложения:\n1. live / I / in Moscow\n2. like / We / tea\n3. speak / They / English\n4. go / I / to school\n5. read / You / books\n6. work / They / in a bank\n7. study / We / English",
          answer: "1. I live in Moscow.\n2. We like tea.\n3. They speak English.\n4. I go to school.\n5. You read books.\n6. They work in a bank.\n7. We study English.",
        },
        {
          id: "check-1",
          title: "Выбери правильную форму глагола",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильную форму глагола и проверь себя по ответу.\n1. I ___ in Moscow. (live / lives / living)\n2. We ___ tea. (like / likes / liking)\n3. They ___ English. (speak / speaks / speaking)\n4. You ___ to school. (go / goes / going)\n5. They ___ books. (read / reads / reading)\n6. We ___ water. (drink / drinks / drinking)\n7. They ___ in a bank. (work / works / working)\n8. I ___ TV. (watch / watches / watching)",
          answer: "1. live — I live in Moscow.\n2. like — We like tea.\n3. speak — They speak English.\n4. go — You go to school.\n5. read — They read books.\n6. drink — We drink water.\n7. work — They work in a bank.\n8. watch — I watch TV.",
        },
        {
          id: "speak-1",
          title: "Расскажи о себе в Present Simple",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи 5 предложений о себе и своей семье: I live in… I go to school. / I work. I like… I read… I drink tea. Проговори 3 раза, подставляя свои данные. Помни: с I глагол стоит без окончания.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 утверждений о себе в Present Simple (I live…, I like…, I go…, I read…, I drink…) и прочитай вслух. Через 3 дня составь 5 предложений о других людях (We…, They…, You…) и повтори: в утверждении do / does не нужны; с I, you, we, they глагол без -s.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-03",
      title: "Окончание -s / -es с he, she, it",
      summary:
        "He lives here. She likes coffee. He watches TV. Глагол с he, she, it получает -s, -es или -ies: live → lives, watch → watches, go → goes, do → does /dʌz/, study → studies /ˈstʌdiz/, have → has. Чтение -s: /s/, /z/, /ɪz/.",
      blocks: [
        {
          type: "paragraph",
          text: "В Present Simple глагол меняется только с he, she, it (а также с любым подлежащим, которое можно заменить на he, she или it: my mum, my dad, Tom, the cat). К глаголу добавляется окончание -s или -es: He lives here. — «Он живёт здесь.» She likes coffee. — «Она любит кофе.» He watches TV. — «Он смотрит телевизор.»",
        },
        {
          type: "table",
          headers: ["Глагол", "he / she / it", "Правило", "Пример"],
          rows: [
            { cells: ["live", "lives", "+s", "He lives here."], audio: ["lives", "He lives here."] },
            { cells: ["like", "likes", "+s", "She likes coffee."], audio: ["likes", "She likes coffee."] },
            { cells: ["work", "works", "+s", "My mum works in a bank."], audio: ["works", "My mum works in a bank."] },
            { cells: ["speak", "speaks", "+s", "He speaks English."], audio: ["speaks", "He speaks English."] },
            { cells: ["read", "reads", "+s", "She reads books."], audio: ["reads", "She reads books."] },
            { cells: ["watch", "watches", "-es", "He watches TV."], audio: ["watches", "He watches TV."] },
            { cells: ["go", "goes", "-es", "She goes to school."], audio: ["goes", "She goes to school."] },
            { cells: ["do", "does", "-es", "He does his homework."], audio: ["does", "He does his homework."] },
            { cells: ["study", "studies", "-y → -ies", "She studies English."], audio: ["studies", "She studies English."] },
            { cells: ["have", "has", "особая форма", "He has a cat."], audio: ["has", "He has a cat."] },
          ],
        },
        {
          type: "note",
          text: "Три правила добавления окончания. 1) Большинство глаголов просто получают -s: live → lives, like → likes, work → works, speak → speaks, read → reads, eat → eats, drink → drinks, play → plays. 2) Глаголы на -ch, -sh, -s, -x, а также go и do получают -es: watch → watches, go → goes, do → does. 3) Глаголы на согласную + y меняют y на ies: study → studies, fly → flies. И отдельно: have → has.",
        },
        {
          type: "note",
          text: "Do → does читается /dʌz/ — «даз», а не «дуз» и не «доэс»: He does his homework. /ˈdʌz/. Go → goes /ɡəʊz/. Study → studies /ˈstʌdiz/. Watch → watches /ˈwɒtʃɪz/. Have → has /hæz/ (не «haves»).",
        },
        {
          type: "note",
          text: "Чтение -s такое же, как у множественного числа: /s/ после глухих звуков (likes /laɪks/, works /wɜːks/, eats /iːts/), /z/ после звонких и гласных (lives /lɪvz/, reads /riːdz/, goes /ɡəʊz/, plays /pleɪz/), /ɪz/ после шипящих и свистящих (watches /ˈwɒtʃɪz/, teach → teaches /ˈtiːtʃɪz/).",
        },
        {
          type: "note",
          text: "He, she или it — это не только местоимения. Скажи He, she или it вместо подлежащего — и поймёшь, нужен ли -s: my mum → she → My mum works. my dad → he → My dad lives in Moscow. Tom → he → Tom likes tea. the cat → it → The cat sleeps. А если подлежащее I, you, we, they — окончания нет: I work, they live, we like.",
        },
        {
          type: "note",
          text: "Have и have got. He has a cat. = He has got a cat. — «У него есть кошка.» С he, she, it у have появляется форма has: She has a brother. / She has got a brother. Не говори «He have a cat» или «She haves a cat».",
        },
        {
          type: "quiz",
          title: "Проверь себя: -s / -es с he, she, it",
          questions: [
            {
              prompt: "Какая форма правильная: He ___ here.",
              options: ["live", "lives", "living", "is live"],
              correct: 1,
            },
            {
              prompt: "Какая форма правильная: She ___ TV.",
              options: ["watch", "watchs", "watches", "watching"],
              correct: 2,
            },
            {
              prompt: "Как читается слово does?",
              options: ["/dəʊz/", "/dʌz/", "/duːz/", "/dɒz/"],
              correct: 1,
              explain: "do → does /dʌz/ — «даз».",
            },
            {
              prompt: "Как правильно: She ___ English.",
              options: ["study", "studys", "studies", "studyes"],
              correct: 2,
              explain: "study → studies: y после согласной меняется на ies.",
            },
            {
              prompt: "Какая форма правильная: He ___ a cat.",
              options: ["have", "has", "haves", "having"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори пары «начальная форма — he/she/it»",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: live — lives, like — likes, work — works, watch — watches, go — goes, do — does, study — studies, have — has, speak — speaks, read — reads. Слушай окончания: /s/, /z/, /ɪz/.",
          audio: ["live", "lives", "like", "likes", "work", "works", "watch", "watches", "go", "goes", "do", "does", "study", "studies", "have", "has", "speak", "speaks", "read", "reads"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Раскрой скобки: поставь глагол с he / she / it",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши глагол в правильной форме:\n1. He ___ (live) here.\n2. She ___ (like) coffee.\n3. He ___ (watch) TV.\n4. She ___ (go) to school.\n5. My mum ___ (work) in a bank.\n6. He ___ (do) his homework.\n7. She ___ (study) English.\n8. He ___ (have) a dog.\n9. She ___ (speak) English.\n10. My cat ___ (sleep) a lot.",
          answer: "1. lives — He lives here.\n2. likes — She likes coffee.\n3. watches — He watches TV.\n4. goes — She goes to school.\n5. works — My mum works in a bank.\n6. does — He does his homework.\n7. studies — She studies English.\n8. has — He has a dog.\n9. speaks — She speaks English.\n10. sleeps — My cat sleeps a lot.",
        },
        {
          id: "check-1",
          title: "Выбери правильную форму",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильную форму глагола и проверь себя по ответу.\n1. He (live / lives) here.\n2. She (like / likes) tea.\n3. They (go / goes) to school.\n4. I (work / works) in a bank.\n5. My mum (watch / watches) TV.\n6. He (study / studies) English.\n7. We (have / has) a cat.\n8. She (do / does) her homework.\n9. My dad (go / goes) to work.\n10. I (like / likes) coffee.",
          answer: "1. He lives here.\n2. She likes tea.\n3. They go to school.\n4. I work in a bank.\n5. My mum watches TV.\n6. He studies English.\n7. We have a cat.\n8. She does her homework.\n9. My dad goes to work.\n10. I like coffee.",
        },
        {
          id: "speak-1",
          title: "Расскажи о друге или родственнике",
          kind: "speak",
          duration: "~3 мин",
          body: "Расскажи о друге или родственнике 5 предложениями с -s: My friend Tom lives in Moscow. He likes tea. He goes to school. He speaks English. He has a cat. Проговори 3 раза и составь свой рассказ о маме, папе или друге.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши формы he/she/it для 8 глаголов: live, like, work, watch, go, do, study, have — и проверь себя. Через 3 дня составь 5 предложений о маме, папе или друге с -s (My mum works…, He likes…) и повтори правило: -s только с he, she, it; study → studies, go → goes, do → does, have → has.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-04",
      title: "Отрицания: don't / doesn't",
      summary:
        "I don't like coffee. He doesn't live here. They don't speak Russian. Do not → don't (I, you, we, they), does not → doesn't (he, she, it). После doesn't глагол теряет -s: He doesn't live (не «doesn't lives»).",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы сказать «не» в Present Simple, перед глаголом ставят вспомогательный глагол do not или does not и смысловой глагол в начальной форме: I don't like coffee. — «Я не люблю кофе.» He doesn't live here. — «Он здесь не живёт.» They don't speak Russian. — «Они не говорят по-русски.»",
        },
        {
          type: "table",
          headers: ["Кто", "Вспомогательный глагол", "Сокращение", "Пример"],
          rows: [
            { cells: ["I / you / we / they", "do not", "don't /dəʊnt/", "I don't like coffee. They don't speak Russian."], audio: ["I don't like coffee.", "They don't speak Russian."] },
            { cells: ["he / she / it", "does not", "doesn't /ˈdʌznt/", "He doesn't live here. She doesn't eat meat."], audio: ["He doesn't live here.", "She doesn't eat meat."] },
          ],
        },
        {
          type: "note",
          text: "Главное правило: с does / doesn't глагол теряет -s! Сравни: He lives here. → He doesn't live here. She likes coffee. → She doesn't like coffee. He watches TV. → He doesn't watch TV. She studies English. → She doesn't study English. Нельзя «doesn't lives», «doesn't likes», «doesn't watches».",
        },
        {
          type: "note",
          text: "Don't или doesn't? Смотри на подлежащее: I, you, we, they → don't; he, she, it (а также my mum, my dad, Tom, the cat) → doesn't. I don't eat meat. My dad doesn't drink coffee. They don't watch TV. The cat doesn't sleep at night.",
        },
        {
          type: "note",
          text: "Сокращения и полные формы: don't = do not, doesn't = does not. В разговоре и обычном письме чаще сокращения: He doesn't live here. Полные формы (do not, does not) звучат более официально или подчёркнуто: I do not like coffee! Оба варианта правильные.",
        },
        {
          type: "note",
          text: "Have: два способа. С have got отрицание строится без do / does: I haven't got a cat. He hasn't got a cat. (мы уже знаем). С обычным have (= «иметь») — через don't / doesn't: I don't have a cat. He doesn't have a cat. Оба варианта правильные: She doesn't have a cat. = She hasn't got a cat. Не смешивай: нельзя «doesn't has», «don't have got».",
        },
        {
          type: "note",
          text: "Уже знакомые фразы: I don't understand. — «Я не понимаю.» I don't know. — «Я не знаю.» I don't like orange. — «Мне не нравится оранжевый.» Всё это Present Simple с don't.",
        },
        {
          type: "note",
          text: "Произношение: don't /dəʊnt/, doesn't /ˈdʌznt/ (ударение на первый слог), do not /ˈduː nɒt/, does not /ˈdʌz nɒt/. В отрицании голосом выделяют don't / doesn't: I DON'T like coffee.",
        },
        {
          type: "quiz",
          title: "Проверь себя: отрицания",
          questions: [
            {
              prompt: "Как сказать «Я не люблю кофе»?",
              options: ["I not like coffee.", "I don't like coffee.", "I don't likes coffee.", "I doesn't like coffee."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Он здесь не живёт»?",
              options: ["He don't live here.", "He doesn't lives here.", "He doesn't live here.", "He not live here."],
              correct: 2,
            },
            {
              prompt: "Какая форма правильная: She ___ eat meat.",
              options: ["don't", "doesn't", "isn't", "not"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Они не говорят по-русски»?",
              options: ["They don't speak Russian.", "They don't speaks Russian.", "They doesn't speak Russian.", "They not speak Russian."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «У него нет кошки»?",
              options: ["He don't have a cat.", "He doesn't have a cat.", "He doesn't has a cat.", "He don't has a cat."],
              correct: 1,
              explain: "He doesn't have a cat. = He hasn't got a cat. После doesn't глагол в начальной форме: have, а не has.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори отрицания в Present Simple",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Обрати внимание: после doesn't глагол стоит без -s: He doesn't live here. She doesn't eat meat.",
          audio: ["I don't like coffee.", "He doesn't live here.", "They don't speak Russian.", "She doesn't eat meat.", "We don't watch TV.", "It doesn't work.", "My mum doesn't drink coffee.", "I don't know."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Сделай предложения отрицательными",
          kind: "write",
          duration: "~4 мин",
          body: "Перепиши предложения в отрицательной форме:\n1. I like coffee.\n2. He lives here.\n3. They speak Russian.\n4. She eats meat.\n5. We watch TV.\n6. My dad works in a bank.\n7. She has a cat.",
          answer: "1. I don't like coffee.\n2. He doesn't live here.\n3. They don't speak Russian.\n4. She doesn't eat meat.\n5. We don't watch TV.\n6. My dad doesn't work in a bank.\n7. She doesn't have a cat. / She hasn't got a cat.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Я не люблю кофе. (I don't like coffee. / I not like coffee. / I doesn't like coffee.)\n2. Он здесь не живёт. (He doesn't live here. / He doesn't lives here. / He don't live here.)\n3. Они не говорят по-русски. (They don't speak Russian. / They doesn't speak Russian. / They don't speaks Russian.)\n4. Она не ест мясо. (She doesn't eat meat. / She doesn't eats meat. / She don't eat meat.)\n5. Я не знаю. (I don't know. / I doesn't know. / I not know.)\n6. Он не смотрит телевизор. (He doesn't watch TV. / He doesn't watches TV. / He don't watch TV.)",
          answer: "1. I don't like coffee.\n2. He doesn't live here.\n3. They don't speak Russian.\n4. She doesn't eat meat.\n5. I don't know.\n6. He doesn't watch TV.",
        },
        {
          id: "speak-1",
          title: "Скажи, что ты и другие не делаете",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: I don't like coffee. I don't eat meat. I don't drink tea in the evening. My friend doesn't watch TV in the morning. My mum doesn't drink coffee. Затем скажи 3 правдивых отрицания о себе: I don't…",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 отрицательных предложений: 3 о себе с don't и 2 о других с doesn't (не забудь: после doesn't глагол без -s!). Через 3 дня сделай устно отрицательными: I like coffee. He lives here. She watches TV. They speak Russian. My dad works in a bank. и повтори: don't — I, you, we, they; doesn't — he, she, it.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-05",
      title: "Вопросы с Do / Does",
      summary:
        "Do you like tea? Does she speak English? Do / Does ставится перед подлежащим, смысловой глагол — в начальной форме. С he, she, it — does, и глагол без -s: Does he like coffee? (не «Does he likes»).",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы задать общий вопрос в Present Simple, перед подлежащим ставят вспомогательный глагол Do или Does, а смысловой глагол — в начальной форме: Do you like tea? — «Ты любишь чай?» Does she speak English? — «Она говорит по-английски?» Do they live in Moscow? — «Они живут в Москве?»",
        },
        {
          type: "table",
          headers: ["Утверждение", "Вопрос", "Кто"],
          rows: [
            { cells: ["You like tea.", "Do you like tea?", "I / you / we / they → Do"], audio: ["Do you like tea?"] },
            { cells: ["They speak English.", "Do they speak English?", "I / you / we / they → Do"], audio: ["Do they speak English?"] },
            { cells: ["You live in Moscow.", "Do you live in Moscow?", "I / you / we / they → Do"], audio: ["Do you live in Moscow?"] },
            { cells: ["He likes coffee.", "Does he like coffee?", "he / she / it → Does"], audio: ["Does he like coffee?"] },
            { cells: ["She speaks English.", "Does she speak English?", "he / she / it → Does"], audio: ["Does she speak English?"] },
            { cells: ["He watches TV.", "Does he watch TV?", "he / she / it → Does"], audio: ["Does he watch TV?"] },
            { cells: ["My mum works here.", "Does your mum work here?", "your mum = she → Does"], audio: ["Does your mum work here?"] },
          ],
        },
        {
          type: "note",
          text: "Do или does? С I, you, we, they — Do: Do you like tea? Do they live here? Do we study English? С he, she, it (и с любым подлежащим, которое заменяется на he / she / it: my mum, Tom, the cat) — Does: Does he like coffee? Does she speak English? Does your mum work?",
        },
        {
          type: "note",
          text: "После does глагол теряет -s! Сравни: He likes coffee. → Does he like coffee? She watches TV. → Does she watch TV? He studies English. → Does he study English? Нельзя «Does he likes coffee?» или «Does she watches TV?».",
        },
        {
          type: "note",
          text: "Do и Does не переводятся отдельным словом — они только помогают построить вопрос. Сравни: Do you like tea? — «Ты любишь чай?» (в русском вопросе никакого «do» нет). В обычном утверждении do / does не нужны: You like tea. (не «You do like tea»).",
        },
        {
          type: "note",
          text: "Have: Do you have a cat? = Have you got a cat? (оба варианта правильные). Does he have a cat? = Has he got a cat? Нельзя «Does he has a cat?» или «Do you have got a cat?».",
        },
        {
          type: "note",
          text: "Краткие ответы на вопросы с do / does — в следующем разделе: Do you like tea? — Yes, I do. / No, I don't. Does she speak English? — Yes, she does. / No, she doesn't. Произношение: Do you /də jə/ (в беглой речи), Does he /ˈdʌz i/, Does she /ˈdʌz ʃi/; вопрос произносят с интонацией вверх.",
        },
        {
          type: "quiz",
          title: "Проверь себя: вопросы Do / Does",
          questions: [
            {
              prompt: "Как спросить «Ты любишь чай?»",
              options: ["You like tea?", "Do you like tea?", "Does you like tea?", "Do you likes tea?"],
              correct: 1,
            },
            {
              prompt: "Как спросить «Она говорит по-английски?»",
              options: ["Does she speak English?", "Does she speaks English?", "Do she speak English?", "She speaks English?"],
              correct: 0,
            },
            {
              prompt: "Как спросить «Он любит кофе?»",
              options: ["Does he likes coffee?", "Does he like coffee?", "Do he like coffee?", "Is he like coffee?"],
              correct: 1,
            },
            {
              prompt: "Вставь слово: ___ they live in Moscow?",
              options: ["Do", "Does", "Is", "Are"],
              correct: 0,
            },
            {
              prompt: "Вставь слово: ___ your mum work?",
              options: ["Do", "Does", "Is", "Has"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы с Do / Does",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй вопросы 3 раза. Следи за интонацией (голос вверх) и за глаголом после does: Does she speak English? (без -s), Does he watch TV? (без -es).",
          audio: ["Do you like tea?", "Does she speak English?", "Do they live in Moscow?", "Does he watch TV?", "Does your mum work?", "Do you speak Russian?", "Does he study English?", "Do you have a cat?"],
          repeat: "Повтори каждый вопрос 3 раза.",
        },
        {
          id: "write-1",
          title: "Преврати утверждения в вопросы",
          kind: "write",
          duration: "~4 мин",
          body: "Перепиши предложения в вопросительной форме:\n1. You like tea.\n2. She speaks English.\n3. They live in Moscow.\n4. He watches TV.\n5. Your mum works in a bank.\n6. You speak Russian.\n7. He studies English.",
          answer: "1. Do you like tea?\n2. Does she speak English?\n3. Do they live in Moscow?\n4. Does he watch TV?\n5. Does your mum work in a bank?\n6. Do you speak Russian?\n7. Does he study English?",
        },
        {
          id: "check-1",
          title: "Вставь do или does",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски: do или does.\n1. ___ you like tea?\n2. ___ she speak English?\n3. ___ they live in Moscow?\n4. ___ he watch TV?\n5. ___ your mum work?\n6. ___ you have a cat?\n7. ___ it work?",
          answer: "1. Do you like tea?\n2. Does she speak English?\n3. Do they live in Moscow?\n4. Does he watch TV?\n5. Does your mum work?\n6. Do you have a cat?\n7. Does it work?",
        },
        {
          id: "check-2",
          title: "Найди ошибку и исправь",
          kind: "check",
          duration: "~4 мин",
          body: "В каждом вопросе есть ошибка. Исправь её и проверь себя по ответу.\n1. Does he likes coffee?\n2. Do she speak English?\n3. Does they live here?\n4. Do you likes tea?\n5. Does she watches TV?\n6. Do your mum work?",
          answer: "1. Does he like coffee?\n2. Does she speak English?\n3. Do they live here?\n4. Do you like tea?\n5. Does she watch TV?\n6. Does your mum work?",
        },
        {
          id: "speak-1",
          title: "Задай вопросы с Do / Does",
          kind: "speak",
          duration: "~3 мин",
          body: "Задай вслух 5 вопросов другу или воображаемому собеседнику: Do you like tea? Do you speak English? Do you live in Moscow? Do you watch TV? Do you study English? Затем 3 вопроса о третьем лице: Does your mum work? Does your friend like coffee? Does your dad watch TV? Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день преврати в вопросы 5 предложений: You like tea. She speaks English. They live in Moscow. He watches TV. Your mum works. Через 3 дня задай 6 вопросов: 3 с Do (о себе и других: Do you…? Do they…?) и 3 с Does (Does he…? Does she…? Does your mum…?) и повтори: после does глагол без -s.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-06",
      title: "Краткие ответы: Yes, I do. / No, she doesn't.",
      summary:
        "Do you like tea? — Yes, I do. / No, I don't. Does he live here? — Yes, he does. / No, he doesn't. В ответе повторяем do / does, а не смысловой глагол; местоимение меняется: your mum → she.",
      blocks: [
        {
          type: "paragraph",
          text: "На вопросы с do / does отвечают кратко: Yes или No + местоимение + do / does. Do you like tea? — Yes, I do. / No, I don't. Does he live here? — Yes, he does. / No, he doesn't. Обрати внимание: в кратком ответе мы повторяем вспомогательный глагол do / does, а не смысловой like / live.",
        },
        {
          type: "table",
          headers: ["Вопрос", "Да", "Нет"],
          rows: [
            { cells: ["Do you like tea?", "Yes, I do.", "No, I don't."], audio: ["Do you like tea?", "Yes, I do.", "No, I don't."] },
            { cells: ["Do they live here?", "Yes, they do.", "No, they don't."], audio: ["Do they live here?", "Yes, they do.", "No, they don't."] },
            { cells: ["Does he speak English?", "Yes, he does.", "No, he doesn't."], audio: ["Does he speak English?", "Yes, he does.", "No, he doesn't."] },
            { cells: ["Does she like coffee?", "Yes, she does.", "No, she doesn't."], audio: ["Does she like coffee?", "Yes, she does.", "No, she doesn't."] },
            { cells: ["Does it work?", "Yes, it does.", "No, it doesn't."], audio: ["Does it work?", "Yes, it does.", "No, it doesn't."] },
            { cells: ["Do we study English?", "Yes, we do.", "No, we don't."], audio: ["Do we study English?", "Yes, we do.", "No, we don't."] },
          ],
        },
        {
          type: "note",
          text: "Вспомогательный глагол повторяем: Do…? → do / don't. Does…? → does / doesn't. Нельзя ответить «Yes, I like» или «Yes, she speaks» — только Yes, I do. / Yes, she does.",
        },
        {
          type: "note",
          text: "В утвердительном кратком ответе глагол не сокращают: Yes, I do. (не «Yes, I'm»), Yes, she does. (не «Yes, she's»). В отрицательном ответе сокращение обычно: No, I don't. / No, she doesn't. Полные формы No, I do not. / No, she does not. тоже правильны, но звучат более официально.",
        },
        {
          type: "note",
          text: "Местоимение в ответе меняется. Does your mum work? — Yes, she does. (your mum = she). Do Tom and Anna like tea? — Yes, they do. А если вопрос задан о тебе с Do I…? (например, Do I know him?), отвечают you: Yes, you do. / No, you don't. На Do you…? отвечают I: Yes, I do. / No, I don't.",
        },
        {
          type: "note",
          text: "Не путай краткие ответы be и do: Are you a student? — Yes, I am. Do you like tea? — Yes, I do. Is she a doctor? — Yes, she is. Does she work? — Yes, she does. Если вопрос начинается с do / does — отвечаем do / does; если с am / is / are — отвечаем am / is / are.",
        },
        {
          type: "note",
          text: "Произношение и ударение: Yes, I do /jes aɪ ˈduː/ — громче do; No, I don't /nəʊ aɪ ˈdəʊnt/ — громче don't; Yes, she does /jes ʃiː ˈdʌz/; No, he doesn't /nəʊ hiː ˈdʌznt/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: краткие ответы",
          questions: [
            {
              prompt: "Как правильно ответить «Да» на Do you like tea?",
              options: ["Yes, I'm.", "Yes, I do.", "Yes, I like.", "Yes, I am."],
              correct: 1,
            },
            {
              prompt: "Как правильно ответить «Нет» на Does he live here?",
              options: ["No, he isn't.", "No, he don't.", "No, he doesn't.", "No, he not."],
              correct: 2,
            },
            {
              prompt: "Как правильно ответить «Да» на Does it work?",
              options: ["Yes, it's.", "Yes, it does.", "Yes, it is.", "Yes, it do."],
              correct: 1,
            },
            {
              prompt: "— Does your mum work? — Да. Выбери ответ.",
              options: ["Yes, he does.", "Yes, she does.", "Yes, she is.", "Yes, it does."],
              correct: 1,
            },
            {
              prompt: "Как правильно ответить «Нет» на Do they watch TV?",
              options: ["No, they isn't.", "No, they don't.", "No, they doesn't.", "No, they not."],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы с краткими ответами",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 2 раза. Следи за ударением: Yes, I do. / No, I don't. / Yes, she does. / No, he doesn't.",
          audio: ["Do you like tea?", "Yes, I do.", "No, I don't.", "Does he live here?", "Yes, he does.", "No, he doesn't.", "Does she speak English?", "Yes, she does.", "No, she doesn't.", "Do they watch TV?", "Yes, they do.", "No, they don't.", "Does it work?", "Yes, it does.", "No, it doesn't."],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши краткий ответ",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши краткий ответ на каждый вопрос:\n1. Do you like tea? (да)\n2. Does he live here? (нет)\n3. Does she speak English? (да)\n4. Do they watch TV? (нет)\n5. Does it work? (да)\n6. Do Tom and Anna like coffee? (да)\n7. Does your mum work? (нет)\n8. Do your friends speak English? (да)",
          answer: "1. Yes, I do.\n2. No, he doesn't.\n3. Yes, she does.\n4. No, they don't.\n5. Yes, it does.\n6. Yes, they do.\n7. No, she doesn't.\n8. Yes, they do.",
        },
        {
          id: "check-1",
          title: "Выбери правильный краткий ответ",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Do you like coffee? (a) Yes, I'm. (b) Yes, I do. (c) Yes, I like.)\n2. Does she speak English? (a) Yes, she's. (b) Yes, she does. (c) Yes, she is.)\n3. Do they live here? (a) No, they don't. (b) No, they aren't. (c) No, they not.)\n4. Does he watch TV? (a) No, he doesn't. (b) No, he isn't. (c) No, he not.)\n5. Does your mum work? (a) Yes, he does. (b) Yes, she does. (c) Yes, she is.)\n6. Does it work? (a) No, it isn't. (b) No, it doesn't. (c) No, it don't.)",
          answer: "1. b — Yes, I do.\n2. b — Yes, she does.\n3. a — No, they don't.\n4. a — No, he doesn't.\n5. b — Yes, she does.\n6. b — No, it doesn't.",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалоги вслух по 3 раза:\n1. — Do you like tea? — Yes, I do.\n2. — Does she speak English? — No, she doesn't.\n3. — Does your dad watch TV? — Yes, he does.\n4. — Do they live in Moscow? — Yes, they do.\n5. — Does it work? — No, it doesn't.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день ответь вслух на 6 вопросов: Do you like tea? Does he live here? Does she speak English? Do they watch TV? Does it work? Does your mum work? Через 3 дня задай 5 вопросов с do / does другу или воображаемому собеседнику и дай краткие ответы; повтори: Do…? — Yes, I do. / No, I don't. Does…? — Yes, she does. / No, she doesn't.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-07",
      title: "Специальные вопросы: what, where, who",
      summary:
        "What do you like? Where does he live? What does she do? Who is this? — вопросительное слово + do/does (или be) + подлежащее + глагол. С be — без do/does: Where are you from? Who is he?",
      blocks: [
        {
          type: "paragraph",
          text: "Специальный вопрос начинается с вопросительного слова: what (что), where (где, куда), who (кто). Дальше порядок такой же, как в общем вопросе: What do you like? — «Что тебе нравится?» Where does he live? — «Где он живёт?» Who is this? — «Кто это?»",
        },
        {
          type: "table",
          headers: ["Вопрос", "Перевод", "Схема"],
          rows: [
            { cells: ["What do you like?", "Что тебе нравится?", "what + do + you + глагол"], audio: ["What do you like?"] },
            { cells: ["Where do you live?", "Где ты живёшь?", "where + do + you + глагол"], audio: ["Where do you live?"] },
            { cells: ["Where does he live?", "Где он живёт?", "where + does + he + глагол"], audio: ["Where does he live?"] },
            { cells: ["What does she do?", "Чем она занимается? / Кем работает?", "what + does + she + do"], audio: ["What does she do?"] },
            { cells: ["Where does your mum work?", "Где работает твоя мама?", "where + does + your mum + глагол"], audio: ["Where does your mum work?"] },
            { cells: ["Who is this?", "Кто это?", "who + is + this"], audio: ["Who is this?"] },
            { cells: ["Who is he?", "Кто он?", "who + is + he"], audio: ["Who is he?"] },
            { cells: ["Where are you from?", "Откуда ты?", "where + are + you + from"], audio: ["Where are you from?"] },
          ],
        },
        {
          type: "note",
          text: "Схема с обычным глаголом: вопросительное слово + do / does + подлежащее + глагол + остальное. What do you like? Where do they live? Where does she work? What does he eat? Не говори «Where he lives?» или «Where does he lives?» — нужен does и глагол без -s.",
        },
        {
          type: "note",
          text: "С be — без do / does: Where are you from? — «Откуда ты?» What's your name? (= What is your name?) — «Как тебя зовут?» Who is this? — «Кто это?» Who is he? — «Кто он?» What colour is it? — «Какого это цвета?» Здесь be (is / are) сам выходит перед подлежащим.",
        },
        {
          type: "note",
          text: "Who или what? Who — о человеке: Who is this? — It's my friend Tom. / Who is he? — He is my brother. / He is a doctor. What — о вещи, действии, информации: What is this? — It's a book. What do you like? — I like tea. What does she do? — She is a teacher.",
        },
        {
          type: "note",
          text: "What do you do? — «Чем ты занимаешься? / Кем работаешь?» (о профессии, занятии): What do you do? — I'm a student. Не путай с What do you like? — «Что тебе нравится?» и с What are you doing? — «Что ты делаешь (сейчас)?» (это другое время, Present Continuous).",
        },
        {
          type: "note",
          text: "Произношение: what /wɒt/ — w губы трубочкой; where /weə/; who /huː/ — w не читается; does /dʌz/; do you /də jə/ (в беглой речи). В специальных вопросах голос к концу идёт вниз — в отличие от общих вопросов с do / does, где голос идёт вверх.",
        },
        {
          type: "quiz",
          title: "Проверь себя: what, where, who",
          questions: [
            {
              prompt: "Как спросить «Что тебе нравится?»",
              options: ["What you like?", "What do you like?", "What does you like?", "What are you like?"],
              correct: 1,
            },
            {
              prompt: "Как спросить «Где он живёт?»",
              options: ["Where he lives?", "Where does he live?", "Where does he lives?", "Where do he live?"],
              correct: 1,
            },
            {
              prompt: "Как спросить «Кто это?»",
              options: ["Who is this?", "Who this is?", "Who does this?", "What is this?"],
              correct: 0,
            },
            {
              prompt: "Вставь слово: What ___ she do?",
              options: ["do", "does", "is", "are"],
              correct: 1,
            },
            {
              prompt: "Какое предложение правильное?",
              options: ["Where you from?", "Where do you from?", "Where are you from?", "Where is you from?"],
              correct: 2,
              explain: "С be: Where are you from? (do / does не нужны).",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори специальные вопросы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй вопросы 3 раза. Обрати внимание: с обычным глаголом — do / does, с be — is / are: Where does he live? Who is this?",
          audio: ["What do you like?", "Where do you live?", "Where does he live?", "What does she do?", "Where does your mum work?", "Who is this?", "Who is he?", "What do they eat?"],
          repeat: "Повтори каждый вопрос 3 раза.",
        },
        {
          id: "write-1",
          title: "Составь вопросы из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова в правильном порядке и запиши вопросы:\n1. do / What / you / like\n2. does / Where / he / live\n3. she / What / do / does\n4. work / Where / your mum / does\n5. this / Who / is\n6. from / Where / you / are\n7. like / they / What / do\n8. your / What's / name",
          answer: "1. What do you like?\n2. Where does he live?\n3. What does she do?\n4. Where does your mum work?\n5. Who is this?\n6. Where are you from?\n7. What do they like?\n8. What's your name?",
        },
        {
          id: "check-1",
          title: "Вставь do, does, is или are",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски словом do, does, is или are:\n1. What ___ you like?\n2. Where ___ he live?\n3. Who ___ this?\n4. Where ___ you from?\n5. What ___ she do?\n6. Where ___ they live?\n7. Who ___ he?\n8. What ___ your name?",
          answer: "1. What do you like?\n2. Where does he live?\n3. Who is this?\n4. Where are you from?\n5. What does she do?\n6. Where do they live?\n7. Who is he?\n8. What is your name? / What's your name?",
        },
        {
          id: "speak-1",
          title: "Задай специальные вопросы",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вопросы вслух 3 раза: What do you like? Where do you live? Where does he live? What does she do? Who is this? Who is he? Затем ответь на них о себе и знакомых: I like… I live in… He lives in… She is a… This is… He is…",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 специальных вопросов: 3 с do / does (What do you…? Where does he…? What does she…?) и 2 с be (Who is this? Where are you from?) и проверь себя. Через 3 дня задай по одному вопросу с what, where и who другу или о третьем лице и повтори схему: слово + do/does + подлежащее + глагол; с be — слово + is/are + подлежащее.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-08",
      title: "Привычки и факты",
      summary:
        "I go to school every day. I read books. She works in a bank. Наречия частоты always, usually, often, sometimes, never — перед глаголом; never без don't; выражения every day, in the morning, on Sundays, after school.",
      blocks: [
        {
          type: "paragraph",
          text: "Present Simple — это время привычек (что мы делаем регулярно) и фактов (что есть на самом деле). I go to school every day. — «Я хожу в школу каждый день.» I read books. — «Я читаю книги.» She works in a bank. — «Она работает в банке.» Cats sleep a lot. — «Кошки много спят.»",
        },
        {
          type: "table",
          headers: ["Слово / фраза", "Перевод", "Пример"],
          rows: [
            { cells: ["always", "всегда", "I always drink tea in the morning."], audio: ["always", "I always drink tea in the morning."] },
            { cells: ["usually", "обычно", "She usually gets up at seven."], audio: ["usually", "She usually gets up at seven."] },
            { cells: ["often", "часто", "We often watch TV in the evening."], audio: ["often", "We often watch TV in the evening."] },
            { cells: ["sometimes", "иногда", "He sometimes plays football."], audio: ["sometimes", "He sometimes plays football."] },
            { cells: ["never", "никогда", "I never drink coffee."], audio: ["never", "I never drink coffee."] },
            { cells: ["every day", "каждый день", "I go to school every day."], audio: ["every day", "I go to school every day."] },
            { cells: ["every morning", "каждое утро", "I read every morning."], audio: ["every morning", "I read every morning."] },
            { cells: ["after school", "после школы", "We play football after school."], audio: ["after school", "We play football after school."] },
            { cells: ["on Sundays", "по воскресеньям", "They go to the park on Sundays."], audio: ["on Sundays", "They go to the park on Sundays."] },
          ],
        },
        {
          type: "note",
          text: "Где стоят always, usually, often, sometimes, never? Перед смысловым глаголом: I always drink tea in the morning. She usually gets up at seven. He never eats meat. We often watch TV. Нельзя «I drink always tea» или «She gets up usually at seven». (С глаголом be эти слова стоят после be: It's always cold in winter. — «Зимой всегда холодно.»)",
        },
        {
          type: "note",
          text: "Never — «никогда» — уже содержит отрицание. Поэтому с never не нужен don't / doesn't: I never drink coffee. — «Я никогда не пью кофе.» (нельзя «I don't never drink coffee»). He never watches TV. She never eats meat.",
        },
        {
          type: "note",
          text: "Выражения времени обычно стоят в конце предложения: I go to school every day. I read in the evening. We play football after school. They go to the park on Sundays. С днями недели — on (on Sundays — «по воскресеньям»), с частями суток — in the (in the morning, in the evening), со временем — at (at seven o'clock).",
        },
        {
          type: "note",
          text: "«Каждый день» — every day (два слова). «Иногда» — sometimes (одно слово). Сравни: every day — «каждый день», everyday (одно слово) — «повседневный» (everyday words); на старте запомни: I go to school every day.",
        },
        {
          type: "note",
          text: "Произношение: always /ˈɔːlweɪz/, usually /ˈjuːʒuəli/ — /ʒ/ как в слове «жюри», often /ˈɒfn/ — t не читается, sometimes /ˈsʌmtaɪmz/, never /ˈnevə/, every /ˈevri/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: привычки и факты",
          questions: [
            {
              prompt: "Где обычно стоит always в предложении?",
              options: ["После глагола", "Перед глаголом", "В конце предложения", "В начале вопроса"],
              correct: 1,
              explain: "I always drink tea. — always стоит перед смысловым глаголом.",
            },
            {
              prompt: "Что значит usually?",
              options: ["всегда", "обычно", "иногда", "никогда"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я никогда не пью кофе»?",
              options: ["I don't never drink coffee.", "I never drink coffee.", "I never drinks coffee.", "Never I drink coffee."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я хожу в школу каждый день»?",
              options: ["I go to school every day.", "I go to school every days.", "I goes to school every day.", "I going to school every day."],
              correct: 0,
            },
            {
              prompt: "Что значит sometimes?",
              options: ["часто", "всегда", "иногда", "никогда"],
              correct: 2,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о привычках",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Следи за местом наречий: always, usually, often, sometimes, never стоят перед глаголом.",
          audio: ["I go to school every day.", "I read books.", "She works in a bank.", "Cats sleep a lot.", "I always drink tea in the morning.", "She usually gets up at seven.", "We often watch TV in the evening.", "He sometimes plays football.", "I never drink coffee."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Поставь слова в правильном порядке",
          kind: "write",
          duration: "~4 мин",
          body: "Составь предложения из слов и запиши их:\n1. I / every day / go / to school\n2. always / I / drink / tea / in the morning\n3. usually / She / gets up / at seven\n4. never / I / drink / coffee\n5. often / We / watch / TV\n6. plays / He / sometimes / football\n7. every morning / I / read",
          answer: "1. I go to school every day.\n2. I always drink tea in the morning.\n3. She usually gets up at seven.\n4. I never drink coffee.\n5. We often watch TV.\n6. He sometimes plays football.\n7. I read every morning.",
        },
        {
          id: "check-1",
          title: "Выбери правильное предложение",
          kind: "check",
          duration: "~3 мин",
          body: "В каждом пункте выбери правильное предложение и проверь себя по ответу.\n1. (a) I drink always tea.  (b) I always drink tea.)\n2. (a) She usually gets up at seven.  (b) She gets up usually at seven.)\n3. (a) I don't never drink coffee.  (b) I never drink coffee.)\n4. (a) We often watch TV in the evening.  (b) We watch often TV in the evening.)\n5. (a) He sometimes play football.  (b) He sometimes plays football.)\n6. (a) I go to school every day.  (b) I go to school every days.)",
          answer: "1. b — I always drink tea.\n2. a — She usually gets up at seven.\n3. b — I never drink coffee.\n4. a — We often watch TV in the evening.\n5. b — He sometimes plays football.\n6. a — I go to school every day.",
        },
        {
          id: "speak-1",
          title: "Расскажи о своих привычках",
          kind: "speak",
          duration: "~3 мин",
          body: "Расскажи о своих привычках 5–6 предложениями: I usually get up at… I always… in the morning. I often… I sometimes… I never… I go to school every day. Проговори 3 раза, подставляя правду о себе.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 предложений о своих привычках с always, usually, often, sometimes, never и проверь порядок слов (наречие перед глаголом). Через 3 дня расскажи о привычках друга или мамы (с -s: My mum usually…, She never…) и повтори: never — без don't / doesn't; every day — два слова.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-09",
      title: "Вопросительные слова: what, who, where, when, why, how",
      summary:
        "What, who, where, when, why, how и сочетания how old, how many, what colour, what time: перевод, примеры вопросов с be и с do/does и произношение.",
      blocks: [
        {
          type: "paragraph",
          text: "Вопросительные слова открывают вопрос. Главные из них: what — что, какой; who — кто; where — где, куда; when — когда; why — почему, зачем; how — как. Вместе с ними часто используют сочетания: how old (сколько лет), how many (сколько), what colour (какого цвета), what time (который час, во сколько).",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Пример", "Перевод вопроса"],
          rows: [
            { cells: ["what", "что, какой", "What is it? / What do you like?", "Что это? / Что тебе нравится?"], audio: ["What is it?", "What do you like?"] },
            { cells: ["who", "кто", "Who is this? / Who is he?", "Кто это? / Кто он?"], audio: ["Who is this?", "Who is he?"] },
            { cells: ["where", "где, куда", "Where are you from? / Where do you live?", "Откуда ты? / Где ты живёшь?"], audio: ["Where are you from?", "Where do you live?"] },
            { cells: ["when", "когда", "When do you get up?", "Когда ты встаёшь?"], audio: ["When do you get up?"] },
            { cells: ["why", "почему, зачем", "Why do you like English?", "Почему тебе нравится английский?"], audio: ["Why do you like English?"] },
            { cells: ["how", "как", "How are you? / How do you spell it?", "Как дела? / Как это пишется по буквам?"], audio: ["How are you?", "How do you spell it?"] },
            { cells: ["how old", "сколько лет", "How old are you?", "Сколько тебе лет?"], audio: ["How old are you?"] },
            { cells: ["how many", "сколько (о считаемом)", "How many books?", "Сколько книг?"], audio: ["How many books?"] },
            { cells: ["what colour", "какого цвета", "What colour is it?", "Какого это цвета?"], audio: ["What colour is it?"] },
            { cells: ["what time", "который час; во сколько", "What time is it? / What time do you get up?", "Который час? / Во сколько ты встаёшь?"], audio: ["What time is it?", "What time do you get up?"] },
          ],
        },
        {
          type: "note",
          text: "С be или с do / does? С be (am / is / are) do / does не нужны: What is it? Where are you from? How old are you? What colour is it? Who is he? С обычным глаголом нужен do / does: What do you like? Where does he live? When do you get up? Why do you like tea? How do you spell it?",
        },
        {
          type: "note",
          text: "Порядок слов: вопросительное слово + (do / does или be) + подлежащее + глагол: Where do you live? What does she do? When do they watch TV? How old is he? Не говори «When you get up?» или «Where he lives?».",
        },
        {
          type: "note",
          text: "When или why? When — «когда» (о времени): When do you get up? — I get up at seven. Why — «почему»: Why do you like coffee? — Because it's good. Because /bɪˈkɔːz/ — «потому что» — частый ответ на why. How — «как»: How are you? — I'm fine. How do you spell it? — B-O-O-K.",
        },
        {
          type: "note",
          text: "Who или what? Who — о человеке: Who is this? — It's my friend Tom. Who is he? — He is my brother. What — о вещи или информации: What is this? — It's a book. What do you like? — I like tea. What time is it? — It's five o'clock.",
        },
        {
          type: "note",
          text: "Произношение: what /wɒt/ (w — губы трубочкой), who /huː/ (w не читается), where /weə/, when /wen/, why /waɪ/, how /haʊ/, because /bɪˈkɔːz/, many /ˈmeni/, colour /ˈkʌlə/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: вопросительные слова",
          questions: [
            {
              prompt: "Какое слово значит «почему»?",
              options: ["when", "where", "why", "who"],
              correct: 2,
            },
            {
              prompt: "Как спросить «Когда ты встаёшь?»",
              options: ["When you get up?", "When does you get up?", "When do you get up?", "When are you get up?"],
              correct: 2,
            },
            {
              prompt: "Вставь слово: ___ is this? — It's my friend Tom.",
              options: ["What", "Who", "Where", "How"],
              correct: 1,
            },
            {
              prompt: "Вставь слово: How ___ are you? (о возрасте)",
              options: ["many", "old", "colour", "time"],
              correct: 1,
            },
            {
              prompt: "Вставь слово: ___ are you from? — I'm from Russia.",
              options: ["What", "Who", "Where", "When"],
              correct: 2,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы с вопросительными словами",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй вопросы 3 раза. Обрати внимание: с be — без do / does (What is it? How old are you?), с обычным глаголом — с do / does (When do you get up? Why do you like English?).",
          audio: ["What is it?", "Who is this?", "Where are you from?", "When do you get up?", "Why do you like English?", "How are you?", "How old are you?", "How many books?", "What colour is it?", "What time is it?"],
          repeat: "Повтори каждый вопрос 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь подходящее вопросительное слово",
          kind: "write",
          duration: "~4 мин",
          body: "Вставь what, who, where, when, why или how:\n1. ___ is your name?\n2. ___ is this? — It's my friend Tom.\n3. ___ are you from?\n4. ___ do you get up? — At seven o'clock.\n5. ___ do you like tea? — Because it's good.\n6. ___ old are you?\n7. ___ many apples? — Five.\n8. ___ colour is it? — It's red.\n9. ___ does he live? — In Moscow.\n10. ___ time is it? — It's five o'clock.",
          answer: "1. What is your name?\n2. Who is this? — It's my friend Tom.\n3. Where are you from?\n4. When do you get up? — At seven o'clock.\n5. Why do you like tea? — Because it's good.\n6. How old are you?\n7. How many apples? — Five.\n8. What colour is it? — It's red.\n9. Where does he live? — In Moscow.\n10. What time is it? — It's five o'clock.",
        },
        {
          id: "check-1",
          title: "Составь вопрос из слов",
          kind: "check",
          duration: "~4 мин",
          body: "Расставь слова в правильном порядке и запиши вопросы:\n1. is / What / it\n2. is / Who / this\n3. do / When / you / get up\n4. does / Where / she / live\n5. many / How / books\n6. colour / What / is / it\n7. do / Why / you / like / English\n8. old / How / is / he",
          answer: "1. What is it?\n2. Who is this?\n3. When do you get up?\n4. Where does she live?\n5. How many books?\n6. What colour is it?\n7. Why do you like English?\n8. How old is he?",
        },
        {
          id: "speak-1",
          title: "Задай вопросы с разными словами",
          kind: "speak",
          duration: "~3 мин",
          body: "Задай по одному вопросу с каждым словом — what, who, where, when, why, how — и ответь на них о себе. Образец: What do you like? — I like tea. Where do you live? — I live in Moscow. Проговори 3 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по одному вопросу с what, who, where, when, why, how (6 вопросов) и проверь себя. Через 3 дня задай эти вопросы другу или воображаемому собеседнику и ответь на них; повтори: с be — без do / does (How old are you? Where are you from?), с глаголом — с do / does (When do you get up? Why do you like tea?).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "present-simple-10",
      title: "Отвечаю на простые вопросы о себе",
      summary:
        "What's your name? — I'm Anna. Where are you from? — I'm from Russia. How old are you? — I'm twenty-five. Where do you live? — I live in Moscow. What do you do? — I'm a student. What do you like? — I like tea. What time do you get up? — I get up at seven o'clock. Do you speak English? — Yes, a little.",
      blocks: [
        {
          type: "paragraph",
          text: "Соберём всё вместе и научимся отвечать на вопросы о себе. На вопросы с be отвечаем с be: Where are you from? — I'm from Russia. How old are you? — I'm twenty-five. На вопросы с do / does — с do / does или полным предложением: Do you like coffee? — No, I don't. / I don't like coffee. Where do you live? — I live in Moscow.",
        },
        {
          type: "table",
          headers: ["Вопрос", "Пример ответа", "Перевод"],
          rows: [
            { cells: ["What's your name?", "I'm Anna. / My name is Anna.", "Как тебя зовут? — Я Анна."], audio: ["What's your name?", "I'm Anna."] },
            { cells: ["Where are you from?", "I'm from Russia. / I'm from Moscow.", "Откуда ты? — Я из России. / Я из Москвы."], audio: ["Where are you from?", "I'm from Russia."] },
            { cells: ["How old are you?", "I'm twenty-five.", "Сколько тебе лет? — Мне двадцать пять."], audio: ["How old are you?", "I'm twenty-five."] },
            { cells: ["Where do you live?", "I live in Moscow.", "Где ты живёшь? — Я живу в Москве."], audio: ["Where do you live?", "I live in Moscow."] },
            { cells: ["What do you do?", "I'm a student. / I'm a teacher.", "Чем ты занимаешься (учёба или работа)? — Я студент. / Я учитель."], audio: ["What do you do?", "I'm a student."] },
            { cells: ["What do you like?", "I like tea. / I like apples.", "Что тебе нравится? — Я люблю чай. / Я люблю яблоки."], audio: ["What do you like?", "I like tea."] },
            { cells: ["What time do you get up?", "I get up at seven o'clock.", "Во сколько ты встаёшь? — Я встаю в семь."], audio: ["What time do you get up?", "I get up at seven o'clock."] },
            { cells: ["Do you speak English?", "Yes, a little. / Yes, I do.", "Ты говоришь по-английски? — Да, немного."], audio: ["Do you speak English?", "Yes, a little."] },
            { cells: ["Do you like coffee?", "No, I don't.", "Ты любишь кофе? — Нет."], audio: ["Do you like coffee?", "No, I don't."] },
          ],
        },
        {
          type: "note",
          text: "Краткий ответ или полное предложение? В разговоре чаще кратко: Do you like tea? — Yes, I do. / No, I don't. Но можно ответить и полным предложением: I like tea. / I don't like tea. (И помни: после doesn't глагол без -s: He doesn't like coffee.)",
        },
        {
          type: "note",
          text: "С be — с be, с do — с do: Where are you from? — I'm from Russia. (не «I from Russia»). How old are you? — I'm twenty-five. Do you like apples? — Yes, I do. (не «Yes, I am»). Не смешивай два типа вопросов.",
        },
        {
          type: "note",
          text: "Типичные ошибки в ответах о себе: «I live Moscow» → I live in Moscow; «I like a tea» → I like tea; «I get up in seven» → I get up at seven o'clock; «I'm student» → I'm a student; «I have twenty-five» → I'm twenty-five; «I'm from the Russia» → I'm from Russia.",
        },
        {
          type: "note",
          text: "Мини-диалог-образец: — Hi! What's your name? — I'm Anna. — Where are you from? — I'm from Russia. I live in Moscow. — How old are you? — I'm twenty-five. — What do you do? — I'm a student. — What do you like? — I like tea and apples. — Do you speak English? — Yes, a little. — Great!",
        },
        {
          type: "note",
          text: "Рассказ о себе в Present Simple: I live in Moscow. I get up at seven o'clock. I go to school / I work. I speak a little English. I like tea and apples. I don't like coffee. I study English. — Прочитай вслух 2–3 раза и замени детали на свои.",
        },
        {
          type: "quiz",
          title: "Проверь себя: вопросы о себе",
          questions: [
            {
              prompt: "Как ответить на Where are you from?",
              options: ["I'm from Russia.", "I live in Russia.", "I'm twenty-five.", "I'm a student."],
              correct: 0,
            },
            {
              prompt: "Как ответить на How old are you?",
              options: ["I'm from Moscow.", "I'm twenty-five.", "I'm a student.", "I'm fine."],
              correct: 1,
            },
            {
              prompt: "Как ответить на What do you do? (о профессии)",
              options: ["I'm fine.", "I'm from Russia.", "I'm twenty.", "I'm a student."],
              correct: 3,
            },
            {
              prompt: "Что ответить на Do you like coffee? (нет)",
              options: ["No, I'm not.", "No, I don't.", "No, I haven't.", "No, I not."],
              correct: 1,
            },
            {
              prompt: "Как ответить на What time do you get up?",
              options: ["I get up in seven o'clock.", "I get up seven o'clock.", "I get up at seven o'clock.", "At seven o'clock I get up in."],
              correct: 2,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы и ответы о себе",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары «вопрос — ответ» 2 раза. Потом закрой список и ответь на каждый вопрос о себе.",
          audio: ["What's your name?", "I'm Anna.", "Where are you from?", "I'm from Russia.", "How old are you?", "I'm twenty-five.", "Where do you live?", "I live in Moscow.", "What do you do?", "I'm a student.", "What do you like?", "I like tea.", "What time do you get up?", "I get up at seven o'clock.", "Do you like coffee?", "No, I don't."],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Ответь на вопросы о себе письменно",
          kind: "write",
          duration: "~5 мин",
          body: "Напиши в тетради полные ответы на вопросы:\n1. What's your name?\n2. Where are you from?\n3. How old are you?\n4. Where do you live?\n5. What do you do?\n6. What do you like?\n7. What time do you get up?\n8. Do you speak English?\nЗатем прочитай ответы вслух.",
          answer: "Пример: I'm Anna. I'm from Russia. I'm twenty-five. I live in Moscow. I'm a student. I like tea and apples. I get up at seven o'clock. Yes, a little.\n\nПодставь свои имя, страну, город, возраст, профессию и любимые вещи.",
        },
        {
          id: "check-1",
          title: "Выбери правильный ответ на вопрос",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный ответ и проверь себя по ответу.\n1. Where are you from? (a) I live in Russia.  (b) I'm from Russia.  (c) I'm twenty-five.)\n2. How old are you? (a) I'm from Moscow.  (b) I'm a student.  (c) I'm twenty-five.)\n3. What do you do? (a) I'm a student.  (b) I'm fine.  (c) I'm from Russia.)\n4. Do you like coffee? (a) Yes, I am.  (b) Yes, I do.  (c) Yes, I like.)\n5. What time do you get up? (a) I get up in seven o'clock.  (b) I get up to seven o'clock.  (c) I get up at seven o'clock.)\n6. What do you like? (a) I'm tea.  (b) I like tea.  (c) I like a tea.)\n7. Where do you live? (a) I live Moscow.  (b) I'm live in Moscow.  (c) I live in Moscow.)",
          answer: "1. b — I'm from Russia.\n2. c — I'm twenty-five.\n3. a — I'm a student.\n4. b — Yes, I do.\n5. c — I get up at seven o'clock.\n6. b — I like tea.\n7. c — I live in Moscow.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог «О себе»",
          kind: "speak",
          duration: "~4 мин",
          body: "Разыграй диалог с другом или воображаемым собеседником, отвечая правду о себе:\n— Hi! What's your name?\n— I'm…\n— Where are you from?\n— I'm from…\n— How old are you?\n— I'm…\n— What do you do?\n— I'm…\n— What do you like?\n— I like…\n— Do you speak English?\n— Yes, a little.\nПовтори 2–3 раза, потом поменяйся ролями и задай вопросы сам(а).",
        },
        {
          id: "teacher-1",
          title: "Ответь преподавателю на вопросы о себе",
          kind: "teacher",
          duration: "~4 мин",
          body: "Ответь преподавателю на вопросы о себе: What's your name? Where are you from? How old are you? Where do you live? What do you do? What do you like? What time do you get up? Do you speak English? Затем задай преподавателю 4 вопроса с what, where, when, why и попроси поправить твои ответы (предлоги in / at / from, артикль a, окончание -s).",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~3 мин за подход",
          body: "Через 1 день ответь вслух на 8 вопросов из задания write-1 без подсказки. Через 3 дня расскажи о себе 6–7 предложениями в Present Simple: I live…, I get up…, I go…, I like…, I don't like…, I speak…. Через 7 дней разыграй диалог «О себе» с другом или преподавателем и повтори: с be — без do / does, с глаголом — do / does; после doesn't глагол без -s.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },
  ],
};
