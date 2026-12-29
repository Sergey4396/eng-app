// Урок B2.2 · Тема «Информация и цифровая грамотность» (digital-literacy).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const DIGITAL_LITERACY_LESSON: CourseLesson = {
  slug: "digital-literacy",
  title: "Информация и цифровая грамотность",
  subtitle:
    "Учимся критически относиться к информации в интернете: отличаем факты от мнений и фейков, разбираемся в дезинформации, приватности, алгоритмах и пузырях фильтров, проверяем источники и спорим о свободе слова.",
  sections: [
    {
      itemId: "b2b-digital-literacy-01",
      title: "Факты, мнения и фейки: как их различать",
      summary: "Учимся отличать факт от мнения и распознавать фейки в интернете.",
      blocks: [
        p(
          "Факт (a fact) можно проверить: Water boils at 100 °C; The first iPhone was presented in 2007. Мнение (an opinion) — чей-то личный взгляд: Coffee tastes better than tea; I think this film is boring. Фейк (fake news, a hoax) — заведомо ложная информация, которую выдают за новость. Признаки фейка: кликбейтный заголовок (a clickbait headline), нет автора и даты, эмоциональный язык, призыв «срочно поделиться», отсутствие других источников. На уровне B2 полезно различать a claim (утверждение), evidence (доказательства), a source (источник), to verify (проверять) и to debunk (опровергать).",
        ),
        table(
          ["Что это", "Как распознать", "Пример"],
          [
            {
              cells: ["Факт (a fact)", "можно проверить, есть цифры, даты, имена", "The first iPhone was presented in 2007."],
              audio: ["The first iPhone was presented in 2007."],
            },
            {
              cells: ["Мнение (an opinion)", "личная оценка, слова think, believe, best, worst", "In my opinion, the first iPhone was the most important gadget of the century."],
              audio: ["In my opinion, the first iPhone was the most important gadget of the century."],
            },
            {
              cells: ["Фейк (fake news)", "нет источника, сенсационный заголовок, призыв делиться", "The article claimed that the vaccine changed people's DNA, but it was pure fake news."],
              audio: ["The article claimed that the vaccine changed people's DNA, but it was pure fake news."],
            },
            {
              cells: ["Мистификация (a hoax)", "ложь, рассчитанная на доверчивых людей", "The story about a flying bus turned out to be a hoax."],
              audio: ["The story about a flying bus turned out to be a hoax."],
            },
            {
              cells: ["Утверждение (a claim)", "то, что кто-то говорит, но нужно проверить", "The politician's claim about lower taxes was quickly checked by journalists."],
              audio: ["The politician's claim about lower taxes was quickly checked by journalists."],
            },
            {
              cells: ["Доказательство (evidence)", "факты, документы, данные, которые подтверждают claim", "There is no evidence that the new method works."],
              audio: ["There is no evidence that the new method works."],
            },
          ],
        ),
        note(
          "Fake news — неисчисляемое выражение; оно почти всегда употребляется в критическом контексте. Русское «фейк» в значении «подделка» — это a fake, а «фейковая новость» — fake news / a false story / a hoax. Не путай: a fact — факт, factual — фактический, основанный на фактах; an opinion — мнение, to be of the opinion that… — придерживаться мнения, что…",
        ),
        list([
          "A fact can be checked; an opinion is someone's personal view; fake news is deliberately false information.",
          "A reliable news story usually names the author, the date and the sources.",
          "If a headline makes you angry or scared, stop and check the facts before you share it.",
          "The story about a flying bus turned out to be a hoax.",
          "There is no evidence that the new method works.",
        ]),
        quiz(
          [
            q(
              "В статье о медиаграмотности сказано: «___ can be checked, while an opinion is somebody's personal view». Какое слово точнее всего заполнит пропуск?",
              ["A headline", "A fact", "An opinion", "A rumour"],
              1,
              "Факт можно проверить; мнение — личный взгляд. Rumour — слух, headline — заголовок.",
            ),
            q(
              "Учитель просит учеников найти в тексте предложение, которое выражает мнение, а не факт. Какое предложение он выберет?",
              [
                "The article was published on 3 May.",
                "The survey included 2,000 respondents.",
                "I think online newspapers are much better than printed ones.",
                "The newspaper was founded in 1921.",
              ],
              2,
              "Личную оценку содержит только предложение I think online newspapers are much better than printed ones (I think… better). Остальные можно проверить по датам и цифрам.",
            ),
            q(
              "В соцсети пост: «SHOCKING! Scientists hide the truth about coffee — share before it is deleted!» Как точнее всего назвать такой пост?",
              ["a clickbait headline with no evidence", "a scientific report with sources", "an eyewitness account", "a fact-checking article"],
              0,
              "Кричащий заголовок, призыв срочно делиться и отсутствие источников — признаки кликбейта и фейка, а не научного отчёта.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Факт или мнение?",
          "write",
          "~2 мин",
          "Определи, где факт (Ф), а где мнение (М).\n1. The Eiffel Tower is 330 metres tall.\n2. Paris is the most beautiful city in the world.\n3. The first iPhone was presented in 2007.\n4. I think online learning is more effective than traditional lessons.\n5. Water boils at 100 degrees Celsius.\n6. Social media is harmful for teenagers.",
          {
            answer:
              "Факты: 1, 3, 5. Мнения: 2, 4, 6 (в них есть оценка или обобщение без доказательств).",
          },
        ),
        task(
          "speak-1",
          "Как распознать фейк",
          "speak",
          "~2 мин",
          "Назови вслух четыре признака фейковой новости и приведи пример. Используй a clickbait headline, no evidence, a reliable source, to verify.",
          {
            audio: [
              "Fake news often has a clickbait headline and no evidence.",
              "A reliable article usually names the author and the date.",
              "Before you share a story, verify it with another source.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах о фактах и фейках",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. This story is a fake news.\n2. The article gives no evidences for its claims.\n3. You should verify the information before share it.\n4. It is only your opinion, not fact.",
          {
            answer:
              "1. This story is fake news.\n2. The article gives no evidence for its claims.\n3. You should verify the information before sharing it.\n4. It is only your opinion, not a fact.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-02",
      title: "Виды дезинформации и манипуляции в медиа",
      summary:
        "Узнаём виды дезинформации и приёмы манипуляции в медиа: misinformation, disinformation, half-truths, clickbait, deepfakes.",
      blocks: [
        p(
          "Не всякая ложь одинакова. Misinformation — ложная информация, которую распространяют по ошибке, не желая обмануть (друг поделился слухом, не проверив). Disinformation — намеренная ложь, созданная, чтобы обмануть или повлиять на людей (a disinformation campaign). Полуправда (a half-truth) — правда, из которой убрали важную часть, поэтому она вводит в заблуждение. Приёмы манипуляции: clickbait headlines, doctored photos, out-of-context quotes, fake accounts, deepfakes, trolling. Цель манипуляции — вызвать эмоции (страх, гнев, возмущение) и заставить поделиться новостью, не задумываясь.",
        ),
        table(
          ["Вид", "Что это", "Пример / признаки"],
          [
            {
              cells: ["misinformation", "ложь по ошибке, без злого умысла", "She shared misinformation about the new law because she had not checked it."],
              audio: ["She shared misinformation about the new law because she had not checked it."],
            },
            {
              cells: ["disinformation", "намеренная ложь для обмана людей", "The disinformation campaign used fake accounts to spread rumours."],
              audio: ["The disinformation campaign used fake accounts to spread rumours."],
            },
            {
              cells: ["half-truth", "полуправда, вводящая в заблуждение", "The ad told a half-truth about the product: it quoted the result but not the side effects."],
              audio: ["The ad told a half-truth about the product: it quoted the result but not the side effects."],
            },
            {
              cells: ["doctored photo", "поддельное фото", "The doctored photo showed a politician in a place he had never visited."],
              audio: ["The doctored photo showed a politician in a place he had never visited."],
            },
            {
              cells: ["deepfake", "поддельное видео или аудио, созданное ИИ", "A deepfake video of a celebrity can go viral within hours."],
              audio: ["A deepfake video of a celebrity can go viral within hours."],
            },
            {
              cells: ["trolling / clickbait", "провокация и заманивание кликами", "Clickbait headlines promise shocking secrets but rarely deliver the facts."],
              audio: ["Clickbait headlines promise shocking secrets but rarely deliver the facts."],
            },
          ],
        ),
        note(
          "Misinformation и disinformation различаются приставкой: mis- — «неправильно, по ошибке», dis- — «наоборот, с умыслом». Запомни: to spread misinformation / disinformation (без артикля a, неисчисляемое); to debunk a myth; to manipulate somebody into doing something (склонить кого-то к чему-то обманом). Half-truth пишется через дефис.",
        ),
        list([
          "Misinformation often spreads because people share a shocking post without checking it.",
          "The campaign used disinformation to confuse voters before the election.",
          "A half-truth can be more dangerous than a lie because it contains some real facts.",
          "It is easy to take a quote out of context and change its meaning completely.",
          "A deepfake of a famous actor was shared by thousands of users before it was debunked.",
        ]),
        quiz(
          [
            q(
              "В докладе о медиа: «The company paid for a ___ campaign to make its rival look dishonest». Какое слово передаёт намеренную ложь для обмана людей?",
              ["misinformation", "information", "misunderstanding", "disinformation"],
              3,
              "Disinformation — намеренная ложь с целью обмана. Misinformation — ложная информация по ошибке.",
            ),
            q(
              "В статье о рекламе: «The advertisement told a ___ : it said the drink was natural but did not mention that it was full of sugar». Какое слово значит «полуправда»?",
              ["semi-true", "part-lie", "half-truth", "half-fact"],
              2,
              "Half-truth — полуправда, когда часть фактов скрыта, чтобы ввести в заблуждение.",
            ),
            q(
              "В новостях: «The newspaper was accused of manipulating the public ___ believing the false story». Какая конструкция правильная?",
              ["in", "to", "for", "into"],
              3,
              "To manipulate somebody into doing something — склонить кого-то к чему-то обманом.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Виды дезинформации: выбери точное слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: misinformation, disinformation, half-truth, deepfake, clickbait.\n1. My aunt shared ___ about a miracle diet, but she did not know it was false.\n2. The ___ video of the president looked real, but it had been made by artificial intelligence.\n3. A ___ headline promised the secret that doctors do not want you to know.\n4. It was a ___ : the numbers were real, but they were from a completely different study.\n5. The ___ campaign used fake accounts and stolen photos.",
          {
            answer: "1. misinformation\n2. deepfake\n3. clickbait\n4. half-truth\n5. disinformation",
          },
        ),
        task(
          "speak-1",
          "Как манипулируют людьми",
          "speak",
          "~2 мин",
          "Объясни вслух, чем misinformation отличается от disinformation, и назови три приёма манипуляции. Приведи примеры.",
          {
            audio: [
              "Misinformation is false information shared by mistake, while disinformation is created on purpose.",
              "A deepfake video can look real even to experts.",
              "A half-truth can be more dangerous than a lie.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах о дезинформации",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The article was full of disinformations.\n2. They manipulated us to believe that the product was safe.\n3. A lot of people share misinformation without verify anything.\n4. The half truth is sometimes more dangerous than a lie.",
          {
            answer:
              "1. The article was full of disinformation.\n2. They manipulated us into believing that the product was safe.\n3. A lot of people share misinformation without verifying anything.\n4. A half-truth is sometimes more dangerous than a lie.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-03",
      title: "Цифровая приватность и защита личных данных",
      summary:
        "Говорим о приватности в интернете, защите персональных данных и о том, как не попасться на фишинг.",
      blocks: [
        p(
          "Каждый раз, когда мы регистрируемся в приложении, покупаем что-то онлайн или подключаемся к Wi-Fi, мы оставляем данные: имя, адрес, телефон, банковские реквизиты, геолокацию. Personal data (персональные данные) защищены законами о data protection (защите данных) — например, GDPR в Евросоюзе. Угрозы: data leaks (утечки данных), phishing (фишинг), identity theft (кража личности), weak passwords, приложения, которые собирают лишние данные. Меры защиты: strong passwords and a password manager, two-factor authentication, to check privacy settings, to think before you click a link, not to share your personal data with strangers.",
        ),
        table(
          ["Угроза", "Что это", "Как защититься"],
          [
            {
              cells: ["phishing", "поддельные письма и сайты, которые выманивают пароли и деньги", "Never click a link in a strange email; open the official website instead."],
              audio: ["Never click a link in a strange email; open the official website instead."],
            },
            {
              cells: ["data leak", "утечка базы данных с личной информацией", "Use different passwords for different services."],
              audio: ["Use different passwords for different services."],
            },
            {
              cells: ["identity theft", "кража личности, использование чужих данных", "Do not share your passport details or bank card photos online."],
              audio: ["Do not share your passport details or bank card photos online."],
            },
            {
              cells: ["weak password", "простой пароль, который легко угадать", "A password manager can create and store strong passwords for you."],
              audio: ["A password manager can create and store strong passwords for you."],
            },
            {
              cells: ["two-factor authentication", "вход с подтверждением по коду или отпечатку", "Two-factor authentication protects your account even if someone learns your password."],
              audio: ["Two-factor authentication protects your account even if someone learns your password."],
            },
            {
              cells: ["oversharing", "излишние личные публикации", "Check your privacy settings before you post photos of your family."],
              audio: ["Check your privacy settings before you post photos of your family."],
            },
          ],
        ),
        note(
          "Data в BrE обычно согласуется с глаголом во множественном числе в научном стиле (the data are) и в единственном — в обычной речи (the data is). Personal data не употребляется с артиклем a: personal data (мн. ч.). Privacy — неприкосновенность частной жизни; private — частный, личный (a private message, in private). Phishing читается так же, как fishing, поэтому в письмах его иногда пишут как «fishing» — не путай.",
        ),
        list([
          "Never share your personal data, such as passwords, addresses or bank details, with strangers.",
          "Your personal data can be leaked if you use weak passwords or share too much online.",
          "Two-factor authentication protects your account even if someone learns your password.",
          "The email looked official, but it was a phishing attempt to steal her password.",
          "A data leak at a major bank exposed the details of two million customers.",
          "Check your privacy settings before you post photos of your family.",
        ]),
        quiz(
          [
            q(
              "В памятке по безопасности: «Never share your ___ data, such as your address or bank details, with strangers». Какое слово точнее всего заполнит пропуск?",
              ["polite", "personal", "public", "popular"],
              1,
              "Personal data — персональные, личные данные.",
            ),
            q(
              "В новостях: «The bank apologised after a data ___ exposed the details of two million customers». Какое слово значит «утечка»?",
              ["leak", "lock", "lack", "link"],
              0,
              "Data leak — утечка данных. Lock — замок, lack — нехватка, link — ссылка.",
            ),
            q(
              "В письме от «банка»: «We detected a problem with your account. Click here and confirm your password immediately!» Как точнее всего назвать такое письмо?",
              ["a password manager", "a phishing email", "a privacy policy", "a data leak"],
              1,
              "Фишинговое письмо выманивает пароли и личные данные, торопит и ведёт на поддельный сайт.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Приватность: вставь слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: privacy, data leak, phishing, two-factor authentication, password manager, identity theft.\n1. A serious ___ at a social network exposed the emails of millions of users.\n2. ___ is a crime in which someone uses another person's name and documents.\n3. I use a ___ to create and store strong passwords for all my accounts.\n4. The email was clearly a ___ attempt: it asked me to confirm my bank details.\n5. ___ means that you need not only a password but also a code from your phone to log in.\n6. Check your ___ settings so that only your friends can see your photos.",
          {
            answer:
              "1. data leak\n2. Identity theft\n3. password manager\n4. phishing\n5. Two-factor authentication\n6. privacy",
          },
        ),
        task(
          "speak-1",
          "Что я делаю для защиты данных",
          "speak",
          "~2 мин",
          "Расскажи вслух о трёх правилах защиты личных данных, которые ты соблюдаешь (или хотел(а) бы соблюдать). Используй personal data, privacy, strong password, two-factor authentication, phishing.",
          {
            audio: [
              "I never share my passwords or bank details with strangers.",
              "I use two-factor authentication for my email and social media accounts.",
              "I do not click on links in messages from unknown companies.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в памятке по безопасности",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. You should use a strong password and never tell it to no one.\n2. My brother was a victim of identity thief last year.\n3. The data protection law protects your personal datas.\n4. I received a phising email that asked me to confirm my password.",
          {
            answer:
              "1. You should use a strong password and never tell it to anyone.\n2. My brother was a victim of identity theft last year.\n3. The data protection law protects your personal data.\n4. I received a phishing email that asked me to confirm my password.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-04",
      title: "Алгоритмы, ленты новостей и пузырь фильтров",
      summary:
        "Понимаем, как алгоритмы формируют нашу ленту новостей и почему возникают пузыри фильтров и эхо-камеры.",
      blocks: [
        p(
          "Соцсети и поисковики показывают нам не всё подряд, а то, что может нас заинтересовать. Этим управляет algorithm (алгоритм): он анализирует, на что мы смотрим, что лайкаем и комментируем, и решает, какие посты появятся вверху news feed (ленты новостей). Так возникает filter bubble (пузырь фильтров): мы всё реже видим информацию, которая не совпадает с нашими взглядами. Echo chamber (эхо-камера) усиливает эффект: внутри круга общения звучат только похожие мнения. Последствия: to polarise public opinion (поляризовать общественное мнение), to confirm biases, to be exposed to misinformation. Как выйти из пузыря: читать разные источники, проверять факты, следить за теми, с кем не согласен.",
        ),
        table(
          ["Понятие", "Что это", "Пример"],
          [
            {
              cells: ["algorithm", "правила, по которым система выбирает, что показать", "The algorithm decides which posts appear at the top of your feed."],
              audio: ["The algorithm decides which posts appear at the top of your feed."],
            },
            {
              cells: ["news feed", "лента новостей и обновлений", "Your news feed is shaped by what you have clicked on before."],
              audio: ["Your news feed is shaped by what you have clicked on before."],
            },
            {
              cells: ["filter bubble", "информационный пузырь из-за персонализации", "Filter bubbles make it easy to believe that everyone shares our opinions."],
              audio: ["Filter bubbles make it easy to believe that everyone shares our opinions."],
            },
            {
              cells: ["echo chamber", "среда, где звучат только сходные мнения", "If you only follow people you agree with, social media turns into an echo chamber."],
              audio: ["If you only follow people you agree with, social media turns into an echo chamber."],
            },
            {
              cells: ["to go viral", "разойтись по сети, стать вирусным", "The video went viral and was watched twenty million times in a week."],
              audio: ["The video went viral and was watched twenty million times in a week."],
            },
            {
              cells: ["clickbait headline", "заголовок, заманивающий кликать", "A clickbait headline promises a shocking secret but rarely delivers the facts."],
              audio: ["A clickbait headline promises a shocking secret but rarely delivers the facts."],
            },
          ],
        ),
        note(
          "Filter bubble и echo chamber близки, но не одно и то же: filter bubble создаётся алгоритмом (мы не видим другой информации), а echo chamber — нашим собственным выбором (мы сами подписываемся на «своих»). Не путай: an echo — эхо; a chamber — камера, помещение. To go viral — о видео, посте, новости; о человеке говорят to become famous / an overnight success.",
        ),
        list([
          "Social media algorithms create filter bubbles, so we mostly see content that matches our views.",
          "Your news feed is shaped by what you have clicked on before.",
          "If you only follow people you agree with, social media turns into an echo chamber.",
          "The video went viral and was watched twenty million times in a week.",
          "A clickbait headline promises a shocking secret but rarely delivers the facts.",
          "Reading different sources helps you break out of your filter bubble.",
        ]),
        quiz(
          [
            q(
              "В статье о соцсетях: «A(n) ___ decides which posts appear at the top of your feed». Какое слово точнее всего заполнит пропуск?",
              ["password", "footprint", "algorithm", "headline"],
              2,
              "Algorithm — алгоритм, набор правил, по которым система выбирает, что показать пользователю.",
            ),
            q(
              "В исследовании медиа: «Because of filter ___, many users never see opinions that differ from their own». Какое слово завершит термин «пузырь фильтров»?",
              ["bubble", "balloon", "circle", "bubble-wrap"],
              0,
              "Filter bubble — пузырь фильтров, информационный пузырь.",
            ),
            q(
              "В новостях: «The video ___ viral and was watched twenty million times in a week». Выбери правильную форму глагола.",
              ["goes", "gone", "going", "went"],
              3,
              "Go viral — стать вирусным; в Past Simple — went viral.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Как работает алгоритм: вставь слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: algorithm, news feed, filter bubble, echo chamber, go viral, clickbait.\n1. I try to read different newspapers so that I do not live in a ___ bubble.\n2. The ___ shows me posts from friends first, and advertisements after them.\n3. A funny cat video can ___ viral within a few hours.\n4. If all your friends think the same way, your group chat becomes an ___ chamber.\n5. The headline was pure ___: it promised a scandal, but the story was boring.",
          {
            answer: "1. filter\n2. news feed\n3. go\n4. echo\n5. clickbait",
          },
        ),
        task(
          "speak-1",
          "Пузырь фильтров вокруг меня",
          "speak",
          "~2 мин",
          "Объясни вслух, как алгоритмы соцсетей формируют нашу ленту новостей, и приведи личный пример. Используй algorithm, news feed, filter bubble, echo chamber, to go viral.",
          {
            audio: [
              "Social media algorithms create filter bubbles, so we mostly see content that matches our views.",
              "My news feed is full of videos about football because I watch them every day.",
              "To break out of my filter bubble, I follow people who think differently.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте об алгоритмах",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The algorithm decides what we see, so we only see contents that matches our views.\n2. My news feed is full of videos who make me laugh.\n3. The photo went viral in the internet.\n4. Filter bubbles can polarised public opinion.",
          {
            answer:
              "1. The algorithm decides what we see, so we only see content that matches our views.\n2. My news feed is full of videos that make me laugh.\n3. The photo went viral on the internet.\n4. Filter bubbles can polarise public opinion.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-05",
      title: "Как проверять источники и информацию",
      summary:
        "Учимся проверять источники и информацию: кто автор, когда опубликовано, какие есть подтверждения.",
      blocks: [
        p(
          "Проверка информации — это навык. Алгоритм простой: 1) Кто автор? Есть ли имя, организация, опыт? 2) Когда это опубликовано? Старая новость может выглядеть как свежая. 3) Где ещё об этом пишут? Если новость есть только на одном сомнительном сайте, это тревожный знак. 4) Что именно утверждается? Есть ли цифры, документы, цитаты, ссылки на исследование? 5) Зачем это написано? Не пытаются ли вызвать эмоции или что-то продать? Полезные слова: a credible source, a reliable source, to verify, to debunk, to fact-check, fact-checking, an expert, evidence, a primary source (первоисточник).",
        ),
        table(
          ["Вопрос", "Что проверить", "Пример"],
          [
            {
              cells: ["Кто автор?", "имя, опыт, репутация издания", "A story supported by documents and named sources is far more credible than an anonymous post."],
              audio: ["A story supported by documents and named sources is far more credible than an anonymous post."],
            },
            {
              cells: ["Когда опубликовано?", "дата и время, актуальность", "Check the date: an old photo can be shared as if it were taken today."],
              audio: ["Check the date: an old photo can be shared as if it were taken today."],
            },
            {
              cells: ["Где ещё пишут?", "другие надёжные источники, первоисточник", "If only one suspicious website reports the story, verify it somewhere else."],
              audio: ["If only one suspicious website reports the story, verify it somewhere else."],
            },
            {
              cells: ["Какие доказательства?", "цифры, документы, ссылки на исследование", "A fact-checker contacted three experts before publishing the article."],
              audio: ["A fact-checker contacted three experts before publishing the article."],
            },
            {
              cells: ["Зачем это написано?", "цель: информировать, продать, разозлить", "A clickbait headline promises a shocking secret but rarely delivers the facts."],
              audio: ["A clickbait headline promises a shocking secret but rarely delivers the facts."],
            },
            {
              cells: ["Что говорят эксперты?", "комментарии специалистов, fact-checking", "Scientists were quick to debunk the claim that the new drug cured everything."],
              audio: ["Scientists were quick to debunk the claim that the new drug cured everything."],
            },
          ],
        ),
        note(
          "Credible и reliable близки: a credible source — вызывает доверие, правдоподобный; a reliable source — надёжный, на который можно положиться. Не путай: to verify (проверять подлинность) — verification; to fact-check (проверять факты) — fact-checking; to debunk (опровергать) — debunking. Выражение according to + источник: According to the study, … (не «according to the study says»).",
        ),
        list([
          "You should check the author, the date and other reliable sources before sharing a post.",
          "If only one suspicious website reports the story, verify it somewhere else.",
          "A fact-checker contacted three experts before publishing the article.",
          "Scientists were quick to debunk the claim that the new drug cured everything.",
          "According to the study, the number of fake accounts has doubled since last year.",
          "A photo can be real but taken many years ago, so its date matters.",
        ]),
        quiz(
          [
            q(
              "В статье о проверке источников: «A story supported by documents and named sources is far more ___ than an anonymous post». Выбери слово, которое значит «заслуживающий доверия».",
              ["credited", "creditor", "credible", "credulous"],
              2,
              "Credible — заслуживающий доверия; credulous — доверчивый; creditor — кредитор.",
            ),
            q(
              "В памятке для школьников: «A ___ contacted three experts before publishing the article». Какое слово называет специалиста по проверке фактов?",
              ["fact-checking", "fact-check", "fact-checked", "fact-checker"],
              3,
              "Fact-checker — специалист по проверке фактов; fact-checking — сама проверка, fact-check — проверка фактов (существительное или глагол).",
            ),
            q(
              "В научной новости: «Scientists were quick to ___ the claim that the new drug cured everything». Выбери глагол со значением «опровергнуть, развенчать».",
              ["debit", "debunk", "debate", "debug"],
              1,
              "Debunk — опровергнуть, развенчать миф или ложное утверждение. Debate — обсуждать, debug — отлаживать.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Проверь новость по шагам",
          "write",
          "~4 мин",
          "Ты увидел пост: «Учёные доказали: домашние задания вредны для мозга! Читайте срочно, пока не удалили!». Письменно ответь на пять вопросов проверки:\n1. Кто автор поста?\n2. Когда он опубликован?\n3. Где ещё об этом пишут?\n4. Какие доказательства приводятся?\n5. Зачем это написано?",
          {
            answer:
              "Образец: 1. Автор не указан — это анонимный аккаунт. 2. Даты нет или она недавняя, но это ничего не доказывает. 3. Ни один серьёзный новостной сайт об этом не сообщает. 4. Нет ни ссылки на исследование, ни имён учёных, ни цифр. 5. Цель — вызвать эмоции и заставить людей делиться постом (clickbait). Вывод: информации нельзя доверять, её нужно проверить в надёжных источниках.",
          },
        ),
        task(
          "speak-1",
          "Как я проверяю информацию",
          "speak",
          "~2 мин",
          "Расскажи вслух о том, как ты проверяешь новости и посты. Используй credible source, to verify, to fact-check, a primary source, evidence.",
          {
            audio: [
              "First, I check who wrote the article and when it was published.",
              "Then I look for the same news on reliable websites.",
              "If a story has no evidence, I do not share it.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах по проверке информации",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. According to the article says that the vaccine is dangerous.\n2. You should verify the news on other source.\n3. The article gives a lot of evidences.\n4. Before you share, check if the source is credibility.",
          {
            answer:
              "1. According to the article, the vaccine is dangerous.\n2. You should verify the news in other sources.\n3. The article gives a lot of evidence.\n4. Before you share, check if the source is credible.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-06",
      title: "Косвенная речь: передаём чужие заявления и слухи",
      summary:
        "Учимся передавать чужие заявления, слухи и опровержения в косвенной речи.",
      blocks: [
        p(
          "Читая новости и соцсети, мы постоянно пересказываем чужие слова: The article claimed that…, The company announced that…, Scientists denied that…, Witnesses said that…. Глаголы для передачи слов: to claim (утверждать, часто без доказательств), to state (заявлять, официально), to announce (объявлять), to admit (признавать), to deny (отрицать), to warn (предупреждать), to report (сообщать), to prove / to show (доказывать / показывать). После них — косвенная речь со сдвигом времён: The article claimed that the vaccine was dangerous. Scientists denied that it caused autism. He warned that the fake news would spread quickly.",
        ),
        table(
          ["Глагол", "Оттенок", "Пример"],
          [
            {
              cells: ["claim", "утверждать (без уверенности в правде)", "The article claimed that the drink could cure cancer."],
              audio: ["The article claimed that the drink could cure cancer."],
            },
            {
              cells: ["state / announce", "официально заявлять / объявлять", "The company announced that it would close the factory."],
              audio: ["The company announced that it would close the factory."],
            },
            {
              cells: ["deny", "отрицать", "Scientists denied that the drug caused any harm."],
              audio: ["Scientists denied that the drug caused any harm."],
            },
            {
              cells: ["admit", "признавать (часто с неохотой)", "The minister admitted that the figures had been wrong."],
              audio: ["The minister admitted that the figures had been wrong."],
            },
            {
              cells: ["warn", "предупреждать", "Experts warned that the fake video could spread quickly."],
              audio: ["Experts warned that the fake video could spread quickly."],
            },
            {
              cells: ["prove / show", "доказывать / показывать (о данных)", "The study showed that most people could not spot a deepfake."],
              audio: ["The study showed that most people could not spot a deepfake."],
            },
          ],
        ),
        note(
          "После to deny, to admit, to claim, to announce, to warn, to state идёт косвенная речь со сдвигом времён: He claimed that he was ill. С отрицанием: He denied stealing the money / He denied that he had stolen the money (не denied to steal). После to warn можно сказать warn somebody that… или warn somebody about something. После to claim — claim to do / claim that…: He claims to know the truth.",
        ),
        list([
          "The article claimed that the vaccine was dangerous, but scientists denied it.",
          "The company announced that it would delete the fake accounts.",
          "Experts warned that the fake video could spread quickly.",
          "The study showed that most people could not spot a deepfake.",
          "The platform admitted that some user data had been leaked.",
          "One post claimed that the photo was taken in Paris, but it was actually taken in Rome.",
        ]),
        quiz(
          [
            q(
              "В новостях: «The company ___ that it would delete all fake accounts». Выбери глагол, который уместен для официального заявления организации.",
              ["announced", "claimed to", "denied", "warned"],
              0,
              "Announce — официально объявлять. Claim — утверждать (без гарантии правды), deny — отрицать, warn — предупреждать.",
            ),
            q(
              "В статье: «The minister ___ that the figures had been wrong, although he had denied it for months». Какое слово означает «признал (с неохотой)»?",
              ["claimed", "admitted", "denied", "announced"],
              1,
              "Admit — признавать (часто неохотно). Deny — отрицать; announce — объявлять.",
            ),
            q(
              "В интервью: «He claimed that the video was fake, and the platform denied that it ___ been edited». Выбери правильную форму.",
              ["have been", "was been", "had been", "has been"],
              2,
              "Согласование времён в косвенной речи: denied that it had been edited (Past Perfect).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай заявления и слухи в косвенной речи",
          "write",
          "~4 мин",
          "Перепиши предложения в косвенной речи, используя глаголы claim, deny, warn, admit, announce.\n1. «The video was filmed in our city», wrote a user. → A user claimed …\n2. «We did not share our users' data with anyone», said the company. → The company denied …\n3. «The photo was edited», experts said. → Experts warned …\n4. «We made a mistake with the figures», the minister said. → The minister admitted …\n5. «We will launch a new fact-checking tool next week», the platform said. → The platform announced …",
          {
            answer:
              "1. A user claimed that the video had been filmed in our city.\n2. The company denied that it had shared its users' data with anyone.\n3. Experts warned that the photo had been edited.\n4. The minister admitted that they had made a mistake with the figures.\n5. The platform announced that it would launch a new fact-checking tool the following week.",
          },
        ),
        task(
          "speak-1",
          "Слухи и опровержения",
          "speak",
          "~2 мин",
          "Перескажи вслух три новости или слуха, которые ты недавно видел(а) в интернете, используя косвенную речь и глаголы claim, deny, warn, report.",
          {
            audio: [
              "A post claimed that the new law would ban all phones in schools.",
              "The ministry denied that the law had been approved.",
              "Experts warned that the fake video could go viral.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в косвенной речи",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The article claimed that the vaccine is dangerous.\n2. The company denied to share the data.\n3. Experts warned that the video will spread quickly.\n4. He admitted to steal the money.",
          {
            answer:
              "1. The article claimed that the vaccine was dangerous.\n2. The company denied sharing the data. (или …denied that it had shared the data.)\n3. Experts warned that the video would spread quickly.\n4. He admitted stealing the money. (или …admitted that he had stolen the money.)",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-07",
      title: "Свобода слова и цензура в интернете",
      summary:
        "Учимся обсуждать свободу слова, цензуру и модерацию контента в интернете.",
      blocks: [
        p(
          "Интернет поставил перед обществом трудный вопрос: где заканчивается свобода слова (freedom of speech / freedom of expression) и начинается ответственность за вредный контент? Сторонники свободы слова говорят, что censorship (цензура) и удаление постов ограничивают право людей на информацию и критику власти. Сторонники модерации отвечают, что platforms должны удалять harmful content: hate speech (язык вражды), угрозы, disinformation, deepfakes. Между двумя крайностями — content moderation (модерация контента): прозрачные правила, апелляции, удаление явной лжи и угроз, но не инакомыслия. Полезно различать: to censor (цензурировать), to remove / to take down (удалять), to ban (запрещать), to restrict (ограничивать), to flag (помечать).",
        ),
        table(
          ["Понятие", "Что значит", "Пример"],
          [
            {
              cells: ["freedom of speech", "право свободно выражать мнение", "Freedom of speech does not protect threats or calls to violence."],
              audio: ["Freedom of speech does not protect threats or calls to violence."],
            },
            {
              cells: ["censorship", "контроль и запрет публикаций", "Internet censorship limits access to independent websites."],
              audio: ["Internet censorship limits access to independent websites."],
            },
            {
              cells: ["content moderation", "модерация контента по правилам платформы", "Platforms are investing in content moderation to remove harmful posts quickly."],
              audio: ["Platforms are investing in content moderation to remove harmful posts quickly."],
            },
            {
              cells: ["hate speech", "язык вражды, оскорбления по групповому признаку", "Hate speech targets people because of their race, religion or sexual orientation."],
              audio: ["Hate speech targets people because of their race, religion or sexual orientation."],
            },
            {
              cells: ["harmful content", "вредный контент", "Moderators have to remove harmful content such as threats or fake medical advice."],
              audio: ["Moderators have to remove harmful content such as threats or fake medical advice."],
            },
            {
              cells: ["to ban / to restrict", "запрещать / ограничивать", "Some countries ban social networks for children under a certain age."],
              audio: ["Some countries ban social networks for children under a certain age."],
            },
          ],
        ),
        note(
          "Freedom of speech — устойчивое выражение без артикля the; так же freedom of expression, freedom of the press. Censorship — неисчисляемое (без a). To censor — «цензурировать, вырезать»: The film was censored. To ban somebody from doing something — запретить кому-то что-то; to be banned from the platform — быть заблокированным на платформе.",
        ),
        list([
          "In my opinion, platforms should remove harmful content but not limit freedom of speech.",
          "Freedom of speech does not protect threats or calls to violence.",
          "Internet censorship limits access to independent websites.",
          "Hate speech targets people because of their race, religion or sexual orientation.",
          "Platforms are investing in content moderation to remove harmful posts quickly.",
          "If platforms followed clear and transparent rules, users would trust content moderation more.",
        ]),
        quiz(
          [
            q(
              "В эссе о свободе слова: «In my opinion, platforms should remove harmful content but not limit ___ of speech». Какой вариант грамматически правильный?",
              ["freedom", "the freedom", "a freedom", "free"],
              0,
              "Устойчивое выражение freedom of speech употребляется без артикля.",
            ),
            q(
              "В статье о медиа: «___ is a system in which the state or platforms control what people can publish». Какое слово точнее всего заполнит пропуск?",
              ["A censorship", "Censor", "Censoring", "Censorship"],
              3,
              "Censorship — неисчисляемое существительное «цензура». Censor — цензор, to censor — цензурировать.",
            ),
            q(
              "В новостях: «The video was ___ from the platform after thousands of complaints». Выбери правильную пассивную форму.",
              ["banning", "to ban", "banned", "ban"],
              2,
              "Пассив: was banned from the platform — был запрещён, удалён с платформы.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Свобода слова или цензура: вставь слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: censorship, freedom, moderation, hate, harmful, restrict.\n1. ___ of speech is a basic right in a democratic society.\n2. ___ speech attacks people because of their race, religion or gender.\n3. The platform uses a mix of artificial intelligence and human moderators for content ___.\n4. Some governments ___ access to certain websites.\n5. ___ is a serious problem: the state should not decide what citizens can read.\n6. Moderators must remove ___ content such as threats and fake medical advice.",
          {
            answer:
              "1. Freedom\n2. Hate\n3. moderation\n4. restrict\n5. Censorship\n6. harmful",
          },
        ),
        task(
          "speak-1",
          "Свобода слова в интернете",
          "speak",
          "~2 мин",
          "Выскажи вслух своё мнение: должны ли платформы удалять посты и блокировать аккаунты? Приведи два аргумента «за» и один «против». Используй freedom of speech, censorship, content moderation, harmful content, hate speech.",
          {
            audio: [
              "In my opinion, platforms should remove harmful content but not limit freedom of speech.",
              "Censorship can be dangerous because the state may use it to silence criticism.",
              "If platforms explained their rules clearly, users would accept content moderation more easily.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в эссе о свободе слова",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Censorship are a serious limitation of freedom of expression.\n2. The film was censor because it contained political ideas.\n3. The platform restricted the access to the website for children.\n4. Many people think that content moderation limit freedom of speech.",
          {
            answer:
              "1. Censorship is a serious limitation of freedom of expression.\n2. The film was censored because it contained political ideas.\n3. The platform restricted access to the website for children.\n4. Many people think that content moderation limits freedom of speech.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-08",
      title: "Пишем текст «Как отличить правду от фейка»",
      summary:
        "Пишем текст из 7–8 предложений с практическими советами, как отличить правду от фейка.",
      blocks: [
        p(
          "Текст-инструкция «Как отличить правду от фейка» состоит из 7–8 предложений. План: 1) вступление — в интернете много ложной информации, поэтому важно проверять её; 2) первый шаг — проверить автора и дату; 3) второй шаг — найти другие источники и первоисточник; 4) третий шаг — обратить внимание на заголовок и эмоции; 5) четвёртый шаг — проверить фото и видео (screenshot, обратный поиск по картинке, deepfakes); 6) что делать с сомнительной информацией (не делиться, сообщить о фейке); 7) вывод. Используй First, Then, Next, Finally, If you see…, you should…, Never share… until you…",
        ),
        list(
          [
            "Вступление: Every day we see hundreds of posts, and not all of them are true.",
            "Шаг 1: First, check who wrote the post and when it was published.",
            "Шаг 2: Then look for the same news on trusted websites or find the original source.",
            "Шаг 3: Pay attention to clickbait headlines and emotional language: they are designed to make you share.",
            "Шаг 4: Check photos and videos: a deepfake or an old picture can look completely real.",
            "Если сомневаешься: Do not share the post until you have verified it.",
            "Вывод: If we all checked the facts before clicking «share», fake news would spread much more slowly.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            {
              cells: ["First, check who wrote it.", "Сначала проверь, кто это написал.", "First, check who wrote the post and when it was published."],
              audio: ["First, check who wrote the post and when it was published."],
            },
            {
              cells: ["look for the same news on…", "поищи ту же новость на…", "Then look for the same news on trusted websites."],
              audio: ["Then look for the same news on trusted websites."],
            },
            {
              cells: ["pay attention to…", "обрати внимание на…", "Pay attention to clickbait headlines and emotional language."],
              audio: ["Pay attention to clickbait headlines and emotional language."],
            },
            {
              cells: ["be designed to…", "быть рассчитанным на то, чтобы…", "They are designed to make you share the post."],
              audio: ["They are designed to make you share the post."],
            },
            {
              cells: ["Do not share… until you have verified it.", "Не делись, пока не проверишь.", "Do not share the post until you have verified it."],
              audio: ["Do not share the post until you have verified it."],
            },
            {
              cells: ["If we all…, fake news would…", "если бы мы все…, фейки бы…", "If we all checked the facts before clicking share, fake news would spread much more slowly."],
              audio: ["If we all checked the facts before clicking share, fake news would spread much more slowly."],
            },
          ],
        ),
        note(
          "Самопроверка: 1) каждый шаг начинается со слова-связки (First, Then, Next, Finally) и содержит конкретный совет; 2) есть хотя бы одно условное предложение и один пассив (fake news is designed to…, photos can be edited); 3) не забудь слова из урока: credible source, to verify, fact-checking, clickbait headline, deepfake, to debunk; 4) в заключении — призыв к действию.",
        ),
        quiz(
          [
            q(
              "В тексте-инструкции «Как отличить правду от фейка»: «___ you have verified the story, do not share it». Какое слово точнее всего заполнит пропуск?",
              ["Until", "Since", "Although", "Despite"],
              0,
              "Until = «до тех пор, пока не»: Do not share the post until you have verified it. Since, although и despite не передают нужного значения предела.",
            ),
            q(
              "В инструкции: «Pay attention to the headline: a ___ headline is designed to make you click without thinking». Какое слово точнее всего описывает заголовок, заманивающий кликами?",
              ["balanced", "clickbait", "credible", "factual"],
              1,
              "Clickbait headline — кликбейтный заголовок, который заманивает читателя кликнуть.",
            ),
            q(
              "В заключении текста о фейках нужна фраза с призывом проверять информацию. Выбери наиболее уместное предложение.",
              [
                "If we all checked the facts before sharing, fake news would spread much more slowly.",
                "I like reading news on my phone.",
                "Fake news is bad.",
                "In my city there are many newspapers.",
              ],
              0,
              "Итог подводит только вариант If we all checked the facts before sharing, fake news would spread much more slowly: в нём есть условное предложение и призыв к действию; остальные — банальности.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Как отличить правду от фейка»",
          "write",
          "~7 мин",
          "Напиши 7–8 предложений по плану урока. Используй минимум четыре выражения из таблицы, одно условное предложение и одну пассивную конструкцию.",
          {
            answer:
              "Образец: Every day we see hundreds of posts, and not all of them are true. First, check who wrote the post and when it was published. Then look for the same news on trusted websites or find the original source. Pay attention to clickbait headlines and emotional language: they are designed to make you share the post without thinking. Check photos and videos too, because a deepfake or an old picture can look completely real. Do not share the post until you have verified it with at least two credible sources. If you see a fake, report it to the platform instead of arguing with trolls. If we all checked the facts before clicking share, fake news would spread much more slowly.",
          },
        ),
        task(
          "speak-1",
          "Объясни, как отличить правду от фейка",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая. Представь, что ты объясняешь эти правила младшему брату или сестре.",
          {
            audio: [
              "First, check who wrote the post and when it was published.",
              "Then look for the same news on trusted websites.",
              "Do not share the post until you have verified it.",
              "If we all checked the facts before sharing, fake news would spread much more slowly.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый текст-инструкцию «Как защитить свои данные в интернете» (7–8 предложений), сохранив структуру с шагами First, Then, Next, Finally.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-digital-literacy-09",
      title: "Дискуссия о социальных сетях и их влиянии",
      summary:
        "Учимся вести дискуссию о социальных сетях: обсуждаем плюсы и минусы, приводим примеры и возражаем.",
      blocks: [
        p(
          "Социальные сети — благодатная тема для дискуссии: они соединяют людей, но могут вызывать одиночество, тревогу и зависимость; дают голос обычным людям, но распространяют misinformation и hate speech. Чтобы дискуссия была убедительной, используйте структуру: тезис → пример → вывод. Полезные фразы: On the one hand…, on the other hand…; I see your point, but…; For example / For instance…; That's true, however…; It depends on…; In my experience…; To sum up…",
        ),
        table(
          ["Задача", "Фразы", "Пример"],
          [
            {
              cells: ["Высказать мнение", "In my opinion…, I would argue that…", "In my opinion, social networks do more good than harm if you use them wisely."],
              audio: ["In my opinion, social networks do more good than harm if you use them wisely."],
            },
            {
              cells: ["Плюсы", "to bring people together, to keep in touch, to give a voice to…", "Social media help us keep in touch with friends who live far away."],
              audio: ["Social media help us keep in touch with friends who live far away."],
            },
            {
              cells: ["Минусы", "to feel lonely, cyberbullying, misinformation, to be addicted", "They connect us, but they can also make us feel lonely and anxious."],
              audio: ["They connect us, but they can also make us feel lonely and anxious."],
            },
            {
              cells: ["Сослаться на опыт", "In my experience…, For example…", "In my experience, people share misinformation because they want to be the first to tell the news."],
              audio: ["In my experience, people share misinformation because they want to be the first to tell the news."],
            },
            {
              cells: ["Возразить", "I see your point, but… / That's true, however…", "I see your point, but the same platform that spreads fake news can also debunk it."],
              audio: ["I see your point, but the same platform that spreads fake news can also debunk it."],
            },
            {
              cells: ["Подвести итог", "To sum up, … / It depends on…", "To sum up, social networks are a tool: everything depends on how we use them."],
              audio: ["To sum up, social networks are a tool: everything depends on how we use them."],
            },
          ],
        ),
        note(
          "В дискуссии избегайте обобщений: не «Social media is bad for everyone», а Many teenagers feel anxious after spending hours on social media. Смягчающие выражения делают речь естественной: to some extent, in many cases, it depends on, not always. Слово social media в современном английском обычно согласуется с глаголом во множественном числе: Social media connect people / have changed our lives.",
        ),
        list([
          "— Do social networks bring people together?",
          "— They connect us, but they can also make us feel lonely.",
          "— I see your point, but is it fair to blame the platforms for everything?",
          "— Not everything, no. But algorithms are designed to keep us scrolling, and that is a problem.",
          "— That's true. However, the same platforms help small businesses and give a voice to people who were ignored before.",
          "— To sum up, social networks are a tool: everything depends on how we use them.",
        ]),
        quiz(
          [
            q(
              "В дискуссии о соцсетях собеседник говорит: «Social networks only make people lonely and anxious». Ты хочешь возразить и привести пример. Выбери лучший ответ.",
              [
                "I don't know.",
                "I see your point, but in my experience they help people keep in touch with friends who live far away.",
                "You are completely wrong.",
                "No, they don't.",
              ],
              1,
              "Вежливое возражение с примером: I see your point, but… + конкретный аргумент.",
            ),
            q(
              "В обсуждении влияния соцсетей: «Social media ___ people who were ignored by traditional news». Какая форма глагола правильная?",
              ["have given voice to", "has given voice for", "have given a voice to", "has given a voice to"],
              2,
              "Give a voice to somebody — дать голос кому-либо; social media согласуется с глаголом во множественном числе: have given.",
            ),
            q(
              "Дискуссия о соцсетях подходит к концу, и ты хочешь подвести итог. Выбери подходящую фразу.",
              ["To sum up, social networks are a tool: everything depends on how we use them.", "I think social networks are good.", "For example, I use Instagram every day.", "You don't understand anything about it."],
              0,
              "To sum up… — итоговая фраза; в ней есть обобщающая мысль, а не просто пример или личное мнение.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши дискуссию о социальных сетях",
          "write",
          "~5 мин",
          "Напиши диалог из 5–6 реплик на тему «Социальные сети: польза или вред?». Используй минимум четыре фразы из таблицы: выражение мнения, аргумент «за», аргумент «против», возражение и итог.",
          {
            answer:
              "Образец: — Do social networks do more harm than good?\n— In my opinion, they do more good than harm if you use them wisely. They help us keep in touch with friends who live far away.\n— I see your point, but they can also make us feel lonely and anxious. And misinformation spreads so fast.\n— That's true, however, the same platforms help small businesses and give a voice to people who were ignored before.\n— Maybe. But algorithms are designed to keep us scrolling for hours.\n— To sum up, social networks are a tool: everything depends on how we use them.",
          },
        ),
        task(
          "speak-1",
          "Разыграй дискуссию",
          "speak",
          "~2 мин",
          "Разыграй диалог из задания write-1 вслух, меняя роли. Следи за интонацией вежливого возражения.",
          {
            audio: [
              "Do social networks do more harm than good?",
              "I see your point, but they can also make us feel lonely and anxious.",
              "That's true, however, the same platforms help small businesses and give a voice to people who were ignored before.",
              "To sum up, social networks are a tool: everything depends on how we use them.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Устное выступление для преподавателя",
          "teacher",
          "~3 мин",
          "Подготовь и запиши на диктофон выступление на 60–90 секунд «Социальные сети: польза или вред?». Назови два аргумента «за», два «против» и свой вывод. Используй лексику урока: misinformation, filter bubble, cyberbullying, to keep in touch, freedom of speech.",
          {
            answer:
              "Чек-лист: 2 аргумента «за» (to keep in touch, to give a voice to…), 2 аргумента «против» (misinformation, cyberbullying / filter bubble), итог с To sum up…, минимум 4 слова из словаря урока.",
          },
        ),
      ],
    },
  ],
};
