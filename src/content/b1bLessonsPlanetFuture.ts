// Урок B1.2 · Тема «Глобальные проблемы и решения» (planet-future).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PLANET_FUTURE_LESSON: CourseLesson = {
  slug: "planet-future",
  title: "Глобальные проблемы и решения",
  subtitle:
    "Обсуждаем глобальные проблемы и будущее планеты: говорим о последствиях экологических решений (first и second conditional), призываем к действию с should и must, выражаем обеспокоенность и надежду и пишем эссе-призыв.",
  sections: [
    {
      itemId: "b1b-planet-future-01",
      title: "First conditional: последствия экологических решений",
      summary: "Учимся описывать последствия экологических решений с помощью first conditional (If + Present Simple, will + инфинитив).",
      blocks: [
        p(
          "First conditional (If + Present Simple, will + инфинитив) помогает показать последствия экологических решений: If we don't protect the oceans, many fish will die. If we use electric cars, we will reduce emissions. После if — Present Simple (без will), в главной части — will + инфинитив.",
        ),
        table(
          ["Ситуация", "Условие (if…)", "Последствие (…will…)"],
          [
            { cells: ["Защищаем океаны", "If we protect the oceans,", "many sea animals will survive."], audio: ["If we protect the oceans, many sea animals will survive."] },
            { cells: ["Не экономим воду", "If we don't save water,", "there will be a shortage of water."], audio: ["If we don't save water, there will be a shortage of water."] },
            { cells: ["Ездим на электромобилях", "If we use electric cars,", "we will reduce emissions."], audio: ["If we use electric cars, we will reduce emissions."] },
            { cells: ["Сажаем деревья", "If we plant more trees,", "the air will be cleaner."], audio: ["If we plant more trees, the air will be cleaner."] },
            { cells: ["Не сокращаем выбросы", "If we don't cut emissions,", "the temperature will rise."], audio: ["If we don't cut emissions, the temperature will rise."] },
            { cells: ["Сортируем мусор", "If we sort our rubbish,", "less waste will go to a landfill."], audio: ["If we sort our rubbish, less waste will go to a landfill."] },
          ],
        ),
        note(
          "В придаточном условия после if, unless, when — Present Simple: If the temperature rises, the ice will melt (не If the temperature will rise). Unless = if not: Unless we act now, the situation will get worse. С can тоже возможен first conditional: If we use public transport, we can reduce pollution.",
        ),
        list([
          "If we don't protect the oceans, many fish will die. — Если мы не защитим океаны, погибнет много рыбы.",
          "If we use electric cars, we will reduce emissions. — Если мы будем ездить на электромобилях, выбросы сократятся.",
          "If we plant more trees, the air will be cleaner. — Если мы посадим больше деревьев, воздух станет чище.",
          "Unless we change our habits, the climate will get worse. — Если мы не изменим свои привычки, климат станет хуже.",
          "If everyone helps, we will make a difference. — Если каждый поможет, мы изменим ситуацию к лучшему.",
        ]),
        quiz(
          [
            q("If we ___ electric cars, we will reduce emissions.", ["use", "will use", "used", "are using"], 0, "После if в first conditional — Present Simple: If we use…"),
            q("If we don't protect the oceans, many fish ___.", ["will die", "die", "died", "would die"], 0, "First conditional: If + Present Simple, will + инфинитив → will die."),
            q("___ we act now, the climate crisis will get worse.", ["Unless", "If", "Although", "Because"], 0, "Unless = if not: если мы не начнём действовать сейчас, ситуация ухудшится."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Допиши последствия",
          "write",
          "~3 мин",
          "Поставь глагол в скобках в правильную форму:\n1. If we plant more trees, the air ___ (become) cleaner.\n2. If we don't save water, there ___ (be) a shortage.\n3. If we recycle more, less rubbish ___ (go) to a landfill.\n4. If the temperature rises, the ice ___ (melt) faster.\n5. If we use public transport, we ___ (cut) emissions.",
          { answer: "1. will become\n2. will be\n3. will go\n4. will melt\n5. will cut" },
        ),
        task(
          "speak-1",
          "Экологические решения и последствия",
          "speak",
          "~2 мин",
          "Составь вслух 4 предложения с first conditional о том, что произойдёт, если мы будем (или не будем) заботиться о планете.",
          { audio: ["If we use electric cars, we will reduce emissions.", "If we don't save water, there will be a shortage of water.", "If we plant more trees, the air will be cleaner.", "If we use public transport, we will reduce pollution."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. If we will use electric cars, we will reduce emissions.\n2. If we don't to protect the oceans, many fish will die.\n3. If we plant more trees, the air is become cleaner.\n4. Unless we don't act now, the situation will get worse.",
          { answer: "1. If we use electric cars, we will reduce emissions.\n2. If we don't protect the oceans, many fish will die.\n3. If we plant more trees, the air will become cleaner.\n4. Unless we act now, the situation will get worse." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-02",
      title: "Second conditional: что было бы, если бы…",
      summary: "Учимся представлять воображаемые ситуации с second conditional (If + Past Simple, would + инфинитив).",
      blocks: [
        p(
          "Second conditional (If + Past Simple, would + инфинитив) описывает нереальные или маловероятные ситуации — «если бы…, то…». Используем его, когда представляем, как можно было бы изменить ситуацию: If people recycled more, there would be less rubbish. If we planted more trees, the air would be cleaner.",
        ),
        table(
          ["Ситуация", "Условие (if + Past Simple)", "Результат (would + инфинитив)"],
          [
            { cells: ["Больше перерабатываем", "If people recycled more,", "there would be less rubbish."], audio: ["If people recycled more, there would be less rubbish."] },
            { cells: ["Сажаем деревья", "If we planted more trees,", "the air would be cleaner."], audio: ["If we planted more trees, the air would be cleaner."] },
            { cells: ["Ездим на велосипедах", "If more people cycled to work,", "there would be less traffic."], audio: ["If more people cycled to work, there would be less traffic."] },
            { cells: ["Я — президент", "If I were the president,", "I would invest in green energy."], audio: ["If I were the president, I would invest in green energy."] },
            { cells: ["Не покупаем пластик", "If we didn't buy plastic packaging,", "companies would use other materials."], audio: ["If we didn't buy plastic packaging, companies would use other materials."] },
          ],
        ),
        note(
          "В second conditional после if — Past Simple, а в главной части — would + инфинитив: If I had time, I would join a clean-up campaign. Глагол be после if обычно ставим как were: If I were you, I would use public transport. Не путай: If I have time, I will help (реально, first conditional) — If I had time, I would help (маловероятно, second conditional).",
        ),
        list([
          "If people recycled more, there would be less rubbish. — Если бы люди больше перерабатывали, мусора было бы меньше.",
          "If we planted more trees, the air would be cleaner. — Если бы мы сажали больше деревьев, воздух был бы чище.",
          "If I were the president, I would ban plastic bags. — Если бы я был президентом, я бы запретил пластиковые пакеты.",
          "If we didn't use so much plastic, the oceans would be cleaner. — Если бы мы не использовали столько пластика, океаны были бы чище.",
          "If everybody helped, we would solve this problem faster. — Если бы все помогали, мы бы решили эту проблему быстрее.",
        ]),
        quiz(
          [
            q("If people recycled more, there ___ less rubbish.", ["would be", "will be", "is", "was"], 0, "Second conditional: If + Past Simple, would + инфинитив → there would be less rubbish."),
            q("If I ___ the president, I would invest more money in green energy.", ["were", "am", "will be", "would be"], 0, "В second conditional после if с глаголом be используем were: If I were the president…"),
            q("Which sentence is a second conditional (нереальная ситуация)?", ["If we had electric buses, the city would be quieter.", "If we buy an electric bus, the city will be quieter.", "If the bus arrives, we will go to the centre.", "If the bus is late, we always wait at the stop."], 0, "Second conditional: If + Past Simple (had), would + инфинитив (would be) — воображаемая ситуация."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки (second conditional)",
          "write",
          "~3 мин",
          "Поставь глаголы в правильную форму:\n1. If I ___ (be) you, I would take public transport more often.\n2. If we ___ (plant) more trees, the air would be cleaner.\n3. If people ___ (not / buy) so much plastic, companies would change their packaging.\n4. We ___ (make) a difference if everybody helped.\n5. If the city ___ (have) more bike lanes, fewer people would drive cars.",
          { answer: "1. were\n2. planted\n3. didn't buy\n4. would make\n5. had" },
        ),
        task(
          "speak-1",
          "Если бы я был…",
          "speak",
          "~2 мин",
          "Продолжи вслух воображаемые ситуации с second conditional (по 1–2 предложения): If I were the president of my country…, If our school had a big garden…, If everybody in my town cycled…",
          { audio: ["If I were the president, I would invest in green energy.", "If our school had a big garden, we would plant trees there.", "If everybody in my town cycled, there would be less traffic.", "If we recycled more, there would be less rubbish."] },
        ),
        task(
          "check-1",
          "First или second conditional?",
          "check",
          "~2 мин",
          "Выбери правильную форму и объясни почему:\n1. If we (use / used) electric cars, we will reduce emissions.\n2. If we (plant / planted) more trees, the air would be cleaner.\n3. If I (am / were) you, I would join the clean-up campaign.\n4. If the ice (melts / melted), the sea level will rise.",
          { answer: "1. use — реальное условие в будущем (first conditional: …will reduce).\n2. planted — воображаемая ситуация (second conditional: …would be).\n3. were — совет If I were you… + would join (second conditional).\n4. melts — реальное научное последствие (first conditional: …will rise)." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-03",
      title: "Should и must: призывы и рекомендации",
      summary: "Используем should и must для призывов и рекомендаций, а mustn't и don't have to — для запретов и отсутствия необходимости.",
      blocks: [
        p(
          "Чтобы призвать к действию, используем should (совет, рекомендация) и must (сильная необходимость): We should use public transport more. Governments must act now to save the planet. Эти модальные глаголы не меняются по лицам, и после них ставится инфинитив без to.",
        ),
        note(
          "Should и must одинаковы для всех лиц: He should recycle. They must act. После них — глагол без to: Governments must act (не must to act). Must сильнее, чем should: should — «следует», must — «обязаны, должны». Для вежливого призыва также используют Why don't we…? / Let's… / It's time to…",
        ),
        list([
          "We should use public transport more. — Нам следует чаще пользоваться общественным транспортом.",
          "Governments must act now to save the planet. — Правительства должны действовать сейчас, чтобы спасти планету.",
          "You shouldn't throw away things you can reuse. — Не стоит выбрасывать вещи, которые можно использовать повторно.",
          "We mustn't ignore the problem. — Мы не должны игнорировать проблему.",
          "Why don't we start a recycling club at school? — Почему бы нам не создать в школе клуб по переработке?",
          "Let's raise awareness about climate change together. — Давайте вместе повышать осведомлённость об изменении климата.",
        ]),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            { cells: ["should", "совет, рекомендация", "We should use public transport more."], audio: ["We should use public transport more."] },
            { cells: ["shouldn't", "совет не делать", "We shouldn't buy single-use plastic."], audio: ["We shouldn't buy single-use plastic."] },
            { cells: ["must", "сильная необходимость, призыв", "Governments must act now to save the planet."], audio: ["Governments must act now to save the planet."] },
            { cells: ["mustn't", "запрет", "You mustn't throw rubbish into the river."], audio: ["You mustn't throw rubbish into the river."] },
            { cells: ["don't have to", "не обязательно", "You don't have to be perfect — just try your best."], audio: ["You don't have to be perfect — just try your best."] },
          ],
        ),
        quiz(
          [
            q("Governments ___ act now to stop climate change.", ["must", "must to", "should to", "are must"], 0, "После must — инфинитив без to: must act. Must выражает сильную необходимость."),
            q("We ___ use public transport more — it is one of the easiest ways to cut emissions.", ["should", "shouldn't", "mustn't", "don't have to"], 0, "Совет или рекомендация: should + инфинитив → We should use…"),
            q("You ___ throw rubbish into the river — it is against the law and harms wildlife.", ["mustn't", "don't have to", "should", "needn't"], 0, "Запрет → mustn't: этого делать нельзя."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Should, must или mustn't?",
          "write",
          "~2 мин",
          "Вставь подходящие модальные глаголы (should, shouldn't, must, mustn't, don't have to):\n1. You ___ throw rubbish into the river — it's against the law.\n2. We ___ all do something to protect the environment.\n3. I think people ___ use less plastic.\n4. You ___ be a scientist to help the planet — small actions matter too.\n5. Governments ___ act immediately — there is no time to wait.",
          { answer: "1. mustn't\n2. should / must\n3. should\n4. don't have to\n5. must" },
        ),
        task(
          "speak-1",
          "Призыв к действию",
          "speak",
          "~2 мин",
          "Придумай и произнеси вслух короткий призыв (3–4 предложения) о том, что мы должны делать для планеты. Используй should, must, Why don't we…? / Let's…",
          { audio: ["We should use less plastic.", "Governments must act now to protect the planet.", "Why don't we start a recycling club at school?", "Let's plant trees in our school garden."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в призывах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. People should to recycle more.\n2. Governments must acts now.\n3. You mustn't to burn rubbish in the garden.\n4. She shoulds use public transport.",
          { answer: "1. People should recycle more.\n2. Governments must act now.\n3. You mustn't burn rubbish in the garden.\n4. She should use public transport." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-04",
      title: "Глобальные проблемы и их последствия",
      summary: "Называем глобальные проблемы и явления: emissions, drought, flood, natural disasters, sea level, shortage, threat, crisis.",
      blocks: [
        p(
          "Глобальные проблемы касаются всей планеты: emissions, carbon emissions, greenhouse gases, drought, flood, natural disasters, rising sea levels. Говоря о последствиях, используем глаголы to rise (подниматься), to fall (падать), to destroy (разрушать), to melt (таять), to threaten (угрожать).",
        ),
        table(
          ["Проблема или явление", "Перевод", "Пример"],
          [
            { cells: ["emissions", "выбросы", "We need to cut emissions from factories."], audio: ["emissions", "We need to cut emissions from factories."] },
            { cells: ["greenhouse gas", "парниковый газ", "Greenhouse gases make the planet warmer."], audio: ["greenhouse gas", "Greenhouse gases make the planet warmer."] },
            { cells: ["drought", "засуха", "The drought destroyed the farmers' crops."], audio: ["drought", "The drought destroyed the farmers' crops."] },
            { cells: ["flood", "наводнение", "The flood damaged hundreds of houses."], audio: ["flood", "The flood damaged hundreds of houses."] },
            { cells: ["a natural disaster", "стихийное бедствие", "Earthquakes and floods are natural disasters."], audio: ["a natural disaster", "Earthquakes and floods are natural disasters."] },
            { cells: ["a hurricane", "ураган", "The hurricane destroyed trees and power lines."], audio: ["a hurricane", "The hurricane destroyed trees and power lines."] },
            { cells: ["a wildfire", "лесной пожар", "Wildfires are becoming more common every summer."], audio: ["a wildfire", "Wildfires are becoming more common every summer."] },
            { cells: ["sea level", "уровень моря", "The sea level is rising because of global warming."], audio: ["sea level", "The sea level is rising because of global warming."] },
            { cells: ["a shortage", "нехватка", "Many countries face a shortage of water."], audio: ["a shortage", "Many countries face a shortage of water."] },
          ],
        ),
        note(
          "Глаголы последствий: rise (rose, risen) — подниматься (the sea level is rising), fall — падать, melt — таять, destroy — разрушать, threaten — угрожать. Не путай rise (подниматься самому) и raise (поднимать что-то): The temperature is rising. Governments must raise awareness.",
        ),
        list([
          "Global warming is a threat to our planet. — Глобальное потепление — угроза нашей планете.",
          "The sea level is rising, and some cities might be flooded. — Уровень моря растёт, и некоторые города могут быть затоплены.",
          "Droughts and wildfires are becoming more frequent. — Засухи и лесные пожары случаются всё чаще.",
          "Plastic waste is a serious threat to ocean life. — Пластиковые отходы — серьёзная угроза для жизни в океане.",
          "Climate change also causes poverty and hunger in some regions. — Изменение климата также приводит к бедности и голоду в некоторых регионах.",
        ]),
        quiz(
          [
            q("The sea level ___ because of global warming.", ["is rising", "is raising", "raises", "raise"], 0, "Rise — подниматься самому: the sea level is rising. Raise — поднимать что-то (raise awareness)."),
            q("A long period without rain that destroys crops is a ___.", ["drought", "flood", "hurricane", "sea level"], 0, "Drought — засуха, долгая нехватка воды."),
            q("Plastic waste is a serious ___ to sea animals.", ["threat", "threaten", "shortage", "policy"], 0, "a threat to somebody / something — угроза для кого-либо, чего-либо (существительное)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери слово к описанию",
          "write",
          "~2 мин",
          "Название какого явления подходит к описанию?\n1. A long period with no rain. ___\n2. When a lot of water covers the land. ___\n3. Gases that make the planet warmer. ___\n4. A large uncontrolled fire in a forest. ___\n5. Not enough of something that people need. ___",
          { answer: "1. drought\n2. flood\n3. greenhouse gases\n4. wildfire\n5. shortage" },
        ),
        task(
          "speak-1",
          "Назови глобальные проблемы",
          "speak",
          "~2 мин",
          "Назови вслух 4–5 глобальных проблем и их последствий. Используй лексику урока: emissions, drought, flood, sea level, shortage, threat.",
          { audio: ["Carbon emissions are making the planet warmer.", "Droughts and wildfires are destroying forests and farms.", "The sea level is rising, and some cities might be flooded.", "Plastic waste is a serious threat to ocean life."] },
        ),
        task(
          "listen-1",
          "Послушай и назови проблему",
          "listen",
          "~2 мин",
          "Послушай новости и назови природное явление или проблему, о которой идёт речь.",
          { audio: ["There has been no rain in the region for three months, and farmers have lost most of their crops.", "The water level in the river rose quickly and covered the streets of the town.", "The wind was so strong that it broke trees, tore off roofs and left thousands of people without electricity.", "The fire spread through the dry forest for two days and destroyed thousands of trees and the homes of many animals."], answer: "1. a drought\n2. a flood\n3. a hurricane\n4. a wildfire" },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-05",
      title: "Способы решения экологических проблем",
      summary: "Называем способы помочь планете: to plant trees, to cut emissions, to save resources, to raise awareness, to take action, to make a difference.",
      blocks: [
        p(
          "О способах решения экологических проблем говорим с помощью фраз: to plant trees, to use public transport, to save resources, to cut emissions, to raise awareness, to take action, to make a difference — и прилагательного sustainable. Пригодятся и слова packaging, landfill, green energy, electric car.",
        ),
        table(
          ["Решение", "Перевод", "Пример"],
          [
            { cells: ["to plant trees", "сажать деревья", "We can plant trees in our school garden."], audio: ["to plant trees", "We can plant trees in our school garden."] },
            { cells: ["to cut emissions", "сокращать выбросы", "Countries must cut emissions by half."], audio: ["to cut emissions", "Countries must cut emissions by half."] },
            { cells: ["to save resources", "беречь ресурсы", "Turn off the lights to save resources."], audio: ["to save resources", "Turn off the lights to save resources."] },
            { cells: ["to raise awareness", "повышать осведомлённость", "The campaign raises awareness of plastic pollution."], audio: ["The campaign raises awareness of plastic pollution."] },
            { cells: ["to take action", "принимать меры, действовать", "It's time to take action, not just talk."], audio: ["It's time to take action, not just talk."] },
            { cells: ["to make a difference", "изменить ситуацию к лучшему", "Small steps can make a difference."], audio: ["Small steps can make a difference."] },
            { cells: ["sustainable", "устойчивый, экологически разумный", "We need a more sustainable way of life."], audio: ["sustainable", "We need a more sustainable way of life."] },
            { cells: ["green energy", "«зелёная» энергетика", "Green energy comes from the wind and the sun."], audio: ["green energy", "Green energy comes from the wind and the sun."] },
          ],
        ),
        note(
          "Raise awareness — устойчивое сочетание: raise awareness of / about something. Raise — поднимать, повышать (raise awareness, raise money); rise — подниматься самому (The sea level is rising). Sustainable development — устойчивое развитие. «Перерабатывать» — to recycle, «сортировать мусор» — to sort rubbish.",
        ),
        list([
          "We should plant more trees and use less plastic. — Нам следует сажать больше деревьев и использовать меньше пластика.",
          "Governments must invest in green energy. — Правительства должны инвестировать в «зелёную» энергетику.",
          "If we all take action, we can make a difference. — Если мы все начнём действовать, мы сможем изменить ситуацию к лучшему.",
          "The school campaign raised awareness of plastic pollution. — Школьная кампания повысила осведомлённость о пластиковом загрязнении.",
          "Companies should use less packaging and more sustainable materials. — Компаниям следует использовать меньше упаковки и больше экологичных материалов.",
        ]),
        quiz(
          [
            q("The campaign wants to ___ awareness of air pollution.", ["raise", "rise", "raising", "raises"], 0, "raise awareness — повышать осведомлённость (raise — поднимать что-то)."),
            q("Simple actions like recycling can ___ a difference.", ["make", "do", "take", "give"], 0, "Устойчивое выражение: make a difference — менять ситуацию к лучшему."),
            q("Which sentence names a way to solve an environmental problem?", ["We should plant more trees and use public transport.", "The drought destroyed most of the crops.", "The sea level is rising every year.", "The hurricane broke trees and power lines."], 0, "Plant more trees и use public transport — это действия-решения, остальные предложения описывают проблемы и последствия."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соотнеси решение и проблему",
          "write",
          "~3 мин",
          "Допиши подходящее решение (plant trees, cut emissions, raise awareness, save resources, use public transport):\n1. The sea level is rising. → Governments must ___ emissions.\n2. Many people don't know about plastic pollution. → We should ___ of it.\n3. The air in the city is dirty. → People should ___ more.\n4. There is less water in the rivers. → We have to ___ water and energy.\n5. The park looks empty and grey. → We can ___ in the park.",
          { answer: "1. cut\n2. raise awareness\n3. use public transport\n4. save resources (water and energy)\n5. plant trees" },
        ),
        task(
          "speak-1",
          "Что мы можем сделать?",
          "speak",
          "~2 мин",
          "Назови вслух 4–5 способов, как ты и твоя семья можете помочь планете. Используй to plant trees, to cut emissions, to save resources, to raise awareness, to take action, to make a difference.",
          { audio: ["We can plant trees in our garden.", "My family tries to save resources by using less water and electricity.", "We should take action and use public transport more.", "Even small steps can make a difference."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в советах экологам",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. We need to rise awareness about pollution.\n2. Companies should use more sustainable packagings.\n3. If we plant trees, we can make a differense.\n4. People must to take action now.",
          { answer: "1. We need to raise awareness about pollution.\n2. Companies should use more sustainable packaging.\n3. If we plant trees, we can make a difference.\n4. People must take action now." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-06",
      title: "Будущее планеты: will, might, be going to",
      summary: "Строим прогнозы о будущем планеты с will, might и be going to и соединяем их с условиями.",
      blocks: [
        p(
          "Говоря о будущем планеты, используем will (уверенный прогноз), might (возможность) и be going to (намерение, план). Если мы не изменим свои привычки, temperatures will rise. Many cities might be flooded. Governments are going to invest in green energy.",
        ),
        list([
          "If we don't change our habits, temperatures will rise. — Если мы не изменим привычки, температуры вырастут.",
          "Many cities might be flooded by 2050. — К 2050 году многие города могут быть затоплены.",
          "Governments are going to invest in green energy. — Правительства собираются инвестировать в «зелёную» энергетику.",
          "I think we will find a solution to this problem. — Я думаю, мы найдём решение этой проблемы.",
          "Electric cars won't be expensive in ten years. — Через десять лет электромобили не будут дорогими.",
        ]),
        table(
          ["Форма", "Значение", "Пример"],
          [
            { cells: ["will + инфинитив", "уверенный прогноз, обещание", "Temperatures will rise if we don't act."], audio: ["Temperatures will rise if we don't act."] },
            { cells: ["won't + инфинитив", "уверенное отрицание", "We won't solve the problem without everyone's help."], audio: ["We won't solve the problem without everyone's help."] },
            { cells: ["might + инфинитив", "возможность (не уверен)", "Many cities might be flooded."], audio: ["Many cities might be flooded."] },
            { cells: ["be going to + инфинитив", "намерение, план", "Our school is going to plant fifty trees."], audio: ["Our school is going to plant fifty trees."] },
            { cells: ["If + Present Simple, will", "условие и последствие", "If we cut emissions, the air will be cleaner."], audio: ["If we cut emissions, the air will be cleaner."] },
          ],
        ),
        note(
          "После will, might и be going to глагол стоит в начальной форме: will rise, might be, are going to invest. В придаточном условия после if — Present Simple: If we don't change our habits, temperatures will rise. Might не меняется по лицам: The sea might rise (не mights).",
        ),
        quiz(
          [
            q("Many cities ___ be flooded if the sea level rises.", ["might", "might to", "are might", "will to"], 0, "Might выражает возможность: might be flooded; после might — глагол без to."),
            q("Our school ___ plant fifty trees next month. It's already in the plan.", ["is going to", "goes to", "is going", "will to"], 0, "План, намерение: be going to + инфинитив → is going to plant."),
            q("If we don't change our habits, temperatures ___.", ["will rise", "rise", "would rise", "are rising"], 0, "First conditional: If + Present Simple, will + инфинитив → will rise."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Will, might или be going to?",
          "write",
          "~3 мин",
          "Дополни предложения формами will, might, be going to:\n1. Scientists say the temperature ___ (rise) by 2°C. (уверенный прогноз)\n2. Some small islands ___ (disappear) under water. (возможность)\n3. Our class ___ (start) a recycling project next week. (план)\n4. If we use public transport, there ___ (be) less pollution. (последствие)\n5. I think people ___ (use) more green energy in the future.",
          { answer: "1. will rise\n2. might disappear\n3. is going to start\n4. will be\n5. will use" },
        ),
        task(
          "speak-1",
          "Прогноз для планеты",
          "speak",
          "~2 мин",
          "Сделай 4 прогноза о будущем планеты: один уверенный (will), один возможный (might) и один о планах (be going to).",
          { audio: ["If we don't act now, the temperature will rise.", "Many cities might be flooded in the future.", "Governments are going to invest in green energy.", "I think people will use more electric cars."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в прогнозах",
          "check",
          "~2 мин",
          "Исправь ошибки:\n1. Many cities might to be flooded.\n2. Our school is going plant fifty trees.\n3. If we will cut emissions, the air will be cleaner.\n4. Temperatures will rises if we don't change our habits.",
          { answer: "1. Many cities might be flooded.\n2. Our school is going to plant fifty trees.\n3. If we cut emissions, the air will be cleaner.\n4. Temperatures will rise if we don't change our habits." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-07",
      title: "Обеспокоенность и надежда",
      summary: "Учимся выражать обеспокоенность (I'm worried about…, It is a threat…) и надежду (I hope…, There is still a chance to…).",
      blocks: [
        p(
          "В эссе и обсуждениях важно показать своё отношение: обеспокоенность (I'm worried about…, I'm concerned about…, It is a serious threat…) и надежду (I hope…, There is still a chance to…, I believe…). Эти фразы делают текст эмоциональным и живым.",
        ),
        table(
          ["Чувство", "Фразы", "Пример"],
          [
            { cells: ["Обеспокоенность", "I'm worried about… / I'm concerned about…", "I'm worried about the climate crisis."], audio: ["I'm worried about the climate crisis."] },
            { cells: ["Сила проблемы", "It is a serious threat to… / It is getting worse.", "Plastic pollution is a serious threat to sea life."], audio: ["Plastic pollution is a serious threat to sea life."] },
            { cells: ["Надежда", "I hope (that)… / Hopefully, …", "I hope we will find a solution."], audio: ["I hope we will find a solution."] },
            { cells: ["Шанс", "There is still a chance to…", "There is still a chance to change things."], audio: ["There is still a chance to change things."] },
            { cells: ["Уверенность", "I believe… / I'm sure…", "I believe young people can make a difference."], audio: ["I believe young people can make a difference."] },
          ],
        ),
        note(
          "I'm worried about + существительное или V-ing: I'm worried about air pollution / about losing forests. I hope + Present Simple или will: I hope we find a solution. / I hope we will find a solution. «Ещё не всё потеряно» — There is still a chance to change things.",
        ),
        list([
          "I'm worried about the climate. — Я обеспокоен(а) климатом.",
          "I'm concerned about the amount of plastic in the oceans. — Я тревожусь из-за количества пластика в океанах.",
          "I hope we will find a solution. — Надеюсь, мы найдём решение.",
          "There is still a chance to change things. — Ещё есть шанс всё изменить.",
          "I believe that small actions can make a big difference. — Я верю, что небольшие действия могут многое изменить.",
          "Hopefully, future generations will live on a cleaner planet. — Надеюсь, будущие поколения будут жить на более чистой планете.",
        ]),
        quiz(
          [
            q("I'm worried ___ the amount of plastic in the oceans.", ["about", "of", "for", "at"], 0, "Устойчивое выражение: be worried about something — беспокоиться о чём-либо."),
            q("There is still a ___ to change things if we act together.", ["chance", "threat", "shortage", "policy"], 0, "There is still a chance to… — «ещё есть шанс…» (надежда)."),
            q("Which sentence expresses hope about the future of the planet?", ["I hope future generations will live on a cleaner planet.", "I'm worried about the climate crisis.", "The drought destroyed most of the crops.", "Plastic waste is a serious threat to sea life."], 0, "I hope… — фраза надежды; остальные выражают обеспокоенность и описывают проблему."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Обеспокоенность и надежда",
          "write",
          "~3 мин",
          "Напиши 4 предложения о своём отношении к будущему планеты: 2 предложения об обеспокоенности и 2 — о надежде. Используй I'm worried about…, I'm concerned about…, I hope…, There is still a chance to…",
          { answer: "Образец: I'm worried about climate change and the amount of plastic in the oceans. I'm also concerned about air pollution in big cities. However, I hope we will find a solution to these problems. There is still a chance to change things if everyone takes action." },
        ),
        task(
          "speak-1",
          "Тревога и надежда",
          "speak",
          "~2 мин",
          "Выскажи вслух своё отношение к будущему планеты: что тебя беспокоит и на что ты надеешься. Используй фразы из урока.",
          { audio: ["I'm worried about the climate crisis.", "I'm concerned about air pollution in big cities.", "There is still a chance to change things.", "I hope we will find a solution together."] },
        ),
        task(
          "listen-1",
          "Обеспокоенность или надежда?",
          "listen",
          "~2 мин",
          "Послушай предложения и скажи, выражает каждое из них обеспокоенность (concern) или надежду (hope).",
          { audio: ["I'm really worried about the amount of plastic in the ocean.", "I hope our children will live on a greener planet.", "There is still a chance to change things if we act now.", "It is getting worse, and some small islands might disappear."], answer: "1. Обеспокоенность (I'm really worried about…).\n2. Надежда (I hope…).\n3. Надежда (There is still a chance…).\n4. Обеспокоенность (It is getting worse…; …might disappear)." },
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-08",
      title: "Пишем эссе-призыв «Что мы можем сделать для планеты»",
      summary: "Собираем эссе из 6–7 предложений: проблема, призыв с should и must, примеры, условие с if и вывод с надеждой.",
      blocks: [
        p(
          "Эссе-призыв «Что мы можем сделать для планеты» — это 6–7 предложений: 1) проблема (наша планета в опасности); 2) что мы должны делать (should / must); 3) примеры действий (use less plastic, save energy, plant trees); 4) условное предложение (If everyone helps, we will make a difference); 5) личная ответственность и вывод.",
        ),
        table(
          ["Часть эссе", "Полезные фразы", "Пример"],
          [
            { cells: ["Вступление", "Our planet is in danger. / …is a serious threat to…", "Our planet is in danger because of climate change."], audio: ["Our planet is in danger because of climate change."] },
            { cells: ["Призыв", "We should… / Governments must…", "We should use less plastic and save energy."], audio: ["We should use less plastic and save energy."] },
            { cells: ["Примеры", "For example, … / such as …", "For example, we can plant trees and recycle more."], audio: ["For example, we can plant trees and recycle more."] },
            { cells: ["Условие", "If we…, we will…", "If everyone helps, we will make a difference."], audio: ["If everyone helps, we will make a difference."] },
            { cells: ["Личный пример", "I'm going to… / I will…", "I'm going to use less packaging."], audio: ["I'm going to use less packaging."] },
            { cells: ["Вывод", "All in all, … / There is still a chance to…", "There is still a chance to change things."], audio: ["There is still a chance to change things."] },
          ],
        ),
        note(
          "Связки для эссе: First of all, … / Secondly, … / For example, … / However, … / All in all, … Не забывай про условие: после if — Present Simple (If everyone helps, we will make a difference). Используй should и must для призыва, will — для последствий и обещаний.",
        ),
        list(
          [
            "1. Вступление: Our planet is in danger. / The Earth is facing a climate crisis.",
            "2. Призыв: We should use less plastic and save energy. / Governments must cut emissions.",
            "3. Примеры действий: We can plant trees, use public transport and recycle more.",
            "4. Условие и последствие: If everyone helps, we will make a difference.",
            "5. Личная ответственность: I'm going to start from myself: I will use less packaging and save water.",
            "6. Вывод с надеждой: There is still a chance to change things. / If we act now, our children will live on a greener planet.",
          ],
          true,
        ),
        quiz(
          [
            q("If everyone ___, we will make a difference.", ["helps", "will help", "helped", "is helping"], 0, "В first conditional после if — Present Simple: If everyone helps…"),
            q("Which sentence is the best to start an essay «What we can do for the planet»?", ["Our planet is in danger, and we must act now.", "I went to the park with my friends yesterday.", "In my opinion, this film is overrated.", "My favourite subject is physics."], 0, "«Our planet is in danger, and we must act now» — сильное вступление с описанием проблемы и призывом к действию."),
            q("We should use less plastic ___ it is a serious threat to sea life.", ["because", "so", "that", "which"], 0, "Причина вводится союзом because: We should… because it is a threat."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе-призыв",
          "write",
          "~6 мин",
          "Напиши короткое эссе-призыв «Что мы можем сделать для планеты» (6–7 предложений) по плану: проблема → что должны делать люди и правительства (should / must) → примеры действий → условное предложение с if → личный пример → вывод с надеждой.",
          { answer: "Образец: Our planet is in danger. Every year there are more droughts, floods and wildfires, and plastic waste is a serious threat to sea life. We should use less plastic, save energy and plant more trees. Governments must cut emissions and invest in green energy. For example, we can use public transport or cycle to school instead of asking our parents to drive us. If everyone helps, we will make a difference. I'm going to start from myself: I will use less packaging and save water. There is still a chance to change things if we act now." },
        ),
        task(
          "speak-1",
          "Прочитай эссе как призыв",
          "speak",
          "~3 мин",
          "Прочитай эссе вслух как призыв к одноклассникам: выделяй голосом should, must и if. Затем перескажи его по памяти в 4–5 предложениях.",
          { audio: ["Our planet is in danger.", "We should use less plastic and save energy.", "Governments must cut emissions.", "If everyone helps, we will make a difference.", "There is still a chance to change things."] },
        ),
        task(
          "teacher-1",
          "Проверь эссе с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи эссе преподавателю. Проверьте вместе: структуру из 6–7 предложений, правильное употребление should / must, условные предложения с if (без will после if), наличие примеров и связок, отсутствие повторов.",
        ),
      ],
    },
    {
      itemId: "b1b-planet-future-09",
      title: "Планета через 50 лет: рассказ",
      summary: "Готовим рассказ из 5–6 предложений о планете через 50 лет с will, might, hope и условными предложениями.",
      blocks: [
        p(
          "Рассказ «Какой я вижу планету через 50 лет» — это 5–6 предложений с прогнозами и мечтами. Используем will, might, hope, I would like… и лексику урока: green energy, electric cars, emissions, sea level, climate.",
        ),
        table(
          ["Фраза", "Пример", "Комментарий"],
          [
            { cells: ["In fifty years, …", "In fifty years, our cities will be greener.", "начало рассказа"], audio: ["In fifty years, our cities will be greener."] },
            { cells: ["I hope…", "I hope people will use only clean energy.", "надежда"], audio: ["I hope people will use only clean energy."] },
            { cells: ["People might…", "People might travel by electric trains.", "возможность"], audio: ["People might travel by electric trains."] },
            { cells: ["If we…, there will…", "If we protect the oceans, there will be more fish.", "условие"], audio: ["If we protect the oceans, there will be more fish."] },
            { cells: ["…will be powered by…", "Houses will be powered by solar panels.", "пассив"], audio: ["Houses will be powered by solar panels."] },
            { cells: ["I'm going to…", "I'm going to use less plastic.", "личный план"], audio: ["I'm going to use less plastic."] },
          ],
        ),
        note(
          "В таком рассказе важно балансировать прогнозы с will (уверенность), might (возможность) и hope (надежда). Не забывай про if: If we cut emissions, the air will become cleaner. Для описания будущих планов также подходит be going to: Our town is going to build more bike lanes.",
        ),
        list(
          [
            "1. Общее впечатление: In fifty years, I hope our planet will be greener and cleaner.",
            "2. Города и транспорт: People might travel by electric trains and use only green energy.",
            "3. Природа: If we protect the oceans now, there will be more fish and clean beaches.",
            "4. Технологии: Houses will be powered by solar panels, and robots might do the housework.",
            "5. Что может пойти не так: If we don't cut emissions, the sea level will rise and some cities will be flooded.",
            "6. Мой вклад и вывод: I'm going to do my best to make this future real.",
          ],
          true,
        ),
        quiz(
          [
            q("In fifty years, people ___ travel to work in flying electric cars.", ["might", "maybe", "are", "have"], 0, "Might + инфинитив выражает возможность: might travel."),
            q("If we protect the oceans now, there ___ more fish in the future.", ["will be", "would be", "is", "was"], 0, "First conditional: If + Present Simple, will + инфинитив → there will be…"),
            q("Which sentence is the best ending for a story about the planet in 50 years?", ["I'm going to do my best to make this green future real.", "The weather was nice yesterday, so we went to the beach.", "In conclusion, I like reading science fiction books.", "Once upon a time, there was a small planet."], 0, "I'm going to do my best… — личный план и логичное завершение рассказа о будущем."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Моя планета через 50 лет",
          "write",
          "~5 мин",
          "Напиши рассказ «Какой я вижу планету через 50 лет» (5–6 предложений). Используй will, might, to hope, if… и лексику урока (green energy, electric cars, emissions, sea level).",
          { answer: "Образец: In fifty years, I hope our planet will be greener and cleaner. People might travel by electric trains and use only green energy. Houses will be powered by solar panels, and robots might do most of the housework. If we cut emissions now, the air will be cleaner and the sea level will stop rising. However, if we don't change our habits, some cities might be flooded. I'm going to do my best to make this green future real." },
        ),
        task(
          "speak-1",
          "Расскажи, какой ты видишь планету через 50 лет",
          "speak",
          "~3 мин",
          "Расскажи свой рассказ о планете через 50 лет вслух, не подглядывая в текст. Используй will, might и не меньше двух фраз о надежде (I hope…, There is still a chance…).",
          { audio: ["In fifty years, I hope our planet will be greener.", "People might travel by electric trains.", "If we cut emissions, the air will be cleaner.", "I'm going to do my best to make this future real."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи рассказ о планете через 50 лет по памяти. Через 3 дня запиши новую версию, изменив два прогноза (например, про транспорт и природу) и добавив ещё одно условное предложение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
