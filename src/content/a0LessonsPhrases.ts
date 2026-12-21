// Урок уровня A0 к теме «Простые фразы для общения» (slug: "phrases", 8 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const PHRASES_LESSON: A0Lesson = {
  slug: "phrases",
  title: "Урок: простые фразы для общения",
  subtitle:
    "Полный курс по теме «Простые фразы для общения»: да / нет / хорошо, благодарность и ответ на неё, please / sorry / excuse me, «я не понимаю» и «я не знаю», просьбы повторить и говорить медленнее, как спросить значение и перевод слова, как сказать, что ты немного знаешь английский, и вежливые просьбы «Можно…?». Фразы с переводом и озвучкой, мини-диалоги, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "phrases-01",
      title: "Да, нет, хорошо: Yes. / No. / OK.",
      summary:
        "Yes, No, OK и вежливые варианты: Yes, please. / No, thanks. / Sure! / Of course! / All right. / Great! — как согласиться, вежливо отказаться и ответить на просьбу.",
      blocks: [
        {
          type: "paragraph",
          text: "Самые первые слова для общения — Yes /jes/ («да»), No /nəʊ/ («нет») и OK /ˌəʊˈkeɪ/ (okay — «хорошо, ладно»). Но простое «Yes. / No.» может звучать сухо или резко, поэтому в разговоре к ним почти всегда добавляют вежливые слова или используют короткие фразы согласия.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["Yes.", "Да.", "согласие (коротко)"], audio: ["Yes."] },
            { cells: ["No.", "Нет.", "отрицание (коротко)"], audio: ["No."] },
            { cells: ["OK. / Okay.", "Хорошо. / Ладно.", "согласие, «договорились» (разговорно, но вежливо)"], audio: ["OK."] },
            { cells: ["Yes, please.", "Да, пожалуйста.", "принять предложение: Tea? — Yes, please."], audio: ["Yes, please."] },
            { cells: ["No, thanks. / No, thank you.", "Нет, спасибо.", "вежливо отказаться: Coffee? — No, thanks."], audio: ["No, thanks."] },
            { cells: ["Sure!", "Конечно!", "согласие на просьбу: Can I ask a question? — Sure!"], audio: ["Sure!"] },
            { cells: ["Of course!", "Конечно!", "согласие, чуть более полное: Can I come in? — Of course!"], audio: ["Of course!"] },
            { cells: ["All right.", "Хорошо. / Ладно.", "согласие, нейтральное"], audio: ["All right."] },
            { cells: ["Great!", "Отлично!", "одобрение, радостное согласие"], audio: ["Great!"] },
          ],
        },
        {
          type: "list",
          items: [
            "— Tea? — Yes, please. / No, thanks.",
            "— Coffee? — No, thanks.",
            "— Can I ask a question? — Sure!",
            "— Let's go! — OK! / All right!",
            "— Are you a student? — Yes, I am. / No, I'm not.",
          ],
        },
        {
          type: "note",
          text: "Почему please и thanks важны. Простое Yes. или No. без добавления может звучать резко, особенно с незнакомыми и взрослыми. Сравни: — Tea? — Yes. (сухо) и — Tea? — Yes, please. (вежливо); — Coffee? — No. (резко) и — Coffee? — No, thanks. (вежливо). Yes, please. — согласие, No, thanks. — отказ; перепутать их нельзя.",
        },
        {
          type: "note",
          text: "OK, Sure, Of course и All right. OK / Okay — универсальное «хорошо, ладно», подходит почти везде; в строгом официальном письме лучше All right. или Of course. Sure! и Of course! — «Конечно!» — естественный ответ на просьбу (Can I ask a question? — Sure!). All right. — спокойное согласие («ладно»). Great! — «Отлично!» — когда ты рад(а) предложению или результату.",
        },
        {
          type: "note",
          text: "Ответы на вопросы с глаголом be. На вопрос Are you a student? отвечают коротко: Yes, I am. / No, I'm not. (а не «Yes, I do» — так отвечают на вопросы с do: Do you like tea? — Yes, I do.). На вопрос Is it a book? — Yes, it is. / No, it isn't. Запомни пары: am → I am / I'm not; is → it is / it isn't; are → they are / they aren't.",
        },
        {
          type: "note",
          text: "С отрицательными вопросами будь внимателен(льна): в английском отвечают по факту, а не по-русски. Aren't you a student? («Разве ты не студент?») — Yes, I am. («Нет, студент.») / No, I'm not. («Да, не студент.»). Если сомневаешься, отвечай полным коротким предложением Yes, I am. / No, I'm not. — тебя точно поймут.",
        },
        {
          type: "note",
          text: "Произношение: yes /jes/ — короткое /e/; no /nəʊ/ — дифтонг /əʊ/; OK /ˌəʊˈkeɪ/ — два звука, «оу-кей»; please /pliːz/ — долгий /iː/ и звонкий /z/ в конце; thanks /θæŋks/ — /θ/ язык между зубами; sure /ʃʊə/ (BrE); of course /əv ˈkɔːs/ — f в of звучит как /v/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: Yes, No, OK",
          questions: [
            {
              prompt: "Тебе предлагают чай, и ты хочешь согласиться. Что сказать?",
              options: ["No, thanks.", "Yes, please.", "No, thank you.", "You're welcome."],
              correct: 1,
            },
            {
              prompt: "Тебе предлагают кофе, но ты не хочешь. Как вежливо отказаться?",
              options: ["No, thanks.", "Yes, please.", "Sure!", "Of course!"],
              correct: 0,
            },
            {
              prompt: "Что ответить на «Can I ask a question?» (ты согласен)?",
              options: ["No, thanks.", "Sure!", "Good night!", "I'm fine."],
              correct: 1,
            },
            {
              prompt: "Что значит OK?",
              options: ["Хорошо, ладно", "Нет", "Спасибо", "Пожалуйста"],
              correct: 0,
            },
            {
              prompt: "Как ответить на «Are you a student?» (ты учишься)?",
              options: ["Yes, please.", "Yes, I do.", "Yes, I am.", "No, thanks."],
              correct: 2,
              explain: "С глаголом be отвечаем Yes, I am. / No, I'm not. А Yes, I do. — для вопросов с do: Do you like tea?",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори короткие ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 2–3 раза. Следи за звуками: please /pliːz/ (долгий /iː/ и звонкий /z/), thanks /θæŋks/ (/θ/ — язык между зубами), sure /ʃʊə/.",
          audio: ["Yes.", "No.", "OK.", "Yes, please.", "No, thanks.", "Sure!", "Of course!", "All right.", "Great!"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Выбери подходящий ответ",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши, что скажешь в каждой ситуации:\n1. — Tea? (ты хочешь чай)\n2. — Coffee? (ты не хочешь кофе)\n3. — Can I ask a question? (ты согласен)\n4. — Let's go! (ты согласен)\n5. — Are you a student? (ты учишься)\n6. — Is it a book? (это действительно книга)",
          answer: "1. Yes, please.\n2. No, thanks. / No, thank you.\n3. Sure! / Of course!\n4. OK! / All right!\n5. Yes, I am.\n6. Yes, it is.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи фразы на английский, затем проверь себя по ответу.\n1. Да, пожалуйста.\n2. Нет, спасибо.\n3. Хорошо.\n4. Конечно!\n5. Отлично!",
          answer: "1. Yes, please.\n2. No, thanks. / No, thank you.\n3. OK. / Okay. / All right.\n4. Sure! / Of course!\n5. Great!",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори каждый диалог вслух 3 раза, с естественной интонацией:\n1. — Tea? — Yes, please.\n2. — Coffee? — No, thanks.\n3. — Can I ask a question? — Sure!\n4. — Let's go! — OK!\n5. — Are you a student? — Yes, I am.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 6 фраз из таблицы (Yes, please. / No, thanks. / Sure! / Of course! / All right. / Great!) и придумай по одной ситуации к каждой. Через 3 дня разыграй вслух мини-диалоги из задания «Разыграй мини-диалоги» и повтори ответы Yes, I am. / No, I'm not.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-02",
      title: "Благодарность: Thank you! — You're welcome.",
      summary:
        "Thank you, Thanks, Thanks a lot, Thank you very much и ответы: You're welcome, That's OK, No problem, My pleasure. Разница You're welcome и Welcome!, звук /θ/ в thank.",
      blocks: [
        {
          type: "paragraph",
          text: "Спасибо по-английски говорят часто и по любому поводу: за помощь, за подарок, за ответ, за внимание. Есть несколько вариантов — от нейтрального Thank you! до дружеского Thanks a lot! — и целый набор ответов. Главное: на «спасибо» не отвечают словом «пожалуйста» из просьбы (please), для ответа есть свои фразы: You're welcome. / No problem! / That's OK.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["Thank you!", "Спасибо!", "вежливо, универсально"], audio: ["Thank you!"] },
            { cells: ["Thanks!", "Спасибо!", "проще, обычно с друзьями и в быту"], audio: ["Thanks!"] },
            { cells: ["Thanks a lot!", "Большое спасибо!", "дружелюбно, искренне"], audio: ["Thanks a lot!"] },
            { cells: ["Thank you very much!", "Огромное спасибо!", "формально, очень вежливо"], audio: ["Thank you very much!"] },
            { cells: ["You're welcome.", "Пожалуйста. / Не за что.", "стандартный ответ на спасибо"], audio: ["You're welcome."] },
            { cells: ["That's OK. / That's all right.", "Да не за что. / Всё в порядке.", "неформальный ответ на спасибо"], audio: ["That's OK."] },
            { cells: ["No problem!", "Без проблем! / Не за что!", "по-дружески, разговорно"], audio: ["No problem!"] },
            { cells: ["My pleasure.", "С удовольствием. / Мне приятно.", "вежливо, особенно в сервисе"], audio: ["My pleasure."] },
          ],
        },
        {
          type: "list",
          items: [
            "— Here you are. («Вот, возьмите.»)",
            "— Thank you!",
            "— You're welcome.",
            "— Can I have some water, please? — Sure. — Thanks a lot! — No problem!",
          ],
        },
        {
          type: "note",
          text: "You're welcome или Welcome! Не путай: You're welcome. /jɔː ˈwelkəm/ («Пожалуйста, не за что») — ответ на «спасибо». А Welcome! /ˈwelkəm/ без you're — «Добро пожаловать!» — говорят гостю при входе в дом, в город, в компанию. You're = You are; ударение падает на первый слог: /ˈwelkəm/.",
        },
        {
          type: "note",
          text: "Какое «спасибо» выбрать. Thanks! — короткое и универсальное, подходит в большинстве ситуаций, особенно с друзьями. Thank you! — чуть более вежливое и нейтральное: хорошо с незнакомыми, преподавателем, в магазине. Thanks a lot! — большое, искреннее, дружеское. Thank you very much! — формально и очень вежливо. В ответ на «спасибо» выбирай You're welcome. (нейтрально-вежливо), That's OK. (просто), No problem! (по-дружески), My pleasure. (приятно, вежливо).",
        },
        {
          type: "note",
          text: "Звук /θ/ в thank. thank /θæŋk/ начинается с глухого /θ/: кончик языка между зубами, без голоса и без взрыва, как в think /θɪŋk/, three /θriː/. Не говори «сэнк» или «танк» — это другие слова или бессмыслица. Потренируйся: thank — thanks — thank you — thanks a lot. Звук you /juː/ — долгий /uː/; welcome /ˈwelkəm/ — ударение на первый слог; pleasure /ˈpleʒə/ — /ʒ/ как в слове «жюри».",
        },
        {
          type: "note",
          text: "Here you are. Когда тебе что-то дают или подают, говорят Here you are. — «Вот, пожалуйста / вот, держи». Ответ: Thank you! / Thanks! и NO «You're welcome» (это ведь тебе дают, а не ты). В ответ на «спасибо» уже человек скажет You're welcome.",
        },
        {
          type: "quiz",
          title: "Проверь себя: благодарность",
          questions: [
            {
              prompt: "Что сказать, когда тебе помогли?",
              options: ["Thank you!", "Excuse me!", "Good night!", "No, thanks."],
              correct: 0,
            },
            {
              prompt: "Как ответить на «Thank you!»?",
              options: ["Yes, please.", "You're welcome.", "No, thanks.", "Goodbye!"],
              correct: 1,
            },
            {
              prompt: "Что значит No problem! в ответ на благодарность?",
              options: ["Без проблем! / Не за что!", "Нет проблем, я занят.", "Извините.", "Нет, спасибо."],
              correct: 0,
            },
            {
              prompt: "Что означает отдельное слово Welcome!?",
              options: ["Пожалуйста (ответ на спасибо).", "Добро пожаловать!", "До свидания!", "Спасибо!"],
              correct: 1,
              explain: "You're welcome. — «Пожалуйста / не за что», а Welcome! — «Добро пожаловать!».",
            },
            {
              prompt: "Какой звук в начале слова thank?",
              options: ["/θ/", "/s/", "/t/", "/ð/"],
              correct: 0,
              explain: "thank /θæŋk/: кончик языка между зубами, без голоса.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори «спасибо» и ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 2–3 раза. Особое внимание — звуку /θ/ в thank: язык между зубами. Следи за ударением в You're welcome /jɔː ˈwelkəm/.",
          audio: ["Thank you!", "Thanks!", "Thanks a lot!", "Thank you very much!", "You're welcome.", "That's OK.", "No problem!", "My pleasure."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Восстанови диалоги",
          kind: "write",
          duration: "~4 мин",
          body: "Допиши пропущенные реплики в тетради:\n1. — Here you are. — ___! (ты благодаришь)\n2. — Thanks a lot! — ___ (ты отвечаешь: «Не за что»)\n3. — Thank you very much! — ___ (вежливый ответ)\n4. — Can I have some water, please? — Sure. — ___! (ты благодаришь)\n5. — Thank you! — ___ (по-дружески: «Без проблем»)",
          answer: "1. Thank you! / Thanks!\n2. You're welcome. / No problem! / That's OK.\n3. You're welcome. / My pleasure.\n4. Thanks a lot! / Thank you!\n5. No problem! / You're welcome.",
        },
        {
          id: "check-1",
          title: "Переведи и проверь себя",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи на английский, затем проверь себя по ответу.\n1. Спасибо!\n2. Большое спасибо!\n3. Пожалуйста (ответ на спасибо).\n4. Не за что! / Без проблем!\n5. Добро пожаловать!",
          answer: "1. Thank you! / Thanks!\n2. Thanks a lot! / Thank you very much!\n3. You're welcome.\n4. No problem! / You're welcome. / That's OK.\n5. Welcome! (а «пожалуйста, не за что» — You're welcome.)",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог с благодарностью",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— Can I have some water, please?\n— Sure. Here you are.\n— Thank you very much!\n— You're welcome.\nЗатем ответь на Thank you! разными способами: You're welcome. → No problem! → That's OK. → My pleasure.",
        },
        {
          id: "teacher-1",
          title: "Скажи «спасибо» преподавателю",
          kind: "teacher",
          duration: "~2 мин",
          body: "Скажи преподавателю вслух: Thank you very much! / Thanks a lot! — и попроси проверить звук /θ/ в слове thank (язык между зубами, не «с» и не «т») и ударение в слове welcome. Потом ответь на его/её Thank you! фразой You're welcome.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 4 варианта «спасибо» и 4 варианта ответа на него, приведи по одной ситуации к каждому. Через 3 дня разыграй вслух диалог из задания «Разыграй диалог» и повтори разницу You're welcome. — Welcome! (Добро пожаловать!).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-03",
      title: "Please, Sorry, Excuse me — три разные «вежливости»",
      summary:
        "Please — «пожалуйста» в просьбе, Sorry — извинение за ошибку, Excuse me — оклик к незнакомому человеку, You're welcome — ответ на спасибо. Разбираем, что и когда говорить, и типичные ошибки.",
      blocks: [
        {
          type: "paragraph",
          text: "В русском языке слово «извините» и «пожалуйста» используются в разных ситуациях, и в английском для них есть разные слова. Их часто путают, поэтому запомни простую схему: Please — только в просьбе; Sorry — когда ты виноват(а) или ошибся(лась); Excuse me — когда хочешь обратиться к незнакомому человеку; You're welcome — только ответ на «спасибо».",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить", "Пример"],
          rows: [
            { cells: ["Please.", "Пожалуйста (в просьбе).", "в конце или начале просьбы", "Can I have some water, please? / Yes, please."], audio: ["Please."] },
            { cells: ["Sorry. / I'm sorry.", "Извините. / Простите. (за ошибку, проступок)", "ты опоздал(а), толкнул(а), что-то не так сделал(а)", "Sorry, I'm late. / Sorry!"], audio: ["Sorry, I'm late."] },
            { cells: ["Excuse me.", "Извините… (оклик, чтобы обратиться)", "хочешь спросить у незнакомца, пройти, привлечь внимание", "Excuse me, can I ask a question?"], audio: ["Excuse me."] },
            { cells: ["You're welcome.", "Пожалуйста. / Не за что.", "ОТВЕТ на «спасибо» (не на просьбу!)", "— Thank you! — You're welcome."], audio: ["You're welcome."] },
          ],
        },
        {
          type: "paragraph",
          text: "Как выбирать между Sorry и Excuse me? Смотри на ситуацию:",
        },
        {
          type: "list",
          items: [
            "Ты опоздал(а) на урок: Sorry, I'm late. (твоя вина — Sorry).",
            "Ты нечаянно наступил(а) кому-то на ногу: Sorry! (твоя вина — Sorry).",
            "Ты хочешь спросить у прохожего время или пройти сквозь толпу: Excuse me, what time is it? / Excuse me! (ты ни в чём не виноват(а) — Excuse me).",
            "Ты хочешь задать вопрос преподавателю: Excuse me, can I ask a question? (привлечь внимание — Excuse me).",
            "Тебе подарили подарок, ты благодаришь: Thank you! — в ответ слышишь: You're welcome. (ответ на спасибо).",
          ],
        },
        {
          type: "note",
          text: "Типичные ошибки. Не отвечай Please. на Thank you! — это ошибка; правильный ответ: You're welcome. / No problem! Не говори Excuse me. вместо Sorry., если ты опоздал(а) или виноват(а). Не говори Sorry., когда просто хочешь спросить у незнакомца дорогу, — здесь нужно Excuse me. И не говори You're welcome. в ответ на просьбу (Can I have water? — это не «спасибо», тут отвечают Sure. / Here you are.).",
        },
        {
          type: "note",
          text: "Дословно эти фразы переводятся иначе: Please — «будьте добры / пожалуйста»; Sorry — «сожалею»; Excuse me — «извините меня» (excuse /ɪkˈskjuːz/ — «извинять»); You're welcome — «вы желанны». Поэтому не переводи их слово в слово, а запоминай ситуацию целиком.",
        },
        {
          type: "note",
          text: "Произношение: please /pliːz/ — долгий /iː/ и звонкий /z/ в конце; sorry /ˈsɒri/ — ударение на первый слог; excuse /ɪkˈskjuːz/ — ударение на второй слог (не «эскьюз» с ударением на первый); welcome /ˈwelkəm/ — ударение на первый слог; late /leɪt/ — дифтонг /eɪ/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: please, sorry, excuse me",
          questions: [
            {
              prompt: "Ты опоздал(а) на встречу. Что сказать?",
              options: ["Sorry, I'm late.", "You're welcome.", "Please, I'm late.", "Thank you, I'm late."],
              correct: 0,
            },
            {
              prompt: "Ты хочешь обратиться к незнакомцу и спросить время. С чего начать?",
              options: ["Excuse me, …", "Sorry, I'm late.", "No, thanks.", "You're welcome."],
              correct: 0,
              explain: "Excuse me — чтобы привлечь внимание и обратиться к незнакомому человеку.",
            },
            {
              prompt: "Как вежливо попросить воды?",
              options: ["Can I have some water, please?", "Water, thank you.", "You're welcome, water.", "Some water, sorry."],
              correct: 0,
            },
            {
              prompt: "Что ответить на Thank you!?",
              options: ["Please.", "You're welcome.", "Excuse me.", "Sorry."],
              correct: 1,
            },
            {
              prompt: "Что из этого — извинение за реальную ошибку?",
              options: ["Please.", "Sorry.", "Excuse me.", "You're welcome."],
              correct: 1,
              explain: "Sorry — извинение за ошибку или проступок; Excuse me — оклик, чтобы обратиться к человеку.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вежливые фразы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 2–3 раза. Следи за ударением: sorry /ˈsɒri/, excuse /ɪkˈskjuːz/, welcome /ˈwelkəm/, please /pliːz/.",
          audio: ["Please.", "Sorry!", "I'm sorry.", "Excuse me.", "You're welcome.", "Can I have some water, please?", "Excuse me, can I ask a question?", "Sorry, I'm late."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь please, sorry, excuse me или you're welcome",
          kind: "write",
          duration: "~4 мин",
          body: "Впиши подходящую фразу в каждый диалог:\n1. — Can I have some water, ___? — Sure. Here you are.\n2. — ___, I'm late. — That's OK.\n3. — ___! Where is the bank? — Sorry, I don't know.\n4. — Thank you! — ___\n5. — Hello! Can I ask a question? — Sure! — Thank you. — ___",
          answer: "1. please — Can I have some water, please?\n2. Sorry — Sorry, I'm late.\n3. Excuse me — Excuse me! Where is the bank?\n4. You're welcome.\n5. You're welcome. / No problem!",
        },
        {
          id: "check-1",
          title: "Выбери правильную фразу",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери подходящий вариант и проверь себя по ответу.\n1. Ты нечаянно наступил(а) человеку на ногу. (Sorry! / Excuse me!)\n2. Ты хочешь спросить у незнакомца время. (Excuse me, what time is it? / Sorry, what time is it?)\n3. Ты просишь чашку чая. (A cup of tea, please. / A cup of tea, sorry.)\n4. Тебе сказали Thank you! Ты отвечаешь. (You're welcome. / Please.)\n5. Ты опоздал(а) на урок. (Sorry, I'm late. / Excuse me, I'm late.)",
          answer: "1. Sorry! — извинение за ошибку.\n2. Excuse me, what time is it? — оклик к незнакомцу.\n3. A cup of tea, please. — please в просьбе.\n4. You're welcome. — ответ на спасибо.\n5. Sorry, I'm late. — извинение за опоздание.",
        },
        {
          id: "speak-1",
          title: "Разыграй ситуации",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори каждую ситуацию вслух 3 раза:\n1. Обратись к прохожему: Excuse me, can I ask a question?\n2. Извинись за опоздание: Sorry, I'm late.\n3. Попроси воды: Can I have some water, please?\n4. Ответь на благодарность: You're welcome.\n5. Поблагодари и ответь: — Thank you! — You're welcome.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух, когда говорят Please, Sorry, Excuse me и You're welcome, и приведи по одному примеру. Через 3 дня разыграй ситуации из задания «Разыграй ситуации» без подсказки. Через 7 дней проверь себя по ошибкам: Please — не ответ на спасибо; Sorry — за ошибку; Excuse me — оклик к незнакомцу.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-04",
      title: "Я не понимаю / Я не знаю: I don't understand. / I don't know.",
      summary:
        "Фразы-выручалочки: I don't understand. (Я не понимаю.) и I don't know. (Я не знаю.), вежливые варианты Sorry, I don't…, I'm not sure., Maybe., Present Simple с don't, немая k в know.",
      blocks: [
        {
          type: "paragraph",
          text: "Если ты не понял(а) иностранца, не бойся честно об этом сказать: I don't understand. /aɪ dəʊnt ˌʌndəˈstænd/ — «Я не понимаю.» А если не знаешь ответа на вопрос — I don't know. /aɪ dəʊnt ˈnəʊ/ — «Я не знаю.» Это две самые полезные фразы для начинающего: они вежливые, простые и сразу дают собеседнику понять, что делать дальше.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["I don't understand.", "Я не понимаю.", "не понял(а) смысла слов или речи"], audio: ["I don't understand."] },
            { cells: ["Sorry, I don't understand.", "Извините, я не понимаю.", "вежливее, с незнакомыми"], audio: ["Sorry, I don't understand."] },
            { cells: ["I don't understand you.", "Я вас не понимаю.", "обращение к собеседнику"], audio: ["I don't understand you."] },
            { cells: ["I don't know.", "Я не знаю.", "не знаешь ответа на вопрос"], audio: ["I don't know."] },
            { cells: ["Sorry, I don't know.", "Извините, я не знаю.", "вежливее"], audio: ["Sorry, I don't know."] },
            { cells: ["I'm not sure.", "Я не уверен(а).", "мягкое «не знаю», сомневаешься"], audio: ["I'm not sure."] },
            { cells: ["Maybe.", "Может быть.", "не уверен(а), возможно"], audio: ["Maybe."] },
          ],
        },
        {
          type: "list",
          items: [
            "— Excuse me, where is the bank? — Sorry, I don't know.",
            "— Do you understand? — Sorry, I don't understand you. Can you repeat, please?",
            "— Are you a student? — I'm not sure. Maybe.",
          ],
        },
        {
          type: "note",
          text: "Understand или know? Understand /ˌʌndəˈstænd/ — «понимать» (понял(а) смысл, слова, речь); know /nəʊ/ — «знать» (знаешь факт, ответ, человека). Сравни: I don't understand you. — «Я тебя не понимаю (твои слова)». I don't know. — «Я не знаю (ответа)». В разговоре о языке чаще нужно understand: I don't understand English well. — «Я не очень хорошо понимаю по-английски».",
        },
        {
          type: "note",
          text: "Грамматика: I don't = I do not. Отрицание строится так: I + don't (do not) + глагол: I don't understand. / I don't know. Нельзя сказать «I not understand» или «I no know». В разговорной речи don't звучит коротко: /dəʊnt/. Сокращение на письме — don't, полная форма — do not (чуть более официально).",
        },
        {
          type: "note",
          text: "Тон и вежливость. Голая фраза I don't understand. без «Sorry» может прозвучать суховато, поэтому с незнакомыми лучше говорить Sorry, I don't understand. или I'm sorry, I don't understand. Если ты не понял(а) одно слово, можно переспросить (подробнее — в разделе 5): Sorry? / Can you repeat, please?",
        },
        {
          type: "note",
          text: "Произношение: understand /ˌʌndəˈstænd/ — главное ударение на последний слог «stand» (три слога: un-der-STAND); don't /dəʊnt/ — дифтонг /əʊ/; know /nəʊ/ — первая буква k не читается (не «кноу»); sure /ʃʊə/ (BrE) — «шуэ»; maybe /ˈmeɪbi/ — ударение на первый слог. I'm not sure /aɪm nɒt ˈʃʊə/ — в беглой речи t в not может сливаться, но пиши и произноси отчётливо.",
        },
        {
          type: "quiz",
          title: "Проверь себя: не понимаю / не знаю",
          questions: [
            {
              prompt: "Как сказать «Я не понимаю»?",
              options: ["I don't know.", "I don't understand.", "I'm not sure.", "No, thanks."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я не знаю»?",
              options: ["I don't understand.", "I don't know.", "I'm late.", "Not bad."],
              correct: 1,
            },
            {
              prompt: "Что значит I don't?",
              options: ["I do not", "I is not", "I am not", "I have not"],
              correct: 0,
            },
            {
              prompt: "Какое предложение записано правильно?",
              options: ["I'm not sure.", "I not sure.", "I'm not sure's.", "I amn't sure."],
              correct: 0,
              explain: "I'm not sure. — «Я не уверен(а)»: I'm = I am, без артикля и без лишних окончаний.",
            },
            {
              prompt: "В каком слове первая буква не читается?",
              options: ["understand", "know", "maybe", "sorry"],
              correct: 1,
              explain: "know /nəʊ/ — буква k в начале немая.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы-выручалочки",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за ударением: understand /ˌʌndəˈstænd/ — главное ударение на последний слог, know /nəʊ/ — без «к» в начале, maybe /ˈmeɪbi/ — первый слог громче.",
          audio: ["I don't understand.", "Sorry, I don't understand.", "I don't understand you.", "I don't know.", "Sorry, I don't know.", "I'm not sure.", "Maybe."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь understand или know",
          kind: "write",
          duration: "~3 мин",
          body: "Допиши в предложения глагол understand или know:\n1. Sorry, I don't ___. — Я не знаю.\n2. I don't ___. — Я не понимаю.\n3. Sorry, I don't ___ you. — Я вас не понимаю.\n4. — What's his name? — Sorry, I don't ___.\n5. — What's this in English? — Sorry, I don't ___.",
          answer: "1. know — Sorry, I don't know.\n2. understand — I don't understand.\n3. understand — Sorry, I don't understand you.\n4. know — Sorry, I don't know.\n5. know — Sorry, I don't know.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи фразы на английский и проверь себя по ответу.\n1. Я не понимаю.\n2. Я не знаю.\n3. Извините, я не понимаю.\n4. Я не уверен(а).\n5. Может быть.",
          answer: "1. I don't understand.\n2. I don't know.\n3. Sorry, I don't understand.\n4. I'm not sure.\n5. Maybe.",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалоги вслух по 3 раза:\n1. — Excuse me, where is the bank? — Sorry, I don't know.\n2. — Do you understand? — Sorry, I don't understand. Can you repeat, please?\n3. — Are you a student? — I'm not sure. Maybe.\nСледи за интонацией: I don't know. — спокойно, с опускающимся голосом.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти фразы (I don't understand. / I don't know. / Sorry, I don't understand. / I'm not sure. / Maybe.) и объясни разницу между understand и know. Через 3 дня разыграй мини-диалоги из задания «Разыграй мини-диалоги» и повтори правило: I don't = I do not + глагол.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-05",
      title: "Прошу повторить и говорить помедленнее",
      summary:
        "Sorry? / Pardon? — переспросить; Can/Could you repeat, please?; Can you speak more slowly, please?; Can you say it again, please?; Can you spell it, please? — вежливые просьбы и как на них отвечать.",
      blocks: [
        {
          type: "paragraph",
          text: "Когда собеседник говорит слишком быстро или ты не расслышал(а) слово, не кивай вежливо, делая вид, что всё понял(а), — переспроси! В английском для этого есть короткие и вежливые фразы. Начни с простого Sorry? или Pardon? — и добавь просьбу повторить или говорить медленнее.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["Sorry? / Pardon?", "Извините? / Что? (переспросить)", "не расслышал(а) — голос идёт вверх"], audio: ["Sorry?", "Pardon?"] },
            { cells: ["Can you repeat, please?", "Можете повторить, пожалуйста?", "нейтрально"], audio: ["Can you repeat, please?"] },
            { cells: ["Can you repeat that, please?", "Повторите это, пожалуйста?", "естественнее, с «это»"], audio: ["Can you repeat that, please?"] },
            { cells: ["Could you repeat that, please?", "Не могли бы вы повторить это?", "более вежливо, с незнакомыми"], audio: ["Could you repeat that, please?"] },
            { cells: ["Can you speak more slowly, please?", "Говорите помедленнее, пожалуйста.", "собеседник говорит слишком быстро"], audio: ["Can you speak more slowly, please?"] },
            { cells: ["Can you say it again, please?", "Скажите это ещё раз, пожалуйста.", "ещё раз повторить"], audio: ["Can you say it again, please?"] },
            { cells: ["Can you spell it, please?", "Продиктуйте по буквам, пожалуйста.", "нужно записать слово, имя, email"], audio: ["Can you spell it, please?"] },
          ],
        },
        {
          type: "list",
          items: [
            "— My name is Ryabinin. — Sorry? — Ryabinin. — Can you spell it, please? — R-Y-A-B-I-N-I-N.",
            "— Your room is 405. — Sorry? Can you repeat, please? — Room 405. — Thank you!",
            "— Do you understand? — Sorry, I don't understand. Can you speak more slowly, please?",
          ],
        },
        {
          type: "note",
          text: "«Повторить» и «сказать ещё раз». Repeat /rɪˈpiːt/ — «повторить (то, что уже сказали)»: Can you repeat, please? / Could you repeat that, please? Say it again /seɪ ɪt əˈɡen/ — «скажи это ещё раз»: Can you say it again, please? Оба варианта вежливые, в разговоре взаимозаменяемы. «Repeat» — правильный глагол («repeat a word»), но не говори просто «Repeat!» — это звучит как приказ; добавляй вежливое Can/Could you…, please?",
        },
        {
          type: "note",
          text: "Can you… или Could you…? Оба варианта правильные и вежливые. Could you… звучит чуть мягче и формальнее — хорошо с незнакомыми, преподавателем, старшими. Can you… — нормально с ровесниками и в кругу друзей. В конце просьбы всегда уместно please, а голос вверх: Can you repeat, please?",
        },
        {
          type: "note",
          text: "Как переспросить и как НЕ надо. Вежливо: Sorry? / Pardon? / Excuse me? (голос вверх). Грубо: What? («Что?!»), Repeat! (приказ), а также молчать и кивать. Pardon? /ˈpɑːdn/ — британский вариант (чуть более формальный), Sorry? — универсальный и очень частый в Британии; в разговорной речи нормальны оба варианта.",
        },
        {
          type: "note",
          text: "Что ответить, если просят повторить. Sure! / Of course! / OK, all right. — «Конечно!» — и повтори сказанное чуть медленнее и чётче. Если просят говорить медленнее: Sure, no problem.",
        },
        {
          type: "note",
          text: "Произношение: repeat /rɪˈpiːt/ — ударение на второй слог, долгий /iː/; slowly /ˈsləʊli/ — ударение на первый слог; could /kʊd/ — буква l не читается (как в would, should); again /əˈɡen/ — ударение на второй слог; spell /spel/ — короткое /e/; pardon /ˈpɑːdn/ — «па-дн», r в британском не произносится.",
        },
        {
          type: "quiz",
          title: "Проверь себя: переспросить и повторить",
          questions: [
            {
              prompt: "Ты не расслышал(а), что сказал собеседник. Как вежливо переспросить?",
              options: ["Sorry?", "Goodbye!", "No, thanks.", "You're welcome."],
              correct: 0,
            },
            {
              prompt: "Как попросить говорить помедленнее?",
              options: ["Can you speak more slowly, please?", "Can you repeat, please?", "Can you spell it, please?", "Can I have some water, please?"],
              correct: 0,
            },
            {
              prompt: "Что значит Can you spell it, please?",
              options: ["Повторите, пожалуйста.", "Продиктуйте по буквам, пожалуйста.", "Говорите медленнее, пожалуйста.", "Скажите это громче, пожалуйста."],
              correct: 1,
            },
            {
              prompt: "Какая фраза звучит грубо?",
              options: ["Sorry?", "Pardon?", "What?", "Could you repeat that, please?"],
              correct: 2,
              explain: "What? звучит резко; вежливо переспрашивают Sorry? / Pardon? или Can you repeat, please?",
            },
            {
              prompt: "Как ответить на просьбу Can you repeat, please?",
              options: ["Sure!", "No, thanks.", "You're welcome.", "I'm ten."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори просьбы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за интонацией вопроса (голос вверх) и за произношением: repeat /rɪˈpiːt/, slowly /ˈsləʊli/, could /kʊd/ (l не читается), again /əˈɡen/.",
          audio: ["Sorry?", "Pardon?", "Can you repeat, please?", "Could you repeat that, please?", "Can you speak more slowly, please?", "Can you say it again, please?", "Can you spell it, please?"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Собери фразы из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова по порядку, чтобы получились вежливые просьбы. Запиши предложения в тетрадь:\n1. please / you / Can / repeat / ?\n2. slowly / speak / more / you / Can / please / ?\n3. again / you / Can / say / it / please / ?\n4. spell / you / Could / it / please / ?\n5. that / repeat / you / Could / please / ?",
          answer: "1. Can you repeat, please?\n2. Can you speak more slowly, please?\n3. Can you say it again, please?\n4. Could you spell it, please?\n5. Could you repeat that, please?",
        },
        {
          id: "check-1",
          title: "Выбери подходящую реплику",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Ты не расслышал(а) имя собеседника. (Pardon? / Thank you! / No, thanks.)\n2. Собеседник говорит слишком быстро. (Can you speak more slowly, please? / Can you spell it, please? / Goodbye!)\n3. Нужно записать слово по буквам. (Can you spell it, please? / Can you speak more slowly, please? / Nice to meet you!)\n4. Тебя просят повторить. Ты соглашаешься. (Sorry? / Sure! / I don't know.)\n5. Какая просьба самая вежливая? (Could you repeat that, please? / Repeat! / What?)",
          answer: "1. Pardon? (или Sorry?)\n2. Can you speak more slowly, please?\n3. Can you spell it, please?\n4. Sure! (или Of course!)\n5. Could you repeat that, please?",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги",
          kind: "speak",
          duration: "~4 мин",
          body: "Проговори диалоги вслух по 2–3 раза:\n1. — My name is Ryabinin. — Sorry? — Ryabinin. — Can you spell it, please? — R-Y-A-B-I-N-I-N. — Thank you!\n2. — Your room is 405. — Sorry? Can you repeat, please? — Room 405. — Thank you!\n3. — Do you understand? — Sorry, I don't understand. Can you speak more slowly, please?",
        },
        {
          id: "teacher-1",
          title: "Попроси преподавателя говорить быстрее",
          kind: "teacher",
          duration: "~3 мин",
          body: "Попроси преподавателя сказать пару фраз в быстром темпе, а ты вежливо переспроси: Sorry? / Can you repeat, please? / Can you speak more slowly, please? / Can you spell it, please? Попроси поправить интонацию (голос вверх в конце) и произношение could, repeat, slowly.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 5 просьб из таблицы и ответы на них (Sure! / Of course!). Через 3 дня разыграй мини-диалоги из задания «Разыграй мини-диалоги» и потренируй вежливое переспрашивание: Sorry? / Pardon? / Could you repeat that, please?",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-06",
      title: "Как сказать по-английски? Что значит это слово?",
      summary:
        "How do you say … in English? — Book. What does … mean? — It means …; How do you pronounce it? Can you spell it? — учебные вопросы, которые помогают узнавать новые слова.",
      blocks: [
        {
          type: "paragraph",
          text: "Эти две фразы — главные инструменты того, кто учит язык: How do you say … in English? («Как сказать … по-английски?») и What does … mean? («Что значит …?»). С ними ты можешь спрашивать о любом незнакомом слове и постепенно пополнять словарь без переводчика.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["How do you say «книга» in English?", "Как сказать «книга» по-английски?", "спрашиваешь перевод слова с русского"], audio: ["How do you say it in English?"] },
            { cells: ["What's the English word for «книга»?", "Как будет «книга» по-английски?", "другой вариант того же вопроса"], audio: ["What's the English word for it?"] },
            { cells: ["What does «apple» mean?", "Что значит «apple»?", "спрашиваешь значение английского слова"], audio: ["What does apple mean?"] },
            { cells: ["How do you pronounce it?", "Как это произносится?", "нужно узнать произношение"], audio: ["How do you pronounce it?"] },
            { cells: ["Can you spell it, please?", "Как это пишется по буквам?", "нужно узнать написание"], audio: ["Can you spell it, please?"] },
            { cells: ["It's «book». / You say «book».", "Это «book». / Говорят «book».", "ответ на вопрос о переводе"], audio: ["It's book.", "You say book."] },
            { cells: ["It means «яблоко».", "Это значит «яблоко».", "ответ на вопрос о значении"], audio: ["It means apple."] },
          ],
        },
        {
          type: "list",
          items: [
            "— How do you say «книга» in English? — Book.",
            "— How do you spell it? — B-O-O-K.",
            "— How do you pronounce it? — /bʊk/.",
            "— What does «apple» mean? — It means «яблоко».",
          ],
        },
        {
          type: "note",
          text: "Запомни формулы целиком. How do you say … in English? — «Как ты/вы говоришь/говорите … по-английски?» (не «How say…», не «How to say…» в разговорной речи). What does … mean? — «Что значит …?»: здесь обязательно does, потому что речь о слове «оно» (he/she/it → does). Что ответить: на первый вопрос — It's «book». / You say «book». / We say «book». («Это „book“ / говорят „book“»); на второй — It means «яблоко». («Это значит „яблоко“»).",
        },
        {
          type: "note",
          text: "Слово, о котором спрашиваешь, ставят в середину вопроса: How do you say «книга» in English? / What does «apple» mean? / How do you spell «book»? В конце можно добавить please — вежливее: How do you say «книга» in English, please? / What does «apple» mean, please?",
        },
        {
          type: "note",
          text: "Ещё полезные фразы для изучения слов: How do you pronounce it? — «Как это произнести?» (pronounce /prəˈnaʊns/ — ударение на второй слог); Can you spell it, please? — «Как это пишется по буквам?» (о написании — из раздела 5); What's «яблоко» in English? — разговорный вариант «Как „яблоко“ по-английски?». И не забывай: если не понял(а) ответ — переспроси: Sorry? Can you repeat, please?",
        },
        {
          type: "note",
          text: "Произношение: say /seɪ/ — дифтонг /eɪ/; mean /miːn/ — долгий /iː/; does /dʌz/ — краткое /ʌ/ и звонкое /z/; pronounce /prəˈnaʊns/ — ударение на второй слог, в конце /aʊns/; word /wɜːd/ — долгий /ɜː/; English /ˈɪŋɡlɪʃ/ — ударение на первый слог, /ɡ/ после /ŋ/ произносится.",
        },
        {
          type: "quiz",
          title: "Проверь себя: как сказать и что значит",
          questions: [
            {
              prompt: "Ты хочешь узнать, как сказать «книга» по-английски. Что спросишь?",
              options: ["How do you say «книга» in English?", "What does «книга» mean?", "How do you pronounce «book»?", "Where are you from?"],
              correct: 0,
            },
            {
              prompt: "Как спросить, что значит слово apple?",
              options: ["What does apple mean?", "What apple means?", "How do you say apple?", "What does apple say?"],
              correct: 0,
            },
            {
              prompt: "Что ответить на How do you say «книга» in English?",
              options: ["It's «book». / Book.", "It means «книга».", "B-O-O-K.", "I'm fine, thanks."],
              correct: 0,
            },
            {
              prompt: "Что ответить на What does «apple» mean?",
              options: ["It's apple.", "It means «яблоко».", "You say apple.", "A-P-P-L-E."],
              correct: 1,
            },
            {
              prompt: "Как спросить, как слово произносится?",
              options: ["How do you pronounce it?", "How do you say it?", "What does it mean?", "How do you spell it?"],
              correct: 0,
              explain: "How do you pronounce it? — о произношении; How do you spell it? — о написании по буквам; What does it mean? — о значении.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори учебные вопросы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за does /dʌz/ (звонкое /z/), mean /miːn/, pronounce /prəˈnaʊns/. Вопрос «How do you say… in English?» строй по образцу: How do you say «apple» in English? — Apple.",
          audio: ["How do you say it in English?", "What does it mean?", "What does apple mean?", "How do you pronounce it?", "How do you spell it, please?", "It's book.", "You say book.", "It means apple."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Собери вопросы из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова по порядку и запиши вопросы в тетрадь:\n1. say / do / How / you / «book» / in English / ?\n2. does / What / «apple» / mean / ?\n3. pronounce / you / How / do / it / ?\n4. spell / you / it / Can / please / , / ?\n5. mean / does / What / it / ?",
          answer: "1. How do you say «book» in English?\n2. What does «apple» mean?\n3. How do you pronounce it?\n4. Can you spell it, please?\n5. What does it mean?",
        },
        {
          id: "check-1",
          title: "Соотнеси вопрос и ответ",
          kind: "check",
          duration: "~3 мин",
          body: "Подбери ответ к каждому вопросу:\n1. How do you say «книга» in English?  a) It means «яблоко».\n2. What does «apple» mean?  b) Book.\n3. How do you spell «book»?  c) B-O-O-K.\n4. How do you pronounce it?  d) /bʊk/ (бук).\n5. — Thank you!  e) You're welcome.",
          answer: "1. b — Book.\n2. a — It means «яблоко».\n3. c — B-O-O-K.\n4. d — /bʊk/ (бук).\n5. e — You're welcome.",
        },
        {
          id: "speak-1",
          title: "Мини-диалог о слове",
          kind: "speak",
          duration: "~4 мин",
          body: "Проговори диалог вслух 3 раза, потом замени слово «книга — book» на «стол — table» и «яблоко — apple»:\n— How do you say «книга» in English?\n— Book.\n— How do you spell it?\n— B-O-O-K.\n— How do you pronounce it?\n— /bʊk/.\n— Thank you!\n— You're welcome.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день проверь себя: задай вслух вопросы How do you say «книга» in English?, What does «apple» mean?, How do you pronounce it?, Can you spell it, please? и ответь на них. Через 3 дня выбери 5 новых английских слов из словаря, спроси про каждое What does … mean? и запиши значение по-русски.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-07",
      title: "Я немного говорю по-английски. Я учу английский.",
      summary:
        "I speak a little English. / I'm learning English. / I'm a beginner. / I don't speak English well. / I want to learn English. / Do you speak English? — Yes, a little. — как рассказать о своём уровне и продолжить разговор.",
      blocks: [
        {
          type: "paragraph",
          text: "Даже если ты только начал(а) учить английский, об этом можно сказать просто и уверенно. I speak a little English. /aɪ ˈspiːk ə ˈlɪtl ˈɪŋɡlɪʃ/ — «Я немного говорю по-английски.» I'm learning English. — «Я учу английский.» I'm a beginner. — «Я начинающий(ая).» Собеседник сразу поймёт, как с тобой говорить: проще и медленнее.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Когда говорить"],
          rows: [
            { cells: ["Do you speak English?", "Вы говорите по-английски?", "вопрос к собеседнику"], audio: ["Do you speak English?"] },
            { cells: ["Yes, a little.", "Да, немного.", "короткий ответ"], audio: ["Yes, a little."] },
            { cells: ["I speak a little English.", "Я немного говорю по-английски.", "о себе"], audio: ["I speak a little English."] },
            { cells: ["I don't speak English well.", "Я не очень хорошо говорю по-английски.", "честно о своём уровне"], audio: ["I don't speak English well."] },
            { cells: ["I'm learning English.", "Я учу английский.", "учишь сейчас / на курсах / по приложению"], audio: ["I'm learning English."] },
            { cells: ["I'm a beginner.", "Я начинающий(ая).", "о своём уровне"], audio: ["I'm a beginner."] },
            { cells: ["I'm just starting.", "Я только начинаю.", "совсем недавно начал(а)"], audio: ["I'm just starting."] },
            { cells: ["I want to learn English.", "Я хочу учить английский.", "о цели"], audio: ["I want to learn English."] },
          ],
        },
        {
          type: "list",
          items: [
            "— Hi! Do you speak English?",
            "— Yes, a little. I'm learning English. I'm a beginner.",
            "— Your English is good!",
            "— Thank you!",
          ],
        },
        {
          type: "note",
          text: "A little English — «немного английского». English в этом значении — неисчисляемое слово (название языка), поэтому говорят a little English, а не «a few English». A few — для исчисляемых предметов: a few books («несколько книг»). И English всегда с заглавной буквы: English, Russian, French.",
        },
        {
          type: "note",
          text: "Say или speak? Speak /spiːk/ — «говорить на языке»: speak English, speak Russian, speak a little English. Say /seɪ/ — «сказать что-то конкретное»: say «hello», say «thank you». Поэтому «Я немного говорю по-английски» — I speak a little English. (а не «I say a little English»).",
        },
        {
          type: "note",
          text: "Learn, study или teach? Learn /lɜːn/ — «учить, осваивать» (learn English); study /ˈstʌdi/ — «изучать, заниматься» (study English — тоже правильно, чуть более формально); teach /tiːtʃ/ — «учить кого-то, преподавать»: She teaches English. («Она преподаёт английский.»). Не говори «I learn me» или «I teach English» о себе — ты не преподаватель, а ученик: I'm learning English.",
        },
        {
          type: "note",
          text: "I'm learning English — настоящее длительное (Present Continuous: am/is/are + глагол с -ing). Оно подходит, когда ты учишь язык сейчас, в этот период жизни. Без am нельзя: I'm learning English (не «I learning English»). I'm a beginner — не забудь артикль a: beginner /bɪˈɡɪnə/ — «начинающий», ударение на второй слог.",
        },
        {
          type: "note",
          text: "Произношение: English /ˈɪŋɡlɪʃ/ — ударение на первый слог, после /ŋ/ звучит /ɡ/; speak /spiːk/ — долгий /iː/; little /ˈlɪtl/ — tt = /t/, второй слог почти без гласного; learning /ˈlɜːnɪŋ/; beginner /bɪˈɡɪnə/ — ударение на второй слог; study /ˈstʌdi/; Do you… в беглой речи звучит как /də jə/: Do you speak English? /də jə ˈspiːk ˈɪŋɡlɪʃ/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: мой английский",
          questions: [
            {
              prompt: "Как сказать «Я немного говорю по-английски»?",
              options: ["I speak a little English.", "I speak few English.", "I say a little English.", "I'm a little English."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я учу английский»?",
              options: ["I'm learning English.", "I learning English.", "I'm learn English.", "I learning to English."],
              correct: 0,
            },
            {
              prompt: "Что ответить на Do you speak English?, если знаешь немного?",
              options: ["Yes, a little.", "No, I'm ten.", "You're welcome.", "Nice to meet you too!"],
              correct: 0,
            },
            {
              prompt: "Кто такой beginner?",
              options: ["Учитель", "Начинающий", "Студент", "Друг"],
              correct: 1,
            },
            {
              prompt: "Как правильно сказать «Я хочу учить английский»?",
              options: ["I want to learn English.", "I want learn English.", "I want learning English.", "I to want learn English."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о своём английском",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за произношением: English /ˈɪŋɡlɪʃ/ (с /ɡ/ после /ŋ/), little /ˈlɪtl/, learning /ˈlɜːnɪŋ/, beginner /bɪˈɡɪnə/ (ударение на второй слог), speak /spiːk/.",
          audio: ["Do you speak English?", "Yes, a little.", "I speak a little English.", "I don't speak English well.", "I'm learning English.", "I'm a beginner.", "I'm just starting.", "I want to learn English."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Дополни фразы о себе",
          kind: "write",
          duration: "~3 мин",
          body: "Вставь пропущенные слова:\n1. I speak a ___ English.\n2. I'm ___ English.\n3. I'm a ___.\n4. I don't speak English ___.\n5. I want to ___ English.\n6. ___ you speak English? — Yes, a ___.",
          answer: "1. little — I speak a little English.\n2. learning — I'm learning English.\n3. beginner — I'm a beginner.\n4. well — I don't speak English well.\n5. learn — I want to learn English.\n6. Do; little — Do you speak English? — Yes, a little.",
        },
        {
          id: "check-1",
          title: "Выбери правильный перевод",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный английский вариант для каждой русской фразы.\n1. Я немного говорю по-английски. (I speak a little English. / I speak few English. / I say a little English.)\n2. Я учу английский. (I'm learning English. / I learning English. / I'm learn English.)\n3. Я начинающий(ая). (I'm a beginner. / I'm beginner. / I beginner.)\n4. Вы говорите по-английски? (Do you speak English? / You speak English? / Are you speak English?)\n5. Я не очень хорошо говорю по-английски. (I don't speak English well. / I don't speak well English. / I not speak English well.)",
          answer: "1. I speak a little English.\n2. I'm learning English.\n3. I'm a beginner.\n4. Do you speak English?\n5. I don't speak English well.",
        },
        {
          id: "speak-1",
          title: "Расскажи о своём английском",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух 3 раза: I speak a little English. I'm learning English. I'm a beginner. I want to learn English. Затем разыграй диалог 3 раза:\n— Hi! Do you speak English?\n— Yes, a little. I'm learning English. I'm a beginner.\n— Your English is good!\n— Thank you!",
        },
        {
          id: "teacher-1",
          title: "Расскажи преподавателю о своём уровне",
          kind: "teacher",
          duration: "~2 мин",
          body: "Скажи преподавателю по-английски: I speak a little English. I'm learning English. I'm a beginner. Попроси поправить произношение English (/ŋɡ/), beginner (ударение) и little. Затем ответь на вопрос Do you speak English?",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух о своём английском 4–5 фразами из таблицы (I speak a little English. / I'm learning English. / I'm a beginner. / I want to learn English.). Через 3 дня разыграй диалог из задания «Расскажи о своём английском» и повтори разницу speak и say, learn и teach.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "phrases-08",
      title: "Вежливые просьбы: Can I have…? / Can I ask a question?",
      summary:
        "Can I have some water, please? Can I have a cup of tea, please? Can I ask a question? Can I come in? Can I open the window? Can I use your pen? Could I have…? — вежливые просьбы, ответы Sure! / Of course! / Here you are. и правило «не Give me…!».",
      blocks: [
        {
          type: "paragraph",
          text: "Вежливая просьба по-английски почти всегда начинается с Can I…? («Можно мне / я…?») и заканчивается словом please. Сравни: Give me water! («Дай воды!») звучит как приказ, а Can I have some water, please? — вежливо и естественно. Это одна из самых полезных конструкций для поездок, кафе и уроков.",
        },
        {
          type: "table",
          headers: ["Просьба", "Перевод", "Заметка"],
          rows: [
            { cells: ["Can I have some water, please?", "Можно мне воды, пожалуйста?", "have — «получить, взять»; water — неисчисляемое, поэтому some water"], audio: ["Can I have some water, please?"] },
            { cells: ["Can I have a cup of tea, please?", "Можно чашку чая, пожалуйста?", "a cup of tea — одна чашка чая"], audio: ["Can I have a cup of tea, please?"] },
            { cells: ["Can I ask a question?", "Можно задать вопрос?", "на уроке, в разговоре"], audio: ["Can I ask a question?"] },
            { cells: ["Can I come in?", "Можно войти?", "стучишь в дверь, заходишь в кабинет"], audio: ["Can I come in?"] },
            { cells: ["Can I open the window?", "Можно открыть окно?", "просьба о действии"], audio: ["Can I open the window?"] },
            { cells: ["Can I use your pen?", "Можно воспользоваться вашей/твоей ручкой?", "use — «использовать»"], audio: ["Can I use your pen?"] },
            { cells: ["Could I have some water, please?", "Можно мне воды, пожалуйста? (вежливее)", "Could I… — чуть более вежливо и формально"], audio: ["Could I have some water, please?"] },
          ],
        },
        {
          type: "list",
          items: [
            "— Can I have some water, please? — Sure. Here you are.",
            "— Can I ask a question? — Of course!",
            "— Can I come in? — Yes, of course.",
            "— Thank you! — You're welcome.",
          ],
        },
        {
          type: "paragraph",
          text: "Как отвечают на просьбу Can I…?",
        },
        {
          type: "list",
          items: [
            "Sure! — «Конечно!» (дружелюбно, универсально)",
            "Of course! / Yes, of course. — «Конечно!» (чуть более полное согласие)",
            "Here you are. — «Вот, пожалуйста / вот, держи» (когда ты даёшь или подаёшь что-то)",
            "OK, all right. — «Хорошо, можно» (спокойное согласие)",
          ],
        },
        {
          type: "note",
          text: "Can I have…? или Can I…? Can I have…? — «Можно мне что-то получить?»: Can I have some water? Can I have a cup of tea? Can I have an apple? (не забудь a/an перед исчисляемым: a cup of tea, an apple.) Can I + другие глаголы — «Можно мне сделать что-то?»: Can I ask a question? Can I come in? Can I open the window? Can I use your pen?",
        },
        {
          type: "note",
          text: "Some water и a cup of tea. Water («вода») неисчисляемое, поэтому «немного воды» — some water; нельзя «a water» или «two waters». А вот чай, кофе в значении «чашка» считают через cup: a cup of tea, two cups of coffee. Порядок слов в вежливой просьбе: Can I have + то, что просишь (some water / a cup of tea) + please? — Can I have some water, please? / Can I have a cup of tea, please?",
        },
        {
          type: "note",
          text: "Can или Could? Оба варианта правильные. Can I…, please? — нейтрально, нормально в классе и с ровесниками. Could I…, please? — вежливее и формальнее: хорошо в кафе, отеле, с незнакомыми взрослыми. Грубо звучат приказы: Give me water! / Open the window! / Question! — так просить нельзя; вежливо: Can I have some water, please? / Can I open the window? / Can I ask a question?",
        },
        {
          type: "note",
          text: "Произношение: question /ˈkwestʃən/ — ударение на первый слог, сочетание ti даёт /tʃ/ (без отдельного /t/); cup /kʌp/ — краткое /ʌ/; tea /tiː/ — долгий /iː/; water /ˈwɔːtə/; come in /ˌkʌm ˈɪn/ — слитно; window /ˈwɪndəʊ/; could /kʊd/ — l не читается; use /juːz/ — звонкий /z/ в конце; some /sʌm/ (в беглой речи /səm/).",
        },
        {
          type: "quiz",
          title: "Проверь себя: вежливые просьбы",
          questions: [
            {
              prompt: "Как вежливо попросить чашку чая?",
              options: ["Can I have a cup of tea, please?", "I have a cup of tea.", "Give me a cup of tea.", "You have a cup of tea?"],
              correct: 0,
            },
            {
              prompt: "Что сказать, чтобы задать вопрос на уроке?",
              options: ["Can I ask a question?", "Can I come in?", "Can I have a cup of tea?", "Question!"],
              correct: 0,
            },
            {
              prompt: "Ты постучал(а) в дверь. Как спросить «Можно войти?»",
              options: ["Can I come in?", "Can I ask a question?", "Can I open the window?", "Can I have some water?"],
              correct: 0,
            },
            {
              prompt: "Что ответить, когда тебя спрашивают «Can I ask a question?»?",
              options: ["Sure! / Of course!", "No, I'm ten.", "You're welcome.", "Nice to meet you too!"],
              correct: 0,
            },
            {
              prompt: "Что означает Here you are, когда тебе подают воду?",
              options: ["Вот, пожалуйста / Вот, держи.", "Вы здесь.", "Ты идёшь.", "Спасибо за воду."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вежливые просьбы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за интонацией вопроса (голос вверх в конце) и произношением: question /ˈkwestʃən/, water /ˈwɔːtə/, could /kʊd/, tea /tiː/. Затем потренируй ответы: Sure! / Of course! / Here you are.",
          audio: ["Can I have some water, please?", "Can I have a cup of tea, please?", "Can I ask a question?", "Can I come in?", "Can I open the window?", "Can I use your pen?", "Could I have some water, please?", "Sure! Here you are."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Собери просьбы из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова по порядку и запиши просьбы в тетрадь:\n1. I / Can / have / some water / please / ?\n2. ask / Can / a question / I / ?\n3. in / I / come / Can / ?\n4. have / a cup of tea / I / please / , / Could / ?\n5. use / I / your pen / Can / ?",
          answer: "1. Can I have some water, please?\n2. Can I ask a question?\n3. Can I come in?\n4. Could I have a cup of tea, please?\n5. Can I use your pen?",
        },
        {
          id: "check-1",
          title: "Выбери вежливую фразу",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери вежливый вариант для каждой ситуации и проверь себя по ответу.\n1. Ты хочешь попить воды. (Give me water! / Can I have some water, please? / Water!)\n2. Ты хочешь спросить преподавателя. (Can I ask a question? / Question! / I have question?)\n3. Ты опоздал(а) и стучишь в класс. (Can I come in? / Give me a door! / Come in!)\n4. Ты просишь ручку у друга. (Can I use your pen? / Pen! / You pen!)\n5. Ты в кафе хочешь заказать чашку чая. (Tea! / Could I have a cup of tea, please? / Give me tea!)",
          answer: "1. Can I have some water, please?\n2. Can I ask a question?\n3. Can I come in?\n4. Can I use your pen?\n5. Could I have a cup of tea, please?",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги с просьбами",
          kind: "speak",
          duration: "~4 мин",
          body: "Проговори диалоги вслух по 3 раза:\n1. — Can I have some water, please? — Sure. Here you are. — Thank you! — You're welcome.\n2. — Can I ask a question? — Of course!\n3. — Can I come in? — Yes, of course.\n4. — Could I have a cup of tea, please? — Sure. Here you are.",
        },
        {
          id: "teacher-1",
          title: "Попроси преподавателя о чём-нибудь по-английски",
          kind: "teacher",
          duration: "~3 мин",
          body: "Разыграй с преподавателем сценки: попроси воду, разреши задать вопрос, открыть окно, войти; он(а) отвечает Sure. / Of course! / Here you are. / Yes, of course. Попроси поправить интонацию вопроса (голос вверх) и произношение question, water, could.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 5 просьб из таблицы и 3 ответа на них (Sure! / Of course! / Here you are.). Через 3 дня разыграй мини-диалоги из задания «Разыграй мини-диалоги» без подсказки. Через 7 дней проверь себя: Can I have…? — «Можно мне…?», Could I…? — вежливее, а Give me…! — грубо.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },
  ],
};
