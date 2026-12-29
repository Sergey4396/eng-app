// Урок B2.2 · Тема «Поколения: отцы и дети» (generations).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const GENERATIONS_LESSON: CourseLesson = {
  slug: "generations",
  title: "Поколения: отцы и дети",
  subtitle:
    "Говорим о разных поколениях, разрыве между отцами и детьми, воспитании и взрослении, влиянии семьи и сверстников — учимся передавать чужие слова и спорить о поколениях.",
  sections: [
    {
      itemId: "b2b-generations-01",
      title: "Представители разных поколений и их особенности",
      summary:
        "Учимся называть представителей разных поколений и рассказывать об их особенностях.",
      blocks: [
        p(
          "Поколения в англоязычной культуре принято делить на группы. Baby boomers — люди, родившиеся примерно в 1946–1964 годах, когда после войны резко выросла рождаемость (baby boom). Millennials, или Generation Y, родились примерно в 1981–1996 годах. Generation Z (сокращённо Gen Z) — те, кто родился примерно с 1997 по 2012 год и не знает мира без интернета. В повседневной речи также используют слова teenagers (13–19 лет), young people, middle-aged people (люди среднего возраста), the elderly и вежливое senior citizens. Сегодняшние молодые люди — digital natives, «цифровые аборигены», а их бабушки и дедушки иногда с трудом осваивают новые технологии.",
        ),
        table(
          ["Кого называем", "Кто это", "Пример"],
          [
            {
              cells: ["baby boomers", "родившиеся в 1946–1964 гг.", "Baby boomers grew up without smartphones and often prefer phone calls to messages."],
              audio: ["Baby boomers grew up without smartphones and often prefer phone calls to messages."],
            },
            {
              cells: ["millennials (Generation Y)", "родившиеся примерно в 1981–1996 гг.", "Many millennials entered the job market during the crisis of 2008."],
              audio: ["Many millennials entered the job market during the crisis of 2008."],
            },
            {
              cells: ["Generation Z (Gen Z)", "родившиеся примерно с 1997 по 2012 г.", "Generation Z has never known a world without the internet."],
              audio: ["Generation Z has never known a world without the internet."],
            },
            {
              cells: ["digital natives", "выросшие с интернетом и гаджетами", "Today's students are digital natives, but they still need to learn to check information."],
              audio: ["Today's students are digital natives, but they still need to learn to check information."],
            },
            {
              cells: ["middle-aged people", "люди среднего возраста", "Middle-aged people often care for both their children and their ageing parents."],
              audio: ["Middle-aged people often care for both their children and their ageing parents."],
            },
            {
              cells: ["the elderly / senior citizens", "пожилые люди (вежливо)", "Many museums offer free entry to senior citizens."],
              audio: ["Many museums offer free entry to senior citizens."],
            },
          ],
        ),
        note(
          "Слово generation в значении «поколение» лучше использовать в устойчивых сочетаниях: Generation Z, Generation Y, the older generation, the younger generation, generation gap. Слово youth («молодёжь») может согласовываться с глаголом во множественном числе: Youth today are more aware of global problems. The elderly — собирательное выражение, поэтому глагол после него тоже во множественном числе: The elderly need support.",
        ),
        list([
          "Baby boomers are often described as hard-working and loyal to their employers.",
          "Millennials are sometimes called the «burnout generation» because they change jobs more often.",
          "Generation Z grew up with social media, so they are used to sharing their lives online.",
          "My grandparents are in their seventies, but they are not typical senior citizens: they travel and use smartphones.",
          "Middle-aged people often feel squeezed between caring for children and looking after elderly parents.",
        ]),
        quiz(
          [
            q(
              "В статье о разных поколениях сказано: «___ are people born roughly between 1946 and 1964, when birth rates rose sharply after the war». О каком поколении идёт речь?",
              ["Teenagers", "Baby boomers", "Generation Z", "Millennials"],
              1,
              "Беби-бумеры — люди, родившиеся в период послевоенного бума рождаемости (baby boom), примерно в 1946–1964 годах.",
            ),
            q(
              "Учитель говорит: «My students are ___: they have never lived without a smartphone or the internet». Какое выражение точнее всего описывает детей, выросших с технологиями?",
              ["middle-aged people", "baby boomers", "digital natives", "senior citizens"],
              2,
              "Digital natives — «цифровые аборигены», люди, выросшие с интернетом и гаджетами.",
            ),
            q(
              "В объявлении музея написано: «Free entry for ___ every Wednesday». Какой вариант звучит наиболее вежливо и уместно в официальном тексте?",
              ["senior citizens", "the old people", "old persons", "the elderly people"],
              0,
              "Senior citizens — вежливое, нейтральное обозначение людей старшего возраста, уместное в объявлениях. Остальные варианты звучат некорректно.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Кто есть кто в твоей семье",
          "write",
          "~3 мин",
          "Определи, к какой группе относится каждый человек, и запиши ответы: baby boomers, millennials, Generation Z, digital native, middle-aged.\n1. My cousin was born in 2005 and has never known life without the internet. ___\n2. My grandmother was born in 1952, when the country was recovering after the war. ___\n3. My parents were born in 1985 and got their first jobs during the financial crisis. ___\n4. My uncle is 48 and looks after both his children and his parents. ___\n5. My little brother grew up with tablets and Wi-Fi, so he is a typical ___ (two words).",
          {
            answer:
              "1. Generation Z\n2. baby boomers\n3. millennials\n4. middle-aged\n5. digital native",
          },
        ),
        task(
          "speak-1",
          "Портрет поколения",
          "speak",
          "~2 мин",
          "Опиши вслух одно из поколений (baby boomers, millennials или Generation Z): когда его представители родились, какие технологии их окружали и какие черты им приписывают. Используй выражения are often described as, are sometimes called, grew up with.",
          {
            audio: [
              "Baby boomers are often described as hard-working and loyal.",
              "Generation Z grew up with smartphones and social media.",
              "Millennials are sometimes called the burnout generation.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о поколениях",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The elderly needs more care from the state.\n2. My father is a typical baby boomer, he born in 1960.\n3. Generation Z are often called digital native.\n4. Middle-aged people is often busy with their careers and families.",
          {
            answer:
              "1. The elderly need more care from the state.\n2. My father is a typical baby boomer; he was born in 1960.\n3. Generation Z are often called digital natives.\n4. Middle-aged people are often busy with their careers and families.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-02",
      title: "Конфликт поколений и его причины",
      summary:
        "Говорим о разрыве между поколениями и его причинах: разные ценности, технологии, привычки и опыт.",
      blocks: [
        p(
          "Generation gap — разрыв между поколениями, и он появляется, когда у старших и младших разные ценности, привычки, темп жизни и опыт. Причины: технологии (старшие «не понимают» новых приложений и сленга), разные ценности (свобода и независимость против стабильности и традиций), разные представления о работе, семье и деньгах. Для описания конфликта нужны глаголы to clash (with somebody over something), to argue, to disagree, to rebel against, to grow apart, to see eye to eye и существительные generation gap, clash, conflict, misunderstanding, difference.",
        ),
        table(
          ["Причина конфликта", "Как сказать", "Пример"],
          [
            {
              cells: ["Технологии", "to keep up with the times, to struggle with technology", "Older people sometimes struggle with new apps, while teenagers find them obvious."],
              audio: ["Older people sometimes struggle with new apps, while teenagers find them obvious."],
            },
            {
              cells: ["Ценности", "different values, to see eye to eye", "Young and old people often do not see eye to eye on family or career."],
              audio: ["Young and old people often do not see eye to eye on family or career."],
            },
            {
              cells: ["Стиль воспитания", "strict parents, permissive parents", "Parents and children clash over rules, curfews and pocket money."],
              audio: ["Parents and children clash over rules, curfews and pocket money."],
            },
            {
              cells: ["Образ жизни", "to grow apart, to lose touch", "Families sometimes grow apart because they live in different cities."],
              audio: ["Families sometimes grow apart because they live in different cities."],
            },
            {
              cells: ["Стереотипы", "to stereotype, prejudice against young people", "Adults often complain that the younger generation is lazy."],
              audio: ["Adults often complain that the younger generation is lazy."],
            },
            {
              cells: ["Реакция молодых", "to rebel against something", "Teenagers may rebel against their parents' values to prove their independence."],
              audio: ["Teenagers may rebel against their parents' values to prove their independence."],
            },
          ],
        ),
        note(
          "Для описания конфликта используем предлоги: to clash with somebody over something, to argue with somebody about something, to disagree with somebody on / about something, to rebel against somebody / something, to complain about something. Сравни: They argue about money (спорят о деньгах) — They argue with their parents (спорят со своими родителями). После clash over сразу ставим предмет спора: They clash over rules.",
        ),
        list([
          "The generation gap often appears because young and old people have different values and habits.",
          "Teenagers often clash with their parents over rules and freedom.",
          "Grandparents sometimes struggle to keep up with new technology, and young people lack patience.",
          "Many young people rebel against traditional values and choose their own way of life.",
          "However, older and younger family members usually find common ground in moments that matter.",
        ]),
        quiz(
          [
            q(
              "В эссе о конфликте поколений сказано: «Young people and their parents often ___ over what time they should come home». Выбери глагол, который точнее всего опишет спор с родителями.",
              ["bond", "care", "pass down", "clash"],
              3,
              "Clash over something — сталкиваться, спорить из-за чего-либо. Bond — сближаться, care — заботиться.",
            ),
            q(
              "В статье о разрыве поколений: «Older people sometimes find it hard to ___ with the times». Какое выражение значит «идти в ногу со временем»?",
              ["catch up", "put up", "keep up", "give up"],
              2,
              "Keep up with the times — идти в ногу со временем. Give up — сдаваться, catch up — догонять, put up with — мириться.",
            ),
            q(
              "В разговоре о семье: «My brother and I don't always ___ on how to spend holidays with our parents». Выбери правильный вариант.",
              ["see eye to ear", "look eye to eye", "see eye with eye", "see eye to eye"],
              3,
              "Устойчивое выражение to see eye to eye — сходиться во взглядах, понимать друг друга.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Причины конфликта поколений",
          "write",
          "~3 мин",
          "Допиши предложения, используя слова clash, rebel, see eye to eye, grow apart, keep up with the times. При необходимости меняй форму глаголов.\n1. Teenagers often ___ with their parents over their clothes and music.\n2. My grandparents try to ___ with the times, and they have recently bought a tablet.\n3. Some young people ___ against their parents' values simply to prove that they are independent.\n4. My uncle and I don't always ___ on politics, but we still respect each other.\n5. After the move, the cousins slowly ___ apart.",
          {
            answer: "1. clash\n2. keep up\n3. rebel\n4. see eye to eye\n5. grew",
          },
        ),
        task(
          "speak-1",
          "Почему мы не понимаем друг друга",
          "speak",
          "~2 мин",
          "Назови три причины конфликта поколений в твоей семье или стране и проиллюстрируй их примерами. Используй выражения generation gap, to clash over, to see eye to eye, to keep up with the times.",
          {
            audio: [
              "The main reason for the generation gap in my family is technology.",
              "My parents and I sometimes clash over the time I spend online.",
              "We don't always see eye to eye, but we usually find common ground.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о конфликте поколений",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My sister often clashes to her parents over her freedom.\n2. Young people often rebel against of the rules of the older generation.\n3. We don't see eye to eye with this question.\n4. My grandparents find it difficult to keep up the times.",
          {
            answer:
              "1. My sister often clashes with her parents over her freedom.\n2. Young people often rebel against the rules of the older generation.\n3. We don't see eye to eye on this question.\n4. My grandparents find it difficult to keep up with the times.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-03",
      title: "Воспитание и взросление: upbringing, parenting, adulthood",
      summary: "Учимся говорить о воспитании, правилах в семье и взрослении.",
      blocks: [
        p(
          "Upbringing (воспитание) — это то, как семья растит ребёнка, какие ценности и правила ему прививает. Глагол to bring up (somebody) значит «воспитывать, растить»: She was brought up by her grandparents. Parenting — родительство, стиль воспитания: strict parents (строгие родители) или permissive parents (родители, которые всё позволяют). Взросление — путь к adulthood (взрослой жизни): to grow up, to become independent, to take responsibility, to leave home, to make your own decisions. Полезные сочетания: a strict upbringing, a sheltered upbringing, to set rules, to set an example, to support somebody.",
        ),
        table(
          ["Этап / понятие", "Полезные выражения", "Пример"],
          [
            {
              cells: ["Воспитание", "upbringing, to bring up somebody, a strict upbringing", "My parents brought me up to be independent."],
              audio: ["My parents brought me up to be independent."],
            },
            {
              cells: ["Родительство", "parenting, parenting style, strict / permissive parents", "Modern parenting is a balance between freedom and rules."],
              audio: ["Modern parenting is a balance between freedom and rules."],
            },
            {
              cells: ["Правила", "to set rules, to set an example, to have rules about", "Our parents set clear rules but also let us make our own decisions."],
              audio: ["Our parents set clear rules but also let us make our own decisions."],
            },
            {
              cells: ["Взросление", "to grow up, to become independent, to take responsibility", "Young people today often take longer to become independent."],
              audio: ["Young people today often take longer to become independent."],
            },
            {
              cells: ["Самостоятельность", "to leave home, to make your own decisions, to stand on your own feet", "It took me a few years to learn to stand on my own feet."],
              audio: ["It took me a few years to learn to stand on my own feet."],
            },
            {
              cells: ["Поддержка", "to support somebody, to look up to somebody", "Children need parents who support them and set an example."],
              audio: ["Children need parents who support them and set an example."],
            },
          ],
        ),
        note(
          "Не переводи русское «воспитывать» одним словом: to bring up — растить в семье, to raise — тоже «растить» (raise children), to educate — давать образование. В пассиве: I was brought up in a small town (не I was grown up…). Grow up — расти, взрослеть (о самом человеке): I grew up in Moscow. Raise — растить кого-то: My parents raised three children.",
        ),
        list([
          "She was brought up by her grandparents in a village near the sea.",
          "Parents should set an example: children learn by copying adults.",
          "Children need parents who support them and set an example.",
          "Young people today take longer to become independent: many live with their parents into their thirties.",
          "It took me a few years to learn to stand on my own feet.",
        ]),
        quiz(
          [
            q(
              "В сочинении о воспитании: «My parents ___ me up to be honest and hard-working». Какое слово заполнит пропуск?",
              ["grew", "brought", "grown", "raised"],
              1,
              "to bring up — воспитывать, растить; форма Past Simple — brought. Grow up не употребляется с дополнением (grow up — расти самому).",
            ),
            q(
              "В статье о молодёжи: «More and more young people stay with their parents until their thirties because it takes longer to become ___». Выбери слово, которое значит «самостоятельный».",
              ["independent", "dependent", "experienced", "confident"],
              0,
              "Independent — самостоятельный. Dependent — зависимый; это антоним.",
            ),
            q(
              "В письме друга: «My parents were very ___ : they let me do whatever I wanted, so I never learned to follow rules». Какое слово точнее опишет такой стиль воспитания?",
              ["rebellious", "permissive", "strict", "protective"],
              1,
              "Permissive parents — родители, которые всё позволяют. Strict — строгие; rebellious — непокорный (о ребёнке).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Воспитание и взросление: вставь слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: upbringing, brought up, strict, permissive, independent, responsibility. При необходимости меняй форму.\n1. My grandparents were quite ___ : we had to be home by nine o'clock.\n2. My parents were rather ___ and rarely said no to me.\n3. She was ___ up in a small village in the north.\n4. A good education helps young people become ___.\n5. At eighteen, you have to take ___ for your own decisions.",
          {
            answer:
              "1. strict\n2. permissive\n3. brought\n4. independent\n5. responsibility",
          },
        ),
        task(
          "speak-1",
          "Моё воспитание",
          "speak",
          "~2 мин",
          "Расскажи вслух о своём воспитании: в какой семье ты вырос(ла), какие правила были, кто был строгим, а кто всё позволял. Используй to be brought up, strict / permissive parents, to set rules, to set an example, to become independent.",
          {
            audio: [
              "I was brought up in a family where honesty was very important.",
              "My parents were strict about school but permissive about hobbies.",
              "They always set an example of hard work.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о воспитании",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I was grown up by my grandparents.\n2. My parents raised up three children.\n3. Her parents never let she go out late.\n4. Children need parents who set a good example to them.",
          {
            answer:
              "1. I was brought up by my grandparents.\n2. My parents raised three children.\n3. Her parents never let her go out late.\n4. Children need parents who set a good example for them.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-04",
      title: "Влияние семьи и общества на молодёжь",
      summary:
        "Говорим о том, как семья, сверстники, школа и соцсети влияют на молодых людей.",
      blocks: [
        p(
          "На молодёжь влияет несколько сил. Семья закладывает ценности и привычки: parents set an example, family ties. Сверстники оказывают давление: teenagers want to fit in, so they follow the crowd and may take risks. Школа, СМИ и соцсети формируют представления о том, что модно и «нормально». Role models — люди, на которых хочется быть похожими (to look up to somebody). Полезные глаголы: to influence, to affect, to have an influence on / an effect on, to shape somebody's character, to have a positive / bad influence on, to encourage, to discourage.",
        ),
        table(
          ["Кто / что влияет", "Как сказать", "Пример"],
          [
            {
              cells: ["Семья", "family ties, to set an example, to shape somebody's character", "Family ties and shared traditions shape a child's character."],
              audio: ["Family ties and shared traditions shape a child's character."],
            },
            {
              cells: ["Сверстники", "peer pressure, peer group, to fit in, to follow the crowd", "Under peer pressure, teenagers may start smoking just to fit in."],
              audio: ["Under peer pressure, teenagers may start smoking just to fit in."],
            },
            {
              cells: ["Ролевые модели", "role model, to look up to somebody", "For many teenagers, an older sibling is a more important role model than a celebrity."],
              audio: ["For many teenagers, an older sibling is a more important role model than a celebrity."],
            },
            {
              cells: ["Школа и учителя", "to encourage, to discourage, to inspire", "Good teachers encourage pupils to ask questions and think for themselves."],
              audio: ["Good teachers encourage pupils to ask questions and think for themselves."],
            },
            {
              cells: ["Соцсети и СМИ", "to influence, to have an effect on", "Social media can have a strong influence on what young people consider fashionable."],
              audio: ["Social media can have a strong influence on what young people consider fashionable."],
            },
            {
              cells: ["Самостоятельность", "to make your own decisions, to take responsibility", "Parents should gradually let teenagers make their own decisions."],
              audio: ["Parents should gradually let teenagers make their own decisions."],
            },
          ],
        ),
        note(
          "Глагол to influence не требует предлога: Social media influences young people. А существительное influence требует предлога on: to have an influence on somebody. То же с effect: to affect somebody (без предлога) — to have an effect on somebody. Не путай: to affect — влиять (глагол), an effect — влияние, эффект (существительное).",
        ),
        list([
          "Parents and friends have a strong influence on teenagers.",
          "Peer pressure can make young people take risks they would never take alone.",
          "Many teenagers look up to influencers and athletes as role models.",
          "A good coach can encourage a shy teenager to believe in themselves.",
          "Family ties and a safe home give young people the confidence to become independent.",
        ]),
        quiz(
          [
            q(
              "В докладе о молодёжи сказано: «Teenagers often start smoking just to ___ in with their friends». Выбери выражение со значением «быть как все, вписаться в компанию».",
              ["join", "take", "fit", "fill"],
              2,
              "to fit in — быть своим, соответствовать компании. Fill in — заполнять; join in — присоединяться к занятию.",
            ),
            q(
              "В статье о соцсетях: «Social media can have a strong ___ on the way young people see themselves». Выбери правильное слово с предлогом on.",
              ["influence", "influencing", "influential", "influenced"],
              0,
              "have an influence on — устойчивое сочетание. Influential — прилагательное «влиятельный»; после have нужно существительное.",
            ),
            q(
              "В разговоре о роли семьи: «My grandmother was my first role ___ : she taught me never to give up». Какое слово завершит устойчивое выражение?",
              ["example", "pattern", "figure", "model"],
              3,
              "Role model — образец для подражания; to look up to somebody — восхищаться, брать пример.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбор слов для рассказа о влиянии на молодёжь",
          "write",
          "~3 мин",
          "Впиши подходящее слово: influence, peer pressure, role model, fit in, look up to. При необходимости меняй форму.\n1. Many teenagers feel strong ___ to dress like their friends.\n2. Teachers can be great ___ for children who do not have a stable family.\n3. Young people often ___ to famous athletes and singers.\n4. Parents have a huge ___ on the values of their children.\n5. Some teenagers do silly things just to ___ in with the crowd.",
          {
            answer:
              "1. peer pressure\n2. role models\n3. look up to\n4. influence\n5. fit in",
          },
        ),
        task(
          "speak-1",
          "Кто повлиял на тебя",
          "speak",
          "~2 мин",
          "Расскажи вслух о человеке, который повлиял на твоё взросление (родитель, учитель, тренер, старший брат или сестра). Используй role model, to look up to, to set an example, to encourage, to have a strong influence on.",
          {
            audio: [
              "My older sister has always been my role model.",
              "I look up to my grandmother because she is patient and fair.",
              "My coach encouraged me to keep going even when I wanted to quit.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о влиянии на молодёжь",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Peer pressure can affect on teenagers in many ways.\n2. My parents had a big influence to my choice of career.\n3. She looks up her older brother as a role model.\n4. Teenagers often want to fit with their friends.",
          {
            answer:
              "1. Peer pressure can affect teenagers in many ways.\n2. My parents had a big influence on my choice of career.\n3. She looks up to her older brother as a role model.\n4. Teenagers often want to fit in with their friends.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-05",
      title: "Косвенная речь: передаём мнения разных поколений",
      summary:
        "Учимся передавать чужие слова и мнения представителей разных поколений в косвенной речи.",
      blocks: [
        p(
          "Косвенная речь (Reported Speech) нужна, чтобы пересказать чужие слова: My grandfather says that young people spend too much time online. He added that we should read more books. Если слова передаются из настоящего, время не меняется: says that…, thinks that…. Если вводим said / told me — сдвиг времён: «I don't understand young people» → He said that he didn't understand young people. Общие вопросы переходят в if / whether, специальные сохраняют вопросительное слово: She asked whether we used social media. He wanted to know why young people rarely read newspapers. Просьбы и советы: She told me to be more patient. He advised us to respect other opinions.",
        ),
        table(
          ["Прямая речь", "Косвенная речь", "Правило"],
          [
            {
              cells: ["«I spend too much time online», says my son.", "My son says that he spends too much time online.", "say + Present → время не меняется"],
              audio: ["I spend too much time online. My son says that he spends too much time online."],
            },
            {
              cells: ["«I don't understand your music», said my dad.", "My dad said that he didn't understand my music.", "said (Past) → сдвиг времён: don't → didn't"],
              audio: ["I don't understand your music. My dad said that he didn't understand my music."],
            },
            {
              cells: ["«We had a much harder childhood», said my mum.", "My mum said that they had had a much harder childhood.", "Past Simple → Past Perfect"],
              audio: ["We had a much harder childhood. My mum said that they had had a much harder childhood."],
            },
            {
              cells: ["«Will you help me?» asked my grandmother.", "My grandmother asked if I would help her.", "общий вопрос → asked if / whether + прямой порядок слов"],
              audio: ["Will you help me? My grandmother asked if I would help her."],
            },
            {
              cells: ["«Why do you text so much?» asked my dad.", "My dad wanted to know why I texted so much.", "специальный вопрос → вопросительное слово + прямой порядок слов"],
              audio: ["Why do you text so much? My dad wanted to know why I texted so much."],
            },
            {
              cells: ["«Be patient with your little sister!» said my mum.", "My mum told me to be patient with my little sister.", "просьба / приказ → told / asked somebody to do something"],
              audio: ["Be patient with your little sister. My mum told me to be patient with my little sister."],
            },
          ],
        ),
        note(
          "В косвенной речи порядок слов прямой, без do / does / did: He asked where I lived (не where did I live). Местоимения и указатели времени тоже меняются: I → he / she, my → his / her, today → that day, here → there, this → that. Глагол say не употребляется с лицом без предлога: He said that…, но He told me that…; She asked me whether….",
        ),
        list([
          "My grandfather says that young people spend too much time online.",
          "He added that we should read more books.",
          "My mother told me that she had grown up without a smartphone.",
          "She asked me whether I could live without social media for a week.",
          "My younger sister wanted to know why our parents are so strict.",
          "The teacher advised us to listen to our grandparents' stories.",
        ]),
        quiz(
          [
            q(
              "Дедушка сказал: «I don't understand modern music». Как правильно передать его слова в косвенной речи?",
              [
                "My grandfather said me that he doesn't understand modern music.",
                "My grandfather told that he don't understand modern music.",
                "My grandfather said that he didn't understand modern music.",
                "My grandfather said that he doesn't understand modern music yesterday.",
              ],
              2,
              "После said (Past) — сдвиг времён: don't → didn't; say не употребляется с прямым дополнением (не said me).",
            ),
            q(
              "Мама спросила: «Will you come home for dinner?» Как правильно передать её общий вопрос?",
              [
                "My mum asked whether would I come home for dinner.",
                "My mum asked that I will come home for dinner.",
                "My mum said me whether I will come for dinner.",
                "My mum asked whether I would come home for dinner.",
              ],
              3,
              "Общий вопрос в косвенной речи: asked if / whether + прямой порядок слов + сдвиг времён (will → would).",
            ),
            q(
              "Отец сказал: «Why do you spend so much time on your phone?» Выбери правильный вариант косвенной речи.",
              [
                "My father said why I spend so much time on my phone.",
                "My father asked why I spent so much time on my phone.",
                "My father asked why did I spend so much time on my phone.",
                "My father asked why did you spend so much time on your phone.",
              ],
              1,
              "Специальный вопрос: вопросительное слово + прямой порядок слов, do исчезает, время сдвигается: do you spend → I spent.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай мнения родственников в косвенной речи",
          "write",
          "~4 мин",
          "Перепиши предложения в косвенной речи.\n1. My grandfather: «Young people waste too much time on the internet».\n2. My mother: «I had a much stricter upbringing than my children». (said)\n3. My sister: «Can I stay out until midnight?» (asked)\n4. My uncle: «Why don't you listen to your parents?» (asked)\n5. My grandmother: «Don't forget to call your parents!» (told)",
          {
            answer:
              "1. My grandfather said that young people wasted too much time on the internet.\n2. My mother said that she had had a much stricter upbringing than her children.\n3. My sister asked if she could stay out until midnight.\n4. My uncle asked why I didn't listen to my parents.\n5. My grandmother told me not to forget to call my parents.",
          },
        ),
        task(
          "speak-1",
          "Что говорят поколения",
          "speak",
          "~2 мин",
          "Представь, что ты берёшь интервью у членов семьи о жизни молодёжи. Скажи вслух четыре предложения в косвенной речи: что сказал дедушка, что спросила мама, что посоветовал отец, что ответила сестра.",
          {
            audio: [
              "My grandfather said that life had been much harder when he was young.",
              "My mother asked whether I spent too much time online.",
              "My father advised me to listen to my grandparents.",
              "My sister told me not to take her phone without asking.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в косвенной речи",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My uncle said me that he had grown up without the internet.\n2. My mum asked whether I will help her with dinner.\n3. My dad asked me where did I spend the evening.\n4. The teacher told us to not be late.",
          {
            answer:
              "1. My uncle told me that he had grown up without the internet.\n2. My mum asked whether I would help her with dinner.\n3. My dad asked me where I had spent the evening.\n4. The teacher told us not to be late.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-06",
      title: "Жизнь молодёжи раньше и теперь",
      summary:
        "Учимся сравнивать жизнь молодых людей в прошлом и сейчас, используя нужные времена и конструкции.",
      blocks: [
        p(
          "Сравнивая жизнь молодёжи раньше и теперь, мы используем: used to + инфинитив (раньше было так, а теперь нет): Fifty years ago, teenagers used to spend much more time outdoors. Would + инфинитив (повторяющиеся действия в прошлом): My grandmother would tell us stories before bed. Сравнительные конструкции: compared with / to, whereas, while, unlike, in the past — nowadays. Для описания текущих перемен: more and more young people…, fewer and fewer…, the number of… has increased / decreased. Времена: Past Simple — события с точной датой, Present Perfect — результат сейчас.",
        ),
        table(
          ["Что говорим", "Конструкция / фраза", "Пример"],
          [
            {
              cells: ["Раньше было так", "used to + инфинитив", "Fifty years ago, teenagers used to spend most evenings outdoors."],
              audio: ["Fifty years ago, teenagers used to spend most evenings outdoors."],
            },
            {
              cells: ["Повторялось в прошлом", "would + инфинитив", "My grandfather would walk three kilometres to school every day."],
              audio: ["My grandfather would walk three kilometres to school every day."],
            },
            {
              cells: ["Сравнение", "whereas / while / unlike / compared with", "Unlike their parents, young people today can study online."],
              audio: ["Unlike their parents, young people today can study online."],
            },
            {
              cells: ["Перемены", "more and more, fewer and fewer, the number of… has grown", "More and more young people are choosing to live in big cities."],
              audio: ["More and more young people are choosing to live in big cities."],
            },
            {
              cells: ["Сейчас по-другому", "no longer, not any more", "Teenagers no longer spend their evenings in the street."],
              audio: ["Teenagers no longer spend their evenings in the street."],
            },
            {
              cells: ["Пример из прошлого", "back then / in those days", "In those days, there were only three television channels."],
              audio: ["In those days, there were only three television channels."],
            },
          ],
        ),
        note(
          "Used to + инфинитив описывает только прошлые привычки и состояния: My parents used to have no car. Нельзя сказать «I use to…» для настоящего — для привычки в настоящем используем usually. В вопросах и отрицаниях: Did you use to play outside? He didn't use to have a phone. Глагол would — только для повторяющихся действий, не для состояний: We would play outside (можно), но We would live in a village (нельзя).",
        ),
        list([
          "Fifty years ago, teenagers had fewer opportunities to travel, but they spent more time outdoors.",
          "In those days, children used to play in the yard until it got dark.",
          "Unlike their grandparents, today's young people can learn almost anything online.",
          "More and more young people are choosing to study abroad or to work remotely.",
          "My mother would write letters to her friends, whereas I just send a message.",
          "The number of students who have part-time jobs has grown over the last decade.",
        ]),
        quiz(
          [
            q(
              "В эссе о молодёжи: «Fifty years ago, teenagers ___ much more time outdoors». Выбери грамматически правильный вариант.",
              ["used to spend", "use to spend", "used to spending", "were used to spend"],
              0,
              "Раньше была привычка — used to + инфинитив: used to spend. Used to + -ing — «быть привыкшим к чему-то».",
            ),
            q(
              "В сочинении: «__ their grandparents, today's young people can learn almost anything online». Какое слово лучше всего начнёт сравнение поколений?",
              ["Therefore", "Unlike", "Because", "Despite"],
              1,
              "Unlike — в отличие от; сравнение без глагола, сразу существительное или местоимение.",
            ),
            q(
              "В вопросе о детстве: «___ you use to play outside after school when you were a child?» Выбери правильное вопросительное слово.",
              ["Used", "Were", "Did", "Do"],
              2,
              "Вопрос с used to строится через did: Did you use to…? После did частица to остаётся, а used теряет -d.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раньше и теперь",
          "write",
          "~4 мин",
          "Перепиши предложения о прошлом так, чтобы описать современную ситуацию, используя подсказку.\n1. Teenagers used to spend their evenings outdoors. (now / most evenings online) → Nowadays, …\n2. Young people didn't use to travel abroad. (more and more) → …\n3. My grandmother would write letters to her friends. (whereas / my sister / messages) → …\n4. Families used to have four or five children. (fewer) → …\n5. Young people used to get married earlier. (nowadays / later) → …",
          {
            answer:
              "1. Nowadays, most teenagers spend their evenings online.\n2. More and more young people are travelling abroad.\n3. My grandmother would write letters to her friends, whereas my sister just sends messages.\n4. Families have fewer children today than they used to.\n5. Nowadays, young people get married later than they used to.",
          },
        ),
        task(
          "speak-1",
          "Жизнь молодёжи: тогда и сейчас",
          "speak",
          "~2 мин",
          "Сравни жизнь молодёжи 50 лет назад и сегодня по трём пунктам: образование, развлечения, семья. Используй used to, whereas / unlike, more and more, no longer.",
          {
            audio: [
              "Fifty years ago, teenagers used to spend more time outdoors.",
              "Unlike their grandparents, young people today can study online.",
              "More and more young people are choosing to live alone before getting married.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в сравнении прошлого и настоящего",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My father use to work in a factory when he was young.\n2. In those days, people didn't used to have mobile phones.\n3. Did you used to play football after school?\n4. Compared his parents, he wants to study abroad.",
          {
            answer:
              "1. My father used to work in a factory when he was young.\n2. In those days, people didn't use to have mobile phones.\n3. Did you use to play football after school?\n4. Compared with his parents, he wants to study abroad.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-07",
      title: "Согласие и несогласие в споре о поколениях",
      summary: "Учимся вежливо соглашаться и возражать в споре о поколениях.",
      blocks: [
        p(
          "В споре о поколениях легко скатиться в стереотипы («все подростки ленивые», «взрослые ничего не понимают»). На B2 важно звучать вежливо и аргументированно. Согласие: I see your point. / That's true. / I completely agree. Частичное согласие: I agree to some extent, but… / You have a point, however… / I see what you mean, but…. Несогласие: I'm afraid I disagree. / I don't think that's fair. / That's not quite how I see it. Аргумент: The reason is that… / For one thing, … / After all, …. Важно признавать часть правоты другого: Admittedly, some young people…, but…",
        ),
        table(
          ["Что хотим сказать", "Фразы", "Пример"],
          [
            {
              cells: ["Полное согласие", "I completely agree. / That's exactly how I feel.", "— Young people work hard too. — I completely agree with that."],
              audio: ["Young people work hard too. I completely agree with that."],
            },
            {
              cells: ["Частичное согласие", "I agree to some extent, but…", "I agree to some extent, but I don't think young people are less hard-working than their parents."],
              audio: ["I agree to some extent, but I don't think young people are less hard-working than their parents."],
            },
            {
              cells: ["Вежливое несогласие", "I see your point, but… / I'm afraid I disagree.", "I see your point, but many teenagers work part-time and study at the same time."],
              audio: ["I see your point, but many teenagers work part-time and study at the same time."],
            },
            {
              cells: ["Признать правоту", "Admittedly, … / You have a point.", "Admittedly, some young people spend too much time online."],
              audio: ["Admittedly, some young people spend too much time online."],
            },
            {
              cells: ["Привести аргумент", "For one thing, … / The reason is that…", "For one thing, today's jobs require more education than before."],
              audio: ["For one thing, today's jobs require more education than before."],
            },
            {
              cells: ["Подвести итог", "So we agree that…? / Let's agree to disagree.", "So we agree that both generations work hard, just in different ways?"],
              audio: ["So we agree that both generations work hard, just in different ways?"],
            },
          ],
        ),
        note(
          "Чтобы спор не стал ссорой, используйте мягкие конструкции: I'm not sure I agree…, I see it differently…, That may be true in some cases, but…. Избегайте обобщений all, always, never: не «All teenagers are lazy», а Many teenagers… / Some young people…. Если спор зашёл в тупик, можно сказать: Let's agree to disagree — «Давай останемся каждый при своём мнении».",
        ),
        list([
          "— I think young people today are less hard-working than their parents. — I see your point, but I don't agree. Many teenagers study and work at the same time.",
          "— In my opinion, older people don't understand modern technology. — That's not quite fair. My grandfather uses a smartphone better than I do.",
          "— Admittedly, some young people spend too much time online. — True, but older people can be addicted to their phones too.",
          "— So we agree that both generations work hard, just in different ways? — Yes, let's agree on that.",
        ]),
        quiz(
          [
            q(
              "В споре о поколениях собеседник говорит: «All teenagers are lazy and spend all day online». Ты хочешь вежливо возразить. Выбери лучший ответ.",
              ["I see your point, but that's a stereotype: many teenagers study and work part-time.", "You are wrong, old man.", "No, no, no.", "All teenagers are not lazy."],
              0,
              "На B2 вежливое возражение начинается с признания точки зрения собеседника (I see your point, but…) и подкрепляется аргументом.",
            ),
            q(
              "Ты согласен с собеседником лишь частично. Какая фраза лучше всего подойдёт для начала ответа?",
              ["I completely agree with you.", "I'm afraid I disagree completely.", "That's absolutely true.", "I agree to some extent, but…"],
              3,
              "I agree to some extent, but… — «согласен до некоторой степени, но…»: именно частичное согласие.",
            ),
            q(
              "Спор о поколениях зашёл в тупик, и ты хочешь закончить его мирно. Какая фраза подойдёт?",
              ["I don't want to talk to you.", "You don't understand anything.", "Let's agree to disagree.", "You are totally wrong."],
              2,
              "Let's agree to disagree — «давай останемся каждый при своём мнении»; вежливый способ закончить спор.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Ответь на реплики собеседника",
          "write",
          "~4 мин",
          "Ответь на каждую реплику вежливым согласием или несогласием с аргументом. Используй разные фразы.\n1. «Young people are too lazy to cook; they only order food online». → …\n2. «Older people cannot learn new technology». → …\n3. «Life was much better fifty years ago». → …\n4. «Teenagers today have it easier than their parents». → …",
          {
            answer:
              "Образец: 1. I see your point, but many young people actually cook at home and watch recipes online.\n2. I'm afraid I disagree: my grandmother learned to use a tablet at seventy.\n3. I agree to some extent, but in those days people had fewer opportunities to travel and study.\n4. Admittedly, young people have more technology, but they also face more competition for jobs.",
          },
        ),
        task(
          "speak-1",
          "Мини-спор",
          "speak",
          "~2 мин",
          "Разыграй вслух спор с воображаемым собеседником о том, что «раньше было лучше». Используй согласие, частичное согласие, вежливое несогласие и один аргумент.",
          {
            audio: [
              "I agree to some extent, but life was much harder in those days.",
              "I'm afraid I disagree: young people today work hard too.",
              "Admittedly, some teenagers spend too much time online, but their parents often do the same.",
              "Let's agree to disagree.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b2b-generations-08",
      title: "Пишем текст «Чему старшее поколение может научить молодёжь»",
      summary:
        "Пишем короткий текст из 6–7 предложений о том, чему старшее поколение может научить молодёжь.",
      blocks: [
        p(
          "Текст «Чему старшее поколение может научить молодёжь» состоит из 6–7 предложений. План: 1) вступление — старшее поколение обладает опытом, которого нет у молодых; 2) первый урок с примером (терпение, умение ждать, экономить); 3) второй урок (практические навыки: готовить, чинить, вести хозяйство); 4) третий урок (уважение к истории, умение общаться без интернета); 5) что молодёжь может дать старшим; 6) вывод. Важны конкретные примеры и глаголы: older people can teach young people…, they pass down…, they set an example by….",
        ),
        list(
          [
            "Вступление: Older people have experience that no textbook can give.",
            "Урок 1 + пример: They can teach young people patience: my grandfather always says that good things take time.",
            "Урок 2 + пример: They pass down practical skills, such as cooking, repairing things or growing vegetables.",
            "Урок 3 + пример: They show how to build strong relationships and keep family ties.",
            "Ответный вклад: In return, young people can help their grandparents with technology and keep up with the times.",
            "Вывод: Mutual respect and ready dialogue can bridge the generation gap.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            {
              cells: ["can teach young people…", "может научить молодёжь…", "Older people can teach young people patience and practical skills."],
              audio: ["Older people can teach young people patience and practical skills."],
            },
            {
              cells: ["to pass down", "передавать (из поколения в поколение)", "They pass down family recipes and stories."],
              audio: ["They pass down family recipes and stories."],
            },
            {
              cells: ["to set an example", "подавать пример", "They set an example by keeping their promises."],
              audio: ["They set an example by keeping their promises."],
            },
            {
              cells: ["to look up to", "брать пример, восхищаться", "We look up to them for their courage and humour."],
              audio: ["We look up to them for their courage and humour."],
            },
            {
              cells: ["in return", "в свою очередь", "In return, young people can help them with new technology."],
              audio: ["In return, young people can help them with new technology."],
            },
            {
              cells: ["to bridge the generation gap", "сократить разрыв между поколениями", "Ready dialogue can bridge the generation gap."],
              audio: ["Ready dialogue can bridge the generation gap."],
            },
          ],
        ),
        note(
          "Самопроверка: 1) есть ли в каждом предложении конкретная мысль, а не общие слова? 2) не используйте фразу Older people are wise в каждом абзаце — лучше конкретный пример; 3) проверьте модальные глаголы: can teach (не can to teach), should learn (не should to learn); 4) в тексте должны быть выражения из урока: pass down, set an example, family ties, keep up with the times.",
        ),
        quiz(
          [
            q(
              "В тексте о старшем поколении: «Older people can ___ young people patience and practical skills». Какое слово грамматически правильно завершит предложение?",
              ["to teach", "taught", "teaching", "teach"],
              3,
              "После модального can — инфинитив без to: can teach.",
            ),
            q(
              "В сочинении: «My grandmother always sets a good ___ for us by keeping her promises». Выбери слово, которое образует устойчивое сочетание.",
              ["pattern", "example", "model", "role"],
              1,
              "Set a good example — подавать хороший пример. Role model — человек-образец, но с set это сочетание не используется.",
            ),
            q(
              "В заключении текста нужно сказать, что общение помогает сократить разрыв между поколениями. Выбери правильную фразу.",
              [
                "Ready dialogue can bridge the generation gap.",
                "Ready dialogue can build the generation gap.",
                "Ready dialogue can make the generation gap.",
                "Ready dialogue can do the generation gap.",
              ],
              0,
              "Bridge the generation gap — сократить, преодолеть разрыв между поколениями; остальные глаголы не образуют этой коллокации.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Чему старшее поколение может научить молодёжь»",
          "write",
          "~6 мин",
          "Напиши 6–7 предложений по плану урока. Используй минимум четыре выражения из таблицы (pass down, set an example, look up to, in return, bridge the generation gap, family ties).",
          {
            answer:
              "Образец: Older people have experience that no textbook can give. They can teach young people patience: my grandfather always says that good things take time. They also pass down practical skills, such as cooking, repairing things or growing vegetables. My grandmother sets an example by staying calm and kind even in difficult situations. In return, young people can help their grandparents with technology and keep up with the times. Ready dialogue between generations can bridge the generation gap and strengthen family ties.",
          },
        ),
        task(
          "speak-1",
          "Чему бы ты хотел(а) научиться у старших",
          "speak",
          "~2 мин",
          "Перескажи свой текст вслух, а затем ответь на вопрос: чему бы ты хотел(а) научиться у своих бабушек и дедушек? Используй to look up to, to pass down, to set an example.",
          {
            audio: [
              "I would like to learn patience from my grandmother.",
              "My grandfather passes down his love of gardening.",
              "I look up to my parents because they always keep their promises.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый текст на тему «Чему молодёжь может научить старшее поколение» (6–7 предложений), используя три выражения из урока.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-generations-09",
      title: "Рассказываю о своих отношениях с родителями и старшими родственниками",
      summary:
        "Учимся рассказывать о своих отношениях с родителями и старшими родственниками: 5–6 предложений с примерами и деталями.",
      blocks: [
        p(
          "Хороший рассказ об отношениях с родными — это 5–6 предложений: кто из родных тебе ближе всего, как вы общаетесь (to get on well with, to see eye to eye, to bond, to clash, to disagree about), чему они тебя научили (to bring up, to pass down, to set an example), как вы проводите время вместе (to spend time together, to celebrate holidays) и что бы ты хотел(а) изменить. Важны конкретные глаголы и примеры: I get on well with…, We sometimes clash over…, They encourage me to…, My grandparents passed down…, I look up to…",
        ),
        table(
          ["Аспект", "Полезные выражения", "Пример"],
          [
            {
              cells: ["Хорошие отношения", "to get on well with, close-knit, to bond", "I get on well with my parents, and we often spend weekends together."],
              audio: ["I get on well with my parents, and we often spend weekends together."],
            },
            {
              cells: ["Разногласия", "to clash over, to see eye to eye, to disagree about", "We sometimes clash over my plans to study abroad."],
              audio: ["We sometimes clash over my plans to study abroad."],
            },
            {
              cells: ["Влияние", "to bring up, to pass down, to set an example", "My parents brought me up to treat everyone with respect."],
              audio: ["My parents brought me up to treat everyone with respect."],
            },
            {
              cells: ["Забота", "to care for, to look after, to support", "When my grandmother was ill, we all cared for her."],
              audio: ["When my grandmother was ill, we all cared for her."],
            },
            {
              cells: ["Общие привычки", "family ties, to keep in touch, to celebrate together", "We keep in touch by video calls and celebrate every New Year together."],
              audio: ["We keep in touch by video calls and celebrate every New Year together."],
            },
            {
              cells: ["Пожелания", "I would like…, I wish we…", "I wish we spent more time together without our phones."],
              audio: ["I wish we spent more time together without our phones."],
            },
          ],
        ),
        note(
          "Рассказывая о семье, используйте Present Simple для привычек и отношений: I get on well with my grandparents. We usually spend Sundays together. Для единичных событий — Past Simple: Last summer we stayed at my grandmother's house. Чтобы избежать повторения слова parents, используйте relatives, family members, my mum and dad, my grandparents.",
        ),
        list([
          "I get on well with my grandparents, though we see each other only a few times a year.",
          "We sometimes see things differently, but we always find common ground.",
          "My parents brought me up to value honesty and hard work.",
          "Whenever I have a problem, I go to my grandmother because she always listens carefully.",
          "I would like to spend more time with my family without our phones.",
        ]),
        quiz(
          [
            q(
              "В рассказе о семье: «When my grandmother was ill, we all ___ for her until she recovered». Выбери правильную форму и предлог.",
              ["took care", "cared", "cared after", "looked after for"],
              1,
              "To care for somebody — ухаживать, заботиться. Look after тоже возможно, но без for: we all looked after her.",
            ),
            q(
              "В сочинении: «We don't always see eye to eye, but we always manage to find ___». Какое слово завершит выражение «найти общий язык»?",
              ["the ground", "common sense", "common ground", "a common"],
              2,
              "Find common ground — найти общий язык, точку соприкосновения. Common sense — здравый смысл, не подходит.",
            ),
            q(
              "В рассказе о бабушке: «My grandmother taught me to stand on my own two ___». Какое слово завершит идиому «быть самостоятельным»?",
              ["feet", "legs", "hands", "arms"],
              0,
              "Stand on your own two feet — быть самостоятельным, твёрдо стоять на ногах.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о своих отношениях с родными",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений о своих отношениях с родителями, бабушкой, дедушкой или другим старшим родственником. Опиши, как вы общаетесь, о чём спорите, чему они тебя научили и как вы проводите время вместе. Используй минимум пять выражений из таблицы.",
          {
            answer:
              "Образец: I get on well with my grandparents and try to visit them at least once a month. My grandmother brought me up to be patient and polite, and she always listens carefully when I have a problem. We sometimes disagree about my career plans, but we always find common ground. My grandfather has passed down his love of gardening and fishing to me. I would like to spend more time with them because they help me understand my own roots.",
          },
        ),
        task(
          "speak-1",
          "Моя семья",
          "speak",
          "~2 мин",
          "Расскажи вслух о своих отношениях с родителями или старшими родственниками, не подглядывая в текст. Используй выражения to get on well, to care for, to pass down, to find common ground.",
          {
            audio: [
              "I get on well with my parents, though we sometimes see things differently.",
              "My grandparents passed down their love of cooking to me.",
              "We always find common ground, even when we disagree.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Рассказ для преподавателя",
          "teacher",
          "~3 мин",
          "Перескажи свой рассказ преподавателю на 60–90 секунд по плану: отношения → разногласия → влияние → общее времяпрепровождение → пожелание. Проверь, что ты использовал(а) минимум пять выражений из таблицы.",
          {
            answer:
              "Чек-лист: to get on well with, to clash over / to disagree about, to bring up, to pass down, to care for, to find common ground, I would like to…",
          },
        ),
      ],
    },
  ],
};
