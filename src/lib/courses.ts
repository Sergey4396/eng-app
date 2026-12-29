// Реестр курсов уровней A0 и A1 для универсальных компонентов и страниц /a0, /a1.
// Контент каждого уровня лежит в своих файлах src/content/a0*.ts и a1*.ts.

import { A0_GROUPS, A0_TOTAL_ITEMS } from "@/content/a0";
import {
  A0_GROUP_DICTIONARY_TOPICS,
  DICTIONARY_TOPICS as A0_DICTIONARY_TOPICS,
  DICTIONARY_TOTAL_WORDS as A0_DICTIONARY_TOTAL_WORDS,
} from "@/content/a0Dictionary";
import { A0_LESSONS } from "@/content/a0Lessons";
import { A1_GROUPS, A1_TOTAL_ITEMS } from "@/content/a1";
import {
  A1_DICTIONARY_TOPICS,
  A1_DICTIONARY_TOTAL_WORDS,
  A1_GROUP_DICTIONARY_TOPICS,
} from "@/content/a1Dictionary";
import { A1_LESSONS } from "@/content/a1Lessons";
import { A2_GROUPS, A2_TOTAL_ITEMS } from "@/content/a2";
import {
  A2_DICTIONARY_TOPICS,
  A2_DICTIONARY_TOTAL_WORDS,
  A2_GROUP_DICTIONARY_TOPICS,
} from "@/content/a2Dictionary";
import { A2_LESSONS } from "@/content/a2Lessons";
import { B1A_GROUPS, B1A_TOTAL_ITEMS } from "@/content/b1a";
import {
  B1A_DICTIONARY_TOPICS,
  B1A_DICTIONARY_TOTAL_WORDS,
  B1A_GROUP_DICTIONARY_TOPICS,
} from "@/content/b1aDictionary";
import { B1A_LESSONS } from "@/content/b1aLessons";
import type { CourseConfig, CourseId } from "@/content/courseTypes";
import { buildFinalTestBank } from "@/lib/course";

function defineCourse(partial: Omit<CourseConfig, "finalTestBankSize">): CourseConfig {
  const finalTestBankSize = buildFinalTestBank(partial as CourseConfig).length;
  return { ...partial, finalTestBankSize };
}

const A0_COURSE: CourseConfig = defineCourse({
  id: "a0",
  level: "A0",
  hub: {
    eyebrow: "Уровень A0 · с нуля",
    title: "Английский с нуля: что нужно знать на уровне A0",
    intro:
      "A0 — старт с полного нуля: алфавит, чтение, первые слова и самые простые фразы. Здесь {groups} тем и {items} пунктов. Открывай тему и честно отмечай каждый пункт: «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю». Возвращайся к списку, когда что-то подтянется.",
    completeMessage:
      "Курс A0 пройден: все уроки, словарь и чек-лист — на твёрдую. Отличная работа!",
    finalTestCardText:
      "Случайные вопросы из всех {lessons} уроков: результат по темам и разбор ошибок. Вопросы и варианты каждый раз новые.",
    dictionaryCardText:
      "Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю» и повторяй то, в чём ещё не уверен(а).",
  },
  dictionary: {
    intro:
      "Все слова курса A0 по темам: приветствия, числа и время, семья, дом и еда, цвета, глаголы, местоимения и вопросительные слова. У каждого слова — транскрипция, перевод, пример с переводом и озвучка.",
  },
  finalTest: {
    storageKey: "eng-app:a0-final-test-result",
    title: "Итоговый тест A0",
    intro:
      "Проверь, как усвоен весь курс A0: {length} случайных вопросов, по два из каждой темы и ещё один из случайной темы. Варианты ответа каждый раз перемешиваются. В конце — результат по темам и разбор ошибок со ссылками на уроки.",
    levels: {
      excellent: {
        title: "Отлично! Курс A0 освоен",
        description:
          "Ты уверенно отвечаешь почти на все вопросы по всем темам. Если хочешь проверить себя ещё раз — пройди тест заново: вопросы и порядок вариантов каждый раз новые.",
      },
      good: {
        title: "Хороший результат!",
        description:
          "Большинство тем уже на хорошем уровне. Ниже видно, где есть ошибки: загляни в уроки по этим темам и попробуй пройти тест ещё раз — новый набор вопросов будет другим.",
      },
      "keep-going": {
        title: "Есть над чем поработать",
        description:
          "Не переживай: тест охватывает весь курс A0 целиком. Начни с тем, где были ошибки, — уроки, словарь и чек-лист помогут подтянуть материал, а тест можно пройти ещё раз.",
      },
    },
  },
  related: [{ href: "/a1", label: "Уровень A1 →" }],
  groups: A0_GROUPS,
  totalItems: A0_TOTAL_ITEMS,
  lessons: A0_LESSONS,
  dictionaryTopics: A0_DICTIONARY_TOPICS,
  dictionaryTotalWords: A0_DICTIONARY_TOTAL_WORDS,
  groupDictionaryTopics: A0_GROUP_DICTIONARY_TOPICS,
});

