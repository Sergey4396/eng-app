// Словарь B2.1 · Тема «I wish и If only: сожаление и мечта».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const WISH_IF_ONLY_TOPIC: DictionaryTopicData = {
  slug: "wish-if-only",
  title: "I wish и If only: сожаление и мечта",
  description:
    "Сожаления о прошлом и настоящем, неосуществлённые желания и предпочтения — слова и фразы для уровней I wish, If only, would rather и it's high time.",
  words: [
    word("regret", "regret", "/rɪˈɡret/", "сожалеть; сожаление", "I regret not accepting their offer.", "Я сожалею, что не принял их предложение.", "regret doing — сожалеть о сделанном; regret to say — с сожалением сообщить (сейчас)"),
    word("longing", "longing", "/ˈlɒŋɪŋ/", "тоска, страстное желание", "She felt a sudden longing for her childhood home.", "Она вдруг остро затосковала по родному дому из детства.", "a longing for something / to do something"),
    word("long-for", "long for", "/ˈlɒŋ fə/", "тосковать по, страстно желать", "After a week of rain, we were longing for some sunshine.", "После недели дождей мы страстно желали хоть немного солнца.", "long for + существительное или -ing; long to do something"),
    word("crave", "crave", "/kreɪv/", "страстно желать, жаждать", "After a month on a diet, I craved chocolate.", "После месяца диеты я страстно желал шоколада.", "crave + существительное или -ing; существительное — craving"),
    word("ache-for", "ache for", "/ˈeɪk fə/", "очень хотеть, тосковать по", "He ached for a chance to see his family again.", "Он до боли хотел снова увидеть свою семью.", "книжное: ache for something; ache to do something"),
    word("wishful-thinking", "wishful thinking", "/ˌwɪʃfl ˈθɪŋkɪŋ/", "выдавать желаемое за действительное", "Thinking he might call you is just wishful thinking.", "Думать, что он может позвонить, — просто выдавать желаемое за действительное.", "неисчисляемое: It's wishful thinking — «это самообман»"),
    word("homesick", "homesick", "/ˈhəʊmsɪk/", "скучающий по дому", "In her first week abroad, she felt terribly homesick.", "В первую неделю за границей она ужасно скучала по дому.", "be / feel homesick; существительное — homesickness"),
    word("envy", "envy", "/ˈenvi/", "зависть; завидовать", "I envy people who can work from anywhere.", "Я завидую людям, которые могут работать откуда угодно.", "I envy you — «завидую тебе» (по-доброму)"),
    word("envious", "envious", "/ˈenviəs/", "завистливый; завидующий", "She was envious of her sister's confidence.", "Она завидовала уверенности своей сестры.", "be envious of somebody / something"),
    word("preferable", "preferable", "/ˈprefrəbl/", "предпочтительный, более желательный", "For long distances, the train is preferable to the car.", "На большие расстояния поезд предпочтительнее машины.", "preferable to, не preferable than"),
    word("preference", "preference", "/ˈprefrəns/", "предпочтение", "If I had a choice, my preference would be to travel by train.", "Если бы у меня был выбор, я бы предпочёл путешествовать поездом.", "have a preference for something"),
    word("would-rather", "would rather", "/wʊd ˈrɑːðə/", "предпочёл бы", "I'd rather stay in tonight than go to a noisy party.", "Я бы лучше остался сегодня дома, чем пошёл на шумную вечеринку.", "would rather do than do (без to); would rather somebody did"),
    word("its-high-time", "it's high time", "/ɪts ˌhaɪ ˈtaɪm/", "давно пора", "It's high time you started thinking about your future.", "Тебе давно пора задуматься о своём будущем.", "после it's high time — Past Simple: It's high time we left."),
    word("if-only", "if only", "/ɪf ˈəʊnli/", "если бы только, вот бы", "If only I had more free time!", "Если бы только у меня было больше свободного времени!", "звучит сильнее, чем I wish: If only I had listened to you!"),
    word("i-wish-i-were", "I wish I were", "/aɪ ˌwɪʃ aɪ ˈwɜː/", "как бы я хотел быть…, вот бы я был…", "I wish I were taller — then I could reach the top shelf.", "Вот бы я был повыше — тогда бы я дотянулся до верхней полки.", "с be используем were для всех лиц: I wish I were…"),
    word("i-wish-i-knew", "I wish I knew", "/aɪ ˌwɪʃ aɪ ˈkjuː/", "вот бы я знал (сейчас), жаль, что я не знаю", "I wish I knew what he is thinking about.", "Жаль, что я не знаю, о чём он думает.", "Past Simple после wish — сожаление о настоящем"),
    word("i-wish-i-had-known", "I wish I had known", "/aɪ ˌwɪʃ aɪ həd ˈnəʊn/", "жаль, что я не знал (раньше)", "I wish I had known about the concert — I would have gone.", "Жаль, что я не знал о концерте — я бы пошёл.", "Past Perfect после wish — сожаление о прошлом"),
    word("i-wish-you-would", "I wish you would", "/aɪ ˌwɪʃ ju wʊd/", "хотелось бы, чтобы ты…", "I wish you would stop interrupting me!", "Хотелось бы, чтобы ты перестал меня перебивать!", "выражает раздражение или просьбу; о себе — I wish I could, не would"),
    word("if-only-i-could", "if only I could", "/ɪf ˌəʊnli aɪ kʊd/", "если бы я только мог", "If only I could speak Japanese fluently!", "Если бы я только мог свободно говорить по-японски!", "could — для способности или возможности в настоящем"),
    word("ideally", "ideally", "/aɪˈdɪəli/", "в идеале", "Ideally, we should leave at seven to avoid the traffic.", "В идеале нам стоит выехать в семь, чтобы не попасть в пробки.", "часто в начале предложения с запятой"),
    word("settle-for", "settle for", "/ˈsetl fə/", "довольствоваться, соглашаться на (меньшее)", "We wanted a house with a garden, but we settled for a smaller flat.", "Мы хотели дом с садом, но в итоге согласились на квартиру поменьше.", "settle for something — принять не идеальный вариант"),
    word("make-the-best-of", "make the best of", "/ˌmeɪk ðə ˈbest əv/", "извлечь максимум из, примириться с", "The hotel was noisy, but we made the best of it.", "В отеле было шумно, но мы постарались извлечь из этого максимум.", "make the best of a bad situation"),
    word("no-use-crying-over-spilt-milk", "no use crying over spilt milk", "/nəʊ ˌjuːs ˈkraɪɪŋ əʊvə ˌspɪlt ˈmɪlk/", "слезами горю не поможешь", "You've lost the ticket, but it's no use crying over spilt milk.", "Ты потерял билет, но слезами горю не поможешь.", "пословица; британское написание spilt (AmE spilled)"),
    word("live-and-learn", "live and learn", "/ˌlɪv ən ˈlɜːn/", "жизнь учит; на ошибках учатся", "I paid twice for the same mistake, but live and learn.", "Я дважды заплатил за одну и ту же ошибку, но на ошибках учатся.", "говорят, когда признают пользу полученного опыта"),
    word("have-second-thoughts", "have second thoughts", "/hæv ˌsekənd ˈθɔːts/", "начать сомневаться, передумать", "She had second thoughts about moving abroad.", "Она начала сомневаться, стоит ли переезжать за границу.", "have second thoughts about something / doing something"),
    word("in-an-ideal-world", "in an ideal world", "/ɪn ən aɪˌdɪəl ˈwɜːld/", "в идеальном мире, в идеале", "In an ideal world, I would have more time for my hobbies.", "В идеальном мире у меня было бы больше времени на хобби.", "часто вводит нереальное пожелание или предпочтение"),
    word("dying-to", "dying to", "/ˈdaɪɪŋ tə/", "ужасно хотеть, умирать от желания", "I'm dying to see the new series everyone is talking about.", "Я умираю от желания посмотреть новый сериал, о котором все говорят.", "разговорное: be dying to do something / be dying for something"),
    word("kick-myself", "kick myself", "/ˌkɪk maɪˈself/", "кусать локти, ругать себя", "I could kick myself for not buying those tickets when I had the chance.", "Я готов кусать локти из-за того, что не купил те билеты, когда была возможность.", "I could kick myself for doing something"),
    word("come-to-terms-with", "come to terms with", "/ˌkʌm tə ˈtɜːmz wɪð/", "смириться с, принять", "It took her years to come to terms with the result.", "Ей понадобились годы, чтобы смириться с результатом.", "come to terms with something — принять неприятную реальность"),
    word("if-it-were-up-to-me", "if it were up to me", "/ɪf ɪt wɜːr ˈʌp tu miː/", "если бы решал я", "If it were up to me, we would leave on Friday.", "Если бы решал я, мы бы уехали в пятницу.", "в разговорной речи также if it was up to me"),
  ],
};
