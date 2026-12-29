// Урок B2.2 · Тема «Общество и социальные изменения» (society-change).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SOCIETY_CHANGE_LESSON: CourseLesson = {
  slug: "society-change",
  title: "Общество и социальные изменения",
  subtitle:
    "Говорим о ценностях и нормах, равенстве и разнообразии, стереотипах и предрассудках, переменах в обществе — учимся рассуждать, аргументировать и участвовать в дискуссии.",
  sections: [
    {
      itemId: "b2b-society-change-01",
      title: "Ценности и нормы современного общества",
      summary:
        "Учимся называть ключевые социальные ценности и нормы и объяснять, чем ценности отличаются от норм.",
      blocks: [
        p(
          "Ценности (values) — это убеждения о том, что важно и правильно: honesty, respect, freedom, equality, responsibility, solidarity. Нормы (norms) — это общепринятые правила поведения: как здороваться, как вести себя за столом, как одеваться в офис. Ценности отвечают на вопрос «что для нас важно?», а нормы — «как принято себя вести?». О ценностях обычно говорят во множественном числе: core values (главные ценности), shared values (общие ценности), family values, traditional values. О нормах чаще говорят как о social norms: In many countries, queuing is a social norm.",
        ),
        table(
          ["Понятие", "Полезные сочетания", "Пример"],
          [
            {
              cells: ["Ценности", "core values, shared values, moral values", "Honesty and respect for others are core values in my family."],
              audio: ["Honesty and respect for others are core values in my family."],
            },
            {
              cells: ["Нормы", "social norms, to follow a norm, to break a norm", "In Britain, queuing is a social norm that visitors notice immediately."],
              audio: ["In Britain, queuing is a social norm that visitors notice immediately."],
            },
            {
              cells: ["Равенство", "equality, equal rights, equal opportunities", "The law guarantees equal opportunities for men and women."],
              audio: ["The law guarantees equal opportunities for men and women."],
            },
            {
              cells: ["Разнообразие", "diversity, cultural diversity, a diverse society", "A diverse society needs tolerant and open-minded citizens."],
              audio: ["A diverse society needs tolerant and open-minded citizens."],
            },
            {
              cells: ["Солидарность", "solidarity, to show solidarity with", "Students organised a concert to show solidarity with the flood victims."],
              audio: ["Students organised a concert to show solidarity with the flood victims."],
            },
            {
              cells: ["Ответственность", "responsibility, a sense of responsibility", "A sense of responsibility for the common good starts at school."],
              audio: ["A sense of responsibility for the common good starts at school."],
            },
          ],
        ),
        note(
          "Не путай value (ценность) и valuable (ценный): This experience is valuable for my career. Запомни глагольные сочетания: to share somebody's values — разделять чьи-то ценности; to go against somebody's values — противоречить чьим-то ценностям; to stand up for your values — отстаивать свои ценности. Слово norm в разговорной речи значит ещё и «норма, обычное дело»: It's the norm to pay by card here.",
        ),
        list([
          "Equality, freedom, tolerance and responsibility are important social values.",
          "Social norms are not always written down, but most people follow them automatically.",
          "In many countries, helping elderly neighbours is a norm rather than a legal duty.",
          "Young people often question traditional values and create their own.",
          "A healthy society balances individual freedom with the common good.",
        ]),
        quiz(
          [
            q(
              "В сочинении о современном обществе ученик пишет: «___ such as honesty, respect and responsibility are central to any community». Какое слово точнее всего заполнит пропуск?",
              ["jobs", "values", "norms", "laws"],
              1,
              "Речь идёт об убеждениях о том, что важно, — это values (ценности). Norms — правила поведения, laws — законы.",
            ),
            q(
              "В путеводителе для туристов сказано: «In this country it is the ___ for guests to take off their shoes before entering a home». Выбери слово, называющее общепринятое правило поведения.",
              ["freedom", "prejudice", "norm", "value"],
              2,
              "Общепринятое правило поведения — это norm; устойчивое сочетание it is the norm to…",
            ),
            q(
              "В презентации компании написано: «Our ___ values are trust, quality and responsibility». Какое слово образует устойчивое сочетание со словом values?",
              ["core", "hard", "strong", "deep"],
              0,
              "core values — главные, основные ценности компании или человека.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Впиши подходящее слово",
          "write",
          "~3 мин",
          "Впиши в пропуски подходящие слова, образованные от данных: values, norms, equal, diversity, solidarity. При необходимости меняй форму слова.\n1. Respect for other people is one of my core ___.\n2. Social ___ are not written down, but everyone follows them.\n3. The company offers equal ___ to all employees, regardless of gender.\n4. Cultural ___ makes our city more interesting.\n5. Students wore white ribbons to show ___ with the victims of the earthquake.",
          {
            answer:
              "1. values\n2. norms\n3. opportunities\n4. diversity\n5. solidarity",
          },
        ),
        task(
          "speak-1",
          "Три ценности, которые важны для тебя",
          "speak",
          "~2 мин",
          "Назови вслух три ценности, которые важны для тебя, и объясни каждую одним предложением. Используй обороты core values, to share somebody's values, to stand up for.",
          {
            audio: [
              "Honesty is a core value for me because I trust people who tell the truth.",
              "I share my parents' values, especially their respect for hard work.",
              "I try to stand up for my values even when it is difficult.",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в словах о ценностях и нормах",
          "check",
          "~2 мин",
          "В каждом предложении есть по одной ошибке. Исправь их:\n1. My main value are family and health.\n2. In my country it is a norm to shake hands when you meet someone.\n3. Social norms changes slowly.\n4. She is a very valuated employee.",
          {
            answer:
              "1. My main values are family and health.\n2. In my country it is the norm to shake hands when you meet someone.\n3. Social norms change slowly.\n4. She is a very valuable employee.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-02",
      title: "Что меняет общество: социальные изменения и их причины",
      summary:
        "Говорим о переменах в обществе и учимся называть их причины и последствия с помощью связок due to, lead to, result in и других.",
      blocks: [
        p(
          "Общество меняется постоянно, и у перемен есть двигатели (drivers): технологии, глобализация, образование, миграция, экономические кризисы, новые поколения. Рассказывая о причинах, мы используем because of, due to, owing to, thanks to, as a result of (+ существительное или -ing), а о следствиях — lead to, result in, bring about, give rise to, contribute to. На уровне B2 важно не просто перечислить факты, а показать логическую связь: Technology has changed the way we work; as a result, many jobs now require digital skills.",
        ),
        table(
          ["Функция", "Конструкция", "Пример"],
          [
            {
              cells: ["Причина", "because of / due to / owing to + существительное", "The role of women has changed due to better access to education."],
              audio: ["The role of women has changed due to better access to education."],
            },
            {
              cells: ["Причина (положительная)", "thanks to + существительное", "Thanks to the internet, small businesses can sell all over the world."],
              audio: ["Thanks to the internet, small businesses can sell all over the world."],
            },
            {
              cells: ["Следствие", "lead to / result in + существительное или -ing", "Rapid urbanisation has led to a housing shortage."],
              audio: ["Rapid urbanisation has led to a housing shortage."],
            },
            {
              cells: ["Следствие", "bring about / give rise to + существительное", "New technologies have brought about a revolution in communication."],
              audio: ["New technologies have brought about a revolution in communication."],
            },
            {
              cells: ["Вклад", "contribute to + существительное или -ing", "Migration contributes to making big cities more multicultural."],
              audio: ["Migration contributes to making big cities more multicultural."],
            },
            {
              cells: ["Результат", "as a result, consequently, therefore", "Cities are growing; as a result, traffic congestion is getting worse."],
              audio: ["Cities are growing; as a result, traffic congestion is getting worse."],
            },
          ],
        ),
        note(
          "После lead to, result in, contribute to, give rise to ставим существительное или -ing: Stress can lead to poor decisions (не lead to make decisions). Не путай due to и because: due to + существительное (due to heavy rain), because + подлежащее и глагол (because it rained heavily). Выражение due to the fact that грамматически верно, но звучит тяжеловесно — в письменной речи лучше because или since.",
        ),
        list([
          "Globalisation and the internet have transformed the way people communicate and work.",
          "Better education has given women more opportunities and changed traditional gender roles.",
          "Migration has made many cities more multicultural.",
          "Economic crises often lead to public anger and demands for reform.",
          "Young people who grew up with social media bring new values into public life.",
        ]),
        quiz(
          [
            q(
              "В докладе о переменах написано: «Rapid urbanisation has ___ to a serious housing shortage in big cities». Вставь правильную форму глагола.",
              ["lead", "leading", "been led", "led"],
              3,
              "После has нужна третья форма: has led to. Предлог to уже стоит в предложении, поэтому добавлять его не нужно.",
            ),
            q(
              "Ученик пишет: «Many young families move to the suburbs ___ high rents in the city centre». Какая связка точнее передаёт причину и требует после себя существительного?",
              ["so", "therefore", "due to", "because"],
              2,
              "due to + существительное (high rents). Because требует придаточного с подлежащим и глаголом: because rents are high.",
            ),
            q(
              "В статье о женщинах в науке: «The number of female scientists has grown steadily, ___ better access to university education». Какой вариант грамматически и по смыслу верен?",
              ["thanks", "because", "despite", "thanks to"],
              3,
              "thanks to + существительное = «благодаря чему-то». Because не может стоять перед существительным, а despite вносит уступку, а не причину.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини причину и следствие",
          "write",
          "~4 мин",
          "Перепиши пары предложений в одно, используя связку в скобках.\n1. Many people moved to cities. Cities grew rapidly. (as a result)\n2. There was a serious economic crisis. Unemployment rose sharply. (due to)\n3. The internet appeared. People can now work from home. (thanks to)\n4. Traditional gender roles are changing. Women have better access to education. (because of)\n5. New technologies appeared. The way we communicate changed completely. (bring about)",
          {
            answer:
              "1. Many people moved to cities. As a result, cities grew rapidly.\n2. Unemployment rose sharply due to a serious economic crisis.\n3. Thanks to the internet, people can now work from home.\n4. Traditional gender roles are changing because of women's better access to education.\n5. New technologies have brought about a complete change in the way we communicate.",
          },
        ),
        task(
          "speak-1",
          "Что изменилось за 20 лет и почему",
          "speak",
          "~2 мин",
          "Назови три изменения в обществе за последние двадцать лет и объясни их причины. Используй минимум три разные связки: thanks to, due to, lead to, contribute to, as a result.",
          {
            audio: [
              "One major change is that people now shop online. This has happened thanks to…",
              "Another change is that families have become smaller. This is partly due to…",
              "As a result of globalisation, many cities have become more multicultural.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в связках причины и следствия",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Due to it rained heavily, the festival was cancelled.\n2. The crisis has led to increase unemployment.\n3. Many people move to big cities because better jobs.\n4. Globalisation contributes to make societies more similar.",
          {
            answer:
              "1. Due to heavy rain, the festival was cancelled. (или Because it rained heavily, the festival was cancelled.)\n2. The crisis has led to an increase in unemployment. (или …has led to increased unemployment.)\n3. Many people move to big cities because of better jobs.\n4. Globalisation contributes to making societies more similar.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-03",
      title: "Равенство, разнообразие и толерантность",
      summary:
        "Осваиваем лексику для разговора о равенстве, разнообразии, терпимости и инклюзии.",
      blocks: [
        p(
          "Equality (равенство) — это равные права и возможности: equal rights, equal pay, equality of opportunity. Inequality — неравенство: income inequality, gender inequality. Diversity (разнообразие) — различия между людьми и группами: cultural diversity, ethnic diversity, a diverse society. Tolerance (терпимость) — готовность принимать чужие взгляды и образ жизни: tolerance of differences, religious tolerance. Inclusion (инклюзия, включённость) — участие всех людей в жизни общества на равных, в том числе людей с инвалидностью. Антонимы: intolerance, exclusion, discrimination.",
        ),
        table(
          ["Слово", "Значение", "Типичные сочетания"],
          [
            {
              cells: ["equality", "равенство", "equal rights, equal pay, equality of opportunity"],
              audio: ["equal rights, equal pay, equality of opportunity"],
            },
            {
              cells: ["inequality", "неравенство", "income inequality, gender inequality"],
              audio: ["income inequality, gender inequality"],
            },
            {
              cells: ["diversity", "разнообразие", "cultural diversity, a diverse society, to embrace diversity"],
              audio: ["cultural diversity, a diverse society, to embrace diversity"],
            },
            {
              cells: ["tolerance", "терпимость", "tolerance of / towards differences, religious tolerance"],
              audio: ["tolerance of differences, religious tolerance"],
            },
            {
              cells: ["inclusion", "инклюзия, включённость", "social inclusion, an inclusive school"],
              audio: ["social inclusion, an inclusive school"],
            },
            {
              cells: ["discrimination", "дискриминация", "to discriminate against somebody, discrimination on the grounds of age"],
              audio: ["to discriminate against somebody, discrimination on the grounds of age"],
            },
          ],
        ),
        note(
          "Tolerance — это существительное, tolerant — прилагательное (a tolerant society, to be tolerant of something). Слово tolerant в разговорной речи звучит немного книжно; носители чаще скажут open-minded (о человеке) или accepting. Inclusion образовано от глагола to include (включать), inclusive — инклюзивный, доступный для всех: an inclusive school, inclusive education.",
        ),
        list([
          "A fair society offers equal opportunities to everyone, regardless of their background.",
          "Cultural diversity enriches a city: it brings new food, music, languages and ideas.",
          "Being tolerant does not mean agreeing with everyone; it means accepting their right to differ.",
          "Inclusive education gives children with disabilities the chance to learn with everyone else.",
          "Intolerance often grows where people know little about each other.",
        ]),
        quiz(
          [
            q(
              "В презентации школы написано: «We want our school to be ___, so pupils with disabilities can study together with everyone else». Выбери прилагательное.",
              ["intolerant", "inclusive", "exclusive", "expensive"],
              1,
              "Inclusive — инклюзивный, открытый для всех. Exclusive — эксклюзивный, закрытый для широкой публики.",
            ),
            q(
              "На конференции спикер говорит: «We must treat everyone with ___ , whatever their skin colour or religion». Какое существительное образует устойчивое сочетание с treat with?",
              ["respect", "attention", "affection", "connection"],
              0,
              "Treat somebody with respect — уважительно относиться к кому-либо; это устойчивое сочетание.",
            ),
            q(
              "В статье о правах человека: «The law forbids ___ on the grounds of age, gender or nationality». Какое слово называет несправедливое разное отношение к людям?",
              ["inclusion", "discrimination", "diversity", "tolerance"],
              1,
              "Дискриминация — несправедливое отношение к людям из-за их возраста, пола, национальности и т. п.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Словообразование: equality, diversity, tolerance, inclusion",
          "write",
          "~3 мин",
          "Преобразуй слово в скобках так, чтобы оно подходило по смыслу и грамматически.\n1. The organisation fights for ___ (equal) between men and women.\n2. Living in a ___ (diversity) neighbourhood taught me a lot about other cultures.\n3. A ___ (tolerate) person accepts that others may think differently.\n4. The new sports centre is ___ (inclusion): it has ramps for wheelchair users.\n5. ___ (intolerant) towards migrants often comes from fear.",
          {
            answer:
              "1. equality\n2. diverse\n3. tolerant\n4. inclusive\n5. Intolerance",
          },
        ),
        task(
          "speak-1",
          "Разнообразие вокруг нас",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх проявлениях разнообразия в твоём городе, школе или стране: люди, языки, еда, традиции. Используй diversity, diverse, inclusive, tolerant, equal opportunities.",
          {
            audio: [
              "My city is very diverse: people from more than fifty nationalities live here.",
              "A good school should offer equal opportunities to every pupil.",
              "I think our society is becoming more tolerant of differences.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах о равенстве и разнообразии",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Our school is very diversed.\n2. I am tolerance of other people's opinions.\n3. The law protects people from discriminate at work.\n4. We should treat everyone with respect, regardless their background.",
          {
            answer:
              "1. Our school is very diverse.\n2. I am tolerant of other people's opinions.\n3. The law protects people from discrimination at work.\n4. We should treat everyone with respect, regardless of their background.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-04",
      title: "Стереотипы и предрассудки: как их преодолеть",
      summary:
        "Учимся говорить о стереотипах, предрассудках и дискриминации и о том, как с ними бороться.",
      blocks: [
        p(
          "Stereotype, prejudice и discrimination — три звена одной цепи. Stereotype (стереотип) — обобщённое представление о группе людей: All Italians love pasta; Women are worse at maths. Prejudice (предрассудок) — заранее сложившееся негативное отношение к человеку или группе до знакомства с ними: racial prejudice, prejudice against migrants. Discrimination (дискриминация) — уже действие: человека не берут на работу, не пускают в клуб или отказывают в жилье из-за его пола, возраста, национальности, религии или инвалидности. Сначала мысль (стереотип), потом отношение (предрассудок), потом поступок (дискриминация).",
        ),
        table(
          ["Понятие", "Что это", "Сочетания и примеры"],
          [
            {
              cells: ["stereotype", "обобщённая мысль о группе людей", "a common stereotype, to break / challenge a stereotype, to reinforce a stereotype"],
              audio: ["to break a stereotype, to challenge a stereotype, to reinforce a stereotype"],
            },
            {
              cells: ["prejudice", "предвзятое отношение, сложившееся заранее", "racial prejudice, prejudice against migrants, to overcome prejudice"],
              audio: ["racial prejudice, prejudice against migrants, to overcome prejudice"],
            },
            {
              cells: ["discrimination", "несправедливое действие, разное отношение", "to discriminate against somebody, age discrimination, gender discrimination"],
              audio: ["to discriminate against somebody, age discrimination, gender discrimination"],
            },
            {
              cells: ["to raise awareness", "повышать осведомлённость", "The campaign aims to raise awareness of age discrimination."],
              audio: ["The campaign aims to raise awareness of age discrimination."],
            },
            {
              cells: ["to combat", "бороться, противостоять", "Schools can combat stereotypes by discussing them openly."],
              audio: ["Schools can combat stereotypes by discussing them openly."],
            },
            {
              cells: ["to break down", "разрушать (барьеры, стереотипы)", "Personal contact helps to break down prejudice between communities."],
              audio: ["Personal contact helps to break down prejudice between communities."],
            },
          ],
        ),
        note(
          "Запомни предлоги и управление: to discriminate against somebody (не discriminate somebody), prejudice against somebody, a stereotype about / of somebody. После to challenge, to combat, to overcome, to reduce ставим существительное без артикля: to challenge stereotypes, to combat discrimination. Слово awareness обычно сочетается с raise: to raise awareness of the problem (не raise the awareness about).",
        ),
        list([
          "A stereotype becomes dangerous when it turns into prejudice and then into discrimination.",
          "To challenge stereotypes, schools should discuss them openly and give real-life examples.",
          "The series broke the stereotype of a scientist as an old man in a white coat.",
          "Many people face age discrimination when they look for a new job after fifty.",
          "Awareness campaigns can help to reduce the stigma around mental illness.",
        ]),
        quiz(
          [
            q(
              "Работодатель отказал женщине 52 лет, хотя она лучше всех прошла собеседование. Как точнее всего назвать его действие по-английски?",
              ["inclusion", "tolerance", "discrimination", "solidarity"],
              2,
              "Отказ из-за возраста — это дискриминация (age discrimination). Inclusion, tolerance и solidarity описывают положительные ценности.",
            ),
            q(
              "В статье: «Education can help to ___ stereotypes about people from other countries». Выбери глагол, который значит «разрушать, оспаривать».",
              ["challenge", "obey", "encourage", "repeat"],
              0,
              "to challenge stereotypes — разрушать, ставить под сомнение стереотипы.",
            ),
            q(
              "В новостях: «Many landlords still ___ against families with children». Выбери грамматически правильный вариант.",
              ["discriminate to", "discrimination", "discriminative", "discriminate"],
              3,
              "to discriminate against somebody — дискриминировать кого-либо; после still нужно сказуемое-глагол.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни предложения о стереотипах и предрассудках",
          "write",
          "~3 мин",
          "Впиши подходящее слово: stereotype, prejudice, discrimination, challenge, overcome, awareness. При необходимости меняй форму.\n1. It is a common ___ that all British people drink tea all day.\n2. The campaign aims to raise ___ of gender discrimination at work.\n3. She faced ___ when she applied for a job because of her age.\n4. Films and books can ___ stereotypes about people with disabilities.\n5. Many people still ___ against migrants when they look for housing.",
          {
            answer:
              "1. stereotype\n2. awareness\n3. discrimination\n4. challenge\n5. discriminate",
          },
        ),
        task(
          "speak-1",
          "Сломай стереотип",
          "speak",
          "~2 мин",
          "Выбери два распространённых стереотипа (о профессиях, национальностях, возрасте) и скажи вслух, что с ними не так. Используй обороты to challenge a stereotype, to be prejudiced against, to discriminate against.",
          {
            audio: [
              "A common stereotype is that women are worse at maths, but this is simply not true.",
              "Many people are prejudiced against people who speak with a strong accent.",
              "We need to challenge stereotypes from childhood, not only at school.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о предрассудках",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. He discriminates against to people from other countries.\n2. The company was accused of prejudice on older workers.\n3. Schools should combat the stereotypes about women in science.\n4. The campaign wants to raise the awareness about age discrimination.",
          {
            answer:
              "1. He discriminates against people from other countries.\n2. The company was accused of prejudice against older workers.\n3. Schools should combat stereotypes about women in science.\n4. The campaign wants to raise awareness of age discrimination.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-05",
      title: "Пассивный залог об общественных процессах",
      summary:
        "Учимся описывать общественные процессы и перемены с помощью пассивного залога в разных временах.",
      blocks: [
        p(
          "Когда мы говорим об общественных процессах, часто неважно, кто именно действует, — важнее само действие или его результат. Поэтому в таких предложениях естественно звучит пассивный залог (Passive Voice): be + V3. Сравни: Active: The government passed a new law. Passive: A new law was passed. Если агент действия важен, он вводится предлогом by: The reform was introduced by the new government. Пассив особенно уместен в эссе, новостях и докладах, где нужно звучать объективно и формально.",
        ),
        table(
          ["Время", "Форма", "Пример"],
          [
            {
              cells: ["Present Simple", "is / are + V3", "Social norms are learned from parents and teachers."],
              audio: ["Social norms are learned from parents and teachers."],
            },
            {
              cells: ["Present Continuous", "is / are being + V3", "The city is being redesigned to make it greener."],
              audio: ["The city is being redesigned to make it greener."],
            },
            {
              cells: ["Present Perfect", "has / have been + V3", "Traditional attitudes have been challenged by new generations."],
              audio: ["Traditional attitudes have been challenged by new generations."],
            },
            {
              cells: ["Past Simple", "was / were + V3", "The right to vote was given to women in 1918."],
              audio: ["The right to vote was given to women in 1918."],
            },
            {
              cells: ["Past Perfect", "had been + V3", "By the 1970s, many old customs had been forgotten."],
              audio: ["By the 1970s, many old customs had been forgotten."],
            },
            {
              cells: ["Modal", "must / should / can + be + V3", "Inequality must be addressed at every level of society."],
              audio: ["Inequality must be addressed at every level of society."],
            },
          ],
        ),
        note(
          "Три типичные ошибки: 1) забыть be — New laws passed every year (нужно are passed); 2) поставить V2 вместо V3 — The law was wrote (нужно was written); 3) добавить лишний предлог — The issue was discussed about (нужно was discussed). Помни, что после модальных глаголов пассив строится как must be + V3: The problem must be solved, а не must to be solved.",
        ),
        list([
          "Active: Technology changes the way we live. → Passive: The way we live is changed by technology.",
          "Active: The government is discussing a new law. → Passive: A new law is being discussed.",
          "Active: Society has rejected many old norms. → Passive: Many old norms have been rejected.",
          "Active: They founded the organisation in 1990. → Passive: The organisation was founded in 1990.",
          "Active: We must solve this problem together. → Passive: This problem must be solved together.",
        ]),
        quiz(
          [
            q(
              "В новостях сообщают: «A new law on equal pay ___ by parliament next month». Выбери грамматически верное продолжение.",
              ["is discussing", "will been discussed", "will be discussed", "will discuss"],
              2,
              "Пассив в будущем времени: will be + V3. Закон (a new law) сам не может обсуждать, действие совершит парламент.",
            ),
            q(
              "На конференции сказали: «Many old prejudices ___ over the past decades». Выбери правильную пассивную форму.",
              ["have challenged", "has been challenged", "were challenge", "have been challenged"],
              3,
              "Подлежащее many old prejudices — множественное число, поэтому have been + V3; предрассудки не могут сами бросать вызов.",
            ),
            q(
              "В эссе: «The problem of loneliness in big cities must ___ as soon as possible». Какой вариант правильный?",
              ["is addressing", "be addressed", "address", "been addressed"],
              1,
              "После модального must пассив строится как must be + V3: must be addressed.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в пассивном залоге",
          "write",
          "~4 мин",
          "Преобразуй активные предложения в пассивные, сохранив время.\n1. Society is changing traditional gender roles.\n2. The government has introduced a new anti-discrimination law.\n3. They built thousands of new flats last year.\n4. People must respect the rights of minorities.\n5. The authorities will open a new community centre next month.",
          {
            answer:
              "1. Traditional gender roles are being changed by society.\n2. A new anti-discrimination law has been introduced by the government.\n3. Thousands of new flats were built last year.\n4. The rights of minorities must be respected.\n5. A new community centre will be opened next month.",
          },
        ),
        task(
          "speak-1",
          "Общественные процессы в пассиве",
          "speak",
          "~2 мин",
          "Составь вслух четыре предложения о переменах в твоём городе или стране, используя пассивный залог. Опирайся на образцы.",
          {
            audio: [
              "New schools are being built in our district.",
              "The problem of traffic congestion must be addressed by the city authorities.",
              "Over the past ten years, attitudes to mental health have been changed by open discussion.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассивных конструкциях",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. New laws are pass every year.\n2. The park is being renovate at the moment.\n3. The problem was discussed about at the meeting.\n4. Many old traditions have been forget.\n5. The decision must be make together.",
          {
            answer:
              "1. New laws are passed every year.\n2. The park is being renovated at the moment.\n3. The problem was discussed at the meeting.\n4. Many old traditions have been forgotten.\n5. The decision must be made together.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-06",
      title: "Мнение о социальных проблемах и решения",
      summary:
        "Учимся высказывать позицию по социальным проблемам и предлагать конкретные решения.",
      blocks: [
        p(
          "Чтобы уверенно говорить о социальных проблемах, нужны две группы фраз: для выражения мнения и для предложения решений. Мнение: In my view…, From my point of view…, As far as I am concerned…, I am convinced that…, It seems to me that…. Решение: governments should…, One solution would be to…, What we need is…, to tackle / address / combat a problem, to invest in education, to raise awareness of…, to introduce a programme, to provide support. Сильный ответ строится по схеме: проблема → её причина → конкретное решение → ожидаемый результат.",
        ),
        table(
          ["Функция", "Полезные фразы", "Пример"],
          [
            {
              cells: ["Мнение", "In my view, I am convinced that, As far as I am concerned", "In my view, loneliness in big cities should be tackled by creating more community spaces."],
              audio: ["In my view, loneliness in big cities should be tackled by creating more community spaces."],
            },
            {
              cells: ["Проблема", "to face a problem, a serious issue", "Many elderly people face loneliness and a lack of social contact."],
              audio: ["Many elderly people face loneliness and a lack of social contact."],
            },
            {
              cells: ["Решение", "to tackle / address / combat + существительное", "The government should tackle youth unemployment by funding training schemes."],
              audio: ["The government should tackle youth unemployment by funding training schemes."],
            },
            {
              cells: ["Предложение", "One solution would be to…, What we need is…", "One solution would be to open community centres where people of all ages can meet."],
              audio: ["One solution would be to open community centres where people of all ages can meet."],
            },
            {
              cells: ["Результат", "This would…, As a result, …", "This would reduce isolation and strengthen social cohesion."],
              audio: ["This would reduce isolation and strengthen social cohesion."],
            },
            {
              cells: ["Оценка", "be effective only if…", "The measure would be effective only if it were properly funded."],
              audio: ["The measure would be effective only if it were properly funded."],
            },
          ],
        ),
        note(
          "Запомни управление глаголов: to suggest / recommend / propose + -ing или that + should (I suggest creating more parks, не I suggest to create). После It is important / essential / necessary возможны оба варианта: It is essential to provide affordable housing / It is essential that the city provides (should provide) affordable housing. Слово problem лучше не повторять в каждом предложении — используйте issue, challenge, difficulty.",
        ),
        list([
          "In my view, loneliness in big cities should be tackled by creating more community spaces.",
          "From my point of view, the most serious problem is the gap between rich and poor.",
          "I am convinced that education is the most effective way to fight inequality.",
          "One solution would be to introduce free after-school clubs for teenagers.",
          "If the authorities invested more in public transport, fewer people would use cars.",
          "It seems to me that awareness campaigns alone are not enough; we need real changes in the law.",
        ]),
        quiz(
          [
            q(
              "На дебатах о социальных проблемах ученик говорит: «___ I am concerned, governments should invest more in affordable housing». Восстанови пропуск.",
              ["As far as", "As long as", "As soon as", "As well as"],
              0,
              "Устойчивая фраза для выражения мнения: As far as I am concerned… — «Насколько я могу судить…, по моему мнению…».",
            ),
            q(
              "В эссе о решениях городских проблем: «I suggest ___ more community centres for young people». Выбери грамматически верную форму.",
              ["created", "creating", "to create", "create"],
              1,
              "После to suggest — только -ing или that + should: I suggest creating…; нельзя suggest to do.",
            ),
            q(
              "Выбери предложение, в котором мнение о бедности сформулировано грамотно и естественно для дискуссии.",
              [
                "Poverty must to be tackled.",
                "My opinion is poverty should tackle.",
                "In my view, poverty should be tackled through better education and social support.",
                "I think poverty bad.",
              ],
              2,
              "Грамматически верен только вариант In my view, poverty should be tackled through better education and social support: should be tackled — пассив после модального глагола; остальные варианты содержат ошибки.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Проблема → решение → результат",
          "write",
          "~4 мин",
          "Допиши три мини-высказывания по схеме «проблема → решение → результат». Используй фразы In my view, One solution would be to, This would.\n1. Problem: Many young people leave small towns. → Solution: create… → Result: …\n2. Problem: Elderly people feel lonely. → Solution: … → Result: …\n3. Problem: Prejudice against migrants is growing. → Solution: … → Result: …",
          {
            answer:
              "Образец: 1. In my view, the fact that many young people leave small towns is a serious problem. One solution would be to create new jobs and modern leisure facilities for young people locally. This would encourage them to stay and would strengthen local communities.\n2. In my view, loneliness among elderly people should be tackled by setting up community clubs where they can meet. This would give them regular social contact and improve their well-being.\n3. From my point of view, the growth of prejudice against migrants should be addressed through education. One solution would be to organise meetings between local people and newcomers. This would help to break down stereotypes and build social cohesion.",
          },
        ),
        task(
          "speak-1",
          "Одна проблема — два решения",
          "speak",
          "~2 мин",
          "Выбери одну социальную проблему и предложи два решения. Говори 45–60 секунд, используя фразы для выражения мнения и конструкцию One solution would be to…",
          {
            audio: [
              "In my view, the biggest social problem in my city is…",
              "One solution would be to…",
              "This would help to… because…",
            ],
          },
        ),
        task(
          "teacher-1",
          "Мини-выступление для проверки преподавателем",
          "teacher",
          "~3 мин",
          "Запиши на диктофон выступление на 60–90 секунд «Одна социальная проблема и два способа её решить». Проверь по чек-листу: есть ли фраза для выражения мнения, два решения с should / One solution would be to, ожидаемый результат с This would… и хотя бы одна пассивная конструкция. Отправь запись преподавателю.",
          {
            answer:
              "Чек-лист для самопроверки: 1) In my view / As far as I am concerned… 2) …should be tackled / One solution would be to… 3) This would reduce… / As a result, … 4) Пассив: should be addressed, must be funded и т. п.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-07",
      title: "Условные предложения и модальные глаголы в рассуждениях об обществе",
      summary:
        "Учимся рассуждать о возможных переменах с помощью условных предложений и модальных глаголов.",
      blocks: [
        p(
          "Рассуждения об обществе удобно строить с помощью условных предложений. Second Conditional (If + Past Simple, would + инфинитив) говорит о нереальном настоящем или будущем: If governments invested more in education, society would become more equal. First Conditional (If + Present Simple, will + инфинитив) — о реальном будущем: If we raise awareness now, attitudes will change. Модальные глаголы помогают оценивать: should / ought to — рекомендация, must — необходимость или уверенность, can / could — возможность, may / might — вероятность.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            {
              cells: ["If + Past Simple, would + V1", "нереальное настоящее / будущее", "If the government invested more in rural schools, fewer young people would leave their hometowns."],
              audio: ["If the government invested more in rural schools, fewer young people would leave their hometowns."],
            },
            {
              cells: ["If + Past Perfect, would have + V3", "нереальное прошлое", "If the law had been passed earlier, discrimination would have been reduced."],
              audio: ["If the law had been passed earlier, discrimination would have been reduced."],
            },
            {
              cells: ["If + Present Simple, will + V1", "реальное будущее", "If we raise awareness now, attitudes will change."],
              audio: ["If we raise awareness now, attitudes will change."],
            },
            {
              cells: ["should / ought to", "совет, рекомендация", "The authorities should listen to residents before making decisions."],
              audio: ["The authorities should listen to residents before making decisions."],
            },
            {
              cells: ["must / have to", "необходимость, обязанность", "Every citizen must obey the law, and the state must protect their rights."],
              audio: ["Every citizen must obey the law, and the state must protect their rights."],
            },
            {
              cells: ["could / might", "возможность / вероятность", "Better public transport could reduce pollution; it might even change people's habits."],
              audio: ["Better public transport could reduce pollution; it might even change people's habits."],
            },
          ],
        ),
        note(
          "Сравни: If society had more affordable housing, young families would stay in the city (жилья не хватает сейчас). If society had had more affordable housing in the 1990s, fewer families would have moved away (жилья не хватало тогда). В условной части не ставится would: If the government invested… (не If the government would invest…). С глаголом be в формальном стиле используем were для всех лиц: If every citizen were equal before the law…",
        ),
        list([
          "If society invested more in education, inequality would decrease.",
          "If the government had built more social housing, the housing crisis would not have become so severe.",
          "If people were more tolerant, there would be fewer conflicts in our schools.",
          "The state should protect its most vulnerable citizens.",
          "We could combat discrimination by teaching children to respect differences.",
          "Poverty cannot be eliminated overnight, but it must be addressed seriously.",
        ]),
        quiz(
          [
            q(
              "В эссе о равенстве: «If the government ___ more in public education, society would become more equal». Выбери правильную форму.",
              ["invested", "invests", "would invest", "had invested"],
              0,
              "Second Conditional: в условии Past Simple (invested), в следствии would + инфинитив. Would в условной части не ставится.",
            ),
            q(
              "Оратор рассуждает о прошлом: «If the reform ___ earlier, thousands of families would have received help sooner». Выбери правильный вариант.",
              ["was introducing", "would be introduced", "has been introduced", "had been introduced"],
              3,
              "Third Conditional: нереальное условие в прошлом — had been + V3 (пассив), следствие — would have received.",
            ),
            q(
              "В докладе о бедности: «Poverty ___ be eliminated overnight, but it must be addressed seriously». Какое слово точнее передаёт, что это невозможно?",
              ["should not", "need not", "cannot", "must not"],
              2,
              "cannot — невозможно (нет возможности); must not — запрещено; should not — не следует; need not — нет необходимости.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Закончи условные предложения о переменах в обществе",
          "write",
          "~3 мин",
          "Поставь глаголы в скобках в правильную форму.\n1. If the government ___ (invest) more in public transport, there would be fewer traffic jams.\n2. If the town ___ (build) more affordable housing in the 2000s, young families would not have moved away.\n3. If people ___ (be) more tolerant, there would be fewer conflicts.\n4. If the city ___ (create) more green spaces, the air quality will improve.\n5. If the law ___ (not / pass) in 1998, many workers would have lost their jobs.",
          {
            answer:
              "1. invested\n2. had built\n3. were\n4. creates\n5. had not been passed",
          },
        ),
        task(
          "speak-1",
          "Если бы…",
          "speak",
          "~2 мин",
          "Ответь вслух на четыре вопроса, используя условные предложения и модальные глаголы.",
          {
            audio: [
              "If you could change one law in your country, what would you change and why?",
              "If the government invested more in education, how would society change?",
              "What should ordinary people do to combat discrimination in their daily lives?",
              "If you had been born fifty years earlier, how would your life have been different?",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. If the government would invest more in schools, inequality would decrease.\n2. If she would have known about the problems, she would have helped.\n3. If people were more tolerant, there will be fewer conflicts.\n4. The problem must to be solved as soon as possible.\n5. If the reform had been introduced earlier, many families would receive help sooner.",
          {
            answer:
              "1. If the government invested more in schools, inequality would decrease.\n2. If she had known about the problems, she would have helped.\n3. If people were more tolerant, there would be fewer conflicts.\n4. The problem must be solved as soon as possible.\n5. If the reform had been introduced earlier, many families would have received help sooner.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-08",
      title: "Пишем эссе «Что изменилось в обществе за последние 20 лет»",
      summary:
        "Пишем эссе из 8–10 предложений о переменах в обществе: план, связки и самопроверка.",
      blocks: [
        p(
          "Эссе из 8–10 предложений о переменах в обществе строится по простому плану. Вступление: тезис о том, что общество сильно изменилось за двадцать лет. Основная часть: два-три изменения с примерами (технологии и работа, ценности и семья, образование и равные возможности). Уступка: не все перемены к лучшему. Вывод: что нас ждёт дальше и что ещё нужно сделать. Важно не перечислять факты, а объяснять, как и почему произошли перемены.",
        ),
        list(
          [
            "Вступление: Over the past twenty years, society has changed dramatically.",
            "Изменение 1 + пример: The internet has transformed how we work and communicate: today many people work from home and keep in touch with friends online.",
            "Изменение 2 + пример: Attitudes to diversity have also changed: mixed schools and international travel have made young people more tolerant.",
            "Уступка: However, not all changes have been positive. Loneliness in big cities and the gap between rich and poor are still serious problems.",
            "Вывод: In conclusion, society has become more open, but we still need to protect the most vulnerable and reduce inequality.",
          ],
          true,
        ),
        table(
          ["Связка", "Функция", "Пример"],
          [
            {
              cells: ["First of all / To begin with", "начать", "First of all, technology has changed the way we communicate."],
              audio: ["First of all, technology has changed the way we communicate."],
            },
            {
              cells: ["What is more / Moreover", "добавить аргумент", "Moreover, attitudes to diversity have become more tolerant."],
              audio: ["Moreover, attitudes to diversity have become more tolerant."],
            },
            {
              cells: ["However / On the other hand", "противопоставить", "However, not all changes have been positive."],
              audio: ["However, not all changes have been positive."],
            },
            {
              cells: ["For example / For instance", "пример", "For example, many people now work from home."],
              audio: ["For example, many people now work from home."],
            },
            {
              cells: ["As a result / Consequently", "следствие", "As a result, traditional gender roles have been reconsidered."],
              audio: ["As a result, traditional gender roles have been reconsidered."],
            },
            {
              cells: ["To sum up / In conclusion", "вывод", "To sum up, society is more open than it was twenty years ago."],
              audio: ["To sum up, society is more open than it was twenty years ago."],
            },
          ],
        ),
        note(
          "Проверь эссе перед сдачей: 1) в каждом абзаце есть тема и пример; 2) слово change не повторяется в каждом предложении — используйте transform, reshape, evolve, a turning point; 3) использованы хотя бы две пассивные конструкции и одно условное предложение; 4) времена согласованы: Present Perfect — для перемен, результат которых виден сейчас (has changed, have become), Past Simple — для событий с точной датой (in 1999, twenty years ago).",
        ),
        quiz(
          [
            q(
              "Ученик начал эссе: «___, the internet has changed the way we work. ___, many people now work from home». Какие связки лучше всего подходят на место пропусков?",
              ["However … To sum up", "On the other hand … In conclusion", "As a result … First of all", "First of all … For example"],
              3,
              "Сначала вводим первый аргумент (First of all), затем приводим пример (For example). However и On the other hand вносят противопоставление, которого здесь нет.",
            ),
            q(
              "В выводе эссе «Что изменилось в обществе за последние 20 лет» нужна итоговая фраза. Выбери наиболее уместное предложение.",
              [
                "For example, my grandmother uses a smartphone.",
                "To sum up, society has become more open, but inequality is still a serious challenge.",
                "I like my city very much.",
                "First of all, I want to talk about my family.",
              ],
              1,
              "Итог подводит только вариант To sum up, society has become more open, but inequality is still a serious challenge: он смотрит на проблему в целом; остальные — личное мнение, начало перечисления или пример.",
            ),
            q(
              "В эссе: «Over the past twenty years, society ___ dramatically». Выбери форму, которая подходит для периода, который длится до сих пор.",
              ["has changed", "was changing", "is changing", "will change"],
              0,
              "С выражением over the past twenty years используется Present Perfect: has changed — перемена началась в прошлом и видна сейчас. Was changing — длительное действие в прошлом без результата в настоящем.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе «Что изменилось в обществе за последние 20 лет»",
          "write",
          "~7 мин",
          "Напиши эссе из 8–10 предложений по плану урока. Используй минимум три связки (First of all, Moreover, However, For example, As a result, In conclusion), одну пассивную конструкцию и одно условное предложение.",
          {
            answer:
              "Образец: Over the past twenty years, society has changed dramatically. First of all, the internet has transformed the way we work and communicate: today many people work from home and keep in touch with friends online. Moreover, attitudes to diversity have changed. Mixed schools and international travel have made young people more tolerant of differences. Another important change is that women have gained more opportunities in education and work than ever before. However, not all changes have been positive. Loneliness in big cities and the gap between rich and poor are still serious problems. In addition, many old traditions have been forgotten, and some people feel lost in a fast-changing world. In my view, if governments invested more in education and social support, society would become fairer. In conclusion, society has become more open, but we still need to protect the most vulnerable and reduce inequality.",
          },
        ),
        task(
          "speak-1",
          "Расскажи эссе вслух",
          "speak",
          "~3 мин",
          "Перескажи своё эссе вслух, не подглядывая в текст. Старайся произносить связки естественно и делать паузы между абзацами.",
          {
            audio: [
              "Over the past twenty years, society has changed dramatically.",
              "First of all, the internet has transformed the way we work and communicate.",
              "However, not all changes have been positive.",
              "In conclusion, society has become more open, but inequality is still a serious challenge.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи эссе по памяти. Через 3 дня напиши новый вариант на тему «Что изменится в обществе за следующие 20 лет», сохранив структуру и использовав три разные связки и одно условное предложение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-society-change-09",
      title: "Участвую в дискуссии о социальных изменениях",
      summary:
        "Учимся вести дискуссию о переменах в обществе: соглашаться, возражать, задавать вопросы и подводить итог.",
      blocks: [
        p(
          "Дискуссия на 5–6 реплик — это не монолог, а реакция на слова собеседника. Согласие: I completely agree with you. / That's a good point. / I couldn't agree more. Частичное согласие: I see your point, but… / That's true to some extent, however… Возражение: I'm afraid I disagree. / I don't think that's quite right. / I see it differently. Вопрос-реакция: What makes you say that? / Could you give an example? / What do you mean by…? Завершение: So we agree that…? / To sum up, we both believe that…",
        ),
        table(
          ["Задача", "Полезные фразы", "Пример"],
          [
            {
              cells: ["Высказать мнение", "I would argue that…, In my opinion…", "I would argue that society has become more tolerant in some ways, but not in others."],
              audio: ["I would argue that society has become more tolerant in some ways, but not in others."],
            },
            {
              cells: ["Согласиться", "That's a good point. / I couldn't agree more.", "That's a good point. Social media really has changed how we discuss politics."],
              audio: ["That's a good point. Social media really has changed how we discuss politics."],
            },
            {
              cells: ["Частично согласиться", "I see your point, but…", "I see your point, but there is still a lot of prejudice against migrants."],
              audio: ["I see your point, but there is still a lot of prejudice against migrants."],
            },
            {
              cells: ["Не согласиться", "I'm afraid I disagree. / I see it differently.", "I'm afraid I disagree. Not everyone has benefited from these changes."],
              audio: ["I'm afraid I disagree. Not everyone has benefited from these changes."],
            },
            {
              cells: ["Привести пример", "For instance, … / Take…, for example.", "For instance, my grandmother learned to use a smartphone at seventy."],
              audio: ["For instance, my grandmother learned to use a smartphone at seventy."],
            },
            {
              cells: ["Подвести итог", "To sum up, … / So we agree that…?", "To sum up, we both agree that education is the key to change."],
              audio: ["To sum up, we both agree that education is the key to change."],
            },
          ],
        ),
        note(
          "В вежливой дискуссии избегайте категоричных фраз You are wrong и You don't understand. Мягче: I see it differently. / I'm not sure I follow you. / Could you explain what you mean by…? Если вы не согласны, сначала признайте часть правоты собеседника: I agree that the situation has improved, but many problems remain. Тогда возражение звучит убедительно, а не грубо.",
        ),
        list([
          "— Do you think society has become more tolerant?",
          "— In some ways, yes. Young people today are more open about mental health and diversity.",
          "— That's a good point, but there is still a lot of prejudice against migrants.",
          "— I see your point. Still, education can challenge those stereotypes.",
          "— I couldn't agree more. What matters is what we do, not just what we say.",
        ]),
        quiz(
          [
            q(
              "В дискуссии о переменах в обществе собеседник утверждает: «Society has become much more tolerant». Ты согласен лишь частично. Выбери наиболее вежливый и естественный ответ.",
              ["I don't understand you.", "I see your point, but there is still a lot of prejudice.", "You are wrong.", "No, it hasn't."],
              1,
              "Частичное согласие на B2: сначала признаём правоту собеседника (I see your point), затем возражаем (but…). Прямые ответы You are wrong и No, it hasn't звучат грубо.",
            ),
            q(
              "Ты хочешь попросить собеседника привести конкретный пример его слов. Какая фраза звучит естественно?",
              ["What you mean?", "Say example.", "Could you give an example?", "Give me example now."],
              2,
              "Вежливый вопрос-реакция: Could you give an example? Остальные варианты грамматически неверны или звучат грубо.",
            ),
            q(
              "Дискуссия о социальных изменениях подходит к концу, и ты хочешь подвести итог. Выбери подходящую фразу.",
              [
                "To sum up, we both agree that education is the key to change.",
                "First of all, I would like to say…",
                "I'm afraid I disagree.",
                "For instance, my grandmother uses a smartphone.",
              ],
              0,
              "To sum up… подводит итог дискуссии. First of all открывает выступление, I'm afraid I disagree выражает несогласие, For instance приводит пример.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши дискуссию о переменах в обществе",
          "write",
          "~5 мин",
          "Напиши диалог из 5–6 реплик на тему «Стало ли общество более толерантным?». Используй минимум четыре разные фразы из таблицы: выражение мнения, частичное согласие, возражение, вопрос-реакцию и итог.",
          {
            answer:
              "Образец: — Do you think society has become more tolerant over the last twenty years?\n— In some ways, yes. Young people today are much more open about mental health and diversity.\n— That's a good point, but there is still a lot of prejudice against migrants and older people.\n— I see your point. Still, education and social media can challenge those stereotypes.\n— I'm afraid I disagree. Social media often makes people angrier, not more tolerant.\n— Maybe you're right. What matters is what we do in our own schools and neighbourhoods. To sum up, we both agree that change is possible but slow.",
          },
        ),
        task(
          "speak-1",
          "Разыграй дискуссию",
          "speak",
          "~2 мин",
          "Разыграй диалог из задания write-1 вслух, меняя роли. Следи за интонацией: вежливое несогласие должно звучать спокойно, а не агрессивно.",
          {
            audio: [
              "Do you think society has become more tolerant?",
              "That's a good point, but there is still a lot of prejudice.",
              "I see your point. Still, education can challenge those stereotypes.",
              "To sum up, we both agree that change is possible but slow.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи функцию реплики",
          "listen",
          "~2 мин",
          "Послушай четыре реплики из дискуссии и определи, что делает говорящий: высказывает мнение, соглашается, возражает или подводит итог.",
          {
            audio: [
              "In my view, education is the most effective way to fight inequality.",
              "I couldn't agree more.",
              "I'm afraid I disagree. Not everyone has benefited from these changes.",
              "To sum up, we both agree that society is changing, but slowly.",
            ],
            answer:
              "1. Высказывает мнение (In my view…).\n2. Соглашается (I couldn't agree more).\n3. Возражает (I'm afraid I disagree).\n4. Подводит итог (To sum up…).",
          },
        ),
      ],
    },
  ],
};
