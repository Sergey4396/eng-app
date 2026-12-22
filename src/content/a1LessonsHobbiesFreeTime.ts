// Урок A1 · Тема «Хобби и свободное время» (hobbies-free-time).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const HOBBIES_FREE_TIME_LESSON: CourseLesson = {
  slug: "hobbies-free-time",
  title: "Хобби и свободное время",
  subtitle:
    "Учимся рассказывать о хобби и спорте: play / go / do, can и умения, like / love / enjoy / hate + -ing, Present Simple и Present Continuous, приглашения и сообщение о своём увлечении.",
  sections: [
    {
      itemId: "a1-hobbies-free-time-01",
      title: "Хобби, игры и виды спорта",
      summary: "Называем занятия и увлечения по-английски: drawing, dancing, singing, chess, football, swimming, cycling.",
      blocks: [
        p(
          "Хобби и увлечения по-английски часто называют словами с окончанием -ing: drawing (рисование), dancing (танцы), singing (пение), swimming (плавание), cycling (езда на велосипеде). Это слова-названия занятий, и они помогают ответить на вопрос What's your hobby?",
        ),
        table(
          ["Занятие", "По-английски", "Пример"],
          [
            { cells: ["Рисование", "drawing", "Drawing is my favourite hobby."], audio: ["drawing"] },
            { cells: ["Танцы", "dancing", "She loves dancing."], audio: ["dancing"] },
            { cells: ["Пение", "singing", "Singing makes me happy."], audio: ["singing"] },
            { cells: ["Фотография", "photography", "My hobby is photography."], audio: ["photography"] },
            { cells: ["Шахматы", "chess", "I play chess with my dad."], audio: ["chess"] },
            { cells: ["Компьютерные игры", "computer games", "I play computer games."], audio: ["computer games"] },
          ],
        ),
        table(
          ["Спорт", "По-английски", "Перевод"],
          [
            { cells: ["⚽", "football", "футбол"], audio: ["football"] },
            { cells: ["🏀", "basketball", "баскетбол"], audio: ["basketball"] },
            { cells: ["🎾", "tennis", "теннис"], audio: ["tennis"] },
            { cells: ["🏐", "volleyball", "волейбол"], audio: ["volleyball"] },
            { cells: ["🏊", "swimming", "плавание"], audio: ["swimming"] },
            { cells: ["🚴", "cycling", "езда на велосипеде"], audio: ["cycling"] },
            { cells: ["⛸️", "skating", "катание на коньках"], audio: ["skating"] },
            { cells: ["⛷️", "skiing", "катание на лыжах"], audio: ["skiing"] },
            { cells: ["🥋", "karate", "карате"], audio: ["karate"] },
            { cells: ["🧘", "yoga", "йога"], audio: ["yoga"] },
          ],
        ),
        note(
          "Слово hobby во множественном числе — hobbies: y после согласной меняется на -ies. А названия занятий с -ing не меняются: drawing, swimming, cycling.",
        ),
        quiz(
          [
            q("Как по-английски «шахматы»?", ["chess", "dancing", "skating", "tennis"], 0, "chess /tʃes/ — шахматы."),
            q(
              "Как правильно сказать «Моё хобби — рисование»?",
              ["My hobby is drawing.", "My hobby drawing.", "My hobby is draw.", "My hobby are drawing."],
              0,
              "После is название занятия ставим с -ing: My hobby is drawing.",
            ),
            q("Что из этого — НЕ вид спорта?", ["football", "swimming", "guitar", "tennis"], 2, "guitar — музыкальный инструмент, а не спорт."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и назови хобби",
          "listen",
          "~2 мин",
          "Послушай 4 сообщения и запиши, о каком хобби говорит каждый.",
          {
            audio: [
              "I draw pictures every day. I love drawing.",
              "I dance at school. Dancing is my hobby.",
              "I sing in a music club. I love singing.",
              "I take photos of my friends. My hobby is photography.",
            ],
            answer: "1. drawing\n2. dancing\n3. singing\n4. photography",
          },
        ),
        task(
          "write-1",
          "Напиши занятия по-английски",
          "write",
          "~3 мин",
          "Переведи слова на английский и запиши в тетрадь:\n1. рисование\n2. танцы\n3. пение\n4. шахматы\n5. плавание\n6. футбол",
          { answer: "1. drawing\n2. dancing\n3. singing\n4. chess\n5. swimming\n6. football" },
        ),
        task(
          "speak-1",
          "Назови свои любимые занятия",
          "speak",
          "~2 мин",
          "Проговори 3–4 предложения о том, что тебе нравится делать в свободное время. Послушай образец.",
          { audio: ["I like drawing and singing.", "In my free time I play football and chess.", "My friend loves photography."] },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-02",
      title: "Play / go / do: как говорить о спорте",
      summary: "Различаем три глагола: play football и play chess, go swimming и go cycling, do karate и do yoga.",
      blocks: [
        p(
          "В английском нельзя сказать «делать футбол» или «играть плавание». С разными занятиями используются разные глаголы: play, go или do. Выбор зависит от вида спорта или увлечения.",
        ),
        table(
          ["Глагол", "С чем используем", "Примеры"],
          [
            ["play", "игры с мячом, настольные и компьютерные игры", "play football, play basketball, play tennis, play volleyball, play chess, play computer games"],
            ["go", "занятия с -ing (как будто «ходить» куда-то)", "go swimming, go cycling, go skating, go skiing"],
            ["do", "единоборства и гимнастика", "do karate, do yoga"],
          ],
        ),
        note(
          "Запомни разницу: play football — играть в футбол (с мячом), но play the guitar — играть на гитаре (с музыкальным инструментом артикль the нужен). А в спорте артикль не ставим: play tennis, play chess.",
        ),
        list([
          "I play football with my friends. — Я играю в футбол с друзьями.",
          "We go swimming on Sundays. — Мы ходим плавать по воскресеньям.",
          "She does yoga every morning. — Она занимается йогой каждое утро.",
          "He goes cycling in the park. — Он катается на велосипеде в парке.",
        ]),
        quiz(
          [
            q("I ___ football with my friends.", ["play", "go", "do", "make"], 0, "Игры с мячом → play: play football."),
            q("My sister ___ swimming every Sunday.", ["plays", "goes", "does", "go"], 1, "Занятия на -ing → go; с she глагол go → goes."),
            q("They ___ karate on Mondays.", ["play", "go", "do", "make"], 2, "Единоборства и гимнастика → do: do karate."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь play, go или do",
          "write",
          "~3 мин",
          "Запиши словосочетания, вставляя play, go или do:\n1. ___ football\n2. ___ swimming\n3. ___ karate\n4. ___ chess\n5. ___ cycling\n6. ___ yoga\n7. ___ tennis\n8. ___ skating",
          {
            answer: "1. play football\n2. go swimming\n3. do karate\n4. play chess\n5. go cycling\n6. do yoga\n7. play tennis\n8. go skating",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении неверный глагол. Исправь его:\n1. I go football on Saturdays.\n2. She plays swimming every Sunday.\n3. They do tennis at school.\n4. He go karate on Mondays.\n5. We play yoga in the morning.",
          {
            answer:
              "1. I play football on Saturdays.\n2. She goes swimming every Sunday.\n3. They play tennis at school.\n4. He does karate on Mondays.\n5. We do yoga in the morning.",
          },
        ),
        task(
          "speak-1",
          "Расскажи, каким спортом ты занимаешься",
          "speak",
          "~2 мин",
          "Проговори 3 предложения с play, go и do о том, чем ты занимаешься и когда. Послушай образец.",
          {
            audio: [
              "I play football on Saturdays.",
              "I go swimming on Sundays.",
              "I do karate on Mondays.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-03",
      title: "Can / can't: умения и вопросы о них",
      summary: "Говорим, что умеем и не умеем: I can ride a bike. She can't skate. Can you play the guitar?",
      blocks: [
        p(
          "Глагол can показывает умение. После can глагол всегда стоит в начальной форме — без to и без окончания -s. Отрицание can't значит «не умею», а вопрос начинается с Can.",
        ),
        table(
          ["Тип предложения", "Пример", "Перевод"],
          [
            ["Утверждение", "I can ride a bike. She can dance.", "Я умею кататься на велосипеде. Она умеет танцевать."],
            ["Отрицание", "I can't skate. He can't play the guitar.", "Я не умею кататься на коньках. Он не умеет играть на гитаре."],
            ["Вопрос", "Can you play the guitar?", "Ты умеешь играть на гитаре?"],
            ["Короткий ответ", "Yes, I can. / No, I can't.", "Да, умею. / Нет, не умею."],
          ],
        ),
        note(
          "Can't = cannot /ˈkænɒt/, произносится /kɑːnt/. В вопросах о музыке не забывай артикль the: Can you play the guitar? Can she play the piano?",
        ),
        list([
          "I can ride a bike. — Я умею кататься на велосипеде.",
          "She can't skate. — Она не умеет кататься на коньках.",
          "Can you play the guitar? — Yes, I can. / No, I can't.",
          "What can you do? — I can swim and dance.",
        ]),
        quiz(
          [
            q("Can you ___ the guitar?", ["play", "plays", "to play", "playing"], 0, "После can глагол в начальной форме: Can you play…?"),
            q("— Can she skate? — No, she ___.", ["can't", "doesn't", "isn't", "not"], 0, "Короткий ответ на вопрос с can: No, she can't."),
            q(
              "Какое предложение об умениях написано без ошибки?",
              ["I can to swim.", "I can swims.", "I can swim.", "I cans swim."],
              2,
              "После can — глагол без to и без -s.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь can или can't",
          "write",
          "~2 мин",
          "Запиши предложения, вставляя can или can't:\n1. A fish ___ swim, but it ___ fly.\n2. I ___ ride a bike. (умею)\n3. She ___ skate. (не умеет)\n4. ___ you play the guitar? — Yes, I can.\n5. He ___ play chess. He is only two.",
          { answer: "1. can, can't\n2. can\n3. can't\n4. Can\n5. can't" },
        ),
        task(
          "write-2",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. you / swim / can ?\n2. she / skate / can ?\n3. they / play the guitar / can ?\n4. what / you / can / do ?",
          {
            answer: "1. Can you swim?\n2. Can she skate?\n3. Can they play the guitar?\n4. What can you do?",
          },
        ),
        task(
          "speak-1",
          "Расскажи, что ты умеешь и не умеешь",
          "speak",
          "~2 мин",
          "Назови 3 вещи, которые ты умеешь делать (I can…), и 2, которые не умеешь (I can't…). Послушай образец.",
          { audio: ["I can swim and ride a bike.", "I can dance well.", "I can't skate. I can't play the guitar."] },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-04",
      title: "Like / love / enjoy / hate + -ing",
      summary: "Говорим о вкусах: I like playing computer games. He loves swimming. I hate running.",
      blocks: [
        p(
          "Чтобы сказать, что нам нравится или не нравится делать, используем like, love, enjoy и hate. После них глагол ставим с окончанием -ing: I like playing computer games. I hate running.",
        ),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            { cells: ["like", "нравится", "I like playing computer games."], audio: ["like"] },
            { cells: ["love", "очень нравится, обожаю", "He loves swimming."], audio: ["love"] },
            { cells: ["enjoy", "получать удовольствие", "I enjoy drawing."], audio: ["enjoy"] },
            { cells: ["hate", "ненавидеть, терпеть не могу", "I hate running in the morning."], audio: ["hate"] },
          ],
        ),
        note(
          "После like, love, enjoy и hate глагол всегда с -ing. Нельзя сказать I like play football. Правильно: I like playing football. После enjoy нельзя ставить to: I enjoy drawing.",
        ),
        list([
          "I like playing computer games. — Мне нравится играть в компьютерные игры.",
          "She loves singing. — Она обожает петь.",
          "He enjoys going swimming. — Ему нравится ходить плавать.",
          "They hate getting up early. — Они ненавидят рано вставать.",
        ]),
        quiz(
          [
            q("I like ___ computer games.", ["play", "playing", "to playing", "plays"], 1, "После like — глагол с -ing: playing."),
            q("He ___ swimming.", ["love", "loves", "loving", "is love"], 1, "He → loves; после love — глагол с -ing: swimming."),
            q(
              "She ___ drawing, but she hates singing.",
              ["enjoy", "enjoys", "enjoying", "is enjoy"],
              1,
              "She → enjoys; после enjoy — глагол с -ing: drawing.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки с помощью -ing",
          "write",
          "~3 мин",
          "Поставь глагол в форму с -ing:\n1. I like ___ (play) computer games.\n2. He loves ___ (swim).\n3. She enjoys ___ (draw) animals.\n4. I hate ___ (run) in the morning.\n5. We love ___ (dance).",
          {
            answer: "1. playing\n2. swimming\n3. drawing\n4. running\n5. dancing",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I like play football.\n2. She enjoy singing.\n3. He loves swim.\n4. They hates running.\n5. We like to drawing.",
          {
            answer:
              "1. I like playing football.\n2. She enjoys singing.\n3. He loves swimming.\n4. They hate running.\n5. We like drawing.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своих вкусах",
          "speak",
          "~2 мин",
          "Составь по одному предложению с like, love, enjoy и hate о своих занятиях. Послушай образец.",
          {
            audio: [
              "I like playing computer games.",
              "I love swimming.",
              "I enjoy drawing.",
              "I hate running.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-05",
      title: "Present Simple и Present Continuous",
      summary: "Различаем, что мы делаем обычно (I usually play football on Saturday) и что делаем сейчас (Look! He is playing football now).",
      blocks: [
        p(
          "Present Simple говорит о том, что мы делаем обычно, каждый день, по выходным: I usually play football on Saturday. Present Continuous — о том, что происходит прямо сейчас: Look! He is playing football now.",
        ),
        table(
          ["Время", "Слова-подсказки", "Пример"],
          [
            ["Present Simple", "usually, always, often, every day, on Saturdays", "I usually play football on Saturday."],
            ["Present Continuous", "now, Look!, Listen!, at the moment", "Look! He is playing football now."],
          ],
        ),
        note(
          "Наречия usually, always, often ставятся перед глаголом: I usually draw in the evening. А слова now и at the moment — в конце предложения: She is drawing now.",
        ),
        list([
          "I usually draw in the evening. — Обычно я рисую вечером.",
          "Look! She is drawing a horse. — Смотри! Она рисует лошадь (сейчас).",
          "He plays tennis on Sundays. — Он играет в теннис по воскресеньям.",
          "He is playing tennis now. — Он играет в теннис сейчас.",
        ]),
        quiz(
          [
            q("I ___ football on Saturdays.", ["usually play", "am usually playing", "usually playing", "play usually"], 0, "usually — подсказка Present Simple; наречие ставим перед глаголом."),
            q("Look! He ___ football now.", ["plays", "is playing", "play", "playing"], 1, "Look! и now — Present Continuous: is playing."),
            q("She usually ___ in the evening.", ["draws", "is drawing", "draw", "drawing"], 0, "usually → Present Simple; she → draws."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери Present Simple или Present Continuous",
          "write",
          "~3 мин",
          "Раскрой скобки в правильном времени:\n1. I usually ___ (play) football on Saturday.\n2. Look! He ___ (play) football now.\n3. She often ___ (draw) in the evening.\n4. Listen! The birds ___ (sing).\n5. We ___ (go) swimming every Sunday.\n6. They ___ (swim) in the river now.",
          {
            answer:
              "1. play\n2. is playing\n3. draws\n4. are singing\n5. go\n6. are swimming",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I am usually playing football on Saturday.\n2. Look! He plays football now.\n3. She usually draw in the evening.\n4. Listen! The birds sing.",
          {
            answer:
              "1. I usually play football on Saturday.\n2. Look! He is playing football now.\n3. She usually draws in the evening.\n4. Listen! The birds are singing.",
          },
        ),
        task(
          "speak-1",
          "Что ты делаешь обычно и сейчас",
          "speak",
          "~2 мин",
          "Составь 4 предложения: два о том, что ты делаешь обычно, и два — что происходит сейчас. Послушай образец.",
          {
            audio: [
              "I usually play football on Saturday.",
              "Look! He is playing football now.",
              "I usually draw in the evening.",
              "Now I am reading a book.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-06",
      title: "Приглашаем друга: Let's… / Do you want to…?",
      summary: "Учимся звать друга на прогулку или игру: Let's go to the park! Do you want to play basketball? — Good idea!",
      blocks: [
        p(
          "Пригласить друга или предложить план просто: Let's + глагол или Do you want to + глагол? Можно также спросить, свободен ли друг: Are you free on Saturday?",
        ),
        table(
          ["Приглашение", "Ответ-согласие", "Ответ-отказ"],
          [
            { cells: ["Let's go to the park!", "Good idea!", "Sorry, I can't."], audio: ["Let's go to the park!"] },
            { cells: ["Do you want to play basketball?", "Yes, sure!", "Sorry, I'm busy."], audio: ["Do you want to play basketball?"] },
            { cells: ["Are you free on Saturday?", "Yes, I am.", "No, I'm not. I'm busy."], audio: ["Are you free on Saturday?"] },
          ],
        ),
        note(
          "После Let's глагол стоит без to: Let's go! (не Let's to go). В вопросе Do you want to play…? частица to уже есть после want. После неё глагол в начальной форме: Do you want to play tennis?",
        ),
        list([
          "Let's go to the park! — Давай пойдём в парк!",
          "Do you want to play basketball? — Хочешь поиграть в баскетбол?",
          "Good idea! — Хорошая идея!",
          "Sorry, I can't. I'm busy. — Извини, я не могу. Я занят.",
        ]),
        quiz(
          [
            q("___ go to the park!", ["Let's", "Let", "Let's to", "We let"], 0, "Let's + глагол без to: Let's go!"),
            q(
              "— Do you want to play basketball? — ___",
              ["Good idea!", "Yes, I do.", "No, I'm not.", "Thank you."],
              0,
              "На приглашение отвечаем: Good idea! / Yes, sure! / Sorry, I can't.",
            ),
            q(
              "Выбери правильное приглашение.",
              ["Let's to watch a film.", "Let's watch a film.", "Let's watching a film.", "Do you want watch a film?"],
              1,
              "После Let's — глагол без to; в Do you want to…? частица to обязательна.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй приглашение",
          "speak",
          "~3 мин",
          "Послушай образец и разыграй с другом или родственником похожий диалог: пригласи, согласись или вежливо откажись. Минимум 4 реплики.",
          {
            audio: [
              "Let's go to the park!",
              "Good idea!",
              "Do you want to play basketball?",
              "Sorry, I can't. I'm busy.",
            ],
          },
        ),
        task(
          "write-1",
          "Составь приглашения",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. Let's / to the park / go !\n2. Do you want / play basketball / to ?\n3. Let's / a film / watch .\n4. Are you free / Saturday / on ?",
          {
            answer:
              "1. Let's go to the park!\n2. Do you want to play basketball?\n3. Let's watch a film.\n4. Are you free on Saturday?",
          },
        ),
        task(
          "listen-1",
          "Послушай диалоги и запиши ответы",
          "listen",
          "~2 мин",
          "Послушай 3 коротких диалога и запиши ответ на каждое приглашение.",
          {
            audio: [
              "Let's go to the park! — Good idea!",
              "Do you want to play basketball? — Sorry, I can't.",
              "Are you free on Saturday? — Yes, I am.",
            ],
            answer: "1. Good idea!\n2. Sorry, I can't.\n3. Yes, I am.",
          },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-07",
      title: "Спрашиваю о свободном времени и хобби",
      summary: "Учимся расспрашивать собеседника: What do you do in your free time? What's your hobby? Do you like music?",
      blocks: [
        p(
          "Чтобы узнать о хобби собеседника, задай несколько простых вопросов. На вопрос с do отвечаем do, на вопрос с can — can, а на вопрос с are — am.",
        ),
        table(
          ["Вопрос", "Ответ"],
          [
            { cells: ["What do you do in your free time?", "I draw and play football."], audio: ["What do you do in your free time?"] },
            { cells: ["What's your hobby?", "My hobby is photography."], audio: ["What's your hobby?"] },
            { cells: ["Do you like music?", "Yes, I do. / No, I don't."], audio: ["Do you like music?"] },
            { cells: ["Can you play the guitar?", "Yes, I can. / No, I can't."], audio: ["Can you play the guitar?"] },
            { cells: ["Are you free on Saturday?", "Yes, I am. / No, I'm not."], audio: ["Are you free on Saturday?"] },
          ],
        ),
        note(
          "Сравни короткие ответы: Do you like…? → Yes, I do. Can you…? → Yes, I can. Are you…? → Yes, I am. В каждом ответе повторяем тот же глагол, который звучал в вопросе.",
        ),
        list([
          "What do you do in your free time? — I like drawing and playing football.",
          "What's your hobby? — My hobby is photography.",
          "What sport do you like? — I like tennis.",
          "Do you like music? — Yes, I do.",
        ]),
        quiz(
          [
            q("___ do you do in your free time?", ["What", "Who", "Where", "When"], 0, "What…? — что: спрашиваем о занятии."),
            q(
              "— What's your hobby? — ___",
              ["I'm fine.", "My hobby is photography.", "Yes, I do.", "On Sunday."],
              1,
              "На вопрос What's your hobby? отвечаем: My hobby is…",
            ),
            q("— Do you like music? — Yes, ___.", ["I do", "I am", "I can", "I like"], 0, "Вопрос с do → короткий ответ Yes, I do."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Проведи интервью о свободном времени",
          "speak",
          "~3 мин",
          "Расспроси друга или родственника по вопросам из образца и запиши ответы. Потом расскажи о нём: His / Her hobby is…",
          {
            audio: [
              "What do you do in your free time?",
              "What's your hobby?",
              "Do you like music?",
              "Can you play the guitar?",
            ],
          },
        ),
        task(
          "write-1",
          "Составь вопросы",
          "write",
          "~3 мин",
          "Составь вопросы из слов:\n1. what / do / you / do / in your free time ?\n2. your / what's / hobby ?\n3. you / do / like / music ?\n4. sport / what / you / do / like ?",
          {
            answer:
              "1. What do you do in your free time?\n2. What's your hobby?\n3. Do you like music?\n4. What sport do you like?",
          },
        ),
        task(
          "check-1",
          "Подбери ответ к вопросу",
          "check",
          "~2 мин",
          "Соедини вопрос и подходящий ответ:\n1. What's your hobby?   a) Yes, I do.\n2. Do you like music?   b) My hobby is drawing.\n3. Can you swim?   c) Yes, I am.\n4. Are you free on Saturday?   d) Yes, I can.",
          { answer: "1 — b\n2 — a\n3 — d\n4 — c" },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-08",
      title: "Рассказываю о своих увлечениях",
      summary: "Составляем рассказ из 6–7 предложений: какие хобби, что люблю, что умею, когда обычно занимаюсь.",
      blocks: [
        p(
          "Рассказ о хобби строится из уже знакомых фраз. Главное — чередовать конструкции like / love + -ing, can, play / go / do и не забывать про usually или on Saturdays, чтобы рассказать, когда ты этим занимаешься.",
        ),
        list(
          [
            "1) Хобби в целом: In my free time I like drawing and playing football.",
            "2) Когда занимаюсь: I usually draw in the evening.",
            "3) Спорт: I play football with my friends on Saturdays.",
            "4) Умения: I can swim well, and I go swimming every Sunday.",
            "5) Почему нравится: I love sports because it's fun.",
          ],
          true,
        ),
        table(
          ["Образец рассказа", "Перевод"],
          [
            ["In my free time I like drawing and playing football.", "В свободное время я люблю рисовать и играть в футбол."],
            ["I usually draw in the evening.", "Обычно я рисую вечером."],
            ["I play football with my friends on Saturdays.", "По субботам я играю в футбол с друзьями."],
            ["I can swim well, and I go swimming every Sunday.", "Я хорошо умею плавать и хожу плавать каждое воскресенье."],
            ["I love sports because it's fun.", "Я люблю спорт, потому что это весело."],
          ],
        ),
        note(
          "Связки and (и), but (но), because (потому что) делают рассказ плавным. Например: I like football, but I don't like basketball. I love drawing because it's relaxing.",
        ),
        quiz(
          [
            q(
              "In my free time I like ___.",
              ["drawing and playing football", "draw and play football", "to drawing and playing football", "draws and plays football"],
              0,
              "После like — глаголы с -ing: drawing and playing.",
            ),
            q("I usually ___ football on Saturday.", ["play", "am playing", "plays", "playing"], 0, "usually → Present Simple; I → play."),
            q(
              "Выбери правильное предложение о своих умениях.",
              ["I can swim well.", "I can swimming well.", "I swim well can.", "I can to swim well."],
              0,
              "can + глагол без to: I can swim well.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Расскажи о своих увлечениях",
          "speak",
          "~3 мин",
          "Проговори 6–7 предложений о своих увлечениях по плану из урока. Послушай образец.",
          {
            audio: [
              "In my free time I like drawing and playing football.",
              "I usually draw in the evening.",
              "I play football with my friends on Saturdays.",
              "I can swim well, and I go swimming every Sunday.",
              "I love sports because it's fun.",
            ],
          },
        ),
        task(
          "write-1",
          "Напиши о своих увлечениях",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своих увлечениях по плану. Используй like / love + -ing, can, play / go / do и слова usually, on Saturdays.",
          {
            answer:
              "Образец: In my free time I like drawing and playing football. I usually draw in the evening. I play football with my friends on Saturdays. I can swim well, and I go swimming every Sunday. I love sports because it's fun.",
          },
        ),
        task(
          "check-1",
          "Найди 4 ошибки в рассказе",
          "check",
          "~3 мин",
          "В рассказе 4 ошибки. Найди и исправь их:\nIn my free time I like drawing and play football. I usually play football on Saturdays. I can to swim well. Every Sunday I go to swim. I loves sports because it's fun.",
          {
            answer:
              "1. play → playing (после like)\n2. can to swim → can swim (после can нет to)\n3. go to swim → go swimming (go + -ing)\n4. I loves → I love\n\nИсправленный текст: In my free time I like drawing and playing football. I usually play football on Saturdays. I can swim well. Every Sunday I go swimming. I love sports because it's fun.",
          },
        ),
      ],
    },
    {
      itemId: "a1-hobbies-free-time-09",
      title: "Пишу сообщение о своём хобби",
      summary: "Пишем короткий текст из 4–5 предложений о хобби: что это, что я люблю делать, когда занимаюсь и за что люблю.",
      blocks: [
        p(
          "Сообщение о хобби — это 4–5 предложений. Начни с My hobby is…, потом расскажи, что ты любишь делать (I like + -ing), когда ты это обычно делаешь, что умеешь, и закончи фразой о том, почему тебе это нравится.",
        ),
        list(
          [
            "1) Название хобби: My hobby is photography.",
            "2) Что люблю делать: I like taking photos of nature and my friends.",
            "3) Когда занимаюсь: I usually take photos in the park.",
            "4) Что умею: I can take very good photos.",
            "5) Почему нравится: I love photography because it's fun!",
          ],
          true,
        ),
        table(
          ["Образец сообщения о фотографии", "Перевод"],
          [
            ["My hobby is photography.", "Моё хобби — фотография."],
            ["I like taking photos of nature and my friends.", "Мне нравится фотографировать природу и своих друзей."],
            ["I usually take photos in the park.", "Обычно я фотографирую в парке."],
            ["I can take very good photos.", "Я умею делать очень хорошие снимки."],
            ["I love photography because it's fun!", "Я люблю фотографию, потому что это весело!"],
          ],
        ),
        note(
          "Фотографировать — take photos или take a photo. Слово photo во множественном числе пишется photos, без -es: two photos. Глагол take с he / she / it превращается в takes.",
        ),
        quiz(
          [
            q(
              "Как сказать «Моё хобби — фотография»?",
              ["My hobby is photography.", "My hobby photography.", "My hobby is photo.", "My hobby are photography."],
              0,
              "My hobby is + название занятия: photography.",
            ),
            q("I like ___ photos of nature.", ["taking", "take", "to taking", "takes"], 0, "После like — глагол с -ing: taking."),
            q(
              "Выбери правильное предложение о хобби.",
              [
                "My hobby is photography. I like taking photos.",
                "My hobby is photography. I like take photos.",
                "My hobby photography. I like taking photos.",
                "My hobby is photo. I likes taking photos.",
              ],
              0,
              "Нужны is и -ing после like: My hobby is photography. I like taking photos.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение о своём хобби",
          "write",
          "~5 мин",
          "Напиши 4–5 предложений о своём хобби по плану из урока. Если хобби пока нет, опиши любимое занятие: рисование, спорт, музыка, игры.",
          {
            answer:
              "Образец: My hobby is photography. I like taking photos of nature and my friends. I usually take photos in the park. I can take very good photos. I love photography because it's fun!",
          },
        ),
        task(
          "speak-1",
          "Прочитай сообщение вслух",
          "speak",
          "~2 мин",
          "Прочитай свой текст вслух 2 раза: сначала медленно, потом в обычном темпе. Послушай образец.",
          {
            audio: [
              "My hobby is photography.",
              "I like taking photos of nature and my friends.",
              "I usually take photos in the park.",
              "I love photography because it's fun!",
            ],
            repeat: "2 подхода: сегодня и через 2 дня.",
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день расскажи о своём хобби вслух по памяти. Через 3 дня напиши короткое сообщение о хобби друга или родственника: His / Her hobby is…",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
