// Сгенерировано из Swift-проекта EnglishForChildren (словарь, переводы, картинки, озвучка).
export type KidsLevelId = "lvl1" | "lvl2" | "nums" | "verbs" | "adjs";
export type KidsWordCategory = "animals" | "clothes" | "food";
export type KidsWord = { en: string; ru: string; img: string[]; audio: string; fast?: string; cat?: KidsWordCategory };
export type KidsLevel = { id: KidsLevelId; titleRu: string; shortRu: string; words: KidsWord[] };

export const KIDS_LEVELS: KidsLevel[] = [
 {
  "id": "lvl1",
  "titleRu": "1 уровень",
  "shortRu": "Слова 1 уровня",
  "words": [
   {
    "en": "apple",
    "ru": "яблоко",
    "img": [
     "/kids/img/k0088.jpg",
     "/kids/img/k0089.jpg",
     "/kids/img/k0090.jpg"
    ],
    "audio": "/kids/audio/a0000.mp3",
    "fast": "/kids/audio/a0001.mp3"
   },
   {
    "en": "ball",
    "ru": "мяч",
    "img": [
     "/kids/img/k0094.jpg",
     "/kids/img/k0095.jpg",
     "/kids/img/k0096.jpg"
    ],
    "audio": "/kids/audio/a0002.mp3",
    "fast": "/kids/audio/a0003.mp3"
   },
   {
    "en": "bed",
    "ru": "кровать",
    "img": [
     "/kids/img/k0112.jpg",
     "/kids/img/k0113.jpg",
     "/kids/img/k0114.jpg"
    ],
    "audio": "/kids/audio/a0004.mp3",
    "fast": "/kids/audio/a0005.mp3"
   },
   {
    "en": "berry",
    "ru": "ягода",
    "img": [
     "/kids/img/k0124.jpg",
     "/kids/img/k0125.jpg",
     "/kids/img/k0126.jpg"
    ],
    "audio": "/kids/audio/a0006.mp3",
    "fast": "/kids/audio/a0007.mp3"
   },
   {
    "en": "book",
    "ru": "книга",
    "img": [
     "/kids/img/k0131.jpg",
     "/kids/img/k0132.jpg",
     "/kids/img/k0133.jpg"
    ],
    "audio": "/kids/audio/a0008.mp3",
    "fast": "/kids/audio/a0009.mp3"
   },
   {
    "en": "box",
    "ru": "коробка",
    "img": [
     "/kids/img/k0137.jpg",
     "/kids/img/k0138.jpg",
     "/kids/img/k0139.jpg"
    ],
    "audio": "/kids/audio/a0010.mp3",
    "fast": "/kids/audio/a0011.mp3"
   },
   {
    "en": "boy",
    "ru": "мальчик",
    "img": [
     "/kids/img/k0140.jpg",
     "/kids/img/k0141.jpg",
     "/kids/img/k0142.jpg"
    ],
    "audio": "/kids/audio/a0012.mp3",
    "fast": "/kids/audio/a0013.mp3"
   },
   {
    "en": "baby",
    "ru": "малыш",
    "img": [
     "/kids/img/k0091.jpg",
     "/kids/img/k0092.jpg",
     "/kids/img/k0093.jpg"
    ],
    "audio": "/kids/audio/a0014.mp3",
    "fast": "/kids/audio/a0015.mp3"
   },
   {
    "en": "cake",
    "ru": "торт",
    "img": [
     "/kids/img/k0166.jpg",
     "/kids/img/k0167.jpg",
     "/kids/img/k0168.jpg"
    ],
    "audio": "/kids/audio/a0016.mp3",
    "fast": "/kids/audio/a0017.mp3"
   },
   {
    "en": "cat",
    "ru": "кошка",
    "img": [
     "/kids/img/k0184.jpg",
     "/kids/img/k0185.jpg",
     "/kids/img/k0186.jpg"
    ],
    "audio": "/kids/audio/a0018.mp3",
    "fast": "/kids/audio/a0019.mp3"
   },
   {
    "en": "cheese",
    "ru": "сыр",
    "img": [
     "/kids/img/k0196.jpg",
     "/kids/img/k0197.jpg",
     "/kids/img/k0198.jpg"
    ],
    "audio": "/kids/audio/a0020.mp3",
    "fast": "/kids/audio/a0021.mp3"
   },
   {
    "en": "clock",
    "ru": "часы",
    "img": [
     "/kids/img/k0214.jpg",
     "/kids/img/k0215.jpg",
     "/kids/img/k0216.jpg"
    ],
    "audio": "/kids/audio/a0022.mp3",
    "fast": "/kids/audio/a0023.mp3"
   },
   {
    "en": "cow",
    "ru": "корова",
    "img": [
     "/kids/img/k0242.jpg",
     "/kids/img/k0243.jpg",
     "/kids/img/k0244.jpg"
    ],
    "audio": "/kids/audio/a0024.mp3",
    "fast": "/kids/audio/a0025.mp3"
   },
   {
    "en": "cup",
    "ru": "чашка",
    "img": [
     "/kids/img/k0251.jpg",
     "/kids/img/k0252.jpg",
     "/kids/img/k0253.jpg"
    ],
    "audio": "/kids/audio/a0026.mp3",
    "fast": "/kids/audio/a0027.mp3"
   },
   {
    "en": "dog",
    "ru": "собака",
    "img": [
     "/kids/img/k0266.jpg",
     "/kids/img/k0267.jpg",
     "/kids/img/k0268.jpg"
    ],
    "audio": "/kids/audio/a0028.mp3",
    "fast": "/kids/audio/a0029.mp3"
   },
   {
    "en": "door",
    "ru": "дверь",
    "img": [
     "/kids/img/k0272.jpg",
     "/kids/img/k0273.jpg",
     "/kids/img/k0274.jpg"
    ],
    "audio": "/kids/audio/a0030.mp3",
    "fast": "/kids/audio/a0031.mp3"
   },
   {
    "en": "dress",
    "ru": "платье",
    "img": [
     "/kids/img/k0275.jpg",
     "/kids/img/k0276.jpg",
     "/kids/img/k0277.jpg"
    ],
    "audio": "/kids/audio/a0032.mp3",
    "fast": "/kids/audio/a0033.mp3"
   },
   {
    "en": "eye",
    "ru": "глаз",
    "img": [
     "/kids/img/k0332.jpg",
     "/kids/img/k0333.jpg",
     "/kids/img/k0334.jpg"
    ],
    "audio": "/kids/audio/a0034.mp3",
    "fast": "/kids/audio/a0035.mp3"
   },
   {
    "en": "face",
    "ru": "лицо",
    "img": [
     "/kids/img/k0335.jpg",
     "/kids/img/k0336.jpg",
     "/kids/img/k0337.jpg"
    ],
    "audio": "/kids/audio/a0036.mp3",
    "fast": "/kids/audio/a0037.mp3"
   },
   {
    "en": "fish",
    "ru": "рыба",
    "img": [
     "/kids/img/k0381.jpg",
     "/kids/img/k0382.jpg",
     "/kids/img/k0383.jpg"
    ],
    "audio": "/kids/audio/a0038.mp3",
    "fast": "/kids/audio/a0039.mp3"
   },
   {
    "en": "girl",
    "ru": "девочка",
    "img": [
     "/kids/img/k0453.jpg",
     "/kids/img/k0454.jpg",
     "/kids/img/k0455.jpg"
    ],
    "audio": "/kids/audio/a0040.mp3",
    "fast": "/kids/audio/a0041.mp3"
   },
   {
    "en": "hand",
    "ru": "рука",
    "img": [
     "/kids/img/k0474.jpg",
     "/kids/img/k0475.jpg",
     "/kids/img/k0476.jpg"
    ],
    "audio": "/kids/audio/a0042.mp3",
    "fast": "/kids/audio/a0043.mp3"
   },
   {
    "en": "head",
    "ru": "голова",
    "img": [
     "/kids/img/k0489.jpg",
     "/kids/img/k0490.jpg",
     "/kids/img/k0491.jpg"
    ],
    "audio": "/kids/audio/a0044.mp3",
    "fast": "/kids/audio/a0045.mp3"
   },
   {
    "en": "heart",
    "ru": "сердце",
    "img": [
     "/kids/img/k0495.jpg",
     "/kids/img/k0496.jpg",
     "/kids/img/k0497.jpg"
    ],
    "audio": "/kids/audio/a0046.mp3",
    "fast": "/kids/audio/a0047.mp3"
   },
   {
    "en": "horse",
    "ru": "лошадь",
    "img": [
     "/kids/img/k0511.jpg",
     "/kids/img/k0512.jpg",
     "/kids/img/k0513.jpg"
    ],
    "audio": "/kids/audio/a0048.mp3",
    "fast": "/kids/audio/a0049.mp3"
   },
   {
    "en": "house",
    "ru": "дом",
    "img": [
     "/kids/img/k0514.jpg",
     "/kids/img/k0515.jpg",
     "/kids/img/k0516.jpg"
    ],
    "audio": "/kids/audio/a0050.mp3",
    "fast": "/kids/audio/a0051.mp3"
   },
   {
    "en": "key",
    "ru": "ключ",
    "img": [
     "/kids/img/k0542.jpg",
     "/kids/img/k0543.jpg",
     "/kids/img/k0544.jpg"
    ],
    "audio": "/kids/audio/a0052.mp3",
    "fast": "/kids/audio/a0053.mp3"
   },
   {
    "en": "leg",
    "ru": "нога",
    "img": [
     "/kids/img/k0557.jpg",
     "/kids/img/k0558.jpg",
     "/kids/img/k0559.jpg"
    ],
    "audio": "/kids/audio/a0054.mp3",
    "fast": "/kids/audio/a0055.mp3"
   },
   {
    "en": "monkey",
    "ru": "обезьяна",
    "img": [
     "/kids/img/k0610.jpg",
     "/kids/img/k0611.jpg",
     "/kids/img/k0612.jpg"
    ],
    "audio": "/kids/audio/a0056.mp3",
    "fast": "/kids/audio/a0057.mp3"
   },
   {
    "en": "moon",
    "ru": "луна",
    "img": [
     "/kids/img/k0613.jpg",
     "/kids/img/k0614.jpg",
     "/kids/img/k0615.jpg"
    ],
    "audio": "/kids/audio/a0058.mp3",
    "fast": "/kids/audio/a0059.mp3"
   },
   {
    "en": "nut",
    "ru": "орех",
    "img": [
     "/kids/img/k0667.jpg",
     "/kids/img/k0668.jpg",
     "/kids/img/k0669.jpg"
    ],
    "audio": "/kids/audio/a0060.mp3",
    "fast": "/kids/audio/a0061.mp3"
   },
   {
    "en": "orange",
    "ru": "апельсин",
    "img": [
     "/kids/img/k0688.jpg",
     "/kids/img/k0689.jpg",
     "/kids/img/k0690.jpg"
    ],
    "audio": "/kids/audio/a0062.mp3",
    "fast": "/kids/audio/a0063.mp3"
   },
   {
    "en": "pen",
    "ru": "ручка",
    "img": [
     "/kids/img/k0712.jpg",
     "/kids/img/k0713.jpg",
     "/kids/img/k0714.jpg"
    ],
    "audio": "/kids/audio/a0064.mp3",
    "fast": "/kids/audio/a0065.mp3"
   },
   {
    "en": "picture",
    "ru": "картинка",
    "img": [
     "/kids/img/k0729.jpg",
     "/kids/img/k0730.jpg",
     "/kids/img/k0731.jpg"
    ],
    "audio": "/kids/audio/a0066.mp3",
    "fast": "/kids/audio/a0067.mp3"
   },
   {
    "en": "pig",
    "ru": "свинья",
    "img": [
     "/kids/img/k0732.jpg",
     "/kids/img/k0733.jpg",
     "/kids/img/k0734.jpg"
    ],
    "audio": "/kids/audio/a0068.mp3",
    "fast": "/kids/audio/a0069.mp3"
   },
   {
    "en": "potato",
    "ru": "картошка",
    "img": [
     "/kids/img/k0750.jpg",
     "/kids/img/k0751.jpg",
     "/kids/img/k0752.jpg"
    ],
    "audio": "/kids/audio/a0070.mp3",
    "fast": "/kids/audio/a0071.mp3"
   },
   {
    "en": "ship",
    "ru": "корабль",
    "img": [
     "/kids/img/k0846.jpg",
     "/kids/img/k0847.jpg",
     "/kids/img/k0848.jpg"
    ],
    "audio": "/kids/audio/a0072.mp3",
    "fast": "/kids/audio/a0073.mp3"
   },
   {
    "en": "sun",
    "ru": "солнце",
    "img": [
     "/kids/img/k0970.jpg",
     "/kids/img/k0971.jpg",
     "/kids/img/k0972.jpg",
     "/kids/img/k0973.jpg"
    ],
    "audio": "/kids/audio/a0074.mp3",
    "fast": "/kids/audio/a0075.mp3"
   },
   {
    "en": "table",
    "ru": "стол",
    "img": [
     "/kids/img/k0989.jpg",
     "/kids/img/k0990.jpg",
     "/kids/img/k0991.jpg"
    ],
    "audio": "/kids/audio/a0076.mp3",
    "fast": "/kids/audio/a0077.mp3"
   },
   {
    "en": "ticket",
    "ru": "билет",
    "img": [
     "/kids/img/k1064.jpg",
     "/kids/img/k1065.jpg",
     "/kids/img/k1066.jpg"
    ],
    "audio": "/kids/audio/a0078.mp3",
    "fast": "/kids/audio/a0079.mp3"
   },
   {
    "en": "town",
    "ru": "город",
    "img": [
     "/kids/img/k1082.jpg",
     "/kids/img/k1083.jpg",
     "/kids/img/k1084.jpg"
    ],
    "audio": "/kids/audio/a0080.mp3",
    "fast": "/kids/audio/a0081.mp3"
   },
   {
    "en": "train",
    "ru": "поезд",
    "img": [
     "/kids/img/k1085.jpg",
     "/kids/img/k1086.jpg",
     "/kids/img/k1087.jpg"
    ],
    "audio": "/kids/audio/a0082.mp3",
    "fast": "/kids/audio/a0083.mp3"
   },
   {
    "en": "tree",
    "ru": "дерево",
    "img": [
     "/kids/img/k1092.jpg",
     "/kids/img/k1093.jpg",
     "/kids/img/k1094.jpg"
    ],
    "audio": "/kids/audio/a0084.mp3",
    "fast": "/kids/audio/a0085.mp3"
   },
   {
    "en": "umbrella",
    "ru": "зонтик",
    "img": [
     "/kids/img/k1143.jpg",
     "/kids/img/k1144.jpg",
     "/kids/img/k1145.jpg"
    ],
    "audio": "/kids/audio/a0086.mp3",
    "fast": "/kids/audio/a0087.mp3"
   },
   {
    "en": "wall",
    "ru": "стена",
    "img": [
     "/kids/img/k1170.jpg",
     "/kids/img/k1171.jpg",
     "/kids/img/k1172.jpg"
    ],
    "audio": "/kids/audio/a0088.mp3",
    "fast": "/kids/audio/a0089.mp3"
   },
   {
    "en": "watch",
    "ru": "смотреть",
    "img": [
     "/kids/img/k1179.jpg",
     "/kids/img/k1180.jpg",
     "/kids/img/k1181.jpg"
    ],
    "audio": "/kids/audio/a0090.mp3",
    "fast": "/kids/audio/a0091.mp3"
   },
   {
    "en": "window",
    "ru": "окно",
    "img": [
     "/kids/img/k1192.jpg",
     "/kids/img/k1193.jpg",
     "/kids/img/k1194.jpg"
    ],
    "audio": "/kids/audio/a0092.mp3",
    "fast": "/kids/audio/a0093.mp3"
   }
  ]
 },
 {
  "id": "lvl2",
  "titleRu": "2 уровень",
  "shortRu": "Слова 2 уровня",
  "words": [
   {
    "en": "ant",
    "ru": "муравей",
    "img": [
     "/kids/img/k0085.jpg",
     "/kids/img/k0086.jpg",
     "/kids/img/k0087.jpg"
    ],
    "audio": "/kids/audio/a0094.mp3",
    "cat": "animals"
   },
   {
    "en": "banana",
    "ru": "банан",
    "img": [
     "/kids/img/k0097.jpg",
     "/kids/img/k0098.jpg",
     "/kids/img/k0099.jpg"
    ],
    "audio": "/kids/audio/a0095.mp3",
    "cat": "food"
   },
   {
    "en": "beans",
    "ru": "фасоль",
    "img": [
     "/kids/img/k0100.jpg",
     "/kids/img/k0101.jpg",
     "/kids/img/k0102.jpg"
    ],
    "audio": "/kids/audio/a0096.mp3",
    "cat": "food"
   },
   {
    "en": "bear",
    "ru": "медведь",
    "img": [
     "/kids/img/k0103.jpg",
     "/kids/img/k0104.jpg",
     "/kids/img/k0105.jpg"
    ],
    "audio": "/kids/audio/a0097.mp3",
    "cat": "animals"
   },
   {
    "en": "bee",
    "ru": "пчелка",
    "img": [
     "/kids/img/k0115.jpg",
     "/kids/img/k0116.jpg",
     "/kids/img/k0117.jpg"
    ],
    "audio": "/kids/audio/a0098.mp3",
    "cat": "animals"
   },
   {
    "en": "belt",
    "ru": "пояс",
    "img": [
     "/kids/img/k0121.jpg",
     "/kids/img/k0122.jpg",
     "/kids/img/k0123.jpg"
    ],
    "audio": "/kids/audio/a0099.mp3",
    "cat": "clothes"
   },
   {
    "en": "blouse",
    "ru": "блуза",
    "img": [
     "/kids/img/k0127.jpg",
     "/kids/img/k0128.jpg",
     "/kids/img/k0129.jpg"
    ],
    "audio": "/kids/audio/a0100.mp3",
    "cat": "clothes"
   },
   {
    "en": "boots",
    "ru": "сапоги",
    "img": [
     "/kids/img/k0134.jpg",
     "/kids/img/k0135.jpg",
     "/kids/img/k0136.jpg"
    ],
    "audio": "/kids/audio/a0101.mp3",
    "cat": "clothes"
   },
   {
    "en": "butter",
    "ru": "масло",
    "img": [
     "/kids/img/k0156.jpg",
     "/kids/img/k0157.jpg",
     "/kids/img/k0158.jpg"
    ],
    "audio": "/kids/audio/a0102.mp3",
    "cat": "food"
   },
   {
    "en": "cabbage",
    "ru": "капуста",
    "img": [
     "/kids/img/k0163.jpg",
     "/kids/img/k0164.jpg",
     "/kids/img/k0165.jpg"
    ],
    "audio": "/kids/audio/a0103.mp3",
    "cat": "food"
   },
   {
    "en": "camel",
    "ru": "верблюд",
    "img": [
     "/kids/img/k0172.jpg",
     "/kids/img/k0173.jpg",
     "/kids/img/k0174.jpg"
    ],
    "audio": "/kids/audio/a0104.mp3",
    "cat": "animals"
   },
   {
    "en": "cardigan",
    "ru": "кардиган",
    "img": [
     "/kids/img/k0178.jpg",
     "/kids/img/k0179.jpg",
     "/kids/img/k0180.jpg"
    ],
    "audio": "/kids/audio/a0105.mp3",
    "cat": "clothes"
   },
   {
    "en": "carrot",
    "ru": "морковь",
    "img": [
     "/kids/img/k0181.jpg",
     "/kids/img/k0182.jpg",
     "/kids/img/k0183.jpg"
    ],
    "audio": "/kids/audio/a0106.mp3",
    "cat": "food"
   },
   {
    "en": "cereal",
    "ru": "хлопья",
    "img": [
     "/kids/img/k0187.jpg",
     "/kids/img/k0188.jpg",
     "/kids/img/k0189.jpg"
    ],
    "audio": "/kids/audio/a0107.mp3",
    "cat": "food"
   },
   {
    "en": "cherry",
    "ru": "вишня",
    "img": [
     "/kids/img/k0199.jpg",
     "/kids/img/k0200.jpg",
     "/kids/img/k0201.jpg"
    ],
    "audio": "/kids/audio/a0108.mp3",
    "cat": "food"
   },
   {
    "en": "chicken",
    "ru": "курица",
    "img": [
     "/kids/img/k0202.jpg",
     "/kids/img/k0203.jpg",
     "/kids/img/k0204.jpg"
    ],
    "audio": "/kids/audio/a0109.mp3",
    "cat": "animals"
   },
   {
    "en": "chocolate",
    "ru": "шоколад",
    "img": [
     "/kids/img/k0205.jpg",
     "/kids/img/k0206.jpg",
     "/kids/img/k0207.jpg"
    ],
    "audio": "/kids/audio/a0110.mp3",
    "cat": "food"
   },
   {
    "en": "coat",
    "ru": "пальто",
    "img": [
     "/kids/img/k0220.jpg",
     "/kids/img/k0221.jpg",
     "/kids/img/k0222.jpg"
    ],
    "audio": "/kids/audio/a0111.mp3",
    "cat": "clothes"
   },
   {
    "en": "coconut",
    "ru": "кокос",
    "img": [
     "/kids/img/k0223.jpg",
     "/kids/img/k0224.jpg",
     "/kids/img/k0225.jpg"
    ],
    "audio": "/kids/audio/a0112.mp3",
    "cat": "food"
   },
   {
    "en": "crocodile",
    "ru": "крокодил",
    "img": [
     "/kids/img/k0245.jpg",
     "/kids/img/k0246.jpg",
     "/kids/img/k0247.jpg"
    ],
    "audio": "/kids/audio/a0113.mp3",
    "cat": "animals"
   },
   {
    "en": "cucumber",
    "ru": "огурец",
    "img": [
     "/kids/img/k0248.jpg",
     "/kids/img/k0249.jpg",
     "/kids/img/k0250.jpg"
    ],
    "audio": "/kids/audio/a0114.mp3",
    "cat": "food"
   },
   {
    "en": "deer",
    "ru": "олень",
    "img": [
     "/kids/img/k0260.jpg",
     "/kids/img/k0261.jpg",
     "/kids/img/k0262.jpg"
    ],
    "audio": "/kids/audio/a0115.mp3",
    "cat": "animals"
   },
   {
    "en": "dolphin",
    "ru": "Дельфин",
    "img": [
     "/kids/img/k0269.jpg",
     "/kids/img/k0270.jpg",
     "/kids/img/k0271.jpg"
    ],
    "audio": "/kids/audio/a0116.mp3",
    "cat": "animals"
   },
   {
    "en": "duck",
    "ru": "утка",
    "img": [
     "/kids/img/k0278.jpg",
     "/kids/img/k0279.jpg",
     "/kids/img/k0280.jpg"
    ],
    "audio": "/kids/audio/a0117.mp3",
    "cat": "animals"
   },
   {
    "en": "eagle",
    "ru": "орел",
    "img": [
     "/kids/img/k0281.jpg",
     "/kids/img/k0282.jpg",
     "/kids/img/k0283.jpg"
    ],
    "audio": "/kids/audio/a0118.mp3",
    "cat": "animals"
   },
   {
    "en": "egg",
    "ru": "яйцо",
    "img": [
     "/kids/img/k0287.jpg",
     "/kids/img/k0288.jpg",
     "/kids/img/k0289.jpg"
    ],
    "audio": "/kids/audio/a0119.mp3",
    "cat": "food"
   },
   {
    "en": "flour",
    "ru": "мука",
    "img": [
     "/kids/img/k0387.jpg",
     "/kids/img/k0388.jpg",
     "/kids/img/k0389.jpg"
    ],
    "audio": "/kids/audio/a0120.mp3",
    "cat": "food"
   },
   {
    "en": "fly",
    "ru": "летать",
    "img": [
     "/kids/img/k0393.jpg",
     "/kids/img/k0394.jpg",
     "/kids/img/k0395.jpg"
    ],
    "audio": "/kids/audio/a0121.mp3",
    "cat": "animals"
   },
   {
    "en": "fox",
    "ru": "лиса",
    "img": [
     "/kids/img/k0435.jpg",
     "/kids/img/k0436.jpg",
     "/kids/img/k0437.jpg"
    ],
    "audio": "/kids/audio/a0122.mp3",
    "cat": "animals"
   },
   {
    "en": "frog",
    "ru": "лягушка",
    "img": [
     "/kids/img/k0441.jpg",
     "/kids/img/k0442.jpg",
     "/kids/img/k0443.jpg"
    ],
    "audio": "/kids/audio/a0123.mp3",
    "cat": "animals"
   },
   {
    "en": "giraffe",
    "ru": "жираф",
    "img": [
     "/kids/img/k0450.jpg",
     "/kids/img/k0451.jpg",
     "/kids/img/k0452.jpg"
    ],
    "audio": "/kids/audio/a0124.mp3",
    "cat": "animals"
   },
   {
    "en": "gloves",
    "ru": "перчатки",
    "img": [
     "/kids/img/k0456.jpg",
     "/kids/img/k0457.jpg",
     "/kids/img/k0458.jpg"
    ],
    "audio": "/kids/audio/a0125.mp3",
    "cat": "clothes"
   },
   {
    "en": "goat",
    "ru": "коза",
    "img": [
     "/kids/img/k0459.jpg",
     "/kids/img/k0460.jpg",
     "/kids/img/k0461.jpg"
    ],
    "audio": "/kids/audio/a0126.mp3",
    "cat": "animals"
   },
   {
    "en": "grape",
    "ru": "виноград",
    "img": [
     "/kids/img/k0465.jpg",
     "/kids/img/k0466.jpg",
     "/kids/img/k0467.jpg"
    ],
    "audio": "/kids/audio/a0127.mp3",
    "cat": "food"
   },
   {
    "en": "hamster",
    "ru": "хомячок",
    "img": [
     "/kids/img/k0471.jpg",
     "/kids/img/k0472.jpg",
     "/kids/img/k0473.jpg"
    ],
    "audio": "/kids/audio/a0128.mp3",
    "cat": "animals"
   },
   {
    "en": "hat",
    "ru": "шляпа",
    "img": [
     "/kids/img/k0483.jpg",
     "/kids/img/k0484.jpg",
     "/kids/img/k0485.jpg"
    ],
    "audio": "/kids/audio/a0129.mp3",
    "cat": "clothes"
   },
   {
    "en": "hippo",
    "ru": "гиппопотам",
    "img": [
     "/kids/img/k0502.jpg",
     "/kids/img/k0503.jpg",
     "/kids/img/k0504.jpg"
    ],
    "audio": "/kids/audio/a0130.mp3",
    "cat": "animals"
   },
   {
    "en": "honey",
    "ru": "мед",
    "img": [
     "/kids/img/k0508.jpg",
     "/kids/img/k0509.jpg",
     "/kids/img/k0510.jpg"
    ],
    "audio": "/kids/audio/a0131.mp3",
    "cat": "food"
   },
   {
    "en": "ice cream",
    "ru": "мороженое",
    "img": [
     "/kids/img/k0517.jpg",
     "/kids/img/k0518.jpg",
     "/kids/img/k0519.jpg"
    ],
    "audio": "/kids/audio/a0132.mp3",
    "cat": "food"
   },
   {
    "en": "jacket",
    "ru": "куртка",
    "img": [
     "/kids/img/k0524.jpg",
     "/kids/img/k0525.jpg",
     "/kids/img/k0526.jpg"
    ],
    "audio": "/kids/audio/a0133.mp3",
    "cat": "clothes"
   },
   {
    "en": "jam",
    "ru": "джем",
    "img": [
     "/kids/img/k0527.jpg",
     "/kids/img/k0528.jpg",
     "/kids/img/k0529.jpg"
    ],
    "audio": "/kids/audio/a0134.mp3",
    "cat": "food"
   },
   {
    "en": "jeans",
    "ru": "джинсы",
    "img": [
     "/kids/img/k0530.jpg",
     "/kids/img/k0531.jpg",
     "/kids/img/k0532.jpg"
    ],
    "audio": "/kids/audio/a0135.mp3",
    "cat": "clothes"
   },
   {
    "en": "jumper",
    "ru": "джемпер",
    "img": [
     "/kids/img/k0536.jpg",
     "/kids/img/k0537.jpg",
     "/kids/img/k0538.jpg"
    ],
    "audio": "/kids/audio/a0136.mp3",
    "cat": "clothes"
   },
   {
    "en": "kangaroo",
    "ru": "кенгуру",
    "img": [
     "/kids/img/k0539.jpg",
     "/kids/img/k0540.jpg",
     "/kids/img/k0541.jpg"
    ],
    "audio": "/kids/audio/a0137.mp3",
    "cat": "animals"
   },
   {
    "en": "kitten",
    "ru": "котенок",
    "img": [
     "/kids/img/k0548.jpg",
     "/kids/img/k0549.jpg",
     "/kids/img/k0550.jpg"
    ],
    "audio": "/kids/audio/a0138.mp3",
    "cat": "animals"
   },
   {
    "en": "lemon",
    "ru": "лимон",
    "img": [
     "/kids/img/k0560.jpg",
     "/kids/img/k0561.jpg",
     "/kids/img/k0562.jpg"
    ],
    "audio": "/kids/audio/a0139.mp3",
    "cat": "food"
   },
   {
    "en": "lion",
    "ru": "Лев",
    "img": [
     "/kids/img/k0563.jpg",
     "/kids/img/k0564.jpg",
     "/kids/img/k0565.jpg"
    ],
    "audio": "/kids/audio/a0140.mp3",
    "cat": "animals"
   },
   {
    "en": "lobster",
    "ru": "лобстер",
    "img": [
     "/kids/img/k0566.jpg",
     "/kids/img/k0567.jpg",
     "/kids/img/k0568.jpg"
    ],
    "audio": "/kids/audio/a0141.mp3",
    "cat": "animals"
   },
   {
    "en": "meat",
    "ru": "мясо",
    "img": [
     "/kids/img/k0575.jpg",
     "/kids/img/k0576.jpg",
     "/kids/img/k0577.jpg"
    ],
    "audio": "/kids/audio/a0142.mp3",
    "cat": "food"
   },
   {
    "en": "milk",
    "ru": "молоко",
    "img": [
     "/kids/img/k0578.jpg",
     "/kids/img/k0579.jpg",
     "/kids/img/k0580.jpg"
    ],
    "audio": "/kids/audio/a0143.mp3",
    "cat": "food"
   },
   {
    "en": "mittens",
    "ru": "варежки",
    "img": [
     "/kids/img/k0581.jpg",
     "/kids/img/k0582.jpg",
     "/kids/img/k0583.jpg"
    ],
    "audio": "/kids/audio/a0144.mp3",
    "cat": "clothes"
   },
   {
    "en": "nappies",
    "ru": "подгузники",
    "img": [
     "/kids/img/k0616.jpg",
     "/kids/img/k0617.jpg",
     "/kids/img/k0618.jpg"
    ],
    "audio": "/kids/audio/a0145.mp3",
    "cat": "clothes"
   },
   {
    "en": "octopus",
    "ru": "осьминог",
    "img": [
     "/kids/img/k0670.jpg",
     "/kids/img/k0671.jpg",
     "/kids/img/k0672.jpg"
    ],
    "audio": "/kids/audio/a0146.mp3",
    "cat": "animals"
   },
   {
    "en": "olive",
    "ru": "оливка",
    "img": [
     "/kids/img/k0673.jpg",
     "/kids/img/k0674.jpg",
     "/kids/img/k0675.jpg"
    ],
    "audio": "/kids/audio/a0147.mp3",
    "cat": "food"
   },
   {
    "en": "onion",
    "ru": "лук",
    "img": [
     "/kids/img/k0682.jpg",
     "/kids/img/k0683.jpg",
     "/kids/img/k0684.jpg"
    ],
    "audio": "/kids/audio/a0148.mp3",
    "cat": "food"
   },
   {
    "en": "owl",
    "ru": "сова",
    "img": [
     "/kids/img/k0691.jpg",
     "/kids/img/k0692.jpg",
     "/kids/img/k0693.jpg"
    ],
    "audio": "/kids/audio/a0149.mp3",
    "cat": "animals"
   },
   {
    "en": "pajamas",
    "ru": "пижамы",
    "img": [
     "/kids/img/k0694.jpg",
     "/kids/img/k0695.jpg",
     "/kids/img/k0696.jpg"
    ],
    "audio": "/kids/audio/a0150.mp3",
    "cat": "clothes"
   },
   {
    "en": "pantyhose",
    "ru": "колготки",
    "img": [
     "/kids/img/k0697.jpg",
     "/kids/img/k0698.jpg",
     "/kids/img/k0699.jpg"
    ],
    "audio": "/kids/audio/a0151.mp3",
    "cat": "clothes"
   },
   {
    "en": "pasta",
    "ru": "паста",
    "img": [
     "/kids/img/k0703.jpg",
     "/kids/img/k0704.jpg",
     "/kids/img/k0705.jpg"
    ],
    "audio": "/kids/audio/a0152.mp3",
    "cat": "food"
   },
   {
    "en": "peach",
    "ru": "персик",
    "img": [
     "/kids/img/k0709.jpg",
     "/kids/img/k0710.jpg",
     "/kids/img/k0711.jpg"
    ],
    "audio": "/kids/audio/a0153.mp3",
    "cat": "food"
   },
   {
    "en": "pepper",
    "ru": "перец",
    "img": [
     "/kids/img/k0715.jpg",
     "/kids/img/k0716.jpg",
     "/kids/img/k0717.jpg"
    ],
    "audio": "/kids/audio/a0154.mp3",
    "cat": "food"
   },
   {
    "en": "pineapple",
    "ru": "ананас",
    "img": [
     "/kids/img/k0735.jpg",
     "/kids/img/k0736.jpg",
     "/kids/img/k0737.jpg"
    ],
    "audio": "/kids/audio/a0155.mp3",
    "cat": "food"
   },
   {
    "en": "pizza",
    "ru": "пицца",
    "img": [
     "/kids/img/k0738.jpg",
     "/kids/img/k0739.jpg",
     "/kids/img/k0740.jpg"
    ],
    "audio": "/kids/audio/a0156.mp3",
    "cat": "food"
   },
   {
    "en": "plum",
    "ru": "слива",
    "img": [
     "/kids/img/k0744.jpg",
     "/kids/img/k0745.jpg",
     "/kids/img/k0746.jpg"
    ],
    "audio": "/kids/audio/a0157.mp3",
    "cat": "food"
   },
   {
    "en": "puppy",
    "ru": "щенок",
    "img": [
     "/kids/img/k0753.jpg",
     "/kids/img/k0754.jpg",
     "/kids/img/k0755.jpg"
    ],
    "audio": "/kids/audio/a0158.mp3",
    "cat": "animals"
   },
   {
    "en": "rabbit",
    "ru": "кролик",
    "img": [
     "/kids/img/k0762.jpg",
     "/kids/img/k0763.jpg",
     "/kids/img/k0764.jpg"
    ],
    "audio": "/kids/audio/a0159.mp3",
    "cat": "animals"
   },
   {
    "en": "rat",
    "ru": "крыса",
    "img": [
     "/kids/img/k0765.jpg",
     "/kids/img/k0766.jpg",
     "/kids/img/k0767.jpg"
    ],
    "audio": "/kids/audio/a0160.mp3",
    "cat": "animals"
   },
   {
    "en": "rice",
    "ru": "рис",
    "img": [
     "/kids/img/k0771.jpg",
     "/kids/img/k0772.jpg",
     "/kids/img/k0773.jpg"
    ],
    "audio": "/kids/audio/a0161.mp3",
    "cat": "food"
   },
   {
    "en": "salt",
    "ru": "соль",
    "img": [
     "/kids/img/k0780.jpg",
     "/kids/img/k0781.jpg",
     "/kids/img/k0782.jpg"
    ],
    "audio": "/kids/audio/a0162.mp3",
    "cat": "food"
   },
   {
    "en": "sausage",
    "ru": "колбаса",
    "img": [
     "/kids/img/k0786.jpg",
     "/kids/img/k0787.jpg",
     "/kids/img/k0788.jpg"
    ],
    "audio": "/kids/audio/a0163.mp3",
    "cat": "food"
   },
   {
    "en": "scarf",
    "ru": "шарф",
    "img": [
     "/kids/img/k0789.jpg",
     "/kids/img/k0790.jpg",
     "/kids/img/k0791.jpg"
    ],
    "audio": "/kids/audio/a0164.mp3",
    "cat": "clothes"
   },
   {
    "en": "shark",
    "ru": "акула",
    "img": [
     "/kids/img/k0837.jpg",
     "/kids/img/k0838.jpg",
     "/kids/img/k0839.jpg"
    ],
    "audio": "/kids/audio/a0165.mp3",
    "cat": "animals"
   },
   {
    "en": "sheep",
    "ru": "овца",
    "img": [
     "/kids/img/k0843.jpg",
     "/kids/img/k0844.jpg",
     "/kids/img/k0845.jpg"
    ],
    "audio": "/kids/audio/a0166.mp3",
    "cat": "animals"
   },
   {
    "en": "shirt",
    "ru": "рубашка",
    "img": [
     "/kids/img/k0849.jpg",
     "/kids/img/k0850.jpg",
     "/kids/img/k0851.jpg"
    ],
    "audio": "/kids/audio/a0167.mp3",
    "cat": "clothes"
   },
   {
    "en": "shoes",
    "ru": "обувь",
    "img": [
     "/kids/img/k0852.jpg",
     "/kids/img/k0853.jpg",
     "/kids/img/k0854.jpg"
    ],
    "audio": "/kids/audio/a0168.mp3",
    "cat": "clothes"
   },
   {
    "en": "shorts",
    "ru": "шорты",
    "img": [
     "/kids/img/k0855.jpg",
     "/kids/img/k0856.jpg",
     "/kids/img/k0857.jpg"
    ],
    "audio": "/kids/audio/a0169.mp3",
    "cat": "clothes"
   },
   {
    "en": "skirt",
    "ru": "юбка",
    "img": [
     "/kids/img/k0897.jpg",
     "/kids/img/k0898.jpg",
     "/kids/img/k0899.jpg"
    ],
    "audio": "/kids/audio/a0170.mp3",
    "cat": "clothes"
   },
   {
    "en": "slippers",
    "ru": "тапки",
    "img": [
     "/kids/img/k0900.jpg",
     "/kids/img/k0901.jpg",
     "/kids/img/k0902.jpg"
    ],
    "audio": "/kids/audio/a0171.mp3",
    "cat": "clothes"
   },
   {
    "en": "socks",
    "ru": "носки",
    "img": [
     "/kids/img/k0911.jpg",
     "/kids/img/k0912.jpg",
     "/kids/img/k0913.jpg"
    ],
    "audio": "/kids/audio/a0172.mp3",
    "cat": "clothes"
   },
   {
    "en": "soup",
    "ru": "суп",
    "img": [
     "/kids/img/k0914.jpg",
     "/kids/img/k0915.jpg",
     "/kids/img/k0916.jpg"
    ],
    "audio": "/kids/audio/a0173.mp3",
    "cat": "food"
   },
   {
    "en": "spider",
    "ru": "паук",
    "img": [
     "/kids/img/k0920.jpg",
     "/kids/img/k0921.jpg",
     "/kids/img/k0922.jpg"
    ],
    "audio": "/kids/audio/a0174.mp3",
    "cat": "animals"
   },
   {
    "en": "stockings",
    "ru": "чулки",
    "img": [
     "/kids/img/k0949.jpg",
     "/kids/img/k0950.jpg",
     "/kids/img/k0951.jpg"
    ],
    "audio": "/kids/audio/a0175.mp3",
    "cat": "clothes"
   },
   {
    "en": "sugar",
    "ru": "сахар",
    "img": [
     "/kids/img/k0964.jpg",
     "/kids/img/k0965.jpg",
     "/kids/img/k0966.jpg"
    ],
    "audio": "/kids/audio/a0176.mp3",
    "cat": "food"
   },
   {
    "en": "suit",
    "ru": "костюм",
    "img": [
     "/kids/img/k0967.jpg",
     "/kids/img/k0968.jpg",
     "/kids/img/k0969.jpg"
    ],
    "audio": "/kids/audio/a0177.mp3",
    "cat": "clothes"
   },
   {
    "en": "sweater",
    "ru": "свитер",
    "img": [
     "/kids/img/k0974.jpg",
     "/kids/img/k0975.jpg",
     "/kids/img/k0976.jpg"
    ],
    "audio": "/kids/audio/a0178.mp3",
    "cat": "clothes"
   },
   {
    "en": "sweatshirt",
    "ru": "толстовка",
    "img": [
     "/kids/img/k0977.jpg",
     "/kids/img/k0978.jpg",
     "/kids/img/k0979.jpg"
    ],
    "audio": "/kids/audio/a0179.mp3",
    "cat": "clothes"
   },
   {
    "en": "swimsuit",
    "ru": "купальник",
    "img": [
     "/kids/img/k0983.jpg",
     "/kids/img/k0984.jpg",
     "/kids/img/k0985.jpg"
    ],
    "audio": "/kids/audio/a0180.mp3",
    "cat": "clothes"
   },
   {
    "en": "t-shirt",
    "ru": "футболка",
    "img": [
     "/kids/img/k0986.jpg",
     "/kids/img/k0987.jpg",
     "/kids/img/k0988.jpg"
    ],
    "audio": "/kids/audio/a0181.mp3",
    "cat": "clothes"
   },
   {
    "en": "tanktop",
    "ru": "майка",
    "img": [
     "/kids/img/k0998.jpg",
     "/kids/img/k0999.jpg",
     "/kids/img/k1000.jpg"
    ],
    "audio": "/kids/audio/a0182.mp3",
    "cat": "clothes"
   },
   {
    "en": "tie",
    "ru": "галстук",
    "img": [
     "/kids/img/k1067.jpg",
     "/kids/img/k1068.jpg",
     "/kids/img/k1069.jpg"
    ],
    "audio": "/kids/audio/a0183.mp3",
    "cat": "clothes"
   },
   {
    "en": "tiger",
    "ru": "тигр",
    "img": [
     "/kids/img/k1070.jpg",
     "/kids/img/k1071.jpg",
     "/kids/img/k1072.jpg"
    ],
    "audio": "/kids/audio/a0184.mp3",
    "cat": "animals"
   },
   {
    "en": "tomato",
    "ru": "помидор",
    "img": [
     "/kids/img/k1079.jpg",
     "/kids/img/k1080.jpg",
     "/kids/img/k1081.jpg"
    ],
    "audio": "/kids/audio/a0185.mp3",
    "cat": "food"
   },
   {
    "en": "trousers",
    "ru": "брюки",
    "img": [
     "/kids/img/k1095.jpg",
     "/kids/img/k1096.jpg",
     "/kids/img/k1097.jpg"
    ],
    "audio": "/kids/audio/a0186.mp3",
    "cat": "clothes"
   },
   {
    "en": "turtle",
    "ru": "черепаха",
    "img": [
     "/kids/img/k1104.jpg",
     "/kids/img/k1105.jpg",
     "/kids/img/k1106.jpg"
    ],
    "audio": "/kids/audio/a0187.mp3",
    "cat": "animals"
   },
   {
    "en": "underpants",
    "ru": "трусы",
    "img": [
     "/kids/img/k1146.jpg",
     "/kids/img/k1147.jpg",
     "/kids/img/k1148.jpg"
    ],
    "audio": "/kids/audio/a0188.mp3",
    "cat": "clothes"
   },
   {
    "en": "vest",
    "ru": "жилет",
    "img": [
     "/kids/img/k1161.jpg",
     "/kids/img/k1162.jpg",
     "/kids/img/k1163.jpg"
    ],
    "audio": "/kids/audio/a0189.mp3",
    "cat": "clothes"
   },
   {
    "en": "wolf",
    "ru": "волк",
    "img": [
     "/kids/img/k1198.jpg",
     "/kids/img/k1199.jpg",
     "/kids/img/k1200.jpg"
    ],
    "audio": "/kids/audio/a0190.mp3",
    "cat": "animals"
   },
   {
    "en": "zebra",
    "ru": "зебра",
    "img": [
     "/kids/img/k1210.jpg",
     "/kids/img/k1211.jpg",
     "/kids/img/k1212.jpg"
    ],
    "audio": "/kids/audio/a0191.mp3",
    "cat": "animals"
   }
  ]
 },
 {
  "id": "nums",
  "titleRu": "3 уровень",
  "shortRu": "Числа",
  "words": [
   {
    "en": "one",
    "ru": "один",
    "img": [
     "/kids/img/k0679.jpg",
     "/kids/img/k0680.jpg",
     "/kids/img/k0681.jpg"
    ],
    "audio": "/kids/audio/a0192.mp3"
   },
   {
    "en": "two",
    "ru": "два",
    "img": [
     "/kids/img/k1140.jpg",
     "/kids/img/k1141.jpg",
     "/kids/img/k1142.jpg"
    ],
    "audio": "/kids/audio/a0193.mp3"
   },
   {
    "en": "three",
    "ru": "три",
    "img": [
     "/kids/img/k1061.jpg",
     "/kids/img/k1062.jpg",
     "/kids/img/k1063.jpg"
    ],
    "audio": "/kids/audio/a0194.mp3"
   },
   {
    "en": "four",
    "ru": "четыре",
    "img": [
     "/kids/img/k0429.jpg",
     "/kids/img/k0430.jpg",
     "/kids/img/k0431.jpg"
    ],
    "audio": "/kids/audio/a0195.mp3"
   },
   {
    "en": "five",
    "ru": "пять",
    "img": [
     "/kids/img/k0384.jpg",
     "/kids/img/k0385.jpg",
     "/kids/img/k0386.jpg"
    ],
    "audio": "/kids/audio/a0196.mp3"
   },
   {
    "en": "six",
    "ru": "шесть",
    "img": [
     "/kids/img/k0861.jpg",
     "/kids/img/k0862.jpg",
     "/kids/img/k0863.jpg"
    ],
    "audio": "/kids/audio/a0197.mp3"
   },
   {
    "en": "seven",
    "ru": "Семь",
    "img": [
     "/kids/img/k0801.jpg",
     "/kids/img/k0802.jpg",
     "/kids/img/k0803.jpg"
    ],
    "audio": "/kids/audio/a0198.mp3"
   },
   {
    "en": "eight",
    "ru": "восемь",
    "img": [
     "/kids/img/k0290.jpg",
     "/kids/img/k0291.jpg",
     "/kids/img/k0292.jpg"
    ],
    "audio": "/kids/audio/a0199.mp3"
   },
   {
    "en": "nine",
    "ru": "девять",
    "img": [
     "/kids/img/k0628.jpg",
     "/kids/img/k0629.jpg",
     "/kids/img/k0630.jpg"
    ],
    "audio": "/kids/audio/a0200.mp3"
   },
   {
    "en": "ten",
    "ru": "это",
    "img": [
     "/kids/img/k1004.jpg",
     "/kids/img/k1005.jpg",
     "/kids/img/k1006.jpg"
    ],
    "audio": "/kids/audio/a0201.mp3"
   },
   {
    "en": "eleven",
    "ru": "одиннадцать",
    "img": [
     "/kids/img/k0326.jpg",
     "/kids/img/k0327.jpg",
     "/kids/img/k0328.jpg"
    ],
    "audio": "/kids/audio/a0202.mp3"
   },
   {
    "en": "twelve",
    "ru": "двенадцать",
    "img": [
     "/kids/img/k1107.jpg",
     "/kids/img/k1108.jpg",
     "/kids/img/k1109.jpg"
    ],
    "audio": "/kids/audio/a0203.mp3"
   },
   {
    "en": "thirteen",
    "ru": "тринадцать",
    "img": [
     "/kids/img/k1028.jpg",
     "/kids/img/k1029.jpg",
     "/kids/img/k1030.jpg"
    ],
    "audio": "/kids/audio/a0204.mp3"
   },
   {
    "en": "fourteen",
    "ru": "четырнадцать",
    "img": [
     "/kids/img/k0432.jpg",
     "/kids/img/k0433.jpg",
     "/kids/img/k0434.jpg"
    ],
    "audio": "/kids/audio/a0205.mp3"
   },
   {
    "en": "fifteen",
    "ru": "пятнадцать",
    "img": [
     "/kids/img/k0345.jpg",
     "/kids/img/k0346.jpg",
     "/kids/img/k0347.jpg"
    ],
    "audio": "/kids/audio/a0206.mp3"
   },
   {
    "en": "sixteen",
    "ru": "шестнадцать",
    "img": [
     "/kids/img/k0864.jpg",
     "/kids/img/k0865.jpg",
     "/kids/img/k0866.jpg"
    ],
    "audio": "/kids/audio/a0207.mp3"
   },
   {
    "en": "seventeen",
    "ru": "семнадцать",
    "img": [
     "/kids/img/k0804.jpg",
     "/kids/img/k0805.jpg",
     "/kids/img/k0806.jpg"
    ],
    "audio": "/kids/audio/a0208.mp3"
   },
   {
    "en": "eighteen",
    "ru": "восемнадцать",
    "img": [
     "/kids/img/k0293.jpg",
     "/kids/img/k0294.jpg",
     "/kids/img/k0295.jpg"
    ],
    "audio": "/kids/audio/a0209.mp3"
   },
   {
    "en": "nineteen",
    "ru": "девятнадцать",
    "img": [
     "/kids/img/k0631.jpg",
     "/kids/img/k0632.jpg",
     "/kids/img/k0633.jpg"
    ],
    "audio": "/kids/audio/a0210.mp3"
   },
   {
    "en": "twenty",
    "ru": "двадцать",
    "img": [
     "/kids/img/k1137.jpg",
     "/kids/img/k1138.jpg",
     "/kids/img/k1139.jpg"
    ],
    "audio": "/kids/audio/a0211.mp3"
   },
   {
    "en": "twenty-one",
    "ru": "двадцать один",
    "img": [
     "/kids/img/k1122.jpg",
     "/kids/img/k1123.jpg",
     "/kids/img/k1124.jpg"
    ],
    "audio": "/kids/audio/a0212.mp3"
   },
   {
    "en": "twenty-two",
    "ru": "двадцать два",
    "img": [
     "/kids/img/k1134.jpg",
     "/kids/img/k1135.jpg",
     "/kids/img/k1136.jpg"
    ],
    "audio": "/kids/audio/a0213.mp3"
   },
   {
    "en": "twenty-three",
    "ru": "двадцать три",
    "img": [
     "/kids/img/k1131.jpg",
     "/kids/img/k1132.jpg",
     "/kids/img/k1133.jpg"
    ],
    "audio": "/kids/audio/a0214.mp3"
   },
   {
    "en": "twenty-four",
    "ru": "двадцать четыре",
    "img": [
     "/kids/img/k1116.jpg",
     "/kids/img/k1117.jpg",
     "/kids/img/k1118.jpg"
    ],
    "audio": "/kids/audio/a0215.mp3"
   },
   {
    "en": "twenty-five",
    "ru": "двадцать пять",
    "img": [
     "/kids/img/k1113.jpg",
     "/kids/img/k1114.jpg",
     "/kids/img/k1115.jpg"
    ],
    "audio": "/kids/audio/a0216.mp3"
   },
   {
    "en": "twenty-six",
    "ru": "двадцать шесть",
    "img": [
     "/kids/img/k1128.jpg",
     "/kids/img/k1129.jpg",
     "/kids/img/k1130.jpg"
    ],
    "audio": "/kids/audio/a0217.mp3"
   },
   {
    "en": "twenty-seven",
    "ru": "двадцать семь",
    "img": [
     "/kids/img/k1125.jpg",
     "/kids/img/k1126.jpg",
     "/kids/img/k1127.jpg"
    ],
    "audio": "/kids/audio/a0218.mp3"
   },
   {
    "en": "twenty-eight",
    "ru": "двадцать восемь",
    "img": [
     "/kids/img/k1110.jpg",
     "/kids/img/k1111.jpg",
     "/kids/img/k1112.jpg"
    ],
    "audio": "/kids/audio/a0219.mp3"
   },
   {
    "en": "twenty-nine",
    "ru": "двадцать девять",
    "img": [
     "/kids/img/k1119.jpg",
     "/kids/img/k1120.jpg",
     "/kids/img/k1121.jpg"
    ],
    "audio": "/kids/audio/a0220.mp3"
   },
   {
    "en": "thirty",
    "ru": "тридцать",
    "img": [
     "/kids/img/k1058.jpg",
     "/kids/img/k1059.jpg",
     "/kids/img/k1060.jpg"
    ],
    "audio": "/kids/audio/a0221.mp3"
   },
   {
    "en": "thirty-one",
    "ru": "тридцать один",
    "img": [
     "/kids/img/k1043.jpg",
     "/kids/img/k1044.jpg",
     "/kids/img/k1045.jpg"
    ],
    "audio": "/kids/audio/a0222.mp3"
   },
   {
    "en": "thirty-two",
    "ru": "тридцать два",
    "img": [
     "/kids/img/k1055.jpg",
     "/kids/img/k1056.jpg",
     "/kids/img/k1057.jpg"
    ],
    "audio": "/kids/audio/a0223.mp3"
   },
   {
    "en": "thirty-three",
    "ru": "тридцать три",
    "img": [
     "/kids/img/k1052.jpg",
     "/kids/img/k1053.jpg",
     "/kids/img/k1054.jpg"
    ],
    "audio": "/kids/audio/a0224.mp3"
   },
   {
    "en": "thirty-four",
    "ru": "тридцать четыре",
    "img": [
     "/kids/img/k1037.jpg",
     "/kids/img/k1038.jpg",
     "/kids/img/k1039.jpg"
    ],
    "audio": "/kids/audio/a0225.mp3"
   },
   {
    "en": "thirty-five",
    "ru": "тридцать пять",
    "img": [
     "/kids/img/k1034.jpg",
     "/kids/img/k1035.jpg",
     "/kids/img/k1036.jpg"
    ],
    "audio": "/kids/audio/a0226.mp3"
   },
   {
    "en": "thirty-six",
    "ru": "тридцать шесть",
    "img": [
     "/kids/img/k1049.jpg",
     "/kids/img/k1050.jpg",
     "/kids/img/k1051.jpg"
    ],
    "audio": "/kids/audio/a0227.mp3"
   },
   {
    "en": "thirty-seven",
    "ru": "тридцать семь",
    "img": [
     "/kids/img/k1046.jpg",
     "/kids/img/k1047.jpg",
     "/kids/img/k1048.jpg"
    ],
    "audio": "/kids/audio/a0228.mp3"
   },
   {
    "en": "thirty-eight",
    "ru": "тридцать восемь",
    "img": [
     "/kids/img/k1031.jpg",
     "/kids/img/k1032.jpg",
     "/kids/img/k1033.jpg"
    ],
    "audio": "/kids/audio/a0229.mp3"
   },
   {
    "en": "thirty-nine",
    "ru": "тридцать девять",
    "img": [
     "/kids/img/k1040.jpg",
     "/kids/img/k1041.jpg",
     "/kids/img/k1042.jpg"
    ],
    "audio": "/kids/audio/a0230.mp3"
   },
   {
    "en": "forty",
    "ru": "сорок",
    "img": [
     "/kids/img/k0426.jpg",
     "/kids/img/k0427.jpg",
     "/kids/img/k0428.jpg"
    ],
    "audio": "/kids/audio/a0231.mp3"
   },
   {
    "en": "forty-one",
    "ru": "сорок один",
    "img": [
     "/kids/img/k0411.jpg",
     "/kids/img/k0412.jpg",
     "/kids/img/k0413.jpg"
    ],
    "audio": "/kids/audio/a0232.mp3"
   },
   {
    "en": "forty-two",
    "ru": "сорок два",
    "img": [
     "/kids/img/k0423.jpg",
     "/kids/img/k0424.jpg",
     "/kids/img/k0425.jpg"
    ],
    "audio": "/kids/audio/a0233.mp3"
   },
   {
    "en": "forty-three",
    "ru": "сорок три",
    "img": [
     "/kids/img/k0420.jpg",
     "/kids/img/k0421.jpg",
     "/kids/img/k0422.jpg"
    ],
    "audio": "/kids/audio/a0234.mp3"
   },
   {
    "en": "forty-four",
    "ru": "сорок четыре",
    "img": [
     "/kids/img/k0405.jpg",
     "/kids/img/k0406.jpg",
     "/kids/img/k0407.jpg"
    ],
    "audio": "/kids/audio/a0235.mp3"
   },
   {
    "en": "forty-five",
    "ru": "сорок пять",
    "img": [
     "/kids/img/k0402.jpg",
     "/kids/img/k0403.jpg",
     "/kids/img/k0404.jpg"
    ],
    "audio": "/kids/audio/a0236.mp3"
   },
   {
    "en": "forty-six",
    "ru": "сорок шесть",
    "img": [
     "/kids/img/k0417.jpg",
     "/kids/img/k0418.jpg",
     "/kids/img/k0419.jpg"
    ],
    "audio": "/kids/audio/a0237.mp3"
   },
   {
    "en": "forty-seven",
    "ru": "сорок семь",
    "img": [
     "/kids/img/k0414.jpg",
     "/kids/img/k0415.jpg",
     "/kids/img/k0416.jpg"
    ],
    "audio": "/kids/audio/a0238.mp3"
   },
   {
    "en": "forty-eight",
    "ru": "сорок восемь",
    "img": [
     "/kids/img/k0399.jpg",
     "/kids/img/k0400.jpg",
     "/kids/img/k0401.jpg"
    ],
    "audio": "/kids/audio/a0239.mp3"
   },
   {
    "en": "forty-nine",
    "ru": "сорок девять",
    "img": [
     "/kids/img/k0408.jpg",
     "/kids/img/k0409.jpg",
     "/kids/img/k0410.jpg"
    ],
    "audio": "/kids/audio/a0240.mp3"
   },
   {
    "en": "fifty",
    "ru": "пятьдесят",
    "img": [
     "/kids/img/k0375.jpg",
     "/kids/img/k0376.jpg",
     "/kids/img/k0377.jpg"
    ],
    "audio": "/kids/audio/a0241.mp3"
   },
   {
    "en": "fifty-one",
    "ru": "пятьдесят один",
    "img": [
     "/kids/img/k0360.jpg",
     "/kids/img/k0361.jpg",
     "/kids/img/k0362.jpg"
    ],
    "audio": "/kids/audio/a0242.mp3"
   },
   {
    "en": "fifty-two",
    "ru": "пятьдесят два",
    "img": [
     "/kids/img/k0372.jpg",
     "/kids/img/k0373.jpg",
     "/kids/img/k0374.jpg"
    ],
    "audio": "/kids/audio/a0243.mp3"
   },
   {
    "en": "fifty-three",
    "ru": "пятьдесят три",
    "img": [
     "/kids/img/k0369.jpg",
     "/kids/img/k0370.jpg",
     "/kids/img/k0371.jpg"
    ],
    "audio": "/kids/audio/a0244.mp3"
   },
   {
    "en": "fifty-four",
    "ru": "пятьдесят четыре",
    "img": [
     "/kids/img/k0354.jpg",
     "/kids/img/k0355.jpg",
     "/kids/img/k0356.jpg"
    ],
    "audio": "/kids/audio/a0245.mp3"
   },
   {
    "en": "fifty-five",
    "ru": "пятьдесят пять",
    "img": [
     "/kids/img/k0351.jpg",
     "/kids/img/k0352.jpg",
     "/kids/img/k0353.jpg"
    ],
    "audio": "/kids/audio/a0246.mp3"
   },
   {
    "en": "fifty-six",
    "ru": "пятьдесят шесть",
    "img": [
     "/kids/img/k0366.jpg",
     "/kids/img/k0367.jpg",
     "/kids/img/k0368.jpg"
    ],
    "audio": "/kids/audio/a0247.mp3"
   },
   {
    "en": "fifty-seven",
    "ru": "пятьдесят семь",
    "img": [
     "/kids/img/k0363.jpg",
     "/kids/img/k0364.jpg",
     "/kids/img/k0365.jpg"
    ],
    "audio": "/kids/audio/a0248.mp3"
   },
   {
    "en": "fifty-eight",
    "ru": "пятьдесят восемь",
    "img": [
     "/kids/img/k0348.jpg",
     "/kids/img/k0349.jpg",
     "/kids/img/k0350.jpg"
    ],
    "audio": "/kids/audio/a0249.mp3"
   },
   {
    "en": "fifty-nine",
    "ru": "пятьдесят девять",
    "img": [
     "/kids/img/k0357.jpg",
     "/kids/img/k0358.jpg",
     "/kids/img/k0359.jpg"
    ],
    "audio": "/kids/audio/a0250.mp3"
   },
   {
    "en": "sixty",
    "ru": "шестьдесят",
    "img": [
     "/kids/img/k0894.jpg",
     "/kids/img/k0895.jpg",
     "/kids/img/k0896.jpg"
    ],
    "audio": "/kids/audio/a0251.mp3"
   },
   {
    "en": "sixty-one",
    "ru": "шестьдесят один",
    "img": [
     "/kids/img/k0879.jpg",
     "/kids/img/k0880.jpg",
     "/kids/img/k0881.jpg"
    ],
    "audio": "/kids/audio/a0252.mp3"
   },
   {
    "en": "sixty-two",
    "ru": "шестьдесят два",
    "img": [
     "/kids/img/k0891.jpg",
     "/kids/img/k0892.jpg",
     "/kids/img/k0893.jpg"
    ],
    "audio": "/kids/audio/a0253.mp3"
   },
   {
    "en": "sixty-three",
    "ru": "шестьдесят три",
    "img": [
     "/kids/img/k0888.jpg",
     "/kids/img/k0889.jpg",
     "/kids/img/k0890.jpg"
    ],
    "audio": "/kids/audio/a0254.mp3"
   },
   {
    "en": "sixty-four",
    "ru": "шестьдесят четыре",
    "img": [
     "/kids/img/k0873.jpg",
     "/kids/img/k0874.jpg",
     "/kids/img/k0875.jpg"
    ],
    "audio": "/kids/audio/a0255.mp3"
   },
   {
    "en": "sixty-five",
    "ru": "шестьдесят пять",
    "img": [
     "/kids/img/k0870.jpg",
     "/kids/img/k0871.jpg",
     "/kids/img/k0872.jpg"
    ],
    "audio": "/kids/audio/a0256.mp3"
   },
   {
    "en": "sixty-six",
    "ru": "шестьдесят шесть",
    "img": [
     "/kids/img/k0885.jpg",
     "/kids/img/k0886.jpg",
     "/kids/img/k0887.jpg"
    ],
    "audio": "/kids/audio/a0257.mp3"
   },
   {
    "en": "sixty-seven",
    "ru": "шестьдесят семь",
    "img": [
     "/kids/img/k0882.jpg",
     "/kids/img/k0883.jpg",
     "/kids/img/k0884.jpg"
    ],
    "audio": "/kids/audio/a0258.mp3"
   },
   {
    "en": "sixty-eight",
    "ru": "шестьдесят восемь",
    "img": [
     "/kids/img/k0867.jpg",
     "/kids/img/k0868.jpg",
     "/kids/img/k0869.jpg"
    ],
    "audio": "/kids/audio/a0259.mp3"
   },
   {
    "en": "sixty-nine",
    "ru": "шестьдесят девять",
    "img": [
     "/kids/img/k0876.jpg",
     "/kids/img/k0877.jpg",
     "/kids/img/k0878.jpg"
    ],
    "audio": "/kids/audio/a0260.mp3"
   },
   {
    "en": "seventy",
    "ru": "семьдесят",
    "img": [
     "/kids/img/k0834.jpg",
     "/kids/img/k0835.jpg",
     "/kids/img/k0836.jpg"
    ],
    "audio": "/kids/audio/a0261.mp3"
   },
   {
    "en": "seventy-one",
    "ru": "семьдесят один",
    "img": [
     "/kids/img/k0819.jpg",
     "/kids/img/k0820.jpg",
     "/kids/img/k0821.jpg"
    ],
    "audio": "/kids/audio/a0262.mp3"
   },
   {
    "en": "seventy-two",
    "ru": "семьдесят два",
    "img": [
     "/kids/img/k0831.jpg",
     "/kids/img/k0832.jpg",
     "/kids/img/k0833.jpg"
    ],
    "audio": "/kids/audio/a0263.mp3"
   },
   {
    "en": "seventy-three",
    "ru": "семьдесят три",
    "img": [
     "/kids/img/k0828.jpg",
     "/kids/img/k0829.jpg",
     "/kids/img/k0830.jpg"
    ],
    "audio": "/kids/audio/a0264.mp3"
   },
   {
    "en": "seventy-four",
    "ru": "семьдесят четыре",
    "img": [
     "/kids/img/k0813.jpg",
     "/kids/img/k0814.jpg",
     "/kids/img/k0815.jpg"
    ],
    "audio": "/kids/audio/a0265.mp3"
   },
   {
    "en": "seventy-five",
    "ru": "семьдесят пять",
    "img": [
     "/kids/img/k0810.jpg",
     "/kids/img/k0811.jpg",
     "/kids/img/k0812.jpg"
    ],
    "audio": "/kids/audio/a0266.mp3"
   },
   {
    "en": "seventy-six",
    "ru": "семьдесят шесть",
    "img": [
     "/kids/img/k0825.jpg",
     "/kids/img/k0826.jpg",
     "/kids/img/k0827.jpg"
    ],
    "audio": "/kids/audio/a0267.mp3"
   },
   {
    "en": "seventy-seven",
    "ru": "семьдесят семь",
    "img": [
     "/kids/img/k0822.jpg",
     "/kids/img/k0823.jpg",
     "/kids/img/k0824.jpg"
    ],
    "audio": "/kids/audio/a0268.mp3"
   },
   {
    "en": "seventy-eight",
    "ru": "семьдесят восемь",
    "img": [
     "/kids/img/k0807.jpg",
     "/kids/img/k0808.jpg",
     "/kids/img/k0809.jpg"
    ],
    "audio": "/kids/audio/a0269.mp3"
   },
   {
    "en": "seventy-nine",
    "ru": "семьдесят девять",
    "img": [
     "/kids/img/k0816.jpg",
     "/kids/img/k0817.jpg",
     "/kids/img/k0818.jpg"
    ],
    "audio": "/kids/audio/a0270.mp3"
   },
   {
    "en": "eighty",
    "ru": "восемьдесят",
    "img": [
     "/kids/img/k0323.jpg",
     "/kids/img/k0324.jpg",
     "/kids/img/k0325.jpg"
    ],
    "audio": "/kids/audio/a0271.mp3"
   },
   {
    "en": "eighty-one",
    "ru": "восемьдесят один",
    "img": [
     "/kids/img/k0308.jpg",
     "/kids/img/k0309.jpg",
     "/kids/img/k0310.jpg"
    ],
    "audio": "/kids/audio/a0272.mp3"
   },
   {
    "en": "eighty-two",
    "ru": "восемьдесят два",
    "img": [
     "/kids/img/k0320.jpg",
     "/kids/img/k0321.jpg",
     "/kids/img/k0322.jpg"
    ],
    "audio": "/kids/audio/a0273.mp3"
   },
   {
    "en": "eighty-three",
    "ru": "восемьдесят три",
    "img": [
     "/kids/img/k0317.jpg",
     "/kids/img/k0318.jpg",
     "/kids/img/k0319.jpg"
    ],
    "audio": "/kids/audio/a0274.mp3"
   },
   {
    "en": "eighty-four",
    "ru": "восемьдесят четыре",
    "img": [
     "/kids/img/k0302.jpg",
     "/kids/img/k0303.jpg",
     "/kids/img/k0304.jpg"
    ],
    "audio": "/kids/audio/a0275.mp3"
   },
   {
    "en": "eighty-five",
    "ru": "восемьдесят пять",
    "img": [
     "/kids/img/k0299.jpg",
     "/kids/img/k0300.jpg",
     "/kids/img/k0301.jpg"
    ],
    "audio": "/kids/audio/a0276.mp3"
   },
   {
    "en": "eighty-six",
    "ru": "восемьдесят шесть",
    "img": [
     "/kids/img/k0314.jpg",
     "/kids/img/k0315.jpg",
     "/kids/img/k0316.jpg"
    ],
    "audio": "/kids/audio/a0277.mp3"
   },
   {
    "en": "eighty-seven",
    "ru": "восемьдесят семь",
    "img": [
     "/kids/img/k0311.jpg",
     "/kids/img/k0312.jpg",
     "/kids/img/k0313.jpg"
    ],
    "audio": "/kids/audio/a0278.mp3"
   },
   {
    "en": "eighty-eight",
    "ru": "восемьдесят восемь",
    "img": [
     "/kids/img/k0296.jpg",
     "/kids/img/k0297.jpg",
     "/kids/img/k0298.jpg"
    ],
    "audio": "/kids/audio/a0279.mp3"
   },
   {
    "en": "eighty-nine",
    "ru": "восемьдесят девять",
    "img": [
     "/kids/img/k0305.jpg",
     "/kids/img/k0306.jpg",
     "/kids/img/k0307.jpg"
    ],
    "audio": "/kids/audio/a0280.mp3"
   },
   {
    "en": "ninety",
    "ru": "девяносто",
    "img": [
     "/kids/img/k0661.jpg",
     "/kids/img/k0662.jpg",
     "/kids/img/k0663.jpg"
    ],
    "audio": "/kids/audio/a0281.mp3"
   },
   {
    "en": "ninety-one",
    "ru": "девяносто один",
    "img": [
     "/kids/img/k0646.jpg",
     "/kids/img/k0647.jpg",
     "/kids/img/k0648.jpg"
    ],
    "audio": "/kids/audio/a0282.mp3"
   },
   {
    "en": "ninety-two",
    "ru": "девяносто два",
    "img": [
     "/kids/img/k0658.jpg",
     "/kids/img/k0659.jpg",
     "/kids/img/k0660.jpg"
    ],
    "audio": "/kids/audio/a0283.mp3"
   },
   {
    "en": "ninety-three",
    "ru": "девяносто три",
    "img": [
     "/kids/img/k0655.jpg",
     "/kids/img/k0656.jpg",
     "/kids/img/k0657.jpg"
    ],
    "audio": "/kids/audio/a0284.mp3"
   },
   {
    "en": "ninety-four",
    "ru": "девяносто четыре",
    "img": [
     "/kids/img/k0640.jpg",
     "/kids/img/k0641.jpg",
     "/kids/img/k0642.jpg"
    ],
    "audio": "/kids/audio/a0285.mp3"
   },
   {
    "en": "ninety-five",
    "ru": "девяносто пять",
    "img": [
     "/kids/img/k0637.jpg",
     "/kids/img/k0638.jpg",
     "/kids/img/k0639.jpg"
    ],
    "audio": "/kids/audio/a0286.mp3"
   },
   {
    "en": "ninety-six",
    "ru": "девяносто шесть",
    "img": [
     "/kids/img/k0652.jpg",
     "/kids/img/k0653.jpg",
     "/kids/img/k0654.jpg"
    ],
    "audio": "/kids/audio/a0287.mp3"
   },
   {
    "en": "ninety-seven",
    "ru": "девяносто семь",
    "img": [
     "/kids/img/k0649.jpg",
     "/kids/img/k0650.jpg",
     "/kids/img/k0651.jpg"
    ],
    "audio": "/kids/audio/a0288.mp3"
   },
   {
    "en": "ninety-eight",
    "ru": "девяносто восемь",
    "img": [
     "/kids/img/k0634.jpg",
     "/kids/img/k0635.jpg",
     "/kids/img/k0636.jpg"
    ],
    "audio": "/kids/audio/a0289.mp3"
   },
   {
    "en": "ninety-nine",
    "ru": "девяносто девять",
    "img": [
     "/kids/img/k0643.jpg",
     "/kids/img/k0644.jpg",
     "/kids/img/k0645.jpg"
    ],
    "audio": "/kids/audio/a0290.mp3"
   },
   {
    "en": "one hundred",
    "ru": "сто",
    "img": [
     "/kids/img/k0676.jpg",
     "/kids/img/k0677.jpg",
     "/kids/img/k0678.jpg"
    ],
    "audio": "/kids/audio/a0291.mp3"
   }
  ]
 },
 {
  "id": "verbs",
  "titleRu": "4 уровень",
  "shortRu": "Глаголы",
  "words": [
   {
    "en": "agree",
    "ru": "согласиться",
    "img": [
     "/kids/img/k0076.jpg",
     "/kids/img/k0077.jpg",
     "/kids/img/k0078.jpg"
    ],
    "audio": "/kids/audio/a0292.mp3"
   },
   {
    "en": "allow",
    "ru": "разрешить",
    "img": [
     "/kids/img/k0079.jpg",
     "/kids/img/k0080.jpg",
     "/kids/img/k0081.jpg"
    ],
    "audio": "/kids/audio/a0293.mp3"
   },
   {
    "en": "become",
    "ru": "стать",
    "img": [
     "/kids/img/k0109.jpg",
     "/kids/img/k0110.jpg",
     "/kids/img/k0111.jpg"
    ],
    "audio": "/kids/audio/a0294.mp3"
   },
   {
    "en": "begin",
    "ru": "начать",
    "img": [
     "/kids/img/k0118.jpg",
     "/kids/img/k0119.jpg",
     "/kids/img/k0120.jpg"
    ],
    "audio": "/kids/audio/a0295.mp3"
   },
   {
    "en": "break",
    "ru": "ломать",
    "img": [
     "/kids/img/k0143.jpg",
     "/kids/img/k0144.jpg",
     "/kids/img/k0145.jpg"
    ],
    "audio": "/kids/audio/a0296.mp3"
   },
   {
    "en": "bring",
    "ru": "принести",
    "img": [
     "/kids/img/k0149.jpg",
     "/kids/img/k0150.jpg",
     "/kids/img/k0151.jpg"
    ],
    "audio": "/kids/audio/a0297.mp3"
   },
   {
    "en": "buy",
    "ru": "купить",
    "img": [
     "/kids/img/k0160.jpg",
     "/kids/img/k0161.jpg",
     "/kids/img/k0162.jpg"
    ],
    "audio": "/kids/audio/a0298.mp3"
   },
   {
    "en": "call",
    "ru": "позвонить",
    "img": [
     "/kids/img/k0169.jpg",
     "/kids/img/k0170.jpg",
     "/kids/img/k0171.jpg"
    ],
    "audio": "/kids/audio/a0299.mp3"
   },
   {
    "en": "can",
    "ru": "смочь",
    "img": [
     "/kids/img/k0175.jpg",
     "/kids/img/k0176.jpg",
     "/kids/img/k0177.jpg"
    ],
    "audio": "/kids/audio/a0300.mp3"
   },
   {
    "en": "change",
    "ru": "изменить",
    "img": [
     "/kids/img/k0190.jpg",
     "/kids/img/k0191.jpg",
     "/kids/img/k0192.jpg"
    ],
    "audio": "/kids/audio/a0301.mp3"
   },
   {
    "en": "close",
    "ru": "закрыть",
    "img": [
     "/kids/img/k0217.jpg",
     "/kids/img/k0218.jpg",
     "/kids/img/k0219.jpg"
    ],
    "audio": "/kids/audio/a0302.mp3"
   },
   {
    "en": "clear",
    "ru": "очищать",
    "img": [
     "/kids/img/k0211.jpg",
     "/kids/img/k0212.jpg",
     "/kids/img/k0213.jpg"
    ],
    "audio": "/kids/audio/a0303.mp3"
   },
   {
    "en": "come",
    "ru": "придти",
    "img": [
     "/kids/img/k0236.jpg",
     "/kids/img/k0237.jpg",
     "/kids/img/k0238.jpg"
    ],
    "audio": "/kids/audio/a0304.mp3"
   },
   {
    "en": "cook",
    "ru": "готовить",
    "img": [
     "/kids/img/k0239.jpg",
     "/kids/img/k0240.jpg",
     "/kids/img/k0241.jpg"
    ],
    "audio": "/kids/audio/a0305.mp3"
   },
   {
    "en": "cut",
    "ru": "резать",
    "img": [
     "/kids/img/k0254.jpg",
     "/kids/img/k0255.jpg",
     "/kids/img/k0256.jpg"
    ],
    "audio": "/kids/audio/a0306.mp3"
   },
   {
    "en": "do",
    "ru": "делать",
    "img": [
     "/kids/img/k0263.jpg",
     "/kids/img/k0264.jpg",
     "/kids/img/k0265.jpg"
    ],
    "audio": "/kids/audio/a0307.mp3"
   },
   {
    "en": "fall",
    "ru": "падать",
    "img": [
     "/kids/img/k0338.jpg",
     "/kids/img/k0339.jpg",
     "/kids/img/k0340.jpg"
    ],
    "audio": "/kids/audio/a0308.mp3"
   },
   {
    "en": "find",
    "ru": "найти",
    "img": [
     "/kids/img/k0378.jpg",
     "/kids/img/k0379.jpg",
     "/kids/img/k0380.jpg"
    ],
    "audio": "/kids/audio/a0309.mp3"
   },
   {
    "en": "fly",
    "ru": "летать",
    "img": [
     "/kids/img/k0390.jpg",
     "/kids/img/k0391.jpg",
     "/kids/img/k0392.jpg"
    ],
    "audio": "/kids/audio/a0310.mp3"
   },
   {
    "en": "follow",
    "ru": "следовать",
    "img": [
     "/kids/img/k0396.jpg",
     "/kids/img/k0397.jpg",
     "/kids/img/k0398.jpg"
    ],
    "audio": "/kids/audio/a0311.mp3"
   },
   {
    "en": "get",
    "ru": "получить",
    "img": [
     "/kids/img/k0447.jpg",
     "/kids/img/k0448.jpg",
     "/kids/img/k0449.jpg"
    ],
    "audio": "/kids/audio/a0312.mp3"
   },
   {
    "en": "have",
    "ru": "иметь",
    "img": [
     "/kids/img/k0486.jpg",
     "/kids/img/k0487.jpg",
     "/kids/img/k0488.jpg"
    ],
    "audio": "/kids/audio/a0313.mp3"
   },
   {
    "en": "hold",
    "ru": "держать",
    "img": [
     "/kids/img/k0505.jpg",
     "/kids/img/k0506.jpg",
     "/kids/img/k0507.jpg"
    ],
    "audio": "/kids/audio/a0314.mp3"
   },
   {
    "en": "jump",
    "ru": "прыгать",
    "img": [
     "/kids/img/k0533.jpg",
     "/kids/img/k0534.jpg",
     "/kids/img/k0535.jpg"
    ],
    "audio": "/kids/audio/a0315.mp3"
   },
   {
    "en": "know",
    "ru": "знать",
    "img": [
     "/kids/img/k0551.jpg",
     "/kids/img/k0552.jpg",
     "/kids/img/k0553.jpg"
    ],
    "audio": "/kids/audio/a0316.mp3"
   },
   {
    "en": "leave",
    "ru": "оставлять",
    "img": [
     "/kids/img/k0554.jpg",
     "/kids/img/k0555.jpg",
     "/kids/img/k0556.jpg"
    ],
    "audio": "/kids/audio/a0317.mp3"
   },
   {
    "en": "make",
    "ru": "сделать",
    "img": [
     "/kids/img/k0572.jpg",
     "/kids/img/k0573.jpg",
     "/kids/img/k0574.jpg"
    ],
    "audio": "/kids/audio/a0318.mp3"
   },
   {
    "en": "need",
    "ru": "нуждаться",
    "img": [
     "/kids/img/k0622.jpg",
     "/kids/img/k0623.jpg",
     "/kids/img/k0624.jpg"
    ],
    "audio": "/kids/audio/a0319.mp3"
   },
   {
    "en": "open",
    "ru": "открыть",
    "img": [
     "/kids/img/k0685.jpg",
     "/kids/img/k0686.jpg",
     "/kids/img/k0687.jpg"
    ],
    "audio": "/kids/audio/a0320.mp3"
   },
   {
    "en": "pay",
    "ru": "платить",
    "img": [
     "/kids/img/k0706.jpg",
     "/kids/img/k0707.jpg",
     "/kids/img/k0708.jpg"
    ],
    "audio": "/kids/audio/a0321.mp3"
   },
   {
    "en": "play",
    "ru": "играть",
    "img": [
     "/kids/img/k0741.jpg",
     "/kids/img/k0742.jpg",
     "/kids/img/k0743.jpg"
    ],
    "audio": "/kids/audio/a0322.mp3"
   },
   {
    "en": "run",
    "ru": "бежать",
    "img": [
     "/kids/img/k0777.jpg",
     "/kids/img/k0778.jpg",
     "/kids/img/k0779.jpg"
    ],
    "audio": "/kids/audio/a0323.mp3"
   },
   {
    "en": "sell",
    "ru": "продать",
    "img": [
     "/kids/img/k0792.jpg",
     "/kids/img/k0793.jpg",
     "/kids/img/k0794.jpg"
    ],
    "audio": "/kids/audio/a0324.mp3"
   },
   {
    "en": "send",
    "ru": "отправить",
    "img": [
     "/kids/img/k0795.jpg",
     "/kids/img/k0796.jpg",
     "/kids/img/k0797.jpg"
    ],
    "audio": "/kids/audio/a0325.mp3"
   },
   {
    "en": "sit",
    "ru": "сидеть",
    "img": [
     "/kids/img/k0858.jpg",
     "/kids/img/k0859.jpg",
     "/kids/img/k0860.jpg"
    ],
    "audio": "/kids/audio/a0326.mp3"
   },
   {
    "en": "smile",
    "ru": "улыбаться",
    "img": [
     "/kids/img/k0908.jpg",
     "/kids/img/k0909.jpg",
     "/kids/img/k0910.jpg"
    ],
    "audio": "/kids/audio/a0327.mp3"
   },
   {
    "en": "speak",
    "ru": "говорить",
    "img": [
     "/kids/img/k0917.jpg",
     "/kids/img/k0918.jpg",
     "/kids/img/k0919.jpg"
    ],
    "audio": "/kids/audio/a0328.mp3"
   },
   {
    "en": "stand",
    "ru": "стоять",
    "img": [
     "/kids/img/k0940.jpg",
     "/kids/img/k0941.jpg",
     "/kids/img/k0942.jpg"
    ],
    "audio": "/kids/audio/a0329.mp3"
   },
   {
    "en": "start",
    "ru": "начать",
    "img": [
     "/kids/img/k0943.jpg",
     "/kids/img/k0944.jpg",
     "/kids/img/k0945.jpg"
    ],
    "audio": "/kids/audio/a0330.mp3"
   },
   {
    "en": "stop",
    "ru": "остановиться",
    "img": [
     "/kids/img/k0952.jpg",
     "/kids/img/k0953.jpg",
     "/kids/img/k0954.jpg"
    ],
    "audio": "/kids/audio/a0331.mp3"
   },
   {
    "en": "talk",
    "ru": "говорить",
    "img": [
     "/kids/img/k0992.jpg",
     "/kids/img/k0993.jpg",
     "/kids/img/k0994.jpg"
    ],
    "audio": "/kids/audio/a0332.mp3"
   },
   {
    "en": "tell",
    "ru": "сказать",
    "img": [
     "/kids/img/k1001.jpg",
     "/kids/img/k1002.jpg",
     "/kids/img/k1003.jpg"
    ],
    "audio": "/kids/audio/a0333.mp3"
   },
   {
    "en": "travel",
    "ru": "путешествовать",
    "img": [
     "/kids/img/k1089.jpg",
     "/kids/img/k1090.jpg",
     "/kids/img/k1091.jpg"
    ],
    "audio": "/kids/audio/a0334.mp3"
   },
   {
    "en": "try",
    "ru": "попробовать",
    "img": [
     "/kids/img/k1101.jpg",
     "/kids/img/k1102.jpg",
     "/kids/img/k1103.jpg"
    ],
    "audio": "/kids/audio/a0335.mp3"
   },
   {
    "en": "understand",
    "ru": "понимать",
    "img": [
     "/kids/img/k1149.jpg",
     "/kids/img/k1150.jpg",
     "/kids/img/k1151.jpg"
    ],
    "audio": "/kids/audio/a0336.mp3"
   },
   {
    "en": "use",
    "ru": "использовать",
    "img": [
     "/kids/img/k1152.jpg",
     "/kids/img/k1153.jpg",
     "/kids/img/k1154.jpg"
    ],
    "audio": "/kids/audio/a0337.mp3"
   },
   {
    "en": "wait",
    "ru": "ждать",
    "img": [
     "/kids/img/k1164.jpg",
     "/kids/img/k1165.jpg",
     "/kids/img/k1166.jpg"
    ],
    "audio": "/kids/audio/a0338.mp3"
   },
   {
    "en": "walk",
    "ru": "гулять",
    "img": [
     "/kids/img/k1167.jpg",
     "/kids/img/k1168.jpg",
     "/kids/img/k1169.jpg"
    ],
    "audio": "/kids/audio/a0339.mp3"
   },
   {
    "en": "watch",
    "ru": "смотреть",
    "img": [
     "/kids/img/k1176.jpg",
     "/kids/img/k1177.jpg",
     "/kids/img/k1178.jpg"
    ],
    "audio": "/kids/audio/a0340.mp3"
   },
   {
    "en": "win",
    "ru": "выиграть",
    "img": [
     "/kids/img/k1189.jpg",
     "/kids/img/k1190.jpg",
     "/kids/img/k1191.jpg"
    ],
    "audio": "/kids/audio/a0341.mp3"
   },
   {
    "en": "work",
    "ru": "работать",
    "img": [
     "/kids/img/k1201.jpg",
     "/kids/img/k1202.jpg",
     "/kids/img/k1203.jpg"
    ],
    "audio": "/kids/audio/a0342.mp3"
   },
   {
    "en": "worry",
    "ru": "волноваться",
    "img": [
     "/kids/img/k1204.jpg",
     "/kids/img/k1205.jpg",
     "/kids/img/k1206.jpg"
    ],
    "audio": "/kids/audio/a0343.mp3"
   }
  ]
 },
 {
  "id": "adjs",
  "titleRu": "5 уровень",
  "shortRu": "Прилагательные",
  "words": [
   {
    "en": "angry",
    "ru": "злой",
    "img": [
     "/kids/img/k0082.jpg",
     "/kids/img/k0083.jpg",
     "/kids/img/k0084.jpg"
    ],
    "audio": "/kids/audio/a0344.mp3"
   },
   {
    "en": "beautiful",
    "ru": "красивый",
    "img": [
     "/kids/img/k0106.jpg",
     "/kids/img/k0107.jpg",
     "/kids/img/k0108.jpg"
    ],
    "audio": "/kids/audio/a0345.mp3"
   },
   {
    "en": "bright",
    "ru": "яркий",
    "img": [
     "/kids/img/k0146.jpg",
     "/kids/img/k0147.jpg",
     "/kids/img/k0148.jpg"
    ],
    "audio": "/kids/audio/a0346.mp3"
   },
   {
    "en": "broken",
    "ru": "сломанный",
    "img": [
     "/kids/img/k0152.jpg",
     "/kids/img/k0153.jpg",
     "/kids/img/k0154.jpg"
    ],
    "audio": "/kids/audio/a0347.mp3"
   },
   {
    "en": "cheap",
    "ru": "дешевый",
    "img": [
     "/kids/img/k0193.jpg",
     "/kids/img/k0194.jpg",
     "/kids/img/k0195.jpg"
    ],
    "audio": "/kids/audio/a0348.mp3"
   },
   {
    "en": "clean",
    "ru": "чистый",
    "img": [
     "/kids/img/k0208.jpg",
     "/kids/img/k0209.jpg",
     "/kids/img/k0210.jpg"
    ],
    "audio": "/kids/audio/a0349.mp3"
   },
   {
    "en": "deep",
    "ru": "глубокий",
    "img": [
     "/kids/img/k0257.jpg",
     "/kids/img/k0258.jpg",
     "/kids/img/k0259.jpg"
    ],
    "audio": "/kids/audio/a0350.mp3"
   },
   {
    "en": "early",
    "ru": "ранний",
    "img": [
     "/kids/img/k0284.jpg",
     "/kids/img/k0285.jpg",
     "/kids/img/k0286.jpg"
    ],
    "audio": "/kids/audio/a0351.mp3"
   },
   {
    "en": "equal",
    "ru": "равный",
    "img": [
     "/kids/img/k0329.jpg",
     "/kids/img/k0330.jpg",
     "/kids/img/k0331.jpg"
    ],
    "audio": "/kids/audio/a0352.mp3"
   },
   {
    "en": "fat",
    "ru": "жирный",
    "img": [
     "/kids/img/k0342.jpg",
     "/kids/img/k0343.jpg",
     "/kids/img/k0344.jpg"
    ],
    "audio": "/kids/audio/a0353.mp3"
   },
   {
    "en": "free",
    "ru": "свободный",
    "img": [
     "/kids/img/k0438.jpg",
     "/kids/img/k0439.jpg",
     "/kids/img/k0440.jpg"
    ],
    "audio": "/kids/audio/a0354.mp3"
   },
   {
    "en": "full",
    "ru": "полный",
    "img": [
     "/kids/img/k0444.jpg",
     "/kids/img/k0445.jpg",
     "/kids/img/k0446.jpg"
    ],
    "audio": "/kids/audio/a0355.mp3"
   },
   {
    "en": "good",
    "ru": "хорошый",
    "img": [
     "/kids/img/k0462.jpg",
     "/kids/img/k0463.jpg",
     "/kids/img/k0464.jpg"
    ],
    "audio": "/kids/audio/a0356.mp3"
   },
   {
    "en": "great",
    "ru": "отличный",
    "img": [
     "/kids/img/k0468.jpg",
     "/kids/img/k0469.jpg",
     "/kids/img/k0470.jpg"
    ],
    "audio": "/kids/audio/a0357.mp3"
   },
   {
    "en": "happy",
    "ru": "счастливый",
    "img": [
     "/kids/img/k0477.jpg",
     "/kids/img/k0478.jpg",
     "/kids/img/k0479.jpg"
    ],
    "audio": "/kids/audio/a0358.mp3"
   },
   {
    "en": "hard",
    "ru": "жесткий",
    "img": [
     "/kids/img/k0480.jpg",
     "/kids/img/k0481.jpg",
     "/kids/img/k0482.jpg"
    ],
    "audio": "/kids/audio/a0359.mp3"
   },
   {
    "en": "healthy",
    "ru": "здоровый",
    "img": [
     "/kids/img/k0492.jpg",
     "/kids/img/k0493.jpg",
     "/kids/img/k0494.jpg"
    ],
    "audio": "/kids/audio/a0360.mp3"
   },
   {
    "en": "high",
    "ru": "высокий",
    "img": [
     "/kids/img/k0499.jpg",
     "/kids/img/k0500.jpg",
     "/kids/img/k0501.jpg"
    ],
    "audio": "/kids/audio/a0361.mp3"
   },
   {
    "en": "kind",
    "ru": "добрый",
    "img": [
     "/kids/img/k0545.jpg",
     "/kids/img/k0546.jpg",
     "/kids/img/k0547.jpg"
    ],
    "audio": "/kids/audio/a0362.mp3"
   },
   {
    "en": "long",
    "ru": "длинный",
    "img": [
     "/kids/img/k0569.jpg",
     "/kids/img/k0570.jpg",
     "/kids/img/k0571.jpg"
    ],
    "audio": "/kids/audio/a0363.mp3"
   },
   {
    "en": "natural",
    "ru": "природный",
    "img": [
     "/kids/img/k0619.jpg",
     "/kids/img/k0620.jpg",
     "/kids/img/k0621.jpg"
    ],
    "audio": "/kids/audio/a0364.mp3"
   },
   {
    "en": "new",
    "ru": "новый",
    "img": [
     "/kids/img/k0625.jpg",
     "/kids/img/k0626.jpg",
     "/kids/img/k0627.jpg"
    ],
    "audio": "/kids/audio/a0365.mp3"
   },
   {
    "en": "normal",
    "ru": "нормальный",
    "img": [
     "/kids/img/k0664.jpg",
     "/kids/img/k0665.jpg",
     "/kids/img/k0666.jpg"
    ],
    "audio": "/kids/audio/a0366.mp3"
   },
   {
    "en": "open",
    "ru": "открыть",
    "img": [
     "/kids/img/k0685.jpg",
     "/kids/img/k0686.jpg",
     "/kids/img/k0687.jpg"
    ],
    "audio": "/kids/audio/a0367.mp3"
   },
   {
    "en": "past",
    "ru": "прошлый",
    "img": [
     "/kids/img/k0700.jpg",
     "/kids/img/k0701.jpg",
     "/kids/img/k0702.jpg"
    ],
    "audio": "/kids/audio/a0368.mp3"
   },
   {
    "en": "poor",
    "ru": "бедный",
    "img": [
     "/kids/img/k0747.jpg",
     "/kids/img/k0748.jpg",
     "/kids/img/k0749.jpg"
    ],
    "audio": "/kids/audio/a0369.mp3"
   },
   {
    "en": "quick",
    "ru": "быстрый",
    "img": [
     "/kids/img/k0756.jpg",
     "/kids/img/k0757.jpg",
     "/kids/img/k0758.jpg"
    ],
    "audio": "/kids/audio/a0370.mp3"
   },
   {
    "en": "quiet",
    "ru": "тихий",
    "img": [
     "/kids/img/k0759.jpg",
     "/kids/img/k0760.jpg",
     "/kids/img/k0761.jpg"
    ],
    "audio": "/kids/audio/a0371.mp3"
   },
   {
    "en": "ready",
    "ru": "готовый",
    "img": [
     "/kids/img/k0768.jpg",
     "/kids/img/k0769.jpg",
     "/kids/img/k0770.jpg"
    ],
    "audio": "/kids/audio/a0372.mp3"
   },
   {
    "en": "right",
    "ru": "правый",
    "img": [
     "/kids/img/k0774.jpg",
     "/kids/img/k0775.jpg",
     "/kids/img/k0776.jpg"
    ],
    "audio": "/kids/audio/a0373.mp3"
   },
   {
    "en": "same",
    "ru": "одинаковый",
    "img": [
     "/kids/img/k0783.jpg",
     "/kids/img/k0784.jpg",
     "/kids/img/k0785.jpg"
    ],
    "audio": "/kids/audio/a0374.mp3"
   },
   {
    "en": "serious",
    "ru": "серьезный",
    "img": [
     "/kids/img/k0798.jpg",
     "/kids/img/k0799.jpg",
     "/kids/img/k0800.jpg"
    ],
    "audio": "/kids/audio/a0375.mp3"
   },
   {
    "en": "sharp",
    "ru": "острый",
    "img": [
     "/kids/img/k0840.jpg",
     "/kids/img/k0841.jpg",
     "/kids/img/k0842.jpg"
    ],
    "audio": "/kids/audio/a0376.mp3"
   },
   {
    "en": "sticky",
    "ru": "липкий",
    "img": [
     "/kids/img/k0946.jpg",
     "/kids/img/k0947.jpg",
     "/kids/img/k0948.jpg"
    ],
    "audio": "/kids/audio/a0377.mp3"
   },
   {
    "en": "straight",
    "ru": "прямой",
    "img": [
     "/kids/img/k0955.jpg",
     "/kids/img/k0956.jpg",
     "/kids/img/k0957.jpg"
    ],
    "audio": "/kids/audio/a0378.mp3"
   },
   {
    "en": "strong",
    "ru": "сильный",
    "img": [
     "/kids/img/k0958.jpg",
     "/kids/img/k0959.jpg",
     "/kids/img/k0960.jpg"
    ],
    "audio": "/kids/audio/a0379.mp3"
   },
   {
    "en": "sudden",
    "ru": "внезапный",
    "img": [
     "/kids/img/k0961.jpg",
     "/kids/img/k0962.jpg",
     "/kids/img/k0963.jpg"
    ],
    "audio": "/kids/audio/a0380.mp3"
   },
   {
    "en": "sweet",
    "ru": "сладкий",
    "img": [
     "/kids/img/k0980.jpg",
     "/kids/img/k0981.jpg",
     "/kids/img/k0982.jpg"
    ],
    "audio": "/kids/audio/a0381.mp3"
   },
   {
    "en": "tall",
    "ru": "высокий",
    "img": [
     "/kids/img/k0995.jpg",
     "/kids/img/k0996.jpg",
     "/kids/img/k0997.jpg"
    ],
    "audio": "/kids/audio/a0382.mp3"
   },
   {
    "en": "thick",
    "ru": "толстый",
    "img": [
     "/kids/img/k1025.jpg",
     "/kids/img/k1026.jpg",
     "/kids/img/k1027.jpg"
    ],
    "audio": "/kids/audio/a0383.mp3"
   },
   {
    "en": "tight",
    "ru": "туго",
    "img": [
     "/kids/img/k1073.jpg",
     "/kids/img/k1074.jpg",
     "/kids/img/k1075.jpg"
    ],
    "audio": "/kids/audio/a0384.mp3"
   },
   {
    "en": "tired",
    "ru": "уставший",
    "img": [
     "/kids/img/k1076.jpg",
     "/kids/img/k1077.jpg",
     "/kids/img/k1078.jpg"
    ],
    "audio": "/kids/audio/a0385.mp3"
   },
   {
    "en": "true",
    "ru": "истинный",
    "img": [
     "/kids/img/k1098.jpg",
     "/kids/img/k1099.jpg",
     "/kids/img/k1100.jpg"
    ],
    "audio": "/kids/audio/a0386.mp3"
   },
   {
    "en": "warm",
    "ru": "теплый",
    "img": [
     "/kids/img/k1173.jpg",
     "/kids/img/k1174.jpg",
     "/kids/img/k1175.jpg"
    ],
    "audio": "/kids/audio/a0387.mp3"
   },
   {
    "en": "wet",
    "ru": "мокрый",
    "img": [
     "/kids/img/k1182.jpg",
     "/kids/img/k1183.jpg",
     "/kids/img/k1184.jpg"
    ],
    "audio": "/kids/audio/a0388.mp3"
   },
   {
    "en": "wide",
    "ru": "широкий",
    "img": [
     "/kids/img/k1186.jpg",
     "/kids/img/k1187.jpg",
     "/kids/img/k1188.jpg"
    ],
    "audio": "/kids/audio/a0389.mp3"
   },
   {
    "en": "wise",
    "ru": "мудрый",
    "img": [
     "/kids/img/k1195.jpg",
     "/kids/img/k1196.jpg",
     "/kids/img/k1197.jpg"
    ],
    "audio": "/kids/audio/a0390.mp3"
   },
   {
    "en": "young",
    "ru": "молодой",
    "img": [
     "/kids/img/k1207.jpg",
     "/kids/img/k1208.jpg",
     "/kids/img/k1209.jpg"
    ],
    "audio": "/kids/audio/a0391.mp3"
   }
  ]
 }
];