const A1_COURSE: CourseConfig = defineCourse({
  id: "a1",
  level: "A1",
  hub: {
    eyebrow: "Уровень A1 · продолжающим",
    title: "Английский A1: что нужно знать и уметь",
    intro:
      "A1 — уверенный старт в повседневном английском: {groups} тем о себе, семье, доме, городе, покупках, учёбе, здоровье и планах. Здесь {items} пунктов: настоящее, прошедшее и будущее время, около 500 новых слов и разговорные фразы. Отмечай каждый пункт честно: «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю», — и возвращайся к слабым местам.",
    completeMessage:
      "Курс A1 пройден: все уроки, словарь и чек-лист — на твёрдую. Отличная работа! Можно двигаться к A2.",
    finalTestCardText:
      "Случайные вопросы из всех {lessons} уроков: результат по темам и разбор ошибок. Вопросы и варианты каждый раз новые.",
    dictionaryCardText:
      "Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю» и повторяй то, в чём ещё не уверен(а).",
  },
  dictionary: {
    intro:
      "Все слова курса A1 по 16 темам: обо мне, семья и друзья, одежда и вещи, мой день и дом, еда, город, покупки, транспорт, погода, учёба и работа, хобби, здоровье, праздники, Past Simple и планы на будущее. У каждого слова — транскрипция, перевод, пример с переводом и озвучка.",
  },
  finalTest: {
    storageKey: "eng-app:a1-final-test-result",
    title: "Итоговый тест A1",
    intro:
      "Проверь, как усвоен весь курс A1: {length} случайных вопросов из всех {topics} тем курса — из каждой темы хотя бы один вопрос. Варианты ответа каждый раз перемешиваются. В конце — результат по темам и разбор ошибок со ссылками на уроки.",
    levels: {
      excellent: {
        title: "Отлично! Курс A1 освоен",
        description:
          "Ты уверенно отвечаешь почти на все вопросы по всем темам. Если хочешь проверить себя ещё раз — пройди тест заново: вопросы и порядок вариантов каждый раз новые.",
      },
      good: {
        title: "Хороший результат!",
        description:
          "Большинство тем уже на хорошем уровне. Ниже видно, где есть ошибки: загляни в уроки по этим темам и попробуй пройти тест ещё раз — новый набор вопросов будет другим.",
      },
      "keep-going": {
        title: "Есть над чем поработать",
        description:
          "Не переживай: тест охватывает весь курс A1 целиком. Начни с тем, где были ошибки, — уроки, словарь и чек-лист помогут подтянуть материал, а тест можно пройти ещё раз.",
      },
    },
  },
  related: [
    { href: "/a0", label: "← A0" },
    { href: "/a2", label: "Уровень A2 →" },
    { href: "/b1", label: "Уровень B1 →" },
  ],
  groups: A1_GROUPS,
  totalItems: A1_TOTAL_ITEMS,
  lessons: A1_LESSONS,
  dictionaryTopics: A1_DICTIONARY_TOPICS,
  dictionaryTotalWords: A1_DICTIONARY_TOTAL_WORDS,
  groupDictionaryTopics: A1_GROUP_DICTIONARY_TOPICS,
});

const A2_COURSE: CourseConfig = defineCourse({
  id: "a2",
  level: "A2",
  hub: {
    eyebrow: "Уровень A2 · уверенное продолжение",
    title: "Английский A2: что нужно знать и уметь",
    intro:
      "A2 — следующий шаг после A1: {groups} тем о прошлом и опыте, будущем и условиях, правилах, сравнениях, чувствах, онлайн-покупках, рецептах, технологиях, жизни в городе и деревне и природе. Здесь {items} пунктов: Past Continuous, Present Perfect, used to, will и условные предложения, степени сравнения, наречия и около 500 новых слов. Отмечай каждый пункт честно: «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю».",
    completeMessage:
      "Курс A2 пройден: все уроки, словарь и чек-лист — на твёрдую. Отличная работа!",
    finalTestCardText:
      "Случайные вопросы из всех {lessons} уроков: результат по темам и разбор ошибок. Вопросы и варианты каждый раз новые.",
    dictionaryCardText:
      "Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю» и повторяй то, в чём ещё не уверен(а).",
  },
  dictionary: {
    intro:
      "Все слова курса A2 по 16 темам: истории о прошлом, опыт и достижения, «раньше и теперь», предсказания и обещания, условия if, правила и советы, сравнения, превосходная степень, наречия, чувства и настроение, онлайн-покупки и количество, кухня и рецепты, технологии, жизнь в городе и деревне, кино и книги, природа и окружающий мир. У каждого слова — транскрипция, перевод, пример с переводом и озвучка.",
  },
  finalTest: {
    storageKey: "eng-app:a2-final-test-result",
    title: "Итоговый тест A2",
    intro:
      "Проверь, как усвоен весь курс A2: {length} случайных вопросов из всех {topics} тем курса — из каждой темы хотя бы один вопрос. Варианты ответа каждый раз перемешиваются. В конце — результат по темам и разбор ошибок со ссылками на уроки.",
    levels: {
      excellent: {
        title: "Отлично! Курс A2 освоен",
        description:
          "Ты уверенно отвечаешь почти на все вопросы по всем темам. Если хочешь проверить себя ещё раз — пройди тест заново: вопросы и порядок вариантов каждый раз новые.",
      },
      good: {
        title: "Хороший результат!",
        description:
          "Большинство тем уже на хорошем уровне. Ниже видно, где есть ошибки: загляни в уроки по этим темам и попробуй пройти тест ещё раз — новый набор вопросов будет другим.",
      },
      "keep-going": {
        title: "Есть над чем поработать",
        description:
          "Не переживай: тест охватывает весь курс A2 целиком. Начни с тем, где были ошибки, — уроки, словарь и чек-лист помогут подтянуть материал, а тест можно пройти ещё раз.",
      },
    },
  },
  related: [{ href: "/a1", label: "← Повторить A1" }],
  groups: A2_GROUPS,
  totalItems: A2_TOTAL_ITEMS,
  lessons: A2_LESSONS,
  dictionaryTopics: A2_DICTIONARY_TOPICS,
  dictionaryTotalWords: A2_DICTIONARY_TOTAL_WORDS,
  groupDictionaryTopics: A2_GROUP_DICTIONARY_TOPICS,
});

