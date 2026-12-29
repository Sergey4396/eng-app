// Урок A1 · Тема «Внешность и характер близких» (family-friends).
// 9 разделов — по одному на каждый пункт чек-листа a1-family-friends-01…09.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const FAMILY_FRIENDS_LESSON: CourseLesson = {
  slug: "family-friends",
  title: "Внешность и характер близких",
  subtitle:
    "Учимся рассказывать о семье и друзьях: называем родственников, используем 's и притяжательные местоимения, описываем внешность и характер, говорим об объектных местоимениях, возрасте, задаём вопросы и пишем сообщение о семье или друге.",
  sections: [
    {
      itemId: "a1-family-friends-01",
      title: "Члены семьи: кто кому кем приходится",
      summary: "Называем родственников и объясняем, кто кому кем приходится: My mum's sister is my aunt.",
      blocks: [
        p(
          "В английском языке слова для членов семьи очень короткие и почти всегда с артиклем a/an: a mother, a brother, an aunt. Чтобы объяснить, кто кому кем приходится, используем конструкцию «чей-то родственник + 's + родственник»: My mum's sister is my aunt.",
        ),
        table(
          ["Кто это", "По-английски", "Пример"],
          [
            ["Родители", "parents — mother (mum) и father (dad)", "My parents are at work."],
            ["Сестра и брат", "a sister, a brother", "I've got a sister and a brother."],
            ["Родители мамы и папы", "a grandmother, a grandfather", "My grandmother is very kind."],
            ["Сестра мамы или папы", "an aunt", "My mum's sister is my aunt."],
            ["Брат мамы или папы", "an uncle", "My dad's brother is my uncle."],
            ["Ребёнок тёти или дяди", "a cousin", "My aunt's son is my cousin."],
            ["Сын и дочь", "a son, a daughter", "Their son is ten and their daughter is six."],
          ],
        ),
        note(
          "Слово cousin подходит и для мальчика, и для девочки: двоюродный брат и двоюродная сестра — оба cousin. Слово aunt в британском английском произносится /ɑːnt/, а в американском — /ænt/.",
        ),
        list([
          "My mum's sister is my aunt.",
          "My dad's brother is my uncle.",
          "My aunt's daughter is my cousin.",
          "My grandmother's son is my dad.",
          "My parents' parents are my grandparents.",
        ]),
        quiz(
          [
            q("My mum's sister is my ___.", ["aunt", "uncle", "cousin", "daughter"], 0, "Сестра мамы — это тётя, по-английски aunt."),
            q("My dad's brother is my ___.", ["aunt", "uncle", "brother", "son"], 1, "Брат папы — это дядя, по-английски uncle."),
            q("My aunt's son is my ___.", ["brother", "uncle", "cousin", "nephew"], 2, "Сын тёти — двоюродный брат, по-английски cousin."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Назови своих родственников",
          "speak",
          "~2 мин",
          "Проговори вслух 5 предложений о своей семье по образцу: «My mum's sister is my aunt». Назови маму, папу, брата или сестру, бабушку и дедушку.",
          {
            audio: ["My mum's sister is my aunt.", "My dad's brother is my uncle.", "My aunt's son is my cousin.", "My grandmother is my mum's mother.", "My parents are my mum and dad."],
          },
        ),
        task(
          "write-1",
          "Закончи предложения о семье",
          "write",
          "~3 мин",
          "Допиши слово по-английски:\n1. My mum's brother is my ___.\n2. My dad's mother is my ___.\n3. My uncle's son is my ___.\n4. My parents' daughter is my ___.\n5. My mother's father is my ___.",
          {
            answer:
              "1. uncle\n2. grandmother\n3. cousin\n4. sister\n5. grandfather",
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-02",
      title: "Притяжательные 's и притяжательные местоимения",
      summary: "Говорим, кому принадлежит вещь: sister's room, her name, our parents, their car.",
      blocks: [
        p(
          "Принадлежность в английском можно показать двумя способами: добавить 's к человеку (my sister's room — комната моей сестры) или поставить перед предметом притяжательное местоимение (her room — её комната).",
        ),
        table(
          ["Чей?", "Местоимение", "Пример"],
          [
            ["мой", "my", "This is my sister."],
            ["твой, ваш", "your", "Is this your bag?"],
            ["его", "his", "His name is Tom."],
            ["её", "her", "Her name is Lena."],
            ["наш", "our", "Our parents are at work."],
            ["их", "their", "Their house is big."],
          ],
        ),
        list([
          "После человека в единственном числе добавляем 's: my sister's room, Tom's bike, my mum's car.",
          "Если слово во множественном числе уже заканчивается на -s, ставим только апостроф: my parents' car.",
          "У некоторых слов множественное число без -s: children's room, men's shoes — здесь снова 's.",
          "После притяжательного местоимения 's не нужен: her name (не her's name), our school.",
        ]),
        note(
          "Сравни: My sister's name is Lena. — Мою сестру зовут Лена. Her name is Lena. — Её зовут Лена. Оба предложения правильные, но в первом мы называем человека (sister), а во втором используем местоимение her.",
        ),
        quiz(
          [
            q("This is my ___ room.", ["sister's", "sister", "sisters", "sister is"], 0, "Комната моей сестры: к человеку добавляем 's — sister's room."),
            q("My parents are at work. ___ car is grey.", ["They", "Their", "Them", "Our"], 1, "«Их машина» — their car. They — это «они», them — «их» после глагола."),
            q("I've got a sister. ___ name is Lena.", ["His", "Her", "Its", "Our"], 1, "Сестра — это she, значит «её» — her: Her name is Lena."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Добавь 's или апостроф",
          "write",
          "~3 мин",
          "Раскрой скобки, поставив 's или только апостроф:\n1. This is my (sister) room.\n2. This is my (parents) car.\n3. Look at (Tom) bike.\n4. I like my (brother) jumper.\n5. Where is the (children) room?",
          {
            answer:
              "1. sister's\n2. parents'\n3. Tom's\n4. brother's\n5. children's",
          },
        ),
        task(
          "speak-1",
          "Скажи, чьи это вещи",
          "speak",
          "~2 мин",
          "Покажи на 4–5 предметов вокруг себя и скажи, чьи они: This is my mum's bag. This is my brother's desk. This is our kitchen.",
          {
            audio: ["This is my sister's room.", "This is my parents' car.", "Her name is Lena.", "Our parents are at work.", "Their house is big."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-03",
      title: "Внешность: рост, волосы, глаза, возраст",
      summary: "Описываем, как выглядит человек: He is tall. She has got long dark hair and brown eyes.",
      blocks: [
        p(
          "Для описания внешности нужны две конструкции: be (am / is / are) для роста, телосложения и возраста и have got / has got для волос и глаз. He is tall and slim. She has got long dark hair.",
        ),
        table(
          ["Что описываем", "Конструкция", "Пример"],
          [
            ["Рост", "be + tall / short", "My dad is tall. My sister is short."],
            ["Телосложение", "be + slim", "He is tall and slim."],
            ["Возраст", "be + число + years old", "My brother is five years old."],
            ["Волосы", "have got / has got + hair", "She has got long dark hair."],
            ["Глаза", "have got / has got + eyes", "He has got brown eyes."],
          ],
        ),
        note(
          "Слово hair неисчисляемое: She has got long hair (без -s и без a). Глаза обычно во множественном числе: She has got brown eyes. Сначала называем длину, потом цвет: long dark hair, short fair hair.",
        ),
        list([
          "He is tall and slim. He has got short dark hair.",
          "She has got long fair hair and blue eyes.",
          "My mum is short. She has got brown eyes.",
          "My little sister is four years old.",
          "My friend is eleven years old. He is tall.",
        ]),
        quiz(
          [
            q("She ___ got long dark hair.", ["have", "has", "is", "are"], 1, "She → has got."),
            q("Выбери правильное предложение о внешности.", [ "He has got brown eyes.", "He have got brown eyes.", "He is got brown eyes.", "He has got brown eye.", ], 0, "He → has got; глаза во множественном числе: brown eyes."),
            q("My brother is ten. He is ___.", ["ten years old", "ten year old", "ten years", "ten old"], 0, "Возраст: число + years old. He is ten years old. Можно короче: He is ten."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь is или has got",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя is или has got:\n1. My dad ___ tall.\n2. She ___ long dark hair.\n3. My brother ___ short.\n4. He ___ brown eyes.\n5. My sister ___ slim.",
          { answer: "1. is\n2. has got\n3. is\n4. has got\n5. is" },
        ),
        task(
          "speak-1",
          "Опиши трёх человек",
          "speak",
          "~2 мин",
          "Опиши вслух маму, папу и друга или подругу: рост, волосы, глаза, возраст. Используй is и has got.",
          {
            audio: ["My mum is short. She has got dark hair and brown eyes.", "My dad is tall and slim. He has got short dark hair.", "My friend is eleven years old. He has got short fair hair and blue eyes."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-04",
      title: "Характер: kind, funny, shy, lazy",
      summary: "Описываем характер людей: прилагательные после be и перед существительным, слова very, a bit, sometimes, but.",
      blocks: [
        p(
          "Характер человека описывают прилагательные. Они не меняются по родам и числам: My sister is kind. My brothers are kind. Прилагательное ставится после глагола be или перед существительным: a kind girl.",
        ),
        table(
          ["Прилагательное", "Перевод", "Пример"],
          [
            ["kind", "добрый", "My grandmother is very kind."],
            ["funny", "смешной, весёлый", "My cousin is funny. He tells good jokes."],
            ["friendly", "дружелюбный", "My friend is friendly."],
            ["clever", "умный", "My sister is clever. She reads a lot."],
            ["shy", "застенчивый", "My little brother is a bit shy."],
            ["lazy", "ленивый", "Our cat is lazy. It sleeps all day."],
            ["active", "активный", "I'm active. I play sport every day."],
          ],
        ),
        note(
          "Слова-помощники: very — «очень», a bit — «немного», sometimes — «иногда», but — «но». My friend is kind and funny, but sometimes he is lazy. Не ставь very после прилагательного: very kind (не kind very).",
        ),
        list([
          "My mum is kind and friendly.",
          "My friend is funny and clever.",
          "I'm a bit shy, but I'm friendly.",
          "My brother is active. He plays football every day.",
          "My cat is lazy. It sleeps all day.",
        ]),
        quiz(
          [
            q("My friend always helps me. She is very ___.", ["lazy", "kind", "shy", "short"], 1, "kind — добрый, отзывчивый; помогает мне = добрая."),
            q("My cousin doesn't like to study. He sleeps all day. He is ___.", ["lazy", "clever", "funny", "friendly"], 0, "lazy — ленивый; не любит учиться и всё время спит."),
            q("Выбери правильный порядок слов в словосочетании о человеке.", ["a kind girl", "a girl kind", "kind a girl", "girl a kind"], 0, "Прилагательное ставится перед существительным: a kind girl."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши характер трёх родственников",
          "write",
          "~3 мин",
          "Напиши 3 предложения о характере мамы, папы и друга или подруги. Используй прилагательные kind, funny, friendly, clever, shy, lazy и слово but.",
          {
            answer:
              "Образец: My mum is kind and friendly. My dad is clever, but sometimes he is lazy. My friend is funny and active.",
          },
        ),
        task(
          "speak-1",
          "Расскажи, какой у тебя характер",
          "speak",
          "~2 мин",
          "Скажи вслух 3–4 предложения о себе и о своём друге: какие вы по характеру. Используй very, a bit, sometimes.",
          {
            audio: ["I'm friendly and active.", "I'm a bit shy, but I'm funny.", "My friend is kind and clever.", "Sometimes I'm lazy in the morning."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-05",
      title: "Объектные местоимения: me, him, her, us, them",
      summary: "Говорим, на кого направлено действие: I love them. Come with me! I often visit her.",
      blocks: [
        p(
          "Объектные местоимения отвечают на вопросы «кого? кому? с кем? о ком?» и стоят после глагола или предлога: I love my grandparents. I often visit them. Come with me!",
        ),
        table(
          ["Кто? (подлежащее)", "Кого? (объектное)", "Пример"],
          [
            ["I", "me", "My mum helps me."],
            ["you", "you", "I like you."],
            ["he", "him", "I play football with him."],
            ["she", "her", "I often visit her."],
            ["it", "it", "I feed it in the morning."],
            ["we", "us", "Our teacher speaks to us."],
            ["they", "them", "I love them."],
          ],
        ),
        list([
          "I love my grandparents. I often visit them.",
          "Come with me!",
          "This present is for her.",
          "My dad plays chess with him.",
          "Our dog is funny. We play with it every day.",
          "Ms Brown is our teacher. She helps us.",
        ]),
        note(
          "После предлога (with, for, to, at, near) тоже ставим объектное местоимение: with me, for us, near them. Не говори «with I» или «for we».",
        ),
        quiz(
          [
            q("I love my grandparents. I often visit ___.", ["they", "them", "their", "us"], 1, "После глагола visit — объектное местоимение them (их)."),
            q("Come with ___!", ["I", "me", "my", "we"], 1, "После предлога with — me: Come with me!"),
            q("My sister is very kind. I love ___, and she loves ___.", ["her / me", "him / me", "her / I", "she / me"], 0, "Сестра — she, значит «её» — her; «меня» — me."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени слова на местоимения",
          "write",
          "~3 мин",
          "Замени выделенные слова на me, him, her, us, them или it:\n1. I see my mum. → I see ___.\n2. I see my dad. → I see ___.\n3. I see my friends. → I see ___.\n4. My friend sees me and my sister. → My friend sees ___.\n5. I see the cat. → I see ___.",
          { answer: "1. her\n2. him\n3. them\n4. us\n5. it" },
        ),
        task(
          "speak-1",
          "Расскажи, кого ты любишь и навещаешь",
          "speak",
          "~2 мин",
          "Проговори вслух 4 предложения с объектными местоимениями: кого ты любишь, кого навещаешь, с кем играешь, кому помогаешь.",
          {
            audio: ["I love my grandparents. I often visit them.", "I love my mum. I always help her.", "I love my dad. I play football with him.", "My friend is funny. I like him a lot."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-06",
      title: "Братья и сёстры: have got и возраст",
      summary: "Говорим, кто есть в семье, и сколько кому лет: I've got a younger brother. He is five years old.",
      blocks: [
        p(
          "Чтобы рассказать о братьях и сёстрах, используем have got / has got. Чтобы назвать возраст — глагол be: He is five. I'm twelve.",
        ),
        table(
          ["Что говорим", "Пример", "Перевод"],
          [
            ["У меня есть…", "I've got a brother.", "У меня есть брат."],
            ["У меня нет…", "I haven't got a sister.", "У меня нет сестры."],
            ["У него / неё есть…", "He's got two sisters.", "У него две сестры."],
            ["Вопрос", "Have you got any brothers or sisters?", "У тебя есть братья или сёстры?"],
            ["Ответ", "Yes, I have. / No, I haven't.", "Да, есть. / Нет, нет."],
            ["Возраст", "My brother is five years old.", "Моему брату пять лет."],
          ],
        ),
        note(
          "Возраст по-английски — через be, а не have: He is five (не «He has five»). Слово years old можно опустить: She is ten.",
        ),
        list([
          "I've got a younger brother. He is five years old.",
          "I haven't got a sister. I'm an only child.",
          "My cousin has got two brothers.",
          "Have you got any brothers or sisters? — Yes, I've got an older sister.",
          "My older sister is fourteen. My younger brother is three.",
        ]),
        quiz(
          [
            q("My little sister ___ three years old.", ["have", "has", "is", "are"], 2, "Возраст: she is three. Глагол be, а не have."),
            q("«У меня нет сестры» по-английски:", [ "I haven't got a sister.", "I don't got a sister.", "I have not sister.", "I'm not sister.", ], 0, "Отрицание с have got: haven't got + a sister."),
            q("Выбери правильный вопрос о возрасте брата.", [ "How old your brother?", "How old is your brother?", "How years is your brother?", "What old is your brother?", ], 1, "How old is…? — глагол is стоит перед подлежащим."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о братьях и сёстрах",
          "write",
          "~3 мин",
          "Напиши 3–4 предложения: есть ли у тебя брат или сестра, старше они или младше, сколько им лет. Если ты единственный ребёнок, напиши об этом.",
          {
            answer:
              "Образец: I've got a younger brother. He is five years old. I haven't got a sister. I'm an only child.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о семье",
          "speak",
          "~2 мин",
          "Послушай образец и расскажи вслух, сколько человек в твоей семье и сколько кому лет.",
          {
            audio: ["I've got an older sister. She is fourteen.", "I haven't got a brother.", "My cousin is five years old.", "My grandmother is seventy years old."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-07",
      title: "Вопросы о семье и друзьях",
      summary: "Спрашиваем о людях: Who is this man? How old is your sister? What is her name?",
      blocks: [
        p(
          "В вопросах о людях важно правильно выбрать вопросительное слово: who — «кто», how old — «сколько лет», what — «что, какой», where — «где». Затем ставим глагол is или are, потом подлежащее.",
        ),
        table(
          ["Вопрос", "Когда используем", "Ответ-образец"],
          [
            ["Who is this man?", "спрашиваем, кто человек", "He's my uncle."],
            ["How old is your sister?", "спрашиваем о возрасте", "She's ten."],
            ["What is her name?", "спрашиваем имя", "Her name is Lena."],
            ["Where is your brother?", "спрашиваем, где он", "He's at school."],
            ["Who is your best friend?", "спрашиваем о друге", "Max is my best friend."],
          ],
        ),
        note(
          "What is her name? = What's her name? Нельзя сказать «How is her name?». Для имени используем what: What is his name? — His name is Tom.",
        ),
        list([
          "Who is this woman? — She is my aunt.",
          "How old is your sister? — She is ten.",
          "What is her name? — Her name is Lena.",
          "Where are your grandparents? — They are in Moscow.",
          "Who is your best friend? — My best friend is Max.",
        ]),
        quiz(
          [
            q("___ is this woman? — She is my aunt.", ["What", "Who", "How", "Where"], 1, "Спрашиваем, кто это: Who is this woman?"),
            q("___ old is your brother?", ["What", "How", "Who", "Where"], 1, "Сколько лет: How old…?"),
            q("— ___ is her name? — Anna.", ["How", "Who", "What", "Where"], 2, "Спрашиваем имя: What is her name?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вопросы из слов",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. is / who / this / woman / ?\n2. old / how / is / your / sister / ?\n3. her / what / is / name / ?\n4. your / where / are / parents / ?\n5. is / best / who / your / friend / ?",
          {
            answer:
              "1. Who is this woman?\n2. How old is your sister?\n3. What is her name?\n4. Where are your parents?\n5. Who is your best friend?",
          },
        ),
        task(
          "speak-1",
          "Расспроси друга о семье",
          "speak",
          "~2 мин",
          "Послушай вопросы и ответь на них вслух о своей семье.",
          {
            audio: ["Who is this woman? — She is my aunt.", "How old is your sister? — She is ten.", "What is her name? — Her name is Lena.", "Where are your grandparents? — They are in Moscow."],
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-08",
      title: "Рассказ о лучшем друге или подруге",
      summary: "Собираем рассказ из 5–6 предложений: имя, возраст, внешность, характер, общие занятия.",
      blocks: [
        p(
          "Рассказ о лучшем друге строится по плану. Каждое предложение — один пункт плана. Если друг — мальчик, используем he / his / him; если подруга — she / her.",
        ),
        list([
          "1) Кто это и имя: My best friend is Max. / My best friend is Dasha.",
          "2) Возраст: He is twelve. / She is eleven.",
          "3) Внешность: He is tall and slim. He has got short dark hair.",
          "4) Характер: He is kind and funny.",
          "5) Что вы делаете вместе: We play football together.",
          "6) Отношение: I like my friend very much.",
        ]),
        note(
          "He — для мальчика, she — для девочки, they — для нескольких человек. Не путай: This is Dasha. She is eleven. Her name is Dasha. I like her.",
        ),
        table(
          ["О друге (мальчик)", "О подруге (девочка)"],
          [
            ["My best friend is Max. He is twelve.", "My best friend is Dasha. She is eleven."],
            ["He is tall. He has got dark hair.", "She is slim. She has got long fair hair."],
            ["He is kind and funny.", "She is kind and clever."],
            ["We play football together.", "We play computer games together."],
          ],
        ),
        quiz(
          [
            q("This is my friend Dasha. ___ is eleven.", ["He", "She", "It", "They"], 1, "Dasha — девочка, поэтому she."),
            q("My friend Max ___ got short hair.", ["have", "is", "has", "are"], 2, "Max = he → has got."),
            q("Какое предложение правильно говорит о совместных занятиях?", [ "We play football together.", "She plays football together.", "I play together he.", "We together play football.", ], 0, "«Мы вместе играем»: We play football together."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши 5–6 предложений о лучшем друге",
          "write",
          "~5 мин",
          "Напиши рассказ о лучшем друге или подруге по плану: имя, возраст, внешность, характер, что делаете вместе, почему он или она тебе нравится.",
          {
            answer:
              "Образец: My best friend is Max. He is twelve years old. He is tall and slim. He has got short dark hair and brown eyes. He is kind and funny. We play football together. I like my friend very much.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о друге по плану",
          "speak",
          "~3 мин",
          "Расскажи о своём лучшем друге вслух, опираясь на план из урока. Затем послушай образец и сравни: все ли фразы ты использовал(а)?",
          {
            audio: ["My best friend is Max. He is twelve.", "He is tall and slim. He has got short dark hair.", "He is kind and funny.", "We play football together.", "I like my friend very much."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в рассказе о подруге",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. My best friend is Dasha. He is eleven.\n2. She have got long fair hair.\n3. She is kind and funny.\n4. We plays computer games together.\n5. I like she very much.",
          {
            answer:
              "1. She is eleven.\n2. She has got long fair hair.\n3. She is kind and funny. (правильно)\n4. We play computer games together.\n5. I like her very much.",
          },
        ),
      ],
    },
    {
      itemId: "a1-family-friends-09",
      title: "Пишу сообщение о семье или друге",
      summary: "Пишем короткий текст из 5–6 предложений: начало, кто в семье, характер и занятия, отношение.",
      blocks: [
        p(
          "Сообщение о семье или друге — это 5–6 коротких предложений. Каждое предложение начинается с заглавной буквы, а в конце ставится точка. В каждом предложении обязательно есть глагол: is, are, have got, like.",
        ),
        table(
          ["Пункт плана", "Полезные фразы", "Пример"],
          [
            ["Начало", "This is my family. / I want to tell you about my family.", "This is my family."],
            ["Состав семьи", "We are four. / There are four people in my family.", "We are four."],
            ["Кто в семье", "my mum, my dad, my sister and me", "My mum is a teacher."],
            ["Характер", "She is kind. He is funny.", "My dad is funny."],
            ["Общие занятия", "We play… / We watch… together.", "We play football together."],
            ["Отношение", "I love my family.", "I love my family."],
          ],
        ),
        note(
          "Перед отправкой проверь: 1) каждое предложение с большой буквы и точкой; 2) есть ли глагол; 3) для людей he / she, а не it; 4) 's для принадлежности: my sister's room.",
        ),
        list([
          "This is my family. We are four.",
          "My mum is a teacher. She is kind.",
          "My dad is a driver. He is funny.",
          "I've got a little sister. She is five.",
          "We play together in the evening.",
          "I love my family very much.",
        ]),
        quiz(
          [
            q("Какое начало текста о семье лучше?", [ "I want to tell you about my family.", "Me family.", "I about family.", "This am my family.", ], 0, "В английском предложении нужны подлежащее и глагол: I want to tell you about my family."),
            q("Какое предложение о семье написано без ошибки?", ["We are four.", "We is four.", "We am four.", "We has four."], 0, "We → are: We are four. — Нас четверо."),
            q("My mum is a teacher. ___ is kind.", ["He", "His", "She", "Her"], 2, "Mum — это she; в начале предложения ставим she."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение о семье или друге",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о своей семье или о лучшем друге по плану из урока. Проверь предложения по заметке «Перед отправкой…».",
          {
            answer:
              "Образец: This is my family. We are four. My mum is a teacher. She is kind. My dad is a driver. He is funny. I've got a little sister. I love my family very much.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в сообщении",
          "check",
          "~3 мин",
          "В тексте есть ошибки. Найди и исправь их:\n«This is my family. We is four. My mum is a teacher. She are kind. My dad have got a car. I love they.»",
          {
            answer:
              "We are four. She is kind. My dad has got a car. I love them.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи сообщение о семье вслух по памяти. Через 3 дня напиши его заново и сравни с первым вариантом.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