export const KIDS_LVL2_CATEGORY_WORDS: Record<"animals" | "clothes" | "food", string[]> = {"animals": ["ant", "bear", "bee", "camel", "chicken", "crocodile", "deer", "dolphin", "duck", "eagle", "fly", "fox", "frog", "giraffe", "goat", "hamster", "hippo", "kangaroo", "kitten", "lion", "lobster", "octopus", "owl", "puppy", "rabbit", "rat", "shark", "sheep", "spider", "tiger", "turtle", "wolf", "zebra"], "clothes": ["belt", "blouse", "boots", "cardigan", "coat", "gloves", "hat", "jacket", "jeans", "jumper", "mittens", "nappies", "pajamas", "pantyhose", "scarf", "shirt", "shoes", "shorts", "skirt", "slippers", "socks", "stockings", "suit", "sweater", "sweatshirt", "swimsuit", "t-shirt", "tanktop", "tie", "trousers", "underpants", "vest"], "food": ["banana", "beans", "butter", "cabbage", "carrot", "cereal", "cherry", "chocolate", "coconut", "cucumber", "egg", "flour", "grape", "honey", "ice cream", "jam", "lemon", "meat", "milk", "olive", "onion", "pasta", "peach", "pepper", "pineapple", "pizza", "plum", "rice", "salt", "sausage", "soup", "sugar", "tomato"]};

