// Словарь B2.1 · Тема «Пассив и have something done».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const PASSIVE_CAUSATIVE_TOPIC: DictionaryTopicData = {
  slug: "passive-causative",
  title: "Пассив и have something done",
  description:
    "Пассивные конструкции, услуги и ремонт: как сказать, что что-то сделали за нас, — слова и фразы для have something done и пассива.",
  words: [
    word("have-something-done", "have something done", "/hæv ˌsʌmθɪŋ ˈdʌn/", "сделать что-то чужими руками (услуга)", "I had my hair cut at the salon on the corner.", "Я подстригся в салоне на углу.", "have + объект + V3; исполнитель не важен или очевиден"),
    word("get-something-done", "get something done", "/ɡet ˌsʌmθɪŋ ˈdʌn/", "сделать что-то через кого-то (разг.)", "She got her car repaired at the garage near her office.", "Она починила машину в гараже рядом с офисом.", "разговорный вариант have something done: get + объект + V3"),
    word("have-somebody-do", "have somebody do", "/hæv ˌsʌmbədi ˈduː/", "поручить кому-то сделать (без to)", "I'll have the plumber fix the tap tomorrow.", "Завтра я попрошу сантехника починить кран.", "have + человек + инфинитив без to"),
    word("get-somebody-to-do", "get somebody to do", "/ɡet ˌsʌmbədi tə ˈduː/", "уговорить или заставить кого-то сделать", "I finally got my brother to help me with the move.", "Я наконец уговорил брата помочь мне с переездом.", "get + человек + to + инфинитив (в отличие от have и make — с to)"),
    word("handyman", "handyman", "/ˈhændimæn/", "мастер на все руки", "We called a handyman to put up the shelves and fix the door.", "Мы вызвали мастера на все руки, чтобы он повесил полки и починил дверь.", "множественное число — handymen"),
    word("carpenter", "carpenter", "/ˈkɑːpəntə/", "столяр, плотник", "A carpenter made a bookshelf for my room.", "Столяр сделал книжную полку для моей комнаты.", "буква b не произносится: /ˈkɑːpəntə/"),
    word("tailor", "tailor", "/ˈteɪlə/", "портной", "The tailor took in my suit jacket so that it fitted perfectly.", "Портной ушил пиджак, чтобы он сидел идеально.", "take in — ушить; let out — расширить"),
    word("optician", "optician", "/ɒpˈtɪʃn/", "оптометрист, мастер по очкам", "You should see an optician if your eyes hurt when you read.", "Тебе стоит обратиться к оптометристу, если глаза болят при чтении.", "не путать с ophthalmologist — врач-окулист"),
    word("dry-cleaner", "dry-cleaner", "/ˌdraɪ ˈkliːnə/", "химчистка (мастерская)", "I took my winter coat to the dry-cleaner's.", "Я отнёс зимнее пальто в химчистку.", "часто с притяжательным: at the dry-cleaner's"),
    word("dry-cleaning", "dry cleaning", "/ˌdraɪ ˈkliːnɪŋ/", "химчистка (процесс)", "The dress needs dry cleaning — you can't wash it at home.", "Платье требует химчистки — дома его стирать нельзя.", "неисчисляемое: dry cleaning only"),
    word("alteration", "alteration", "/ˌɔːltəˈreɪʃn/", "переделка, изменение (одежды)", "The alterations to my wedding dress took two weeks.", "Переделка свадебного платья заняла две недели.", "часто во множественном числе: alterations — переделки у портного"),
    word("makeover", "makeover", "/ˈmeɪkəʊvə/", "преображение (внешности или помещения)", "After the makeover, the old café looks completely different.", "После преображения старое кафе выглядит совсем иначе.", "a makeover of a room / a person"),
    word("installation", "installation", "/ˌɪnstəˈleɪʃn/", "установка", "The installation of the new heating system will take three days.", "Установка новой системы отопления займёт три дня.", "глагол install, исполнитель — installer"),
    word("inspection", "inspection", "/ɪnˈspekʃn/", "осмотр, проверка", "The car passed the inspection without any problems.", "Машина прошла проверку без каких-либо проблем.", "carry out an inspection — проводить проверку"),
    word("maintenance", "maintenance", "/ˈmeɪntənəns/", "обслуживание, техобслуживание", "The machine needs regular maintenance to work properly.", "Машине нужно регулярное обслуживание, чтобы работать исправно.", "три слога: /ˈmeɪntənəns/; a maintenance check"),
    word("warranty", "warranty", "/ˈwɒrənti/", "гарантия (производителя)", "The laptop is still under warranty, so the repair is free.", "Ноутбук ещё на гарантии, поэтому ремонт бесплатный.", "under warranty — на гарантии; не путать с guarantee (обещание)"),
    word("have-the-car-serviced", "have the car serviced", "/hæv ðə ˌkɑː ˈsɜːvɪst/", "провести техобслуживание машины", "We're having the car serviced before the long trip.", "Перед дальней поездкой мы проводим техобслуживание машины.", "service a car — проводить техобслуживание"),
    word("have-ones-hair-cut", "have one's hair cut", "/hæv wʌnz ˈheə kʌt/", "подстричься (в парикмахерской)", "She had her hair cut short before the interview.", "Перед собеседованием она коротко подстриглась.", "сравни: She cut her hair — она сама подстригла себе волосы"),
    word("have-ones-eyes-tested", "have one's eyes tested", "/hæv wʌnz ˈaɪz ˌtestɪd/", "проверить зрение", "I need to have my eyes tested — I can't see the board clearly.", "Мне нужно проверить зрение — я плохо вижу доску.", "have + часть тела + V3"),
    word("have-the-roof-repaired", "have the roof repaired", "/hæv ðə ˌruːf rɪˈpeəd/", "починить крышу (с помощью мастеров)", "They had the roof repaired after the storm.", "После бури они починили крышу.", "have + объект + V3: действие выполняют другие"),
    word("have-something-delivered", "have something delivered", "/hæv ˌsʌmθɪŋ dɪˈlɪvəd/", "заказать доставку чего-либо", "We had the sofa delivered on Saturday morning.", "В субботу утром нам доставили диван.", "have + вещь + delivered; delivery — доставка"),
    word("custom-made", "custom-made", "/ˌkʌstəm ˈmeɪd/", "сделанный на заказ", "He wears custom-made suits that fit him perfectly.", "Он носит костюмы, сшитые на заказ, и они сидят на нём идеально.", "синоним bespoke (об одежде)"),
    word("ready-made", "ready-made", "/ˌredi ˈmeɪd/", "готовый (не на заказ)", "Ready-made curtains are much cheaper than made-to-measure ones.", "Готовые шторы намного дешевле сшитых на заказ.", "антоним: custom-made, bespoke, made-to-measure"),
    word("bespoke", "bespoke", "/bɪˈspəʊk/", "сшитый на заказ (брит.)", "She ordered a bespoke wedding dress from a small studio.", "Она заказала свадебное платье по индивидуальным меркам в небольшом ателье.", "британское; чаще об одежде и мебели"),
    word("by-hand", "by hand", "/baɪ ˈhænd/", "вручную", "The chairs are made by hand, so each one is unique.", "Стулья делают вручную, поэтому каждый уникален.", "не путать с with my own hands — «своими руками»"),
    word("do-it-yourself", "do-it-yourself", "/ˌduː ɪt jɔːˈself/", "сделай сам (DIY)", "He is a big fan of do-it-yourself and has painted the whole flat himself.", "Он большой любитель всё делать своими руками и сам покрасил всю квартиру.", "сокращённо DIY /ˌdiː aɪ ˈwaɪ/"),
    word("faulty", "faulty", "/ˈfɔːlti/", "неисправный, с браком", "The shop replaced the faulty kettle without any questions.", "Магазин без лишних вопросов заменил неисправный чайник.", "a faulty product / a faulty wire"),
    word("replacement", "replacement", "/rɪˈpleɪsmənt/", "замена", "The shop offered us a free replacement for the broken coffee machine.", "Магазин предложил нам бесплатную замену сломанной кофемашине.", "a replacement for something"),
    word("at-short-notice", "at short notice", "/ət ˌʃɔːt ˈnəʊtɪs/", "без предупреждения, в последний момент", "We managed to get a plumber at short notice.", "Нам удалось найти сантехника в последний момент.", "= with very little warning"),
    word("while-you-wait", "while you wait", "/waɪl ju ˈweɪt/", "пока вы ждёте, не отходя от кассы", "You can have your watch repaired while you wait.", "Вы можете починить часы, пока вы ждёте.", "часто в объявлениях услуг: while-you-wait service"),
  ],
};
