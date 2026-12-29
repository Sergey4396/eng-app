// Словарь B2.1 · Тема «Дискуссия и убеждение: аргументы и уступки».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const DEBATE_PERSUASION_TOPIC: DictionaryTopicData = {
  slug: "debate-persuasion",
  title: "Дискуссия и убеждение: аргументы и уступки",
  description:
    "Фразы для вежливого согласия и возражения, признания чужой правоты, аргументации и убеждения — чтобы уверенно участвовать в дискуссии на уровне B2.",
  words: [
    word("debate", "debate", "/dɪˈbeɪt/", "дебаты, дискуссия", "Our class had a debate about whether homework should be banned.", "В нашем классе прошли дебаты о том, стоит ли отменить домашние задания.", "to have / to hold a debate"),
    word("persuasion", "persuasion", "/pəˈsweɪʒn/", "убеждение (процесс)", "Good persuasion needs clear arguments and strong evidence.", "Хорошее убеждение требует чётких аргументов и сильных доказательств."),
    word("rebuttal", "rebuttal", "/rɪˈbʌtl/", "опровержение, возражение", "She gave a strong rebuttal to her opponent's argument.", "Она дала весомое опровержение аргументу своего оппонента.", "формальное слово; глагол — rebut"),
    word("concession", "concession", "/kənˈseʃn/", "уступка (признание чужой правоты)", "He began his reply with a concession: 'You are right about the cost.'", "Он начал ответ с уступки: «Ты прав насчёт стоимости»."),
    word("standpoint", "standpoint", "/ˈstændpɔɪnt/", "точка зрения, позиция", "From an economic standpoint, the project makes sense.", "С экономической точки зрения проект имеет смысл.", "from somebody's standpoint"),
    word("rhetorical-question", "rhetorical question", "/rɪˌtɒrɪkl ˈkwestʃən/", "риторический вопрос", "'Why should students spend six hours a day online?' is a rhetorical question: the speaker doesn't expect an answer.", "«Why should students spend six hours a day online?» — риторический вопрос: говорящий не ждёт ответа."),
    word("to-refute", "to refute", "/tə rɪˈfjuːt/", "опровергать", "The scientist refuted the claim with new data.", "Учёный опроверг это утверждение с помощью новых данных."),
    word("to-concede", "to concede", "/tə kənˈsiːd/", "признавать (правоту, поражение); уступать", "I concede that online shopping is convenient, but it has its problems.", "Я признаю, что онлайн-покупки удобны, но у них есть свои проблемы.", "concede that + придаточное; часто перед but"),
    word("to-undermine", "to undermine", "/tu ˌʌndəˈmaɪn/", "подрывать, ослаблять (аргумент, доверие)", "New evidence undermined his argument.", "Новые данные подорвали его аргумент."),
    word("to-back-up", "to back up", "/tə ˌbæk ˈʌp/", "подкреплять (аргумент, слова)", "Can you back up your opinion with facts?", "Ты можешь подкрепить своё мнение фактами?", "back up something with something; back it up"),
    word("to-acknowledge", "to acknowledge", "/tu əkˈnɒlɪdʒ/", "признавать (факт, правоту)", "She acknowledged that she had made a mistake.", "Она признала, что совершила ошибку.", "k не читается: /əkˈnɒlɪdʒ/"),
    word("thats-a-good-point", "that's a good point", "/ˌðæts ə ˌɡʊd ˈpɔɪnt/", "это хорошее замечание", "That's a good point — I hadn't thought about the cost.", "Это хорошее замечание — я не подумал о стоимости."),
    word("couldnt-agree-more", "I couldn't agree more", "/aɪ ˌkʊdnt əˌɡriː ˈmɔː/", "не могу не согласиться, полностью согласен", "I couldn't agree more: parks make cities healthier.", "Не могу не согласиться: парки делают города здоровее.", "означает полное согласие, а не отказ"),
    word("afraid-cant-agree", "I'm afraid I can't agree", "/aɪm əˌfreɪd aɪ ˌkɑːnt əˈɡriː/", "боюсь, я не могу согласиться", "I'm afraid I can't agree — homework also teaches responsibility.", "Боюсь, я не могу согласиться — домашние задания ещё и учат ответственности.", "I'm afraid здесь смягчает несогласие, а не выражает страх"),
    word("i-see-your-point", "I see your point", "/aɪ ˌsiː jɔː ˈpɔɪnt/", "понимаю вашу мысль", "I see your point, but I still think books are more useful.", "Я понимаю вашу мысль, но всё же считаю, что книги полезнее."),
    word("i-take-your-point", "I take your point", "/aɪ ˌteɪk jɔː ˈpɔɪnt/", "принимаю ваше замечание", "I take your point about the price, but we can't wait any longer.", "Я принимаю ваше замечание о цене, но мы не можем больше ждать.", "часто означает «признаю, вы правы»; сильнее, чем I see your point"),
    word("fair-enough", "fair enough", "/ˌfeər ɪˈnʌf/", "справедливо, согласен", "Fair enough, we'll meet at eight instead.", "Справедливо, тогда встретимся в восемь.", "разговорное; показывает принятие чужого мнения"),
    word("i-beg-to-differ", "I beg to differ", "/aɪ ˌbeɡ tə ˈdɪfə/", "вынужден не согласиться, позволю себе не согласиться", "I beg to differ: not all students have a computer at home.", "Позволю себе не согласиться: не у всех учеников есть компьютер дома.", "вежливая, но твёрдая форма; книжноватое"),
    word("with-all-due-respect", "with all due respect", "/wɪð ˌɔːl djuː rɪˈspekt/", "при всём уважении", "With all due respect, I think the plan is too risky.", "При всём уважении, я считаю план слишком рискованным.", "часто перед возражением; может звучать резко"),
    word("if-i-may-just-finish", "if I may just finish", "/ɪf aɪ meɪ dʒəst ˈfɪnɪʃ/", "позвольте мне закончить", "If I may just finish, I'd like to add one more example.", "Позвольте мне закончить — я хотел бы добавить ещё один пример."),
    word("sorry-to-interrupt", "sorry to interrupt", "/ˌsɒri tʊ ˌɪntəˈrʌpt/", "извините, что перебиваю", "Sorry to interrupt, but I'd like to add something.", "Извините, что перебиваю, но я хотел бы кое-что добавить."),
    word("at-the-end-of-the-day", "at the end of the day", "/ət ði ˌend əv ðə ˈdeɪ/", "в конечном счёте, в итоге", "At the end of the day, what matters is that students learn.", "В конечном счёте важно то, что ученики учатся.", "разговорное; не про время суток"),
    word("in-a-nutshell", "in a nutshell", "/ɪn ə ˈnʌtʃel/", "в двух словах, коротко говоря", "In a nutshell, the plan is too expensive and too slow.", "В двух словах, план слишком дорогой и слишком медленный."),
    word("the-bottom-line-is", "the bottom line is", "/ðə ˌbɒtəm ˈlaɪn ɪz/", "суть в том, что; главное — это", "The bottom line is that we don't have enough money.", "Суть в том, что у нас недостаточно денег.", "разговорное; после is — that-clause или существительное"),
    word("pros-and-cons", "pros and cons", "/ˌprəʊz ən ˈkɒnz/", "плюсы и минусы", "Before you decide, make a list of the pros and cons.", "Прежде чем решить, составь список плюсов и минусов.", "всегда во множественном числе; the pros and cons of something"),
    word("pros-outweigh-cons", "the pros outweigh the cons", "/ðə ˌprəʊz aʊtˌweɪ ðə ˈkɒnz/", "плюсов больше, чем минусов", "In my view, the pros outweigh the cons.", "По моему мнению, плюсов больше, чем минусов.", "outweigh — перевешивать"),
    word("the-main-reason-is", "the main reason is", "/ðə ˌmeɪn ˈriːzn ɪz/", "главная причина в том, что", "The main reason is that sport teaches students to work in a team.", "Главная причина в том, что спорт учит учеников работать в команде.", "the main reason is that + придаточное; the main reason for + существительное/-ing"),
    word("for-one-thing", "for one thing", "/fər ˈwʌn θɪŋ/", "во-первых; одно уже то, что", "For one thing, the tickets are expensive; for another, the hotel is full.", "Во-первых, билеты дорогие; во-вторых, отель переполнен.", "часто в паре с for another"),
    word("worth-noting-that", "it is worth noting that", "/ɪt ɪz ˌwɜːθ ˈnəʊtɪŋ ðæt/", "стоит отметить, что", "It is worth noting that the survey covered only 100 people.", "Стоит отметить, что опрос охватил всего 100 человек."),
    word("lets-not-forget", "let's not forget", "/ˌlets nɒt fəˈɡet/", "не будем забывать", "Let's not forget that not every family can afford a computer.", "Не будем забывать, что не каждая семья может позволить себе компьютер.", "после этой фразы — придаточное с that"),
  ],
};