export const KIDS_LEVEL_BY_ID: Record<KidsLevelId, KidsLevel> = Object.fromEntries(KIDS_LEVELS.map((l) => [l.id, l])) as Record<KidsLevelId, KidsLevel>;

export type KidsPupilLevel = {
  id: number;
  titleRu: string;
  /** Уровни словаря, которые показывает этот выбор. */
  dictLevels: KidsLevelId[];
  /** Уровень, для которого показываются тесты (как в оригинале — «максимальный» доступный). */
  testLevel: KidsLevelId;
};

export const KIDS_PUPIL_LEVELS: KidsPupilLevel[] = [
  { id: 0, titleRu: "1 уровень", dictLevels: ["lvl1"], testLevel: "lvl1" },
  { id: 1, titleRu: "2 уровень", dictLevels: ["lvl2"], testLevel: "lvl2" },
  { id: 2, titleRu: "1 + 2 уровни", dictLevels: ["lvl1", "lvl2"], testLevel: "lvl2" },
  { id: 3, titleRu: "3 уровень · числа", dictLevels: ["nums"], testLevel: "nums" },
  { id: 4, titleRu: "1 + 2 + 3 уровни", dictLevels: ["lvl1", "lvl2", "nums"], testLevel: "lvl2" },
  { id: 5, titleRu: "4 уровень · глаголы", dictLevels: ["verbs"], testLevel: "verbs" },
  { id: 6, titleRu: "5 уровень · прилагательные", dictLevels: ["adjs"], testLevel: "adjs" },
];

export function kidsPupilLevel(id: number): KidsPupilLevel {
  return KIDS_PUPIL_LEVELS.find((l) => l.id === id) ?? KIDS_PUPIL_LEVELS[0];
}

/** Слова для словаря выбранного уровня (как в updateWordsForCurrentLvl). */
export function kidsDictionaryWords(level: KidsPupilLevel): KidsWord[] {
  if (level.dictLevels.length === 1) {
    return KIDS_LEVEL_BY_ID[level.dictLevels[0]].words;
  }
  const seen = new Set<string>();
  const out: KidsWord[] = [];
  for (const lid of level.dictLevels) {
    for (const w of KIDS_LEVEL_BY_ID[lid].words) {
      if (!seen.has(w.en)) {
        seen.add(w.en);
        out.push(w);
      }
    }
  }
  return out.sort((a, b) => a.en.localeCompare(b.en));
}
