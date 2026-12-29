// Урок B2.1 · Тема «Модальные глаголы: should have, needn't have» (modals-past).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const MODALS_PAST_LESSON: CourseLesson = {
  slug: "modals-past",
  title: "Модальные глаголы: should have, needn't have",
  subtitle:
    "Оцениваем прошлые поступки, сожалеем об упущенном и строим догадки о том, что уже случилось: should have, ought to have, needn't have, could have, must have, can't have — от теории до текста «Что я мог бы сделать лучше».",
  sections: [
    {
      itemId: "b2a-modals-past-01",
      title: "should have + V3 и ought to have + V3: критика прошлых действий",
      summary: "Учимся критиковать поступки в прошлом и давать советы задним числом: should have + V3, ought to have + V3, вопросы и краткие ответы.",
      blocks: [
        p(
          "Конструкция should have + V3 (третья форма глагола) говорит о прошлом, которое уже нельзя изменить: действие было бы правильным, но оно не произошло. You should have told me the truth. — Тебе следовало сказать мне правду (но ты не сказал). Чаще всего так дают совет задним числом, критикуют чужой поступок или выражают сожаление. ought to have + V3 — более формальный вариант с оттенком морального долга: She ought to have apologised for her words.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            {
              cells: ["should have + V3", "следовало сделать (но не сделано)", "You should have told me the truth."],
              audio: ["should have told", "You should have told me the truth."],
            },
            {
              cells: ["ought to have + V3", "следовало бы (формальнее, о долге)", "She ought to have apologised for her words."],
              audio: ["ought to have apologised", "She ought to have apologised for her words."],
            },
            {
              cells: ["oughtn't to have + V3", "не следовало (формально)", "You oughtn't to have spoken to her like that."],
              audio: ["You oughtn't to have spoken to her like that."],
            },
            {
              cells: ["Should + подлежащее + have + V3…?", "вопрос о прошлом", "Should I have called you first?"],
              audio: ["Should I have called you first?"],
            },
            {
              cells: ["Краткий ответ", "Yes, … should have. / No, … shouldn't have.", "— Should we have booked a table? — Yes, we should have."],
              audio: ["Should we have booked a table? Yes, we should have."],
            },
            {
              cells: ["should + V1 (настоящее) vs should have + V3 (прошлое)", "совет сейчас vs совет задним числом", "You should apologise now. — You should have apologised yesterday."],
              audio: ["You should apologise now.", "You should have apologised yesterday."],
            },
          ],
        ),
        note(
          "Три типичные ошибки: 1) после have — только V3: should have told (не should have tell и не should have telling); 2) в ought to have глагол have стоит в начальной форме: ought to have apologised (не ought to had apologised); 3) в беглой речи should have звучит как /ˈʃʊdəv/, но на письме нельзя писать should of — только should have или should've. И помни: should have критикует поступок, а не человека: You should have checked the date звучит мягче, чем You are so careless.",
        ),
        list([
          "You should have told me about the change of plan. — Тебе следовало сказать мне об изменении плана.",
          "He should have checked the address before leaving. — Ему следовало проверить адрес перед выходом.",
          "We ought to have booked the tickets earlier. — Нам следовало бы забронировать билеты раньше.",
          "I think you should have asked for permission first. — Думаю, тебе следовало сначала спросить разрешения.",
          "They ought to have informed us about the delay. — Им следовало бы сообщить нам о задержке.",
        ]),
        quiz(
          [
            q(
              "Ты забыл предупредить друга о встрече, и он говорит с упрёком: «Тебе следовало позвонить мне вчера». Выбери правильную фразу.",
              ["You should have called me yesterday.", "You should call me yesterday.", "You should have call me yesterday.", "You ought to called me yesterday."],
              0,
              "should have + V3: should have called. should call — про настоящее или будущее, ought требует to: ought to have called.",
            ),
            q(
              "She missed the deadline. Her boss says: «You ___ have warned us about the problem earlier.»",
              ["should", "ought", "must to", "had to"],
              0,
              "should have + V3 — «следовало предупредить». После ought нужен to (ought to have warned), must to не бывает, had to — «пришлось».",
            ),
            q(
              "— Should we have invited Tom to the party? — Yes, we ___.",
              ["should", "should have", "have", "did"],
              1,
              "Краткий ответ на вопрос со should have повторяет should have: Yes, we should have.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перефразируй упрёк",
          "write",
          "~3 мин",
          "Замени прямую критику на конструкцию should have / ought to have + V3.\n1. Why didn't you tell me about the meeting? → You ___.\n2. It was a mistake not to book the tickets. → We ___.\n3. She didn't apologise, and that was wrong. → She ___.\n4. He didn't check his email, so he missed the news. → He ___.\n5. I didn't ask for help, and now I regret it. → I ___.",
          {
            answer:
              "1. You should have told me about the meeting.\n2. We should have booked the tickets.\n3. She ought to have apologised.\n4. He should have checked his email.\n5. I should have asked for help.",
          },
        ),
        task(
          "speak-1",
          "Упрёки задним числом",
          "speak",
          "~2 мин",
          "Посмотри на три ситуации и вслух сделай упрёк или дай совет задним числом, используя should have / ought to have:\n1) Твой друг не взял зонт и промок.\n2) Ты не выучил слова перед тестом.\n3) Водитель превысил скорость и получил штраф.",
          {
            audio: [
              "You should have taken an umbrella.",
              "I should have learned the words before the test.",
              "He ought to have driven more slowly.",
              "You should have checked the weather forecast.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. You should have tolded me the truth.\n2. She ought to had apologised.\n3. We should of booked the tickets earlier.\n4. He should has checked the address.",
          {
            answer:
              "1. You should have told me the truth.\n2. She ought to have apologised.\n3. We should have booked the tickets earlier.\n4. He should have checked the address.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-02",
      title: "shouldn't have + V3: сожаление о сделанном",
      summary: "Говорим о том, что зря сделали: shouldn't have + V3, вопросы, краткие ответы и мягкие способы выразить сожаление.",
      blocks: [
        p(
          "Если should have + V3 — это «надо было», то shouldn't have + V3 — «не надо было, зря сделал». I shouldn't have eaten so much cake. — Мне не следовало есть столько торта (но я съел и теперь жалею). Конструкция описывает уже совершённое действие, которое говорящий считает ошибкой. Часто она сопровождается словами I wish…, If only… или интонацией сожаления.",
        ),
        table(
          ["Форма", "Пример", "Перевод"],
          [
            {
              cells: ["shouldn't have + V3", "I shouldn't have said that to her.", "Мне не следовало ей это говорить."],
              audio: ["I shouldn't have said that to her."],
            },
            {
              cells: ["should not have + V3 (полная форма)", "He should not have left the door unlocked.", "Ему не следовало оставлять дверь незапертой."],
              audio: ["He should not have left the door unlocked."],
            },
            {
              cells: ["Вопрос", "Shouldn't you have checked the map?", "Разве не надо было проверить карту?"],
              audio: ["Shouldn't you have checked the map?"],
            },
            {
              cells: ["Краткий ответ", "— I shouldn't have shouted at him. — No, you shouldn't have.", "— Мне не следовало на него кричать. — Да, не следовало."],
              audio: ["I shouldn't have shouted at him. No, you shouldn't have."],
            },
            {
              cells: ["Сожаление + but", "I shouldn't have trusted him, but he seemed so honest.", "Мне не следовало ему доверять, но он казался таким честным."],
              audio: ["I shouldn't have trusted him, but he seemed so honest."],
            },
          ],
        ),
        note(
          "Ошибки: shouldn't have went → shouldn't have gone; shouldn't have ate → shouldn't have eaten; shouldn't have did → shouldn't have done. Для сожаления о прошлом нельзя использовать mustn't have — только shouldn't have. Сравни: You shouldn't have paid for me — «зря ты за меня заплатил» (это не запрет, а сожаление и благодарность), а You mustn't pay for me — запрет на будущее. И не путай с didn't have to: didn't have to pay = «не нужно было платить, и ты не платил».",
        ),
        list([
          "I shouldn't have stayed up so late before the exam. — Мне не следовало так поздно ложиться перед экзаменом.",
          "She shouldn't have told him our secret. — Ей не следовало рассказывать ему наш секрет.",
          "We shouldn't have bought such an expensive car. — Нам не следовало покупать такую дорогую машину.",
          "You shouldn't have worried so much about the interview. — Ты зря так волновался из-за собеседования.",
          "— I shouldn't have lied to my parents. — No, you shouldn't have. — Мне не следовало врать родителям. — Да, не следовало.",
        ]),
        quiz(
          [
            q(
              "My stomach hurts. I ___ so much pizza at dinner.",
              ["shouldn't have eaten", "shouldn't have eat", "shouldn't ate", "didn't have to eat"],
              0,
              "Сожаление о съеденном: shouldn't have + V3 — shouldn't have eaten.",
            ),
            q(
              "Твой друг зря рассказал всем твой секрет. Ты говоришь: «Тебе не следовало это рассказывать». Выбери верное предложение.",
              ["You shouldn't have told them that.", "You shouldn't have tell them that.", "You shouldn't told them that.", "You mustn't have told them that."],
              0,
              "shouldn't have + V3: shouldn't have told. Для сожаления mustn't have не используется.",
            ),
            q(
              "— I shouldn't have shouted at the kids. — No, you ___.",
              ["shouldn't have", "shouldn't", "haven't", "didn't"],
              0,
              "Краткий ответ повторяет shouldn't have: No, you shouldn't have.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что бы ты не делал",
          "write",
          "~3 мин",
          "Напиши, что не следовало делать героям ситуаций. Используй shouldn't have + V3.\n1. Kate went to work with a high temperature. → ___\n2. We spent all our savings on a new TV. → ___\n3. I told my friend the ending of the film. → ___\n4. Tom lent his car to a stranger. → ___\n5. They left their luggage unattended at the station. → ___",
          {
            answer:
              "1. Kate shouldn't have gone to work with a high temperature.\n2. We shouldn't have spent all our savings on a new TV.\n3. I shouldn't have told my friend the ending of the film.\n4. Tom shouldn't have lent his car to a stranger.\n5. They shouldn't have left their luggage unattended at the station.",
          },
        ),
        task(
          "speak-1",
          "Мои мелкие сожаления",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, которые ты зря сделал на этой неделе, и объясни, почему. Используй shouldn't have + V3 и слова because / but.",
          {
            audio: [
              "I shouldn't have stayed up so late on Tuesday.",
              "I shouldn't have argued with my sister about such a small thing.",
              "I shouldn't have spent so much money at the weekend.",
              "I shouldn't have said that — it really hurt his feelings.",
            ],
          },
        ),
        task(
          "listen-1",
          "Сожаление или лишнее действие?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай реплики. Скажи, где говорящий сожалеет о сделанном (regret), а где просто сообщает, что действие было лишним, потому что не было необходимости (no necessity).",
          {
            audio: [
              "I shouldn't have bought this jacket — I already have three.",
              "You needn't have waited for me — I told you I would be late.",
              "She shouldn't have shared my photos without asking me.",
            ],
            answer:
              "1. Сожаление (зря купил куртку).\n2. Лишнее действие (зря ждал, необходимости не было).\n3. Сожаление (не следовало делиться фото без разрешения).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-03",
      title: "needn't have + V3 и didn't need to: ненужные действия в прошлом",
      summary: "Различаем зря совершённое действие (needn't have + V3) и действие, которого не было, потому что не было необходимости (didn't need to).",
      blocks: [
        p(
          "Обе конструкции говорят об отсутствии необходимости в прошлом, но на результат они смотрят по-разному. needn't have + V3 — действие всё-таки произошло, но в нём не было нужды: You needn't have bought milk — we already had some (ты купил, а молоко уже было). didn't need to + инфинитив — необходимости не было, и действие не совершалось: I didn't need to pay because the entrance was free (я не платил).",
        ),
        table(
          ["Конструкция", "Что произошло на самом деле", "Пример"],
          [
            {
              cells: ["needn't have + V3", "действие сделано, но зря", "You needn't have bought milk — we already had some."],
              audio: ["needn't have bought", "You needn't have bought milk — we already had some."],
            },
            {
              cells: ["didn't need to + V1", "действия не было", "I didn't need to pay because the entrance was free."],
              audio: ["I didn't need to pay because the entrance was free."],
            },
            {
              cells: ["Сравни", "действие было vs действия не было", "She didn't need to cook — we ordered pizza. / She needn't have cooked — we had already eaten."],
              audio: ["She didn't need to cook — we ordered pizza.", "She needn't have cooked — we had already eaten."],
            },
            {
              cells: ["didn't have to + V1", "нейтральный вариант: не было необходимости", "We didn't have to show our passports at the border."],
              audio: ["We didn't have to show our passports at the border."],
            },
            {
              cells: ["Отрицание и вопрос (needn't have)", "needn't have + V3; Need…? — редко", "You needn't have worried. / Need you have paid in advance?"],
              audio: ["You needn't have worried."],
            },
          ],
        ),
        note(
          "Главная ошибка — поставить needn't have, когда действия не было. I needn't have paid for the ticket значит «я всё-таки заплатил, и зря». Если я не платил, нужно I didn't need to pay. Конструкция didn't have to = didn't need to (нейтрально, без оттенка «зря»). После needn't have глагол стоит в третьей форме: needn't have waited (не needn't have wait). А после didn't need to — в начальной форме без to: didn't need to wait (не didn't need to waited).",
        ),
        list([
          "You needn't have cooked dinner — we had already eaten at the airport. — Ты зря готовил ужин — мы уже поели в аэропорту.",
          "I needn't have taken a taxi — the walk took only ten minutes. — Я зря взял такси — идти пешком было всего десять минут.",
          "We didn't need to show our passports at the border. — Нам не нужно было показывать паспорта на границе (и мы не показывали).",
          "She didn't need to buy a ticket because she had a free pass. — Ей не нужно было покупать билет, потому что у неё был бесплатный проездной.",
          "He needn't have printed the documents — everything was sent by email. — Он зря распечатал документы — всё отправили по почте.",
        ]),
        quiz(
          [
            q(
              "We had already booked the table, so you ___ another one.",
              ["needn't have reserved", "needn't have reserve", "didn't need to reserved", "mustn't have reserved"],
              0,
              "Столик всё-таки забронировали, но зря → needn't have + V3: needn't have reserved.",
            ),
            q(
              "The museum was free on Sunday, so we ___ for the tickets.",
              ["didn't need to pay", "needn't have paid", "needn't have pay", "didn't need paying"],
              0,
              "Мы не платили, потому что не было необходимости → didn't need to pay.",
            ),
            q(
              "I bought bread on the way home, but my flatmate had already bought some. I ___ any bread.",
              ["needn't have bought", "didn't need to buy", "needn't have buy", "didn't need buying"],
              0,
              "Хлеб всё-таки куплен, но зря → needn't have bought. didn't need to buy значило бы, что хлеб не покупали.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "needn't have или didn't need to?",
          "write",
          "~3 мин",
          "Выбери правильную форму и кратко объясни выбор:\n1. The cinema was free for students, so we ___ (pay / not pay).\n2. I ___ (buy) a new umbrella — my old one was in my bag all the time.\n3. She ___ (wait) for us — we arrived exactly on time.\n4. There was no homework, so I ___ (study) in the evening.\n5. You ___ (bring) sandwiches — we had lunch at the café.",
          {
            answer:
              "1. didn't need to pay (мы не платили).\n2. needn't have bought (купил, но зря).\n3. didn't need to wait (она не ждала).\n4. didn't need to study (я не занимался).\n5. needn't have brought (ты принёс, но зря).",
          },
        ),
        task(
          "speak-1",
          "Зря или не надо было?",
          "speak",
          "~2 мин",
          "Опиши вслух три ситуации из своей жизни, где ты сделал что-то зря (needn't have + V3), и две ситуации, где тебе не нужно было что-то делать и ты этого не делал (didn't need to).",
          {
            audio: [
              "I needn't have bought a new phone — my old one still works.",
              "I needn't have worried about the exam — it was really easy.",
              "I didn't need to get up early last Saturday, so I stayed in bed until eleven.",
              "We didn't need to queue — there were no people at all.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. You needn't have bought milk.\n2. I didn't need to paying because it was free.\n3. She needn't have went to the shop — we had everything.\n4. We needn't have reserve a table.\n5. He didn't need to went there.",
          {
            answer:
              "1. Верно (You needn't have bought milk).\n2. I didn't need to pay because it was free.\n3. She needn't have gone to the shop — we had everything.\n4. We needn't have reserved a table.\n5. He didn't need to go there.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-04",
      title: "could have + V3 и would have + V3: упущенные возможности",
      summary: "Говорим о том, что могли бы сделать, но не сделали (could have + V3), и о том, что сделали бы при другом условии (would have + V3).",
      blocks: [
        p(
          "could have + V3 — «мог бы (но не сделал)»: We could have won the game, but we made silly mistakes. Конструкция говорит об упущенной возможности или о том, что было возможно, но не произошло. would have + V3 — «сделал бы», если бы было условие: I would have called you if I had known. В отличие от could have, would have почти всегда опирается на условие (часто в Third Conditional) или на воображаемую ситуацию.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            {
              cells: ["could have + V3", "мог бы, но не сделал", "We could have caught the earlier train."],
              audio: ["could have caught", "We could have caught the earlier train."],
            },
            {
              cells: ["couldn't have + V3", "не мог бы / не смог бы", "I couldn't have done it without your help."],
              audio: ["I couldn't have done it without your help."],
            },
            {
              cells: ["would have + V3", "сделал бы при условии", "I would have called you if I had known."],
              audio: ["would have called", "I would have called you if I had known."],
            },
            {
              cells: ["wouldn't have + V3", "не сделал бы", "They wouldn't have missed the flight if they had left earlier."],
              audio: ["They wouldn't have missed the flight if they had left earlier."],
            },
            {
              cells: ["could have vs could", "упущенная возможность vs способность сейчас", "I could have helped you yesterday. — I can help you now."],
              audio: ["I could have helped you yesterday.", "I can help you now."],
            },
            {
              cells: ["was/were able to vs could have", "смог и сделал vs мог бы, но не сделал", "She was able to fix the car. — She could have fixed the car."],
              audio: ["She was able to fix the car.", "She could have fixed the car."],
            },
          ],
        ),
        note(
          "Типичные ошибки: could have + V2 (could have went → could have gone); could of — недопустимо на письме; после would have — только V3 (would have came → would have come). Сравни could have done и was able to do: could have done = «мог бы, но не сделал»; was able to do = «смог и сделал» (конкретный результат). И не путай would have + V3 с would + V1: I would help you now (сейчас) — I would have helped you then (тогда).",
        ),
        list([
          "We could have won the game, but we made silly mistakes. — Мы могли бы выиграть игру, но совершили глупые ошибки.",
          "You could have told me you were coming — I would have cooked something special. — Ты мог бы сказать, что придёшь — я бы приготовил что-нибудь особенное.",
          "I would have helped you if you had asked me. — Я бы помог тебе, если бы ты меня попросил.",
          "She could have applied for that job, but she didn't feel ready. — Она могла бы подать заявку на ту работу, но не чувствовала себя готовой.",
          "They wouldn't have missed the flight if they had left an hour earlier. — Они бы не опоздали на самолёт, если бы выехали на час раньше.",
        ]),
        quiz(
          [
            q(
              "You ___ me you were coming! I would have cooked something special.",
              ["could have told", "could have tell", "could told", "could have telled"],
              0,
              "Упущенная возможность: could have + V3 — could have told.",
            ),
            q(
              "I ___ you yesterday if you had asked me.",
              ["would have helped", "would helped", "would have help", "will have helped"],
              0,
              "Следствие при условии в прошлом: would have + V3 — would have helped.",
            ),
            q(
              "We lost the match by one point. We ___ it, but we made too many mistakes.",
              ["could have won", "could win", "would have win", "can have won"],
              0,
              "Упущенная возможность: could have won.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мог бы, но не…",
          "write",
          "~3 мин",
          "Закончи предложения, используя could have / would have + V3.\n1. I had enough money, so I ___ (buy) that jacket, but I didn't.\n2. If you had told me about the concert, I ___ (go) with you.\n3. She ___ (take) a taxi, but she decided to walk.\n4. If they had left earlier, they ___ (not / miss) the train.\n5. You ___ (call) me — I was at home all evening!",
          {
            answer:
              "1. could have bought\n2. would have gone\n3. could have taken\n4. wouldn't have missed\n5. could have called",
          },
        ),
        task(
          "speak-1",
          "Упущенные возможности",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх вещах, которые ты мог бы сделать, но не сделал (could have + V3), и об одной, которую сделал бы при другом условии (would have + V3).",
          {
            audio: [
              "I could have learned to play the guitar when I was a child.",
              "We could have gone to the seaside last summer, but we didn't save enough money.",
              "I would have studied abroad if my English had been better.",
              "She could have asked for help, but she was too proud.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки в предложениях:\n1. We could have went to the cinema last night.\n2. I would have came if you had called me.\n3. She could of taken the earlier bus.\n4. They would have arrived on time if they left earlier.\n5. He could have help us, but he didn't want to.",
          {
            answer:
              "1. We could have gone to the cinema last night.\n2. I would have come if you had called me.\n3. She could have taken the earlier bus.\n4. They would have arrived on time if they had left earlier.\n5. He could have helped us, but he didn't want to.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-05",
      title: "must have, might have и can't have: догадки о прошлом",
      summary: "Учимся строить логические догадки о прошлом: уверенность (must have), возможность (might / may have) и уверенное отрицание (can't have).",
      blocks: [
        p(
          "Когда мы не видели, что произошло, но хотим объяснить факты, используем модальные глаголы с have + V3. must have + V3 — почти уверенность: She must have forgotten her keys (свет не горит, ключи остались внутри — другого объяснения нет). might have / may have + V3 — предположение: He might have missed the bus. can't have + V3 — уверенность в обратном, что действие НЕ произошло: They can't have arrived yet — the train is still on its way.",
        ),
        table(
          ["Степень уверенности", "Конструкция", "Пример"],
          [
            {
              cells: ["почти уверен («должно быть»)", "must have + V3", "She must have forgotten her keys."],
              audio: ["must have forgotten", "She must have forgotten her keys."],
            },
            {
              cells: ["возможно («может быть»)", "might / may have + V3", "He might have got stuck in traffic."],
              audio: ["might have got", "He might have got stuck in traffic."],
            },
            {
              cells: ["уверен, что нет («не может быть»)", "can't have + V3", "They can't have arrived yet."],
              audio: ["can't have arrived", "They can't have arrived yet."],
            },
            {
              cells: ["вопрос-догадка", "Where could he have gone?", "Where could he have gone? His phone is switched off."],
              audio: ["Where could he have gone?"],
            },
            {
              cells: ["альтернатива с perhaps", "Perhaps / Maybe + Past Simple", "Maybe he missed the bus. = He might have missed the bus."],
              audio: ["Maybe he missed the bus.", "He might have missed the bus."],
            },
            {
              cells: ["сравни с настоящим", "must be / might be / can't be", "He must be tired. — He must have been tired."],
              audio: ["He must be tired.", "He must have been tired."],
            },
          ],
        ),
        note(
          "Важно: mustn't have + V3 для догадки НЕ используется — «не может быть, чтобы» передаём через can't have + V3: They can't have arrived (не mustn't have arrived). Не путай must have + V3 («должно быть, сделал») и had to («пришлось»): She had to leave — ей пришлось уйти (мы знаем, что она ушла); She must have left — должно быть, она ушла (мы делаем вывод). После have — только V3: must have forgotten (не must have forgot).",
        ),
        list([
          "The light is on, so she must have come home. — Свет горит, значит, она, должно быть, пришла домой.",
          "He might have left his umbrella on the bus. — Возможно, он оставил зонт в автобусе.",
          "They can't have finished the project so quickly — it was too difficult. — Не может быть, чтобы они так быстро закончили проект — он был слишком сложным.",
          "She may have moved to another city — nobody has seen her for months. — Возможно, она переехала в другой город — её не видели уже несколько месяцев.",
          "Where could he have gone? His phone is switched off. — Куда он мог уйти? Его телефон выключен.",
        ]),
        quiz(
          [
            q(
              "The ground is wet this morning. It ___ heavily last night.",
              ["must have rained", "must have rain", "mustn't have rained", "can have rained"],
              0,
              "Уверенный вывод из факта: must have + V3 — must have rained.",
            ),
            q(
              "They ___ arrived yet — their car is still parked outside.",
              ["can't have", "mustn't have", "must have", "might have"],
              0,
              "Уверенность, что действие не произошло: can't have + V3 — can't have arrived.",
            ),
            q(
              "— Where is Anna? She isn't answering her phone. — I don't know. She ___ have gone to the gym — she often goes there at this time.",
              ["might", "must", "can't", "should"],
              0,
              "Неуверенная догадка: might have gone. must have — почти уверенность, can't have — исключает возможность, should have — «следовало».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Догадки о прошлом",
          "write",
          "~3 мин",
          "Составь предположение о прошлом по ситуации, используя must / might / can't + have + V3.\n1. The door is open and there are muddy footprints on the floor. (the children / come in) → ___\n2. My keys aren't in my bag. (I / leave them at home) → ___\n3. Alex has a huge smile on his face. (he / get the job) → ___\n4. The train left ten minutes ago. (she / miss it) → ___\n5. The fridge is completely empty. (my brother / eat all the food) → ___",
          {
            answer:
              "1. The children must have come in.\n2. I might have left them at home.\n3. He must have got the job.\n4. She might have missed it.\n5. My brother must have eaten all the food.",
          },
        ),
        task(
          "speak-1",
          "Что произошло?",
          "speak",
          "~2 мин",
          "Посмотри на три ситуации и вслух объясни их, используя must have / might have / can't have + V3:\n1) Твой друг опаздывает на встречу и не отвечает на звонки.\n2) Соседка выглядит очень счастливой.\n3) В офисе никого нет, хотя рабочий день ещё не закончился.",
          {
            audio: [
              "He might have got stuck in traffic.",
              "She must have received some good news.",
              "They can't have gone home — it's only four o'clock.",
              "Maybe she left early today.",
            ],
          },
        ),
        task(
          "check-1",
          "Догадка или обязанность?",
          "check",
          "~2 мин",
          "Прочитай предложения и скажи, где речь о догадке (deduction), а где о необходимости / обязанности (obligation).\n1. She had to leave early.\n2. She must have left her umbrella at home.\n3. We had to wait for two hours.\n4. They must have taken the wrong bus.\n5. He can't have written this letter — he doesn't even know her name.",
          {
            answer:
              "1. Обязанность (пришлось уйти рано).\n2. Догадка (должно быть, оставила зонт дома).\n3. Обязанность (пришлось ждать два часа).\n4. Догадка (должно быть, сели не на тот автобус).\n5. Догадка (не может быть, чтобы он написал это письмо).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-06",
      title: "should have, could have, might have: предположения о прошлом",
      summary: "Учимся объяснять, что могло произойти, и делать предположения с could have / might have, а также говорить об ожиданиях с should have.",
      blocks: [
        p(
          "Те же конструкции помогают строить предположения о том, что произошло. could have и might have + V3 говорят о возможных объяснениях: He might have got stuck in traffic. could have звучит чуть увереннее: He could have forgotten about the meeting. А should have + V3 выражает ожидание, которое пока не оправдалось: He should have been here by now. — Он уже должен был бы быть здесь (но его всё ещё нет).",
        ),
        table(
          ["Конструкция", "Оттенок", "Пример"],
          [
            {
              cells: ["might have + V3", "возможно, произошло (нейтрально)", "She might have taken a later train."],
              audio: ["She might have taken a later train."],
            },
            {
              cells: ["could have + V3", "возможно, произошло; не исключено", "He could have forgotten about the meeting."],
              audio: ["He could have forgotten about the meeting."],
            },
            {
              cells: ["may have + V3", "возможно, произошло (формальнее)", "They may have moved to another flat."],
              audio: ["They may have moved to another flat."],
            },
            {
              cells: ["should have + V3", "должно было произойти к настоящему моменту (ожидание)", "The parcel should have arrived by now."],
              audio: ["The parcel should have arrived by now."],
            },
            {
              cells: ["can't have + V3", "не может быть, чтобы произошло", "He can't have taken the car — the keys are on the table."],
              audio: ["He can't have taken the car — the keys are on the table."],
            },
          ],
        ),
        note(
          "Разницу между should have + V3 как упрёком и как ожиданием видно из контекста: You should have called me — упрёк (ты не позвонил); The parcel should have arrived by now — ожидание (по срокам посылка уже должна была прийти). Для предположений о прошлом нельзя использовать must not have — только can't have. В беглой речи might have звучит как /ˈmaɪtəv/: He might've called.",
        ),
        list([
          "— Why is he so late? — He might have got stuck in traffic. — Почему он так опаздывает? — Возможно, застрял в пробке.",
          "She hasn't answered my message. She could have left her phone at home. — Она не ответила на сообщение. Возможно, оставила телефон дома.",
          "The tickets should have arrived by now — I ordered them ten days ago. — Билеты уже должны были прийти — я заказал их десять дней назад.",
          "They may have changed their plans. Let's call them. — Возможно, они изменили планы. Давай им позвоним.",
          "He can't have taken the car — the keys are on the table. — Не может быть, чтобы он взял машину — ключи на столе.",
        ]),
        quiz(
          [
            q(
              "— Why is he so late? — I don't know. He ___ have got stuck in traffic.",
              ["might", "must", "should", "can't"],
              0,
              "Говорящий не уверен («I don't know»), поэтому нужна догадка с might have. must have — почти уверенность, should have — «следовало».",
            ),
            q(
              "The parcel ___ have arrived by now — I ordered it ten days ago!",
              ["should", "must", "might", "can't"],
              0,
              "Ожидание, которое пока не оправдалось: should have arrived by now — «уже должна была прийти».",
            ),
            q(
              "He ___ have taken the car — the keys are still on the table.",
              ["can't", "mustn't", "shouldn't", "mightn't"],
              0,
              "Уверенность, что действие не произошло: can't have taken. mustn't have для догадки не используется.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Придумай объяснение",
          "write",
          "~3 мин",
          "Напиши по одному предположению к каждой ситуации, используя might / could / must / can't + have + V3.\n1. Your friend isn't answering her phone.\n2. The shop is closed at 3 p.m.\n3. There is no milk in the fridge, but you bought some yesterday.\n4. Your neighbour's car has a big scratch on the door.",
          {
            answer:
              "Образец: 1. She might have left her phone at home. / She could have gone to the cinema.\n2. It might have closed early today.\n3. My brother must have drunk it.\n4. He might have had a small accident in the car park.",
          },
        ),
        task(
          "speak-1",
          "Почему так вышло?",
          "speak",
          "~2 мин",
          "Посмотри на три ситуации и вслух предположи, что произошло. Используй might have / could have / must have / should have + V3:\n1) В квартире горит свет, но никто не открывает дверь.\n2) Посылка не пришла, хотя её отправили неделю назад.\n3) Огромная очередь у входа в кино.",
          {
            audio: [
              "Someone might have left the lights on.",
              "The parcel should have arrived by now — maybe it got lost.",
              "They might have come to see the new film.",
              "He could have fallen asleep on the sofa.",
            ],
          },
        ),
        task(
          "listen-1",
          "Упрёк или ожидание?",
          "listen",
          "~2 мин",
          "Послушай предложения и определи, где should have выражает упрёк, а где — ожидание.",
          {
            audio: [
              "You should have told me about the meeting.",
              "The bus should have arrived ten minutes ago.",
              "She should have apologised for being late.",
              "The results should have been published by now.",
            ],
            answer:
              "1. Упрёк (не сказал).\n2. Ожидание (по расписанию автобус уже должен был прийти).\n3. Упрёк (не извинилась).\n4. Ожидание (результаты уже должны были опубликовать).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-07",
      title: "Даю оценку прошлым событиям и поступкам",
      summary: "Собираем лексику для оценки прошлого: criticism, reproach, careless, inconsiderate, advisable, thoughtful, it serves you right и другие фразы.",
      blocks: [
        p(
          "Чтобы оценивать прошлые события, мало одних модальных глаголов — нужны точные слова. Вместо «You were bad» скажи: It was careless of you to leave the door unlocked. Или: It was an unwise decision. Полезно различать оценку поступка (careless, thoughtless, unwise, foolish) и оценку человека (inconsiderate, thoughtful, sensible).",
        ),
        table(
          ["Слово / фраза", "Значение", "Пример"],
          [
            {
              cells: ["careless", "небрежный, невнимательный", "It was careless of me to leave my phone on the bus."],
              audio: ["careless", "It was careless of me to leave my phone on the bus."],
            },
            {
              cells: ["thoughtless", "бездумный, нечуткий", "It was a thoughtless remark that hurt her feelings."],
              audio: ["thoughtless", "It was a thoughtless remark that hurt her feelings."],
            },
            {
              cells: ["inconsiderate", "невнимательный к другим, бестактный", "It's inconsiderate to play loud music late at night."],
              audio: ["inconsiderate", "It's inconsiderate to play loud music late at night."],
            },
            {
              cells: ["unwise / foolish", "неразумный / глупый", "It was unwise of you to lend him so much money."],
              audio: ["unwise", "It was unwise of you to lend him so much money."],
            },
            {
              cells: ["sensible", "разумный, благоразумный", "It would have been more sensible to check the timetable."],
              audio: ["sensible", "It would have been more sensible to check the timetable."],
            },
            {
              cells: ["thoughtful", "заботливый, внимательный к другим", "That was very thoughtful of you — thank you!"],
              audio: ["thoughtful", "That was very thoughtful of you — thank you!"],
            },
            {
              cells: ["advisable / inadvisable", "разумно / неразумно (рекомендуется / нет)", "It's advisable to book a table in advance."],
              audio: ["advisable", "It's advisable to book a table in advance."],
            },
            {
              cells: ["reproach / criticism", "упрёк / критика", "He gave me a look of reproach when I arrived late."],
              audio: ["reproach", "He gave me a look of reproach when I arrived late."],
            },
          ],
        ),
        note(
          "Конструкции оценки: It was careless / unwise / foolish / thoughtful OF you to do something (о человеке) и It was a careless / thoughtless mistake (о поступке). С прилагательными advisable / inadvisable / sensible / unwise используем It is / It would be + прилагательное + to do: It would be inadvisable to drive in such heavy snow. Не путай sensible («разумный») и sensitive («чувствительный»): a sensible decision — разумное решение.",
        ),
        list([
          "It was careless of me to leave my phone on the bus. — С моей стороны было невнимательно оставить телефон в автобусе.",
          "It was thoughtless of him not to invite her. — Бестактно с его стороны было не пригласить её.",
          "It's advisable to book a table in advance at the weekend. — В выходные разумно бронировать столик заранее.",
          "It would be inadvisable to drive in such heavy snow. — В такой сильный снег ехать на машине было бы неразумно.",
          "You didn't revise and failed the test? It serves you right! — Не готовился и провалил тест? Так тебе и надо!",
        ]),
        quiz(
          [
            q(
              "It was very ___ of you to send flowers to my mum in hospital — she was really touched.",
              ["thoughtful", "thoughtless", "careless", "inadvisable"],
              0,
              "thoughtful — внимательный, заботливый: человек думает о других.",
            ),
            q(
              "It's ___ to book a table in advance at a popular restaurant — you may not get a seat otherwise.",
              ["advisable", "inadvisable", "careless", "thoughtless"],
              0,
              "advisable — разумно, рекомендуется.",
            ),
            q(
              "Leaving your passport on the beach was really ___ of you.",
              ["careless", "thoughtful", "sensible", "advisable"],
              0,
              "careless — невнимательный, небрежный.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Оцени поступок",
          "write",
          "~3 мин",
          "Прочитай ситуации и оцени поступок, используя It was + прилагательное + of somebody + to do или It's + прилагательное + to do. Выбери слова: careless, thoughtful, unwise, inconsiderate, advisable.\n1. Ты пообещал другу помочь и приехал вовремя. → ___\n2. Он включил громкую музыку в два часа ночи. → ___\n3. Я не проверил, есть ли у меня билет, и опоздал на поезд. → ___\n4. Она одолжила незнакомцу крупную сумму. → ___\n5. Перед поездкой лучше купить страховку. → ___",
          {
            answer:
              "1. It was thoughtful of me to come on time and keep my promise.\n2. It was inconsiderate of him to play loud music at two in the morning.\n3. It was careless of me not to check whether I had the ticket.\n4. It was unwise of her to lend a large sum of money to a stranger.\n5. It's advisable to buy insurance before the trip.",
          },
        ),
        task(
          "speak-1",
          "Мой поступок",
          "speak",
          "~2 мин",
          "Опиши вслух один свой поступок, который ты считаешь неразумным, и один, которым гордишься. Используй it was unwise / careless of me to…, it was thoughtful of me to…, it would have been more sensible to…",
          {
            audio: [
              "It was unwise of me to lend him my car.",
              "It would have been more sensible to check the weather forecast.",
              "It was careless of me to leave my keys in the car.",
              "It was thoughtful of me to visit my grandmother on Sunday.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Запомни полезные фразы",
          "repeat",
          "~3 мин за подход",
          "Прочитай вслух фразы три раза, затем закрой урок и повтори их по памяти: it serves you right, better luck next time, with the benefit of hindsight, it was careless of me, it would have been more sensible.",
          { repeat: "3 раза сегодня; повтори фразы через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-08",
      title: "Рассказываю о ситуации, в которой можно было поступить иначе (5–6 предложений)",
      summary: "Учимся рассказывать историю о неудаче и анализировать её с помощью модальных глаголов в значении прошлого.",
      blocks: [
        p(
          "Хороший рассказ о неудаче состоит из трёх частей: что произошло (факты), почему так вышло (причина) и как можно было поступить иначе (оценка и сожаление). Факты передаём через Past Simple и Past Perfect, а оценку — через should have / could have / might have / needn't have + V3. Например: I failed my driving test because I was too nervous. I should have practised more. I could have taken a few more lessons. I needn't have worried so much about the examiner.",
        ),
        list(
          [
            "1) Факт: что случилось и когда. — Last month I failed my driving test.",
            "2) Причина: почему так вышло. — I was too nervous and made a silly mistake.",
            "3) Упущенные возможности: could have / should have + V3. — I should have practised more. I could have taken a few more lessons.",
            "4) Лишние действия: needn't have + V3. — I needn't have worried so much about the examiner.",
            "5) Догадка о причине: might have / must have + V3. — I must have been too tired that morning.",
            "6) Вывод и урок на будущее: from now on, next time, I'll make sure…",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Полезные фразы", "Пример"],
          [
            {
              cells: ["Введение", "Last month / Last year / A few weeks ago", "Last year I took part in a school competition."],
              audio: ["Last year I took part in a school competition."],
            },
            {
              cells: ["Причина", "because / so / that's why", "I was too nervous, so I forgot half of my speech."],
              audio: ["I was too nervous, so I forgot half of my speech."],
            },
            {
              cells: ["Оценка", "should have / could have / might have + V3", "I should have prepared better. I could have asked my teacher for help."],
              audio: ["I should have prepared better.", "I could have asked my teacher for help."],
            },
            {
              cells: ["Лишнее", "needn't have + V3", "I needn't have spent the whole night revising."],
              audio: ["I needn't have spent the whole night revising."],
            },
            {
              cells: ["Догадка", "must have / might have + V3", "I must have looked really tired."],
              audio: ["I must have looked really tired."],
            },
            {
              cells: ["Вывод", "from now on / next time", "From now on, I'll start preparing much earlier."],
              audio: ["From now on, I'll start preparing much earlier."],
            },
          ],
        ),
        note(
          "В рассказе о прошлом важно не смешивать факты и оценку. Факт: I forgot my lines (что было). Оценка: I should have learned them by heart (что следовало сделать). Частая ошибка — поставить should have вместо Past Simple, когда речь просто о факте: Yesterday I should have gone to school (неверно, если ты действительно пошёл) → Yesterday I went to school. И наоборот: если оцениваешь, не говори просто I didn't study more — нужно I should have studied more.",
        ),
        quiz(
          [
            q(
              "Last term I failed my maths exam. I ___ more before the test — I only revised for one evening.",
              ["should have practised", "should practise", "should have practise", "must have practised"],
              0,
              "Оценка прошлого: should have + V3 — should have practised.",
            ),
            q(
              "We got lost in the city centre, so we missed the start of the show. We ___ the route before leaving the hotel.",
              ["should have checked", "should check", "must have checked", "needn't have checked"],
              0,
              "Упущенная возможность в прошлом: should have checked.",
            ),
            q(
              "I spent the whole night worrying, but the exam was much easier than I had expected. I ___ so much.",
              ["needn't have worried", "didn't need to worry", "mustn't have worried", "can't have worried"],
              0,
              "Волнение всё-таки было, но оно оказалось лишним: needn't have worried. didn't need to worry значило бы, что говорящий не волновался.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи историю по плану",
          "write",
          "~4 мин",
          "Вспомни ситуацию, когда ты мог бы поступить иначе (проваленный тест, опоздание, ссора). Напиши 5–6 предложений по плану: факт → причина → should have / could have → needn't have → вывод (from now on / next time).",
          {
            answer:
              "Образец: Last month I missed my train to the airport and nearly missed my flight. I was late because I forgot to set my alarm. I should have set two alarms the night before. I could have checked the departure time more carefully. I needn't have panicked so much — the flight was delayed by an hour. From now on, I'll always set an alarm and leave home earlier.",
          },
        ),
        task(
          "speak-1",
          "Перескажи без подглядывания",
          "speak",
          "~2 мин",
          "Расскажи свою историю вслух, не подглядывая в текст. Постарайся использовать не меньше четырёх модальных конструкций с have + V3.",
          {
            audio: [
              "Last term I could have got better marks.",
              "I should have asked for help earlier.",
              "I needn't have been so nervous.",
              "From now on, I'll plan my time better.",
            ],
          },
        ),
        task(
          "check-1",
          "Факт или оценка?",
          "check",
          "~2 мин",
          "Прочитай предложения и скажи, где просто факт (fact), а где оценка прошлого (regret / criticism).\n1. I forgot my lines during the performance.\n2. I should have learned them by heart.\n3. We didn't book the tickets in advance.\n4. We could have booked the tickets earlier.\n5. I needn't have written such a long report.",
          {
            answer:
              "1. Факт.\n2. Оценка (сожаление).\n3. Факт.\n4. Оценка (упущенная возможность).\n5. Оценка (зря написал).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-modals-past-09",
      title: "Пишу короткий текст «Что я мог бы сделать лучше» (5–6 предложений)",
      summary: "Пишем мини-текст на 5–6 предложений с оценкой собственных ошибок, выводом и планами на будущее.",
      blocks: [
        p(
          "В заключительном тексте «Что я мог бы сделать лучше» ты оцениваешь свой учебный или жизненный опыт: что было не так, что следовало сделать иначе, какие действия оказались лишними. Каждое предложение — это либо факт, либо оценка. Объём — 5–6 предложений, и в каждом втором желательно использовать модальную конструкцию с have + V3.",
        ),
        list(
          [
            "1) Введение: о каком опыте пойдёт речь. — Last term was quite difficult for me.",
            "2) Ошибка или неудача (факт). — I got a low mark in my English test.",
            "3) Что следовало сделать (should have + V3). — I should have revised the grammar more carefully.",
            "4) Что можно было сделать (could have + V3). — I could have asked the teacher for extra materials.",
            "5) Что было лишним (needn't have + V3). — I needn't have spent so much time on one topic.",
            "6) Вывод (from now on / next time). — From now on, I'll make a study plan every week.",
          ],
          true,
        ),
        table(
          ["Полезные фразы", "Когда использовать", "Пример"],
          [
            {
              cells: ["With the benefit of hindsight", "подвести итог, оглядываясь назад", "With the benefit of hindsight, I should have started revising earlier."],
              audio: ["With the benefit of hindsight, I should have started revising earlier."],
            },
            {
              cells: ["If I had…, I would have…", "Third Conditional как альтернатива", "If I had made a plan, I would have passed the test."],
              audio: ["If I had made a plan, I would have passed the test."],
            },
            {
              cells: ["I should have known better", "сожаление о том, что знал, как правильно", "I should have known better than to leave everything until the last minute."],
              audio: ["I should have known better than to leave everything until the last minute."],
            },
            {
              cells: ["It was careless / unwise of me", "оценка себя", "It was careless of me to lose my notes."],
              audio: ["It was careless of me to lose my notes."],
            },
            {
              cells: ["next time / from now on", "планы на будущее", "Next time, I'll think twice before choosing a topic."],
              audio: ["Next time, I'll think twice before choosing a topic."],
            },
            {
              cells: ["I'll make sure (that)…", "вывод", "I'll make sure I start preparing on time."],
              audio: ["I'll make sure I start preparing on time."],
            },
          ],
        ),
        note(
          "Частые ошибки в таком тексте: 1) should have + V2 (should have wrote → should have written); 2) лишнее to после модального (I should to have studied → I should have studied); 3) перенос оценки в настоящее: I should have worked harder now (неверно — либо I should work harder now, либо I should have worked harder then). Помни: should have критикует действие, а не тебя как личность, поэтому такое сочинение звучит честно и по-взрослому.",
        ),
        quiz(
          [
            q(
              "В тексте «Что я мог бы сделать лучше» ты хочешь написать: «Оглядываясь назад, я понимаю, что мне следовало начать готовиться раньше». Выбери лучший вариант.",
              [
                "With the benefit of hindsight, I should have started revising earlier.",
                "With the benefit of hindsight, I should start revising earlier.",
                "With the benefit of hindsight, I should have start revising earlier.",
                "With the benefit of hindsight, I must have started revising earlier.",
              ],
              0,
              "Оценка прошлого: should have + V3 — should have started.",
            ),
            q(
              "Какое предложение лучше всего подходит для вывода в тексте «Что я мог бы сделать лучше»?",
              [
                "From now on, I'll make a study plan every week and stick to it.",
                "Last term was quite difficult for me.",
                "I got a low mark in my English test.",
                "I needn't have spent so much time on one topic.",
              ],
              0,
              "Вывод — это план на будущее (from now on + will), а не факт или оценка из середины текста.",
            ),
            q(
              "В предложении «I needn't have ___ so much time on one grammar rule» выбери правильную форму глагола.",
              ["spent", "spend", "spending", "to spend"],
              0,
              "После needn't have — третья форма глагола (V3): spent.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст",
          "write",
          "~6 мин",
          "Напиши короткий текст «Что я мог бы сделать лучше» (5–6 предложений) о своей учёбе или другом опыте. Следуй плану из урока и используй минимум три модальные конструкции с have + V3 (should have, could have, needn't have, might have).",
          {
            answer:
              "Образец: Last term was quite difficult for me. I got a low mark in my English test because I had studied only two days before it. I should have started revising at least a week earlier. I could have asked my teacher for extra materials, and I needn't have spent so much time on one grammar rule. With the benefit of hindsight, I should have made a study plan. From now on, I'll prepare for every test in small steps and think twice before leaving everything until the last minute.",
          },
        ),
        task(
          "speak-1",
          "Расскажи текст вслух",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух, а затем перескажи его по памяти. Обрати внимание на произношение сокращений: should've /ˈʃʊdəv/, could've /ˈkʊdəv/, needn't have /ˈniːdntəv/.",
          {
            audio: [
              "I should have started revising earlier.",
              "I could have asked my teacher for help.",
              "I needn't have worried so much.",
              "From now on, I'll plan my time better.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Проверь текст по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь свой текст по пунктам: 1) 5–6 предложений; 2) есть факт, оценка и вывод; 3) минимум три конструкции have + V3; 4) после have везде V3 (третья форма); 5) нет should of и mustn't have для догадки; 6) есть фраза from now on или next time. Затем прочитай текст преподавателю или сильному знакомому и попроси указать на неточности в модальных конструкциях.",
        ),
      ],
    },
  ],
};
