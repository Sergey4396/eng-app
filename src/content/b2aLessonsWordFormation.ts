// Урок B2.1 · Тема «Словообразование: приставки и суффиксы» (word-formation).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const WORD_FORMATION_LESSON: CourseLesson = {
  slug: "word-formation",
  title: "Словообразование: приставки и суффиксы",
  subtitle:
    "Учимся образовывать новые слова с помощью суффиксов и приставок: существительные, прилагательные, наречия и глаголы, отрицательные приставки, сложные слова и определение части речи.",
  sections: [
    {
      itemId: "b2a-word-formation-01",
      title: "Существительные с суффиксами -tion, -ment, -ness, -ity, -ance/-ence",
      summary: "Учимся образовывать существительные от глаголов и прилагательных и не путать суффиксы -ance/-ence и -ant/-ent.",
      blocks: [
        p(
          "Суффикс (suffix) стоит в конце слова и чаще всего меняет часть речи. Чтобы получить существительное, используем -tion/-sion, -ment, -ness, -ity, -ance/-ence, -al: reduce → reduction, improve → improvement, happy → happiness, generous → generosity, independent → independence, refuse → refusal. Зная глагол или прилагательное, ты почти всегда можешь образовать существительное.",
        ),
        table(
          ["Суффикс", "От чего образуется", "Примеры", "Комментарий"],
          [
            {
              cells: ["-tion / -sion", "глагол → существительное", "reduce → reduction, decide → decision, invent → invention"],
              audio: ["reduction", "decision", "invention"],
            },
            {
              cells: ["-ment", "глагол → существительное", "improve → improvement, commit → commitment, develop → development"],
              audio: ["improvement", "commitment", "development"],
            },
            {
              cells: ["-ness", "прилагательное → существительное", "happy → happiness, lonely → loneliness, kind → kindness"],
              audio: ["happiness", "loneliness", "kindness"],
            },
            {
              cells: ["-ity", "прилагательное → существительное", "generous → generosity, flexible → flexibility, able → ability"],
              audio: ["generosity", "flexibility", "ability"],
            },
            {
              cells: ["-ance / -ence", "прилагательное / глагол → существительное", "independent → independence, patient → patience, differ → difference"],
              audio: ["independence", "patience", "difference"],
            },
            {
              cells: ["-al", "глагол → существительное", "refuse → refusal, approve → approval, arrive → arrival"],
              audio: ["refusal", "approval", "arrival"],
            },
          ],
        ),
        note(
          "Типичные ошибки: 1) лишняя буква: *developement → development, *happines → happiness (две s); 2) существительное с -ence, а прилагательное с -ent: independence — independent, patience — patient, difference — different; 3) в commitment удваивается t: commit + ment; 4) после артикля и прилагательного нужно существительное: a clear improvement, her independence. Проверяй себя вопросом: «Что?» — значит, существительное.",
        ),
        list([
          "reduce → reduction: The shop is offering a ten per cent reduction on all winter coats. — Магазин предлагает скидку десять процентов на все зимние пальто.",
          "improve → improvement: There has been a clear improvement in his English since September. — С сентября в его английском явно заметно улучшение.",
          "commit → commitment: Learning a language takes time and commitment. — Изучение языка требует времени и приверженности.",
          "happy → happiness: For many people, happiness means spending time with family. — Для многих счастье — это время, проведённое с семьёй.",
          "generous → generosity: Thank you for your generosity — the trip was unforgettable. — Спасибо за вашу щедрость — поездка была незабываемой.",
          "independent → independence: Living alone taught me independence and responsibility. — Жизнь одному научила меня независимости и ответственности.",
          "patient → patience: Teaching young children requires a lot of patience. — Обучение маленьких детей требует большого терпения.",
        ]),
        quiz(
          [
            q(
              "There has been a clear ___ in his English since he started reading every day.",
              ["improvement", "improve", "improving", "improved"],
              0,
              "improve → improvement: a clear improvement in something.",
            ),
            q(
              "Living alone taught her ___ and responsibility.",
              ["independence", "independent", "independently", "independant"],
              0,
              "independent → independence (существительное с -ence).",
            ),
            q(
              "Thank you for your ___ — the trip was unforgettable.",
              ["generosity", "generous", "generously", "generousness"],
              0,
              "generous → generosity: благодарность за щедрость.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй существительное",
          "write",
          "~2 мин",
          "Образуй существительные от данных слов:\n1. improve → ___\n2. commit → ___\n3. happy → ___\n4. generous → ___\n5. independent → ___\n6. patient → ___\n7. refuse → ___\n8. reduce → ___",
          {
            answer:
              "1. improvement\n2. commitment\n3. happiness\n4. generosity\n5. independence\n6. patience\n7. refusal\n8. reduction",
          },
        ),
        task(
          "speak-1",
          "Существительное + пример",
          "speak",
          "~2 мин",
          "Образуй вслух существительные от слов improve, commit, happy, generous, independent, patient и составь с каждым короткое предложение.",
          {
            audio: [
              "There has been a clear improvement in my English.",
              "Learning a language takes time and commitment.",
              "Happiness means spending time with family.",
              "Thank you for your generosity.",
              "Living alone taught me independence.",
              "Teaching young children requires a lot of patience.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка в словообразовании. Исправь её:\n1. There has been a clear improve in his English.\n2. Thank you for your generous.\n3. She values her independance.\n4. Developement of new technologies takes time.\n5. Teaching kids requires a lot of patient.",
          {
            answer:
              "1. There has been a clear improvement in his English.\n2. Thank you for your generosity.\n3. She values her independence.\n4. Development of new technologies takes time.\n5. Teaching kids requires a lot of patience.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-02",
      title: "Прилагательные с суффиксами -ful, -less, -able, -ive, -ous, -al, -ic",
      summary: "Учимся образовывать прилагательные и понимать значение суффиксов -ful, -less, -able, -ive, -ous, -al, -ic.",
      blocks: [
        p(
          "Суффиксы прилагательных помогают понять, каким признаком обладает предмет или человек: harm → harmful, hope → hopeless, afford → affordable, impress → impressive, caution → cautious, nature → natural, drama → dramatic. Суффикс не только образует новое слово, но и подсказывает часть речи: увидев -ful, -less, -able, -ive, -ous, -al или -ic, ты почти наверняка имеешь дело с прилагательным.",
        ),
        table(
          ["Суффикс", "Значение", "Примеры", "Пример в предложении"],
          [
            {
              cells: ["-ful", "«полный чего-то»", "harm → harmful, meaning → meaningful, care → careful", "Too much sugar is harmful to your health."],
              audio: ["harmful", "Too much sugar is harmful to your health."],
            },
            {
              cells: ["-less", "«без чего-то»", "hope → hopeless, care → careless, end → endless", "I'm hopeless at remembering phone numbers."],
              audio: ["hopeless", "I'm hopeless at remembering phone numbers."],
            },
            {
              cells: ["-able / -ible", "«который можно…»", "afford → affordable, believe → believable, flex → flexible", "The city needs more affordable housing."],
              audio: ["affordable", "The city needs more affordable housing."],
            },
            {
              cells: ["-ive", "«склонный к…»", "impress → impressive, create → creative, act → active", "Her performance at the concert was really impressive."],
              audio: ["impressive", "Her performance at the concert was really impressive."],
            },
            {
              cells: ["-ous", "«обладающий качеством»", "caution → cautious, fame → famous, danger → dangerous", "Investors are cautious about putting money into new projects."],
              audio: ["cautious", "Investors are cautious about putting money into new projects."],
            },
            {
              cells: ["-al", "«относящийся к…»", "nature → natural, tradition → traditional, music → musical", "It's only natural to feel nervous before an exam."],
              audio: ["natural", "It's only natural to feel nervous before an exam."],
            },
            {
              cells: ["-ic", "«связанный с…»", "drama → dramatic, science → scientific, history → historic", "There has been a dramatic increase in electric cars."],
              audio: ["dramatic", "There has been a dramatic increase in electric cars."],
            },
          ],
        ),
        note(
          "Ошибки: *carefull (одна l) → careful; *beautifull → beautiful; harmless — «безвредный», а не «вредный» (harmful); impressing — «производящий впечатление сейчас», а «впечатляющий» — impressive. Не путай: sensible — разумный, sensitive — чувствительный; impressive — впечатляющий, impression — впечатление. У прилагательных на -ic наречие образуется с -ally: dramatic → dramatically, scientific → scientifically.",
        ),
        list([
          "harm → harmful: Too much sugar is harmful to your health. — Слишком много сахара вредно для здоровья.",
          "hope → hopeless: I'm hopeless at remembering phone numbers. — Я безнадёжен в запоминании телефонных номеров.",
          "afford → affordable: The city needs more affordable housing for young families. — Городу нужно больше доступного жилья для молодых семей.",
          "impress → impressive: Her performance at the concert was really impressive. — Её выступление на концерте было действительно впечатляющим.",
          "caution → cautious: Investors are cautious about putting money into new projects. — Инвесторы осторожно вкладывают деньги в новые проекты.",
          "drama → dramatic: There has been a dramatic increase in the number of electric cars. — Число электромобилей резко выросло.",
        ]),
        quiz(
          [
            q(
              "Too much sugar is ___ to your health.",
              ["harmful", "harmless", "careless", "hopeless"],
              0,
              "harm + -ful = harmful — вредный. harmless — безвредный.",
            ),
            q(
              "The city needs more ___ housing for young families.",
              ["affordable", "afford", "affording", "affordably"],
              0,
              "afford + -able = affordable — доступный по цене.",
            ),
            q(
              "Her performance at the concert was really ___.",
              ["impressive", "impression", "impress", "impressed"],
              0,
              "impress + -ive = impressive — впечатляющий.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй прилагательное",
          "write",
          "~2 мин",
          "Образуй прилагательные с помощью суффиксов -ful, -less, -able, -ive, -ous, -al, -ic:\n1. harm → ___\n2. hope → ___\n3. afford → ___\n4. impress → ___\n5. caution → ___\n6. drama → ___\n7. nature → ___\n8. care → ___ (осторожный) / ___ (беспечный)",
          {
            answer:
              "1. harmful\n2. hopeless\n3. affordable\n4. impressive\n5. cautious\n6. dramatic\n7. natural\n8. careful / careless",
          },
        ),
        task(
          "speak-1",
          "Опиши с суффиксами",
          "speak",
          "~2 мин",
          "Опиши вслух пять вещей или людей, используя прилагательные harmful, hopeless, affordable, impressive, cautious, dramatic.",
          {
            audio: [
              "Too much salt is harmful to your health.",
              "I'm hopeless at remembering names.",
              "The city needs more affordable flats.",
              "Her speech was really impressive.",
              "Investors are cautious about new projects.",
              "There has been a dramatic change in the weather.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. Too much salt is harmfull to your health.\n2. I'm hopless at remembering names.\n3. Her speech was very impress.\n4. Investors are cautious about new projects.\n5. The city needs more affordably housing.",
          {
            answer:
              "1. Too much salt is harmful to your health.\n2. I'm hopeless at remembering names.\n3. Her speech was very impressive.\n4. Верно (Investors are cautious about new projects).\n5. The city needs more affordable housing.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-03",
      title: "Наречия и глаголы с суффиксами -ly, -ise/-ize, -en",
      summary: "Образуем наречия с -ly и глаголы с -ise/-ize и -en, повторяем правила написания и ударения.",
      blocks: [
        p(
          "Наречия чаще всего образуются от прилагательных с помощью -ly: deliberate → deliberately, quick → quickly, careful → carefully. Глаголы — с помощью -ise/-ize («делать каким-то»): modern → modernise, или -en («становиться каким-то»): strength → strengthen, wide → widen, deep → deepen. При этом написание и ударение могут меняться: happy → happily (y → i), strength /streŋθ/ → strengthen /ˈstreŋθn/ (g не читается).",
        ),
        table(
          ["Суффикс", "Что делает", "Примеры", "Пример в предложении"],
          [
            {
              cells: ["-ly", "прилагательное → наречие", "deliberate → deliberately, careful → carefully, sudden → suddenly", "I'm sure he didn't break the window deliberately."],
              audio: ["deliberately", "I'm sure he didn't break the window deliberately."],
            },
            {
              cells: ["-ly (y → i)", "после согласной", "happy → happily, easy → easily, angry → angrily", "She smiled happily at the news."],
              audio: ["happily", "She smiled happily at the news."],
            },
            {
              cells: ["-ise / -ize", "существительное / прилагательное → глагол", "modern → modernise, summary → summarise, character → characterise", "The company is planning to modernise its old factory."],
              audio: ["modernise", "The company is planning to modernise its old factory."],
            },
            {
              cells: ["-en", "прилагательное / существительное → глагол", "strength → strengthen, wide → widen, deep → deepen, weak → weaken", "Regular exercise strengthens the heart and lungs."],
              audio: ["strengthen", "Regular exercise strengthens the heart and lungs."],
            },
            {
              cells: ["-en", "короткое прилагательное → глагол", "short → shorten, sharp → sharpen, bright → brighten", "Could you sharpen this pencil, please?"],
              audio: ["sharpen", "Could you sharpen this pencil, please?"],
            },
          ],
        ),
        note(
          "Полезные правила: 1) если прилагательное заканчивается на -y после согласной, y меняется на i: happy → happily, easy → easily; 2) если на -le, конечная e переходит в y: simple → simply, possible → possibly; 3) если на -ic, добавляем -ally: dramatic → dramatically, automatic → automatically; 4) у прилагательных friendly, lovely, lonely наречия на -ly нет — нужны обороты in a friendly way, in a lovely way. И не путай: hard — hard (усердно), hardly — едва; late — late (поздно), lately — в последнее время.",
        ),
        list([
          "deliberate → deliberately: I'm sure he didn't break the window deliberately. — Я уверен, он разбил окно не намеренно.",
          "modern → modernise: The company is planning to modernise its old factory. — Компания планирует модернизировать свою старую фабрику.",
          "strength → strengthen: Regular exercise strengthens the heart and lungs. — Регулярные упражнения укрепляют сердце и лёгкие.",
          "wide → widen: The government plans to widen the road to reduce traffic jams. — Правительство планирует расширить дорогу, чтобы уменьшить пробки.",
          "deep → deepen: The book helped me deepen my knowledge of history. — Книга помогла мне углубить знания по истории.",
          "easy → easily: She passed the exam easily. — Она легко сдала экзамен.",
        ]),
        quiz(
          [
            q(
              "I'm sure he didn't break the window ___ — it was just an accident.",
              ["deliberately", "deliberate", "deliberation", "deliberated"],
              0,
              "deliberate + -ly = deliberately — намеренно.",
            ),
            q(
              "The company is planning to ___ its old factory with new equipment.",
              ["modernise", "modern", "modernly", "modernisation"],
              0,
              "modern + -ise = modernise — модернизировать.",
            ),
            q(
              "Regular exercise ___ the heart and lungs.",
              ["strengthens", "strength", "strong", "strongly"],
              0,
              "strength + -en = strengthen — укреплять; he/she/it strengthens.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй наречие или глагол",
          "write",
          "~2 мин",
          "Образуй нужную форму:\n1. deliberate → ___ (наречие)\n2. happy → ___ (наречие)\n3. simple → ___ (наречие)\n4. dramatic → ___ (наречие)\n5. modern → ___ (глагол)\n6. strength → ___ (глагол)\n7. wide → ___ (глагол)\n8. deep → ___ (глагол)",
          {
            answer:
              "1. deliberately\n2. happily\n3. simply\n4. dramatically\n5. modernise\n6. strengthen\n7. widen\n8. deepen",
          },
        ),
        task(
          "speak-1",
          "Словообразование в действии",
          "speak",
          "~2 мин",
          "Составь вслух пять предложений со словами deliberately, modernise, strengthen, widen, deepen.",
          {
            audio: [
              "He deliberately ignored my message.",
              "The school wants to modernise its computer room.",
              "Sports help to strengthen the immune system.",
              "The city plans to widen the main street.",
              "Travelling helps to deepen your understanding of other cultures.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. She smiled happy at the news.\n2. The company wants to modernise its factory.\n3. He did it deliberate.\n4. Regular exercise strongens the heart.\n5. The book helped me to deep my knowledge.",
          {
            answer:
              "1. She smiled happily at the news.\n2. Верно (The company wants to modernise its factory).\n3. He did it deliberately.\n4. Regular exercise strengthens the heart.\n5. The book helped me to deepen my knowledge.",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-04",
      title: "Отрицательные приставки: un-, in-/im-/ir-/il-, dis-, mis-, non-",
      summary: "Учимся выбирать отрицательную приставку и не путать её с суффиксами: un-, im-, ir-, il-, dis-, mis-, non-.",
      blocks: [
        p(
          "Отрицательные приставки (negative prefixes) меняют значение слова на противоположное, но не меняют часть речи. Самая частая — un-: happy → unhappy, fair → unfair, comfortable → uncomfortable. Приставка in- перед p, b, m превращается в im- (possible → impossible, mature → immature), перед r — в ir- (regular → irregular, responsible → irresponsible), перед l — в il- (legal → illegal, logical → illogical). Приставки dis- и mis- часто образуют глаголы и существительные: agree → disagree, approve → disapproval, lead → mislead.",
        ),
        table(
          ["Приставка", "Когда используется", "Примеры", "Пример в предложении"],
          [
            {
              cells: ["un-", "самый частый вариант", "happy → unhappy, fair → unfair, reasonable → unreasonable", "It's unfair to blame her for everything."],
              audio: ["unfair", "It's unfair to blame her for everything."],
            },
            {
              cells: ["im-", "перед p, b, m", "possible → impossible, polite → impolite, mature → immature", "It's impossible to finish this task today."],
              audio: ["impossible", "It's impossible to finish this task today."],
            },
            {
              cells: ["ir-", "перед r", "regular → irregular, responsible → irresponsible, relevant → irrelevant", "Your question is irrelevant to our discussion."],
              audio: ["irrelevant", "Your question is irrelevant to our discussion."],
            },
            {
              cells: ["il-", "перед l", "legal → illegal, logical → illogical, literate → illiterate", "It is illegal to park here."],
              audio: ["illegal", "It is illegal to park here."],
            },
            {
              cells: ["dis-", "часто с глаголами и существительными", "agree → disagree, approve → disapproval, appear → disappear", "She looked at my tattoo with clear disapproval."],
              audio: ["disapproval", "She looked at my tattoo with clear disapproval."],
            },
            {
              cells: ["mis-", "«неправильно, ошибочно»", "lead → mislead, judge → misjudge, behave → misbehave", "The advertisement was designed to mislead customers."],
              audio: ["mislead", "The advertisement was designed to mislead customers."],
            },
            {
              cells: ["non-", "«не относящийся к…»", "non-fiction, non-stop, non-smoker, non-existent", "The film is based on a non-fiction book."],
              audio: ["non-fiction", "The film is based on a non-fiction book."],
            },
          ],
        ),
        note(
          "Правило-подсказка для in-: im- перед p, b, m (impossible, immature, imbalance); ir- перед r (irregular, irresponsible); il- перед l (illegal, illogical). Но есть слова, которые надо просто запомнить: dishonest, dislike, disagree (dis-), unable, unusual, unnecessary (un-), inexpensive (in-). mis- — «неправильно»: mislead, misunderstand, misjudge, misbehave; non- — «не совсем тот»: non-stop, non-fiction, non-smoker. Приставка НЕ меняет часть речи: happy (прил.) → unhappy (прил.).",
        ),
        list([
          "It's unfair to blame her for everything. — Несправедливо винить её во всём.",
          "Your question is irrelevant to our discussion. — Твой вопрос не имеет отношения к нашей дискуссии.",
          "It is illegal to park here. — Здесь нелегально парковаться.",
          "The advertisement was designed to mislead customers. — Реклама была рассчитана на то, чтобы ввести покупателей в заблуждение.",
          "His inability to admit mistakes annoys his colleagues. — Его неспособность признавать ошибки раздражает коллег.",
          "She looked at my new tattoo with clear disapproval. — Она с явным неодобрением посмотрела на мою новую татуировку.",
        ]),
        quiz(
          [
            q(
              "It's ___ to park right in front of the hospital entrance — there's a 'No parking' sign.",
              ["illegal", "unlegal", "inlegal", "dislegal"],
              0,
              "legal → illegal (il- перед l).",
            ),
            q(
              "The advertisement was designed to ___ customers about the real price.",
              ["mislead", "unlead", "dislead", "nonlead"],
              0,
              "mis- + lead = mislead — вводить в заблуждение.",
            ),
            q(
              "Your question is ___ to our discussion — we are talking about something completely different.",
              ["irrelevant", "unrelevant", "inrelevant", "disrelevant"],
              0,
              "relevant → irrelevant (ir- перед r).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Выбери приставку",
          "write",
          "~2 мин",
          "Добавь правильную отрицательную приставку (un-, im-, ir-, il-, dis-, mis-, non-):\n1. ___possible\n2. ___regular\n3. ___legal\n4. ___happy\n5. ___approval\n6. ___lead\n7. ___stop\n8. ___fair",
          {
            answer:
              "1. impossible\n2. irregular\n3. illegal\n4. unhappy\n5. disapproval\n6. mislead\n7. non-stop\n8. unfair",
          },
        ),
        task(
          "speak-1",
          "Противоположности",
          "speak",
          "~3 мин",
          "Назови вслух противоположности к словам possible, regular, legal, happy, approval, lead, fair и составь с каждой по короткому предложению.",
          {
            audio: [
              "It's impossible to finish this task today.",
              "His working hours are very irregular.",
              "It is illegal to drive without a licence.",
              "I'm unhappy with the result.",
              "She showed her disapproval with a look.",
              "Don't mislead people about your experience.",
              "It's unfair to judge people by their clothes.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь приставки",
          "check",
          "~2 мин",
          "В каждом слове приставка выбрана неверно. Исправь:\n1. inpossible\n2. unregular\n3. imlegal\n4. misagree\n5. unpossible",
          {
            answer:
              "1. impossible (im- перед p)\n2. irregular (ir- перед r)\n3. illegal (il- перед l)\n4. disagree (dis-)\n5. impossible (im- перед p)",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-05",
      title: "Приставки over-, under-, re-, pre-: слишком, недостаточно, снова, заранее",
      summary: "Разбираем значение приставок over-, under-, re-, pre- и других (post-, self-) и учимся отличать их от отрицательных.",
      blocks: [
        p(
          "Приставки over-, under-, re-, pre- меняют не часть речи, а значение слова. over- — «слишком, сверх»: overwork, overcharge, overestimate; under- — «недостаточно, ниже нормы»: underestimate, underpaid, undercooked; re- — «снова, заново»: rewrite, reconsider, rebuild; pre- — «до, заранее»: preview, preheat, preschool. Сравни: charge — брать плату, overcharge — брать лишнее; estimate — оценивать, underestimate — недооценивать.",
        ),
        table(
          ["Приставка", "Значение", "Примеры", "Пример в предложении"],
          [
            {
              cells: ["over-", "слишком, сверх", "overcharge, overestimate, overwork, overcooked", "That taxi driver overcharged us by twenty pounds."],
              audio: ["overcharged", "That taxi driver overcharged us by twenty pounds."],
            },
            {
              cells: ["under-", "недостаточно, ниже нормы", "underestimate, underpaid, undercooked", "Never underestimate the power of a good night's sleep."],
              audio: ["underestimate", "Never underestimate the power of a good night's sleep."],
            },
            {
              cells: ["re-", "снова, заново", "rewrite, reconsider, rebuild, retell", "I hope you will reconsider your decision."],
              audio: ["reconsider", "I hope you will reconsider your decision."],
            },
            {
              cells: ["pre-", "до, заранее", "preview, preheat, pre-order, preschool", "You can preview the photos before you buy them."],
              audio: ["preview", "You can preview the photos before you buy them."],
            },
            {
              cells: ["post-", "после", "postwar, postgraduate, postpone", "She is doing a postgraduate course in law."],
              audio: ["postgraduate", "She is doing a postgraduate course in law."],
            },
            {
              cells: ["self-", "сам, самостоятельно", "self-confident, self-employed, self-service", "He is self-employed and works from home."],
              audio: ["self-employed", "He is self-employed and works from home."],
            },
          ],
        ),
        note(
          "Не путай пары: overcharge — взять лишнее, undercharge — взять меньше, чем нужно; overestimate — переоценить, underestimate — недооценить. Слова с re- обычно пишутся слитно: rewrite, rebuild, reconsider, но некоторые глаголы в значении «снова» можно писать через дефис: re-read, re-enter. Ударение в длинных словах с приставками падает на корень или на приставку: ˌoverˈcharge, ˌunderˈestɪmeɪt, ˌriːkənˈsɪdə.",
        ),
        list([
          "That taxi driver overcharged us by twenty pounds. — Тот таксист взял с нас на двадцать фунтов больше.",
          "Never underestimate the power of a good night's sleep. — Никогда не недооценивайте силу хорошего ночного сна.",
          "I hope you will reconsider your decision to leave the team. — Надеюсь, ты пересмотришь своё решение уйти из команды.",
          "You can preview the photos before you buy them. — Ты можешь предварительно просмотреть фотографии перед покупкой.",
          "The chicken was overcooked and completely dry. — Курица была пережарена и совсем сухая.",
          "He is self-employed and works from home. — Он работает на себя и трудится из дома.",
        ]),
        quiz(
          [
            q(
              "That taxi driver ___ us by twenty pounds — the normal fare is only ten!",
              ["overcharged", "undercharged", "recharged", "precharged"],
              0,
              "over- + charge = overcharge — взять лишнюю плату.",
            ),
            q(
              "Never ___ the power of a good night's sleep.",
              ["underestimate", "overestimate", "reconsider", "preview"],
              0,
              "under- + estimate = underestimate — недооценивать.",
            ),
            q(
              "I hope you will ___ your decision to leave the team.",
              ["reconsider", "overcharge", "underestimate", "preview"],
              0,
              "re- + consider = reconsider — пересмотреть, обдумать заново.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь приставку",
          "write",
          "~2 мин",
          "Добавь приставку over-, under-, re-, pre- или post-:\n1. ___charge (взять лишнее)\n2. ___estimate (недооценить)\n3. ___consider (пересмотреть)\n4. ___view (предварительно просмотреть)\n5. ___cooked (пережаренный)\n6. ___graduate (последипломный)\n7. ___work (переработать, устать от работы)",
          {
            answer:
              "1. overcharge\n2. underestimate\n3. reconsider\n4. preview\n5. overcooked\n6. postgraduate\n7. overwork",
          },
        ),
        task(
          "speak-1",
          "Скажи иначе",
          "speak",
          "~2 мин",
          "Замени выделенные слова словом с приставкой и произнеси предложение целиком:\n1) The taxi driver took too much money from us.\n2) I need to write my essay again.\n3) Don't think your opponent is weaker than you.\n4) You can watch the trailer before the film.",
          {
            audio: [
              "The taxi driver overcharged us.",
              "I need to rewrite my essay.",
              "Don't underestimate your opponent.",
              "You can preview the trailer before the film.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка в выборе приставки. Исправь их; если предложение уже верное, напиши «верно».\n1. The chicken was undercooked and completely dry.\n2. The taxi driver undercharged us — we paid twice the normal price!\n3. I hope you will reconsider your decision.\n4. You can pre-view the photos before you buy them.\n5. She wants to rebuild the old house.",
          {
            answer:
              "1. The chicken was overcooked and completely dry.\n2. The taxi driver overcharged us — we paid twice the normal price!\n3. Верно (I hope you will reconsider your decision).\n4. You can preview the photos before you buy them.\n5. Верно (She wants to rebuild the old house).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-06",
      title: "Сложные прилагательные и существительные: well-known, warm-hearted, part-time",
      summary: "Учимся образовывать сложные слова (compound words) и правильно писать их через дефис.",
      blocks: [
        p(
          "Сложные слова (compound words) состоят из двух основ. Сложные существительные (compound nouns) — это, например, bus stop, swimming pool, toothbrush. Сложные прилагательные (compound adjectives) — well-known, warm-hearted, open-minded, world-famous, brand-new, five-minute, part-time. В сложных прилагательных с числительным перед существительным нет окончания -s: a five-minute break (не five-minutes), a two-hour meeting (не two-hours).",
        ),
        table(
          ["Тип", "Правило", "Примеры", "Пример в предложении"],
          [
            {
              cells: ["прилагательное + существительное + -ed", "описывает человека", "warm-hearted, kind-hearted, open-minded, absent-minded", "Our neighbours are warm-hearted people."],
              audio: ["warm-hearted", "Our neighbours are warm-hearted people."],
            },
            {
              cells: ["наречие + причастие", "второй компонент — причастие", "well-known, well-behaved, badly-behaved, well-dressed", "He is a well-known writer in our city."],
              audio: ["well-known", "He is a well-known writer in our city."],
            },
            {
              cells: ["существительное + прилагательное", "второй компонент — прилагательное", "world-famous, brand-new, ice-cold, homesick", "The city is world-famous for its old university."],
              audio: ["world-famous", "The city is world-famous for its old university."],
            },
            {
              cells: ["числительное + существительное (ед. ч.)", "без -s перед существительным", "five-minute, two-hour, ten-minute, three-day", "Let's take a five-minute break."],
              audio: ["five-minute", "Let's take a five-minute break."],
            },
            {
              cells: ["прилагательное + причастие", "долгий / короткий срок", "long-term, short-term, hard-working", "She is looking for a long-term job."],
              audio: ["long-term", "She is looking for a long-term job."],
            },
            {
              cells: ["compound noun", "существительное + существительное", "bus stop, swimming pool, toothbrush", "There is a bus stop in front of our house."],
              audio: ["bus stop", "There is a bus stop in front of our house."],
            },
          ],
        ),
        note(
          "Правила: 1) в сочетаниях «числительное + существительное» перед другим существительным нет -s у первого элемента: a five-minute break, a two-hour meeting, a ten-minute walk; 2) сложные прилагательные перед существительным пишутся через дефис: a well-known writer, an open-minded person, a warm-hearted neighbour; но сказуемом после be — часто раздельно: The writer is well known; 3) well- + причастие: well-behaved, well-dressed, well-known.",
        ),
        list([
          "Our neighbours are warm-hearted people who are always ready to help. — Наши соседи — добросердечные люди, всегда готовые помочь.",
          "It's important to be open-minded when you travel to another country. — Важно быть непредвзятым, когда едешь в другую страну.",
          "The city is world-famous for its old university and beautiful parks. — Город всемирно известен своим старым университетом и красивыми парками.",
          "Let's take a five-minute break before we continue. — Давайте сделаем пятиминутный перерыв, прежде чем продолжим.",
          "He is a well-known writer in our city. — Он известный писатель в нашем городе.",
          "She is looking for a long-term job in marketing. — Она ищет работу на длительный срок в маркетинге.",
        ]),
        quiz(
          [
            q(
              "Let's take a ___ break before we continue the meeting.",
              ["five-minute", "five-minutes", "five minute", "five minutes"],
              0,
              "В составном прилагательном перед существительным нет -s: a five-minute break.",
            ),
            q(
              "Our neighbours are ___ people who are always ready to help.",
              ["warm-hearted", "warm-heart", "warmly-hearted", "warm hearts"],
              0,
              "warm-hearted — добросердечный: прилагательное + существительное + -ed.",
            ),
            q(
              "The city is ___ for its old university and beautiful parks.",
              ["world-famous", "worlds-famous", "world-famously", "world's famous"],
              0,
              "world-famous — всемирно известный; сложное прилагательное пишется через дефис.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй сложное прилагательное",
          "write",
          "~2 мин",
          "Составь сложные прилагательные по образцу и вставь их в предложения:\n1. a person with a warm heart → a ___ person\n2. a person who thinks openly → an ___ person\n3. a writer known all over the world → a ___ writer\n4. a break that lasts five minutes → a ___ break\n5. a job that lasts for a long time → a ___ job",
          {
            answer:
              "1. warm-hearted\n2. open-minded\n3. world-famous\n4. five-minute\n5. long-term",
          },
        ),
        task(
          "speak-1",
          "Опиши людей и вещи",
          "speak",
          "~2 мин",
          "Опиши вслух пять человек или предметов, используя warm-hearted, open-minded, absent-minded, world-famous, five-minute, long-term.",
          {
            audio: [
              "My grandmother is a warm-hearted woman.",
              "My best friend is very open-minded.",
              "My uncle is a bit absent-minded — he often loses his keys.",
              "This museum is world-famous.",
              "We had a five-minute break between the lessons.",
              "She is looking for a long-term job.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "В большинстве предложений есть ошибка. Исправь их; если предложение уже верное, напиши «верно».\n1. She is a warm-hearted woman.\n2. We had a two-hours meeting.\n3. He is a well-know writer.\n4. Let's take a ten-minutes break.\n5. They are looking for a long-term job.",
          {
            answer:
              "1. Верно (She is a warm-hearted woman).\n2. We had a two-hour meeting.\n3. He is a well-known writer.\n4. Let's take a ten-minute break.\n5. Верно (They are looking for a long-term job).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-07",
      title: "Определяю часть речи и значение слова по суффиксу и приставке",
      summary: "Учимся «читать» незнакомые слова по суффиксам и приставкам и не попадаться на слова-ловушки вроде friendly.",
      blocks: [
        p(
          "Часто нужно понять незнакомое слово, не заглядывая в словарь. Суффикс подсказывает часть речи: -tion, -ment, -ness, -ity, -ance/-ence, -ship, -hood — существительное; -ful, -less, -able, -ive, -ous, -al, -ic — прилагательное; -ly — наречие; -ise/-ize, -en — глагол. Приставка подсказывает значение: un-/in-/im-/ir-/il-/dis-/mis-/non- — отрицание, over- — «слишком», under- — «недостаточно», re- — «снова», pre- — «до».",
        ),
        table(
          ["Суффикс / приставка", "Часть речи / значение", "Примеры"],
          [
            { cells: ["-tion / -ment / -ness / -ity / -ance / -ence", "существительное", "reduction, improvement, happiness, generosity, independence"], audio: ["reduction", "improvement", "happiness", "generosity", "independence"] },
            { cells: ["-ship / -hood / -age / -ery", "существительное (состояние, деятельность)", "leadership, adulthood, passage, scenery"], audio: ["leadership", "adulthood", "passage", "scenery"] },
            { cells: ["-ful / -less / -able / -ive / -ous / -al / -ic", "прилагательное", "harmful, hopeless, affordable, impressive, cautious, natural, dramatic"], audio: ["harmful", "hopeless", "affordable", "impressive", "cautious", "natural", "dramatic"] },
            { cells: ["-ly", "наречие (но friendly, lovely, lonely — прилагательные!)", "deliberately, quickly, carefully"], audio: ["deliberately", "quickly", "carefully"] },
            { cells: ["-ise / -ize / -en", "глагол", "modernise, strengthen, widen"], audio: ["modernise", "strengthen", "widen"] },
            { cells: ["un- / in- / im- / ir- / il- / dis- / mis- / non-", "отрицание или «неправильно»", "unhappy, irregular, illegal, disapproval, mislead, non-stop"], audio: ["unhappy", "irregular", "illegal", "disapproval", "mislead", "non-stop"] },
            { cells: ["over- / under- / re- / pre-", "слишком / недостаточно / снова / заранее", "overcharge, underestimate, reconsider, preview"], audio: ["overcharge", "underestimate", "reconsider", "preview"] },
          ],
        ),
        note(
          "Слова-ловушки: friendly, lovely, lonely, costly, likely — прилагательные, хотя и заканчиваются на -ly. Сравни: He gave me a friendly smile (прилагательное) — He smiled at me in a friendly way (наречие); It was a lovely day. Ещё одна пара: -ed и -ing у прилагательных: interested — интересующийся, interesting — интересный; bored — скучающий, boring — скучный; excited — взволнованный, exciting — захватывающий.",
        ),
        list([
          "reduction — существительное (-tion), harmful — прилагательное (-ful), deliberately — наречие (-ly), modernise — глагол (-ise).",
          "irregular — прилагательное с отрицанием (ir- + regular), overcharge — глагол со значением «слишком» (over- + charge), reconsider — глагол со значением «снова» (re- + consider).",
          "friendly — прилагательное (не наречие!): a friendly smile; наречие — in a friendly way.",
          "bored — скучающий (о человеке), boring — скучный (о фильме, книге): I was bored by the film. The film was boring.",
          "independent — прилагательное, independence — существительное, independently — наречие.",
        ]),
        quiz(
          [
            q(
              "Незнакомое слово «misunderstanding» состоит из mis- + understand + -ing. Какой это частью речи и что оно значит?",
              ["существительное, «недоразумение»", "прилагательное, «непонимающий»", "глагол, «не понимать»", "наречие, «непонятно»"],
              0,
              "Артикль a и суффикс -ing указывают на существительное; mis- — «неправильно»: misunderstanding — недоразумение.",
            ),
            q(
              "Слово «hopeless» образовано от hope с помощью -less. Что оно означает?",
              ["безнадёжный", "надеющийся", "с надеждой", "полный надежд"],
              0,
              "-less — «без чего-то»: hopeless — безнадёжный; -ful дало бы hopeful — полный надежд.",
            ),
            q(
              "Какое слово является прилагательным, хотя и заканчивается на -ly?",
              ["friendly", "quickly", "carefully", "deliberately"],
              0,
              "friendly — прилагательное (a friendly smile); остальные — наречия.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Определи часть речи",
          "write",
          "~2 мин",
          "Определи часть речи каждого слова по суффиксу и переведи его:\n1. improvement\n2. careless\n3. deliberately\n4. strengthen\n5. independence\n6. affordable",
          {
            answer:
              "1. существительное — улучшение\n2. прилагательное — небрежный\n3. наречие — намеренно\n4. глагол — усиливать, укреплять\n5. существительное — независимость\n6. прилагательное — доступный по цене",
          },
        ),
        task(
          "speak-1",
          "Угадай слово",
          "speak",
          "~2 мин",
          "Прочитай слово, определи часть речи по суффиксу и объясни значение по-русски: leadership, hopeless, reconsider, misbehave, non-stop, dramatically.",
          {
            audio: ["leadership", "hopeless", "reconsider", "misbehave", "non-stop", "dramatically"],
          },
        ),
        task(
          "check-1",
          "Найди лишнее",
          "check",
          "~2 мин",
          "В каждом ряду найди слово другой части речи и объясни почему:\n1. happiness, kindness, weakness, careless\n2. harmful, hopeless, affordable, improvement\n3. quickly, deliberately, friendly, carefully\n4. modernise, strengthen, reduction, widen",
          {
            answer:
              "1. careless — прилагательное (-less), остальные — существительные (-ness).\n2. improvement — существительное (-ment), остальные — прилагательные (-ful, -less, -able).\n3. friendly — прилагательное, остальные — наречия (-ly).\n4. reduction — существительное (-tion), остальные — глаголы (-ise, -en).",
          },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-08",
      title: "Однокоренные слова разных частей речи: 5–6 пар в предложениях",
      summary: "Учимся работать со словообразовательными гнёздами (word families) и ставить нужную часть речи на место.",
      blocks: [
        p(
          "Словообразование удобнее учить не по одному слову, а целыми словообразовательными гнёздами (word families): success → successful → successfully → to succeed; decide → decision → decisive → to decide; care → careful → carefully → careless. Если ты знаешь одно слово из гнезда, ты сможешь узнать и остальные — и использовать их в нужной части предложения.",
        ),
        table(
          ["Word family", "Существительное", "Прилагательное", "Наречие / глагол", "Пример"],
          [
            {
              cells: ["success", "success", "successful", "successfully / to succeed", "Her business is very successful. / She passed the exam successfully."],
              audio: ["successful", "successfully", "She passed the exam successfully."],
            },
            {
              cells: ["care", "care", "careful / careless", "carefully / carelessly", "It was careless of me to leave my phone on the bus."],
              audio: ["careful", "careless", "It was careless of me to leave my phone on the bus."],
            },
            {
              cells: ["hope", "hope", "hopeful / hopeless", "hopefully / to hope", "I'm hopeless at remembering phone numbers."],
              audio: ["hopeful", "hopeless", "I'm hopeless at remembering phone numbers."],
            },
            {
              cells: ["impress", "impression", "impressive", "impressively / to impress", "Her performance was really impressive."],
              audio: ["impression", "impressive", "Her performance was really impressive."],
            },
            {
              cells: ["decide", "decision", "decisive", "decisively / to decide", "We made a decision to move abroad."],
              audio: ["decision", "decisive", "We made a decision to move abroad."],
            },
            {
              cells: ["harm", "harm", "harmful / harmless", "harmfully / to harm", "Too much sugar is harmful to your health."],
              audio: ["harmful", "harmless", "Too much sugar is harmful to your health."],
            },
          ],
        ),
        note(
          "Как выбрать форму: смотри на место в предложении. После артикля a / the и прилагательного нужно существительное (a clear improvement, her independence); перед существительным — прилагательное (an impressive result); после смыслового глагола — наречие (She passed the exam successfully); после to или модального глагола — глагол (to succeed, can succeed). Частая ошибка — прилагательное вместо существительного: Thank you for your generous → Thank you for your generosity.",
        ),
        list([
          "success → successful → successfully → to succeed: She worked hard and finally succeeded. / Her business is very successful.",
          "care → careful → carefully → careless: Be careful with hot water! / It was careless of me to leave my phone on the bus.",
          "hope → hopeful → hopeless: We are hopeful that the weather will improve. / I'm hopeless at remembering names.",
          "impress → impression → impressive: Her performance was really impressive. / He made a good impression on the interviewer.",
          "harm → harmful → harmless: Too much sugar is harmful to your health. / These chemicals are harmless to animals.",
          "decide → decision → decisive: We made a decision to move abroad. / She is a very decisive person.",
        ]),
        quiz(
          [
            q(
              "We watched the young pianist at the concert hall — her playing was really ___.",
              ["impressive", "impression", "impress", "impressed"],
              0,
              "После was really нужно прилагательное: impressive — впечатляющий.",
            ),
            q(
              "It was ___ of me to leave my phone on the bus.",
              ["careless", "care", "carefully", "carelessness"],
              0,
              "It was + прилагательное + of me: careless — невнимательный.",
            ),
            q(
              "She worked hard and finally ___ in passing her driving test.",
              ["succeeded", "success", "successful", "successfully"],
              0,
              "После подлежащего и finally нужен глагол-сказуемое: succeeded (succeed in doing something).",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Заполни гнездо",
          "write",
          "~3 мин",
          "Образуй недостающие слова и вставь их в предложения:\n1. success → ___ (прил.) → ___ (наречие): She passed the exam ___.\n2. care → ___ (прил.: внимательный) / ___ (прил.: небрежный): It was ___ of you to check the door twice.\n3. harm → ___ (прил.): Too much sugar is ___ to your health.\n4. decide → ___ (сущ.): We made an important ___ yesterday.\n5. independent → ___ (сущ.): Living alone taught me ___.",
          {
            answer:
              "1. successful, successfully; She passed the exam successfully.\n2. careful / careless; It was careful of you to check the door twice.\n3. harmful; Too much sugar is harmful to your health.\n4. decision; We made an important decision yesterday.\n5. independence; Living alone taught me independence.",
          },
        ),
        task(
          "speak-1",
          "Семья слов",
          "speak",
          "~3 мин",
          "Выбери три гнезда (success, care, impress, decide, harm) и составь вслух по одному предложению с каждой частью речи.",
          {
            audio: [
              "She is a successful doctor.",
              "She successfully passed her driving test.",
              "Be careful with that knife.",
              "It was careless of him to lose the tickets.",
              "Her speech was really impressive.",
              "He made a good impression on the teachers.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори гнёзда через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через день повтори вслух словообразовательные гнёзда success, care, harm, decide, impress. Через три дня напиши по одному предложению с каждым производным словом.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2a-word-formation-09",
      title: "Пишу короткий текст с разными способами словообразования (5–6 предложений)",
      summary: "Пишем мини-текст о человеке, которым восхищаемся, используя производные слова разных частей речи.",
      blocks: [
        p(
          "Заключительный текст — о человеке, которым ты восхищаешься, — отличная возможность показать словообразование в действии. В 5–6 предложениях используй производные слова разных частей речи: существительные с -tion/-ment/-ness/-ity/-ence, прилагательные с -ful/-less/-able/-ive/-ous/-ic, наречия с -ly, глаголы с -ise/-en, слова с приставками и сложные прилагательные.",
        ),
        list(
          [
            "1) Кто это и почему ты его уважаешь. — My aunt is a warm-hearted and hard-working woman.",
            "2) Качество + пример (существительное с суффиксом). — Her patience and kindness impress everyone.",
            "3) Прилагательное + наречие. — She does her job carefully and successfully.",
            "4) Слово с приставкой. — She is open-minded and never unfair to other people.",
            "5) Сложное прилагательное. — She is a self-employed photographer, and her photos are world-famous in our city.",
            "6) Вывод. — I hope to become as independent and generous as she is.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Пример"],
          [
            { cells: ["The person I admire most is…", "The person I admire most is my grandmother."], audio: ["The person I admire most is my grandmother."] },
            { cells: ["What impresses me most is…", "What impresses me most is her patience."], audio: ["What impresses me most is her patience."] },
            { cells: ["She is a warm-hearted and open-minded woman.", "…"], audio: ["She is a warm-hearted and open-minded woman."] },
            { cells: ["She always does her work carefully and successfully.", "…"], audio: ["She always does her work carefully and successfully."] },
            { cells: ["She is never unfair to other people.", "…"], audio: ["She is never unfair to other people."] },
            { cells: ["I hope to become as independent and generous as she is.", "…"], audio: ["I hope to become as independent and generous as she is."] },
          ],
        ),
        note(
          "Частые ошибки: 1) прилагательное вместо существительного (her generous → her generosity; her independent → her independence); 2) наречие вместо прилагательного после be (She is very carefully → She is very careful; She works very carefully); 3) забытые суффиксы (impress → impressive, success → successful); 4) лишняя -s в сложных прилагательных (a five-minutes break → a five-minute break); 5) путаница sensible / sensitive и impressive / impression. Проверь каждое предложение: на месте ли часть речи?",
        ),
        quiz(
          [
            q(
              "В тексте о человеке, которым ты восхищаешься, ты пишешь: «Её доброта и терпение впечатляют всех». Выбери правильный вариант.",
              [
                "Her kindness and patience impress everyone.",
                "Her kind and patient impress everyone.",
                "Her kindly and patiently impress everyone.",
                "Her kindness and patient impress everyone.",
              ],
              0,
              "Нужны существительные: kindness (kind + -ness) и patience (patient → patience).",
            ),
            q(
              "Какое предложение правильно описывает человека, который тепло относится к другим?",
              ["She is a warm-hearted woman.", "She is a warmly-heart woman.", "She is a warm-heart woman.", "She is a heart-warm woman."],
              0,
              "warm-hearted — сложное прилагательное «прилагательное + существительное + -ed».",
            ),
            q(
              "В предложении «She always does her work ___» выбери правильную форму.",
              ["carefully", "careful", "care", "careless"],
              0,
              "После глагола does нужно наречие: carefully — внимательно, аккуратно.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о человеке",
          "write",
          "~6 мин",
          "Напиши короткий текст (5–6 предложений) о человеке, которым ты восхищаешься. Используй минимум пять разных способов словообразования: существительное с суффиксом, прилагательное с суффиксом, наречие с -ly, слово с приставкой, сложное прилагательное.",
          {
            answer:
              "Образец: The person I admire most is my aunt. She is a warm-hearted and open-minded woman who always helps other people. What impresses me most is her patience and generosity. She does her work carefully and successfully, and she is never unfair to her colleagues. My aunt is a self-employed photographer, and her photos are world-famous in our city. I hope to become as independent and hard-working as she is.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о человеке",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух без подглядывания. Обрати внимание на ударение в производных словах: ˌdʒenəˈrɒsəti, ˌɪndɪˈpendəns, ɪmˈpresɪv, dɪˈlɪbərətli.",
          {
            audio: [
              "She is a warm-hearted woman.",
              "Her patience and generosity impress everyone.",
              "She does her work carefully and successfully.",
              "She is never unfair to other people.",
              "I hope to become as independent as she is.",
            ],
          },
        ),
        task(
          "teacher-1",
          "Самопроверка по чек-листу",
          "teacher",
          "~2 мин",
          "Проверь свой текст: 1) 5–6 предложений; 2) есть существительное с суффиксом (-tion, -ment, -ness, -ity, -ence); 3) есть прилагательное с суффиксом (-ful, -less, -able, -ive, -ous, -ic); 4) есть наречие с -ly; 5) есть слово с приставкой (un-, in-, im-, ir-, il-, dis-, mis-, re-, over-, under-); 6) есть сложное прилагательное; 7) в каждом предложении правильная часть речи. Прочитай текст преподавателю или сильному знакомому и попроси проверить словообразование.",
        ),
      ],
    },
  ],
};
