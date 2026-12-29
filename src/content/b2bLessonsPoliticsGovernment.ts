// Урок B2.2 · Тема «Политика и государство» (politics-government).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const POLITICS_GOVERNMENT_LESSON: CourseLesson = {
  slug: "politics-government",
  title: "Политика и государство",
  subtitle:
    "Обсуждаем устройство государства, выборы, права и обязанности граждан, роль власти, законы и реформы, учимся передавать заявления политиков и участвовать в дискуссиях.",
  sections: [
    {
      itemId: "b2b-politics-government-01",
      title: "Политические системы и институты государства",
      summary:
        "Разбираемся в политических терминах и институтах: демократия, республика, монархия, парламент, правительство, президент, премьер-министр, кабинет министров и конституция.",
      blocks: [
        p(
          "Говоря о государстве, важно не путать однокоренные слова: politics — политика как деятельность (Politics is a sensitive topic), a politician — политик (человек), political — политический (political party, political system). Форма правления (a form of government) может быть республикой (a republic), монархией (a monarchy — absolute или constitutional) или демократией (a democracy — representative или direct). В демократии власть исходит от народа, а основные правила страны закреплены в конституции (the constitution).",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["democracy", "власть народа, демократия", "In a democracy, power comes from the people."], audio: ["In a democracy, power comes from the people."] },
            { cells: ["republic", "республика", "The United States is a federal republic."], audio: ["The United States is a federal republic."] },
            { cells: ["monarchy", "монархия", "Britain is a constitutional monarchy."], audio: ["Britain is a constitutional monarchy."] },
            { cells: ["parliament", "парламент", "Parliament voted for the new law."], audio: ["Parliament voted for the new law."] },
            { cells: ["governance", "управление государством", "Good governance requires transparency."], audio: ["Good governance requires transparency."] },
            { cells: ["president", "президент, глава государства", "The president is the head of state."], audio: ["The president is the head of state."] },
            { cells: ["prime minister", "премьер-министр, глава правительства", "The prime minister leads the government."], audio: ["The prime minister leads the government."] },
            { cells: ["cabinet", "кабинет министров", "The cabinet meets every Thursday."], audio: ["The cabinet meets every Thursday."] },
            { cells: ["constitution", "конституция", "The constitution guarantees basic rights."], audio: ["The constitution guarantees basic rights."] },
          ],
        ),
        note(
          "Слова the government, the president, parliament часто употребляются с определённым артиклем, когда речь о конкретной стране: the government of Russia, the British parliament. Parliament без артикля может обозначать институт как таковой: Parliament voted for the law. Politics — неисчисляемое и требует глагола в единственном числе: Politics is… Грубая ошибка — «the politic» в значении «политик»: правильно a politician.",
        ),
        list([
          "In a constitutional monarchy, the monarch reigns but does not rule. — В конституционной монархии монарх царствует, но не правит.",
          "Parliament consists of two chambers: the upper house and the lower house. — Парламент состоит из двух палат: верхней и нижней.",
          "The president is the head of state, while the prime minister is the head of government. — Президент — глава государства, а премьер-министр — глава правительства.",
          "The cabinet is made up of the most senior ministers. — Кабинет министров состоит из самых высокопоставленных министров.",
          "The constitution sets out the rights and duties of citizens. — Конституция закрепляет права и обязанности граждан.",
        ]),
        quiz(
          [
            q(
              "В Великобритании король или королева царствует, но не правит, а реальная власть принадлежит парламенту и правительству. Как называется такая система?",
              ["a constitutional monarchy", "an absolute monarchy", "a dictatorship", "a referendum"],
              0,
              "Конституционная монархия (a constitutional monarchy): монарх — символ и глава государства, но его власть ограничена конституцией и парламентом.",
            ),
            q(
              "В тексте о государстве: «The ___ is the highest law of the country, and no other law can contradict it». Выберите слово.",
              ["campaign", "constitution", "tariff", "cabinet"],
              1,
              "Высший закон страны — конституция (the constitution). Остальные слова относятся к другим сферам.",
            ),
            q(
              "«She has been interested in ___ since she was a student and hopes to become a ___ one day». Выбери правильную пару слов.",
              ["politician / politics", "political / politics", "politics / politician", "politics / political"],
              2,
              "Интересоваться можно политикой (politics), а стать — политиком (a politician). political — прилагательное «политический».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни предложения о государстве",
          "write",
          "~3 мин",
          "Вставь подходящее слово (democracy, republic, monarchy, parliament, cabinet, constitution, prime minister, president):\n1. In a ___, citizens elect their leaders in free elections.\n2. France is a ___, while Sweden is a ___ with a king.\n3. The ___ is the highest law of the country.\n4. The ___ leads the government, and its members form the ___.\n5. The ___ is the head of state in many countries.",
          { answer: "1. democracy\n2. republic / monarchy\n3. constitution\n4. prime minister / cabinet\n5. president" },
        ),
        task(
          "speak-1",
          "Политическая система моей страны",
          "speak",
          "~2 мин",
          "Расскажи вслух 5–6 предложений о политической системе России или любой другой страны, которую хорошо знаешь. Используй: republic, president, prime minister, parliament, constitution, democracy / monarchy. Опирайся на образцы.",
          {
            audio: [
              "Russia is a federal republic with a president as the head of state.",
              "The country has a parliament, which passes laws and approves the government.",
              "The constitution guarantees basic rights and duties of citizens.",
              "The government is led by the prime minister and is responsible for the economy.",
              "In my opinion, it is not easy to call every modern republic a real democracy.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о государстве",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Politics are a popular topic among my friends.\n2. The prime minister is the head of state in Britain.\n3. The cabinet are made up of senior ministers.\n4. In a monarchy absolute, the king has unlimited power.",
          {
            answer:
              "1. Politics is a popular topic among my friends.\n2. The prime minister is the head of government in Britain. (Глава государства — the monarch.)\n3. The cabinet is made up of senior ministers.\n4. In an absolute monarchy, the king has unlimited power.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-02",
      title: "Выборы и избирательный процесс",
      summary:
        "Осваиваем лексику выборов: назначить и провести выборы, избирательная кампания, голосование, явка, бюллетень, большинство и коалиция.",
      blocks: [
        p(
          "Выборы (elections) — сердце демократии. Полезные сочетания: to hold an election (провести выборы), to call an election (назначить выборы), a general election (всеобщие выборы), a turnout (явка), to vote for / against a candidate, to cast a vote (отдать голос), a ballot (бюллетень; a secret ballot — тайное голосование), a polling station (избирательный участок). Партии и кандидаты ведут кампанию (to run a campaign), обещают реформы и борются за голоса избирателей (voters).",
        ),
        table(
          ["Этап", "Английские фразы", "Пример"],
          [
            { cells: ["Назначение", "to call / hold an election", "The government called a general election in May."], audio: ["The government called a general election in May."] },
            { cells: ["Кампания", "to run a campaign, to make promises", "Candidates travelled around the country during the campaign."], audio: ["Candidates travelled around the country during the campaign."] },
            { cells: ["Голосование", "to vote for, to cast a vote, a ballot", "Voters cast their ballots at the polling station."], audio: ["Voters cast their ballots at the polling station."] },
            { cells: ["Явка", "a high / low turnout", "Turnout was high — over 75 per cent."], audio: ["Turnout was high — over 75 per cent."] },
            { cells: ["Результат", "to win a majority, to form a government", "No party won a majority, so a coalition was formed."], audio: ["No party won a majority, so a coalition was formed."] },
          ],
        ),
        note(
          "vote — и существительное, и глагол: to vote for somebody, a vote for the new law. В значении «голосовать за кандидата» предлог for обязателен: vote for a candidate. Turnout — «явка»: a high / low turnout, voter turnout. Election — исчисляемое: a general election, an early election. Ballot — бюллетень или само голосование: a secret ballot; to cast a ballot.",
        ),
        list([
          "A general election must be held at least once every five years. — Всеобщие выборы должны проводиться как минимум раз в пять лет.",
          "You must be eighteen to vote in a general election in Britain. — В Британии голосовать на всеобщих выборах можно с восемнадцати лет.",
          "Younger voters are less likely to support the ruling party. — Молодые избиратели реже поддерживают правящую партию.",
          "The election attracted a record turnout of over 80 per cent. — Выборы собрали рекордную явку — более 80 процентов.",
          "The opposition criticised the government's handling of the crisis. — Оппозиция раскритиковала действия правительства в ходе кризиса.",
        ]),
        quiz(
          [
            q(
              "В новостях сообщают: «More than 70% of registered voters went to the polling stations». Каким термином опишут эту цифру?",
              ["a secret ballot", "a high voter turnout", "a coalition government", "a political party"],
              1,
              "Явка избирателей — voter turnout; 70% — высокий показатель (a high turnout). Secret ballot — тайное голосование, coalition — коалиция.",
            ),
            q(
              "«You must be 18 or over to ___ in a general election». Выберите правильный глагол.",
              ["elect", "campaign", "vote", "poll"],
              2,
              "vote in an election — голосовать на выборах. elect требует дополнения (elect a president), campaign — вести кампанию, poll — опрашивать.",
            ),
            q(
              "Партия получила больше половины мест в парламенте. Как сказать об этом естественно?",
              ["The party won a turnout of seats.", "The party made a ballot of seats.", "The party voted a campaign of seats.", "The party won a majority of seats."],
              3,
              "to win a majority of seats — получить большинство мест. Turnout, ballot и campaign не сочетаются с «местами» в этом значении.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Восстанови ход выборов",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. election / the government / a general / called / in May\n2. for / vote / the candidate / most / young people / did not\n3. polling station / cast / voters / their ballots / at the\n4. majority / no party / won / a coalition / so / was formed\n5. turnout / a record / the election / attracted",
          {
            answer:
              "1. The government called a general election in May.\n2. Most young people did not vote for the candidate.\n3. Voters cast their ballots at the polling station.\n4. No party won a majority, so a coalition was formed.\n5. The election attracted a record turnout.",
          },
        ),
        task(
          "speak-1",
          "Выборы: вопросы для обсуждения",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы, используя лексику урока (election, vote for, candidate, turnout, campaign, majority).",
          {
            audio: [
              "At what age can people vote in your country?",
              "Why do some people decide not to vote in elections?",
              "What makes an election campaign convincing for you?",
              "Would a higher turnout change the result of an election?",
            ],
          },
        ),
        task(
          "listen-1",
          "Послушай новость о выборах",
          "listen",
          "~2 мин",
          "Послушай короткое сообщение и ответь: 1) о каком типе выборов идёт речь; 2) какой была явка; 3) каков результат?",
          {
            audio: [
              "More than 65 per cent of voters took part in Sunday's local election. The ruling party lost three seats, while the opposition won a narrow majority. A new city council will be formed next week.",
            ],
            answer:
              "1. Местные выборы (a local election).\n2. Явка — более 65 процентов (more than 65 per cent of voters).\n3. Правящая партия потеряла три места, а оппозиция получила небольшое большинство; на следующей неделе будет сформирован новый городской совет.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-03",
      title: "Права и обязанности граждан",
      summary:
        "Учимся говорить о гражданстве, гражданских правах, свободе выражения мнений, свободе прессы и об обязанностях — соблюдать законы и платить налоги.",
      blocks: [
        p(
          "Гражданство (citizenship) даёт человеку не только права (rights), но и обязанности (duties / responsibilities). К основным правам относятся civil rights (гражданские права), freedom of expression / freedom of speech (свобода выражения мнений / слова), freedom of the press (свобода прессы), the right to vote, the right to a fair trial (право на справедливый суд), the right to education и healthcare. Обязанности гражданина: to obey the law (соблюдать закон), to pay taxes (платить налоги), а в некоторых странах — jury service (работа в жюри присяжных) и to defend the country (защищать страну).",
        ),
        table(
          ["Права (rights)", "Обязанности (duties)", "Пример"],
          [
            { cells: ["freedom of expression", "to obey the law", "Every citizen has the right to freedom of expression."], audio: ["Every citizen has the right to freedom of expression."] },
            { cells: ["freedom of the press", "to pay taxes", "Freedom of the press allows journalists to report freely."], audio: ["Freedom of the press allows journalists to report freely."] },
            { cells: ["the right to vote", "jury service", "Citizens have the right to vote at the age of eighteen."], audio: ["Citizens have the right to vote at the age of eighteen."] },
            { cells: ["the right to a fair trial", "to defend the country", "Everyone has the right to a fair trial."], audio: ["Everyone has the right to a fair trial."] },
            { cells: ["the right to education", "to respect the rights of others", "Children with disabilities have the right to education."] },
          ],
        ),
        note(
          "right — «право» с предлогом to: the right to vote, the right to education. Freedom of speech пишется без the перед speech. Глагол obey употребляется без предлога: to obey the law / the rules. «Нарушать закон» — to break the law, «соблюдать» — to obey / follow the law. Citizenship — гражданство: to apply for citizenship, to be granted citizenship.",
        ),
        list([
          "Every citizen has the right to a fair trial and freedom of expression. — Каждый гражданин имеет право на справедливый суд и свободу выражения мнений.",
          "After ten years in the country, she applied for citizenship. — Прожив в стране десять лет, она подала заявление на гражданство.",
          "Freedom of expression does not protect speech that incites violence. — Свобода выражения мнений не защищает призывы к насилию.",
          "Citizens are expected to obey the law and pay taxes. — От граждан ожидают, что они будут соблюдать закон и платить налоги.",
          "Freedom of the press is essential for a healthy democracy. — Свобода прессы необходима для здоровой демократии.",
        ]),
        quiz(
          [
            q(
              "«Every citizen has the right ___ a fair trial». Выберите правильный предлог.",
              ["of", "for", "to", "on"],
              2,
              "Конструкция the right to + существительное: the right to a fair trial, the right to education, the right to vote.",
            ),
            q(
              "Что из перечисленного — обязанность, а не право гражданина?",
              ["freedom of speech", "the right to vote", "the right to education", "to pay taxes"],
              3,
              "Платить налоги — обязанность (duty). Свобода слова, право голосовать и право на образование — права.",
            ),
            q(
              "В статье о свободе прессы: «___ allows journalists to report on the government without fear of punishment». Что подходит по смыслу?",
              ["Freedom of the press", "Free trade", "A polling station", "The right to vote"],
              0,
              "Свобода прессы (freedom of the press) — право журналистов свободно публиковать информацию.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Права или обязанности?",
          "write",
          "~3 мин",
          "Распредели выражения по двум колонкам: rights / duties, а затем составь с тремя из них предложения.\nfreedom of expression, to obey the law, the right to a fair trial, to pay taxes, to vote in elections, jury service, the right to education, to respect the rights of others",
          {
            answer:
              "Rights: freedom of expression, the right to a fair trial, the right to education, to vote in elections.\nDuties: to obey the law, to pay taxes, jury service, to respect the rights of others.\nОбразцы: Citizens have the right to a fair trial. / Everyone is expected to obey the law. / Freedom of expression is protected by the constitution.",
          },
        ),
        task(
          "speak-1",
          "Права и обязанности: моё мнение",
          "speak",
          "~2 мин",
          "Ответь вслух на четыре вопроса, используя лексику урока (rights, duties, citizenship, obey the law, freedom of expression, pay taxes).",
          {
            audio: [
              "Which rights do you think are the most important for a citizen?",
              "Why must citizens obey the law and pay taxes?",
              "Should freedom of expression have any limits?",
              "What duties do you think are unfair in some countries?",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о правах",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Everyone has the right of education.\n2. Citizens must to obey the law.\n3. Freedom of the speech is protected by the constitution.\n4. She applied for a citizenship last year.",
          {
            answer:
              "1. Everyone has the right to education.\n2. Citizens must obey the law.\n3. Freedom of speech is protected by the constitution. / Freedom of expression is protected by the constitution.\n4. She applied for citizenship last year.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-04",
      title: "Роль государства в жизни общества",
      summary:
        "Обсуждаем, за что отвечает государство: образование, здравоохранение, социальная защита, общественные услуги, инфраструктура, поддержание порядка.",
      blocks: [
        p(
          "Государство (the state) отвечает за то, без чего общество не может нормально жить: it is responsible for education, healthcare, social protection, public services, infrastructure (дороги, транспорт, связь), the police and the courts, defence. Общественные услуги — public services: школы, больницы, библиотеки, вывоз мусора, общественный транспорт. Их финансируют за счёт налогов (taxpayers' money), и государство должно обеспечивать равенство возможностей (equal opportunities) и поддерживать наиболее уязвимых (to support the most vulnerable).",
        ),
        table(
          ["Сфера", "Что делает государство", "Полезные выражения"],
          [
            { cells: ["Education", "строит школы, платит учителям", "to provide education, to fund schools"], audio: ["to provide education, to fund schools"] },
            { cells: ["Healthcare", "содержит больницы и поликлиники", "to provide free healthcare, to run hospitals"], audio: ["to provide free healthcare, to run hospitals"] },
            { cells: ["Social protection", "помогает пожилым, безработным, семьям с детьми", "to support the most vulnerable, benefits"], audio: ["to support the most vulnerable, benefits"] },
            { cells: ["Infrastructure", "строит и содержит дороги, транспорт, сети", "to invest in infrastructure, to maintain roads"], audio: ["to invest in infrastructure, to maintain roads"] },
            { cells: ["Law and order", "полиция и суды", "to enforce the law, to keep order"], audio: ["to enforce the law, to keep order"] },
            { cells: ["Culture", "библиотеки, музеи, парки", "to fund public services, to support culture"], audio: ["to fund public services, to support culture"] },
          ],
        ),
        note(
          "the state — государство как институт (всегда с артиклем the: the role of the state); the government — правительство (конкретные министры). Запомни: to be responsible for something (после for — существительное или -ing: responsible for education, responsible for making laws). Сравни конструкции: to provide somebody with something = to provide something to somebody. Государство предоставляет людям услуги — The state provides citizens with public services.",
        ),
        list([
          "The state is responsible for education, healthcare and social protection. — Государство отвечает за образование, здравоохранение и социальную защиту.",
          "Public services such as schools, hospitals and public transport are funded by taxpayers. — Общественные услуги, такие как школы, больницы и общественный транспорт, финансируются налогоплательщиками.",
          "The government should invest more in infrastructure, especially in rural areas. — Правительству следует больше инвестировать в инфраструктуру, особенно в сельской местности.",
          "The police and the courts enforce the law and keep order. — Полиция и суды обеспечивают соблюдение закона и поддерживают порядок.",
          "A modern state must provide citizens with equal opportunities. — Современное государство должно обеспечивать гражданам равные возможности.",
        ]),
        quiz(
          [
            q(
              "«The state is responsible ___ public education». Выбери правильный предлог.",
              ["of", "to", "on", "for"],
              3,
              "to be responsible for something — отвечать за что-то. Это устойчивое сочетание с предлогом for.",
            ),
            q(
              "Что из перечисленного относится к public services?",
              ["a private airline and a café chain", "schools, hospitals, public transport and libraries", "stocks and shares on the stock exchange", "brands and advertising campaigns"],
              1,
              "Общественные услуги — школы, больницы, общественный транспорт, библиотеки и т. п.; всё это финансируется государством.",
            ),
            q(
              "«The government should invest more in ___ such as roads, railways and the internet». Выберите подходящее слово.",
              ["taxation", "infrastructure", "an export", "a constituency"],
              1,
              "Инфраструктура — дороги, железные дороги, сети связи, интернет.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "За что отвечает государство?",
          "write",
          "~3 мин",
          "Закончи 5 предложений о роли государства, используя фразы: is responsible for, provides citizens with, invests in, funds, enforces.\n1. The state is responsible for…\n2. It provides citizens with…\n3. The government should invest more in…\n4. Taxpayers' money funds…\n5. The police enforce…",
          {
            answer:
              "Образец: 1. The state is responsible for education, healthcare and social protection. 2. It provides citizens with free public services. 3. The government should invest more in infrastructure and public transport. 4. Taxpayers' money funds schools, hospitals and libraries. 5. The police enforce the law and keep order.",
          },
        ),
        task(
          "speak-1",
          "Роль государства: спорные вопросы",
          "speak",
          "~2 мин",
          "Ответь вслух на вопросы, используя лексику урока (the state, public services, infrastructure, social protection, taxpayers' money).",
          {
            audio: [
              "Which public services do you use most often?",
              "Should the state pay for free healthcare and education for everyone?",
              "What should the government do for the most vulnerable people?",
              "Which is more important: investing in infrastructure or cutting taxes?",
            ],
          },
        ),
        task(
          "listen-1",
          "О какой сфере говорит выступающий?",
          "listen",
          "~2 мин",
          "Послушай три отрывка из предвыборных речей и определи, о какой сфере идёт речь в каждом: education, healthcare или infrastructure.",
          {
            audio: [
              "We will build ten new schools and give every child a free laptop.",
              "No patient should wait more than two weeks to see a doctor.",
              "We are going to repair two thousand kilometres of roads and open three new railway stations.",
            ],
            answer: "1. Education (школы, ноутбуки детям).\n2. Healthcare (пациенты, врач).\n3. Infrastructure (дороги, железнодорожные станции).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-05",
      title: "Законы и реформы: пассив и модальные глаголы",
      summary:
        "Учимся говорить о законах и реформах в пассивном залоге и с модальными глаголами: закон был принят, реформа должна быть проведена, налог следует снизить.",
      blocks: [
        p(
          "О законах и реформах принято говорить в пассиве, потому что важен сам закон, а не тот, кто его принимает: The new law was passed by parliament. — Новый закон был принят парламентом. The reform must be carried out as soon as possible. — Реформу нужно провести как можно скорее. Пассив с модальными глаголами строится по формуле modal + be + V3: must be implemented, should be discussed, can be changed, has to be signed, might be rejected.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["Present Simple Passive", "закон принимают обычно", "Laws are passed by parliament."], audio: ["Laws are passed by parliament."] },
            { cells: ["Past Simple Passive", "закон приняли в прошлом", "The new law was passed last month."], audio: ["The new law was passed last month."] },
            { cells: ["Present Perfect Passive", "уже принят, результат важен", "A new reform has been introduced."], audio: ["A new reform has been introduced."] },
            { cells: ["Modal Passive", "надо / можно / следует сделать", "The reform must be carried out quickly."], audio: ["The reform must be carried out quickly."] },
            { cells: ["Modal Perfect Passive", "следовало сделать раньше (упрёк)", "The law should have been changed years ago."], audio: ["The law should have been changed years ago."] },
            { cells: ["Conditional Passive", "если бы…, то было бы…", "If the reform were carried out, taxes would be reduced."], audio: ["If the reform were carried out, taxes would be reduced."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) забывают be после модального: The law must passed → must be passed; 2) нарушают порядок слов: has been must → must be / must have been; 3) путают времена: The law was passed in 2020 (тогда) — The law has been passed, so it is in force now (результат сейчас). Пассив с инфинитивом: The reform is expected to be carried out soon. «Провести реформу» — to carry out / implement a reform.",
        ),
        list([
          "The new law on data protection was passed by parliament last month. — Новый закон о защите данных был принят парламентом в прошлом месяце.",
          "The reform must be carried out as soon as possible. — Реформу необходимо провести как можно скорее.",
          "Taxes have been raised twice since the new government came to power. — Налоги уже дважды повышали с тех пор, как пришло новое правительство.",
          "The bill will be discussed in parliament next week. — Законопроект будет обсуждаться в парламенте на следующей неделе.",
          "If the reform were implemented, healthcare would become more accessible. — Если бы реформу провели, здравоохранение стало бы доступнее.",
        ]),
        quiz(
          [
            q(
              "«The reform ___ by the end of this year at the latest». Выберите самую естественную пассивную форму со значением «должна быть проведена».",
              ["must carry out", "must be carried out", "must been carried out", "must have carried out"],
              1,
              "Модальный глагол + be + V3: must be carried out. Вариант must carry out — активный залог, must been — грамматически невозможно.",
            ),
            q(
              "«A new law on data protection ___ last month». Выберите правильную форму.",
              ["has passed", "was passed", "was passing", "were passed"],
              1,
              "Past Simple Passive: was + V3 (was passed). Подлежащее a new law в единственном числе, поэтому was, а не were.",
            ),
            q(
              "В чём ошибка в предложении «The new tax should be reduce as soon as possible»?",
              ["Нужно be → been.", "Нужно should → must.", "Нужно reduce → reduced (V3).", "Ошибки нет."],
              2,
              "В пассиве после be нужна третья форма глагола: should be reduced. Форма reduce — инфинитив без to, она здесь неуместна.",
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
          "~3 мин",
          "Перепиши предложения в пассиве, сохранив время и модальный глагол:\n1. Parliament passed the new law last week.\n2. The government must carry out the reform.\n3. They have already signed the agreement.\n4. The ministers are discussing the bill now.\n5. The president will sign the law tomorrow.",
          {
            answer:
              "1. The new law was passed by parliament last week.\n2. The reform must be carried out by the government.\n3. The agreement has already been signed.\n4. The bill is being discussed by the ministers now.\n5. The law will be signed by the president tomorrow.",
          },
        ),
        task(
          "speak-1",
          "Что нужно изменить в моей стране",
          "speak",
          "~2 мин",
          "Составь вслух 5 предложений о законах и реформах, которые, по твоему мнению, нужны. Используй пассив с модальными глаголами: should be, must be, ought to be, could be, has to be.",
          {
            audio: [
              "More money should be invested in public transport.",
              "The education system must be reformed as soon as possible.",
              "Taxes on small businesses ought to be reduced.",
              "A new law on data protection should be passed this year.",
              "If the healthcare reform were carried out, waiting times would be shorter.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о реформе",
          "check",
          "~3 мин",
          "В каждом предложении есть одна ошибка. Исправь её:\n1. The bill was discuss in parliament yesterday.\n2. The reform must carried out before the end of the year.\n3. New rules has been introduced to protect consumers.\n4. The law should been changed years ago.\n5. If the tax were reduced, people will spend more.",
          {
            answer:
              "1. The bill was discussed in parliament yesterday.\n2. The reform must be carried out before the end of the year.\n3. New rules have been introduced to protect consumers.\n4. The law should have been changed years ago.\n5. If the tax were reduced, people would spend more.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-06",
      title: "Мнение о политике и гражданская ответственность",
      summary:
        "Учимся корректно выражать мнение о политике, смягчать категоричные суждения, аргументировать и говорить о гражданской ответственности.",
      blocks: [
        p(
          "В разговоре о политике особенно важно уметь выразить личное мнение корректно и аргументированно. Фразы для мнения: In my opinion, / To my mind, / I strongly believe that…, I am convinced that…, I doubt whether…, It seems to me that…, I would argue that… Для аргументации: For example, / Moreover, / On the other hand, / Therefore. Гражданская ответственность (civic responsibility) включает умение интересоваться политикой (to take an interest in politics), голосовать на выборах, оставаться информированным (to stay informed), участвовать в общественной жизни (to take part in public life) и мирно выражать своё мнение.",
        ),
        table(
          ["Функция", "Фразы", "Пример"],
          [
            { cells: ["Мнение", "In my opinion, / I believe that", "In my opinion, every citizen should vote."], audio: ["In my opinion, every citizen should vote."] },
            { cells: ["Уверенность", "I am convinced that / I strongly believe", "I am convinced that voting is a civic duty."], audio: ["I am convinced that voting is a civic duty."] },
            { cells: ["Сомнение", "I doubt whether / I'm not sure that", "I doubt whether young people are interested in politics."], audio: ["I doubt whether young people are interested in politics."] },
            { cells: ["Аргумент", "For example, / Moreover, / What is more", "For example, young people pay taxes too."], audio: ["For example, young people pay taxes too."] },
            { cells: ["Контраст", "However, / On the other hand", "However, some people do not trust politicians."], audio: ["However, some people do not trust politicians."] },
            { cells: ["Вывод", "Therefore, / All in all", "Therefore, we should take part in public life."], audio: ["Therefore, we should take part in public life."] },
          ],
        ),
        note(
          "Не пиши в эссе «I think that politicians are all bad» — это слишком категорично и бедно. Смягчай и аргументируй: Some politicians break their promises, so many people distrust them. После In my opinion запятая обычно ставится. Не путай to take part in (участвовать в чём-то) и to take place (происходить, проводиться): The election will take place in May. To take an interest in politics — интересоваться политикой.",
        ),
        list([
          "In my opinion, every citizen should take an interest in politics and vote in elections. — По моему мнению, каждый гражданин должен интересоваться политикой и голосовать на выборах.",
          "I doubt whether most young people trust traditional political parties. — Я сомневаюсь, что большинство молодых людей доверяют традиционным политическим партиям.",
          "Some politicians break their promises, so many people distrust them. — Некоторые политики нарушают обещания, поэтому многие им не доверяют.",
          "On the other hand, staying at home on election day does not solve any problems. — С другой стороны, если остаться дома в день выборов, никакие проблемы не решатся.",
          "Therefore, I believe that being informed and voting is a civic responsibility. — Поэтому я считаю, что быть информированным и голосовать — это гражданская ответственность.",
        ]),
        quiz(
          [
            q(
              "Ты хочешь вежливо выразить сомнение в том, что молодёжь интересуется политикой. Выбери лучшую фразу.",
              [
                "I am absolutely sure that young people never think about politics.",
                "I doubt whether most young people are really interested in politics.",
                "Politicians are bad, young people too.",
                "In my opinion doubt young people politics.",
              ],
              1,
              "I doubt whether… — вежливая и грамотная форма сомнения. Вариант с absolutely sure — слишком категоричное утверждение, а два оставшихся варианта грамматически неверны.",
            ),
            q(
              "«Citizens should ___ an interest in politics and vote in elections». Выбери правильный глагол.",
              ["make", "do", "take", "give"],
              2,
              "Устойчивое сочетание: to take an interest in something — интересоваться чем-то.",
            ),
            q(
              "Какая фраза лучше всего подойдёт для вывода в эссе о гражданской ответственности?",
              [
                "First of all, I want to say that…",
                "For example, in 2019 in one small city…",
                "And also I think that it is interesting.",
                "Therefore, taking part in public life is both a right and a responsibility.",
              ],
              3,
              "Therefore вводит вывод. First of all — начало перечисления, for example — пример, and also — слабое добавление без итога.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Моё мнение: нужно ли участвовать в общественной жизни",
          "write",
          "~4 мин",
          "Напиши 6–7 предложений на тему «Should every citizen take part in public life?». Используй не меньше трёх фраз для выражения мнения, один контраст (however / on the other hand) и вывод (therefore / all in all).",
          {
            answer:
              "Образец: In my opinion, every citizen should take an interest in politics and vote in elections. I strongly believe that staying at home on election day does not solve any problems. For example, if young people do not vote, politicians will not care about education and jobs for the young. However, some people do not trust politicians because they often break their promises. I doubt whether one vote can change everything, but it is still a step towards change. Therefore, taking part in public life is both a right and a responsibility.",
          },
        ),
        task(
          "speak-1",
          "Мнение вслух: три аргумента",
          "speak",
          "~2 мин",
          "Вырази вслух своё мнение по одному из вопросов и приведи три аргумента с примерами. Используй фразы из таблицы. Опирайся на образец.",
          {
            audio: [
              "In my opinion, every citizen should vote, because elections decide the future of our schools and hospitals.",
              "I am convinced that young people should take an interest in politics, since decisions about education are made by politicians.",
              "For example, if students do not vote, nobody will pay attention to their problems.",
              "However, some people do not vote because they do not trust any candidate.",
              "Therefore, we should stay informed and take part in public life.",
            ],
          },
        ),
        task(
          "listen-1",
          "Мнение, сомнение или контраст?",
          "listen",
          "~2 мин",
          "Послушай четыре предложения и определи, какую функцию выполняет каждое из них: выражение мнения, уверенность, сомнение или контраст.",
          {
            audio: [
              "In my opinion, every citizen should vote in elections.",
              "I am convinced that voting is a civic duty.",
              "I doubt whether one vote can really change anything.",
              "Some politicians keep their promises. However, many people do not trust them.",
            ],
            answer: "1. Выражение мнения (In my opinion…).\n2. Уверенность (I am convinced that…).\n3. Сомнение (I doubt whether…).\n4. Контраст (However…).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-07",
      title: "Косвенная речь: передаём заявления политиков",
      summary:
        "Учимся пересказывать слова политиков: сдвиг времён, указатели времени, глаголы say / tell / announce / promise / claim и вопросы в косвенной речи.",
      blocks: [
        p(
          "Чтобы передать слова политиков, используем косвенную речь (reported speech). Если глагол ввода стоит в прошлом (said, announced, promised, claimed, admitted, warned), времена сдвигаются назад: will → would, is → was, are → were, can → could, have → had, Past Simple → Past Perfect. The minister announced that taxes would be reduced the following year. He promised that new jobs would be created.",
        ),
        table(
          ["Прямая речь", "Косвенная речь", "Пример"],
          [
            { cells: ["«Taxes will be reduced next year.»", "would be reduced", "The minister announced that taxes would be reduced the following year."], audio: ["The minister announced that taxes would be reduced the following year."] },
            { cells: ["«We are creating new jobs.»", "they were creating", "He said that they were creating new jobs."], audio: ["He said that they were creating new jobs."] },
            { cells: ["«We have already invested $2 million.»", "had already invested", "She claimed that the government had already invested $2 million."], audio: ["She claimed that the government had already invested $2 million."] },
            { cells: ["«I can promise you a better future.»", "he could promise", "The candidate promised that he could deliver a better future."] },
            { cells: ["«We won't raise taxes.»", "wouldn't raise", "The party said it wouldn't raise taxes."], audio: ["The party said it wouldn't raise taxes."] },
            { cells: ["«Will the government raise taxes?»", "asked whether / if … would", "The reporter asked whether the government would raise taxes."], audio: ["The reporter asked whether the government would raise taxes."] },
          ],
        ),
        note(
          "Важные правила: 1) said that… — без адресата; told reporters that… — с адресатом (told требует объект без предлога to); 2) указатели времени меняются: now → then, today → that day, tomorrow → the following day, next year → the following year, last month → the previous month; 3) вопросы в косвенной речи — прямой порядок слов, без вспомогательного do, с if / whether или вопросительным словом: He asked whether taxes would be raised (не He asked would taxes be raised).",
        ),
        list([
          "The minister announced that taxes would be reduced next year. — Министр объявил, что налоги будут снижены в следующем году.",
          "He promised that new jobs would be created. — Он пообещал, что будут созданы новые рабочие места.",
          "The party said it wouldn't raise taxes. — Партия заявила, что не будет повышать налоги.",
          "The reporter asked the president whether he had voted for the reform. — Журналист спросил президента, голосовал ли он за реформу.",
          "The opposition claimed that the government had broken its promises. — Оппозиция утверждала, что правительство нарушило свои обещания.",
        ]),
        quiz(
          [
            q(
              "Министр сказал: «We will cut taxes next year». Выбери правильную косвенную речь.",
              [
                "The minister announced that the government will cut taxes next year.",
                "The minister announced that the government would cut taxes the following week.",
                "The minister announced that the government would cut taxes the following year.",
                "The minister announced that the government cut taxes the following year.",
              ],
              2,
              "will → would, next year → the following year. Вариант со словом week искажает смысл (the following week), а вариант без would грамматически неверен.",
            ),
            q(
              "«The minister ___ reporters that the reform had already been carried out». Выбери правильный глагол ввода.",
              ["said", "spoke", "asked", "told"],
              3,
              "told употребляется с адресатом без предлога: told reporters that… А say требует to перед адресатом: said to reporters that…",
            ),
            q(
              "Репортёр задал вопрос: «Will the government raise taxes?» Передай это в косвенной речи.",
              [
                "The reporter asked whether the government would raise taxes.",
                "The reporter asked will the government raise taxes.",
                "The reporter asked did the government raise taxes.",
                "The reporter asked whether the government will raise taxes.",
              ],
              0,
              "В косвенном вопросе — прямой порядок слов, whether и сдвиг will → would: asked whether the government would raise taxes.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай заявления политиков в косвенной речи",
          "write",
          "~3 мин",
          "Перепиши предложения в косвенной речи, начиная с указанных слов:\n1. «We will build a new hospital here,» the minister said. → The minister announced that…\n2. «We have already reduced unemployment,» the prime minister claimed. → The prime minister claimed that…\n3. «I can promise you lower taxes,» the candidate said. → The candidate promised that…\n4. «Did you vote in the last election?» the journalist asked me. → The journalist asked me whether…\n5. «The reform won't cost taxpayers anything,» the government said. → The government said that…",
          {
            answer:
              "1. The minister announced that they would build a new hospital there.\n2. The prime minister claimed that they had already reduced unemployment.\n3. The candidate promised that he / she could promise lower taxes. (Лучше: The candidate promised lower taxes / promised that taxes would be lower.)\n4. The journalist asked me whether I had voted in the last election.\n5. The government said that the reform wouldn't cost taxpayers anything.",
          },
        ),
        task(
          "speak-1",
          "Перескажи новость",
          "speak",
          "~2 мин",
          "Послушай три коротких заявления и передай каждое в косвенной речи вслух, начиная с The minister said that… / The candidate promised that… / The reporter asked whether…",
          {
            audio: [
              "We will create ten thousand new jobs in the next two years.",
              "I have always supported small businesses, and I will cut their taxes.",
              "Will the government accept the new law on data protection?",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в косвенной речи",
          "check",
          "~3 мин",
          "В каждом предложении есть одна ошибка. Исправь её:\n1. The minister said to reporters that taxes will be reduced.\n2. The candidate promised that new schools would built.\n3. The journalist asked me did I vote in the election.\n4. She said that she has already signed the agreement.\n5. He told that the reform was necessary.",
          {
            answer:
              "1. The minister told reporters that taxes would be reduced.\n2. The candidate promised that new schools would be built.\n3. The journalist asked me whether I had voted in the election.\n4. She said that she had already signed the agreement.\n5. He said that the reform was necessary.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-08",
      title: "Пишу обращение к депутату или в редакцию (7–8 предложений)",
      summary:
        "Осваиваем структуру и формальный стиль обращения к депутату или письма в редакцию: тема, проблема, аргументы, предложение, просьба и вежливое завершение.",
      blocks: [
        p(
          "Обращение к депутату (a letter to an MP) или письмо в редакцию (a letter to the editor) строятся по-разному. Депутату пишут формальное письмо с просьбой о действии: Dear Mr Ivanov, I am writing to express my concern about… Письмо в редакцию — публичный отклик на проблему: I am writing to share my views on… Объём — 7–8 предложений: тема, проблема и её последствия, что уже делается, ваше предложение, просьба о поддержке, заключение.",
        ),
        list(
          [
            "1) Обращение и тема: Dear Mr Ivanov, I am writing to express my concern about the lack of sports facilities in our district.",
            "2) Проблема: There is only one small playground, and it is always crowded.",
            "3) Последствия: As a result, teenagers have nowhere to go after school.",
            "4) Аргументы: Moreover, sport is important for health and helps young people stay away from trouble.",
            "5) Предложение: I would like to suggest that the council consider building a new sports ground in Park Street.",
            "6) Просьба: I would be grateful if you could raise this issue at the next council meeting.",
            "7) Заключение: I look forward to hearing from you. Yours sincerely, …",
          ],
          true,
        ),
        table(
          ["Часть письма", "Фразы для депутата", "Фразы для редакции"],
          [
            { cells: ["Начало", "Dear Mr Ivanov, / Dear Sir or Madam,", "Dear Editor, / Sir,"], audio: ["Dear Mr Ivanov,"] },
            { cells: ["Цель", "I am writing to express my concern about…", "I am writing to comment on…"], audio: ["I am writing to express my concern about the lack of sports facilities."] },
            { cells: ["Аргументы", "Moreover, / In addition, / As a result,", "According to…, / In my opinion,…"], audio: ["Moreover, sport is important for health."] },
            { cells: ["Просьба", "I would be grateful if you could…", "I hope the newspaper will pay attention to…"], audio: ["I would be grateful if you could raise this issue at the next meeting."] },
            { cells: ["Концовка", "I look forward to hearing from you.", "Yours faithfully, / Yours sincerely,"], audio: ["I look forward to hearing from you."] },
          ],
        ),
        note(
          "Формальные правила: Dear Mr Ivanov — без имени (не «Dear Mr Ivanov Sergey»); Yours sincerely — если обращаешься по имени (Dear Mr Ivanov), Yours faithfully — если Dear Sir or Madam. Не используй сокращения (don't, I'd, it's) — пиши do not, I would, it is. «Я хотел бы, чтобы вы…» — I would like you to… или I would be grateful if you could… (не I would like that you…). После I look forward to нужен -ing: I look forward to hearing from you.",
        ),
        quiz(
          [
            q(
              "Ты пишешь письмо депутату, обращаясь по имени и фамилии (Dear Mr Ivanov). Какое завершение подходит?",
              ["Yours faithfully,", "Yours friend,", "Best wishes, dear Mr Ivanov.", "Yours sincerely,"],
              3,
              "Yours sincerely — если известно имя адресата (Dear Mr Ivanov). Yours faithfully — если Dear Sir or Madam.",
            ),
            q(
              "Какое предложение лучше всего выразит вежливую просьбу в письме депутату?",
              [
                "I would be grateful if you could raise this issue at the next meeting.",
                "Please to raise this issue at the next meeting.",
                "I want you raise this issue at the next meeting.",
                "Raise this issue now, please.",
              ],
              0,
              "Формальная вежливая просьба: I would be grateful if you could + инфинитив. Остальные варианты либо грамматически неверны, либо слишком резки.",
            ),
            q(
              "В обращении к депутату нужно описать проблему. Выбери формальное предложение без разговорных сокращений.",
              [
                "There's only one playground and it's always full of kids.",
                "There is only one playground in the area, and it is always crowded.",
                "Only one playground, and it's always crowded.",
                "We've got a problem with playgrounds.",
              ],
              1,
              "В формальном письме избегают сокращений (there's, it's, we've) и неполных предложений.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши обращение к депутату (7–8 предложений)",
          "write",
          "~5 мин",
          "Напиши формальное обращение к депутату (Dear Mr Ivanov / Dear Ms Petrova) о проблеме в твоём районе: нехватка спортивных площадок, плохое освещение улиц, мало автобусных маршрутов — выбери одно. Следуй плану урока: тема → проблема → последствия → аргументы → предложение → просьба → заключение. Без сокращений, 7–8 предложений.",
          {
            answer:
              "Образец: Dear Mr Ivanov, I am writing to express my concern about the lack of sports facilities in our district. There is only one small playground, and it is always crowded. As a result, teenagers have nowhere to go after school. Moreover, sport is important for health and helps young people stay away from trouble. I would like to suggest that the council consider building a new sports ground in Park Street. I would be grateful if you could raise this issue at the next council meeting. I look forward to hearing from you. Yours sincerely, Alexey Smirnov.",
          },
        ),
        task(
          "speak-1",
          "Прочитай письмо вслух",
          "speak",
          "~2 мин",
          "Прочитай своё обращение вслух, как на официальной встрече. Соблюдай паузы после вводных фраз (Moreover, / As a result, / I would be grateful if…) и произноси формальные фразы уверенно. Опирайся на образец.",
          {
            audio: [
              "I am writing to express my concern about the lack of sports facilities in our district.",
              "As a result, teenagers have nowhere to go after school.",
              "I would like to suggest that the council consider building a new sports ground.",
              "I would be grateful if you could raise this issue at the next council meeting.",
              "I look forward to hearing from you.",
            ],
          },
        ),
        task(
          "check-1",
          "Приведи письмо в формальный стиль",
          "check",
          "~2 мин",
          "Замени разговорные и неверные формы на формальные:\n1. Hi Mr Ivanov, I wanna say that our park is really bad.\n2. I would like that you fix the problem.\n3. I'm writing because the streets aren't safe.\n4. Please to do something about it.\n5. I'm looking forward to hear from you.",
          {
            answer:
              "1. Dear Mr Ivanov, I am writing to express my concern about the state of our park.\n2. I would like you to solve this problem. / I would be grateful if you could solve this problem.\n3. I am writing because the streets are not safe.\n4. Please do something about it. / I would be grateful if you could take action.\n5. I look forward to hearing from you.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-politics-government-09",
      title: "Дискуссия: нужно ли снижать возраст для голосования?",
      summary:
        "Участвуем в дискуссии о снижении возраста для голосования до 16 лет: учимся соглашаться, вежливо возражать, приводить аргументы и уточнять.",
      blocks: [
        p(
          "Дискуссия о снижении возраста для голосования (to lower the voting age to 16) требует умения соглашаться, возражать и приводить аргументы. Аргументы «за»: if sixteen-year-olds can work and pay taxes, they should have a say in how the country is run; young people are affected by decisions about education and the environment; early voting habits last a lifetime. Аргументы «против»: sixteen-year-olds may not be mature enough; they lack experience and can be easily influenced; many of them are not interested in politics yet.",
        ),
        table(
          ["Функция", "Фразы", "Пример"],
          [
            { cells: ["Согласие", "I couldn't agree more. / That's a fair point.", "That's a fair point, but are sixteen-year-olds really ready?"], audio: ["That's a fair point, but are sixteen-year-olds really ready?"] },
            { cells: ["Вежливое возражение", "I'm afraid I disagree. / I see your point, but…", "I see your point, but voting requires responsibility."], audio: ["I see your point, but voting requires responsibility."] },
            { cells: ["Аргумент", "First of all, / What is more, / For example", "First of all, sixteen-year-olds pay taxes on their part-time jobs."], audio: ["First of all, sixteen-year-olds pay taxes on their part-time jobs."] },
            { cells: ["Уточнение", "What exactly do you mean by…? / Could you give an example?", "What do you mean by «mature enough»?"], audio: ["What do you mean by «mature enough»?"] },
            { cells: ["Вывод", "So, / To sum up, / In conclusion", "To sum up, perhaps we should teach politics at school first."], audio: ["To sum up, perhaps we should teach politics at school first."] },
          ],
        ),
        note(
          "В дискуссии не перебивай и не нападай на личность: критикуй аргумент, а не человека (That's a weak argument, а не You're stupid). Используй смягчённые формы: I'm not sure that's quite true; I'd say that…; Perhaps, but… Вежливое несогласие: I'm afraid I don't quite agree (не I don't agree with you at all — звучит резко). На вопрос о возрасте голосования отвечай по существу: Should the voting age be lowered to sixteen? — I'd say no, not until schools teach politics properly.",
        ),
        list([
          "— I think sixteen-year-olds should be allowed to vote. — I'm not sure. Are they mature enough to make such decisions?",
          "— But they can already work and pay taxes. Why shouldn't they vote? — That's a fair point, but paying taxes is different from choosing a government.",
          "— Still, young people are affected by decisions about education and the environment. — I see your point, but maybe schools should teach politics better first.",
          "— What exactly do you mean by «mature enough»? — I mean being able to understand different opinions and think about the future.",
          "— To sum up, we all want young people to be responsible citizens. The real question is how to prepare them for that.",
        ]),
        quiz(
          [
            q(
              "В дискуссии собеседник говорит: «Sixteen-year-olds already pay taxes, so they should vote». Как вежливо возразить и продолжить разговор?",
              [
                "That's a fair point, but paying taxes is not the same as choosing a government.",
                "You are completely wrong, you know nothing about it.",
                "Yes, I agree with everything you say.",
                "Taxes are a boring topic, let's talk about something else.",
              ],
              0,
              "Вежливое возражение признаёт сильную сторону («That's a fair point, but…») и противопоставляет свой аргумент. Остальные реплики либо агрессивны, либо не по существу.",
            ),
            q(
              "Какую функцию выполняет фраза «I'm not sure that's quite true» в дискуссии?",
              ["Просьбу повторить", "Вежливое несогласие", "Приглашение к разговору", "Полное согласие"],
              1,
              "I'm not sure that's quite true — мягкая форма несогласия, которая не звучит грубо.",
            ),
            q(
              "Какой аргумент поддерживает снижение возраста для голосования до 16 лет?",
              [
                "Sixteen-year-olds have no experience of adult life.",
                "Most teenagers are not interested in politics at all.",
                "Young people will live with today's decisions for much longer than older voters.",
                "Teenagers can be easily influenced by their friends.",
              ],
              2,
              "Аргумент о том, что решения сегодняшнего дня будут влиять на молодых дольше, чем на старших, — довод в пользу снижения возраста. Остальные три — аргументы «против».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Тезисы для дискуссии",
          "write",
          "~4 мин",
          "Составь таблицу аргументов «за» и «против» снижения возраста для голосования до 16 лет (по 2–3 аргумента с каждой стороны) и напиши 2 реплики: одна начинает разговор, вторая вежливо возражает.",
          {
            answer:
              "For: Sixteen-year-olds pay taxes and can work, so they should have a say. They live with today's decisions for longer. Young people are directly affected by decisions about education and climate.\nAgainst: Many sixteen-year-olds are not mature enough. They may be easily influenced by others. They lack experience of adult life.\nОбразец реплик: — I think sixteen-year-olds should be allowed to vote. — I'm not sure. Are they mature enough to make such decisions? → Вежливое возражение дано в виде уточняющего вопроса: I'm not sure. Are they mature enough…?",
          },
        ),
        task(
          "speak-1",
          "Ролевая дискуссия: 5–6 реплик",
          "speak",
          "~3 мин",
          "Разыграй вслух дискуссию с воображаемым собеседником (5–6 реплик): один защищает снижение возраста, другой возражает. Используй фразы из таблицы: I see your point, but…, What exactly do you mean by…?, To sum up…",
          {
            audio: [
              "I think sixteen-year-olds should be allowed to vote.",
              "I'm not sure. Are they mature enough to make such decisions?",
              "But they can already work and pay taxes. Why shouldn't they vote?",
              "That's a fair point, but paying taxes is different from choosing a government.",
              "Still, young people are affected by decisions about education and the environment.",
              "I see your point, but maybe schools should teach politics better before we lower the voting age.",
            ],
          },
        ),
        task(
          "listen-1",
          "Согласие, возражение или уточнение?",
          "listen",
          "~2 мин",
          "Послушай четыре реплики из дискуссии и определи, что делает говорящий: соглашается, вежливо возражает, уточняет смысл или подводит итог.",
          {
            audio: [
              "That's a fair point, but paying taxes is not the same as choosing a government.",
              "What exactly do you mean by «mature enough»?",
              "To sum up, we should prepare young people before we give them the vote.",
              "I couldn't agree more: if they pay taxes, they should vote.",
            ],
            answer: "1. Вежливое возражение (That's a fair point, but…).\n2. Уточнение смысла (What exactly do you mean by…?).\n3. Итог (To sum up…).\n4. Согласие (I couldn't agree more…).",
          },
        ),
      ],
    },
  ],
};
