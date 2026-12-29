// Уровень A0 («с нуля»): что нужно знать и уметь до перехода к A1.
// Каждый пункт — проверяемое утверждение для чек-листа. id стабильные: по ним хранится прогресс.

export type A0Item = {
  id: string;
  text: string;
  example?: string;
};

export type A0Group = {
  slug: string;
  title: string;
  description: string;
  items: A0Item[];
};

export const A0_GROUPS: A0Group[] = [
  {
    slug: "alphabet",
    title: "Алфавит",
    description: "26 букв, их названия и порядок — база, с которой начинается чтение и письмо.",
    items: [
      {
        id: "alphabet-01",
        text: "Называю все 26 букв английского алфавита по порядку.",
        example: "A, B, C, D … X, Y, Z",
      },
      {
        id: "alphabet-02",
        text: "Знаю, как называются буквы алфавита.",
        example: "A /eɪ/, E /iː/, G /dʒiː/, H /eɪtʃ/, W /ˈdʌbljuː/, Z /zed/ (BrE) или /ziː/ (AmE)",
      },
      {
        id: "alphabet-03",
        text: "Различаю заглавные и строчные буквы.",
        example: "A–a, B–b, R–r",
      },
      {
        id: "alphabet-04",
        text: "Знаю гласные буквы: A, E, I, O, U (и Y бывает гласной).",
        example: "A, E, I, O, U, Y",
      },
      {
        id: "alphabet-05",
        text: "Понимаю, что букв 26, а звуков около 44: одна буква может читаться по-разному.",
        example: "A: cat /æ/, name /eɪ/, car /ɑː/",
      },
      {
        id: "alphabet-06",
        text: "Могу назвать слово по буквам (spell) — хотя бы своё имя.",
        example: "Anna → A-N-N-A — /eɪ-en-en-eɪ/",
      },
    ],
  },
  {
    slug: "reading",
    title: "Правила чтения",
    description: "Как буквы превращаются в звуки: открытый и закрытый слог, буквосочетания.",
    items: [
      {
        id: "reading-01",
        text: "Читаю согласные буквы и их основные звуки.",
        example: "b /b/, d /d/, f /f/, k /k/, m /m/, n /n/, p /p/, t /t/, v /v/, z /z/",
      },
      {
        id: "reading-02",
        text: "Знаю открытый и закрытый слог для буквы A.",
        example: "name /eɪ/ — cat /æ/",
      },
      {
        id: "reading-03",
        text: "Знаю открытый и закрытый слог для буквы E.",
        example: "he /iː/ — pen /e/",
      },
      {
        id: "reading-04",
        text: "Знаю открытый и закрытый слог для буквы I.",
        example: "five /aɪ/ — big /ɪ/",
      },
      {
        id: "reading-05",
        text: "Знаю открытый и закрытый слог для буквы O.",
        example: "go /əʊ/ — dog /ɒ/",
      },
      {
        id: "reading-06",
        text: "Знаю открытый и закрытый слог для буквы U.",
        example: "blue /uː/ — cup /ʌ/",
      },
      {
        id: "reading-07",
        text: "Читаю букву C: перед e, i, y — звук /s/, в остальных случаях — /k/.",
        example: "city /s/, cycle /s/, cat /k/, cup /k/",
      },
      {
        id: "reading-08",
        text: "Читаю букву G: перед e, i, y — звук /dʒ/, в остальных случаях — /g/.",
        example: "page /dʒ/, good /g/",
      },
      {
        id: "reading-09",
        text: "Читаю буквосочетания sh /ʃ/, ch /tʃ/, th /θ/ или /ð/, ph /f/, ck /k/.",
        example: "shop, chair, think, this, phone, black",
      },
      {
        id: "reading-10",
        text: "Читаю сочетания гласных: ee/ea /iː/, oo /uː/ или /ʊ/, ai/ay /eɪ/, ou/ow /aʊ/.",
        example: "see, tea, moon, book, rain, day, house, cow",
      },
      {
        id: "reading-11",
        text: "Понимаю, что буква e в конце слова обычно не читается, а гласный перед ней читается «по-алфавиту».",
        example: "name /neɪm/, five /faɪv/, cute /kjuːt/",
      },
    ],
  },
  {
    slug: "sounds",
    title: "Звуки и транскрипция",
    description: "Основные значки транскрипции, чтобы читать слова в словаре и понимать произношение.",
    items: [
      {
        id: "sounds-01",
        text: "Узнаю основные гласные звуки в транскрипции.",
        example: "/iː/ see, /ɪ/ sit, /e/ bed, /æ/ cat, /ʌ/ cup, /ɑː/ car, /ɒ/ hot, /uː/ food, /ʊ/ book, /ɜː/ bird, /ə/ about",
      },
      {
        id: "sounds-02",
        text: "Узнаю согласные звуки, которых нет в русском языке: /θ/, /ð/, /ŋ/, /w/.",
        example: "think /θ/, this /ð/, sing /ŋ/, we /w/",
      },
      {
        id: "sounds-03",
        text: "Различаю глухой /θ/ и звонкий /ð/.",
        example: "think — this, three — the",
      },
      {
        id: "sounds-04",
        text: "Различаю звуки /w/ и /v/.",
        example: "wet — vet, wine — vine",
      },
      {
        id: "sounds-05",
        text: "Различаю краткие и долгие гласные: /ɪ/ — /iː/, /ʊ/ — /uː/.",
        example: "ship — sheep, full — fool",
      },
      {
        id: "sounds-06",
        text: "Понимаю значок ударения ˈ и знак долготы ː в транскрипции.",
        example: "/ˈteɪbl/, /biː/",
      },
      {
        id: "sounds-07",
        text: "Могу прочитать простое слово по транскрипции.",
        example: "[kæt] → cat, [bʊk] → book, [ˈæpl] → apple",
      },
    ],
  },
  {
    slug: "introductions",
    title: "Знакомство и приветствия",
    description: "Первые фразы: поздороваться, представиться, спросить имя, возраст и откуда собеседник.",
    items: [
      {
        id: "introductions-01",
        text: "Здороваюсь в разное время суток.",
        example: "Good morning! Good afternoon! Good evening!",
      },
      {
        id: "introductions-02",
        text: "Спрашиваю «Как дела?» и отвечаю.",
        example: "How are you? — I'm fine, thanks. And you?",
      },
      {
        id: "introductions-03",
        text: "Представляюсь.",
        example: "My name is Anna. / I'm Anna.",
      },
      {
        id: "introductions-04",
        text: "Спрашиваю имя собеседника.",
        example: "What's your name? — My name is Tom.",
      },
      {
        id: "introductions-05",
        text: "Говорю, откуда я, и спрашиваю об этом собеседника.",
        example: "Where are you from? — I'm from Russia. I'm from Moscow.",
      },
      {
        id: "introductions-06",
        text: "Спрашиваю возраст и отвечаю.",
        example: "How old are you? — I'm twenty-five.",
      },
      {
        id: "introductions-07",
        text: "Говорю «Приятно познакомиться».",
        example: "Nice to meet you! — Nice to meet you too!",
      },
      {
        id: "introductions-08",
        text: "Прощаюсь.",
        example: "Goodbye! Bye! See you later! See you tomorrow!",
      },
    ],
  },
  {
    slug: "phrases",
    title: "Простые фразы для общения",
    description: "Фразы-«выручалочки»: поблагодарить, переспросить, попросить повторить и сказать, что не понимаешь.",
    items: [
      {
        id: "phrases-01",
        text: "Отвечаю «да», «нет», «хорошо».",
        example: "Yes. / No. / OK.",
      },
      {
        id: "phrases-02",
        text: "Благодарю и отвечаю на благодарность.",
        example: "Thank you! — You're welcome. / Thanks a lot!",
      },
      {
        id: "phrases-03",
        text: "Говорю «пожалуйста» (в просьбе) и «извините».",
        example: "Please. / Sorry. / Excuse me.",
      },
      {
        id: "phrases-04",
        text: "Говорю, что не понимаю или не знаю.",
        example: "I don't understand. / I don't know.",
      },
      {
        id: "phrases-05",
        text: "Прошу повторить или говорить помедленнее.",
        example: "Can you repeat, please? / Can you speak more slowly, please?",
      },
      {
        id: "phrases-06",
        text: "Спрашиваю, как сказать слово по-английски, и что оно значит.",
        example: "How do you say «книга» in English? — Book. What does «apple» mean?",
      },
      {
        id: "phrases-07",
        text: "Говорю, что немного знаю английский и учу его.",
        example: "I speak a little English. / I'm learning English.",
      },
      {
        id: "phrases-08",
        text: "Вежливо прошу что-то: «Можно…?».",
        example: "Can I have some water, please? / Can I ask a question?",
      },
    ],
  },
  {
    slug: "numbers-time",
    title: "Числа, время и календарь",
    description: "Числа до 100, возраст, дни недели, времена года и время «ровно столько-то».",
    items: [
      {
        id: "numbers-time-01",
        text: "Считаю от 0 до 20.",
        example: "zero, one, two … nineteen, twenty",
      },
      {
        id: "numbers-time-02",
        text: "Называю десятки до 100.",
        example: "twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred",
      },
      {
        id: "numbers-time-03",
        text: "Понимаю на слух и называю числа до 100.",
        example: "37 — thirty-seven, 84 — eighty-four",
      },
      {
        id: "numbers-time-04",
        text: "Спрашиваю и говорю возраст.",
        example: "How old are you? — I'm twenty-one.",
      },
      {
        id: "numbers-time-05",
        text: "Называю номер телефона по цифрам.",
        example: "8-916-123-45-67 → eight, nine, one, six, one, two, three, four, five, six, seven",
      },
      {
        id: "numbers-time-06",
        text: "Называю дни недели.",
        example: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
      },
      {
        id: "numbers-time-07",
        text: "Называю времена года и части суток.",
        example: "winter, spring, summer, autumn; morning, afternoon, evening, night",
      },
      {
        id: "numbers-time-08",
        text: "Спрашиваю время и отвечаю «ровно столько-то часов».",
        example: "What time is it? — It's five o'clock. / It's 5 p.m.",
      },
      {
        id: "numbers-time-09",
        text: "Понимаю слова today, tomorrow, yesterday.",
        example: "Today is Monday. See you tomorrow!",
      },
    ],
  },
  {
    slug: "family-people",
    title: "Семья и родственники",
    description: "Члены семьи, слова для людей вокруг и простые фразы о своей семье.",
    items: [
      {
        id: "family-people-01",
        text: "Называю членов семьи.",
        example: "mother, father, mum, dad, sister, brother, grandmother, grandfather",
      },
      {
        id: "family-people-02",
        text: "Говорю «У меня есть…» о членах семьи.",
        example: "I have got a sister. / I've got two brothers.",
      },
      {
        id: "family-people-03",
        text: "Спрашиваю, есть ли у собеседника брат или сестра.",
        example: "Have you got a brother? — Yes, I have. / No, I haven't.",
      },
      {
        id: "family-people-04",
        text: "Говорю о семье простыми фразами.",
        example: "I have got a big family. / My family is small.",
      },
      {
        id: "family-people-05",
        text: "Называю людей вокруг: друг, мальчик, девочка, мужчина, женщина.",
        example: "friend, boy, girl, man, woman",
      },
      {
        id: "family-people-06",
        text: "Называю, кто человек по роли или профессии: учитель, ученик.",
        example: "teacher, student",
      },
      {
        id: "family-people-07",
        text: "Представляю людей: «Это моя мама», «Это мой друг».",
        example: "This is my mum. / This is my friend Tom.",
      },
    ],
  },
  {
    slug: "colours-descriptions",
    title: "Цвета и простые описания",
    description: "10 цветов, антонимы и умение описать предмет или человека одним-двумя словами.",
    items: [
      {
        id: "colours-descriptions-01",
        text: "Называю 10 основных цветов.",
        example: "red, blue, green, yellow, black, white, orange, brown, grey, pink",
      },
      {
        id: "colours-descriptions-02",
        text: "Спрашиваю цвет и отвечаю.",
        example: "What colour is it? — It's red. What's your favourite colour? — Blue. / My favourite colour is blue.",
      },
      {
        id: "colours-descriptions-03",
        text: "Говорю, какой предмет по размеру и качеству.",
        example: "a big house, a small cat, a good book, a bad day",
      },
      {
        id: "colours-descriptions-04",
        text: "Знаю простые пары противоположных слов.",
        example: "big — small, good — bad, hot — cold, new — old, happy — sad",
      },
      {
        id: "colours-descriptions-05",
        text: "Описываю человека или предмет одним-двумя словами.",
        example: "It's big. It's red. / She is happy.",
      },
      {
        id: "colours-descriptions-06",
        text: "Говорю, что мне нравится.",
        example: "I like red. / I like big dogs. / I like this colour.",
      },
      {
        id: "colours-descriptions-07",
        text: "Называю простые оттенки: светлый и тёмный.",
        example: "light blue, dark green",
      },
    ],
  },
  {
    slug: "everyday-words",
    title: "Предметы и еда",
    description: "Слова для вещей вокруг, базовая еда и напитки, простые просьбы и команды на уроке.",
    items: [
      {
        id: "everyday-words-01",
        text: "Называю учебные предметы.",
        example: "book, pen, pencil, table, chair, bag, phone",
      },
      {
        id: "everyday-words-02",
        text: "Называю предметы дома.",
        example: "house, flat, door, window, car, key",
      },
      {
        id: "everyday-words-03",
        text: "Называю базовую еду и напитки.",
        example: "water, tea, coffee, milk, bread, apple, egg, fish",
      },
      {
        id: "everyday-words-04",
        text: "Спрашиваю «Что это?» и отвечаю.",
        example: "What's this? — It's a book. / What's that? — It's a car.",
      },
      {
        id: "everyday-words-05",
        text: "Говорю, что я люблю есть и пить, а что нет.",
        example: "I like tea. / I like apples. / I don't like coffee.",
      },
      {
        id: "everyday-words-06",
        text: "Говорю, что проголодался или хочу пить.",
        example: "I'm hungry. / I'm thirsty.",
      },
      {
        id: "everyday-words-07",
        text: "Прошу что-то вежливо.",
        example: "Can I have some water, please? / A cup of tea, please.",
      },
      {
        id: "everyday-words-08",
        text: "Понимаю простые команды и просьбы на уроке.",
        example: "Open your book. / Read. / Write. / Listen. / Repeat, please.",
      },
    ],
  },
  {
    slug: "to-be",
    title: "Глагол be, местоимения и this / that",
    description: "Самые важные предложения на старте: кто я, откуда, кем работаю — с am / is / are.",
    items: [
      {
        id: "to-be-01",
        text: "Знаю личные местоимения.",
        example: "I, you, he, she, it, we, they",
      },
      {
        id: "to-be-02",
        text: "Правильно использую am / is / are.",
        example: "I am; he / she / it is; you / we / they are",
      },
      {
        id: "to-be-03",
        text: "Строю утвердительные предложения с be.",
        example: "I'm a student. She is my friend. It's a cat. We are from Russia.",
      },
      {
        id: "to-be-04",
        text: "Строю отрицания с be.",
        example: "I'm not a teacher. He isn't from London. They aren't at home.",
      },
      {
        id: "to-be-05",
        text: "Задаю вопросы с be.",
        example: "Are you a student? Is he your brother? Is it a book?",
      },
      {
        id: "to-be-06",
        text: "Даю краткие ответы на вопросы с be.",
        example: "Yes, I am. / No, I'm not. Yes, she is. / No, she isn't.",
      },
      {
        id: "to-be-07",
        text: "Использую сокращённые формы.",
        example: "I'm, you're, he's, she's, it's, we're, they're; isn't, aren't",
      },
      {
        id: "to-be-08",
        text: "Говорю о себе простыми фразами с be.",
        example: "I'm twenty. I'm from Russia. I'm fine. I'm a student.",
      },
      {
        id: "to-be-09",
        text: "Использую this / that: «этот» рядом и «тот» вдали.",
        example: "This is a pen. That is a car.",
      },
    ],
  },
  {
    slug: "nouns",
    title: "Артикли и множественное число",
    description: "a / an, множественное число существительных и притяжательные местоимения.",
    items: [
      {
        id: "nouns-01",
        text: "Ставлю a перед словом, которое начинается с согласного звука.",
        example: "a book, a cat, a student, a table",
      },
      {
        id: "nouns-02",
        text: "Ставлю an перед словом, которое начинается с гласного звука.",
        example: "an apple, an orange, an egg, an arm",
      },
      {
        id: "nouns-03",
        text: "Не ставлю артикль с именами людей и названиями городов.",
        example: "Anna, Tom, Moscow, London (не a Anna)",
      },
      {
        id: "nouns-04",
        text: "Образую множественное число с помощью -s.",
        example: "book → books, cat → cats, friend → friends",
      },
      {
        id: "nouns-05",
        text: "Добавляю -es после -s, -x, -ch, -sh.",
        example: "bus → buses, box → boxes, watch → watches, dish → dishes",
      },
      {
        id: "nouns-06",
        text: "Знаю особые формы множественного числа.",
        example: "man → men, woman → women, child → children, person → people",
      },
      {
        id: "nouns-07",
        text: "Употребляю притяжательные местоимения my, your, his, her, our, their.",
        example: "my name, your friend, his sister, her cat, our family, their house",
      },
      {
        id: "nouns-08",
        text: "Говорю «один предмет — много предметов».",
        example: "one apple — three apples; a box — five boxes",
      },
    ],
  },
  {
    slug: "present-simple",
    title: "Present Simple и простые вопросы",
    description: "Рассказ о себе и привычках: что я делаю, люблю, где живу; вопросы с do / does и вопросительные слова.",
    items: [
      {
        id: "present-simple-01",
        text: "Знаю базовые глаголы действия.",
        example: "go, come, live, like, love, eat, drink, read, write, speak, watch, work, study",
      },
      {
        id: "present-simple-02",
        text: "Строю утвердительные предложения в Present Simple.",
        example: "I live in Moscow. We like tea. They speak English.",
      },
      {
        id: "present-simple-03",
        text: "Добавляю -s / -es к глаголу с he, she, it.",
        example: "He lives here. She likes coffee. He watches TV.",
      },
      {
        id: "present-simple-04",
        text: "Строю отрицания с don't / doesn't.",
        example: "I don't like coffee. He doesn't live here. They don't speak Russian.",
      },
      {
        id: "present-simple-05",
        text: "Задаю вопросы с Do / Does.",
        example: "Do you like tea? Does she speak English?",
      },
      {
        id: "present-simple-06",
        text: "Даю краткие ответы на вопросы с do / does.",
        example: "Yes, I do. / No, I don't. Yes, he does. / No, he doesn't.",
      },
      {
        id: "present-simple-07",
        text: "Задаю специальные вопросы: what, where, who.",
        example: "What do you like? Where does he live? Who is this?",
      },
      {
        id: "present-simple-08",
        text: "Говорю о привычках и фактах.",
        example: "I go to school every day. I read books. She works in a bank.",
      },
      {
        id: "present-simple-09",
        text: "Использую вопросительные слова: what, who, where, when, why, how.",
        example: "What is it? Where are you from? How old are you?",
      },
      {
        id: "present-simple-10",
        text: "Отвечаю на простые вопросы о себе.",
        example: "What's your name? Where are you from? How old are you? What do you like?",
      },
    ],
  },
];

export const A0_TOTAL_ITEMS = A0_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getA0Group(slug: string): A0Group | undefined {
  return A0_GROUPS.find((group) => group.slug === slug);
}
