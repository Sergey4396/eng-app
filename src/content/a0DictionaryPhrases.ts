// Словарь A0 · Тема «Фразы для общения».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const PHRASES_TOPIC: DictionaryTopicData = {
  slug: "phrases",
  title: "Фразы для общения",
  description:
    "Фразы-«выручалочки» на уроке и в разговоре: переспросить, попросить повторить, сказать, что не понимаешь, и вежливо попросить.",
  words: [
    word("i-dont-understand", "I don't understand.", "/aɪ dəʊnt ˌʌndəˈstænd/", "Я не понимаю.", "Sorry, I don't understand. Can you repeat, please?", "Извините, я не понимаю. Можете повторить, пожалуйста?"),
    word("i-dont-know", "I don't know.", "/aɪ dəʊnt ˈnəʊ/", "Я не знаю.", "— What's the answer? — Sorry, I don't know.", "— Какой ответ? — Извините, я не знаю."),
    word("im-not-sure", "I'm not sure.", "/aɪm nɒt ˈʃʊə/", "Я не уверен(а).", "— Is it London? — I'm not sure.", "— Это Лондон? — Я не уверен(а)."),
    word("maybe", "Maybe.", "/ˈmeɪbi/", "Может быть.", "Maybe tomorrow.", "Может быть, завтра."),
    word("can-you-repeat", "Can you repeat, please?", "/kən juː rɪˈpiːt pliːz/", "Можете повторить, пожалуйста?", "— Can you repeat, please? — Yes, of course.", "— Можете повторить, пожалуйста? — Да, конечно."),
    word("can-you-say-it-again", "Can you say it again, please?", "/kən juː ˈseɪ ɪt əˈɡen pliːz/", "Скажите это ещё раз, пожалуйста.", "— Can you say it again, please? — Yes, sure.", "— Скажите это ещё раз, пожалуйста. — Да, конечно."),
    word("can-you-speak-more-slowly", "Can you speak more slowly, please?", "/kən juː spiːk mɔː ˈsləʊli pliːz/", "Говорите помедленнее, пожалуйста.", "You speak very fast. Can you speak more slowly, please?", "Вы говорите очень быстро. Говорите помедленнее, пожалуйста."),
    word("can-you-spell-it", "Can you spell it, please?", "/kən juː ˈspel ɪt pliːz/", "Продиктуйте по буквам, пожалуйста.", "— Can you spell it, please? — Yes, T-O-M.", "— Продиктуйте по буквам, пожалуйста. — Да, Т-О-М."),
    word("what-does-it-mean", "What does it mean?", "/wɒt dʌz ɪt ˈmiːn/", "Что это значит?", "— I don't know this word. What does it mean? — It means «book».", "— Я не знаю это слово. Что оно значит? — Оно значит «book»."),
    word("how-do-you-say-it-in-english", "How do you say it in English?", "/haʊ duː juː ˈseɪ ɪt ɪn ˈɪŋɡlɪʃ/", "Как сказать это по-английски?", "— How do you say it in English? — «Book».", "— Как сказать это по-английски? — «Book».", "например: How do you say «книга» in English? — Book."),
    word("i-speak-a-little-english", "I speak a little English.", "/aɪ spiːk ə ˈlɪtl ˈɪŋɡlɪʃ/", "Я немного говорю по-английски.", "— Do you speak English? — Yes, I speak a little English.", "— Вы говорите по-английски? — Да, я немного говорю."),
    word("im-learning-english", "I'm learning English.", "/aɪm ˈlɜːnɪŋ ˈɪŋɡlɪʃ/", "Я учу английский.", "I'm learning English every day.", "Я учу английский каждый день."),
    word("im-a-beginner", "I'm a beginner.", "/aɪm ə bɪˈɡɪnə/", "Я начинающий(ая).", "— Do you speak English? — I'm a beginner.", "— Вы говорите по-английски? — Я начинающий(ая)."),
    word("i-want-to-learn-english", "I want to learn English.", "/aɪ wɒnt tə lɜːn ˈɪŋɡlɪʃ/", "Я хочу учить английский.", "I want to learn English for my work.", "Я хочу учить английский для работы."),
    word("can-i-have-some-water", "Can I have some water, please?", "/kən aɪ hæv səm ˈwɔːtə pliːz/", "Можно мне воды, пожалуйста?", "— Can I have some water, please? — Sure. Here you are.", "— Можно мне воды, пожалуйста? — Конечно. Вот, пожалуйста."),
    word("can-i-ask-a-question", "Can I ask a question?", "/kən aɪ ˈɑːsk ə ˈkwestʃən/", "Можно задать вопрос?", "— Can I ask a question? — Of course!", "— Можно задать вопрос? — Конечно!"),
    word("can-i-come-in", "Can I come in?", "/kən aɪ kʌm ˈɪn/", "Можно войти?", "— Can I come in? — Yes, please.", "— Можно войти? — Да, пожалуйста."),
    word("can-i-open-the-window", "Can I open the window?", "/kən aɪ ˈəʊpən ðə ˈwɪndəʊ/", "Можно открыть окно?", "It's hot in here. Can I open the window?", "Здесь жарко. Можно открыть окно?"),
    word("can-i-use-your-pen", "Can I use your pen?", "/kən aɪ juːz jɔː ˈpen/", "Можно воспользоваться твоей/вашей ручкой?", "— Can I use your pen? — Yes, here you are.", "— Можно твою ручку? — Да, вот, пожалуйста."),
    word("here-you-are", "Here you are.", "/hɪə juː ˈɑː/", "Вот, пожалуйста (когда даёшь что-то).", "— Can I have a cup of tea, please? — Here you are.", "— Можно чашку чая, пожалуйста? — Вот, пожалуйста."),
    word("a-cup-of-tea-please", "A cup of tea, please.", "/ə ˌkʌp əv ˈtiː pliːz/", "Чашку чая, пожалуйста.", "— A cup of tea, please. — Here you are.", "— Чашку чая, пожалуйста. — Вот, пожалуйста."),
    word("a-glass-of-water-please", "A glass of water, please.", "/ə ˌɡlɑːs əv ˈwɔːtə pliːz/", "Стакан воды, пожалуйста.", "— A glass of water, please. — Sure.", "— Стакан воды, пожалуйста. — Конечно."),
    word("good-idea", "Good idea!", "/ɡʊd aɪˈdɪə/", "Хорошая идея!", "— Let's go to the park. — Good idea!", "— Пойдём в парк. — Хорошая идея!"),
    word("me-too", "Me too.", "/miː ˈtuː/", "Я тоже.", "— I like tea. — Me too!", "— Я люблю чай. — Я тоже!"),
    word("no-thanks", "No, thanks.", "/nəʊ ˈθæŋks/", "Нет, спасибо.", "— Coffee? — No, thanks.", "— Кофе? — Нет, спасибо."),
    word("you-too", "You too!", "/juː ˈtuː/", "Тебе того же!; взаимно!", "— Have a nice day! — Thanks, you too!", "— Хорошего дня! — Спасибо, тебе того же!"),
    word("thats-ok", "That's OK.", "/ðæts əʊˈkeɪ/", "Всё в порядке; ничего страшного.", "— Sorry! — That's OK.", "— Извини(те)! — Всё в порядке."),
    word("wait-a-minute", "Wait a minute, please.", "/weɪt ə ˈmɪnɪt pliːz/", "Подождите минуточку, пожалуйста.", "Wait a minute, please. I'm busy.", "Подожди(те) минуточку, пожалуйста. Я занят(а)."),
  ],
};
