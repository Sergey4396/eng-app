// Сгенерировано из Swift-проекта english Paint (раскраски). Не редактировать вручную.
export type PaintCategoryId = "animals" | "technics" | "adjectives" | "verbs" | "holidays";
export type PaintLayer = { url: string; area: number };
export type PaintPainting = { id: string; set: PaintCategoryId; titleEn: string; titleRu: string; preview: string; lines: string; special: string; spW: number; spH: number; layers: Record<string, PaintLayer> };
export type PaintCategory = { id: PaintCategoryId; titleEn: string; titleRu: string; icon: string };

export const PAINT_CATEGORIES: PaintCategory[] = [
 {
  "id": "animals",
  "titleEn": "Animals",
  "titleRu": "Животные",
  "icon": "/paint/cat/animal1.png"
 },
 {
  "id": "technics",
  "titleEn": "Technics",
  "titleRu": "Техника",
  "icon": "/paint/cat/technics1.png"
 },
 {
  "id": "adjectives",
  "titleEn": "Adjectives",
  "titleRu": "Прилагательные",
  "icon": "/paint/cat/adjectives1.png"
 },
 {
  "id": "verbs",
  "titleEn": "Verbs",
  "titleRu": "Глаголы",
  "icon": "/paint/cat/verbs1.png"
 },
 {
  "id": "holidays",
  "titleEn": "Holidays",
  "titleRu": "Праздники",
  "icon": "/paint/cat/holidays1.png"
 }
];

