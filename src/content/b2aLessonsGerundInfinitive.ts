// Урок B2.1 · Тема «Gerund и infinitive: тонкости выбора» (gerund-infinitive).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const GERUND_INFINITIVE_LESSON: CourseLesson = {
  slug: "gerund-infinitive",
  title: "Gerund и infinitive: тонкости выбора",
  subtitle:
    "Разбираемся, когда после глагола нужен герундий или инфинитив и как меняется значение: remember, forget, try, stop, need, go on, mean, предлоги, perfect-формы и конструкции it's worth / there's no point.",
  sections: [
    {
      itemId: "b2a-gerund-infinitive-01",
      title: "Глаголы с меняющимся значением: remember, forget, try, stop",
      summary: "Учимся различать V-ing и to V после remember, forget, try, stop, regret, go on и mean.",
      blocks: [
        p(
          "Некоторые глаголы меняют смысл в зависимости от того, что идёт после них — герундий (V-ing) или инфинитив (to V). Герундий обычно называет уже совершённое действие или само занятие, инфинитив — действие в будущем, намерение или цель. Сравни: I remember locking the door. — Я помню, как запирал дверь (это было, осталось в памяти). Remember to lock the door. — Не забудь запереть дверь (инструкция на будущее).",
        ),
        table(
          ["Глагол", "+ V-ing (уже было / сам процесс)", "+ to V (ещё предстоит / намерение)", "Пример"],
          [
            {
              cells: ["remember", "помню, как делал", "не забыть сделать", "I remember locking the door. — Remember to lock the door."],
              audio: ["I remember locking the door.", "Remember to lock the door."],
            },
            {
              cells: ["forget", "забуду, что делал (чаще с never)", "забыть сделать", "I'll never forget meeting her. — I forgot to call you."],
              audio: ["I'll never forget meeting her.", "I forgot to call you."],
            },
            {
              cells: ["try", "попробовать способ, поэкспериментировать", "попытаться сделать (трудно)", "Try restarting the computer. — I tried to open the door, but it was stuck."],
              audio: ["Try restarting the computer.", "I tried to open the door, but it was stuck."],
            },
            {
              cells: ["stop", "перестать делать", "остановиться, чтобы сделать", "He stopped smoking. — He stopped to smoke. / He stopped to rest."],
              audio: ["He stopped smoking.", "He stopped to rest."],
            },
            {
              cells: ["regret", "сожалеть о сделанном", "с сожалением сообщить (I regret to say…)", "I regret saying that. — I regret to inform you that…"],
              audio: ["I regret saying that.", "I regret to inform you that the flight is cancelled."],
            },
            {
              cells: ["go on", "продолжать то же действие", "перейти к следующему действию", "She went on talking. — She went on to talk about the next problem."],
              audio: ["She went on talking.", "She went on to talk about the next problem."],
            },
            {
              cells: ["mean", "значить, означать", "намереваться", "Success means working hard. — I didn't mean to hurt you."],
              audio: ["Success means working hard.", "I didn't mean to hurt you."],
            },
          ],
        ),
        note(
          "Запомни логику: V-ing — «это было / это про процесс», to V — «это ещё предстоит / это про намерение». После stop V-ing = прекратить действие, stop to V = остановиться, чтобы сделать другое действие: He stopped to rest — он остановился отдохнуть (а не перестал отдыхать!). После try V-ing — попробовать способ (Try adding some salt), а try to V — приложить усилие (I tried to lift the box).",
        ),
        list([
          "I'll never forget meeting my best friend at primary school. — Я никогда не забуду, как познакомился с лучшим другом в начальной школе.",
          "Don't forget to bring your passport to the airport. — Не забудь взять паспорт в аэропорт.",
          "Try adding a little salt — it might taste better. — Попробуй добавить немного соли — может стать вкуснее.",
          "I tried to lift the box, but it was too heavy. — Я попытался поднять коробку, но она была слишком тяжёлой.",
          "She stopped to take a photo of the sunset. — Она остановилась, чтобы сфотографировать закат.",
          "I regret telling him my secret. — Я сожалею, что рассказал ему свой секрет.",
        ]),
        quiz(
          [
            q(
              "I clearly remember ___ the door before we left, so I don't understand why it was open when we came back.",
              ["locking", "to lock", "lock", "locked"],
              0,
              "Память о прошлом действии: remember + V-ing — remember locking.",
            ),
            q(
              "Don't forget ___ your grandmother — it's her birthday today!",
              ["to call", "calling", "call", "called"],
              0,
              "Не забудь сделать что-то в будущем: forget + to V — forget to call.",
            ),
            q(
              "He was so tired that he stopped ___ a short rest.",
              ["to have", "having", "have", "had"],
              0,
              "stop to do = остановиться, чтобы сделать (отдохнуть). stop having значило бы «перестал отдыхать».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери V-ing или to V",
          "write",
          "~3 мин",
          "Раскрой скобки, выбрав герундий или инфинитив. В ответе кратко объясни выбор.\n1. Remember ___ (lock) the door when you leave.\n2. I remember ___ (lock) the door, don't worry.\n3. She tried ___ (solve) the problem, but she couldn't.\n4. Try ___ (add) some sugar — it might help.\n5. He stopped ___ (smoke) last year.\n6. We stopped ___ (buy) some water on the way.",
          {
            answer:
              "1. to lock (не забыть сделать в будущем).\n2. locking (помню, как запирал).\n3. to solve (попытаться сделать трудное).\n4. adding (попробовать способ).\n5. smoking (перестал курить).\n6. to buy (остановились, чтобы купить).",
          },
        ),
        task(
          "speak-1",
          "Мои привычки и память",
          "speak",
          "~3 мин",
          "Расскажи вслух по два примера на каждый глагол: remember, forget, try, stop. Для каждого используй и V-ing, и to V и объясни разницу по-русски.",
          {
            audio: [
              "I remember meeting my best friend at school.",
              "I must remember to call my mum tonight.",
              "I'll never forget seeing the sea for the first time.",
              "I forgot to bring my notebook.",
              "I tried to open the window, but it was stuck.",
              "Try adding a little sugar — it tastes better.",
              "I stopped eating fast food last year.",
              "I stopped to take a photo on my way home.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. I'll never forget to meet her for the first time.\n2. Please remember calling me when you arrive.\n3. He stopped to smoke two years ago — now he feels much better.\n4. I tried opening the door, but it was locked and I couldn't.\n5. Try to add a little salt — it might taste better.",
          {
            answer:
              "1. I'll never forget meeting her for the first time.\n2. Please remember to call me when you arrive.\n3. He stopped smoking two years ago — now he feels much better.\n4. I tried to open the door, but it was locked and I couldn't.\n5. Try adding a little salt — it might taste better.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-02",
      title: "need + -ing и need to do: что нужно сделать и кому",
      summary: "Различаем пассивное значение need + V-ing (My bike needs repairing) и активное need to do (I need to repair my bike).",
      blocks: [
        p(
          "Глагол need работает двумя способами. need + V-ing описывает потребность в пассивном смысле: My bike needs repairing. — Мой велосипед нужно починить (сам он этого не делает). need to do говорит о том, что действие выполняет само подлежащее: I need to repair my bike. — Мне нужно починить велосипед. Похоже ведут себя want и require: The plants want watering. / This form requires signing.",
        ),
        table(
          ["Конструкция", "Кто выполняет действие", "Пример"],
          [
            {
              cells: ["need + V-ing", "никто конкретно, значение пассивное («нужно, чтобы что-то сделали»)", "My bike needs repairing."],
              audio: ["My bike needs repairing."],
            },
            {
              cells: ["need to + V1", "само подлежащее", "I need to repair my bike."],
              audio: ["I need to repair my bike."],
            },
            {
              cells: ["need + V-ing = need to be + V3", "то же пассивное значение", "The car needs washing. = The car needs to be washed."],
              audio: ["The car needs washing.", "The car needs to be washed."],
            },
            {
              cells: ["want / require + V-ing", "пассивное значение, формальнее", "The plants want watering. / The application requires signing."],
              audio: ["The plants want watering.", "The application requires signing."],
            },
            {
              cells: ["о человеке — только need to V", "сам человек совершает действие", "You need to see a doctor. (не You need seeing a doctor.)"],
              audio: ["You need to see a doctor."],
            },
          ],
        ),
        note(
          "Ошибки: My bike needs to repair (так получится, что велосипед сам себя чинит) → My bike needs repairing. You need seeing a doctor → You need to see a doctor. После need + V-ing глагол получает окончание -ing: needs cleaning, needs painting. В значении «нужно, чтобы что-то сделали» подойдут оба варианта: needs cleaning = needs to be cleaned. А вот need to do и need doing — не взаимозаменяемы: они называют разного исполнителя.",
        ),
        list([
          "My bike needs repairing — the brakes are really weak. — Мой велосипед нужно починить — тормоза совсем слабые.",
          "I need to repair my bike before the weekend. — Мне нужно починить велосипед до выходных.",
          "The kitchen needs cleaning after the party. — Кухню нужно убрать после вечеринки.",
          "You need to see a doctor about that cough. — Тебе нужно показаться врачу из-за этого кашля.",
          "This old house requires painting. = This old house needs painting. — Этот старый дом нужно покрасить.",
        ]),
        quiz(
          [
            q(
              "Your car is really dirty. It needs ___ as soon as possible.",
              ["washing", "to wash", "wash", "washed"],
              0,
              "need + V-ing с пассивным значением: the car needs washing — машину нужно помыть.",
            ),
            q(
              "I ___ to finish my essay before Friday.",
              ["need", "needs", "am needing", "needn't"],
              0,
              "need to do: действие выполняет само подлежащее — I need to finish.",
            ),
            q(
              "You look really tired. You need ___ a doctor.",
              ["to see", "seeing", "see", "seen"],
              0,
              "О человеке в значении «нужно сделать» — только need to do: You need to see a doctor.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перефразируй с need + V-ing",
          "write",
          "~2 мин",
          "Замени конструкцию need to be + V3 на need + V-ing.\n1. My hair needs to be cut. → My hair ___.\n2. The windows need to be cleaned. → The windows ___.\n3. My phone needs to be charged. → My phone ___.\n4. The tickets need to be booked. → The tickets ___.\n5. These shoes need to be repaired. → These shoes ___.",
          {
            answer:
              "1. needs cutting\n2. need cleaning\n3. needs charging\n4. need booking\n5. need repairing",
          },
        ),
        task(
          "speak-1",
          "Что нужно сделать?",
          "speak",
          "~2 мин",
          "Посмотри вокруг и назови вслух пять вещей, которые нужно сделать: room / phone / shoes / bike / homework. Используй need + V-ing (о вещах) и need to do (о себе).",
          {
            audio: [
              "My phone needs charging.",
              "The floor needs cleaning.",
              "I need to book the tickets today.",
              "My shoes need repairing.",
              "I need to call my mum.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. My bike needs to repair.\n2. You need seeing a dentist.\n3. The plants need watering.\n4. My phone needs to charge.\n5. I need buying some bread.",
          {
            answer:
              "1. My bike needs repairing.\n2. You need to see a dentist.\n3. Верно (The plants need watering).\n4. My phone needs charging.\n5. I need to buy some bread.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-03",
      title: "go on doing и go on to do, mean doing и mean to do",
      summary: "Учимся различать продолжение действия и переход к новому, а также «означать» и «намереваться».",
      blocks: [
        p(
          "go on doing и go on to do различаются точкой отсчёта. go on doing — продолжать то же самое действие: She went on talking for an hour. go on to do — перейти к следующему действию, завершив предыдущее: After lunch we went on to discuss the plan. Так же устроены mean doing и mean to do: mean doing — означать, значить (Success means working hard), mean to do — намереваться (I didn't mean to hurt you).",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            {
              cells: ["go on + V-ing", "продолжать то же действие", "She went on talking for an hour."],
              audio: ["She went on talking for an hour."],
            },
            {
              cells: ["go on + to V", "перейти к следующему действию", "After lunch we went on to discuss the plan."],
              audio: ["After lunch we went on to discuss the plan."],
            },
            {
              cells: ["mean + V-ing", "означать, значить", "Success means working hard."],
              audio: ["Success means working hard."],
            },
            {
              cells: ["mean + to V", "намереваться", "I didn't mean to hurt you."],
              audio: ["I didn't mean to hurt you."],
            },
            {
              cells: ["go on + V-ing (то же действие)", "иногда с just / still", "He just went on working as if nothing had happened."],
              audio: ["He just went on working as if nothing had happened."],
            },
          ],
        ),
        note(
          "Типичная ошибка — сказать After lunch we went on discussing the plan, если перешли к новому вопросу. went on discussing значит «продолжили обсуждать то же самое»; для нового этапа нужно went on to discuss. I didn't mean hurting you неверно, если речь о намерении → I didn't mean to hurt you. Зато «обидеть» как возможное следствие: That would mean hurting him — это означало бы причинить ему боль. И помни: mean + V-ing часто встречается в объяснениях: «To book» means reserving something in advance.",
        ),
        list([
          "She went on talking for an hour and nobody could stop her. — Она продолжала говорить целый час, и никто не мог её остановить.",
          "After lunch we went on to discuss the plan. — После обеда мы перешли к обсуждению плана.",
          "Success means working hard. — Успех означает упорный труд.",
          "Sorry, I didn't mean to break your cup. — Прости, я не хотел разбивать твою чашку.",
          "I'm sure he didn't mean to be rude. — Я уверен, он не хотел быть грубым.",
        ]),
        quiz(
          [
            q(
              "After we had finished the grammar, we went on ___ about the new project.",
              ["to talk", "talking", "talk", "talked"],
              0,
              "Переход к следующему действию: go on to do — went on to talk.",
            ),
            q(
              "— Sorry, I didn't mean ___ you. — That's OK, don't worry.",
              ["to hurt", "hurting", "hurt", "hurted"],
              0,
              "Намерение: mean to do — didn't mean to hurt.",
            ),
            q(
              "For people who love cooking, a good knife means ___ money well.",
              ["spending", "to spend", "spend", "spent"],
              0,
              "«Означать»: mean + V-ing — means spending money well.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "go on или mean + V-ing / to V",
          "write",
          "~2 мин",
          "Раскрой скобки:\n1. She went on ___ (talk) about her holiday for two hours.\n2. After the break we went on ___ (discuss) the second question.\n3. Being a doctor means ___ (work) long hours.\n4. I didn't mean ___ (upset) you — it was a joke.\n5. Winning the competition means ___ (train) every day.",
          {
            answer: "1. talking\n2. to discuss\n3. working\n4. to upset\n5. training",
          },
        ),
        task(
          "speak-1",
          "Продолжи или перейди",
          "speak",
          "~3 мин",
          "Придумай и произнеси вслух два предложения с go on doing (продолжал то же действие) и два — с go on to do (перешёл к новому). Затем два предложения с mean doing и два — с mean to do.",
          {
            audio: [
              "She went on singing although the song was over.",
              "After dinner we went on to watch a film.",
              "Learning English means practising every day.",
              "I didn't mean to offend you.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. I didn't mean hurting your feelings.\n2. Winning the competition means to train every day.\n3. She went on to talk about the same problem for an hour.\n4. After the break we went on to discuss the second question.\n5. Being a pilot means to travel a lot.",
          {
            answer:
              "1. I didn't mean to hurt your feelings.\n2. Winning the competition means training every day.\n3. She went on talking about the same problem for an hour.\n4. Верно (After the break we went on to discuss the second question).\n5. Being a pilot means travelling a lot.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-04",
      title: "Герундий после предлогов и фразовых глаголов",
      summary: "Запоминаем, что после предлогов и фразовых глаголов (good at, interested in, give up, look forward to) всегда стоит V-ing.",
      blocks: [
        p(
          "После любого предлога в английском используется герундий, а не инфинитив: interested in learning, good at solving, think about changing, give up smoking. Это правило распространяется и на фразовые глаголы: he gave up playing football; we're looking forward to meeting you; my parents object to my staying out late. Особенно внимательными нужно быть с to, которое является предлогом (look forward to, object to, be used to, get used to, be committed to): после него — только V-ing.",
        ),
        table(
          ["Предлог / фразовый глагол", "Пример", "Перевод"],
          [
            {
              cells: ["be good at / be interested in", "I'm interested in learning Chinese.", "Мне интересно изучать китайский."],
              audio: ["I'm interested in learning Chinese."],
            },
            {
              cells: ["think about / dream of", "He is thinking about changing his job.", "Он думает о смене работы."],
              audio: ["He is thinking about changing his job."],
            },
            {
              cells: ["give up / keep on", "He gave up playing football last year.", "В прошлом году он бросил играть в футбол."],
              audio: ["He gave up playing football last year."],
            },
            {
              cells: ["look forward to / object to", "We're looking forward to meeting your family.", "Мы с нетерпением ждём встречи с вашей семьёй."],
              audio: ["We're looking forward to meeting your family."],
            },
            {
              cells: ["be used to / get used to", "She is used to working under pressure.", "Она привыкла работать в условиях стресса."],
              audio: ["She is used to working under pressure."],
            },
            {
              cells: ["be keen on / be fond of", "My brother is keen on photography.", "Мой брат увлекается фотографией."],
              audio: ["My brother is keen on photography."],
            },
            {
              cells: ["be capable of / be committed to", "She is capable of running the whole department.", "Она способна руководить всем отделом."],
              audio: ["She is capable of running the whole department."],
            },
            {
              cells: ["accuse of / congratulate on", "They accused him of hiding the truth.", "Они обвинили его в сокрытии правды."],
              audio: ["They accused him of hiding the truth."],
            },
          ],
        ),
        note(
          "Главная ловушка — to после look forward to, object to, be used to, get used to, be committed to. Это предлог, поэтому дальше идёт V-ing: I'm looking forward to seeing you (не to see you). Не путай be used to doing («привык») и used to do («раньше делал»): She is used to getting up early — она привыкла рано вставать; She used to get up early — раньше она вставала рано. После фразовых глаголов give up, keep on, put off, carry on тоже V-ing: give up smoking, put off making a decision.",
        ),
        list([
          "I'm interested in learning Chinese, so I practise every day. — Мне интересно учить китайский, поэтому я практикуюсь каждый день.",
          "He gave up playing football when he started university. — Он бросил играть в футбол, когда поступил в университет.",
          "We're looking forward to meeting your family next weekend. — Мы с нетерпением ждём встречи с твоей семьёй в следующие выходные.",
          "My parents object to my staying out late at night. — Мои родители против того, чтобы я поздно оставался вне дома.",
          "She is capable of running the whole department on her own. — Она способна в одиночку руководить всем отделом.",
          "I've got into the habit of reading before bed. — Я приобрёл привычку читать перед сном.",
        ]),
        quiz(
          [
            q(
              "We're really looking forward to ___ your family next weekend.",
              ["meeting", "meet", "meets", "met"],
              0,
              "look forward to + V-ing: to — предлог, поэтому meeting.",
            ),
            q(
              "He gave up ___ football when he moved to another city.",
              ["playing", "to play", "play", "played"],
              0,
              "give up + V-ing: gave up playing.",
            ),
            q(
              "She is used to ___ under pressure — it doesn't stress her at all.",
              ["working", "work", "to work", "worked"],
              0,
              "be used to + V-ing: to — предлог, поэтому working.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь герундий",
          "write",
          "~2 мин",
          "Поставь глагол в скобках в форму V-ing:\n1. I'm interested in ___ (learn) Chinese.\n2. He gave up ___ (play) football last year.\n3. We're looking forward to ___ (meet) you.\n4. My parents object to my ___ (stay) out late.\n5. She is used to ___ (work) under pressure.\n6. They accused him of ___ (hide) the truth.",
          {
            answer: "1. learning\n2. playing\n3. meeting\n4. staying\n5. working\n6. hiding",
          },
        ),
        task(
          "speak-1",
          "Что я люблю и к чему привык",
          "speak",
          "~3 мин",
          "Составь вслух шесть предложений о себе: be interested in + V-ing, be good at + V-ing, be used to + V-ing, get used to + V-ing, give up + V-ing (что ты бросил), look forward to + V-ing (чего ждёшь).",
          {
            audio: [
              "I'm interested in learning Spanish.",
              "I'm good at solving puzzles.",
              "I'm used to getting up early.",
              "I gave up drinking coffee in the evening.",
              "I'm looking forward to going on holiday.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I'm looking forward to see you.\n2. She is used to get up early.\n3. He gave up to smoke last year.\n4. We're interested in learn Chinese.\n5. My parents object to my stay out late.",
          {
            answer:
              "1. I'm looking forward to seeing you.\n2. She is used to getting up early.\n3. He gave up smoking last year.\n4. We're interested in learning Chinese.\n5. My parents object to my staying out late.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-05",
      title: "Инфинитив цели, после прилагательных и с too/enough",
      summary: "Учимся выражать цель (I came to help you), использовать инфинитив после прилагательных и в конструкциях too… to / enough to.",
      blocks: [
        p(
          "Инфинитив нужен не только после глаголов. Он выражает цель (I came to help you — я пришёл, чтобы помочь), стоит после прилагательных (It's difficult to concentrate here) и в конструкциях с too и enough: too long to read — слишком длинный, чтобы прочитать; good enough to win — достаточно хороший, чтобы победить. В последних двух случаях инфинитив сохраняет оттенок «чтобы».",
        ),
        table(
          ["Конструкция", "Схема", "Пример"],
          [
            {
              cells: ["Цель", "to + V", "I came to help you. / To pass the exam, she studied every day."],
              audio: ["I came to help you.", "To pass the exam, she studied every day."],
            },
            {
              cells: ["После прилагательных", "It's + прил. + to V / прил. + to V", "It's difficult to concentrate here. / I'm happy to help."],
              audio: ["It's difficult to concentrate here.", "I'm happy to help."],
            },
            {
              cells: ["too + прил. + to V", "слишком …, чтобы …", "The text is too long to read in one hour."],
              audio: ["The text is too long to read in one hour."],
            },
            {
              cells: ["прил. + enough + to V", "достаточно …, чтобы …", "He isn't old enough to drive a car."],
              audio: ["He isn't old enough to drive a car."],
            },
            {
              cells: ["enough + сущ. + to V", "достаточно …", "We don't have enough money to buy a car."],
              audio: ["We don't have enough money to buy a car."],
            },
            {
              cells: ["in order to / so as to", "формальнее, чем просто to", "I got up early in order to catch the first train."],
              audio: ["I got up early in order to catch the first train."],
            },
          ],
        ),
        note(
          "Типичные ошибки: 1) too + прилагательное + to V: The coffee is too hot to drink (не too hot for drink); 2) enough ставится ПОСЛЕ прилагательного (old enough) и ПЕРЕД существительным (enough time); 3) после прилагательных не ставим V-ing: It's difficult concentrating (неверно) → It's difficult to concentrate; 4) после существительного с enough — to V: I don't have enough time to finish. Запомни пару: too — «слишком» (с отрицательным оттенком), enough — «достаточно».",
        ),
        list([
          "I came to help you with your homework. — Я пришёл, чтобы помочь тебе с домашней работой.",
          "It's difficult to concentrate in a noisy café. — В шумном кафе трудно сосредоточиться.",
          "The text was too long to read in one hour. — Текст был слишком длинным, чтобы прочитать его за час.",
          "He isn't old enough to drive a car. — Он недостаточно взрослый, чтобы водить машину.",
          "We don't have enough money to buy a new car. — У нас недостаточно денег, чтобы купить новую машину.",
        ]),
        quiz(
          [
            q(
              "The suitcase was too heavy ___ by myself.",
              ["to carry", "carrying", "carry", "for carrying"],
              0,
              "too + прилагательное + to V: too heavy to carry.",
            ),
            q(
              "She isn't old ___ to get a driving licence.",
              ["enough", "too", "very", "much"],
              0,
              "enough ставится ПОСЛЕ прилагательного: old enough to get.",
            ),
            q(
              "I got up at six o'clock ___ catch the first train.",
              ["to", "for", "for to", "that"],
              0,
              "Инфинитив цели: got up … to catch the first train.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини пары с too / enough",
          "write",
          "~3 мин",
          "Перепиши предложения, используя too… to или …enough to.\n1. The coffee is very hot. I can't drink it. → The coffee is too ___.\n2. He is only sixteen. He can't drive. → He isn't old ___.\n3. The text is very long. I can't read it in one hour. → The text is too ___.\n4. We have a lot of money. We can buy the tickets. → We have enough ___.\n5. She is very tired. She can't go out tonight. → She is too ___.",
          {
            answer:
              "1. The coffee is too hot to drink.\n2. He isn't old enough to drive.\n3. The text is too long to read in one hour.\n4. We have enough money to buy the tickets.\n5. She is too tired to go out tonight.",
          },
        ),
        task(
          "speak-1",
          "Цель и результат",
          "speak",
          "~2 мин",
          "Ответь вслух на четыре вопроса полными предложениями с инфинитивом:\n1) Why did you start learning English?\n2) Why do people go to the gym?\n3) What can you do if a text is too difficult to understand?\n4) Are you old enough to live on your own?",
          {
            audio: [
              "I started learning English to get a better job.",
              "People go to the gym to keep fit.",
              "If a text is too difficult to understand, I use a dictionary.",
              "I'm old enough to live on my own.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It's difficult concentrating in a noisy place.\n2. The coffee is too hot for drink.\n3. He isn't enough old to drive.\n4. The box was too heavy to carrying.\n5. I came here for helping you.",
          {
            answer:
              "1. It's difficult to concentrate in a noisy place.\n2. The coffee is too hot to drink.\n3. He isn't old enough to drive.\n4. The box was too heavy to carry.\n5. I came here to help you.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-06",
      title: "Perfect gerund и perfect infinitive: having done, to have done",
      summary: "Учимся показывать, что действие герундия или инфинитива произошло раньше основного: having taken, to have forgotten.",
      blocks: [
        p(
          "Когда действие герундия или инфинитива произошло РАНЬШЕ действия основного глагола, используют perfect-формы: having + V3 (perfect gerund) и to have + V3 (perfect infinitive). She denied having taken the money. — Она отрицала, что взяла деньги (взяла раньше, чем стала отрицать). He seems to have forgotten about the meeting. — Кажется, он забыл о встрече (забыл раньше, чем мы это заметили).",
        ),
        table(
          ["Форма", "Схема", "Когда используем", "Пример"],
          [
            {
              cells: ["Perfect gerund", "having + V3", "действие было раньше основного", "She denied having taken the money."],
              audio: ["having taken", "She denied having taken the money."],
            },
            {
              cells: ["Perfect gerund (passive)", "having been + V3", "пассивное действие было раньше", "He denied having been told the truth."],
              audio: ["having been told", "He denied having been told the truth."],
            },
            {
              cells: ["Perfect infinitive", "to have + V3", "действие раньше основного / в прошлом", "He seems to have forgotten about the meeting."],
              audio: ["to have forgotten", "He seems to have forgotten about the meeting."],
            },
            {
              cells: ["После be said / be believed / be likely", "is said + to have + V3", "сообщаем о прошлом факте", "She is said to have left the country."],
              audio: ["She is said to have left the country."],
            },
            {
              cells: ["Simple vs perfect", "deny / admit / remember / regret + V-ing или having + V3", "оба варианта возможны, если время понятно", "She denied taking the money. = She denied having taken the money."],
              audio: ["She denied taking the money.", "She denied having taken the money."],
            },
          ],
        ),
        note(
          "Perfect-формы не обязательны, если время понятно из контекста: She denied taking the money = She denied having taken the money. Но perfect-форма нужна, когда важно подчеркнуть предшествование, и часто встречается с глаголами deny, admit, regret, remember, accuse, а также после seem, appear, be said, be believed: He is said to have written three novels. Ошибки: having took → having taken; to have forgot → to have forgotten; иметь в виду, что после having не бывает to (having to take — неверно).",
        ),
        list([
          "She denied having taken the money. — Она отрицала, что взяла деньги.",
          "He admitted having made a mistake. — Он признал, что совершил ошибку.",
          "He seems to have forgotten about the meeting. — Кажется, он забыл о встрече.",
          "The film is said to have won several international prizes. — Говорят, что фильм получил несколько международных призов.",
          "I'm sorry to have kept you waiting. — Простите, что заставил вас ждать.",
          "She regretted having said those words. — Она сожалела, что сказала те слова.",
        ]),
        quiz(
          [
            q(
              "She denied ___ the money from the cash desk.",
              ["having taken", "having took", "to have taken", "have taken"],
              0,
              "Perfect gerund: having + V3 — having taken.",
            ),
            q(
              "He seems ___ about the meeting — he hasn't mentioned it at all.",
              ["to have forgotten", "to have forgot", "to forgot", "having forgotten"],
              0,
              "Perfect infinitive после seem: to have + V3 — to have forgotten.",
            ),
            q(
              "The writer is said ___ more than twenty novels.",
              ["to have written", "to have wrote", "to wrote", "having written"],
              0,
              "is said + perfect infinitive: to have written.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с having done / to have done",
          "write",
          "~3 мин",
          "Перепиши предложения, используя perfect gerund или perfect infinitive.\n1. She admitted that she had broken the window. → She admitted ___.\n2. I'm sorry that I kept you waiting. → I'm sorry ___.\n3. It seems that he has lost his key. → He seems ___.\n4. They accused him of hiding the truth. → They accused him of ___.\n5. People say that the castle was built in the 12th century. → The castle is said ___.",
          {
            answer:
              "1. She admitted having broken the window.\n2. I'm sorry to have kept you waiting.\n3. He seems to have lost his key.\n4. They accused him of having hidden the truth.\n5. The castle is said to have been built in the 12th century.",
          },
        ),
        task(
          "speak-1",
          "Слухи и признания",
          "speak",
          "~2 мин",
          "Составь вслух четыре предложения: два с perfect gerund (denied / admitted / regretted + having done) и два с perfect infinitive (seems / is said + to have done).",
          {
            audio: [
              "He denied having seen the letter.",
              "She admitted having lied to her parents.",
              "They seem to have missed their flight.",
              "The actor is said to have bought a castle in Scotland.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. She denied having took the money.\n2. He seems to have forgot about our meeting.\n3. He is said to have wrote three novels.\n4. She regrets having said it.\n5. I'm sorry to have keeping you waiting.",
          {
            answer:
              "1. She denied having taken the money.\n2. He seems to have forgotten about our meeting.\n3. He is said to have written three novels.\n4. Верно (She regrets having said it).\n5. I'm sorry to have kept you waiting.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-07",
      title: "It's no use / It's worth / There's no point + -ing",
      summary: "Учимся оценивать действия: бесполезно, стоит, нет смысла, пустая трата времени — и всегда с герундием.",
      blocks: [
        p(
          "Эти безличные конструкции оценивают действие как бесполезное, стоящее или бессмысленное, и после них всегда стоит герундий: It's no use arguing with him. / There's no point in waiting. / It's worth visiting the old town. В разговорной речи к ним примыкают It's no good + V-ing, It's a waste of time + V-ing, It's worthwhile + V-ing и глаголы spend / waste time + V-ing.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            {
              cells: ["It's no use + V-ing", "бесполезно", "It's no use arguing with him."],
              audio: ["It's no use arguing with him."],
            },
            {
              cells: ["It's no good + V-ing", "бесполезно, ни к чему (разг.)", "It's no good trying to fix it yourself."],
              audio: ["It's no good trying to fix it yourself."],
            },
            {
              cells: ["It's (not) worth + V-ing", "(не) стоит делать", "It's worth visiting the old town."],
              audio: ["It's worth visiting the old town."],
            },
            {
              cells: ["There's no point in + V-ing", "нет смысла", "There's no point in waiting."],
              audio: ["There's no point in waiting."],
            },
            {
              cells: ["It's a waste of time + V-ing", "пустая трата времени", "It's a waste of time trying to change his mind."],
              audio: ["It's a waste of time trying to change his mind."],
            },
            {
              cells: ["It's worthwhile + V-ing", "стоит, оправданно", "It's worthwhile checking the prices before you book."],
              audio: ["It's worthwhile checking the prices before you book."],
            },
            {
              cells: ["spend / waste time + V-ing", "проводить / тратить время", "She spends hours practising the violin."],
              audio: ["She spends hours practising the violin."],
            },
          ],
        ),
        note(
          "Ошибки: It's no use to argue (неверно) → It's no use arguing; There's no point to wait → There's no point in waiting; It's worth to visit → It's worth visiting. После worth никогда не ставим to. Обрати внимание: worth + V-ing переводится пассивно: The film is worth seeing — фильм стоит посмотреть. Ещё одна полезная модель: there's no point in somebody doing something — There's no point in us waiting.",
        ),
        list([
          "It's no use arguing with him — he never changes his mind. — Бесполезно с ним спорить — он никогда не меняет своего мнения.",
          "There's no point in waiting for him. He'll be at least an hour late. — Нет смысла его ждать. Он опоздает минимум на час.",
          "It's worth visiting the old town — the views are amazing. — Стоит посетить старый город — виды потрясающие.",
          "It's no good trying to fix it yourself — call a mechanic. — Бесполезно пытаться починить это самому — вызови механика.",
          "It's a waste of time trying to change his mind. — Пытаться переубедить его — пустая трата времени.",
          "It's worthwhile checking the prices before you book the tickets. — Стоит проверить цены, прежде чем бронировать билеты.",
        ]),
        quiz(
          [
            q(
              "There's no point in ___ for him — he's already two hours late.",
              ["waiting", "wait", "to wait", "waited"],
              0,
              "There's no point in + V-ing: waiting.",
            ),
            q(
              "The film is really good. It's worth ___ it twice.",
              ["watching", "to watch", "watch", "watched"],
              0,
              "be worth + V-ing: worth watching.",
            ),
            q(
              "It's no use ___ with him — he never listens to anyone.",
              ["arguing", "to argue", "argue", "argued"],
              0,
              "It's no use + V-ing: no use arguing.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перефразируй с V-ing",
          "write",
          "~3 мин",
          "Перепиши предложения, используя подсказки в скобках.\n1. Don't argue with him — it's pointless. (It's no use…) → ___\n2. Waiting for him is a waste of time. (It's a waste of time…) → ___\n3. You should visit the old town — it's really nice. (It's worth…) → ___\n4. Should I check the prices first? Is there any sense in it? (It's worthwhile…) → ___\n5. Trying to change his mind is pointless. (There's no point in…) → ___",
          {
            answer:
              "1. It's no use arguing with him.\n2. It's a waste of time waiting for him.\n3. It's worth visiting the old town.\n4. It's worthwhile checking the prices first.\n5. There's no point in trying to change his mind.",
          },
        ),
        task(
          "speak-1",
          "Бесполезно или стоит?",
          "speak",
          "~3 мин",
          "Выскажи вслух своё мнение о пяти занятиях: argue with a stubborn person, learn new words every day, watch films in English, wait for a friend who is always late, spend hours on social media. Используй it's no use / it's worth / it's a waste of time / there's no point in.",
          {
            audio: [
              "It's no use arguing with a stubborn person.",
              "It's worth learning new words every day.",
              "Watching films in English is worth trying.",
              "There's no point in waiting for a friend who is always late.",
              "It's a waste of time spending hours on social media.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. It's no use to argue with him.\n2. There's no point to wait for him.\n3. It's worth to visit the old town.\n4. It's no good to try to fix it yourself.\n5. It's a waste of time to trying to change his mind.",
          {
            answer:
              "1. It's no use arguing with him.\n2. There's no point in waiting for him.\n3. It's worth visiting the old town.\n4. It's no good trying to fix it yourself.\n5. It's a waste of time trying to change his mind.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-08",
      title: "Составляю 5–6 предложений о своих привычках",
      summary: "Собираем изученные конструкции и рассказываем о своих привычках, увлечениях и планах.",
      blocks: [
        p(
          "Теперь собираем всё вместе: рассказ о своих привычках — идеальное поле для герундия и инфинитива. В нём есть привычные действия (I'm good at…, I can't stand…, I spend time…), планы и цели (I'm planning to…, I want to…) и то, что уже стало привычкой (I'm used to…, I've got into the habit of…).",
        ),
        table(
          ["Что сказать", "Конструкция", "Пример"],
          [
            {
              cells: ["Что люблю / не выношу", "enjoy / love / can't stand / be fond of + V-ing", "I can't stand waiting in long queues. / I'm fond of cooking for friends."],
              audio: ["I can't stand waiting in long queues.", "I'm fond of cooking for friends."],
            },
            {
              cells: ["В чём хорош", "be good at / be capable of + V-ing", "I'm good at solving puzzles."],
              audio: ["I'm good at solving puzzles."],
            },
            {
              cells: ["Что уже привычно", "be used to / get used to + V-ing", "I'm used to getting up at six."],
              audio: ["I'm used to getting up at six."],
            },
            {
              cells: ["Новая привычка", "get into the habit of + V-ing", "I've got into the habit of reading before bed."],
              audio: ["I've got into the habit of reading before bed."],
            },
            {
              cells: ["Как провожу время", "spend time + V-ing", "I spend hours practising the violin."],
              audio: ["I spend hours practising the violin."],
            },
            {
              cells: ["Планы и цели", "plan / want / hope / decide + to V", "I'm planning to learn Spanish next year."],
              audio: ["I'm planning to learn Spanish next year."],
            },
          ],
        ),
        note(
          "Полезные связки для рассказа о привычках: on weekdays, every evening, at the weekend, as a rule (как правило), I usually…, but at the weekend I…, I used to… (раньше делал, а теперь нет). Не забывай: после предлогов — V-ing (good at, interested in, tired of); после can't stand / can't help / keep / mind / enjoy / fancy — V-ing; после want / hope / plan / decide / would like — to V.",
        ),
        list([
          "I'm good at solving puzzles, and I'm keen on learning new things. — Я хорошо решаю головоломки и увлекаюсь изучением нового.",
          "I can't stand waiting in long queues, so I usually order everything online. — Терпеть не могу стоять в длинных очередях, поэтому обычно заказываю всё онлайн.",
          "I've got into the habit of reading for twenty minutes before bed. — Я приобрёл привычку читать двадцать минут перед сном.",
          "I spend hours practising the guitar at the weekend. — На выходных я часами практикуюсь на гитаре.",
          "I'm planning to start going hiking in the summer. — Я планирую летом начать ходить в походы.",
        ]),
        quiz(
          [
            q(
              "I've got into the habit of ___ a glass of water right after I wake up.",
              ["drinking", "drink", "to drink", "drank"],
              0,
              "get into the habit of + V-ing: drinking.",
            ),
            q(
              "I can't stand ___ in long queues at the supermarket.",
              ["waiting", "wait", "to wait", "waited"],
              0,
              "can't stand + V-ing: waiting.",
            ),
            q(
              "I'm planning ___ my own blog about healthy cooking.",
              ["to start", "starting", "start", "started"],
              0,
              "plan + to V: planning to start.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои привычки",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о своих привычках. Используй не меньше четырёх разных конструкций: be good at + V-ing, can't stand + V-ing, spend time + V-ing, be used to + V-ing, get into the habit of + V-ing, plan to + V.",
          {
            answer:
              "Образец: I'm quite good at organising my time, but I can't stand getting up early. On weekdays I'm used to starting my day with a cup of tea. I spend about an hour reading in the evening, and I've recently got into the habit of writing a short diary. I'm planning to learn Spanish next year, and I'm looking forward to visiting Spain in the summer.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о привычках",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух без подглядывания. Постарайся использовать не меньше пяти разных конструкций с герундием и инфинитивом.",
          {
            audio: [
              "I'm used to starting my day with a cup of tea.",
              "I spend an hour reading every evening.",
              "I've got into the habit of writing a short diary.",
              "I'm planning to learn Spanish next year.",
              "I'm looking forward to visiting Spain in the summer.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори конструкции через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через день повтори вслух по памяти конструкции: be used to + V-ing, get into the habit of + V-ing, can't stand + V-ing, look forward to + V-ing, spend time + V-ing. Через три дня напиши пять новых предложений о себе с этими конструкциями.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2a-gerund-infinitive-09",
      title: "Пишу короткий текст с герундием и инфинитивом (5–6 предложений)",
      summary: "Пишем мини-текст о себе, своих увлечениях и планах, используя разные формы герундия и инфинитива.",
      blocks: [
        p(
          "Заключительный текст — о себе, своих увлечениях и планах — должен показать, что ты умеешь свободно переключаться между формами герундия и инфинитива. В 5–6 предложениях используй герундий после глаголов и предлогов, инфинитив после прилагательных и для цели, одну конструкцию с perfect-формой (having done / to have done) и одну безличную конструкцию (it's worth / it's no use / there's no point in).",
        ),
        list(
          [
            "1) Введение: кто ты и чем увлекаешься. — I'm a student who is keen on photography.",
            "2) Привычка с герундием. — I spend a lot of time taking pictures of my city.",
            "3) Опыт с perfect-формой. — I'm proud of having won a small photo competition last year.",
            "4) Планы с инфинитивом. — I'm planning to study photography in more depth.",
            "5) Совет с инфинитивом цели и безличной конструкцией. — To improve, it's worth sharing your photos online.",
            "6) Вывод. — I believe it's never too late to learn something new.",
          ],
          true,
        ),
        table(
          ["Полезные выражения", "Конструкция", "Пример"],
          [
            {
              cells: ["be proud of / be tired of", "прилаг. + предлог + V-ing", "I'm proud of having won the competition."],
              audio: ["I'm proud of having won the competition."],
            },
            {
              cells: ["It's worth / It's no use / There's no point in", "безличное + V-ing", "It's worth sharing your photos online."],
              audio: ["It's worth sharing your photos online."],
            },
            {
              cells: ["To + V (цель)", "To improve my skills, I…", "To improve my skills, I take photos every day."],
              audio: ["To improve my skills, I take photos every day."],
            },
            {
              cells: ["It's + прилаг. + to V", "It's never too late to learn", "It's never too late to learn something new."],
              audio: ["It's never too late to learn something new."],
            },
            {
              cells: ["look forward to / dream of", "предлог + V-ing", "I'm looking forward to travelling abroad."],
              audio: ["I'm looking forward to travelling abroad."],
            },
            {
              cells: ["seem to have / is said to have", "perfect infinitive", "I seem to have found my real passion."],
              audio: ["I seem to have found my real passion."],
            },
          ],
        ),
        note(
          "Частые ошибки: I'm interested to learn → I'm interested in learning; I want improving → I want to improve; I enjoy to take photos → I enjoy taking photos; It's worth to try → It's worth trying; после look forward to — только V-ing. Проверь свой текст: каждое предложение должно содержать либо V-ing после глагола или предлога, либо to V после глагола или прилагательного; после enjoy / finish / keep / mind / suggest не должно быть to.",
        ),
        quiz(
          [
            q(
              "I'm proud of ___ my first photo competition last year.",
              ["having won", "to win", "win", "have won"],
              0,
              "После предлога of — герундий; действие раньше основного → perfect gerund: having won.",
            ),
            q(
              "To improve my English, I'm planning ___ every day.",
              ["to read", "reading", "read", "having read"],
              0,
              "plan + to V: planning to read.",
            ),
            q(
              "Какое предложение содержит правильную конструкцию с герундием?",
              [
                "It's worth visiting the new exhibition.",
                "It's worth to visit the new exhibition.",
                "It's worth visit the new exhibition.",
                "It's worth visited the new exhibition.",
              ],
              0,
              "be worth + V-ing: It's worth visiting.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о себе",
          "write",
          "~6 мин",
          "Напиши короткий текст (5–6 предложений) о своих увлечениях и планах. Используй: 1) герундий после глагола или предлога; 2) perfect gerund или perfect infinitive; 3) инфинитив цели; 4) it's worth / it's no use / there's no point in + V-ing; 5) инфинитив после прилагательного.",
          {
            answer:
              "Образец: I'm a student who is keen on photography. I spend a lot of time taking pictures of my city, and I'm proud of having won a small photo competition last year. I'm planning to study photography in more depth, so I'm looking forward to taking a course next summer. To improve my skills, it's worth sharing my photos online and asking for advice. I believe it's never too late to learn something new.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о себе",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, затем повтори его по памяти. Следи за произношением: to перед глаголом звучит как /tə/, а окончание -ing — /ɪŋ/ без лишнего «г».",
          {
            audio: [
              "I'm keen on photography.",
              "I'm proud of having won a small competition.",
              "I'm planning to study photography in more depth.",
              "It's worth sharing my photos online.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Самопроверка по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь текст по пунктам: 1) 5–6 предложений; 2) есть герундий после глагола или предлога; 3) есть perfect gerund или perfect infinitive; 4) есть инфинитив цели и инфинитив после прилагательного; 5) есть it's worth / it's no use / there's no point in + V-ing; 6) нет ошибок enjoy to do, worth to do, look forward to do. Затем прочитай текст преподавателю или сильному знакомому и попроси проверить выбор V-ing / to V.",
        ),
      ],
    },
  ],
};
