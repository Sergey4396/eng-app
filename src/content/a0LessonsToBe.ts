// Урок уровня A0 к теме «Глагол be, местоимения и this / that» (slug: "to-be", 9 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const TO_BE_LESSON: A0Lesson = {
  slug: "to-be",
  title: "Урок: глагол be, местоимения и this / that",
  subtitle:
    "Полный курс по теме «Глагол be, местоимения и this / that»: личные местоимения (I, you, he, she, it, we, they), формы am / is / are, утверждения, отрицания (isn't, aren't), вопросы и краткие ответы, сокращённые формы, рассказ о себе с be и указательные слова this / that / these / those. Теория с таблицами и озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "to-be-01",
      title: "Личные местоимения",
      summary:
        "I, you, he, she, it, we, they: перевод, произношение и правила употребления. I всегда с заглавной, you — и «ты», и «вы», he/she — о людях, it — о предметах и животных.",
      blocks: [
        {
          type: "paragraph",
          text: "Местоимение заменяет имя или название предмета: Anna → she, Tom → he, a cat → it, Tom and Anna → they. В английском семь личных местоимений, и их нужно знать наизусть, потому что от них зависит форма глагола be (am / is / are) и все дальнейшие конструкции.",
        },
        {
          type: "table",
          headers: ["Местоимение", "Перевод", "Произношение", "Когда использовать"],
          rows: [
            { cells: ["I", "я", "/aɪ/", "всегда с заглавной буквы; о себе"], audio: ["I"] },
            { cells: ["you", "ты, вы", "/juː/", "и «ты», и «вы» — одно слово"], audio: ["you"] },
            { cells: ["he", "он", "/hiː/", "о мужчине, мальчике"], audio: ["he"] },
            { cells: ["she", "она", "/ʃiː/", "о женщине, девочке"], audio: ["she"] },
            { cells: ["it", "оно, это", "/ɪt/", "о предмете, животном, погоде, времени"], audio: ["it"] },
            { cells: ["we", "мы", "/wiː/", "о себе и других: my family and I → we"], audio: ["we"] },
            { cells: ["they", "они", "/ðeɪ/", "о людях, предметах, животных (мн. число)"], audio: ["they"] },
          ],
        },
        {
          type: "note",
          text: "I — всегда заглавная буква, даже в середине предложения: I am Anna. My friend and I are students. Не пиши «i» строчную: это считается ошибкой.",
        },
        {
          type: "note",
          text: "You — и «ты», и «вы». Английское you не различает фамильярное и вежливое обращение: You are my friend. — «Ты мой друг / Вы мой друг». С глаголом be слово you всегда сочетается с are: You are (не «you is») — даже если ты говоришь одному человеку.",
        },
        {
          type: "note",
          text: "He, she или it? He — о мальчике, мужчине: Tom → he. She — о девочке, женщине: Anna → she. It — о предметах и животных: a book → it, a cat → it. О любимом питомце иногда говорят he или she, если знают его пол, но на уроках и в словарях о животных обычно it.",
        },
        {
          type: "note",
          text: "It в безличных предложениях. О погоде, дне недели и времени по-английски говорят it: It's cold. — «Холодно.» It's Monday. — «Сегодня понедельник.» It's five o'clock. — «Пять часов.»",
        },
        {
          type: "note",
          text: "We и they. «Мы с Томом» — Tom and I → we: Tom and I are friends. — We are friends. «Том и Анна» — Tom and Anna → they: They are friends. «Книги» — books → they: They are books. — «Это книги.»",
        },
        {
          type: "note",
          text: "Произношение: I /aɪ/ — дифтонг «ай»; you /juː/, he /hiː/, she /ʃiː/, we /wiː/ — долгие гласные; it /ɪt/ — краткое /ɪ/; they /ðeɪ/ — начинается со звонкого /ð/ (язык между зубами, с голосом), а не с русского «з» и не с «т».",
        },
        {
          type: "quiz",
          title: "Проверь себя: местоимения",
          questions: [
            {
              prompt: "Какое местоимение означает «они»?",
              options: ["he", "she", "they", "we"],
              correct: 2,
            },
            {
              prompt: "Какое местоимение всегда пишется с заглавной буквы?",
              options: ["he", "I", "she", "we"],
              correct: 1,
            },
            {
              prompt: "Какое местоимение обычно подходит для кошки?",
              options: ["it", "they", "we", "you"],
              correct: 0,
              explain: "О предметах и животных обычно говорят it.",
            },
            {
              prompt: "Как заменить «my mum and I» одним словом?",
              options: ["they", "we", "he", "she"],
              correct: 1,
            },
            {
              prompt: "Что значит you?",
              options: ["только «ты»", "только «вы»", "и «ты», и «вы»", "«они»"],
              correct: 2,
              explain: "you — и «ты», и «вы»; глагол с ним всегда во множественной форме: you are.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори местоимения",
          kind: "listen",
          duration: "~2 мин",
          body: "Нажимай 🔊 и повторяй местоимения по порядку: I, you, he, she, it, we, they. Обрати внимание на they /ðeɪ/ (звонкий /ð/, язык между зубами) и на долгие гласные you /juː/, he /hiː/, she /ʃiː/, we /wiː/.",
          audio: ["I", "you", "he", "she", "it", "we", "they"],
          repeat: "Повтори каждое местоимение 3 раза.",
        },
        {
          id: "write-1",
          title: "Замени имена на местоимения",
          kind: "write",
          duration: "~3 мин",
          body: "Замени существительные подходящими местоимениями (he, she, it, we, they):\n1. Anna → ___\n2. Tom → ___\n3. a cat → ___\n4. Tom and Anna → ___\n5. my mum and I → ___\n6. my dad → ___\n7. a book → ___\n8. my friends → ___",
          answer: "1. Anna → she\n2. Tom → he\n3. a cat → it\n4. Tom and Anna → they\n5. my mum and I → we\n6. my dad → he\n7. a book → it\n8. my friends → they",
        },
        {
          id: "check-1",
          title: "Выбери правильное местоимение",
          kind: "check",
          duration: "~3 мин",
          body: "Вставь подходящее местоимение (I, you, he, she, it, we, they) и проверь себя по ответу.\n1. ___ am a student. (я)\n2. ___ is my mum. (она)\n3. ___ are friends. (мы)\n4. The book is new. ___ is good. (о книге)\n5. My dad is a driver. ___ is thirty. (о папе)\n6. Tom and Anna are students. ___ are from Russia.",
          answer: "1. I am a student.\n2. She is my mum.\n3. We are friends.\n4. It is good. / It's good.\n5. He is thirty. / He's thirty.\n6. They are from Russia. / They're from Russia.",
        },
        {
          id: "speak-1",
          title: "Проговори местоимения и примеры",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори местоимения 3 раза: I, you, he, she, it, we, they. Затем скажи 5 коротких предложений, заменяя имена местоимениями: I'm Anna. He's Tom. She's my mum. It's a cat. We're friends. They're students.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти все 7 местоимений с переводом (I — я, you — ты/вы…). Через 3 дня замени местоимениями 10 слов: Anna, Tom, a cat, a book, my dad, my mum, Tom and Anna, my friends, my family and I, a dog. Через 7 дней повтори правила: I — с заглавной, you — и «ты», и «вы», he/she — о людях, it — о предметах и животных.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-02",
      title: "am / is / are: три формы глагола be",
      summary:
        "I am; he / she / it is; you / we / they are. Таблица форм и сокращений (I'm, he's, she's, it's, you're, we're, they're), почему be нельзя пропустить и почему «Я студент» — это I am a student.",
      blocks: [
        {
          type: "paragraph",
          text: "В русском мы говорим «Я студент» без глагола. В английском так нельзя: нужен глагол-связка be («быть, являться»). В настоящем времени у него три формы: am, is, are — и каждая «дружит» со своими местоимениями: I am, he / she / it is, you / we / they are.",
        },
        {
          type: "table",
          headers: ["Местоимение", "Форма be", "Сокращение", "Пример"],
          rows: [
            { cells: ["I", "am", "I'm /aɪm/", "I am Anna. → I'm Anna."], audio: ["I am.", "I'm Anna."] },
            { cells: ["he", "is", "he's /hiːz/", "He is my friend. → He's my friend."], audio: ["He is.", "He's my friend."] },
            { cells: ["she", "is", "she's /ʃiːz/", "She is a doctor. → She's a doctor."], audio: ["She is.", "She's a doctor."] },
            { cells: ["it", "is", "it's /ɪts/", "It is a cat. → It's a cat."], audio: ["It is.", "It's a cat."] },
            { cells: ["you", "are", "you're /jʊə/ (BrE)", "You are a student. → You're a student."], audio: ["You are.", "You're a student."] },
            { cells: ["we", "are", "we're /wɪə/ (BrE)", "We are from Russia. → We're from Russia."], audio: ["We are.", "We're from Russia."] },
            { cells: ["they", "are", "they're /ðeə/ (BrE)", "They are friends. → They're friends."], audio: ["They are.", "They're friends."] },
          ],
        },
        {
          type: "note",
          text: "Запомни рифмовку: I — am, he / she / it — is, you / we / they — are. В ней нет исключений: если подлежащее I — только am, если he, she или it — только is, если you, we или they — только are.",
        },
        {
          type: "note",
          text: "Be нельзя пропустить. «Я студент» — I am a student. (I'm a student). Нельзя «I student». «Он мой друг» — He is my friend. (He's my friend). Нельзя «He my friend». «Это кошка» — It is a cat. (It's a cat). «Мы из России» — We are from Russia. (We're from Russia).",
        },
        {
          type: "note",
          text: "You → are всегда, даже если это «ты». You are my friend. — «Ты мой друг.» (не «You is my friend»). They → are: They are books. — «Это книги.» He / she / it → is: He is Tom. She is Anna. It is a cat.",
        },
        {
          type: "note",
          text: "Не путай be и have got. It is a cat. — «Это кошка.» (it + is + кто/что). I have got a cat. — «У меня есть кошка.» (have got = «у меня есть»). В русском «есть» может значить и «является», и «имеется» — в английском это разные конструкции.",
        },
        {
          type: "note",
          text: "Произношение: am /æm/ (в беглой речи /əm/), is /ɪz/, are /ɑː/ (BrE; r не читается); I'm /aɪm/, he's /hiːz/, she's /ʃiːz/, it's /ɪts/, you're /jʊə/, we're /wɪə/, they're /ðeə/. В сокращениях апостроф (') показывает, что буква «проглочена»: I am → I'm.",
        },
        {
          type: "quiz",
          title: "Проверь себя: am / is / are",
          questions: [
            {
              prompt: "Какая форма be нужна с he?",
              options: ["am", "is", "are", "be"],
              correct: 1,
            },
            {
              prompt: "Какая форма be нужна с they?",
              options: ["am", "is", "are", "be"],
              correct: 2,
            },
            {
              prompt: "Какая форма be нужна с I?",
              options: ["am", "is", "are", "be"],
              correct: 0,
            },
            {
              prompt: "Выбери правильное предложение.",
              options: ["She are a doctor.", "She is a doctor.", "She a doctor.", "She am a doctor."],
              correct: 1,
            },
            {
              prompt: "Какая форма be нужна с you (в значении «ты»)?",
              options: ["is", "am", "are", "be"],
              correct: 2,
              explain: "you всегда сочетается с are: You are my friend.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори формы be и сокращения",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй: сначала полные формы (I am, he is…), потом примеры с сокращениями (I'm Anna, he's my friend…). Следи за долготой: he's /hiːz/, she's /ʃiːz/.",
          audio: ["I am.", "He is.", "She is.", "It is.", "You are.", "We are.", "They are.", "I'm Anna.", "He's my friend.", "She's a doctor.", "It's a cat.", "You're a student.", "We're from Russia.", "They're friends."],
          repeat: "Повтори каждую фразу 2 раза.",
        },
        {
          id: "write-1",
          title: "Вставь am, is или are",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски глаголом be (am, is или are):\n1. I ___ a student.\n2. She ___ my friend.\n3. It ___ a cat.\n4. We ___ from Russia.\n5. They ___ friends.\n6. You ___ a doctor.\n7. He ___ my brother.\n8. My mum ___ a teacher.\n9. Tom and Anna ___ students.\n10. I ___ from Moscow.",
          answer: "1. am — I am a student.\n2. is — She is my friend.\n3. is — It is a cat.\n4. are — We are from Russia.\n5. are — They are friends.\n6. are — You are a doctor.\n7. is — He is my brother.\n8. is — My mum is a teacher.\n9. are — Tom and Anna are students.\n10. am — I am from Moscow.",
        },
        {
          id: "check-1",
          title: "Выбери правильное предложение",
          kind: "check",
          duration: "~3 мин",
          body: "В каждом пункте выбери грамматически правильное предложение и проверь себя по ответу.\n1. (a) I a student.  (b) I am a student.)\n2. (a) He is my friend.  (b) He my friend.)\n3. (a) It a cat.  (b) It is a cat.)\n4. (a) We from Russia.  (b) We are from Russia.)\n5. (a) You is a student.  (b) You are a student.)\n6. (a) They are friends.  (b) They is friends.)",
          answer: "1. b — I am a student.\n2. a — He is my friend.\n3. b — It is a cat.\n4. b — We are from Russia.\n5. b — You are a student.\n6. a — They are friends.",
        },
        {
          id: "speak-1",
          title: "Проспрягай be вслух",
          kind: "speak",
          duration: "~2 мин",
          body: "Проговори вслух 3 раза: I am, you are, he is, she is, it is, we are, they are. Потом назови сокращённые формы: I'm, you're, he's, she's, it's, we're, they're. Затем составь 5 предложений о себе и других: I am…, He is…, She is…, We are…, They are….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти таблицу: I — am, he / she / it — is, you / we / they — are, и 7 сокращений (I'm, you're, he's, she's, it's, we're, they're). Через 3 дня составь по одному предложению с каждой формой be (I am…, He is…, She is…, It is…, You are…, We are…, They are…) и проверь себя.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-03",
      title: "Утвердительные предложения с be",
      summary:
        "Подлежащее + am / is / are + остальное: I'm a student. She is my friend. It's a cat. We are from Russia. Артикль a с профессией, предлоги from / in / at и порядок слов.",
      blocks: [
        {
          type: "paragraph",
          text: "Утвердительное предложение с be строится по схеме: подлежащее + am / is / are + то, что мы говорим о подлежащем. I'm a student. — «Я студент.» She is my friend. — «Она моя подруга.» It's a cat. — «Это кошка.» We are from Russia. — «Мы из России.» They are doctors. — «Они врачи.»",
        },
        {
          type: "table",
          headers: ["Схема", "Пример", "Перевод"],
          rows: [
            { cells: ["I + am + …", "I'm a student. I'm from Moscow. I'm twenty.", "Я студент. Я из Москвы. Мне двадцать."], audio: ["I'm a student.", "I'm from Moscow.", "I'm twenty."] },
            { cells: ["He / She + is + …", "He's my brother. She's a doctor.", "Он мой брат. Она врач."], audio: ["He's my brother.", "She's a doctor."] },
            { cells: ["It + is + …", "It's a cat. It's cold. It's Monday.", "Это кошка. Холодно. Сегодня понедельник."], audio: ["It's a cat.", "It's cold."] },
            { cells: ["We / You / They + are + …", "We're from Russia. You're a student. They're doctors.", "Мы из России. Ты студент. Они врачи."], audio: ["We're from Russia.", "You're a student.", "They're doctors."] },
            { cells: ["Кто + is + профессия", "My mum is a teacher. My dad is a driver.", "Моя мама — учительница. Мой папа — водитель."], audio: ["My mum is a teacher.", "My dad is a driver."] },
            { cells: ["Кто + is + где / откуда", "He is from Moscow. We are at home. They are in London.", "Он из Москвы. Мы дома. Они в Лондоне."], audio: ["He is from Moscow.", "We are at home."] },
            { cells: ["Кто + is + возраст / состояние", "I'm twenty. I'm fine. She is happy.", "Мне двадцать. Я в порядке. Она счастлива."], audio: ["I'm twenty.", "I'm fine.", "She is happy."] },
          ],
        },
        {
          type: "note",
          text: "Артикль a с профессией и ролью: She is a doctor. He is a teacher. I am a student. My mum is a doctor. Нельзя «She is doctor» или «I am student». А с именем артикль не нужен: I am Anna. He is Tom. (не «a Anna»).",
        },
        {
          type: "note",
          text: "Откуда, где, дома: from — «из» (I'm from Russia. He is from Moscow.); in — «в» (They are in London. We are in Moscow.); at home — «дома» (I'm at home. She is at home.). Не говори «I'm in home» — только at home.",
        },
        {
          type: "note",
          text: "Порядок слов. В утверждении be стоит после подлежащего: My sister is a student. We are from Russia. Если be поставить перед подлежащим (Is my sister a student?), получится вопрос — об этом в разделе 5.",
        },
        {
          type: "note",
          text: "«Мне двадцать лет» — I'm twenty. / I'm twenty years old. (без have). «Я голоден» — I'm hungry. «Я устал(а)» — I'm tired. «Я счастлив(а)» — I'm happy. Все эти фразы строятся с am / is / are, а не без глагола.",
        },
        {
          type: "note",
          text: "Произношение: student /ˈstjuːdnt/, doctor /ˈdɒktə/, teacher /ˈtiːtʃə/, Russia /ˈrʌʃə/, Moscow /ˈmɒskəʊ/, twenty /ˈtwenti/, fine /faɪn/, home /həʊm/, London /ˈlʌndən/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: утверждения с be",
          questions: [
            {
              prompt: "Как сказать «Я студент»?",
              options: ["I student.", "I am a student.", "I am student.", "I a student."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Она моя подруга»?",
              options: ["She my friend.", "She is my friend.", "She are my friend.", "She is a my friend."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Мы из России»?",
              options: ["We from Russia.", "We are from Russia.", "We is from Russia.", "We are of Russia."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Моя мама — врач»?",
              options: ["My mum is doctor.", "My mum is a doctor.", "My mum doctor.", "My mum are a doctor."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Мне двадцать»?",
              options: ["I'm twenty.", "I have twenty.", "I twenty.", "My twenty."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори утверждения с be",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Обрати внимание на am / is / are и на артикль a: I'm a student. She's a doctor. My mum is a teacher.",
          audio: ["I'm a student.", "She is my friend.", "It's a cat.", "We are from Russia.", "They are doctors.", "My mum is a teacher.", "He is from Moscow.", "I'm twenty.", "We are at home.", "It's cold."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Составь предложения из слов",
          kind: "write",
          duration: "~4 мин",
          body: "Расставь слова в правильном порядке и запиши предложения:\n1. a / I'm / student\n2. is / She / friend / my\n3. cat / It's / a\n4. from / We / Russia / are\n5. are / doctors / They\n6. twenty / I'm\n7. is / mum / My / a / teacher",
          answer: "1. I'm a student.\n2. She is my friend. / She's my friend.\n3. It's a cat.\n4. We are from Russia. / We're from Russia.\n5. They are doctors. / They're doctors.\n6. I'm twenty.\n7. My mum is a teacher.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи предложения на английский и проверь себя по ответу.\n1. Я студент.\n2. Она моя подруга.\n3. Это кошка.\n4. Мы из России.\n5. Они врачи.\n6. Мне двадцать.\n7. Он из Москвы.\n8. Я дома.",
          answer: "1. I am a student. / I'm a student.\n2. She is my friend. / She's my friend.\n3. It is a cat. / It's a cat.\n4. We are from Russia. / We're from Russia.\n5. They are doctors. / They're doctors.\n6. I'm twenty.\n7. He is from Moscow. / He's from Moscow.\n8. I'm at home.",
        },
        {
          id: "speak-1",
          title: "Расскажи о себе с be",
          kind: "speak",
          duration: "~3 мин",
          body: "Скажи вслух 3 раза, подставляя свои данные: I'm [имя]. I'm [возраст]. I'm from [страна, город]. I'm Russian. I'm a student. I'm fine. Затем скажи два предложения о другом человеке: He's / She's my friend. He's / She's from….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши 5 предложений о себе с be (I'm…, I'm from…, I'm twenty…) и прочитай их вслух. Через 3 дня составь 6 предложений по схемам: I'm a…, He's…, She's…, It's…, We're…, They're… и повтори правило: артикль a с профессией, но без артикля с именем.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-04",
      title: "Отрицания с be: isn't, aren't, I'm not",
      summary:
        "Be + not: I'm not a teacher. He isn't from London. They aren't at home. Полные и сокращённые формы, почему нет «amn't» и почему нельзя сказать «He not from London».",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы сказать «не», после be ставят частицу not: I am not a teacher. → I'm not a teacher. He is not from London. → He isn't from London. They are not at home. → They aren't at home. Сокращения с not — самые частые в разговорной речи.",
        },
        {
          type: "table",
          headers: ["Утверждение", "Отрицание", "Сокращение", "Пример"],
          rows: [
            { cells: ["I am", "I am not", "I'm not /aɪm nɒt/", "I'm not a teacher. — Я не учитель."], audio: ["I'm not a teacher."] },
            { cells: ["he is", "he is not", "he isn't / he's not", "He isn't from London. — Он не из Лондона."], audio: ["He isn't from London."] },
            { cells: ["she is", "she is not", "she isn't / she's not", "She isn't my sister. — Она не моя сестра."], audio: ["She isn't my sister."] },
            { cells: ["it is", "it is not", "it isn't / it's not", "It isn't a cat. — Это не кошка."], audio: ["It isn't a cat."] },
            { cells: ["you are", "you are not", "you aren't / you're not", "You aren't a student. — Ты не студент."], audio: ["You aren't a student."] },
            { cells: ["we are", "we are not", "we aren't / we're not", "We aren't from London. — Мы не из Лондона."], audio: ["We aren't from London."] },
            { cells: ["they are", "they are not", "they aren't / they're not", "They aren't at home. — Они не дома."], audio: ["They aren't at home."] },
          ],
        },
        {
          type: "note",
          text: "Сокращения. is not = isn't /ˈɪznt/ (или he's not, she's not, it's not). are not = aren't /ɑːnt/ (или you're not, we're not, they're not). А вот с am сокращения «amn't» не существует: только I'm not. Запомни: I'm not a teacher. (не «I amn't», не «I not»).",
        },
        {
          type: "note",
          text: "Порядок слов: подлежащее + be + not: She is not my sister. / She isn't my sister. Нельзя «She not is my sister» и нельзя пропустить be: «He not from London» — ошибка, правильно He isn't from London. / He is not from London.",
        },
        {
          type: "note",
          text: "Полная или сокращённая форма? В разговоре и в обычном письме чаще используют сокращения: He isn't from London. They aren't at home. Полные формы (is not, are not) звучат более официально или подчёркнуто: He is not from London! — «Он вовсе не из Лондона!» Оба варианта правильные.",
        },
        {
          type: "note",
          text: "Не забудь артикль: «Я не учитель» — I'm not a teacher. (a остаётся), «Она не врач» — She isn't a doctor. «Они не студенты» — They aren't students. (множественное число без a).",
        },
        {
          type: "note",
          text: "Произношение: isn't /ˈɪznt/ — ударение на первый слог; aren't /ɑːnt/ (BrE, r не читается); I'm not /aɪm ˈnɒt/ — ударение на not; he's not /hiːz ˈnɒt/; you're not /jʊə ˈnɒt/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: отрицания с be",
          questions: [
            {
              prompt: "Как правильно сократить is not?",
              options: ["isn't", "is'nt", "isnt'", "don't"],
              correct: 0,
            },
            {
              prompt: "Как правильно сократить are not?",
              options: ["aren't", "ar'nt", "isn't", "amn't"],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я не учитель»?",
              options: ["I'm not a teacher.", "I amn't a teacher.", "I not a teacher.", "I don't a teacher."],
              correct: 0,
              explain: "С am используется только I'm not: I'm not a teacher.",
            },
            {
              prompt: "Как сказать «Он не из Лондона»?",
              options: ["He isn't from London.", "He not from London.", "He aren't from London.", "He doesn't from London."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Они не дома»?",
              options: ["They isn't at home.", "They aren't at home.", "They not at home.", "They don't at home."],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори отрицания",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй предложения 3 раза. Следи за ударением: I'm not, isn't, aren't — в отрицании голосом выделяется not.",
          audio: ["I'm not a teacher.", "He isn't from London.", "She isn't my sister.", "It isn't a cat.", "We aren't students.", "They aren't at home.", "You aren't late.", "It's not cold."],
          repeat: "Повтори каждое предложение 3 раза.",
        },
        {
          id: "write-1",
          title: "Сделай предложения отрицательными",
          kind: "write",
          duration: "~4 мин",
          body: "Перепиши предложения в отрицательной форме:\n1. I am a teacher.\n2. He is from London.\n3. She is my sister.\n4. They are at home.\n5. We are students.\n6. It is a cat.\n7. I am twenty.",
          answer: "1. I'm not a teacher.\n2. He isn't from London. / He is not from London.\n3. She isn't my sister. / She is not my sister.\n4. They aren't at home. / They are not at home.\n5. We aren't students. / We are not students.\n6. It isn't a cat. / It is not a cat.\n7. I'm not twenty.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Я не учитель. (a) I not a teacher.  (b) I'm not a teacher.  (c) I amn't a teacher.)\n2. Он не из Лондона. (a) He isn't from London.  (b) He not from London.  (c) He don't from London.)\n3. Они не дома. (a) They not at home.  (b) They aren't at home.  (c) They isn't at home.)\n4. Она не моя сестра. (a) She isn't my sister.  (b) She not my sister.  (c) She don't my sister.)\n5. Я не голоден. (a) I not hungry.  (b) I'm not hungry.  (c) I amn't hungry.)\n6. Это не кошка. (a) It not a cat.  (b) It isn't a cat.  (c) It aren't a cat.)",
          answer: "1. b — I'm not a teacher.\n2. a — He isn't from London.\n3. b — They aren't at home.\n4. a — She isn't my sister.\n5. b — I'm not hungry.\n6. b — It isn't a cat.",
        },
        {
          id: "speak-1",
          title: "Проговори отрицания",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вслух по 3 раза: I'm not a doctor. I'm not from London. He isn't my brother. She isn't a teacher. It isn't a cat. We aren't from the USA. They aren't at home. Затем скажи 3 правдивых отрицания о себе: I'm not a teacher. I'm not from London. I'm not twenty.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день сделай устно отрицательными 5 предложений: I am a teacher. He is from London. She is my sister. They are at home. We are students. Через 3 дня напиши 3 правдивых предложения о себе с I'm not… и одно о друге с isn't…; повтори: is not = isn't, are not = aren't, am not = I'm not (без «amn't»).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-05",
      title: "Вопросы с be: Are you…? Is he…?",
      summary:
        "Be ставится перед подлежащим: Are you a student? Is he your brother? Is it a book? Are they from Russia? Am I late? Вопросительные слова: Where are you from? What's your name? How old are you?",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы задать вопрос с be, глагол ставят ПЕРЕД подлежащим: You are a student. → Are you a student? He is your brother. → Is he your brother? It is a book. → Is it a book? They are from Russia. → Are they from Russia? Вопросы с be произносят с интонацией вверх.",
        },
        {
          type: "table",
          headers: ["Утверждение", "Вопрос", "Перевод"],
          rows: [
            { cells: ["You are a student.", "Are you a student?", "Ты студент?"], audio: ["Are you a student?"] },
            { cells: ["He is your brother.", "Is he your brother?", "Он твой брат?"], audio: ["Is he your brother?"] },
            { cells: ["She is a doctor.", "Is she a doctor?", "Она врач?"], audio: ["Is she a doctor?"] },
            { cells: ["It is a book.", "Is it a book?", "Это книга?"], audio: ["Is it a book?"] },
            { cells: ["They are from Russia.", "Are they from Russia?", "Они из России?"], audio: ["Are they from Russia?"] },
            { cells: ["We are late.", "Are we late?", "Мы опоздали?"], audio: ["Are we late?"] },
            { cells: ["I am late.", "Am I late?", "Я опоздал(а)?"], audio: ["Am I late?"] },
          ],
        },
        {
          type: "note",
          text: "Порядок слов в вопросе: be + подлежащее + остальное: Are you a student? (не «You are a student?» — по правилу нужна перестановка). Is she a doctor? Is it a book? Are they from Russia? Am I late?",
        },
        {
          type: "note",
          text: "Вопросы с вопросительным словом: вопросительное слово + be + подлежащее: Where are you from? — «Откуда ты?» What's your name? (= What is your name?) — «Как тебя зовут?» How old are you? — «Сколько тебе лет?» What colour is it? — «Какого это цвета?» Who is he? — «Кто он?» Не говори «Where you are from?» — be всё равно выходит перед подлежащим.",
        },
        {
          type: "note",
          text: "Am I late? — вопрос о себе: am выходит перед I. Where am I? — «Где я?» Am I OK? — «Со мной всё в порядке?» Это единственный случай, когда am стоит перед подлежащим.",
        },
        {
          type: "note",
          text: "Вопросы с be и вопросы с do не путай: Are you a student? (be) — Yes, I am. Do you like tea? (do + like) — Yes, I do. Если в предложении есть am / is / are, вопрос строится перестановкой; если смысловой глагол (like, live, speak…) — нужен do / does.",
        },
        {
          type: "note",
          text: "Произношение: Are you /ɑː ju/ — в беглой речи /ə jə/; Is he /ɪz i/; Is it /ɪz ɪt/ — слитно /ˈɪzɪt/; вопросы произносят с интонацией вверх. Where /weə/, how /haʊ/, who /huː/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: вопросы с be",
          questions: [
            {
              prompt: "Как спросить «Ты студент?»",
              options: ["You are a student?", "Are you a student?", "Is you a student?", "Am you a student?"],
              correct: 1,
            },
            {
              prompt: "Как спросить «Он твой брат?»",
              options: ["Is he your brother?", "He is your brother?", "Are he your brother?", "Is his your brother?"],
              correct: 0,
            },
            {
              prompt: "Как спросить «Это книга?»",
              options: ["Is it a book?", "It is a book?", "Are it a book?", "Is a book it?"],
              correct: 0,
            },
            {
              prompt: "Как спросить «Откуда ты?»",
              options: ["Where are you from?", "Where you are from?", "Where you from?", "From where you are?"],
              correct: 0,
            },
            {
              prompt: "Как спросить «Я опоздал(а)?»",
              options: ["Am I late?", "Is I late?", "Are I late?", "I am late?"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы с be",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй вопросы 3 раза. Следи за интонацией: голос вверх в конце вопроса; в беглой речи Are you звучит как /ə jə/.",
          audio: ["Are you a student?", "Is he your brother?", "Is she a doctor?", "Is it a book?", "Are they from Russia?", "Am I late?", "Where are you from?", "What's your name?", "How old are you?", "Who is he?"],
          repeat: "Повтори каждый вопрос 3 раза.",
        },
        {
          id: "write-1",
          title: "Преврати утверждения в вопросы",
          kind: "write",
          duration: "~4 мин",
          body: "Перепиши предложения в вопросительной форме:\n1. You are a student.\n2. He is your brother.\n3. She is a doctor.\n4. It is a book.\n5. They are from Russia.\n6. We are late.\n7. I am late.",
          answer: "1. Are you a student?\n2. Is he your brother?\n3. Is she a doctor?\n4. Is it a book?\n5. Are they from Russia?\n6. Are we late?\n7. Am I late?",
        },
        {
          id: "check-1",
          title: "Составь вопрос из слов",
          kind: "check",
          duration: "~4 мин",
          body: "Расставь слова в правильном порядке и запиши вопросы:\n1. you / Are / a student\n2. he / Is / your brother\n3. it / Is / a book\n4. they / Are / from Russia\n5. is / Where / he / from\n6. old / How / are / you\n7. colour / What / is / it\n8. name / What's / your",
          answer: "1. Are you a student?\n2. Is he your brother?\n3. Is it a book?\n4. Are they from Russia?\n5. Where is he from?\n6. How old are you?\n7. What colour is it?\n8. What's your name?",
        },
        {
          id: "speak-1",
          title: "Задай вопросы с be",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори вопросы вслух по 3 раза: Are you a student? Is he your brother? Is she a doctor? Is it a book? Are they from Russia? Am I late? Затем задай другу или воображаемому собеседнику 4 вопроса о нём: Are you from Russia? Are you a student? Are you fine? Are you hungry?",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день преврати в вопросы 5 предложений: You are a student. He is your brother. She is a doctor. They are from Russia. I am late. Через 3 дня задай по 2 вопроса с is, are и am (Is he…? Are you…? Am I…?) и повтори: be ставится перед подлежащим; с вопросительным словом — Where are you from? What's your name? How old are you?",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-06",
      title: "Краткие ответы на вопросы с be",
      summary:
        "Yes, I am. / No, I'm not. Yes, he is. / No, he isn't. Yes, they are. / No, they aren't. Почему нельзя «Yes, I'm» и «Yes, she's», как менять местоимение в ответе (your mum → she, Am I…? → you).",
      blocks: [
        {
          type: "paragraph",
          text: "На вопросы с be отвечают кратко: Yes или No + местоимение + be. Положительный ответ: Yes, I am. — «Да.» Отрицательный: No, I'm not. — «Нет.» В утвердительном кратком ответе сокращать нельзя, а в отрицательном сокращение обычно: Yes, he is. / No, he isn't. Yes, they are. / No, they aren't.",
        },
        {
          type: "table",
          headers: ["Вопрос", "Да", "Нет"],
          rows: [
            { cells: ["Are you a student?", "Yes, I am.", "No, I'm not."], audio: ["Are you a student?", "Yes, I am.", "No, I'm not."] },
            { cells: ["Is he your brother?", "Yes, he is.", "No, he isn't."], audio: ["Is he your brother?", "Yes, he is.", "No, he isn't."] },
            { cells: ["Is she a doctor?", "Yes, she is.", "No, she isn't."], audio: ["Is she a doctor?", "Yes, she is.", "No, she isn't."] },
            { cells: ["Is it a book?", "Yes, it is.", "No, it isn't."], audio: ["Is it a book?", "Yes, it is.", "No, it isn't."] },
            { cells: ["Are you and Tom friends?", "Yes, we are.", "No, we aren't."], audio: ["Are you and Tom friends?", "Yes, we are.", "No, we aren't."] },
            { cells: ["Are they from Russia?", "Yes, they are.", "No, they aren't."], audio: ["Are they from Russia?", "Yes, they are.", "No, they aren't."] },
            { cells: ["Am I late?", "Yes, you are.", "No, you aren't."], audio: ["Am I late?", "Yes, you are.", "No, you aren't."] },
          ],
        },
        {
          type: "note",
          text: "Нельзя сокращать «да»: Yes, I am. (не «Yes, I'm»), Yes, he is. (не «Yes, he's»), Yes, she is. (не «Yes, she's»), Yes, it is. (не «Yes, it's»), Yes, they are. (не «Yes, they're»). А в отрицании сокращение обычно: No, I'm not. No, he isn't. No, they aren't. (Полные формы No, I am not. тоже правильны, но звучат более официально.)",
        },
        {
          type: "note",
          text: "Местоимение в ответе меняется. Вопрос о тебе — отвечаешь I: Are you a student? — Yes, I am. Вопрос о ком-то — заменяешь его местоимением: Is your mum a doctor? — Yes, she is. (your mum = she). Are Tom and Anna students? — Yes, they are. Is your dad at home? — No, he isn't. А на вопрос Am I late? отвечают о тебе: No, you aren't.",
        },
        {
          type: "note",
          text: "Yes, I am. или Yes, I do? На вопросы с be отвечают с be: Are you a student? — Yes, I am. / No, I'm not. На вопросы с do — с do: Do you like tea? — Yes, I do. / No, I don't. Не смешивай: «Yes, I do» на вопрос Are you…? — ошибка.",
        },
        {
          type: "note",
          text: "Произношение и ударение: Yes, I am /jes aɪ ˈæm/ — громче всего am; No, I'm not /nəʊ aɪm ˈnɒt/ — громче not; Yes, he is /jes hiː ˈɪz/; No, she isn't /nəʊ ʃiː ˈɪznt/; Yes, they are /jes ðeɪ ˈɑː/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: краткие ответы",
          questions: [
            {
              prompt: "Как правильно ответить «Да» на Are you a student?",
              options: ["Yes, I'm.", "Yes, I am.", "Yes, I do.", "Yes, you are."],
              correct: 1,
            },
            {
              prompt: "Как правильно ответить «Да» на Is it a book?",
              options: ["Yes, it's.", "Yes, it is.", "Yes, it are.", "Yes, it do."],
              correct: 1,
              explain: "В утвердительном кратком ответе не сокращают: Yes, it is.",
            },
            {
              prompt: "Как правильно ответить «Нет» на Are they from Russia?",
              options: ["No, they don't.", "No, they aren't.", "No, they isn't.", "No, they not."],
              correct: 1,
            },
            {
              prompt: "— Is your mum a teacher? — Да. Выбери ответ.",
              options: ["Yes, she is.", "Yes, he is.", "Yes, it is.", "Yes, she's."],
              correct: 0,
              explain: "your mum = she: Yes, she is. (не Yes, she's.)",
            },
            {
              prompt: "— Am I late? — Нет. Выбери ответ.",
              options: ["No, I'm not.", "No, you aren't.", "No, you isn't.", "No, I amn't."],
              correct: 1,
              explain: "На вопрос Am I…? отвечают о тебе: Yes, you are. / No, you aren't.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори вопросы с краткими ответами",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 2 раза. Следи за ударением в ответах: Yes, I am. / No, I'm not. / Yes, she is. / No, they aren't.",
          audio: ["Are you a student?", "Yes, I am.", "No, I'm not.", "Is he your brother?", "Yes, he is.", "No, he isn't.", "Is she a doctor?", "Yes, she is.", "No, she isn't.", "Is it a book?", "Yes, it is.", "No, it isn't.", "Are they from Russia?", "Yes, they are.", "No, they aren't."],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши краткий ответ",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши краткий ответ на каждый вопрос:\n1. Are you a student? (да)\n2. Is he your brother? (нет)\n3. Is she a doctor? (да)\n4. Is it a book? (нет)\n5. Are they from Russia? (да)\n6. Are you and Tom friends? (нет)\n7. Am I late? (нет)\n8. Is your mum a teacher? (да)",
          answer: "1. Yes, I am.\n2. No, he isn't.\n3. Yes, she is.\n4. No, it isn't.\n5. Yes, they are.\n6. No, we aren't.\n7. No, you aren't.\n8. Yes, she is.",
        },
        {
          id: "check-1",
          title: "Выбери правильный краткий ответ",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Are you a student? (a) Yes, I'm. (b) Yes, I am. (c) Yes, I do.)\n2. Is she a doctor? (a) Yes, she's. (b) Yes, she is. (c) Yes, she does.)\n3. Is it a cat? (a) No, it isn't. (b) No, it not. (c) No, it doesn't.)\n4. Are they from Russia? (a) Yes, they're. (b) Yes, they are. (c) Yes, they is.)\n5. Is he your friend? (a) No, he isn't. (b) No, he not. (c) No, he doesn't.)\n6. Am I late? (a) No, you aren't. (b) No, I'm not. (c) No, you isn't.)",
          answer: "1. b — Yes, I am.\n2. b — Yes, she is.\n3. a — No, it isn't.\n4. b — Yes, they are.\n5. a — No, he isn't.\n6. a — No, you aren't.",
        },
        {
          id: "speak-1",
          title: "Разыграй мини-диалоги",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалоги вслух по 3 раза:\n1. — Are you a student? — Yes, I am.\n2. — Is she a doctor? — No, she isn't. She's a teacher.\n3. — Is it a book? — Yes, it is.\n4. — Are they from Russia? — Yes, they are.\n5. — Am I late? — No, you aren't.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день ответь вслух на 5 вопросов: Are you a student? Is she a doctor? Is it a book? Are they from Russia? Am I late? Через 3 дня задай 5 вопросов с be другу или воображаемому собеседнику и дай краткие ответы; повтори правило: Yes, I am. (не «Yes, I'm»), No, I'm not. / No, he isn't. / No, they aren't.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-07",
      title: "Сокращённые формы: I'm, he's, isn't…",
      summary:
        "I'm, you're, he's, she's, it's, we're, they're; isn't, aren't; I'm not. Апостроф, произношение, it's vs its, you're vs your, they're vs their и когда лучше использовать полные формы.",
      blocks: [
        {
          type: "paragraph",
          text: "В разговорной речи be почти всегда сокращают: I am → I'm, he is → he's, they are → they're, is not → isn't, are not → aren't. Апостроф (') показывает, что гласная «проглочена»: I am → I'm. Полные формы остаются в официальных текстах и когда хочется подчеркнуть мысль.",
        },
        {
          type: "table",
          headers: ["Полная форма", "Сокращение", "Произношение", "Пример"],
          rows: [
            { cells: ["I am", "I'm", "/aɪm/", "I'm Anna."], audio: ["I'm Anna."] },
            { cells: ["you are", "you're", "/jʊə/ (BrE), /jʊr/ (AmE)", "You're my friend."], audio: ["You're my friend."] },
            { cells: ["he is", "he's", "/hiːz/", "He's a doctor."], audio: ["He's a doctor."] },
            { cells: ["she is", "she's", "/ʃiːz/", "She's from Russia."], audio: ["She's from Russia."] },
            { cells: ["it is", "it's", "/ɪts/", "It's a cat."], audio: ["It's a cat."] },
            { cells: ["we are", "we're", "/wɪə/ (BrE)", "We're students."], audio: ["We're students."] },
            { cells: ["they are", "they're", "/ðeə/ (BrE)", "They're friends."], audio: ["They're friends."] },
            { cells: ["is not", "isn't", "/ˈɪznt/", "He isn't from London."], audio: ["He isn't from London."] },
            { cells: ["are not", "aren't", "/ɑːnt/ (BrE)", "They aren't at home."], audio: ["They aren't at home."] },
            { cells: ["am not", "I'm not", "/aɪm nɒt/", "I'm not a teacher."], audio: ["I'm not a teacher."] },
          ],
        },
        {
          type: "note",
          text: "Апостроф — обязателен. I'm, you're, he's, she's, it's, we're, they're, isn't, aren't — во всех сокращениях есть апостроф ('). Без апострофа получаются либо ошибки (im, youre, hes, shes, theyre), либо другие слова: its — «его, её» (о предмете или животном), were — «были» (прошедшее время от be). Особенно следи за парой were / we're: were — «были», а we're = we are — «мы есть».",
        },
        {
          type: "note",
          text: "It's или its? It's (с апострофом) = it is: It's a cat. — «Это кошка.» Its (без апострофа) = «его, её» (о предмете или животном): Its name is Rex. — «Её зовут Рекс» (о собаке). Похожие пары: you're = you are («ты / вы») — your = «твой / ваш»; they're = they are («они») — their = «их». Звучат одинаково, но пишутся по-разному.",
        },
        {
          type: "note",
          text: "He's got… Встречалось в уроке «Семья»: He's got a sister. = He has got a sister. («У него есть сестра»). Здесь 's = has, а не is — смотри на слово после: если после 's стоит got → has got; если существительное или прилагательное → is: He's a doctor. She's happy.",
        },
        {
          type: "note",
          text: "Когда полные формы? В официальном письме, документе, на экзамене — лучше I am, he is, they are, is not и т.д. В разговоре, в мессенджере, в неформальной переписке — сокращения. В отрицательном ответе No, I'm not. сокращение обычно; в положительном кратком ответе Yes, I am. — наоборот, не сокращают.",
        },
        {
          type: "note",
          text: "Произношение: I'm /aɪm/, he's /hiːz/, she's /ʃiːz/, it's /ɪts/, you're /jʊə/, we're /wɪə/, they're /ðeə/, isn't /ˈɪznt/, aren't /ɑːnt/ — в британском варианте r в you're, we're, they're, aren't не читается.",
        },
        {
          type: "quiz",
          title: "Проверь себя: сокращения",
          questions: [
            {
              prompt: "Как сократить she is?",
              options: ["she's", "shes'", "she're", "she'll"],
              correct: 0,
            },
            {
              prompt: "Как сократить are not?",
              options: ["aren't", "isn't", "amn't", "are'nt"],
              correct: 0,
            },
            {
              prompt: "Как правильно сократить I am not?",
              options: ["I'm not", "I amn't", "I not", "I don't"],
              correct: 0,
            },
            {
              prompt: "Что означает you're?",
              options: ["ты / вы (you are)", "твой / ваш (your)", "они (they are)", "ты имеешь (you have)"],
              correct: 0,
            },
            {
              prompt: "Как правильно пишется «Это кошка»?",
              options: ["Its a cat.", "It's a cat.", "It is cat.", "Is a cat."],
              correct: 1,
              explain: "It's = It is: It's a cat. (Its без апострофа — «её / его», о предмете или животном.)",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори сокращённые формы",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за краткими звуками: I'm /aɪm/, it's /ɪts/, they're /ðeə/, isn't /ˈɪznt/.",
          audio: ["I'm Anna.", "You're my friend.", "He's a doctor.", "She's from Russia.", "It's a cat.", "We're students.", "They're friends.", "He isn't from London.", "They aren't at home.", "I'm not a teacher."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Напиши сокращённую форму",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши сокращённую форму:\n1. I am → ___\n2. you are → ___\n3. he is → ___\n4. she is → ___\n5. it is → ___\n6. we are → ___\n7. they are → ___\n8. is not → ___\n9. are not → ___\n10. I am not → ___",
          answer: "1. I'm\n2. you're\n3. he's\n4. she's\n5. it's\n6. we're\n7. they're\n8. isn't\n9. aren't\n10. I'm not",
        },
        {
          id: "check-1",
          title: "Раскрой сокращения",
          kind: "check",
          duration: "~3 мин",
          body: "Напиши полную форму каждого сокращения и проверь себя по ответу.\n1. It's → ___\n2. He's → ___\n3. You're → ___\n4. We're → ___\n5. They're → ___\n6. She isn't → ___\n7. They aren't → ___\n8. I'm not → ___",
          answer: "1. It is\n2. He is\n3. You are\n4. We are\n5. They are\n6. She is not\n7. They are not\n8. I am not",
        },
        {
          id: "check-2",
          title: "You're или your? It's или its?",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильное слово (с апострофом или без) и проверь себя по ответу.\n1. (You're / Your) my friend. (Ты мой друг.)\n2. (It's / Its) a cat. (Это кошка.)\n3. (They're / Their) from Russia. (Они из России.)\n4. (He's / His) a doctor. (Он врач.)\n5. (She's / Her) a student. (Она студентка.)\n6. (We're / Our) friends. (Мы друзья.)",
          answer: "1. You're my friend. (You're = You are)\n2. It's a cat. (It's = It is)\n3. They're from Russia. (They're = They are)\n4. He's a doctor. (He's = He is)\n5. She's a student. (She's = She is)\n6. We're friends. (We're = We are)",
        },
        {
          id: "speak-1",
          title: "Прочитай сокращения вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Прочитай вслух по 3 раза: I'm Anna. You're my friend. He's a doctor. She's from Russia. It's a cat. We're students. They're friends. He isn't from London. They aren't at home. I'm not a teacher. Старайся произносить сокращения быстро и слитно, как в живой речи.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 7 сокращений с be (I'm, you're, he's, she's, it's, we're, they're) и 3 отрицательных (isn't, aren't, I'm not). Через 3 дня раскрой в полную форму 6 сокращений (It's, He's, You're, We're, They're, She isn't) и повтори пары: it's — its, you're — your, they're — their.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-08",
      title: "Говорю о себе с be",
      summary:
        "I'm Anna. / I'm twenty-five. / I'm from Russia. / I'm Russian. / I'm a student. / I'm fine. / I'm tired. — готовые фразы о себе и мини-рассказ из 6–7 предложений.",
      blocks: [
        {
          type: "paragraph",
          text: "Теперь соберём всё, что ты знаешь о себе, в короткий рассказ. Каждое предложение строится по одной схеме: I'm (I am) + что-то о себе. I'm Anna. — «Я Анна.» I'm twenty-five. — «Мне двадцать пять». I'm from Russia. — «Я из России.» I'm a student. — «Я студент(ка).» I'm fine. — «Я в порядке.»",
        },
        {
          type: "table",
          headers: ["Фраза", "Перевод", "О чём"],
          rows: [
            { cells: ["I'm Anna. / My name is Anna.", "Я Анна. / Меня зовут Анна.", "имя"], audio: ["I'm Anna.", "My name is Anna."] },
            { cells: ["I'm twenty-five.", "Мне двадцать пять.", "возраст"], audio: ["I'm twenty-five."] },
            { cells: ["I'm from Russia. / I'm from Moscow.", "Я из России. / Я из Москвы.", "откуда ты"], audio: ["I'm from Russia.", "I'm from Moscow."] },
            { cells: ["I'm Russian.", "Я русский / русская.", "национальность"], audio: ["I'm Russian."] },
            { cells: ["I'm a student.", "Я студент / студентка.", "кто ты по роли или профессии"], audio: ["I'm a student."] },
            { cells: ["I'm fine. / I'm OK.", "Я в порядке. / Всё нормально.", "как дела"], audio: ["I'm fine.", "I'm OK."] },
            { cells: ["I'm tired. / I'm happy.", "Я устал(а). / Я счастлив(а).", "состояние"], audio: ["I'm tired.", "I'm happy."] },
            { cells: ["I'm hungry. / I'm thirsty.", "Я хочу есть. / Я хочу пить.", "состояние"], audio: ["I'm hungry.", "I'm thirsty."] },
          ],
        },
        {
          type: "note",
          text: "Be обязателен в каждой фразе: I'm fine. (не «I fine»), I'm twenty-five. (не «I twenty-five»), I'm from Russia. (не «I from Russia»), I'm a student. (не «I student»).",
        },
        {
          type: "note",
          text: "Где нужен артикль a, а где нет. I'm a student. I'm a teacher. I'm a doctor. — профессия/роль → a. Но: I'm Anna. (имя — без a), I'm twenty-five. (возраст — без a), I'm from Russia. (страна — без a), I'm Russian. (национальность — без a), I'm fine. (состояние — без a).",
        },
        {
          type: "note",
          text: "Предлоги: from — «из» (I'm from Moscow.); in — «в» (I'm in Moscow. — «Я в Москве.»); at home — «дома» (I'm at home. — «Я дома.»). И ещё: I'm Russian. — «Я русский / русская» — форма не зависит от пола.",
        },
        {
          type: "note",
          text: "Как ответить на How are you? — I'm fine, thanks. And you? На What's your name? — I'm Anna. / My name is Anna. На How old are you? — I'm twenty-five. На Where are you from? — I'm from Russia. На What do you do? — I'm a student.",
        },
        {
          type: "note",
          text: "Образец мини-рассказа (7 предложений): I'm Anna. I'm twenty-five. I'm from Russia. I'm from Moscow. I'm Russian. I'm a student. I'm fine. — Прочитай его вслух 2–3 раза, а потом замени детали на свои.",
        },
        {
          type: "note",
          text: "Произношение: twenty-five /ˌtwenti ˈfaɪv/, from /frɒm/ (в беглой речи /frəm/), Russia /ˈrʌʃə/, Russian /ˈrʌʃən/, student /ˈstjuːdnt/, tired /ˈtaɪəd/, hungry /ˈhʌŋɡri/, thirsty /ˈθɜːsti/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: рассказ о себе",
          questions: [
            {
              prompt: "Как сказать «Мне двадцать пять»?",
              options: ["I'm twenty-five.", "I twenty-five.", "I have twenty-five.", "I'm twenty-five years."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я из России»?",
              options: ["I'm from Russia.", "I from Russia.", "I'm of Russia.", "I'm in Russia."],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я студент»?",
              options: ["I'm student.", "I'm a student.", "I student.", "I'm a students."],
              correct: 1,
            },
            {
              prompt: "Как сказать «Я в порядке»?",
              options: ["I'm fine.", "I fine.", "I'm a fine.", "I am fine?"],
              correct: 0,
            },
            {
              prompt: "Как сказать «Я дома»?",
              options: ["I'm at home.", "I'm in home.", "I'm home at.", "I'm from home."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о себе",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза, подставляя свои данные (имя, возраст, город).",
          audio: ["I'm Anna.", "I'm twenty-five.", "I'm from Russia.", "I'm from Moscow.", "I'm Russian.", "I'm a student.", "I'm fine.", "I'm OK.", "I'm tired.", "I'm happy.", "I'm hungry.", "I'm thirsty."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Расскажи о себе письменно",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши в тетради 6–7 предложений о себе с глаголом be: имя, возраст, откуда ты, национальность, кто ты (студент / ученик / …), как дела. Затем прочитай рассказ вслух 2 раза.",
          answer: "Пример: I'm Sergey. I'm twenty-five. I'm from Russia. I'm from Moscow. I'm Russian. I'm a student. I'm fine.\n\nЗамени имя, возраст, город и профессию на свои.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи фразы на английский и проверь себя по ответу.\n1. Я Анна.\n2. Мне двадцать пять.\n3. Я из России.\n4. Я русский / русская.\n5. Я студент / студентка.\n6. Я в порядке.\n7. Я устал(а).\n8. Я хочу есть.",
          answer: "1. I'm Anna.\n2. I'm twenty-five.\n3. I'm from Russia.\n4. I'm Russian.\n5. I'm a student.\n6. I'm fine. / I'm OK.\n7. I'm tired.\n8. I'm hungry.",
        },
        {
          id: "speak-1",
          title: "Расскажи о себе вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Расскажи о себе 6–7 предложениями (по заданию выше) вслух, повтори 3 раза, не подглядывая в тетрадь. Потом ответь на вопросы: What's your name? How old are you? Where are you from? What do you do? How are you? — I'm fine, thanks.",
        },
        {
          id: "teacher-1",
          title: "Расскажи преподавателю о себе",
          kind: "teacher",
          duration: "~3 мин",
          body: "Расскажи преподавателю о себе 6–7 предложениями с глаголом be (I'm…, I'm from…, I'm a…) и ответь на его/её вопросы. Попроси поправить пропущенный am / is / are и артикль a перед профессией.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~3 мин за подход",
          body: "Через 1 день расскажи о себе 6 предложениями вслух без подсказки. Через 3 дня напиши рассказ о друге: He's / She's…, He's from…, He's a… и прочитай вслух. Через 7 дней расскажи о себе преподавателю или другу и повтори: am / is / are нельзя пропускать; с профессией — a (I'm a student), с именем, возрастом, страной и состоянием — без a.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "to-be-09",
      title: "This / that: «этот» рядом и «тот» вдали",
      summary:
        "This is a pen. — «Это ручка (вот она).» That is a car. — «То — машина (вон там).» These are my books. Those are cars. Разница this / that / these / those и произношение /ð/.",
      blocks: [
        {
          type: "paragraph",
          text: "Указательные слова помогают показать, о каком предмете речь. This /ðɪs/ — «этот, эта, это» (предмет рядом): This is a pen. — «Это ручка (вот она).» That /ðæt/ — «тот, та, то» (предмет вдали): That is a car. — «То — машина (вон там).» Для нескольких предметов: these /ðiːz/ — «эти» (рядом), those /ðəʊz/ — «те» (вдали).",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Когда", "Пример"],
          rows: [
            { cells: ["this /ðɪs/", "этот, эта, это", "один предмет рядом", "This is a pen. — Это ручка."], audio: ["This is a pen."] },
            { cells: ["that /ðæt/", "тот, та, то", "один предмет вдали", "That is a car. — То — машина."], audio: ["That is a car."] },
            { cells: ["these /ðiːz/", "эти", "несколько предметов рядом", "These are my books. — Это мои книги."], audio: ["These are my books."] },
            { cells: ["those /ðəʊz/", "те", "несколько предметов вдали", "Those are cars. — То — машины."], audio: ["Those are cars."] },
          ],
        },
        {
          type: "note",
          text: "This / that — с is, these / those — с are: This is a pen. That is a car. These are pens. Those are cars. Не говори «These is pens» или «Those are car».",
        },
        {
          type: "note",
          text: "В ответе на What's this? / What's that? обычно говорят It's…: What's this? — It's a pen. What's that? — It's a car. (This is a pen. / That is a car. — тоже правильные полные предложения, когда ты сам(а) показываешь на предмет.)",
        },
        {
          type: "note",
          text: "This is… для знакомства с людьми: This is my mum. — «Это моя мама.» This is my friend Tom. — «Это мой друг Том.» Если людей несколько — These are my parents. / These are my friends. (мы уже встречали это в уроке «Семья»).",
        },
        {
          type: "note",
          text: "This или these? This /ðɪs/ — краткое /ɪ/ и глухой /s/ в конце: «один предмет». These /ðiːz/ — долгий /iː/ и звонкий /z/ в конце: «несколько предметов». That /ðæt/ — с широким /æ/. Those /ðəʊz/ — с дифтонгом /əʊ/ и звонким /z/.",
        },
        {
          type: "note",
          text: "Произношение /ð/: this, that, these, those начинаются со звонкого /ð/ — кончик языка между зубами, с голосом. Не «зис» (с русским «з»), не «дис» и не «тис».",
        },
        {
          type: "quiz",
          title: "Проверь себя: this / that / these / those",
          questions: [
            {
              prompt: "Как сказать «Это ручка» (о ручке рядом)?",
              options: ["This is a pen.", "That is a pen.", "These is a pen.", "This are a pen."],
              correct: 0,
            },
            {
              prompt: "Как сказать «То — машины» (вдали)?",
              options: ["Those are cars.", "These are cars.", "That are cars.", "Those is cars."],
              correct: 0,
            },
            {
              prompt: "Что значит these?",
              options: ["этот", "эти", "тот", "те"],
              correct: 1,
            },
            {
              prompt: "Какой звук в начале слова this?",
              options: ["/θ/ глухой", "/ð/ звонкий", "/t/", "/z/"],
              correct: 1,
            },
            {
              prompt: "Вставь слово: ___ are my friends. (рядом, несколько)",
              options: ["This", "That", "These", "It"],
              correct: 2,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори this / that / these / those",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за звуком /ð/ в начале this, that, these, those (язык между зубами, с голосом) и за долгим /iː/ в these.",
          audio: ["This is a pen.", "That is a car.", "This is my mum.", "That is my dad.", "These are my books.", "Those are cars.", "What's this?", "What's that?", "These are my friends.", "Those are my books."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь this, that, these или those",
          kind: "write",
          duration: "~3 мин",
          body: "Вставь подходящее слово (this / that — один предмет; these / those — несколько; рядом / вдали):\n1. ___ is a pen. (рядом, один)\n2. ___ is a car. (вдали, один)\n3. ___ are my books. (рядом, несколько)\n4. ___ are cars. (вдали, несколько)\n5. ___ is my mum. (представляем рядом)\n6. ___ are my friends. (рядом, несколько)",
          answer: "1. This is a pen.\n2. That is a car.\n3. These are my books.\n4. Those are cars.\n5. This is my mum.\n6. These are my friends.",
        },
        {
          id: "check-1",
          title: "Выбери правильное слово",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильное слово и проверь себя по ответу.\n1. (This / These) is a pen.\n2. (That / Those) are cars.\n3. (This / These) are my books.\n4. (That / Those) is a car.\n5. (This / These) is my friend Tom.\n6. (That / Those) are my parents.",
          answer: "1. This is a pen.\n2. Those are cars.\n3. These are my books.\n4. That is a car.\n5. This is my friend Tom.\n6. Those are my parents.",
        },
        {
          id: "speak-1",
          title: "Покажи на предметы: this или that",
          kind: "speak",
          duration: "~3 мин",
          body: "Покажи на предметы рядом и скажи: This is a… / These are…. Потом представь, что предметы вдали: That is a… / Those are…. Проговори по 3 раза: This is a pen. That is a car. These are my books. Those are cars. This is my mum. These are my friends.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по 2 предложения с this, that, these, those (This is a…, That is a…, These are…, Those are…) и проверь себя. Через 3 дня составь 5 предложений о предметах вокруг: 2 с this / these (рядом) и 3 с that / those (вдали) и повтори: this / that + is, these / those + are.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },
  ],
};
