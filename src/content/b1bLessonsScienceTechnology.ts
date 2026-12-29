// Урок B1.2 · Тема «Наука и техника будущего» (science-technology).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const SCIENCE_TECHNOLOGY_LESSON: CourseLesson = {
  slug: "science-technology",
  title: "Наука и техника будущего",
  subtitle:
    "Говорим о науке и технологиях: описываем научные процессы в пассиве, объясняем, как работает устройство, рассуждаем о будущем технологий, называем области науки и профессии и пишем текст «Как работает…».",
  sections: [
    {
      itemId: "b1b-science-technology-01",
      title: "Пассив для научных процессов",
      summary: "Используем Present Simple Passive и Past Simple Passive, чтобы описывать научные процессы и эксперименты.",
      blocks: [
        p(
          "В научных текстах и объяснениях часто важнее сам процесс, а не тот, кто его выполняет. Поэтому используется пассивный залог: Water is heated to 100°C and then it becomes steam. The data is collected by special sensors. Present Simple Passive = am / is / are + V3; Past Simple Passive = was / were + V3.",
        ),
        table(
          ["Время", "Формула", "Пример"],
          [
            { cells: ["Present Simple Passive", "am / is / are + V3", "Water is heated to 100°C."], audio: ["Water is heated to 100°C."] },
            { cells: ["Present Simple Passive (мн. ч.)", "are + V3", "These experiments are done in a laboratory."], audio: ["These experiments are done in a laboratory."] },
            { cells: ["Past Simple Passive", "was / were + V3", "Penicillin was discovered in 1928."], audio: ["Penicillin was discovered in 1928."] },
            { cells: ["Отрицание", "isn't / aren't / wasn't / weren't + V3", "This gas isn't used in medicine."], audio: ["This gas isn't used in medicine."] },
            { cells: ["Вопрос", "Is / Are / Was / Were + … + V3?", "Is the water heated before use?"], audio: ["Is the water heated before use?"] },
            { cells: ["Кем? by + исполнитель", "… + V3 + by …", "The signal is sent by a satellite."], audio: ["The signal is sent by a satellite."] },
          ],
        ),
        note(
          "Пассив нужен, когда исполнитель неизвестен, неважен или очевиден: The mixture is heated (мы не говорим, кто именно греет). Если исполнитель важен, добавляем by + исполнитель: The data is collected by sensors. Не забывай третью форму: heat → heated, collect → collected, discover → discovered, write → written, take → taken, make → made.",
        ),
        list([
          "Water is heated to 100°C and then it becomes steam. — Воду нагревают до 100°C, и она превращается в пар.",
          "The data is collected by special sensors. — Данные собираются специальными датчиками.",
          "A new vaccine was developed by a team of scientists. — Новая вакцина была разработана группой учёных.",
          "The experiment was carried out in a laboratory. — Эксперимент был проведён в лаборатории.",
          "The temperature is measured every minute. — Температуру измеряют каждую минуту.",
          "The results are analysed by a computer. — Результаты анализируются компьютером.",
        ]),
        quiz(
          [
            q("Water ___ to 100°C and then it becomes steam.", ["is heated", "heats", "is heating", "was heated"], 0, "Present Simple Passive: is + heated. Важен процесс, а не тот, кто нагревает."),
            q("The results of the experiment ___ by a computer.", ["are analysed", "analyse", "is analysed", "are analysing"], 0, "Результаты (множественное число) + are + analysed: The results are analysed by a computer."),
            q("This medicine ___ in 1998 by a group of scientists.", ["was created", "is created", "created", "was creating"], 0, "Past Simple Passive (in 1998): was + created."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Преобразуй в пассив",
          "write",
          "~3 мин",
          "Перепиши предложения в пассивном залоге:\n1. Scientists collect the data. → The data ___.\n2. They carried out the experiment in 2020. → The experiment ___.\n3. They heat the mixture to 50°C. → The mixture ___.\n4. A computer analyses the results. → The results ___.\n5. Alexander Fleming discovered penicillin. → Penicillin ___.",
          { answer: "1. The data is collected by scientists.\n2. The experiment was carried out in 2020.\n3. The mixture is heated to 50°C.\n4. The results are analysed by a computer.\n5. Penicillin was discovered by Alexander Fleming." },
        ),
        task(
          "check-1",
          "Найди ошибки в пассивных предложениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The data is collect by sensors.\n2. The experiment were done in a laboratory.\n3. The mixture is heat to 80°C.\n4. The results was analysed by a computer.",
          { answer: "1. The data is collected by sensors.\n2. The experiment was done in a laboratory.\n3. The mixture is heated to 80°C.\n4. The results were analysed by a computer." },
        ),
        task(
          "speak-1",
          "Опиши процесс в пассиве",
          "speak",
          "~2 мин",
          "Опиши вслух простой научный процесс (например, как кипит вода, как растёт растение или как очищают воду) в 4–5 предложениях, используя пассив.",
          { audio: ["First, the water is heated to 100°C.", "Then it is turned into steam.", "The experiment is carried out in a laboratory.", "Finally, the results are analysed by a computer."] },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-02",
      title: "Как работает устройство: пошаговое объяснение",
      summary: "Учимся объяснять, как работает устройство или процесс, с помощью Present Simple Passive и слов First, Then, After that, Finally.",
      blocks: [
        p(
          "Чтобы объяснить, как работает устройство, используем Present Simple Passive и слова-шаги: First, … Then, … After that, … Finally, … Пример: First, the signal is sent to the satellite. Then it is processed by a computer and returned to Earth.",
        ),
        list([
          "First, the signal is sent to the satellite. — Сначала сигнал отправляется на спутник.",
          "Then it is processed by a computer. — Затем он обрабатывается компьютером.",
          "The electricity is stored in a battery. — Электричество хранится в аккумуляторе.",
          "The machine is controlled by a smartphone. — Устройство управляется со смартфона.",
          "Finally, the information is returned to Earth. — Наконец, информация возвращается на Землю.",
          "This device is powered by solar energy. — Это устройство работает на солнечной энергии.",
        ]),
        table(
          ["Шаг", "Слово-связка", "Пример"],
          [
            { cells: ["Шаг 1", "First, / To begin with,", "First, the sunlight is turned into electricity."], audio: ["First, the sunlight is turned into electricity."] },
            { cells: ["Шаг 2", "Then, / Next,", "Then, the electricity is stored in a battery."], audio: ["Then, the electricity is stored in a battery."] },
            { cells: ["Шаг 3", "After that, / The next step is…", "After that, the energy is used to power the house."], audio: ["After that, the energy is used to power the house."] },
            { cells: ["Шаг 4", "Finally, / In the end,", "Finally, the extra energy is sent to the city."], audio: ["Finally, the extra energy is sent to the city."] },
            { cells: ["Условие", "When / If / As soon as", "When the battery is full, the energy is sent to the city."], audio: ["When the battery is full, the energy is sent to the city."] },
          ],
        ),
        note(
          "Порядок слов в пассиве: слово-связка + подлежащее + be + V3: Then the signal is sent to the satellite. Не путай два выражения: be used to + инфинитив — «используется, чтобы…» (The solar panel is used to turn sunlight into electricity) и be used to + V-ing — «привык»: I am used to getting up early.",
        ),
        quiz(
          [
            q("___ the sunlight is turned into electricity by solar panels.", ["First,", "At the end,", "Finally,", "However,"], 0, "Первый шаг инструкции начинаем со слова First."),
            q("The electricity ___ in a battery and then used at night.", ["is stored", "stores", "was storing", "is storing"], 0, "Present Simple Passive: is stored («хранится»)."),
            q("A solar panel is used ___ sunlight into electricity.", ["to turn", "turning", "for turn", "turn"], 0, "be used to + инфинитив (цель): is used to turn sunlight into electricity."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расставь шаги по порядку",
          "write",
          "~3 мин",
          "Составь из шагов связный текст инструкции. Вставь First, Then, After that, Finally:\n1. the signal / send / to the satellite.\n2. it / process / by a computer.\n3. the information / return / to Earth.\n4. the data / show / on a mobile app.",
          { answer: "First, the signal is sent to the satellite. Then it is processed by a computer. After that, the information is returned to Earth. Finally, the data is shown on a mobile app." },
        ),
        task(
          "speak-1",
          "Объясни, как работает устройство",
          "speak",
          "~3 мин",
          "Объясни вслух, как работает любое знакомое устройство (смартфон, микроволновка, наушники, электросамокат). Используй First, Then, After that, Finally и пассив.",
          { audio: ["First, the signal is sent to the satellite.", "Then it is processed by a computer.", "After that, the information is returned to Earth.", "Finally, you can see the data on your phone screen."] },
        ),
        task(
          "check-1",
          "Найди ошибки в объяснении",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Then the signal is process by a computer.\n2. The electricity is store in the battery.\n3. This device is used to measuring the temperature.\n4. First, the water is heat to 100°C.",
          { answer: "1. Then the signal is processed by a computer.\n2. The electricity is stored in the battery.\n3. This device is used to measure the temperature.\n4. First, the water is heated to 100°C." },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-03",
      title: "Условные предложения в науке: факты и последствия",
      summary: "Используем zero и first conditional, чтобы описывать научные факты, законы природы и последствия технологий.",
      blocks: [
        p(
          "В науке условные предложения встречаются постоянно. Zero conditional (If + Present Simple, Present Simple) описывает закономерности и научные факты: If you mix hydrogen and oxygen, you get water. If water is heated to 100°C, it boils. First conditional (If + Present Simple, will + инфинитив) говорит о реальных последствиях: If this technology is used everywhere, our lives will change.",
        ),
        note(
          "Главное правило: после if, when, as soon as, until не ставим will — только Present Simple: If this technology is used everywhere, our lives will change (не If this technology will be used). Zero conditional — общий факт: If you heat ice, it melts. First conditional — прогноз о конкретной ситуации: If we use this robot, the work will be faster.",
        ),
        list([
          "If you mix hydrogen and oxygen, you get water. — Если смешать водород и кислород, получится вода.",
          "If water is heated to 100°C, it boils. — Если воду нагреть до 100°C, она закипает.",
          "If this technology is used everywhere, our lives will change. — Если эту технологию будут использовать везде, наша жизнь изменится.",
          "If robots do the heavy work, people will have more free time. — Если роботы будут выполнять тяжёлую работу, у людей будет больше свободного времени.",
          "If the battery is empty, the drone won't fly. — Если аккумулятор разряжен, дрон не полетит.",
        ]),
        table(
          ["Тип", "Формула", "Пример"],
          [
            { cells: ["Zero conditional", "If + Present Simple, Present Simple", "If you mix hydrogen and oxygen, you get water."], audio: ["If you mix hydrogen and oxygen, you get water."] },
            { cells: ["Zero conditional (пассив)", "If + Present Simple Passive, Present Simple", "If the mixture is heated, it changes colour."], audio: ["If the mixture is heated, it changes colour."] },
            { cells: ["First conditional", "If + Present Simple, will + инфинитив", "If robots are used in hospitals, doctors will have more time."], audio: ["If robots are used in hospitals, doctors will have more time."] },
            { cells: ["First conditional (отрицание)", "If + don't / doesn't, won't", "If we don't test the vaccine, it won't be safe."], audio: ["If we don't test the vaccine, it won't be safe."] },
            { cells: ["После if — без will", "If / When + Present Simple", "When the sensor detects smoke, the alarm rings."], audio: ["When the sensor detects smoke, the alarm rings."] },
          ],
        ),
        quiz(
          [
            q("If you mix hydrogen and oxygen, you ___ water. It is a general scientific fact.", ["get", "will get", "got", "would get"], 0, "Zero conditional для научного факта и закономерности: If + Present Simple, Present Simple → get."),
            q("If this technology ___ everywhere, our lives will change.", ["is used", "will be used", "uses", "will use"], 0, "После if не ставим will; нужен Present Simple Passive: is used."),
            q("If the battery is empty, the drone ___ fly.", ["won't", "doesn't", "isn't", "didn't"], 0, "First conditional: If + Present Simple, will / won't + инфинитив → won't fly."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки в условных предложениях",
          "write",
          "~3 мин",
          "Поставь глаголы в правильную форму:\n1. If you heat ice, it ___ (melt).\n2. If this technology is used everywhere, our lives ___ (change).\n3. If you ___ (mix) red and yellow, you get orange.\n4. If the signal ___ (lose), the drone won't return.\n5. If robots do the housework, people ___ (have) more free time.",
          { answer: "1. melts\n2. will change\n3. mix\n4. is lost\n5. will have" },
        ),
        task(
          "check-1",
          "Найди ошибки в условных предложениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. If water will be heated to 100°C, it boils.\n2. If you heat ice, it will melts.\n3. If the robot will break, we will repair it.\n4. If we will not test the vaccine, it won't be safe.",
          { answer: "1. If water is heated to 100°C, it boils.\n2. If you heat ice, it melts.\n3. If the robot breaks, we will repair it.\n4. If we don't test the vaccine, it won't be safe." },
        ),
        task(
          "speak-1",
          "Научные факты и последствия",
          "speak",
          "~2 мин",
          "Приведи вслух два научных факта с zero conditional и два прогноза с first conditional о технологиях будущего.",
          { audio: ["If you heat water to 100°C, it boils.", "If you mix blue and yellow, you get green.", "If drones deliver parcels, the roads will be less busy.", "If artificial intelligence helps doctors, they will have more time for patients."] },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-04",
      title: "Области науки и научные профессии",
      summary: "Называем науки (physics, chemistry, biology, astronomy, genetics) и профессии учёных (physicist, chemist, biologist, astronomer, geneticist).",
      blocks: [
        p(
          "Называя область науки, используем названия предметов: physics, chemistry, biology, astronomy, genetics. Профессии: a physicist, a chemist, a biologist, an astronomer, a geneticist, a researcher. Обрати внимание на суффиксы: -ist / -er — специалист: biology → biologist, astronomy → astronomer.",
        ),
        table(
          ["Область науки", "Что изучает", "Специалист"],
          [
            { cells: ["physics", "энергия, сила, движение, свет", "a physicist"], audio: ["physics", "physicist"] },
            { cells: ["chemistry", "вещества и их превращения", "a chemist"], audio: ["chemistry", "chemist"] },
            { cells: ["biology", "живые организмы", "a biologist"], audio: ["biology", "biologist"] },
            { cells: ["astronomy", "звёзды, планеты и космос", "an astronomer"], audio: ["astronomy", "astronomer"] },
            { cells: ["genetics", "гены и наследственность", "a geneticist"], audio: ["genetics", "geneticist"] },
            { cells: ["medicine", "здоровье и болезни", "a doctor / a researcher"], audio: ["medicine", "researcher"] },
          ],
        ),
        note(
          "Названия наук на -ics (physics, mathematics, genetics, robotics) — неисчисляемые и согласуются с глаголом в единственном числе: Physics is my favourite subject. Genetics has changed medicine. Профессии: physics → physicist, chemistry → chemist, biology → biologist, astronomy → astronomer, genetics → geneticist. Не путай astronomy (астрономия) и astrology (астрология).",
        ),
        list([
          "My favourite subject at school is physics. — Мой любимый предмет в школе — физика.",
          "She works as a researcher in a laboratory. — Она работает исследователем в лаборатории.",
          "He is a famous astronomer. — Он известный астроном.",
          "Chemists study how different substances react. — Химики изучают, как реагируют разные вещества.",
          "We have a biology test tomorrow. — У нас завтра контрольная по биологии.",
          "Genetics is a modern and fast-growing science. — Генетика — современная и быстроразвивающаяся наука.",
        ]),
        quiz(
          [
            q("___ is my favourite subject at school — I love learning about forces, light and energy.", ["Physics", "A physicist", "Astronomy", "Chemistry"], 0, "Physics — физика (название предмета). A physicist — учёный-физик."),
            q("Marie Curie was a famous ___ — she won two Nobel Prizes for her work in physics and chemistry.", ["physicist", "physics", "astronomer", "geneticist"], 0, "Мари Кюри — учёный-физик и химик, поэтому physicist."),
            q("A scientist who studies stars, planets and the universe is an ___.", ["astronomer", "astronaut", "astrologist", "architect"], 0, "Astronomer — астроном; astronaut — космонавт; astrologist — астролог."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй профессию",
          "write",
          "~2 мин",
          "Назови профессию по-английски:\n1. physics → ___\n2. chemistry → ___\n3. biology → ___\n4. astronomy → ___\n5. genetics → ___\n6. science → ___",
          { answer: "1. physicist\n2. chemist\n3. biologist\n4. astronomer\n5. geneticist\n6. scientist" },
        ),
        task(
          "speak-1",
          "Мой любимый предмет и профессия",
          "speak",
          "~2 мин",
          "Расскажи вслух, какие школьные предметы тебе нравятся (physics, chemistry, biology, astronomy, genetics) и человеком какой научной профессии ты бы хотел(а) стать и почему.",
          { audio: ["My favourite subject is biology.", "I would like to become a biologist.", "I want to study genetics at university.", "Physics is difficult, but it is very interesting."] },
        ),
        task(
          "listen-1",
          "Кто это? Послушай и назови профессию",
          "listen",
          "~2 мин",
          "Послушай, чем занимается человек, и назови его профессию.",
          { audio: ["I study stars and planets with a big telescope.", "I work in a laboratory and study how different substances react.", "I study how genes are passed from parents to children.", "I research how living things grow and develop."], answer: "1. an astronomer\n2. a chemist\n3. a geneticist\n4. a biologist" },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-05",
      title: "Исследования и эксперименты",
      summary: "Учимся говорить о научных исследованиях: carry out an experiment, collect data, test a hypothesis, evidence, theory, analyse the results.",
      blocks: [
        p(
          "Говоря об исследованиях, используем устойчивые сочетания: to carry out an experiment, to collect data, to test a hypothesis, to make a discovery, to analyse the results. Ещё полезные глаголы: to observe, to measure, to compare, to test. Существительные: a researcher, a laboratory, evidence, a theory, an observation.",
        ),
        list([
          "First, the researchers make a hypothesis. — Сначала исследователи выдвигают гипотезу.",
          "Then they carry out an experiment to test it. — Затем они проводят эксперимент, чтобы её проверить.",
          "They collect data and analyse the results. — Они собирают данные и анализируют результаты.",
          "If the results support the hypothesis, the scientists may make a discovery. — Если результаты подтверждают гипотезу, учёные могут совершить открытие.",
          "There is no evidence that this method works. — Нет доказательств, что этот метод работает.",
        ]),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["to carry out an experiment", "проводить эксперимент", "The students carried out an experiment with plants."], audio: ["The students carried out an experiment with plants."] },
            { cells: ["to collect data", "собирать данные", "We collected data for three months."], audio: ["We collected data for three months."] },
            { cells: ["to test a hypothesis", "проверять гипотезу", "The scientists tested their hypothesis and it was correct."], audio: ["The scientists tested their hypothesis."] },
            { cells: ["to observe", "наблюдать", "She observed the behaviour of birds in winter."], audio: ["She observed the behaviour of birds in winter."] },
            { cells: ["to analyse the results", "анализировать результаты", "The data is analysed by a computer."], audio: ["The data is analysed by a computer."] },
            { cells: ["to make a discovery", "сделать открытие", "The team made an important discovery."], audio: ["The team made an important discovery."] },
            { cells: ["a theory / evidence", "теория / доказательства", "There is no evidence that this theory is true."], audio: ["There is no evidence that this theory is true."] },
          ],
        ),
        note(
          "Carry out не отделяется от дополнения: The team carried out an experiment (не carried an experiment out). Пассив: The experiment was carried out in a modern laboratory. Evidence — неисчисляемое: some evidence (не an evidence / evidences). Data в современном английском чаще всего тоже неисчисляемое (some data, the data is…), хотя в научных текстах встречается и множественное число: the data are…. Hypothesis во множественном числе — hypotheses /haɪˈpɒθəsiːz/.",
        ),
        quiz(
          [
            q("The scientists decided to carry ___ an experiment with light.", ["out", "on", "off", "up"], 0, "Устойчивое выражение: carry out an experiment — проводить эксперимент."),
            q("Before the experiment, the researchers made a ___ about what would happen.", ["hypothesis", "data", "formula", "laboratory"], 0, "Гипотеза — hypothesis: предположение, которое проверяют экспериментом."),
            q("There is no ___ that this new method works.", ["evidence", "evidences", "an evidence", "evident"], 0, "Evidence — неисчисляемое: no evidence (без артикля a и без -s)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь пропущенные слова",
          "write",
          "~3 мин",
          "Дополни предложения словами hypothesis, data, evidence, carried out, results.\n1. The experiment was ___ in a modern laboratory.\n2. We collected a lot of ___ from the sensors.\n3. The ___ of the experiment supported our theory.\n4. There is no ___ that this diet helps people.\n5. A good scientist always tests a ___.",
          { answer: "1. carried out\n2. data\n3. results\n4. evidence\n5. hypothesis" },
        ),
        task(
          "speak-1",
          "Расскажи об эксперименте",
          "speak",
          "~3 мин",
          "Расскажи вслух о простом эксперименте (можно школьном): какую гипотезу вы проверяли, что делали, какие данные собрали и какие выводы сделали. Используй carry out an experiment, collect data, hypothesis, results.",
          { audio: ["We wanted to test a hypothesis about plants and light.", "We carried out an experiment with two plants.", "We collected data for two weeks.", "The results supported our hypothesis."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании исследования",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. The students carried an experiment out.\n2. There is not enough evidences for this theory.\n3. She observed the animals behaviour all day.\n4. The results of the experiment was analysed by a computer.",
          { answer: "1. The students carried out an experiment.\n2. There is not enough evidence for this theory.\n3. She observed the animals' behaviour all day. (или: She observed the behaviour of the animals all day.)\n4. The results of the experiment were analysed by a computer." },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-06",
      title: "Технологии настоящего и будущего",
      summary: "Называем современные технологии: artificial intelligence, robotics, drones, spacecraft, satellites, sensors, virtual reality, solar panels.",
      blocks: [
        p(
          "Называем современные технологии: artificial intelligence (AI), robotics, drones, spacecraft, satellites, sensors, virtual reality (VR), solar panels. Полезно говорить, для чего они используются: Solar panels are used to produce electricity. Drones are used to deliver parcels.",
        ),
        note(
          "Для чего используется технология: be used to + инфинитив (Drones are used to deliver parcels) или be used for + V-ing (Drones are used for delivering parcels). Не путай: spacecraft, aircraft — множественное число без -s. Сокращения читаем по буквам: AI /ˌeɪ ˈaɪ/, VR /ˌviː ˈɑː/.",
        ),
        list([
          "Artificial intelligence is already used in mobile phones. — ИИ уже используется в мобильных телефонах.",
          "Drones can deliver food and medicine to difficult places. — Дроны могут доставлять еду и лекарства в труднодоступные места.",
          "This car is powered by electricity. — Этот автомобиль работает на электричестве.",
          "The satellite is used for communication and weather forecasts. — Спутник используется для связи и прогнозов погоды.",
          "Robots can replace people in dangerous jobs. — Роботы могут заменить людей на опасной работе.",
          "With VR you can explore new places without leaving home. — С VR можно исследовать новые места, не выходя из дома.",
        ]),
        table(
          ["Технология", "Перевод", "Пример"],
          [
            { cells: ["artificial intelligence (AI)", "искусственный интеллект", "Artificial intelligence helps doctors to read X-rays."], audio: ["artificial intelligence", "Artificial intelligence helps doctors to read X-rays."] },
            { cells: ["robotics", "робототехника", "Robotics is used in factories and medicine."], audio: ["robotics", "Robotics is used in factories and medicine."] },
            { cells: ["a drone", "дрон, беспилотник", "Drones are used to deliver parcels."], audio: ["a drone", "Drones are used to deliver parcels."] },
            { cells: ["a spacecraft", "космический корабль", "The spacecraft landed on Mars in 2021."], audio: ["a spacecraft", "The spacecraft landed on Mars in 2021."] },
            { cells: ["a satellite", "спутник", "The satellite sends information back to Earth."], audio: ["a satellite", "The satellite sends information back to Earth."] },
            { cells: ["a sensor", "датчик", "A sensor in the room checks the temperature."], audio: ["a sensor", "A sensor in the room checks the temperature."] },
            { cells: ["virtual reality (VR)", "виртуальная реальность", "With virtual reality you can visit ancient Rome."], audio: ["virtual reality", "With virtual reality you can visit ancient Rome."] },
            { cells: ["a solar panel", "солнечная панель", "Solar panels turn sunlight into electricity."], audio: ["a solar panel", "Solar panels turn sunlight into electricity."] },
          ],
        ),
        quiz(
          [
            q("___ can be used to deliver parcels to difficult places without a pilot.", ["Drones", "Sensors", "Satellites", "Solar panels"], 0, "Дрон — беспилотный летательный аппарат; его используют для доставки посылок."),
            q("This electric car is ___ by a battery.", ["powered", "power", "powering", "powers"], 0, "be powered by — работать на энергии чего-либо: is powered by a battery."),
            q("___ panels turn sunlight into electricity.", ["Solar", "Virtual", "Artificial", "Space"], 0, "Солнечные панели — solar panels — превращают солнечный свет в электричество."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери технологию",
          "write",
          "~2 мин",
          "Название какой технологии подходит к описанию?\n1. It uses computers to think and learn like a human. ___\n2. It flies in space and can carry astronauts. ___\n3. It measures the temperature in the room. ___\n4. It turns sunlight into electricity. ___\n5. You wear special glasses to see a computer world. ___",
          { answer: "1. artificial intelligence (AI)\n2. spacecraft\n3. sensor\n4. solar panel\n5. virtual reality (VR)" },
        ),
        task(
          "speak-1",
          "Опиши технологию",
          "speak",
          "~2 мин",
          "Выбери одну современную технологию (AI, роботы, дроны, VR, солнечные панели) и объясни вслух, что это и где это используется (3–4 предложения).",
          { audio: ["Artificial intelligence is used in many mobile apps.", "Drones are used to deliver parcels.", "Solar panels are used to produce electricity.", "Virtual reality is used in education and games."] },
        ),
        task(
          "listen-1",
          "Для чего это используется?",
          "listen",
          "~2 мин",
          "Послушай предложения и назови технологию, о которой идёт речь.",
          { audio: ["They are used to take photos from the sky and deliver small parcels.", "It helps doctors to find diseases and analyse medical images.", "It turns sunlight into electricity on the roofs of houses.", "It sends signals to phones and helps us find our way on the map."], answer: "1. drones\n2. artificial intelligence\n3. solar panels\n4. a satellite" },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-07",
      title: "Моё отношение к технологиям будущего",
      summary: "Учимся высказывать мнение и предположения о технологиях: I think…, I'm not sure…, might, will, one advantage / one disadvantage.",
      blocks: [
        p(
          "Выражая отношение к технологиям будущего, используем фразы: I think…, I believe…, I'm sure…, I'm not sure…, In my opinion…, It seems to me that… — и модальные глаголы will, might, could. Например: I think artificial intelligence will help doctors. I'm not sure robots will replace teachers.",
        ),
        list([
          "I think artificial intelligence will help doctors. — Я думаю, ИИ поможет врачам.",
          "I'm not sure robots will replace teachers. — Я не уверен(а), что роботы заменят учителей.",
          "In my opinion, technology makes our lives easier. — По-моему, технологии делают нашу жизнь проще.",
          "One advantage of robots is that they never get tired. — Одно из преимуществ роботов — они никогда не устают.",
          "One disadvantage is that technology can make us lazy. — Один недостаток — технологии могут сделать нас ленивыми.",
          "It seems to me that people will spend more time online. — Мне кажется, люди будут проводить больше времени онлайн.",
        ]),
        table(
          ["Мнение", "Фраза", "Пример"],
          [
            { cells: ["Уверенность", "I'm sure (that)…", "I'm sure AI will help doctors."], audio: ["I'm sure AI will help doctors."] },
            { cells: ["Личное мнение", "I think / I believe…", "I think drones will deliver most parcels."], audio: ["I think drones will deliver most parcels."] },
            { cells: ["Неуверенность", "I'm not sure… / I doubt…", "I'm not sure robots will replace teachers."], audio: ["I'm not sure robots will replace teachers."] },
            { cells: ["Вероятность", "might / could", "Self-driving cars might be safer than people."], audio: ["Self-driving cars might be safer than people."] },
            { cells: ["Плюс", "The good thing is… / One advantage is…", "The good thing is that robots can do dangerous work."], audio: ["The good thing is that robots can do dangerous work."] },
            { cells: ["Минус", "The problem is… / One disadvantage is…", "The problem is that some people will lose their jobs."], audio: ["The problem is that some people will lose their jobs."] },
          ],
        ),
        note(
          "После I think / I believe / I'm sure союз that можно опустить: I think AI will help us. С might и could не ставим to: Robots might replace people (не might to replace). Не путай will (уверенность) и might (возможность): в прогнозах might звучит мягче.",
        ),
        quiz(
          [
            q("I'm not sure robots ___ replace teachers.", ["will", "are", "did", "have"], 0, "Прогноз с will: I'm not sure robots will replace teachers (неуверенность передаёт вводная фраза)."),
            q("Self-driving cars ___ be safer than human drivers in the future.", ["might", "might to", "will to", "are might"], 0, "После might — глагол без to: might be. Might выражает вероятность."),
            q("Which sentence expresses a disadvantage of technology?", ["One disadvantage is that people spend too much time on their phones.", "I think robots will help in hospitals.", "The good thing is that drones can deliver medicine.", "In my opinion, technology is very useful."], 0, "One disadvantage is that… — фраза для недостатка; остальные — плюсы или общее мнение."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выскажи мнение о технологиях",
          "write",
          "~3 мин",
          "Напиши 4 предложения о технологиях будущего. Используй I think…, I'm not sure…, might, One advantage / One disadvantage.",
          { answer: "Образец: I think artificial intelligence will help doctors and teachers. I'm not sure robots will replace people in every job. Self-driving cars might make our roads safer. One disadvantage is that technology can make us lazy if we use it too much." },
        ),
        task(
          "speak-1",
          "Согласен или нет?",
          "speak",
          "~2 мин",
          "Ответь вслух на три вопроса: 1) Will robots replace teachers? 2) Will people travel in flying cars? 3) Will AI make our lives better or worse? Объясни своё мнение.",
          { audio: ["I'm not sure robots will replace teachers.", "I think most teachers will always be important.", "Flying cars might become popular, but they will be expensive.", "In my opinion, AI will make our lives easier."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в прогнозах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Robots might to replace people in some jobs.\n2. I think artificial intelligence will helps us.\n3. I'm not sure that drones can delivery heavy parcels.\n4. The problem is what technology makes us lazy.",
          { answer: "1. Robots might replace people in some jobs.\n2. I think artificial intelligence will help us.\n3. I'm not sure that drones can deliver heavy parcels.\n4. The problem is that technology makes us lazy." },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-08",
      title: "Технология, которая изменит нашу жизнь",
      summary: "Готовим рассказ из 6–7 предложений о технологии будущего: настоящее, прогноз, последствия с if, плюсы, минусы и вывод.",
      blocks: [
        p(
          "Рассказ о технологии, которая изменит нашу жизнь, строим по плану: что это за технология → что она умеет сейчас → что она будет делать в будущем → как это изменит жизнь (последствия с if) → плюсы и минусы → вывод. Объём — 6–7 предложений.",
        ),
        table(
          ["Часть рассказа", "Фразы", "Пример"],
          [
            { cells: ["Тема", "I'd like to talk about… / The technology I want to describe is…", "I'd like to talk about drones."], audio: ["I'd like to talk about drones."] },
            { cells: ["Настоящее", "Today … is / are used to…", "Today drones are used to take photos."], audio: ["Today drones are used to take photos."] },
            { cells: ["Будущее", "In the future, … will… / … might…", "In the future, they will deliver medicine."], audio: ["In the future, they will deliver medicine."] },
            { cells: ["Последствие", "If …, … will…", "If drones are used in cities, roads will be less busy."], audio: ["If drones are used in cities, roads will be less busy."] },
            { cells: ["Плюс / минус", "The good thing is… / However, …", "However, some people think drones are noisy."], audio: ["However, some people think drones are noisy."] },
            { cells: ["Вывод", "In my opinion, … / I believe …", "I believe drones will change the way we get parcels."], audio: ["I believe drones will change the way we get parcels."] },
          ],
        ),
        note(
          "В рассказе о будущем соединяем will, might и first conditional: If drones deliver parcels, vans will not be needed in city centres. Не забывай, что после if — Present Simple (не will): If they are used in cities, roads will be less busy. Вместо I think можно использовать I believe / In my opinion.",
        ),
        list(
          [
            "1. Технология: I'd like to talk about drones / artificial intelligence / self-driving cars.",
            "2. Что она делает сейчас: Today drones are used to deliver small parcels.",
            "3. Что будет дальше: In the future, they will deliver food and medicine to any place.",
            "4. Последствие (first conditional): If they are used in cities, roads will be less busy.",
            "5. Плюс: The good thing is that drones can reach people who live far from hospitals.",
            "6. Минус или проблема: However, drones can be dangerous if they fall.",
            "7. Вывод: In my opinion, this technology will change the way we get things.",
          ],
          true,
        ),
        quiz(
          [
            q("If drones ___ parcels in cities, roads will be less busy.", ["deliver", "will deliver", "delivered", "are delivering"], 0, "В first conditional после if — Present Simple: If drones deliver…"),
            q("Which phrase is the best to start a talk about a technology of the future?", ["I'd like to talk about artificial intelligence.", "Yesterday I went to the cinema.", "I am sorry to hear that.", "Once upon a time there lived a king."], 0, "I'd like to talk about… — естественное начало рассказа о теме."),
            q("In the future, drones ___ deliver medicine to small villages.", ["will", "are", "did", "have"], 0, "Прогноз о будущем: will + инфинитив → will deliver."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши рассказ о технологии",
          "write",
          "~5 мин",
          "Напиши рассказ о технологии, которая, по-твоему, изменит нашу жизнь (6–7 предложений). Используй план из урока: технология → настоящее → будущее → последствие (if) → плюс и минус → вывод.",
          { answer: "Образец: I'd like to talk about drones. Today drones are used to take photos and deliver small parcels. In the future, they will deliver food and medicine to any place. If drones are used in cities, roads will be less busy and there will be less pollution. The good thing is that they can help people who live far from hospitals. However, drones can be dangerous if they fall on people. In my opinion, this technology will change the way we get things." },
        ),
        task(
          "speak-1",
          "Расскажи о технологии",
          "speak",
          "~3 мин",
          "Расскажи свой рассказ о технологии вслух по плану, не подглядывая в текст. Постарайся использовать will, might и first conditional.",
          { audio: ["I'd like to talk about drones.", "Today drones are used to deliver small parcels.", "In the future, they will deliver food and medicine.", "If they are used in cities, roads will be less busy.", "In my opinion, this technology will change the way we get things."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ о технологии по памяти. Через 3 дня выбери другую технологию (роботы, VR, электромобили) и расскажи по тому же плану.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-science-technology-09",
      title: "Пишем текст «Как это работает»",
      summary: "Учимся писать пошаговое объяснение из 5–6 предложений: определение, шаги в пассиве и результат.",
      blocks: [
        p(
          "Текст «Как работает…» — это пошаговое объяснение. В нём 5–6 предложений: что это за устройство → что происходит сначала → что происходит потом → что получается в конце → зачем это нужно (и, возможно, условие с if).",
        ),
        table(
          ["Шаг", "Полезные слова", "Пример"],
          [
            { cells: ["Определение", "…is a device that… / …is used to…", "A sensor is a device that measures temperature."], audio: ["A sensor is a device that measures temperature."] },
            { cells: ["Первый шаг", "First, … is + V3", "First, the signal is received by the antenna."], audio: ["First, the signal is received by the antenna."] },
            { cells: ["Далее", "Then / After that, …", "Then the signal is processed by a computer."], audio: ["Then the signal is processed by a computer."] },
            { cells: ["Финал", "Finally, … / In the end, …", "Finally, the data is sent to your phone."], audio: ["Finally, the data is sent to your phone."] },
            { cells: ["Условие", "If…, … / When…, …", "If the temperature is too high, the alarm rings."], audio: ["If the temperature is too high, the alarm rings."] },
          ],
        ),
        note(
          "Проверь текст: 1) в каждом шаге есть подлежащее и глагол в пассиве (is / are + V3); 2) порядок шагов обозначен словами First, Then, After that, Finally; 3) после if и when нет will; 4) термины употреблены точно (a solar panel, a battery, a sensor).",
        ),
        list(
          [
            "1. Название и определение: A solar panel is a device that turns sunlight into electricity.",
            "2. Первый шаг: First, the sunlight is absorbed by special materials in the panel.",
            "3. Второй шаг: Then, the energy is turned into electricity.",
            "4. Третий шаг: After that, the electricity is stored in a battery or sent to the house.",
            "5. Результат: Finally, the energy is used to power lights and computers.",
            "6. Условие или плюс: If there is no sun, the battery still provides energy for a few hours.",
          ],
          true,
        ),
        quiz(
          [
            q("A solar panel is a device ___ turns sunlight into electricity.", ["that", "who", "what", "where"], 0, "О предмете — that / which: a device that turns sunlight…"),
            q("___ the electricity is stored in a battery. Then it is used to power the house.", ["First,", "Finally,", "However,", "Although"], 0, "First — начало последовательности шагов (then — второй шаг)."),
            q("Which sentence explains how a device works correctly?", ["First, the signal is sent to the satellite, and then it is returned to Earth.", "First, the signal sends to the satellite and then returned Earth.", "First, the signal is send to the satellite. Then it return to Earth.", "First, the signal is sending to satellite and it is return to Earth."], 0, "Пассив Present Simple: is sent, is returned (be + V3)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Как работает…»",
          "write",
          "~6 мин",
          "Напиши текст «Как работает…» (5–6 предложений) о любом устройстве: сенсор, дрон, солнечная панель, наушники, микроволновка. Используй пассив, слова First, Then, After that, Finally и, если возможно, условное предложение с if.",
          { answer: "Образец. How a solar panel works. A solar panel is a device that turns sunlight into electricity. First, sunlight is absorbed by special materials inside the panel. Then, the energy is turned into electricity. After that, the electricity is stored in a battery or sent directly to the house. Finally, it is used to power lights, phones and computers. If there is no sun, the battery can still provide energy for several hours." },
        ),
        task(
          "speak-1",
          "Объясни, как это работает",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух. Затем закрой его и объясни процесс по памяти, используя только план: определение → шаг 1 → шаг 2 → шаг 3 → результат.",
          { audio: ["A solar panel is a device that turns sunlight into electricity.", "First, sunlight is absorbed by the panel.", "Then, the energy is turned into electricity.", "After that, it is stored in a battery.", "Finally, the electricity is used to power the house."] },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Проверьте вместе: пассивные формы (is heated, is stored, are used), порядок слов после слов-связок, отсутствие will после if и точность терминов.",
        ),
      ],
    },
  ],
};
