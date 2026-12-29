// Уроки уровня A0: полноценные учебные материалы к темам чек-листа.
// Готовые уроки: «Алфавит» (alphabet), «Правила чтения» (reading), «Звуки и транскрипция» (sounds),
// «Знакомство и приветствия» (introductions), «Простые фразы для общения» (phrases),
// «Числа, время и календарь» (numbers-time), «Семья и родственники» (family-people),
// «Цвета и простые описания» (colours-descriptions), «Предметы и еда» (everyday-words),
// «Глагол be, местоимения и this / that» (to-be), «Артикли и множественное число» (nouns),
// «Present Simple и простые вопросы» (present-simple) — последняя тема чек-листа A0.

import { COLOURS_DESCRIPTIONS_LESSON } from "./a0LessonsColoursDescriptions";
import { EVERYDAY_WORDS_LESSON } from "./a0LessonsEverydayWords";
import { FAMILY_PEOPLE_LESSON } from "./a0LessonsFamilyPeople";
import { INTRODUCTIONS_LESSON } from "./a0LessonsIntroductions";
import { NOUNS_LESSON } from "./a0LessonsNouns";
import { NUMBERS_TIME_LESSON } from "./a0LessonsNumbersTime";
import { PRESENT_SIMPLE_LESSON } from "./a0LessonsPresentSimple";
import { PHRASES_LESSON } from "./a0LessonsPhrases";
import { READING_LESSON } from "./a0LessonsReading";
import { SOUNDS_LESSON } from "./a0LessonsSounds";
import { TO_BE_LESSON } from "./a0LessonsToBe";

export type AlphabetLetter = {
  upper: string;
  lower: string;
  nameIpa: string;
  nameRu: string;
  example: string;
  exampleRu: string;
};

/** Все 26 букв: начертание, название, подсказка по-русски и слово-пример. */
export const ALPHABET: AlphabetLetter[] = [
  { upper: "A", lower: "a", nameIpa: "/eɪ/", nameRu: "эй", example: "apple", exampleRu: "яблоко" },
  { upper: "B", lower: "b", nameIpa: "/biː/", nameRu: "би", example: "book", exampleRu: "книга" },
  { upper: "C", lower: "c", nameIpa: "/siː/", nameRu: "си", example: "cat", exampleRu: "кошка" },
  { upper: "D", lower: "d", nameIpa: "/diː/", nameRu: "ди", example: "dog", exampleRu: "собака" },
  { upper: "E", lower: "e", nameIpa: "/iː/", nameRu: "и", example: "egg", exampleRu: "яйцо" },
  { upper: "F", lower: "f", nameIpa: "/ef/", nameRu: "эф", example: "fish", exampleRu: "рыба" },
  { upper: "G", lower: "g", nameIpa: "/dʒiː/", nameRu: "джи", example: "girl", exampleRu: "девочка" },
  { upper: "H", lower: "h", nameIpa: "/eɪtʃ/", nameRu: "эйч", example: "house", exampleRu: "дом" },
  { upper: "I", lower: "i", nameIpa: "/aɪ/", nameRu: "ай", example: "ice cream", exampleRu: "мороженое" },
  { upper: "J", lower: "j", nameIpa: "/dʒeɪ/", nameRu: "джей", example: "jam", exampleRu: "варенье" },
  { upper: "K", lower: "k", nameIpa: "/keɪ/", nameRu: "кей", example: "key", exampleRu: "ключ" },
  { upper: "L", lower: "l", nameIpa: "/el/", nameRu: "эл", example: "lion", exampleRu: "лев" },
  { upper: "M", lower: "m", nameIpa: "/em/", nameRu: "эм", example: "milk", exampleRu: "молоко" },
  { upper: "N", lower: "n", nameIpa: "/en/", nameRu: "эн", example: "nose", exampleRu: "нос" },
  { upper: "O", lower: "o", nameIpa: "/əʊ/", nameRu: "оу", example: "orange", exampleRu: "апельсин" },
  { upper: "P", lower: "p", nameIpa: "/piː/", nameRu: "пи", example: "pen", exampleRu: "ручка" },
  { upper: "Q", lower: "q", nameIpa: "/kjuː/", nameRu: "кью", example: "queen", exampleRu: "королева" },
  { upper: "R", lower: "r", nameIpa: "/ɑː/ (BrE), /ɑːr/ (AmE)", nameRu: "а (BrE) / ар (AmE)", example: "rabbit", exampleRu: "кролик" },
  { upper: "S", lower: "s", nameIpa: "/es/", nameRu: "эс", example: "sun", exampleRu: "солнце" },
  { upper: "T", lower: "t", nameIpa: "/tiː/", nameRu: "ти", example: "table", exampleRu: "стол" },
  { upper: "U", lower: "u", nameIpa: "/juː/", nameRu: "ю", example: "umbrella", exampleRu: "зонт" },
  { upper: "V", lower: "v", nameIpa: "/viː/", nameRu: "ви", example: "van", exampleRu: "фургон" },
  { upper: "W", lower: "w", nameIpa: "/ˈdʌbljuː/", nameRu: "дабл-ю", example: "window", exampleRu: "окно" },
  { upper: "X", lower: "x", nameIpa: "/eks/", nameRu: "экс", example: "box", exampleRu: "коробка" },
  { upper: "Y", lower: "y", nameIpa: "/waɪ/", nameRu: "уай", example: "yellow", exampleRu: "жёлтый" },
  { upper: "Z", lower: "z", nameIpa: "/zed/ (BrE), /ziː/ (AmE)", nameRu: "зэд (BrE) / зи (AmE)", example: "zebra", exampleRu: "зебра" },
];

export type LessonTaskKind = "listen" | "speak" | "write" | "check" | "repeat" | "teacher";

export type LessonTask = {
  /** Уникальный ключ задания внутри раздела (по нему хранится отметка «сделано»). */
  id: string;
  title: string;
  kind: LessonTaskKind;
  duration: string;
  body: string;
  /** Слова/буквы для озвучки (кнопка 🔊). */
  audio?: string[];
  repeat?: string;
  /** Скрытый ответ для самопроверки. */
  answer?: string;
};

export type LessonTableRow = {
  cells: string[];
  /** Что озвучить в строке (кнопки 🔊 в дополнительной колонке). */
  audio?: string[];
};

export type LessonQuizQuestion = {
  prompt: string;
  options: string[];
  /** Индекс правильного варианта в options. */
  correct: number;
  explain?: string;
};

export type LessonBlock =
  | { type: "paragraph"; text: string }
  | { type: "note"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; headers: string[]; rows: LessonTableRow[] }
  | { type: "quiz"; title?: string; questions: LessonQuizQuestion[] };

export type LessonSection = {
  /** id пункта чек-листа, к которому относится раздел. */
  itemId: string;
  title: string;
  summary: string;
  blocks: LessonBlock[];
  tasks: LessonTask[];
};

export type A0Lesson = {
  slug: string;
  title: string;
  subtitle: string;
  sections: LessonSection[];
};

