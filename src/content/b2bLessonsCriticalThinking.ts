// Урок B2.2 · Тема «Критическое мышление и аргументация» (critical-thinking).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CRITICAL_THINKING_LESSON: CourseLesson = {
  slug: "critical-thinking",
  title: "Критическое мышление и аргументация",
  subtitle:
    "Учимся отличать факты от мнений и предположений, распознавать логические ошибки, анализировать аргументы, оценивать источники и сомневаться аргументированно.",
  sections: [
    {
      itemId: "b2b-critical-thinking-01",
      title: "Факт, мнение и предположение: учимся различать",
      summary:
        "Разбираемся, чем проверяемый факт отличается от личного мнения и от предположения, которое принимают на веру без доказательств.",
      blocks: [
        p(
          "Факт (a fact) можно проверить данными, документами или наблюдением: Water boils at 100°C at sea level. Мнение (an opinion) выражает личную оценку и вкус: Coffee tastes better than tea. Между ними есть третья категория — предположение (an assumption): то, что принимают на веру без доказательств, часто даже не замечая этого. Например, фраза Everyone wants a well-paid job — это assumption, потому что не все люди стремятся к высокой зарплате. Допущение (assumption) может стать и скрытым основанием аргумента: Your argument is based on the assumption that…",
        ),
        table(
          ["Тип утверждения", "Как проверить", "Пример"],
          [
            { cells: ["Факт (fact)", "можно проверить данными, цифрами, документами", "The Earth goes round the Sun."], audio: ["The Earth goes round the Sun."] },
            { cells: ["Мнение (opinion)", "субъективная оценка; маркеры: I think, the best, better than", "Coffee tastes better than tea."], audio: ["Coffee tastes better than tea."] },
            { cells: ["Предположение (assumption)", "принято без доказательств; маркеры: obviously, everybody knows", "Everyone wants to be rich."], audio: ["Everyone wants to be rich."] },
            { cells: ["Обобщение (generalisation)", "говорит обо всех на основании нескольких случаев", "Young people always spend too much time online."], audio: ["Young people always spend too much time online."] },
            { cells: ["Прогноз (prediction)", "о будущем; осторожные формы: may, might, is likely to", "Prices may rise next year."], audio: ["Prices may rise next year."] },
          ],
        ),
        note(
          "Фразы для осторожного утверждения: It seems to me that…, It is generally believed that…, It may well be that…, As far as I know… Сравни: факт — The number of car accidents rose by 10 per cent last year (можно проверить в статистике); мнение — The roads have become too dangerous (оценка); предположение — Most accidents are caused by young drivers (нужны данные). Слова always, never, all, everyone часто сигнализируют об обобщении или предположении.",
        ),
        list([
          "Water boils at 100°C at sea level. — Факт: это можно проверить экспериментом.",
          "Coffee tastes better than tea. — Мнение: речь о личном вкусе.",
          "Everyone wants a well-paid job. — Предположение: не все люди ставят зарплату на первое место.",
          "The report was published in March 2024. — Факт: дату можно проверить.",
          "This is the best café in the city. — Мнение: оценка без критериев.",
        ]),
        quiz(
          [
            q(
              "Какое из утверждений является фактом, который можно проверить?",
              [
                "Water freezes at 0°C at sea level.",
                "Winter is the most beautiful season of the year.",
                "Chocolate ice cream is better than vanilla.",
                "Everyone loves long summer holidays.",
              ],
              0,
              "Температура замерзания воды при нормальном давлении — проверяемый факт. Остальные утверждения — оценки или обобщения.",
            ),
            q(
              "В утверждении «All teenagers love fast food» говорящий судит обо всех по нескольким примерам. Что это за утверждение?",
              ["a verified fact", "a sweeping generalisation", "a statistical study", "an objective report"],
              1,
              "Слова all teenagers на основании единичных случаев — это поспешное, «широкое» обобщение (a sweeping generalisation).",
            ),
            q(
              "Почему фразу «Our new product will be the best on the market» нельзя считать фактом?",
              [
                "Потому что в ней есть слово will.",
                "Потому что её сказал не учёный.",
                "Она содержит оценку (the best), которую нельзя проверить до выхода продукта на рынок.",
                "Потому что в ней нет цифр.",
              ],
              2,
              "the best — оценочное выражение; к тому же речь о будущем, поэтому утверждение выражает уверенность или мнение, а не проверяемый факт.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Факт, мнение или предположение?",
          "write",
          "~3 мин",
          "Определи каждое утверждение как факт (fact), мнение (opinion) или предположение (assumption):\n1. The population of Russia is about 146 million people.\n2. Football is much more exciting than tennis.\n3. People who work from home are more productive.\n4. Our city has three public libraries.\n5. Everybody wants to have a big house.\n6. In my view, this is the safest district in the city.",
          {
            answer:
              "1. fact (можно проверить по статистике)\n2. opinion (оценочное сравнение)\n3. assumption (принято без доказательств, нужно исследование)\n4. fact (можно проверить)\n5. assumption (обобщение без оснований)\n6. opinion (маркер In my view)",
          },
        ),
        task(
          "speak-1",
          "Три утверждения о себе",
          "speak",
          "~2 мин",
          "Приведи вслух по одному примеру факта, мнения и предположения на тему учёбы, спорта или еды. Объясни, почему это именно они. Используй фразы: In my opinion…, It seems to me that…, Everyone knows that… (как пример предположения). Опирайся на образец.",
          {
            audio: [
              "Fact: my English course started in September.",
              "Opinion: in my opinion, online lessons are more convenient than offline ones.",
              "Assumption: everybody knows that morning is the best time to study — even though that is not true for me.",
              "I think this statement is an assumption because nobody has checked it.",
            ],
          },
        ),
        task(
          "check-1",
          "Смягчи категоричные утверждения",
          "check",
          "~2 мин",
          "Перепиши утверждения так, чтобы они не звучали как доказанный факт. Используй may, might, it seems to me that…, some people think that…:\n1. All children love cooking.\n2. Television makes people lazy.\n3. Learning a foreign language is too difficult for adults.\n4. Everyone prefers to work from home.",
          {
            answer:
              "Образец:\n1. Some children love cooking. / It seems to me that many children love cooking.\n2. Television may make people lazy.\n3. Learning a foreign language may be more difficult for adults.\n4. Many people prefer to work from home, though not everyone does.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-02",
      title: "Логические ошибки: как их замечать и называть",
      summary:
        "Изучаем распространённые логические ошибки — ложную причину, обобщение, личные нападки, апелляцию к эмоциям, ложную дилемму и другие — и учимся их распознавать.",
      blocks: [
        p(
          "Логическая ошибка (a logical fallacy) — это приём, который делает аргумент неубедительным, даже если на слух он звучит красиво. Полезно знать самые частые: false cause (ложная причина: Ice cream sales rise in summer, so ice cream causes sunburn? — на самом деле причина в жаре), hasty / sweeping generalisation (обобщение на основе единичных случаев), personal attack (ad hominem: критикуют человека, а не аргумент), appeal to emotion (давят на жалость или страх вместо доводов), false dilemma (смять выбор до двух вариантов), appeal to authority (ссылаясь на знаменитость), bandwagon («все так делают») и circular reasoning (доказывают утверждение им же самим).",
        ),
        table(
          ["Логическая ошибка", "Что происходит", "Пример"],
          [
            { cells: ["False cause", "выдаёт корреляцию за причину", "Bad luck happens when black cats cross the road."], audio: ["Bad luck happens when black cats cross the road."] },
            { cells: ["Hasty generalisation", "судит по единичным случаям", "Two taxi drivers were rude, so all taxi drivers are rude."], audio: ["Two taxi drivers were rude, so all taxi drivers are rude."] },
            { cells: ["Personal attack (ad hominem)", "критикуют человека, а не аргумент", "Don't listen to her diet advice — she is overweight."], audio: ["Don't listen to her diet advice — she is overweight."] },
            { cells: ["Appeal to emotion", "давят на чувства вместо аргументов", "You must donate, or you don't care about sick children."], audio: ["You must donate, or you don't care about sick children."] },
            { cells: ["False dilemma", "оставляют только два варианта, хотя их больше", "Either you are with us or against us."], audio: ["Either you are with us or against us."] },
            { cells: ["Appeal to authority", "ссылаются на знаменитость или «эксперта» вне его области", "It works because a famous actor recommended it."], audio: ["It works because a famous actor recommended it."] },
            { cells: ["Bandwagon", "«все так думают, значит, это правда»", "Millions buy it, so it must be good."], audio: ["Millions buy it, so it must be good."] },
            { cells: ["Circular reasoning", "вывод уже содержится в посылке", "He is reliable because you can always trust him."], audio: ["He is reliable because you can always trust him."] },
          ],
        ),
        note(
          "Чтобы проверить аргумент, задай вопросы: Is that really the cause? Are there other options? What exactly do you mean by «everyone»? Does the popularity of an idea prove that it is true? Полезные фразы: That is a sweeping generalisation. Correlation is not the same as causation. You are attacking the person, not the argument. That is an appeal to emotion, not evidence.",
        ),
        list([
          "Every time our team wears red, they win. Red must bring luck. — Ложная причина (false cause).",
          "My grandfather smoked and lived to 95, so smoking isn't dangerous. — Обобщение и игнорирование данных (hasty generalisation).",
          "You can't trust his opinion on education — he doesn't have children. — Личная нападка (personal attack).",
          "Either you support the new tax or you don't care about hospitals. — Ложная дилемма (false dilemma).",
          "This diet must work: a famous singer recommends it. — Апелляция к авторитету (appeal to authority).",
        ]),
        quiz(
          [
            q(
              "«Every time our team wears red, they win. Red must bring luck». Какая логическая ошибка здесь допущена?",
              ["personal attack (личная нападка)", "false cause (ложная причина)", "appeal to authority (апелляция к авторитету)", "false dilemma (ложная дилемма)"],
              1,
              "Совпадение двух событий выдают за причинную связь: это false cause, или ложная причина.",
            ),
            q(
              "«You either support the new tax or you don't care about hospitals». Какая ошибка содержится в этом высказывании?",
              ["hasty generalisation (поспешное обобщение)", "circular reasoning (порочный круг)", "false dilemma (ложная дилемма)", "appeal to authority (апелляция к авторитету)"],
              2,
              "Выбор искусственно сужен до двух вариантов: «поддерживать налог» или «не беспокоиться о больницах». На самом деле вариантов больше — это false dilemma.",
            ),
            q(
              "«My brother studied with a famous nutritionist, and he says that chocolate is healthy». Что здесь не так?",
              [
                "Это проверенный научный факт.",
                "Это апелляция к эмоциям: нас просят пожалеть брата.",
                "Это порочный круг: мы уже знаем, что шоколад полезен.",
                "Это апелляция к авторитету (appeal to authority), а не доказательство.",
              ],
              3,
              "Ссылка на знакомство с известным человеком и его слова не заменяет научных данных — это appeal to authority.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Назови логическую ошибку",
          "write",
          "~3 мин",
          "Определи логическую ошибку в каждом высказывании (false cause, hasty generalisation, personal attack, appeal to emotion, false dilemma, bandwagon):\n1. Two students from that school were rude to me, so everyone there is rude.\n2. Of course this cream works — a famous actress advertises it.\n3. Don't listen to his advice on saving money; he doesn't even have a car.\n4. If you don't buy this gift, you don't love your mother.\n5. Everybody in our class already has this phone, so you need it too.\n6. I wore my lucky socks and our team won, so the socks bring victory.",
          {
            answer:
              "1. hasty generalisation\n2. appeal to authority\n3. personal attack (ad hominem)\n4. appeal to emotion / false dilemma\n5. bandwagon\n6. false cause",
          },
        ),
        task(
          "speak-1",
          "Придумай свои примеры ошибок",
          "speak",
          "~2 мин",
          "Придумай вслух по одному короткому примеру логических ошибок: false cause, hasty generalisation, personal attack и appeal to emotion. Затем объясни, как звучал бы правильный аргумент. Опирайся на образец.",
          {
            audio: [
              "False cause: I ate a chocolate bar before the test and passed, so chocolate makes me smarter.",
              "Hasty generalisation: my two neighbours are noisy, so all people in this building are noisy.",
              "Personal attack: you can't talk about healthy eating because you are not a doctor.",
              "Appeal to emotion: you must give me money, or you don't care about my problems.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи ошибку на слух",
          "listen",
          "~2 мин",
          "Послушай четыре высказывания и назови логическую ошибку в каждом.",
          {
            audio: [
              "I bought this phone after my friend bought it, because everyone has one now.",
              "My cousin lives in that city, so the food there must be terrible — she is a picky eater.",
              "Our team lost because I forgot to wear my lucky T-shirt.",
              "Why would you listen to her advice about cars? She is a woman.",
            ],
            answer:
              "1. Bandwagon (все покупают — значит, хорошо).\n2. Hasty generalisation (судят обо всей городской еде по одному придирчивому человеку).\n3. False cause (потеря из-за забытой футболки).\n4. Personal attack (нападают на человека, а не на аргумент).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-03",
      title: "Анализ аргумента: утверждение, посылка, доказательство, вывод",
      summary:
        "Разбираем аргумент на части: claim (утверждение), premise (посылка), evidence (доказательство), assumption (допущение), inference (вывод-шаг) и conclusion (вывод).",
      blocks: [
        p(
          "В логике аргумент — это не ссора, а цепочка рассуждений. Он состоит из частей. Claim (или thesis) — утверждение, которое доказывают: Remote work increases productivity. Premise — посылка, исходное положение: Employees work better when they can plan their own day. Evidence — доказательства, факты или данные: A 2023 survey of 5,000 workers showed a 12 per cent rise in productivity. Assumption — скрытое допущение: People actually work harder at home than in the office. Inference — шаг рассуждения: Since employees plan their own day, they waste less time on commuting. Conclusion — вывод: Therefore, companies should offer flexible schedules.",
        ),
        table(
          ["Часть аргумента", "На какой вопрос отвечает", "Пример"],
          [
            { cells: ["Claim (утверждение)", "Что доказывают?", "Remote work increases productivity."], audio: ["Remote work increases productivity."] },
            { cells: ["Premise (посылка)", "Из чего исходят?", "People work better when they plan their own schedule."], audio: ["People work better when they plan their own schedule."] },
            { cells: ["Evidence (доказательство)", "Какие факты это подтверждают?", "A survey of 5,000 workers showed a 12 per cent rise in output."], audio: ["A survey of 5,000 workers showed a 12 per cent rise in output."] },
            { cells: ["Assumption (допущение)", "Что принято без доказательств?", "Employees do not waste time at home."], audio: ["Employees do not waste time at home."] },
            { cells: ["Inference (шаг вывода)", "Что непосредственно следует из посылок и данных?", "Employees waste less time on commuting."], audio: ["Employees waste less time on commuting."] },
            { cells: ["Conclusion (вывод)", "К чему мы пришли?", "Therefore, companies should offer flexible schedules."], audio: ["Therefore, companies should offer flexible schedules."] },
          ],
        ),
        note(
          "Слова-маркеры: evidence неисчисляемое (some evidence, a piece of evidence, но не an evidence); to support an argument / a claim — подтверждать; to draw a conclusion — делать вывод; to follow from — следовать из: The conclusion does not follow from the evidence. Осторожнее со словом prove: данные suggest / show / indicate, а не всегда prove. А вот assumption — исчисляемое: an assumption, a hidden assumption.",
        ),
        list([
          "The claim is that remote work increases productivity. — Утверждение состоит в том, что удалённая работа повышает производительность.",
          "The evidence supports the claim only partly. — Доказательства подтверждают утверждение лишь частично.",
          "The conclusion does not follow from the premises. — Вывод не следует из посылок.",
          "A hidden assumption is that employees have a quiet place to work at home. — Скрытое допущение в том, что у сотрудников есть тихое место для работы дома.",
          "To draw a conclusion, we need more reliable data. — Чтобы сделать вывод, нам нужно больше надёжных данных.",
        ]),
        quiz(
          [
            q(
              "«A study of 2,000 pupils found that those who ate breakfast got higher grades. Therefore, schools should provide free breakfast». Что здесь является доказательством (evidence)?",
              [
                "Вывод «Therefore, schools should provide free breakfast».",
                "Мысль о том, что завтрак вкусный.",
                "Исследование 2 000 школьников и его результаты.",
                "Сами школы.",
              ],
              2,
              "Evidence — это факты и данные, которые поддерживают утверждение: исследование и его результаты. Предложение с therefore — уже вывод.",
            ),
            q(
              "«We should ban cars from the city centre. Everyone knows that cars pollute the air». Какое допущение (assumption) скрыто в этом аргументе?",
              [
                "Что машины вообще существуют.",
                "Что в городе есть центр.",
                "Что люди дышат воздухом.",
                "Что загрязнение воздуха — достаточная причина для запрета машин в центре.",
              ],
              3,
              "Автор неявно предполагает, что борьба с загрязнением оправдывает такую меру, как полный запрет. Остальные «допущения» слишком очевидны и не влияют на аргумент.",
            ),
            q(
              "Выбери грамматически и лексически правильное предложение для академического эссе.",
              [
                "The evidence supports the claim, but the conclusion does not follow from it.",
                "The evidences support the claim, but the conclusion doesn't follows from them.",
                "The evidence support the claim, but the conclusion doesn't follow from it.",
                "An evidence supports the claim, and the conclusion not follows.",
              ],
              0,
              "Evidence неисчисляемое и требует глагола в единственном числе (supports). После doesn't глагол стоит в начальной форме (follow), а не follows.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Разбери аргумент на части",
          "write",
          "~4 мин",
          "Прочитай аргумент и подпиши его части (claim, premise, evidence, assumption, conclusion):\n«Universities should offer more online courses. A survey of 1,200 students showed that 68 per cent prefer studying from home because it saves time and money. Students learn just as well online as in a classroom. Therefore, online courses can make higher education more accessible.»\nСформулируй также одно скрытое допущение.",
          {
            answer:
              "Claim: Universities should offer more online courses.\nPremise: Students learn just as well online as in a classroom.\nEvidence: A survey of 1,200 students showed that 68 per cent prefer studying from home.\nConclusion: Online courses can make higher education more accessible.\nВозможное скрытое допущение: у всех студентов есть дома компьютер и тихое место для занятий.",
          },
        ),
        task(
          "speak-1",
          "Построй свой аргумент",
          "speak",
          "~2 мин",
          "Построй вслух короткий аргумент на одну из тем: «Нужно ли задавать домашнее задание на выходные?», «Полезно ли запрещать телефоны в школе?». Назови claim, приведи premise и evidence, сделай conclusion. Опирайся на образец.",
          {
            audio: [
              "Claim: schools should ban mobile phones during lessons.",
              "Premise: students learn better when they are not distracted.",
              "Evidence: a study of 1,500 pupils found that grades rose after phones were banned.",
              "Conclusion: therefore, every school should introduce a phone ban during lessons.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в языковых средствах аргументации",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The evidences show that the claim is true.\n2. The conclusion doesn't follows from the premises.\n3. We can make a conclusion from this data.\n4. It is hidden assumption that everybody has a car.\n5. The survey suggest that students want more practice.",
          {
            answer:
              "1. The evidence shows that the claim is true.\n2. The conclusion doesn't follow from the premises.\n3. We can draw a conclusion from these data. (или: from this data — разговорный вариант)\n4. It is a hidden assumption that everybody has a car.\n5. The survey suggests that students want more practice.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-04",
      title: "Уточняющие вопросы и проверка оснований утверждений",
      summary:
        "Учимся задавать точные уточняющие вопросы: What makes you think so? Could you give an example? How do you know that? What do you mean by…? What would change your mind?",
      blocks: [
        p(
          "Критическое мышление начинается с вопроса. Полезные уточняющие вопросы: What makes you think so? (Что заставляет тебя так думать?), How do you know that? (Откуда ты это знаешь?), Could you give an example? (Можешь привести пример?), What do you mean by…? (Что ты имеешь в виду под…?), Is that always true? (Это всегда так?), What is the evidence for that? (Какие есть доказательства?), So what? (И что из этого?), What would change your mind? (Что заставило бы тебя передумать?). Последний вопрос особенно сильный: он показывает, есть ли у собеседника основания для убеждения.",
        ),
        table(
          ["Цель вопроса", "Фразы", "Когда использовать"],
          [
            { cells: ["Уточнить смысл", "What do you mean by…? / How do you define…?", "собеседник использует размытое слово (success, healthy, natural)"], audio: ["What do you mean by «healthy»?"] },
            { cells: ["Уточнить основание", "What makes you think so? / How do you know that?", "услышал смелое утверждение"], audio: ["What makes you think so?"] },
            { cells: ["Попросить пример", "Could you give an example? / For instance?", "утверждение кажется слишком общим"], audio: ["Could you give an example?"] },
            { cells: ["Проверить границы", "Is that always true? / Are there any exceptions?", "в утверждении есть «все», «всегда», «никогда»"], audio: ["Is that always true?"] },
            { cells: ["Проверить данные", "What is the source? / How was it measured?", "услышал цифры или ссылку на «данные»"], audio: ["What is the source?"] },
            { cells: ["Проверить прочность", "What would change your mind?", "спорная точка зрения"], audio: ["What would change your mind?"] },
          ],
        ),
        note(
          "Уточняющий вопрос — не допрос. Смягчай интонацию: I'm just curious — what makes you say that? / Sorry, could you explain what you mean by «toxic»? Избегай звучащих агрессивно Where did you get that? — лучше Where did you read that? / Who told you that? После What makes you think — прямое дополнение: What makes you think that the system doesn't work? (не What makes you to think…). Вопрос What would change your mind? уместен в споре, но не в разговоре с близким человеком на больную тему.",
        ),
        list([
          "What makes you think so? — Что заставляет тебя так думать?",
          "How do you know that? — Откуда ты это знаешь?",
          "Could you give an example? — Можешь привести пример?",
          "What exactly do you mean by «natural»? — Что именно ты имеешь в виду под словом «натуральный»?",
          "Is that always true, or are there exceptions? — Это всегда так, или есть исключения?",
          "What would change your mind? — Что заставило бы тебя передумать?",
        ]),
        quiz(
          [
            q(
              "Собеседник утверждает: «Natural products are always safer than chemicals». Какой вопрос лучше всего проверит это утверждение?",
              [
                "Do you like chemistry at school?",
                "How much do natural products cost?",
                "Where do you usually buy your products?",
                "Is that always true? Are there any exceptions?",
              ],
              3,
              "Слово always — сигнал обобщения; вопрос Is that always true? Are there exceptions? заставляет проверить границы утверждения.",
            ),
            q(
              "«I'm just curious — what ___ you think remote work is less productive?» Выберите правильную форму.",
              ["makes", "make", "does make", "is making"],
              0,
              "Конструкция What makes you think…? — подлежащее what требует глагола в единственном числе: makes.",
            ),
            q(
              "Ты хочешь попросить конкретный пример, потому что утверждение слишком общее. Выбери лучший вопрос.",
              [
                "Why do you always argue with me?",
                "Could you give me a specific example?",
                "What is your favourite example of a film?",
                "Do you always agree with everything I say?",
              ],
              1,
              "Could you give me a specific example? — вежливая просьба привести пример. Остальные вопросы не относятся к делу или звучат упрёком.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Задай уточняющие вопросы",
          "write",
          "~3 мин",
          "К каждому утверждению напиши два уточняющих вопроса (один — о смысле, другой — об основании или доказательствах):\n1. «Fast food is unhealthy».\n2. «Young people don't read books anymore».\n3. «Our school needs a stricter dress code».\n4. «This app is the best for learning English».",
          {
            answer:
              "Образец:\n1. What do you mean by «unhealthy»? What evidence is there for this claim?\n2. What do you mean by «read books»? Is that true for all young people, or are there exceptions?\n3. What would a stricter dress code change, in your view? Could you give an example of a problem it would solve?\n4. What makes you think so? What would change your mind about it?",
          },
        ),
        task(
          "speak-1",
          "Проверь утверждение вопросами",
          "speak",
          "~2 мин",
          "Послушай три смелых утверждения и задай к каждому по одному уточняющему вопросу вслух вежливым тоном. Используй разные фразы: What makes you think…?, What do you mean by…?, Is that always true?",
          {
            audio: [
              "People who live in villages are happier than city people.",
              "Homework should be banned in all schools.",
              "Reading news on social media is a waste of time.",
            ],
          },
        ),
        task(
          "listen-1",
          "Какой вопрос был задан?",
          "listen",
          "~2 мин",
          "Послушай четыре вопроса и определи их цель: уточнить смысл, проверить основание, попросить пример или проверить границы утверждения.",
          {
            audio: [
              "What exactly do you mean by «expensive»?",
              "How do you know that the study included teenagers?",
              "Could you give me one example from your own experience?",
              "Is that always true, or are there exceptions?",
            ],
            answer: "1. Уточнить смысл (What do you mean by…?).\n2. Проверить основание (How do you know…?).\n3. Попросить пример (Could you give me an example…?).\n4. Проверить границы утверждения (Is that always true…?).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-05",
      title: "Объективное и субъективное, причина и следствие",
      summary:
        "Различаем объективные данные и субъективные оценки, а также корреляцию и причинно-следственную связь: correlation does not always mean causation.",
      blocks: [
        p(
          "Объективное (objective) можно подтвердить или опровергнуть данными и не зависит от вкуса: The report gives objective data about air pollution in the city centre. Субъективное (subjective) отражает личное мнение или чувство: The comment reflects a subjective opinion about the park. Второе важное различие — причина и следствие (cause and effect). Корреляция (correlation) — это статистическая связь: две вещи меняются вместе. Причинность (causation) — когда одно вызывает другое: A causes B. Крылатая фраза: Correlation does not imply causation.",
        ),
        table(
          ["Понятие", "Определение", "Пример"],
          [
            { cells: ["objective", "можно проверить; факты и данные", "an objective report / objective data"], audio: ["an objective report, objective data"] },
            { cells: ["subjective", "личная оценка, вкус, чувство", "a subjective opinion / a subjective judgement"], audio: ["a subjective opinion, a subjective judgement"] },
            { cells: ["correlation", "статистическая связь двух переменных", "There is a correlation between education and income."], audio: ["There is a correlation between education and income."] },
            { cells: ["causation", "одно явление вызывает другое", "Smoking causes lung cancer."], audio: ["Smoking causes lung cancer."] },
            { cells: ["cause and effect", "причина и следствие", "The cause of the flood was heavy rain."], audio: ["The cause of the flood was heavy rain."] },
            { cells: ["a third factor", "третья, общая причина", "Hot weather explains both ice cream sales and drowning."], audio: ["Hot weather explains both ice cream sales and drowning."] },
          ],
        ),
        note(
          "Ловушка: корреляция между A и B не говорит, что A вызывает B. Может быть наоборот (reverse causation), общая третья причина (a third factor) или просто совпадение (coincidence). Например, продажи мороженого и число солнечных ожогов растут летом вместе, но причина — жара, а не мороженое. Полезные фразы: X is linked to Y; X may lead to Y; X is one of the reasons for Y. И не путай прилагательные: an objective opinion — беспристрастное мнение, a subjective opinion — пристрастное.",
        ),
        list([
          "The report gives objective data about air pollution in the city centre. — В отчёте приводятся объективные данные о загрязнении воздуха в центре города.",
          "The comment reflects a subjective opinion about the park. — Комментарий отражает субъективное мнение о парке.",
          "There is a correlation between education and income. — Между образованием и доходом существует корреляция.",
          "Correlation does not always mean causation. — Корреляция не всегда означает причинно-следственную связь.",
          "Hot weather is a third factor: it explains both ice cream sales and drowning. — Жаркая погода — третья, общая причина: она объясняет и продажи мороженого, и число утоплений.",
        ]),
        quiz(
          [
            q(
              "«Research shows that people who drink more coffee live longer». Какое утверждение о корреляции и причинности здесь наиболее осторожное?",
              [
                "Coffee drinking is correlated with longer life, but it does not necessarily cause it.",
                "Coffee drinking causes people to live longer.",
                "Longer life causes people to drink more coffee.",
                "There is no connection at all between coffee and long life.",
              ],
              0,
              "Исследование показывает связь (correlation), но не доказывает причинность: возможно, дело в других факторах. Остальные варианты либо делают слишком сильный вывод, либо отрицают связь.",
            ),
            q(
              "Какое утверждение является субъективным (мнением)?",
              ["The café is open from 8 a.m. to 10 p.m.", "This is the best café in the city.", "The café has twenty tables.", "The café is located on Green Street."],
              1,
              "the best — оценочное суждение. Время работы, число столов и адрес — проверяемые факты.",
            ),
            q(
              "Летом растут продажи мороженого и число солнечных ожогов. Какое объяснение корректно описывает причинность?",
              [
                "Ice cream causes sunburn.",
                "Sunburn causes people to buy ice cream.",
                "Both are caused by a third factor — hot, sunny weather.",
                "Ice cream and sunburn have nothing to do with each other.",
              ],
              2,
              "Общая причина — жаркая солнечная погода (a third factor). Мороженое не вызывает ожоги, а ожоги не заставляют покупать мороженое.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Объективно или субъективно?",
          "write",
          "~3 мин",
          "Определи, объективное (O) или субъективное (S) утверждение, и объясни почему:\n1. The new park is 2.5 hectares in size.\n2. The new park is the most beautiful place in our city.\n3. Air pollution in the centre rose by 12 per cent last year.\n4. The city needs a new park more than a new stadium.\n5. The stadium was built in 2018.",
          {
            answer:
              "1. O — размер можно измерить.\n2. S — оценка «самый красивый» субъективна.\n3. O — есть данные о загрязнении.\n4. S — мнение о приоритетах, требует аргументов.\n5. O — дату постройки можно проверить.",
          },
        ),
        task(
          "speak-1",
          "Связь или причина?",
          "speak",
          "~2 мин",
          "Послушай три пары фактов и скажи вслух: это корреляция или причинность? Предложи возможное третье объяснение (a third factor), если это корреляция.",
          {
            audio: [
              "People who read more books are happier. Books make people happy.",
              "Children who eat breakfast get better grades at school.",
              "Countries with more ice cream sales have more cases of sunburn.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассуждении о причинности",
          "check",
          "~3 мин",
          "В каждом предложении есть логическая или языковая неточность. Исправь её:\n1. Ice cream causes sunburn, so we should ban ice cream in summer.\n2. There is a correlation between coffee and long life, so coffee causes people to live longer.\n3. The report gives subjective data about air pollution.\n4. Our survey shows a causation between homework and good grades.",
          {
            answer:
              "1. Both ice cream sales and sunburn rise in hot weather, so the real cause is the weather, not the ice cream.\n2. There is a correlation between coffee and long life, but correlation does not necessarily mean causation.\n3. The report gives objective data about air pollution.\n4. Our survey shows a correlation between homework and good grades.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-06",
      title: "Связки и вводные конструкции в рассуждении",
      summary:
        "Осваиваем связки для рассуждения: on the one hand… on the other hand, therefore, it follows that, to some extent, however, nevertheless, by contrast, in other words.",
      blocks: [
        p(
          "Связки — это каркас рассуждения. В B2.2 важно не только их знать, но и точно расставлять. On the one hand… on the other hand… — две стороны вопроса; therefore / as a result / consequently — результат; it follows that — «из этого следует» (формально); to some extent — «до некоторой степени»; however / nevertheless — однако; by contrast / in contrast — напротив, в отличие от этого; that is why — вот почему; in other words — иначе говоря; moreover / furthermore — более того; in conclusion / to sum up — в итоге.",
        ),
        table(
          ["Связка", "Значение", "Пример"],
          [
            { cells: ["On the one hand… on the other hand…", "с одной стороны… с другой стороны", "On the one hand, it is cheap; on the other hand, it is not reliable."], audio: ["On the one hand, it is cheap; on the other hand, it is not reliable."] },
            { cells: ["therefore / as a result / consequently", "поэтому, в результате", "The evidence is weak; therefore, the conclusion is doubtful."], audio: ["The evidence is weak; therefore, the conclusion is doubtful."] },
            { cells: ["it follows that", "из этого следует", "If all people need sleep, it follows that they need enough free time."], audio: ["If all people need sleep, it follows that they need enough free time."] },
            { cells: ["to some extent", "до некоторой степени", "To some extent, I agree with your criticism."], audio: ["To some extent, I agree with your criticism."] },
            { cells: ["however / nevertheless", "однако, тем не менее", "The plan is expensive. Nevertheless, it could work."], audio: ["The plan is expensive. Nevertheless, it could work."] },
            { cells: ["by contrast / in contrast", "напротив, в отличие от этого", "By contrast, the second study found no effect."], audio: ["By contrast, the second study found no effect."] },
            { cells: ["that is why", "вот почему", "The data were incomplete; that is why the results are uncertain."] },
            { cells: ["in other words", "иначе говоря", "In other words, the study does not prove the claim."] },
          ],
        ),
        note(
          "Пунктуация: however и therefore обычно отделяются запятой в начале предложения (However, … / Therefore, …); внутри предложения они выделяются запятыми с двух сторон. Не смешивай on the contrary — «наоборот» (опровержение) и on the other hand — «с другой стороны» (противопоставление). Конструкция it follows that… не требует после себя запятой, а вот from the evidence ставится перед that: It follows from the evidence that the claim is false. It follows that — формальный вариант, в устной речи чаще so.",
        ),
        list([
          "On the one hand, advertising informs people; on the other hand, it manipulates them. — С одной стороны, реклама информирует людей; с другой стороны, она ими манипулирует.",
          "The evidence is weak; therefore, the conclusion is doubtful. — Доказательства слабы; поэтому вывод сомнителен.",
          "If all people need sleep, it follows that they need enough free time. — Если всем людям нужен сон, из этого следует, что им нужно достаточно свободного времени.",
          "To some extent, I agree with your criticism. — До некоторой степени я согласен с твоей критикой.",
          "The first study found a clear link. By contrast, the second study found none. — Первое исследование обнаружило явную связь. Напротив, второе исследование не нашло её вовсе.",
          "The data were incomplete; that is why the results are uncertain. In other words, the study does not prove the claim. — Данные были неполными; вот почему результаты неопределённы. Иначе говоря, исследование не доказывает утверждение.",
        ]),
        quiz(
          [
            q(
              "«The first study found a link between the two qualities. ___, a larger study found no link at all». Выбери связку, которая показывает контраст между исследованиями.",
              ["Therefore", "By contrast", "As a result", "In other words"],
              1,
              "By contrast вводит противопоставление: первое исследование нашло связь, второе — нет. Therefore и as a result выражают следствие.",
            ),
            q(
              "«All the participants were volunteers. ___, the results may not apply to everyone». Выбери связку для логического следствия.",
              ["On the one hand", "For example", "It follows that", "To some extent"],
              2,
              "It follows that… — «из этого следует», формальный способ выразить логический вывод. Остальные связки не вводят следствие.",
            ),
            q(
              "Что означает «to some extent» в предложении «To some extent, I agree with the author»?",
              [
                "Я полностью согласен с автором.",
                "Я совершенно не согласен с автором.",
                "Я согласен, потому что автор — мой друг.",
                "Я согласен лишь до некоторой степени, частично.",
              ],
              3,
              "To some extent — до некоторой степени, частично: согласие неполное, с оговорками.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящие связки",
          "write",
          "~3 мин",
          "Вставь связку (therefore, however, by contrast, to some extent, it follows that, in other words):\n1. ___ , the study does not prove that coffee is dangerous.\n2. The new method is faster. ___ , it is much more expensive.\n3. Some people think that more homework means better results. ___ , research shows that this is not always true.\n4. If the survey included only volunteers, ___ the results may be biased.\n5. ___ , I agree with the author, but I have serious doubts about the conclusion.\n6. The first group improved; the second group ___ , got worse.",
          { answer: "1. In other words\n2. However\n3. By contrast\n4. it follows that\n5. To some extent\n6. by contrast" },
        ),
        task(
          "speak-1",
          "Рассуждение со связками",
          "speak",
          "~2 мин",
          "Выскажи вслух мнение на тему «Телефоны в школе» (4–5 предложений), используя связки on the one hand… on the other hand, therefore, however, to some extent. Опирайся на образец.",
          {
            audio: [
              "On the one hand, mobile phones give students quick access to information.",
              "On the other hand, they distract attention during lessons.",
              "To some extent, phones can be useful in class if teachers use them for tasks.",
              "However, constant notifications make learning harder.",
              "Therefore, I believe that phones should be allowed only for educational tasks.",
            ],
          },
        ),
        task(
          "listen-1",
          "Что выражает связка?",
          "listen",
          "~2 мин",
          "Послушай четыре предложения и определи функцию связки: контраст, следствие, пояснение или степень согласия.",
          {
            audio: [
              "The evidence is weak; therefore, the conclusion is doubtful.",
              "The first study found a link. By contrast, the second found none.",
              "In other words, the study does not prove the claim.",
              "To some extent, I agree with your criticism.",
            ],
            answer: "1. Следствие (therefore).\n2. Контраст (by contrast).\n3. Пояснение (in other words).\n4. Степень согласия (to some extent).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-07",
      title: "Оцениваю надёжность источника и силу аргумента",
      summary:
        "Учимся оценивать источники по критериям: автор, доказательства, дата, цель, независимость и рецензирование, а также отличать сильный аргумент от убедительного.",
      blocks: [
        p(
          "Прежде чем поверить утверждению, оцени источник: Who wrote it? Is the author an expert in this field? Does the text give evidence or just opinions? Is it a scientific study, a reliable newspaper, an anonymous post, or an advertisement? A scientific study is usually more reliable than an anonymous post on social media. Также смотри на дату (the date), выборку (the sample) и цель (the purpose): Does the author want to inform, persuade or sell? Аргумент силён (strong), если его посылки истинны, доказательства подтверждают утверждение, а рассуждение не содержит ошибок; но даже сильный аргумент можно изложить неубедительно, и наоборот — красноречивый оратор может защищать слабый аргумент.",
        ),
        table(
          ["Критерий", "Вопрос", "Пример сильного источника"],
          [
            { cells: ["Author", "Кто автор и каков его опыт?", "a researcher at Oxford University"], audio: ["a researcher at Oxford University"] },
            { cells: ["Evidence", "Есть ли данные, ссылки, цифры?", "a national survey of 10,000 people"], audio: ["a national survey of 10,000 people"] },
            { cells: ["Date", "Когда это опубликовано?", "a report published this year"], audio: ["a report published this year"] },
            { cells: ["Purpose", "Зачем это написано?", "to inform the public, not to sell a product"], audio: ["to inform the public, not to sell a product"] },
            { cells: ["Peer review", "Проверено ли другими учёными?", "an article in a peer-reviewed journal"], audio: ["an article in a peer-reviewed journal"] },
            { cells: ["Bias", "Есть ли у автора заинтересованность?", "an independent study, funded by a research fund"], audio: ["an independent study, funded by a research fund"] },
          ],
        ),
        note(
          "Полезные слова: reliable / unreliable (надёжный / ненадёжный), a reliable source, biased (предвзятый), an independent study, a peer-reviewed article, a first-hand account, an anonymous post, a strong / weak / convincing argument. Не путай credible (заслуживающий доверия) и credulous (легковерный). И запомни: information и evidence неисчисляемые — нельзя an information или many evidences; говорим a piece of information, some evidence.",
        ),
        list([
          "Before you believe a health claim, check whether the source is reliable. — Прежде чем поверить утверждению о здоровье, проверь, надёжен ли источник.",
          "The author of the report works for the company that produced the drug, so there may be a conflict of interest. — Автор отчёта работает в компании, выпустившей лекарство, поэтому возможен конфликт интересов.",
          "A peer-reviewed article is usually more reliable than an anonymous post on social media. — Рецензируемая статья обычно надёжнее анонимного поста в соцсети.",
          "This is a weak argument: it relies on one personal story instead of data. — Это слабый аргумент: он опирается на одну личную историю, а не на данные.",
          "Her speech was convincing, but it did not answer the main question. — Её речь была убедительной, но не ответила на главный вопрос.",
        ]),
        quiz(
          [
            q(
              "Какое утверждение скорее всего более надёжно, если ты собираешься принять решение о своём здоровье?",
              [
                "A post in a social network by an unknown author.",
                "An advertisement with a photo of a famous actor.",
                "A peer-reviewed article in a medical journal.",
                "A voice message from your friend's cousin.",
              ],
              2,
              "Рецензируемая статья в медицинском журнале проходит проверку специалистов. Анонимный пост, реклама и слухи — слабые источники.",
            ),
            q(
              "В тексте сказано: «The author of the report works for the company that produced the drug». Почему это важно для оценки источника?",
              [
                "Это доказывает, что лекарство эффективно.",
                "Это делает отчёт более объективным.",
                "Это показывает, что автор — журналист.",
                "Возможна заинтересованность (bias) автора в результате.",
              ],
              3,
              "Если автор связан с производителем, у него может быть предвзятость (bias) — это снижает доверие к выводам.",
            ),
            q(
              "«___ argument can still influence people if it sounds convincing». Выбери пропущенное слово, чтобы выразить «слабый аргумент».",
              ["A weak", "A strong", "An amazing", "A powerful"],
              0,
              "Речь о том, что даже слабый аргумент может повлиять на людей, если звучит убедительно. strong, amazing, powerful дают противоположный смысл.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Оцени источники",
          "write",
          "~4 мин",
          "Оцени три источника по критериям (автор, доказательства, дата, цель, bias) и скажи, какой из них надёжнее:\n1. A post by an unknown user: «Scientists say coffee is dangerous!»\n2. A report by the World Health Organization, published last month, based on 50 studies.\n3. An advertisement: «Doctors recommend our vitamin drink».",
          {
            answer:
              "Образец: Source 1 is unreliable: the author is anonymous, there is no evidence, and the word scientists is not a source. Source 3 is biased: the purpose is to sell a product, so the claim that doctors recommend it cannot be trusted without more information. Source 2 is the most reliable: it is published by a respected organisation, uses 50 studies and was published recently. Of course, I would still check the details of the studies.",
          },
        ),
        task(
          "speak-1",
          "Убедительный, но слабый",
          "speak",
          "~2 мин",
          "Послушай короткий монолог и ответь вслух: сильный это аргумент или только убедительный? Каких доказательств в нём не хватает?",
          {
            audio: [
              "Many people are worried about the new rules. Hundreds of parents have already complained, and everybody knows that children need freedom. That is why the rules must be cancelled immediately.",
            ],
            answer:
              "Аргумент звучит убедительно, но он слабый: нет конкретных данных о том, что правила вредны, ссылка на «hundreds of parents» и «everybody knows» — общие слова, а appeal to emotion и bandwagon заменяют доказательства. Нужны исследования или хотя бы конкретные примеры последствий.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в оценке источников",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. This information are not reliable.\n2. The study was based on a large example of 5,000 people.\n3. The author has a bias because he works for the company.\n4. We need more evidences before we change the law.\n5. An anonymous post is less reliable than a peer-review article.",
          {
            answer:
              "1. This information is not reliable.\n2. The study was based on a large sample of 5,000 people.\n3. The author is biased because he works for the company.\n4. We need more evidence before we change the law.\n5. An anonymous post is less reliable than a peer-reviewed article.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-08",
      title: "Пишу рассуждение «Почему важно сомневаться?» (7–8 предложений)",
      summary:
        "Собираем короткое эссе-рассуждение по плану: тезис, два аргумента с примерами, уступка и вывод, используя лексику о критическом мышлении.",
      blocks: [
        p(
          "Рассуждение «Почему важно сомневаться?» (Why is it important to doubt?) — это 7–8 предложений. Структура: вступление с тезисом → первый аргумент с примером → второй аргумент → уступка (admittedly / of course, doubt should not turn into cynicism) → вывод. Используй лексику модуля: critical thinking, question assumptions, evidence, fallacy, biased, correlation, causation, scepticism, make informed decisions.",
        ),
        list(
          [
            "1) Вступление и тезис: Doubting is not the same as distrusting people; it is a way of thinking critically.",
            "2) Аргумент 1: When we question information, we avoid believing fallacies and manipulated facts.",
            "3) Пример: For example, a headline may claim that coffee causes cancer, while the study only shows a correlation.",
            "4) Аргумент 2: Scepticism helps us make informed decisions about health, money and politics.",
            "5) Уступка: Of course, constant doubt should not turn into cynicism or blind distrust of experts.",
            "6) Вывод: Therefore, a healthy scepticism is a skill that every citizen of the information age needs.",
          ],
          true,
        ),
        table(
          ["Часть текста", "Фразы", "Пример"],
          [
            { cells: ["Тезис", "Doubt is not… / I believe that…", "Doubting is a sign of an active mind, not of weakness."], audio: ["Doubting is a sign of an active mind, not of weakness."] },
            { cells: ["Аргумент", "First of all, / Another reason is that", "First of all, questioning claims protects us from manipulation."], audio: ["First of all, questioning claims protects us from manipulation."] },
            { cells: ["Пример", "For example, / For instance,", "For example, a popular post may use an anecdote instead of evidence."], audio: ["For example, a popular post may use an anecdote instead of evidence."] },
            { cells: ["Уступка", "Admittedly, / Of course, / It is true that", "Admittedly, too much scepticism can make us cynical."] },
            { cells: ["Вывод", "Therefore, / In conclusion", "Therefore, we should ask questions before we share information."] },
          ],
        ),
        note(
          "Самопроверка: 1) в тексте есть чёткий тезис, а не просто набор мнений; 2) каждый аргумент подкреплён примером или объяснением; 3) связки (therefore, however, to some extent) стоят логично; 4) нет разговорных сокращений и фраз вроде «Everyone knows that…»; 5) уступка не противоречит тезису — после неё обязательно возвращайся к своей позиции с however / still / nevertheless.",
        ),
        quiz(
          [
            q(
              "Ты пишешь эссе «Почему важно сомневаться?». Какое предложение лучше всего сформулирует тезис?",
              [
                "I don't believe anything that people say.",
                "Doubt is a word that begins with the letter D.",
                "Some people like to ask questions about everything.",
                "A healthy scepticism helps us make better decisions and avoid being manipulated.",
              ],
              3,
              "Тезис должен быть спорным, но защитимым утверждением: здоровая scepticism помогает принимать решения и не поддаваться манипуляциям. Второй вариант — крайность, остальные — не тезис.",
            ),
            q(
              "Какое предложение уместно начать словом «Admittedly, …» в эссе на эту тему?",
              [
                "Admittedly, constant doubt can turn into unhealthy cynicism.",
                "Admittedly, that is why doubt is always useful.",
                "Admittedly, first of all, in conclusion, doubt is good.",
                "Admittedly, I will prove my point with three examples.",
              ],
              0,
              "Admittedly вводит уступку: «Правда, постоянное сомнение может перерасти в нездоровый цинизм». В остальных вариантах фраза не выполняет функцию уступки.",
            ),
            q(
              "В черновике эссе есть две мысли: «A post claimed that coffee caused cancer. The study only showed a correlation». Какой связкой лучше всего соединить их по-английски?",
              [
                "A post claimed that coffee caused cancer, therefore the study only showed a correlation.",
                "A post claimed that coffee caused cancer, whereas the study only showed a correlation.",
                "A post claimed that coffee caused cancer, for example the study only showed a correlation.",
                "A post claimed that coffee caused cancer, in other words the study only showed a correlation.",
              ],
              1,
              "whereas — «тогда как» — подходит для противопоставления утверждения и научного факта. Therefore и for example здесь нелогичны, in other words не связывает противопоставление.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе «Почему важно сомневаться?» (7–8 предложений)",
          "write",
          "~6 мин",
          "Напиши рассуждение из 7–8 предложений по плану урока: тезис → аргумент 1 → пример → аргумент 2 → уступка → вывод. Используй не меньше пяти выражений из модуля: critical thinking, question assumptions, evidence, fallacy, correlation, causation, make informed decisions, scepticism.",
          {
            answer:
              "Образец: Doubting is not the same as distrusting people; it is a way of thinking critically. First of all, when we question information, we avoid believing fallacies and manipulated facts. For example, a headline may claim that coffee causes cancer, while the study only shows a correlation. Another reason is that scepticism helps us make informed decisions about health, money and politics. Admittedly, constant doubt should not turn into cynicism or blind distrust of experts. However, a healthy scepticism is the best defence against manipulation. Therefore, we should question assumptions and ask for evidence before we share information. In conclusion, this skill is essential for every citizen of the information age.",
          },
        ),
        task(
          "speak-1",
          "Расскажи эссе вслух",
          "speak",
          "~3 мин",
          "Перескажи своё рассуждение вслух без подглядывания. Следи за логическими паузами: после First of all, For example, Admittedly и Therefore делай короткую паузу. Опирайся на образец.",
          {
            audio: [
              "Doubting is not the same as distrusting people; it is a way of thinking critically.",
              "First of all, when we question information, we avoid believing fallacies and manipulated facts.",
              "For example, a headline may claim that coffee causes cancer, while the study only shows a correlation.",
              "Admittedly, constant doubt should not turn into cynicism or blind distrust of experts.",
              "Therefore, we should question assumptions and ask for evidence before we share information.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди слабые места в черновике",
          "check",
          "~3 мин",
          "Прочитай черновик и исправь три слабых места: убери обобщения, добавь связку и смягчи уступку.\n«Everyone knows that doubt is good. If you doubt everything, you will never be wrong. Also, some people are liars. Admittedly, we should trust scientists. So doubt is important.»",
          {
            answer:
              "Образец: A healthy amount of doubt is useful, because it helps us check information instead of accepting it blindly. If we question claims and ask for evidence, we are less likely to be misled. For example, someone may share a shocking headline without checking whether the study really shows causation. Of course, we should not reject experts completely; nevertheless, we should ask which experts they are and who paid for their research. Therefore, doubt is important — but it must be reasonable, not cynical.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-critical-thinking-09",
      title: "Дискуссия: проверяем аргументы собеседника",
      summary:
        "Учимся вести дискуссию, в которой проверяют аргументы собеседника: уточнять термины, спрашивать об источнике, отличать анекдот от доказательства и делать уступки.",
      blocks: [
        p(
          "В споре важно не победить любой ценой, а проверить аргументы. Полезные реплики: — Everyone says this diet works. — Who exactly says that? Is there any scientific evidence? — You can't argue with numbers. — It depends on how the numbers were collected. / What do you mean by «works»? / Could you give an example? / That's an anecdote, not evidence. / I see your point, but correlation is not causation. / Even if that were true, it wouldn't prove…",
        ),
        table(
          ["Приём", "Реплика", "Пример"],
          [
            { cells: ["Уточнить термин", "What do you mean by…?", "What do you mean by «natural»?"], audio: ["What do you mean by «natural»?"] },
            { cells: ["Проверить источник", "Who says that? / Where did you read that?", "Who says this diet works?"], audio: ["Who says this diet works?"] },
            { cells: ["Попросить доказательства", "Is there any evidence for that?", "Is there any scientific evidence for this claim?"], audio: ["Is there any scientific evidence for this claim?"] },
            { cells: ["Заметить подмену", "That's an anecdote, not evidence.", "One success story does not prove anything."], audio: ["That's an anecdote, not evidence."] },
            { cells: ["Отличить связь от причины", "Correlation is not causation.", "Ice cream sales don't cause drowning."], audio: ["Correlation is not causation."] },
            { cells: ["Сделать уступку", "Even if that were true, …", "Even if the price were lower, people wouldn't buy it."], audio: ["Even if the price were lower, people wouldn't buy it."] },
          ],
        ),
        note(
          "Структура сильной реплики в дискуссии: 1) признай сильную сторону (That's a good point); 2) уточни или оспорь (but what do you mean by…?); 3) приведи свой аргумент (In fact, …); 4) задай вопрос (Don't you think…?). Избегай фраз You are wrong / That's nonsense — они звучат агрессивно; заменяй на I'm not sure that's quite right / I see it differently. В уступительной конструкции даже нереальное условие ставится в Past Simple: Even if that were true… (не Even if that is true…, если это гипотетическое «даже если бы»).",
        ),
        list([
          "— Everyone says this diet works. — Who exactly says that? Is there any scientific evidence?",
          "— You can't argue with numbers. — It depends on how the numbers were collected.",
          "— My friend lost ten kilos on this diet. — That's an anecdote, not evidence. One story does not prove anything.",
          "— Ice cream sales and drowning rise together, so ice cream is dangerous. — I see your point, but correlation is not causation.",
          "— Even if that were true, it wouldn't prove that the whole system is broken.",
        ]),
        quiz(
          [
            q(
              "В споре о диете собеседник говорит: «Everyone says this diet works!» Какой ответ лучше всего проверит его аргумент?",
              [
                "Who exactly says that? Is there any scientific evidence for it?",
                "You are talking nonsense, and you know it.",
                "I don't care about diets at all.",
                "Yes, everyone says so, so it must be true.",
              ],
              0,
              "Вопрос Who exactly says that? Is there any scientific evidence? проверяет основание утверждения и отличает мнение от доказательства. Остальные реплики грубы, не по делу или соглашаются без проверки.",
            ),
            q(
              "Собеседник приводит историю своего знакомого, который похудел на диете, как доказательство её эффективности. Какая реплика точнее всего укажет на слабость аргумента?",
              [
                "That's a good example, so the diet definitely works.",
                "A single success story is an anecdote, not evidence.",
                "Your friend must be lying.",
                "Diets are expensive.",
              ],
              1,
              "Один случай — это anecdote, а не evidence. Вариант про обман — личная нападка, вариант про цены не относится к делу.",
            ),
            q(
              "«___ the study were reliable, it still wouldn't tell us much about teenagers». Выберите правильное начало уступительной реплики.",
              ["Therefore", "For example", "Even if", "In other words"],
              2,
              "Even if + Past Simple (were) — уступительная конструкция «даже если бы…». Therefore, for example и in other words сюда не подходят.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Диалог-дискуссия с проверкой аргументов",
          "write",
          "~4 мин",
          "Напиши диалог из 6 реплик на тему «Стоит ли верить популярным диетам?». Один собеседник приводит «народные» аргументы, другой проверяет их: уточняет термин, спрашивает об источнике, замечает анекдот вместо доказательства, делает уступку.",
          {
            answer:
              "Образец:\n— Everyone says this diet works — my colleague lost ten kilos in a month!\n— Who exactly says it works? And what do you mean by «works»?\n— Well, she looks great and says she feels healthier.\n— That's an anecdote, not evidence. One success story does not prove that a diet is safe for everyone.\n— But people online say it is based on science.\n— Even if that were true, we would need to see the actual studies. Without evidence, I'll stay sceptical.",
          },
        ),
        task(
          "speak-1",
          "Ролевая игра: проверь аргумент",
          "speak",
          "~3 мин",
          "Послушай три утверждения и вслух проверь каждое: задай уточняющий вопрос, спроси об источнике и при необходимости сделай уступку. Опирайся на образец.",
          {
            audio: [
              "This vitamin drink makes you smarter — everyone at my office drinks it.",
              "Students who use laptops get better grades, so laptops cause better results.",
              "We should ban homework completely because children need rest.",
            ],
          },
        ),
        task(
          "listen-1",
          "Какой приём использовал говорящий?",
          "listen",
          "~2 мин",
          "Послушай четыре реплики из дискуссии и определи приём: уточнение термина, проверка источника, замечание об анекдоте или уступка.",
          {
            audio: [
              "That's an anecdote, not evidence — one story proves nothing.",
              "What exactly do you mean by «healthy»?",
              "Who says this diet works? Is there any scientific evidence?",
              "Even if that were true, it wouldn't prove that the system is broken.",
            ],
            answer: "1. Замечание об анекдоте (an anecdote, not evidence).\n2. Уточнение термина (What do you mean by…?).\n3. Проверка источника (Who says…? Any scientific evidence?).\n4. Уступка (Even if that were true…).",
          },
        ),
      ],
    },
  ],
};
