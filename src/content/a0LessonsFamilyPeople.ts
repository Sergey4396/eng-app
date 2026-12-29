// Урок уровня A0 к теме «Семья и люди» (slug: "family-people", 7 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const FAMILY_PEOPLE_LESSON: A0Lesson = {
  slug: "family-people",
  title: "Урок: семья и родственники",
  subtitle:
    "Полный курс по теме «Семья и люди»: члены семьи (mother, father, mum, dad, sister, brother, grandmother, grandfather…), фразы «У меня есть…» (I have got…), вопрос Have you got a brother? и краткие ответы, рассказ о семье, люди вокруг (friend, boy, girl, man, woman) и профессии (teacher, student, doctor…), «Это моя мама / мой друг» (This is my…). Таблицы с транскрипцией и озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "family-people-01",
      title: "Члены семьи",
      summary:
        "Mother, father, mum, dad, sister, brother, grandmother, grandfather и расширенный круг: parents, grandma, grandpa, aunt, uncle, cousin, son, daughter, husband, wife, children, baby. Разница mother/mum, th = /ð/ и множественное число.",
      blocks: [
        {
          type: "paragraph",
          text: "Начнём с самых близких. По-английски «мама» может быть mother или mum, «папа» — father или dad. Mother и father звучат нейтральнее и официальнее (их встретишь в анкете или книге), а mum и dad — это то, как мы называем родителей дома. В американском английском вместо mum говорят mom.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["mother", "мама, мать", "/ˈmʌðə/", "нейтрально, официально; th = звонкий /ð/"], audio: ["mother"] },
            { cells: ["mum (BrE) / mom (AmE)", "мама", "/mʌm/ (BrE), /mɑːm/ (AmE)", "как зовём маму дома"], audio: ["mum", "mom"] },
            { cells: ["father", "папа, отец", "/ˈfɑːðə/", "нейтрально, официально; th = звонкий /ð/"], audio: ["father"] },
            { cells: ["dad", "папа", "/dæd/", "как зовём папу дома"], audio: ["dad"] },
            { cells: ["parents", "родители", "/ˈpeərənts/", "mum and dad — родители (мн. число)"], audio: ["parents"] },
            { cells: ["sister", "сестра", "/ˈsɪstə/", "и старшая, и младшая"], audio: ["sister"] },
            { cells: ["brother", "брат", "/ˈbrʌðə/", "th = звонкий /ð/"], audio: ["brother"] },
            { cells: ["grandmother", "бабушка", "/ˈɡrænmʌðə/", "разговорно: grandma /ˈɡrænmɑː/"], audio: ["grandmother", "grandma"] },
            { cells: ["grandfather", "дедушка", "/ˈɡrænfɑːðə/", "разговорно: grandpa /ˈɡrænpɑː/"], audio: ["grandfather", "grandpa"] },
            { cells: ["grandparents", "бабушка и дедушка", "/ˈɡrænpeərənts/", "множественное число"], audio: ["grandparents"] },
            { cells: ["aunt", "тётя", "/ɑːnt/ (BrE), /ænt/ (AmE)", "сестра мамы или папы"], audio: ["aunt"] },
            { cells: ["uncle", "дядя", "/ˈʌŋkl/", "брат мамы или папы"], audio: ["uncle"] },
            { cells: ["cousin", "двоюродный брат / двоюродная сестра", "/ˈkʌzn/", "и он, и она — cousin"], audio: ["cousin"] },
            { cells: ["son", "сын", "/sʌn/", "звучит как sun («солнце»)"], audio: ["son"] },
            { cells: ["daughter", "дочь", "/ˈdɔːtə/", "gh не читается: /ˈdɔːtə/"], audio: ["daughter"] },
            { cells: ["husband", "муж", "/ˈhʌzbənd/", "ударение на первый слог"], audio: ["husband"] },
            { cells: ["wife", "жена", "/waɪf/", "мн. число wives /waɪvz/"], audio: ["wife"] },
            { cells: ["child / children", "ребёнок / дети", "/tʃaɪld/ / /ˈtʃɪldrən/", "множественное число — исключение"], audio: ["child", "children"] },
            { cells: ["baby", "малыш, младенец", "/ˈbeɪbi/", "мн. число babies"], audio: ["baby"] },
          ],
        },
        {
          type: "note",
          text: "Звук /ð/ в словах mother, father, brother, grandmother, grandfather. В середине этих слов стоит сочетание th, которое читается звонким /ð/: кончик языка между зубами, с голосом. Не говори «мазер» с русским «з» и не говори «фатер» с «т»: mother /ˈmʌðə/, father /ˈfɑːðə/, brother /ˈbrʌðə/.",
        },
        {
          type: "note",
          text: "Mum или mother? В разговоре о своей семье обычно говорят mum / dad: My mum is a doctor. My dad is a driver. Слова mother / father — более формальные и нейтральные: их используют в рассказе о ком-то или в анкетах. Обрати внимание: в британском английском — mum, в американском — mom.",
        },
        {
          type: "note",
          text: "Старшая или младшая? Слово sister — любая сестра, brother — любой брат. Если нужно уточнить: старшая сестра — big sister (разг.) или older sister, младшая — little sister или younger sister; так же big brother / little brother. А слово cousin подходит и для двоюродного брата, и для двоюродной сестры.",
        },
        {
          type: "note",
          text: "Множественное число: parents, grandparents, brothers, sisters, cousins, children (не «childs»!). Слова son /sʌn/ и sun /sʌn/ звучат одинаково — «солнце» и «сын» различаются только смыслом предложения. В слове daughter /ˈdɔːtə/ буквы gh не читаются, а au даёт /ɔː/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: члены семьи",
          questions: [
            {
              prompt: "Кто такая sister?",
              options: ["мама", "сестра", "брат", "бабушка"],
              correct: 1,
            },
            {
              prompt: "Как по-британски сказать «мама» (дома, в семье)?",
              options: ["mom", "mum", "map", "mother's"],
              correct: 1,
              explain: "В британском английском — mum, в американском — mom.",
            },
            {
              prompt: "Кто такая grandmother?",
              options: ["мама", "бабушка", "тётя", "дочь"],
              correct: 1,
            },
            {
              prompt: "Что такое parents?",
              options: ["дети", "родители", "бабушка и дедушка", "братья и сёстры"],
              correct: 1,
            },
            {
              prompt: "Какой звук в середине слова mother?",
              options: ["/θ/ (глухой)", "/ð/ (звонкий)", "/t/", "/s/"],
              correct: 1,
              explain: "mother /ˈmʌðə/: th = звонкий /ð/, язык между зубами.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова о семье",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Особое внимание — словам с th: mother, father, brother, grandmother, grandfather (язык между зубами, звонкий /ð/), а также daughter /ˈdɔːtə/ (gh не читается).",
          audio: ["mother", "father", "mum", "mom", "dad", "parents", "sister", "brother", "grandmother", "grandfather", "grandma", "grandpa", "aunt", "uncle", "cousin", "son", "daughter", "husband", "wife", "child", "children", "baby"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Допиши пары слов",
          kind: "write",
          duration: "~3 мин",
          body: "Допиши пару к каждому слову:\n1. mother — ___\n2. mum — ___\n3. sister — ___\n4. grandmother — ___\n5. son — ___\n6. husband — ___\n7. grandma — ___\n8. children — ___",
          answer: "1. mother — father\n2. mum — dad\n3. sister — brother\n4. grandmother — grandfather\n5. son — daughter\n6. husband — wife\n7. grandma — grandpa\n8. children — child",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи слова на английский и проверь себя по ответу.\n1. мама (как ты её зовёшь дома)\n2. отец\n3. брат\n4. бабушка\n5. дедушка\n6. сестра\n7. двоюродный брат\n8. тётя",
          answer: "1. mum (BrE) / mom (AmE)\n2. father\n3. brother\n4. grandmother / grandma\n5. grandfather / grandpa\n6. sister\n7. cousin\n8. aunt",
        },
        {
          id: "speak-1",
          title: "Назови членов семьи вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: my mother, my father, my mum, my dad, my parents, my sister, my brother, my grandmother, my grandfather, my grandparents. Затем назови по-английски своих родственников (mum, dad, sister, brother, grandmother, grandfather) и повтори слова с th: mother, father, brother.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 8 главных членов семьи (mother, father, mum, dad, sister, brother, grandmother, grandfather) и ещё 5 слов из таблицы. Через 3 дня напиши по памяти пары: mother — father, son — daughter, husband — wife, grandma — grandpa, child — children. Через 7 дней повтори слова и звук /ð/ в mother, father, brother.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-02",
      title: "«У меня есть…»: I have got…",
      summary:
        "I have got a sister. / I've got two brothers: конструкция have got, сокращение I've, окончание -s во множественном числе, has got для he/she, отрицание haven't got / don't have.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы сказать «У меня есть…», в английском используют конструкцию I have got… или её сокращение I've got…: I have got a sister. — «У меня есть сестра.»; I've got two brothers. — «У меня есть два брата.» В американском английском чаще говорят просто I have a sister. — этот вариант тоже правильный и очень распространённый.",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["I have got a sister.", "У меня есть сестра.", "нейтрально, разговорно (BrE)"], audio: ["I have got a sister."] },
            { cells: ["I've got a sister.", "У меня есть сестра.", "то же короче: have → 've"], audio: ["I've got a sister."] },
            { cells: ["I have got two brothers.", "У меня есть два брата.", "два и больше — brothers с -s"], audio: ["I have got two brothers."] },
            { cells: ["I have a brother.", "У меня есть брат.", "то же без got (чаще AmE)"], audio: ["I have a brother."] },
            { cells: ["He has got a sister. / She has got a sister.", "У него / у неё есть сестра.", "для he / she — has got"], audio: ["He has got a sister.", "She has got a sister."] },
            { cells: ["I've got a brother and a sister.", "У меня есть брат и сестра.", "каждое слово со своим артиклем a: a brother and a sister"], audio: ["I've got a brother and a sister."] },
            { cells: ["I haven't got a brother.", "У меня нет брата.", "отрицание с have got"], audio: ["I haven't got a brother."] },
            { cells: ["I don't have a brother.", "У меня нет брата.", "отрицание без got (чаще AmE)"], audio: ["I don't have a brother."] },
          ],
        },
        {
          type: "note",
          text: "A или -s? «Одна сестра» — a sister (a = «один»): I've got a sister. «Два брата» — two brothers (во множественном числе появляется -s и уходит a): I've got two brothers. Нельзя сказать «two brother» или «a two brothers». Если людей двое и они разные: I've got a brother and a sister.",
        },
        {
          type: "note",
          text: "I've got или I have? Все три варианта верны: I have got a sister. (полная форма) / I've got a sister. (сокращённая, самая частая в разговоре) / I have a sister. (без got, особенно в американском английском). В отрицании: I haven't got a brother. / I don't have a brother. — «У меня нет брата.»",
        },
        {
          type: "note",
          text: "He / She — has got. Если говоришь не о себе, а о брате, сестре, маме: He has got a sister. / He's got a sister. She has got a brother. / She's got a brother. Не говори «He have got» — с he, she, it используется has. «У неё есть…» — She has got… / She's got…",
        },
        {
          type: "note",
          text: "Артикль a / an. Перед названием одного человека ставим a: a sister, a brother, a friend. О mum и dad так обычно не говорят — используют my mum, my dad. Перед гласным звуком — an: an aunt /ɑːnt/, an uncle /ˈʌŋkl/. Произношение: have /hæv/, got /ɡɒt/ (BrE), I've /aɪv/, haven't /ˈhævnt/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: I have got…",
          questions: [
            {
              prompt: "Как сказать «У меня есть сестра»?",
              options: ["I have got a sister.", "I has got a sister.", "I have got sister a.", "Have got I a sister."],
              correct: 0,
            },
            {
              prompt: "Как правильно сказать «У меня есть два брата»?",
              options: ["I have got two brother.", "I have got two brothers.", "I have got a two brothers.", "I has got two brothers."],
              correct: 1,
              explain: "После двух и больше существительное ставится во множественном числе с -s: two brothers.",
            },
            {
              prompt: "Как короче сказать I have got…?",
              options: ["I've got…", "I'm got…", "I'd got…", "I'll got…"],
              correct: 0,
            },
            {
              prompt: "Как сказать «У меня нет брата»?",
              options: ["I haven't got a brother.", "I not have got a brother.", "I haven't got no brother.", "I don't got a brother."],
              correct: 0,
            },
            {
              prompt: "Какое предложение правильное?",
              options: ["She has got a brother.", "She have got a brother.", "She has got brother a.", "She's got a brothers."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы «У меня есть…»",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на сокращение I've /aɪv/ и на окончание -s в слове brothers.",
          audio: ["I have got a sister.", "I've got a sister.", "I have got two brothers.", "I've got a brother and a sister.", "I have got a big family.", "I haven't got a sister.", "She has got a brother."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь have, has, got или -s",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски:\n1. I have ___ a sister.\n2. I ___ got two brothers.\n3. She ___ got a cat.\n4. I've got two ___. (sister)\n5. I haven't got ___ brother.\n6. He ___ got a dog.",
          answer: "1. got — I have got a sister.\n2. have — I have got two brothers.\n3. has — She has got a cat.\n4. sisters — I've got two sisters.\n5. a — I haven't got a brother.\n6. has — He has got a dog.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи фразы на английский и проверь себя по ответу.\n1. У меня есть сестра.\n2. У меня есть два брата.\n3. У меня есть брат и сестра.\n4. У меня есть большая семья.\n5. У меня нет брата.\n6. У неё есть брат.",
          answer: "1. I have got a sister. / I've got a sister.\n2. I have got two brothers. / I've got two brothers.\n3. I've got a brother and a sister.\n4. I have got a big family. / I've got a big family.\n5. I haven't got a brother. / I don't have a brother.\n6. She has got a brother. / She's got a brother.",
        },
        {
          id: "speak-1",
          title: "Расскажи, что у тебя есть",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза, подставляя правду о своей семье: I've got a mum and a dad. I've got a sister. / I've got two brothers. / I haven't got a brother. I've got a grandmother and a grandfather. Составь 4–5 предложений с I have got… / I've got… и повтори их.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 4 предложения о своей семье с I have got… / I've got… (кто у тебя есть) и прочитай их вслух. Через 3 дня повтори фразы I have got a sister., I've got two brothers., I haven't got a brother., She has got a brother. и правило: одна сестра — a sister, две — two sisters.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-03",
      title: "Вопрос: Have you got a brother?",
      summary:
        "Have you got a brother? — Yes, I have. / No, I haven't. Have you got any brothers or sisters? Has he/she got…? и вариант Do you have…? — Yes, I do. / No, I don't.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы спросить, есть ли у человека брат или сестра, говорят: Have you got a brother? /hæv juː ɡɒt ə ˈbrʌðə/ — «У тебя есть брат?». Краткие ответы: Yes, I have. / No, I haven't. — «Да, есть. / Нет, нету». Можно спросить обоих сразу: Have you got any brothers or sisters? — «У тебя есть братья или сёстры?»",
        },
        {
          type: "table",
          headers: ["Вопрос", "Краткий ответ", "Перевод"],
          rows: [
            { cells: ["Have you got a brother?", "Yes, I have. / No, I haven't.", "У тебя есть брат?"], audio: ["Have you got a brother?", "Yes, I have.", "No, I haven't."] },
            { cells: ["Have you got a sister?", "Yes, I have. / No, I haven't.", "У тебя есть сестра?"], audio: ["Have you got a sister?"] },
            { cells: ["Have you got any brothers or sisters?", "Yes, I have. / No, I haven't.", "У тебя есть братья или сёстры?"], audio: ["Have you got any brothers or sisters?"] },
            { cells: ["Has he got a sister?", "Yes, he has. / No, he hasn't.", "У него есть сестра?"], audio: ["Has he got a sister?", "Yes, he has.", "No, he hasn't."] },
            { cells: ["Has she got a brother?", "Yes, she has. / No, she hasn't.", "У неё есть брат?"], audio: ["Has she got a brother?"] },
            { cells: ["Do you have a brother?", "Yes, I do. / No, I don't.", "У тебя есть брат? (вариант без got, чаще AmE)"], audio: ["Do you have a brother?", "Yes, I do.", "No, I don't."] },
          ],
        },
        {
          type: "note",
          text: "Have you got…? или Do you have…? Оба вопроса правильные и означают одно и то же. Но краткие ответы у них разные — не перепутай: Have you got a brother? — Yes, I have. / No, I haven't. Do you have a brother? — Yes, I do. / No, I don't. Нельзя спросить «Do you have got…?» и нельзя ответить «Yes, I have got».",
        },
        {
          type: "note",
          text: "He / She: Has he got…? Has she got…? В вопросе с he, she, it используется has: Has he got a sister? — Yes, he has. / No, he hasn't. Has she got a brother? — Yes, she has. / No, she hasn't. Не говори «Has he got a sister?» с ответом «Yes, he have» — только has / hasn't.",
        },
        {
          type: "note",
          text: "Слово any. В вопросе «Есть ли у тебя братья или сёстры?» говорят Have you got any brothers or sisters? — any значит «какие-нибудь». В утвердительном ответе any исчезает: Yes, I have. I've got a brother. / I've got two sisters. В отрицании: No, I haven't. I haven't got any brothers or sisters. (или No, I haven't. I'm an only child. — «Я единственный ребёнок в семье», фраза для узнавания).",
        },
        {
          type: "note",
          text: "Произношение и интонация. Have you got…? произносят с вопросительной интонацией (голос вверх в конце), в беглой речи Have you звучит как /həv jə/. Haven't /ˈhævnt/, hasn't /ˈhæznt/ — в отрицательных ответах ударение на первый слог. Ответ Yes, I have. произносят с ударением на have: /jes aɪ ˈhæv/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: Have you got…?",
          questions: [
            {
              prompt: "Как спросить «У тебя есть брат?»",
              options: ["Have you got a brother?", "Has you got a brother?", "You have got a brother?", "Do you got a brother?"],
              correct: 0,
            },
            {
              prompt: "Как кратко ответить «Да, есть» на Have you got a sister?",
              options: ["Yes, I am.", "Yes, I have.", "Yes, I do.", "Yes, I've got."],
              correct: 1,
            },
            {
              prompt: "Как кратко ответить «Нет» на Have you got a brother?",
              options: ["No, I'm not.", "No, I don't.", "No, I haven't.", "No, I not."],
              correct: 2,
            },
            {
              prompt: "Как ответить на Do you have a brother? (да, есть)",
              options: ["Yes, I have.", "Yes, I do.", "Yes, I am.", "Yes, I got."],
              correct: 1,
            },
            {
              prompt: "Вопрос Has she got a brother? Если у неё нет брата, ответ:",
              options: ["No, she hasn't.", "No, she don't.", "No, she isn't.", "No, she not."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы и краткие ответы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй вопросы и ответы 2–3 раза. Обрати внимание на интонацию вопроса (голос вверх) и на краткие ответы: Yes, I have. / No, I haven't. / Yes, she has. / No, he hasn't.",
          audio: ["Have you got a brother?", "Yes, I have.", "No, I haven't.", "Have you got a sister?", "Have you got any brothers or sisters?", "Has she got a brother?", "Yes, she has.", "Has he got a sister?", "No, he hasn't.", "Do you have a brother?", "Yes, I do.", "No, I don't."],
          repeat: "Повтори каждую фразу 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши краткий ответ",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши краткий ответ на каждый вопрос:\n1. Have you got a brother? (да)\n2. Have you got a sister? (нет)\n3. Has she got a brother? (да)\n4. Has he got a sister? (нет)\n5. Do you have a brother? (да)\n6. Do you have a sister? (нет)",
          answer: "1. Yes, I have.\n2. No, I haven't.\n3. Yes, she has.\n4. No, he hasn't.\n5. Yes, I do.\n6. No, I don't.",
        },
        {
          id: "check-1",
          title: "Выбери правильный краткий ответ",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Have you got a brother? (a) Yes, I do. (b) Yes, I have. (c) Yes, I got.)\n2. Do you have a sister? (a) Yes, I have. (b) Yes, I do. (c) Yes, I got.)\n3. Has he got a dog? (a) Yes, he has. (b) Yes, he do. (c) Yes, he is.)\n4. Have you got any brothers or sisters? — нет никого. (a) No, I don't. (b) No, I haven't. (c) No, I'm not.)\n5. Has she got a brother? — нет. (a) No, she hasn't. (b) No, she doesn't. (c) No, she not.)",
          answer: "1. b — Yes, I have.\n2. b — Yes, I do.\n3. a — Yes, he has.\n4. b — No, I haven't.\n5. a — No, she hasn't.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог о братьях и сёстрах",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— Have you got a brother?\n— Yes, I have.\n— Have you got a sister?\n— No, I haven't.\n— Have you got any brothers or sisters?\n— Yes, I have. I've got a brother.\nЗатем поменяйся ролями и задай эти вопросы сам(а), отвечая правду о своей семье.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день задай вслух 4 вопроса (Have you got a brother?, Have you got a sister?, Has he got a sister?, Do you have a brother?) и ответь на каждый. Через 3 дня разыграй диалог из задания «Разыграй диалог» и повтори разницу кратких ответов: Have you got…? — Yes, I have. / Do you have…? — Yes, I do.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-04",
      title: "Рассказываю о семье",
      summary:
        "I have got a big family. / My family is small. / I've got a mum, a dad and a sister. / There are four people in my family. / We are a happy family. — готовые фразы и образец рассказа о семье.",
      blocks: [
        {
          type: "paragraph",
          text: "Теперь соберём всё вместе и расскажем о семье. Начать можно с размера семьи: I have got a big family. — «У меня большая семья.» или My family is small. — «Моя семья маленькая.» Затем перечислить родных: I've got a mum, a dad and a sister. И добавить, сколько вас всего: There are four people in my family. — «В моей семье четыре человека.»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["I have got a big family.", "У меня большая семья.", "big /bɪɡ/ — большой"], audio: ["I have got a big family."] },
            { cells: ["I have got a small family.", "У меня небольшая семья.", "small /smɔːl/ — маленький"], audio: ["I have got a small family."] },
            { cells: ["My family is small.", "Моя семья маленькая.", "family — единственное число: is"], audio: ["My family is small."] },
            { cells: ["My family is big.", "Моя семья большая.", "is, не are!"], audio: ["My family is big."] },
            { cells: ["I've got a mum, a dad and a sister.", "У меня есть мама, папа и сестра.", "перечисляем через запятые и and"], audio: ["I've got a mum, a dad and a sister."] },
            { cells: ["There are four people in my family.", "В моей семье четыре человека.", "there are + число + people"], audio: ["There are four people in my family."] },
            { cells: ["We are a happy family.", "Мы счастливая семья.", "happy /ˈhæpi/ — счастливый"], audio: ["We are a happy family."] },
            { cells: ["I love my family.", "Я люблю свою семью.", "love /lʌv/ — любить"], audio: ["I love my family."] },
          ],
        },
        {
          type: "note",
          text: "My family is… или We are…? Слово family — единственного числа, поэтому «Моя семья маленькая» — My family is small. (не «are»). А когда говоришь «мы» обо всей семье, используй we are: We are a happy family. — «Мы счастливая семья.»",
        },
        {
          type: "note",
          text: "There are four people in my family. Это готовая формула «В моей семье … человек»: There are three people in my family. / There are five people in my family. Слово people — множественное число от person («люди»), поэтому there are. Не говори «four peoples» — у people нет -s в этом значении.",
        },
        {
          type: "note",
          text: "Перечисление: I've got a mum, a dad and a sister. Перед каждым членом семьи ставим a, а перед последним — and: a mum, a dad and a sister. Если речь о своей семье, можно сказать my mum, my dad and my sister — тоже правильно. Прилагательные ставятся перед family: a big family, a small family, a happy family, a friendly family (дружная семья).",
        },
        {
          type: "note",
          text: "Образец рассказа из 5 предложений: My family is big. I've got a mum, a dad, a sister and a brother. There are five people in my family. We are a happy family. I love my family. Прочитай его вслух 2–3 раза — потом заменишь детали на свои.",
        },
        {
          type: "note",
          text: "Произношение: family /ˈfæməli/ — три слога, ударение на первый; big /bɪɡ/; small /smɔːl/; happy /ˈhæpi/; friendly /ˈfrendli/; people /ˈpiːpl/; love /lʌv/; «в моей семье» — in my family.",
        },
        {
          type: "quiz",
          title: "Проверь себя: рассказ о семье",
          questions: [
            {
              prompt: "Как сказать «У меня большая семья»?",
              options: ["I have got a big family.", "I have got a big families.", "My family is big family.", "I am a big family."],
              correct: 0,
            },
            {
              prompt: "Как правильно: «Моя семья маленькая»?",
              options: ["My family is small.", "My family are small.", "My family small is.", "My small family."],
              correct: 0,
            },
            {
              prompt: "Как сказать «В моей семье четыре человека»?",
              options: ["There are four people in my family.", "There are four peoples in my family.", "It is four people in my family.", "My family are four people."],
              correct: 0,
            },
            {
              prompt: "Что значит friendly?",
              options: ["голодный", "дружный, дружелюбный", "весёлый", "большой"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я люблю свою семью»?",
              options: ["I love my family.", "I like my family is.", "I love my families.", "I am love my family."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о семье",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Потом попробуй рассказать этот мини-рассказ о своей семье, подставляя свои детали.",
          audio: ["I have got a big family.", "My family is small.", "I've got a mum, a dad and a sister.", "There are four people in my family.", "We are a happy family.", "I love my family."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Напиши рассказ о своей семье",
          kind: "write",
          duration: "~5 мин",
          body: "Напиши в тетради 5–6 предложений о своей семье по образцу: My family is… I've got… There are… people in my family. We are a… family. I love my family. Затем прочитай рассказ вслух 2 раза.",
          answer: "Пример: My family is small. I've got a mum, a dad and a sister. There are four people in my family. We are a happy family. I love my family.\n\nЗамени big/small, happy/friendly и список родных на свои.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильное предложение в каждом пункте и проверь себя по ответу.\n1. (a) I have got a big family.  (b) I have got a big families.)\n2. (a) My family is small.  (b) My family are small.)\n3. (a) There are four people in my family.  (b) There are four peoples in my family.)\n4. (a) I've got a mum, a dad and a sister.  (b) I've got mum, dad and sister.)\n5. (a) We are a happy family.  (b) We is a happy family.)",
          answer: "1. a — I have got a big family.\n2. a — My family is small.\n3. a — There are four people in my family.\n4. a — I've got a mum, a dad and a sister.\n5. a — We are a happy family.",
        },
        {
          id: "speak-1",
          title: "Расскажи о своей семье вслух",
          kind: "speak",
          duration: "~4 мин",
          body: "Расскажи о своей семье вслух 5–6 предложениями (по заданию выше), повтори 3 раза. Потом ответь на вопросы: Is your family big or small? — My family is… Have you got a brother or a sister? — I've got… / I haven't got… How many people are there in your family? — There are… people in my family.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи о своей семье вслух 5 предложениями, не подглядывая в тетрадь. Через 3 дня повтори фразы I have got a big family., My family is small., There are four people in my family., We are a happy family. и составь с ними свои предложения. Через 7 дней проверь себя: family is (не are), people (не peoples), I've got a mum, a dad and a sister.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-05",
      title: "Люди вокруг: friend, boy, girl, man, woman",
      summary:
        "Friend, boy, girl, man, woman, person, people: значения, произношение (friend /frend/, women /ˈwɪmɪn/, men /men/), множественное число-исключения, he и she.",
      blocks: [
        {
          type: "paragraph",
          text: "Кроме родных, вокруг нас много других людей: друзья, мальчики и девочки, мужчины и женщины. Важные слова: friend /frend/ — друг или подруга, boy /bɔɪ/ — мальчик, girl /ɡɜːl/ — девочка, man /mæn/ — мужчина, woman /ˈwʊmən/ — женщина. Все люди вместе — people /ˈpiːpl/, а один человек — person /ˈpɜːsn/.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Множественное число", "Заметка"],
          rows: [
            { cells: ["friend", "друг / подруга", "friends", "/frend/ — не «фрэнд» с /eɪ/"], audio: ["friend", "friends"] },
            { cells: ["boy", "мальчик", "boys", "/bɔɪ/ — дифтонг /ɔɪ/"], audio: ["boy", "boys"] },
            { cells: ["girl", "девочка", "girls", "/ɡɜːl/ — долгий /ɜː/"], audio: ["girl", "girls"] },
            { cells: ["man", "мужчина", "men /men/", "исключение: не «mans»"], audio: ["man", "men"] },
            { cells: ["woman", "женщина", "women /ˈwɪmɪn/", "исключение: во мн. ч. звук /ɪ/"], audio: ["woman", "women"] },
            { cells: ["person", "человек", "people /ˈpiːpl/", "исключение: не «persons» в обычной речи"], audio: ["person", "people"] },
            { cells: ["best friend", "лучший друг / лучшая подруга", "best friends", "my best friend Tom"], audio: ["best friend"] },
          ],
        },
        {
          type: "note",
          text: "Friend — и друг, и подруга. В английском одно слово friend для мальчика и девочки, мужчины и женщины: Tom is my friend. Anna is my friend. «Мой друг Том» — my friend Tom, «моя подруга Анна» — my friend Anna. Лучший друг — best friend: Tom is my best friend.",
        },
        {
          type: "note",
          text: "Множественное число-исключения: man → men /men/, woman → women /ˈwɪmɪn/, person → people /ˈpiːpl/. Не говори «mans», «womans», «persons» (в обычном значении «люди» — people). Обрати внимание на произношение: woman /ˈwʊmən/ — «ву-мэн», а women /ˈwɪmɪn/ — «уи-мин»: во множественном числе меняется гласный!",
        },
        {
          type: "note",
          text: "Man / woman или boy / girl? Man и woman — взрослые люди; boy и girl — дети и подростки. Boy /bɔɪ/ звучит как «бой», girl /ɡɜːl/ — с долгим /ɜː/, как в bird.",
        },
        {
          type: "note",
          text: "He или she? О мальчике и мужчине говорят he /hiː/ — «он»: Tom is my friend. He is a boy. О девочке и женщине — she /ʃiː/ — «она»: Anna is my friend. She is a girl. Не говори he о девочке и she о мальчике — в английском это заметная ошибка.",
        },
        {
          type: "quiz",
          title: "Проверь себя: люди вокруг",
          questions: [
            {
              prompt: "Что значит friend?",
              options: ["враг", "друг / подруга", "учитель", "брат"],
              correct: 1,
            },
            {
              prompt: "Как правильно: множественное число от woman?",
              options: ["womans", "womens", "women", "wimen"],
              correct: 2,
              explain: "woman /ˈwʊmən/ → women /ˈwɪmɪn/ — гласный меняется.",
            },
            {
              prompt: "Как правильно: множественное число от man?",
              options: ["mans", "men", "mens", "manes"],
              correct: 1,
            },
            {
              prompt: "Что значит girl?",
              options: ["мальчик", "девочка", "мужчина", "женщина"],
              correct: 1,
            },
            {
              prompt: "Как произносится слово friend?",
              options: ["/fraɪnd/", "/frend/", "/friːnd/", "/frænd/"],
              correct: 1,
              explain: "friend /frend/ — буква i не читается как «ай».",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова о людях",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Сравни пары: man — men, woman — women (гласный меняется!), friend /frend/, girl /ɡɜːl/, people /ˈpiːpl/.",
          audio: ["friend", "friends", "boy", "boys", "girl", "girls", "man", "men", "woman", "women", "person", "people", "best friend"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши множественное число",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши слова во множественном числе:\n1. friend → ___\n2. boy → ___\n3. girl → ___\n4. man → ___\n5. woman → ___\n6. person → ___",
          answer: "1. friends\n2. boys\n3. girls\n4. men\n5. women\n6. people",
        },
        {
          id: "check-1",
          title: "Вставь he или she",
          kind: "check",
          duration: "~3 мин",
          body: "Вставь he или she в каждое предложение и проверь себя по ответу.\n1. Tom is my friend. ___ is a boy.\n2. Anna is my friend. ___ is a girl.\n3. My mum is a woman. ___ is from Russia.\n4. My dad is a man. ___ is a driver.\n5. My grandfather is a man. ___ is seventy.\n6. My grandmother is a woman. ___ is sixty-five.",
          answer: "1. He is a boy.\n2. She is a girl.\n3. She is from Russia.\n4. He is a driver.\n5. He is seventy.\n6. She is sixty-five.",
        },
        {
          id: "speak-1",
          title: "Расскажи о людях вокруг",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: This is Tom. He is my friend. He is a boy. This is Anna. She is my friend. She is a girl. My mum is a woman. My dad is a man. Затем скажи 3 своих предложения о друге или подруге: My friend is… He/She is…",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 5 слов (friend, boy, girl, man, woman) и их множественное число (friends, boys, girls, men, women), затем добавь person — people. Через 3 дня напиши по памяти 5 предложений о своих друзьях и родных с he / she и проверь себя.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-06",
      title: "Кто человек по роли или профессии: teacher, student…",
      summary:
        "Teacher, student, pupil, doctor, nurse, driver, cook, worker, engineer, farmer: таблица слов, артикль a/an перед профессией (She is a teacher! He is an engineer!), he/she и вопрос What do you do?",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы сказать, кто человек по профессии или роли, используют конструкцию He is a… / She is a… / I am a…: She is a teacher. — «Она учительница.» He is a student. — «Он студент.» My mum is a doctor. — «Моя мама — врач.» Запомни главное: перед названием профессии в английском обязательно ставится артикль a или an.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["teacher", "учитель / учительница", "/ˈtiːtʃə/", "и он, и она — teacher; She is a teacher."], audio: ["teacher"] },
            { cells: ["student", "ученик / ученица; студент / студентка", "/ˈstjuːdnt/ (BrE), /ˈstuːdənt/ (AmE)", "I am a student. / He is a student."], audio: ["student"] },
            { cells: ["pupil", "ученик (обычно школьник)", "/ˈpjuːpl/", "чаще в британских школах"], audio: ["pupil"] },
            { cells: ["doctor", "врач", "/ˈdɒktə/", "My mum is a doctor."], audio: ["doctor"] },
            { cells: ["nurse", "медсестра / медбрат", "/nɜːs/", "долгий /ɜː/"], audio: ["nurse"] },
            { cells: ["driver", "водитель", "/ˈdraɪvə/", "My dad is a driver."], audio: ["driver"] },
            { cells: ["cook", "повар", "/kʊk/", "краткое /ʊ/; to cook — готовить"], audio: ["cook"] },
            { cells: ["worker", "рабочий", "/ˈwɜːkə/", "от work — работа"], audio: ["worker"] },
            { cells: ["engineer", "инженер", "/ˌendʒɪˈnɪə/", "ударение на последний слог; an engineer"], audio: ["engineer"] },
            { cells: ["farmer", "фермер", "/ˈfɑːmə/", "от farm — ферма"], audio: ["farmer"] },
          ],
        },
        {
          type: "note",
          text: "Артикль a / an перед профессией — обязательно. She is a teacher. (не «She is teacher».) He is a doctor. I am a student. My dad is a driver. Перед гласным звуком ставим an: He is an engineer. /ˌendʒɪˈnɪə/ начинается с гласного звука /e/, поэтому an engineer. Сравни: a teacher, a doctor, a nurse, a driver, a cook, a worker, a farmer, но an engineer.",
        },
        {
          type: "note",
          text: "Он или она? Названия профессий в английском не меняются по родам: teacher — и учитель, и учительница; doctor — и врач-мужчина, и врач-женщина; student — и ученик, и ученица. Меняется только местоимение: He is a teacher. / She is a teacher.",
        },
        {
          type: "note",
          text: "Teacher или student? Teacher — тот, кто учит; student — тот, кто учится (в школе, в вузе, на курсах). Слово pupil /ˈpjuːpl/ тоже значит «ученик», но чаще говорят о школьниках в Британии. Взрослого ученика на курсах называют student, а не pupil.",
        },
        {
          type: "note",
          text: "Спросить о профессии: What do you do? — «Кем ты работаешь? / Чем занимаешься?» (дословно «Что ты делаешь?»). Ответ: I am a student. / I am a teacher. / I am a doctor. О третьем лице: What does she do? — She is a doctor. What does he do? — He is a driver. Эти вопросы можно пока просто узнавать.",
        },
        {
          type: "note",
          text: "Произношение: teacher /ˈtiːtʃə/ — /tʃ/ как «ч»; student /ˈstjuːdnt/ — два слога, ударение на первый; doctor /ˈdɒktə/; nurse /nɜːs/; driver /ˈdraɪvə/; engineer /ˌendʒɪˈnɪə/ — главное ударение на последний слог; cook /kʊk/ — как в book; farmer /ˈfɑːmə/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: профессии",
          questions: [
            {
              prompt: "Как сказать «Она учительница»?",
              options: ["She is teacher.", "She is a teacher.", "She teacher.", "She is an teacher."],
              correct: 1,
              explain: "Перед профессией нужен артикль a/an: She is a teacher.",
            },
            {
              prompt: "Кто такой student?",
              options: ["учитель", "ученик / студент", "врач", "водитель"],
              correct: 1,
            },
            {
              prompt: "Вставь артикль: He is ___ engineer.",
              options: ["a", "an", "the", "—"],
              correct: 1,
              explain: "an — перед гласным звуком: an engineer.",
            },
            {
              prompt: "Кто такой driver?",
              options: ["повар", "водитель", "фермер", "врач"],
              correct: 1,
            },
            {
              prompt: "Как спросить «Кем ты работаешь?»",
              options: ["What do you do?", "What's your name?", "How old are you?", "Where are you from?"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори названия профессий",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 2–3 раза. Следи за произношением: teacher /ˈtiːtʃə/, student /ˈstjuːdnt/, engineer /ˌendʒɪˈnɪə/, nurse /nɜːs/, cook /kʊk/.",
          audio: ["teacher", "student", "pupil", "doctor", "nurse", "driver", "cook", "worker", "engineer", "farmer"],
          repeat: "Повтори каждое слово 2 раза.",
        },
        {
          id: "write-1",
          title: "Вставь a или an",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски артиклем a или an:\n1. She is ___ teacher.\n2. He is ___ engineer.\n3. I am ___ student.\n4. My mum is ___ doctor.\n5. My dad is ___ worker.\n6. She is ___ nurse.",
          answer: "1. a — She is a teacher.\n2. an — He is an engineer.\n3. a — I am a student.\n4. a — My mum is a doctor.\n5. a — My dad is a worker.\n6. a — She is a nurse.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи предложения на английский и проверь себя по ответу.\n1. Она учительница.\n2. Он студент.\n3. Мой папа — водитель.\n4. Моя мама — врач.\n5. Я ученик / ученица.\n6. Он инженер.",
          answer: "1. She is a teacher.\n2. He is a student.\n3. My dad is a driver.\n4. My mum is a doctor.\n5. I am a student. / I'm a student.\n6. He is an engineer.",
        },
        {
          id: "speak-1",
          title: "Расскажи о профессиях",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух 3 раза: My mum is a… My dad is a… I am a student. My friend Tom is a student too. Затем назови 5 профессий по-английски (teacher, doctor, driver, cook, engineer) и скажи, кем бы ты хотел(а) быть: I want to be a…",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 5 профессий (teacher, student, doctor, driver, cook) и составь с каждой фразу по образцу She is a… / He is a…. Через 3 дня повтори правило артикля: She is a teacher. He is an engineer. и расскажи о профессиях своих родных или друзей (3–4 предложения).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "family-people-07",
      title: "Представляю людей: This is my mum.",
      summary:
        "This is my mum. / This is my dad. / This is my sister Anna. / This is my friend Tom. / These are my parents. — как представить людей, притяжательные my, his, her и звук /ð/ в this / these.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы представить кого-то — показать на фото или на человека рядом — в английском говорят This is…: This is my mum. — «Это моя мама.» This is my dad. — «Это мой папа.» This is my sister Anna. — «Это моя сестра Анна.» This is my friend Tom. — «Это мой друг Том.» Если людей несколько, вместо this is говорят these are: These are my parents. — «Это мои родители.»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "Заметка"],
          rows: [
            { cells: ["This is my mum.", "Это моя мама.", "о маме"], audio: ["This is my mum."] },
            { cells: ["This is my dad.", "Это мой папа.", "о папе"], audio: ["This is my dad."] },
            { cells: ["This is my sister Anna.", "Это моя сестра Анна.", "имя можно добавить в конце"], audio: ["This is my sister Anna."] },
            { cells: ["This is my brother Tom.", "Это мой брат Том.", "о брате"], audio: ["This is my brother Tom."] },
            { cells: ["This is my friend Tom.", "Это мой друг Том.", "о друге"], audio: ["This is my friend Tom."] },
            { cells: ["This is my friend Anna.", "Это моя подруга Анна.", "friend — и друг, и подруга"], audio: ["This is my friend Anna."] },
            { cells: ["These are my parents.", "Это мои родители.", "о нескольких людях: these are"], audio: ["These are my parents."] },
            { cells: ["This is his sister.", "Это его сестра.", "his — его"], audio: ["This is his sister."] },
            { cells: ["This is her brother.", "Это её брат.", "her — её"], audio: ["This is her brother."] },
            { cells: ["Her name is Anna.", "Её зовут Анна.", "her name — её имя"], audio: ["Her name is Anna."] },
          ],
        },
        {
          type: "note",
          text: "This is… или These are…? Об одном человеке: This is my mum. Об нескольких: These are my parents. / These are my friends. (these /ðiːz/ — «эти», are — «есть» для множественного числа). Не говори «This are my parents» или «These is my parents».",
        },
        {
          type: "note",
          text: "My, his, her. My /maɪ/ — «мой, моя, моё, мои»: my mum, my dad, my parents (слово my не меняется по родам!). His /hɪz/ — «его» (о мужчине, мальчике): his sister, his name. Her /hɜː/ — «её» (о женщине, девочке): her brother, her name. Сравни: This is his sister. — «Это его сестра.» This is her brother. — «Это её брат.»",
        },
        {
          type: "note",
          text: "После This is сразу ставим my / his / her — без артикля a: This is my mum. (не «This is a my mum»). И не путай: This is my friend Tom. — «Это мой друг Том» (знакомим) и He is my friend. — «Он мой друг» (говорим о нём).",
        },
        {
          type: "note",
          text: "Можно совместить представление и рассказ о человеке: This is my mum. She is a doctor. This is my dad. He is a driver. This is my sister. She is a student. This is my friend Tom. He is eleven. Так твой рассказ о семье станет полнее.",
        },
        {
          type: "note",
          text: "Произношение: this /ðɪs/ — звонкий /ð/, язык между зубами, краткое /ɪ/; these /ðiːz/ — долгий /iː/ и звонкий /z/ на конце; my /maɪ/; his /hɪz/; her /hɜː/ (BrE); name /neɪm/. Не говори «зис» с русским «з»: кончик языка должен быть между зубами.",
        },
        {
          type: "quiz",
          title: "Проверь себя: представляю людей",
          questions: [
            {
              prompt: "Как сказать «Это моя мама»?",
              options: ["This is my mum.", "This my mum is.", "It is my mum, this is.", "These is my mum."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Это мои родители»?",
              options: ["This is my parents.", "These are my parents.", "This are my parents.", "These is my parents."],
              correct: 1,
              explain: "О нескольких людях: These are… — «Это…» (множественное число).",
            },
            {
              prompt: "Вставь слово: This is ___ sister. (Это его сестра.)",
              options: ["my", "his", "her", "she"],
              correct: 1,
            },
            {
              prompt: "Вставь слово: ___ name is Anna. (Её зовут Анна.)",
              options: ["His", "Her", "She", "He"],
              correct: 1,
              explain: "Her name — «её имя» (her = её); She name — ошибка, нужно her.",
            },
            {
              prompt: "Какой звук в начале слова this?",
              options: ["/θ/ глухой", "/ð/ звонкий", "/t/", "/z/"],
              correct: 1,
              explain: "this /ðɪs/ — звонкий /ð/, язык между зубами.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори, как представлять людей",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за звуком /ð/ в this и these (язык между зубами, с голосом) и за долгим /iː/ в these.",
          audio: ["This is my mum.", "This is my dad.", "This is my sister Anna.", "This is my brother Tom.", "This is my friend Tom.", "This is my friend Anna.", "These are my parents.", "This is his sister.", "This is her brother.", "Her name is Anna."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь my, his или her",
          kind: "write",
          duration: "~4 мин",
          body: "Заполни пропуски словами my, his или her:\n1. This is ___ mum. (Это моя мама.)\n2. This is ___ sister. (Это его сестра.)\n3. This is ___ brother. (Это её брат.)\n4. ___ name is Anna. (Её зовут Анна.)\n5. This is ___ friend Tom. (Это мой друг Том.)\n6. Tom is my friend. ___ sister is Anna. (Его сестра — Анна.)",
          answer: "1. my — This is my mum.\n2. his — This is his sister.\n3. her — This is her brother.\n4. Her — Her name is Anna.\n5. my — This is my friend Tom.\n6. His — His sister is Anna.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи предложения на английский и проверь себя по ответу.\n1. Это моя мама.\n2. Это мой папа.\n3. Это моя сестра Анна.\n4. Это мой друг Том.\n5. Это мои родители.\n6. Это его сестра.",
          answer: "1. This is my mum.\n2. This is my dad.\n3. This is my sister Anna.\n4. This is my friend Tom.\n5. These are my parents.\n6. This is his sister.",
        },
        {
          id: "speak-1",
          title: "Представь свою семью и друзей",
          kind: "speak",
          duration: "~4 мин",
          body: "Представь воображаемые фотографии вслух, по 3 раза каждую фразу: This is my mum. This is my dad. This is my sister / my brother [имя]. This is my friend [имя]. These are my parents. Если знаешь, добавь профессию: This is my mum. She is a doctor. This is my dad. He is a driver.",
        },
        {
          id: "teacher-1",
          title: "Представь людей преподавателю",
          kind: "teacher",
          duration: "~3 мин",
          body: "Представь преподавателю свою семью или друзей по-английски (можно по воображаемым фото): This is my…, These are my…, He/She is a…. Попроси поправить звук /ð/ в this / these (язык между зубами) и выбор his / her.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 предложений с This is… / These are… о своей семье и друзьях и прочитай их вслух. Через 3 дня повтори разницу my / his / her и this is / these are, составь по два предложения с his и her. Через 7 дней расскажи о семье целиком: представь родных (This is my…) и скажи, кто они по профессии (He/She is a…).",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },
  ],
};
