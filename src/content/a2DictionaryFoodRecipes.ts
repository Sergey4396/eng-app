// Словарь A2 · Тема «Еда и рецепты».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const FOOD_RECIPES_TOPIC: DictionaryTopicData = {
  slug: "food-recipes",
  title: "Кухня и рецепты",
  description:
    "Готовим по рецепту: кухонные глаголы, посуда, продукты, вкусы и слова-подсказки для порядка действий.",
  words: [
    word("recipe", "recipe", "/ˈresəpi/", "рецепт", "Here is a simple recipe for a banana cake.", "Вот простой рецепт бананового пирога.", "a recipe for something — рецепт чего-то; буква «p» не читается"),
    word("ingredient", "ingredient", "/ɪnˈɡriːdiənt/", "ингредиент", "You need three ingredients for this salad.", "Для этого салата нужны три ингредиента.", "часто во множественном: ingredients"),
    word("boil", "boil", "/bɔɪl/", "кипятить, варить", "Boil the eggs for five minutes.", "Вари яйца пять минут.", "boil water — вскипятить воду; boiled — варёный"),
    word("fry", "fry", "/fraɪ/", "жарить", "Fry the potatoes with oil for ten minutes.", "Жарь картошку с маслом десять минут.", "fried — жареный: fried eggs, fried potatoes"),
    word("bake", "bake", "/beɪk/", "запекать, печь (в духовке)", "We bake a cake every Sunday.", "Мы печём пирог каждое воскресенье.", "baked — печёный, запечённый: baked fish"),
    word("cut", "cut", "/kʌt/", "резать", "Cut the tomatoes into small pieces.", "Нарежь помидоры на маленькие кусочки.", "cut — cut — cut: форма не меняется"),
    word("mix", "mix", "/mɪks/", "смешивать", "Mix the flour, milk and eggs.", "Смешай муку, молоко и яйца.", "mix A with B — смешать A с B"),
    word("add", "add", "/æd/", "добавлять", "Add a little salt to the soup.", "Добавь немного соли в суп.", "add something to something — добавить что-то куда-то"),
    word("peel", "peel", "/piːl/", "чистить (овощи, фрукты)", "Peel the potatoes and wash them.", "Почисти картошку и помой её.", "буквально «снимать кожицу»"),
    word("chop", "chop", "/tʃɒp/", "рубить, нарезать кусочками", "Chop the onion and the garlic.", "Нарежь лук и чеснок.", "chop — мелкими кусочками, часто ножом"),
    word("stir", "stir", "/stɜː/", "помешивать", "Stir the soup slowly for two minutes.", "Помешивай суп медленно две минуты.", "stir with a spoon — мешать ложкой"),
    word("pour", "pour", "/pɔː/", "наливать, лить", "Pour the juice into a glass.", "Налей сок в стакан.", "pour something into something"),
    word("serve", "serve", "/sɜːv/", "подавать (на стол)", "Serve the salad with fresh bread.", "Подавай салат со свежим хлебом.", "serve something with something — подавать с чем-то"),
    word("taste", "taste", "/teɪst/", "пробовать на вкус; вкус", "Taste the soup. Is it too salty?", "Попробуй суп. Он слишком солёный?", "taste — и глагол «пробовать», и существительное «вкус»"),
    word("pan", "pan", "/pæn/", "сковорода, кастрюля (низкая)", "Put the pan on the stove.", "Поставь сковороду на плиту.", "a pan — низкая сковорода без ручки или с длинной ручкой"),
    word("pot", "pot", "/pɒt/", "кастрюля", "Boil the water in a big pot.", "Вскипяти воду в большой кастрюле.", "a pot — глубокая кастрюля для варки"),
    word("frying-pan", "frying pan", "/ˈfraɪɪŋ pæn/", "сковорода", "Heat some oil in the frying pan.", "Разогрей немного масла на сковороде.", "fry → frying pan; на сковороде — in a frying pan"),
    word("kettle", "kettle", "/ˈketl/", "чайник (для кипячения воды)", "The kettle is boiling. Let's make tea.", "Чайник кипит. Давай заварим чай.", "обычно электрический; для заварки — a teapot"),
    word("pepper", "pepper", "/ˈpepə/", "перец", "Add some salt and pepper to the salad.", "Добавь немного соли и перца в салат.", "black pepper — чёрный перец; a pepper — сладкий перец (овощ)"),
    word("oil", "oil", "/ɔɪl/", "масло (растительное)", "Pour some oil into the pan.", "Налей немного масла на сковороду.", "olive oil — оливковое масло; butter — сливочное масло"),
    word("flour", "flour", "/ˈflaʊə/", "мука", "We need flour, milk and eggs for the cake.", "Для пирога нам нужны мука, молоко и яйца.", "flour — мука; flower — цветок (звучат одинаково)"),
    word("onion", "onion", "/ˈʌnjən/", "лук", "Cut the onion into small pieces.", "Нарежь лук на маленькие кусочки.", "a head of garlic — головка чеснока; an onion — луковица"),
    word("garlic", "garlic", "/ˈɡɑːlɪk/", "чеснок", "Add one clove of garlic to the sauce.", "Добавь в соус один зубчик чеснока.", "неисчисляемое: some garlic; a clove of garlic — зубчик"),
    word("mushroom", "mushroom", "/ˈmʌʃrʊm/", "гриб", "Fry the mushrooms with onions.", "Пожарь грибы с луком.", "множественное число: mushrooms"),
    word("salty", "salty", "/ˈsɔːlti/", "солёный", "The soup is too salty.", "Суп слишком солёный.", "salt — соль → salty — солёный"),
    word("spicy", "spicy", "/ˈspaɪsi/", "острый, пряный", "I don't like spicy food.", "Я не люблю острую еду.", "spice — специя → spicy — острый, пряный"),
    word("sour", "sour", "/ˈsaʊə/", "кислый", "The milk is sour. Don't drink it.", "Молоко кислое. Не пей его.", "sour cream — сметана; a sour lemon — кислый лимон"),
    word("sweet", "sweet", "/swiːt/", "сладкий", "This cake is too sweet for me.", "Этот пирог для меня слишком сладкий.", "sweet — сладкий; sweets — конфеты (BrE)"),
    word("first-of-all", "first of all", "/ˌfɜːst əv ˈɔːl/", "прежде всего, сначала", "First of all, wash the vegetables.", "Прежде всего помой овощи.", "начало рецепта или списка шагов"),
    word("next", "next", "/nekst/", "затем, потом", "Next, cut the potatoes into pieces.", "Затем нарежь картошку кусочками.", "next — следующий шаг; в начале предложения выделяется запятой"),
    word("at-the-end", "at the end", "/ət ði ˈend/", "в конце", "At the end, add some butter.", "В конце добавь немного масла.", "at the end — в конце чего-то; in the end — в итоге"),
    word("serve-with", "serve with", "/ˈsɜːv wɪð/", "подавать с чем-то", "Serve the chicken with rice and salad.", "Подавай курицу с рисом и салатом.", "serve something with something"),
  ],
};
