// Общие типы и сборка «Словаря A0» (используются файлами тем a0Dictionary*.ts).

export type DictionaryWordData = {
  /** Короткий ключ слова внутри темы: из него получается стабильный id. */
  key: string;
  /** Английское слово или фраза (то, что озвучивается). */
  word: string;
  /** Британская транскрипция в косых скобках. */
  ipa: string;
  /** Перевод на русский. */
  ru: string;
  /** Пример употребления. */
  example: string;
  /** Перевод примера. */
  exampleRu: string;
  /** Необязательная подсказка: произношение, форма множественного числа, AmE-вариант и т. п. */
  note?: string;
};

export type DictionaryWord = Omit<DictionaryWordData, "key"> & {
  /** id для отметок «знаю твёрдо / знаю, но не твёрдо / не знаю»: dict-<тема>-<ключ>. */
  id: string;
};

export type DictionaryTopicData = {
  slug: string;
  title: string;
  description: string;
  words: DictionaryWordData[];
};

export type DictionaryTopic = Omit<DictionaryTopicData, "words"> & {
  words: DictionaryWord[];
};

/** Компактная запись слова: ключ, слово, транскрипция, перевод, пример, перевод примера, заметка. */
export function word(
  key: string,
  word: string,
  ipa: string,
  ru: string,
  example: string,
  exampleRu: string,
  note?: string,
): DictionaryWordData {
  return { key, word, ipa, ru, example, exampleRu, ...(note ? { note } : {}) };
}

export function buildDictionaryTopic(data: DictionaryTopicData, idPrefix = ""): DictionaryTopic {
  // idPrefix позволяет развести id слов разных уровней (например, «a1-»), не меняя slug темы.
  const prefix = typeof idPrefix === "string" ? idPrefix : "";
  return {
    slug: data.slug,
    title: data.title,
    description: data.description,
    words: data.words.map(({ key, ...rest }) => ({
      ...rest,
      id: `dict-${prefix}${data.slug}-${key}`,
    })),
  };
}