export const PAINT_PAINTINGS: PaintPainting[] = [
 {
  "id": "set0-p0",
  "set": "animals",
  "titleEn": "Dog",
  "titleRu": "собака",
  "preview": "/paint/p/set0-p0-preview.jpg",
  "lines": "/paint/p/set0-p0-lines.png",
  "special": "/paint/p/set0-p0-special.png",
  "spW": 683,
  "spH": 456,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p0-1.png",
    "area": 0.03117
   },
   "2": {
    "url": "/paint/p/set0-p0-2.png",
    "area": 0.03519
   },
   "3": {
    "url": "/paint/p/set0-p0-3.png",
    "area": 0.04873
   },
   "4": {
    "url": "/paint/p/set0-p0-4.png",
    "area": 0.01919
   },
   "5": {
    "url": "/paint/p/set0-p0-5.png",
    "area": 0.06773
   },
   "6": {
    "url": "/paint/p/set0-p0-6.png",
    "area": 0.01284
   },
   "7": {
    "url": "/paint/p/set0-p0-7.png",
    "area": 0.78515
   }
  }
 },
 {
  "id": "set0-p1",
  "set": "animals",
  "titleEn": "Cat",
  "titleRu": "кошка",
  "preview": "/paint/p/set0-p1-preview.jpg",
  "lines": "/paint/p/set0-p1-lines.png",
  "special": "/paint/p/set0-p1-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p1-1.png",
    "area": 0.04801
   },
   "2": {
    "url": "/paint/p/set0-p1-2.png",
    "area": 0.07205
   },
   "3": {
    "url": "/paint/p/set0-p1-3.png",
    "area": 0.01097
   },
   "4": {
    "url": "/paint/p/set0-p1-4.png",
    "area": 0.05204
   },
   "5": {
    "url": "/paint/p/set0-p1-5.png",
    "area": 0.0154
   },
   "6": {
    "url": "/paint/p/set0-p1-6.png",
    "area": 0.03792
   },
   "7": {
    "url": "/paint/p/set0-p1-7.png",
    "area": 0.76274
   },
   "8": {
    "url": "/paint/p/set0-p1-8.png",
    "area": 0.00089
   }
  }
 },
 {
  "id": "set0-p2",
  "set": "animals",
  "titleEn": "Cow",
  "titleRu": "корова",
  "preview": "/paint/p/set0-p2-preview.jpg",
  "lines": "/paint/p/set0-p2-lines.png",
  "special": "/paint/p/set0-p2-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p2-1.png",
    "area": 0.11734
   },
   "2": {
    "url": "/paint/p/set0-p2-2.png",
    "area": 0.0748
   },
   "3": {
    "url": "/paint/p/set0-p2-3.png",
    "area": 0.00475
   },
   "4": {
    "url": "/paint/p/set0-p2-4.png",
    "area": 0.00696
   },
   "5": {
    "url": "/paint/p/set0-p2-5.png",
    "area": 0.0
   },
   "6": {
    "url": "/paint/p/set0-p2-6.png",
    "area": 0.01833
   },
   "7": {
    "url": "/paint/p/set0-p2-7.png",
    "area": 0.04558
   },
   "8": {
    "url": "/paint/p/set0-p2-8.png",
    "area": 0.73225
   }
  }
 },
 {
  "id": "set0-p3",
  "set": "animals",
  "titleEn": "Chicken",
  "titleRu": "курица",
  "preview": "/paint/p/set0-p3-preview.jpg",
  "lines": "/paint/p/set0-p3-lines.png",
  "special": "/paint/p/set0-p3-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p3-1.png",
    "area": 0.063
   },
   "2": {
    "url": "/paint/p/set0-p3-2.png",
    "area": 0.04818
   },
   "3": {
    "url": "/paint/p/set0-p3-3.png",
    "area": 0.10042
   },
   "4": {
    "url": "/paint/p/set0-p3-4.png",
    "area": 0.02821
   },
   "5": {
    "url": "/paint/p/set0-p3-5.png",
    "area": 0.01577
   },
   "6": {
    "url": "/paint/p/set0-p3-6.png",
    "area": 0.00347
   },
   "8": {
    "url": "/paint/p/set0-p3-8.png",
    "area": 0.02456
   },
   "9": {
    "url": "/paint/p/set0-p3-9.png",
    "area": 0.03223
   },
   "10": {
    "url": "/paint/p/set0-p3-10.png",
    "area": 0.58376
   },
   "11": {
    "url": "/paint/p/set0-p3-11.png",
    "area": 0.10042
   }
  }
 },
 {
  "id": "set0-p4",
  "set": "animals",
  "titleEn": "Goat",
  "titleRu": "коза",
  "preview": "/paint/p/set0-p4-preview.jpg",
  "lines": "/paint/p/set0-p4-lines.png",
  "special": "/paint/p/set0-p4-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p4-1.png",
    "area": 0.70225
   },
   "2": {
    "url": "/paint/p/set0-p4-2.png",
    "area": 0.0054
   },
   "3": {
    "url": "/paint/p/set0-p4-3.png",
    "area": 0.15083
   },
   "4": {
    "url": "/paint/p/set0-p4-4.png",
    "area": 0.01781
   },
   "5": {
    "url": "/paint/p/set0-p4-5.png",
    "area": 0.03277
   },
   "6": {
    "url": "/paint/p/set0-p4-6.png",
    "area": 0.05983
   },
   "7": {
    "url": "/paint/p/set0-p4-7.png",
    "area": 0.0311
   }
  }
 },
 {
  "id": "set0-p5",
  "set": "animals",
  "titleEn": "Elephant",
  "titleRu": "слон",
  "preview": "/paint/p/set0-p5-preview.jpg",
  "lines": "/paint/p/set0-p5-lines.png",
  "special": "/paint/p/set0-p5-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p5-1.png",
    "area": 0.12819
   },
   "2": {
    "url": "/paint/p/set0-p5-2.png",
    "area": 0.05508
   },
   "3": {
    "url": "/paint/p/set0-p5-3.png",
    "area": 0.13823
   },
   "4": {
    "url": "/paint/p/set0-p5-4.png",
    "area": 0.01966
   },
   "5": {
    "url": "/paint/p/set0-p5-5.png",
    "area": 0.01865
   },
   "6": {
    "url": "/paint/p/set0-p5-6.png",
    "area": 0.05448
   },
   "7": {
    "url": "/paint/p/set0-p5-7.png",
    "area": 0.58572
   }
  }
 },
 {
  "id": "set0-p6",
  "set": "animals",
  "titleEn": "Giraffe",
  "titleRu": "жираф",
  "preview": "/paint/p/set0-p6-preview.jpg",
  "lines": "/paint/p/set0-p6-lines.png",
  "special": "/paint/p/set0-p6-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p6-1.png",
    "area": 0.05108
   },
   "2": {
    "url": "/paint/p/set0-p6-2.png",
    "area": 0.05254
   },
   "3": {
    "url": "/paint/p/set0-p6-3.png",
    "area": 0.03219
   },
   "4": {
    "url": "/paint/p/set0-p6-4.png",
    "area": 0.00949
   },
   "5": {
    "url": "/paint/p/set0-p6-5.png",
    "area": 0.03117
   },
   "6": {
    "url": "/paint/p/set0-p6-6.png",
    "area": 0.01571
   },
   "7": {
    "url": "/paint/p/set0-p6-7.png",
    "area": 0.05431
   },
   "8": {
    "url": "/paint/p/set0-p6-8.png",
    "area": 0.75352
   }
  }
 },
 {
  "id": "set0-p7",
  "set": "animals",
  "titleEn": "Zebra",
  "titleRu": "зебра",
  "preview": "/paint/p/set0-p7-preview.jpg",
  "lines": "/paint/p/set0-p7-lines.png",
  "special": "/paint/p/set0-p7-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p7-1.png",
    "area": 0.07102
   },
   "2": {
    "url": "/paint/p/set0-p7-2.png",
    "area": 0.03699
   },
   "3": {
    "url": "/paint/p/set0-p7-3.png",
    "area": 0.11133
   },
   "4": {
    "url": "/paint/p/set0-p7-4.png",
    "area": 0.00657
   },
   "5": {
    "url": "/paint/p/set0-p7-5.png",
    "area": 0.0701
   },
   "6": {
    "url": "/paint/p/set0-p7-6.png",
    "area": 0.01681
   },
   "7": {
    "url": "/paint/p/set0-p7-7.png",
    "area": 0.04657
   },
   "8": {
    "url": "/paint/p/set0-p7-8.png",
    "area": 0.6406
   }
  }
 },
 {
  "id": "set0-p8",
  "set": "animals",
  "titleEn": "Hippo",
  "titleRu": "бегемот",
  "preview": "/paint/p/set0-p8-preview.jpg",
  "lines": "/paint/p/set0-p8-lines.png",
  "special": "/paint/p/set0-p8-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p8-1.png",
    "area": 0.05198
   },
   "2": {
    "url": "/paint/p/set0-p8-2.png",
    "area": 0.1416
   },
   "3": {
    "url": "/paint/p/set0-p8-3.png",
    "area": 0.12949
   },
   "4": {
    "url": "/paint/p/set0-p8-4.png",
    "area": 0.00521
   },
   "5": {
    "url": "/paint/p/set0-p8-5.png",
    "area": 0.02824
   },
   "6": {
    "url": "/paint/p/set0-p8-6.png",
    "area": 0.0542
   },
   "7": {
    "url": "/paint/p/set0-p8-7.png",
    "area": 0.58926
   }
  }
 },
 {
  "id": "set0-p9",
  "set": "animals",
  "titleEn": "Sheep",
  "titleRu": "овца",
  "preview": "/paint/p/set0-p9-preview.jpg",
  "lines": "/paint/p/set0-p9-lines.png",
  "special": "/paint/p/set0-p9-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p9-1.png",
    "area": 0.05496
   },
   "2": {
    "url": "/paint/p/set0-p9-2.png",
    "area": 0.11881
   },
   "3": {
    "url": "/paint/p/set0-p9-3.png",
    "area": 0.06431
   },
   "4": {
    "url": "/paint/p/set0-p9-4.png",
    "area": 0.0223
   },
   "5": {
    "url": "/paint/p/set0-p9-5.png",
    "area": 0.03911
   },
   "6": {
    "url": "/paint/p/set0-p9-6.png",
    "area": 0.70051
   }
  }
 },
 {
  "id": "set0-p10",
  "set": "animals",
  "titleEn": "Lion",
  "titleRu": "лев",
  "preview": "/paint/p/set0-p10-preview.jpg",
  "lines": "/paint/p/set0-p10-lines.png",
  "special": "/paint/p/set0-p10-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p10-1.png",
    "area": 0.03193
   },
   "2": {
    "url": "/paint/p/set0-p10-2.png",
    "area": 0.03869
   },
   "3": {
    "url": "/paint/p/set0-p10-3.png",
    "area": 0.12931
   },
   "4": {
    "url": "/paint/p/set0-p10-4.png",
    "area": 0.09071
   },
   "5": {
    "url": "/paint/p/set0-p10-5.png",
    "area": 0.01001
   },
   "6": {
    "url": "/paint/p/set0-p10-6.png",
    "area": 0.03512
   },
   "7": {
    "url": "/paint/p/set0-p10-7.png",
    "area": 0.66424
   }
  }
 },
 {
  "id": "set0-p11",
  "set": "animals",
  "titleEn": "Bear",
  "titleRu": "медведь",
  "preview": "/paint/p/set0-p11-preview.jpg",
  "lines": "/paint/p/set0-p11-lines.png",
  "special": "/paint/p/set0-p11-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p11-1.png",
    "area": 0.06838
   },
   "2": {
    "url": "/paint/p/set0-p11-2.png",
    "area": 0.08186
   },
   "3": {
    "url": "/paint/p/set0-p11-3.png",
    "area": 0.16899
   },
   "4": {
    "url": "/paint/p/set0-p11-4.png",
    "area": 0.01335
   },
   "5": {
    "url": "/paint/p/set0-p11-5.png",
    "area": 0.04928
   },
   "6": {
    "url": "/paint/p/set0-p11-6.png",
    "area": 0.61813
   }
  }
 },
 {
  "id": "set0-p12",
  "set": "animals",
  "titleEn": "Crocodile",
  "titleRu": "крокодил",
  "preview": "/paint/p/set0-p12-preview.jpg",
  "lines": "/paint/p/set0-p12-lines.png",
  "special": "/paint/p/set0-p12-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p12-1.png",
    "area": 0.01813
   },
   "2": {
    "url": "/paint/p/set0-p12-2.png",
    "area": 0.00125
   },
   "3": {
    "url": "/paint/p/set0-p12-3.png",
    "area": 0.00245
   },
   "4": {
    "url": "/paint/p/set0-p12-4.png",
    "area": 0.01266
   },
   "5": {
    "url": "/paint/p/set0-p12-5.png",
    "area": 0.02299
   },
   "6": {
    "url": "/paint/p/set0-p12-6.png",
    "area": 0.10224
   },
   "7": {
    "url": "/paint/p/set0-p12-7.png",
    "area": 0.04478
   },
   "8": {
    "url": "/paint/p/set0-p12-8.png",
    "area": 0.7338
   },
   "9": {
    "url": "/paint/p/set0-p12-9.png",
    "area": 0.0617
   }
  }
 },
 {
  "id": "set0-p13",
  "set": "animals",
  "titleEn": "Rat",
  "titleRu": "крыса",
  "preview": "/paint/p/set0-p13-preview.jpg",
  "lines": "/paint/p/set0-p13-lines.png",
  "special": "/paint/p/set0-p13-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p13-1.png",
    "area": 0.00124
   },
   "2": {
    "url": "/paint/p/set0-p13-2.png",
    "area": 0.02814
   },
   "3": {
    "url": "/paint/p/set0-p13-3.png",
    "area": 0.10054
   },
   "4": {
    "url": "/paint/p/set0-p13-4.png",
    "area": 0.06524
   },
   "5": {
    "url": "/paint/p/set0-p13-5.png",
    "area": 0.05629
   },
   "6": {
    "url": "/paint/p/set0-p13-6.png",
    "area": 0.02382
   },
   "7": {
    "url": "/paint/p/set0-p13-7.png",
    "area": 0.72473
   }
  }
 },
 {
  "id": "set0-p14",
  "set": "animals",
  "titleEn": "Hamster",
  "titleRu": "хомяк",
  "preview": "/paint/p/set0-p14-preview.jpg",
  "lines": "/paint/p/set0-p14-lines.png",
  "special": "/paint/p/set0-p14-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p14-1.png",
    "area": 0.02224
   },
   "2": {
    "url": "/paint/p/set0-p14-2.png",
    "area": 0.08381
   },
   "3": {
    "url": "/paint/p/set0-p14-3.png",
    "area": 0.13411
   },
   "4": {
    "url": "/paint/p/set0-p14-4.png",
    "area": 0.00055
   },
   "5": {
    "url": "/paint/p/set0-p14-5.png",
    "area": 0.05475
   },
   "6": {
    "url": "/paint/p/set0-p14-6.png",
    "area": 0.02703
   },
   "7": {
    "url": "/paint/p/set0-p14-7.png",
    "area": 0.67751
   }
  }
 },
 {
  "id": "set0-p15",
  "set": "animals",
  "titleEn": "Turtle",
  "titleRu": "черепаха",
  "preview": "/paint/p/set0-p15-preview.jpg",
  "lines": "/paint/p/set0-p15-lines.png",
  "special": "/paint/p/set0-p15-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set0-p15-1.png",
    "area": 0.03649
   },
   "2": {
    "url": "/paint/p/set0-p15-2.png",
    "area": 0.00909
   },
   "3": {
    "url": "/paint/p/set0-p15-3.png",
    "area": 0.0316
   },
   "4": {
    "url": "/paint/p/set0-p15-4.png",
    "area": 0.10121
   },
   "5": {
    "url": "/paint/p/set0-p15-5.png",
    "area": 0.06296
   },
   "6": {
    "url": "/paint/p/set0-p15-6.png",
    "area": 0.00409
   },
   "7": {
    "url": "/paint/p/set0-p15-7.png",
    "area": 0.00159
   },
   "8": {
    "url": "/paint/p/set0-p15-8.png",
    "area": 0.09214
   },
   "9": {
    "url": "/paint/p/set0-p15-9.png",
    "area": 0.02723
   },
   "10": {
    "url": "/paint/p/set0-p15-10.png",
    "area": 0.6336
   }
  }
 },
 {
  "id": "set1-p0",
  "set": "technics",
  "titleEn": "Train",
  "titleRu": "поезд",
  "preview": "/paint/p/set1-p0-preview.jpg",
  "lines": "/paint/p/set1-p0-lines.png",
  "special": "/paint/p/set1-p0-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p0-1.png",
    "area": 0.5956
   },
   "2": {
    "url": "/paint/p/set1-p0-2.png",
    "area": 0.0287
   },
   "3": {
    "url": "/paint/p/set1-p0-3.png",
    "area": 0.09776
   },
   "4": {
    "url": "/paint/p/set1-p0-4.png",
    "area": 0.01181
   },
   "5": {
    "url": "/paint/p/set1-p0-5.png",
    "area": 0.02009
   },
   "6": {
    "url": "/paint/p/set1-p0-6.png",
    "area": 0.01532
   },
   "7": {
    "url": "/paint/p/set1-p0-7.png",
    "area": 0.05491
   },
   "8": {
    "url": "/paint/p/set1-p0-8.png",
    "area": 0.10164
   },
   "9": {
    "url": "/paint/p/set1-p0-9.png",
    "area": 0.07417
   }
  }
 },
 {
  "id": "set1-p1",
  "set": "technics",
  "titleEn": "Truck",
  "titleRu": "грузовик",
  "preview": "/paint/p/set1-p1-preview.jpg",
  "lines": "/paint/p/set1-p1-lines.png",
  "special": "/paint/p/set1-p1-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p1-1.png",
    "area": 0.47066
   },
   "2": {
    "url": "/paint/p/set1-p1-2.png",
    "area": 0.03258
   },
   "3": {
    "url": "/paint/p/set1-p1-3.png",
    "area": 0.00798
   },
   "4": {
    "url": "/paint/p/set1-p1-4.png",
    "area": 0.02396
   },
   "5": {
    "url": "/paint/p/set1-p1-5.png",
    "area": 0.00799
   },
   "6": {
    "url": "/paint/p/set1-p1-6.png",
    "area": 0.02396
   },
   "7": {
    "url": "/paint/p/set1-p1-7.png",
    "area": 0.0148
   },
   "8": {
    "url": "/paint/p/set1-p1-8.png",
    "area": 0.04338
   },
   "9": {
    "url": "/paint/p/set1-p1-9.png",
    "area": 0.00332
   },
   "10": {
    "url": "/paint/p/set1-p1-10.png",
    "area": 0.02776
   },
   "11": {
    "url": "/paint/p/set1-p1-11.png",
    "area": 0.13683
   },
   "12": {
    "url": "/paint/p/set1-p1-12.png",
    "area": 0.20677
   }
  }
 },
 {
  "id": "set1-p2",
  "set": "technics",
  "titleEn": "Excavator",
  "titleRu": "экскаватор",
  "preview": "/paint/p/set1-p2-preview.jpg",
  "lines": "/paint/p/set1-p2-lines.png",
  "special": "/paint/p/set1-p2-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p2-1.png",
    "area": 0.6387
   },
   "2": {
    "url": "/paint/p/set1-p2-2.png",
    "area": 0.00967
   },
   "3": {
    "url": "/paint/p/set1-p2-3.png",
    "area": 0.01915
   },
   "4": {
    "url": "/paint/p/set1-p2-4.png",
    "area": 0.17327
   },
   "5": {
    "url": "/paint/p/set1-p2-5.png",
    "area": 0.02119
   },
   "6": {
    "url": "/paint/p/set1-p2-6.png",
    "area": 0.02004
   },
   "7": {
    "url": "/paint/p/set1-p2-7.png",
    "area": 0.05356
   },
   "8": {
    "url": "/paint/p/set1-p2-8.png",
    "area": 0.01208
   },
   "9": {
    "url": "/paint/p/set1-p2-9.png",
    "area": 0.01355
   },
   "10": {
    "url": "/paint/p/set1-p2-10.png",
    "area": 0.0388
   }
  }
 },
 {
  "id": "set1-p3",
  "set": "technics",
  "titleEn": "Ship",
  "titleRu": "корабль",
  "preview": "/paint/p/set1-p3-preview.jpg",
  "lines": "/paint/p/set1-p3-lines.png",
  "special": "/paint/p/set1-p3-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p3-1.png",
    "area": 0.60068
   },
   "2": {
    "url": "/paint/p/set1-p3-2.png",
    "area": 0.00794
   },
   "3": {
    "url": "/paint/p/set1-p3-3.png",
    "area": 0.01042
   },
   "4": {
    "url": "/paint/p/set1-p3-4.png",
    "area": 0.00959
   },
   "5": {
    "url": "/paint/p/set1-p3-5.png",
    "area": 0.02877
   },
   "6": {
    "url": "/paint/p/set1-p3-6.png",
    "area": 0.02248
   },
   "7": {
    "url": "/paint/p/set1-p3-7.png",
    "area": 0.12685
   },
   "8": {
    "url": "/paint/p/set1-p3-8.png",
    "area": 0.03789
   },
   "9": {
    "url": "/paint/p/set1-p3-9.png",
    "area": 0.06471
   },
   "10": {
    "url": "/paint/p/set1-p3-10.png",
    "area": 0.06152
   },
   "11": {
    "url": "/paint/p/set1-p3-11.png",
    "area": 0.00541
   },
   "12": {
    "url": "/paint/p/set1-p3-12.png",
    "area": 0.02374
   }
  }
 },
 {
  "id": "set1-p4",
  "set": "technics",
  "titleEn": "Plane",
  "titleRu": "самолёт",
  "preview": "/paint/p/set1-p4-preview.jpg",
  "lines": "/paint/p/set1-p4-lines.png",
  "special": "/paint/p/set1-p4-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p4-1.png",
    "area": 0.71074
   },
   "2": {
    "url": "/paint/p/set1-p4-2.png",
    "area": 0.02393
   },
   "3": {
    "url": "/paint/p/set1-p4-3.png",
    "area": 0.1056
   },
   "4": {
    "url": "/paint/p/set1-p4-4.png",
    "area": 0.1113
   },
   "5": {
    "url": "/paint/p/set1-p4-5.png",
    "area": 0.04842
   }
  }
 },
 {
  "id": "set1-p5",
  "set": "technics",
  "titleEn": "Motorcycle",
  "titleRu": "мотоцикл",
  "preview": "/paint/p/set1-p5-preview.jpg",
  "lines": "/paint/p/set1-p5-lines.png",
  "special": "/paint/p/set1-p5-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set1-p5-1.png",
    "area": 0.64095
   },
   "2": {
    "url": "/paint/p/set1-p5-2.png",
    "area": 0.00324
   },
   "3": {
    "url": "/paint/p/set1-p5-3.png",
    "area": 0.00261
   },
   "4": {
    "url": "/paint/p/set1-p5-4.png",
    "area": 0.15943
   },
   "5": {
    "url": "/paint/p/set1-p5-5.png",
    "area": 0.03093
   },
   "6": {
    "url": "/paint/p/set1-p5-6.png",
    "area": 0.05716
   },
   "7": {
    "url": "/paint/p/set1-p5-7.png",
    "area": 0.00629
   },
   "8": {
    "url": "/paint/p/set1-p5-8.png",
    "area": 0.00683
   },
   "9": {
    "url": "/paint/p/set1-p5-9.png",
    "area": 0.03407
   },
   "10": {
    "url": "/paint/p/set1-p5-10.png",
    "area": 0.00566
   },
   "11": {
    "url": "/paint/p/set1-p5-11.png",
    "area": 0.01837
   },
   "12": {
    "url": "/paint/p/set1-p5-12.png",
    "area": 0.03448
   }
  }
 },
 {
  "id": "set2-p0",
  "set": "adjectives",
  "titleEn": "Hard / Soft",
  "titleRu": "твёрдый / мягкий",
  "preview": "/paint/p/set2-p0-preview.jpg",
  "lines": "/paint/p/set2-p0-lines.png",
  "special": "/paint/p/set2-p0-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p0-1.png",
    "area": 0.39543
   },
   "2": {
    "url": "/paint/p/set2-p0-2.png",
    "area": 0.30555
   },
   "3": {
    "url": "/paint/p/set2-p0-3.png",
    "area": 0.02226
   },
   "4": {
    "url": "/paint/p/set2-p0-4.png",
    "area": 0.00796
   },
   "5": {
    "url": "/paint/p/set2-p0-5.png",
    "area": 0.04425
   },
   "6": {
    "url": "/paint/p/set2-p0-6.png",
    "area": 0.0567
   },
   "7": {
    "url": "/paint/p/set2-p0-7.png",
    "area": 0.01434
   },
   "8": {
    "url": "/paint/p/set2-p0-8.png",
    "area": 0.04586
   },
   "9": {
    "url": "/paint/p/set2-p0-9.png",
    "area": 0.01568
   },
   "10": {
    "url": "/paint/p/set2-p0-10.png",
    "area": 0.02172
   },
   "11": {
    "url": "/paint/p/set2-p0-11.png",
    "area": 0.02661
   },
   "12": {
    "url": "/paint/p/set2-p0-12.png",
    "area": 0.02195
   },
   "13": {
    "url": "/paint/p/set2-p0-13.png",
    "area": 0.0217
   }
  }
 },
 {
  "id": "set2-p1",
  "set": "adjectives",
  "titleEn": "Happy / Sad",
  "titleRu": "весёлый / грустный",
  "preview": "/paint/p/set2-p1-preview.jpg",
  "lines": "/paint/p/set2-p1-lines.png",
  "special": "/paint/p/set2-p1-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p1-1.png",
    "area": 0.6333
   },
   "3": {
    "url": "/paint/p/set2-p1-3.png",
    "area": 0.01808
   },
   "4": {
    "url": "/paint/p/set2-p1-4.png",
    "area": 0.09371
   },
   "5": {
    "url": "/paint/p/set2-p1-5.png",
    "area": 0.0355
   },
   "6": {
    "url": "/paint/p/set2-p1-6.png",
    "area": 0.05803
   },
   "7": {
    "url": "/paint/p/set2-p1-7.png",
    "area": 0.00217
   },
   "8": {
    "url": "/paint/p/set2-p1-8.png",
    "area": 0.00862
   },
   "9": {
    "url": "/paint/p/set2-p1-9.png",
    "area": 0.01071
   },
   "10": {
    "url": "/paint/p/set2-p1-10.png",
    "area": 0.01682
   },
   "11": {
    "url": "/paint/p/set2-p1-11.png",
    "area": 0.01635
   },
   "12": {
    "url": "/paint/p/set2-p1-12.png",
    "area": 0.01465
   },
   "13": {
    "url": "/paint/p/set2-p1-13.png",
    "area": 0.09206
   }
  }
 },
 {
  "id": "set2-p2",
  "set": "adjectives",
  "titleEn": "Thin / Fat",
  "titleRu": "худой / толстый",
  "preview": "/paint/p/set2-p2-preview.jpg",
  "lines": "/paint/p/set2-p2-lines.png",
  "special": "/paint/p/set2-p2-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p2-1.png",
    "area": 0.70955
   },
   "3": {
    "url": "/paint/p/set2-p2-3.png",
    "area": 0.04586
   },
   "4": {
    "url": "/paint/p/set2-p2-4.png",
    "area": 0.05453
   },
   "5": {
    "url": "/paint/p/set2-p2-5.png",
    "area": 0.01463
   },
   "6": {
    "url": "/paint/p/set2-p2-6.png",
    "area": 0.00843
   },
   "7": {
    "url": "/paint/p/set2-p2-7.png",
    "area": 0.00922
   },
   "8": {
    "url": "/paint/p/set2-p2-8.png",
    "area": 0.01179
   },
   "9": {
    "url": "/paint/p/set2-p2-9.png",
    "area": 0.00845
   },
   "10": {
    "url": "/paint/p/set2-p2-10.png",
    "area": 0.02623
   },
   "11": {
    "url": "/paint/p/set2-p2-11.png",
    "area": 0.01873
   },
   "12": {
    "url": "/paint/p/set2-p2-12.png",
    "area": 0.09259
   }
  }
 },
 {
  "id": "set2-p3",
  "set": "adjectives",
  "titleEn": "Empty / Full",
  "titleRu": "пустой / полный",
  "preview": "/paint/p/set2-p3-preview.jpg",
  "lines": "/paint/p/set2-p3-lines.png",
  "special": "/paint/p/set2-p3-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p3-1.png",
    "area": 0.69659
   },
   "2": {
    "url": "/paint/p/set2-p3-2.png",
    "area": 0.01813
   },
   "3": {
    "url": "/paint/p/set2-p3-3.png",
    "area": 0.01379
   },
   "4": {
    "url": "/paint/p/set2-p3-4.png",
    "area": 0.00646
   },
   "11": {
    "url": "/paint/p/set2-p3-11.png",
    "area": 0.09331
   },
   "12": {
    "url": "/paint/p/set2-p3-12.png",
    "area": 0.03362
   },
   "13": {
    "url": "/paint/p/set2-p3-13.png",
    "area": 0.1381
   }
  }
 },
 {
  "id": "set2-p4",
  "set": "adjectives",
  "titleEn": "Clever / Silly",
  "titleRu": "умный / глупый",
  "preview": "/paint/p/set2-p4-preview.jpg",
  "lines": "/paint/p/set2-p4-lines.png",
  "special": "/paint/p/set2-p4-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p4-1.png",
    "area": 0.46373
   },
   "2": {
    "url": "/paint/p/set2-p4-2.png",
    "area": 0.00209
   },
   "3": {
    "url": "/paint/p/set2-p4-3.png",
    "area": 0.01134
   },
   "4": {
    "url": "/paint/p/set2-p4-4.png",
    "area": 0.02552
   },
   "5": {
    "url": "/paint/p/set2-p4-5.png",
    "area": 0.00318
   },
   "6": {
    "url": "/paint/p/set2-p4-6.png",
    "area": 0.03798
   },
   "7": {
    "url": "/paint/p/set2-p4-7.png",
    "area": 0.00307
   },
   "9": {
    "url": "/paint/p/set2-p4-9.png",
    "area": 0.031
   },
   "10": {
    "url": "/paint/p/set2-p4-10.png",
    "area": 0.21192
   },
   "13": {
    "url": "/paint/p/set2-p4-13.png",
    "area": 0.13189
   },
   "14": {
    "url": "/paint/p/set2-p4-14.png",
    "area": 0.07828
   }
  }
 },
 {
  "id": "set2-p5",
  "set": "adjectives",
  "titleEn": "Weak / Strong",
  "titleRu": "слабый / сильный",
  "preview": "/paint/p/set2-p5-preview.jpg",
  "lines": "/paint/p/set2-p5-lines.png",
  "special": "/paint/p/set2-p5-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set2-p5-1.png",
    "area": 0.57053
   },
   "2": {
    "url": "/paint/p/set2-p5-2.png",
    "area": 0.10079
   },
   "3": {
    "url": "/paint/p/set2-p5-3.png",
    "area": 0.00297
   },
   "4": {
    "url": "/paint/p/set2-p5-4.png",
    "area": 0.01373
   },
   "5": {
    "url": "/paint/p/set2-p5-5.png",
    "area": 0.00691
   },
   "12": {
    "url": "/paint/p/set2-p5-12.png",
    "area": 0.02949
   },
   "13": {
    "url": "/paint/p/set2-p5-13.png",
    "area": 0.08912
   },
   "14": {
    "url": "/paint/p/set2-p5-14.png",
    "area": 0.08766
   },
   "15": {
    "url": "/paint/p/set2-p5-15.png",
    "area": 0.05964
   },
   "16": {
    "url": "/paint/p/set2-p5-16.png",
    "area": 0.03916
   }
  }
 },
 {
  "id": "set3-p0",
  "set": "verbs",
  "titleEn": "Watch",
  "titleRu": "смотреть",
  "preview": "/paint/p/set3-p0-preview.jpg",
  "lines": "/paint/p/set3-p0-lines.png",
  "special": "/paint/p/set3-p0-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p0-1.png",
    "area": 0.6225
   },
   "2": {
    "url": "/paint/p/set3-p0-2.png",
    "area": 0.00693
   },
   "3": {
    "url": "/paint/p/set3-p0-3.png",
    "area": 0.02179
   },
   "4": {
    "url": "/paint/p/set3-p0-4.png",
    "area": 0.02153
   },
   "5": {
    "url": "/paint/p/set3-p0-5.png",
    "area": 0.02383
   },
   "6": {
    "url": "/paint/p/set3-p0-6.png",
    "area": 0.01732
   },
   "7": {
    "url": "/paint/p/set3-p0-7.png",
    "area": 0.14673
   },
   "12": {
    "url": "/paint/p/set3-p0-12.png",
    "area": 0.06795
   },
   "13": {
    "url": "/paint/p/set3-p0-13.png",
    "area": 0.07143
   }
  }
 },
 {
  "id": "set3-p1",
  "set": "verbs",
  "titleEn": "Swim",
  "titleRu": "плавать",
  "preview": "/paint/p/set3-p1-preview.jpg",
  "lines": "/paint/p/set3-p1-lines.png",
  "special": "/paint/p/set3-p1-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p1-1.png",
    "area": 0.21665
   },
   "2": {
    "url": "/paint/p/set3-p1-2.png",
    "area": 0.03959
   },
   "3": {
    "url": "/paint/p/set3-p1-3.png",
    "area": 0.00965
   },
   "4": {
    "url": "/paint/p/set3-p1-4.png",
    "area": 0.48619
   },
   "11": {
    "url": "/paint/p/set3-p1-11.png",
    "area": 0.12499
   },
   "12": {
    "url": "/paint/p/set3-p1-12.png",
    "area": 0.05944
   },
   "15": {
    "url": "/paint/p/set3-p1-15.png",
    "area": 0.06349
   }
  }
 },
 {
  "id": "set3-p2",
  "set": "verbs",
  "titleEn": "Sleep",
  "titleRu": "спать",
  "preview": "/paint/p/set3-p2-preview.jpg",
  "lines": "/paint/p/set3-p2-lines.png",
  "special": "/paint/p/set3-p2-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p2-1.png",
    "area": 0.67553
   },
   "2": {
    "url": "/paint/p/set3-p2-2.png",
    "area": 0.03443
   },
   "3": {
    "url": "/paint/p/set3-p2-3.png",
    "area": 0.04691
   },
   "4": {
    "url": "/paint/p/set3-p2-4.png",
    "area": 0.03174
   },
   "5": {
    "url": "/paint/p/set3-p2-5.png",
    "area": 0.04505
   },
   "6": {
    "url": "/paint/p/set3-p2-6.png",
    "area": 0.02399
   },
   "7": {
    "url": "/paint/p/set3-p2-7.png",
    "area": 0.01416
   },
   "8": {
    "url": "/paint/p/set3-p2-8.png",
    "area": 0.02211
   },
   "9": {
    "url": "/paint/p/set3-p2-9.png",
    "area": 0.02586
   },
   "11": {
    "url": "/paint/p/set3-p2-11.png",
    "area": 0.08022
   }
  }
 },
 {
  "id": "set3-p3",
  "set": "verbs",
  "titleEn": "Run",
  "titleRu": "бегать",
  "preview": "/paint/p/set3-p3-preview.jpg",
  "lines": "/paint/p/set3-p3-lines.png",
  "special": "/paint/p/set3-p3-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p3-1.png",
    "area": 0.65275
   },
   "2": {
    "url": "/paint/p/set3-p3-2.png",
    "area": 0.01449
   },
   "3": {
    "url": "/paint/p/set3-p3-3.png",
    "area": 0.02846
   },
   "4": {
    "url": "/paint/p/set3-p3-4.png",
    "area": 0.04864
   },
   "5": {
    "url": "/paint/p/set3-p3-5.png",
    "area": 0.02826
   },
   "6": {
    "url": "/paint/p/set3-p3-6.png",
    "area": 0.03165
   },
   "7": {
    "url": "/paint/p/set3-p3-7.png",
    "area": 0.00829
   },
   "8": {
    "url": "/paint/p/set3-p3-8.png",
    "area": 0.10212
   },
   "11": {
    "url": "/paint/p/set3-p3-11.png",
    "area": 0.08533
   }
  }
 },
 {
  "id": "set3-p4",
  "set": "verbs",
  "titleEn": "Fly",
  "titleRu": "летать",
  "preview": "/paint/p/set3-p4-preview.jpg",
  "lines": "/paint/p/set3-p4-lines.png",
  "special": "/paint/p/set3-p4-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p4-1.png",
    "area": 0.81931
   },
   "2": {
    "url": "/paint/p/set3-p4-2.png",
    "area": 0.00975
   },
   "3": {
    "url": "/paint/p/set3-p4-3.png",
    "area": 0.0099
   },
   "4": {
    "url": "/paint/p/set3-p4-4.png",
    "area": 0.00989
   },
   "5": {
    "url": "/paint/p/set3-p4-5.png",
    "area": 0.01398
   },
   "6": {
    "url": "/paint/p/set3-p4-6.png",
    "area": 0.00523
   },
   "7": {
    "url": "/paint/p/set3-p4-7.png",
    "area": 0.00896
   },
   "8": {
    "url": "/paint/p/set3-p4-8.png",
    "area": 0.01458
   },
   "10": {
    "url": "/paint/p/set3-p4-10.png",
    "area": 0.02032
   },
   "11": {
    "url": "/paint/p/set3-p4-11.png",
    "area": 0.05214
   },
   "12": {
    "url": "/paint/p/set3-p4-12.png",
    "area": 0.00626
   },
   "13": {
    "url": "/paint/p/set3-p4-13.png",
    "area": 0.02968
   }
  }
 },
 {
  "id": "set3-p5",
  "set": "verbs",
  "titleEn": "Speak",
  "titleRu": "говорить",
  "preview": "/paint/p/set3-p5-preview.jpg",
  "lines": "/paint/p/set3-p5-lines.png",
  "special": "/paint/p/set3-p5-special.png",
  "spW": 1863,
  "spH": 1242,
  "layers": {
   "1": {
    "url": "/paint/p/set3-p5-1.png",
    "area": 0.62865
   },
   "2": {
    "url": "/paint/p/set3-p5-2.png",
    "area": 0.01767
   },
   "3": {
    "url": "/paint/p/set3-p5-3.png",
    "area": 0.01915
   },
   "4": {
    "url": "/paint/p/set3-p5-4.png",
    "area": 0.01501
   },
   "5": {
    "url": "/paint/p/set3-p5-5.png",
    "area": 0.00959
   },
   "6": {
    "url": "/paint/p/set3-p5-6.png",
    "area": 0.02483
   },
   "7": {
    "url": "/paint/p/set3-p5-7.png",
    "area": 0.01024
   },
   "8": {
    "url": "/paint/p/set3-p5-8.png",
    "area": 0.03168
   },
   "9": {
    "url": "/paint/p/set3-p5-9.png",
    "area": 0.11803
   },
   "11": {
    "url": "/paint/p/set3-p5-11.png",
    "area": 0.01737
   },
   "12": {
    "url": "/paint/p/set3-p5-12.png",
    "area": 0.00392
   },
   "14": {
    "url": "/paint/p/set3-p5-14.png",
    "area": 0.10386
   }
  }
 },
 {
  "id": "set4-p0",
  "set": "holidays",
  "titleEn": "Christmas Tree",
  "titleRu": "новогодняя ёлочка",
  "preview": "/paint/p/set4-p0-preview.jpg",
  "lines": "/paint/p/set4-p0-lines.png",
  "special": "/paint/p/set4-p0-special.png",
  "spW": 750,
  "spH": 500,
  "layers": {
   "1": {
    "url": "/paint/p/set4-p0-1.png",
    "area": 0.02901
   },
   "2": {
    "url": "/paint/p/set4-p0-2.png",
    "area": 0.00591
   },
   "3": {
    "url": "/paint/p/set4-p0-3.png",
    "area": 0.06577
   },
   "4": {
    "url": "/paint/p/set4-p0-4.png",
    "area": 0.01478
   },
   "5": {
    "url": "/paint/p/set4-p0-5.png",
    "area": 0.00988
   },
   "6": {
    "url": "/paint/p/set4-p0-6.png",
    "area": 0.01323
   },
   "7": {
    "url": "/paint/p/set4-p0-7.png",
    "area": 0.00863
   },
   "8": {
    "url": "/paint/p/set4-p0-8.png",
    "area": 0.00697
   },
   "9": {
    "url": "/paint/p/set4-p0-9.png",
    "area": 0.02613
   },
   "10": {
    "url": "/paint/p/set4-p0-10.png",
    "area": 0.01971
   },
   "11": {
    "url": "/paint/p/set4-p0-11.png",
    "area": 0.01298
   },
   "12": {
    "url": "/paint/p/set4-p0-12.png",
    "area": 0.00646
   },
   "13": {
    "url": "/paint/p/set4-p0-13.png",
    "area": 0.00246
   },
   "14": {
    "url": "/paint/p/set4-p0-14.png",
    "area": 0.00218
   },
   "15": {
    "url": "/paint/p/set4-p0-15.png",
    "area": 0.00218
   },
   "16": {
    "url": "/paint/p/set4-p0-16.png",
    "area": 0.00189
   },
   "17": {
    "url": "/paint/p/set4-p0-17.png",
    "area": 0.00145
   },
   "18": {
    "url": "/paint/p/set4-p0-18.png",
    "area": 0.77037
   }
  }
 }
];

