// Урок B2.2 · Тема «Религии и верования» (religions-beliefs).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const RELIGIONS_BELIEFS_LESSON: CourseLesson = {
  slug: "religions-beliefs",
  title: "Религии и верования",
  subtitle:
    "Говорим о мировых религиях, традициях и священных местах, духовенстве и свободе совести — уважительно и точно.",
  sections: [
    {
      itemId: "b2b-religions-beliefs-01",
      title: "Мировые религии и их последователи",
      summary:
        "Знакомимся с названиями основных религий, их последователей и прилагательными, которые с ними используются.",
      blocks: [
        p(
          "В английском языке названия религий, их последователей и соответствующие прилагательные пишутся с заглавной буквы. Удобно запоминать их тройками: Christianity — a Christian — Christian (христианство — христианин — христианский); Islam — a Muslim — Islamic / Muslim (ислам — мусульманин — исламский); Buddhism — a Buddhist — Buddhist (буддизм — буддист — буддийский); Hinduism — a Hindu — Hindu (индуизм — индуист — индуистский); Judaism — a Jew — Jewish (иудаизм — еврей — иудейский, еврейский).",
        ),
        table(
          ["Религия", "Последователь", "Прилагательное", "Пример"],
          [
            { cells: ["Christianity", "a Christian / Christians", "Christian", "Christians celebrate Easter and Christmas."], audio: ["Christians celebrate Easter and Christmas."] },
            { cells: ["Islam", "a Muslim / Muslims", "Islamic / Muslim", "Muslims pray five times a day."], audio: ["Muslims pray five times a day."] },
            { cells: ["Buddhism", "a Buddhist / Buddhists", "Buddhist", "Buddhists follow the teachings of Buddha."] },
            { cells: ["Hinduism", "a Hindu / Hindus", "Hindu", "Hindus celebrate Diwali, the festival of lights."] },
            { cells: ["Judaism", "a Jew / Jews", "Jewish", "Jewish people celebrate Passover in spring."] },
            { cells: ["religion / religious", "—", "religious", "Religion has played an important role in human history."], audio: ["Religion has played an important role in human history."] },
          ],
        ),
        note(
          "Важно: слово Muslim — современная и нейтральная форма; устаревшее Moslem сегодня считается оскорбительным. Существительное Jew («еврей») и прилагательное Jewish («еврейский, иудейский») — разные слова: a Jewish family, но не *a Jewish*. Названия религий и их последователей всегда с заглавной буквы: Buddhism, a Buddhist.",
        ),
        list([
          "Christianity and Islam are the two largest religions in the world by number of followers.",
          "Buddhism began in India and later spread to China, Japan and other countries.",
          "Most Hindus live in India, where the religion has very ancient roots.",
          "Judaism is one of the oldest monotheistic religions in the world.",
          "My friend is a Muslim, and he fasts during Ramadan.",
        ]),
        quiz(
          [
            q(
              "В школьном докладе ты хочешь сказать: «Буддисты следуют учению Будды». Выбери правильный вариант с заглавной буквы.",
              [
                "Buddhists follow the teachings of Buddha.",
                "Buddhists follow the teachings of buddha.",
                "buddhists follow the teachings of Buddha.",
                "Buddhist follow the teaching of Buddha.",
              ],
              0,
              "Buddhists (последователи) и Buddha (имя) пишутся с заглавной буквы; во множественном числе нужен -s.",
            ),
            q(
              "Как правильно назвать последователя ислама?",
              ["a Muslim", "a Moslem", "an Islam", "a Islamic"],
              0,
              "a Muslim — современная нейтральная форма; Moslem устарело и может звучать оскорбительно, Islam — название религии.",
            ),
            q(
              "Закончи предложение: «Most ___ celebrate Diwali, the festival of lights».",
              ["Hindus", "Hinduism", "Hindu", "the Hindu"],
              0,
              "Hindus — множественное число «индуисты»; Hinduism — название религии; Hindu — единственное число или прилагательное.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Пять религий — пять троек",
          "write",
          "~3 мин",
          "Составь таблицу из пяти строк: религия → последователь → прилагательное. К каждой строке напиши предложение с одним из слов.\nОбразец: Christianity — Christian — Christian. Many Christians attend a church service on Sunday.",
          {
            answer:
              "Возможный вариант:\n1. Christianity — a Christian — Christian. Many Christians attend a church service on Sunday.\n2. Islam — a Muslim — Islamic. Islamic art often uses beautiful geometric patterns.\n3. Buddhism — a Buddhist — Buddhist. The Buddhist monk lives in a small monastery in the mountains.\n4. Hinduism — a Hindu — Hindu. Hindus celebrate Diwali, the festival of lights.\n5. Judaism — a Jew — Jewish. Jewish people celebrate Passover in spring.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о мировой религии",
          "speak",
          "~2 мин",
          "Выбери одну из мировых религий и расскажи о ней вслух (3–4 предложения): как называется, где распространена, кто её последователи. Послушай образец.",
          {
            audio: [
              "Buddhism is a religion that began in India more than two thousand years ago.",
              "Buddhists follow the teachings of Buddha and often meditate in temples.",
              "Islam is the religion of Muslims, and its holy book is the Quran.",
              "Judaism is one of the oldest religions, and Jewish people celebrate many ancient holidays.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи религию",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи, о какой религии идёт речь: Christianity, Islam, Buddhism, Hinduism или Judaism.",
          {
            audio: [
              "Its followers pray in a mosque and read the Quran.",
              "Its followers celebrate Easter and Christmas.",
              "Its followers celebrate Diwali, the festival of lights.",
            ],
            answer: "1. Islam\n2. Christianity\n3. Hinduism",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-02",
      title: "Религиозные традиции, праздники и обряды",
      summary:
        "Учимся рассказывать о религиозных праздниках, постах и обрядах: Easter, Ramadan, Diwali, Passover, fasting и другие слова.",
      blocks: [
        p(
          "Религиозные традиции (religious traditions) включают праздники, посты и обряды. Христиане отмечают Christmas (Рождество) и Easter (Пасху), а перед Пасхой соблюдают Lent (Великий пост). Мусульмане в месяц Ramadan постятся (fast) от рассвета до заката. Индуисты празднуют Diwali (Дивали, праздник огней), иудеи — Passover (Песах). Во время богослужения верующие посещают службу (to attend a service), а важные события отмечают церемонией (a ceremony): например, a wedding ceremony.",
        ),
        table(
          ["Слово / выражение", "Значение", "Пример"],
          [
            { cells: ["Easter / Christmas", "Пасха / Рождество", "Easter is one of the most important Christian holidays."], audio: ["Easter is one of the most important Christian holidays."] },
            { cells: ["Ramadan", "Рамадан", "During Ramadan, Muslims fast from sunrise to sunset."], audio: ["During Ramadan, Muslims fast from sunrise to sunset."] },
            { cells: ["to fast / fasting", "поститься / пост", "Fasting is an important part of many religious traditions."] },
            { cells: ["Lent", "Великий пост", "Lent lasts for forty days before Easter in many Christian traditions."] },
            { cells: ["Passover / Diwali", "Песах / Дивали", "Diwali is celebrated with lights, candles and sweets."] },
            { cells: ["a religious ritual", "религиозный обряд", "Lighting candles is a religious ritual in many churches."] },
            { cells: ["to attend a service", "присутствовать на богослужении", "My neighbours attend a church service every Sunday."] },
            { cells: ["a wedding ceremony", "свадебная церемония", "The wedding ceremony took place in a small old church."] },
          ],
        ),
        note(
          "Запомните предлоги и артикли: at Easter, at Christmas (в эти праздники), during Ramadan, to fast from sunrise to sunset, to attend a service, to celebrate a holiday (без the перед названием: celebrate Easter, celebrate Diwali). Глагол fast — правильный: fasted, fasting; не путайте его с прилагательным fast (быстрый). Ceremony — исчисляемое: a ceremony, a wedding ceremony.",
        ),
        list([
          "At Easter, many families gather together, paint eggs and bake a special cake.",
          "During Ramadan, Muslims do not eat or drink between sunrise and sunset.",
          "Diwali is celebrated with lamps, fireworks and sweets shared with neighbours.",
          "In spring, Jewish families celebrate Passover and remember the story of their ancestors.",
          "A religious ritual can be simple — a prayer, a candle or a shared meal.",
        ]),
        quiz(
          [
            q(
              "Ты пишешь о Рамадане: «Мусульмане постятся от рассвета до заката». Выбери правильный предлог и глагол.",
              [
                "Muslims fast from sunrise to sunset during Ramadan.",
                "Muslims fast from sunrise to sunset on Ramadan.",
                "Muslims are fasting from sunrise to sunset at Ramadan.",
                "Muslims fast from sunrise until sunset in the Ramadan month.",
              ],
              0,
              "Правильно: during Ramadan (в течение Рамадана); fast — глагол «поститься».",
            ),
            q(
              "Что означает слово Lent в рассказе о христианских традициях?",
              [
                "A period of forty days before Easter when many Christians fast or give up something.",
                "A Christian church service on Christmas Eve.",
                "A special bread that is eaten at Easter.",
                "A week of celebrations after Easter.",
              ],
              0,
              "Lent — Великий пост, сорок дней перед Пасхой; остальные варианты вымышлены.",
            ),
            q(
              "Выберите правильное предложение об обряде.",
              [
                "The wedding ceremony took place in a small old church.",
                "The wedding ceremony took place on a small old church.",
                "The wedding ceremony happened in a small old church ceremony.",
                "The wedding ceremony was take place in a small old church.",
              ],
              0,
              "take place — «происходить, проходить»; in a church — «в церкви» (внутри здания).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Праздник и обряд",
          "write",
          "~3 мин",
          "Выбери религиозный праздник и напиши 4–5 предложений: когда он отмечается, что делают люди, какие обряды и традиции с ним связаны. Используй Easter, Ramadan, Diwali, Passover или Lent, a religious ritual, to fast, to attend a service.",
          {
            answer:
              "Возможный вариант: Ramadan is a holy month in Islam. During Ramadan, Muslims fast from sunrise to sunset and try to be especially kind and patient. Every evening families gather to break the fast and share a meal. Many people also attend a service at the mosque and read the Quran. For me, this tradition shows how religion can bring a community together.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о традиции",
          "speak",
          "~2 мин",
          "Расскажи вслух об одной известной тебе религиозной традиции или празднике (3–4 предложения). Старайся объяснить, что она значит для людей. Послушай образец.",
          {
            audio: [
              "At Easter, many Christian families gather together and paint eggs.",
              "During Ramadan, Muslims fast from sunrise to sunset.",
              "Diwali is celebrated with lights, candles and sweets.",
              "A religious ritual can be a simple prayer or a shared family meal.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании праздников",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Muslims fast during the Ramadan from sunrise to sunset.\n2. Christians celebrate the Easter in spring.\n3. Many people attend to a church service on Sunday.\n4. Diwali is celebrated with lights and it is a religious rituals.",
          {
            answer:
              "1. Muslims fast during Ramadan from sunrise to sunset.\n2. Christians celebrate Easter in spring.\n3. Many people attend a church service on Sunday.\n4. Diwali is celebrated with lights, and it is a religious festival. / Diwali is celebrated with lights, and it is a religious ritual.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-03",
      title: "Вера, духовность и священные места",
      summary:
        "Разбираем слова faith, belief, spiritual, sacred, holy, shrine, pilgrimage и pilgrim.",
      blocks: [
        p(
          "Религия — это не только здания и обряды, но и внутренний мир человека. Вера (faith) помогает людям переживать трудности; убеждения (beliefs) формируют их взгляд на мир. Человек может быть религиозным (religious) и при этом называть себя духовным (spiritual): он ищет смысл и связь с чем-то большим, не обязательно принадлежа к конкретной религии. Места, связанные с Богом или святыми событиями, называют sacred (священными) или holy (святыми): a sacred site, a holy place. Небольшое святилище — a shrine, а путешествие к святому месту — a pilgrimage (паломничество), которую совершает a pilgrim (паломник).",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["faith", "вера", "Her faith helped her get through a very difficult year."], audio: ["Her faith helped her get through a very difficult year."] },
            { cells: ["belief", "убеждение, вера", "A belief is something you accept as true without proving it."] },
            { cells: ["spiritual / spirituality", "духовный / духовность", "Many people call themselves spiritual without belonging to any religion."] },
            { cells: ["sacred", "священный", "For many people, this mountain is a sacred place."] },
            { cells: ["holy", "святой", "The holy book is read aloud during the ceremony."] },
            { cells: ["shrine", "святыня, алтарь", "Pilgrims leave flowers and candles at the shrine."] },
            { cells: ["pilgrimage", "паломничество", "Every year, thousands of people go on a pilgrimage to the holy city."], audio: ["Every year, thousands of people go on a pilgrimage to the holy city."] },
            { cells: ["pilgrim", "паломник", "The pilgrim walked for weeks to reach the sacred mountain."] },
          ],
        ),
        note(
          "Устойчивые сочетания: faith in something (вера во что-то), belief in something, to have faith in; a sacred site, a holy place, a holy book, a holy day. Sacred чаще говорят о местах и предметах, holy — о Боге, текстах, праздниках и людях. Pilgrimage — исчисляемое: go on a pilgrimage (не *go to pilgrimage*), a pilgrimage to a holy city.",
        ),
        list([
          "For many pilgrims, the journey itself is as important as the destination.",
          "This ancient shrine is a sacred site for followers of several religions.",
          "She says she is not religious, but she feels deeply spiritual when she walks in the mountains.",
          "The temple is considered a holy place, so visitors must take off their shoes.",
          "Every year, millions of people go on a pilgrimage to holy cities around the world.",
        ]),
        quiz(
          [
            q(
              "Ты рассказываешь о путешествии верующих к святому месту. Выбери правильное выражение.",
              [
                "Every year, thousands of people go on a pilgrimage to the holy city.",
                "Every year, thousands of people go to pilgrimage to the holy city.",
                "Every year, thousands of people make a pilgrimage in the holy city.",
                "Every year, thousands of people go on pilgrimage to the holy city.",
              ],
              0,
              "Устойчивое сочетание: go on a pilgrimage to a place.",
            ),
            q(
              "Девушка говорит: «Я не принадлежу ни к одной религии, но чувствую связь с чем-то большим». Какое слово лучше всего её описать?",
              ["spiritual", "religious", "secular", "agnostic"],
              0,
              "spiritual — «духовный», ищущий смысл вне конкретной религии; religious — принадлежащий религии, secular — светский.",
            ),
            q(
              "В тексте о священном месте ты пишешь: «Каждый день верующие зажигают свечи у небольшой святыни в углу храма». Какое слово подойдёт?",
              ["a shrine", "a pilgrimage", "a pilgrim", "a scripture"],
              0,
              "shrine — святыня, небольшое место поклонения; pilgrimage — паломничество, pilgrim — паломник, scripture — священное писание.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Священное место",
          "write",
          "~3 мин",
          "Опиши одно известное священное место (настоящее или вымышленное) в 4–5 предложениях. Используй sacred, holy, shrine, pilgrimage, pilgrim, spiritual.",
          {
            answer:
              "Возможный вариант: One of the most famous sacred sites in the world is the ancient temple on the mountain. For millions of believers, it is a holy place, and every year pilgrims walk for days to reach it. The small shrine inside the temple is decorated with candles and flowers. For many visitors, the pilgrimage is a spiritual journey rather than just a long walk. Even people who are not religious say that the place has a special, peaceful atmosphere.",
          },
        ),
        task(
          "speak-1",
          "Вера и духовность",
          "speak",
          "~2 мин",
          "Ответь вслух: «Что для тебя значит быть духовным человеком?» (3–4 предложения). Используй faith, belief, spiritual, sacred. Послушай образец.",
          {
            audio: [
              "For me, being spiritual means trying to understand what really matters in life.",
              "Faith helps many people get through difficult times.",
              "I don't belong to any religion, but I respect sacred places and traditions.",
              "A walk in nature can be a spiritual experience for me.",
            ],
          },
        ),
        task(
          "listen-1",
          "Услышь слово",
          "listen",
          "~2 мин",
          "Послушай три предложения и запиши слова, которые относятся к вере и священным местам: faith, shrine, pilgrimage, pilgrim, sacred.",
          {
            audio: [
              "Her faith gave her the strength to continue.",
              "People leave flowers and candles at the small shrine.",
              "Thousands of pilgrims go on a pilgrimage to this sacred mountain every year.",
            ],
            answer: "1. faith\n2. shrine\n3. pilgrims, pilgrimage, sacred",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-04",
      title: "Религиозные здания и символы",
      summary:
        "Учимся называть церкви, мечети, синагоги, храмы и их символы и правильно использовать предлоги.",
      blocks: [
        p(
          "У каждой религии есть свои места для молитвы и собраний. Христиане ходят в church (церковь) или cathedral (собор), мусульмане — в mosque (мечеть; синоним — masjid), иудеи — в synagogue (синагогу), буддисты и индуисты — в temple (храм). Небольшая церковь называется chapel (часовня). Внутри храма находится altar (алтарь). Среди религиозных символов — cross (крест) у христиан, crescent (полумесяц) у мусульман, icon (икона) в православной традиции и statues of Buddha (статуи Будды) в буддийских храмах.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["church", "церковь", "The old church stands in the centre of the village."], audio: ["The old church stands in the centre of the village."] },
            { cells: ["cathedral", "собор", "The cathedral is famous for its stained-glass windows."] },
            { cells: ["mosque / masjid", "мечеть", "Visitors must take off their shoes before entering the mosque."], audio: ["Visitors must take off their shoes before entering the mosque."] },
            { cells: ["synagogue", "синагога", "The synagogue is both a place of prayer and a community centre."] },
            { cells: ["temple", "храм", "Buddhists and Hindus pray in a temple decorated with statues."] },
            { cells: ["chapel", "часовня", "They lit a candle in a small chapel by the road."] },
            { cells: ["altar", "алтарь", "Flowers were placed on the altar during the service."] },
            { cells: ["cross / crescent / icon", "крест / полумесяц / икона", "The cross is the main symbol of Christianity."] },
          ],
        ),
        note(
          "Запомните: to go to church / to be in church — «ходить в церковь / быть на службе» (без артикля); the church — здание. Аналогично: in the mosque, in the synagogue, in the temple. Слово masjid — то же, что mosque, но чаще используется в арабском контексте. Capital letters: the Cross, the Crescent, when they name symbols.",
        ),
        list([
          "The cathedral is one of the most visited buildings in the city.",
          "Before entering the mosque, visitors take off their shoes and women cover their heads.",
          "The synagogue has served the local Jewish community for more than a hundred years.",
          "In the temple, people leave offerings at the altar and pray in silence.",
          "The icon and the cross are central symbols in Orthodox churches.",
        ]),
        quiz(
          [
            q(
              "Ты описываешь здание: «В центре города стоит старинная церковь, куда ходят местные жители». Выбери правильный вариант.",
              [
                "There is an old church in the city centre where local people go to church.",
                "There is an old church in the city centre where local people go to the church.",
                "There is an old church in the city centre where local people go to a church.",
                "There is an old church in the city centre where local people go to churches.",
              ],
              0,
              "Устойчивое выражение: to go to church — «ходить в церковь» (без артикля); the church — конкретное здание.",
            ),
            q(
              "В каком здании молятся последователи ислама?",
              ["in a mosque", "in a synagogue", "in a cathedral", "in a chapel"],
              0,
              "mosque — мечеть; synagogue — синагога, cathedral — собор, chapel — часовня.",
            ),
            q(
              "Выберите правильно построенное предложение о храме и алтаре.",
              [
                "Flowers were placed on the altar during the service.",
                "Flowers were placed in the altar during the service.",
                "Flowers were placed at the altar during the service on the altar.",
                "Flowers was placed on the altar during the service.",
              ],
              0,
              "on the altar — «на алтаре»; Flowers — множественное число: were placed.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три религиозных здания",
          "write",
          "~3 мин",
          "Опиши три религиозных здания, которые ты знаешь (или придумай их): название, где находится, что там делают люди. Используй church, cathedral, mosque, synagogue, temple, chapel, altar, cross, crescent.",
          {
            answer:
              "Возможный вариант: The cathedral in my city is famous for its tall towers and ancient icons. Visitors often light candles at the altar and admire the stained-glass windows. Not far from my house there is a small mosque with a crescent on top. On Fridays, many Muslims gather there for prayer. I have also visited a Buddhist temple, where people leave offerings in front of a statue of Buddha.",
          },
        ),
        task(
          "speak-1",
          "Символы религий",
          "speak",
          "~2 мин",
          "Назови вслух три религиозных символа и объясни, что они означают (3–4 предложения). Используй cross, crescent, icon, altar. Послушай образец.",
          {
            audio: [
              "The cross is the main symbol of Christianity.",
              "The crescent is often seen on mosques and is associated with Islam.",
              "In Orthodox churches, icons are an important part of the interior.",
              "The altar is the most sacred part of many churches.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании зданий",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Visitors must to take off their shoes before entering the mosque.\n2. The synagogue is a place where Jewish people go to pray in.\n3. On the cathedral are many beautiful icons.\n4. The crescent are a symbol of Islam.",
          {
            answer:
              "1. Visitors must take off their shoes before entering the mosque.\n2. The synagogue is a place where Jewish people go to pray.\n3. In the cathedral there are many beautiful icons.\n4. The crescent is a symbol of Islam.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-05",
      title: "Паломничество и религиозные лидеры",
      summary:
        "Говорим о духовенстве, верующих и богослужении: priest, monk, imam, rabbi, congregation, worship.",
      blocks: [
        p(
          "В каждой религии есть люди, которые помогают верующим и ведут богослужения. У христиан это priest (священник), pastor (пастор в протестантских церквях), bishop (епископ); у мусульман — imam (имам); у иудеев — rabbi (раввин); у буддистов — monk (монах); у католиков и православных есть также nuns (монахини). Слово religious leader (религиозный лидер) — общее для всех. Верующие собираются на worship (богослужение): congregation (прихожане, община) слушает sermon (проповедь) и молится вместе.",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["priest", "священник", "The priest welcomed the guests at the entrance of the church."], audio: ["The priest welcomed the guests at the entrance of the church."] },
            { cells: ["monk / nun", "монах / монахиня", "The monk spends several hours a day in prayer and meditation."] },
            { cells: ["imam", "имам", "The imam leads the prayers in the mosque."] },
            { cells: ["rabbi", "раввин", "The rabbi explained the meaning of the holiday to the children."] },
            { cells: ["pastor / bishop", "пастор / епископ", "The pastor gave a sermon about kindness and forgiveness."] },
            { cells: ["a religious leader", "религиозный лидер", "Religious leaders from different countries met to discuss peace."] },
            { cells: ["to worship", "поклоняться; молиться", "Millions of people come to this city to worship at the ancient temple."] },
            { cells: ["congregation", "прихожане, община", "The whole congregation stood up and sang together."] },
            { cells: ["sermon", "проповедь", "The sermon lasted about twenty minutes."] },
          ],
        ),
        note(
          "Различайте: priest — священник (католический, православный, англиканский), pastor — пастор протестантской церкви, monk — монах (мужчина), nun — монахиня. Слово congregation — «прихожане, собравшиеся на службу», исчисляемое: a large congregation. To worship — глагол: worship God, worship in a temple (без предлога после worship перед объектом поклонения).",
        ),
        list([
          "The priest read a short prayer and then gave a sermon.",
          "The imam spoke to the congregation about patience and forgiveness.",
          "The rabbi teaches children the history and traditions of their people.",
          "The monk gets up before sunrise to pray and meditate.",
          "Religious leaders often speak about peace and respect between different communities.",
        ]),
        quiz(
          [
            q(
              "В тексте о буддийском храме ты пишешь: «Монах молится и медитирует несколько часов в день». Выбери правильное слово.",
              [
                "The monk spends several hours a day in prayer and meditation.",
                "The nun spends several hours a day in prayer and meditation.",
                "The priest spends several hours a day in prayer and meditation.",
                "The imam spends several hours a day in prayer and meditation.",
              ],
              0,
              "monk — буддийский монах (мужчина); nun — монахиня, priest — христианский священник, imam — имам.",
            ),
            q(
              "Как называют людей, которые собрались в храме на богослужение?",
              ["a congregation", "a sermon", "a pilgrimage", "a ritual"],
              0,
              "congregation — прихожане, община; sermon — проповедь, pilgrimage — паломничество.",
            ),
            q(
              "Выберите грамматически правильное предложение о богослужении.",
              [
                "The imam leads the prayers in the mosque every Friday.",
                "The imam leads the prayers on the mosque every Friday.",
                "The imam leads the prayers at mosque every Friday.",
                "The imam lead the prayers in the mosque every Friday.",
              ],
              0,
              "in the mosque — «в мечети»; imam в третьем лице единственного числа: leads.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Кто ведёт богослужение",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о религиозных лидерах и богослужении. Используй priest, monk, imam, rabbi, congregation, worship, sermon.",
          {
            answer:
              "Возможный вариант: In different religions, religious leaders help believers to worship and understand their traditions. In a Christian church, a priest leads the service and gives a sermon. In a mosque, an imam leads the prayers, and the congregation listens carefully. A rabbi teaches the Jewish community and explains the meaning of holidays. Buddhist monks spend much of their time in prayer and meditation.",
          },
        ),
        task(
          "speak-1",
          "Опиши богослужение",
          "speak",
          "~2 мин",
          "Опиши вслух, как проходит богослужение в одном из храмов (3–4 предложения). Используй congregation, sermon, worship, a religious leader. Послушай образец.",
          {
            audio: [
              "On Sunday morning, the congregation gathers in the church for worship.",
              "The priest reads from the holy book and then gives a sermon.",
              "People stand, sing and pray together.",
              "For many believers, this is the most peaceful hour of the week.",
            ],
          },
        ),
        task(
          "listen-1",
          "Кто говорит и о чём?",
          "listen",
          "~2 мин",
          "Послушай три предложения и определи, о ком идёт речь: priest, monk, imam или rabbi.",
          {
            audio: [
              "He leads the prayers in the mosque.",
              "He lives in a monastery and spends his days in prayer and meditation.",
              "He explained the meaning of the holiday to the children of the community.",
            ],
            answer: "1. imam\n2. monk\n3. rabbi",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-06",
      title: "Уважение к разным верованиям и свобода совести",
      summary:
        "Обсуждаем свободу религии, атеистов и агностиков, светское общество и уважительный тон в разговоре о вере.",
      blocks: [
        p(
          "В современном мире люди по-разному отвечают на вопрос о вере. Верующие (believers) следуют определённой религии; атеисты (atheists) не верят в Бога; агностики (agnostics) считают, что существование Бога невозможно доказать или опровергнуть. Многие общества становятся более светскими (secular), то есть религия отделена от государства и школы. Свобода религии (freedom of religion) и свобода совести (freedom of conscience) означают, что каждый человек имеет право исповедовать свою веру (to practise a faith) или не верить вообще. Уважительный разговор о вере начинается с религиозной терпимости (religious tolerance) и отказа от стереотипов.",
        ),
        table(
          ["Слово / выражение", "Значение", "Пример"],
          [
            { cells: ["atheist / atheism", "атеист / атеизм", "An atheist does not believe in God or in any other higher power."] },
            { cells: ["agnostic / agnosticism", "агностик / агностицизм", "An agnostic believes that we cannot know for certain whether God exists."] },
            { cells: ["secular / secularism", "светский / секуляризм", "Modern society is becoming more secular, especially in big cities."] },
            { cells: ["freedom of religion", "свобода вероисповедания", "Freedom of religion means that everyone has the right to practise their faith or not to believe at all."], audio: ["Freedom of religion means that everyone has the right to practise their faith or not to believe at all."] },
            { cells: ["freedom of conscience", "свобода совести", "Freedom of conscience protects people from being forced to follow a religion."] },
            { cells: ["to practise a faith", "исповедовать веру", "People should be free to practise their faith without fear."] },
            { cells: ["religious tolerance", "религиозная терпимость", "Religious tolerance begins with respect for people who believe differently."] },
            { cells: ["to discriminate against", "дискриминировать", "No one should be discriminated against because of their religion."] },
          ],
        ),
        note(
          "Полезно помнить: to practise a faith (BrE, глагол с -s-) — «исповедовать веру», а practice (с -c-) — существительное «практика». Atheist — «атеист», не «безбожник» в грубом смысле. Слово cult («культ, секта») лучше не применять к мировым религиям: оно звучит негативно. В разговоре о вере избегайте обобщений: some believers, many atheists, not all Christians.",
        ),
        list([
          "Freedom of religion means that everyone has the right to practise their faith or not to believe at all.",
          "In a secular state, schools do not teach one particular religion as the only truth.",
          "Agnostics often say that the question of God is simply beyond human knowledge.",
          "Religious tolerance does not mean agreeing with everything — it means respecting people's right to believe.",
          "Nobody should be discriminated against because of their religion or their lack of faith.",
        ]),
        quiz(
          [
            q(
              "Человек говорит: «Я не могу ни доказать, ни опровергнуть существование Бога». Как его точнее назвать?",
              ["agnostic", "atheist", "believer", "priest"],
              0,
              "agnostic — агностик, считает вопрос недоказуемым; atheist — атеист, не верит в Бога.",
            ),
            q(
              "Выберите правильное предложение о свободе вероисповедания.",
              [
                "Freedom of religion means that everyone has the right to practise their faith or not to believe at all.",
                "Freedom of religion means that everyone has the right to practising their faith or not to believe at all.",
                "Freedom of religion means that everyone has the right to practise their faith and not to believe at all.",
                "Freedom of religion means that everyone has the right of practising their faith or not to believe at all.",
              ],
              0,
              "В британском английском глагол пишется practise (с -s-), а после right нужен инфинитив с to: the right to practise their faith.",
            ),
            q(
              "Ты хочешь сказать, что в светском государстве религия отделена от школы. Выбери правильный вариант.",
              [
                "In a secular state, schools do not teach one religion as the only truth.",
                "In a secular state, schools do not teach one religion like the only true.",
                "In a secular state, schools don't teach one religion to be only true.",
                "In a secular state, schools doesn't teach one religion as the only truth.",
              ],
              0,
              "secular — «светский»; schools во множественном числе требуют do not, а не doesn't.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Свобода совести",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Что значит свобода религии?». Используй freedom of religion, freedom of conscience, secular, atheist или agnostic, religious tolerance, to practise a faith.",
          {
            answer:
              "Возможный вариант: Freedom of religion means that every person can choose what to believe. Believers have the right to practise their faith, while atheists and agnostics have the right not to believe at all. In a secular state, the government does not support one religion more than others. Freedom of conscience also means that nobody can be forced to follow a religion. Religious tolerance is possible only when we respect people whose views are different from our own.",
          },
        ),
        task(
          "speak-1",
          "Уважительный разговор о вере",
          "speak",
          "~2 мин",
          "Ответь вслух: «Как говорить о религии с людьми разных взглядов?» Дай два-три совета (3–4 предложения). Используй religious tolerance, to respect, to discriminate against, freedom of religion.",
          {
            audio: [
              "We should ask questions instead of making assumptions about other people's beliefs.",
              "Religious tolerance means respecting the right of others to believe differently.",
              "It is important not to discriminate against people because of their religion.",
              "Freedom of religion protects both believers and those who do not believe.",
            ],
          },
        ),
        task(
          "listen-1",
          "Кто говорит?",
          "listen",
          "~2 мин",
          "Послушай три высказывания и определи, кто их мог сказать: atheist (A), agnostic (G) или believer (B).",
          {
            audio: [
              "I go to church every Sunday and pray every evening.",
              "I don't believe in God, and I don't think religion is necessary to be a good person.",
              "I don't know whether God exists — I just think we cannot know for sure.",
            ],
            answer: "1. B — верующий.\n2. A — атеист.\n3. G — агностик.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-07",
      title: "Пассив и относительные придаточные в описании традиций",
      summary:
        "Учимся описывать праздники и традиции с помощью пассива и относительных придаточных: is celebrated, which has been passed down…",
      blocks: [
        p(
          "Когда мы рассказываем о традициях, важно соблюдать два правила. Во-первых, пассивный залог ставит в центр событие, а не людей: The festival is celebrated by millions of people; It is considered a holy day; The tradition has been passed down for centuries. Во-вторых, относительные придаточные (relative clauses) уточняют, о чём или о ком идёт речь: a tradition which has been passed down; people who fast; a place where pilgrims pray; a family whose home is open to guests. Слова who (люди), which (вещи), that (люди и вещи), where (место), whose (принадлежность) помогают строить сложные и точные описания.",
        ),
        table(
          ["Конструкция", "Форма", "Пример"],
          [
            { cells: ["Present Simple Passive", "is / are + V3", "The festival is celebrated by millions of people."], audio: ["The festival is celebrated by millions of people."] },
            { cells: ["Present Perfect Passive", "has / have been + V3", "The tradition has been passed down for centuries."] },
            { cells: ["Passive + by", "is + V3 + by + agent", "This church was built by local craftsmen."] },
            { cells: ["Relative clause: who", "…”who” для людей", "People who fast during Ramadan get up before sunrise."] },
            { cells: ["Relative clause: which / that", "which / that для вещей", "It is a holiday which brings families together."] },
            { cells: ["Relative clause: where", "where для мест", "This is the temple where pilgrims come to pray."] },
            { cells: ["Relative clause: whose", "whose — принадлежность", "They welcome guests whose traditions are different from theirs."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) лишнее местоимение в придаточном: *a tradition which it has been passed down* — правильно a tradition which has been passed down; 2) не путайте is celebrated (празднуют) и is celebrating (празднует сам); 3) запятые: если придаточное уточняет уже понятное слово, оно выделяется запятыми (The temple, which was built in 1900, is still active). В определительном придаточном без запятых that предпочтительнее which.",
        ),
        list([
          "The festival is celebrated by millions of people around the world.",
          "It is a tradition which has been passed down from generation to generation.",
          "Ramadan is a month during which Muslims fast from sunrise to sunset.",
          "The temple, which was built more than five hundred years ago, is visited by thousands of pilgrims.",
          "People whose families live far away often travel home for the holiday.",
        ]),
        quiz(
          [
            q(
              "Соедините два предложения в одно: «It is a tradition. It has been passed down for centuries». Выбери правильный вариант.",
              [
                "It is a tradition which has been passed down for centuries.",
                "It is a tradition which it has been passed down for centuries.",
                "It is a tradition which has passed down for centuries.",
                "It is a tradition which been passed down for centuries.",
              ],
              0,
              "В придаточном не повторяется подлежащее; пассив: has been passed down (без it).",
            ),
            q(
              "Выберите правильное предложение в пассиве.",
              [
                "The festival is celebrated by millions of people every year.",
                "The festival is celebrating by millions of people every year.",
                "The festival celebrates by millions of people every year.",
                "The festival has celebrated by millions of people every year.",
              ],
              0,
              "Праздник не празднует сам — его празднуют: Present Simple Passive is celebrated.",
            ),
            q(
              "Закончи предложение: «This is the temple ___ pilgrims come to pray».",
              ["where", "which", "who", "whose"],
              0,
              "where заменяет «в котором» и подходит для места; which — для предмета, who — для человека.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини и перепиши в пассиве",
          "write",
          "~3 мин",
          "Соедини пары предложений с помощью относительного слова или перепиши в пассиве:\n1. It is a festival. People celebrate it in spring. → It is a festival which…\n2. The mosque was built in 1600. It is visited by thousands of tourists. → The mosque, which…\n3. This is a place. Pilgrims come here to pray. → This is a place where…\n4. People make these candles by hand. → These candles…\n5. The tradition is very old. People have passed it down for centuries. → The tradition…",
          {
            answer:
              "1. It is a festival which is celebrated in spring.\n2. The mosque, which was built in 1600, is visited by thousands of tourists.\n3. This is a place where pilgrims come to pray.\n4. These candles are made by hand.\n5. The tradition has been passed down for centuries.",
          },
        ),
        task(
          "speak-1",
          "Опиши традицию в пассиве",
          "speak",
          "~2 мин",
          "Расскажи вслух об одной традиции, используя пассив и относительные придаточные (3–4 предложения). Послушай образец.",
          {
            audio: [
              "Easter is celebrated by millions of Christians around the world.",
              "It is a holiday which brings families together.",
              "Eggs are painted in bright colours, and special food is prepared.",
              "People whose families live far away often travel home for this day.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассиве и придаточных",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The festival is celebrate by millions of people.\n2. It is a tradition which it has been passed down for centuries.\n3. This is the temple which pilgrims come to pray.\n4. The candles was made by hand by the villagers.",
          {
            answer:
              "1. The festival is celebrated by millions of people.\n2. It is a tradition which has been passed down for centuries.\n3. This is the temple where pilgrims come to pray.\n4. The candles were made by hand by the villagers.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-08",
      title: "Пишу текст о религиозном празднике или традиции",
      summary:
        "Учимся писать короткий текст из 7–8 предложений о религиозном празднике или традиции по плану.",
      blocks: [
        p(
          "Текст о религиозном празднике или традиции — это описание с элементами объяснения. Объём — 7–8 предложений. Хорошая структура: 1) что это за праздник и когда он отмечается; 2) его значение и история; 3) как к нему готовятся; 4) главные обряды и традиции; 5) еда и семейные обычаи; 6) кто и как его празднует; 7) почему он важен сегодня. Полезно использовать пассив (is celebrated, is considered), относительные придаточные (which, who, where) и слова темы: ritual, fasting, pilgrimage, sacred, congregation.",
        ),
        list(
          [
            "1) Название и время: Easter is one of the most important Christian holidays, celebrated in spring.",
            "2) Значение: It is a religious holiday that remembers the resurrection of Jesus Christ.",
            "3) Подготовка: Before Easter, many believers observe Lent and fast for forty days.",
            "4) Обряды: On Easter Sunday, families attend a church service and light candles.",
            "5) Традиции и еда: People paint eggs in bright colours and bake a special sweet bread.",
            "6) Семья: Relatives who live far away often come home to celebrate together.",
            "7) Вывод: For many people, Easter is a time of hope, forgiveness and family unity.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            { cells: ["… is celebrated in / on…", "… отмечается в…", "Easter is celebrated in spring."], audio: ["Easter is celebrated in spring."] },
            { cells: ["It is considered…", "это считается…", "It is considered a time of hope and renewal."] },
            { cells: ["People who…", "люди, которые…", "People who fast prepare for the holiday in advance."] },
            { cells: ["One of the main traditions is…", "одна из главных традиций —…", "One of the main traditions is painting eggs."] },
            { cells: ["The holiday is associated with…", "праздник связан с…", "The holiday is associated with light and new life."] },
            { cells: ["For many people, … is a time of…", "для многих … — время…", "For many people, Easter is a time of family unity."] },
          ],
        ),
        note(
          "Перед сдачей проверьте: 1) 7–8 предложений и все пункты плана; 2) не меньше двух пассивных конструкций (is celebrated, is considered, was built); 3) не меньше одного относительного придаточного (which, who, where); 4) названия праздников с заглавной буквы, но без артикля the: Easter, Ramadan, Diwali, Passover; 5) уважительный тон, без оценок «правильно» или «неправильно» верят люди.",
        ),
        quiz(
          [
            q(
              "Выбери правильное начало текста о празднике Дивали.",
              [
                "Diwali, the festival of lights, is celebrated by millions of Hindus around the world.",
                "Diwali, the festival of lights, is celebrating by millions of Hindus around the world.",
                "Diwali, the festival of lights, celebrates by millions of Hindus around the world.",
                "Diwali, the festival of lights, is celebrated for millions of Hindus around the world.",
              ],
              0,
              "Праздник празднуют: is celebrated by millions; by — «кем», for — «для».",
            ),
            q(
              "Какое предложение лучше всего подойдёт для описания традиции с относительным придаточным?",
              [
                "It is a tradition which has been passed down for centuries.",
                "It is a tradition which it has been passed down for centuries.",
                "It is a tradition what has been passed down for centuries.",
                "It is a tradition who has been passed down for centuries.",
              ],
              0,
              "Для вещей (tradition) используем which; лишнее it в придаточном не нужно; what и who здесь не подходят.",
            ),
            q(
              "Выберите предложение с правильным предлогом и артиклем.",
              [
                "On this day, families gather together and dye eggs in bright colours.",
                "In this day, families gather together and dye eggs in bright colours.",
                "On this day, families gather together and dye eggs with bright colours.",
                "On this day, families gather together and dye eggs on bright colours.",
              ],
              0,
              "on this day — «в этот день»; dye eggs in bright colours — «покрасить яйца в яркие цвета».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о празднике или традиции",
          "write",
          "~6 мин",
          "Напиши текст из 7–8 предложений о религиозном празднике или традиции (Easter, Ramadan, Diwali, Passover, Рождество, Пасха или другое). Следуй плану из урока, используй не меньше двух пассивных конструкций и одного относительного придаточного, а также слова ritual, fasting, sacred, congregation, pilgrimage.",
          {
            answer:
              "Образец: Easter is one of the most important Christian holidays, and it is celebrated in spring. It is a religious holiday which remembers the resurrection of Jesus Christ. Before Easter, many believers observe Lent and fast for forty days. On Easter Sunday, families attend a church service and light candles. People paint eggs in bright colours and bake a special sweet bread which is shared with relatives and neighbours. One of the main traditions is the blessing of food baskets in church. For many people, Easter is a time of hope, forgiveness and family unity, and it is considered a sacred day in the Christian calendar.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о празднике",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая (7–8 предложений). Обрати внимание на пассив и относительные придаточные. Послушай фразы-опоры.",
          {
            audio: [
              "Easter is one of the most important Christian holidays, and it is celebrated in spring.",
              "It is a religious holiday which remembers the resurrection of Jesus Christ.",
              "Families attend a church service and light candles.",
              "People paint eggs in bright colours and bake a special sweet bread.",
              "For many people, Easter is a time of hope, forgiveness and family unity.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши текст о другом празднике (например, Ramadan или Diwali) в 7–8 предложениях, сохранив структуру и использовав другую лексику из темы.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-religions-beliefs-09",
      title: "Дискуссия о роли религии в современном мире",
      summary:
        "Учимся обсуждать место религии в современном обществе: задавать вопросы, приводить аргументы и вежливо возражать.",
      blocks: [
        p(
          "Дискуссия о роли религии в современном мире требует такта и точных формулировок. Начните с вопроса: Do you think religion still plays an important role today? Затем дайте развёрнутый ответ, а не односложное yes или no: For many people, yes, although society is becoming more secular. Полезные ходы: It depends on the country / on the person; As far as I know, …; Religion can give people comfort and a sense of community; On the other hand, …; I respect believers, but I think…; As far as I'm concerned, …",
        ),
        table(
          ["Ход дискуссии", "Фраза", "Пример"],
          [
            { cells: ["вопрос", "Do you think…?", "Do you think religion still plays an important role today?"], audio: ["Do you think religion still plays an important role today?"] },
            { cells: ["уточнение", "It depends on…", "It depends on the country and on the person."] },
            { cells: ["аргумент «за»", "Religion can give people…", "Religion can give people comfort and a sense of community."], audio: ["Religion can give people comfort and a sense of community."] },
            { cells: ["аргумент «против»", "On the other hand, …", "On the other hand, many young people prefer a secular lifestyle."] },
            { cells: ["личное мнение", "As far as I'm concerned, …", "As far as I'm concerned, freedom of religion is a basic human right."] },
            { cells: ["вежливое возражение", "I see your point, but…", "I see your point, but not everyone needs religion to be a good person."] },
          ],
        ),
        note(
          "В разговоре о религии избегайте категоричных обобщений: не all Muslims, а many Muslims; не religion is always…, а religion can… . Уважайте собеседника: I respect your view, but…, That's an interesting point. Слова believer, atheist, agnostic, secular — нейтральные; cult, sect, fanatic — негативные и в обычном разговоре о мировых религиях неуместны. Помните о разнице: to practise a faith (глагол) — practice (существительное).",
        ),
        list([
          "— Do you think religion still plays an important role today? — For many people, yes, although society is becoming more secular.",
          "— In my country, religion is part of national identity. — It depends on the country, I suppose.",
          "— As far as I'm concerned, religion gives people comfort and a sense of community. — I see your point, but not everyone needs it.",
          "— Should religion be taught in schools? — As far as I know, in secular states it is usually taught as part of culture and history.",
          "— So, if I understand you correctly, you think freedom of religion protects everyone. — Exactly.",
        ]),
        quiz(
          [
            q(
              "Собеседник спрашивает: «Do you think religion still plays an important role today?» Какой ответ звучит наиболее естественно и развёрнуто?",
              [
                "For many people, yes, although society is becoming more secular.",
                "Yes, no, maybe.",
                "Religion is a very interesting topic.",
                "I don't want to talk about it.",
              ],
              0,
              "Хороший ответ содержит позицию и уточнение; остальные варианты — уход от ответа или пустая реплика.",
            ),
            q(
              "Ты хочешь вежливо возразить: «Религия нужна, чтобы быть хорошим человеком». Выбери корректную реплику.",
              [
                "I see your point, but not everyone needs religion to be a good person.",
                "That's nonsense.",
                "You are wrong.",
                "Everyone knows atheists are bad people.",
              ],
              0,
              "I see your point, but… — вежливое возражение; остальные варианты грубы или содержат обобщение.",
            ),
            q(
              "Выберите грамматически правильное предложение о свободе религии.",
              [
                "Freedom of religion protects both believers and people who do not believe.",
                "Freedom of religion protects both believers and people who doesn't believe.",
                "Freedom of religion protects both believers and people which do not believe.",
                "Freedom of religion protects both believers and people who are not believe.",
              ],
              0,
              "people — множественное число: who do not believe; для людей используем who, а не which.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Дискуссия о роли религии",
          "speak",
          "~3 мин",
          "Разыграй вслух диалог из 5–6 реплик на тему «Играет ли религия важную роль в современном мире?». Используй вопрос, фразу It depends on…, аргумент «за» (Religion can give people…), аргумент «против» (On the other hand, …) и вежливое возражение (I see your point, but…).",
          {
            audio: [
              "Do you think religion still plays an important role today?",
              "It depends on the country and on the person.",
              "Religion can give people comfort and a sense of community.",
              "On the other hand, many young people prefer a secular lifestyle.",
              "I see your point, but not everyone needs religion to be a good person.",
              "So, if I understand you correctly, you believe freedom of religion protects everyone.",
            ],
          },
        ),
        task(
          "listen-1",
          "Согласие или возражение?",
          "listen",
          "~2 мин",
          "Послушай четыре реплики и определи, каждая из них — согласие, возражение или уточнение.",
          {
            audio: [
              "I completely agree that religion gives many people a sense of community.",
              "I see your point, but not everyone needs religion to be a good person.",
              "It depends on what we mean by playing an important role.",
              "As far as I'm concerned, freedom of religion is a basic human right.",
            ],
            answer: "1. Согласие.\n2. Возражение.\n3. Уточнение.\n4. Личное мнение (аргумент).",
          },
        ),
        task(
          "teacher-1",
          "Оцени дискуссию по чек-листу",
          "teacher",
          "~2 мин",
          "Оцени свой диалог из задания speak-1: 1) 5–6 реплик; 2) есть вопрос, уточнение, аргумент «за», аргумент «против» и вежливое возражение; 3) использованы не меньше трёх фраз из таблицы; 4) нет грубых обобщений (all Muslims, all atheists); 5) тон уважительный; 6) есть хотя бы одно относительное придаточное (who / which / where). Попроси преподавателя или однокурсника продолжить дискуссию и задать встречный вопрос.",
        ),
      ],
    },
  ],
};
