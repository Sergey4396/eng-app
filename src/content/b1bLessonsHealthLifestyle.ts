// Урок B1.2 · Тема «Стресс, привычки и хорошее самочувствие» (health-lifestyle).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const HEALTH_LIFESTYLE_LESSON: CourseLesson = {
  slug: "health-lifestyle",
  title: "Стресс, привычки и хорошее самочувствие",
  subtitle:
    "Говорим о здоровье, стрессе и полезных привычках: даём советы с should, ought to и had better, используем герундий и инфинитив, описываем симптомы, рассказываем о своих привычках и пишем текст «Как оставаться здоровым».",
  sections: [
    {
      itemId: "b1b-health-lifestyle-01",
      title: "Советы о здоровом образе жизни: should, ought to, had better",
      summary: "Учимся давать советы о здоровье с помощью should, ought to и had better, различая их оттенки.",
      blocks: [
        p(
          "Советуя, как вести здоровый образ жизни, используем should, ought to и had better. Should — самый нейтральный совет: You should sleep at least eight hours. Ought to звучит чуть более формально и книжно: You ought to drink more water. Had better — срочный совет или предупреждение: You'd better not drink so much coffee.",
        ),
        table(
          ["Конструкция", "Оттенок", "Пример"],
          [
            { cells: ["should / shouldn't + инфинитив", "совет, рекомендация", "You should sleep at least eight hours."], audio: ["You should sleep at least eight hours."] },
            { cells: ["ought to / oughtn't to + инфинитив", "более формальный совет, моральный долг", "You ought to drink more water."], audio: ["You ought to drink more water."] },
            { cells: ["had better (you'd better) + инфинитив", "срочный совет, предупреждение", "You'd better get some rest, or you'll get ill."], audio: ["You'd better get some rest, or you'll get ill."] },
            { cells: ["had better not + инфинитив", "предупреждение не делать", "You'd better not drink so much coffee."], audio: ["You'd better not drink so much coffee."] },
            { cells: ["Why don't you…? / How about…?", "мягкий совет", "Why don't you take a short break?"], audio: ["Why don't you take a short break?"] },
          ],
        ),
        note(
          "Had better не меняется по лицам: He'd better lie down (не He'd better lies down). После had better — инфинитив без to: You'd better rest (не You'd better to rest). Отрицание — had better not: You'd better not stay up late. После should тоже нет to (should sleep), а после ought to — есть (ought to sleep).",
        ),
        list([
          "You should sleep at least eight hours. — Тебе следует спать не меньше восьми часов.",
          "You'd better not drink so much coffee. — Лучше бы тебе не пить столько кофе.",
          "You ought to eat more vegetables and fruit. — Тебе следует есть больше овощей и фруктов.",
          "You shouldn't spend so much time in front of a screen. — Не стоит проводить столько времени перед экраном.",
          "Why don't you try meditation? — Почему бы тебе не попробовать медитацию?",
          "You'd better go to bed early tonight — you look tired. — Лучше тебе сегодня лечь пораньше — ты выглядишь усталым.",
        ]),
        quiz(
          [
            q("You look pale. You'd better ___ a doctor.", ["see", "to see", "seeing", "saw"], 0, "После had better — инфинитив без to: you'd better see a doctor."),
            q("You ___ eat more vegetables — they are good for your immune system.", ["ought to", "ought", "should to", "had better to"], 0, "Ought to + инфинитив; should to и ought без to — неверно."),
            q("You'd better ___ so much coffee before bed, or you won't sleep.", ["not drink", "not to drink", "don't drink", "drinking"], 0, "Отрицание had better not + инфинитив: You'd better not drink…"),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Дай советы",
          "write",
          "~3 мин",
          "Дай по одному совету для каждой ситуации, используя слова в скобках:\n1. Your friend feels tired all the time. (should / sleep)\n2. Your sister drinks five cups of coffee a day. (had better not)\n3. Your classmate eats a lot of fast food. (ought to)\n4. Your brother stays up late every night. (had better)\n5. Your friend is stressed before exams. (Why don't you…?)",
          { answer: "1. You should sleep at least eight hours.\n2. You'd better not drink so much coffee.\n3. You ought to eat more vegetables and fruit.\n4. You'd better go to bed earlier. / You'd better not stay up late.\n5. Why don't you take a short break and breathe deeply?" },
        ),
        task(
          "speak-1",
          "Советы о здоровом образе жизни",
          "speak",
          "~2 мин",
          "Произнеси вслух по два совета с should, ought to и had better о том, как оставаться здоровым. Начни со слов If I were you… или I think you…",
          { audio: ["You should sleep at least eight hours a night.", "You ought to drink more water.", "You'd better not drink so much coffee.", "Why don't you go for a walk after school?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. You should to eat more fruit.\n2. You'd better to go to bed early.\n3. She ought drink more water.\n4. You'd better not staying up late.",
          { answer: "1. You should eat more fruit.\n2. You'd better go to bed early.\n3. She ought to drink more water.\n4. You'd better not stay up late." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-02",
      title: "Герундий и инфинитив в теме здоровья",
      summary: "Учимся выбирать между V-ing и to + инфинитив после глаголов и предлогов: enjoy jogging, want to get fit, smoking is bad.",
      blocks: [
        p(
          "В теме здоровья часто встречаются глаголы, после которых нужен герундий (V-ing) или инфинитив (to + V). Например: I enjoy jogging (enjoy + V-ing). I want to get fit (want + to V). She decided to give up sweets (decide + to V). Smoking is bad for your health (герундий как подлежащее).",
        ),
        table(
          ["Глагол или конструкция", "После него", "Пример"],
          [
            { cells: ["enjoy, love, like, hate", "V-ing", "I enjoy jogging in the morning."], audio: ["I enjoy jogging in the morning."] },
            { cells: ["want, decide, hope, plan", "to + инфинитив", "She decided to give up sweets."], audio: ["She decided to give up sweets."] },
            { cells: ["would like", "to + инфинитив", "I would like to get more sleep."], audio: ["I would like to get more sleep."] },
            { cells: ["can't stand", "V-ing", "I can't stand getting up early."], audio: ["I can't stand getting up early."] },
            { cells: ["be good at / be interested in", "V-ing", "She is good at swimming."], audio: ["She is good at swimming."] },
            { cells: ["герундий как подлежащее", "V-ing", "Smoking is bad for your health."], audio: ["Smoking is bad for your health."] },
            { cells: ["start / begin / stop", "V-ing или to", "I stopped eating junk food."], audio: ["I stopped eating junk food."] },
          ],
        ),
        note(
          "Глаголы enjoy, can't stand, give up, finish требуют V-ing: I enjoy jogging (не enjoy to jog). Глаголы want, decide, hope, plan, would like требуют to + инфинитив: I want to get fit. После предлогов всегда V-ing: good at swimming, interested in yoga. Герундий-подлежащее согласуется с глаголом в единственном числе: Smoking is bad for your health.",
        ),
        list([
          "I enjoy jogging in the morning. — Мне нравится бегать по утрам.",
          "I want to get fit. — Я хочу привести себя в форму.",
          "She decided to give up sweets. — Она решила отказаться от сладкого.",
          "Smoking is bad for your health. — Курение вредно для здоровья.",
          "He is trying to drink more water. — Он старается пить больше воды.",
          "I don't mind walking to school. — Я не против ходить в школу пешком.",
        ]),
        quiz(
          [
            q("I enjoy ___ in the morning before school.", ["jogging", "to jog", "jog", "to jogging"], 0, "После enjoy — всегда герундий: enjoy jogging."),
            q("She decided ___ up sweets to lose weight.", ["to give", "giving", "give", "gives"], 0, "Decide + to + инфинитив: decided to give up sweets."),
            q("___ is bad for your health, so it is better never to start.", ["Smoking", "Smoke", "To smoking", "Smoked"], 0, "Герундий как подлежащее: Smoking is bad for your health."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Герундий или инфинитив?",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. I enjoy ___ (walk) to school.\n2. She wants ___ (get) more sleep.\n3. He decided ___ (give up) junk food.\n4. ___ (smoke) is dangerous for your health.\n5. Are you interested in ___ (learn) to cook healthy food?\n6. I can't stand ___ (sit) in front of the screen all day.",
          { answer: "1. walking\n2. to get\n3. to give up\n4. Smoking\n5. learning\n6. sitting" },
        ),
        task(
          "speak-1",
          "Мои привычки с герундием и инфинитивом",
          "speak",
          "~2 мин",
          "Скажи вслух 4 предложения о своих привычках и планах на здоровье, используя enjoy + V-ing, want + to V, decide + to V, … is good / bad for you.",
          { audio: ["I enjoy swimming after school.", "I want to sleep more and use my phone less.", "I decided to eat more vegetables.", "Junk food is bad for your health."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I enjoy to cook healthy food.\n2. She wants getting fit.\n3. He decided giving up sweets.\n4. Eat fast food is bad for you.",
          { answer: "1. I enjoy cooking healthy food.\n2. She wants to get fit.\n3. He decided to give up sweets.\n4. Eating fast food is bad for you." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-03",
      title: "Стресс и способы с ним справиться",
      summary: "Говорим о стрессе и способах борьбы с ним: be stressed out, relax, take a deep breath, calm down, take a break, unwind, burnout.",
      blocks: [
        p(
          "Стресс (stress) — частая тема в разговорах о здоровье. Полезные выражения: to be stressed out (быть на взводе, сильно переживать), to relax (расслабляться), to take a deep breath (сделать глубокий вдох), to calm down (успокоиться), to take a break (сделать перерыв), to worry about (беспокоиться о), to unwind (расслабиться).",
        ),
        list([
          "I'm so stressed out before exams. — Я так перенервничал(а) перед экзаменами.",
          "I relax by listening to music. — Я расслабляюсь под музыку.",
          "Take a deep breath and count to ten. — Сделай глубокий вдох и сосчитай до десяти.",
          "You should take a break every hour. — Тебе следует делать перерыв каждый час.",
          "Try not to worry about things you can't change. — Старайся не беспокоиться о том, чего не можешь изменить.",
          "Meditation helps me calm down after a busy day. — Медитация помогает мне успокоиться после насыщенного дня.",
        ]),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["to be stressed out", "быть сильно напряжённым, на взводе", "I'm so stressed out before exams."], audio: ["I'm so stressed out before exams."] },
            { cells: ["to relax", "расслабляться", "I relax by listening to music."], audio: ["I relax by listening to music."] },
            { cells: ["to take a deep breath", "сделать глубокий вдох", "Take a deep breath and count to ten."], audio: ["Take a deep breath and count to ten."] },
            { cells: ["to calm down", "успокоиться", "Sit down and try to calm down."], audio: ["Sit down and try to calm down."] },
            { cells: ["to take a break", "сделать перерыв", "You've been studying for hours — take a break!"], audio: ["You've been studying for hours — take a break!"] },
            { cells: ["to worry about", "беспокоиться о", "Try not to worry about things you can't change."], audio: ["Try not to worry about things you can't change."] },
            { cells: ["to unwind", "расслабиться, снять напряжение", "After school I unwind by playing basketball."], audio: ["After school I unwind by playing basketball."] },
            { cells: ["burnout", "эмоциональное выгорание", "Working ten hours a day can lead to burnout."], audio: ["burnout", "Working ten hours a day can lead to burnout."] },
          ],
        ),
        note(
          "To be stressed out — разговорное выражение: I'm really stressed out (усилители — really, so). Relax — глагол: I relax by doing something (by + V-ing). «Не волнуйся» — Don't worry! / Try not to worry. «Успокойся» — Calm down! (звучит прямо; мягче — Try to calm down.)",
        ),
        quiz(
          [
            q("I've been studying for four hours without stopping. I really need to take ___.", ["a break", "a breath", "a relax", "a calm"], 0, "Устойчивое выражение: take a break — сделать перерыв."),
            q("I'm so ___ out before my exams — I can't sleep.", ["stressed", "stress", "relaxed", "calm"], 0, "Разговорное выражение: be stressed out — быть на взводе, сильно переживать."),
            q("After school I usually ___ by listening to music.", ["relax", "relaxing", "am relax", "relaxed"], 0, "Relax — глагол: I relax by + V-ing (by listening…). Usually показывает привычку, поэтому Present Simple."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Советы от стресса",
          "write",
          "~3 мин",
          "Допиши окончания советов:\n1. If you're stressed out, take ___ deep breath and count to ten.\n2. Try not to worry ___ things you can't change.\n3. You should ___ a break every hour.\n4. I relax ___ listening to music.\n5. Meditation helps me ___ down after a long day.",
          { answer: "1. a\n2. about\n3. take\n4. by\n5. calm" },
        ),
        task(
          "speak-1",
          "Как ты справляешься со стрессом?",
          "speak",
          "~2 мин",
          "Расскажи вслух, что ты делаешь, когда нервничаешь или устаёшь. Используй I'm stressed out when…, I relax by…, I take a deep breath…, I try not to worry about…",
          { audio: ["I'm stressed out before exams.", "I relax by listening to music or going for a walk.", "I take a deep breath and count to ten.", "I try not to worry about things I can't change."] },
        ),
        task(
          "listen-1",
          "Послушай и выбери способ борьбы со стрессом",
          "listen",
          "~2 мин",
          "Послушай, что человек говорит о своей проблеме, и предложи подходящий способ: take a deep breath / take a break / talk to a friend.",
          { audio: ["I have so much homework that I can't breathe normally.", "I've been studying for five hours without stopping.", "I feel sad and lonely, and nobody knows about my problem."], answer: "1. Take a deep breath and count to ten.\n2. Take a break — go for a short walk.\n3. Talk to a friend or your parents." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-04",
      title: "Полезные и вредные привычки",
      summary: "Называем полезные и вредные привычки и говорим о них в Present Simple с наречиями частоты.",
      blocks: [
        p(
          "Привычки (habits) бывают полезными и вредными. Полезные: to get enough sleep, to drink plenty of water, to stay active, to eat vegetables, to walk every day. Вредные: to stay up late, to skip meals, to smoke, to eat a lot of sugar, to spend hours in front of a screen. Говоря о привычках, используем Present Simple и наречия частоты: usually, often, always, never, twice a week.",
        ),
        table(
          ["Полезная привычка", "Вредная привычка", "Перевод"],
          [
            { cells: ["to get enough sleep", "to stay up late", "достаточно спать — не ложиться спать вовремя"], audio: ["to get enough sleep", "to stay up late"] },
            { cells: ["to drink plenty of water", "to drink a lot of fizzy drinks", "пить много воды — пить много сладких напитков"], audio: ["to drink plenty of water"] },
            { cells: ["to stay active", "to sit all day", "оставаться активным — сидеть весь день"], audio: ["to stay active"] },
            { cells: ["to eat vegetables and fruit", "to skip meals", "есть овощи и фрукты — пропускать приёмы пищи"], audio: ["to eat vegetables and fruit", "to skip meals"] },
            { cells: ["to go to bed early", "to smoke", "ложиться рано — курить"], audio: ["to go to bed early"] },
          ],
        ),
        note(
          "To get enough sleep, to drink plenty of water, to stay active — устойчивые фразы: enough ставится перед существительным (enough sleep), plenty of + существительное (plenty of water). Stay active — stay + прилагательное (без be). To skip meals — «пропускать приёмы пищи»: skip breakfast / lunch / dinner.",
        ),
        list([
          "I try to get enough sleep and drink plenty of water. — Я стараюсь высыпаться и пить много воды.",
          "He stays up late and skips breakfast every day. — Он поздно ложится и каждый день пропускает завтрак.",
          "She stays active by walking and dancing. — Она остаётся активной благодаря прогулкам и танцам.",
          "I have a bad habit: I check my phone before going to bed. — У меня есть вредная привычка: проверять телефон перед сном.",
          "It's easy to skip meals when you are busy. — Легко пропустить приём пищи, когда ты занят.",
          "Good habits are hard to build, but they are worth it. — Полезные привычки трудно выработать, но они того стоят.",
        ]),
        quiz(
          [
            q("You should drink ___ water every day.", ["plenty of", "many", "enough of", "a lot"], 0, "Plenty of + неисчисляемое существительное: plenty of water."),
            q("If you stay ___ late every night, you won't get enough sleep.", ["up", "on", "in", "off"], 0, "Устойчивое выражение: stay up late — не ложиться спать вовремя."),
            q("He never eats breakfast. He ___ meals every morning.", ["skips", "stays", "drinks", "gets"], 0, "Skip meals — пропускать приёмы пищи: skips meals."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Полезно или вредно?",
          "write",
          "~2 мин",
          "Раздели привычки на здоровые (healthy) и вредные (unhealthy):\nto get enough sleep · to skip meals · to stay active · to stay up late · to drink plenty of water · to smoke · to eat vegetables every day · to sit all day",
          { answer: "Healthy: to get enough sleep, to stay active, to drink plenty of water, to eat vegetables every day.\nUnhealthy: to skip meals, to stay up late, to smoke, to sit all day." },
        ),
        task(
          "speak-1",
          "Мои привычки",
          "speak",
          "~2 мин",
          "Назови вслух по две полезные и вредные привычки — свои или своих знакомых. Используй usually, often, every day, twice a week.",
          { audio: ["I usually get enough sleep.", "I try to drink plenty of water every day.", "My cousin stays up late and skips breakfast.", "I never smoke, but I sometimes stay up late."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. You should drink plenty water.\n2. He stays up late and skip breakfast.\n3. She try to stay active every day.\n4. I want to get enough sleeps.",
          { answer: "1. You should drink plenty of water.\n2. He stays up late and skips breakfast.\n3. She tries to stay active every day.\n4. I want to get enough sleep." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-05",
      title: "Сон, отдых и режим дня",
      summary: "Говорим о сне и отдыхе: go to bed early, set an alarm, have a nap, be well-rested, a daily routine, get some rest, oversleep.",
      blocks: [
        p(
          "Говоря о сне и отдыхе, используем: to go to bed early, to set an alarm, to have a nap (вздремнуть, поспать днём), to be well-rested (хорошо отдохнуть, выспаться), a daily routine (распорядок дня), to get some rest (отдохнуть), to oversleep (проспать), a night owl / an early bird (сова / жаворонок).",
        ),
        table(
          ["Фраза", "Перевод", "Пример"],
          [
            { cells: ["to go to bed early", "ложиться спать рано", "I try to go to bed early on school nights."], audio: ["I try to go to bed early on school nights."] },
            { cells: ["to set an alarm", "завести будильник", "Don't forget to set an alarm for seven o'clock."], audio: ["Don't forget to set an alarm for seven o'clock."] },
            { cells: ["to have a nap", "вздремнуть, поспать днём", "I usually have a short nap after lunch."], audio: ["I usually have a short nap after lunch."] },
            { cells: ["to be well-rested", "быть хорошо отдохнувшим", "After the weekend I feel well-rested."], audio: ["After the weekend I feel well-rested."] },
            { cells: ["a daily routine", "распорядок дня", "A good daily routine helps you stay healthy."], audio: ["A good daily routine helps you stay healthy."] },
            { cells: ["to get some rest", "отдохнуть", "You look tired. Go and get some rest."], audio: ["You look tired. Go and get some rest."] },
            { cells: ["to oversleep", "проспать", "I forgot to set an alarm and overslept."], audio: ["I forgot to set an alarm and overslept."] },
            { cells: ["a night owl / an early bird", "сова / жаворонок", "I'm a night owl, but my sister is an early bird."], audio: ["I'm a night owl, but my sister is an early bird."] },
          ],
        ),
        note(
          "Have a nap / take a nap — «вздремнуть»: have a short nap. Set an alarm — «завести будильник» (set – set – set). Go to bed (без the) — ложиться спать; in bed — в постели: I read in bed. Be well-rested — с глаголом be; get some rest — «отдохнуть».",
        ),
        list([
          "I try to go to bed early and set an alarm for 7 a.m. — Я стараюсь рано ложиться и ставлю будильник на 7 утра.",
          "A short nap after lunch helps me feel well-rested. — Короткий сон после обеда помогает мне хорошо себя чувствовать.",
          "A good daily routine helps me stay healthy. — Хороший распорядок дня помогает мне оставаться здоровым.",
          "After a long week, I need to get some rest. — После долгой недели мне нужно отдохнуть.",
          "I'm a night owl, so I find it hard to get up early. — Я «сова», поэтому мне трудно рано вставать.",
          "I overslept and missed my bus this morning. — Я проспал(а) и опоздал(а) на автобус утром.",
        ]),
        quiz(
          [
            q("Don't forget to ___ an alarm for seven o'clock.", ["set", "do", "put", "make"], 0, "Устойчивое выражение: set an alarm — завести будильник."),
            q("After lunch I usually have a short ___ — just fifteen minutes of sleep — and then I feel more energetic.", ["nap", "night", "alarm", "routine"], 0, "Have a nap — вздремнуть, поспать днём (короткий сон)."),
            q("I ___ this morning and missed the school bus.", ["overslept", "stayed up", "had a nap", "went to bed"], 0, "Oversleep — проспать: I overslept this morning and missed the bus."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мой распорядок дня",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о своём режиме дня, используя to go to bed early, to set an alarm, to have a nap, to be well-rested, a daily routine, to get some rest.",
          { answer: "Образец: On weekdays I try to go to bed early and get enough sleep. I always set an alarm for 6:30. After school I usually have a short nap or just get some rest. A good daily routine helps me feel well-rested and energetic." },
        ),
        task(
          "speak-1",
          "Сова или жаворонок?",
          "speak",
          "~2 мин",
          "Расскажи вслух, ты «сова» или «жаворонок»: когда ты ложишься спать и что помогает тебе хорошо отдыхать.",
          { audio: ["I'm a night owl, so I find it hard to get up early.", "I try to go to bed early on school nights.", "I set an alarm for seven o'clock every morning.", "A short nap helps me feel well-rested."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Послушай рассказ и ответь: 1) Сколько часов спит Том? 2) Что он делает после обеда? 3) Что ему нужно изменить?",
          { audio: ["I'm a night owl, so I usually go to bed at midnight and sleep for only six hours. After lunch I always have a long nap, and then I can't sleep at night. I feel tired every morning. I think I need a better daily routine."], answer: "1. Около шести часов.\n2. Он спит днём (у него долгий nap).\n3. Ему нужен лучший распорядок дня: ложиться спать раньше и не спать так долго днём." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-06",
      title: "Самочувствие и симптомы",
      summary: "Описываем самочувствие и симптомы: feel dizzy, have a sore throat, catch a cold, feel under the weather, recover, painkiller, prescription.",
      blocks: [
        p(
          "О самочувствии говорим с глаголом feel и have: I feel dizzy. I have a headache. I have a sore throat. I catch a cold easily. I feel sick. I need to recover. Полезные слова: illness, disease, symptom, treatment, painkiller, prescription, check-up, insomnia, to feel under the weather.",
        ),
        list([
          "I have a headache and a sore throat. — У меня болит голова и горло.",
          "I think I'm catching a cold. — Кажется, я простужаюсь.",
          "I'm feeling a bit under the weather today. — Сегодня я немного нездоров.",
          "If you have a temperature, you should stay in bed. — Если у тебя температура, тебе следует оставаться в постели.",
          "The doctor gave me a prescription for painkillers. — Врач выписал мне рецепт на обезболивающие.",
          "It took me a week to recover from the flu. — Мне понадобилась неделя, чтобы оправиться от гриппа.",
        ]),
        table(
          ["Симптом или проблема", "Перевод", "Пример"],
          [
            { cells: ["to feel dizzy", "чувствовать головокружение", "I felt dizzy and had to sit down."], audio: ["I felt dizzy and had to sit down."] },
            { cells: ["to have a headache", "болит голова", "I have a bad headache today."], audio: ["I have a bad headache today."] },
            { cells: ["to have a sore throat", "больное горло", "I have a sore throat and a cough."], audio: ["I have a sore throat and a cough."] },
            { cells: ["to catch a cold", "простыть", "Don't go out without a jacket, or you'll catch a cold."], audio: ["Don't go out without a jacket, or you'll catch a cold."] },
            { cells: ["to feel sick", "чувствовать тошноту", "I felt sick on the bus."], audio: ["I felt sick on the bus."] },
            { cells: ["to feel under the weather", "неважно себя чувствовать", "I'm feeling a bit under the weather today."], audio: ["I'm feeling a bit under the weather today."] },
            { cells: ["to recover", "выздоравливать", "It took me a week to recover from flu."], audio: ["It took me a week to recover from flu."] },
            { cells: ["insomnia", "бессонница", "She has insomnia before exams."], audio: ["insomnia", "She has insomnia before exams."] },
          ],
        ),
        note(
          "С симптомами используем have: have a headache / a sore throat / a temperature, но feel: feel dizzy / sick / tired / better. Catch a cold (catch – caught – caught). Recover from + болезнь: recover from flu. «Я болею» — I'm ill / I feel ill (BrE), I'm sick (AmE). Принимать лекарство — take medicine / take a painkiller (не drink medicine).",
        ),
        quiz(
          [
            q("I have a sore ___ and it hurts when I speak.", ["throat", "head", "stomach", "tooth"], 0, "Sore throat — больное горло: it hurts when you speak or swallow."),
            q("Don't go out without a jacket, or you'll ___ a cold.", ["catch", "take", "have", "make"], 0, "Устойчивое выражение: catch a cold — простудиться."),
            q("I'm feeling ___ the weather today, so I'll stay at home.", ["under", "below", "in", "down"], 0, "Разговорное выражение: be / feel under the weather — чувствовать лёгкое недомогание."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Что с ним?",
          "write",
          "~2 мин",
          "Прочитай жалобы и выбери подходящий симптом или болезнь: a sore throat, a headache, a cold, insomnia, dizzy.\n1. «My head hurts and I can't look at the screen.» → ___\n2. «It hurts when I swallow.» → ___\n3. «I can't sleep at night.» → ___\n4. «I'm sneezing and my nose is running.» → ___\n5. «The room is spinning around me.» → I feel ___.",
          { answer: "1. a headache\n2. a sore throat\n3. insomnia\n4. a cold\n5. dizzy" },
        ),
        task(
          "speak-1",
          "Опиши самочувствие",
          "speak",
          "~2 мин",
          "Представь, что ты заболел(а). Опиши вслух своё самочувствие (3–4 предложения) и скажи, что будешь делать, чтобы выздороветь.",
          { audio: ["I have a sore throat and a headache.", "I'm feeling a bit under the weather today.", "I think I'm catching a cold.", "I'll stay in bed and drink warm tea with honey."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. I have dizzy today.\n2. She has a sore throat and she cough.\n3. He recovered his flu after a week.\n4. I drink a painkiller and go to bed.",
          { answer: "1. I feel dizzy today.\n2. She has a sore throat and a cough.\n3. He recovered from flu after a week.\n4. I take a painkiller and go to bed." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-07",
      title: "Модальные глаголы: самочувствие и советы",
      summary: "Используем must, mustn't, should, might, can't и have to, чтобы описать самочувствие и дать совет.",
      blocks: [
        p(
          "Для описания самочувствия и советов используем модальные глаголы. Must — строгая необходимость: You must stay in bed if you have a temperature. Should и shouldn't — совет: You shouldn't go out when you're ill. Could / might — вероятность: You might have a cold. Can / can't — способность или возможность: I can't sleep because of a cough.",
        ),
        table(
          ["Модальный глагол", "Значение", "Пример"],
          [
            { cells: ["must", "строгая необходимость", "You must stay in bed if you have a temperature."], audio: ["You must stay in bed if you have a temperature."] },
            { cells: ["mustn't", "запрет", "You mustn't go to school with a temperature."], audio: ["You mustn't go to school with a temperature."] },
            { cells: ["should / shouldn't", "совет", "You shouldn't go out when you're ill."], audio: ["You shouldn't go out when you're ill."] },
            { cells: ["could / might", "вероятность, предположение", "You might have a cold."], audio: ["You might have a cold."] },
            { cells: ["can't", "невозможность", "I can't sleep because of my cough."], audio: ["I can't sleep because of my cough."] },
            { cells: ["have to", "внешняя необходимость", "I have to take these pills three times a day."], audio: ["I have to take these pills three times a day."] },
          ],
        ),
        note(
          "После модальных глаголов — инфинитив без to: You must stay in bed (не must to stay). Modal + be + прилагательное: You might be tired. Mustn't — «нельзя, запрещено»; don't have to — «не обязательно»: You don't have to stay in bed if you feel fine. «У тебя может быть простуда» — You might have a cold (might + have).",
        ),
        list([
          "You must stay in bed if you have a temperature. — Ты должен оставаться в постели, если у тебя температура.",
          "You shouldn't go out when you're ill. — Тебе не следует выходить на улицу, когда ты болеешь.",
          "You might have a cold. — Возможно, у тебя простуда.",
          "You mustn't go to school with a temperature. — Нельзя идти в школу с температурой.",
          "I have to take this medicine three times a day. — Мне нужно принимать это лекарство три раза в день.",
          "You should see a doctor if you feel dizzy. — Тебе следует показаться врачу, если кружится голова.",
          "You don't have to take a painkiller if the pain is gone. — Не обязательно принимать обезболивающее, если боль прошла.",
        ]),
        quiz(
          [
            q("You ___ stay in bed if you have a high temperature.", ["must", "must to", "are must", "should to"], 0, "Строгая необходимость: must + инфинитив без to → must stay."),
            q("You ___ go to school with a temperature — you must stay at home.", ["mustn't", "don't have to", "should", "can"], 0, "Запрет: mustn't go — нельзя идти с температурой."),
            q("You look pale and you're sneezing. You ___ have a cold.", ["might", "must to", "should to", "are"], 0, "Предположение, вероятность: might have a cold."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь модальный глагол",
          "write",
          "~3 мин",
          "Вставь must, mustn't, should, shouldn't, might или don't have to:\n1. You ___ stay in bed — you have a temperature of 38°C!\n2. You ___ drink cold water when you have a sore throat.\n3. If you feel dizzy, you ___ sit down for a few minutes.\n4. You ___ take a painkiller if the pain is not strong.\n5. She's coughing a lot. She ___ have a cold.",
          { answer: "1. must\n2. shouldn't\n3. should\n4. don't have to\n5. might" },
        ),
        task(
          "speak-1",
          "Советы больному другу",
          "speak",
          "~2 мин",
          "Твой друг простудился. Дай ему вслух 4 совета, используя must, should, shouldn't, might и don't have to.",
          { audio: ["You must stay in bed and get some rest.", "You should drink warm tea with honey.", "You shouldn't go out without a warm jacket.", "You might have a cold, so take your temperature."] },
        ),
        task(
          "check-1",
          "Совет или запрет?",
          "check",
          "~2 мин",
          "Прочитай пары предложений и объясни по-русски разницу:\n1. You mustn't take this medicine. — You don't have to take this medicine.\n2. You must stay in bed. — You should stay in bed.",
          { answer: "1. mustn't — нельзя, запрещено; don't have to — не обязательно (можно не делать).\n2. must — строгая необходимость (обязательно); should — мягкий совет (следует, но выбор за тобой)." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-08",
      title: "Рассказываю о своих привычках и образе жизни",
      summary: "Готовим рассказ из 6–7 предложений о своих привычках: режим, еда, движение, вредные привычки и планы.",
      blocks: [
        p(
          "Рассказ о своих привычках и образе жизни (6–7 предложений) строится по плану: общее отношение к здоровью → сон и режим → еда и вода → движение → вредные привычки (честно!) → что ты хочешь изменить. Используем usually, often, sometimes, twice a week, every day, try to…",
        ),
        note(
          "Наречия частоты ставим перед смысловым глаголом, но после be: I usually get up early. I am usually tired in the morning. После enjoy — V-ing (I enjoy walking). После want — to + инфинитив (I want to improve my sleep). «Вести здоровый образ жизни» — lead a healthy lifestyle (lead – led – led).",
        ),
        list(
          [
            "1. Общее отношение: I try to lead a healthy lifestyle. / I'm not a fitness fan, but I try to stay healthy.",
            "2. Сон и режим: I usually go to bed at ten and get enough sleep.",
            "3. Еда и вода: I try to eat vegetables and drink plenty of water.",
            "4. Движение: I go to the gym twice a week. / I enjoy walking to school.",
            "5. Вредные привычки: However, I sometimes stay up late and skip breakfast.",
            "6. Что хочу изменить: I'm going to eat less sugar and use my phone less before bed.",
          ],
          true,
        ),
        table(
          ["Часть рассказа", "Полезные фразы", "Пример"],
          [
            { cells: ["Общее", "I try to… / I usually…", "I try to lead a healthy lifestyle."], audio: ["I try to lead a healthy lifestyle."] },
            { cells: ["Режим", "I go to bed at… / I get enough sleep.", "I go to bed at ten and get enough sleep."], audio: ["I go to bed at ten and get enough sleep."] },
            { cells: ["Еда", "I eat… / I drink plenty of water.", "I drink plenty of water every day."], audio: ["I drink plenty of water every day."] },
            { cells: ["Активность", "I go to the gym twice a week. / I enjoy…", "I enjoy cycling and walking."], audio: ["I enjoy cycling and walking."] },
            { cells: ["Проблема", "However, I sometimes… / I have a bad habit…", "However, I sometimes skip breakfast."], audio: ["However, I sometimes skip breakfast."] },
            { cells: ["План", "I'm going to… / I want to…", "I'm going to eat less sugar."], audio: ["I'm going to eat less sugar."] },
          ],
        ),
        quiz(
          [
            q("I try to ___ a healthy lifestyle with regular exercise and healthy food.", ["lead", "live", "make", "take"], 0, "Устойчивое выражение: lead a healthy lifestyle — вести здоровый образ жизни."),
            q("I ___ get up at seven o'clock every day.", ["usually", "usual", "am usually", "am usual"], 0, "Наречие частоты usually ставится перед смысловым глаголом: I usually get up…"),
            q("Which sentence is the best to talk about a bad habit honestly in a text about your lifestyle?", ["However, I sometimes stay up late and skip breakfast.", "I play computer games every day and never sleep.", "I never do anything useful.", "My lifestyle is perfect in every way."], 0, "«However, I sometimes…» — честно и естественно показывает минус, не рисуя идеальную картину."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Рассказ о своих привычках",
          "write",
          "~5 мин",
          "Напиши рассказ о своих привычках и образе жизни (6–7 предложений) по плану: общее отношение к здоровью → сон → еда и вода → движение → вредная привычка → что хочешь изменить.",
          { answer: "Образец: I try to lead a healthy lifestyle, but I'm not perfect. I usually go to bed at ten o'clock and get enough sleep. I try to eat vegetables every day and drink plenty of water. I enjoy walking to school, and I go to the gym twice a week. However, I sometimes stay up late on my phone and have a bad habit of skipping breakfast. That's why I'm going to use my phone less before bed and eat breakfast every day." },
        ),
        task(
          "speak-1",
          "Расскажи о своём образе жизни",
          "speak",
          "~3 мин",
          "Расскажи свой рассказ о привычках и образе жизни вслух, не подглядывая в текст. Используй usually, try to, enjoy + V-ing, however.",
          { audio: ["I try to lead a healthy lifestyle.", "I usually go to bed at ten and get enough sleep.", "I enjoy walking to school.", "However, I sometimes stay up late on my phone.", "I'm going to eat breakfast every day."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ о своих привычках по памяти. Через 3 дня напиши новую версию: добавь одну новую полезную привычку, которую ты хочешь выработать, и объясни, зачем она тебе нужна.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b1b-health-lifestyle-09",
      title: "Пишем текст «Как оставаться здоровым»",
      summary: "Учимся писать текст-совет из 5–6 предложений: вступление, конкретные советы с should, ought to, had better not и вывод.",
      blocks: [
        p(
          "Текст-совет «Как оставаться здоровым» состоит из 5–6 предложений: вступление, 3–4 конкретных совета с should / ought to / had better not / Why don't you… и короткий вывод. Важно давать конкретные советы: не «eat well», а «eat vegetables and fruit every day».",
        ),
        table(
          ["Часть текста", "Полезные фразы", "Пример"],
          [
            { cells: ["Вступление", "To stay healthy, you should…", "To stay healthy, you should follow a few simple rules."], audio: ["To stay healthy, you should follow a few simple rules."] },
            { cells: ["Совет 1", "First, you should… / you ought to…", "First, you should eat vegetables and fruit every day."], audio: ["First, you should eat vegetables and fruit every day."] },
            { cells: ["Совет 2", "Second, it is important to…", "Second, it is important to stay active."], audio: ["Second, it is important to stay active."] },
            { cells: ["Предупреждение", "You'd better not…", "You'd better not drink so much coffee."], audio: ["You'd better not drink so much coffee."] },
            { cells: ["Вывод", "If you…, you will…", "If you follow these tips, you will feel better."], audio: ["If you follow these tips, you will feel better."] },
          ],
        ),
        note(
          "Проверь текст: 1) есть 3–4 совета с should / ought to / had better not; 2) после модальных глаголов — инфинитив без to (should eat, ought to drink, had better not stay up); 3) есть конкретные примеры (vegetables, water, sleep); 4) после if — Present Simple (If you follow these tips, you will feel better).",
        ),
        list(
          [
            "1. Вступление: To stay healthy, you should follow a few simple rules.",
            "2. Еда и вода: First, you should eat vegetables and fruit every day and drink plenty of water.",
            "3. Движение: Second, you ought to stay active: walk, cycle or play sport at least three times a week.",
            "4. Сон и отдых: Third, you'd better not stay up late; it is important to get enough sleep and take breaks.",
            "5. Стресс и вредные привычки: Finally, try to relax and never start smoking — it is bad for your health.",
            "6. Вывод: If you follow these tips, you will feel better and have more energy.",
          ],
          true,
        ),
        quiz(
          [
            q("To stay healthy, you ___ eat more vegetables and fruit.", ["should", "should to", "are should", "had better to"], 0, "Совет: should + инфинитив без to → should eat."),
            q("You'd better ___ so much sugar — it is bad for your teeth and health.", ["not eat", "not to eat", "don't eat", "not eating"], 0, "Отрицание с had better: had better not + инфинитив → You'd better not eat…"),
            q("If you follow these tips, you ___ better and more energetic.", ["will feel", "feel", "would feel", "felt"], 0, "First conditional: If + Present Simple, will + инфинитив → will feel."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Как оставаться здоровым»",
          "write",
          "~6 мин",
          "Напиши короткий текст «Как оставаться здоровым» (5–6 предложений): вступление → 3–4 конкретных совета (should, ought to, had better not, Why don't you…?) → вывод с условным предложением.",
          { answer: "Образец: To stay healthy, you should follow a few simple rules. First, you should eat vegetables and fruit every day and drink plenty of water. Second, you ought to stay active: walk, cycle or play sport at least three times a week. Third, you'd better not stay up late — it is important to get enough sleep. Finally, try to relax and never start smoking, because it is bad for your health. If you follow these tips, you will feel better and have more energy." },
        ),
        task(
          "speak-1",
          "Прочитай и объясни",
          "speak",
          "~3 мин",
          "Прочитай свой текст вслух как советы для одноклассников, выделяя голосом should, ought to и had better not. Затем закрой текст и назови по памяти три совета.",
          { audio: ["To stay healthy, you should follow a few simple rules.", "You should eat vegetables and fruit every day.", "You ought to stay active and walk more.", "You'd better not stay up late.", "If you follow these tips, you will feel better."] },
        ),
        task(
          "teacher-1",
          "Проверь текст с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Проверьте вместе: наличие вступления и вывода, правильное употребление should / ought to / had better not, герундий и инфинитив, условное предложение с if и конкретность советов.",
        ),
      ],
    },
  ],
};
