// Урок B2.2 · Тема «Экономика и бизнес» (business-economy).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const BUSINESS_ECONOMY_LESSON: CourseLesson = {
  slug: "business-economy",
  title: "Экономика и бизнес",
  subtitle:
    "Говорим об экономике, стартапах, финансах компаний, налогах, торговле, маркетинге и бизнес-идеях — от базовых терминов до питча перед инвесторами.",
  sections: [
    {
      itemId: "b2b-business-economy-01",
      title: "Рынок, спрос и предложение: базовые экономические понятия",
      summary:
        "Осваиваем ключевые экономические термины: экономика и экономическая наука, спрос и предложение, инфляция, рецессия, безработица и экономический рост.",
      blocks: [
        p(
          "Чтобы говорить об экономике, сначала нужно навести порядок в словах. Economy — это сама экономика страны или региона (a strong economy, the global economy), а economics — наука о ней (to study economics, a degree in economics). Прилагательные economic и economical часто путают: economic growth — рост экономики, an economical car — экономная машина. Слова market и demand уже есть в базовом словаре, поэтому в речи опираемся на устойчивые сочетания: supply and demand, market forces, in high demand, on the market.",
        ),
        table(
          ["Термин", "Что означает", "Пример"],
          [
            { cells: ["economy", "хозяйство страны или региона", "Tourism is important for the local economy."], audio: ["Tourism is important for the local economy."] },
            { cells: ["economics", "наука о хозяйстве", "She has a degree in economics."], audio: ["She has a degree in economics."] },
            { cells: ["economic", "относящийся к экономике", "The country is going through a difficult economic period."], audio: ["The country is going through a difficult economic period."] },
            { cells: ["economical", "экономный, бережливый", "This printer is more economical in terms of ink."], audio: ["This printer is more economical in terms of ink."] },
            { cells: ["supply and demand", "спрос и предложение", "Prices are determined by supply and demand."], audio: ["Prices are determined by supply and demand."] },
            { cells: ["inflation", "рост цен", "Inflation makes everyday goods more expensive."], audio: ["Inflation makes everyday goods more expensive."] },
            { cells: ["recession", "спад в экономике", "During the recession, many people lost their jobs."], audio: ["During the recession, many people lost their jobs."] },
            { cells: ["unemployment", "безработица", "Unemployment among young people is falling."], audio: ["Unemployment among young people is falling."] },
            { cells: ["economic growth", "рост экономики", "Economic growth of three per cent was reported last year."], audio: ["Economic growth of three per cent was reported last year."] },
          ],
        ),
        note(
          "Запомни формы: inflation и unemployment неисчисляемые (high inflation, rising unemployment — без артикля a), а recession исчисляемое (a deep recession, to go into recession — в устойчивом сочетании без артикля). Не говори «The economy is bad» в академическом тексте — лучше: The country is facing an economic downturn. И ещё: economics требует глагола в единственном числе: Economics is my favourite subject.",
        ),
        list([
          "The government is trying to keep inflation under control. — Правительство старается держать инфляцию под контролем.",
          "When demand rises and supply stays the same, prices usually go up. — Когда спрос растёт, а предложение не меняется, цены обычно растут.",
          "The country went into recession after the financial crisis. — После финансового кризиса страна вошла в рецессию.",
          "High unemployment is one of the consequences of a slow economy. — Высокая безработица — одно из последствий медленного роста экономики.",
          "Мнемоника: economical is about saving money; economic is about the economy.",
        ]),
        quiz(
          [
            q(
              "В новостях сообщают: «The number of people without a job rose to 2.4 million last month». Какое экономическое понятие описывает эта ситуация?",
              ["unemployment", "inflation", "economic growth", "supply and demand"],
              0,
              "Речь о людях, оставшихся без работы, — это безработица (unemployment). Инфляция — рост цен, economic growth — рост экономики.",
            ),
            q(
              "«A car that uses less petrol is more ___ than a big SUV». Выберите слово, которое значит «экономнее».",
              ["economic", "economical", "economics", "economy"],
              1,
              "economical — экономный, расходующий меньше ресурсов. economic — «связанный с экономикой»: economic policy.",
            ),
            q(
              "В каком предложении словосочетание supply and demand употреблено правильно и естественно?",
              [
                "The central bank can supply and demand interest rates.",
                "The company supply and demand a new product every year.",
                "In a free market, prices depend on supply and demand.",
                "Supply and demand is paid by every taxpayer.",
              ],
              2,
              "supply and demand — устойчивое сочетание «спрос и предложение»: prices depend on supply and demand. Остальные варианты ломают сочетаемость.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни определения экономическими терминами",
          "write",
          "~3 мин",
          "Вставь подходящее слово (economy, economics, economic, economical, inflation, recession, unemployment, supply and demand):\n1. My sister is studying ___ because she wants to work in a bank.\n2. During the ___, many small shops had to close.\n3. ___ rose to 8 per cent, so a loaf of bread became much more expensive.\n4. A bicycle is much more ___ than a car for short trips.\n5. The new government promised ___ growth and more jobs.\n6. Prices are set by ___ and demand.",
          { answer: "1. economics\n2. recession\n3. Inflation\n4. economical\n5. economic\n6. supply" },
        ),
        task(
          "speak-1",
          "Как изменилась экономика твоей страны",
          "speak",
          "~2 мин",
          "Расскажи вслух 5–6 предложений об экономике своей страны или города за последние годы. Используй не меньше четырёх терминов из урока: economy, inflation, recession, economic growth, unemployment, supply and demand. Опирайся на образцы.",
          {
            audio: [
              "Over the past five years, the economy of my city has changed a lot.",
              "Inflation has made food and transport more expensive.",
              "Unemployment among young people has fallen, but many jobs are badly paid.",
              "The government hopes that economic growth will continue next year.",
              "When supply and demand change, prices in the shops change too.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в экономических терминах",
          "check",
          "~2 мин",
          "В каждом предложении есть одна ошибка. Исправь её:\n1. Economics are my favourite subject at university.\n2. The government is trying to reduce an inflation.\n3. This new washing machine is very economic with water.\n4. The company went into a recession after the crisis.",
          {
            answer:
              "1. Economics is my favourite subject at university.\n2. The government is trying to reduce inflation.\n3. This new washing machine is very economical with water.\n4. The company went into recession after the crisis.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-02",
      title: "Стартапы и малый бизнес",
      summary:
        "Учимся рассказывать о молодой компании: как основать стартап, запустить продукт, привлечь инвесторов, расшириться или обанкротиться.",
      blocks: [
        p(
          "Стартап начинается с идеи и команды. В рассказе о молодой компании понадобятся глаголы: to set up (a company) — основать, to launch — запустить (продукт, стартап), to run (a company) — управлять, to attract investors — привлечь инвесторов, to raise money — собрать деньги, to expand — расширяться, to go bankrupt — обанкротиться. Обрати внимание: a founder — основатель, a small business owner — владелец малого бизнеса, a startup founder — основатель стартапа.",
        ),
        table(
          ["Стадия", "Что происходит", "Полезные фразы"],
          [
            { cells: ["Идея", "ищут проблему и решение", "a business idea, a business plan, market research"], audio: ["a business idea, a business plan, market research"] },
            { cells: ["Запуск", "создают компанию и продукт", "to set up a company, to launch a startup, to launch a product"], audio: ["to set up a company, to launch a startup, to launch a product"] },
            { cells: ["Рост", "привлекают деньги и нанимают людей", "to attract investors, to raise money, to hire staff, to expand"], audio: ["to attract investors, to raise money, to hire staff, to expand"] },
            { cells: ["Успех", "выходят на прибыль", "to make a profit, to break even, to grow rapidly"], audio: ["to make a profit, to break even, to grow rapidly"] },
            { cells: ["Провал", "не хватает денег", "to run at a loss, to go bankrupt, to close down"], audio: ["to run at a loss, to go bankrupt, to close down"] },
          ],
        ),
        note(
          "Различай: to launch a product — запустить продукт, to launch a startup — запустить стартап, to set up a business — открыть своё дело, to run a company — управлять компанией (не «бегать»). Startup пишется и слитно (startup), и через дефис (start-up), но не «start up» как существительное. Слово entrepreneur в базовом словаре, поэтому в речи используем founder, small business owner или the owner of a small company.",
        ),
        list([
          "Two graduates set up a startup in a garage and launched their first app a year later. — Два выпускника основали стартап в гараже и через год запустили первое приложение.",
          "The startup hopes to attract foreign investors and raise two million dollars. — Стартап надеется привлечь иностранных инвесторов и собрать два миллиона долларов.",
          "My aunt runs a small bakery and employs three people. — Моя тётя управляет небольшой пекарней и держит трёх сотрудников.",
          "After two years, the company broke even and started to make a profit. — Через два года компания вышла на безубыточность и начала получать прибыль.",
          "If the startup cannot pay its debts, it will go bankrupt. — Если стартап не сможет платить по долгам, он обанкротится.",
        ]),
        quiz(
          [
            q(
              "Твоя подруга открыла небольшую пекарню и сама ею управляет. Как естественно сказать об этом по-английски?",
              ["She walks a small bakery.", "She runs a small bakery.", "She launches a small bakery every morning.", "She attracts a small bakery."],
              1,
              "to run a company / a business — управлять, вести дело. Остальные глаголы не сочетаются с бизнесом в этом значении.",
            ),
            q(
              "Компании нужны деньги для расширения, и она ищет инвесторов. Выбери фразу для бизнес-плана.",
              [
                "The startup hopes to attract money and raise investors to expand.",
                "The startup hopes to borrow investors and spend money to expand.",
                "The startup hopes to attract investors and raise money to expand.",
                "The startup hopes to pay investors back and go bankrupt to expand.",
              ],
              2,
              "Устойчивые сочетания: to attract investors (привлечь инвесторов) и to raise money (собрать деньги). Перепутанные местами дополнения ломают смысл.",
            ),
            q(
              "Что произойдёт с компанией, если она «goes bankrupt»?",
              [
                "Она начнёт платить больше налогов.",
                "Она привлечёт новых инвесторов и расширится.",
                "Она запустит новый продукт на рынок.",
                "Она не сможет платить по долгам и прекратит работу.",
              ],
              3,
              "go bankrupt — обанкротиться: денег нет, долги платить нечем, компания закрывается.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "История стартапа по подсказкам",
          "write",
          "~3 мин",
          "Составь 5–6 предложений о воображаемом стартапе, используя подсказки:\n1. idea: an app that helps students find cheap lunches\n2. set up / last year / three friends\n3. attract investors / raise money\n4. launch / the first version / in March\n5. now / make a profit / or / run at a loss?",
          {
            answer:
              "Образец: Last year, three friends set up a startup. Their idea was an app that helps students find cheap lunches. They attracted investors and raised money to develop the product. In March, they launched the first version of the app. Now the startup is growing rapidly and hopes to make a profit next year.",
          },
        ),
        task(
          "speak-1",
          "Питч стартапа в трёх предложениях",
          "speak",
          "~2 мин",
          "Придумай стартап и представь его вслух в 5–6 предложениях: что это, кто основатели, чем продукт полезен, как компания собирается зарабатывать. Используй to set up, to launch, to attract investors, to make a profit. Повтори образец.",
          {
            audio: [
              "We have set up a startup called StudyBuddy.",
              "Our app helps students find study partners in their area.",
              "We launched the first version last month and already have 500 users.",
              "We hope to attract investors and raise money to expand to other cities.",
              "In two years, we plan to make a profit through advertising.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о бизнесе",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My uncle runs a small shop. He has two employees and walks it alone.\n2. They launched a startup and attracted a lot of money from investors.\n3. If the company doesn't pay its debts, it will go to bankrupt.\n4. She set up a company after she has graduated from university.",
          {
            answer:
              "1. My uncle runs a small shop. He has two employees and runs it alone.\n2. They launched a startup and raised a lot of money from investors.\n3. If the company doesn't pay its debts, it will go bankrupt.\n4. She set up a company after she graduated from university.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-03",
      title: "Финансовые показатели компании: прибыль, убыток, выручка",
      summary:
        "Учимся описывать финансы компании: выручка, оборот, прибыль и убыток, расходы, безубыточность и денежный поток.",
      blocks: [
        p(
          "Чтобы рассказать о финансах компании, нужно различать revenue (выручка — все деньги от продаж), profit (прибыль — что осталось после вычета расходов) и turnover (оборот — общая сумма продаж за период). Если расходы больше доходов, компания несёт убыток (a loss) и может «работать в убыток» (to run at a loss). Момент, когда доходы равны расходам, называется to break even, а разница между выручкой и расходами — прибыль или убыток.",
        ),
        table(
          ["Показатель", "Значение", "Пример"],
          [
            { cells: ["revenue", "выручка, доход от продаж", "The company's revenue grew by 15 per cent last year."], audio: ["The company's revenue grew by 15 per cent last year."] },
            { cells: ["turnover", "оборот, сумма продаж за период", "Our annual turnover is about five million euros."], audio: ["Our annual turnover is about five million euros."] },
            { cells: ["profit", "прибыль", "They made a profit of two million dollars."], audio: ["They made a profit of two million dollars."] },
            { cells: ["loss", "убыток", "The new product ran at a loss during its first year."], audio: ["The new product ran at a loss during its first year."] },
            { cells: ["expenditure / expenses", "расходы, траты", "We need to reduce our expenditure on advertising."], audio: ["We need to reduce our expenditure on advertising."] },
            { cells: ["to break even", "выйти на безубыточность", "After six months, the café finally broke even."], audio: ["After six months, the café finally broke even."] },
            { cells: ["profit margin", "маржа, норма прибыли", "Luxury brands usually have a higher profit margin."], audio: ["Luxury brands usually have a higher profit margin."] },
          ],
        ),
        note(
          "Не говори «The company got a profit of…» — правильно: The company made a profit of two million dollars / earned a profit. «Прибыль выросла» — profits rose / increased; «убыток» — to make a loss, to run at a loss, to suffer a loss. Сообщая цифры, используй предлог of: revenue of €5 million, a 10 per cent rise in revenue. Quarterly — квартальный: the next quarter brought a loss.",
        ),
        list([
          "The company made a profit of two million dollars last year. — В прошлом году компания получила прибыль в два миллиона долларов.",
          "Unfortunately, the next quarter brought a loss of half a million. — К сожалению, следующий квартал принёс убыток в полмиллиона.",
          "Revenue rose by 8 per cent, but expenditure rose even faster. — Выручка выросла на 8 процентов, но расходы выросли ещё быстрее.",
          "After two years, the restaurant started to break even. — Через два года ресторан начал сводить концы с концами.",
          "Cash flow is a problem: the company has orders but not enough money to pay its suppliers. — Проблема с денежным потоком: у компании есть заказы, но не хватает денег расплатиться с поставщиками.",
        ]),
        quiz(
          [
            q(
              "Компания продала товаров на 5 млн евро, а потратила 6 млн. Что можно сказать о её результате?",
              ["The company made a profit of 5 million.", "The company broke even.", "The company ran at a loss of 1 million.", "The company's revenue fell to zero."],
              2,
              "Доходы 5 млн, расходы 6 млн — разница 1 млн в минусе: to run at a loss of 1 million. Break even — доходы равны расходам.",
            ),
            q(
              "В отчёте написано: «Sales brought in €10 million, but after paying all costs the company kept €1.5 million». О чём именно идёт речь во второй части?",
              ["about revenue", "about expenditure", "about tax", "about profit"],
              3,
              "€10 million — это выручка (revenue), а €1.5 million, которые остались после расходов, — прибыль (profit).",
            ),
            q(
              "Какое предложение лексически и грамматически верно для годового отчёта?",
              [
                "The company made a profit of two million euros last year.",
                "The company did a profit of two million euros last year.",
                "The company got a profit of two million euros last year.",
                "The company took a profit of two million euros last year.",
              ],
              0,
              "Устойчивое сочетание: to make a profit of… Другие глаголы (do, get, take) в этом значении не употребляются.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши результаты компании по цифрам",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о компании «Orion»: revenue €8 million, expenditure €6.5 million, profit €1.5 million, last year profit was €1 million. Используй revenue, expenditure, profit, make a profit of, rise / grow by… per cent.",
          {
            answer:
              "Образец: Last year, Orion's revenue was €8 million. Its expenditure was €6.5 million, so the company made a profit of €1.5 million. That is 50 per cent more than the year before, when its profit was €1 million. If expenditure stays under control, Orion will probably stay profitable next year.",
          },
        ),
        task(
          "listen-1",
          "Прибыль или убыток?",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи, о чём в каждом идёт речь: прибыль, убыток или безубыточность.",
          {
            audio: [
              "After a difficult first year, the café finally broke even.",
              "The company lost two million euros and had to close two factories.",
              "Revenue grew by 12 per cent, and the company made a profit of 3 million.",
            ],
            answer:
              "1. Безубыточность (broke even) — доходы равны расходам.\n2. Убыток (lost two million euros, had to close factories).\n3. Прибыль (made a profit of 3 million).",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в финансовом отчёте",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The company did a profit of 2 million dollars last year.\n2. Our revenue grew at 15 per cent in 2024.\n3. The new shop ran at a loss, but it breaked even after six months.\n4. Expenditures on marketing rose to 400,000 euros.",
          {
            answer:
              "1. The company made a profit of 2 million dollars last year.\n2. Our revenue grew by 15 per cent in 2024.\n3. The new shop ran at a loss, but it broke even after six months.\n4. Expenditure on marketing rose to 400,000 euros.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-04",
      title: "Налоги, торговля и глобализация",
      summary:
        "Говорим о налогах и налогоплательщиках, экспорте и импорте, свободной торговле, пошлинах и глобализации.",
      blocks: [
        p(
          "Налоги платят и люди, и компании: income tax — подоходный налог, corporation tax — налог на прибыль компаний. Слово taxation означает систему налогообложения (high taxation, a taxation system), а taxpayer — человека, который платит налоги. Торговля между странами (international trade) строится на экспорте (exports) и импорте (imports): страны заключают соглашения о свободной торговле (free trade agreements), вводят пошлины (tariffs), а глобализация (globalisation) связывает рынки разных стран.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["tax", "налог", "Every worker pays income tax on their salary."], audio: ["Every worker pays income tax on their salary."] },
            { cells: ["taxation", "налогообложение", "High taxation can slow down economic growth."], audio: ["High taxation can slow down economic growth."] },
            { cells: ["taxpayer", "налогоплательщик", "Taxpayers have the right to know how their money is spent."], audio: ["Taxpayers have the right to know how their money is spent."] },
            { cells: ["export", "экспорт; экспортировать", "Oil is the country's main export."], audio: ["Oil is the country's main export."] },
            { cells: ["import", "импорт; импортировать", "The country depends on food imports."], audio: ["The country depends on food imports."] },
            { cells: ["free trade", "свободная торговля", "The two countries signed a free trade agreement."], audio: ["The two countries signed a free trade agreement."] },
            { cells: ["tariff", "таможенная пошлина", "The government introduced a tariff on imported steel."], audio: ["The government introduced a tariff on imported steel."] },
            { cells: ["globalisation", "глобализация", "Globalisation has connected markets around the world."], audio: ["Globalisation has connected markets around the world."] },
          ],
        ),
        note(
          "Ударение: export и import как существительные произносятся с ударением на первый слог /ˈekspɔːt/, /ˈɪmpɔːt/, а как глаголы — на второй: to export goods /ɪkˈspɔːt/, to import oil /ɪmˈpɔːt/. «Платить налоги» — to pay tax / taxes, «налог на что-то» — a tax on something. Globalisation — британское написание (AmE globalization); глагол to globalise.",
        ),
        list([
          "Every company in the country has to pay corporation tax on its profits. — Каждая компания в стране должна платить налог на прибыль.",
          "The government promised not to raise taxes on small businesses. — Правительство пообещало не повышать налоги для малого бизнеса.",
          "China exports electronics to almost every country in the world. — Китай экспортирует электронику почти во все страны мира.",
          "Free trade makes imported goods cheaper for ordinary shoppers. — Свободная торговля делает импортные товары дешевле для обычных покупателей.",
          "Globalisation has helped multinationals grow, but it has also hurt some local producers. — Глобализация помогла транснациональным корпорациям вырасти, но ударила по некоторым местным производителям.",
        ]),
        quiz(
          [
            q(
              "Компания продаёт свою обувь в двенадцать стран. Как сказать об этом формально?",
              [
                "The company imports shoes to twelve countries.",
                "The company taxes shoes to twelve countries.",
                "The company tariffs shoes to twelve countries.",
                "The company exports shoes to twelve countries.",
              ],
              3,
              "Продавать товары за границу — to export something to a country. Импорт — это, наоборот, ввоз товаров из-за рубежа.",
            ),
            q(
              "Правительство ввело дополнительную пошлину на ввозимые автомобили. Выбери верное предложение.",
              [
                "The government imposed a new tariff on imported cars.",
                "The government imposed a new taxation on imported cars.",
                "The government imposed a new taxpayer on imported cars.",
                "The government imposed a new free trade on imported cars.",
              ],
              0,
              "Пошлина на ввоз — tariff: to impose a tariff on something. Taxation — система налогов, taxpayer — человек, free trade — принцип свободной торговли.",
            ),
            q(
              "Кто такой taxpayer?",
              [
                "Человек, который собирает налоги.",
                "Человек, который платит налоги.",
                "Человек, который торгует с другими странами.",
                "Человек, который получает прибыль от экспорта.",
              ],
              1,
              "taxpayer — налогоплательщик: тот, кто платит налоги (to pay tax).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни пропуски в тексте о торговле",
          "write",
          "~3 мин",
          "Вставь слова (tax, taxation, taxpayer, export, import, tariff, free trade, globalisation) в правильной форме:\n1. The country's main ___ is coffee, which is sold to Europe.\n2. It has to ___ machinery and medicine from abroad.\n3. The new ___ on imported cars made them more expensive.\n4. High ___ is often a problem for small businesses.\n5. Every ___ has the right to know how public money is spent.\n6. ___ has made it easier for companies to sell goods all over the world.",
          { answer: "1. export\n2. import\n3. tariff\n4. taxation\n5. taxpayer\n6. Globalisation" },
        ),
        task(
          "speak-1",
          "Глобализация: за и против",
          "speak",
          "~2 мин",
          "Ответь вслух на четыре вопроса, используя лексику урока. Каждый ответ — 1–2 предложения.",
          {
            audio: [
              "Which foreign products can you easily buy in your local shops?",
              "Do you think free trade is good for your country? Why or why not?",
              "How has globalisation changed the way people work in your region?",
              "Should the government raise taxes on large multinational companies?",
            ],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в предложениях о налогах и торговле",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Every citizen has to pay taxes for his salary.\n2. China exports a lot of goods in the United States.\n3. The government raised a new tariff for imported fruit.\n4. Our country imports coffee and exports it in many countries.\n5. Globalisation have changed the world economy.",
          {
            answer:
              "1. Every citizen has to pay tax on his salary. / Every citizen has to pay taxes on his salary.\n2. China exports a lot of goods to the United States.\n3. The government raised a new tariff on imported fruit.\n4. Our country imports coffee and exports it to many countries.\n5. Globalisation has changed the world economy.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-05",
      title: "Маркетинг, бренды и реклама",
      summary:
        "Осваиваем лексику о маркетинге: целевая аудитория, исследование рынка, бренд и лояльность покупателей, рекламная кампания.",
      blocks: [
        p(
          "Маркетинг (marketing) — это всё, что помогает продать продукт: исследование рынка (market research), разработка бренда (branding), выбор целевой аудитории (target audience) и рекламная кампания (advertising campaign). Бренд (brand) сильнее простого товара: он создаёт узнаваемость (brand awareness) и воспитывает лояльность покупателей (brand loyalty). А маркетинговая стратегия (marketing strategy) объясняет, как именно компания собирается привлечь и удержать клиентов.",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["brand", "бренд, торговая марка", "Nike is one of the best-known brands in the world."], audio: ["Nike is one of the best-known brands in the world."] },
            { cells: ["branding", "создание и продвижение бренда", "Good branding makes a product easy to recognise."], audio: ["Good branding makes a product easy to recognise."] },
            { cells: ["brand loyalty", "лояльность к бренду", "Many customers show strong brand loyalty to Apple."], audio: ["Many customers show strong brand loyalty to Apple."] },
            { cells: ["target audience", "целевая аудитория", "The advertisement is aimed at a young target audience."], audio: ["The advertisement is aimed at a young target audience."] },
            { cells: ["marketing strategy", "маркетинговая стратегия", "Our marketing strategy focuses on social media."], audio: ["Our marketing strategy focuses on social media."] },
            { cells: ["market research", "исследование рынка", "Market research showed that customers want smaller portions."], audio: ["Market research showed that customers want smaller portions."] },
            { cells: ["advertising campaign", "рекламная кампания", "They spent millions on a new advertising campaign."], audio: ["They spent millions on a new advertising campaign."] },
            { cells: ["to launch a product", "выпустить продукт на рынок", "The company will launch a new product in autumn."], audio: ["The company will launch a new product in autumn."] },
          ],
        ),
        note(
          "Глагол to target означает «нацеливать на»: The campaign targets young families. Marketing неисчисляемое (marketing is important), а a marketing campaign — исчисляемое. Не путай marketing (деятельность по продвижению) и market (рынок). Audience — это аудитория (зрители, слушатели, читатели), а не «публика в зале».",
        ),
        list([
          "Before launching the product, the company carried out detailed market research. — Перед выпуском продукта компания провела подробное исследование рынка.",
          "The advertisement is aimed at a target audience of students and young professionals. — Реклама нацелена на целевую аудиторию студентов и молодых специалистов.",
          "Strong branding helps a company stand out in a crowded market. — Сильный брендинг помогает компании выделиться на переполненном рынке.",
          "Brand loyalty means that customers keep choosing the same brand again and again. — Лояльность к бренду означает, что покупатели снова и снова выбирают один и тот же бренд.",
          "Our marketing strategy is simple: listen to customers and tell them the truth. — Наша маркетинговая стратегия проста: слушать покупателей и говорить им правду.",
        ]),
        quiz(
          [
            q(
              "Компания выпускает новый энергетик и хочет продавать его студентам. Как назвать студентов на языке маркетинга?",
              ["the target audience", "brand loyalty", "market research", "the supply chain"],
              0,
              "Целевая аудитория — target audience: та группа людей, на которую направлена реклама и продукт.",
            ),
            q(
              "Фирма проводит опрос покупателей, чтобы понять, какую цену они готовы платить. Как это называется?",
              ["brand loyalty", "market research", "free trade", "inflation"],
              1,
              "Сбор информации о рынке и покупателях — market research (исследование рынка).",
            ),
            q(
              "Что означает выражение brand loyalty?",
              [
                "Компания платит налог за использование своего логотипа.",
                "Компания отправляет товары за границу.",
                "Покупатели регулярно выбирают продукцию одного и того же бренда.",
                "Покупатели возвращают товар в магазин и требуют деньги назад.",
              ],
              2,
              "brand loyalty — лояльность к бренду: покупатель снова и снова выбирает знакомую марку.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мини-стратегия для нового продукта",
          "write",
          "~3 мин",
          "Придумай новый продукт (напиток, приложение, кроссовки) и опиши его маркетинговую стратегию в 4–5 предложениях. Используй: target audience, market research, brand, advertising campaign, launch.",
          {
            answer:
              "Образец: Our new product is a healthy breakfast drink for busy students. Market research showed that they often skip breakfast because they have no time. Our target audience is young people aged 16 to 25 who care about their health. We will build a friendly brand and launch an advertising campaign on social media in September.",
          },
        ),
        task(
          "speak-1",
          "Бренд, который мне нравится",
          "speak",
          "~2 мин",
          "Расскажи вслух о бренде, который тебе нравится (5–6 предложений). Почему ты его выбираешь? Как он работает с целевой аудиторией? Есть ли у тебя brand loyalty? Используй образец.",
          {
            audio: [
              "The brand I like most is a small sports brand from Germany.",
              "Its target audience is people who love running in the city.",
              "The company uses simple colours and honest advertising campaigns.",
              "I think its branding is excellent because every product is easy to recognise.",
              "I would say I have some brand loyalty: I have bought three pairs of their shoes.",
            ],
          },
        ),
        task(
          "listen-1",
          "Что за элемент маркетинга?",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи, о каком элементе маркетинга идёт речь: целевая аудитория, исследование рынка или лояльность к бренду.",
          {
            audio: [
              "We interviewed 200 teenagers to find out what they think about our new drink.",
              "More than 70 per cent of our customers buy the same soap again and again.",
              "The advertisement shows a young woman studying in a café, because she is exactly the person we want to reach.",
            ],
            answer:
              "1. Исследование рынка (market research) — опрос 200 подростков.\n2. Лояльность к бренду (brand loyalty) — покупатели снова берут то же мыло.\n3. Целевая аудитория (target audience) — реклама показывает типичного представителя аудитории.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-06",
      title: "Пассивный залог и условные предложения в разговоре об экономике",
      summary:
        "Учимся говорить о бизнес-процессах в пассивном залоге и рассуждать о том, что было бы, если бы компания приняла другие решения.",
      blocks: [
        p(
          "Экономические тексты любят пассив: New products are tested before they are launched. — Новые продукты тестируют перед запуском. В пассиве важнее действие, чем исполнитель: The factory was closed, taxes have been raised, the money is being invested in research. В условных предложениях второго типа (нереальное настоящее или будущее) рассуждаем о том, что было бы сейчас: If the company invested more in research, it would be more competitive. В третьем типе — о прошлом: If they had cut costs earlier, they wouldn't have gone bankrupt.",
        ),
        table(
          ["Конструкция", "Форма", "Пример"],
          [
            { cells: ["Present Simple Passive", "is / are + V3", "Millions of products are sold online every day."], audio: ["Millions of products are sold online every day."] },
            { cells: ["Present Continuous Passive", "is / are being + V3", "The new factory is being built outside the city."], audio: ["The new factory is being built outside the city."] },
            { cells: ["Past Simple Passive", "was / were + V3", "The company was founded in 2010."], audio: ["The company was founded in 2010."] },
            { cells: ["Present Perfect Passive", "has / have been + V3", "Taxes have been raised twice this year."], audio: ["Taxes have been raised twice this year."] },
            { cells: ["Second Conditional", "If + Past Simple, would + V1", "If the company invested more, it would be more competitive."], audio: ["If the company invested more, it would be more competitive."] },
            { cells: ["Third Conditional", "If + Past Perfect, would have + V3", "If we had cut costs, we wouldn't have made a loss."], audio: ["If we had cut costs, we wouldn't have made a loss."] },
            { cells: ["Conditional Passive", "If + Past Simple, would be + V3", "If the price were reduced, more units would be sold."], audio: ["If the price were reduced, more units would be sold."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) в пассиве нужен be в нужном времени: The products are made in China (не The products made in China); 2) в условном придаточном не ставим would: If the company invested… (не If the company would invest…); 3) в третьем условном — would have + V3 (would have invested, не would had invested). Пассив с модальными глаголами: Taxes must be reduced. The law should be changed. Продукт может быть запущен — can be launched.",
        ),
        list([
          "New products are tested before they are launched. — Новые продукты тестируют перед запуском.",
          "If the company invested more in research, it would be more competitive. — Если бы компания больше инвестировала в исследования, она была бы конкурентоспособнее.",
          "If they had cut costs earlier, they wouldn't have gone bankrupt. — Если бы они раньше сократили расходы, они бы не обанкротились.",
          "The new advertising campaign is being prepared by our marketing department. — Наш отдел маркетинга сейчас готовит новую рекламную кампанию.",
          "If taxes were lower, small businesses would create more jobs. — Если бы налоги были ниже, малый бизнес создавал бы больше рабочих мест.",
        ]),
        quiz(
          [
            q(
              "В ежегодном отчёте: «The new plant ___ next year». Выберите правильную пассивную форму.",
              ["will open", "will be opened", "will been opened", "is opening"],
              1,
              "Будущее время в пассиве: will be + V3 — will be opened. Завод откроют, исполнитель неважен.",
            ),
            q(
              "«If the company ___ more in research, it would be more competitive» (речь о ситуации сейчас). Выберите правильную форму.",
              ["had invested", "would invest", "invested", "invests"],
              2,
              "Second Conditional: в условии Past Simple — invested; в следствии would be. В придаточном с if не бывает would.",
            ),
            q(
              "«If they had cut their costs earlier, they ___ bankrupt». Выберите правильное продолжение.",
              ["wouldn't go", "won't go", "hadn't gone", "wouldn't have gone"],
              3,
              "Third Conditional: условие в Past Perfect (had cut), следствие — wouldn't have + V3 (wouldn't have gone).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши предложения в пассиве",
          "write",
          "~3 мин",
          "Перепиши предложения в пассивном залоге, сохранив время:\n1. The company tests every new product before the launch.\n2. They are building a new factory near the airport.\n3. The government has raised taxes on cigarettes.\n4. Two investors founded the startup in 2021.\n5. The manager will sign the contract tomorrow.",
          {
            answer:
              "1. Every new product is tested before the launch.\n2. A new factory is being built near the airport.\n3. Taxes on cigarettes have been raised.\n4. The startup was founded in 2021 by two investors.\n5. The contract will be signed tomorrow.",
          },
        ),
        task(
          "speak-1",
          "Что было бы, если бы…",
          "speak",
          "~2 мин",
          "Закончи вслух четыре условных предложения о бизнесе. Следи за формой глагола после if.",
          {
            audio: [
              "If our company invested more in marketing, we would sell more products.",
              "If we had launched the app earlier, we would have attracted more users.",
              "If the government cut taxes on small businesses, they would create more jobs.",
              "If we had listened to our customers, we wouldn't have made this mistake.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассиве и условных предложениях",
          "check",
          "~3 мин",
          "В каждом предложении есть одна ошибка. Исправь её:\n1. The new law will been discussed in parliament next week.\n2. If the company would invest more, it would grow faster.\n3. If they had reduced the price, they would sold more products.\n4. The contract was sign by the manager yesterday.\n5. Taxes must be reduce if we want more foreign investment.",
          {
            answer:
              "1. The new law will be discussed in parliament next week.\n2. If the company invested more, it would grow faster.\n3. If they had reduced the price, they would have sold more products.\n4. The contract was signed by the manager yesterday.\n5. Taxes must be reduced if we want more foreign investment.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-07",
      title: "Как экономические решения влияют на людей",
      summary:
        "Учимся объяснять последствия экономических решений для обычных людей: рост цен, стоимость жизни, доходы, занятость и бытовые расходы.",
      blocks: [
        p(
          "Экономика — это не только цифры: любое решение — повышение налогов, рост цен или сокращение расходов — отражается на повседневной жизни людей. В этой теме пригодятся фразы: to affect somebody (влиять на кого-то), to be affected by something (пострадать от чего-то), rising prices (растущие цены), the cost of living (стоимость жизни), low-income families (семьи с небольшим доходом), to make ends meet (сводить концы с концами), to cut back on something (сокращать расходы на что-то), to struggle to pay the bills (с трудом оплачивать счета).",
        ),
        table(
          ["Экономическое решение", "Как оно влияет на людей", "Пример"],
          [
            { cells: ["Rising inflation", "покупательная способность падает", "Rising prices affect families with low incomes the most."], audio: ["Rising prices affect families with low incomes the most."] },
            { cells: ["Higher taxes", "меньше денег остаётся на руках", "Higher taxes leave young families with less money to spend."], audio: ["Higher taxes leave young families with less money to spend."] },
            { cells: ["Interest rates go up", "кредиты и ипотека дорожают", "When interest rates rise, it becomes harder to pay off a mortgage."], audio: ["When interest rates rise, it becomes harder to pay off a mortgage."] },
            { cells: ["Economic growth", "появляются новые рабочие места", "Economic growth can create jobs and improve living standards."], audio: ["Economic growth can create jobs and improve living standards."] },
            { cells: ["A recession", "сокращения и безработица", "During a recession, many people lose their jobs and struggle to make ends meet."], audio: ["During a recession, many people lose their jobs and struggle to make ends meet."] },
            { cells: ["A rise in energy prices", "растут счета за отопление", "Many pensioners have to cut back on heating in winter."], audio: ["Many pensioners have to cut back on heating in winter."] },
          ],
        ),
        note(
          "Глагол affect (влиять) не путай с существительным effect (эффект, результат): Rising prices affect everybody (не effect). В пассиве — be affected: Low-income families are affected the most. Сравнение the most может стоять в конце, если объект уже назван: …affect families with low incomes the most. To cut back on something — сокращать расходы (on + существительное или -ing).",
        ),
        list([
          "Rising prices affect families with low incomes the most. — Растущие цены сильнее всего бьют по семьям с небольшим доходом.",
          "Many students have to work part-time to make ends meet. — Многие студенты вынуждены подрабатывать, чтобы сводить концы с концами.",
          "When rents go up, young people often have to move to the suburbs. — Когда аренда растёт, молодёжь часто вынуждена переезжать в пригороды.",
          "The new tax will have a serious effect on small business owners. — Новый налог серьёзно повлияет на владельцев малого бизнеса.",
          "If energy prices rose, many pensioners would struggle to pay their bills. — Если бы цены на энергию выросли, многим пенсионерам было бы трудно оплачивать счета.",
        ]),
        quiz(
          [
            q(
              "«Rising prices ___ families with low incomes the most». Выбери правильный глагол.",
              ["effect", "raise", "affect", "increase"],
              2,
              "affect — глагол «влиять, отражаться на». effect — существительное «эффект».",
            ),
            q(
              "Что означает выражение «to make ends meet» в разговоре о растущих ценах?",
              ["Открыть своё дело.", "Получить налоговый вычет.", "Взять крупный кредит у банка.", "Жить по средствам, сводить концы с концами."],
              3,
              "to make ends meet — сводить расходы с доходами, едва покрывать основные нужды.",
            ),
            q(
              "Анна работает и получает среднюю зарплату, но её аренда выросла на 30%. Какой фразой она скорее всего опишет своё положение?",
              ["She struggles to pay her bills.", "She makes a huge profit.", "She runs at a loss.", "She attracts investors."],
              0,
              "to struggle to pay the bills — с трудом оплачивать счета; остальные фразы относятся к бизнесу, а не к личному бюджету.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Как инфляция меняет жизнь семьи",
          "write",
          "~3 мин",
          "Напиши 5–6 предложений о том, как рост цен повлиял на одну семью. Используй: rising prices, affect, the cost of living, cut back on, make ends meet, struggle to pay the bills.",
          {
            answer:
              "Образец: Rising prices have affected my neighbours' family a lot. Their rent has gone up, and the cost of living in our city is higher than before. They have had to cut back on eating out and holidays. Both parents work, but they still find it hard to pay their bills. They are not poor, but making ends meet has become much more difficult this year.",
          },
        ),
        task(
          "speak-1",
          "Экономические решения и люди",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы, используя конструкции из урока (affect, be affected, the most, to struggle to, to cut back on).",
          {
            audio: [
              "How do rising prices affect students in your city?",
              "What do people usually cut back on when they have less money?",
              "Who is affected the most when taxes are raised?",
              "If you were a mayor, what would you do to reduce the cost of living?",
            ],
          },
        ),
        task(
          "listen-1",
          "Какое решение описано?",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи, о каком экономическом решении идёт речь: рост цен, повышение налогов или экономический рост.",
          {
            audio: [
              "Families now pay much more for bread, milk and transport.",
              "Small companies complain that they have to give a bigger part of their income to the state.",
              "Unemployment is falling, and new factories are opening in the region.",
            ],
            answer: "1. Рост цен (rising prices / inflation).\n2. Повышение налогов (higher taxes).\n3. Экономический рост (economic growth).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-08",
      title: "Пишу бизнес-план или описание стартапа (7–8 предложений)",
      summary:
        "Собираем короткий бизнес-план: продукт, аудитория, преимущество, источник дохода, инвестиции и цели на первый год.",
      blocks: [
        p(
          "Бизнес-план для учебного задания — это 7–8 предложений, в которых есть: что за продукт или услуга, для кого он, в чём преимущество, как компания будет зарабатывать, сколько нужно денег и какие цели на будущее. Используй Present Simple для фактов о продукте, Present Continuous для планов и будущее с will / plan to / hope to для целей.",
        ),
        list(
          [
            "1) Название и идея: Our startup, CityFarm, offers an app that helps people find local farmers' markets.",
            "2) Проблема и решение: Many families want fresh food, but they do not know where to buy it.",
            "3) Целевая аудитория: Our service is aimed at busy parents and students who cook at home.",
            "4) Преимущество: Unlike other apps, we show only local farmers and give recipes for seasonal food.",
            "5) Модель заработка: We plan to earn money through advertising and a small delivery fee.",
            "6) Затраты и инвестиции: We need about $50,000 to launch the app and promote it in three cities.",
            "7) Цели: In the first year, we hope to attract 10,000 users and make a small profit.",
            "8) Вывод: With the right investors, CityFarm could become the leading food app in the region.",
          ],
          true,
        ),
        table(
          ["Часть плана", "Полезные фразы", "Пример"],
          [
            { cells: ["Продукт", "offers / provides / helps", "Our app helps people find local farmers' markets."], audio: ["Our app helps people find local farmers' markets."] },
            { cells: ["Аудитория", "is aimed at / is designed for", "The app is designed for busy families."], audio: ["The app is designed for busy families."] },
            { cells: ["Доход", "to earn money through, to charge a fee, to make a profit", "We plan to earn money through advertising."], audio: ["We plan to earn money through advertising."] },
            { cells: ["Инвестиции", "to need, to raise, to attract", "We need $50,000 to launch the first version."], audio: ["We need $50,000 to launch the first version."] },
            { cells: ["Цели", "in the first year, to hope to, within two years", "In the first year, we hope to attract 5,000 users."], audio: ["In the first year, we hope to attract 5,000 users."] },
          ],
        ),
        note(
          "В бизнес-плане избегай общих фраз вроде «It is very good» — давай конкретику: цифры, сроки, аудиторию. Полезные связки: First, / What is more, / Therefore, / For this reason, / By the end of the first year… Не пиши «I think that I will open…» — для описания компании больше подходит Our company offers… или The business will… Обрати внимание: to earn money through advertising — through + существительное, а не by advertising в значении «за счёт рекламы» (by advertising значило бы «рекламируя»).",
        ),
        quiz(
          [
            q(
              "Какое предложение лучше всего подойдёт для раздела «Целевая аудитория» бизнес-плана?",
              [
                "Our app is the best app in the whole world.",
                "We need $50,000 to develop the app.",
                "I like mobile apps very much.",
                "Our app is aimed at students who are looking for part-time work.",
              ],
              3,
              "Фраза is aimed at + аудитория прямо называет, для кого продукт. Остальные варианты — оценка, расходы или личное мнение.",
            ),
            q(
              "Какое предложение лучше всего опишет, как стартап будет зарабатывать?",
              [
                "We plan to earn money through advertising and paid subscriptions.",
                "We plan to spend money through advertising and paid subscriptions.",
                "We are aimed at advertising and paid subscriptions.",
                "It is very good and interesting for everyone.",
              ],
              0,
              "to earn money through something — зарабатывать за счёт чего-то. Spend — тратить, а не зарабатывать.",
            ),
            q(
              "В тексте о стартапе нужно сказать о цели на первый год. Выбери подходящую фразу.",
              [
                "In the first year, we earned a lot of profit last year.",
                "In the first year, we hope to attract 5,000 customers.",
                "Since the first year, we will have started yesterday.",
                "First year is a very nice time for our company.",
              ],
              1,
              "in the first year + hope to + инфинитив — естественная формулировка цели на будущее. Остальные варианты ломают времена и смысл.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши бизнес-план стартапа (7–8 предложений)",
          "write",
          "~5 мин",
          "Придумай стартап и напиши бизнес-план из 7–8 предложений по плану урока: продукт → проблема → аудитория → преимущество → доход → инвестиции → цели → вывод. Используй не меньше пяти фраз из таблицы.",
          {
            answer:
              "Образец: Our startup, CityFarm, offers an app that helps people find local farmers' markets. Many families want fresh food, but they do not know where to buy it. Our service is aimed at busy parents and students who cook at home. Unlike other apps, we show only local farmers and give recipes for seasonal food. We plan to earn money through advertising and a small delivery fee. We need about $50,000 to launch the app and promote it in three cities. In the first year, we hope to attract 10,000 users and make a small profit. With the right investors, CityFarm could become the leading food app in the region.",
          },
        ),
        task(
          "speak-1",
          "Расскажи бизнес-план вслух",
          "speak",
          "~3 мин",
          "Прочитай свой бизнес-план вслух, а затем перескажи его без подглядывания. Следи за паузами между частями и за произношением слов revenue /ˈrevənjuː/, profit /ˈprɒfɪt/ и audience /ˈɔːdiəns/.",
          {
            audio: [
              "Our startup offers an app that helps people find local farmers' markets.",
              "Our service is aimed at busy parents and students who cook at home.",
              "We plan to earn money through advertising and a small delivery fee.",
              "In the first year, we hope to attract 10,000 users and make a small profit.",
            ],
          },
        ),
        task(
          "check-1",
          "Самопроверка бизнес-плана",
          "check",
          "~2 мин",
          "Найди и исправь ошибки в отрывке из чужого бизнес-плана:\n1. Our startup offer an app for dog owners.\n2. The service is aimed on young families.\n3. We plan to earn money by advertising.\n4. In the first year, we hope attract 5,000 users.\n5. We need $20,000 for launch the app.",
          {
            answer:
              "1. Our startup offers an app for dog owners.\n2. The service is aimed at young families.\n3. We plan to earn money through advertising. (или: by advertising — если имеется в виду «рекламируя»)\n4. In the first year, we hope to attract 5,000 users.\n5. We need $20,000 to launch the app. (или: for the launch of the app)",
          },
        ),
      ],
    },
    {
      itemId: "b2b-business-economy-09",
      title: "Представляю свою бизнес-идею (5–6 предложений)",
      summary:
        "Готовим короткий устный питч: крюк, идея, аудитория, преимущество, доход и призыв — и учимся уверенно представлять его классу.",
      blocks: [
        p(
          "Питч (pitch) — короткое устное представление бизнес-идеи на 5–6 предложений, которое должно заинтересовать слушателя. Формула питча: крюк (вопрос или факт) → идея → для кого → в чём уникальность → как заработаем → призыв или прогноз. Держи под рукой фразы: I would like to open…, Our main advantage is…, Unlike other…, We would earn money by…, The first step is to…",
        ),
        table(
          ["Этап питча", "Фразы", "Пример"],
          [
            { cells: ["Крюк", "Have you ever…? / Imagine…", "Have you ever tried to revise for an exam in a noisy café?"], audio: ["Have you ever tried to revise for an exam in a noisy café?"] },
            { cells: ["Идея", "I would like to open / launch…", "I would like to open a coffee shop where students can study."], audio: ["I would like to open a coffee shop where students can study."] },
            { cells: ["Аудитория", "It is aimed at / for people who…", "Our café is for students and remote workers."], audio: ["Our café is for students and remote workers."] },
            { cells: ["Преимущество", "Our main advantage is… / Unlike…", "Our main advantage will be low prices and a quiet atmosphere."], audio: ["Our main advantage will be low prices and a quiet atmosphere."] },
            { cells: ["Доход", "We would earn money by / through…", "We would earn money by selling coffee and renting quiet rooms."], audio: ["We would earn money by selling coffee and renting quiet rooms."] },
            { cells: ["Призыв или прогноз", "With…, we could…", "With a small investment, we could open our first café this summer."], audio: ["With a small investment, we could open our first café this summer."] },
          ],
        ),
        note(
          "В устной презентации говори внятно и с паузами, выделяй ключевые слова (low prices, quiet atmosphere). Избегай длинных вводных «I think that maybe…» — сразу к делу: Our café offers… Начни с вопроса к аудитории, чтобы привлечь внимание. Не забывай про ударение: advantage /ədˈvɑːntɪdʒ/ — на второй слог, atmosphere /ˈætməsfɪə(r)/ — на первый.",
        ),
        list([
          "Have you ever wanted to revise for an exam in a quiet, cheap café? — Вы когда-нибудь хотели готовиться к экзамену в тихом и недорогом кафе?",
          "I would like to open a coffee shop where students can study. — Мне бы хотелось открыть кофейню, где студенты могли бы заниматься.",
          "Our main advantage will be low prices and a quiet atmosphere. — Нашим главным преимуществом станут низкие цены и тихая атмосфера.",
          "We would earn money by selling coffee, snacks and hourly passes for quiet study rooms. — Мы бы зарабатывали на продаже кофе, закусок и почасовых абонементов в тихие учебные комнаты.",
          "With a small investment, we could open our first café this summer. — С небольшими инвестициями мы могли бы открыть первую кофейню уже этим летом.",
        ]),
        quiz(
          [
            q(
              "Ты представляешь идею кофейни для студентов. Какой вариант лучше всего начнёт питч (крюк)?",
              [
                "Have you ever wanted to revise for an exam in a quiet, cheap café?",
                "I think cafés are good.",
                "My café will be at 15 Green Street, with chairs and tables.",
                "Coffee is drunk in many countries around the world.",
              ],
              0,
              "Крюк — вопрос или яркий факт, который обращён к слушателям и сразу вызывает интерес. Остальные варианты слишком общие или скучные.",
            ),
            q(
              "Как корректно назвать главное преимущество идеи в питче?",
              [
                "Our main disadvantage is that we are the best.",
                "Our main advantage is that we combine low prices with a quiet study space.",
                "Our main advantage is very good and nice.",
                "We are more better than other cafés.",
              ],
              1,
              "main advantage — главное преимущество; после is нужна понятная формулировка (that we combine…). more better — грубая ошибка, правильно better.",
            ),
            q(
              "В питче нужно объяснить, как проект будет зарабатывать. Выбери фразу.",
              [
                "We would earn money through spending on coffee and snacks.",
                "We would pay money through sales of coffee and snacks.",
                "We would earn money through sales of coffee and snacks.",
                "Money would be earned by the customers.",
              ],
              2,
              "to earn money through something — зарабатывать за счёт чего-то. Spend — тратить, pay — платить, а клиенты как раз платят, а не зарабатывают.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подготовь питч по формуле",
          "write",
          "~4 мин",
          "Напиши питч своей бизнес-идеи (5–6 предложений) по формуле: крюк → идея → аудитория → преимущество → доход → призыв или прогноз. Используй конструкции из таблицы урока.",
          {
            answer:
              "Образец: Have you ever wanted to study in a quiet place where nobody rushes you? I would like to open a coffee shop for students in the city centre. Our main advantage will be a quiet study room that can be booked by the hour and low prices for coffee. We would earn money by selling drinks and snacks and by renting study rooms. With a small investment, we could open our first café this summer.",
          },
        ),
        task(
          "speak-1",
          "Запиши питч на 1 минуту",
          "speak",
          "~3 мин",
          "Произнеси питч вслух без подглядывания и запиши его на телефон. Прослушай запись: понятна ли главная идея? выделены ли паузами преимущество и источник дохода? Повтори, улучшив интонацию. Опирайся на образец.",
          {
            audio: [
              "Have you ever wanted to revise for an exam in a quiet, cheap café?",
              "I would like to open a coffee shop where students can study.",
              "Our coffee shop is for students and remote workers.",
              "Our main advantage will be low prices and a quiet study room.",
              "We would earn money through sales of coffee and hourly passes for study rooms.",
              "With a small investment, we could open our first café this summer.",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай питч и найди три элемента",
          "listen",
          "~2 мин",
          "Послушай короткий питч и определи: 1) кто целевая аудитория; 2) в чём преимущество; 3) как компания будет зарабатывать.",
          {
            audio: [
              "Have you ever had to throw away food because you forgot about it? Our app remembers what is in your fridge and sends you a recipe. It is designed for busy families and students who want to save money. Unlike other apps, we do not sell your personal data. We earn money through a small monthly fee.",
            ],
            answer:
              "1. Целевая аудитория — busy families and students who want to save money.\n2. Преимущество — приложение помнит, что лежит в холодильнике, и присылает рецепты; в отличие от других, компания не продаёт личные данные.\n3. Доход — небольшая ежемесячная плата (a small monthly fee).",
          },
        ),
      ],
    },
  ],
};