export const PAINT_BACKGROUNDS: string[] = ["/paint/back/back0.jpg", "/paint/back/back1.jpg", "/paint/back/back2.jpg", "/paint/back/back3.jpg", "/paint/back/back4.jpg", "/paint/back/back5.jpg", "/paint/back/back6.jpg", "/paint/back/back7.jpg", "/paint/back/back8.jpg", "/paint/back/back9.jpg", "/paint/back/back10.jpg", "/paint/back/back11.jpg", "/paint/back/back12.jpg", "/paint/back/back13.jpg", "/paint/back/back14.jpg", "/paint/back/back15.jpg", "/paint/back/back16.jpg", "/paint/back/back17.jpg", "/paint/back/back18.jpg", "/paint/back/back19.jpg", "/paint/back/back20.jpg", "/paint/back/back21.jpg", "/paint/back/back22.jpg", "/paint/back/back23.jpg", "/paint/back/back24.jpg", "/paint/back/back25.jpg", "/paint/back/back26.jpg", "/paint/back/back27.jpg", "/paint/back/back28.jpg", "/paint/back/back29.jpg", "/paint/back/back30.jpg", "/paint/back/back31.jpg", "/paint/back/back32.jpg", "/paint/back/back33.jpg", "/paint/back/back34.jpg", "/paint/back/back35.jpg", "/paint/back/back36.jpg", "/paint/back/back37.jpg", "/paint/back/back38.jpg", "/paint/back/back39.jpg"];

