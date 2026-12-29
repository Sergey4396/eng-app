// Урок B2.2 · Тема «Межкультурные различия и этикет» (intercultural-etiquette).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const INTERCULTURAL_ETIQUETTE_LESSON: CourseLesson = {
  slug: "intercultural-etiquette",
  title: "Межкультурные различия и этикет",
  subtitle:
    "Говорим о культурных различиях, правилах этикета, жестах и субординации, учимся давать советы путешественнику и вести диалог с иностранным гостем.",
  sections: [
    {
      itemId: "b2b-intercultural-etiquette-01",
      title: "Культурные различия и культурный шок",
      summary:
        "Учимся рассказывать о культурном шоке, его этапах и о том, как культурная осведомлённость помогает его преодолеть.",
      blocks: [
        p(
          "Культурный шок (culture shock) — это растерянность и тревога, которые человек испытывает, оказавшись в незнакомой культурной среде. Его вызывают непривычная еда, темп жизни, правила общения и даже то, как люди здороваются. Обычно выделяют несколько этапов: восторг от нового (the honeymoon stage), раздражение и тоску по дому (the frustration stage), постепенное привыкание (adjustment) и принятие новой культуры. Помогает культурная осведомлённость (cultural awareness) и терпимость к различиям.",
        ),
        table(
          ["Этап или понятие", "По-английски", "Пример"],
          [
            { cells: ["Культурный шок", "culture shock", "When I first moved abroad, I experienced culture shock."], audio: ["When I first moved abroad, I experienced culture shock."] },
            { cells: ["Восторг", "the honeymoon stage", "At first everything seemed exciting — it was the honeymoon stage."] },
            { cells: ["Раздражение", "the frustration stage", "In the frustration stage, small things like queueing can make you angry."] },
            { cells: ["Привыкание", "to adjust / adjustment", "It took me a few months to adjust to the local pace of life."] },
            { cells: ["Тоска по дому", "homesickness", "Many students suffer from homesickness in their first term abroad."] },
            { cells: ["Культурная осведомлённость", "cultural awareness", "Cultural awareness means understanding how people's habits differ from your own."] },
          ],
        ),
        note(
          "Experience culture shock — «испытать культурный шок» (без артикля перед culture shock). To get used to something / to adjust to something — «привыкнуть к чему-то»: it took me time to get used to the local food (не get used with). Homesick — «тоскующий по дому», homesickness — «тоска по дому».",
        ),
        list([
          "Many exchange students go through culture shock in their first month abroad.",
          "At first I was surprised by how quietly people spoke on the train.",
          "It took me a while to get used to having dinner at nine in the evening.",
          "Cultural awareness helps us avoid judging other people too quickly.",
          "Homesickness is a normal part of living in another country.",
          "The more you know about a culture, the easier it is to adjust to it.",
        ]),
        quiz(
          [
            q("Студент первый месяц за границей чувствует растерянность и раздражение из-за непривычных правил. Что он переживает?", ["culture shock", "homesickness", "culture awareness", "an ethical dilemma"], 0, "Растерянность и тревога в незнакомой культурной среде — culture shock."),
            q("Выбери правильное предложение по-английски: «Мне потребовалось время, чтобы привыкнуть к местной еде».", ["It took me time to get used to the local food.", "It took me time to get used with the local food.", "It took me time to use to the local food.", "It took me time getting used to the local food."], 0, "Get used to something — привыкнуть к чему-то; после to — существительное или -ing."),
            q("Что означает слово «homesickness»?", ["любовь к путешествиям", "тоска по дому", "культурная осведомлённость", "неумение готовить"], 1, "Homesickness — тоска по дому, от homesick — тоскующий по дому."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи о культурном шоке",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о том, что удивило бы тебя в другой стране (или что удивило, когда ты был(а) за границей). Используй culture shock, get used to, cultural awareness, homesickness.",
          { answer: "Образец: When I went to Japan for the first time, I experienced culture shock. I could not get used to the fact that people bow instead of shaking hands. I also felt a little homesick during the first week. However, cultural awareness helped me: I read about Japanese customs before the trip, so I understood why people behaved that way." },
        ),
        task(
          "speak-1",
          "Что бы тебя удивило?",
          "speak",
          "~2 мин",
          "Послушай факты о разных странах и отреагируй вслух: Would you experience culture shock? Why? Используй I would find it strange that…, I could get used to…, It would take me time to get used to…",
          { audio: ["In Spain, many people have dinner at ten or eleven at night.", "In Japan, it is normal to bow when you meet a colleague.", "In Finland, people rarely make small talk in the lift.", "In some countries, guests take off their shoes before entering a home."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. When I lived in Italy, I experienced a culture shock at first.\n2. It took me several months to get used with the local customs.\n3. She was very homesickly after she moved to Canada.\n4. Cultural awareness help us understand people from different backgrounds.\n5. I couldn't use to the noise of the big city.",
          { answer: "1. a culture shock → culture shock\n2. get used with → get used to\n3. homesickly → homesick\n4. help → helps\n5. use to → get used to" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-02",
      title: "Правила этикета в разных странах",
      summary:
        "Учимся описывать правила этикета: рукопожатие, поклон, подарки, чаевые, палочки и правила за столом.",
      blocks: [
        p(
          "«Этикет» (etiquette) — это неписаные правила поведения в обществе. В разных странах они отличаются: в Японии кланяются (bow), в Европе обмениваются рукопожатием (handshake), а в некоторых странах Азии палочками (chopsticks) едят строго по правилам. В гостях важно знать местные обычаи: нужно ли снимать обувь, принято ли приносить подарок (bring a gift), платят ли чаевые (tipping) и кто платит по счёту. За столом действуют правила поведения за столом (table manners).",
        ),
        table(
          ["Правило", "По-английски", "Пример"],
          [
            { cells: ["Приветствие", "to shake hands / a handshake / to bow", "In Japan, people bow when they meet each other."], audio: ["In Japan, people bow when they meet each other."] },
            { cells: ["Гости и подарки", "to bring a gift / a housewarming", "It is polite to bring a small gift when you visit someone's home."] },
            { cells: ["За столом", "table manners / chopsticks", "In China, it is rude to leave chopsticks standing upright in a bowl of rice."] },
            { cells: ["Чаевые", "tipping / a tip", "Tipping is not expected in Japan and can even cause confusion."] },
            { cells: ["Счёт в ресторане", "to split the bill", "In some countries, friends prefer to split the bill."] },
            { cells: ["Очередь", "to stand in line / to queue", "In Britain, people patiently stand in line and never push in."] },
          ],
        ),
        note(
          "Bow произносится /baʊ/ (рифма с how), а /bəʊ/ — это «лук» (оружие). Etiquette — /ˈetɪket/, ударение на первый слог, буквосочетание qu не читается. Chopsticks обычно употребляется во множественном числе; «есть палочками» — eat with chopsticks (без the).",
        ),
        list([
          "In many countries, it is polite to bring a small gift when you visit someone for the first time.",
          "In Japan, people bow when they greet each other.",
          "In some Middle Eastern countries, you should take off your shoes before entering a home.",
          "Tipping is expected in the USA, but in Japan it can even cause confusion.",
          "If you are invited to a housewarming, flowers or sweets are a safe present.",
          "Never push in when you stand in line — people will think you are rude.",
        ]),
        quiz(
          [
            q("В Японии при встрече люди кланяются. Как сказать это по-английски?", ["In Japan, people bow when they meet each other.", "In Japan, people bow with each other when they meet.", "In Japan, people make a bow when they meet each other.", "In Japan, people are bowing to meet each other."], 0, "Bow — кланяться (глагол); meet each other — встречаться друг с другом."),
            q("Что означает фраза «to split the bill»?", ["разделить счёт", "оплатить счёт за всех", "попросить скидку", "оставить чаевые"], 0, "To split the bill — разделить счёт между участниками."),
            q("Какое предложение о чаевых верно?", ["Tipping is not expected in Japan.", "Tipping is not expect in Japan.", "Tipping are not expected in Japan.", "Tipping is not expected at Japan."], 0, "Tipping is not expected in Japan — «в Японии чаевых не ожидают»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Правила этикета в трёх странах",
          "write",
          "~4 мин",
          "Напиши по одному предложению о правилах этикета в Японии, Великобритании и любой другой стране на выбор. Используй bow, handshake, tipping, stand in line, bring a gift, table manners.",
          { answer: "Образец: In Japan, people bow when they greet each other, and tipping is not expected. In Britain, people usually shake hands when they meet for the first time and patiently stand in line. In Russia, it is polite to bring a small gift when you visit someone's home." },
        ),
        task(
          "speak-1",
          "Так принято или нет?",
          "speak",
          "~2 мин",
          "Послушай утверждения о правилах поведения и скажи, в какой стране, на твой взгляд, это принято, и как бы ты объяснил(а) это иностранцу.",
          { audio: ["You should take off your shoes before entering someone's home.", "It is polite to bring a small gift when you are invited to dinner.", "You should avoid leaving chopsticks upright in a bowl of rice.", "You are not expected to leave a tip in a restaurant."] },
        ),
        task(
          "check-1",
          "Соотнеси страну и правило",
          "check",
          "~2 мин",
          "Соедини правило и страну / регион:\n1. bow when you meet someone\n2. shake hands firmly as a greeting\n3. leave chopsticks upright in rice — a rude gesture\n4. tipping is not expected and can cause confusion\n5. take off your shoes before entering a home\na) Japan\nb) China and Japan\nc) many European countries\nd) Japan\ne) many Asian and Middle Eastern countries",
          { answer: "1. a (Japan)\n2. c (many European countries)\n3. b (China and Japan)\n4. d (Japan)\n5. e (many Asian and Middle Eastern countries)" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-03",
      title: "Личное пространство, жесты и невербальное общение",
      summary:
        "Говорим о личном пространстве, зрительном контакте, жестах, кивке и поклоне — о том, как мы общаемся без слов.",
      blocks: [
        p(
          "Невербальное общение (non-verbal communication) часто говорит больше слов. Личное пространство (personal space) в разных культурах разное: в Латинской Америке люди стоят ближе друг к другу, а в северной Европе предпочитают дистанцию. Зрительный контакт (eye contact) тоже значит разное: в одних странах он показывает уверенность, в других (например, со старшими) его избегают как знак уважения. Жест (gesture), кивок (nod), поклон (bow) и рукопожатие (handshake) могут иметь противоположные значения — жест «ОК» в одной стране дружелюбен, а в другой оскорбителен.",
        ),
        table(
          ["Средство", "По-английски", "Пример"],
          [
            { cells: ["Личное пространство", "personal space", "In crowded lifts, people try to protect their personal space."] },
            { cells: ["Зрительный контакт", "eye contact", "In some cultures, avoiding eye contact is a sign of respect."], audio: ["In some cultures, avoiding eye contact is a sign of respect."] },
            { cells: ["Жест", "a gesture", "A gesture that means «come here» in one country may be rude in another."] },
            { cells: ["Кивок", "a nod / to nod", "In Bulgaria, a nod may mean «no», so learn local gestures before you travel."] },
            { cells: ["Рукопожатие", "a handshake", "A firm handshake is a common way to greet a business partner."] },
            { cells: ["Поклон", "a bow / to bow", "A bow is a traditional greeting in Japan."] },
          ],
        ),
        note(
          "Make eye contact with somebody — «смотреть в глаза», avoid eye contact — «избегать зрительного контакта». Invade somebody's personal space — «нарушать личное пространство». Nod your head — «кивнуть»; не говори shake your head, если имеешь в виду «кивнуть» (shake your head — «покачать головой», знак несогласия).",
        ),
        list([
          "In some cultures, people stand very close to each other when they talk.",
          "A firm handshake and direct eye contact are seen as signs of confidence in the USA.",
          "When you nod your head, you usually mean «yes», but not in every country.",
          "Pointing at someone with your finger is rude in many cultures.",
          "In Thailand, you should never touch a person's head.",
          "The «OK» gesture, which is friendly in Britain, is offensive in some countries.",
        ]),
        quiz(
          [
            q("Жест «ОК» (большой и указательный пальцы кольцом) в некоторых странах считается оскорбительным. Как сказать это по-английски?", ["The «OK» gesture is offensive in some countries.", "The «OK» gesture is offensive on some countries.", "The «OK» gesture are offensive in some countries.", "The «OK» gesture offends in some countries."], 0, "Be offensive in some countries — «быть оскорбительным в некоторых странах»."),
            q("Что означает фраза «to make eye contact»?", ["отвести взгляд", "посмотреть в глаза, установить зрительный контакт", "закрыть глаза", "надеть очки"], 1, "Make eye contact with somebody — смотреть в глаза собеседнику."),
            q("Выбери правильное предложение о личном пространстве.", ["In crowded lifts, people try to protect their personal space.", "In crowded lifts, people try to protect their personal spaces.", "In crowded lifts, people try to protect the personal space.", "In crowded lifts, people try protecting their personal space's."], 0, "Personal space — неисчисляемое; protect their personal space."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши жест",
          "write",
          "~3 мин",
          "Выбери один жест (кивок, рукопожатие, поклон, «ОК», поднятый большой палец) и опиши его в 3 предложениях: что он значит в твоей стране, что может значить в другой и какой совет ты дашь туристу.",
          { answer: "Образец: The «thumbs up» gesture usually means «good» or «well done» in Russia and many European countries. However, in some Middle Eastern cultures it can be offensive. If you travel there, it is safer to use words instead of this gesture." },
        ),
        task(
          "speak-1",
          "Язык без слов",
          "speak",
          "~2 мин",
          "Послушай ситуации и скажи вслух, какой жест или сигнал ты бы использовал(а) и как бы объяснил(а) его иностранцу.",
          { audio: ["You want to greet an older colleague in Japan.", "You want to show a friend that you agree with him.", "You are talking to someone who is standing too close to you.", "You want to say «no» politely without speaking."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. In some cultures, people avoid eye contact like a sign of respect.\n2. In Britain, people usually nod their head to say «no».\n3. It is rude pointing at people in many cultures.\n4. She nodded her head to show that she disagreed with me.\n5. Don't invade people's personal spaces.",
          { answer: "1. like → as (as a sign of respect)\n2. «no» → «yes» (в Британии кивок означает согласие)\n3. rude pointing → rude to point\n4. nodded her head → shook her head\n5. personal spaces → personal space" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-04",
      title: "Вежливость, прямолинейность и субординация",
      summary:
        "Учимся говорить о вежливости, прямолинейности, иерархии, старшинстве и обращении к людям.",
      blocks: [
        p(
          "В разных культурах по-разному понимают вежливость (politeness) и прямоту (directness). В одних странах прямолинейность (to be blunt, to say directly what you think) ценится как честность, в других — считается грубостью. В азиатских компаниях важна иерархия (hierarchy): младшие сотрудники уважают старшинство (seniority), обращаются к старшим по должности и фамилии (formal address) и не спорят с начальством открыто. Вместо «нет» они могут сказать «это будет трудно» — такой стиль называют to beat around the bush (ходить вокруг да около).",
        ),
        table(
          ["Понятие", "По-английски", "Пример"],
          [
            { cells: ["Вежливость", "politeness / polite", "Japanese politeness is famous for its special forms of speech."] },
            { cells: ["Учтивый", "courteous / courtesy", "The hotel staff were courteous and always ready to help."] },
            { cells: ["Прямолинейный", "blunt / directness", "To be blunt, I don't think your plan will work."] },
            { cells: ["Ходить вокруг да около", "beat around the bush", "In some cultures people beat around the bush instead of saying «no» directly."], audio: ["In some cultures people beat around the bush instead of saying «no» directly."] },
            { cells: ["Иерархия", "hierarchy", "In many Asian companies, hierarchy is very important."] },
            { cells: ["Старшинство", "seniority", "Older colleagues should be addressed according to their seniority."] },
          ],
        ),
        note(
          "Blunt — «прямолинейный, резкий», часто с оттенком неодобрения; direct — нейтральное «прямой». To be blunt, … — «если говорить начистоту». Address somebody as… — «обращаться к кому-либо как…»: We address the director as Mr Brown. Courtesy — «учтивость», прилагательное courteous /ˈkɜːtiəs/.",
        ),
        list([
          "Being too direct can seem rude in some cultures.",
          "In many Asian countries, hierarchy is very important at work.",
          "In Japan, people often beat around the bush instead of saying «no» outright.",
          "To be blunt, I think this plan will cause problems.",
          "A courteous reply in an email can make a big difference.",
          "You should address older colleagues by their title and surname unless they invite you to use their first name.",
        ]),
        quiz(
          [
            q("В некоторых культурах люди не говорят «нет» прямо, а делают намёки. Какое выражение это описывает?", ["to beat around the bush", "to speak your mind", "to be blunt", "to break the ice"], 0, "Beat around the bush — ходить вокруг да около, говорить намёками."),
            q("Что означает слово «hierarchy»?", ["иерархия", "вежливость", "пунктуальность", "гостеприимство"], 0, "Hierarchy — иерархия, порядок подчинения старших и младших."),
            q("В докладе о японских компаниях нужно сказать, что иерархия очень важна. Выбери правильное предложение.", ["In many Asian companies, hierarchy is very important.", "In many Asian companies, hierarchy are very important.", "In many Asian companies, the hierarchy is very important everywhere.", "In many Asian companies, hierarchy is very important with decisions."], 0, "Hierarchy — существительное в единственном числе; is very important."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Прямо или мягко?",
          "write",
          "~4 мин",
          "Перепиши прямые фразы так, чтобы они звучали вежливее и мягче (по 1–2 предложения):\n1. No, we can't do it.\n2. You are wrong.\n3. Send me the report now.\n4. I don't like your idea.",
          { answer: "Образец:\n1. I'm afraid it might be difficult for us to do it, but let me check.\n2. I see it a little differently — perhaps we could look at the figures again.\n3. Could you possibly send me the report by the end of the day?\n4. Thank you for sharing your idea. I have some concerns about the timing, though." },
        ),
        task(
          "speak-1",
          "Скажи мягко",
          "speak",
          "~2 мин",
          "Послушай прямые реплики и скажи их вслух в вежливой, непрямой форме. Используй I'm afraid…, I see your point, but…, Could you…, Perhaps…",
          { audio: ["That's a bad idea.", "I want to leave early today.", "You didn't answer my email.", "This project will fail."] },
        ),
        task(
          "check-1",
          "Соотнеси слово и значение",
          "check",
          "~2 мин",
          "Соедини слово с его значением:\n1. blunt\n2. courteous\n3. seniority\n4. directness\n5. to beat around the bush\na) выражаться намёками, не говорить прямо\nb) прямота, прямолинейность\nc) говорящий прямо, иногда слишком резко\nd) учтивый, вежливый\ne) старшинство по возрасту или должности",
          { answer: "1. c\n2. d\n3. e\n4. b\n5. a" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-05",
      title: "Какие темы и жесты могут быть неуместны",
      summary:
        "Учимся говорить о табу и неуместных темах, объяснять, что может оскорбить, и избегать неловких ситуаций.",
      blocks: [
        p(
          "Чтобы не попасть в неловкую ситуацию (awkward situation) за границей, полезно знать местные табу (taboos). В одних странах неприлично спрашивать о возрасте, зарплате или семейном положении, в других нельзя обсуждать политику и религию с малознакомыми людьми. Некоторые жесты, одежда и даже темы за столом могут быть неуместными (inappropriate) или оскорбительными (offensive): например, показывать подошву обуви или есть левой рукой в Индии. Если ты случайно обидел(а) человека (to insult somebody), лучше сразу извиниться и объяснить, что не хотел(а) проявить неуважение (to be disrespectful).",
        ),
        table(
          ["Ситуация", "По-английски", "Пример"],
          [
            { cells: ["Запретная тема", "a taboo", "In many cultures, asking a stranger about their salary is a taboo."] },
            { cells: ["Оскорбительный", "offensive", "Some gestures that are friendly in one country can be offensive in another."] },
            { cells: ["Неуместный", "inappropriate", "Loud phone calls on public transport are considered inappropriate in Japan."] },
            { cells: ["Уважительный", "respectful", "A respectful greeting shows that you value the other person."] },
            { cells: ["Оскорбить", "to insult / to offend", "What is a joke in your country may insult people in another."] },
            { cells: ["Невежливый", "rude / disrespectful", "It is rude to point at people in many cultures."] },
          ],
        ),
        note(
          "Inappropriate — «неуместный, неподходящий» (не «неэтичный»: это unethical). Offensive — «оскорбительный», to insult — «оскорблять», to offend — «обижать, задевать». It is considered rude / inappropriate to do something — «считается грубым / неуместным делать что-либо».",
        ),
        list([
          "It is better to avoid discussing religion or politics with strangers.",
          "In some countries, it is a taboo to ask how much someone earns.",
          "Showing the soles of your feet is considered offensive in many Middle Eastern countries.",
          "Eating with your left hand is inappropriate in parts of India.",
          "If you notice that you have offended someone, apologise straight away.",
          "Good advice is to watch what local people do and follow their example.",
        ]),
        quiz(
          [
            q("Иностранец спрашивает незнакомца, сколько тот зарабатывает, и это вызывает неловкость. Как лучше сказать об этом по-английски?", ["In many cultures, asking a stranger about their salary is a taboo.", "In many cultures, asking a stranger about their salary is a tabu rule.", "In many cultures, asking a stranger about their salary is an offensive.", "In many cultures, asking a stranger about their salary is inappropriate of."], 0, "A taboo — запретная тема; asking… is a taboo."),
            q("Что означает слово «offensive»?", ["оскорбительный, обидный", "вежливый", "неуместный по времени", "скучный"], 0, "Offensive — оскорбительный, обидный."),
            q("Выбери правильное продолжение: «It is considered ___ to discuss politics at a wedding in many countries».", ["inappropriate", "inappropriately", "an inappropriate", "inappropriate that"], 0, "It is considered inappropriate to do something — «считается неуместным делать что-либо»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Советы, чтобы не обидеть",
          "write",
          "~4 мин",
          "Напиши 4–5 советов иностранцу, который едет в твою страну (или в любую другую): какие темы и жесты могут быть неуместны. Используй taboo, offensive, inappropriate, insult, respectful.",
          { answer: "Образец: If you visit my country, avoid asking strangers how much they earn — it is considered a taboo. It is also inappropriate to discuss politics with people you have just met. Do not point at people or show the soles of your feet: it can be offensive. When you meet an older person, a respectful handshake and a polite smile are always a good idea. If you accidentally insult someone, simply apologise and explain that you did not mean it." },
        ),
        task(
          "speak-1",
          "Неловкая ситуация",
          "speak",
          "~2 мин",
          "Послушай описания неловких ситуаций за границей и скажи вслух, что пошло не так и как бы ты исправил(а) ситуацию.",
          { audio: ["A tourist in Thailand touched a child's head and the parents looked angry.", "An Italian businessman gave three flowers to his Russian host, and she seemed upset.", "A visitor in Japan left chopsticks upright in a bowl of rice.", "A student asked her German teacher how old she was."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. It is inappropriate talking about politics at a wedding.\n2. Some gestures can be offensively in other countries.\n3. If you have offended someone, you should say sorry for them.\n4. Asking about someone's age is tabu in many countries.\n5. His loud phone call in the theatre was very disrespect.",
          { answer: "1. talking → to talk\n2. offensively → offensive\n3. for them → to them\n4. tabu → taboo\n5. disrespect → disrespectful" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-06",
      title: "Условные предложения: советы путешественнику",
      summary:
        "Учимся давать советы путешественнику с помощью if, should, conditional forms и фраз вежливой рекомендации.",
      blocks: [
        p(
          "Совет туристу строится на условных предложениях. First Conditional — реальный совет: If you travel to India, you should take off your shoes before entering someone's home. Second Conditional — воображаемая ситуация: If you were invited to a Japanese home, you would bring a small gift. Есть и другие мягкие формы совета: You'd better…, It's a good idea to…, Make sure you…, It's worth checking…, It is customary to…, You are expected to….",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["If + Present Simple, should", "реальный совет", "If you travel to India, you should take off your shoes before entering a home."], audio: ["If you travel to India, you should take off your shoes before entering a home."] },
            { cells: ["If + Past Simple, would", "воображаемый совет", "If you were invited to a Japanese home, you would bring a small gift."] },
            { cells: ["You'd better…", "лучше сделать", "You'd better not talk about politics with strangers."] },
            { cells: ["It is customary to…", "принято, по обычаю", "In many countries it is customary to bring a small gift."] },
            { cells: ["You are expected to…", "предполагается, что вы", "In Japan, you are expected to bow when you meet someone."] },
            { cells: ["Make sure you…", "обязательно сделай", "Make sure you take off your shoes before you enter the house."] },
          ],
        ),
        note(
          "После if в реальном условии — Present Simple, а не will: If you go to Japan, you should bow (не If you will go…). You'd better + инфинитив без to; отрицание — You'd better not… Conditionals дают мягкий совет, поэтому should в главной части звучит вежливее, чем must.",
        ),
        list([
          "If you go to Japan, you should bow when you meet someone for the first time.",
          "If you were invited to a Japanese home, you would bring a small gift.",
          "You'd better not ask about someone's salary in many countries.",
          "If you travel to a Muslim country, you should dress more modestly in public places.",
          "It is customary in many countries to bring flowers or sweets when you visit someone.",
          "If you are not sure what to do, just watch the local people.",
        ]),
        quiz(
          [
            q("Дай совет туристу: «Если поедешь в Индию, снимай обувь перед входом в дом». Выбери правильный вариант.", ["If you travel to India, you should take off your shoes before entering a home.", "If you will travel to India, you should take off your shoes before entering a home.", "If you travel to India, you should to take off your shoes before entering a home.", "If you travel to India, you should take off your shoes before enter a home."], 0, "After if — Present Simple (travel); should + инфинитив без to."),
            q("Какая фраза звучит как мягкий совет?", ["You must bow.", "You'd better bow when you meet them.", "You bow.", "You are bowing."], 1, "You'd better… — «лучше тебе…», мягкий совет."),
            q("Выбери правильное предложение: «Если бы тебя пригласили в японский дом, ты бы принёс небольшой подарок».", ["If you were invited to a Japanese home, you would bring a small gift.", "If you would be invited to a Japanese home, you would bring a small gift.", "If you are invited to a Japanese home, you would bring a small gift.", "If you were invited to a Japanese home, you will bring a small gift."], 0, "Second Conditional: If + Past Simple (were invited), would + инфинитив (would bring)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Советы для Японии",
          "write",
          "~4 мин",
          "Напиши 4–5 советов туристу, который едет в Японию. Используй If you go…, you should…, You'd better…, It is customary to…, You are expected to….",
          { answer: "Образец: If you go to Japan, you should bow slightly when you meet someone. You'd better not tip in restaurants: it can cause confusion. It is customary to take off your shoes before entering a home, so make sure your socks are clean. If you are invited to a Japanese home, you should bring a small gift, such as sweets or fruit. You are also expected to be punctual: arriving late is seen as impolite." },
        ),
        task(
          "speak-1",
          "Советы путешественнику",
          "speak",
          "~2 мин",
          "Представь, что друг собирается в страну, где ты уже был(а) или о которой много знаешь. Дай ему 4 совета вслух, используя условные предложения и should.",
          { audio: ["If you go to Japan, you should bow when you meet someone.", "You'd better not tip in restaurants there.", "It is customary to take off your shoes before entering a home.", "If you were unsure what to do, you would just watch local people."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. If you will go to India, you should take off your shoes in some homes.\n2. You'd better to bring a small gift when you visit someone.\n3. If I am you, I would learn some phrases in the local language.\n4. You are expected bow when you meet an older person in Japan.\n5. It is customary bring flowers when you are invited to dinner.",
          { answer: "1. If you will go → If you go\n2. You'd better to bring → You'd better bring\n3. If I am you → If I were you\n4. expected bow → expected to bow\n5. customary bring → customary to bring" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-07",
      title: "Сравниваем правила поведения в России и другой стране",
      summary:
        "Учимся сравнивать обычаи с помощью while, whereas, unlike, in contrast, both… and…, be different from.",
      blocks: [
        p(
          "Сравнивая правила поведения, используй конструкции: while / whereas (в то время как), unlike (в отличие от), in contrast (напротив), both… and… (и то и другое), be similar to (быть похожим на), be different from (отличаться от), compared with (по сравнению с). Например: In Russia, people usually shake hands when they meet, while in Japan a bow is more common. Unlike in many Asian countries, in Russia direct eye contact is seen as a sign of honesty.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            { cells: ["while / whereas", "в то время как", "In Russia, people usually shake hands when they meet, while in Japan a bow is more common."], audio: ["In Russia, people usually shake hands when they meet, while in Japan a bow is more common."] },
            { cells: ["unlike", "в отличие от", "Unlike in Japan, in Russia people do not bow when they greet each other."] },
            { cells: ["in contrast", "напротив, в противоположность", "In contrast, in some countries people greet each other with a kiss on the cheek."] },
            { cells: ["both… and…", "и… и…", "In both countries, it is polite to bring a small gift when you visit someone."] },
            { cells: ["be similar to", "быть похожим на", "Table manners in Russia are similar to those in many European countries."] },
            { cells: ["be different from", "отличаться от", "Russian hospitality is different from British politeness in unexpected ways."] },
          ],
        ),
        note(
          "Unlike — предлог, после него существительное или -ing: Unlike in Japan, … / Unlike the Japanese, Russians… Не говори «Unlike to Japan». Whereas соединяет две части предложения с запятой перед ним: Russians shake hands, whereas the Japanese bow.",
        ),
        list([
          "In Russia, people usually shake hands when they meet, while in Japan a bow is more common.",
          "Unlike in many Asian countries, in Russia direct eye contact is seen as a sign of honesty.",
          "Both Russian and British people stand in line, but in Russia people often stand closer to each other.",
          "In Russia, it is common to bring flowers or sweets when you visit someone.",
          "Whereas tipping is expected in the USA, in Japan it can even cause confusion.",
          "Table manners in Russia are quite similar to those in other European countries.",
        ]),
        quiz(
          [
            q("Сравни два обычая: «В России пожимают руки, в то время как в Японии кланяются». Выбери правильное предложение.", ["In Russia, people shake hands, while in Japan they bow.", "In Russia, people shake hands, while in Japan bowing is common; besides in Japan people bow too.", "In Russia, people shake hands, while in Japan a bow is more common like in Japan.", "In Russia, people shake hands, whereas in Japan is different."], 0, "While соединяет две равноправные части: …shake hands, while in Japan they bow."),
            q("Какое слово лучше всего заполнит пропуск: «___ in Japan, in Russia people do not bow when they meet»?", ["Unlike", "Similar", "Both", "Whereas"], 0, "Unlike in Japan — «в отличие от Японии»."),
            q("Выбери правильное предложение с «both… and…».", ["Both Russian and British people value politeness.", "Both Russian and British people values politeness.", "Both Russian or British people value politeness.", "Both of Russian and British people values politeness."], 0, "Both… and… — «и… и…»; глагол согласуется с формой people (мн. ч.)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сравни Россию и другую страну",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений, сравнивая правила поведения в России и в другой стране (Японии, Великобритании, США). Используй while / whereas, unlike, both… and…, be similar to, be different from.",
          { answer: "Образец: In Russia, people usually shake hands when they meet, while in Japan a bow is more common. Unlike in Japan, in Russia direct eye contact is seen as a sign of honesty and confidence. Both countries value hospitality, but Russian hospitality is often louder and more generous. Table manners in Russia are quite similar to those in other European countries. In contrast, the British are more reserved and rarely ask personal questions at a first meeting." },
        ),
        task(
          "speak-1",
          "Найди сходство и различие",
          "speak",
          "~2 мин",
          "Послушай пары утверждений и скажи вслух, чем они похожи и чем отличаются. Используй both… and…, while, unlike.",
          { audio: ["In Russia, guests often bring flowers. In Japan, guests usually bring a small gift.", "In Russia, people stand in line patiently. In Britain, people also stand in line and never push in.", "In Russia, people call older colleagues by name and patronymic. In Japan, people use titles and family names."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в сравнениях",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Unlike to Japan, in Russia people do not bow.\n2. In Russia people shake hands, while in Japan people are bowing instead.\n3. Both Russian and British people is polite to strangers.\n4. Table manners in Russia are similar with those in Europe.\n5. Whereas tipping is expected in the USA, Japan it can cause confusion.",
          { answer: "1. Unlike to Japan → Unlike Japan (или Unlike in Japan)\n2. are bowing instead → bow instead\n3. is polite to → are polite to\n4. similar with → similar to\n5. Japan it can → in Japan it can" },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-08",
      title: "Пишу гид «Правила этикета в моей стране»",
      summary:
        "Собираем гид для иностранца из 7–8 предложений: приветствие, гости, стол, чаевые, темы и вывод.",
      blocks: [
        p(
          "Гид для иностранца — это текст из 7–8 предложений с советами, которые помогут гостю чувствовать себя уверенно. План: 1) приветствие и обращение; 2) как вести себя в гостях; 3) правила за столом; 4) чаевые и очередь; 5) запретные темы; 6) короткий вывод. Пиши в дружелюбном тоне, используй условные предложения и вежливые императивы: When you meet someone…, If you are invited…, It is polite to…, Avoid….",
        ),
        list(
          [
            "Вступление: Welcome to Russia! When you first arrive, you may notice…",
            "Приветствие и обращение: When you meet someone for the first time, a handshake is expected…",
            "В гостях: If you are invited to someone's home, it is polite to bring…",
            "За столом и в общественных местах: At the table, …, and in public places…",
            "Чаевые и очередь: In cafés and restaurants, …, and people usually stand in line…",
            "Запретные темы и вывод: Avoid asking…, and if you are not sure what to do…",
          ],
          true,
        ),
        table(
          ["Часть гида", "Полезные фразы", "Пример"],
          [
            { cells: ["Приветствие", "When you meet someone for the first time…", "When you meet someone for the first time, a handshake is expected."], audio: ["When you meet someone for the first time, a handshake is expected."] },
            { cells: ["В гостях", "If you are invited to…, it is polite to…", "If you are invited to someone's home, it is polite to bring flowers or sweets."] },
            { cells: ["Совет", "You should / You'd better / Make sure you…", "Make sure you take off your shoes before entering a home."] },
            { cells: ["Правило за столом", "At the table, it is considered rude to…", "At the table, it is considered rude to keep your phone on the table."] },
            { cells: ["Запретная тема", "Avoid asking… / It is better not to…", "Avoid asking people about their salary or age."] },
            { cells: ["Вывод", "As a rule… / Generally speaking…", "Generally speaking, Russians are friendly to guests."] },
          ],
        ),
        note(
          "В гиде обращайся к читателю на you и используй императив или should: Bring a small gift, not You must to bring. Не перегружай текст запретами: смягчай советы словами it is better to…, it is polite to…, avoid… — тогда они звучат как рекомендации, а не как приказы.",
        ),
        quiz(
          [
            q("Какое предложение лучше всего подходит для начала гида «Правила этикета в моей стране»?", ["Welcome to Russia! When you meet someone for the first time, a handshake is expected.", "You are wrong about Russia.", "I don't like talking to foreigners.", "In conclusion, welcome."], 0, "Хорошее начало приветствует гостя и сразу даёт первый совет."),
            q("Выбери правильный совет для гостя.", ["If you are invited to someone's home, it is polite to bring flowers or sweets.", "If you are invited to someone's home, it is polite bringing flowers or sweets.", "If you will be invited to someone's home, it is polite to bring flowers.", "If you are invited to someone's home, it is polite to bring a flowers."], 0, "It is polite to bring…; после if — Present Simple, без will."),
            q("Какая фраза звучит слишком грубо для гида?", ["It is better to avoid asking about someone's salary.", "You must never ask about salary, it's forbidden!", "In general, people do not discuss their salaries with strangers.", "It is considered impolite to ask how much people earn."], 1, "Для дружелюбного гида лучше смягчать советы: it is better to…, it is considered impolite…; приказ «You must never…» звучит слишком резко."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши гид для иностранца",
          "write",
          "~6 мин",
          "Напиши гид «Правила этикета в моей стране» для иностранца (7–8 предложений). Следуй плану из урока: приветствие → гости → стол → общественные места → запретные темы → вывод. Используй не меньше двух условных предложений и фразы it is polite to…, avoid….",
          { answer: "Образец: Welcome to Russia! When you meet someone for the first time, a handshake is expected, and it is polite to smile and say your name. If you are invited to someone's home, it is customary to bring flowers or sweets, and you should take off your shoes when you enter. At the table, it is polite to wait until everyone has their food before you start, and it is considered rude to keep your phone on the table. In cafés and restaurants, people usually leave a tip of about 10 per cent, and in shops they stand in line without pushing. Avoid asking people about their salary or age unless you know them well. Generally speaking, Russians are generous and friendly to guests, so do not be shy." },
        ),
        task(
          "speak-1",
          "Проведи экскурсию по этикету",
          "speak",
          "~3 мин",
          "Расскажи свой гид из задания write-1 вслух, не подглядывая. Представь, что ты встречаешь иностранного гостя в аэропорту и объясняешь ему правила поведения.",
          { audio: ["Welcome to Russia! When you meet someone for the first time, a handshake is expected.", "If you are invited to someone's home, it is customary to bring flowers or sweets.", "In cafés, people usually leave a small tip.", "Avoid asking people about their salary or age."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи гид по памяти. Через 3 дня напиши вариант для другой страны (например, Японии или Великобритании), сохранив структуру из 7–8 предложений.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-intercultural-etiquette-09",
      title: "Разыгрываю диалог с иностранным гостем",
      summary:
        "Учимся принимать иностранного гостя: предлагать помощь, объяснять обычаи и вежливо отвечать на вопросы.",
      blocks: [
        p(
          "Диалог с иностранным гостем — это не только обмен информацией, но и забота о человеке. Полезные фразы: Should I bring anything? — What should I bring?; You don't have to…; You're welcome to…; Help yourself to…; Make yourself at home; Would you like…?; Let me show you…; It's customary to…; Don't worry about…; I'll take care of….",
        ),
        table(
          ["Речевая задача", "Фразы", "Пример"],
          [
            { cells: ["Вопрос гостя", "Should I bring anything? / What should I wear?", "— Should I bring anything when I visit your family? — Just some flowers or sweets would be lovely."], audio: ["Should I bring anything when I visit your family? Just some flowers or sweets would be lovely."] },
            { cells: ["Успокоить гостя", "You don't have to… / Don't worry about…", "You don't have to bring anything — just come as you are."] },
            { cells: ["Приглашение", "You're welcome to… / Help yourself to…", "You're welcome to stay for dinner. Help yourself to the salad."] },
            { cells: ["Объяснение обычая", "It's customary to… / People usually…", "It's customary to take off your shoes when you enter a Russian home."] },
            { cells: ["Предложение помощи", "Let me show you… / I'll take care of…", "Let me show you how to use the local metro."] },
            { cells: ["В гостях", "Make yourself at home.", "Make yourself at home — I'll make some tea."] },
          ],
        ),
        note(
          "«Should I bring anything?» — естественный вопрос гостя. Ответ «Just some flowers or sweets would be lovely» звучит мягко и вежливо. Не говори «You must bring…» — в гостях это звучит как приказ; лучше «You don't have to bring anything, but if you'd like…».",
        ),
        list([
          "— Should I bring anything when I visit your family? — Just some flowers or sweets would be lovely.",
          "— Should I take off my shoes? — Yes, it's customary here. Make yourself at home.",
          "— What should I wear to the dinner? — Anything smart-casual is fine; you don't have to wear a suit.",
          "— I'm a bit nervous about meeting your parents. — Don't worry, they are very welcoming.",
          "— Would you like some more tea? — Yes, please. It's delicious.",
          "— Thank you for your hospitality! — You're very welcome. It was a pleasure to have you.",
        ]),
        quiz(
          [
            q("Иностранный гость спрашивает, что принести, когда его пригласили в гости. Какой ответ звучит естественно и вежливо?", ["Just some flowers or sweets would be lovely.", "You must bring an expensive gift.", "Bring nothing, it's forbidden.", "You shall bring flowers."], 0, "«Just some flowers or sweets would be lovely» — мягкий и вежливый ответ; остальные варианты звучат грубо или неестественно."),
            q("Что означает фраза «Make yourself at home»?", ["Помойтесь дома.", "Чувствуй себя как дома, располагайся.", "Построй себе дом.", "Возвращайся домой."], 1, "Make yourself at home — «чувствуй себя как дома, будь как дома»."),
            q("Выбери правильный ответ на вопрос гостя «Should I take off my shoes?».", ["Yes, it's customary here. Make yourself at home.", "Yes, you are customary taking off your shoes.", "Yes, it's custom here to taking off your shoes.", "Yes, you should to take off your shoes."], 0, "It's customary here — «здесь так принято»; should + инфинитив без to."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Диалог с иностранным гостем",
          "speak",
          "~4 мин",
          "Разыграй вслух диалог с иностранным гостем (5–6 реплик с каждой стороны): гость спрашивает, что принести и как себя вести, ты отвечаешь и объясняешь обычаи. Используй Should I bring anything? (What should I wear?), You don't have to…, It's customary to…, Make yourself at home.",
          { audio: ["Should I bring anything when I visit your family?", "Don't worry — just some flowers or sweets would be lovely.", "Should I take off my shoes when I come in?", "Yes, it's customary here. Make yourself at home!", "Thank you for your hospitality. Everything is delicious!"] },
        ),
        task(
          "listen-1",
          "Кто что говорит?",
          "listen",
          "~2 мин",
          "Послушай реплики диалога и определи, кто говорит: гость (a guest) или хозяин (a host).",
          { audio: ["Should I bring anything when I visit your family?", "You don't have to bring anything — just come as you are.", "What time should I arrive?", "People here usually arrive five minutes late, so don't worry.", "Thank you for a wonderful evening!"], answer: "1. гость\n2. хозяин\n3. гость\n4. хозяин\n5. гость" },
        ),
        task(
          "check-1",
          "Исправь ошибки в диалоге",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждой реплике:\n1. — Should I to bring anything? — Just some flowers would be lovely.\n2. You don't have to bringing anything.\n3. It's customary take off your shoes before entering a home.\n4. Make yourself at home and help yourself with some salad.\n5. Thank you for your hospital! — It was a pleasure.",
          { answer: "1. Should I to bring → Should I bring\n2. to bringing → to bring\n3. customary take → customary to take\n4. help yourself with → help yourself to\n5. hospital → hospitality" },
        ),
      ],
    },
  ],
};