const B1A_COURSE: CourseConfig = defineCourse({
  id: "b1a",
  level: "B1.1",
  hub: {
    eyebrow: "Уровень B1.1 · первая ступень B1",
    title: "Английский B1.1: уверенное общение и повседневная жизнь",
    intro:
      "B1.1 — первая половина уровня B1: {groups} тем о людях и отношениях, учёбе и работе, деньгах, технологиях, медиа, путешествиях, городе, природе и культуре. Здесь {items} пунктов: вопросы к подлежащему и дополнению, Present Perfect vs Past Simple, for и since, Present и Past Simple Passive, косвенные вопросы, артикли, герундий и инфинитив, условные предложения и относительные местоимения — плюс около 500 новых слов. Отмечай каждый пункт честно: «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю».",
    completeMessage:
      "Курс B1.1 пройден: все уроки, словарь и чек-лист — на твёрдую. Отличная работа! Дальше — B1.2.",
    finalTestCardText:
      "Случайные вопросы из всех {lessons} уроков: результат по темам и разбор ошибок. Вопросы и варианты каждый раз новые.",
    dictionaryCardText:
      "Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю» и повторяй то, в чём ещё не уверен(а).",
  },
  dictionary: {
    intro:
      "Все слова курса B1.1 по 16 темам: люди и первое впечатление, друзья и отношения, чувства и эмоции, учёба, работа и карьера, деньги и покупки, технологии, медиа и новости, общение, дом и быт, здоровое питание, спорт и фитнес, путешествия, город и транспорт, природа и экология, культура и праздники. У каждого слова — транскрипция, перевод, пример с переводом и озвучка.",
  },
  finalTest: {
    storageKey: "eng-app:b1a-final-test-result",
    title: "Итоговый тест B1.1",
    intro:
      "Проверь, как усвоен курс B1.1: {length} случайных вопросов из всех {topics} тем курса — из каждой темы хотя бы один вопрос. Варианты ответа каждый раз перемешиваются. В конце — результат по темам и разбор ошибок со ссылками на уроки.",
    levels: {
      excellent: {
        title: "Отлично! Курс B1.1 освоен",
        description:
          "Ты уверенно отвечаешь почти на все вопросы по всем темам. Если хочешь проверить себя ещё раз — пройди тест заново: вопросы и порядок вариантов каждый раз новые.",
      },
      good: {
        title: "Хороший результат!",
        description:
          "Большинство тем уже на хорошем уровне. Ниже видно, где есть ошибки: загляни в уроки по этим темам и попробуй пройти тест ещё раз — новый набор вопросов будет другим.",
      },
      "keep-going": {
        title: "Есть над чем поработать",
        description:
          "Не переживай: тест охватывает весь курс B1.1 целиком. Начни с тем, где были ошибки, — уроки, словарь и чек-лист помогут подтянуть материал, а тест можно пройти ещё раз.",
      },
    },
  },
  related: [
    { href: "/b1", label: "← B1" },
    { href: "/a2", label: "← Повторить A2" },
  ],
  groups: B1A_GROUPS,
  totalItems: B1A_TOTAL_ITEMS,
  lessons: B1A_LESSONS,
  dictionaryTopics: B1A_DICTIONARY_TOPICS,
  dictionaryTotalWords: B1A_DICTIONARY_TOTAL_WORDS,
  groupDictionaryTopics: B1A_GROUP_DICTIONARY_TOPICS,
});

export const COURSES: Record<CourseId, CourseConfig> = {
  a0: A0_COURSE,
  a1: A1_COURSE,
  a2: A2_COURSE,
  b1a: B1A_COURSE,
};

export function getCourse(id: CourseId): CourseConfig {
  return COURSES[id];
}
