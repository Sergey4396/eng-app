// Урок B1.1 · Тема «Телефон, письма и вежливые просьбы» (communication).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const COMMUNICATION_LESSON: CourseLesson = {
  slug: "communication",
  title: "Телефон, письма и вежливые просьбы",
  subtitle:
    "Учимся вежливо задавать вопросы и просить, говорить по телефону, писать официальные и дружеские письма, выбирать способ связи и договариваться о встрече.",
  sections: [
    {
      itemId: "b1a-communication-01",
      title: "Косвенные вопросы: Could you tell me…? Do you know…?",
      summary: "Учимся вежливо спрашивать с помощью косвенных вопросов: Could you tell me…? и Do you know…?",
      blocks: [
        p(
          "Косвенный вопрос (indirect question) — это вежливая форма вопроса. Мы не спрашиваем прямо «Где банк?», а говорим «Не могли бы вы сказать, где банк?». В английском такая форма звучит особенно вежливо и часто используется с незнакомыми людьми, в магазине, отеле или на улице.",
        ),
        table(
          ["Прямой вопрос", "Косвенный вопрос", "Перевод"],
          [
            ["Where is the station?", "Could you tell me where the station is?", "Не могли бы вы сказать, где станция?"],
            ["What time does the train leave?", "Do you know what time the train leaves?", "Вы не знаете, во сколько уходит поезд?"],
            ["How much does this cost?", "Could you tell me how much this costs?", "Не могли бы вы сказать, сколько это стоит?"],
            ["Is there a café near here?", "Do you know if there is a café near here?", "Вы не знаете, есть ли здесь поблизости кафе?"],
            ["When does the museum open?", "Do you know when the museum opens?", "Ты не знаешь, когда открывается музей?"],
          ],
        ),
        note(
          "Формула косвенного вопроса: вежливая фраза (Could you tell me…? / Do you know…?) + вопросительное слово (where, what, when, how much) + подлежащее + глагол. В конце всё равно ставится вопросительный знак, потому что всё предложение — вопрос.",
        ),
        list([
          "Could you tell me…? — Не могли бы вы сказать…? (вежливо, нейтрально и официально)",
          "Do you know…? — Вы не знаете…? / Ты не знаешь…? (разговорно, нейтрально)",
          "Can you tell me…? — Можешь сказать…? (менее формально)",
          "I was wondering… — Я хотел(а) бы узнать… (очень вежливо, звучит мягче)",
        ]),
        quiz(
          [
            q("Как вежливо спросить, где находится банк, с помощью Could you tell me…?", ["Could you tell me where is the bank?", "Could you tell me where the bank is?", "Could you tell me where does the bank?", "Could you tell me where is bank?"], 1, "После Could you tell me…? порядок слов прямой: where the bank is."),
            q("Выберите правильный косвенный вопрос к «What time does the train leave?»", ["Do you know what time does the train leave?", "Do you know what time the train leaves?", "Do you know what time is the train leave?", "Do you know what time the train leave?"], 1, "В косвенном вопросе убираем does, а глагол ставим в нужную форму: the train leaves."),
            q("«Вы не знаете, есть ли здесь поблизости кафе?» — выберите правильный вариант.", ["Do you know is there a café near here?", "Do you know if there is a café near here?", "Do you know if is there a café near here?", "Do you know there is a café near here?"], 1, "Вопрос без вопросительного слова присоединяем с помощью if: Do you know if there is…?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преврати прямые вопросы в вежливые",
          "write",
          "~3 мин",
          "Перепиши вопросы, начиная с фразы в скобках:\n1. Where is the supermarket? (Could you tell me…)\n2. What time does the film start? (Do you know…)\n3. Is there a hotel near the station? (Do you know…)\n4. How much does a ticket cost? (Could you tell me…)\n5. When does the shop close? (Do you know…)",
          {
            answer:
              "1. Could you tell me where the supermarket is?\n2. Do you know what time the film starts?\n3. Do you know if there is a hotel near the station?\n4. Could you tell me how much a ticket costs?\n5. Do you know when the shop closes?",
          },
        ),
        task(
          "speak-1",
          "Задай три вежливых вопроса",
          "speak",
          "~2 мин",
          "Представь, что ты в незнакомом городе. Проговори вслух три вежливых вопроса с Could you tell me…? и Do you know…?: где метро, когда открывается музей, есть ли рядом кафе.",
          {
            audio: [
              "Excuse me, could you tell me where the metro station is?",
              "Do you know when the museum opens?",
              "Do you know if there is a café near here?",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и скажи, что хочет узнать говорящий",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай вопросы. Напиши по-русски, что хочет узнать каждый человек.",
          {
            audio: [
              "Excuse me, could you tell me where the nearest chemist's is?",
              "Do you know what time the next bus leaves?",
              "Could you tell me how much this jacket costs?",
            ],
            answer: "1. Где ближайшая аптека.\n2. Во сколько уходит следующий автобус.\n3. Сколько стоит эта куртка.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-02",
      title: "Порядок слов в косвенном вопросе: без do и did",
      summary: "Убираем вспомогательные do / does / did и ставим глагол в нужную форму — главное правило косвенных вопросов.",
      blocks: [
        p(
          "В косвенном вопросе порядок слов становится таким же, как в утверждении: подлежащее → глагол. Вспомогательные do, does и did исчезают, а основной глагол получает нужную форму: -s или прошедшее время.",
        ),
        table(
          ["Прямой вопрос", "Что меняется", "Косвенный вопрос"],
          [
            ["What time does it open?", "does исчезает, open → opens", "Do you know what time it opens?"],
            ["Where did he go?", "did исчезает, go → went", "Could you tell me where he went?"],
            ["Why is she late?", "is встаёт после подлежащего", "Do you know why she is late?"],
            ["Can I pay by card?", "can встаёт после подлежащего", "Could you tell me if I can pay by card?"],
            ["Has he arrived?", "has встаёт после подлежащего", "Do you know if he has arrived?"],
          ],
        ),
        note(
          "Не путай: в косвенном вопросе НЕЛЬЗЯ говорить «Do you know where does he live?» или «Could you tell me where did she go?». Правильно: Do you know where he lives? Could you tell me where she went?",
        ),
        list([
          "Where is he? → Do you know where he is?",
          "What does she want? → Could you tell me what she wants?",
          "When did they arrive? → Do you know when they arrived?",
          "Is there a lift? → Could you tell me if there is a lift?",
          "Can she swim? → Do you know if she can swim?",
        ]),
        quiz(
          [
            q("Выбери правильный косвенный вопрос к «Where did he go?»", ["Could you tell me where did he go?", "Could you tell me where he did go?", "Could you tell me where he went?", "Could you tell me where did he went?"], 2, "Did исчезает, а глагол go становится went: where he went."),
            q("В каком предложении нет ошибки?", ["Do you know what time does the shop open?", "Do you know what time the shop opens?", "Do you know what time the shop does open?", "Do you know what time opens the shop?"], 1, "После Do you know — прямой порядок слов и никакого does: the shop opens."),
            q("«Ты не знаешь, есть ли поблизости аптека?» — какой вариант правильный?", ["Do you know if there is a chemist's near here?", "Do you know if is there a chemist's near here?", "Do you know is there a chemist's near here?", "Do you know that there is a chemist's near here?"], 0, "Общий вопрос превращаем в придаточное с if, порядок слов прямой: if there is…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Убери do, does и did",
          "write",
          "~3 мин",
          "Закончи косвенные вопросы, поставив глагол в правильную форму:\n1. Do you know where she ___ (live)?\n2. Could you tell me when the film ___ (start)?\n3. Do you know why they ___ (be) late yesterday?\n4. Could you tell me where you ___ (buy) this bag?\n5. Do you know if he ___ (can) drive?",
          {
            answer:
              "1. lives\n2. starts\n3. were\n4. bought\n5. can",
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом косвенном вопросе есть ошибка. Исправь её:\n1. Do you know where does he live?\n2. Could you tell me what time does the train leave?\n3. Do you know if is there a bank near here?\n4. Could you tell me where did you go last summer?\n5. Do you know what time is it?",
          {
            answer:
              "1. Do you know where he lives?\n2. Could you tell me what time the train leaves?\n3. Do you know if there is a bank near here?\n4. Could you tell me where you went last summer?\n5. Do you know what time it is?",
          },
        ),
        task(
          "speak-1",
          "Переспроси вежливо",
          "speak",
          "~2 мин",
          "Проговори вслух: сначала прямой вопрос, затем тот же вопрос в вежливой форме с Do you know…? или Could you tell me…? Не забудь убрать do / did.",
          {
            audio: [
              "Where does she work? — Do you know where she works?",
              "When did the film start? — Could you tell me when the film started?",
              "Is the museum open on Mondays? — Do you know if the museum is open on Mondays?",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-03",
      title: "Косвенные вопросы для вежливых просьб",
      summary: "Используем косвенные вопросы, чтобы вежливо попросить информацию, помощь или разрешение.",
      blocks: [
        p(
          "Косвенные вопросы помогают не только узнать информацию, но и вежливо попросить об услуге или разрешении. Сравни: «How much is it?» звучит прямо, а «Could you tell me how much it is?» — мягко и вежливо.",
        ),
        table(
          ["Ситуация", "Вежливая просьба", "Возможный ответ"],
          [
            ["В магазине", "Could you tell me how much this costs?", "Of course. It's twelve pounds."],
            ["На улице", "Do you know if there is a café near here?", "Yes, there's one on the corner."],
            ["В отеле", "Could you tell me what time breakfast is served?", "From seven to ten."],
            ["На вокзале", "Do you know which platform the train leaves from?", "Platform four."],
            ["В библиотеке", "Could you tell me how I can join the library?", "Sure. Just fill in this form."],
          ],
        ),
        note(
          "В вопросе «Do you know where I can buy tickets?» после where I can порядок слов не меняется: can остаётся после подлежащего I. Не говори «Do you know where can I buy tickets?».",
        ),
        list([
          "Excuse me, could you tell me…? — Извините, не могли бы вы сказать…?",
          "Sorry to bother you, but do you know…? — Извините за беспокойство, вы не знаете…?",
          "I was wondering if you could tell me… — Я хотел(а) бы узнать, не могли бы вы сказать…",
          "Would you mind telling me…? — Не могли бы вы сказать…? (после mind — глагол с -ing)",
        ]),
        quiz(
          [
            q("Как вежливо узнать в магазине цену, используя Could you tell me…?", ["Could you tell me how much does this cost?", "Could you tell me how much this costs?", "Could you tell me how much costs this?", "Could you tell me how much is this cost?"], 1, "После Could you tell me — прямой порядок слов: how much this costs."),
            q("Выбери правильный вопрос: «Вы не знаете, где я могу купить билеты?»", ["Do you know where can I buy tickets?", "Do you know where I can buy tickets?", "Do you know where I buy can tickets?", "Do you know where do I can buy tickets?"], 1, "Can ставится после подлежащего I: where I can buy tickets."),
            q("Что вежливо ответить на «Could you tell me what time breakfast is served?» в отеле?", ["From seven to ten.", "No, I'm afraid not.", "It's twelve pounds.", "Yes, I do."], 0, "Вопрос о времени завтрака, поэтому логичный ответ — время: From seven to ten."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь вежливые просьбы",
          "write",
          "~3 мин",
          "Составь косвенные вопросы из слов:\n1. you / tell / could / where / the lift / is ?\n2. know / do / you / when / the museum / closes ?\n3. tell / me / could / you / if / there / is / a pharmacy / near here ?\n4. know / you / do / how / I / can / get / to the station ?",
          {
            answer:
              "1. Could you tell me where the lift is?\n2. Do you know when the museum closes?\n3. Could you tell me if there is a pharmacy near here?\n4. Do you know how I can get to the station?",
          },
        ),
        task(
          "speak-1",
          "Разыграй разговор в отеле",
          "speak",
          "~3 мин",
          "Ты в отеле. Вежливо спроси администратора: во сколько завтрак, где лифт, можно ли оплатить картой. Используй Could you tell me…? и Do you know…?",
          {
            audio: [
              "Could you tell me what time breakfast is served?",
              "Do you know where the lift is?",
              "Could you tell me if I can pay by card?",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай и выбери подходящий ответ",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай вежливые вопросы. Запиши, что хочет узнать говорящий.",
          {
            audio: [
              "Sorry to bother you, but do you know if there is a hotel near here?",
              "Excuse me, could you tell me how much this bag costs?",
              "Do you know which platform the train to Oxford leaves from?",
            ],
            answer: "1. Есть ли поблизости отель.\n2. Сколько стоит эта сумка.\n3. С какой платформы отправляется поезд в Оксфорд.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-04",
      title: "Телефонный разговор",
      summary: "Осваиваем фразы для телефонного разговора: представитьcя, попросить позвать кого-то, попросить подождать, перезвонить.",
      blocks: [
        p(
          "Телефонный разговор в английском строится по своим правилам. По телефону мы не говорим «I am Anna», а говорим «This is Anna speaking». Чтобы позвать кого-то к телефону, используем «Can I speak to…?», а если человек занят — просим его подождать или оставить сообщение.",
        ),
        table(
          ["Кто говорит", "Фраза", "Перевод"],
          [
            { cells: ["Звонящий", "Hello, this is Anna speaking. Can I speak to Mr Brown, please?", "Здравствуйте, это Анна. Могу я поговорить с мистером Брауном?"], audio: ["Hello, this is Anna speaking. Can I speak to Mr Brown, please?"] },
            { cells: ["Тот, кому звонят", "Speaking.", "Слушаю. / Это я."], audio: ["Speaking."] },
            { cells: ["Тот, кому звонят", "Hold on a moment, please. I'll check.", "Подождите минутку, пожалуйста. Я проверю."], audio: ["Hold on a moment, please. I'll check."] },
            { cells: ["Тот, кому звонят", "Sorry, he's out at the moment. Can I take a message?", "Извините, его сейчас нет. Что-нибудь передать?"], audio: ["Sorry, he's out at the moment. Can I take a message?"] },
            { cells: ["Звонящий", "Yes, please. Could you tell him I called? I'll call back later.", "Да, пожалуйста. Передайте, что я звонил(а). Я перезвоню позже."], audio: ["Yes, please. Could you tell him I called? I'll call back later."] },
            { cells: ["Тот, кому звонят", "Sorry, I think you've got the wrong number.", "Извините, вы, наверное, ошиблись номером."], audio: ["Sorry, I think you've got the wrong number."] },
          ],
        ),
        note(
          "По телефону вместо «I am…» говорим «This is…» или «… speaking». Вопрос «Is that…?» тоже звучит по телефону: «Is that Anna?» — «Yes, speaking». Когда просят позвать кого-то, отвечают: «Hold on a moment, please» — «Подождите минутку».",
        ),
        list([
          "The line is engaged. — Линия занята.",
          "Sorry, the line is bad. Could you speak up, please? — Извините, плохо слышно. Не могли бы вы говорить громче?",
          "I can't get through to him. — Я не могу ему дозвониться.",
          "Could you ask her to call me back? — Не могли бы вы попросить её перезвонить мне?",
          "I'm calling about the party on Saturday. — Я звоню по поводу вечеринки в субботу.",
        ]),
        quiz(
          [
            q("Как представиться по телефону, если тебя зовут Kate?", ["I am Kate.", "This is Kate speaking.", "Kate is speaking here?", "It is me Kate."], 1, "По телефону представляются This is… (speaking). I am… — ошибка."),
            q("Тебе говорят: «Can I speak to Tom, please?» Ты отвечаешь: «Speaking». Что это значит?", ["Том сейчас подойдёт.", "Том вышел.", "Это я, Том слушаю.", "Вы ошиблись номером."], 2, "Speaking означает «Это я, слушаю» — тот, кого звали, сам взял трубку."),
            q("Посетитель ищет мистера Брауна, но его нет на месте. Как правильно ответить?", ["Sorry, he's out at the moment. Can I take a message?", "Sorry, he doesn't at the moment.", "He is not speak now.", "Hold on, he is out."], 0, "Вежливо сообщаем, что его нет, и предлагаем передать сообщение: Can I take a message?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай телефонные фразы и переведи",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай фразы. Запиши по-русски, что говорит каждый человек.",
          {
            audio: [
              "Hello, this is Anna speaking. Can I speak to Mr Brown, please?",
              "Hold on a moment, please.",
              "Sorry, he's out at the moment. Can I take a message?",
              "Sorry, I think you've got the wrong number.",
              "Could you tell him I called? I'll call back later.",
            ],
            answer:
              "1. Здравствуйте, это Анна. Могу я поговорить с мистером Брауном?\n2. Подождите минутку, пожалуйста.\n3. Извините, его сейчас нет. Что-нибудь передать?\n4. Извините, вы, наверное, ошиблись номером.\n5. Не могли бы вы передать ему, что я звонил(а)? Я перезвоню позже.",
          },
        ),
        task(
          "speak-1",
          "Разыграй телефонный разговор",
          "speak",
          "~3 мин",
          "Разыграй диалог: ты звонишь другу, но трубку берёт его мама. Поздоровайся, представься, попроси позвать друга, узнай, что его нет, и попроси передать, что ты звонил(а).",
          {
            audio: [
              "Hello, this is Kate. Can I speak to Tom, please?",
              "Hold on a moment, please.",
              "Sorry, he's out at the moment. Can I take a message?",
              "Yes, please. Could you tell him I called? I'll call back later.",
              "OK, I'll tell him. Bye!",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-05",
      title: "Сообщения и письма: формальный и неформальный стиль",
      summary: "Различаем официальный и дружеский стиль писем: обращения, начало, просьбы и подписи.",
      blocks: [
        p(
          "Письма и сообщения бывают формальными (formal) и неформальными (informal). Формальное письмо мы пишем в компанию, банк, школу или незнакомому человеку: в нём нет сокращений, а тон вежливый и сдержанный. Неформальное письмо — другу или родственнику: оно короткое, живое и допускает сокращения.",
        ),
        table(
          ["Часть письма", "Формально (formal)", "Неформально (informal)"],
          [
            ["Обращение", "Dear Sir or Madam, / Dear Mr Brown,", "Hi Tom, / Hello Anna,"],
            ["Начало", "I am writing to ask about… / I would like to…", "Thanks for your message! / How are you?"],
            ["Просьба", "Could you please send me…? / I would be grateful if…", "Can you send me…? / Could you tell me…?"],
            ["Концовка", "I look forward to hearing from you.", "Write back soon! / See you soon!"],
            ["Подпись", "Yours faithfully, / Yours sincerely, / Best regards,", "Best wishes, / Take care, / Cheers,"],
          ],
        ),
        note(
          "Запомни пары: Dear Sir or Madam → Yours faithfully; Dear Mr Brown → Yours sincerely. В формальном письме не используем сокращения: I am (не I'm), I would like (не I'd like), cannot (не can't). В неформальном письме сокращения I'm, I'd, can't — норма.",
        ),
        list([
          "I am writing to ask about your summer course. — Я пишу, чтобы узнать о вашем летнем курсе.",
          "I would like to book a table for four people. — Я хотел(а) бы забронировать столик на четверых.",
          "Thank you for your email. I am sorry I haven't replied sooner. — Спасибо за письмо. Извините, что не ответил(а) раньше.",
          "Best wishes, Kate. — С наилучшими пожеланиями, Катя.",
        ]),
        quiz(
          [
            q("Какое обращение подходит для официального письма в банк?", ["Hi guys,", "Dear Sir or Madam,", "Hey! What's up?", "Hello my friend,"], 1, "Dear Sir or Madam — официальное обращение, если имя получателя неизвестно."),
            q("Ты пишешь письмо своей подруге Анне. Какая концовка подходит?", ["Yours faithfully, Kate", "I look forward to hearing from you urgently.", "See you soon! Best wishes, Kate", "Dear Sir or Madam, Kate"], 2, "Дружеское письмо заканчивается неформально: See you soon! Best wishes, Kate."),
            q("В формальном письме вместо «I'd like to book a table» правильнее написать:", ["I'd like to book a table", "I want to book a table", "I would like to book a table", "Give me a table, please"], 2, "В официальном стиле избегаем сокращений: I would like…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сделай письмо формальным",
          "write",
          "~3 мин",
          "Замени неформальные слова и фразы в письме на формальные:\nHi! Thanks for your email. Can you send me more information about your courses? Write back soon! Best wishes, Alex.",
          {
            answer:
              "Dear Sir or Madam,\nThank you for your email. Could you please send me more information about your courses? I look forward to hearing from you.\nYours faithfully,\nAlex",
          },
        ),
        task(
          "check-1",
          "Найди ошибки стиля",
          "check",
          "~3 мин",
          "В официальном письме есть ошибки стиля. Найди их и исправь:\n1. Hey Mr Brown!\n2. I'm writing to ask about your summer school.\n3. Can you send me the info?\n4. Write back soon!\n5. Cheers, Kate",
          {
            answer:
              "1. Dear Mr Brown,\n2. I am writing to ask about your summer school.\n3. Could you please send me the information?\n4. I look forward to hearing from you.\n5. Yours sincerely, Kate",
          },
        ),
        task(
          "speak-1",
          "Проговори фразы письма",
          "speak",
          "~2 мин",
          "Проговори вслух по одной формальной и одной неформальной фразе из таблицы для каждого пункта: обращение, начало, просьба, концовка, подпись.",
          {
            audio: [
              "Dear Sir or Madam, I am writing to ask about your summer course.",
              "Hi Tom, thanks for your message!",
              "I look forward to hearing from you. Yours sincerely, Anna.",
              "See you soon! Best wishes, Anna.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-06",
      title: "Способы общения и глаголы связи",
      summary: "Называем способы общения — phone call, voicemail, video call, text message, email, letter — и глаголы: to call, to text, to email, to chat.",
      blocks: [
        p(
          "В современном мире у нас много способов связи: телефонный звонок, голосовая почта, видеозвонок, текстовое сообщение, электронное письмо, обычное письмо и, конечно, разговор с глазу на глаз. Для каждого способа есть свои глаголы.",
        ),
        table(
          ["Способ связи", "Глагол", "Пример"],
          [
            { cells: ["a phone call — телефонный звонок", "to call somebody / to phone somebody", "I'll call you when I get home."], audio: ["a phone call", "I'll call you when I get home."] },
            { cells: ["a voicemail — голосовое сообщение", "to leave a voicemail", "She left me a voicemail because I didn't answer."], audio: ["a voicemail", "She left me a voicemail because I didn't answer."] },
            { cells: ["a text message — текстовое сообщение (СМС)", "to text somebody", "Text me when you arrive at the station."], audio: ["a text message", "Text me when you arrive at the station."] },
            { cells: ["an email — электронное письмо", "to email somebody / to send an email", "I emailed the school about the trip."], audio: ["an email", "I emailed the school about the trip."] },
            { cells: ["a video call — видеозвонок", "to make a video call", "We make a video call to my grandparents every Sunday."], audio: ["a video call", "We make a video call to my grandparents every Sunday."] },
            { cells: ["a letter — письмо (бумажное)", "to write a letter / to send a letter", "He still sends letters to his aunt."], audio: ["a letter", "He still sends letters to his aunt."] },
          ],
        ),
        note(
          "Глагол to text произносится /tekst/ и меняет форму как правильный: text → texted → texting. Глагол to chat («болтать, переписываться в чате») пишется с двойной t: chat → chatted → chatting. «Позвонить кому-то» — call somebody (без предлога to): I called Tom.",
        ),
        list([
          "to send a message — отправить сообщение",
          "to reply to a message / an email — ответить на сообщение / письмо",
          "to get through to somebody — дозвониться до кого-то",
          "to call back — перезвонить",
          "to keep in touch — поддерживать связь",
          "face-to-face — лично, с глазу на глаз",
        ]),
        quiz(
          [
            q("Какое предложение правильное?", ["I'll text to you when I arrive.", "I'll text you when I arrive.", "I'll send you a text message to you.", "I'll texting you when I arrive."], 1, "To text somebody — писать кому-то (без предлога to): I'll text you."),
            q("«Я не смог дозвониться до врача» — выбери правильный вариант.", ["I didn't get through to the doctor.", "I didn't get the doctor through.", "I didn't through to the doctor.", "I didn't get through the doctor."], 0, "Get through to somebody — дозвониться до кого-то."),
            q("Человек не ответил на звонок, и ты оставил(а) сообщение на автоответчике. Как это назвать?", ["a text message", "a voicemail", "a video call", "a postcard"], 1, "Голосовое сообщение на автоответчике — voicemail."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи способ связи",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Напиши, каким способом связи пользовались люди: phone call, voicemail, text message, email или video call.",
          {
            audio: [
              "I wasn't at home, so I left her a voicemail.",
              "I couldn't talk, so I texted him on the bus.",
              "We made a video call to my grandparents in the evening.",
              "I sent an email to the school about the trip.",
            ],
            answer: "1. voicemail\n2. text message\n3. video call\n4. email",
          },
        ),
        task(
          "speak-1",
          "Как ты общаешься с близкими",
          "speak",
          "~2 мин",
          "Расскажи 3–4 предложениями, какими способами ты общаешься с друзьями и родственниками: кому звонишь, кому пишешь сообщения, с кем общаешься лично.",
          {
            audio: [
              "I usually text my friends when I'm at school.",
              "I call my grandmother every Sunday.",
              "We make video calls to my cousins who live in another city.",
              "I prefer to talk face-to-face with my best friend.",
            ],
          },
        ),
        task(
          "write-1",
          "Вставь глагол в нужной форме",
          "write",
          "~2 мин",
          "Вставь глагол в скобках в правильной форме:\n1. I ___ (text) him yesterday, but he didn't answer.\n2. She ___ (chat) with her friend for an hour last night.\n3. Could you ___ (call) me back later, please?\n4. He ___ (email) the company about the job last week.",
          { answer: "1. texted\n2. chatted\n3. call\n4. emailed" },
        ),
      ],
    },
    {
      itemId: "b1a-communication-07",
      title: "Вежливо прошу, соглашаюсь и отказываю",
      summary: "Учимся вежливо просить (Could you…? Would you mind…?) и отвечать: соглашаться и отказывать без грубости.",
      blocks: [
        p(
          "Вежливая просьба звучит мягче, если использовать Could you…? или Would you mind…?. Согласиться и отказать тоже можно по-разному: с незнакомыми людьми и в официальной ситуации выбираем вежливые фразы, а с друзьями достаточно коротких ответов.",
        ),
        table(
          ["Просьба", "Согласие", "Вежливый отказ"],
          [
            ["Could you open the window, please?", "Of course. / Sure.", "I'm afraid I can't. I'm a bit cold."],
            ["Would you mind opening the window?", "Of course not. / Not at all.", "Sorry, I'd rather not. I'm cold."],
            ["Can I use your phone?", "Yes, of course. Go ahead.", "Sorry, I need it right now."],
            ["Could you help me with my homework?", "No problem. What's the question?", "I'm afraid I'm busy today."],
            ["Do you mind if I sit here?", "No, not at all. Please do.", "Actually, I'm waiting for a friend."],
          ],
        ),
        note(
          "Главная ловушка — ответ на Would you mind…? (буквально «Вы не против…?»). Согласие (ты не против) = «Of course not. / Not at all.» Отказ = «Sorry, I'd rather not. / I'm afraid I can't.» После Would you mind — глагол с -ing: Would you mind closing the door?",
        ),
        list([
          "Could you please…? — Не могли бы вы…?",
          "Would you mind… + -ing? — Вы не против…? / Не могли бы вы…?",
          "Do you mind if I + глагол? — Вы не против, если я…?",
          "I'm afraid I can't. — Боюсь, что не смогу (вежливый отказ).",
          "Of course. / Sure. / No problem. — Конечно. / Разумеется. / Без проблем.",
          "I'd rather not. — Я бы предпочёл(а) не… (мягкий отказ).",
        ]),
        quiz(
          [
            q("Тебя спрашивают: «Would you mind opening the window?» Ты не против. Что ответить?", ["Yes, I do.", "Of course not. / Not at all.", "Yes, please open it.", "I'm afraid I can't."], 1, "Согласие на Would you mind…? — Of course not / Not at all («Нет, я не против»)."),
            q("Выбери правильную просьбу с Would you mind.", ["Would you mind to close the door?", "Would you mind close the door?", "Would you mind closing the door?", "Would you mind you close the door?"], 2, "После Would you mind — глагол с -ing: closing."),
            q("Как вежливо отказать в просьбе «Could you help me tomorrow?»", ["No, I don't want.", "I'm afraid I can't. I'm busy tomorrow.", "Of course not.", "Not at all."], 1, "Вежливый отказ — I'm afraid I can't + причина. Of course not / Not at all — это согласие."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Согласись или вежливо откажи",
          "speak",
          "~3 мин",
          "Представь, что тебя просят о следующем. Проговори вслух по два ответа: согласие и вежливый отказ.\n1. Could you take out the rubbish, please?\n2. Would you mind opening the window?\n3. Could you help me with my English homework?",
          {
            audio: [
              "Of course, I'll take it out now.",
              "I'm afraid I can't, I'm doing my homework.",
              "Of course not, it's hot in here.",
              "Sorry, I'd rather not, I'm a bit cold.",
            ],
          },
        ),
        task(
          "write-1",
          "Составь просьбы и ответы",
          "write",
          "~3 мин",
          "Напиши ответы на ситуации:\n1. Друг просит: Could you lend me your pen? (ты соглашаешься)\n2. Сосед спрашивает: Would you mind turning down the music? (ты соглашаешься)\n3. Одноклассник просит: Could you help me after school? (ты вежливо отказываешь, ты занят)\n4. Незнакомый человек просит: Would you mind taking a photo of us? (ты соглашаешься)",
          {
            answer:
              "1. Of course. Here you are.\n2. Of course not. I'll turn it down.\n3. I'm afraid I can't. I have to go to the dentist.\n4. Not at all. Say cheese!",
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-08",
      title: "Диалог по телефону: приглашаю или договариваюсь о встрече",
      summary: "Разыгрываем телефонный диалог: здороваемся, представляемся, приглашаем, договариваемся о времени и месте.",
      blocks: [
        p(
          "Телефонный диалог-приглашение состоит из нескольких шагов: приветствие и представление, вопрос «ты свободен?», предложение (кино, вечеринка, прогулка), договорённость о времени и месте, прощание. Важно не только правильно строить фразы, но и реагировать на ответ собеседника.",
        ),
        table(
          ["Реплика", "Пример", "Перевод"],
          [
            { cells: ["Приветствие и представление", "— Hello, this is Kate. Is Tom there? — Speaking.", "— Здравствуй, это Катя. Том дома? — Это я."], audio: ["Hello, this is Kate. Is Tom there?", "Speaking."] },
            { cells: ["Приглашение", "— Are you free on Friday? We're going to the cinema. — Yes, I am!", "— Ты свободен в пятницу? Мы идём в кино. — Да!"], audio: ["Are you free on Friday? We're going to the cinema.", "Yes, I am!"] },
            { cells: ["Вежливый отказ", "— I'm afraid I'm busy on Friday. What about Saturday?", "— Боюсь, в пятницу я занят. А как насчёт субботы?"], audio: ["I'm afraid I'm busy on Friday. What about Saturday?"] },
            { cells: ["Время и место", "— Shall we meet at six o'clock at the cinema? — Yes, that's fine.", "— Встретимся в шесть у кинотеатра? — Да, отлично."], audio: ["Shall we meet at six o'clock at the cinema?", "Yes, that's fine."] },
            { cells: ["Прощание", "— Great! See you on Saturday. Bye! — Bye!", "— Отлично! Увидимся в субботу. Пока! — Пока!"], audio: ["Great! See you on Saturday. Bye!", "Bye!"] },
          ],
        ),
        note(
          "Для предложений используй Shall we…? или What about…? / How about…? + существительное или глагол с -ing: Shall we meet at six? What about Sunday? How about going to the park? После How about — только -ing.",
        ),
        list([
          "Are you free on Friday? — Ты свободен в пятницу?",
          "What time shall we meet? — Во сколько встретимся?",
          "Where shall we meet? — Где встретимся?",
          "Let's meet at the cinema at seven. — Давай встретимся у кинотеатра в семь.",
          "That sounds great! — Звучит отлично!",
          "I'm afraid I can't make it. — Боюсь, у меня не получится.",
        ]),
        quiz(
          [
            q("Ты приглашаешь друга: «___ we meet at six o'clock?»", ["Will", "Shall", "Do", "Are"], 1, "Предложение что-то сделать вместе: Shall we…?"),
            q("Друг спрашивает: «Are you free on Saturday?» Ты занят. Как вежливо ответить и предложить другое время?", ["No, I'm not free. Goodbye.", "I'm afraid I'm busy on Saturday. What about Sunday?", "Yes, I am. See you on Saturday.", "I don't want to go on Saturday."], 1, "Вежливый отказ + альтернатива: I'm afraid I'm busy… What about…?"),
            q("Выбери правильное предложение с How about.", ["How about go to the park?", "How about to go to the park?", "How about going to the park?", "How about we going to the park?"], 2, "После How about — глагол с -ing: going."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Разыграй диалог-приглашение",
          "speak",
          "~3 мин",
          "Позвони другу (или представь оба голоса) и пригласи его в кино в субботу. Договорись о времени и месте. Используй фразы из таблицы, минимум 6 реплик.",
          {
            audio: [
              "Hello, this is Kate. Is Tom there?",
              "Speaking.",
              "Are you free on Saturday? We're going to the cinema.",
              "Yes, I am! What time shall we meet?",
              "Shall we meet at six o'clock at the cinema?",
              "That sounds great! See you on Saturday. Bye!",
            ],
            answer: "Диалог из 6+ реплик с приглашением, временем и местом встречи.",
          },
        ),
        task(
          "write-1",
          "Запиши диалог",
          "write",
          "~4 мин",
          "Напиши свой диалог-приглашение по телефону (6–8 реплик): приветствие, представление, приглашение, договорённость о времени и месте, прощание.",
          {
            answer:
              "Образец:\n— Hello, this is Anna. Is Kate there?\n— Speaking.\n— Hi Kate! Are you free on Sunday? I'm going to the cinema.\n— I'm afraid I'm busy on Sunday. What about Saturday?\n— Saturday is fine. Shall we meet at five o'clock?\n— Yes, that's great. Where shall we meet?\n— At the cinema. See you on Saturday!\n— Bye!",
          },
        ),
        task(
          "listen-1",
          "Послушай и ответь на вопросы",
          "listen",
          "~3 мин",
          "Нажми 🔊 и послушай диалог. Ответь: 1) Когда Кейт свободна? 2) Куда они идут? 3) Во сколько и где встречаются?",
          {
            audio: [
              "Hello, this is Kate. Is Tom there? — Speaking.",
              "Are you free on Saturday? We're going to the cinema.",
              "Yes, I am! What time shall we meet?",
              "Shall we meet at six o'clock at the cinema?",
              "That sounds great! See you on Saturday. Bye!",
            ],
            answer: "1. В субботу.\n2. В кино.\n3. В шесть часов у кинотеатра.",
          },
        ),
      ],
    },
    {
      itemId: "b1a-communication-09",
      title: "Пишу короткое электронное письмо или сообщение",
      summary: "Пишем короткое электронное письмо или сообщение другу: благодарим, отвечаем на приглашение, задаём вопрос и прощаемся.",
      blocks: [
        p(
          "Короткое электронное письмо или сообщение другу пишется по простому плану. Не нужно длинных вступлений: поблагодари за сообщение, ответь на вопрос, задай свой, договорись о встрече и попрощайся. В конце не забудь поставить имя.",
        ),
        list(
          [
            "1) Обращение: Hi Ben, / Hello Anna,",
            "2) Благодарность или реакция: Thanks for your message! / Great to hear from you!",
            "3) Главная мысль: I'd love to come to your party. / I'm afraid I can't come on Saturday.",
            "4) Вопрос или уточнение: What time does it start? / Could you tell me where it is?",
            "5) Пожелание и прощание: See you soon! / Looking forward to seeing you!",
            "6) Подпись: Best wishes, Kate / Take care, Kate",
          ],
          true,
        ),
        table(
          ["Задача сообщения", "Полезные фразы"],
          [
            ["Поблагодарить", "Thanks for your message! / Thanks for inviting me."],
            ["Согласиться", "I'd love to come! / That sounds great!"],
            ["Вежливо отказаться", "I'm afraid I can't come. / I'd love to, but I'm busy."],
            ["Задать вопрос", "What time does it start? / Could you tell me how to get there?"],
            ["Выразить нетерпение", "Looking forward to seeing you! / Can't wait!"],
          ],
        ),
        note(
          "В сообщениях друзьям используем сокращения (I'd, can't, I'm) и восклицательные знаки. Но имена, дни недели и местоимение I всегда пишутся с заглавной буквы. В конце дружеского письма ставим запятую после Best wishes и имя на следующей строке.",
        ),
        quiz(
          [
            q("Как вежливо отказаться прийти на вечеринку друга в сообщении?", ["No, I won't come.", "I'd love to, but I'm afraid I can't come on Saturday.", "I don't want to come to your party.", "Of course not."], 1, "Сначала показываем желание, потом вежливо отказываем: I'd love to, but I'm afraid I can't…"),
            q("Какое окончание подходит для дружеского сообщения?", ["Yours faithfully, Kate", "Best wishes, Kate", "Dear Sir or Madam, Kate", "I look forward to hearing from you, Kate"], 1, "Для дружеского сообщения — Best wishes, + имя."),
            q("Друг пишет: «I'm having a party on Saturday. Can you come?» Какой ответ правильный и вежливый?", ["Thanks for inviting me! I'd love to come. What time does it start?", "Yes, I come. What time it starts?", "I am coming. Tell me time.", "Thanks for invite. When does it start?"], 0, "Естественное сообщение: Thanks for inviting me! I'd love to come. What time does it start?"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сообщение другу",
          "write",
          "~5 мин",
          "Друг прислал тебе сообщение: «Hi! I'm having a birthday party on Saturday at my place. Would you like to come?» Ответь ему (5–6 предложений): поблагодари, согласись или вежливо откажись, задай вопрос о времени или о том, что взять с собой, попрощайся.",
          {
            answer:
              "Образец: Hi Tom, thanks for your message! I'd love to come to your party on Saturday. What time does it start? Should I bring anything? See you on Saturday! Best wishes, Kate",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в сообщении",
          "check",
          "~3 мин",
          "В сообщении есть ошибки. Найди и исправь их:\n1. hi Ben,\n2. thanks for you message!\n3. I'd love to come to your party.\n4. what time does it start?\n5. see you on saturday!\n6. best wishes, Kate",
          {
            answer:
              "1. Hi Ben,\n2. Thanks for your message!\n3. I'd love to come to your party. (правильно)\n4. What time does it start?\n5. See you on Saturday!\n6. Best wishes, Kate",
          },
        ),
        task(
          "speak-1",
          "Прочитай сообщение вслух",
          "speak",
          "~2 мин",
          "Прочитай своё сообщение из задания write-1 вслух медленно, затем в обычном темпе. Потом расскажи его по памяти, не подглядывая.",
          { repeat: "2 подхода: сегодня и через 2 дня." },
        ),
      ],
    },
  ],
};