function alphabetTable(from: number, to: number): LessonBlock {
  return {
    type: "table",
    headers: ["Буква", "Строчная", "Название", "По-русски", "Пример"],
    rows: ALPHABET.slice(from, to + 1).map((letter) => ({
      cells: [
        letter.upper,
        letter.lower,
        letter.nameIpa,
        letter.nameRu,
        `${letter.example} — ${letter.exampleRu}`,
      ],
      audio: [letter.upper, letter.example],
    })),
  };
}

function letterNamesTable(indices: number[]): LessonBlock {
  return {
    type: "table",
    headers: ["Буква", "Название", "По-русски", "Пример"],
    rows: indices.map((index) => {
      const letter = ALPHABET[index];
      return {
        cells: [letter.upper, letter.nameIpa, letter.nameRu, `${letter.example} — ${letter.exampleRu}`],
        audio: [letter.upper, letter.example],
      };
    }),
  };
}

const SIMILAR_PAIRS = new Set(["C", "O", "S", "V", "W", "X", "Z"]);

function caseDifference(upper: string): string {
  if (upper === "I") {
    return "похожи, но у i есть точка";
  }
  return SIMILAR_PAIRS.has(upper) ? "похожи (размером)" : "сильно отличаются";
}

const ALPHABET_LESSON: A0Lesson = {
  slug: "alphabet",
  title: "Урок: английский алфавит",
  subtitle:
    "Полный курс по теме «Алфавит»: все 26 букв, их названия, заглавные и строчные, гласные и согласные, буквы и звуки, spelling. Теория, аудио, прописи в тетради, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "alphabet-01",
      title: "Алфавит целиком: 26 букв",
      summary:
        "Полная таблица английского алфавита: начертание, название, произношение по-русски и слово-пример. Учим тремя отрезками: A–J, K–T, U–Z.",
      blocks: [
        {
          type: "paragraph",
          text: "В английском алфавите 26 букв. Алфавит нужен не только для чтения: без него не продиктовать имя или email (spelling), не найти слово в бумажном словаре и не понять буквенные обозначения — размер одежды S, M, L, марку машины BMW или слово BBQ.",
        },
        {
          type: "paragraph",
          text: "Учить алфавит лучше по порядку, небольшими отрезками: A–J (10 букв), K–T (10 букв), U–Z (6 букв). Сначала прослушай отрезок и повтори вслух, потом напиши буквы в тетради и расскажи по памяти — и только затем переходи к следующему отрезку.",
        },
        {
          type: "note",
          text: "Порядок букв помогают запомнить песенки про алфавит (Alphabet Song, мотив «Twinkle, Twinkle, Little Star»). Учитывай: в американских версиях в конце поют Z /ziː/, а в британских — /zed/. Пой или проговаривай вслух — главное, чтобы названия букв были английскими, а не русскими.",
        },
        {
          type: "note",
          text: "Названия английских букв не совпадают с русскими: H — /eɪtʃ/ («эйч»), W — /ˈdʌbljuː/ («дабл-ю»), R — /ɑː/ (BrE) или /ɑːr/ (AmE), Z — /zed/ (BrE) или /ziː/ (AmE). Подробный разбор названий — в разделе 2. Кнопка 🔊 в таблице озвучивает название буквы и слово-пример.",
        },
        { type: "paragraph", text: "Отрезок 1. A–J (10 букв)" },
        alphabetTable(0, 9),
        { type: "paragraph", text: "Отрезок 2. K–T (10 букв)" },
        alphabetTable(10, 19),
        { type: "paragraph", text: "Отрезок 3. U–Z (6 букв)" },
        alphabetTable(20, 25),
        {
          type: "quiz",
          title: "Проверь себя: порядок букв",
          questions: [
            {
              prompt: "Сколько букв в английском алфавите?",
              options: ["24", "26", "28", "33"],
              correct: 1,
            },
            {
              prompt: "Какая буква идёт сразу после G?",
              options: ["H", "I", "F", "J"],
              correct: 0,
              explain: "H называется /eɪtʃ/ («эйч»).",
            },
            {
              prompt: "Какая буква стоит между T и V?",
              options: ["S", "U", "W", "R"],
              correct: 1,
            },
            {
              prompt: "Какие три буквы идут после W?",
              options: ["X, Y, Z", "Y, Z, A", "V, X, Y", "X, Z, Y"],
              correct: 0,
            },
            {
              prompt: "Сколько букв в третьем отрезке U–Z?",
              options: ["5", "6", "7", "10"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори отрезок A–J",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 у каждой буквы: сначала послушай её название, затем повтори вслух. Затем пройди отрезок ещё раз подряд, без длинных пауз.",
          audio: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
          repeat: "Повтори отрезок 3 раза.",
        },
        {
          id: "write-1",
          title: "Пропиши A–J в тетради",
          kind: "write",
          duration: "~5 мин",
          body: "В тетради напиши каждую букву отрезка A–J: одну строку заглавными (A, B, C…), одну строку строчными (a, b, c…). Когда пишешь букву, проговаривай вслух её английское название. Обрати особое внимание на строчные a, b, d, e, g, h — они сильно отличаются от заглавных.",
          answer:
            "Заглавные: A B C D E F G H I J\nСтрочные: a b c d e f g h i j\n\nСильнее всего отличаются: A–a, B–b, D–d, E–e, G–g, H–h.",
        },
        {
          id: "listen-2",
          title: "Прослушай и повтори отрезок K–T",
          kind: "listen",
          duration: "~3 мин",
          body: "Слушай название буквы, повторяй вслух, затем пройди отрезок ещё раз без пауз. Обрати внимание на Q /kjuː/ и R /ɑː/ — они звучат совсем не по-русски.",
          audio: ["K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"],
          repeat: "Повтори отрезок 3 раза.",
        },
        {
          id: "write-2",
          title: "Пропиши K–T в тетради",
          kind: "write",
          duration: "~5 мин",
          body: "Напиши в тетради отрезок K–T: строку заглавных и строку строчных. Проговаривай название каждой буквы вслух. Отдельно потренируй строчные k, l, q, r — они отличаются от заглавных.",
          answer: "Заглавные: K L M N O P Q R S T\nСтрочные: k l m n o p q r s t",
        },
        {
          id: "listen-3",
          title: "Прослушай и повтори отрезок U–Z",
          kind: "listen",
          duration: "~2 мин",
          body: "Слушай, повторяй, затем пройди отрезок без пауз. Особое внимание — W /ˈdʌbljuː/ («дабл-ю») и Z: в Британии /zed/, в Америке /ziː/.",
          audio: ["U", "V", "W", "X", "Y", "Z"],
          repeat: "Повтори отрезок 3 раза.",
        },
        {
          id: "write-3",
          title: "Пропиши U–Z в тетради",
          kind: "write",
          duration: "~3 мин",
          body: "Напиши в тетради отрезок U–Z: строку заглавных и строку строчных, проговаривая названия букв вслух.",
          answer: "Заглавные: U V W X Y Z\nСтрочные: u v w x y z",
        },
        {
          id: "write-4",
          title: "Вставь пропущенные буквы",
          kind: "write",
          duration: "~3 мин",
          body: "Перепиши ряды в тетрадь и вставь пропущенные буквы. Затем назови каждый ряд вслух по-английски.\n1. A B _ D _ F G _ I J\n2. K L _ N O _ Q R S _\n3. U V _ X _ Z\n4. _ C D _ F\n5. P _ R S _\n6. Напиши по памяти три буквы, которые идут после M, и две буквы перед W.",
          answer: "1. A B C D E F G H I J\n2. K L M N O P Q R S T\n3. U V W X Y Z\n4. B C D E F\n5. P Q R S T\n6. после M: N, O, P; перед W: U, V.",
        },
        {
          id: "check-1",
          title: "Расскажи алфавит по памяти",
          kind: "check",
          duration: "~3 мин",
          body: "Не подглядывая в таблицу, расскажи вслух весь алфавит от A до Z. Затем открой ответ и проверь себя: если забыл(а) или перепутал(а) больше двух букв — вернись к нужному отрезку и повтори его.",
          answer:
            "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z\n\nПроверь себя также в обратном порядке: Z Y X W V U T S R Q P O N M L K J I H G F E D C B A.",
        },
        {
          id: "repeat-1",
          title: "Повтори алфавит через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи алфавит вслух по памяти (A → Z). Через 3 дня — задом наперёд (Z → A). Через 7 дней напиши его по памяти в тетради. Если где-то запинаешься, подглядывай только в нужный отрезок.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
        {
          id: "teacher-1",
          title: "Расскажи алфавит преподавателю",
          kind: "teacher",
          duration: "~2 мин",
          body: "Расскажи алфавит вслух преподавателю (или знакомому с хорошим английским) и попроси поправить названия букв, которые звучат неуверенно или по-русски.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "alphabet-02",
      title: "Названия букв: как они звучат по-английски",
      summary:
        "Все 26 названий с транскрипцией и русской подсказкой, типичные ошибки и мини-тест «угадай букву по названию».",
      blocks: [
        {
          type: "paragraph",
          text: "В английском буквы называются иначе, чем в русском. По-русски мы говорим «бэ», «цэ», «ка» — а по-английски B звучит как /biː/ («би»), C — /siː/ («си»), H — /eɪtʃ/ («эйч»). Когда вы диктуете имя, email или слово по буквам, нужно называть именно английские названия — иначе собеседник вас не поймёт.",
        },
        {
          type: "paragraph",
          text: "Полная таблица: все 26 букв, их названия в транскрипции, подсказка по-русски и слово-пример. Нажимай 🔊, чтобы услышать название буквы и слово.",
        },
        letterNamesTable(ALPHABET.map((_, index) => index)),
        {
          type: "paragraph",
          text: "Особое внимание — буквам, которые внешне похожи на русские. Их хочется назвать по-русски, но английские названия у них другие:",
        },
        {
          type: "table",
          headers: ["Буква", "Похожа на русскую", "Называется", "По-русски"],
          rows: [
            { cells: ["B", "В", "/biː/", "«би»"], audio: ["B"] },
            { cells: ["C", "С", "/siː/", "«си»"], audio: ["C"] },
            { cells: ["E", "Е", "/iː/", "«и»"], audio: ["E"] },
            { cells: ["H", "Н", "/eɪtʃ/", "«эйч»"], audio: ["H"] },
            { cells: ["K", "К", "/keɪ/", "«кей»"], audio: ["K"] },
            { cells: ["M", "М", "/em/", "«эм»"], audio: ["M"] },
            { cells: ["O", "О", "/əʊ/", "«оу»"], audio: ["O"] },
            { cells: ["P", "Р", "/piː/", "«пи»"], audio: ["P"] },
            { cells: ["T", "Т", "/tiː/", "«ти»"], audio: ["T"] },
            { cells: ["U", "У", "/juː/", "«ю»"], audio: ["U"] },
            { cells: ["X", "Х", "/eks/", "«экс»"], audio: ["X"] },
            { cells: ["Y", "У (строчная y)", "/waɪ/", "«уай»"], audio: ["Y"] },
          ],
        },
        {
          type: "note",
          text: "Строчные буквы тоже обманывают: c похожа на русскую «с», p — на «р», y — на «у», a — на «а», но называются по-английски: /siː/, /piː/, /waɪ/, /eɪ/. И ещё: название буквы — не то же самое, что её звук в слове. B называется /biː/ («би»), но в слове book читается /b/; H называется /eɪtʃ/, а в слове house — /h/. Подробнее о звуках — в разделе 5.",
        },
        {
          type: "paragraph",
          text: "Частые ошибки — проверь себя по этому списку:",
        },
        {
          type: "list",
          items: [
            "C — /siː/ («си»), а не «цэ»; H — /eɪtʃ/ («эйч»), а не «аш».",
            "G /dʒiː/ («джи») и J /dʒeɪ/ («джей») — это две разные буквы, не путай их.",
            "A /eɪ/ («эй»), E /iː/ («и»), I /aɪ/ («ай») — три разных названия; O /əʊ/ («оу») и U /juː/ («ю») тоже не похожи на русские.",
            "W — /ˈdʌbljuː/ («дабл-ю»), а не «вэ» и не «дубль-вэ».",
            "Y — /waɪ/ («уай»), не путай с I /aɪ/ («ай»).",
            "R — в британском варианте /ɑː/ («а», без звука [р]), в американском /ɑːr/ («ар»).",
            "Z — в Британии /zed/ («зэд»), в США /ziː/ («зи»); в американских песнях про алфавит поют «зи».",
          ],
        },
        {
          type: "note",
          text: "Секрет: не добавляй лишний звук «э» к названиям, где его нет. B, C, D, G, P, T, V, Z оканчиваются на долгий /iː/: «би», «си», «ди», «джи»… — а не «эби», «эси». Но у F /ef/, L /el/, M /em/, N /en/, S /es/, X /eks/ звук «э» в начале есть — так и говори: «эф», «эл», «эм», «эн», «эс», «экс».",
        },
        {
          type: "quiz",
          title: "Проверь себя: названия букв",
          questions: [
            {
              prompt: "Как называется буква H?",
              options: ["/eɪtʃ/", "/hɑː/", "/eɪ/", "/heɪ/"],
              correct: 0,
              explain: "«Эйч», не «аш» и не «хэ».",
            },
            {
              prompt: "Какая буква называется /waɪ/?",
              options: ["I", "Y", "W", "E"],
              correct: 1,
              explain: "I — /aɪ/, W — /ˈdʌbljuː/.",
            },
            {
              prompt: "Как по-английски называется буква W?",
              options: ["«вэ»", "«дабл-ю»", "«дубль-вэ»", "«уай»"],
              correct: 1,
            },
            {
              prompt: "Какая буква называется /dʒeɪ/?",
              options: ["J", "G", "K", "H"],
              correct: 0,
              explain: "G — /dʒiː/, J — /dʒeɪ/.",
            },
            {
              prompt: "Как называется буква Z в британском варианте?",
              options: ["/ziː/", "/zed/", "/zɑː/", "/eɪtʃ/"],
              correct: 1,
              explain: "BrE /zed/ («зэд»), AmE /ziː/ («зи»).",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай «коварные» буквы",
          kind: "listen",
          duration: "~3 мин",
          body: "Это буквы, которые чаще всего называют по-русски. Нажимай 🔊, повторяй за голосом и следи за долготой гласных: E /iː/, G /dʒiː/, B /biː/ — звук тянется.",
          audio: ["A", "E", "I", "O", "U", "H", "G", "J", "W", "R", "C", "Y", "Z"],
          repeat: "Повтори каждую букву 3 раза, затем назови все 13 вразброс.",
        },
        {
          id: "write-1",
          title: "Выпиши 13 «коварных» букв с произношением",
          kind: "write",
          duration: "~4 мин",
          body: "Выпиши в тетрадь буквы A, E, I, O, U, H, G, J, W, R, C, Y, Z. Рядом с каждой запиши транскрипцию и русскую подсказку. Закрой образец и проверь себя по памяти.",
          answer:
            "A — /eɪ/ «эй»\nE — /iː/ «и»\nI — /aɪ/ «ай»\nO — /əʊ/ «оу»\nU — /juː/ «ю»\nH — /eɪtʃ/ «эйч»\nG — /dʒiː/ «джи»\nJ — /dʒeɪ/ «джей»\nW — /ˈdʌbljuː/ «дабл-ю»\nR — /ɑː/ (BrE) / /ɑːr/ (AmE) — «а» / «ар»\nC — /siː/ «си»\nY — /waɪ/ «уай»\nZ — /zed/ (BrE) «зэд» / /ziː/ (AmE) «зи»",
        },
        {
          id: "check-1",
          title: "Мини-тест: угадай букву по названию",
          kind: "check",
          duration: "~3 мин",
          body: "Прочитай название вслух (или попроси кого-то прочитать) и назови букву. Затем открой ответы.\n1. /eɪtʃ/  2. /dʒeɪ/  3. /ˈdʌbljuː/  4. /waɪ/  5. /kjuː/  6. /zed/ или /ziː/  7. /ɑː/  8. /dʒiː/  9. /siː/  10. /waɪ/ — это I или Y?",
          answer:
            "1. H\n2. J\n3. W\n4. Y\n5. Q\n6. Z\n7. R\n8. G\n9. C\n10. Y /waɪ/ (I произносится /aɪ/)",
        },
        {
          id: "speak-1",
          title: "Назови буквы вразброс",
          kind: "speak",
          duration: "~3 мин",
          body: "Пройди по полной таблице сверху и назови вслух все буквы, названия которых отличаются от русских. Затем попроси кого-то показать пальцем на 10 случайных букв — назови их по-английски без подсказки.",
        },
        {
          id: "teacher-1",
          title: "Проверь произношение с преподавателем",
          kind: "teacher",
          duration: "~2 мин",
          body: "Попроси преподавателя называть буквы в случайном порядке, а ты называй их по-английски. Пусть поправит там, где ты произносишь букву «по-русски» или путаешь G и J, I и Y.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови вслух 10 «коварных» букв в случайном порядке. Через 3 дня попроси кого-то показать 10 любых букв алфавита — назови их по-английски. Особое внимание — H, W, G, J, R, Y, Z.",
          repeat: "2 подхода: через 1 день и через 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "alphabet-03",
      title: "Заглавные и строчные буквы",
      summary:
        "Все 26 пар «заглавная — строчная», правила употребления заглавных букв с примерами и упражнение «расставь заглавные».",
      blocks: [
        {
          type: "paragraph",
          text: "У каждой английской буквы две формы: заглавная (capital / uppercase) и строчная (small / lowercase). Заглавная буква — та, что стоит в начале предложения или имени; строчная — все остальные. В английском нет такого разделения, как в русском, на «печатные» и «прописные» буквы: и в книге, и в тетради пишут одни и те же буквы. Рукописный курсив (cursive) в обычной жизни почти не используют — только для подписи. Поэтому в тетради пишем аккуратные печатные буквы.",
        },
        {
          type: "paragraph",
          text: "Когда в английском ставятся заглавные буквы:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "В начале предложения: The cat is black. / My name is Anna.",
            "В именах и фамилиях людей, кличках животных: Anna, Tom, Mr Brown, Rex.",
            "В названиях городов, стран, континентов, улиц: Moscow, Russia, Europe, London.",
            "В названиях национальностей и языков: English, Russian, French, Spanish.",
            "В названиях дней недели и месяцев: Monday, Sunday, May, September.",
            "В местоимении I («я») — всегда заглавное, в любом месте предложения: My friend and I are students.",
            "В названиях праздников: New Year, Christmas, Easter.",
          ],
        },
        {
          type: "note",
          text: "Со строчной буквы пишутся: названия времён года (winter, spring, summer, autumn), школьных предметов (maths, history, English — язык всегда с заглавной), слова mother, father, mum, dad, когда перед ними нет имени: my mum, но Mum is at home (без my — как имя).",
        },
        {
          type: "paragraph",
          text: "Все 26 пар. В колонке «Отличие» видно, какие строчные буквы сильно отличаются от заглавных, а какие — только размером.",
        },
        {
          type: "table",
          headers: ["Заглавная", "Строчная", "Отличие"],
          rows: ALPHABET.map((letter) => ({
            cells: [letter.upper, letter.lower, caseDifference(letter.upper)],
          })),
        },
        { type: "paragraph", text: "Как писать и различать буквы в тетради:" },
        {
          type: "list",
          items: [
            "Высокие буквы поднимаются над строкой: b, d, f, h, k, l, t. Их палочки должны быть выше остальных строчных.",
            "Хвостики вниз, под строку, опускают: g, j, p, q, y.",
            "Легко перепутать b и d: у b кружок справа, у d — слева. Запомни: b — «бочка» с палочкой справа, d — наоборот.",
            "Похожи p и q (у p кружок справа, у q — слева), n и h (у h высокая палочка), u и n (u открыта сверху, n — как «ворота»).",
            "Строчная i — короткая палочка с точкой, j — палочка с точкой и хвостиком вниз; l (эль) — высокая палочка без точки.",
          ],
        },
        {
          type: "note",
          text: "Пиши буквы, проговаривая их английские названия, — так рука и память работают вместе. Слова на отработку похожих букв: bed /bed/ (кровать), bad /bæd/ (плохой), dad /dæd/ (папа), pig /pɪɡ/ (свинья), big /bɪɡ/ (большой), pen /pen/ (ручка), Ben /ben/ (имя Бен).",
        },
        {
          type: "paragraph",
          text: "Примеры с заглавными буквами — прочитай и объясни, почему буква заглавная: My name is Anna. I am from Russia. I speak Russian and a little English. Today is Monday. We live in Moscow. My friend Tom and I are students.",
        },
        {
          type: "quiz",
          title: "Проверь себя: заглавные буквы",
          questions: [
            {
              prompt: "Какое предложение записано правильно?",
              options: [
                "my friend and i are students.",
                "My friend and I are students.",
                "My friend and i are Students.",
                "my Friend and i are students.",
              ],
              correct: 1,
              explain: "С заглавной пишутся первое слово предложения и местоимение I.",
            },
            {
              prompt: "Какое слово пишется со строчной буквы?",
              options: ["Monday", "English", "winter", "Russia"],
              correct: 2,
              explain: "Времена года пишутся со строчной; дни недели, языки и страны — с заглавной.",
            },
            {
              prompt: "У какой буквы строчная форма сильно отличается от заглавной?",
              options: ["C", "O", "S", "D"],
              correct: 3,
              explain: "D–d: у d кружок слева. C–c, O–o, S–s похожи на заглавные, только меньше.",
            },
            {
              prompt: "Выбери правильное окончание: «I speak …» (я говорю по-русски и по-английски).",
              options: [
                "russian and english.",
                "Russian and English.",
                "Russian and english.",
                "russian and English.",
              ],
              correct: 1,
              explain: "Названия языков всегда пишутся с заглавной буквы.",
            },
            {
              prompt: "Какое слово нужно писать с заглавной буквы в середине предложения?",
              options: ["mum (в my mum)", "Tom", "winter", "birthday"],
              correct: 1,
              explain: "Имена пишутся с заглавной; my mum, winter, birthday — со строчной.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "write-1",
          title: "Напиши 26 пар заглавная — строчная",
          kind: "write",
          duration: "~5 мин",
          body: "В тетради напиши весь алфавит заглавными буквами, а под каждой — строчную форму. Обведи 5 пар, которые различаются сильнее всего.",
          answer:
            "A–a, B–b, C–c, D–d, E–e, F–f, G–g, H–h, I–i, J–j, K–k, L–l, M–m, N–n, O–o, P–p, Q–q, R–r, S–s, T–t, U–u, V–v, W–w, X–x, Y–y, Z–z\n\nСильнее всего отличаются: A–a, B–b, D–d, E–e, G–g, H–h, Q–q, R–r.",
        },
        {
          id: "write-2",
          title: "Расставь заглавные буквы в предложениях",
          kind: "write",
          duration: "~5 мин",
          body: "Перепиши предложения в тетрадь, поставив заглавные буквы там, где нужно. Затем проверь себя по ответу и объясни каждую заглавную.\n1. my name is anna. 2. i am from russia. 3. i speak russian and english. 4. today is monday. 5. tom and i are friends. 6. my birthday is in may.",
          answer:
            "1. My name is Anna. — начало предложения, имя.\n2. I am from Russia. — I всегда заглавное, название страны.\n3. I speak Russian and English. — I, названия языков.\n4. Today is Monday. — начало предложения, день недели.\n5. Tom and I are friends. — имя, I.\n6. My birthday is in May. — начало предложения, месяц; birthday и предлог in — со строчной.",
        },
        {
          id: "speak-1",
          title: "Найди заглавные буквы в тексте",
          kind: "speak",
          duration: "~3 мин",
          body: "Возьми любой короткий английский текст (например, стих из раздела «Стихи ABC»). Прочитай вслух 3–4 предложения и назови слова, которые написаны с заглавной буквы. Объясни вслух, почему они заглавные: начало предложения, имя, день недели, язык или I.",
        },
        {
          id: "write-3",
          title: "Напиши 5 предложений о себе",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради 3–5 предложений о себе по-английски: имя, откуда ты, какой язык знаешь, какой сегодня день, кто твой друг. Проверь, где поставил(а) заглавные буквы и не забыл(а) ли заглавное I.",
          answer:
            "Пример: My name is Sergey. I am from Russia. I speak Russian. Today is Monday. My friend is Tom.",
        },
        {
          id: "write-4",
          title: "Напиши строчные буквы по их названиям",
          kind: "write",
          duration: "~3 мин",
          body: "Прочитай названия букв и запиши соответствующие строчные буквы в тетрадь. Затем назови получившиеся буквы вслух.\n1. /biː/  2. /diː/  3. /piː/  4. /kjuː/  5. /dʒiː/  6. /eɪtʃ/  7. /aɪ/  8. /dʒeɪ/  9. /waɪ/  10. /eɪ/",
          answer: "1. b\n2. d\n3. p\n4. q\n5. g\n6. h\n7. i\n8. j\n9. y\n10. a\n\nЕщё раз проверь b–d и p–q: у b и p кружок справа, у d и q — слева.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 день",
          kind: "repeat",
          duration: "~2 мин",
          body: "Через день напиши по памяти 5 правил, когда в английском ставятся заглавные буквы, и приведи по одному примеру на каждое правило.",
          repeat: "1 подход: через 1 день.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "alphabet-04",
      title: "Гласные и согласные буквы",
      summary:
        "Пять гласных, двадцать согласных и особенная буква Y: полный список, примеры и упражнения.",
      blocks: [
        {
          type: "paragraph",
          text: "Все 26 букв делятся на гласные и согласные. Гласных букв пять: A, E, I, O, U. Согласных — двадцать. И есть одна особенная буква — Y: она может вести себя и как согласная, и как гласная.",
        },
        {
          type: "table",
          headers: ["Группа", "Буквы", "Сколько"],
          rows: [
            { cells: ["Гласные", "A, E, I, O, U", "5"] },
            { cells: ["Согласные", "B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Z", "20"] },
            { cells: ["Особенная", "Y", "1"] },
          ],
        },
        {
          type: "paragraph",
          text: "В каждом обычном английском слове есть хотя бы один гласный звук — его обозначает одна из гласных букв или Y. Гласные — «каркас» слова: именно они чаще всего читаются по-разному и определяют, как слово звучит. Слоги в английских словах тоже строятся вокруг гласных: cat — один слог, ta-ble — два, ba-na-na — три.",
        },
        {
          type: "paragraph",
          text: "Буква Y — «двойной агент»:",
        },
        {
          type: "list",
          items: [
            "Как согласная — в начале слова перед гласной, звук /j/ («й»): yes /jes/, yellow /ˈjeləʊ/, you /juː/, year /jɪə/.",
            "Как гласная — в конце односложного слова, звук /aɪ/ («ай»): my /maɪ/, fly /flaɪ/, sky /skaɪ/.",
            "Как гласная — в конце многосложного слова, звук /i/ («и»): happy /ˈhæpi/, city /ˈsɪti/, baby /ˈbeɪbi/, family /ˈfæməli/.",
            "Как гласная — в середине слова, где Y заменяет букву i: gym /dʒɪm/ (спортзал), type /taɪp/ (тип), cycle /ˈsaɪkl/ (велосипед).",
          ],
        },
        {
          type: "note",
          text: "Проверить себя просто: если Y стоит в начале слова перед гласной (yes, yellow) — это согласная /j/; если Y в конце слова (my, happy) или внутри вместо i (gym, type) — гласная. Ещё примеры: yoga /ˈjəʊɡə/ (йога), year /jɪə/ (год), party /ˈpɑːti/ (вечеринка), story /ˈstɔːri/ (история).",
        },
        {
          type: "quiz",
          title: "Проверь себя: гласные и согласные",
          questions: [
            {
              prompt: "Сколько гласных букв в английском алфавите?",
              options: ["3", "5", "6", "20"],
              correct: 1,
              explain: "A, E, I, O, U — пять гласных, согласных — 20.",
            },
            {
              prompt: "Какая буква может быть и гласной, и согласной?",
              options: ["W", "Y", "H", "U"],
              correct: 1,
              explain: "Y /j/ в yes — согласная; /aɪ/ в my и /i/ в happy — гласная.",
            },
            {
              prompt: "В каком слове Y — согласная?",
              options: ["my", "happy", "yes", "fly"],
              correct: 2,
              explain: "В начале слова перед гласной Y даёт звук /j/.",
            },
            {
              prompt: "Сколько гласных букв в слове family?",
              options: ["1", "2", "3", "4"],
              correct: 2,
              explain: "a, i и Y /i/ — три гласные.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Послушай гласные и слова с Y",
          kind: "listen",
          duration: "~3 мин",
          body: "Прослушай названия гласных букв и повтори их 3 раза. Затем послушай слова с буквой Y и определи на слух, где Y — гласная, а где согласная.",
          audio: ["A", "E", "I", "O", "U", "Y", "my", "happy", "yes", "yellow"],
          repeat: "Повтори 3 раза; назови гласные и в обратном порядке: U, O, I, E, A.",
        },
        {
          id: "write-1",
          title: "Гласные и примеры слов",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради 5 гласных букв в столбик и рядом с каждой — по два слова, которые с неё начинаются. Отдельно выпиши слова yes, yellow, my, fly, happy, city и подчеркни, где Y — согласная, а где гласная.",
          answer:
            "A — apple (яблоко), arm (рука)\nE — egg (яйцо), elephant (слон)\nI — ice (лёд), igloo (иглу)\nO — orange (апельсин), octopus (осьминог)\nU — umbrella (зонт), uncle (дядя)\n\nY: yes, yellow — согласная (/j/); my, fly — гласная (/aɪ/); happy, city — гласная (/i/).",
        },
        {
          id: "check-1",
          title: "Найди гласные в словах",
          kind: "check",
          duration: "~3 мин",
          body: "Выпиши слова и определи: сколько в них гласных букв и какую роль играет Y. 1. cat 2. book 3. my 4. fly 5. yellow 6. happy 7. family 8. you.",
          answer:
            "1. cat — 1 гласная: a.\n2. book — 2 гласные: oo.\n3. my — Y гласная (/aɪ/).\n4. fly — Y гласная (/aɪ/).\n5. yellow — 2 гласные: e, o; Y согласная (/j/).\n6. happy — 2 гласные: a и Y (/i/).\n7. family — 3 гласные: a, i, Y (/i/).\n8. you — 2 гласные: ou; Y согласная (/j/).",
        },
        {
          id: "speak-1",
          title: "Назови гласные, согласные и примеры с Y",
          kind: "speak",
          duration: "~2 мин",
          body: "Назови вслух пять гласных букв по-английски — сначала по порядку (A, E, I, O, U), потом в обратном порядке. Затем назови все 20 согласных по таблице, проговаривая английские названия. В конце приведи по одному своему примеру на каждую роль Y: согласная в начале слова, /aɪ/ в конце, /i/ в конце многосложного слова.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 день",
          kind: "repeat",
          duration: "~2 мин",
          body: "Через день назови 5 гласных букв и 20 согласных (можно по таблице), затем объясни вслух, когда Y бывает гласной, а когда согласной, и приведи по 2 своих примера на каждый случай.",
          repeat: "1 подход: через 1 день.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "alphabet-05",
      title: "Буквы и звуки: почему букв 26, а звуков около 44",
      summary:
        "Чем буква отличается от звука, что такое транскрипция, как читаются гласные и «двуликие» согласные — полная таблица с примерами.",
      blocks: [
        {
          type: "paragraph",
          text: "Буква — это то, что мы пишем. Звук — то, что мы слышим и произносим. В английском алфавите 26 букв, а звуков около 44 (примерно 24 согласных и 20 гласных). Из-за этого одна и та же буква в разных словах читается по-разному, а некоторые сочетания букв дают один звук: sh — /ʃ/ (shop), th — /θ/ (think).",
        },
        {
          type: "paragraph",
          text: "Чтобы знать, как слово звучит, в словарях рядом с ним пишут транскрипцию — запись звуков специальными значками: cat [kæt], name [neɪm], book [bʊk]. Транскрипция всегда в квадратных [ ] или косых / / скобках; она показывает звучание, а не написание.",
        },
        {
          type: "note",
          text: "Транскрипции в этом уроке — британские (BrE). В американском варианте (AmE) после гласных произносится r (car /kɑːr/), а звук /ɒ/ часто заменяется на /ɑː/ или /ɔː/ (dog /dɑːɡ/). Различия не мешают понимать друг друга — важно придерживаться одного варианта при чтении транскрипции.",
        },
        {
          type: "paragraph",
          text: "Гласные буквы A, E, I, O, U (и Y) чаще всего читаются двумя способами: кратко — в закрытом слоге (cat, pen, big, dog, cup), и как в алфавите — в открытом слоге или с немой e на конце (name, he, five, go, blue). Вот основные случаи:",
        },
        {
          type: "table",
          headers: ["Буква", "Звук", "Пример", "Перевод"],
          rows: [
            { cells: ["A", "/æ/", "cat", "кошка"], audio: ["cat"] },
            { cells: ["A", "/eɪ/", "name", "имя"], audio: ["name"] },
            { cells: ["A", "/ɑː/", "car", "машина"], audio: ["car"] },
            { cells: ["E", "/e/", "pen", "ручка"], audio: ["pen"] },
            { cells: ["E", "/iː/", "he", "он"], audio: ["he"] },
            { cells: ["I", "/ɪ/", "big", "большой"], audio: ["big"] },
            { cells: ["I", "/aɪ/", "five", "пять"], audio: ["five"] },
            { cells: ["O", "/ɒ/", "dog", "собака"], audio: ["dog"] },
            { cells: ["O", "/əʊ/", "go", "идти"], audio: ["go"] },
            { cells: ["U", "/ʌ/", "cup", "чашка"], audio: ["cup"] },
            { cells: ["U", "/uː/", "blue", "синий"], audio: ["blue"] },
            { cells: ["Y", "/j/", "yes", "да"], audio: ["yes"] },
            { cells: ["Y", "/aɪ/", "my", "мой"], audio: ["my"] },
            { cells: ["Y", "/i/", "happy", "счастливый"], audio: ["happy"] },
          ],
        },
        {
          type: "paragraph",
          text: "Согласные буквы чаще всего читаются одним звуком: B /b/ (book), D /d/ (dog), F /f/ (fish), H /h/ (house), J /dʒ/ (jam), K /k/ (key), L /l/ (lion), M /m/ (milk), N /n/ (nose), P /p/ (pen), R /r/ (rabbit), T /t/ (table), V /v/ (van), W /w/ (window), Z /z/ (zebra). Буква Q без u почти не встречается, а в сочетании qu читается /kw/ (queen /kwiːn/). Буква X — это сразу два звука /ks/ (box) или особый случай /z/ в начале слова (xylophone). Букву Y мы уже разобрали в разделе 4: это согласная /j/ (yes) или гласная. Некоторые согласные — «двуликие»:",
        },
        {
          type: "list",
          items: [
            "C читается /k/ перед a, o, u и согласными (cat, cup, clock) и /s/ перед e, i, y (city, cycle).",
            "G читается /g/ перед a, o, u и согласными (go, game, green) и /dʒ/ перед e, i, y (page, gym).",
            "S чаще всего читается /s/ (sun, sister), но в конце слов после гласного или звонкого согласного и в некоторых служебных словах — /z/ (is, his, dogs).",
            "X в начале слова читается /z/ (xylophone), в конце и в середине — /ks/ (box, text), реже /gz/ (exam).",
          ],
        },
        {
          type: "note",
          text: "Важно: в английском буквы и звуки — не одно и то же. Слово cat состоит из трёх букв и трёх звуков /kæt/, а слово book — из четырёх букв, но трёх звуков /bʊk/ (oo читается одним долгим звуком).",
        },
        {
          type: "quiz",
          title: "Проверь себя: буквы и звуки",
          questions: [
            {
              prompt: "Чем буква отличается от звука?",
              options: [
                "Букву мы пишем, звук — слышим и произносим",
                "Это одно и то же",
                "Звук мы пишем, букву произносим",
                "Буквы есть только в английском",
              ],
              correct: 0,
            },
            {
              prompt: "Сколько звуков (примерно) в английском языке?",
              options: ["26", "33", "44", "20"],
              correct: 2,
              explain: "Букв 26, а звуков около 44: примерно 24 согласных и 20 гласных.",
            },
            {
              prompt: "Как читается буква C в слове city?",
              options: ["/k/", "/s/", "/tʃ/", "/z/"],
              correct: 1,
              explain: "Перед e, i, y буква C читается /s/.",
            },
            {
              prompt: "В каком слове буква G читается /dʒ/?",
              options: ["go", "game", "green", "page"],
              correct: 3,
              explain: "Перед e, i, y буква G читается /dʒ/: page, gym.",
            },
            {
              prompt: "Сколько звуков в слове book?",
              options: ["3", "4", "5", "2"],
              correct: 0,
              explain: "/bʊk/: oo даёт один гласный звук.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Послушай: одна буква — разные звуки",
          kind: "listen",
          duration: "~3 мин",
          body: "Прослушай слова и повтори каждое вслух. Постарайся услышать, что одна и та же буква (A, E, I, O, U, C, G, S) в разных словах звучит по-разному.",
          audio: ["cat", "name", "car", "pen", "he", "big", "five", "dog", "go", "cup", "blue", "city", "page", "is", "happy"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Выпиши группы слов и подчеркни букву",
          kind: "write",
          duration: "~5 мин",
          body: "Выпиши в тетрадь группы слов и подчеркни букву, которая читается по-разному. Проговори каждую группу вслух, называя звуки:\n1. cat — name — car\n2. pen — he\n3. big — five\n4. dog — go\n5. cup — blue\n6. cat — city\n7. go — page\n8. sun — is",
          answer:
            "1. A: /æ/ cat — /eɪ/ name — /ɑː/ car\n2. E: /e/ pen — /iː/ he\n3. I: /ɪ/ big — /aɪ/ five\n4. O: /ɒ/ dog — /əʊ/ go\n5. U: /ʌ/ cup — /uː/ blue\n6. C: /k/ cat — /s/ city\n7. G: /g/ go — /dʒ/ page\n8. S: /s/ sun — /z/ is",
        },
        {
          id: "check-1",
          title: "Проверь себя: какой звук у буквы?",
          kind: "check",
          duration: "~3 мин",
          body: "Ответь на вопросы, затем проверь себя по ответам.\n1. В каких словах буква C читается /s/? city, cat, cup, cycle.\n2. В каких словах буква G читается /dʒ/? go, page, gym, game.\n3. В каких словах буква A читается /eɪ/? cat, name, car, game.\n4. В каких словах буква O читается /əʊ/? dog, go, note, not.\n5. Сколько звуков в слове book: 4 или 3?",
          answer:
            "1. city, cycle (перед i и y).\n2. page, gym (перед e и y).\n3. name, game (открытый слог с немой e).\n4. go, note (открытый слог).\n5. 3 звука: /bʊk/ — oo даёт один звук.",
        },
        {
          id: "speak-1",
          title: "Назови свои примеры",
          kind: "speak",
          duration: "~2 мин",
          body: "Приведи вслух по одному своему примеру (можно искать слова в словаре или в стихах): слово, где A читается /æ/, где C читается /s/, где G читается /dʒ/, где Y читается как гласная. Назови слово и звук.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 день",
          kind: "repeat",
          duration: "~2 мин",
          body: "Через день расскажи вслух: чем буква отличается от звука, почему букв 26, а звуков около 44, что такое транскрипция. Затем приведи по 2 своих примера, где одна и та же буква читается по-разному.",
          repeat: "1 подход: через 1 день.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "alphabet-06",
      title: "Spelling: называем слова по буквам",
      summary:
        "Как диктовать имя, email и незнакомые слова по буквам: готовые фразы, примеры, расшифровка слов и тренировка с преподавателем.",
      blocks: [
        {
          type: "paragraph",
          text: "Spelling (спеллинг) — умение назвать слово по буквам. Это нужно каждый раз, когда вы называете имя, фамилию, email, адрес или незнакомое слово. В английском называют не звуки, а названия букв: A — /eɪ/, N — /en/ — поэтому spelling — это отдельный навык, который тренируют.",
        },
        {
          type: "paragraph",
          text: "Полезные фразы для диалога:",
        },
        {
          type: "list",
          items: [
            "What's your name? — Как вас зовут?",
            "How do you spell your name? / How do you spell it? — Как пишется ваше имя? (дословно: «Как вы называете его по буквам?»)",
            "Could you spell that, please? — Продиктуйте по буквам, пожалуйста.",
            "It's spelled A-N-N-A. — Пишется A-N-N-A.",
            "My name is Sergey — S-E-R-G-E-Y. — Меня зовут Сергей — С-Е-Р-Г-Е-Й.",
          ],
        },
        {
          type: "paragraph",
          text: "Примеры spelling. Нажимай 🔊, чтобы услышать слово целиком, а затем продиктуй его по буквам сам(а).",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Spelling", "Как звучит по буквам"],
          rows: [
            { cells: ["Anna", "имя", "A-N-N-A", "/eɪ-en-en-eɪ/"], audio: ["Anna"] },
            { cells: ["Tom", "имя", "T-O-M", "/tiː-əʊ-em/"], audio: ["Tom"] },
            { cells: ["Mary", "имя", "M-A-R-Y", "/em-eɪ-ɑː-waɪ/"], audio: ["Mary"] },
            { cells: ["Sergey", "имя", "S-E-R-G-E-Y", "/es-iː-ɑː-dʒiː-iː-waɪ/"], audio: ["Sergey"] },
            { cells: ["cat", "кошка", "C-A-T", "/siː-eɪ-tiː/"], audio: ["cat"] },
            { cells: ["book", "книга", "B-O-O-K", "/biː-əʊ-əʊ-keɪ/"], audio: ["book"] },
            { cells: ["dog", "собака", "D-O-G", "/diː-əʊ-dʒiː/"], audio: ["dog"] },
            { cells: ["English", "английский", "E-N-G-L-I-S-H", "/iː-en-dʒiː-el-aɪ-es-eɪtʃ/"], audio: ["English"] },
          ],
        },
        {
          type: "paragraph",
          text: "Как диктовать email: @ называется at («эт»), точка — dot («дот»), нижнее подчёркивание _ — underscore («андерскор»), дефис - — hyphen («хайфен»). Например, anna_25@mail.ru читается по буквам так: A-N-N-A, underscore, two, five, at, M-A-I-L, dot, R-U.",
        },
        {
          type: "paragraph",
          text: "Если в слове две одинаковые буквы подряд, их часто так и называют — double: Anna → A — double N — A; book → B — double O — K; hello → H-E — double L — O. А ещё названия букв нужны, чтобы читать аббревиатуры: TV /tiː-viː/ (телевизор), OK /əʊ-keɪ/, PC /piː-siː/ (компьютер), USA /juː-es-eɪ/, UK /juː-keɪ/, WC /ˈdʌbljuː-siː/ (туалет).",
        },
        {
          type: "note",
          text: "Совет: если собеседник не понял букву, не повторяй её громче — назови слово-подсказку. В английском для этого используют имена: A for Anna, B for Bob, C for Cat, D for David… Например: «It's M — M for Mary».",
        },
        {
          type: "quiz",
          title: "Проверь себя: spelling",
          questions: [
            {
              prompt: "Как попросить продиктовать имя по буквам?",
              options: [
                "How do you spell your name?",
                "What's your name?",
                "How old are you?",
                "Where are you from?",
              ],
              correct: 0,
            },
            {
              prompt: "Как прочитать по буквам слово dog?",
              options: ["/diː-əʊ-dʒiː/", "/biː-əʊ-biː/", "/diː-əʊ-ɡiː/", "/diː-ɒ-ɡiː/"],
              correct: 0,
              explain: "D /diː/, O /əʊ/, G /dʒiː/.",
            },
            {
              prompt: "Что означает слово at при диктовке email?",
              options: ["точка", "значок @ («собака»)", "дефис", "нижнее подчёркивание"],
              correct: 1,
              explain: "dot — точка, underscore — _, hyphen — -.",
            },
            {
              prompt: "Как уточнить букву, если собеседник её не понял?",
              options: [
                "«It's M — M for Mary»",
                "Повторить букву громче",
                "Назвать её по-русски: «эм»",
                "Показать на неё в алфавите",
              ],
              correct: 0,
              explain: "Слово-подсказка (M for Mary) снимает путаницу между похожими буквами.",
            },
            {
              prompt: "Как по буквам прочитать имя Anna?",
              options: [
                "A-N-N-A — /eɪ-en-en-eɪ/",
                "A-N-A — /eɪ-en-eɪ/",
                "A-N-N-A — /eɪ-en-en-eɪ-en/",
                "A-N-N-A — /eɪ-en-eɪ-en/",
              ],
              correct: 0,
              explain: "Можно и так: A — double N — A.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Послушай названия частых букв",
          kind: "listen",
          duration: "~2 мин",
          body: "Прослушай, как звучат названия букв, которые чаще всего встречаются в именах и email, и повтори каждую 2 раза.",
          audio: ["A", "N", "S", "R", "G", "Y", "W", "E", "M", "D", "O"],
          repeat: "Повтори каждую букву 2 раза.",
        },
        {
          id: "speak-1",
          title: "Продиктуй своё имя и email по буквам",
          kind: "speak",
          duration: "~3–4 мин",
          body: "Проговори по буквам своё имя и фамилию, называя буквы по-английски. Затем скажи вслух фразу целиком: «My name is … — it's spelled …». Потом продиктуй по буквам свой email (не забывай: at, dot, underscore, hyphen). Если имя короткое — потренируйся ещё на имени друга или на слове English.",
          repeat: "Повтори 3 раза, пока не получится без запинки.",
        },
        {
          id: "write-1",
          title: "Запиши имя и его spelling",
          kind: "write",
          duration: "~3 мин",
          body: "Напиши в тетради своё имя (или имя друга) латинскими буквами, а под ним — как оно произносится по буквам. Например: Anna → A-N-N-A (/eɪ-en-en-eɪ/).",
          answer:
            "Пример: Anna → A-N-N-A (/eɪ-en-en-eɪ/); Sergey → S-E-R-G-E-Y (/es-iː-ɑː-dʒiː-iː-waɪ/).\nНазвания букв: A /eɪ/, E /iː/, N /en/, R /ɑː/, S /es/, G /dʒiː/, Y /waɪ/, W /ˈdʌbljuː/.",
        },
        {
          id: "write-2",
          title: "Запиши слова, продиктованные по буквам",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши в тетрадь слова, которые диктуют по буквам. Затем продиктуй каждое слово вслух сам(а).\n1. /dʒeɪ-eɪ-en-iː/\n2. /biː-əʊ-biː/\n3. /piː-iː-en/\n4. /es-juː-en/\n5. /biː-əʊ-eks/\n6. /el-iː-əʊ/",
          answer: "1. Jane\n2. Bob\n3. pen\n4. sun\n5. box\n6. Leo",
        },
        {
          id: "check-1",
          title: "Расшифруй слова, записанные по буквам",
          kind: "check",
          duration: "~3 мин",
          body: "Прочитай spelling вслух и запиши слово буквами:\n1. /siː-eɪ-tiː/\n2. /biː-əʊ-əʊ-keɪ/\n3. /diː-əʊ-dʒiː/\n4. /ef-aɪ-es-eɪtʃ/\n5. /eɪ-piː-piː-el-iː/",
          answer: "1. cat\n2. book\n3. dog\n4. fish\n5. apple",
        },
        {
          id: "teacher-1",
          title: "Продиктуй имя преподавателю и запиши слово под диктовку",
          kind: "teacher",
          duration: "~3 мин",
          body: "Продиктуй преподавателю своё имя или email по буквам — он проверит, правильно ли ты называешь буквы. Затем попроси его продиктовать тебе по буквам незнакомое слово, а ты запиши его и проверь.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день продиктуй по буквам своё имя и email вслух. Через 3 дня — имя друга или любое новое слово из словаря. Если ошибаешься в названиях букв — повтори раздел 2.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },
  ],
};

export const A0_LESSONS: Record<string, A0Lesson> = {
  alphabet: ALPHABET_LESSON,
  reading: READING_LESSON,
  sounds: SOUNDS_LESSON,
  introductions: INTRODUCTIONS_LESSON,
  phrases: PHRASES_LESSON,
  "numbers-time": NUMBERS_TIME_LESSON,
  "family-people": FAMILY_PEOPLE_LESSON,
  "colours-descriptions": COLOURS_DESCRIPTIONS_LESSON,
  "everyday-words": EVERYDAY_WORDS_LESSON,
  "to-be": TO_BE_LESSON,
  nouns: NOUNS_LESSON,
  "present-simple": PRESENT_SIMPLE_LESSON,
};

export function getA0Lesson(slug: string): A0Lesson | undefined {
  return A0_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: A0Lesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
