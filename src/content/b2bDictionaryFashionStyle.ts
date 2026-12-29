// Словарь B2.2 · Тема «Мода и самовыражение».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const FASHION_STYLE_TOPIC: DictionaryTopicData = {
  slug: "fashion-style",
  title: "Мода и самовыражение",
  description:
    "Одежда, ткани и аксессуары, стили и модная индустрия, дресс-код и устойчивая мода — слова и фразы, чтобы обсуждать моду и самовыражение.",
  words: [
    word("outfit", "outfit", "/ˈaʊtfɪt/", "комплект одежды, наряд, образ", "She wore a bright yellow outfit to the party.", "На вечеринку она надела яркий жёлтый наряд.", "outfit — весь образ целиком, а не отдельная вещь"),
    word("garment", "garment", "/ˈɡɑːmənt/", "предмет одежды, изделие", "Every garment in this shop is made from recycled fabric.", "Каждое изделие в этом магазине сшито из переработанной ткани.", "формальное слово; множественное число — garments"),
    word("capsule-wardrobe", "capsule wardrobe", "/ˌkæpsl ˈwɔːdrəʊb/", "капсульный гардероб", "A capsule wardrobe consists of a few versatile pieces that match each other.", "Капсульный гардероб — это несколько универсальных вещей, которые сочетаются друг с другом.", "запоминаем всё сочетание: wardrobe — гардероб"),
    word("blazer", "blazer", "/ˈbleɪzə/", "пиджак, блейзер", "He wore a navy blazer with light trousers.", "На нём был тёмно-синий пиджак со светлыми брюками.", ""),
    word("trench-coat", "trench coat", "/ˈtrentʃ kəʊt/", "тренч, плащ", "A classic trench coat never goes out of fashion.", "Классический тренч никогда не выходит из моды.", ""),
    word("tailored-suit", "tailored suit", "/ˌteɪləd ˈsuːt/", "костюм по фигуре", "For the interview, he chose a tailored suit and a plain shirt.", "На собеседование он выбрал костюм по фигуре и однотонную рубашку.", "tailored — сшитый по фигуре, от tailor (портной)"),
    word("handbag", "handbag", "/ˈhændbæɡ/", "дамская сумка", "She keeps her keys and phone in a small leather handbag.", "Она носит ключи и телефон в маленькой кожаной сумочке.", ""),
    word("jewellery", "jewellery", "/ˈdʒuːəlri/", "ювелирные украшения", "She doesn't wear much jewellery — just a simple silver ring.", "Она почти не носит украшений — только простое серебряное кольцо.", "неисчисляемое; в американском английском — jewelry"),
    word("denim", "denim", "/ˈdenɪm/", "деним, джинсовая ткань", "Denim jackets are popular again this spring.", "Джинсовые куртки снова популярны этой весной.", "denim — ткань, jeans — изделие из неё"),
    word("silk", "silk", "/sɪlk/", "шёлк", "Her silk scarf felt cool and smooth.", "Её шёлковый шарф был прохладным и гладким.", "как прилагательное не меняется: a silk dress"),
    word("velvet", "velvet", "/ˈvelvɪt/", "бархат", "A velvet dress looks elegant at an evening party.", "Бархатное платье элегантно смотрится на вечернем празднике.", "прилагательное velvet: a velvet jacket"),
    word("cashmere", "cashmere", "/ˈkæʃmɪə/", "кашемир", "Cashmere sweaters are warm but quite expensive.", "Кашемировые свитера тёплые, но довольно дорогие.", "в разговорной речи a cashmere — кашемировый свитер"),
    word("loose-fitting", "loose-fitting", "/ˌluːs ˈfɪtɪŋ/", "свободный, не облегающий", "Loose-fitting clothes are more comfortable in hot weather.", "Свободная одежда удобнее в жаркую погоду.", "антоним tight-fitting — облегающий; пишется через дефис"),
    word("oversized", "oversized", "/ˌəʊvəˈsaɪzd/", "оверсайз, на несколько размеров больше", "She likes oversized sweaters and baggy jeans.", "Ей нравятся свитера оверсайз и мешковатые джинсы.", "от over + size; описывает и вещь, и силуэт"),
    word("street-style", "street style", "/ˈstriːt staɪl/", "уличный стиль", "Street style often influences what big fashion houses show next season.", "Уличный стиль часто влияет на то, что крупные модные дома показывают в следующем сезоне.", ""),
    word("vintage", "vintage", "/ˈvɪntɪdʒ/", "винтажный, старинный", "She found a vintage dress in a small shop near the station.", "Она нашла винтажное платье в маленьком магазинчике у вокзала.", "vintage — настоящая вещь прошлых лет, а не просто старомодная"),
    word("second-hand", "second-hand", "/ˌsekənd ˈhænd/", "подержанный, из вторых рук", "Buying second-hand clothes is one way to reduce waste.", "Покупка одежды из вторых рук — один из способов сократить отходы.", "может быть прилагательным и наречием: to buy second-hand"),
    word("thrift-store", "thrift store", "/ˈθrɪft stɔː/", "магазин секонд-хенда", "Most of his clothes come from a local thrift store.", "Большая часть его одежды — из местного секонд-хенда.", "в британском английском чаще charity shop"),
    word("runway", "runway", "/ˈrʌnweɪ/", "подиум", "The model walked down the runway in a long silk dress.", "Модель прошла по подиуму в длинном шёлковом платье.", "runway — подиум (AmE и общее); в BrE также catwalk"),
    word("catwalk", "catwalk", "/ˈkætwɔːk/", "подиум (BrE)", "The new collection caused a lot of excitement on the catwalk.", "Новая коллекция вызвала много волнения на подиуме.", "также «пешеходный мостик» на стройке"),
    word("fashion-show", "fashion show", "/ˈfæʃn ʃəʊ/", "показ мод", "Designers present their new collections at a fashion show.", "Дизайнеры представляют новые коллекции на показе мод.", ""),
    word("fashion-house", "fashion house", "/ˈfæʃn haʊs/", "модный дом", "The young designer worked for a famous fashion house before starting her own label.", "Молодой дизайнер работала в известном модном доме, прежде чем создать собственный бренд.", "label здесь — марка, бренд"),
    word("self-expression", "self-expression", "/ˌself ɪkˈspreʃn/", "самовыражение", "For teenagers, clothes are an important form of self-expression.", "Для подростков одежда — важная форма самовыражения.", "неисчисляемое; глагол — to express yourself"),
    word("statement-piece", "statement piece", "/ˈsteɪtmənt piːs/", "вещь-акцент, яркая деталь образа", "A bright red coat can be a statement piece that transforms a simple outfit.", "Ярко-красное пальто может стать вещью-акцентом, которая преображает простой образ.", ""),
    word("sustainable-fashion", "sustainable fashion", "/səˌsteɪnəbl ˈfæʃn/", "устойчивая (экологичная) мода", "Sustainable fashion encourages people to buy less and choose better quality.", "Устойчивая мода призывает покупать меньше и выбирать вещи лучшего качества.", "sustainable — экологичный и этичный"),
    word("fast-fashion", "fast fashion", "/ˌfɑːst ˈfæʃn/", "быстрая мода", "Fast fashion produces cheap clothes that are worn only a few times.", "Быстрая мода выпускает дешёвую одежду, которую носят всего несколько раз.", ""),
    word("upcycling", "upcycling", "/ˌʌpˈsaɪklɪŋ/", "апсайклинг, вторая жизнь вещей", "Upcycling means turning old clothes into something new and useful.", "Апсайклинг — это превращение старой одежды во что-то новое и полезное.", "глагол — to upcycle: to upcycle an old pair of jeans"),
    word("strict-dress-code", "strict dress code", "/ˌstrɪkt ˈdres kəʊd/", "строгий дресс-код", "The restaurant has a strict dress code: no shorts or sandals.", "В ресторане строгий дресс-код: никаких шорт и сандалий.", "запоминаем всё сочетание: dress code"),
    word("school-uniform", "school uniform", "/ˌskuːl ˈjuːnɪfɔːm/", "школьная форма", "Some students believe a school uniform limits their freedom.", "Некоторые ученики считают, что школьная форма ограничивает их свободу.", ""),
    word("timeless", "timeless", "/ˈtaɪmləs/", "вне времени, классический", "A simple black dress is considered timeless.", "Простое чёрное платье считается классикой вне времени.", "timeless — не выходящий из моды; антоним — dated (устаревший)"),
  ],
};