export const PAINT_TILES: Array<{ name: string; url: string }> = [
 {
  "name": "dog",
  "url": "/paint/tiles/dog.png"
 },
 {
  "name": "cat",
  "url": "/paint/tiles/cat.png"
 },
 {
  "name": "cow",
  "url": "/paint/tiles/cow.png"
 },
 {
  "name": "apple",
  "url": "/paint/tiles/apple.png"
 },
 {
  "name": "baby",
  "url": "/paint/tiles/baby.png"
 },
 {
  "name": "ball",
  "url": "/paint/tiles/ball.png"
 },
 {
  "name": "bed",
  "url": "/paint/tiles/bed.png"
 },
 {
  "name": "berry",
  "url": "/paint/tiles/berry.png"
 },
 {
  "name": "book",
  "url": "/paint/tiles/book.png"
 },
 {
  "name": "box",
  "url": "/paint/tiles/box.png"
 },
 {
  "name": "boy",
  "url": "/paint/tiles/boy.png"
 },
 {
  "name": "cake",
  "url": "/paint/tiles/cake.png"
 },
 {
  "name": "cap",
  "url": "/paint/tiles/cap.png"
 },
 {
  "name": "cheese",
  "url": "/paint/tiles/cheese.png"
 },
 {
  "name": "clock",
  "url": "/paint/tiles/clock.png"
 },
 {
  "name": "door",
  "url": "/paint/tiles/door.png"
 },
 {
  "name": "dress",
  "url": "/paint/tiles/dress.png"
 },
 {
  "name": "fish",
  "url": "/paint/tiles/fish.png"
 },
 {
  "name": "girl",
  "url": "/paint/tiles/girl.png"
 },
 {
  "name": "heart",
  "url": "/paint/tiles/heart.png"
 },
 {
  "name": "horse",
  "url": "/paint/tiles/horse.png"
 },
 {
  "name": "house",
  "url": "/paint/tiles/house.png"
 },
 {
  "name": "key",
  "url": "/paint/tiles/key.png"
 },
 {
  "name": "monkey",
  "url": "/paint/tiles/monkey.png"
 },
 {
  "name": "moon",
  "url": "/paint/tiles/moon.png"
 },
 {
  "name": "pig",
  "url": "/paint/tiles/pig.png"
 },
 {
  "name": "ship",
  "url": "/paint/tiles/ship.png"
 },
 {
  "name": "table",
  "url": "/paint/tiles/table.png"
 },
 {
  "name": "tree",
  "url": "/paint/tiles/tree.png"
 },
 {
  "name": "umbrella",
  "url": "/paint/tiles/umbrella.png"
 },
 {
  "name": "wall",
  "url": "/paint/tiles/wall.png"
 },
 {
  "name": "window",
  "url": "/paint/tiles/window.png"
 }
];
