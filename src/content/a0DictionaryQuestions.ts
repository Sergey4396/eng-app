// Словарь A0 · Тема «Вопросительные слова».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const QUESTIONS_TOPIC: DictionaryTopicData = {
  slug: "questions",
  title: "Вопросительные слова",
  description:
    "What, who, where, when, why, how и частые сочетания с ними — чтобы задать любой простой вопрос.",
  words: [
    word("what", "what", "/wɒt/", "что; какой", "What is it?", "Что это?", "w — губы трубочкой"),
    word("who", "who", "/huː/", "кто", "Who is this?", "Кто это?", "w не читается; о человеке"),
    word("where", "where", "/weə/", "где; куда", "Where do you live?", "Где ты живёшь?"),
    word("when", "when", "/wen/", "когда", "When do you get up?", "Когда ты встаёшь?"),
    word("why", "why", "/waɪ/", "почему; зачем", "Why do you like English?", "Почему тебе нравится английский?"),
    word("how", "how", "/haʊ/", "как", "How are you?", "Как дела?"),
    word("how-old", "how old", "/haʊ ˈəʊld/", "сколько лет", "How old are you?", "Сколько тебе лет?"),
    word("how-many", "how many", "/haʊ ˈmeni/", "сколько (о считаемом)", "How many books?", "Сколько книг?"),
    word("how-much", "how much", "/haʊ ˈmʌtʃ/", "сколько (о несчитаемом); сколько стоит", "How much is it?", "Сколько это стоит?"),
    word("what-colour", "what colour", "/wɒt ˈkʌlə/", "какого цвета", "What colour is it?", "Какого это цвета?"),
    word("what-time", "what time", "/wɒt ˈtaɪm/", "который час; во сколько", "What time is it?", "Который час?"),
    word("whats-this", "What's this?", "/wɒts ðɪs/", "Что это?", "— What's this? — It's a book.", "— Что это? — Это книга.", "о предмете рядом; о предмете вдали — What's that?"),
  ],
};
