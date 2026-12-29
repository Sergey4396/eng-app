// Урок B1.1 · Тема «Медиа и новости» (media-news).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const MEDIA_NEWS_LESSON: CourseLesson = {
  slug: "media-news",
  title: "Медиа и новости",
  subtitle:
    "Говорим о новостях, СМИ и интернете: Past Simple Passive, источники новостей, части новости и работа журналистов, фейковые новости и надёжные источники, мнение о медиа и короткая новость о школьном событии.",
  sections: [
    {
      itemId: "b1a-media-news-01",
      title: "Past Simple Passive: was / were + V3",
      summary: "Строим страдательный залог прошедшего времени: The article was published yesterday. The match was watched by millions of people. The tower was built in 1890.",
      blocks: [
        p(
          "Past Simple Passive (страдательный залог прошедшего времени) строится по формуле was / were + третья форма глагола (V3). Он нужен, когда мы говорим о прошлом и хотим выделить само действие или его результат: The article was published yesterday. Кто именно опубликовал статью, неважно или неизвестно.",
        ),
        table(
          ["Активный залог (Past Simple)", "Пассивный залог (Past Simple)", "Перевод"],
          [
            ["The journalist wrote the article.", "The article was written by the journalist.", "Статья была написана журналистом."],
            ["Millions of people watched the match.", "The match was watched by millions of people.", "Матч смотрели миллионы людей."],
            ["They built the tower in 1890.", "The tower was built in 1890.", "Башня была построена в 1890 году."],
            ["Someone stole my bike yesterday.", "My bike was stolen yesterday.", "Мой велосипед украли вчера."],
            ["They didn't publish the story.", "The story wasn't published.", "Историю не опубликовали."],
            ["Did they invite you?", "Were you invited?", "Тебя пригласили?"],
          ],
        ),
        note(
          "Was — для I, he, she, it и существительных в единственном числе; were — для you, we, they и множественного числа. Вопрос: Was it published? Were they invited? Отрицание: wasn't / weren't + V3. Слова-подсказки прошедшего времени: yesterday, last week, in 1890, two days ago.",
        ),
        list([
          "write — wrote — written; build — built — built",
          "steal — stole — stolen; make — made — made",
          "see — saw — seen; show — showed — shown",
          "win — won — won; give — gave — given; find — found — found",
          "The new school was opened last week. — Новую школу открыли на прошлой неделе.",
          "Two people were injured in the accident. — Два человека пострадали в аварии.",
        ]),
        quiz(
          [
            q("The article ___ yesterday.", ["published", "was published", "were published", "is published"], 1, "Единственное число + yesterday → was published."),
            q("The match ___ by millions of people.", ["watched", "was watched", "were watched", "is watched"], 1, "The match — единственное число → was watched."),
            q("These photos ___ taken last summer.", ["was", "were", "did", "are"], 1, "These photos — множественное число → were taken."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй в Past Simple Passive",
          "write",
          "~3 мин",
          "Перепиши предложения в Past Simple Passive:\n1. The journalist wrote an article about the match.\n2. Millions of people watched the final.\n3. They built this school in 1990.\n4. Someone stole my bike yesterday.\n5. They didn't invite me to the party.",
          { answer: "1. An article about the match was written by the journalist.\n2. The final was watched by millions of people.\n3. This school was built in 1990.\n4. My bike was stolen yesterday.\n5. I wasn't invited to the party." },
        ),
        task(
          "check-1",
          "Найди и исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The article were published yesterday.\n2. The match was watch by millions of people.\n3. The tower was build in 1890.\n4. My bike were stolen yesterday.\n5. They was invited to the concert.",
          { answer: "1. The article was published yesterday.\n2. The match was watched by millions of people.\n3. The tower was built in 1890.\n4. My bike was stolen yesterday.\n5. They were invited to the concert." },
        ),
        task(
          "speak-1",
          "Расскажи, что было сделано вчера",
          "speak",
          "~2 мин",
          "Скажи 4 предложения в Past Simple Passive о вчерашнем дне: что было сделано дома, в школе или в городе. Например: The homework was finished at nine o'clock.",
          { audio: ["The homework was finished at nine o'clock.", "A new café was opened in our street last week.", "The match was watched by thousands of people.", "My bike was repaired yesterday."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-02",
      title: "Когда и кем что-то было сделано",
      summary: "Говорим, когда и кем что-то было сделано: The first phone was invented in 1973. The film was directed by a famous director.",
      blocks: [
        p(
          "В Past Simple Passive мы часто указываем время (in 1973, last week, two days ago) и автора действия (by a famous director, by a young writer). Чтобы спросить о времени, используем When was…?, об авторе — Who was… by?, о месте — Where was…?",
        ),
        table(
          ["Вопрос", "Ответ-образец", "Перевод"],
          [
            ["When was the first phone invented?", "It was invented in 1973.", "Когда изобрели первый телефон? — В 1973 году."],
            ["Who was the film directed by?", "It was directed by a famous director.", "Кем снят фильм? — Известным режиссёром."],
            ["Where was the article published?", "It was published in a popular magazine.", "Где была опубликована статья? — В популярном журнале."],
            ["When was the tower built?", "It was built in 1890.", "Когда построили башню? — В 1890 году."],
            ["Were you invited to the party?", "Yes, I was. / No, I wasn't.", "Тебя пригласили на вечеринку? — Да. / Нет."],
          ],
        ),
        note(
          "В вопросе с who предлог by ставится в конец: Who was this book written by? — Кем написана эта книга? С глаголами invent, build, write, direct, paint, discover, publish, open часто используем пассив: The first phone was invented in 1973. The tower was built in 1889. The book was written by a famous writer.",
        ),
        list([
          "The first phone was invented in 1973.",
          "The Eiffel Tower was built in 1889.",
          "This film was directed by a famous director.",
          "The story was written by a young journalist.",
          "The new stadium was opened last month.",
          "The winners were given prizes at the ceremony.",
        ]),
        quiz(
          [
            q("Who ___ the film directed by?", ["was", "were", "did", "is"], 0, "The film — единственное число → was directed."),
            q("The first phone ___ in 1973.", ["invented", "was invented", "were invented", "is invented"], 1, "Единственное число + in 1973 → was invented."),
            q("— Were you invited to the party? — Yes, I ___.", ["was", "were", "did", "am"], 0, "I → was в кратком ответе: Yes, I was."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай факты и запиши год",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай четыре факта. Запиши год или имя, о которых идёт речь.",
          {
            audio: [
              "The first phone was invented in 1973.",
              "The Eiffel Tower was built in 1889.",
              "The film was directed by a famous Italian director.",
              "The new school was opened in 2020.",
            ],
            answer: "1. 1973\n2. 1889\n3. a famous Italian director\n4. 2020",
          },
        ),
        task(
          "write-1",
          "Составь вопросы к фактам",
          "write",
          "~3 мин",
          "Составь вопросы к выделенным словам:\n1. The first phone was invented in 1973. (When…?)\n2. The film was directed by a famous director. (Who… by?)\n3. The article was published in a popular magazine. (Where…?)\n4. The tower was built in 1890. (When…?)",
          { answer: "1. When was the first phone invented?\n2. Who was the film directed by?\n3. Where was the article published?\n4. When was the tower built?" },
        ),
        task(
          "speak-1",
          "Расскажи о известном здании или фильме",
          "speak",
          "~2 мин",
          "Расскажи о каком-нибудь известном здании, фильме или изобретении, используя Past Simple Passive: was built, was opened, was written, was directed, was invented.",
          { audio: ["The Eiffel Tower was built in 1889.", "This film was directed by a famous director.", "The story was written by a young journalist."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-03",
      title: "Активный и пассивный залог",
      summary: "Различаем активный и пассивный залог: The journalist wrote an article. — The article was written by a journalist.",
      blocks: [
        p(
          "В активном залоге подлежащее само выполняет действие: The journalist wrote an article — Журналист написал статью. В пассивном залоге действие выполняется над подлежащим: The article was written by a journalist — Статья была написана журналистом. Если исполнитель неизвестен или неважен, в новостях чаще используют пассив: The road was closed. A new hospital was opened.",
        ),
        table(
          ["Залог", "Что важнее", "Пример", "Перевод"],
          [
            ["Active", "кто делает", "The journalist wrote an article.", "Журналист написал статью."],
            ["Passive", "что произошло с предметом", "The article was written by a journalist.", "Статья была написана журналистом."],
            ["Active", "кто сделал", "Someone stole the painting.", "Кто-то украл картину."],
            ["Passive", "что случилось", "The painting was stolen.", "Картину украли."],
            ["Active", "они / люди", "They closed the road after the accident.", "Дорогу закрыли после аварии."],
            ["Passive", "чаще в новостях", "The road was closed after the accident.", "Дорогу закрыли после аварии."],
          ],
        ),
        note(
          "Если в пассивном предложении указан исполнитель, используем by: by a journalist, by my mum. Местоимения меняются: me → by me, him → by him, them → by them. Если исполнитель неизвестен или неважен, не называем его: My bike was stolen (не обязательно Someone stole my bike, хотя оба варианта правильные).",
        ),
        list([
          "The teacher checked our tests. → Our tests were checked.",
          "Millions of people use the internet. → The internet is used by millions of people.",
          "They built this school in 2010. → This school was built in 2010.",
          "The news was announced on TV. — Новость объявили по телевизору (без исполнителя).",
          "The song was written by a famous singer. — Песня была написана известной певицей (с исполнителем).",
        ]),
        quiz(
          [
            q("Какое из предложений о статье стоит в пассивном залоге?", ["The journalist wrote an article.", "The article was written by a journalist.", "The journalist is writing an article.", "The article wrote a journalist."], 1, "Пассив: was + written + by a journalist."),
            q("The song ___ by a famous singer.", ["wrote", "was written", "were written", "writes"], 1, "The song — единственное число → was written."),
            q("The road ___ after the accident.", ["closed", "was closed", "were closed", "is closing"], 1, "Дорогу закрыли → пассив, единственное число: was closed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Активный залог → пассивный",
          "write",
          "~3 мин",
          "Переделай предложения из активного залога в пассивный:\n1. The journalist wrote an article about the match.\n2. Someone stole the painting from the museum.\n3. They closed the road after the accident.\n4. A famous director made this film.\n5. The teacher checked our tests.",
          { answer: "1. An article about the match was written by the journalist.\n2. The painting was stolen from the museum.\n3. The road was closed after the accident.\n4. This film was made by a famous director.\n5. Our tests were checked." },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~3 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. The article was wrote by a journalist.\n2. The road were closed after the accident.\n3. The painting was steal from the museum.\n4. The song was written by a famous singer? — Yes, it did.\n5. Our tests was checked by the teacher.",
          { answer: "1. The article was written by a journalist.\n2. The road was closed after the accident.\n3. The painting was stolen from the museum.\n4. Was the song written by a famous singer? — Yes, it was.\n5. Our tests were checked by the teacher." },
        ),
        task(
          "speak-1",
          "Актив или пассив",
          "speak",
          "~2 мин",
          "Скажи по два предложения об одном и том же событии: одно в активном залоге, одно в пассивном. Например: The journalists published the news. — The news was published by journalists.",
          { audio: ["The journalists published the news. — The news was published by journalists.", "Someone stole my bike. — My bike was stolen.", "They built a new school. — A new school was built."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-04",
      title: "Источники новостей и виды СМИ",
      summary: "Называем источники новостей и виды СМИ: newspapers, magazines, the news, a news website, social media, a TV channel, a radio station.",
      blocks: [
        p(
          "Откуда мы узнаём новости? Из газет (newspapers), журналов (magazines), телевидения (the news, TV channels), радио (the radio), новостных сайтов (news websites) и социальных сетей (social media). С каждым источником связаны свои глаголы: watch the news, read a newspaper, listen to the radio, follow a channel.",
        ),
        table(
          ["Источник", "Что делаем", "Пример"],
          [
            ["the news", "watch / listen to", "My dad watches the news at nine o'clock."],
            ["a newspaper", "read", "My grandfather still buys a newspaper every morning."],
            ["a magazine", "read", "She reads a magazine about fashion."],
            ["a TV channel", "watch", "This TV channel shows a lot of nature programmes."],
            ["the radio", "listen to", "I usually listen to the radio in the car."],
            ["a news website", "check / read", "I check news websites on my phone."],
            ["social media", "use / follow", "Many people get news from social media."],
          ],
        ),
        note(
          "The news — всегда с the и без -s, глагол в единственном числе: The news is interesting (не are). Говорим watch the news (смотреть новости), listen to the news (слушать новости), read the news (читать новости). «По радио» — on the radio, «по телевизору» — on TV, «в интернете» — on the internet, «в соцсетях» — on social media.",
        ),
        list([
          "the news — новости (по ТВ, радио, в интернете)",
          "a newspaper — газета; a magazine — журнал",
          "a TV channel — телеканал; a radio station — радиостанция",
          "a news website — новостной сайт",
          "social media — социальные сети",
          "a source of news — источник новостей",
        ]),
        quiz(
          [
            q("I usually listen to ___ radio in the morning.", ["a", "the", "—", "an"], 1, "listen to the radio — устойчивое сочетание с the."),
            q("The news ___ very interesting today.", ["are", "were", "is", "be"], 2, "news — неисчисляемое слово, глагол в единственном числе: is."),
            q("Выбери правильную фразу о том, откуда люди узнают новости.", ["I get the news from news websites and social media.", "I get the news from news website and social medias.", "I watch the news on the radio.", "I listen to the news on TV."], 0, "get the news from…; news websites и social media — без -s."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "listen-1",
          "Послушай и определи источник",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай, откуда люди узнают новости. Запиши источник для каждого говорящего.",
          {
            audio: [
              "I always listen to the news on the radio in my car.",
              "My mum buys a newspaper every morning.",
              "I get the news from social media and news websites.",
              "My little brother watches the news on TV with our dad.",
            ],
            answer: "1. the radio\n2. a newspaper\n3. social media and news websites\n4. TV",
          },
        ),
        task(
          "write-1",
          "Вставь предлог",
          "write",
          "~2 мин",
          "Вставь предлог on, in, to или from:\n1. I listen ___ the radio in the morning.\n2. My dad watches the news ___ TV.\n3. She reads the news ___ the newspaper.\n4. Many people get news ___ social media.\n5. I check news websites ___ my phone.",
          { answer: "1. to\n2. on\n3. in\n4. from\n5. on" },
        ),
        task(
          "speak-1",
          "Откуда ты узнаёшь новости",
          "speak",
          "~2 мин",
          "Расскажи, откуда ты и твоя семья узнаёте новости: какие источники используете, как часто, что вам нравится больше всего.",
          { audio: ["I usually get the news from social media and news websites.", "My parents watch the news on TV in the evening.", "My grandfather reads a newspaper every morning."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-05",
      title: "Части новости и действия журналистов",
      summary: "Называем части новости и действия журналистов: a headline, an article, an interview, a report, a photo; to publish, to report, to interview, to broadcast.",
      blocks: [
        p(
          "Любая новость состоит из частей: a headline (заголовок), an article (статья), an interview (интервью), a report (репортаж), a photo (фотография). Журналисты пишут и публикуют материалы, берут интервью, готовят репортажи, а телеканалы транслируют их в эфир.",
        ),
        table(
          ["Слово", "Перевод", "Пример"],
          [
            ["a headline", "заголовок", "The headline was so shocking that I bought the magazine."],
            ["an article", "статья", "I read an interesting article about space travel."],
            ["an interview", "интервью", "The singer gave an interview to a popular TV channel."],
            ["a report", "репортаж, отчёт", "Did you read the report about the new school?"],
            ["a photo", "фотография", "The photo of the match was on the front page."],
            ["publish", "публиковать", "The magazine will publish my story next month."],
            ["report", "сообщать (в новостях)", "The channel reported the news at six o'clock."],
            ["interview", "брать интервью", "The journalist interviewed the young writer."],
            ["broadcast", "транслировать", "The channel broadcast the match live."],
          ],
        ),
        note(
          "Interview и report могут быть и существительными, и глаголами: give an interview (дать интервью), do an interview with someone (взять интервью у кого-то), report the news (сообщать новости). Broadcast — неправильный глагол: broadcast — broadcast — broadcast (без -ed). Publish — правильный: publish — published.",
        ),
        list([
          "write an article — написать статью",
          "take a photo — сделать фото",
          "give an interview — дать интервью",
          "publish a report — опубликовать репортаж",
          "broadcast the news live — транслировать новости в прямом эфире",
          "check the facts — проверить факты",
        ]),
        quiz(
          [
            q("The ___ of the article was so interesting that I read the whole text.", ["headline", "interview", "photo", "channel"], 0, "Заголовок привлёк внимание → headline."),
            q("The singer gave an ___ to a popular TV channel.", ["article", "interview", "report", "editor"], 1, "give an interview — дать интервью."),
            q("The channel ___ the final match live yesterday.", ["broadcasted", "broadcast", "broadcasts", "was broadcast"], 1, "broadcast — неправильный глагол: прошедшее время broadcast без -ed."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь слово",
          "write",
          "~3 мин",
          "Вставь подходящее слово: headline, article, interview, report, broadcast, publish.\n1. I read an interesting ___ about space travel in the magazine.\n2. The ___ was so shocking that I bought the newspaper.\n3. The singer gave an ___ to a popular TV channel.\n4. Our reporter prepared a ___ about the football match.\n5. The channel will ___ the final match live.\n6. The magazine will ___ my story next month.",
          { answer: "1. article\n2. headline\n3. interview\n4. report\n5. broadcast\n6. publish" },
        ),
        task(
          "listen-1",
          "Послушай и определи часть новости",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай, о чём говорят люди. Напиши, о какой части новости идёт речь: headline, article, interview, report или photo.",
          {
            audio: [
              "Did you see the photo of the match on the front page?",
              "I read the whole article about space travel — it was fascinating.",
              "The headline was so shocking that I bought the magazine.",
              "The singer gave an interview to a popular TV channel.",
            ],
            answer: "1. a photo\n2. an article\n3. a headline\n4. an interview",
          },
        ),
        task(
          "speak-1",
          "Перескажи новость или статью",
          "speak",
          "~2 мин",
          "Вспомни интересную новость или статью, которую ты читал(а) недавно. Расскажи: какой был заголовок, о чём статья, кто дал интервью, что ты подумал(а).",
          { audio: ["I read an interesting article about space travel last week.", "The headline was about a new planet.", "A famous scientist gave an interview to a TV channel."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-06",
      title: "Надёжность информации и фейковые новости",
      summary: "Говорим о надёжности информации: fake news, a reliable source, a rumour, to check the facts, to be true or false.",
      blocks: [
        p(
          "В интернете много информации, и не вся она правдива. Полезные слова: fake news (фейковые новости), a reliable source (надёжный источник), a rumour (слух), check the facts (проверять факты), true / false (правда / ложь), clickbait (кликбейт), go viral (разойтись по сети).",
        ),
        table(
          ["Термин", "Перевод", "Пример"],
          [
            ["fake news", "фейковые новости", "Don't believe fake news — check the facts first."],
            ["a reliable source", "надёжный источник", "This website is not a reliable source of information."],
            ["a rumour", "слух", "There was a rumour that our teacher was leaving."],
            ["check the facts", "проверять факты", "Always check the facts before you share a post."],
            ["true / false", "правда / ложь", "Is this story true or false?"],
            ["clickbait", "кликбейт", "The headline looked interesting, but it was just clickbait."],
            ["go viral", "разойтись по сети", "The video went viral in one day."],
          ],
        ),
        note(
          "Reliable — надёжный (о человеке и об источнике): a reliable friend, a reliable source; противоположное — unreliable. Rumour — исчисляемое: a rumour, rumours. «Правда или ложь?» — Is it true or false? (не «Is it truth?»). Tell the truth — говорить правду; come true — сбываться (о мечте).",
        ),
        list([
          "Read more than the headline.",
          "Check who wrote the article and who published it.",
          "Look for the same news on a reliable source.",
          "Ask yourself: is it true or false? Could it be a rumour?",
          "Don't share fake news or clickbait with your friends.",
        ]),
        quiz(
          [
            q("Don't share this story — it's just ___ news.", ["true", "fake", "reliable", "real"], 1, "Неправдивая новость → fake news."),
            q("Before you believe a story, you should check the ___.", ["facts", "rumours", "channels", "photos"], 0, "check the facts — проверять факты."),
            q("This website isn't a ___ source of information.", ["reliable", "fake", "viral", "false"], 0, "Надёжный источник → a reliable source."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "check-1",
          "Правда или фейк",
          "check",
          "~3 мин",
          "Прочитай заголовки и скажи, какому из них можно верить и почему. Найди признаки фейка или кликбейта:\n1. «Scientists say: chocolate makes you live forever!»\n2. «Our school football team won the city competition on Sunday.»\n3. «You won't believe what this cat did — doctors hate it!»\n4. «The city opened a new library on Monday, the mayor's office reported.»",
          { answer: "1. Фейк / кликбейт: слишком громкое обещание, нет источника.\n2. Можно проверить: конкретное событие и дата.\n3. Кликбейт: заманивает, но не сообщает фактов.\n4. Надёжно: есть источник информации — мэрия." },
        ),
        task(
          "write-1",
          "Четыре совета, как не попасться на фейк",
          "write",
          "~3 мин",
          "Напиши 4 совета другу, как проверять новости. Используй слова: fake news, reliable source, check the facts, rumour, clickbait.",
          { answer: "Образец: 1. Always check the facts before you share a post. 2. Look for the same news on a reliable source. 3. Don't believe a rumour or clickbait. 4. Remember that fake news can go viral very fast." },
        ),
        task(
          "speak-1",
          "Как проверить новость",
          "speak",
          "~2 мин",
          "Объясни вслух, что ты делаешь, когда видишь в интернете новость, которая кажется странной. Используй not sure, check the facts, reliable source, true or false.",
          { audio: ["When I see a strange headline, I am not sure it is true.", "I check the facts and look for a reliable source.", "If it is just a rumour or clickbait, I don't share it."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-07",
      title: "Выражаем мнение о новостях и медиа",
      summary: "Учимся высказывать мнение: In my opinion, people trust social media too much. I think it's important to check the source.",
      blocks: [
        p(
          "Чтобы выразить мнение, используем фразы In my opinion, …; I think (that)…; I believe…; It seems to me that…; I agree / disagree. Свою точку зрения подкрепляем аргументами: because (потому что), so (поэтому), that's why (вот почему), for example (например).",
        ),
        table(
          ["Фраза", "Пример", "Перевод"],
          [
            ["In my opinion, …", "In my opinion, people trust social media too much.", "По-моему, люди слишком доверяют соцсетям."],
            ["I think (that)…", "I think it's important to check the source.", "Я думаю, важно проверять источник."],
            ["I believe…", "I believe fake news is dangerous.", "Я считаю, что фейковые новости опасны."],
            ["I agree / I disagree.", "I agree with you. / I disagree with this idea.", "Я согласен. / Я не согласен с этой мыслью."],
            ["That's why…", "The news was false. That's why I don't trust that website.", "Новость была ложной. Вот почему я не доверяю этому сайту."],
            ["For example, …", "For example, many people share clickbait without reading it.", "Например, многие делятся кликбейтом, не читая его."],
          ],
        ),
        note(
          "In my opinion — без I: In my opinion, … (не «In my opinion I think»). После I think — обычный порядок слов: I think people trust… (не I think do people trust). Agree / disagree с кем-то или с чем-то — с предлогом with: I agree with you. «Я согласен» — I agree (не I am agree).",
        ),
        list([
          "In my opinion, people trust social media too much.",
          "I think it's important to check the source.",
          "I agree with you, but I also read newspapers.",
          "I'm not sure about that.",
          "That's why I always check the facts.",
          "For example, many people share clickbait without reading it.",
        ]),
        quiz(
          [
            q("___ my opinion, people trust social media too much.", ["On", "In", "At", "For"], 1, "In my opinion — по-моему."),
            q("I agree ___ you. We should check the facts.", ["with", "to", "on", "for"], 0, "agree with someone — соглашаться с кем-то."),
            q("Выбери правильное предложение с выражением мнения.", ["I think it is important to check the source.", "I think it is important check the source.", "In my opinion I think it is important to check the source.", "I think is it important to check the source."], 0, "I think + обычный порядок слов + it is important to check…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выскажи мнение о медиа",
          "write",
          "~3 мин",
          "Напиши 4 предложения-мнения о новостях и соцсетях. Используй In my opinion, I think, I agree / disagree, That's why и хотя бы один аргумент с because.",
          { answer: "Образец: In my opinion, people trust social media too much. I think it is important to check the source. I disagree with people who share news without reading it because fake news can be dangerous. That's why I always check the facts before I share a post." },
        ),
        task(
          "listen-1",
          "Послушай и определи мнение",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай три высказывания. Напиши, согласен говорящий с идеей или нет (agree / disagree).",
          {
            audio: [
              "In my opinion, social media is the best way to get the news.",
              "I disagree with people who believe everything they read online.",
              "I think it is important to check the source of every article.",
            ],
            answer: "1. agree (считает соцсети лучшим способом)\n2. disagree (не согласен с теми, кто верит всему в интернете)\n3. agree (считает важным проверять источник)",
          },
        ),
        task(
          "speak-1",
          "Выскажи своё мнение",
          "speak",
          "~2 мин",
          "Ответь вслух на вопрос: «Do people trust social media too much?» Выскажи мнение, приведи два аргумента и пример. Используй In my opinion, I think, because, for example.",
          { audio: ["In my opinion, people trust social media too much.", "I think so because many posts are not checked.", "For example, my friends often share clickbait without reading it."] },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-08",
      title: "Рассказ: откуда я узнаю новости",
      summary: "Рассказываем, откуда мы узнаём новости (5–6 предложений): I usually read news on my phone. I follow several news channels and discuss the news with my friends.",
      blocks: [
        p(
          "Рассказ «Откуда я узнаю новости» строится по плану: где и как часто ты читаешь или смотришь новости → какие источники любишь → что тебе в них нравится → как проверяешь информацию → как относишься к соцсетям.",
        ),
        list(
          [
            "1) I usually get the news from my phone.",
            "2) I read news on a news website and follow several channels on social media.",
            "3) I watch the news on TV with my parents in the evening.",
            "4) I like short articles, but I don't read tabloids.",
            "5) I always check the facts and look at who published the news.",
            "6) I think it's important to use reliable sources.",
          ],
          true,
        ),
        note(
          "Предлоги: on my phone, on TV, on the internet, on social media (не in social media), in the newspaper, on a news website. Глаголы: read the news, watch the news, listen to the news, follow a channel, get the news from…",
        ),
        table(
          ["Что сказать", "Фраза", "Пример"],
          [
            ["Источник", "I get the news from…", "I get the news from my phone."],
            ["Как часто", "every day, twice a day", "I check the news twice a day."],
            ["Любимый источник", "I follow…", "I follow several news channels."],
            ["Что нравится", "I like… because…", "I like short articles because I don't have much time."],
            ["Надёжность", "I always check…", "I always check the source."],
          ],
        ),
        quiz(
          [
            q("I get the news ___ social media and news websites.", ["in", "on", "at", "with"], 1, "on social media — в социальных сетях."),
            q("I usually read the news ___ my phone.", ["in", "on", "at", "by"], 1, "on my phone — на телефоне."),
            q("I follow several news ___ on social media.", ["channel", "channels", "channelling", "channel's"], 1, "several + существительное во множественном числе: channels."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ «Откуда я узнаю новости»",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений по плану из урока. Проверь предлоги (on my phone, on TV, on social media) и Present Simple.",
          { answer: "Образец: I usually get the news from my phone. I read news on a news website and follow several channels on social media. I watch the news on TV with my parents in the evening. I like short articles because I don't have much time. I always check the facts and look at who published the news. I think it's important to use reliable sources." },
        ),
        task(
          "speak-1",
          "Расскажи, откуда ты узнаёшь новости",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух по памяти. Затем ответь на два вопроса: What is your favourite news source? Why?",
          { audio: ["I usually get the news from my phone.", "I follow several news channels on social media.", "I always check the facts before I share a post."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через 1 день перескажи текст вслух, не подглядывая. Через 3 дня добавь два предложения: что изменилось в твоих новостных привычках за последнее время.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1a-media-news-09",
      title: "Пишу короткую новость о школьном событии",
      summary: "Пишем короткую новость или заметку о школьном событии (5–6 предложений): A new sports ground was opened at our school last week. It was built in three months.",
      blocks: [
        p(
          "Новость о школьном событии строится по плану: заголовок → что произошло и когда (Past Simple Passive) → подробности (как долго делали, кто участвовал) → место и время → реакция людей. В новостях часто используем пассив: was opened, was built, was held, were invited.",
        ),
        list(
          [
            "Заголовок: A New Sports Ground Opened at Our School.",
            "Что и когда: A new sports ground was opened at our school last week.",
            "Как делали: It was built in three months.",
            "Где и когда прошло событие: The opening ceremony was held on Friday.",
            "Подробности: The ground was designed for football, basketball and volleyball.",
            "Реакция: The news was announced by our head teacher, and students were invited to try the new ground.",
          ],
          true,
        ),
        note(
          "Заголовок новости часто без глагола и без артикля: New Sports Ground Opened at School. В первом предложении — Past Simple Passive: was opened / was built / was held. Указываем время: last week, on Friday, in three months. Не забывай: сделано кем-то — by, сделано из чего-то — of, сделано где-то — in.",
        ),
        table(
          ["Часть новости", "Пример", "Перевод"],
          [
            ["Заголовок", "New Sports Ground Opened at School", "В школе открыли новую спортплощадку"],
            ["Что случилось", "A new sports ground was opened at our school last week.", "На прошлой неделе в нашей школе открыли новую спортплощадку."],
            ["Подробности", "It was built in three months.", "Её построили за три месяца."],
            ["Событие", "The opening ceremony was held on Friday.", "Церемония открытия состоялась в пятницу."],
            ["Реакция", "Students were invited to try the new ground.", "Учеников пригласили опробовать новую площадку."],
          ],
        ),
        quiz(
          [
            q("A new sports ground ___ at our school last week.", ["opened", "was opened", "were opened", "is opened"], 1, "Единственное число + last week → was opened."),
            q("The ceremony ___ on Friday.", ["was held", "were held", "held", "is held"], 0, "The ceremony — единственное число → was held (hold — held — held)."),
            q("Выбери правильный заголовок новости.", ["New Sports Ground Opened at School", "New Sports Ground Was Opened at School Last Week by Us", "New Sports Ground Open at School?", "Students Was Invited to New Sports Ground"], 0, "Заголовок краткий, без лишних служебных слов: New Sports Ground Opened at School."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши новость о школьном событии",
          "write",
          "~5 мин",
          "Напиши короткую новость (5–6 предложений) о событии в твоей школе: открытие спортплощадки, школьный концерт, соревнование или выставка. Придумай заголовок и используй Past Simple Passive.",
          { answer: "Образец: New Sports Ground Opened at Our School. A new sports ground was opened at our school last week. It was built in three months. The opening ceremony was held on Friday. The ground was designed for football, basketball and volleyball. Students were invited to try the new ground, and everyone was very happy." },
        ),
        task(
          "speak-1",
          "Прочитай новость как диктор",
          "speak",
          "~2 мин",
          "Представь, что ты диктор новостей. Прочитай свою новость вслух медленно и чётко, два раза. Обрати внимание на паузы после заголовка и на произношение was / were.",
          { audio: ["A new sports ground was opened at our school last week.", "It was built in three months.", "The opening ceremony was held on Friday."] },
        ),
        task(
          "teacher-1",
          "Проверь новость с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи новость преподавателю или однокласснику. Проверьте вместе: есть ли заголовок, все ли глаголы в пассиве стоят в третьей форме, правильно ли указаны время (last week, on Friday) и исполнитель (by).",
          { answer: "Образец: A new sports ground was opened at our school last week. It was built in three months. The opening ceremony was held on Friday. Students were invited to try the new ground." },
        ),
      ],
    },
  ],
};
