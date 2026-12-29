// Словарь B2.1 · Тема «Сложные относительные конструкции».
// Предлоги с which/whom, конструкции all of which / most of whom, whoever и whatever,
// термины для описания relative clauses и сокращённые формы.

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const RELATIVE_ADVANCED_TOPIC: DictionaryTopicData = {
  slug: "relative-advanced",
  title: "Сложные относительные конструкции",
  description: "Продвинутые относительные конструкции: предлоги + which/whom, all of which, whoever и whatever, сокращение придаточных и разница между restrictive и non-restrictive.",
  words: [
    word("whom", "whom", "/huːm/", "которого, которому, которым (о человеке, формально)", "The candidate whom we interviewed yesterday has excellent references.", "Кандидат, у которого мы вчера брали интервью, имеет отличные рекомендации.", "в разговорной речи чаще who или that; после предлога — только whom"),
    word("to-whom", "to whom", "/tə ˈhuːm/", "которому, кому", "The person to whom I spoke was very helpful.", "Человек, с которым я говорил, очень помог.", "в неформальном стиле: the person I spoke to"),
    word("with-whom", "with whom", "/wɪð ˈhuːm/", "с которым", "She is the colleague with whom I share an office.", "Она коллега, с которой я делю кабинет.", "предлог + whom — формальный вариант с предлогом в конце"),
    word("in-which", "in which", "/ɪn ˈwɪtʃ/", "в котором", "The house in which they lived has been demolished.", "Дом, в котором они жили, снесли.", "разговорный вариант: the house they lived in"),
    word("on-which", "on which", "/ɒn ˈwɪtʃ/", "на котором; в который (о дне)", "The day on which we met was cold and rainy.", "День, в который мы познакомились, был холодным и дождливым.", "о дне: the day on which… = the day when…"),
    word("about-which", "about which", "/əˈbaʊt wɪtʃ/", "о котором", "The topic about which we argued was not important.", "Тема, о которой мы спорили, была неважной.", "разговорный вариант: the topic we argued about"),
    word("at-which", "at which", "/ət ˈwɪtʃ/", "на котором, при котором", "The rate at which the ice is melting worries scientists.", "Скорость, с которой тает лёд, беспокоит учёных.", "the rate / the speed / the moment at which…"),
    word("whereby", "whereby", "/weəˈbaɪ/", "посредством которого, по которому", "They introduced a new system whereby all complaints are recorded online.", "Они ввели новую систему, по которой все жалобы регистрируются онлайн.", "формальное слово; ставим после существительного: a system / an agreement whereby…"),
    word("whoever", "whoever", "/huːˈevə/", "кто бы ни; тот, кто", "Whoever finishes first can go home.", "Кто закончит первым, может идти домой.", "= the person who / anyone who; само по себе подлежащее, без do"),
    word("whichever", "whichever", "/wɪtʃˈevə/", "какой бы ни; любой из", "Take whichever book you like.", "Возьми любую книгу, которая тебе нравится.", "о выборе из ограниченного набора"),
    word("whatever", "whatever", "/wɒtˈevə/", "что бы ни; всё, что", "Whatever you decide, I will support you.", "Что бы ты ни решил, я тебя поддержу.", "whatever + существительное: whatever time you like"),
    word("wherever", "wherever", "/weərˈevə/", "где бы ни; куда бы ни", "Wherever you go, remember to send us a postcard.", "Куда бы ты ни поехал, не забудь отправить нам открытку.", "место: wherever = in/to any place where"),
    word("whenever", "whenever", "/wenˈevə/", "когда бы ни; всякий раз, когда", "You can call me whenever you need advice.", "Звони мне, когда бы тебе ни понадобился совет.", "каждый раз, когда; в любой момент"),
    word("all-of-which", "all of which", "/ˌɔːl əv ˈwɪtʃ/", "все из которых (о вещах)", "He gave several reasons, all of which sounded convincing.", "Он привёл несколько причин, и все они звучали убедительно.", "о вещах — of which; о людях — all of whom"),
    word("most-of-whom", "most of whom", "/ˌməʊst əv ˈhuːm/", "большинство из которых (о людях)", "She has many friends, most of whom live abroad.", "У неё много друзей, большинство из которых живут за границей.", "после количественного слова о людях — of whom"),
    word("both-of-which", "both of which", "/ˌbəʊθ əv ˈwɪtʃ/", "оба из которых", "We visited two museums, both of which were fascinating.", "Мы посетили два музея, и оба были потрясающими.", "both of which — о двух вещах"),
    word("neither-of-which", "neither of which", "/ˌnaɪðər əv ˈwɪtʃ/", "ни один из которых", "We tried two restaurants, neither of which was good.", "Мы попробовали два ресторана, и ни один не был хорош.", "neither of which + глагол в ед. ч."),
    word("many-of-whom", "many of whom", "/ˌmeni əv ˈhuːm/", "многие из которых (о людях)", "The hall was full of students, many of whom had come from abroad.", "Зал был полон студентов, многие из которых приехали из-за рубежа.", "количество + of whom = о людях"),
    word("none-of-whom", "none of whom", "/ˌnʌn əv ˈhuːm/", "никто из которых", "She invited three experts, none of whom could solve the problem.", "Она пригласила трёх экспертов, и никто из них не смог решить проблему.", "none of whom — «и никто из них»"),
    word("the-extent-to-which", "the extent to which", "/ði ɪkˈstent tə wɪtʃ/", "то, в какой степени; насколько", "The survey shows the extent to which teenagers depend on social media.", "Опрос показывает, насколько подростки зависят от соцсетей.", "the extent to which… — насколько/в какой мере"),
    word("the-way-in-which", "the way in which", "/ðə ˈweɪ ɪn wɪtʃ/", "то, каким образом", "The way in which she handled the situation impressed everyone.", "То, как она справилась с ситуацией, впечатлило всех.", "в разговорной речи: the way she handled…"),
    word("contact-clause", "contact clause", "/ˈkɒntækt klɔːz/", "контактное придаточное (без союзного слова)", "'The book I bought yesterday' is an example of a contact clause.", "«The book I bought yesterday» — пример контактного придаточного.", "относительное местоимение опущено: the book (that) I bought"),
    word("omission", "omission", "/əˈmɪʃn/", "пропуск, опущение", "The omission of the relative pronoun is common in informal English.", "Пропуск относительного местоимения часто встречается в неформальном английском.", "от глагола omit — опускать"),
    word("omit", "omit", "/əˈmɪt/", "опускать, пропускать", "We can omit 'that' when it is the object of the relative clause.", "Мы можем опустить that, когда оно является дополнением в придаточном определительном.", "omit — omitted — omitting (удваивается t)"),
    word("antecedent", "antecedent", "/ˌæntɪˈsiːdnt/", "антецедент (слово, к которому относится местоимение)", "The antecedent of 'who' in this sentence is 'the woman'.", "Антецедент слова who в этом предложении — the woman.", "термин: существительное, которое поясняет relative clause"),
    word("non-restrictive", "non-restrictive", "/ˌnɒn rɪˈstrɪktɪv/", "неограничительный (выделяется запятыми)", "A non-restrictive relative clause gives extra information and is separated by commas.", "Неограничительное придаточное даёт дополнительную информацию и выделяется запятыми.", "синоним non-defining; нельзя заменить that и нельзя опустить"),
    word("restrictive", "restrictive", "/rɪˈstrɪktɪv/", "ограничительный (сужает значение)", "In a restrictive relative clause we do not use commas.", "В ограничительном придаточном запятые не ставятся.", "синоним defining; можно заменить that или опустить местоимение"),
    word("reduced-relative-clause", "reduced relative clause", "/rɪˌdjuːst ˈrelətɪv klɔːz/", "сокращённое определительное придаточное", "'The people waiting outside' is a reduced relative clause.", "«The people waiting outside» — сокращённое определительное придаточное.", "the people who were waiting → the people waiting"),
    word("possessive-relative", "possessive relative", "/pəˌzesɪv ˈrelətɪv/", "притяжательное относительное местоимение (whose)", "The possessive relative 'whose' replaces his, her or their.", "Притяжательное относительное whose заменяет his, her или their.", "whose + существительное без артикля: a girl whose father is an artist"),
    word("by-which-time", "by which time", "/baɪ wɪtʃ ˈtaɪm/", "к тому времени", "He returned at midnight, by which time everyone had gone home.", "Он вернулся в полночь, к тому времени все уже разошлись.", "продолжает мысль о времени: …, by which time…"),
  ],
};
