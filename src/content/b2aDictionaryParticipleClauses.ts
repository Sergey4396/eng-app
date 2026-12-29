// Словарь B2.1 · Тема «Причастные обороты: -ing и -ed».
// Термины, модели оборотов и устойчивые причастные выражения для письменной и формальной речи.

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const PARTICIPLE_CLAUSES_TOPIC: DictionaryTopicData = {
  slug: "participle-clauses",
  title: "Причастные обороты: -ing и -ed",
  description: "Причастные обороты -ing, -ed и having + V3: как сокращать предложения, избегать ошибок с подлежащим и использовать устойчивые причастные выражения уровня B2.",
  words: [
    word("participle", "participle", "/ˈpɑːtɪsɪpl/", "причастие", "English has two participles: the present participle and the past participle.", "В английском два причастия: причастие настоящего времени и причастие прошедшего времени.", "present participle — V-ing (reading), past participle — V3 (written)"),
    word("participle-clause", "participle clause", "/ˌpɑːtɪsɪpl ˈklɔːz/", "причастный оборот", "Participle clauses are very common in written English.", "Причастные обороты очень распространены в письменном английском.", "сокращает придаточное: When I was walking home… → Walking home…"),
    word("present-participle", "present participle", "/ˌpreznt pɑːˈtɪsɪpl/", "причастие настоящего времени (-ing)", "In the sentence 'Reading a magazine, she sat by the window', 'reading' is a present participle.", "В предложении «Reading a magazine, she sat by the window» слово reading — причастие настоящего времени.", "V-ing: показывает одновременное действие или активный залог"),
    word("perfect-participle", "perfect participle", "/ˌpɜːfɪkt pɑːˈtɪsɪpl/", "перфектное причастие (having + V3)", "The form 'having finished' is a perfect participle.", "Форма having finished — перфектное причастие.", "показывает, что действие произошло раньше главного"),
    word("dangling-participle", "dangling participle", "/ˌdæŋɡlɪŋ pɑːˈtɪsɪpl/", "«висячее» причастие (не относится к подлежащему)", "'Driving home, an accident happened' is a classic dangling participle mistake.", "«Driving home, an accident happened» — типичная ошибка с «висячим» причастием.", "исполнитель действия оборота должен быть подлежащим главного предложения"),
    word("having-done", "having done", "/ˌhævɪŋ ˈdʌn/", "сделав (что-то раньше)", "Having done the shopping, she went home.", "Сделав покупки, она пошла домой.", "having + V3 — действие на шаг раньше главного"),
    word("having-been", "having been", "/ˌhævɪŋ ˈbiːn/", "будучи… (пассивное действие раньше главного)", "Having been warned about the traffic, we left home early.", "Поскольку нас предупредили о пробках, мы выехали рано.", "having been + V3: пассивный перфектный оборот"),
    word("not-knowing", "not knowing", "/nɒt ˈnəʊɪŋ/", "не зная", "Not knowing what to say, he kept silent.", "Не зная, что сказать, он молчал.", "отрицание not ставим перед причастием: not knowing, not having seen"),
    word("not-having", "not having", "/nɒt ˈhævɪŋ/", "не сделав; не имея", "Not having seen the film, I can't give my opinion.", "Не посмотрев фильм, я не могу его оценить.", "not having + V3 — отрицательный перфектный оборот"),
    word("looking-back", "looking back", "/ˌlʊkɪŋ ˈbæk/", "оглядываясь назад, вспоминая", "Looking back, I realise I was too strict with my children.", "Оглядываясь назад, я понимаю, что был слишком строг с детьми.", "устойчивая фраза для начала вывода или воспоминания"),
    word("compared-with", "compared with", "/kəmˈpeəd wɪð/", "по сравнению с", "Compared with last year, prices have risen sharply.", "По сравнению с прошлым годом цены резко выросли.", "в современном языке допустимо и compared to"),
    word("given-that", "given that", "/ˈɡɪvn ðæt/", "учитывая, что", "Given that we only had two hours, the result was excellent.", "Учитывая, что у нас было всего два часа, результат отличный.", "given + существительное: Given the weather, we stayed at home"),
    word("considering", "considering", "/kənˈsɪdərɪŋ/", "учитывая, принимая во внимание", "Considering how tired she was, she did a great job.", "Учитывая, как она устала, она отлично справилась.", "предлог: considering + существительное или -ing"),
    word("regarding", "regarding", "/rɪˈɡɑːdɪŋ/", "касательно, относительно", "Please contact us regarding your order.", "Пожалуйста, свяжитесь с нами по поводу вашего заказа.", "формальный предлог = about, concerning"),
    word("concerning", "concerning", "/kənˈsɜːnɪŋ/", "относительно, касающийся", "I have a question concerning tomorrow's meeting.", "У меня есть вопрос относительно завтрашней встречи.", "формальный предлог; не путай с причастием concerning — «волнующий»"),
    word("judging-by", "judging by", "/ˈdʒʌdʒɪŋ baɪ/", "судя по", "Judging by his expression, he wasn't happy with the result.", "Судя по его выражению лица, он не был доволен результатом.", "устойчивый оборот: Judging by / Judging from…"),
    word("generally-speaking", "generally speaking", "/ˌdʒenrəli ˈspiːkɪŋ/", "вообще говоря, в целом", "Generally speaking, the course is suitable for beginners.", "В целом курс подходит для начинающих.", "фраза-обобщение, часто в начале предложения"),
    word("strictly-speaking", "strictly speaking", "/ˌstrɪktli ˈspiːkɪŋ/", "строго говоря", "Strictly speaking, tomatoes are fruit, not vegetables.", "Строго говоря, помидоры — это фрукты, а не овощи.", "уточняем формулировку: «если быть точным»"),
    word("roughly-speaking", "roughly speaking", "/ˌrʌfli ˈspiːkɪŋ/", "грубо говоря, приблизительно", "Roughly speaking, about half of the students passed the exam.", "Грубо говоря, экзамен сдала примерно половина студентов.", "синонимы: approximately, about"),
    word("broadly-speaking", "broadly speaking", "/ˌbrɔːdli ˈspiːkɪŋ/", "в целом, в широком смысле", "Broadly speaking, the two theories lead to the same conclusion.", "В целом обе теории приводят к одному выводу.", "обобщаем, не вдаваясь в детали"),
    word("supposing", "supposing", "/səˈpəʊzɪŋ/", "предположим, что", "Supposing you lost your job, what would you do?", "Предположим, ты потерял работу — что бы ты сделал?", "вводит условие, как if: Supposing it rains…"),
    word("assuming", "assuming", "/əˈsjuːmɪŋ/", "допуская, что", "Assuming the weather is fine, we'll have the party in the garden.", "Если погода будет хорошей, мы устроим вечеринку в саду.", "assuming (that)… — «если исходить из того, что»"),
    word("taken-together", "taken together", "/ˌteɪkən təˈɡeðə/", "взятые вместе, в совокупности", "Taken together, these facts prove that he was right.", "Взятые вместе, эти факты доказывают, что он был прав.", "часто перед подлежащим: Taken together, the results show…"),
    word("seen-from", "seen from", "/ˈsiːn frɒm/", "если смотреть с (какой-либо точки)", "Seen from the air, the city looks like a giant spider's web.", "Если смотреть с высоты, город похож на гигантскую паутину.", "Seen from… — «если смотреть с…»"),
    word("surrounded-by", "surrounded by", "/səˈraʊndɪd baɪ/", "окружённый", "Surrounded by fields, the village attracts tourists from the city.", "Окружённая полями, деревня привлекает туристов из города.", "surround somebody/something — окружать"),
    word("filled-with", "filled with", "/fɪld wɪð/", "наполненный (чем-либо)", "Filled with excitement, the children ran to the door.", "Переполненные волнением, дети побежали к двери.", "be filled with — быть наполненным чем-то"),
    word("based-on", "based on", "/ˈbeɪst ɒn/", "основанный на", "Based on the latest research, the article gives useful advice.", "Основанная на последних исследованиях, статья даёт полезные советы.", "be based on something — основываться на чём-либо"),
    word("dressed-in", "dressed in", "/drest ɪn/", "одетый в", "Dressed in black, the actor looked very serious.", "Одетый в чёрное, актёр выглядел очень серьёзным.", "dressed in + цвет или одежда"),
    word("faced-with", "faced with", "/ˈfeɪst wɪð/", "столкнувшись с", "Faced with a difficult choice, he asked his parents for advice.", "Столкнувшись с трудным выбором, он попросил совета у родителей.", "be faced with a problem — столкнуться с проблемой"),
    word("located-in", "located in", "/ləʊˈkeɪtɪd ɪn/", "расположенный в", "Located in the city centre, the hotel is convenient for tourists.", "Расположенный в центре города, отель удобен для туристов.", "синоним situated in; от глагола locate"),
  ],
};
