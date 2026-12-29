// Словарь B2.1 · Тема «Reporting verbs: advise, offer, warn».
// Глаголы и существительные речи, новостные конструкции с пассивом и фразы для пересказа.

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const REPORTING_VERBS_TOPIC: DictionaryTopicData = {
  slug: "reporting-verbs",
  title: "Reporting verbs: advise, offer, warn",
  description: "Глаголы речи для точного пересказа чужих слов: обвинять, признаваться, умолять, разглашать, угрожать и ссылаться на источники на уровне B2.",
  words: [
    word("allege", "allege", "/əˈledʒ/", "утверждать (без доказательств), заявлять", "The company alleges that the contract was broken.", "Компания утверждает, что контракт был нарушен.", "allege that… / allege something; часто в пассиве: it is alleged that… — «якобы»"),
    word("alleged", "alleged", "/əˈledʒd/", "предполагаемый, якобы", "The alleged attacker was arrested on Monday morning.", "Предполагаемого нападавшего арестовали в понедельник утром.", "ставим перед существительным: the alleged thief — «якобы вор»"),
    word("allegedly", "allegedly", "/əˈledʒɪdli/", "якобы, по утверждению", "He allegedly stole more than a million pounds from the bank.", "Он якобы украл из банка больше миллиона фунтов.", "частый гость новостей: передаём обвинение, не утверждая вину"),
    word("reportedly", "reportedly", "/rɪˈpɔːtɪdli/", "по сообщениям, как сообщается", "The singer is reportedly planning a world tour next year.", "По сообщениям, певица планирует мировое турне в следующем году.", "от report; ставим перед глаголом: is reportedly planning"),
    word("acknowledge", "acknowledge", "/əkˈnɒlɪdʒ/", "признавать (факт, ошибку)", "She acknowledged that she had made a serious mistake.", "Она признала, что совершила серьёзную ошибку.", "acknowledge that… / acknowledge doing something; звучит формальнее, чем admit"),
    word("assure", "assure", "/əˈʃʊə/", "заверять, уверять", "I can assure you that everything is under control.", "Я могу вас заверить, что всё под контролем.", "assure somebody that…; не путай с ensure — «обеспечить»"),
    word("beg", "beg", "/beɡ/", "умолять, просить", "She begged him not to leave, but he didn't listen.", "Она умоляла его не уходить, но он не слушал.", "beg somebody to do something; также beg for something — просить о чём-то"),
    word("confess", "confess", "/kənˈfes/", "признаваться, сознаваться", "He finally confessed that he had taken the money.", "Он наконец признался, что взял деньги.", "confess that… / confess to doing something: confess to stealing the money"),
    word("confession", "confession", "/kənˈfeʃn/", "признание (в преступлении); исповедь", "After hours of questioning, the man made a full confession.", "После многочасового допроса мужчина сделал чистосердечное признание.", "make a confession — сделать признание"),
    word("confirm", "confirm", "/kənˈfɜːm/", "подтверждать", "The airline confirmed that the flight had been cancelled.", "Авиакомпания подтвердила, что рейс отменён.", "confirm that… / confirm something; антоним — deny"),
    word("confirmation", "confirmation", "/ˌkɒnfəˈmeɪʃn/", "подтверждение", "We are still waiting for confirmation of the booking.", "Мы всё ещё ждём подтверждения бронирования.", "часто неисчисляемое: without confirmation — без подтверждения"),
    word("convince", "convince", "/kənˈvɪns/", "убеждать, убедить", "She convinced me that she was telling the truth.", "Она убедила меня, что говорит правду.", "convince somebody that… / convince somebody to do something"),
    word("demand", "demand", "/dɪˈmɑːnd/", "требовать", "The workers demanded a higher salary and better conditions.", "Рабочие потребовали более высокую зарплату и лучшие условия.", "demand something / demand that somebody (should) do something; НЕ demand somebody to do"),
    word("disclose", "disclose", "/dɪsˈkləʊz/", "раскрывать, разглашать", "The company refused to disclose the details of the deal.", "Компания отказалась раскрывать подробности сделки.", "формальное слово; в новостях: disclose that…"),
    word("discourage", "discourage", "/dɪsˈkʌrɪdʒ/", "отговаривать; отбивать желание", "My parents discouraged me from studying art.", "Родители отговорили меня от изучения искусства.", "discourage somebody from doing something; антоним — encourage"),
    word("notify", "notify", "/ˈnəʊtɪfaɪ/", "уведомлять, извещать", "Please notify us in writing if your address changes.", "Пожалуйста, письменно уведомите нас, если изменится ваш адрес.", "notify somebody of/about something — официальное слово"),
    word("notification", "notification", "/ˌnəʊtɪfɪˈkeɪʃn/", "уведомление, извещение", "I received a notification that my application had been accepted.", "Я получил уведомление о том, что мою заявку приняли.", "в отличие от русского «уведомление», исчисляемое: a notification"),
    word("plead", "plead", "/pliːd/", "умолять; заявлять о виновности (в суде)", "He pleaded with his boss to give him another chance.", "Он умолял начальника дать ему ещё один шанс.", "plead with somebody to do something; в суде: plead guilty / not guilty"),
    word("reveal", "reveal", "/rɪˈviːl/", "раскрывать, обнаруживать", "The journalist revealed that the minister had lied to the public.", "Журналист раскрыл, что министр лгал общественности.", "reveal that… / reveal a secret; не путай с review — «обзор, рецензия»"),
    word("swear", "swear", "/sweə/", "клясться; ругаться", "I swear that I didn't touch your phone!", "Клянусь, я не трогал твой телефон!", "неправильный глагол: swear — swore — sworn; swear to do something"),
    word("threaten", "threaten", "/ˈθretn/", "угрожать", "The company threatened to close the factory if sales didn't improve.", "Компания пригрозила закрыть фабрику, если продажи не вырастут.", "threaten to do something; существительное — threat"),
    word("urge", "urge", "/ɜːdʒ/", "призывать, настойчиво советовать", "The doctor urged him to stop smoking immediately.", "Врач настоятельно рекомендовал ему немедленно бросить курить.", "urge somebody to do something — сильнее, чем advise"),
    word("accuse", "accuse", "/əˈkjuːz/", "обвинять", "They accused the manager of stealing company funds.", "Менеджера обвинили в краже денег компании.", "accuse somebody of doing something — с предлогом of и -ing"),
    word("accusation", "accusation", "/ˌækjuˈzeɪʃn/", "обвинение", "The accusation of cheating was completely false.", "Обвинение в списывании было совершенно ложным.", "make an accusation — выдвинуть обвинение"),
    word("eyewitness", "eyewitness", "/ˈaɪwɪtnəs/", "очевидец", "An eyewitness described the accident to the police.", "Очевидец описал аварию полиции.", "= witness; an eyewitness to the accident"),
    word("spokesperson", "spokesperson", "/ˈspəʊkspɜːsn/", "официальный представитель, пресс-секретарь", "A spokesperson for the airline said that an investigation had begun.", "Представитель авиакомпании сообщил, что начато расследование.", "a spokesperson for… — представитель организации"),
    word("so-called", "so-called", "/ˌsəʊ ˈkɔːld/", "так называемый", "The so-called expert couldn't answer a single question.", "Так называемый эксперт не смог ответить ни на один вопрос.", "часто выражает сомнение или иронию"),
    word("is-said-to", "is said to", "/ɪz ˈsed tə/", "говорят, что…; как говорят", "The castle is said to be more than a thousand years old.", "Говорят, что замку больше тысячи лет.", "пассив: is said to be / is said to have done; также It is said that…"),
    word("point-out", "point out", "/ˌpɔɪnt ˈaʊt/", "указывать, отмечать", "She pointed out that we didn't have enough time to finish.", "Она указала на то, что у нас недостаточно времени, чтобы закончить.", "point out that… / point something out"),
    word("in-other-words", "in other words", "/ɪn ˌʌðə ˈwɜːdz/", "другими словами, иначе говоря", "In other words, you are refusing to help us.", "Другими словами, ты отказываешься нам помогать.", "используем, когда объясняем только что сказанное проще"),
  ],
};
