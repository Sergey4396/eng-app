// Тесты и игры раздела «Английский для детей» (порт EnglishForChildren: 41 тест по 5 уровням + бонусный тест).

import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";
import {
  KIDS_LEVEL_BY_ID,
  KIDS_LVL2_CATEGORY_WORDS,
  kidsDictionaryWords,
  kidsPupilLevel,
  type KidsLevelId,
  type KidsPupilLevel,
  type KidsWord,
} from "@/lib/kidsData";

function img(name: string): string {
  return KIDS_IMAGE_MAP[name] ?? "";
}

export type KidsTestDef = {
  id: string;
  levelId: KidsLevelId;
  /** Номер внутри уровня (с 1). */
  index: number;
  titleRu: string;
  subtitleRu: string;
  words: KidsWord[];
  icon: string;
  bonus?: boolean;
};

type Group = { from: number; to: number; label: string };

function levelWords(levelId: KidsLevelId): KidsWord[] {
  return KIDS_LEVEL_BY_ID[levelId].words;
}

function buildTests(
  levelId: KidsLevelId,
  groups: Group[],
  icons: string[],
  noun: string,
  plural: string,
): KidsTestDef[] {
  const words = levelWords(levelId);
  return groups.map((g, i) => {
    const pool = words.slice(g.from, g.to + 1);
    const isAll = g.from === 0 && g.to === words.length - 1;
    const subtitle = isAll ? `все ${plural} (${words.length})` : `${noun} ${g.from + 1}–${g.to + 1}`;
    return {
      id: `${levelId}-${i + 1}`,
      levelId,
      index: i + 1,
      titleRu: `Тест ${i + 1}`,
      subtitleRu: subtitle,
      words: pool,
      icon: icons[i] ?? icons[icons.length - 1] ?? "",
    };
  });
}

const range = (from: number, to: number): Group => ({ from, to, label: `${from + 1}–${to + 1}` });

// 1 уровень: 5 групп по 9–10 слов + все 47 слов (уровни тестов 1–6).
const LVL1_TESTS = buildTests(
  "lvl1",
  [range(0, 9), range(10, 19), range(20, 28), range(29, 37), range(38, 46), range(0, 46)],
  ["testButtonImage1", "testButtonImage2", "testButtonImage3", "testButtonImage4", "testButtonImage5", "testButtonImage6"].map(img),
  "слова",
  "47 слов",
);

// 2 уровень: животные (7–10), одежда (11–14), еда (15–18).
// Порядок слов в группах — как в animalWordsEn5 / clothesWordsEn5 / mealWordsEn5 из Content.swift.
const LVL2_ICONS = Array.from({ length: 12 }, (_, i) => img(`testButtonImageSecondLvl${i}`));
const LVL2_BY_EN = new Map(levelWords("lvl2").map((w) => [w.en, w]));
function lvl2Words(list: string[]): KidsWord[] {
  return list.map((en) => LVL2_BY_EN.get(en)).filter((w): w is KidsWord => Boolean(w));
}
function lvl2Test(index: number, subtitleRu: string, words: KidsWord[]): KidsTestDef {
  return {
    id: `lvl2-${index + 1}`,
    levelId: "lvl2",
    index: index + 1,
    titleRu: `Тест ${index + 1}`,
    subtitleRu,
    words,
    icon: LVL2_ICONS[index] ?? "",
  };
}
const LVL2_TESTS: KidsTestDef[] = (() => {
  const out: KidsTestDef[] = [];
  const categories: Array<{ key: "animals" | "clothes" | "food"; title: string }> = [
    { key: "animals", title: "Животные" },
    { key: "clothes", title: "Одежда" },
    { key: "food", title: "Еда" },
  ];
  for (const { key, title } of categories) {
    const all = lvl2Words(KIDS_LVL2_CATEGORY_WORDS[key]);
    out.push(lvl2Test(out.length, `${title} 1–11`, all.slice(0, 11)));
    out.push(lvl2Test(out.length, `${title} 12–22`, all.slice(11, 22)));
    out.push(lvl2Test(out.length, `${title} 23–${all.length}`, all.slice(22)));
    out.push(lvl2Test(out.length, `Все: ${title.toLowerCase()} (${all.length})`, all));
  }
  return out;
})();

// 3 уровень: числа 1–100, 10 групп по 10 + все 100.
const LVL3_TESTS = buildTests(
  "nums",
  [
    range(0, 9), range(10, 19), range(20, 29), range(30, 39), range(40, 49),
    range(50, 59), range(60, 69), range(70, 79), range(80, 89), range(90, 99),
    range(0, 99),
  ],
  Array.from({ length: 11 }, (_, i) => img(`${i + 1}-min`)),
  "числа",
  "100 чисел",
);

// 4 уровень: глаголы (30–35).
const LVL4_TESTS = buildTests(
  "verbs",
  [range(0, 9), range(10, 19), range(20, 29), range(30, 39), range(40, 51), range(0, 51)],
  Array.from({ length: 6 }, (_, i) => img(`v${i + 1}-min`)),
  "глаголы",
  "52 глагола",
);

// 5 уровень: прилагательные (36–41).
const LVL5_TESTS = buildTests(
  "adjs",
  [range(0, 9), range(10, 19), range(20, 29), range(30, 39), range(40, 47), range(0, 47)],
  Array.from({ length: 6 }, (_, i) => img(`a${i + 1}-min`)),
  "слова",
  "48 слов",
);

