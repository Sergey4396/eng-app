// Урок B1.1 · Тема «Спорт и фитнес» (sport-fitness).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SPORT_FITNESS_LESSON: CourseLesson = {
  slug: "sport-fitness",
  title: "Спорт и фитнес",
  subtitle:
    "Учимся использовать герундий и инфинитив (enjoy playing, want to join), называть виды спорта и инвентарь, говорить о тренировках, соревнованиях и форме, давать советы с should и worth + -ing и рассказывать о любимом спорте.",
  sections: [
    {
      itemId: "b1a-sport-fitness-01",
      title: "Герундий после like, love, hate, enjoy, finish, mind",
      summary: "Учимся использовать глагол с -ing после like, love, hate, enjoy, finish, mind и говорить о любимых занятиях.",
      blocks: [
        p(
          "Герундий — это глагол с окончанием -ing, который работает как существительное: Swimming is good for your health. После глаголов like, love, hate, enjoy, finish, mind, practise мы используем именно герундий (глагол с -ing), а не инфинитив.",
        ),
        table(
          ["Глагол", "Конструкция", "Пример"],
          [
            ["like", "like + -ing", "I like playing basketball with my friends."],
            ["love", "love + -ing", "She loves watching tennis on TV."],
            ["hate", "hate + -ing", "He hates losing, so he trains hard."],
            ["enjoy", "enjoy + -ing (ТОЛЬКО -ing)", "I enjoy swimming in the sea."],
            ["finish", "finish + -ing", "He has finished training for today."],
            ["mind", "mind + -ing (в вопросе и отрицании)", "Do you mind waiting a few minutes?"],
            ["practise", "practise + -ing", "I practise playing the guitar every day."],
          ],
        ),
        note(
          "После enjoy — только глагол с -ing: I enjoy playing football (не enjoy to play). После mind — глагол с -ing в вопросах и отрицаниях: Would you mind opening the window? I don't mind waiting. После finish — тоже -ing: He has finished training.",
        ),
        list([
          "I enjoy playing basketball. — Мне нравится играть в баскетбол.",
          "She hates losing. — Она ненавидит проигрывать.",
          "He has finished training. — Он закончил тренировку.",
          "Do you mind waiting a few minutes? — Ты не против подождать несколько минут?",
          "I love watching tennis on TV. — Я люблю смотреть теннис по телевизору.",
        ]),
        quiz(
          [
            q("I enjoy ___ football with my friends.", ["play", "to play", "playing", "plays"], 2, "После enjoy — только глагол с -ing: playing."),
            q("She has finished ___ for the marathon.", ["train", "to train", "training", "trains"], 2, "После finish — глагол с -ing: training."),
            q("Would you mind ___ the window? It's very hot in here.", ["open", "to open", "opening", "opens"], 2, "После mind — глагол с -ing: opening."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй -ing форму",
          "write",
          "~2 мин",
          "Напиши -ing форму глаголов:\n1. swim → ___\n2. run → ___\n3. play → ___\n4. make → ___\n5. train → ___\n6. sit → ___",
          { answer: "1. swimming\n2. running\n3. playing\n4. making\n5. training\n6. sitting" },
        ),
        task(
          "speak-1",
          "Что я люблю и не люблю в спорте",
          "speak",
          "~2 мин",
          "Расскажи 4 предложениями, что ты любишь, что тебе нравится, что ты ненавидишь и что не против делать в спорте. Используй like, love, hate, enjoy, mind + -ing.",
          {
            audio: [
              "I like playing football with my friends.",
              "I enjoy swimming in the summer.",
              "I hate losing, but I don't mind training hard.",
              "I love watching basketball on TV.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки с -ing",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I enjoy to play tennis.\n2. She doesn't mind to wait.\n3. He has finished to train.\n4. Do you mind to open the window?\n5. We love to watch football.",
          {
            answer:
              "1. I enjoy playing tennis.\n2. She doesn't mind waiting.\n3. He has finished training.\n4. Do you mind opening the window?\n5. We love watching football.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-02",
      title: "Инфинитив после want, decide, hope, plan, learn",
      summary: "Учимся говорить о желаниях и планах в спорте: want to join, decide to run, hope to win, plan to start, learn to swim.",
      blocks: [
        p(
          "После глаголов want, decide, hope, plan, learn, need, would like мы используем инфинитив с частицей to: want to join a gym, decide to run a marathon, hope to win, plan to start training, learn to swim.",
        ),
        table(
          ["Глагол", "Конструкция", "Пример"],
          [
            ["want", "want + to + глагол", "I want to join a gym."],
            ["decide", "decide + to + глагол", "She decided to run a marathon."],
            ["hope", "hope + to + глагол", "They hope to win the championship."],
            ["plan", "plan + to + глагол", "We plan to start training in May."],
            ["learn", "learn + to + глагол", "He is learning to play tennis."],
            ["need", "need + to + глагол", "You need to warm up before training."],
            ["would like", "would like + to + глагол", "I'd like to try snowboarding this winter."],
          ],
        ),
        note(
          "После want, decide, hope, plan — to + глагол: I want to join a gym (не want joining). Сравни: like + -ing — «любить вообще» (I like swimming), а would like + to — «хотеть сейчас» (I'd like to swim today). I'd = I would.",
        ),
        list([
          "I want to join a gym. — Я хочу записаться в спортзал.",
          "She decided to run a marathon. — Она решила бежать марафон.",
          "They hope to win. — Они надеются победить.",
          "We plan to start training in May. — Мы планируем начать тренировки в мае.",
          "He is learning to swim. — Он учится плавать.",
        ]),
        quiz(
          [
            q("I want ___ a new tennis racket.", ["buy", "to buy", "buying", "buys"], 1, "После want — инфинитив с to: to buy."),
            q("She decided ___ running every morning.", ["start", "to start", "starting", "starts"], 1, "После decide — to + глагол: to start."),
            q("We hope ___ the school championship this year.", ["win", "to win", "winning", "wins"], 1, "После hope — инфинитив с to: to win."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи предложения о планах",
          "write",
          "~3 мин",
          "Закончи предложения, поставив глагол в нужную форму (с to или -ing):\n1. I want ___ (join) a football team.\n2. She hopes ___ (win) the race.\n3. We plan ___ (go) to the swimming pool on Sunday.\n4. He is learning ___ (play) tennis.\n5. I'd like ___ (try) snowboarding.\n6. They decided ___ (start) training on Monday.",
          {
            answer:
              "1. to join\n2. to win\n3. to go\n4. to play\n5. to try\n6. to start",
          },
        ),
        task(
          "check-1",
          "Выбери to или -ing",
          "check",
          "~3 мин",
          "Выбери правильную форму глагола:\n1. I want (joining / to join) a sports club.\n2. She enjoys (playing / to play) volleyball.\n3. He decided (starting / to start) training earlier.\n4. Do you mind (waiting / to wait) here?\n5. We hope (winning / to win) the match.",
          {
            answer:
              "1. to join\n2. playing\n3. to start\n4. waiting\n5. to win",
          },
        ),
        task(
          "speak-1",
          "Мои спортивные планы",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями о своих спортивных желаниях и планах на этот год. Используй want to, plan to, hope to, would like to, decide to.",
          {
            audio: [
              "I want to get fit this year.",
              "I plan to go swimming twice a week.",
              "I hope to take part in a school competition.",
              "I'd like to try gymnastics or yoga.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-03",
      title: "Различаю глаголы с герундием и инфинитивом",
      summary: "Разбираемся, почему I like swimming и I'd like to swim — разные вещи, и что значат stop smoking и stop to rest.",
      blocks: [
        p(
          "Некоторые глаголы могут употребляться и с -ing, и с инфинитивом, но смысл при этом меняется. Важно чувствовать разницу: like + -ing — «любить вообще», would like + to — «хотеть сейчас»; stop + -ing — «перестать делать», stop + to — «остановиться, чтобы сделать».",
        ),
        table(
          ["Пара", "Значение и пример", "Перевод"],
          [
            ["like + -ing / would like + to", "I like swimming. / I'd like to swim today.", "Мне нравится плавать. / Я хочу поплавать сегодня."],
            ["stop + -ing", "He stopped smoking last year.", "Он бросил курить в прошлом году."],
            ["stop + to", "We stopped to drink some water.", "Мы остановились, чтобы попить воды."],
            ["remember + -ing", "I remember winning my first race.", "Я помню, как победил в первом забеге."],
            ["remember + to", "Remember to warm up before training.", "Не забудь размяться перед тренировкой."],
            ["try + -ing", "Try doing yoga — it's good for your back.", "Попробуй заняться йогой — это полезно для спины."],
            ["try + to", "Try to win the match!", "Постарайся выиграть матч!"],
          ],
        ),
        note(
          "Главное различие: stop + -ing — «прекратить действие» (He stopped smoking — он бросил курить); stop + to — «остановиться, чтобы сделать другое действие» (He stopped to rest — он остановился отдохнуть). Remember + -ing — воспоминание о прошлом, remember + to — напоминание о будущем действии.",
        ),
        list([
          "I like swimming. — Мне нравится плавать (вообще).",
          "I'd like to swim today. — Я хочу поплавать сегодня.",
          "He stopped smoking. — Он бросил курить.",
          "He stopped to rest. — Он остановился, чтобы отдохнуть.",
          "Remember to bring your trainers. — Не забудь взять кроссовки.",
        ]),
        quiz(
          [
            q("He stopped ___ last year because his doctor told him to.", ["smoking", "to smoke", "smoke", "smokes"], 0, "Stop + -ing — перестать делать: he stopped smoking — он бросил курить."),
            q("After two hours of running, we stopped ___ some water.", ["drinking", "to drink", "drink", "drinks"], 1, "Stop + to — остановиться, чтобы сделать другое действие: stopped to drink water."),
            q("I'd like ___ tennis today. Do you want to play with me?", ["playing", "to play", "play", "plays"], 1, "I'd like (I would like) + to + глагол: I'd like to play."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери правильную форму",
          "write",
          "~3 мин",
          "Выбери -ing или to + глагол:\n1. I like (swimming / to swim), but today I'd like (swimming / to swim) in the sea.\n2. He stopped (smoking / to smoke) after his illness.\n3. We were tired, so we stopped (resting / to rest).\n4. Remember (buying / to buy) new trainers for the training.\n5. I remember (winning / to win) my first medal.",
          {
            answer:
              "1. swimming / to swim\n2. smoking\n3. to rest\n4. to buy\n5. winning",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I'd like swimming today.\n2. She stopped to smoke last month.\n3. Remember warming up before the match.\n4. We stopped resting for five minutes and drank some water.\n5. Try to doing yoga — it's great for your back.",
          {
            answer:
              "1. I'd like to swim today.\n2. She stopped smoking last month.\n3. Remember to warm up before the match.\n4. We stopped to rest for five minutes and drank some water.\n5. Try doing yoga — it's great for your back.",
          },
        ),
        task(
          "speak-1",
          "Составь пары предложений",
          "speak",
          "~2 мин",
          "Проговори вслух по два предложения с каждым глаголом: like / would like, stop + -ing / stop + to, remember + -ing / remember + to.",
          {
            audio: [
              "I like playing football. I'd like to play football today.",
              "He stopped eating junk food. He stopped to buy some fruit.",
              "I remember winning the race. Remember to warm up before the race.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-04",
      title: "Виды спорта и спортивный инвентарь",
      summary: "Называем виды спорта (athletics, gymnastics, swimming, cycling, skiing) и инвентарь (a helmet, a racket, a bat, a ball, trainers).",
      blocks: [
        p(
          "Виды спорта (sports) бывают летние и зимние, командные и индивидуальные. Чтобы говорить о них, нужно знать не только названия, но и глаголы: play — с играми с мячом (play football), go — с видами спорта на -ing (go swimming), do — с гимнастикой и единоборствами (do gymnastics).",
        ),
        table(
          ["Вид спорта", "Глагол", "Инвентарь и место"],
          [
            ["football", "play football", "a ball, boots, a pitch"],
            ["tennis", "play tennis", "a racket, a ball, a court"],
            ["ice hockey", "play ice hockey", "skates, a stick, a helmet, a rink"],
            ["athletics", "do athletics", "trainers, a track"],
            ["gymnastics", "do gymnastics", "a gym, comfortable clothes"],
            ["swimming", "go swimming", "a swimming pool, a swimsuit, goggles"],
            ["cycling", "go cycling", "a bike, a helmet"],
            ["skiing", "go skiing", "skis, boots, a warm jacket"],
          ],
        ),
        note(
          "Названия видов спорта на -ing (swimming, cycling, skiing) — неисчисляемые: Swimming is good for your health (не Swimming are). С глаголом play — только игры с мячом: play football, play tennis, play basketball. С единоборствами и гимнастикой — do: do karate, do gymnastics.",
        ),
        list([
          "I play football with my friends every Saturday. — Я играю в футбол с друзьями каждую субботу.",
          "She goes swimming twice a week. — Она дважды в неделю ходит плавать.",
          "He does gymnastics. — Он занимается гимнастикой.",
          "Don't forget your helmet when you go cycling. — Не забудь шлем, когда едешь на велосипеде.",
          "I need a new tennis racket. — Мне нужна новая теннисная ракетка.",
        ]),
        quiz(
          [
            q("В каком виде спорта нужна ракетка?", ["football", "tennis", "swimming", "cycling"], 1, "Ракетка — racket — нужна в теннисе, бадминтоне, сквоше."),
            q("Что нужно надеть на голову, когда едешь на велосипеде?", ["a helmet", "a racket", "a bat", "trainers"], 0, "Защитный шлем — helmet."),
            q("My sister ___ gymnastics every Monday.", ["plays", "goes", "does", "makes"], 2, "С гимнастикой употребляем do: does gymnastics."),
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
          "Вставь правильный глагол: play, go или do (в нужной форме).\n1. I ___ football with my friends.\n2. She ___ swimming every weekend.\n3. He ___ gymnastics on Tuesdays.\n4. We ___ cycling in the park in summer.\n5. They ___ volleyball after school.\n6. My brother ___ karate.",
          {
            answer:
              "1. play\n2. goes\n3. does\n4. go\n5. play\n6. does",
          },
        ),
        task(
          "listen-1",
          "Послушай и назови вид спорта",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай описание. Напиши, о каком виде спорта идёт речь и какой инвентарь нужен.",
          {
            audio: [
              "You play it on a court with a racket and a ball.",
              "You need a helmet and a bike for this sport.",
              "You do it in a pool, and you need a swimsuit and goggles.",
              "You play it on ice with skates and a stick.",
            ],
            answer: "1. tennis — a racket and a ball\n2. cycling — a helmet and a bike\n3. swimming — a swimsuit and goggles\n4. ice hockey — skates and a stick",
          },
        ),
        task(
          "speak-1",
          "Каким спортом ты занимаешься",
          "speak",
          "~2 мин",
          "Расскажи, какими видами спорта занимаешься ты и твои друзья. Используй play, go, do и названия видов спорта и инвентаря.",
          {
            audio: [
              "I play football with my friends after school.",
              "My sister goes swimming twice a week.",
              "My friend does athletics, so she has good trainers.",
              "In winter we go skiing with our family.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-05",
      title: "Тренировки и физическая форма",
      summary: "Говорим о тренировках: work out, warm up, cool down, train hard, keep fit, be in good shape, coach, gym, workout.",
      blocks: [
        p(
          "Тренировка (a training session / a workout) состоит из разминки (warm-up), основной части и заминки (cool-down). Чтобы рассказать о своей форме, используем фразы: to work out, to train, to keep fit, to be in good shape, to be out of shape.",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            ["work out", "тренироваться, заниматься физкультурой", "I work out three times a week at the gym."],
            ["warm up", "разминаться", "Always warm up before you start running."],
            ["cool down", "восстанавливаться после нагрузки", "The players cooled down after the match."],
            ["train", "тренироваться", "The team trains hard before every match."],
            ["keep fit", "поддерживать форму", "I go swimming twice a week to keep fit."],
            ["be in good shape", "быть в хорошей форме", "After months of training, he is finally in good shape."],
            ["coach", "тренер (в команде)", "My coach made a training plan for me."],
            ["gym", "спортзал", "I joined a gym near my house last month."],
          ],
        ),
        note(
          "Work out — глагол, workout — существительное: I work out at the gym. That was a hard workout. Так же: warm up — warm-up (a five-minute warm-up), cool down — cool-down. Coach — тренер в команде, personal trainer — персональный тренер в зале.",
        ),
        list([
          "I work out three times a week. — Я тренируюсь три раза в неделю.",
          "Always warm up before training. — Всегда разминайся перед тренировкой.",
          "She is in good shape because she trains hard. — Она в хорошей форме, потому что упорно тренируется.",
          "My coach says I need to build strength and endurance. — Мой тренер говорит, что мне нужно развивать силу и выносливость.",
          "I feel tired after that workout. — Я чувствую усталость после той тренировки.",
        ]),
        quiz(
          [
            q("I ___ at the gym three times a week.", ["work out", "workout", "warm up", "cool down"], 0, "Тренироваться — глагол work out (раздельно). Workout — существительное."),
            q("Before you start running, you should ___.", ["cool down", "warm up", "give up", "put on"], 1, "Перед тренировкой нужно разминаться — warm up."),
            q("He is in good ___ because he trains every day.", ["form", "shape", "fit", "sport"], 1, "Быть в хорошей форме — be in good shape."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящее слово",
          "write",
          "~3 мин",
          "Вставь слова: warm up, cool down, work out, coach, gym, in good shape.\n1. You should ___ before you start running.\n2. My ___ made a training plan for the whole team.\n3. I ___ at the gym three times a week.\n4. After the race, the runners ___ with some stretching.\n5. She is ___ because she goes swimming every day.\n6. I joined a ___ near my house last month.",
          {
            answer:
              "1. warm up\n2. coach\n3. work out\n4. cooled down\n5. in good shape\n6. gym",
          },
        ),
        task(
          "speak-1",
          "Как ты тренируешься",
          "speak",
          "~2 мин",
          "Расскажи 4–5 предложениями, как ты тренируешься или поддерживаешь форму: как часто, где, что делаешь, как чувствуешь себя после тренировки.",
          {
            audio: [
              "I work out at the gym twice a week.",
              "I always warm up for ten minutes before I start.",
              "After training, I cool down and drink some water.",
              "I try to keep fit because I want to be in good shape.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-06",
      title: "Соревнования и результаты",
      summary: "Называем соревнования и результаты: a race, a tournament, a championship, a referee, an opponent, a teammate, to score a goal, to break a record.",
      blocks: [
        p(
          "Спортивные соревнования — это соревнования (competitions), матчи (matches), забеги (races), турниры (tournaments) и чемпионаты (championships). В них участвуют команды и игроки, судьи (referees) следят за правилами, а болельщики (fans) поддерживают свои команды.",
        ),
        table(
          ["Слово / фраза", "Перевод", "Пример"],
          [
            ["a race", "гонка, забег", "He came second in the 100-metre race."],
            ["a tournament", "турнир", "Our team won the school basketball tournament."],
            ["a championship", "чемпионат", "The world championship takes place every two years."],
            ["a referee", "судья (в спорте)", "The referee gave the player a yellow card."],
            ["an opponent", "соперник", "She beat her opponent in two sets."],
            ["a teammate", "товарищ по команде", "My teammates always support me."],
            ["score a goal", "забить гол", "Our striker scored a goal in the last minute."],
            ["break a record", "побить рекорд", "She broke the world record in the 200 metres."],
          ],
        ),
        note(
          "Win и lose — без дополнения: Our team won. We lost. Beat — с дополнением (кого победили): We beat their team 2–0 (не «we won them»). Score a goal — забить гол, score a point — набрать очко.",
        ),
        list([
          "Our team won the match 2–1. — Наша команда выиграла матч со счётом 2:1.",
          "She beat her opponent in the final. — Она победила соперницу в финале.",
          "He scored a goal in the last minute. — Он забил гол на последней минуте.",
          "She broke the world record in the 200 metres. — Она побила мировой рекорд на дистанции 200 метров.",
          "We lost the game, but we played well. — Мы проиграли, но сыграли хорошо.",
        ]),
        quiz(
          [
            q("Our team ___ the match 2–0.", ["won", "beat", "scored", "lost"], 0, "Выиграть матч — win the match: Our team won the match 2–0."),
            q("She ___ her opponent in the final.", ["won", "beat", "scored", "broke"], 1, "Победить соперника — beat an opponent (с дополнением)."),
            q("The ___ gave the player a yellow card.", ["teammate", "opponent", "referee", "fan"], 2, "Жёлтую карточку показывает судья — referee."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь win, lose, beat или score",
          "write",
          "~3 мин",
          "Вставь глагол в нужной форме: win, lose, beat, score.\n1. Our team ___ the match 3–1 yesterday.\n2. She ___ her opponent in two sets.\n3. He ___ a goal in the last minute.\n4. We ___ the game, but we played well.\n5. They ___ the championship last year.\n6. Our player ___ two goals in one match!",
          {
            answer:
              "1. won\n2. beat\n3. scored\n4. lost\n5. won\n6. scored",
          },
        ),
        task(
          "listen-1",
          "Послушай спортивные новости",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай новости. Ответь на вопросы: 1) Кто победил в матче? 2) Кто забил гол? 3) Кто побил рекорд?",
          {
            audio: [
              "Our school team won the basketball tournament on Saturday. The final score was 68–64.",
              "In the last minute, Tom scored a goal and helped his team win the match.",
              "Anna broke the school record in the 200 metres. She ran it in 25 seconds.",
            ],
            answer: "1. Наша школьная команда победила в турнире.\n2. Том забил гол.\n3. Анна побила школьный рекорд на 200 метрах.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о соревновании",
          "speak",
          "~2 мин",
          "Расскажи 3–4 предложениями о любом спортивном соревновании, которое ты видел(а) или в котором участвовал(а). Используй слова: match, race, referee, score a goal, win, lose, break a record.",
          {
            audio: [
              "Last Saturday our team played in the school tournament.",
              "We won the match 3–2, and our player scored two goals.",
              "The referee gave the other team a yellow card.",
              "My friend broke the school record in the 100-metre race.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-07",
      title: "Даю советы по поддержанию формы с should и worth + -ing",
      summary: "Учимся советовать: You should warm up. You shouldn't train if you are ill. Swimming is worth trying.",
      blocks: [
        p(
          "Даём советы, как поддерживать форму и тренироваться безопасно: You should warm up before training. You shouldn't train if you are ill. Чтобы сказать «стоит попробовать», используем конструкцию be worth + глагол с -ing: Swimming is worth trying — it's great for your back.",
        ),
        table(
          ["Ситуация", "Совет", "Перевод"],
          [
            ["Перед тренировкой", "You should warm up before training.", "Тебе следует размяться перед тренировкой."],
            ["После тренировки", "You should stretch and cool down.", "Тебе следует потянуться и восстановиться."],
            ["Ты плохо себя чувствуешь", "You shouldn't train if you are ill.", "Тебе не следует тренироваться, если ты болен."],
            ["Хочешь быть в форме", "You should walk or cycle more.", "Тебе стоит больше ходить пешком или ездить на велосипеде."],
            ["Пробуешь новый вид спорта", "Swimming is worth trying — it's great for your back.", "Плавание стоит попробовать — это отлично для спины."],
            ["Хочешь сбросить вес", "Jogging in the park is worth trying.", "Бег трусцой в парке стоит попробовать."],
          ],
        ),
        note(
          "После worth — всегда глагол с -ing, без to: Swimming is worth trying (не worth to try). Should + глагол в начальной форме без to: You should warm up (не should to warm up). Вопрос: Should I train today? — Yes, you should. / No, you shouldn't.",
        ),
        list([
          "You should warm up before training. — Тебе следует разминаться перед тренировкой.",
          "You shouldn't eat a big meal before you swim. — Тебе не стоит плотно есть перед плаванием.",
          "Swimming is worth trying — it's great for your back. — Плавание стоит попробовать — это отлично для спины.",
          "Jogging is worth trying if you want to keep fit. — Бег трусцой стоит попробовать, если хочешь поддерживать форму.",
          "This gym is worth visiting: it's new and not expensive. — Этот спортзал стоит посетить: он новый и недорогой.",
        ]),
        quiz(
          [
            q("Swimming is worth ___ — it's great for your back.", ["try", "to try", "trying", "tries"], 2, "После worth — глагол с -ing: worth trying."),
            q("You should ___ before training.", ["warm up", "to warm up", "warming up", "warm"], 0, "После should — глагол в начальной форме без to: should warm up."),
            q("Как сказать «Тебе не следует тренироваться, если ты плохо себя чувствуешь»?", ["You shouldn't train if you don't feel well.", "You shouldn't to train if you don't feel well.", "You don't should train if you don't feel well.", "You should not training if you don't feel well."], 0, "Shouldn't + глагол в начальной форме: You shouldn't train."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай советы",
          "write",
          "~3 мин",
          "Дай совет по ситуации с should / shouldn't или is worth + -ing:\n1. Друг хочет начать бегать, но не знает, с чего начать.\n2. Друг собирается тренироваться в спортзале без разминки.\n3. Подруга хочет попробовать плавание.\n4. Друг заболел, но хочет идти на тренировку.\n5. Ты советуешь другу новый вид спорта — йогу.",
          {
            answer:
              "1. You should start with short runs three times a week.\n2. You should warm up before training.\n3. Swimming is worth trying — it's great for your back.\n4. You shouldn't train if you are ill.\n5. Yoga is worth trying — it's good for your back.",
          },
        ),
        task(
          "speak-1",
          "Советы для друга",
          "speak",
          "~2 мин",
          "Твой друг хочет быть в хорошей форме. Дай ему 4 совета, используя should, shouldn't и worth + -ing.",
          {
            audio: [
              "You should walk or cycle more.",
              "You should warm up before you train.",
              "You shouldn't train every day without a rest.",
              "Swimming is worth trying — it's great for your back.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. Swimming is worth to try.\n2. You should to warm up before training.\n3. He shoulds train every day.\n4. Jogging is worth try.\n5. You shouldn't to train when you are ill.",
          {
            answer:
              "1. Swimming is worth trying.\n2. You should warm up before training.\n3. He should train every day.\n4. Jogging is worth trying.\n5. You shouldn't train when you are ill.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-08",
      title: "Рассказываю о своих занятиях спортом",
      summary: "Собираем рассказ из 6–7 предложений: каким спортом занимаюсь, как часто, где, с кем, почему нравится и чего хочу достичь.",
      blocks: [
        p(
          "Рассказ о своих занятиях спортом строится по плану: каким спортом ты занимаешься, когда начал(а), как часто и где тренируешься, с кем, почему тебе это нравится, каких результатов достиг(ла) и что хочешь попробовать в будущем.",
        ),
        list(
          [
            "1) Вид спорта: I go in for… / I play… / I do…",
            "2) Когда начал(а): I started… two years ago. / I started playing… when I was ten.",
            "3) Как часто: I train / play twice a week.",
            "4) Где и с кем: I train at the gym / at the sports centre, with my friends / with my coach.",
            "5) Почему нравится: I enjoy it because it's exciting and it keeps me fit.",
            "6) Результаты: Last year I took part in… / I won…",
            "7) Планы: In the future I want to… / I'd like to try…",
          ],
          true,
        ),
        table(
          ["Что сказать", "Полезные фразы"],
          [
            ["Занятие спортом", "I go in for sports. / I play football. / I go swimming."],
            ["Частота", "twice a week, every day, at the weekend, after school"],
            ["Мнение", "I enjoy playing because… / It's fun and exciting. / It helps me relax."],
            ["Результаты", "I took part in a competition. / I came second. / I won a medal."],
            ["Планы", "I hope to take part in… / I'd like to try… / I want to be in good shape."],
          ],
        ),
        note(
          "«Заниматься спортом» — go in for sports (BrE) или do sports. «Играть в футбол» — play football (без артикля). «Ходить плавать» — go swimming. Вопрос о частоте: How often do you train? — Twice a week. / Every day. / At the weekend.",
        ),
        quiz(
          [
            q("I ___ swimming twice a week.", ["go", "play", "do", "make"], 0, "С видами спорта на -ing — go: go swimming."),
            q("She ___ tennis every Sunday.", ["goes", "plays", "does", "makes"], 1, "С играми с мячом — play: plays tennis."),
            q("— How often do you train? — ___.", ["Twice a week", "Two times in week", "In two weeks", "For a week"], 0, "«Два раза в неделю» — twice a week."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о своих занятиях спортом",
          "write",
          "~5 мин",
          "Напиши 6–7 предложений о своих занятиях спортом по плану в уроке: вид спорта, когда начал(а), как часто, где и с кем, почему нравится, результаты, планы.",
          {
            answer:
              "Образец: I go in for sports: I play football and I go swimming. I started playing football when I was eight. I train twice a week at the sports centre with my friends. I enjoy playing because it's exciting and it keeps me fit. Last year our team took part in the school tournament and won a medal. In the future I'd like to try basketball. I think sport is very important for my health.",
          },
        ),
        task(
          "speak-1",
          "Расскажи без подготовки",
          "speak",
          "~3 мин",
          "Расскажи вслух 6–7 предложений о своих занятиях спортом, не подглядывая в текст. Используй фразы: go in for, twice a week, I enjoy… because…, I'd like to try….",
          {
            audio: [
              "I go in for sports. I play football with my friends.",
              "I started playing football when I was eight.",
              "We train twice a week at the sports centre.",
              "I enjoy it because it's exciting and it keeps me fit.",
              "In the future I'd like to try basketball.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи рассказ о своих занятиях спортом вслух. Через 3 дня расскажи его с двумя новыми предложениями о своих планах.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-sport-fitness-09",
      title: "Пишу короткий текст о любимом виде спорта или спортсмене",
      summary: "Пишем 5–6 предложений о любимом виде спорта или известном спортсмене: правила, инвентарь, достижения, почему он нравится.",
      blocks: [
        p(
          "Текст о любимом виде спорта или спортсмене состоит из 5–6 предложений. Назови вид спорта, скажи, где он популярен и что нужно для игры, расскажи, как часто ты им занимаешься или смотришь соревнования, и объясни, почему он тебе нравится.",
        ),
        list(
          [
            "1) Название: My favourite sport is football / tennis / swimming.",
            "2) Популярность: It is very popular in Russia and all over the world.",
            "3) Что нужно: To play it, you need a ball and a pair of boots.",
            "4) Как часто: I play it with my friends every weekend. / I watch it on TV.",
            "5) Спортсмен: My favourite athlete is… because he / she has broken a record.",
            "6) Почему нравится: I like it because it's exciting and it teaches me to work in a team.",
          ],
          true,
        ),
        table(
          ["Что сказать", "Полезные фразы"],
          [
            ["Описание вида спорта", "My favourite sport is… / It is popular in… / You play it on a pitch / court."],
            ["Инвентарь", "You need a racket / a ball / a helmet / trainers."],
            ["Достижения", "He has won three championships. / She has broken a world record."],
            ["Мнение", "I like it because… / It is exciting. / It teaches me to work in a team."],
          ],
        ),
        note(
          "В тексте о спорте используем Present Simple для фактов и привычек (It is popular in Russia. I play it every week.) и Present Perfect для достижений (He has won three championships. She has broken a record.). После has / have — третья форма глагола: won, broken, become.",
        ),
        quiz(
          [
            q("Какое предложение подходит для текста о любимом виде спорта?", ["My favourite sport is tennis because it's exciting.", "My favourite sport is tennis because it are exciting.", "My favourite sport tennis because it's exciting.", "I like sport tennis, it exciting."], 0, "Правильный порядок слов: My favourite sport is tennis because it's exciting."),
            q("To play tennis, you need ___.", ["a racket and a ball", "a helmet and skates", "a swimsuit and goggles", "a bike and a helmet"], 0, "Для тенниса нужны ракетка и мяч."),
            q("Выбери правильное предложение о достижениях спортсмена.", ["He has won three world championships.", "He has win three world championships.", "He have won three world championships.", "He has winning three world championships."], 0, "He has + третья форма глагола: has won."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши о любимом виде спорта или спортсмене",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о любимом виде спорта или о любимом спортсмене: название, почему он тебе нравится, что нужно для занятия, как часто ты им занимаешься или смотришь его, достижения спортсмена.",
          {
            answer:
              "Образец: My favourite sport is tennis. It is popular all over the world. To play tennis, you need a racket and a ball. I play it with my friends at the weekend and watch it on TV. My favourite athlete is Daniil Medvedev because he has won many tournaments. I like tennis because it's exciting and it teaches me to work hard.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в тексте о спорте",
          "check",
          "~3 мин",
          "В тексте есть ошибки. Найди и исправь их:\n1. My favourite sport is football because it are exciting.\n2. To play football, you need a ball and a pair of boots.\n3. I usually play it with my friends in the weekend.\n4. He has win three championships.\n5. Sport teach me to work in a team.",
          {
            answer:
              "1. My favourite sport is football because it is exciting.\n2. Правильно.\n3. I usually play it with my friends at the weekend.\n4. He has won three championships.\n5. Sport teaches me to work in a team.",
          },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Прочитай свой текст о любимом виде спорта преподавателю или запиши его на диктофон. Проверьте вместе: правильный ли порядок слов, верно ли переданы факты и достижения (Present Perfect), нет ли ошибок в названиях инвентаря.",
        ),
      ],
    },
  ],
};
