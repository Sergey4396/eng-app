// Словарь A0 · Тема «О себе и знакомство».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const ABOUT_ME_TOPIC: DictionaryTopicData = {
  slug: "about-me",
  title: "О себе и знакомство",
  description:
    "Имя, возраст, страна и город, адрес и телефон — слова и фразы, чтобы рассказать о себе.",
  words: [
    word("name", "name", "/neɪm/", "имя", "My name is Anna.", "Меня зовут Анна.", "«меня зовут» — my name is… или I'm…"),
    word("first-name", "first name", "/ˈfɜːst neɪm/", "имя (личное)", "My first name is Anna.", "Моё имя — Анна."),
    word("last-name", "last name", "/ˈlɑːst neɪm/", "фамилия", "Her last name is Brown.", "Её фамилия — Браун.", "BrE: surname /ˈsɜːneɪm/"),
    word("surname", "surname", "/ˈsɜːneɪm/", "фамилия (BrE)", "My surname is Ivanova.", "Моя фамилия — Иванова.", "то же, что last name; в America чаще говорят last name"),
    word("full-name", "full name", "/fʊl ˈneɪm/", "полное имя (имя и фамилия)", "My full name is Anna Brown.", "Моё полное имя — Анна Браун."),
    word("whats-your-name", "What's your name?", "/wɒts jɔː ˈneɪm/", "Как тебя/вас зовут?", "— What's your name? — I'm Tom.", "— Как тебя зовут? — Я Том."),
    word("my-name-is", "My name is…", "/maɪ ˈneɪm ɪz/", "Меня зовут…", "My name is Anna. I'm from Moscow.", "Меня зовут Анна. Я из Москвы.", "вместо имени можно просто сказать I'm Anna."),
    word("how-old-are-you", "How old are you?", "/haʊ əʊld ɑː ˈjuː/", "Сколько тебе/вам лет?", "— How old are you? — I'm twenty-five.", "— Сколько тебе лет? — Мне двадцать пять."),
    word("years-old", "years old", "/ˌjɪəz ˈəʊld/", "лет (о возрасте)", "I'm twenty-one years old.", "Мне двадцать один год.", "после числа: twenty-one years old; в разговоре часто просто I'm twenty-one."),
    word("birthday", "birthday", "/ˈbɜːθdeɪ/", "день рождения", "Happy birthday, Anna!", "С днём рождения, Анна!"),
    word("country", "country", "/ˈkʌntri/", "страна", "Russia is a big country.", "Россия — большая страна."),
    word("city", "city", "/ˈsɪti/", "город", "Moscow is a big city.", "Москва — большой город."),
    word("russia", "Russia", "/ˈrʌʃə/", "Россия", "I'm from Russia.", "Я из России."),
    word("russian", "Russian", "/ˈrʌʃn/", "русский; русский язык", "I'm Russian. I speak Russian.", "Я русский. Я говорю по-русски.", "о человеке и языке; пишется с заглавной буквы"),
    word("england", "England", "/ˈɪŋɡlənd/", "Англия", "London is in England.", "Лондон находится в Англии."),
    word("english", "English", "/ˈɪŋɡlɪʃ/", "английский; английский язык", "I speak a little English.", "Я немного говорю по-английски.", "с заглавной буквы"),
    word("where-are-you-from", "Where are you from?", "/weə ɑː juː ˈfrɒm/", "Откуда ты/вы?", "— Where are you from? — I'm from Russia.", "— Откуда ты? — Я из России."),
    word("im-from", "I'm from…", "/aɪm ˈfrɒm/", "Я из…", "I'm from Moscow.", "Я из Москвы.", "подставь страну или город: I'm from Russia. — Я из России."),
    word("address", "address", "/əˈdres/", "адрес", "What's your address?", "Какой у тебя адрес?", "ударение на второй слог"),
    word("phone-number", "phone number", "/ˈfəʊn ˌnʌmbə/", "номер телефона", "Can I have your phone number?", "Можно твой номер телефона?"),
    word("email", "email", "/ˈiːmeɪl/", "электронная почта; email", "Can you write your email here?", "Можешь написать здесь свою почту?"),
    word("spell", "spell", "/spel/", "произносить по буквам; писать по буквам", "How do you spell your name? — A-N-N-A.", "Как твоё имя пишется по буквам? — А-Н-Н-А.", "spell → he spells"),
    word("how-do-you-spell-it", "How do you spell it?", "/haʊ duː juː ˈspel ɪt/", "Как это пишется по буквам?", "— How do you spell it? — B-R-O-W-N.", "— Как это пишется по буквам? — Б-Р-О-У-Н."),
  ],
};