export const KIDS_TESTS: Record<KidsLevelId, KidsTestDef[]> = {
  lvl1: LVL1_TESTS,
  lvl2: LVL2_TESTS,
  nums: LVL3_TESTS,
  verbs: LVL4_TESTS,
  adjs: LVL5_TESTS,
};

export const KIDS_BONUS_ICON = img("bonusTestImage");

export function kidsTestsForPupil(level: KidsPupilLevel): KidsTestDef[] {
  return KIDS_TESTS[level.testLevel];
}

/** Бонусный тест: слова текущего уровня, за каждый правильный ответ — двойная награда. */
export function makeKidsBonusTest(levelId: KidsLevelId, pupilLevel?: number): KidsTestDef {
  const words = pupilLevel !== undefined
    ? kidsDictionaryWords(kidsPupilLevel(pupilLevel))
    : levelWords(levelId);
  const title = KIDS_LEVEL_BY_ID[levelId]?.titleRu ?? "";
  return {
    id: "bonus",
    levelId,
    index: 0,
    titleRu: "Бонусный тест",
    subtitleRu: `×2 морковки за ответ · слова: ${title.toLowerCase()}`,
    words: words.length >= 4 ? words : levelWords("lvl1"),
    icon: KIDS_BONUS_ICON,
    bonus: true,
  };
}

export const KIDS_TEST_QUESTIONS = 20;
export const KIDS_TEST_CARROT_PER_ANSWER = 1;
export const KIDS_TEST_FINISH_BONUS = 20;

// ---------------------------------------------------------------------------
// Игры
// ---------------------------------------------------------------------------

export type KidsGameId = "flying" | "letters" | "spinner" | "moles" | "catch" | "runner" | "drawing" | "piano";

export type KidsGameDef = {
  id: KidsGameId;
  titleRu: string;
  descRu: string;
  price: number;
  icons: string[];
  /** Короткая подсказка внизу экрана игры. */
  hintRu: string;
};

export const KIDS_GAMES: KidsGameDef[] = [
  {
    id: "flying",
    titleRu: "Летающие",
    descRu: "Картинки со словами летают по экрану. Толкайте их — они говорят слова по-английски.",
    price: 16,
    icons: [img("apple1-min")],
    hintRu: "Толкайте картинки пальцем или мышью. Если сильно бросить картинку — она произнесёт слово. Кнопка «+» добавляет ещё картинку.",
  },
  {
    id: "letters",
    titleRu: "Падение букв",
    descRu: "Буквы падают и перемешиваются. Перетащите каждую букву на её место.",
    price: 9,
    icons: [img("A-min")],
    hintRu: "Нажмите, чтобы начать: буквы упадут. Перетаскивайте буквы на их серые места — когда все 26 букв встанут на место, вы победили.",
  },
  {
    id: "spinner",
    titleRu: "Спиннеры",
    descRu: "Раскрутите спиннер, меняйте игрушки, цвет фона и включайте огонь.",
    price: 21,
    icons: [img("spinner5-min")],
    hintRu: "Нажимайте на спиннер — он раскрутится. Маленький спиннер меняет игрушку, квадрат — цвет фона, круг — скорость, огонёк — огненный режим.",
  },
  {
    id: "moles",
    titleRu: "Кроты",
    descRu: "Бейте молотком кротов, которые вылезают из норок. Кроты утащат морковки, если зазеваться!",
    price: 32,
    icons: [img("moleStartWindow")],
    hintRu: "Нажимайте на вылезающих кротов. Если крот спрячется сам — он утащит одну морковку. Рекорд сохраняется.",
  },
  {
    id: "catch",
    titleRu: "Поймай!",
    descRu: "Ёжик собирает падающие яблоки и ягоды 2 минуты. Успейте набрать больше всех!",
    price: 44,
    icons: [img("hedgehogStartImage")],
    hintRu: "Водите пальцем или мышью по полю — ёжик бежит за ним. Яблоки и ягоды дают очки, сыр замедляет ёжика, а молния ускоряет.",
  },
  {
    id: "runner",
    titleRu: "Бегущий ёжик",
    descRu: "Ёжик бежит по траве, собирает монеты и уворачивается от стен и луж. Продержитесь 2 минуты!",
    price: 15,
    icons: [img("run_00001")],
    hintRu: "Водите пальцем или мышью по полю — ёжик бежит за пальцем. Собирайте монеты, не врезайтесь в стены и не попадайте в лужи. Раунд длится 2 минуты.",
  },
  {
    id: "drawing",
    titleRu: "Рисование",
    descRu: "Свободное рисование: 21 цвет, узорные краски, три кисточки и ластик-очистка.",
    price: 25,
    icons: [img("color1"), img("color4"), img("color7"), img("color10")],
    hintRu: "Рисуйте пальцем или мышью на белом листе. Справа — цвета и узорные краски, снизу — толщина кисти и корзина.",
  },
  {
    id: "piano",
    titleRu: "Пианино",
    descRu: "Настоящее пианино с десятью клавишами: нажимайте и сочиняйте мелодию.",
    price: 19,
    icons: [img("piano")],
    hintRu: "Нажимайте на клавиши пианино — каждая играет свою ноту. Можно нажимать несколько клавиш подряд или одновременно.",
  },
];

export const KIDS_GAME_BY_ID: Record<KidsGameId, KidsGameDef> = Object.fromEntries(
  KIDS_GAMES.map((g) => [g.id, g]),
) as Record<KidsGameId, KidsGameDef>;

export function resolveKidsGameHash(hash: string): KidsGameId | null {
  const id = hash.replace(/^#/, "").toLowerCase();
  return KIDS_GAMES.some((g) => g.id === id) ? (id as KidsGameId) : null;
}
