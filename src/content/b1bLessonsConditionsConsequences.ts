// Урок B1.2 · Тема «Условные предложения 0–2 и unless» (conditions-consequences).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const CONDITIONS_CONSEQUENCES_LESSON: CourseLesson = {
  slug: "conditions-consequences",
  title: "Условные предложения 0–2 и unless",
  subtitle:
    "Говорим об условиях и их последствиях: zero, first и second conditional, unless вместо if not, совет If I were you, I would… и правило «никакого will после if, when, as soon as».",
  sections: [
    {
      itemId: "b1b-conditions-consequences-01",
      title: "Zero conditional: общие истины и закономерности",
      summary: "Используем If + Present Simple, Present Simple для общих истин, законов природы и привычек.",
      blocks: [
        p(
          "Zero conditional описывает то, что верно всегда: законы природы, научные факты, правила и наши привычки. В обеих частях предложения стоит Present Simple: в части с if (условие) и в главной части (результат). Схема: If / When + Present Simple, Present Simple. Если условие стоит первым, после него ставим запятую: If you heat water to 100°C, it boils.",
        ),
        table(
          ["Условие (if / when)", "Результат", "Пример"],
          [
            { cells: ["If you heat water to 100°C", "it boils", "If you heat water to 100°C, it boils."], audio: ["If you heat water to 100°C, it boils."] },
            { cells: ["If I don't sleep enough", "I feel tired", "If I don't sleep enough, I feel tired."], audio: ["If I don't sleep enough, I feel tired."] },
            { cells: ["If you press this button", "the door opens", "If you press this button, the door opens."], audio: ["If you press this button, the door opens."] },
            { cells: ["If you mix blue and yellow", "you get green", "If you mix blue and yellow, you get green."], audio: ["If you mix blue and yellow, you get green."] },
            { cells: ["When I drink coffee at night", "I can't sleep", "When I drink coffee at night, I can't sleep."], audio: ["When I drink coffee at night, I can't sleep."] },
          ],
        ),
        note(
          "В zero conditional союз when можно заменить на if без изменения смысла: When you heat ice, it melts. = If you heat ice, it melts. Главное — не ставить will: речь идёт не о будущем, а о том, что происходит всегда. Не забывай про -s в третьем лице: If he studies every day, he knows the words. Если условие стоит вторым, запятая не нужна: Plants die if you don't water them.",
        ),
        list([
          "If you heat ice, it melts. — Если нагреть лёд, он тает.",
          "If I don't sleep enough, I feel tired. — Если я мало сплю, я чувствую усталость.",
          "Plants die if you don't water them. — Растения погибают, если их не поливать.",
          "If you press this button, the door opens. — Если нажать эту кнопку, дверь открывается.",
          "When I drink coffee at night, I can't sleep. — Когда я пью кофе вечером, я не могу уснуть.",
        ]),
        quiz(
          [
            q("If you heat water to 100°C, it ___.", ["will boil", "boils", "boiled", "is boiling"], 1, "Zero conditional об общей истине: Present Simple в обеих частях — it boils."),
            q("If I ___ enough sleep, I feel tired the next day.", ["won't get", "didn't get", "don't get", "am not get"], 2, "Речь о привычке и закономерности: If I don't get enough sleep, I feel tired."),
            q("Какое предложение выражает общую закономерность (zero conditional)?", ["When I drank coffee at night, I couldn't sleep.", "When I will drink coffee at night, I can't sleep.", "When I am drinking coffee at night, I can't sleep.", "When I drink coffee at night, I can't sleep."], 3, "Только вариант с Present Simple в обеих частях описывает то, что верно всегда."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дополни zero conditional",
          "write",
          "~3 мин",
          "Раскрой скобки в правильной форме:\n1. If you ___ (heat) ice, it ___ (melt).\n2. If I ___ (not / sleep) enough, I ___ (feel) tired.\n3. If she ___ (study) every day, she ___ (know) the words.\n4. Plants ___ (die) if you ___ (not / water) them.",
          { answer: "1. If you heat ice, it melts.\n2. If I don't sleep enough, I feel tired.\n3. If she studies every day, she knows the words.\n4. Plants die if you don't water them." },
        ),
        task(
          "speak-1",
          "Четыре закономерности вслух",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о том, что всегда происходит в твоей жизни или в природе. Используй if или when и Present Simple.",
          { audio: ["If I don't sleep enough, I feel tired.", "If you heat water to 100°C, it boils.", "When I drink coffee at night, I can't sleep.", "If I have free time, I go for a walk."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в zero conditional",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. If you will heat water, it boils.\n2. If he study every day, he knows the words.\n3. Plants die if you don't water they.\n4. When I will drink coffee at night, I can't sleep.",
          { answer: "1. If you heat water, it boils.\n2. If he studies every day, he knows the words.\n3. Plants die if you don't water them.\n4. When I drink coffee at night, I can't sleep." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-02",
      title: "First conditional: реальные ситуации в будущем",
      summary: "Используем If + Present Simple, will + инфинитив, чтобы говорить о реальных и возможных ситуациях в будущем.",
      blocks: [
        p(
          "First conditional нужен, когда речь идёт о реальной, вполне возможной ситуации в будущем. В придаточной части с if ставим Present Simple, а в главной — will + инфинитив без to: If it rains tomorrow, we will stay at home. Если поменять части местами, смысл не изменится, но запятая не понадобится: We will stay at home if it rains tomorrow.",
        ),
        table(
          ["If-clause (Present Simple)", "Main clause (will + глагол)", "Пример"],
          [
            { cells: ["If it rains tomorrow", "we will stay at home", "If it rains tomorrow, we will stay at home."], audio: ["If it rains tomorrow, we will stay at home."] },
            { cells: ["If you study hard", "you will pass the exam", "If you study hard, you will pass the exam."], audio: ["If you study hard, you will pass the exam."] },
            { cells: ["If she doesn't hurry", "she will miss the bus", "If she doesn't hurry, she will miss the bus."], audio: ["If she doesn't hurry, she will miss the bus."] },
            { cells: ["We will go to the park", "if the weather is good", "We will go to the park if the weather is good."], audio: ["We will go to the park if the weather is good."] },
            { cells: ["What will you do", "if you lose your phone?", "What will you do if you lose your phone?"], audio: ["What will you do if you lose your phone?"] },
            { cells: ["If you need help", "call me (imperative)", "If you need help, call me."], audio: ["If you need help, call me."] },
          ],
        ),
        note(
          "Запомни: в части с if будущее не выражается через will. Если оно будет дождь… по-английски If it rains… (не If it will rain). В главной части вместо will можно использовать may, might или could, если уверенности меньше: If it rains, we might stay at home. Вместо will можно также поставить повелительное наклонение: If you see Anna, tell her to call me.",
        ),
        list([
          "If it rains tomorrow, we will stay at home. — Если завтра пойдёт дождь, мы останемся дома.",
          "If you study hard, you will pass the exam. — Если будешь усердно заниматься, ты сдашь экзамен.",
          "If she doesn't hurry, she will miss the bus. — Если она не поторопится, то опоздает на автобус.",
          "We will go to the park if the weather is good. — Мы пойдём в парк, если будет хорошая погода.",
          "If you see Anna, tell her to call me. — Если увидишь Анну, скажи ей позвонить мне.",
        ]),
        quiz(
          [
            q("If it ___ tomorrow, we will stay at home.", ["will rain", "rains", "rained", "is rain"], 1, "В части с if — Present Simple: If it rains tomorrow…"),
            q("If you study hard, you ___ the exam.", ["pass", "passed", "would pass", "will pass"], 3, "Реальное будущее: в главной части will + инфинитив — you will pass."),
            q("We will go to the park if the weather ___ good.", ["will be", "is", "was", "would be"], 1, "После if — Present Simple: if the weather is good."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Допиши главную часть",
          "write",
          "~3 мин",
          "Закончи предложения, используя will или won't:\n1. If it is sunny tomorrow, …\n2. If I finish my homework early, …\n3. If she doesn't study, …\n4. If you eat too much cake, …",
          { answer: "Образец: 1. If it is sunny tomorrow, we will go to the beach.\n2. If I finish my homework early, I will watch a film.\n3. If she doesn't study, she won't pass the test.\n4. If you eat too much cake, you will feel sick." },
        ),
        task(
          "speak-1",
          "Твои планы с if",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 реальных условия о своих планах на выходные или на будущую неделю: If the weather is good, … / If I have time, …",
          { audio: ["If the weather is good, we will go for a walk.", "If I have time, I will call you.", "If I don't finish my project, I will work at the weekend.", "If you come to my house, we will watch a film."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в first conditional",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. If it will rain, we will stay at home.\n2. If she doesn't hurry, she misses the bus.\n3. If you will see Anna, tell her to call me.\n4. If you study hard, you pass the exam.",
          { answer: "1. If it rains, we will stay at home.\n2. If she doesn't hurry, she will miss the bus.\n3. If you see Anna, tell her to call me.\n4. If you study hard, you will pass the exam." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-03",
      title: "Second conditional: нереальные и маловероятные ситуации",
      summary: "Используем If + Past Simple, would + инфинитив, чтобы представить воображаемые или маловероятные ситуации.",
      blocks: [
        p(
          "Second conditional описывает воображаемые, нереальные или маловероятные ситуации в настоящем и будущем. В части с if ставим Past Simple, а в главной части — would + инфинитив без to: If I had a million dollars, I would travel around the world. Формально это прошедшее время, но смысл — «если бы сейчас», а не «если бы тогда».",
        ),
        table(
          ["Ситуация", "If + Past Simple", "would + глагол"],
          [
            { cells: ["Миллион долларов", "If I had a million dollars", "I would travel around the world."], audio: ["If I had a million dollars, I would travel around the world."] },
            { cells: ["Совет от лица говорящего", "If I were you", "I would apologise to her."], audio: ["If I were you, I would apologise to her."] },
            { cells: ["Жизнь у моря", "If I lived by the sea", "I would swim every day."], audio: ["If I lived by the sea, I would swim every day."] },
            { cells: ["Телефонный номер", "If I knew his number", "I would call him."], audio: ["If I knew his number, I would call him."] },
            { cells: ["Вопрос", "What would you do", "if you saw a ghost?"], audio: ["What would you do if you saw a ghost?"] },
            { cells: ["Богатство", "If I were rich", "I would buy a house by the sea."], audio: ["If I were rich, I would buy a house by the sea."] },
          ],
        ),
        note(
          "После would глагол стоит без to: I would travel (не I would to travel). В части с if не ставим would: If I had… (не If I would have…). С глаголом be в устойчивой конструкции используем were: If I were you…, If I were rich… (в разговорной речи встречается was, но на экзамене правильнее were).",
        ),
        list([
          "If I had a million dollars, I would travel around the world. — Если бы у меня был миллион долларов, я бы отправился в кругосветное путешествие.",
          "If I were you, I would talk to your teacher. — На твоём месте я бы поговорил с учителем.",
          "If I lived by the sea, I would swim every day. — Если бы я жил у моря, я бы плавал каждый день.",
          "If I knew his number, I would call him. — Если бы я знал его номер, я бы позвонил ему.",
          "What would you do if you saw a ghost? — Что бы ты сделал, если бы увидел привидение?",
        ]),
        quiz(
          [
            q("If I ___ a million dollars, I would travel around the world.", ["have", "had", "will have", "would have"], 1, "Second conditional: в части с if — Past Simple, had."),
            q("What would you do if you ___ a ghost?", ["see", "will see", "saw", "would see"], 2, "После if — Past Simple: if you saw a ghost."),
            q("If I ___ you, I would say sorry.", ["was", "am", "will be", "were"], 3, "В устойчивой конструкции для совета: If I were you, I would…."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что бы ты сделал, если…",
          "write",
          "~3 мин",
          "Закончи предложения в second conditional:\n1. If I lived in London, …\n2. If I could fly, …\n3. If I met my favourite actor, …\n4. If I didn't have a phone, …",
          { answer: "Образец: 1. If I lived in London, I would visit the British Museum every month.\n2. If I could fly, I would travel to the mountains.\n3. If I met my favourite actor, I would ask for an autograph.\n4. If I didn't have a phone, I would read more books." },
        ),
        task(
          "speak-1",
          "Воображаемые ситуации",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о том, что бы ты сделал в нереальной ситуации: If I were rich, … / If I lived…, …",
          { audio: ["If I were rich, I would buy a house by the sea.", "If I lived in Italy, I would eat pizza every day.", "If I could fly, I would visit Japan.", "If I were you, I would talk to my parents."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в second conditional",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. If I would have a car, I would drive to school.\n2. If I were you, I will apologise.\n3. She would to travel around the world.\n4. If he live by the sea, he would swim every day.",
          { answer: "1. If I had a car, I would drive to school.\n2. If I were you, I would apologise.\n3. She would travel around the world.\n4. If he lived by the sea, he would swim every day." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-04",
      title: "Различаю first и second conditional по смыслу",
      summary: "Учимся выбирать между реальным будущим (first conditional) и воображаемой ситуацией (second conditional).",
      blocks: [
        p(
          "First и second conditional различаются не временем, а отношением говорящего к ситуации. First conditional — это реальный, возможный сценарий в будущем: If I have time, I will call you. Second conditional — воображаемая или маловероятная ситуация в настоящем или будущем: If I had time, I would call you. (но у меня, скорее всего, нет времени).",
        ),
        table(
          ["First conditional (реально)", "Second conditional (нереально / маловероятно)", "Разница"],
          [
            { cells: ["If I have time, I will call you.", "If I had time, I would call you.", "есть время / вряд ли есть время"], audio: ["If I have time, I will call you.", "If I had time, I would call you."] },
            { cells: ["If I win the lottery, I will buy a car.", "If I won the lottery, I would buy a car.", "реальный шанс / мечта"], audio: ["If I win the lottery, I will buy a car.", "If I won the lottery, I would buy a car."] },
            { cells: ["If it rains, we will stay at home.", "If it rained every day, we would stay at home.", "возможный дождь / воображаемая ситуация"], audio: ["If it rains, we will stay at home."] },
            { cells: ["If you study hard, you will pass the exam.", "If you studied harder, you would pass the exam.", "реальный совет / упрёк о настоящем"], audio: ["If you study hard, you will pass the exam.", "If you studied harder, you would pass the exam."] },
          ],
        ),
        note(
          "Как выбрать? Задай себе вопрос: «Это реально или это мечта?» Реально и возможно → if + Present Simple, will. Нереально или маловероятно → if + Past Simple, would. Слова-подсказки: probably, maybe, I think, I hope обычно ведут к first conditional; I wish, in my dreams, but I'm not…, if I were… — к second conditional.",
        ),
        list([
          "If I have time, I will call you. — Если у меня будет время, я позвоню тебе. (скорее всего, время будет)",
          "If I had time, I would call you. — Если бы у меня было время, я бы позвонил тебе. (времени нет)",
          "If I win the lottery, I will buy a car. — Если я выиграю в лотерею, я куплю машину. (реальный шанс)",
          "If I won the lottery, I would buy a car. — Если бы я выиграл в лотерею, я бы купил машину. (мечта)",
        ]),
        quiz(
          [
            q("I have no money, but if I ___ money, I would buy a new bike.", ["have", "will have", "had", "would have"], 2, "Ситуация нереальная («денег нет»), поэтому в части с if — Past Simple: if I had money."),
            q("I think I'll have time tonight. If I ___ time, I will call you.", ["had", "have", "will have", "would have"], 1, "Реальное будущее: If I have time, I will call you."),
            q("Какое предложение описывает маловероятную ситуацию?", ["If I have time, I will help you.", "If I have time, I help you.", "When I have time, I will help you.", "If I had time, I would help you."], 3, "Past Simple + would — признак second conditional, то есть нереальной или маловероятной ситуации."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Реально или нереально?",
          "write",
          "~3 мин",
          "Выбери подходящую форму и запиши предложение:\n1. I have a lot of homework. If I (have / had) time, I (will / would) go to the cinema.\n2. I think I'll be free on Sunday. If I (have / had) time, I (will / would) help you.\n3. She doesn't have a car. If she (has / had) a car, she (will / would) drive to work.\n4. It's cloudy. If it (rains / rained), we (will / would) stay at home.",
          { answer: "1. I have a lot of homework. If I had time, I would go to the cinema.\n2. I think I'll be free on Sunday. If I have time, I will help you.\n3. She doesn't have a car. If she had a car, she would drive to work.\n4. It's cloudy. If it rains, we will stay at home." },
        ),
        task(
          "listen-1",
          "Реальная ситуация или мечта?",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай пары предложений. Скажи, в каком из них ситуация реальная, а в каком — воображаемая.",
          { audio: ["If I have time, I will call you. If I had time, I would call you.", "If I won the lottery, I would buy a car. If I win the lottery, I will buy a car."], answer: "1. Первое — реальное (have / will), второе — воображаемое (had / would).\n2. Первое — воображаемое (won / would), второе — реальное (win / will)." },
        ),
        task(
          "speak-1",
          "Одна ситуация — два предложения",
          "speak",
          "~2 мин",
          "Придумай и произнеси вслух две пары: о реальной ситуации (if + Present, will) и о такой же воображаемой (if + Past, would). Например, про выходные и про миллион.",
          { audio: ["If it is sunny on Saturday, we will go to the park.", "If it were always sunny, we would go to the park every day.", "If I have enough money, I will buy a new phone.", "If I had enough money, I would buy a new phone."] },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-05",
      title: "Unless вместо if not",
      summary: "Заменяем if not на unless и запоминаем, что после unless не ставится will.",
      blocks: [
        p(
          "Союз unless означает «если не» и заменяет конструкцию if… not. Сравни: You won't pass the exam if you don't study. = You won't pass the exam unless you study. После unless глагол стоит в утвердительной форме, потому что отрицание уже «спрятано» в самом союзе. В first conditional после unless, как и после if, используем Present Simple, а не will.",
        ),
        table(
          ["Предложение с unless", "То же самое с if not", "Перевод"],
          [
            { cells: ["You won't pass the exam unless you study.", "You won't pass the exam if you don't study.", "Ты не сдашь экзамен, если не будешь заниматься."], audio: ["You won't pass the exam unless you study."] },
            { cells: ["I won't go unless you come with me.", "I won't go if you don't come with me.", "Я не пойду, если ты не пойдёшь со мной."], audio: ["I won't go unless you come with me."] },
            { cells: ["Unless it rains, we will have a picnic.", "If it doesn't rain, we will have a picnic.", "Если не будет дождя, мы устроим пикник."], audio: ["Unless it rains, we will have a picnic."] },
            { cells: ["She won't call unless you ask her.", "She won't call if you don't ask her.", "Она не позвонит, если ты её не попросишь."], audio: ["She won't call unless you ask her."] },
          ],
        ),
        note(
          "Три правила: 1) после unless не ставим will: Unless it rains… (не Unless it will rain). 2) В части с unless глагол утвердительный: Unless you hurry… (не Unless you don't hurry). 3) unless = if not, поэтому не используй unless в утвердительном значении «если»: We will go for a walk unless it rains. — «пойдём, если не будет дождя».",
        ),
        list([
          "You won't pass the exam unless you study. — Ты не сдашь экзамен, если не будешь заниматься.",
          "I won't go unless you come with me. — Я не пойду, если ты не пойдёшь со мной.",
          "Unless it rains, we will have a picnic. — Если не будет дождя, мы устроим пикник.",
          "She won't call unless you ask her. — Она не позвонит, если ты её не попросишь.",
        ]),
        quiz(
          [
            q("You won't pass the exam ___ you study harder.", ["if", "unless", "when", "until"], 1, "Смысл «если не» передаёт unless: You won't pass the exam unless you study harder."),
            q("Unless it ___ tomorrow, we will have a picnic.", ["will rain", "rained", "rains", "would rain"], 2, "После unless, как и после if, — Present Simple: Unless it rains…"),
            q("I won't go to the party ___ you come with me.", ["unless", "if not", "if", "when"], 0, "«Если ты не пойдёшь со мной» = unless you come with me."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Замени if not на unless",
          "write",
          "~3 мин",
          "Перепиши предложения, используя unless:\n1. If you don't hurry, you will miss the bus.\n2. I won't go out if it doesn't stop raining.\n3. You can't enter if you don't have a ticket.\n4. We will go for a walk if it doesn't rain.",
          { answer: "1. Unless you hurry, you will miss the bus.\n2. I won't go out unless it stops raining.\n3. You can't enter unless you have a ticket.\n4. We will go for a walk unless it rains." },
        ),
        task(
          "speak-1",
          "Правила с unless",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения с unless о школе, погоде и друзьях: что не произойдёт, если не будет выполнено условие.",
          { audio: ["You won't pass the exam unless you study.", "We will go for a walk unless it rains.", "I won't go to the party unless you come with me.", "You can't enter unless you have a ticket."] },
        ),
        task(
          "check-1",
          "Исправь ошибки с unless",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. Unless it will rain, we will have a picnic.\n2. Unless you don't hurry, you will miss the bus.\n3. I won't go unless you will come with me.\n4. She won't call unless you don't ask her.",
          { answer: "1. Unless it rains, we will have a picnic.\n2. Unless you hurry, you will miss the bus.\n3. I won't go unless you come with me.\n4. She won't call unless you ask her." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-06",
      title: "Даю советы с If I were you, I would…",
      summary: "Учимся давать мягкие советы с конструкцией If I were you, I would… / wouldn't…",
      blocks: [
        p(
          "Конструкция If I were you, I would… — это second conditional, которую мы используем, чтобы дать совет: «На твоём месте я бы…». После If I were you ставим would + инфинитив без to: If I were you, I would talk to your teacher. Отрицательный совет — с wouldn't: If I were you, I wouldn't worry about it. В разговорной речи бывает сокращение I'd: If I were you, I'd apologise.",
        ),
        table(
          ["Ситуация", "Совет", "Перевод"],
          [
            { cells: ["Проблемы с учёбой", "If I were you, I would talk to your teacher.", "На твоём месте я бы поговорил с учителем."], audio: ["If I were you, I would talk to your teacher."] },
            { cells: ["Ты слишком переживаешь", "If I were you, I wouldn't worry about it.", "На твоём месте я бы об этом не переживал."], audio: ["If I were you, I wouldn't worry about it."] },
            { cells: ["Ты поссорился с другом", "If I were you, I'd apologise to her.", "На твоём месте я бы извинился перед ней."], audio: ["If I were you, I'd apologise to her."] },
            { cells: ["Ты плохо себя чувствуешь", "If I were you, I'd see a doctor.", "На твоём месте я бы обратился к врачу."], audio: ["If I were you, I'd see a doctor."] },
            { cells: ["Ты не знаешь, что делать", "If I were you, I would ask your parents for help.", "На твоём месте я бы попросил помощи у родителей."], audio: ["If I were you, I would ask your parents for help."] },
          ],
        ),
        note(
          "В этой конструкции говорим were, а не was: If I were you… (устойчивая формула). После would — глагол без to: I would talk (не I would to talk). Помни, что If I were you, I would… звучит мягко и вежливо — это не приказ. Другие способы дать совет: You should…, Why don't you…?, You'd better…, How about…?",
        ),
        list([
          "If I were you, I would talk to your teacher. — На твоём месте я бы поговорил с учителем.",
          "If I were you, I wouldn't worry about it. — На твоём месте я бы об этом не волновался.",
          "If I were you, I'd apologise to her. — На твоём месте я бы извинился перед ней.",
          "If I were you, I would get more sleep. — На твоём месте я бы больше спал.",
        ]),
        quiz(
          [
            q("If I ___ you, I would talk to your teacher.", ["am", "was", "were", "will be"], 2, "Устойчивая конструкция для совета: If I were you…."),
            q("If I were you, I ___ worry about it.", ["wouldn't", "don't", "won't", "didn't"], 0, "Отрицательный совет: I wouldn't worry about it."),
            q("Друг потерял телефон. Какой совет звучит вежливо и грамматически правильно?", ["If I were you, I will tell your parents.", "If I were you, I tell your parents.", "If I were you, I would tell your parents.", "If I am you, I would tell your parents."], 2, "If I were you + would + инфинитив: If I were you, I would tell your parents."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай советы с If I were you",
          "write",
          "~3 мин",
          "Дай совет каждому человеку, используя If I were you, I would / I wouldn't:\n1. I have a terrible toothache.\n2. I can't fall asleep before exams.\n3. I argued with my best friend.\n4. I don't understand this grammar rule.",
          { answer: "Образец: 1. If I were you, I would see a dentist.\n2. If I were you, I wouldn't use my phone before bed.\n3. If I were you, I would apologise to your friend.\n4. If I were you, I would ask your teacher for help." },
        ),
        task(
          "speak-1",
          "Советы вслух",
          "speak",
          "~2 мин",
          "Послушай примеры и дай вслух по одному совету другу в трёх ситуациях: он не выспался, он боится контрольной, он потратил все карманные деньги.",
          { audio: ["If I were you, I would go to bed earlier.", "If I were you, I wouldn't worry about the test.", "If I were you, I would talk to your parents."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "В каждом совете есть ошибка. Исправь:\n1. If I was you, I would talk to your teacher.\n2. If I were you, I will apologise to her.\n3. If I were you, I would to get more sleep.\n4. If I were you, I don't worry about it.",
          { answer: "1. If I were you, I would talk to your teacher.\n2. If I were you, I would apologise to her.\n3. If I were you, I would get more sleep.\n4. If I were you, I wouldn't worry about it." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-07",
      title: "Никакого will после if, when, as soon as, until",
      summary: "Запоминаем, что в придаточных времени и условия после if, when, as soon as, until ставится Present Simple, а не will.",
      blocks: [
        p(
          "В придаточных предложениях времени и условия, которые начинаются со слов if, when, as soon as, until, before, after, мы говорим о будущем, но не используем will. Вместо него ставим Present Simple, а will остаётся в главной части: When you come home, we will have dinner. (не When you will come home). I'll call you as soon as I arrive.",
        ),
        table(
          ["Союз", "Значение", "Пример"],
          [
            { cells: ["if", "если", "If it rains, we will stay at home."], audio: ["If it rains, we will stay at home."] },
            { cells: ["when", "когда", "When you come home, we will have dinner."], audio: ["When you come home, we will have dinner."] },
            { cells: ["as soon as", "как только", "I'll call you as soon as I arrive."], audio: ["I'll call you as soon as I arrive."] },
            { cells: ["until", "до тех пор пока не", "We will wait until you come back."], audio: ["We will wait until you come back."] },
            { cells: ["before", "прежде чем", "Before you leave, turn off the lights."], audio: ["Before you leave, turn off the lights."] },
            { cells: ["after", "после того как", "After you finish your homework, you can go out."], audio: ["After you finish your homework, you can go out."] },
          ],
        ),
        note(
          "Сравни два предложения с when: When will you come? — это вопрос о времени (вопросительное слово when + will). When you come, call me. — это придаточное времени, поэтому come без will. Запомни также, что until переводится «до тех пор пока не», поэтому глагол после него стоит в утвердительной форме: We'll wait until he arrives.",
        ),
        list([
          "When you come home, we will have dinner. — Когда придёшь домой, мы поужинаем.",
          "I'll call you as soon as I arrive. — Я позвоню тебе, как только приеду.",
          "We will wait until you come back. — Мы подождём, пока ты не вернёшься.",
          "If it rains, we will stay at home. — Если пойдёт дождь, мы останемся дома.",
          "Before you leave, turn off the lights. — Прежде чем уйти, выключи свет.",
        ]),
        quiz(
          [
            q("When you ___ home, we will have dinner.", ["will come", "come", "came", "would come"], 1, "В придаточном времени после when — Present Simple: When you come home…"),
            q("I'll call you as soon as I ___ at the hotel.", ["will arrive", "arrived", "arrive", "would arrive"], 2, "После as soon as о будущем — Present Simple: as soon as I arrive."),
            q("Выбери правильный вопрос о времени: «Когда ты позвонишь мне?»", ["When you will call me?", "When do you will call me?", "When you call me will?", "When will you call me?"], 3, "Это вопрос, а не придаточное времени: вопросительное слово when + will + подлежащее + глагол."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в придаточных времени",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. I'll call you when I ___ (arrive).\n2. As soon as she ___ (finish) her homework, she will go out.\n3. We will wait until he ___ (come) back.\n4. If it ___ (rain), we will stay at home.\n5. Before you ___ (leave), turn off the lights.",
          { answer: "1. arrive\n2. finishes\n3. comes\n4. rains\n5. leave" },
        ),
        task(
          "check-1",
          "Исправь ошибки в придаточных времени",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь:\n1. When you will come home, we will have dinner.\n2. I'll call you as soon as I will arrive.\n3. We will wait until you will come back.\n4. If it will rain, we will stay at home.",
          { answer: "1. When you come home, we will have dinner.\n2. I'll call you as soon as I arrive.\n3. We will wait until you come back.\n4. If it rains, we will stay at home." },
        ),
        task(
          "speak-1",
          "Обещания с when и as soon as",
          "speak",
          "~2 мин",
          "Послушай примеры и скажи вслух 4 предложения о своих планах с when, as soon as или until: что ты сделаешь, когда что-то произойдёт.",
          { audio: ["When I get home, I will do my homework.", "I'll call you as soon as I arrive.", "I will wait until you finish your lesson.", "Before I go to bed, I will read a book."] },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-08",
      title: "Рассуждаю на тему «Что бы я сделал, если…»",
      summary: "Учимся строить связное рассуждение из 5–6 предложений с second conditional о воображаемых ситуациях.",
      blocks: [
        p(
          "Чтобы связно рассказать, что бы ты сделал в воображаемой ситуации, используй план: назови ситуацию (If I won… / If I had…), скажи, что бы ты сделал (I would…), объясни причину (because…), добавь ещё одну мысль (Also… / I would also…) и закончи выводом (I think it would be…). Объём — 5–6 предложений.",
        ),
        list(
          [
            "1) Назови ситуацию: If I won a trip to any country, I would go to Japan.",
            "2) Развей первую мысль: I would visit Tokyo and try local food.",
            "3) Добавь ещё один поступок: I would also learn some Japanese before the trip.",
            "4) Объясни причину: I would go there because I love Japanese culture and technology.",
            "5) Закончи выводом: I think it would be an unforgettable experience.",
          ],
          true,
        ),
        table(
          ["Цель", "Полезные фразы", "Пример"],
          [
            { cells: ["Начать с воображаемой ситуации", "If I won… / If I had… / If I could…", "If I won a trip to any country, I would go to Japan."], audio: ["If I won a trip to any country, I would go to Japan."] },
            { cells: ["Что бы я сделал", "I would + глагол", "I would try local food and learn some Japanese."], audio: ["I would try local food and learn some Japanese."] },
            { cells: ["Что бы я не сделал", "I wouldn't + глагол", "I wouldn't spend all my time in the hotel."], audio: ["I wouldn't spend all my time in the hotel."] },
            { cells: ["Причина", "because / so", "I would go there because I love Japanese culture."], audio: ["I would go there because I love Japanese culture."] },
            { cells: ["Добавить мысль", "Also… / I would also…", "Also, I would take a lot of photos."], audio: ["Also, I would take a lot of photos."] },
            { cells: ["Вывод", "I think it would be…", "I think it would be an amazing experience."], audio: ["I think it would be an amazing experience."] },
          ],
        ),
        note(
          "Типичные ошибки в рассуждении: If I would win… → If I won…; I would to go… → I would go…; I would can… → I could…; If I was rich… → If I were rich…. Не забывай: в части с if — Past Simple, в главной — would без to.",
        ),
        quiz(
          [
            q("If I ___ a trip to any country, I would go to Japan.", ["win", "won", "will win", "would win"], 1, "Воображаемая ситуация: в части с if — Past Simple, won."),
            q("If I lived by the sea, I ___ every day.", ["will swim", "would swim", "would to swim", "swim"], 1, "Second conditional: в главной части would + инфинитив без to — would swim."),
            q("Какое предложение правильно продолжает мысль «Если бы у меня было больше времени, я бы…»?", ["If I had more free time, I will learn to play the guitar.", "If I have more free time, I would learn to play the guitar.", "If I would have more free time, I learned to play the guitar.", "If I had more free time, I would learn to play the guitar."], 3, "Воображаемая ситуация: if + Past Simple (had), would + инфинитив (would learn)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Что бы ты сделал, если…",
          "speak",
          "~3 мин",
          "Послушай образец и ответь вслух на три вопроса (по 2–3 предложения на каждый): What would you do if you won a million dollars? What would you do if you could travel back in time? What would you do if you met your favourite star?",
          { audio: ["If I won a million dollars, I would buy a house and travel around the world.", "If I could travel back in time, I would visit ancient Rome.", "I would go there because I love history."] },
        ),
        task(
          "write-1",
          "Пять предложений о мечте",
          "write",
          "~4 мин",
          "Напиши 5–6 предложений на тему «Что бы я сделал, если бы у меня было…» (машина, миллион, свободный год — выбери одно). Используй If I had…, I would…, because, also.",
          { answer: "Образец: If I had a free year, I would travel around Europe. I would visit France, Italy and Spain. I would also try local food and learn some Spanish. I wouldn't stay in expensive hotels; I would sleep in hostels. I would go there because I want to see how people live in other countries. I think it would be an unforgettable year." },
        ),
        task(
          "listen-1",
          "Послушай и найди причину",
          "listen",
          "~2 мин",
          "Нажми 🔊 и послушай предложения. Скажи по-русски, что бы говорящий сделал и почему (найди причину с because).",
          { audio: ["If I had a free year, I would travel around Europe because I want to see new places.", "If I were taller, I would play basketball because I love team sports.", "If I had more time, I would learn to play the guitar because music helps me relax."], answer: "1. Он бы путешествовал по Европе — потому что хочет увидеть новые места.\n2. Он бы играл в баскетбол — потому что любит командный спорт.\n3. Он бы учился играть на гитаре — потому что музыка помогает расслабиться." },
        ),
      ],
    },
    {
      itemId: "b1b-conditions-consequences-09",
      title: "Пишу короткий текст «Если бы у меня было…»",
      summary: "Собираем всё вместе: пишем короткий текст о воображаемой ситуации (5–6 предложений) с second conditional.",
      blocks: [
        p(
          "Письменный текст «Если бы у меня было…» строится по уже знакомому плану: вступление с условием, 2–3 следствия с would, объяснение с because, связки для гладкости текста и короткий вывод. Проверь себя: во всех ли предложениях после if стоит Past Simple, а после would — глагол без to; нет ли лишнего will или второго модального глагола.",
        ),
        list(
          [
            "1) Вступление: If I had more free time, I would do many things.",
            "2) Первая мысль: I would learn to play the guitar and read more books.",
            "3) Вторая мысль: I would also spend more time with my friends.",
            "4) Причина: I would do it because hobbies help me relax.",
            "5) Чего бы не сделал: I wouldn't stay at home all day.",
            "6) Вывод: In my opinion, life would be more interesting.",
          ],
          true,
        ),
        table(
          ["Средство", "Как использовать", "Пример"],
          [
            { cells: ["If + Past Simple", "условие в начале", "If I had more free time, …"], audio: ["If I had more free time, I would learn to play the guitar."] },
            { cells: ["would + глагол", "следствие", "…I would learn to play the guitar."], audio: ["I would learn to play the guitar."] },
            { cells: ["wouldn't + глагол", "отрицательное следствие", "I wouldn't stay at home all day."], audio: ["I wouldn't stay at home all day."] },
            { cells: ["because", "причина", "I would do it because hobbies help me relax."], audio: ["I would do it because hobbies help me relax."] },
            { cells: ["also / and", "добавить мысль", "I would also read more books."], audio: ["I would also read more books."] },
            { cells: ["In my opinion… / In the end…", "вывод", "In my opinion, life would be more interesting."], audio: ["In my opinion, life would be more interesting."] },
          ],
        ),
        note(
          "Частые ошибки: If I would have more time… → If I had more time…; I would to learn… → I would learn…; I would can travel… → I could travel… (нельзя ставить два модальных глагола подряд: would + can). Если придаточная часть с if стоит в начале предложения, после неё ставим запятую: If I had a car, I would drive to school. Если в конце — запятая не нужна: I would drive to school if I had a car.",
        ),
        quiz(
          [
            q("If I had more free time, I ___ learn to play the guitar and read more books.", ["will", "would", "would to", "did"], 1, "Second conditional: в главной части would + инфинитив без to — would learn."),
            q("Какое предложение с wouldn't построено правильно?", ["If I were rich, I wouldn't to work every day.", "If I were rich, I won't work every day.", "If I were rich, I wouldn't work every day.", "If I was rich, I wouldn't worked every day."], 2, "wouldn't + глагол без to: If I were rich, I wouldn't work every day."),
            q("Choose the best linking word: «I would travel a lot. ___, I would visit all the beaches in Italy.»", ["Also,", "Because", "If", "Unless"], 0, "Also добавляет ещё одну мысль к предыдущей: «Также я бы посетил все пляжи Италии»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Если бы у меня было…»",
          "write",
          "~6 мин",
          "Напиши 5–6 предложений на тему «Если бы у меня было больше свободного времени» (или придумай своё «если бы»). Используй If I had…, would, wouldn't, because и вывод In my opinion….",
          { answer: "Образец: If I had more free time, I would do many interesting things. I would learn to play the guitar and read more books. I would also spend more time with my friends and go to the gym. I wouldn't stay at home all day because I like being active. In my opinion, my life would be more interesting and less stressful." },
        ),
        task(
          "speak-1",
          "Расскажи текст по памяти",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух, затем перескажи его по памяти. Обрати внимание на произношение would [wʊd] и wouldn't [ˈwʊdnt].",
          { audio: ["If I had more free time, I would learn to play the guitar.", "I would also spend more time with my friends.", "I wouldn't stay at home all day.", "In my opinion, life would be more interesting."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый текст «Если бы я жил в другой стране» из 5–6 предложений с second conditional и связками also и because.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
