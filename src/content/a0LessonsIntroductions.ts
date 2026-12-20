// Урок уровня A0 к теме «Знакомство и приветствия» (slug: "introductions", 8 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const INTRODUCTIONS_LESSON: A0Lesson = {
  slug: "introductions",
  title: "Урок: знакомство и приветствия",
  subtitle:
    "Полный курс по теме «Знакомство и приветствия»: как здороваться утром, днём и вечером, спрашивать «Как дела?» и отвечать, представляться, спрашивать имя, говорить, откуда ты и сколько тебе лет, реагировать на знакомство и прощаться. Фразы с переводом и озвучкой, мини-диалоги, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "introductions-01",
      title: "Приветствия в разное время суток",
      summary:
        "Good morning, Good afternoon, Good evening, Hello, Hi и Good night: что говорить утром, днём, вечером и перед сном, как отвечать и как обращаться к учителю и незнакомым.",
      blocks: [
        {
          type: "paragraph",
          text: "В английском приветствие зависит от времени суток и от того, насколько хорошо вы знакомы. Есть три «временных» приветствия (Good morning, Good afternoon, Good evening), универсальное Hello! и неформальное Hi!, а ещё Good night! — но это не приветствие, а прощание перед сном. Запомни главное правило: после 12:00 «Good morning» не говорят, даже если ты только что проснулся(ась).",
        },
        {
          type: "table",
          headers: ["Когда / ситуация", "Приветствие", "Перевод", "Ответ"],
          rows: [
            { cells: ["Утро, до 12:00", "Good morning!", "Доброе утро!", "Good morning!"], audio: ["Good morning!"] },
            { cells: ["День, 12:00–18:00", "Good afternoon!", "Добрый день!", "Good afternoon!"], audio: ["Good afternoon!"] },
            { cells: ["Вечер, после 18:00", "Good evening!", "Добрый вечер!", "Good evening!"], audio: ["Good evening!"] },
            { cells: ["Универсально, нейтрально", "Hello!", "Здравствуйте! / Привет!", "Hello! / Hi!"], audio: ["Hello!"] },
            { cells: ["Друзья, ровесники (неформально)", "Hi!", "Привет!", "Hi! / Hello!"], audio: ["Hi!"] },
            { cells: ["Перед сном (это прощание!)", "Good night!", "Спокойной ночи!", "Good night!"], audio: ["Good night!"] },
          ],
        },
        {
          type: "note",
          text: "Обрати внимание на Good night! Это не приветствие, а прощание — так говорят перед сном. Если ты уходишь вечером из гостей в 20:00, скажи Goodbye! или Bye!, а не Good night!, если только не идёшь сразу спать.",
        },
        {
          type: "note",
          text: "Разговорные варианты. Hey! — «Привет!» — очень неформально, только близким друзьям; с незнакомыми и старшими лучше не говорить. Как дела? (How are you?) — в следующем разделе. Фразу Good day! в современной речи почти не используют — лучше Hello! или Good afternoon!. А вот How do you do? — очень формальное и устаревающее приветствие, которое можно встретить в книгах; в жизни достаточно Hello! и Nice to meet you.",
        },
        {
          type: "paragraph",
          text: "Приветствие + имя. Если хочешь назвать человека, после приветствия ставят запятую и имя: Good morning, Anna! / Hi, Tom! / Hello, everyone! («Привет всем!» — everyone /ˈevriwʌn/ — все).",
        },
        {
          type: "note",
          text: "Вежливые обращения. К мужчине: Mr /ˈmɪstə/ + фамилия — Mr Brown («мистер Браун»). К женщине: Ms /mɪz/ + фамилия — Ms Brown (современный нейтральный вариант, независимо от того, замужем ли она); Mrs /ˈmɪsɪz/ + фамилия — Mrs Brown (к замужней женщине); Miss — к незамужней девушке (чаще в школе или в сфере услуг). В английском не говорят «Teacher Brown» или «Teacher!» — к учителю обращаются по имени/фамилии (Mr Brown, Ms Brown, Miss) или просто начинают фразу, если он(а) рядом.",
        },
        {
          type: "note",
          text: "Произношение. morning /ˈmɔːnɪŋ/ — ударение на первый слог; afternoon /ˌɑːftəˈnuːn/ — главное ударение на последний слог «noon»; evening /ˈiːvnɪŋ/ — первый звук долгий /iː/; night /naɪt/ — дифтонг /aɪ/. В Hi! /haɪ/ и Hello! /həˈləʊ/ голос обычно бодрый, дружелюбный — на письме это передаёт восклицательный знак.",
        },
        {
          type: "quiz",
          title: "Проверь себя: приветствия",
          questions: [
            {
              prompt: "Ты пришёл в школу в 9 утра. Что сказать?",
              options: ["Good evening!", "Good morning!", "Good afternoon!", "Good night!"],
              correct: 1,
            },
            {
              prompt: "Сейчас 15:00. Какое приветствие подходит?",
              options: ["Good morning!", "Good evening!", "Good afternoon!", "Good night!"],
              correct: 2,
            },
            {
              prompt: "Что говорят перед сном?",
              options: ["Good evening!", "Good afternoon!", "Good night!", "Hello!"],
              correct: 2,
              explain: "Good night! — это прощание перед сном, а не приветствие.",
            },
            {
              prompt: "Ты встретил друга Тома днём. Как поздороваться неформально?",
              options: ["Good morning, Tom!", "Hi, Tom!", "Good night, Tom!", "Good afternoon, Mr Tom!"],
              correct: 1,
            },
            {
              prompt: "Как вежливо поздороваться с учительницей по имени?",
              options: ["Hello, Ms Brown!", "Hello, Teacher Brown!", "Hi, Brown!", "Good night, Ms Brown!"],
              correct: 0,
              explain: "В английском не говорят Teacher + фамилия или Teacher!: Ms Brown, Mr Brown, Miss или Sir.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори приветствия",
          kind: "listen",
          duration: "~2 мин",
          body: "Нажимай 🔊 и повторяй каждое приветствие 3 раза. Следи за произношением: morning /ˈmɔːnɪŋ/, afternoon /ˌɑːftəˈnuːn/ (главное ударение на «noon»), evening /ˈiːvnɪŋ/, Hello /həˈləʊ/, Hi /haɪ/, Good night /ɡʊd naɪt/.",
          audio: ["Good morning!", "Good afternoon!", "Good evening!", "Good night!", "Hello!", "Hi!"],
          repeat: "Повтори каждое приветствие 3 раза.",
        },
        {
          id: "write-1",
          title: "Подбери приветствие ко времени суток",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши в тетрадь, что скажешь в каждой ситуации:\n1. 9:00 — ты заходишь в класс.\n2. 14:00 — встречаешь соседа.\n3. 19:00 — звонишь по телефону преподавателю.\n4. 23:00 — ложишься спать.\n5. 12:30 — заходишь в кафе.",
          answer: "1. Good morning!\n2. Good afternoon!\n3. Good evening!\n4. Good night!\n5. Good afternoon!\n\nС 12:00 до 18:00 — Good afternoon, после 18:00 — Good evening. Good night! — только перед сном.",
        },
        {
          id: "check-1",
          title: "Выбери правильное приветствие",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери подходящую фразу для каждой ситуации и объясни, почему.\n1. Ты встретил во дворе друга Тома. (Hello, Mr Brown! / Hi, Tom! / Good night!)\n2. Ты пришёл в гости к бабушке в 19:00. (Good morning! / Good evening! / Good night!)\n3. Ты уходишь из гостей домой в 21:00. (Good night! / Goodbye! / Good morning!)\n4. Ты ложишься спать. (Bye! / Good night! / Good afternoon!)\n5. Ты пришёл в класс в 13:00. (Good morning! / Good afternoon! / Good evening!)",
          answer: "1. Hi, Tom! — неформально, с ровесником.\n2. Good evening! — после 18:00.\n3. Goodbye! — ты уходишь, но ещё не спать.\n4. Good night! — прощание перед сном.\n5. Good afternoon! — после 12:00 уже не morning.",
        },
        {
          id: "speak-1",
          title: "Поздоровайся вслух с разными людьми",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори каждую ситуацию вслух 3 раза, с бодрой, дружелюбной интонацией:\n1. С преподавателем утром: Good morning!\n2. С другом Томом днём: Hi, Tom!\n3. С соседом вечером: Good evening!\n4. Маме перед сном: Good night, Mum!\n5. Со всем классом: Hello, everyone!",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови вслух все приветствия из таблицы и скажи, в какое время суток какое уместно. Через 3 дня представь: ты провёл день с друзьями — произнеси вслух, как ты поздороваешься утром, днём, вечером и что скажешь перед сном. Через 7 дней проверь себя по словам-исключениям: Good night! — это прощание, а не приветствие.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
        {
          id: "teacher-1",
          title: "Поздоровайся с преподавателем в разное время",
          kind: "teacher",
          duration: "~2 мин",
          body: "Поздоровайся с преподавателем по-английски так, как будто сейчас утро, потом день, вечер и ты собираешься спать. Попроси поправить произношение (особенно morning, evening, afternoon) и интонацию.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-02",
      title: "Как дела? — How are you?",
      summary:
        "Как спросить «Как дела?», какие бывают ответы (I'm fine, good, OK, not bad, great), что значит And you? и почему это вежливая формула, а не вопрос о проблемах.",
      blocks: [
        {
          type: "paragraph",
          text: "How are you? /ˌhaʊ ɑː ˈjuː/ — «Как дела? / Как ты?» — один из самых частых вопросов при встрече. Важно понимать: в английской культуре это чаще вежливая формула приветствия, а не вопрос о здоровье и проблемах. Долгий рассказ о трудностях здесь не ждут: отвечают коротко и обычно позитивно, а затем спрашивают собеседника.",
        },
        {
          type: "table",
          headers: ["Вопрос / ответ", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["How are you?", "Как дела? / Как ты?", "при встрече, после Hello! или Hi!"], audio: ["How are you?"] },
            { cells: ["I'm fine, thanks.", "У меня всё хорошо, спасибо.", "стандартный нейтральный ответ"], audio: ["I'm fine, thanks."] },
            { cells: ["I'm good, thanks.", "У меня всё хорошо, спасибо.", "разговорно, особенно в американском английском"], audio: ["I'm good, thanks."] },
            { cells: ["I'm OK, thanks.", "Всё нормально, спасибо.", "нейтрально; можно, когда дела так себе"], audio: ["I'm OK, thanks."] },
            { cells: ["Not bad, thanks.", "Неплохо, спасибо.", "спокойный, скромный ответ"], audio: ["Not bad, thanks."] },
            { cells: ["Great, thanks!", "Отлично, спасибо!", "бодро, с энтузиазмом"], audio: ["Great, thanks!"] },
            { cells: ["And you?", "А ты? / А вы?", "обязательно спроси в ответ!"], audio: ["And you?"] },
            { cells: ["How's it going?", "Как идёт? / Как дела? (разговорно)", "неформально, с друзьями; ответ: Not bad, thanks. / Good!"], audio: ["How's it going?"] },
          ],
        },
        {
          type: "paragraph",
          text: "Полный мини-диалог — выучи его как образец:",
        },
        {
          type: "list",
          items: [
            "— Hi, Anna! How are you?",
            "— I'm fine, thanks. And you?",
            "— I'm good, thanks.",
          ],
        },
        {
          type: "note",
          text: "Почему именно так. I'm = I am (буквально «я есть»). Fine / good / OK / not bad — короткие оценки, после них почти всегда говорят thanks («спасибо»). And you? /ˈænd juː/ — «А ты? / А вы?» — без этого вопроса диалог выглядит односторонним: ты ответил(а), но не поинтересовался(ась) собеседником. Ответ «So-so» («так себе») или «I'm tired» («я устал(а)») допустим с близкими, но с незнакомыми и в официальной обстановке лучше сказать I'm fine, thanks. / I'm OK, thanks.",
        },
        {
          type: "note",
          text: "Не путай: How are you? — «Как дела?» (общее состояние); What's your name? — «Как тебя зовут?»; Where are you from? — «Откуда ты?»; How old are you? — «Сколько тебе лет?». Эти вопросы только звучат похоже, а означают совсем разное.",
        },
        {
          type: "note",
          text: "Произношение и интонация. How are you? в беглой речи звучит слитно: /ˌhaʊ ɑː ˈjuː/ (или /haʊ ə jə/). Вопрос произносят с вопросительной интонацией (голос идёт вверх в конце), а ответ I'm fine, thanks. — спокойно, с опускающимся голосом. Great, thanks! произносят бодро, с улыбкой; в thanks звук /θ/ — язык между зубами.",
        },
        {
          type: "quiz",
          title: "Проверь себя: How are you?",
          questions: [
            {
              prompt: "Что означает вопрос How are you?",
              options: ["Как тебя зовут?", "Как дела?", "Откуда ты?", "Сколько тебе лет?"],
              correct: 1,
            },
            {
              prompt: "Как лучше ответить на How are you? в вежливой беседе?",
              options: ["I'm fine, thanks. And you?", "My name is Anna.", "I'm from Russia.", "Good night!"],
              correct: 0,
            },
            {
              prompt: "Что значит And you?",
              options: ["И ты? / А ты?", "Спасибо", "До свидания", "Хорошо"],
              correct: 0,
            },
            {
              prompt: "Ты ответил: I'm fine, thanks. Как продолжить диалог?",
              options: ["And you?", "Good morning!", "No, thanks.", "How old are you?"],
              correct: 0,
              explain: "После ответа вежливо спросить собеседника: And you?",
            },
            {
              prompt: "Что значит Not bad, thanks?",
              options: ["Очень плохо, спасибо", "Неплохо, спасибо", "Не знаю, спасибо", "Очень хорошо, спасибо"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопрос и ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы. Обрати внимание на интонацию: How are you? — голос вверх, I'm fine, thanks. — спокойно вниз. Повтори каждую фразу 3 раза.",
          audio: ["Hi! How are you?", "I'm fine, thanks. And you?", "I'm good, thanks.", "I'm OK, thanks.", "Not bad, thanks.", "Great, thanks!", "How's it going?"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Восстанови диалог",
          kind: "write",
          duration: "~3 мин",
          body: "Перепиши диалог в тетрадь, вставив пропущенные слова:\n— Hi, Tom! How ___ you?\n— I'm ___, thanks. And ___?\n— I'm ___, thanks.\nЗатем прочитай диалог вслух.",
          answer: "— Hi, Tom! How are you?\n— I'm fine, thanks. And you?\n— I'm good, thanks.\n\nВместо fine и good можно подставить: OK, not bad, great.",
        },
        {
          id: "check-1",
          title: "Выбери подходящий ответ",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. — Hi! How are you?  (a) I'm fine, thanks. And you?  (b) My name is Tom.  (c) Good night!)\n2. — I'm fine, thanks. And you?  (a) I'm good, thanks.  (b) You're welcome.  (c) I'm ten.)\n3. — How are you? (ты разговариваешь с преподавателем)  (a) So-so, I'm tired.  (b) I'm fine, thanks. And you?  (c) Good afternoon!)\n4. — How's it going? (друг спрашивает неформально)  (a) Not bad, thanks. And you?  (b) My name is Anna.  (c) Goodbye!)",
          answer: "1. a — I'm fine, thanks. And you?\n2. a — I'm good, thanks.\n3. b — I'm fine, thanks. And you? (в официальной беседе не жалуемся)\n4. a — Not bad, thanks. And you?",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог «Как дела?»",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза, меняя ответы (fine / good / not bad / great):\n— Hi, Anna! How are you?\n— I'm fine, thanks. And you?\n— I'm good, thanks.\nЗатем поменяйся ролями: теперь ты первый спрашиваешь How are you?",
        },
        {
          id: "teacher-1",
          title: "Спроси и ответь преподавателю",
          kind: "teacher",
          duration: "~2 мин",
          body: "Поздоровайся с преподавателем, спроси How are you?, выслушай ответ, ответь на его вопрос и обязательно спроси And you? в ответ. Попроси поправить интонацию вопроса и произношение thanks (/θ/ — язык между зубами).",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день разыграй вслух диалог из задания «Разыграй диалог» с разными ответами (fine, good, not bad, great). Через 3 дня проверь себя: назови 5 ответов на How are you? и не забудь And you? в конце.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-03",
      title: "Представляюсь: My name is… / I'm…",
      summary:
        "Два главных способа назвать себя (My name is Anna. / I'm Anna.), сокращения My name's и I'm, имя и фамилия (first name, last name), как представить другого человека (This is…).",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы представиться, в английском есть два главных способа: My name is Anna. («Меня зовут Анна.») и I'm Anna. («Я Анна.»). Первый — нейтральный и универсальный, второй — короче и звучит разговорнее. Оба правильные, выбирай тот, который удобнее.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда использовать"],
          rows: [
            { cells: ["My name is Anna.", "Меня зовут Анна.", "нейтрально, стандартно"], audio: ["My name is Anna."] },
            { cells: ["I'm Anna.", "Я Анна.", "коротко, разговорно"], audio: ["I'm Anna."] },
            { cells: ["I am Anna.", "Я Анна.", "полная форма: чуть более формально или для выразительности"], audio: ["I am Anna."] },
            { cells: ["My name's Anna.", "Меня зовут Анна.", "разговорное сокращение My name is → My name's"], audio: ["My name's Anna."] },
            { cells: ["My full name is Anna Brown.", "Моё полное имя — Анна Браун.", "имя и фамилия вместе"], audio: ["My full name is Anna Brown."] },
            { cells: ["My first name is Anna. My last name is Brown.", "Моё имя — Анна. Моя фамилия — Браун.", "когда уточняешь имя и фамилию по отдельности"], audio: ["My first name is Anna.", "My last name is Brown."] },
            { cells: ["This is my friend Tom.", "Это мой друг Том.", "представить другого человека"], audio: ["This is my friend Tom."] },
          ],
        },
        {
          type: "note",
          text: "Имя и фамилия. В английском сначала идёт имя (first name), потом фамилия (last name / surname). Анна Браун: Anna — first name, Brown — last name. Сергей Рябинин: Sergey — first name, Ryabinin — last name. Слово surname /ˈsɜːneɪm/ — «фамилия» (более формальное), last name — то же самое, но проще.",
        },
        {
          type: "note",
          text: "Почему I'm и My name's. В разговорной речи am сокращается до 'm: I am Anna → I'm Anna. А is присоединяется к name: My name is Anna → My name's Anna /maɪ ˈneɪmz ˈænə/. На письме в неформальной переписке сокращения встречаются постоянно, а вот полные формы I am / My name is звучат чуть более официально. После I'm имя ставят без артикля: I'm Anna (не «I'm a Anna»).",
        },
        {
          type: "note",
          text: "This is… — «Это…» для знакомства. Когда представляешь кого-то другому человеку, говорят This is Tom. / This is my friend Anna. / This is my mum. Не забудь is: This is my friend Tom. (не «This my friend Tom»). А если хочешь сказать «Он мой друг», скажи He is my friend. / He's my friend.",
        },
        {
          type: "note",
          text: "Произношение. name /neɪm/ — дифтонг /eɪ/; I'm /aɪm/ — как «айм»; Anna /ˈænə/ — ударение на первый слог, /æ/ широкий; Brown /braʊn/ — дифтонг /aʊ/; friend /frend/ — буква i не читается как «ай» (а как /e/); name's /neɪmz/ — звонкий /z/ на конце.",
        },
        {
          type: "quiz",
          title: "Проверь себя: представляюсь",
          questions: [
            {
              prompt: "Как сказать «Меня зовут Анна»?",
              options: ["My name is Anna.", "I name Anna.", "My name Anna.", "I'm name Anna."],
              correct: 0,
            },
            {
              prompt: "Что такое first name?",
              options: ["Имя", "Фамилия", "Отчество", "Прозвище"],
              correct: 0,
            },
            {
              prompt: "Как представить друга Тома?",
              options: ["This is my friend Tom.", "This my friend Tom.", "This is friend Tom.", "My friend Tom this."],
              correct: 0,
              explain: "This is my friend Tom. — «Это мой друг Том»; после This обязательно is.",
            },
            {
              prompt: "Что такое last name?",
              options: ["Имя", "Фамилия", "Отчество", "Прозвище"],
              correct: 1,
            },
            {
              prompt: "Как сокращённо сказать My name is Anna?",
              options: ["My name's Anna.", "My name Anna's.", "My's name Anna.", "I'm name's Anna."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори, как представляться",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание, как звучат сокращения I'm /aɪm/, name's /neɪmz/ и как слитно произносится имя в конце: I'm Anna /aɪˈmænə/.",
          audio: ["My name is Anna.", "I'm Anna.", "I am Anna.", "My name's Anna.", "My full name is Anna Brown.", "My first name is Anna.", "My last name is Brown.", "This is my friend Tom."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Напиши о себе 4 предложения",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради о себе: 1) имя по-английски с My name is… 2) короткий вариант с I'm… 3) полное имя и фамилию с My full name is… 4) имя и фамилию по отдельности (My first name is… My last name is…). Затем прочитай всё вслух.",
          answer: "Пример: My name is Sergey. I'm Sergey. My full name is Sergey Ryabinin. My first name is Sergey. My last name is Ryabinin.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "В каждом пункте выбери грамматически правильное предложение и проверь себя по ответу.\n1. (a) My name Anna.  (b) My name is Anna.\n2. (a) I'm Tom.  (b) I'm a Tom.\n3. (a) This is my friend Tom.  (b) This my friend Tom.\n4. (a) I am Anna.  (b) I am a Anna.\n5. (a) My name's Tom.  (b) My name's is Tom.",
          answer: "1. b — My name is Anna.\n2. a — I'm Tom.\n3. a — This is my friend Tom.\n4. a — I am Anna.\n5. a — My name's Tom. (name's = name is)",
        },
        {
          id: "speak-1",
          title: "Представься вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух 3 раза: My name is [твоё имя]. I'm [имя]. My full name is [имя и фамилия]. My first name is [имя] and my last name is [фамилия]. Затем представь друга или подругу: This is my friend [имя]. This is my friend Tom.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух о себе по-английски (имя, полное имя, имя и фамилия по отдельности) и объясни разницу между first name и last name. Через 3 дня повтори фразы My name is…, I'm…, My name's…, This is my friend… и приведи по одному примеру на каждую.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-04",
      title: "Спрашиваю имя: What's your name?",
      summary:
        "What's your name? и вежливое Could you tell me your name, please?, вопросы о других (What's his/her name?), What's = What is, как переспросить имя по буквам (How do you spell it?).",
      blocks: [
        {
          type: "paragraph",
          text: "Главный вопрос для знакомства — What's your name? /wɒts jɔː ˈneɪm/ («Как тебя/вас зовут?»). Дословно он переводится «Что твоё имя?», поэтому не пытайся строить его по-русски — просто запомни формулу. What's — это сокращение от What is.",
        },
        {
          type: "table",
          headers: ["Вопрос", "Перевод", "Когда использовать"],
          rows: [
            { cells: ["What's your name?", "Как тебя/вас зовут?", "универсально: в классе, с ровесниками, при знакомстве"], audio: ["What's your name?"] },
            { cells: ["Could you tell me your name, please?", "Скажите, пожалуйста, как вас зовут?", "вежливо, с незнакомыми взрослыми, официально"], audio: ["Could you tell me your name, please?"] },
            { cells: ["What's your first name?", "Как ваше имя?", "когда нужно уточнить именно имя, а не фамилию"], audio: ["What's your first name?"] },
            { cells: ["What's your last name?", "Какая у вас фамилия?", "когда нужна фамилия (в анкете, у врача)"], audio: ["What's your last name?"] },
            { cells: ["What's his name?", "Как его зовут?", "о мужчине или мальчике"], audio: ["What's his name?"] },
            { cells: ["What's her name?", "Как её зовут?", "о женщине или девочке"], audio: ["What's her name?"] },
            { cells: ["How do you spell it?", "Как это пишется по буквам?", "когда имя незнакомое и нужно записать"], audio: ["How do you spell it?"] },
          ],
        },
        {
          type: "paragraph",
          text: "Ответы на What's your name? и небольшой диалог:",
        },
        {
          type: "list",
          items: [
            "My name is Tom. / I'm Tom. / It's Tom. — «Меня зовут Том.» (полный, короткий и совсем краткий варианты)",
            "— Hello! What's your name?",
            "— My name is Anna.",
            "— How do you spell it?",
            "— A-N-N-A.",
            "— Thank you!",
          ],
        },
        {
          type: "note",
          text: "What's = What is. Сокращение произносится одним слогом: /wɒts/ — первый звук /w/ (губы трубочкой, не «в»), в конце /ts/. В полной форме: What is your name? — тоже правильно, но звучит более подчёркнуто, почти как на экзамене.",
        },
        {
          type: "note",
          text: "His и her. His /hɪz/ — «его» (о мужчине, мальчике), her /hɜː/ — «её» (о женщине, девочке): What's his name? — His name is Tom. / He's Tom. What's her name? — Her name is Anna. / She's Anna.",
        },
        {
          type: "note",
          text: "Вежливость. What's your name? — абсолютно нормальный вопрос с ровесниками, в классе, в неформальной обстановке. С незнакомым взрослым человеком, начальником или в официальной ситуации вежливее сказать Could you tell me your name, please? («Не могли бы вы сказать, как вас зовут?»). А вот Who are you? («Кто вы?») звучит резко и подозрительно — так имя не спрашивают.",
        },
        {
          type: "note",
          text: "Произношение. your /jɔː/ — как «ё» с округлёнными губами в начале (не «йор»); name /neɪm/; his /hɪz/ — звонкий /z/ на конце; her /hɜː/ — долгий /ɜː/ без «р» в британском варианте; spell /spel/ — короткое /e/; it /ɪt/ — краткое /ɪ/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: спрашиваю имя",
          questions: [
            {
              prompt: "Как по-английски спросить «Как тебя зовут?»",
              options: ["What's your name?", "What your name?", "How is your name?", "Where are you from?"],
              correct: 0,
            },
            {
              prompt: "Как ответить на What's your name?",
              options: ["I'm Tom.", "I'm from Moscow.", "I'm ten.", "I'm fine, thanks."],
              correct: 0,
              explain: "Можно ответить: I'm Tom. / My name is Tom. / It's Tom.",
            },
            {
              prompt: "Ты спрашиваешь, как зовут сестру друга. Какой вопрос правильный?",
              options: ["What's your name?", "What's his name?", "What's her name?", "What's your last name?"],
              correct: 2,
            },
            {
              prompt: "Что такое What's?",
              options: ["What is", "What are", "What has", "What was"],
              correct: 0,
            },
            {
              prompt: "Какой вопрос вежливее с незнакомым взрослым?",
              options: ["Could you tell me your name, please?", "What's your name?", "Who are you?", "Your name!"],
              correct: 0,
              explain: "Could you tell me your name, please? — вежливо; What's your name? — нормально с ровесниками и в классе; Who are you? может звучать резко.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы и ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за What's /wɒts/ (губы трубочкой), his /hɪz/ и her /hɜː/.",
          audio: ["What's your name?", "My name is Tom.", "I'm Tom.", "It's Tom.", "What's his name?", "What's her name?", "Could you tell me your name, please?", "How do you spell your name?"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Восстанови диалог знакомства",
          kind: "write",
          duration: "~3 мин",
          body: "Перепиши диалог в тетрадь, вставив пропущенные слова:\n— Hello! What's ___ name?\n— My ___ is Anna.\n— How do you ___ it?\n— A-N-N-A.\n— Thank you!\nЗатем прочитай диалог вслух.",
          answer: "— Hello! What's your name?\n— My name is Anna.\n— How do you spell it?\n— A-N-N-A.\n— Thank you!",
        },
        {
          id: "check-1",
          title: "Подбери вопрос к ситуации",
          kind: "check",
          duration: "~3 мин",
          body: "Запиши, какой вопрос сказать в каждой ситуации:\n1. Ты хочешь узнать имя нового одноклассника.\n2. Ты спрашиваешь, как зовут брата друга.\n3. Ты спрашиваешь о сестре подруги.\n4. Тебе нужно вежливо узнать имя незнакомого взрослого.\n5. Ты не расслышал(а) имя и хочешь узнать, как оно пишется.",
          answer: "1. What's your name?\n2. What's his name?\n3. What's her name?\n4. Could you tell me your name, please?\n5. How do you spell it? / How do you spell your name?",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог-знакомство",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза, потом поменяй имя на имя друга:\n— Hello! What's your name?\n— My name is Anna. / I'm Anna.\n— How do you spell it?\n— A-N-N-A.\n— Nice to meet you, Anna.\n— Nice to meet you too!\nЭту последнюю пару фраз подробно разберём в разделе 7.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови вслух 6 вопросов из таблицы (What's your name?, What's his name?, What's her name?, What's your first name?, What's your last name?, How do you spell it?) и ответь на каждый про себя. Через 3 дня разыграй диалог знакомства с другом или вслух с воображаемым собеседником.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-05",
      title: "Откуда я: Where are you from?",
      summary:
        "Where are you from? — I'm from Russia. I'm from Moscow. Разница from и in (I live in Moscow), страны и национальности (Russia — Russian, France — French…), артикль the с the USA и the UK.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы спросить, откуда человек, говорят Where are you from? /weər ə juː ˈfrɒm/ — «Откуда ты/вы?». Ответ строится просто: I'm from + страна или город. I'm from Russia. — «Я из России.»; I'm from Moscow. — «Я из Москвы.»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["Where are you from?", "Откуда ты/вы?", "вопрос"], audio: ["Where are you from?"] },
            { cells: ["I'm from Russia.", "Я из России.", "from + страна"], audio: ["I'm from Russia."] },
            { cells: ["I'm from Moscow.", "Я из Москвы.", "from + город"], audio: ["I'm from Moscow."] },
            { cells: ["I'm Russian.", "Я русский / русская.", "национальность (с заглавной буквы)"], audio: ["I'm Russian."] },
            { cells: ["I live in Moscow.", "Я живу в Москве.", "in + город или страна"], audio: ["I live in Moscow."] },
            { cells: ["Where do you live?", "Где ты/вы живёшь/живёте?", "вопрос со вспомогательным do"], audio: ["Where do you live?"] },
          ],
        },
        {
          type: "note",
          text: "From или in? from — «из» (откуда ты родом или приехал): I'm from Russia. in — «в» (где живёшь): I live in Moscow. Сравни: I'm from Moscow. I live in Moscow. Нельзя сказать «I'm from in Moscow» или «I live from Moscow». И не забывай am: I'm from Russia (не «I from Russia»).",
        },
        {
          type: "paragraph",
          text: "Страны, национальности и языки. Названия стран, национальностей и языков в английском всегда пишутся с заглавной буквы: Russia, Russian, English.",
        },
        {
          type: "table",
          headers: ["По-русски", "Страна", "Национальность", "Язык"],
          rows: [
            { cells: ["Россия", "Russia", "Russian", "Russian"], audio: ["Russia", "Russian"] },
            { cells: ["Великобритания", "the UK", "British", "English"], audio: ["the UK", "British"] },
            { cells: ["США", "the USA", "American", "English"], audio: ["the USA", "American"] },
            { cells: ["Франция", "France", "French", "French"], audio: ["France", "French"] },
            { cells: ["Германия", "Germany", "German", "German"], audio: ["Germany", "German"] },
            { cells: ["Испания", "Spain", "Spanish", "Spanish"], audio: ["Spain", "Spanish"] },
            { cells: ["Италия", "Italy", "Italian", "Italian"], audio: ["Italy", "Italian"] },
            { cells: ["Китай", "China", "Chinese", "Chinese"], audio: ["China", "Chinese"] },
          ],
        },
        {
          type: "note",
          text: "Артикль the. Названия стран пишутся без артикля (Russia, France, China, Germany), но есть исключения: the USA /ðə ˌjuː es ˈeɪ/ (США), the UK /ðə ˌjuː ˈkeɪ/ (Великобритания), the Netherlands (Нидерланды). Говори: I'm from the USA. I'm from the UK. Для России, Франции, Китая и большинства стран артикль не нужен: I'm from Russia.",
        },
        {
          type: "note",
          text: "Произношение. Where /weə/ — первый звук /w/ (губы трубочкой, не «в»); from /frɒm/ — в беглой речи часто звучит коротко /frəm/; Russia /ˈrʌʃə/ — ударение на первый слог, /ʃ/ — мягкое «ш», как в слове «шина»; Moscow /ˈmɒskəʊ/ — в английском ударение на первый слог: «Москоу»; Russian /ˈrʌʃən/ — первый слог ударный; the UK /ðə juː ˈkeɪ/, the USA /ðə juː es ˈeɪ/; France /frɑːns/ (BrE) — долгий /ɑː/; Germany /ˈdʒɜːməni/ — первый слог ударный; Chinese /ˌtʃaɪˈniːz/ — ударение на последний слог, долгий /iː/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: откуда ты",
          questions: [
            {
              prompt: "Что означает Where are you from?",
              options: ["Откуда ты?", "Где ты живёшь?", "Как дела?", "Сколько тебе лет?"],
              correct: 0,
            },
            {
              prompt: "Как правильно ответить «Я из России»?",
              options: ["I from Russia.", "I'm from Russia.", "I'm Russia.", "I'm in from Russia."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я живу в Москве»?",
              options: ["I'm live in Moscow.", "I live in Moscow.", "I live Moscow.", "I'm from Moscow."],
              correct: 1,
              explain: "I live in Moscow. — «Я живу в Москве»; I'm from Moscow. — «Я из Москвы».",
            },
            {
              prompt: "Как называется национальность человека из France?",
              options: ["Francian", "French", "France", "Franch"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я из Москвы»? Вставь пропущенное слово: I'm ___ Moscow.",
              options: ["in", "from", "at", "to"],
              correct: 1,
              explain: "from — «из»: I'm from Moscow. «Я живу в Москве» — I live in Moscow.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о стране и городе",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на Where are you from? /weər ə juː ˈfrɒm/ и на ударение в Moscow /ˈmɒskəʊ/.",
          audio: ["Where are you from?", "I'm from Russia.", "I'm from Moscow.", "I'm Russian.", "I live in Moscow.", "Where do you live?", "I live in Russia."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Ответь о себе письменно",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради ответы на вопросы полными предложениями:\n1. Where are you from?\n2. Where do you live?\n3. What's your nationality? (напиши I'm … )",
          answer: "Пример: I'm from Russia. I'm from Moscow. I live in Moscow. I'm Russian.\n\nВместо Russia и Moscow подставь свою страну и город. Национальность: Russian, British, American, French, German, Spanish, Italian, Chinese.",
        },
        {
          id: "check-1",
          title: "Вставь from или in",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски словами from или in:\n1. I'm ___ Russia.\n2. I live ___ Moscow.\n3. Where are you ___?\n4. I live ___ Russia.\n5. I'm ___ Moscow. (Я из Москвы.)",
          answer: "1. from — I'm from Russia. (Я из России.)\n2. in — I live in Moscow. (Я живу в Москве.)\n3. from — Where are you from? (Откуда ты?)\n4. in — I live in Russia.\n5. from — I'm from Moscow. (Я из Москвы.)",
        },
        {
          id: "check-2",
          title: "Напиши национальность и язык",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни таблицу: страна → национальность (и язык, если он отличается).\n1. France → ___\n2. Germany → ___\n3. Russia → ___\n4. Spain → ___\n5. China → ___\n6. Italy → ___\n7. the UK → ___ (язык — ___)\n8. the USA → ___ (язык — ___)",
          answer: "1. France → French (национальность и язык)\n2. Germany → German (национальность и язык)\n3. Russia → Russian (национальность и язык)\n4. Spain → Spanish (национальность и язык)\n5. China → Chinese (национальность и язык)\n6. Italy → Italian (национальность и язык)\n7. the UK → British; язык — English\n8. the USA → American; язык — English",
        },
        {
          id: "speak-1",
          title: "Мини-диалог «Откуда ты?»",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза, подставляя свою страну и город, а затем — другую страну (например, France / Spain):\n— Hi! My name is Anna. Where are you from?\n— I'm from Russia. I'm from Moscow. And you?\n— I'm from Russia too. I live in Moscow.\nНе забудь: from — «из», in — «в».",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух о себе: где ты из, где живёшь, какая у тебя национальность (4–5 предложений). Через 3 дня назови по памяти 6 стран и их национальности из таблицы (Russia — Russian, France — French, Germany — German, Spain — Spanish, Italy — Italian, China — Chinese) и не забудь артикль the: the USA, the UK.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-06",
      title: "Возраст: How old are you?",
      summary:
        "How old are you? — I'm twenty-five. Числа 1–20, десятки и составные числа (twenty-one, thirty-two), правило «мне … лет» без have (I'm twenty-five / I'm twenty-five years old), написание forty, eighteen, twenty-one.",
      blocks: [
        {
          type: "paragraph",
          text: "Вопрос о возрасте — How old are you? /ˌhaʊ ˈəʊld ə juː/ — «Сколько тебе/вам лет?». Слово old здесь не значит «старый»: вопрос нейтральный и подходит и к ребёнку, и ко взрослому (но у незнакомых взрослых, особенно женщин, лучше не спрашивать). Ответ: I'm twenty-five. /aɪm ˌtwenti ˈfaɪv/ — «Мне двадцать пять (лет)».",
        },
        {
          type: "table",
          headers: ["Число", "Слово", "Заметка"],
          rows: [
            { cells: ["1", "one", ""], audio: ["one"] },
            { cells: ["2", "two", ""], audio: ["two"] },
            { cells: ["3", "three", "th — язык между зубами"], audio: ["three"] },
            { cells: ["4", "four", ""], audio: ["four"] },
            { cells: ["5", "five", ""], audio: ["five"] },
            { cells: ["6", "six", ""], audio: ["six"] },
            { cells: ["7", "seven", ""], audio: ["seven"] },
            { cells: ["8", "eight", "gh не читается: /eɪt/"], audio: ["eight"] },
            { cells: ["9", "nine", ""], audio: ["nine"] },
            { cells: ["10", "ten", ""], audio: ["ten"] },
            { cells: ["11", "eleven", "запомни: не «oneteen»"], audio: ["eleven"] },
            { cells: ["12", "twelve", "запомни: не «twoteen»"], audio: ["twelve"] },
            { cells: ["13", "thirteen", "ударение на -teen, th глухой"], audio: ["thirteen"] },
            { cells: ["14", "fourteen", ""], audio: ["fourteen"] },
            { cells: ["15", "fifteen", "не «fiveteen»"], audio: ["fifteen"] },
            { cells: ["16", "sixteen", ""], audio: ["sixteen"] },
            { cells: ["17", "seventeen", ""], audio: ["seventeen"] },
            { cells: ["18", "eighteen", "одна t: eigh-teen, /ˌeɪˈtiːn/"], audio: ["eighteen"] },
            { cells: ["19", "nineteen", ""], audio: ["nineteen"] },
            { cells: ["20", "twenty", "/ˈtwenti/"], audio: ["twenty"] },
            { cells: ["30", "thirty", "/ˈθɜːti/ — th глухой"], audio: ["thirty"] },
            { cells: ["40", "forty", "без буквы u: fort-y"], audio: ["forty"] },
            { cells: ["50", "fifty", "не «fivety»"], audio: ["fifty"] },
            { cells: ["60", "sixty", ""], audio: ["sixty"] },
            { cells: ["70", "seventy", ""], audio: ["seventy"] },
            { cells: ["80", "eighty", "буква t исчезает: /ˈeɪti/"], audio: ["eighty"] },
            { cells: ["90", "ninety", "буква e остаётся"], audio: ["ninety"] },
            { cells: ["100", "one hundred", "без -s: one hundred"], audio: ["one hundred"] },
          ],
        },
        {
          type: "paragraph",
          text: "Составные числа от 21 до 99: сначала десяток, потом единица, на письме — через дефис. 21 — twenty-one, 25 — twenty-five, 32 — thirty-two, 47 — forty-seven, 68 — sixty-eight, 84 — eighty-four. А вот круглые десятки пишутся слитно и без дефиса: twenty, thirty, forty.",
        },
        {
          type: "note",
          text: "Как говорить о возрасте. «Мне 25 лет» = I'm twenty-five. или I'm twenty-five years old. Нельзя сказать «I have twenty-five years» (как по-русски «у меня есть 25 лет») и нельзя «I'm twenty-five years» без old. В разговоре обычно просто I'm twenty-five. Вопросы о других: How old is he? — He's ten. («Сколько ему лет? — Ему десять.»); How old is she? — She's eight. («Сколько ей лет? — Ей восемь.»).",
        },
        {
          type: "note",
          text: "На что обратить внимание: 11 — eleven, 12 — twelve (их просто запоминают); 13–19 оканчиваются на -teen, причём ударение падает на последний слог: thirteen /ˌθɜːˈtiːn/, fifteen /ˌfɪfˈtiːn/, eighteen /ˌeɪˈtiːn/; 15 — fifteen, 50 — fifty (не fiveteen/fivety); 18 — eighteen (одна t), 80 — eighty (t исчезает); 40 — forty (без u), а 90 — ninety (e остаётся).",
        },
        {
          type: "note",
          text: "Произношение: three /θriː/ и thirteen, thirty начинаются с глухого /θ/ — язык между зубами, не «с» и не «т»; two /tuː/ — долгий /uː/; five /faɪv/ — звонкий /v/ в конце; six /sɪks/ — /ks/; eight /eɪt/ — gh не читается; twenty /ˈtwenti/ — ударение на первый слог.",
        },
        {
          type: "quiz",
          title: "Проверь себя: возраст и числа",
          questions: [
            {
              prompt: "Что означает How old are you?",
              options: ["Как тебя зовут?", "Сколько тебе лет?", "Откуда ты?", "Как дела?"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Мне двадцать пять»?",
              options: ["I have twenty-five years.", "I'm twenty-five.", "I'm twenty-five old years.", "I twenty-five."],
              correct: 1,
            },
            {
              prompt: "Как пишется 21 по-английски?",
              options: ["twenty one", "twenty-one", "twentyone", "twenthy-one"],
              correct: 1,
              explain: "Числа 21–99 пишутся через дефис: twenty-one, thirty-five.",
            },
            {
              prompt: "Как правильно пишется 40?",
              options: ["fourty", "forty", "foorty", "forti"],
              correct: 1,
              explain: "40 — forty, без буквы u.",
            },
            {
              prompt: "Как сказать «Ей десять лет»?",
              options: ["She's ten.", "She have ten years.", "Her is ten.", "She ten."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори числа",
          kind: "listen",
          duration: "~4 мин",
          body: "Нажимай 🔊 и повторяй числа. Особое внимание — «коварным»: eleven, twelve, thirteen, fifteen, eighteen, twenty, thirty, forty, fifty, eighty, ninety, one hundred.",
          audio: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fifteen", "eighteen", "twenty", "thirty", "forty", "fifty", "eighty", "ninety", "one hundred"],
          repeat: "Повтори каждое число 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши числа словами",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши числа словами по-английски: 1. 11  2. 12  3. 13  4. 15  5. 18  6. 20  7. 21  8. 25  9. 30  10. 40  11. 50  12. 100",
          answer: "1. eleven\n2. twelve\n3. thirteen\n4. fifteen\n5. eighteen\n6. twenty\n7. twenty-one\n8. twenty-five\n9. thirty\n10. forty\n11. fifty\n12. one hundred",
        },
        {
          id: "check-1",
          title: "Прочитай и переведи",
          kind: "check",
          duration: "~3 мин",
          body: "Прочитай предложения вслух, переведи их и проверь себя по ответу.\n1. I'm twenty-five.\n2. How old are you?\n3. She's thirty-two.\n4. He's eleven.\n5. How old is he?\n6. I'm eighteen years old.",
          answer: "1. Мне двадцать пять (лет).\n2. Сколько тебе/вам лет?\n3. Ей тридцать два (года).\n4. Ему одиннадцать (лет).\n5. Сколько ему лет?\n6. Мне восемнадцать лет.",
        },
        {
          id: "speak-1",
          title: "Расскажи о возрасте",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух 3 раза, подставляя свой возраст и возраст друга или подруги: I'm [возраст]. My friend is [возраст]. He's [возраст]. / She's [возраст]. How old are you? — I'm [возраст]. And you? Затем назови числа от 1 до 20 вслух без подсказки.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти числа 1–20 и десятки до 100, затем расскажи свой возраст и возраст друга. Через 3 дня напиши по памяти словами 5 чисел: 12, 18, 21, 40, 90 — и проверь себя. Через 7 дней повтори вопросы How old are you? / How old is he? / How old is she? и правило: «Мне 25 лет» — I'm twenty-five. (без have).",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-07",
      title: "Nice to meet you — приятно познакомиться",
      summary:
        "Nice to meet you! и ответ Nice to meet you too! / You too!, разница meet и see (Nice to meet you! — впервые, Nice to see you! — уже знакомы), обращение по имени и вежливые варианты It's nice to meet you.",
      blocks: [
        {
          type: "paragraph",
          text: "Когда вы с кем-то знакомитесь впервые, после имени говорят Nice to meet you! /ˌnaɪs tə ˈmiːt juː/ — «Очень приятно (познакомиться)!». Ответ не менее важен: Nice to meet you too! /ˌnaɪs tə ˈmiːt juː ˈtuː/ — «Мне тоже очень приятно!» или коротко You too! («Взаимно!»).",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["Nice to meet you!", "Очень приятно (познакомиться)!", "при первой встрече, после имени"], audio: ["Nice to meet you!"] },
            { cells: ["Nice to meet you too!", "Мне тоже очень приятно!", "ответ на Nice to meet you!"], audio: ["Nice to meet you too!"] },
            { cells: ["You too!", "Взаимно! / И тебе тоже!", "короткий разговорный ответ"], audio: ["You too!"] },
            { cells: ["It's nice to meet you.", "Очень приятно познакомиться.", "чуть более формально / нейтрально"], audio: ["It's nice to meet you."] },
            { cells: ["Nice to see you!", "Рад(а) тебя/вас видеть!", "при встрече со знакомыми (не в первый раз)"], audio: ["Nice to see you!"] },
            { cells: ["Nice to see you too!", "Я тоже рад(а) тебя/вас видеть!", "ответ на Nice to see you!"], audio: ["Nice to see you too!"] },
          ],
        },
        {
          type: "paragraph",
          text: "Образец диалога при знакомстве:",
        },
        {
          type: "list",
          items: [
            "— Hello! My name is Anna. What's your name?",
            "— Hi! I'm Tom. Nice to meet you, Anna.",
            "— Nice to meet you too, Tom.",
          ],
        },
        {
          type: "note",
          text: "Meet или see? На первом знакомстве говорят Nice to meet you! (meet /miːt/ — «знакомиться, встретить впервые»). Когда вы встречаете человека, которого уже знаете, говорят Nice to see you! (see /siː/ — «видеть»). Сравни: Nice to meet you, Tom. (мы только что познакомились) — Nice to see you, Tom! (мы давно знакомы, рады видеть друг друга).",
        },
        {
          type: "note",
          text: "Как отвечать. На Nice to meet you! отвечают Nice to meet you too! или коротко You too! Не просто «Nice to meet you!» — без too ответ звучит как эхо. Не путай You too! и Me too!: You too! = «Взаимно, и тебе тоже» (Nice to meet you! — Nice to meet you too! / You too!); Me too. = «Я тоже» (I'm fine. — Me too. / I like tea. — Me too.).",
        },
        {
          type: "note",
          text: "Обращение по имени. Если называешь имя собеседника, оно ставится в конце фразы, а перед ним — запятая: Nice to meet you, Anna. / Nice to see you, Tom! / Thank you, Anna. На письме запятая обязательна, а в речи имя выделяется паузой и чуть более высокой интонацией.",
        },
        {
          type: "note",
          text: "Произношение. Nice /naɪs/ — дифтонг /aɪ/; meet /miːt/ — долгий /iː/ (не «мит» коротко); see /siː/ — долгий /iː/; too /tuː/ — долгий /uː/ (не «ту» коротко); you /juː/ — в беглой речи после t: meet you /ˈmiːtʃuː/ (сливается, как будто «мичу»).",
        },
        {
          type: "quiz",
          title: "Проверь себя: Nice to meet you",
          questions: [
            {
              prompt: "Ты знакомишься с человеком впервые. Что сказать?",
              options: ["Nice to see you!", "Nice to meet you!", "Good night!", "How old are you?"],
              correct: 1,
            },
            {
              prompt: "Как ответить на Nice to meet you!?",
              options: ["Nice to meet you too!", "I'm fine, thanks.", "My name is Tom.", "You're welcome."],
              correct: 0,
            },
            {
              prompt: "Что сказать другу, которого давно не видел?",
              options: ["Nice to meet you!", "Nice to see you!", "How old are you?", "Goodbye!"],
              correct: 1,
              explain: "meet — при первом знакомстве, see — при встрече знакомых.",
            },
            {
              prompt: "Что значит You too! в ответ на Nice to meet you!?",
              options: ["Я тоже", "Взаимно!", "Спасибо!", "До свидания!"],
              correct: 1,
              explain: "Me too — «Я тоже» (I'm fine. — Me too.), а You too — «Взаимно, и тебе тоже».",
            },
            {
              prompt: "Какое предложение с обращением записано правильно?",
              options: ["Nice to meet you Anna.", "Nice to meet you, Anna.", "Nice to meet, you Anna.", "Nice to meet, Anna you."],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы знакомства",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за долготой: meet /miːt/, see /siː/, too /tuː/ — звуки тянутся. В конце фраз голос спокойно опускается.",
          audio: ["Nice to meet you!", "Nice to meet you too!", "You too!", "It's nice to meet you.", "Nice to see you!", "Nice to see you too!"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Восстанови диалог",
          kind: "write",
          duration: "~3 мин",
          body: "Перепиши диалог в тетрадь, вставив пропущенные слова:\n— Hello! My name ___ Anna. What's your name?\n— Hi! I'm Tom. Nice to ___ you, Anna.\n— Nice to meet you ___, Tom.\n— You ___!",
          answer: "— Hello! My name is Anna. What's your name?\n— Hi! I'm Tom. Nice to meet you, Anna.\n— Nice to meet you too, Tom.\n— You too!",
        },
        {
          id: "check-1",
          title: "Meet или see? Выбери реплику",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Ты впервые знакомишься с Анной. (a) Nice to meet you, Anna!  (b) Nice to see you, Anna!)\n2. Ты встретил старого друга в парке. (a) Nice to meet you!  (b) Nice to see you!)\n3. В ответ на Nice to meet you! (a) Nice to meet you too!  (b) I'm fine, thanks.)\n4. Друг говорит: I'm fine, thanks. And you? Ты хочешь сказать «Я тоже». (a) You too!  (b) Me too.)\n5. Как ответить на Nice to see you!? (a) Nice to see you too!  (b) Good night!)",
          answer: "1. a — Nice to meet you, Anna! (впервые)\n2. b — Nice to see you! (уже знакомы)\n3. a — Nice to meet you too!\n4. b — Me too. (Я тоже.)\n5. a — Nice to see you too!",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог знакомства целиком",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза, потом поменяй имена:\n— Hello! My name is Anna. What's your name?\n— Hi! I'm Tom. Nice to meet you, Anna.\n— Nice to meet you too, Tom.\nПотом представь, что встретил(а) старого друга: — Hi, Tom! Nice to see you! — Nice to see you too!",
        },
        {
          id: "teacher-1",
          title: "Познакомься с преподавателем по-английски",
          kind: "teacher",
          duration: "~3 мин",
          body: "Поздоровайся с преподавателем, назови своё имя, спроси его/её имя, скажи Nice to meet you! и ответь на его/её реплику. Попроси поправить произношение meet, see, too (долгие гласные) и интонацию.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух разницу между Nice to meet you! и Nice to see you! и приведи по два примера-ситуации. Через 3 дня разыграй диалог знакомства с другом или вслух и повтори ответы You too! и Me too. с примерами.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "introductions-08",
      title: "Прощание: Goodbye! Bye! See you!",
      summary:
        "Все основные прощания: Goodbye, Bye, Bye-bye, See you, See you later, See you tomorrow, Good night, Have a nice day, Take care — что когда говорить и как отвечать; полный диалог «приветствие — знакомство — прощание».",
      blocks: [
        {
          type: "paragraph",
          text: "Прощаний в английском много, и они различаются по ситуации и степени формальности — примерно как «до свидания», «пока», «увидимся», «спокойной ночи». Главное — выбрать подходящее по контексту и уметь ответить.",
        },
        {
          type: "table",
          headers: ["Прощание", "Перевод", "Когда говорить", "Ответ"],
          rows: [
            { cells: ["Goodbye!", "До свидания!", "нейтрально, официально", "Goodbye! / Bye!"], audio: ["Goodbye!"] },
            { cells: ["Bye!", "Пока!", "разговорно, почти везде", "Bye! / See you!"], audio: ["Bye!"] },
            { cells: ["Bye-bye!", "Пока-пока!", "мягко, с друзьями и детьми", "Bye-bye! / Bye!"], audio: ["Bye-bye!"] },
            { cells: ["See you!", "Увидимся!", "друзьям и знакомым", "See you! / Bye!"], audio: ["See you!"] },
            { cells: ["See you later!", "Увидимся позже!", "если встретитесь ещё сегодня", "See you! / OK, see you!"], audio: ["See you later!"] },
            { cells: ["See you tomorrow!", "До завтра!", "если увидитесь завтра", "See you tomorrow! / Bye!"], audio: ["See you tomorrow!"] },
            { cells: ["Good night!", "Спокойной ночи!", "перед сном", "Good night! / Sleep well!"], audio: ["Good night!"] },
            { cells: ["Have a nice day!", "Хорошего дня!", "пожелание при прощании днём", "Thanks, you too!"], audio: ["Have a nice day!"] },
            { cells: ["Take care!", "Береги себя! / Всего доброго!", "по-дружески, особенно надолго", "You too! / Thanks, you too!"], audio: ["Take care!"] },
          ],
        },
        {
          type: "note",
          text: "Goodbye или Bye? Goodbye! — нейтральное и более формальное прощание (с преподавателем, в официальной обстановке, с незнакомыми). Bye! — короткое разговорное, но вежливое: так можно прощаться почти с кем угодно. Bye-bye! звучит мягко, его часто говорят детям и близким; в деловой переписке лучше Bye! или Goodbye!.",
        },
        {
          type: "note",
          text: "See you… — «увидимся». See you later! («увидимся позже») говорят, если действительно встретитесь снова в тот же день; если человек уезжает и встретитесь нескоро, скажи Bye! / Goodbye! или Take care!. See you tomorrow! — «до завтра». Ответ на See you… — обычно See you! / OK, see you! / Bye!.",
        },
        {
          type: "note",
          text: "Good night! — только перед сном. Если ты уходишь вечером домой после уроков или из гостей, говори Goodbye! / Bye! / Have a nice evening! («Хорошего вечера!»), но не Good night!, если только человек не идёт спать.",
        },
        {
          type: "note",
          text: "Пожелания при прощании. Have a nice day! / Have a good day! — «Хорошего дня!»; в ответ: Thanks, you too! («Спасибо, и тебе/вам того же!»). Take care! — «Береги себя! / Всего доброго!» — тёплое, дружеское прощание, часто когда расстаются надолго. Sleep well! — «Спи хорошо!» — ответ на Good night!.",
        },
        {
          type: "note",
          text: "Произношение: Goodbye /ˌɡʊdˈbaɪ/ — ударение на втором слоге; tomorrow /təˈmɒrəʊ/ — ударение на второй слог; soon /suːn/; Take care /ˌteɪk ˈkeə/ — в care сочетание are читается /eə/; Have a nice day /həv ə naɪs ˈdeɪ/ — в беглой речи have звучит коротко /həv/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: прощание",
          questions: [
            {
              prompt: "Ты ложишься спать. Что сказать маме?",
              options: ["Goodbye!", "Good night!", "Have a nice day!", "See you tomorrow!"],
              correct: 1,
            },
            {
              prompt: "Продавец говорит тебе Have a nice day! Как ответить?",
              options: ["Thanks, you too!", "Nice to meet you too!", "I'm fine, thanks.", "Good night!"],
              correct: 0,
            },
            {
              prompt: "Как попрощаться с другом, с которым увидишься завтра?",
              options: ["See you tomorrow!", "Good morning!", "How old are you?", "You too!"],
              correct: 0,
            },
            {
              prompt: "Какое прощание самое нейтральное и официальное?",
              options: ["Bye-bye!", "Goodbye!", "See you later!", "Hey!"],
              correct: 1,
            },
            {
              prompt: "Что значит Take care!",
              options: ["Возьми машину!", "Береги себя! / Всего доброго!", "Осторожно, машина!", "Спасибо, тебе тоже!"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори прощания",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй каждое прощание 2–3 раза. Потом закрой список и вспомни, какие прощания подходят для: (1) сна, (2) друга, с которым увидишься завтра, (3) продавца, который пожелал хорошего дня.",
          audio: ["Goodbye!", "Bye!", "Bye-bye!", "See you!", "See you later!", "See you tomorrow!", "Good night!", "Have a nice day!", "Take care!"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Выбери подходящее прощание",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши, что скажешь в каждой ситуации (вариантов может быть несколько):\n1. Ты уходишь из класса и увидишься с друзьями завтра.\n2. Ты ложишься спать.\n3. Ты уходишь из магазина и хочешь пожелать продавцу хорошего дня.\n4. Ты прощаешься с преподавателем после урока (нейтрально/официально).\n5. Друг уезжает надолго, хочешь пожелать ему всего доброго.\n6. Ты уходишь с урока и увидишься с одноклассником через час.",
          answer: "1. See you tomorrow! / Bye!\n2. Good night!\n3. Have a nice day!\n4. Goodbye!\n5. Take care! / Bye! / Goodbye!\n6. See you later! / See you!",
        },
        {
          id: "check-1",
          title: "Дополни диалоги",
          kind: "check",
          duration: "~3 мин",
          body: "Напиши подходящий ответ на каждую реплику:\n1. — Have a nice day! — ___\n2. — See you tomorrow! — ___\n3. — Good night, Mum! — ___\n4. — Goodbye, Ms Brown! — ___\n5. — See you later! — ___",
          answer: "1. Thanks, you too!\n2. See you tomorrow! / Bye!\n3. Good night! / Sleep well!\n4. Goodbye!\n5. See you! / OK, see you!",
        },
        {
          id: "speak-1",
          title: "Полный диалог: приветствие — знакомство — прощание",
          kind: "speak",
          duration: "~4 мин",
          body: "Разыграй вслух весь диалог 3 раза, подставляя свои имена, страну и город:\n— Good morning! My name is Anna. What's your name?\n— Good morning! I'm Tom. Nice to meet you, Anna.\n— Nice to meet you too, Tom. Where are you from?\n— I'm from Russia. And you?\n— I'm from the USA.\n— OK, have a nice day! See you tomorrow!\n— Thanks, you too! Bye!",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~3 мин за подход",
          body: "Через 1 день назови по памяти 6 прощаний и ответы к ним, потом разыграй полный диалог знакомства из задания выше. Через 3 дня повтори диалог, заменив страну и время суток (например, вечером: Good evening! … Goodbye! Have a nice evening!). Через 7 дней проверь себя: Good night! — только перед сном, а See you later! — если скоро увидитесь.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
        {
          id: "teacher-1",
          title: "Разыграй диалог знакомства с преподавателем",
          kind: "teacher",
          duration: "~4 мин",
          body: "Поздоровайся, представься, спроси имя и страну, скажи Nice to meet you! и попрощайся по-английски. Попроси преподавателя оценить, насколько естественно звучат фразы и правильна ли интонация в вопросах.",
        },
      ],
    },
  ],
};
