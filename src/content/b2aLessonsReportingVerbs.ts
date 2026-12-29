// Урок B2.1 · Тема «Reporting verbs: advise, offer, warn» (reporting-verbs).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const REPORTING_VERBS_LESSON: CourseLesson = {
  slug: "reporting-verbs",
  title: "Reporting verbs: advise, offer, warn",
  subtitle:
    "Учимся точно передавать чужие слова: глаголы речи с инфинитивом, герундием и that-придаточным, конструкции с предлогами, пассивные безличные обороты и пересказ интервью и новостей.",
  sections: [
    {
      itemId: "b2a-reporting-verbs-01",
      title: "Глаголы речи с инфинитивом: offer, agree, promise, refuse",
      summary: "Учимся передавать предложения помощи, согласие, обещания и отказы с помощью глагола речи + to-инфинитив.",
      blocks: [
        p(
          "На уровне B2 уже недостаточно пересказывать чужие слова только через say и tell. Глаголы речи с инфинитивом передают не только содержание, но и намерение говорящего: предложение помощи (offer), согласие (agree), обещание (promise), отказ (refuse) или угрозу (threaten). Схема всегда одна: глагол речи + to + начальная форма глагола.",
        ),
        table(
          ["Глагол речи", "Значение", "Пример"],
          [
            { cells: ["offer to do", "предложить что-то сделать", "He offered to help me with my bags."], audio: ["offer to do", "He offered to help me with my bags."] },
            { cells: ["agree to do", "согласиться что-то сделать", "She agreed to give us a lift to the station."], audio: ["agree to do", "She agreed to give us a lift to the station."] },
            { cells: ["promise to do", "пообещать сделать", "I promised to call my grandma at the weekend."], audio: ["promise to do", "I promised to call my grandma at the weekend."] },
            { cells: ["refuse to do", "отказаться делать", "She refused to answer the journalist's question."], audio: ["refuse to do", "She refused to answer the journalist's question."] },
            { cells: ["threaten to do", "пригрозить сделать", "The workers threatened to go on strike."], audio: ["threaten to do", "The workers threatened to go on strike."] },
            { cells: ["demand to do", "потребовать (для себя)", "He demanded to see the manager immediately."], audio: ["demand to do", "He demanded to see the manager immediately."] },
            { cells: ["beg to do", "умолять, просить (реже с to)", "The dog looked at me as if begging to be taken home."], audio: ["beg to do", "The dog looked at me as if begging to be taken home."] },
          ],
        ),
        note(
          "Порядок слов: после глагола речи сразу to + глагол, без лишнего местоимения — He offered to help me (не He offered me to help). Если нужно назвать адресата, используем модели offer somebody something и promise somebody something: He offered me a lift. She promised me a new bike. Отрицание ставим перед to: promise not to tell, agree not to be late; а вот refuse уже означает «не делать», поэтому refuse not to do — ошибка.",
        ),
        list([
          "«I'll help you with your bags,» he said. → He offered to help me with my bags.",
          "«Yes, I'll come to the meeting,» she said. → She agreed to come to the meeting.",
          "«I won't tell anyone, I promise,» said Tom. → Tom promised not to tell anyone.",
          "«I'm not going to answer that question,» said the actor. → The actor refused to answer the question.",
          "«I'll call the police if you don't leave,» said the shopkeeper. → The shopkeeper threatened to call the police.",
        ]),
        quiz(
          [
            q("«I'll carry your suitcase,» said the young man. — The young man ___ the suitcase.", ["offered to carry", "offered carrying", "promised to carry", "agreed carrying"], 0, "offer + to-инфинитив; конструкция offer + -ing невозможна."),
            q("She was angry and said: «I won't help you again.» — She ___ us again.", ["refused to help", "refused helping", "refused help", "denied to help"], 0, "refuse + to-инфинитив: отказаться делать что-то."),
            q("В словах «I'll be on time, I promise» говорящий даёт обещание. Как передать их косвенной речью?", ["She promised to be on time.", "She promised being on time.", "She offered to be on time.", "She promised be on time."], 0, "promise + to-инфинитив; offer — это предложение, а не обещание."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай чужие слова с инфинитивом",
          "write",
          "~3 мин",
          "Преобразуй прямую речь в косвенную: «I'll help you.» → He offered to help me.\n1. «I'll answer the phone.» — He…\n2. «Yes, I'll give you a hand.» — She…\n3. «I'll never be late again, I promise.» — He…\n4. «I won't tell your secret.» — She…\n5. «I'll call the police!» — The man…",
          {
            answer:
              "1. He offered to answer the phone.\n2. She agreed to give me a hand.\n3. He promised not to be late again.\n4. She promised not to tell my secret.\n5. The man threatened to call the police.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о прошлой неделе",
          "speak",
          "~2 мин",
          "Вспомни 4–5 ситуаций прошедшей недели и опиши их вслух, используя offer / agree / promise / refuse / threaten + to-инфинитив. Например: My neighbour offered to help me with my heavy bags.",
          {
            audio: [
              "My neighbour offered to help me with my heavy bags.",
              "My friend agreed to lend me his bike.",
              "I promised not to be late for dinner.",
              "My little brother refused to go to bed.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки в глаголах речи",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He offered me to help.\n2. She refused helping us.\n3. He agreed coming to the party.\n4. Tom threatened that leaving.\n5. I promise to not be late.",
          {
            answer:
              "1. He offered to help me.\n2. She refused to help us.\n3. He agreed to come to the party.\n4. Tom threatened to leave.\n5. I promise not to be late.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-02",
      title: "Глаголы речи с герундием: suggest, admit, deny, apologise for",
      summary: "Осваиваем глаголы речи, после которых используется -ing-форма: suggest doing, admit doing, deny doing, apologise for doing.",
      blocks: [
        p(
          "Вторая большая группа глаголов речи требует после себя не инфинитива, а герундия (-ing). Это suggest (предлагать), admit (признавать), deny (отрицать), apologise for (извиняться за), insist on (настаивать на) и complain about (жаловаться на). Если после них стоит глагол, он всегда принимает форму -ing: He admitted breaking the window.",
        ),
        table(
          ["Конструкция", "Пример", "Перевод"],
          [
            { cells: ["suggest doing", "My friend suggested going to the cinema.", "Мой друг предложил сходить в кино."], audio: ["suggest doing", "My friend suggested going to the cinema."] },
            { cells: ["admit doing", "He admitted breaking the window.", "Он признался, что разбил окно."], audio: ["admit doing", "He admitted breaking the window."] },
            { cells: ["deny doing", "She denied taking the money.", "Она отрицала, что взяла деньги."], audio: ["deny doing", "She denied taking the money."] },
            { cells: ["apologise for doing", "She apologised for being late.", "Она извинилась за опоздание."], audio: ["apologise for doing", "She apologised for being late."] },
            { cells: ["insist on doing", "He insisted on paying for dinner.", "Он настоял на том, что заплатит за ужин."], audio: ["insist on doing", "He insisted on paying for dinner."] },
            { cells: ["complain about doing", "They complained about waiting for two hours.", "Они жаловались на ожидание в течение двух часов."], audio: ["complain about doing", "They complained about waiting for two hours."] },
          ],
        ),
        note(
          "Типичные ошибки: suggest to do ✗ → suggest doing ✓; admit to do ✗ → admit doing ✓ (или admit that…); deny to do ✗ → deny doing ✓; apologise to be late ✗ → apologise for being late ✓. Запомни: после предлога (for, of, on, about) всегда -ing. Если действие в герундии произошло раньше главного глагола, можно использовать perfect gerund: She denied having taken the money.",
        ),
        list([
          "«Let's go to the cinema,» said my friend. → My friend suggested going to the cinema.",
          "«Yes, I broke the window,» said the boy. → The boy admitted breaking the window.",
          "«I didn't take your phone,» she said. → She denied taking my phone.",
          "«I'm sorry I am late,» he said. → He apologised for being late.",
          "«I really must pay for dinner,» said my uncle. → My uncle insisted on paying for dinner.",
        ]),
        quiz(
          [
            q("The doctor suggested ___ more vegetables and less sugar.", ["eating", "to eat", "me to eat", "eat"], 0, "suggest + -ing; конструкция suggest somebody to do невозможна."),
            q("«I didn't break the vase,» said the boy. — The boy ___ the vase.", ["denied breaking", "denied to break", "refused breaking", "suggested breaking"], 0, "deny + -ing: отрицать, что действие совершено."),
            q("Sarah said: «I'm really sorry I forgot your birthday.» — Sarah ___ my birthday.", ["apologised for forgetting", "apologised to forget", "apologised forgetting", "admitted to forget"], 0, "apologise for + -ing: извиняться за то, что сделал."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай реплики с герундием",
          "write",
          "~3 мин",
          "Перепиши предложения в косвенной речи, используя глаголы в скобках:\n1. «Let's order pizza.» (suggest) — He…\n2. «I took your umbrella by mistake.» (admit) — She…\n3. «I didn't copy your homework.» (deny) — He…\n4. «I'm sorry I shouted at you.» (apologise for) — She…\n5. «You really must let me help you.» (insist on) — He…",
          {
            answer:
              "1. He suggested ordering pizza.\n2. She admitted taking my umbrella by mistake.\n3. He denied copying my homework.\n4. She apologised for shouting at me.\n5. He insisted on helping me.",
          },
        ),
        task(
          "speak-1",
          "Мини-истории с -ing",
          "speak",
          "~2 мин",
          "Расскажи вслух 3 короткие истории о себе или знакомых, используя admit / deny / suggest / apologise for + -ing. Например: Yesterday I apologised for arriving late to class.",
          {
            audio: [
              "Yesterday I apologised for arriving late to class.",
              "My friend suggested studying together at the library.",
              "He denied eating the last piece of cake, but we didn't believe him.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи глагол речи на слух",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи, какой глагол речи использован в каждом (suggest, admit, deny, apologise for, insist on) и что он значит по-русски.",
          {
            audio: [
              "My colleague suggested taking a short break.",
              "The driver admitted breaking the speed limit.",
              "She apologised for sending the email to the wrong person.",
            ],
            answer:
              "1. suggested — предложил (сделать перерыв).\n2. admitted — признал (что превысил скорость).\n3. apologised for — извинилась за (отправку письма не тому адресату).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-03",
      title: "Глаголы речи с that-придаточным: admit, promise, warn, insist",
      summary: "Учимся передавать содержание высказываний через that-придаточные и согласовывать времена.",
      blocks: [
        p(
          "После многих глаголов речи можно поставить придаточное с that. Это удобно, когда мы передаём сообщение целиком: She insisted that she was right. He warned us that the road was dangerous. Союз that в разговорной речи часто опускается, но на письме и на экзамене его лучше сохранять, особенно после admit, warn и insist.",
        ),
        table(
          ["Прямая речь", "Косвенная речь с that", "Обрати внимание"],
          [
            { cells: ["«I didn't take the money.»", "He admitted that he hadn't taken the money.", "admit that + сдвиг времён"], audio: ["He admitted that he hadn't taken the money."] },
            { cells: ["«I'll finish it tomorrow.»", "He promised that he would finish it the next day.", "will → would, tomorrow → the next day"], audio: ["He promised that he would finish it the next day."] },
            { cells: ["«The road is dangerous.»", "He warned us that the road was dangerous.", "warn somebody that…"], audio: ["He warned us that the road was dangerous."] },
            { cells: ["«I'm right!»", "She insisted that she was right.", "insist that + время как в оригинале"], audio: ["She insisted that she was right."] },
            { cells: ["«You must rest.»", "The doctor insisted that I should rest.", "insist that + (should) do"], audio: ["The doctor insisted that I should rest."] },
          ],
        ),
        note(
          "Сдвиг времён (backshift): если вводящий глагол стоит в прошедшем времени (said, admitted, promised, warned), то в придаточном время обычно отступает на шаг назад: am/is → was, will → would, have done → had done, can → could. После insist часто сохраняют настоящее время или используют should + начальную форму: She insisted that she is right. He insisted that I (should) stay. Обрати внимание: warn всегда требует адресата — warn somebody that…",
        ),
        list([
          "admit that + прошлое: He admitted that he had made a mistake.",
          "promise that + будущее в прошедшем: She promised that she would help us.",
          "warn somebody that…: The guide warned us that the water was cold.",
          "insist that…: She insisted that she was right. / He insisted that we (should) pay.",
          "agree that… / complain that… / explain that…: He explained that he had missed the bus.",
        ]),
        quiz(
          [
            q("He admitted that he ___ the money from the till.", ["had taken", "has taken", "takes", "will take"], 0, "После admit в прошедшем — past perfect для действия, которое произошло ещё раньше."),
            q("The guide warned us that the path ___ dangerous after rain.", ["could be", "can be", "would be been", "is being"], 0, "will/can в косвенной речи отступают назад: can → could."),
            q("Boss: «You must finish the report today.» — The boss insisted that I ___ the report that day.", ["finish", "to finish", "finishing", "would finish"], 0, "После insist that — (should) + начальная форма без to: insisted that I (should) finish."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в that-придаточных",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. She admitted that she ___ (break) the rules.\n2. He promised that he ___ (call) me the next day.\n3. The guide warned us that the museum ___ (be) closed on Mondays.\n4. They insisted that we ___ (leave) immediately.\n5. The teacher complained that the pupils ___ (not / do) their homework.",
          {
            answer:
              "1. had broken\n2. would call\n3. was\n4. (should) leave\n5. hadn't done",
          },
        ),
        task(
          "speak-1",
          "Перескажи недавний разговор",
          "speak",
          "~2 мин",
          "Вспомни недавний разговор (в магазине, с преподавателем, с другом) и перескажи его вслух 4–5 предложениями, используя admit that, promise that, warn that, insist that.",
          {
            audio: [
              "The shop assistant warned me that the shop was closing in five minutes.",
              "My friend promised that she would help me with the project.",
              "The coach insisted that we should train every day.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки со сдвигом времён",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. She promised that she will call me the next day.\n2. He admitted that he was never there before.\n3. The waiter warned us that the soup is very hot.\n4. They insisted that we left immediately.",
          {
            answer:
              "1. She promised that she would call me the next day.\n2. He admitted that he had never been there before.\n3. The waiter warned us that the soup was very hot.\n4. They insisted that we (should) leave immediately.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-04",
      title: "Конструкции advise / warn / accuse / apologise + лицо",
      summary: "Учимся правильно добавлять лицо и предлоги: advise somebody to do, warn somebody not to do, accuse somebody of doing, apologise to somebody for doing.",
      blocks: [
        p(
          "Когда в высказывании есть и адресат, и действие, глагол речи обрастает предлогами и местоимениями. Универсального правила нет, поэтому конструкции нужно запоминать целиком: advise somebody to do, warn somebody not to do, accuse somebody of doing, apologise to somebody for doing. Ошибка в предлоге (accuse for, apologise somebody) — одна из самых частых даже на уровне B2.",
        ),
        table(
          ["Глагол", "Конструкция", "Пример"],
          [
            { cells: ["advise", "advise somebody to do / advise doing", "The doctor advised me to rest. / He advised taking more exercise."], audio: ["The doctor advised me to rest."] },
            { cells: ["warn", "warn somebody not to do / warn somebody against doing", "The lifeguard warned us not to swim near the rocks."], audio: ["The lifeguard warned us not to swim near the rocks."] },
            { cells: ["accuse", "accuse somebody of doing", "They accused him of lying."], audio: ["They accused him of lying."] },
            { cells: ["apologise", "apologise to somebody for doing", "She apologised to her teacher for being late."], audio: ["She apologised to her teacher for being late."] },
            { cells: ["blame", "blame somebody for doing", "Don't blame me for forgetting your birthday!"], audio: ["Don't blame me for forgetting your birthday!"] },
            { cells: ["thank", "thank somebody for doing", "I thanked her for helping me."], audio: ["I thanked her for helping me."] },
            { cells: ["remind", "remind somebody to do", "She reminded me to bring my passport."], audio: ["She reminded me to bring my passport."] },
          ],
        ),
        note(
          "Запомни пары: accuse somebody OF, blame somebody FOR, apologise TO somebody FOR, thank somebody FOR, warn somebody AGAINST doing / NOT TO do, advise somebody TO do. Обрати внимание: предлог требует -ing (of lying, for being late), а warned и advised требуют to-инфинитива. Сравни: She advised me to take a taxi. — She advised taking a taxi. Второй вариант — совет вообще, без адресата.",
        ),
        list([
          "«You should see a specialist.» (to me) → The doctor advised me to see a specialist.",
          "«Don't be late again,» the teacher said to us. → The teacher warned us not to be late again.",
          "«You broke the window!» (to Tom) → They accused Tom of breaking the window.",
          "«I'm sorry I shouted at you,» she said to me. → She apologised to me for shouting at me.",
          "«Thank you for your help,» I said to her. → I thanked her for helping me.",
          "«Why don't you take a taxi?» he said to me. → He advised me to take a taxi.",
        ]),
        quiz(
          [
            q("The police accused the man ___ stealing two cars.", ["of", "for", "with", "to"], 0, "accuse somebody of doing something — только с предлогом of."),
            q("The guide warned the tourists ___ too close to the edge.", ["not to go", "not going", "to not go", "don't go"], 0, "warn somebody not to do something; отрицание not ставим перед to-инфинитивом."),
            q("Kate apologised ___ me ___ forgetting our meeting.", ["to … for", "for … to", "to … of", "— … for"], 0, "apologise to somebody for doing something: сначала адресат с to, потом причина с for."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай слова героев",
          "write",
          "~3 мин",
          "Передай прямую речь, используя подсказанный глагол:\n1. «You should take a taxi.» (advise) — He…\n2. «Don't touch the wires!» (warn) — The electrician…\n3. «You took my umbrella!» (accuse) — She…\n4. «I'm sorry I forgot to call you.» (apologise) — He…\n5. «Thank you for inviting me.» (thank) — I…",
          {
            answer:
              "1. He advised me to take a taxi.\n2. The electrician warned us not to touch the wires.\n3. She accused me of taking her umbrella.\n4. He apologised to me for forgetting to call me.\n5. I thanked her for inviting me.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в конструкциях с предлогами",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. They accused him for lying.\n2. She apologised me for being late.\n3. The doctor advised me resting.\n4. The teacher warned us don't be late.\n5. I thanked her to helping me.",
          {
            answer:
              "1. They accused him of lying.\n2. She apologised to me for being late.\n3. The doctor advised me to rest.\n4. The teacher warned us not to be late.\n5. I thanked her for helping me.",
          },
        ),
        task(
          "speak-1",
          "Дай советы и предупреждения",
          "speak",
          "~2 мин",
          "Представь, что ты учитель, родитель или гид. Произнеси вслух 5 фраз, используя advise somebody to do, warn somebody not to do, accuse somebody of doing, apologise to somebody for doing.",
          {
            audio: [
              "I advised him to see a doctor.",
              "She warned us not to leave our bags unattended.",
              "They accused the boy of breaking the window.",
              "He apologised to his sister for taking her phone without asking.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-05",
      title: "Косвенные вопросы и просьбы: ask, wonder, want to know",
      summary: "Передаём вопросы и просьбы без вопросительного порядка слов и с правильными союзами if / whether.",
      blocks: [
        p(
          "В косвенных вопросах порядок слов прямой, как в утверждении, а вопросительный знак не нужен: She asked me where I lived (не where did I live). Общий вопрос без вопросительного слова присоединяется через if или whether: He asked me if I could help him. Глаголы ask, wonder, want to know помогают передать вопрос, а просьбы вида Could you…? / Would you mind…? превращаются в ask somebody to do something.",
        ),
        table(
          ["Прямой вопрос / просьба", "Косвенная речь", "Правило"],
          [
            { cells: ["«Where do you live?»", "She asked me where I lived.", "прямой порядок слов, без do"], audio: ["She asked me where I lived."] },
            { cells: ["«Did you see Tom?»", "She asked me if I had seen Tom.", "общий вопрос: if / whether"], audio: ["She asked me if I had seen Tom."] },
            { cells: ["«Will you come?»", "She asked me whether I would come.", "will → would"], audio: ["She asked me whether I would come."] },
            { cells: ["«Can you help me?»", "He asked me to help him.", "просьба: ask somebody to do"], audio: ["He asked me to help him."] },
            { cells: ["«Could you open the window?»", "She asked me to open the window.", "could / would в просьбе → to-инфинитив"], audio: ["She asked me to open the window."] },
            { cells: ["«Don't tell anyone.»", "He asked me not to tell anyone.", "отрицательная просьба: not to do"], audio: ["He asked me not to tell anyone."] },
            { cells: ["«What time is it?»", "He wondered what time it was.", "wonder = «хотел бы знать»"], audio: ["He wondered what time it was."] },
          ],
        ),
        note(
          "Три частые ошибки: 1) порядок слов — She asked me where did I live ✗ → where I lived ✓; 2) в косвенном вопросе нет do / does / did — He wanted to know if I liked jazz (не if did I like jazz); 3) if и whether взаимозаменяемы, но после предлога (It depends on whether…) и перед or not используем только whether. Вопросы без вопросительного слова можно вводить через if или whether, а вот специальные вопросы (where, what, why) — только через само вопросительное слово.",
        ),
        list([
          "What were you thinking about? → She asked me what I was thinking about. (предлог в конце сохраняется)",
          "Have you been to Paris? → He asked me if I had been to Paris.",
          "How long does it take? → She wanted to know how long it took.",
          "Give me your phone number. → He asked me to give him my phone number.",
          "Please don't be late. → She asked us not to be late.",
        ]),
        quiz(
          [
            q("She asked me where I ___ my summer holidays.", ["spent", "did I spend", "did spend", "have I spent"], 0, "В косвенном вопросе — прямой порядок слов и нужное время: where I spent, без did."),
            q("He wanted to know ___ I had ever been to London.", ["if", "that", "what", "did"], 0, "Общий вопрос вводим через if или whether."),
            q("The waiter said: «Could you wait a few minutes?» — The waiter asked us ___.", ["to wait a few minutes", "wait a few minutes", "if wait a few minutes", "that we waited a few minutes"], 0, "Просьба с could / would превращается в ask somebody to do something."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай вопросы и просьбы",
          "write",
          "~3 мин",
          "Передай прямую речь в косвенной:\n1. «Where are you from?» — She asked me…\n2. «Do you play tennis?» — He asked me…\n3. «Why did you leave so early?» — She wanted to know…\n4. «Could you send me the link?» — She asked me…\n5. «Don't forget to lock the door.» — He asked me…",
          {
            answer:
              "1. She asked me where I was from.\n2. He asked me if / whether I played tennis.\n3. She wanted to know why I had left so early.\n4. She asked me to send her the link.\n5. He asked me not to forget to lock the door.",
          },
        ),
        task(
          "speak-1",
          "Интервью",
          "speak",
          "~2 мин",
          "Представь, что ты журналист и берёшь интервью у одноклассника. Задай вслух 4 вопроса (общие и специальные), а потом перескажи ответы, используя asked / wanted to know / wondered.",
          {
            audio: [
              "I asked him what kind of music he listened to.",
              "He wanted to know if I had seen the new film.",
              "She asked me to send her the link.",
              "He wondered whether I could stay longer.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в косвенных вопросах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He asked me where did I work.\n2. She wanted to know did I like coffee.\n3. They asked me if I can help them.\n4. She asked me to not be late.\n5. He asked me where was the station.",
          {
            answer:
              "1. He asked me where I worked.\n2. She wanted to know if / whether I liked coffee.\n3. They asked me if I could help them.\n4. She asked me not to be late.\n5. He asked me where the station was.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-06",
      title: "Пассивные конструкции: He is said to…, It is believed that…",
      summary: "Осваиваем безличный пассив с глаголами говорения и мнения: it is said / believed / reported / expected that… и he is said to….",
      blocks: [
        p(
          "Когда мы не хотим называть источник информации или он и так ясен, английский язык любит безличные пассивные конструкции: He is said to be a brilliant scientist. It is believed that the castle was built in the 12th century. Такие фразы — визитная карточка новостей, эссе и научных текстов.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["It is said that… / X is said to…", "говорят, что…", "The café is said to be haunted."], audio: ["The café is said to be haunted."] },
            { cells: ["It is believed that… / X is believed to…", "считается, что…", "The singer is believed to be planning a tour."], audio: ["The singer is believed to be planning a tour."] },
            { cells: ["It is reported that… / X is reported to…", "сообщается, что…", "The bridge is reported to have collapsed."], audio: ["The bridge is reported to have collapsed."] },
            { cells: ["It is expected that… / X is expected to…", "ожидается, что…", "The president is expected to arrive at noon."], audio: ["The president is expected to arrive at noon."] },
            { cells: ["It is thought that… / X is thought to…", "полагают, что…", "The painting is thought to be worth millions."], audio: ["The painting is thought to be worth millions."] },
            { cells: ["It is alleged that… / X is alleged to…", "утверждается (без доказательств), что…", "He is alleged to have stolen the money."], audio: ["He is alleged to have stolen the money."] },
            { cells: ["It is known that… / X is known to…", "известно, что…", "She is known to have a short temper."], audio: ["She is known to have a short temper."] },
          ],
        ),
        note(
          "Если речь о действии, которое произошло раньше, после to используем перфектный инфинитив: He is said to have left the country. = It is said that he left the country. Нельзя смешивать две конструкции: It is said that he is a millionaire ✓, но It is said him to be a millionaire ✗. Следи за согласованием: It is believed that they live abroad = They are believed to live abroad.",
        ),
        list([
          "It is said that the house is over 300 years old. → The house is said to be over 300 years old.",
          "People believe that she lives in Rome. → She is believed to live in Rome.",
          "It is reported that the company has lost millions. → The company is reported to have lost millions.",
          "It is expected that the flight will land at 9 p.m. → The flight is expected to land at 9 p.m.",
          "It is alleged that he accepted bribes. → He is alleged to have accepted bribes.",
          "It is thought that the letter was written in 1850. → The letter is thought to have been written in 1850.",
        ]),
        quiz(
          [
            q("He is said ___ the best player in the team.", ["to be", "being", "to being", "be"], 0, "is said + to-инфинитив: is said to be."),
            q("The company is reported ___ hundreds of jobs last month.", ["to have cut", "to cut", "cutting", "to being cut"], 0, "Действие произошло раньше → перфектный инфинитив: is reported to have cut."),
            q("Какое предложение правильно передаёт «It is believed that they live abroad»?", ["They are believed to live abroad.", "They are believed living abroad.", "They are said living abroad.", "It is believed them to live abroad."], 0, "Подлежащее придаточного становится подлежащим пассива: They are believed to live…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения с пассивом",
          "write",
          "~3 мин",
          "Перепиши предложения, используя конструкцию с подлежащим и to-инфинитивом:\n1. It is said that the castle is haunted. → The castle…\n2. It is believed that she speaks five languages. → She…\n3. It is reported that the team won the final. → The team…\n4. It is expected that the prices will rise. → The prices…\n5. It is alleged that he took bribes. → He…",
          {
            answer:
              "1. The castle is said to be haunted.\n2. She is believed to speak five languages.\n3. The team is reported to have won the final.\n4. The prices are expected to rise.\n5. He is alleged to have taken bribes.",
          },
        ),
        task(
          "check-1",
          "Найди ошибки в пассивных конструкциях",
          "check",
          "~2 мин",
          "В четырёх предложениях есть ошибки, а одно верное. Найди ошибки, исправь их и укажи верное предложение:\n1. He is said that he is a genius.\n2. The film is reported to being a success.\n3. They are believed live in Canada.\n4. It is said the castle to be haunted.\n5. She is believed to live in Paris.",
          {
            answer:
              "1. He is said to be a genius.\n2. The film is reported to be a success.\n3. They are believed to live in Canada.\n4. It is said that the castle is haunted. / The castle is said to be haunted.\n5. Верно.",
          },
        ),
        task(
          "listen-1",
          "Новости на слух",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три новостных сообщения. Скажи по-русски, о чём каждое, и назови использованную пассивную конструкцию.",
          {
            audio: [
              "The missing painting is reported to have been found in a private collection.",
              "The new stadium is expected to open next spring.",
              "The actor is said to be planning a career in politics.",
            ],
            answer:
              "1. Пропавшую картину нашли в частной коллекции — is reported to have been found.\n2. Новый стадион, как ожидается, откроют следующей весной — is expected to open.\n3. Говорят, актёр планирует заняться политикой — is said to be planning.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-07",
      title: "Передаём чужие слова и мнения в разговоре",
      summary: "Собираем разговорные глаголы и связки для пересказа чужих идей: suggest, warn, insist, admit, point out, I heard that….",
      blocks: [
        p(
          "В живой беседе мы постоянно ссылаемся на чужое мнение: My friend suggested going to the cinema. He warned me not to be late. Чтобы речь звучала естественно, чередуйте глаголы речи и небольшие фразы-связки: I heard that…, They say…, According to Anna…, As far as I know….",
        ),
        table(
          ["Ситуация", "Фраза", "Перевод"],
          [
            { cells: ["Друг предлагает планы", "My friend suggested going to the cinema tonight.", "Мой друг предложил сходить сегодня в кино."], audio: ["My friend suggested going to the cinema tonight."] },
            { cells: ["Просьба не опаздывать", "He warned me not to be late.", "Он предупредил меня не опаздывать."], audio: ["He warned me not to be late."] },
            { cells: ["Признание", "She admitted that she had forgotten about our meeting.", "Она призналась, что забыла о нашей встрече."], audio: ["She admitted that she had forgotten about our meeting."] },
            { cells: ["Настойчивое мнение", "He insisted that we should try the new café.", "Он настаивал, чтобы мы попробовали новое кафе."], audio: ["He insisted that we should try the new café."] },
            { cells: ["Слух", "I heard that they are getting married.", "Я слышал, что они женятся."], audio: ["I heard that they are getting married."] },
            { cells: ["Отрицание", "He denied saying that.", "Он отрицал, что говорил это."], audio: ["He denied saying that."] },
            { cells: ["Замечание", "She pointed out that the tickets might be expensive.", "Она указала на то, что билеты могут быть дорогими."], audio: ["She pointed out that the tickets might be expensive."] },
          ],
        ),
        note(
          "Полезные связки для пересказа: I heard (that)…, They say (that)…, According to Anna…, As far as I know…, If I remember correctly…. Помни: после suggest не ставим лицо с инфинитивом (не suggested us to go), а после warn обязательно предупреждаем кого-то: warned me not to be late. В неформальной речи вместо say можно услышать be like: He was like: «Let's go!» — но это только для устной беседы.",
        ),
        list([
          "«I don't think it's a good idea.» → She didn't think it was a good idea.",
          "«Why don't we order pizza?» → He suggested ordering pizza.",
          "«I'll bring the drinks.» → He offered to bring the drinks.",
          "«Don't forget your passport.» → She reminded me to take my passport.",
          "«You really should see a doctor.» → He advised me to see a doctor.",
          "«I'm sorry I didn't call.» → She apologised for not calling.",
        ]),
        quiz(
          [
            q("«Let's meet at eight,» said Mark. — Mark suggested ___ at eight.", ["meeting", "to meet", "us to meet", "meet"], 0, "suggest + -ing; лицо с инфинитивом после suggest невозможно."),
            q("«Whatever you do, don't miss the last train,» she told us. — She warned us ___ the last train.", ["not to miss", "to not miss", "not missing", "don't miss"], 0, "warn somebody not to do something."),
            q("Ты хочешь передать в разговоре слух: «Говорят, они переезжают в Канаду». Выбери самую естественную фразу.", ["I heard that they're moving to Canada.", "I suggested that they moved to Canada.", "They denied moving to Canada.", "I apologised for moving to Canada."], 0, "I heard that… — естественная разговорная связка для слуха; остальные фразы меняют смысл."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перескажи светскую беседу",
          "write",
          "~3 мин",
          "Представь, что подруга рассказала тебе последние новости: «Guess what! Tom invited me to the theatre. I said I'd love to go. He told me not to be late. He also said the tickets were a bit expensive.» Перескажи её слова в 4–5 предложениях, используя suggest / warn / admit / insist / point out / promise.",
          {
            answer:
              "Образец: My friend told me that Tom had invited her to the theatre. She admitted that she had promised to go with him. Tom warned her not to be late. He also pointed out that the tickets were rather expensive. She insisted that it would be a great evening anyway.",
          },
        ),
        task(
          "speak-1",
          "Светские разговоры",
          "speak",
          "~2 мин",
          "Расскажи вслух 4–5 фраз о том, что «говорят» о знаменитостях или знакомых, используя I heard that…, They say…, According to…, He is said to…, reportedly.",
          {
            audio: [
              "I heard that the new café is really good.",
              "They say the band is coming to our city in June.",
              "According to my sister, the film is worth watching.",
              "The singer is reportedly working on a new album.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-08",
      title: "Пересказываем разговор или интервью (5–6 предложений)",
      summary: "Учимся строить связный пересказ интервью, чередуя глаголы речи и следя за сдвигом времён и местоимений.",
      blocks: [
        p(
          "Пересказ интервью — это не набор отдельных предложений, а связный текст. В нём есть вступление (кто с кем говорил и о чём), основная часть с 3–5 репликами в косвенной речи и заключение (какое впечатление осталось). Главное — не повторять said: используйте admitted, explained, revealed, insisted, refused, pointed out.",
        ),
        list(
          [
            "1) Вступление: I have just read an interview with… In it, the writer talks about…",
            "2) Первый вопрос и ответ: He admitted that he had started writing late.",
            "3) Развитие: He explained that his first book was a failure. Then he revealed that…",
            "4) Контраст или мнение: He insisted that… Instead of…, he refused to…",
            "5) Заключение: All in all, the interview shows that… / What struck me most was…",
          ],
          true,
        ),
        table(
          ["Прямая речь (из интервью)", "Косвенная речь (в пересказе)"],
          [
            { cells: ["«I started writing quite late,» he said.", "He admitted that he had started writing quite late."], audio: ["He admitted that he had started writing quite late."] },
            { cells: ["«My first book is a failure,» he said.", "He explained that his first book was a failure."], audio: ["He explained that his first book was a failure."] },
            { cells: ["«I'm working on a new novel now,» she said.", "She revealed that she was working on a new novel at that time."], audio: ["She revealed that she was working on a new novel at that time."] },
            { cells: ["«I've never been to Japan,» he admitted.", "He admitted that he had never been to Japan."], audio: ["He admitted that he had never been to Japan."] },
            { cells: ["«I won't change my style,» she said.", "She insisted that she would not change her style."], audio: ["She insisted that she would not change her style."] },
            { cells: ["«Will you write more?» I asked.", "I asked whether she would write more."], audio: ["I asked whether she would write more."] },
          ],
        ),
        note(
          "Правила связного пересказа: 1) вводящий глагол в прошедшем времени → сдвиг времён (am/is → was, will → would, have done → had done, can → could, past simple → past perfect); 2) местоимения и слова времени меняются относительно момента речи: I → he/she, my → his/her, today → that day, tomorrow → the next day, here → there; 3) не забывайте про that и правильный порядок слов в косвенных вопросах.",
        ),
        quiz(
          [
            q("«I have never met her,» said Tom. — Tom admitted that he ___ her.", ["had never met", "has never met", "never meets", "would never meet"], 0, "have met → had met: past perfect в косвенной речи."),
            q("«I will publish another book next year,» the writer said. — The writer revealed that she ___ another book the following year.", ["would publish", "will publish", "published", "had published"], 0, "will → would; next year → the following year."),
            q("В пересказе интервью автор пишет: «When I asked her about her plans, she ___ that she wanted to take a break». Какой глагол НЕ подходит по смыслу и грамматике?", ["refused", "admitted", "explained", "revealed"], 0, "refused требует to-инфинитива и означает отказ, а не сообщение о планах."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перескажи интервью",
          "write",
          "~4 мин",
          "Прочитай короткое интервью и перескажи его в 5–6 предложениях.\n«When did you start playing the piano?» — «I started at the age of twelve.» «Was it difficult?» — «Yes, my first years were really hard.» «Will you give a concert in our city?» — «I hope so. I'm working on a new programme now.»",
          {
            answer:
              "Образец: The pianist admitted that he had started playing the piano at the age of twelve. He explained that his first years had been really hard. He revealed that he was working on a new programme at that time. When the journalist asked whether he would give a concert in our city, he said that he hoped so.",
          },
        ),
        task(
          "speak-1",
          "Импровизированное интервью",
          "speak",
          "~3 мин",
          "Возьми у друга или родственника (можно воображаемого) короткое интервью из 3 вопросов, а затем перескажи его вслух 5–6 предложениями с разными глаголами речи.",
          {
            audio: [
              "She admitted that she had never thought about moving abroad.",
              "He explained that his parents had moved to the city before he was born.",
              "When I asked her about her plans, she revealed that she was going to study medicine.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в пересказе",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He admitted that he starts writing late.\n2. She explained that her first book is a failure.\n3. He said me that he was tired.\n4. She refused changing her style.\n5. I asked her will she write more.",
          {
            answer:
              "1. He admitted that he had started writing late.\n2. She explained that her first book was a failure.\n3. He told me that he was tired.\n4. She refused to change her style.\n5. I asked her whether she would write more.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-reporting-verbs-09",
      title: "Пишем краткий пересказ новости или интервью (5–6 предложений)",
      summary: "Собираем всё вместе: пишем новостной пересказ с пассивом, наречиями allegedly / reportedly и формальными глаголами сообщения.",
      blocks: [
        p(
          "Новостной пересказ строится по схеме: что случилось → что сообщил источник → подробности → реакция или следующие шаги. В нём уместны пассивные конструкции (It is reported that…, is said to…), наречия allegedly и reportedly, существительные-источники (a spokesperson, an eyewitness) и формальные глаголы сообщения: announce, confirm, reveal, disclose, demand, urge.",
        ),
        list(
          [
            "1) Факт: The mayor announced that a new park would be opened next year.",
            "2) Источник и подробности: A spokesperson confirmed that the project would cost two million pounds.",
            "3) Пассив или слухи: The park is expected to attract thousands of visitors. / It is reported that…",
            "4) Реакция: Local residents urged the council to start the work as soon as possible.",
            "5) Заключение: The work is expected to be finished by next summer. / Further details are to be announced later.",
          ],
          true,
        ),
        table(
          ["Связка / фраза", "Когда использовать", "Пример"],
          [
            { cells: ["According to…", "сослаться на источник", "According to an eyewitness, the fire started in the kitchen."], audio: ["According to an eyewitness, the fire started in the kitchen."] },
            { cells: ["It is reported that…", "сообщить новость без источника", "It is reported that the negotiations have failed."], audio: ["It is reported that the negotiations have failed."] },
            { cells: ["allegedly / reportedly", "передать непроверенное", "The official allegedly accepted bribes."], audio: ["The official allegedly accepted bribes."] },
            { cells: ["a spokesperson confirmed that…", "официальное подтверждение", "A spokesperson confirmed that an investigation had begun."], audio: ["A spokesperson confirmed that an investigation had begun."] },
            { cells: ["urge somebody to do", "призыв к действию", "The mayor urged residents to stay indoors."], audio: ["The mayor urged residents to stay indoors."] },
            { cells: ["refuse to comment", "отказ от комментариев", "The company refused to comment on the rumours."], audio: ["The company refused to comment on the rumours."] },
          ],
        ),
        note(
          "Частые ошибки в новостном пересказе: 1) несогласованные времена — The mayor announced that a new park will be opened ✗ → would be opened ✓; 2) лишнее лицо после announce / say: announced us that ✗ → announced that ✓; 3) калька «сообщил, что» через inform — inform somebody of something звучит формально и требует адресата, а в новостях чаще announce / confirm / report; 4) allegedly ставим перед глаголом, а не в конец предложения.",
        ),
        quiz(
          [
            q("The mayor announced that a new park ___ next year.", ["would be opened", "will be opened", "is opened", "would open it"], 0, "Будущее в прошедшем + пассив: would be opened."),
            q("Какое слово лучше всего передаёт непроверенную информацию в новости: «The minister ___ took bribes»?", ["allegedly", "undoubtedly", "definitely", "certainly"], 0, "allegedly — «якобы», без утверждения вины."),
            q("Выбери грамматически правильный заголовок новости.", ["It is reported that the factory will close in May.", "It is reported that the factory to close in May.", "It reports that the factory will close in May.", "It is reported the factory will close in May?"], 0, "Пассивная безличная конструкция: It is reported that + полное предложение."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши новостной пересказ",
          "write",
          "~6 мин",
          "Представь, что ты журналист. Напиши короткую новость (5–6 предложений) по фактам: вчера в вашем городе открылся новый спортивный центр; мэр сообщил, что проект стоил 3 миллиона; представитель мэрии подтвердил, что центр будет бесплатным для школьников; жители призывают открыть ещё один районный центр; ожидается, что центр примет 500 посетителей в день. Используй не менее 4 разных глаголов речи и 1–2 пассивные конструкции.",
          {
            answer:
              "Образец: A new sports centre opened in our city yesterday. The mayor announced that the project had cost three million pounds. A spokesperson for the city council confirmed that the centre would be free for schoolchildren. Local residents urged the authorities to open another centre in the area. The new centre is expected to welcome about 500 visitors a day.",
          },
        ),
        task(
          "speak-1",
          "Новостной репортаж",
          "speak",
          "~3 мин",
          "Представь себя телеведущим. Произнеси вслух короткий новостной сюжет (5–6 предложений) о событии в твоём городе или школе, используя It is reported that…, is expected to…, allegedly, a spokesperson said that…",
          {
            audio: [
              "It is reported that a new library will open in our town next month.",
              "A spokesperson for the local council said that the project had taken two years.",
              "The library is expected to attract hundreds of young readers.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи новость из задания write-1 по памяти, не подглядывая. Через 3 дня напиши новую короткую новость (5–6 предложений) о любом событии в мире, используя 4 разных глагола речи и одну пассивную конструкцию.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
