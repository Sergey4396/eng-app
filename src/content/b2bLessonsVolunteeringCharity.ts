// Урок B2.2 · Тема «Волонтёрство и благотворительность» (volunteering-charity).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const VOLUNTEERING_CHARITY_LESSON: CourseLesson = {
  slug: "volunteering-charity",
  title: "Волонтёрство и благотворительность",
  subtitle:
    "Говорим о волонтёрах и благотворительных организациях, сборе средств, помощи нуждающимся, мотивах и ценностях, описываем проекты и пишем призывы поддержать акцию.",
  sections: [
    {
      itemId: "b2b-volunteering-charity-01",
      title: "Виды волонтёрства и благотворительные организации",
      summary:
        "Знакомимся с лексикой о волонтёрской работе и организациях: volunteer, charitable organisation, non-profit, NGO, shelter, food bank, soup kitchen, community service.",
      blocks: [
        p(
          "Волонтёрство (volunteer work) бывает разным: regular volunteering (регулярное), one-off (разовое), virtual or online (онлайн), corporate volunteering (при поддержке компании-работодателя), skilled volunteering (когда помогают профессией: врач, юрист, дизайнер). Организации тоже разные: a charity или a charitable organisation (благотворительная организация), a non-profit / a not-for-profit organisation (некоммерческая), an NGO (неправительственная организация), a foundation (фонд), a shelter (приют), a food bank (банк еды), a soup kitchen (бесплатная столовая), a community centre (общественный центр), a charity shop (благотворительный магазин).",
        ),
        table(
          ["Организация или деятельность", "Что делает", "Пример"],
          [
            { cells: ["a volunteer", "помогает бесплатно, добровольно", "Every Saturday, volunteers serve hot meals at the shelter."], audio: ["Every Saturday, volunteers serve hot meals at the shelter."] },
            { cells: ["a charitable organisation", "собирает средства и помогает людям", "The money goes to a charitable organisation that helps refugees."], audio: ["The money goes to a charitable organisation that helps refugees."] },
            { cells: ["an NGO", "независимая от государства организация", "Several international NGOs provided food and medicine after the earthquake."], audio: ["Several international NGOs provided food and medicine after the earthquake."] },
            { cells: ["a non-profit", "работает без цели получения прибыли", "The food bank is a non-profit organisation that depends on volunteers."], audio: ["The food bank is a non-profit organisation that depends on volunteers."] },
            { cells: ["a shelter", "даёт ночлег или приют животным", "The city opened a new shelter for people who have nowhere to sleep."], audio: ["The city opened a new shelter for people who have nowhere to sleep."] },
            { cells: ["a food bank", "выдаёт продукты нуждающимся", "Volunteers at the food bank pack boxes of rice, pasta and canned food."], audio: ["Volunteers at the food bank pack boxes of rice, pasta and canned food."] },
            { cells: ["a soup kitchen", "кормит горячими обедами бесплатно", "The church runs a soup kitchen where anyone can get a hot meal."], audio: ["The church runs a soup kitchen where anyone can get a hot meal."] },
            { cells: ["community service", "общественно полезная работа", "Students do community service twice a year."], audio: ["Students do community service twice a year."] },
          ],
        ),
        note(
          "Организация — an organisation (BrE), an organization (AmE); не говори «an organisation of charity» — правильно a charitable organisation. Volunteer может быть существительным и глаголом: to volunteer at a shelter (работать волонтёром в приюте), to volunteer to help (вызваться помочь). NGO произносится по буквам /ˌen dʒiː ˈəʊ/ и расшифровывается как non-governmental organisation. Charity — в базовом словаре, но сочетания charity event, charity concert, charity fair, charity shop употребляются свободно.",
        ),
        list([
          "She does volunteer work at an animal shelter twice a week. — Она дважды в неделю бесплатно работает в приюте для животных.",
          "The money raised will be given to a charitable organisation that helps refugees. — Собранные деньги будут переданы благотворительной организации, которая помогает беженцам.",
          "Several international NGOs provided food and medicine after the earthquake. — После землетрясения несколько международных НКО предоставили еду и лекарства.",
          "The church runs a soup kitchen where anyone can get a hot meal. — При церкви работает бесплатная столовая, где любой может получить горячий обед.",
          "As part of community service, the students cleaned the park and visited elderly neighbours. — В рамках общественно полезной работы студенты убрали парк и навестили пожилых соседей.",
        ]),
        quiz(
          [
            q(
              "Организация не ставит целью прибыль и существует на пожертвования. Как её точнее всего назвать?",
              ["a non-profit organisation", "a multinational corporation", "a taxpayer", "a target audience"],
              0,
              "Некоммерческая организация — a non-profit (organisation), она работает без цели получения прибыли.",
            ),
            q(
              "Где люди, оказавшиеся без жилья, могут переночевать и получить горячий обед?",
              ["at a stock exchange", "at a shelter and a soup kitchen", "at a polling station", "at an embassy"],
              1,
              "shelter даёт ночлег, soup kitchen — бесплатный горячий обед. Остальные варианты не связаны с помощью нуждающимся.",
            ),
            q(
              "«She ___ at a local animal shelter every Sunday». Выберите правильный глагол.",
              ["volunteering", "voluntary", "volunteers", "volunteer work"],
              2,
              "Глагол to volunteer: she volunteers at… Остальные варианты — формы существительного или прилагательного.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини слово и определение",
          "write",
          "~3 мин",
          "Соотнеси слова (volunteer, charitable organisation, NGO, non-profit, shelter, food bank, soup kitchen, community service) с определениями:\n1. A place where people who have no home can sleep.\n2. An organisation that works without the aim of making a profit.\n3. A person who works without payment to help others.\n4. A place where poor people can get a free hot meal.\n5. An organisation that collects money and help for people in need.\n6. A place where poor families can get food for free.\n7. Non-governmental organisation, independent from the state.\n8. Work that helps the local community, often done by students.",
          {
            answer:
              "1. shelter\n2. non-profit\n3. volunteer\n4. soup kitchen\n5. charitable organisation\n6. food bank\n7. NGO\n8. community service",
          },
        ),
        task(
          "speak-1",
          "Какие виды волонтёрства ты знаешь",
          "speak",
          "~2 мин",
          "Расскажи вслух 5–6 предложений о том, какие виды волонтёрской работы существуют и какой из них кажется тебе самым полезным. Используй: volunteer, volunteer work, shelter, food bank, soup kitchen, community service. Опирайся на образец.",
          {
            audio: [
              "There are many kinds of volunteer work in my city.",
              "Some people help at a local shelter for homeless people.",
              "Others work at a food bank and pack boxes of food for families in need.",
              "Students often do community service, for example they clean parks or visit elderly people.",
              "I think working at a soup kitchen is the most useful kind of volunteering.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о волонтёрах",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My sister does voluntary work at an animal shelter.\n2. The money was given to an organisation of charity.\n3. He volunteered at the food bank since 2022.\n4. The church runs a soup kitchen where anyone can get hot meal.\n5. Volunteers at the shelter serves hot meals every evening.",
          {
            answer:
              "1. My sister does volunteer work at an animal shelter. (voluntary work тоже возможно, но в нашем словаре — volunteer work.)\n2. The money was given to a charitable organisation.\n3. He has volunteered at the food bank since 2022.\n4. The church runs a soup kitchen where anyone can get a hot meal.\n5. Volunteers at the shelter serve hot meals every evening.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-02",
      title: "Благотворительные акции и сбор средств",
      summary:
        "Осваиваем лексику фандрайзинга: to raise money / funds, to organise a charity concert, to donate, a donation, to sponsor, to support a cause, to reach a target.",
      blocks: [
        p(
          "Сбор средств — fundraising: to raise money или to raise funds (for something), to organise a charity event (charity concert, charity fair, charity run, bake sale, auction), to make a donation, to donate money / clothes / blood, a fundraiser (организатор или само мероприятие), to support a cause, a fundraising campaign, to reach a target, a sponsor (спонсор; to sponsor an event / a runner). «Собрать 5 000 фунтов» — to raise £5,000. Деньги «идут на» что-то: The money will go towards… / will be given to…",
        ),
        table(
          ["Фраза", "Значение", "Пример"],
          [
            { cells: ["to raise money / funds for", "собирать деньги на что-то", "The pupils raised £500 for a local animal shelter."], audio: ["The pupils raised £500 for a local animal shelter."] },
            { cells: ["to organise a charity concert", "устроить благотворительный концерт", "A charity concert was organised to support children's hospitals."], audio: ["A charity concert was organised to support children's hospitals."] },
            { cells: ["to make a donation", "сделать пожертвование", "Every donation helps, however small it is."], audio: ["Every donation helps, however small it is."] },
            { cells: ["to donate something to", "передать что-то в дар", "Many people donate old clothes to local charities."], audio: ["Many people donate old clothes to local charities."] },
            { cells: ["to support a cause", "поддержать дело", "She ran the marathon to support a cause close to her heart."], audio: ["She ran the marathon to support a cause close to her heart."] },
            { cells: ["to sponsor somebody", "спонсировать чьё-то участие", "My uncle sponsored me to run ten kilometres."], audio: ["My uncle sponsored me to run ten kilometres."] },
            { cells: ["to reach the target", "достичь цели по сбору", "We reached our fundraising target in two weeks."], audio: ["We reached our fundraising target in two weeks."] },
          ],
        ),
        note(
          "Не путай raise и rise: to raise money — собрать деньги (нужно дополнение), to rise — расти (Prices rose). «Деньги для благотворительности» — to raise money for charity / for a charitable cause. Donation — исчисляемое: a donation, generous donations, to make a donation. Fundraiser — и человек («тот, кто собирает средства»), и мероприятие. После to organise нужен -ing или существительное: to organise a charity concert (не to organise a concert of charity).",
        ),
        list([
          "The students organised a bake sale to raise funds for a new library. — Студенты устроили распродажу выпечки, чтобы собрать средства на новую библиотеку.",
          "Every donation, however small, helps us support families in need. — Каждое пожертвование, даже самое небольшое, помогает нам поддерживать семьи в беде.",
          "A local company agreed to sponsor the school football team. — Местная компания согласилась спонсировать школьную футбольную команду.",
          "The charity's fundraising campaign raised over £50,000 in a month. — Благотворительная кампания по сбору средств собрала более 50 000 фунтов за месяц.",
          "She is a tireless fundraiser who has collected thousands of pounds for medical research. — Она неутомимый сборщик средств: ей удалось собрать тысячи фунтов на медицинские исследования.",
        ]),
        quiz(
          [
            q(
              "Школьники устроили концерт, чтобы собрать деньги для детской больницы. Выбери правильное предложение.",
              [
                "They organised a charity concert to rise money for a children's hospital.",
                "They organised a charity concert to raise money for a children's hospital.",
                "They organised a charity concert to raise money to a children's hospital.",
                "They organised a charity concert for spending money on a children's hospital.",
              ],
              1,
              "to raise money for somebody — собрать деньги для кого-то. to rise money невозможно (rise — расти), предлог for, а не to.",
            ),
            q(
              "Что значит «to sponsor a friend in a charity run»?",
              [
                "Пробежать дистанцию вместо друга.",
                "Запретить другу участвовать в забеге.",
                "Заплатить определённую сумму, если друг пробежит дистанцию.",
                "Купить другу новые кроссовки.",
              ],
              2,
              "Sponsor somebody — обещать деньги за то, что человек выполнит задание (например, пробежит забег в пользу благотворительности).",
            ),
            q(
              "«The school's fundraising campaign ___ its target of £2,000 in just one week». Выберите правильный глагол.",
              ["rose", "raised", "made", "reached"],
              3,
              "to reach a target — достичь цели. to raise — собрать (деньги), to rise — расти (без дополнения).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски: raise, rise, donate, donation, sponsor, target",
          "write",
          "~3 мин",
          "Вставь подходящее слово в правильной форме:\n1. Our class wants to ___ £300 for a local food bank.\n2. Prices of food have ___ a lot this year.\n3. Every ___ helps, even one euro.\n4. Many families ___ old toys and books to the shelter.\n5. A local company offered to ___ the school football team.\n6. We hope to reach our ___ of £1,000 before Friday.",
          { answer: "1. raise\n2. risen\n3. donation\n4. donate\n5. sponsor\n6. target" },
        ),
        task(
          "speak-1",
          "Придумай благотворительную акцию для школы",
          "speak",
          "~2 мин",
          "Придумай и опиши вслух благотворительную акцию для своей школы (5–6 предложений): что за событие, в какую дату, для кого собираете, как можно помочь, какую цель хотите достичь. Используй: charity event, to raise money, to donate, to sponsor, a target. Опирайся на образец.",
          {
            audio: [
              "Our school is organising a charity fair to help a local animal shelter.",
              "The fair will take place on Saturday, 14 May, in the school hall.",
              "We want to raise £1,000 for food and medical care.",
              "Students can donate books, toys or homemade cakes, or sponsor their friends to run five kilometres.",
              "Our target is to reach £1,000 by the end of May.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о сборе средств",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The concert raised for money to a children's hospital.\n2. Prices are raising very fast this year.\n3. My friends and I decided to do a donation to the food bank.\n4. The pupils rised £500 for the shelter.\n5. She organized a charity event to her school.",
          {
            answer:
              "1. The concert raised money for a children's hospital.\n2. Prices are rising very fast this year.\n3. My friends and I decided to make a donation to the food bank.\n4. The pupils raised £500 for the shelter.\n5. She organized a charity event at her school.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-03",
      title: "Помощь нуждающимся и социальная поддержка",
      summary:
        "Учимся корректно и уважительно говорить о людях в трудной ситуации: the homeless, the needy, disadvantaged families, people with disabilities, wheelchair users, the elderly, and how to provide support.",
      blocks: [
        p(
          "Волонтёры помогают тем, кто оказался в трудной ситуации. Корректные выражения: the homeless (бездомные; a homeless person), the needy / people in need (нуждающиеся), disadvantaged / underprivileged families (малообеспеченные, обездоленные семьи), vulnerable people (уязвимые люди), people with disabilities (люди с инвалидностью; один человек — a person with a disability), wheelchair users (люди в инвалидных колясках), elderly people / senior citizens (пожилые люди), orphans (сироты; to be brought up in an orphanage), children in foster care. Действия: to help out (помочь, подсобить), to provide support (оказывать поддержку), to care for (заботиться), to look after (присматривать), to assist somebody with something.",
        ),
        table(
          ["Кого поддерживают", "Корректная лексика", "Пример"],
          [
            { cells: ["Бездомные", "the homeless, homeless people", "Volunteers help homeless people find temporary housing."], audio: ["Volunteers help homeless people find temporary housing."] },
            { cells: ["Семьи с низким доходом", "low-income, disadvantaged families", "The programme supports children from disadvantaged families."], audio: ["The programme supports children from disadvantaged families."] },
            { cells: ["Люди с инвалидностью", "people with disabilities, wheelchair users", "The ramp makes the library accessible to wheelchair users."], audio: ["The ramp makes the library accessible to wheelchair users."] },
            { cells: ["Пожилые", "elderly people, senior citizens", "We visit elderly people in the local care home."], audio: ["We visit elderly people in the local care home."] },
            { cells: ["Дети-сироты", "orphans, an orphanage, foster care", "Money was raised for an orphanage in the region."], audio: ["Money was raised for an orphanage in the region."] },
            { cells: ["Нуждающиеся", "the needy, people in need", "The food bank provides food to people in need."], audio: ["The food bank provides food to people in need."] },
          ],
        ),
        note(
          "Корректность важна: говори people with disabilities / a person with a disability, wheelchair user — это нормально, а вот wheelchair-bound звучит грубо. The + прилагательное для групп: the homeless, the elderly, the needy, the rich. Запомни глаголы: to help somebody (with something); to provide somebody with something; to provide something for somebody; to care for somebody (заботиться) — не путай с to care about (переживать о чём-то, считать важным).",
        ),
        list([
          "The charity helps homeless people find temporary housing and work. — Благотворительная организация помогает бездомным найти временное жильё и работу.",
          "People with disabilities should have equal access to public transport and jobs. — Люди с инвалидностью должны иметь равный доступ к общественному транспорту и работе.",
          "Our school raised money for a ramp so that wheelchair users can enter the building easily. — Наша школа собрала деньги на пандус, чтобы люди в инвалидных колясках могли легко попасть в здание.",
          "Social workers pay special attention to vulnerable children and elderly people. — Социальные работники уделяют особое внимание детям и пожилым людям, которые нуждаются в защите.",
          "The foundation provides warm clothes and food to the needy. — Фонд обеспечивает нуждающихся тёплой одеждой и едой.",
        ]),
        quiz(
          [
            q(
              "Как корректно сказать по-английски «люди с инвалидностью»?",
              ["the disabled people", "disableds", "people with disabilities", "people of disability"],
              2,
              "Уважительная и современная форма — people with disabilities (person-first language). «the disabled people» и «disableds» звучат грубо и грамматически неверны.",
            ),
            q(
              "«Volunteers care ___ elderly people in the local care home». Выберите правильный предлог.",
              ["of", "about", "with", "for"],
              3,
              "to care for somebody — заботиться, присматривать. to care about — переживать, считать важным.",
            ),
            q(
              "Какое словосочетание НЕ является корректным и вежливым?",
              ["wheelchair-bound people", "people with disabilities", "wheelchair users", "people in need"],
              0,
              "wheelchair-bound звучит грубо, потому что сводит человека к ограничению. Вежливо: wheelchair users, people with disabilities.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски корректной лексикой",
          "write",
          "~3 мин",
          "Вставь подходящие слова (the homeless, people with disabilities, wheelchair users, elderly people, the needy, orphanage):\n1. A new ramp was built for ___.\n2. The shelter offers warm beds to ___.\n3. The foundation provides food and clothes to ___.\n4. Volunteers visit ___ in the local care home.\n5. The programme helps ___ find jobs and equal opportunities.\n6. The money was sent to an ___ in the region.",
          { answer: "1. wheelchair users\n2. the homeless\n3. the needy\n4. elderly people\n5. people with disabilities\n6. orphanage" },
        ),
        task(
          "speak-1",
          "Как поддержать людей в трудной ситуации",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы, используя лексику урока (the homeless, the needy, vulnerable people, people with disabilities, to provide support, to care for, to help out).",
          {
            audio: [
              "Who needs support most in your city?",
              "How can volunteers help homeless people?",
              "What can schools do for children from disadvantaged families?",
              "How can public places be made more accessible for wheelchair users?",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь грубые и грамматически неверные выражения",
          "check",
          "~2 мин",
          "Перепиши предложения корректно и вежливо:\n1. The disableds need our help.\n2. The government should provide support to the poor people.\n3. Volunteers care about elderly people in the care home. (в значении «присматривают»)\n4. We help the homelessness people every weekend.",
          {
            answer:
              "1. People with disabilities need our help.\n2. The government should provide support to the needy. / …should support low-income families.\n3. Volunteers care for elderly people in the care home.\n4. We help homeless people every weekend.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-04",
      title: "Мотивы волонтёров и польза для общества",
      summary:
        "Обсуждаем, почему люди помогают другим: a desire to help others, to make a difference, to give back, to gain experience, to feel part of a community, compassion, empathy, altruism.",
      blocks: [
        p(
          "Почему люди становятся волонтёрами? Мотивы (motivation): a desire to help others (желание помочь), to make a difference (изменить что-то к лучшему), to give something back (отдать долг обществу), to gain experience (получить опыт), to meet new people, to learn new skills, to feel part of a community, to support a cause close to one's heart, a sense of purpose (ощущение значимости). Польза для общества: stronger communities, better services, less isolation, to raise awareness (повышать осведомлённость). Ценности: compassion, empathy, altruism, selfless, kindness, generosity of spirit.",
        ),
        table(
          ["Мотив", "По-английски", "Пример"],
          [
            { cells: ["Желание помочь", "a desire to help others", "She is motivated by a desire to help others."], audio: ["She is motivated by a desire to help others."] },
            { cells: ["Изменить жизнь к лучшему", "to make a difference", "I wanted to make a difference in my community."], audio: ["I wanted to make a difference in my community."] },
            { cells: ["Отдать долг", "to give back", "After his recovery, he wanted to give back."], audio: ["After his recovery, he wanted to give back."] },
            { cells: ["Получить опыт", "to gain experience", "Students gain valuable experience through volunteering."], audio: ["Students gain valuable experience through volunteering."] },
            { cells: ["Быть частью сообщества", "to feel part of a community", "Volunteering helps older people feel part of a community."], audio: ["Volunteering helps older people feel part of a community."] },
            { cells: ["Сострадание и сочувствие", "compassion, empathy, altruism", "Nurses need compassion and empathy."], audio: ["Nurses need compassion and empathy."] },
            { cells: ["Бескорыстие", "selfless, generosity of spirit", "The selfless work of volunteers deserves our respect."] },
          ],
        ),
        note(
          "to be motivated by — «мотивированный чем-то»: Volunteers are often motivated by a desire to help others. to make a difference to somebody / something (не in) — влиять к лучшему. to give back to the community — отдавать обществу. Не путай: empathy — способность чувствовать чужое (сочувствие-понимание), compassion — сострадание и желание помочь, altruism — бескорыстная забота, selfless — самоотверженный (противоположность selfish).",
        ),
        list([
          "Volunteers are often motivated by a desire to help others and make a difference in their community. — Волонтёры часто движимы желанием помочь другим и изменить к лучшему жизнь своего сообщества.",
          "After his recovery, he wanted to give something back to the hospital that had saved his life. — После выздоровления он захотел отблагодарить больницу, которая спасла ему жизнь.",
          "Students can gain valuable experience and learn new skills through volunteering. — Волонтёрство даёт студентам ценный опыт и новые навыки.",
          "It was an act of pure altruism: she never told anyone about the money she had donated. — Это был акт чистого альтруизма: она никому не рассказала о пожертвованных деньгах.",
          "The selfless work of volunteers often goes unnoticed. — Самоотверженный труд волонтёров часто остаётся незамеченным.",
        ]),
        quiz(
          [
            q(
              "Студентка бесплатно работает в приюте и говорит, что это даёт ей чувство значимости и возможность ___ experience. Выбери пропущенное слово.",
              ["win", "take", "do", "gain"],
              3,
              "to gain experience — приобретать опыт. Остальные глаголы с experience в этом значении не сочетаются (get experience / gain experience).",
            ),
            q(
              "«After his recovery, he wanted to ___ something back to the hospital that had saved his life». Выбери правильный глагол.",
              ["give", "take", "pay", "make"],
              0,
              "to give something back — отблагодарить, вернуть долг обществу или организации.",
            ),
            q(
              "Какое слово описывает бескорыстную заботу о других без ожидания награды?",
              ["inflation", "altruism", "turnout", "corruption"],
              1,
              "altruism — альтруизм, бескорыстная забота о других. Остальные слова относятся к экономике и политике.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Почему люди помогают?",
          "write",
          "~3 мин",
          "Напиши 5–6 предложений о мотивах волонтёров. Используй не меньше четырёх фраз: a desire to help others, to make a difference, to give back, to gain experience, compassion, altruism, selfless.",
          {
            answer:
              "Образец: People become volunteers for different reasons. Many are motivated by a desire to help others, while students often want to gain experience and learn new skills. Some volunteers simply want to give something back to their community. Whatever the motive, their work makes a real difference to people's lives. Altruism and compassion are important, but volunteers also say that helping others makes them happier.",
          },
        ),
        task(
          "speak-1",
          "Твой мотив",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы, используя лексику урока.",
          {
            audio: [
              "Why do people choose to volunteer?",
              "What can volunteers give back to their community?",
              "Is volunteering useful for young people's careers? Why?",
              "What qualities does a good volunteer need?",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о волонтёрах",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Volunteers want to do a difference in their community.\n2. She is motivated by a desire of helping other people.\n3. Volunteering helps students to win experience.\n4. His selfless work deserve our respect.\n5. Empathy and compassion is important qualities for a nurse.",
          {
            answer:
              "1. Volunteers want to make a difference to their community. (или: in their community — разговорный вариант; в нашем словаре — to make a difference to somebody / something.)\n2. She is motivated by a desire to help other people.\n3. Volunteering helps students to gain experience.\n4. His selfless work deserves our respect.\n5. Empathy and compassion are important qualities for a nurse.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-05",
      title: "Пассив и инфинитив цели в описании проектов",
      summary:
        "Учимся описывать волонтёрские проекты в пассивном залоге и с инфинитивом цели: A charity concert was organised to raise money for children's hospitals.",
      blocks: [
        p(
          "Описывая проект, мы часто говорим о действиях, а не о тех, кто их совершил, поэтому нужен пассив: A charity concert was organised to raise money for children's hospitals. — Благотворительный концерт был организован, чтобы собрать деньги для детских больниц. Инфинитив цели (infinitive of purpose) отвечает на вопрос «зачем?»: to raise money, to help the homeless, to collect clothes, to support a cause, to raise awareness. Вместо to + инфинитив можно использовать in order to / so as to (формальнее); отрицательная цель — so as not to / in order not to.",
        ),
        table(
          ["Структура", "Форма", "Пример"],
          [
            { cells: ["Past Simple Passive", "was / were + V3", "The park was cleaned by local volunteers last Saturday."], audio: ["The park was cleaned by local volunteers last Saturday."] },
            { cells: ["Present Perfect Passive", "has / have been + V3", "Over 200 trees have been planted since spring."], audio: ["Over 200 trees have been planted since spring."] },
            { cells: ["Present Simple Passive", "is / are + V3", "Meals are served at the shelter every evening."], audio: ["Meals are served at the shelter every evening."] },
            { cells: ["Modal Passive", "can / must / should be + V3", "More shelters should be opened in our city."], audio: ["More shelters should be opened in our city."] },
            { cells: ["Infinitive of purpose", "to + V1", "The event was organised to raise money for charity."], audio: ["The event was organised to raise money for charity."] },
            { cells: ["Formal purpose", "in order to / so as to + V1", "The campaign was launched in order to raise awareness."], audio: ["The campaign was launched in order to raise awareness."] },
            { cells: ["Negative purpose", "so as not to / in order not to + V1", "We kept quiet so as not to wake the children."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) The concert was organise → was organised (нужна третья форма); 2) The concert was organised for to raise money → только to raise money (или in order to raise money); 3) The money was raised by to sell tickets → by + -ing: by selling tickets. Исполнителя действия вводит by: The project was set up by volunteers. После for + -ing возможно, но не в цели после глагола движения: We went to the park to clean it up (не for cleaning it up).",
        ),
        list([
          "A charity concert was organised to raise money for children's hospitals. — Благотворительный концерт был организован, чтобы собрать деньги для детских больниц.",
          "The park was cleaned by local volunteers last Saturday. — В прошлую субботу местные волонтёры убрали парк.",
          "Over 200 trees have been planted since spring. — С весны высажено более 200 деревьев.",
          "Meals are served at the shelter every evening. — В приюте каждый вечер раздают горячую еду.",
          "The campaign was launched in order to raise awareness of the problem. — Кампания была запущена, чтобы привлечь внимание к проблеме.",
        ]),
        quiz(
          [
            q(
              "«Last summer, the local park ___ up by a group of students». Выберите правильную пассивную форму.",
              ["was cleaned", "cleaned", "were cleaned", "has cleaned"],
              0,
              "Past Simple Passive: was + V3 (the local park — единственное число): was cleaned up.",
            ),
            q(
              "«A charity concert was organised ___ money for children's hospitals». Выберите правильный вариант цели.",
              ["for raise", "to raise", "to raising", "for to raise"],
              1,
              "Инфинитив цели: to + глагол — to raise money. Варианты for raise и for to raise грамматически неверны.",
            ),
            q(
              "«The old school building ___ into a community centre since 2023». Выберите правильную пассивную форму.",
              ["has turned", "was turning", "has been turned", "have been turned"],
              2,
              "Present Perfect Passive: has been + V3 (the building — единственное число): has been turned. Since 2023 указывает на связь с настоящим.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в пассиве и добавь цель",
          "write",
          "~3 мин",
          "Перепиши предложения в пассиве, а затем добавь к каждому инфинитив цели:\n1. Volunteers organised a charity fair. (to raise money for a shelter)\n2. Students cleaned the local park. (to help elderly people)\n3. The school has collected more than 200 books. (to support a children's library)\n4. The charity is building a new shelter. (to help homeless people)\n5. Local people planted fifty trees. (to make the neighbourhood greener)",
          {
            answer:
              "1. A charity fair was organised to raise money for a shelter.\n2. The local park was cleaned by students to help elderly people.\n3. More than 200 books have been collected to support a children's library.\n4. A new shelter is being built to help homeless people.\n5. Fifty trees were planted to make the neighbourhood greener.",
          },
        ),
        task(
          "speak-1",
          "Опиши волонтёрский проект в пассиве",
          "speak",
          "~2 мин",
          "Опиши вслух один волонтёрский проект (реальный или воображаемый), используя пассив и инфинитив цели. 5–6 предложений. Опирайся на образец.",
          {
            audio: [
              "Last year, a community garden was created behind our school.",
              "It was organised by students and their parents to help local families grow vegetables.",
              "The ground was prepared, and more than thirty trees and flowers were planted.",
              "A small library of gardening books has been collected to help people learn how to look after plants.",
              "The project was designed to bring neighbours together.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании проекта",
          "check",
          "~3 мин",
          "В каждом предложении есть одна ошибка. Исправь её:\n1. A charity concert was organise last Saturday.\n2. The money was raised for to help homeless people.\n3. Over 100 trees has been planted since spring.\n4. The event was organised by to collect clothes.\n5. A new shelter should opened next year.",
          {
            answer:
              "1. A charity concert was organised last Saturday.\n2. The money was raised to help homeless people.\n3. Over 100 trees have been planted since spring.\n4. The event was organised to collect clothes.\n5. A new shelter should be opened next year.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-06",
      title: "Выражаем сочувствие, поддержку и призываем к действию",
      summary:
        "Осваиваем фразы для сочувствия (I'm sorry to hear about…), поддержки (I'm here for you, Can I give you a hand?) и призыва к действию (Every small contribution can make a difference — let's get involved!).",
      blocks: [
        p(
          "Когда человеку плохо или произошло несчастье, важно подобрать правильные слова. Сочувствие (sympathy): I'm really sorry to hear about that. / That's terrible news. / I can't imagine how you must feel. / My heart goes out to everyone affected. Поддержка (support): I'm here for you. / Is there anything I can do to help? / Can I give you a hand? / You're not alone in this. Призыв к действию (call to action): Every small contribution can make a difference. / Let's get involved! / Join us! / Please donate what you can.",
        ),
        table(
          ["Функция", "Фразы", "Пример"],
          [
            { cells: ["Сочувствие", "I'm sorry to hear that. / I'm so sorry about…", "I'm sorry to hear about your grandmother's illness."], audio: ["I'm sorry to hear about your grandmother's illness."] },
            { cells: ["Сильное сочувствие", "I can't imagine how you feel. / My heart goes out to…", "My heart goes out to all the families affected by the flood."], audio: ["My heart goes out to all the families affected by the flood."] },
            { cells: ["Поддержка", "I'm here for you. / Let me know if I can help.", "If you need anything, I'm here for you."], audio: ["If you need anything, I'm here for you."] },
            { cells: ["Предложение помощи", "Can I give you a hand? / Shall I help you with…?", "Can I give you a hand with the boxes?"], audio: ["Can I give you a hand with the boxes?"] },
            { cells: ["Призыв к действию", "Let's get involved! / Every contribution counts.", "Every small contribution can make a difference — let's get involved!"], audio: ["Every small contribution can make a difference — let's get involved!"] },
            { cells: ["Просьба о пожертвовании", "Please donate if you can. / Sponsor me!", "Please donate if you can — even £5 will help."], audio: ["Please donate if you can — even £5 will help."] },
          ],
        ),
        note(
          "Сочувствие: I'm sorry to hear about something (about + существительное или -ing), а не «I'm sorry to hear from that». Фраза I am sorry for your loss уместна только в связи со смертью близкого. Призыв к действию на плакате — повелительное наклонение: Join us! Donate now! Give a helping hand! Слово support в базовом словаре, поэтому используем фразы I'm here for you, Can I give you a hand?, Why not get involved? и глагол to help out.",
        ),
        list([
          "I'm sorry to hear about your grandmother's illness. — Мне очень жаль слышать о болезни твоей бабушки.",
          "My heart goes out to all the families affected by the flood. — Я всем сердцем сочувствую всем семьям, пострадавшим от наводнения.",
          "If you need anything, I'm here for you. — Если тебе что-то понадобится, я рядом.",
          "Can I give you a hand with those boxes? — Могу я помочь тебе с этими коробками?",
          "Every small contribution can make a difference — let's get involved! — Даже небольшой вклад может всё изменить — давайте включимся!",
        ]),
        quiz(
          [
            q(
              "Коллега рассказал, что его отец попал в больницу. Какая реплика выразит искреннее сочувствие?",
              [
                "That's life, these things happen.",
                "I'm so sorry to hear about your father.",
                "I'm sure it's not serious, you worry too much.",
                "Anyway, let's talk about the project.",
              ],
              1,
              "I'm so sorry to hear about… — естественное выражение сочувствия. Остальные реплики обесценивают чувства или переводят разговор на другое.",
            ),
            q(
              "Какая фраза лучше всего подойдёт для плаката, призывающего людей жертвовать деньги?",
              [
                "Donations are accepted on weekdays between nine and five.",
                "We regret that donations cannot be returned.",
                "Every donation can make a difference — join us today!",
                "A donation is a sum of money given to a charity.",
              ],
              2,
              "Призыв к действию — короткий, энергичный, в повелительном наклонении. Остальные варианты — информация или определение.",
            ),
            q(
              "«I'm really sorry to hear ___ the accident». Выберите правильный предлог.",
              ["from", "to", "at", "about"],
              3,
              "Устойчивое сочетание: to hear about something — узнать о каком-то событии. I'm sorry to hear about…",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Ответь на ситуации",
          "write",
          "~3 мин",
          "Напиши по одной реплике на каждую ситуацию, используя фразы урока:\n1. Твой друг сломал ногу и не может поехать на соревнования.\n2. Соседка несёт тяжёлые сумки.\n3. Одноклассник собирает деньги для приюта животных и просит о помощи.\n4. Твоя подруга говорит, что в её городе наводнение.",
          {
            answer:
              "Образец:\n1. I'm so sorry to hear about your leg — I can't imagine how disappointed you must feel.\n2. Can I give you a hand with those bags?\n3. Of course I'll help! Every small contribution can make a difference — let's get involved.\n4. My heart goes out to everyone affected. Is there anything I can do to help?",
          },
        ),
        task(
          "speak-1",
          "Скажи с правильной интонацией",
          "speak",
          "~2 мин",
          "Произнеси вслух фразы сочувствия и призыва к действию с нужной интонацией: мягкой и спокойной — для сочувствия, энергичной — для призыва. Повтори за образцом.",
          {
            audio: [
              "I'm so sorry to hear about that.",
              "I can't imagine how you must feel.",
              "If you need anything, I'm here for you.",
              "Every small contribution can make a difference — let's get involved!",
              "Join us and give a helping hand!",
            ],
          },
        ),
        task(
          "listen-1",
          "Сочувствие, поддержка или призыв?",
          "listen",
          "~2 мин",
          "Послушай четыре реплики и определи, что они выражают: сочувствие, предложение помощи или призыв к действию.",
          {
            audio: [
              "My heart goes out to everyone affected by the fire.",
              "Can I give you a hand with those boxes?",
              "Please donate if you can — even five pounds will help.",
              "I'm really sorry to hear about your grandmother.",
            ],
            answer: "1. Сочувствие (My heart goes out to…).\n2. Предложение помощи (Can I give you a hand…?).\n3. Призыв к действию (Please donate…).\n4. Сочувствие (I'm sorry to hear about…).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-07",
      title: "Описываю волонтёрский проект и его результаты",
      summary:
        "Учимся рассказывать о проекте: когда, где, кто участвовал, что сделали, сколько собрали или посадили, каков результат и что это изменило.",
      blocks: [
        p(
          "Описывая проект, отвечай на вопросы: When? Where? Who? What did you do? How many? What was the result? Как это повлияло на людей? Полезные фразы: Last summer, a group of students…; We worked together with…; We spent two weeks…; In total, we collected / planted / cleaned…; As a result, …; The project was a great success; It taught me…; It raised awareness of…",
        ),
        table(
          ["Вопрос", "Фразы", "Пример"],
          [
            { cells: ["Когда и где", "Last summer, / In spring, / at the local park", "Last summer, a group of students cleaned up the local park."], audio: ["Last summer, a group of students cleaned up the local park."] },
            { cells: ["Кто участвовал", "a group of…, together with local volunteers", "We worked together with volunteers from a local charity."], audio: ["We worked together with volunteers from a local charity."] },
            { cells: ["Что делали", "to clean up, to plant, to collect, to give out, to visit", "We planted fifty trees and painted the benches."], audio: ["We planted fifty trees and painted the benches."] },
            { cells: ["Сколько", "In total, / Over three weekends", "In total, we collected 120 bags of rubbish."], audio: ["In total, we collected 120 bags of rubbish."] },
            { cells: ["Результат", "As a result, / Thanks to…", "As a result, the park has become a pleasant place for families."], audio: ["As a result, the park has become a pleasant place for families."] },
            { cells: ["Оценка", "It was a great success / It taught me…", "It taught me how important it is to help people in need."], audio: ["It taught me how important it is to help people in need."] },
          ],
        ),
        note(
          "В рассказе о прошлом используй Past Simple для событий (We cleaned, we planted) и Present Perfect для результата, который виден сейчас (The park has become…, We have collected over 100 bags). Не путай: to plant trees — сажать деревья, to clean up — убирать территорию, to pick up litter — собирать мусор. In total ставится в начале предложения и выделяется запятой: In total, we collected…",
        ),
        list([
          "Last summer, a group of students cleaned up the local park and planted fifty trees. — Прошлым летом группа студентов убрала местный парк и посадила пятьдесят деревьев.",
          "We worked together with volunteers from a local charity. — Мы работали вместе с волонтёрами из местной благотворительной организации.",
          "In total, we collected 120 bags of rubbish and painted twenty benches. — Всего мы собрали 120 мешков мусора и покрасили двадцать скамеек.",
          "As a result, the park has become a pleasant place for families. — В результате парк стал приятным местом для семей.",
          "It taught me how important it is to help people in need. — Это научило меня, как важно помогать людям в беде.",
        ]),
        quiz(
          [
            q(
              "Ты хочешь подвести итог проекту: «___ we collected 120 bags of rubbish and planted 30 trees». Выбери лучшую фразу.",
              ["At first", "For example", "In total", "On the contrary"],
              2,
              "In total — «всего, в общей сложности» — подводит количественный итог. At first — «сначала», for example — пример, on the contrary — «наоборот».",
            ),
            q(
              "«Last Saturday, the students ___ the beach and ___ 40 bags of plastic». Выберите правильные формы.",
              ["clean up / collect", "was cleaned / was collected", "have cleaned / have collected", "cleaned up / collected"],
              3,
              "Речь о завершённом событии в прошлом (Last Saturday), подлежащее students — активный залог: cleaned up / collected.",
            ),
            q(
              "Какое предложение правильно показывает результат проекта, который виден сейчас?",
              [
                "Thanks to the project, the park has become a popular place for families.",
                "Thanks to the project, the park became popular last century.",
                "Thanks to the project, the park will become popular yesterday.",
                "Thanks to the project, the park is becoming popular last summer.",
              ],
              0,
              "Результат, важный сейчас, передаётся Present Perfect: has become. Остальные варианты ломают времена и указатели времени.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши волонтёрский проект (5–6 предложений)",
          "write",
          "~3 мин",
          "Опиши реальный или воображаемый волонтёрский проект по плану: когда и где → кто участвовал → что сделали → сколько → результат → чему научил. Используй Present Perfect хотя бы один раз.",
          {
            answer:
              "Образец: Last spring, a group of students cleaned up the local park together with volunteers from a charity. We worked every Saturday for a month. We collected over 80 bags of rubbish, planted thirty trees and painted the benches. As a result, the park has become a pleasant place for families and elderly people. It taught me how important it is to take care of our neighbourhood.",
          },
        ),
        task(
          "speak-1",
          "Перескажи проект без подсказок",
          "speak",
          "~2 мин",
          "Перескажи свой рассказ из задания write-1 вслух, не подглядывая. Следи за временами: Past Simple для действий, Present Perfect для результата. Опирайся на образец.",
          {
            audio: [
              "Last spring, a group of students cleaned up the local park together with volunteers from a charity.",
              "We collected over 80 bags of rubbish and planted thirty trees.",
              "As a result, the park has become a pleasant place for families.",
              "It taught me how important it is to take care of our neighbourhood.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о проекте",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Last summer we have cleaned the local park.\n2. In total, we planted 40 tree and painted ten benches.\n3. Thanks to the project, the park became a nice place since then.\n4. The project taught me how important is it to help others.\n5. We collected rubbish and plant trees every weekend last May.",
          {
            answer:
              "1. Last summer we cleaned the local park.\n2. In total, we planted 40 trees and painted ten benches.\n3. Thanks to the project, the park has become a nice place.\n4. The project taught me how important it is to help others.\n5. We collected rubbish and planted trees every weekend last May.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-08",
      title: "Пишу призыв поддержать благотворительную акцию (7–8 предложений)",
      summary:
        "Создаём короткий призыв поддержать благотворительную акцию: кому нужна помощь, что пройдёт, как можно помочь, куда пойдут деньги и почему это важно.",
      blocks: [
        p(
          "Призыв поддержать благотворительную акцию (an appeal) — 7–8 предложений. План: 1) кто мы и что делаем; 2) какая проблема и кому нужна помощь; 3) что именно пройдёт (дата, место); 4) как можно помочь (деньги, вещи, время); 5) куда пойдут средства и какой будет результат; 6) призыв к действию; 7) благодарность или контакты.",
        ),
        list(
          [
            "1) Our school is organising a charity fair to help a local animal shelter.",
            "2) The shelter currently cares for more than forty cats and dogs.",
            "3) The fair will take place on Saturday, 14 May, in the school hall.",
            "4) You can help by bringing books, toys or homemade cakes, or by donating money.",
            "5) All the money will go towards food and medical care for the animals.",
            "6) Every small contribution can make a difference — please join us!",
            "7) Bring your friends and family and support our cause.",
            "8) Thank you for your generosity of spirit and kindness!",
          ],
          true,
        ),
        table(
          ["Часть призыва", "Фразы", "Пример"],
          [
            { cells: ["Зачем", "to help / to support a cause", "Our school is organising a charity fair to help a local animal shelter."], audio: ["Our school is organising a charity fair to help a local animal shelter."] },
            { cells: ["Проблема", "currently, more than…", "The shelter currently cares for more than forty animals."], audio: ["The shelter currently cares for more than forty animals."] },
            { cells: ["Событие", "will take place on…, in…", "The fair will take place on Saturday, 14 May, in the school hall."], audio: ["The fair will take place on Saturday, 14 May, in the school hall."] },
            { cells: ["Как помочь", "You can help by… / Please donate…", "You can help by bringing books or by donating money."], audio: ["You can help by bringing books or by donating money."] },
            { cells: ["Результат", "will go towards…", "All the money will go towards food and medical care."], audio: ["All the money will go towards food and medical care."] },
            { cells: ["Призыв", "Every contribution counts! / Join us!", "Every small contribution can make a difference — join us!"], audio: ["Every small contribution can make a difference — join us!"] },
            { cells: ["Благодарность", "Thank you for your…", "Thank you for your generosity of spirit and kindness!"] },
          ],
        ),
        note(
          "Советы: 1) конкретика лучше общих слов: не «some animals», а «more than forty cats and dogs»; 2) для планов — Present Continuous (is organising, are holding) и will; 3) после You can help by — глагол с -ing (by bringing, by donating); 4) в призыве — повелительное наклонение (Join us! Support our cause!); 5) не повторяй «please help us» несколько раз — это звучит навязчиво. Деньги «идут на» что-то: to go towards + существительное.",
        ),
        quiz(
          [
            q(
              "Какое предложение лучше всего объяснит, зачем проводится благотворительная ярмарка?",
              [
                "Our school is organising a charity fair because it is fun.",
                "Our school is organising a charity fair in the school hall.",
                "Our school is organising a charity fair on Saturday.",
                "Our school is organising a charity fair to help a local animal shelter.",
              ],
              3,
              "Инфинитив цели to help… сразу объясняет, зачем нужна ярмарка. Остальные варианты называют место, время или развлечение, а не цель.",
            ),
            q(
              "Как вежливо и грамотно попросить людей помочь в призыве?",
              [
                "You can help by bringing books, toys or homemade cakes.",
                "You can help for bring books, toys or homemade cakes.",
                "You can help by bring books, toys or homemade cakes.",
                "You can to help by bringing books, toys or homemade cakes.",
              ],
              0,
              "После предлога by нужен -ing: by bringing. После can частица to не ставится (can help).",
            ),
            q(
              "После фразы «All the money will go towards…» какое продолжение самое естественное?",
              [
                "…the animals will be going.",
                "…food and medical care for the animals.",
                "…we go to the shelter yesterday.",
                "…a charity fair was held.",
              ],
              1,
              "to go towards + существительное — «пойти на что-то»: food and medical care. Остальные варианты грамматически не подходят.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши призыв поддержать благотворительную акцию (7–8 предложений)",
          "write",
          "~5 мин",
          "Напиши призыв поддержать школьную благотворительную акцию в помощь приюту для животных или детскому дому. Следуй плану урока: зачем → проблема → событие (дата, место) → как помочь → куда пойдут деньги → призыв → благодарность. 7–8 предложений.",
          {
            answer:
              "Образец: Our school is organising a charity fair to help a local animal shelter. The shelter currently cares for more than forty cats and dogs. The fair will take place on Saturday, 14 May, in the school hall. You can help by bringing books, toys or homemade cakes, or by donating money. All the money will go towards food and medical care for the animals. Every small contribution can make a difference — please join us! Bring your friends and family and support our cause. Thank you for your generosity of spirit and kindness!",
          },
        ),
        task(
          "speak-1",
          "Прочитай призыв как объявление",
          "speak",
          "~2 мин",
          "Прочитай свой призыв вслух, как объявление по школьному радио: чётко, с паузами и энергичной интонацией в конце. Послушай образец и повтори его.",
          {
            audio: [
              "Our school is organising a charity fair to help a local animal shelter.",
              "The fair will take place on Saturday, 14 May, in the school hall.",
              "You can help by bringing books, toys or homemade cakes, or by donating money.",
              "Every small contribution can make a difference — please join us!",
              "Thank you for your generosity of spirit and kindness!",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в призыве",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Our school organise a charity fair to help a local shelter.\n2. You can help by donate money or by bring clothes.\n3. All the money will go towards to food for the animals.\n4. The fair will take place in Saturday, 14 May.\n5. Every small contribution can make a different.",
          {
            answer:
              "1. Our school is organising a charity fair to help a local shelter.\n2. You can help by donating money or by bringing clothes.\n3. All the money will go towards food for the animals.\n4. The fair will take place on Saturday, 14 May.\n5. Every small contribution can make a difference.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-volunteering-charity-09",
      title: "Рассказываю о своём опыте помощи другим (5–6 предложений)",
      summary:
        "Учимся рассказывать о личном опыте волонтёрства: когда и где, что делал, с какими трудностями столкнулся, что почувствовал и чему это научило.",
      blocks: [
        p(
          "Личный рассказ об опыте помощи (a personal account) — 5–6 предложений. План: когда и где → что делал → с какой трудностью столкнулся → что почувствовал → чему научился → совет другим. Используй Past Simple (I volunteered, I worked, we collected) и Present Perfect (It has taught me…, I have never felt so proud). Полезные фразы: It taught me how important it is to…; I will never forget…; I felt proud / grateful; I realised that…; I would recommend… to anyone.",
        ),
        table(
          ["Часть рассказа", "Фразы", "Пример"],
          [
            { cells: ["Когда и где", "Last year, / Two summers ago, / at a local…", "Last year I volunteered at a local food bank."], audio: ["Last year I volunteered at a local food bank."] },
            { cells: ["Что делал", "to pack boxes, to serve meals, to help out", "We packed food boxes and gave them to families in need."], audio: ["We packed food boxes and gave them to families in need."] },
            { cells: ["Трудность", "at first, challenging, to be nervous", "At first, I was nervous about talking to strangers."], audio: ["At first, I was nervous about talking to strangers."] },
            { cells: ["Чувство", "It felt…, I was proud of…", "It felt wonderful to see people's smiles."], audio: ["It felt wonderful to see people's smiles."] },
            { cells: ["Чему научился", "It taught me…, I realised that…", "It taught me how important it is to help people in need."], audio: ["It taught me how important it is to help people in need."] },
            { cells: ["Совет", "I would recommend…, Why not…?", "Why not get involved in a local project?"], audio: ["Why not get involved in a local project?"] },
          ],
        ),
        note(
          "Различай: to volunteer at (a place) / for (an organisation) / to do (something). Слово experience в значении «опыт» неисчисляемое (gain experience, some experience), а an experience — отдельный случай, событие. После It taught me — прямой порядок слов в косвенном вопросе: how important it is to help (не how important is it). Конструкция to be interested in + -ing: I am interested in helping others.",
        ),
        list([
          "Last year I volunteered at a local food bank. — В прошлом году я работал волонтёром в местном банке еды.",
          "At first, I was nervous about talking to strangers. — Сначала я нервничал из-за разговоров с незнакомыми людьми.",
          "It felt wonderful to see people's smiles. — Было замечательно видеть улыбки людей.",
          "It has taught me how important it is to help people in need. — Это научило меня, как важно помогать людям в беде.",
          "Why not get involved in a local project? You can make a difference too. — Почему бы не включиться в местный проект? Ты тоже можешь всё изменить.",
        ]),
        quiz(
          [
            q(
              "В рассказе о волонтёрском опыте: «It taught me how important ___ to help people in need». Выберите правильный порядок слов.",
              ["it is", "is it", "is", "was it"],
              0,
              "В косвенном вопросе порядок слов прямой: how important it is to help. Вариант is it — порядок вопросительного предложения, он здесь неверен.",
            ),
            q(
              "Какая фраза лучше всего выразит чувство гордости после волонтёрского проекта?",
              [
                "I felt bored and tired of everything.",
                "I felt proud of what we had achieved together.",
                "I was very angry with the volunteers.",
                "I didn't care about the result at all.",
              ],
              1,
              "to feel proud of something — гордиться чем-то. Остальные варианты выражают безразличие или раздражение.",
            ),
            q(
              "Ты советуешь другу попробовать волонтёрство. Выбери естественную фразу.",
              [
                "Why you don't involved in a local project?",
                "Why not to get involved in a local project?",
                "Why not get involved in a local project?",
                "Why didn't you getting involved in a local project?",
              ],
              2,
              "Конструкция Why not + глагол без to: Why not get involved…? Остальные варианты грамматически неверны.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о своём опыте помощи (5–6 предложений)",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений о своём опыте помощи другим (реальном или воображаемом): когда и где → что делал → трудность → чувство → чему научился → совет. Используй Past Simple, Present Perfect и фразы из таблицы.",
          {
            answer:
              "Образец: Last year I volunteered at a local food bank. Every Saturday, we packed boxes of food and gave them to families in need. At first, I was nervous about talking to strangers, but the other volunteers helped me out. It felt wonderful to see people's smiles, and I will never forget one elderly man who thanked us for a simple bag of groceries. It has taught me how important it is to help others. Why not get involved in a local project too?",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своём опыте вслух",
          "speak",
          "~2 мин",
          "Перескажи свой рассказ из задания write-1 вслух, не подглядывая. Старайся говорить выразительно и делать паузы после вводных фраз. Опирайся на образец.",
          {
            audio: [
              "Last year I volunteered at a local food bank.",
              "At first, I was nervous about talking to strangers, but the other volunteers helped me out.",
              "It felt wonderful to see people's smiles.",
              "It has taught me how important it is to help others.",
              "Why not get involved in a local project too?",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи свой рассказ по памяти, не подглядывая. Через 3 дня запиши новый вариант о другом виде помощи (например, о помощи в приюте для животных или пожилым соседям), сохранив план и используя не меньше двух фраз из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
