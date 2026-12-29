// Словарь B2.1 · Тема «Инверсия и эмфаза: Never have I…».
// Отрицательные наречия с инверсией, эмфатические конструкции и фразы для расстановки акцентов.

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const INVERSION_EMPHASIS_TOPIC: DictionaryTopicData = {
  slug: "inversion-emphasis",
  title: "Инверсия и эмфаза: Never have I…",
  description: "Инверсия после отрицательных наречий, эмфатические конструкции What I need is… и cleft sentence, усилительные фразы — учимся выделять главное на уровне B2.",
  words: [
    word("inversion", "inversion", "/ɪnˈvɜːʃn/", "инверсия (обратный порядок слов)", "Inversion happens when the auxiliary verb comes before the subject.", "Инверсия происходит, когда вспомогательный глагол стоит перед подлежащим.", "вместо I have never… → Never have I…"),
    word("inverted", "inverted", "/ɪnˈvɜːtɪd/", "обратный (о порядке слов)", "In 'Never have I seen…' the word order is inverted.", "В предложении «Never have I seen…» обратный порядок слов.", "от глагола invert — переворачивать"),
    word("emphatic", "emphatic", "/ɪmˈfætɪk/", "эмфатический, подчёркнутый", "Do is often used in emphatic sentences like 'I do hope you'll come'.", "Do часто используется в эмфатических предложениях вроде «I do hope you'll come».", "emphatic do — усилительное do: I do hope…, She did call you"),
    word("emphasis", "emphasis", "/ˈemfəsɪs/", "акцент, подчёркивание", "We use inversion to put emphasis on a negative adverb.", "Мы используем инверсию, чтобы сделать акцент на отрицательном наречии.", "put emphasis on something — делать акцент на чём-либо"),
    word("emphasise", "emphasise", "/ˈemfəsaɪz/", "подчёркивать", "The speaker emphasised how important the decision was.", "Выступающий подчеркнул, насколько важно это решение.", "брит. emphasise = амер. emphasize; emphasise something (без предлога)"),
    word("never-before", "never before", "/ˌnevə bɪˈfɔː/", "никогда прежде", "Never before have I seen such a beautiful sunset.", "Никогда прежде я не видел такого красивого заката.", "после этой фразы — инверсия: Never before have I…"),
    word("seldom", "seldom", "/ˈseldəm/", "редко", "Seldom does he arrive late for work.", "Он редко опаздывает на работу.", "формальнее, чем rarely; в начале предложения требует инверсии"),
    word("rarely", "rarely", "/ˈreəli/", "редко", "Rarely have we received so many complaints in one day.", "Редко мы получали столько жалоб за один день.", "rarely + инверсия в начале предложения"),
    word("scarcely", "scarcely", "/ˈskeəsli/", "едва, почти не", "Scarcely had she entered the room when the phone rang.", "Едва она вошла в комнату, как зазвонил телефон.", "scarcely… when… / hardly… when…"),
    word("barely", "barely", "/ˈbeəli/", "едва, едва ли", "Barely had we started the journey when it began to rain.", "Едва мы отправились в путь, как пошёл дождь.", "barely… when… — едва успели, как…"),
    word("hardly-had", "hardly had", "/ˌhɑːdli ˈhæd/", "едва… как", "Hardly had we sat down when the phone rang.", "Едва мы сели, как зазвонил телефон.", "hardly… when (не than!)"),
    word("no-sooner-had", "no sooner had", "/nəʊ ˌsuːnə ˈhæd/", "не успел… как", "No sooner had she arrived than the meeting started.", "Не успела она прийти, как началась встреча.", "no sooner… than (не when!)"),
    word("little-did", "little did", "/ˌlɪtl ˈdɪd/", "кто бы мог подумать; и не подозревал", "Little did we know what would happen next.", "Мы и не подозревали, что случится дальше.", "little did I/we know / realise / suspect…"),
    word("not-only", "not only", "/nɒt ˈəʊnli/", "не только", "Not only did he apologise, but he also paid for the damage.", "Он не только извинился, но и заплатил за ущерб.", "not only… but also…; инверсия только в первой части"),
    word("not-until", "not until", "/nɒt ənˈtɪl/", "только когда, не раньше чем", "Not until the next morning did she realise what had happened.", "Только на следующее утро она поняла, что произошло.", "инверсия в главной части: Not until… did she realise…"),
    word("only-then", "only then", "/ˌəʊnli ˈðen/", "только тогда", "Only then did I understand the real reason for his decision.", "Только тогда я понял настоящую причину его решения.", "only then + инверсия"),
    word("only-after", "only after", "/ˌəʊnli ˈɑːftə/", "только после того как", "Only after the exam did I realise how tired I was.", "Только после экзамена я понял, как устал.", "only after + существительное или придаточное; инверсия дальше"),
    word("only-when", "only when", "/ˌəʊnli ˈwen/", "только когда", "Only when the lights went out did we notice the storm.", "Только когда погас свет, мы заметили грозу.", "инверсия в главном предложении, не в придаточном с when"),
    word("under-no-circumstances", "under no circumstances", "/ˌʌndə nəʊ ˈsɜːkəmstənsɪz/", "ни при каких обстоятельствах", "Under no circumstances should you leave your luggage unattended.", "Ни при каких обстоятельствах не оставляйте багаж без присмотра.", "после этой фразы — инверсия: …should you…"),
    word("on-no-account", "on no account", "/ɒn nəʊ əˈkaʊnt/", "ни в коем случае", "On no account must this door be opened.", "Ни в коем случае нельзя открывать эту дверь.", "формально; = under no circumstances"),
    word("in-no-way", "in no way", "/ɪn nəʊ ˈweɪ/", "никоим образом, нисколько", "In no way was she responsible for the accident.", "Она ни в коей мере не была виновата в аварии.", "инверсия: In no way + вспомогательный глагол + подлежащее"),
    word("what-i-need-is", "what I need is", "/ˌwɒt aɪ ˈniːd ɪz/", "что мне нужно — так это…", "What I need is a good rest and a cup of tea.", "Что мне нужно — так это хороший отдых и чашка чая.", "What + подлежащее + need + is… — выделяем главное"),
    word("all-i-want-is", "all I want is", "/ˌɔːl aɪ ˈwɒnt ɪz/", "всё, чего я хочу, — это", "All I want is a quiet evening at home.", "Всё, чего я хочу, — это тихий вечер дома.", "all (that) I want / need / know is…"),
    word("cleft-sentence", "cleft sentence", "/ˈkleft ˈsentəns/", "расщеплённое предложение", "'It was her smile that I noticed first' is a cleft sentence.", "«It was her smile that I noticed first» — расщеплённое предложение.", "It is/was + выделяемое + that/who…: It was my parents who taught me patience."),
    word("undoubtedly", "undoubtedly", "/ʌnˈdaʊtɪdli/", "несомненно, бесспорно", "Undoubtedly, she is the best candidate for the job.", "Несомненно, она лучший кандидат на эту должность.", "синонимы: definitely, without a doubt"),
    word("without-a-doubt", "without a doubt", "/wɪˌðaʊt ə ˈdaʊt/", "без сомнения, несомненно", "Without a doubt, it was the best meal of my life.", "Без сомнения, это была лучшая еда в моей жизни.", "часто в начале предложения с запятой"),
    word("above-all", "above all", "/əˌbʌv ˈɔːl/", "прежде всего, главное", "Above all, remember to be polite to the customers.", "Прежде всего помни, что с клиентами нужно быть вежливым.", "подводит итог и выделяет самое важное"),
    word("needless-to-say", "needless to say", "/ˌniːdləs tə ˈseɪ/", "излишне говорить, само собой разумеется", "Needless to say, nobody was happy about the result.", "Само собой разумеется, результатом никто не был доволен.", "вводная фраза, выделяется запятой"),
    word("to-say-the-least", "to say the least", "/tə ˌseɪ ðə ˈliːst/", "мягко говоря", "The film was disappointing, to say the least.", "Фильм был разочаровывающим, мягко говоря.", "обычно в конце предложения: …, to say the least"),
    word("more-than-ever", "more than ever", "/ˌmɔː ðən ˈevə/", "больше, чем когда-либо", "She needs our support more than ever.", "Она нуждается в нашей поддержке больше, чем когда-либо.", "часто в конце предложения"),
  ],
};
