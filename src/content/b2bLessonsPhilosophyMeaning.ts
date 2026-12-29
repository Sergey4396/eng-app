// Урок B2.2 · Тема «Философия и поиск смысла» (philosophy-meaning).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const PHILOSOPHY_MEANING_LESSON: CourseLesson = {
  slug: "philosophy-meaning",
  title: "Философия и поиск смысла",
  subtitle:
    "Рассуждаем о смысле жизни, свободе воли, сознании, счастье и ценностях: философская лексика, условные предложения, инверсия и эссе.",
  sections: [
    {
      itemId: "b2b-philosophy-meaning-01",
      title: "Основные философские вопросы и понятия",
      summary:
        "Знакомимся с базовыми философскими понятиями и учимся формулировать «вечные» вопросы.",
      blocks: [
        p(
          "Само слово philosophy пришло из древнегреческого и означает «любовь к мудрости». Философия (philosophy) — это не набор готовых ответов, а умение задавать точные вопросы: What is the meaning of life? What is truth? What is real? What makes us human? Люди, которые профессионально занимаются такими вопросами, — философы (philosophers), а их размышления часто начинаются с простого наблюдения: мы существуем (existence), воспринимаем мир (reality) и регулярно обнаруживаем, что наши привычные представления могут быть иллюзией (illusion).",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["philosophy", "философия", "Philosophy teaches us to ask better questions, not to memorise answers."], audio: ["Philosophy teaches us to ask better questions, not to memorise answers."] },
            { cells: ["philosopher", "философ", "The Greek philosopher Socrates never wrote down his ideas."] },
            { cells: ["existence", "существование", "Philosophers have long asked about the meaning of human existence."], audio: ["Philosophers have long asked about the meaning of human existence."] },
            { cells: ["reality", "реальность", "What we see is not always the whole reality."] },
            { cells: ["illusion", "иллюзия", "Our eyes often create the illusion that the sun moves around the Earth."] },
            { cells: ["paradox", "парадокс", "It is a paradox that we want more free time but keep filling it with work."], audio: ["It is a paradox that we want more free time but keep filling it with work."] },
            { cells: ["worldview", "мировоззрение", "Every person has a worldview, even if they have never studied philosophy."] },
            { cells: ["the human condition", "человеческая природа, удел человека", "Art often explores the human condition: love, fear and mortality."] },
          ],
        ),
        note(
          "Слово philosophy неисчисляемое: Philosophy is… (не Philosophy are…), a philosophy — уже «конкретная философская система»: the philosophy of Stoicism. Названия философских школ и имён пишутся с заглавной буквы: Socrates, Plato, Aristotle, Buddhism. Вопрос о смысле жизни всегда с артиклем the: the meaning of life.",
        ),
        list([
          "What is the meaning of life? What is truth? What makes us human?",
          "Is the world really as we see it, or is a large part of it an illusion?",
          "A good philosopher does not just give answers — he or she questions the question itself.",
          "The idea that we have free will is one of the oldest questions in philosophy.",
          "Many people start thinking about the human condition only when something goes wrong.",
        ]),
        quiz(
          [
            q(
              "На первом уроке философии учитель просит привести классический философский вопрос. Какой вариант подходит лучше всего?",
              [
                "What is the meaning of life, and what makes us human?",
                "What time does the library close on Friday?",
                "How much does a ticket to Paris cost?",
                "Which team won the match last night?",
              ],
              0,
              "Только первый вопрос касается смысла, человека и ценностей — то есть философии; остальные — бытовые.",
            ),
            q(
              "Выберите грамматически правильное предложение о философии.",
              [
                "Philosophy is not a set of ready answers.",
                "Philosophy are not a set of ready answers.",
                "Philosophy is not a set of ready answer.",
                "A philosophy is not a set of ready answers.",
              ],
              0,
              "philosophy как предмет и область знания — неисчисляемое: Philosophy is…, без артикля a.",
            ),
            q(
              "Ты пишешь вступление к эссе: «Вопрос о смысле жизни интересует людей уже много веков». Выбери естественный и грамматически верный вариант.",
              [
                "The question of the meaning of life has interested people for centuries.",
                "The question of meaning of life has interested people for centuries.",
                "The question about meaning of life interested people for centuries.",
                "A question of the meaning of life has interested people for centuries.",
              ],
              0,
              "Нужен артикль the и предлог of: the meaning of life; for centuries — «на протяжении веков».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Пять философских вопросов",
          "write",
          "~3 мин",
          "Напиши пять философских вопросов, которые тебе действительно интересны. В каждом вопросе используй одно из понятий: existence, reality, illusion, free will, the meaning of life, the human condition, paradox, worldview.\nОбразец: Is our sense of freedom real, or is free will only an illusion?",
          {
            answer:
              "Возможные варианты:\n1. Is the meaning of life something we can discover, or do we create it ourselves?\n2. Is our perception of reality more than an illusion?\n3. Do we have free will if everything has a cause?\n4. What can art teach us about the human condition?\n5. Is it a paradox that the more we know, the more questions we have?",
          },
        ),
        task(
          "speak-1",
          "Прокомментируй вопрос",
          "speak",
          "~2 мин",
          "Выбери один из «вечных» вопросов и прокомментируй его вслух (3–4 предложения): почему он интересен и что ты сам думаешь. Послушай образец.",
          {
            audio: [
              "The question of the meaning of life has interested people for centuries.",
              "In my view, there is no single answer that works for everyone.",
              "Some philosophers say that we create meaning through our choices.",
              "Others believe that meaning already exists and we only have to find it.",
            ],
          },
        ),
        task(
          "listen-1",
          "Услышь философское понятие",
          "listen",
          "~2 мин",
          "Послушай три предложения и запиши, какие философские понятия в них прозвучали.",
          {
            audio: [
              "A paradox is a statement that seems to contradict itself but may still be true.",
              "Our perception of reality depends on the culture we grew up in.",
              "The human condition includes love, fear and the knowledge of mortality.",
            ],
            answer: "1. paradox\n2. perception, reality\n3. the human condition, mortality",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-02",
      title: "Смысл жизни и предназначение человека",
      summary:
        "Учимся говорить о смысле жизни, чувстве цели и удовлетворении от собственного пути.",
      blocks: [
        p(
          "Смысл жизни каждый понимает по-своему: для одних он в семье, для других — в работе, творчестве или помощи другим. В английском языке важно различать несколько близких слов. The meaning of life — «смысл жизни» как большой вопрос; a sense of purpose — «чувство цели», ощущение, что ты движешься в правильном направлении; fulfilment — «глубокое удовлетворение» от того, что ты делаешь. Глагол to find meaning in something (находить смысл в чём-то) и выражение to make sense of life (осмыслить жизнь) помогают говорить об этом естественно.",
        ),
        table(
          ["Выражение", "Значение", "Пример"],
          [
            { cells: ["to find meaning in something", "находить смысл в чём-то", "Some people find meaning in their family, others in their work."], audio: ["Some people find meaning in their family, others in their work."] },
            { cells: ["the meaning of life", "смысл жизни", "Every generation asks the same question: what is the meaning of life?"] },
            { cells: ["a sense of purpose", "чувство цели, осмысленность", "Volunteering gave her a strong sense of purpose."], audio: ["Volunteering gave her a strong sense of purpose."] },
            { cells: ["meaningful / meaningless", "значимый / бессмысленный", "A meaningful life is not always an easy life."] },
            { cells: ["fulfilment", "осуществление, глубокое удовлетворение", "He found fulfilment in teaching children to read."] },
            { cells: ["to make sense of something", "осмыслить, понять что-то", "It took him years to make sense of what had happened."] },
            { cells: ["purposeful", "целенаправленный, осмысленный", "She leads a purposeful life full of small goals."] },
          ],
        ),
        note(
          "Типичные ошибки: 1) *the sense of life* — калька с русского; по-английски говорят the meaning of life или a sense of purpose; 2) смысл жизни — the meaning of life (с артиклем the), а «значение слова» — the meaning of the word; 3) fulfilment неисчисляемое: a feeling of fulfilment, find fulfilment (без a); 4) после find meaning in — существительное или -ing: find meaning in helping others.",
        ),
        list([
          "For my grandmother, the meaning of life is simple: her family and her garden.",
          "Many young people want to do work that gives them a sense of purpose.",
          "He says that helping others is the most meaningful part of his life.",
          "Without dreams, even an easy life can feel meaningless.",
          "It is not always easy to make sense of life when everything changes at once.",
        ]),
        quiz(
          [
            q(
              "В эссе ты хочешь сказать: «Для многих людей смысл жизни — в семье». Выбери правильный вариант с предлогом.",
              [
                "For many people, the meaning of life lies in their family.",
                "For many people, the meaning of life lies on their family.",
                "For many people, the sense of life lies in their family.",
                "For many people, the meaning of life lies at their family.",
              ],
              0,
              "the meaning of life — устойчивое сочетание; lie in — «заключаться в».",
            ),
            q(
              "Ты рассказываешь о волонтёрстве: «Это дало ей сильное чувство цели». Какое слово лучше всего заполнит пропуск: «Volunteering gave her a strong sense of ___.»",
              ["purpose", "paradox", "illusion", "perception"],
              0,
              "a sense of purpose — чувство цели; остальные слова не сочетаются по смыслу.",
            ),
            q(
              "Выберите грамматически правильное предложение со словом fulfilment.",
              [
                "She found fulfilment in teaching children to read.",
                "She found a fulfilment in teaching children to read.",
                "She found fulfilments in teaching children to read.",
                "She found the fulfilment in teaching children to read.",
              ],
              0,
              "fulfilment — неисчисляемое существительное: find fulfilment in something, без артикля и без -s.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "В чём я нахожу смысл",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «В чём я нахожу смысл». Используй to find meaning in, a sense of purpose, meaningful, fulfilment, purposeful.",
          {
            answer:
              "Возможный вариант: For me, the meaning of life is not one big answer but many small things. I find meaning in my family, in my studies and in helping my friends. When I see that my work is useful to someone, I get a strong sense of purpose. I would like to choose a purposeful career that will bring me fulfilment. A meaningful life does not have to be easy, but it should feel like mine.",
          },
        ),
        task(
          "speak-1",
          "Три источника смысла",
          "speak",
          "~2 мин",
          "Назови вслух три вещи, которые дают тебе смысл и чувство цели, и объясни почему (3–4 предложения). Послушай образец.",
          {
            audio: [
              "For me, the meaning of life is in the people I love and the work I do.",
              "I find meaning in learning languages because it opens new worlds.",
              "Helping others gives me a strong sense of purpose.",
              "I think a meaningful life is built from small daily choices.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в высказываниях о смысле жизни",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Many people find meaning on helping others.\n2. She has a strong sense of purpose and a feeling of fulfillments.\n3. It is difficult to make sense life after a big loss.\n4. For him, the sense of life is in music.",
          {
            answer:
              "1. Many people find meaning in helping others.\n2. She has a strong sense of purpose and a feeling of fulfilment.\n3. It is difficult to make sense of life after a big loss.\n4. For him, the meaning of life is in music.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-03",
      title: "Свобода воли и выбор",
      summary:
        "Обсуждаем, насколько свободны наши решения: free will, fate, destiny, выбор и ответственность.",
      blocks: [
        p(
          "Вопрос свободы воли (free will) звучит так: делаем ли мы выбор сами — или наши решения определяются природой, воспитанием и обстоятельствами? Слово fate (судьба, рок) чаще описывает силу, которую человек не может изменить, а destiny (предназначение) — путь, который как будто предназначен именно тебе. Противоположная идея — determinism (детерминизм), мысль о том, что всё имеет причину. В повседневной речи мы говорим: to make a choice (сделать выбор), to take control of one's life (взять жизнь в свои руки), to be responsible for (нести ответственность за) и It's up to you (решать тебе).",
        ),
        table(
          ["Слово / фраза", "Значение", "Пример"],
          [
            { cells: ["free will", "свобода воли", "The question is whether we have free will or our choices are decided by nature."], audio: ["The question is whether we have free will or our choices are decided by nature."] },
            { cells: ["fate", "судьба, рок", "He believed it was fate that brought them together."] },
            { cells: ["destiny", "предназначение, судьба", "She felt it was her destiny to become a doctor."] },
            { cells: ["determinism", "детерминизм", "Determinism claims that every event, including every choice, has a cause."] },
            { cells: ["to make a choice", "сделать выбор", "Every day we make small choices that shape our lives."] },
            { cells: ["to take control of one's life", "взять жизнь в свои руки", "After the illness, he decided to take control of his life."], audio: ["After the illness, he decided to take control of his life."] },
            { cells: ["responsibility", "ответственность", "Freedom without responsibility can be dangerous."] },
            { cells: ["It's up to you.", "решать тебе", "We can go or stay — it's up to you."] },
          ],
        ),
        note(
          "Сравните: to make a choice (не do a choice); to take control of something (без the перед life); to be responsible for something / to somebody. Fate часто употребляется с глаголами believe in, accept, escape: believe in fate, accept your fate. Destiny — более книжное, поэтическое слово. Free will — неисчисляемое: the idea of free will (без a).",
        ),
        list([
          "If our choices were completely decided by our genes, free will would be an illusion.",
          "She doesn't believe in fate: she believes that we take control of our lives.",
          "It was his destiny to meet her, or so he liked to think.",
          "Choosing a university was the most difficult choice of my life.",
          "With great freedom comes great responsibility.",
        ]),
        quiz(
          [
            q(
              "Ты пишешь: «Она верит, что сама управляет своей жизнью, а не судьба». Выбери грамматически правильный вариант.",
              [
                "She believes that she takes control of her own life.",
                "She believes that she takes the control of her own life.",
                "She believes that she makes control of her own life.",
                "She believes that she takes control on her own life.",
              ],
              0,
              "Устойчивое сочетание: to take control of something — взять под контроль что-то.",
            ),
            q(
              "В философском споре ты хочешь сказать: «Возможно, у нас нет свободы воли: все наши решения имеют причины». Какое слово точнее всего описывает такую позицию?",
              ["determinism", "illusion", "contentment", "paradox"],
              0,
              "determinism — учение о том, что всё, включая выбор, имеет причину; остальные слова не подходят по смыслу.",
            ),
            q(
              "Выберите естественное предложение о судьбе и предназначении.",
              [
                "He felt it was his destiny to become a writer.",
                "He felt it was his destiny for become a writer.",
                "He felt it was his destiny becoming a writer.",
                "He felt it was his fate to becoming a writer.",
              ],
              0,
              "После destiny / fate — инфинитив с to: it was his destiny to become…; вариант с fate to becoming грамматически неверен.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Свобода воли: за и против",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Есть ли у нас свобода воли?». Используй free will, fate или destiny, to make a choice, to take control of one's life, responsibility.",
          {
            answer:
              "Возможный вариант: I believe that we have free will, although it is limited by many things. Our family, culture and money influence the choices we make. Some people prefer to believe in fate because it makes life easier. In my opinion, we should still take control of our lives and be responsible for our decisions. Freedom of choice is not easy, but it is what makes us human.",
          },
        ),
        task(
          "speak-1",
          "Трудный выбор",
          "speak",
          "~2 мин",
          "Расскажи вслух об одном трудном выборе в своей жизни (3–4 предложения): что ты выбирал, кто повлиял на решение и не жалеешь ли ты о нём. Послушай образец.",
          {
            audio: [
              "Choosing my university was the most difficult choice of my life.",
              "I didn't believe in fate; I decided to take control of my future.",
              "It was up to me, and that was the scary part.",
              "Now I understand that every choice brings responsibility.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи позицию говорящего",
          "listen",
          "~2 мин",
          "Послушай три высказывания и определи: говорящий верит в судьбу (F), верит в свободу воли (W) или сомневается (D).",
          {
            audio: [
              "Everything in my life happens for a reason — I just accept my fate.",
              "I don't wait for destiny; I make a choice and take control of my life.",
              "Maybe our decisions are free, but maybe they are just the result of our genes. I'm not sure.",
            ],
            answer: "1. F — верит в судьбу.\n2. W — верит в свободу воли.\n3. D — сомневается (возможно, детерминизм).",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-04",
      title: "Сознание, реальность и восприятие",
      summary:
        "Говорим о сознании, восприятии и реальности: как мы понимаем, что реально, а что — иллюзия.",
      blocks: [
        p(
          "Сознание (consciousness) — это способность осознавать себя и окружающий мир. Мы получаем информацию через восприятие (perception) — зрение, слух, ощущения, — но восприятие не всегда совпадает с реальностью (reality). Оптические иллюзии (illusions) показывают, что наши глаза и мозг легко обманываются. Философы спрашивают: как мы можем быть уверены, что мир за пределами нашего сознания существует? Полезные слова: conscious (в сознании, осознающий), subconscious (подсознание), self-awareness (самосознание), to perceive (воспринимать), to question reality (ставить реальность под сомнение), to be aware of (осознавать).",
        ),
        table(
          ["Слово", "Значение", "Пример"],
          [
            { cells: ["consciousness", "сознание", "Scientists still cannot fully explain what consciousness is."], audio: ["Scientists still cannot fully explain what consciousness is."] },
            { cells: ["conscious / subconscious", "сознательный / подсознательный", "We are not always conscious of the reasons for our actions."] },
            { cells: ["perception", "восприятие", "Our perception of time changes when we are bored or happy."], audio: ["Our perception of time changes when we are bored or happy."] },
            { cells: ["to perceive", "воспринимать", "Colours are perceived differently by different people."] },
            { cells: ["reality", "реальность", "The film makes us question what is real and what is only in our mind."] },
            { cells: ["illusion", "иллюзия", "Mirrors create the illusion of a much larger room."] },
            { cells: ["self-awareness", "самосознание", "Self-awareness means noticing your own thoughts and reactions."] },
            { cells: ["to be aware of", "осознавать, знать о", "Most people are not aware of their own prejudices."] },
          ],
        ),
        note(
          "Не путайте: conscious — прилагательное «в сознании, осознающий» (The patient is conscious; be conscious of something), consciousness — существительное «сознание». Perception of something (не perception on). Illusion of something: the illusion of control. После to question в значении «ставить под сомнение» дополнение без предлога: to question reality, to question our assumptions.",
        ),
        list([
          "After the accident, he was conscious but could not remember anything.",
          "Our senses give us only a small part of the information in the world around us.",
          "Do we see reality as it is, or only as our brain constructs it?",
          "A good education should develop self-awareness and critical thinking.",
          "The magician created the illusion that the coin had disappeared.",
        ]),
        quiz(
          [
            q(
              "Вы читаете текст о философии восприятия: «Мы воспринимаем мир через наши чувства». Выберите правильную форму и предлог.",
              [
                "We perceive the world through our senses.",
                "We perceive on the world through our senses.",
                "We perceive the world on our senses.",
                "We are perceive the world through our senses.",
              ],
              0,
              "to perceive — переходный глагол без предлога: perceive the world; through our senses — «через наши чувства».",
            ),
            q(
              "Врач говорит о пациенте: «Он в сознании, но очень слаб». Какое слово нужно вставить?",
              ["conscious", "consciousness", "self-awareness", "subconscious"],
              0,
              "conscious — прилагательное «в сознании»; consciousness — существительное «сознание».",
            ),
            q(
              "Ты хочешь сказать: «Фильм заставляет нас ставить под сомнение нашу реальность». Выбери естественный вариант.",
              [
                "The film makes us question our perception of reality.",
                "The film makes us question on our perception of reality.",
                "The film makes us question about our perception of reality.",
                "The film makes us question to our perception of reality.",
              ],
              0,
              "to question something — «ставить под сомнение» без предлога; perception of reality — «восприятие реальности».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Реальность или иллюзия?",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений на тему «Можно ли доверять нашему восприятию?». Используй consciousness, perception, reality, illusion, to be aware of, self-awareness.",
          {
            answer:
              "Возможный вариант: Our perception of reality is limited by our senses. Our eyes and ears can create illusions, so we cannot always trust what we see. For example, a magician can make us believe that an object has disappeared. Most of the time we are not aware of how our brain chooses information. Self-awareness helps us notice these limits, but we can never be sure that we see the world as it really is.",
          },
        ),
        task(
          "speak-1",
          "Оптические иллюзии",
          "speak",
          "~2 мин",
          "Опиши вслух одну оптическую иллюзию или обман зрения, который тебя удивил (3–4 предложения). Используй illusion, perception, reality, conscious. Послушай образец.",
          {
            audio: [
              "This picture creates the illusion that the lines are curved, but they are actually straight.",
              "Our perception depends on the background and the colours around the object.",
              "It reminds us that we are not always aware of how our brain works.",
              "Sometimes it is hard to say where illusion ends and reality begins.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о сознании",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. She was consciousness during the whole operation.\n2. Our perception on time changes when we are bored.\n3. The mirror creates the illusion of a big room, but it is only illusion.\n4. The film makes us to question our reality.",
          {
            answer:
              "1. She was conscious during the whole operation.\n2. Our perception of time changes when we are bored.\n3. The mirror creates the illusion of a big room, but it is only an illusion.\n4. The film makes us question our reality.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-05",
      title: "Мудрость, счастье и ценности",
      summary:
        "Обсуждаем добродетели, внутренний покой, самопознание и то, что делает жизнь счастливой.",
      blocks: [
        p(
          "Философы издавна спорят, что делает жизнь хорошей. Одни ищут счастье во внешних вещах — успехе, деньгах, удовольствиях, — другие считают, что важнее внутреннее состояние: contentment (удовлетворённость тем, что есть), inner peace (внутренний покой) и self-knowledge (самопознание). Мудрость (wisdom) в этой традиции — не просто знание, а умение жить в согласии с собственными ценностями (core values) и добродетелями (virtues), например с благодарностью (gratitude), терпением и честностью.",
        ),
        table(
          ["Слово / фраза", "Значение", "Пример"],
          [
            { cells: ["wisdom", "мудрость", "Wisdom comes from experience, not only from books."], audio: ["Wisdom comes from experience, not only from books."] },
            { cells: ["virtue", "добродетель", "Patience is a virtue, especially when you are learning something new."] },
            { cells: ["contentment", "удовлетворённость, довольство", "For some people, contentment matters more than success or money."], audio: ["For some people, contentment matters more than success or money."] },
            { cells: ["inner peace", "внутренний покой", "Meditation helps her find inner peace after a busy day."] },
            { cells: ["self-knowledge", "самопознание", "Self-knowledge begins with honest questions about your own motives."] },
            { cells: ["core values", "основные ценности", "Honesty and kindness are my core values."] },
            { cells: ["gratitude", "благодарность", "A daily habit of gratitude can improve your mood."] },
            { cells: ["to value something", "ценить что-то", "She values health and free time more than money."] },
            { cells: ["fleeting", "мимолётный", "Happiness is often fleeting, so it is worth noticing small moments of joy."] },
          ],
        ),
        note(
          "Различайте: to value something — глагол «ценить» (I value your advice), a value / values — существительное «ценность / ценности» (family values, core values). Contentment (довольство) — спокойное принятие того, что есть, а happiness — более сильное и часто мимолётное чувство. Gratitude for something (благодарность за) и gratitude to somebody (благодарность кому-то). Inner peace — неисчисляемое: find inner peace (без a).",
        ),
        list([
          "A wise person knows that material things bring only fleeting pleasure.",
          "Gratitude for small things can change the way you see a difficult day.",
          "She values honesty and kindness more than success.",
          "Self-knowledge is the first step towards inner peace.",
          "In many ancient philosophies, virtue is more important than money.",
        ]),
        quiz(
          [
            q(
              "В эссе о счастье ты хочешь сказать: «Я ценю время с близкими больше, чем деньги». Выбери правильный глагол.",
              [
                "I value time with my family more than money.",
                "I value for time with my family more than money.",
                "I appreciate to time with my family more than money.",
                "I cost time with my family more than money.",
              ],
              0,
              "to value something — «ценить что-то» без предлога; cost — «стоить», не подходит по смыслу.",
            ),
            q(
              "Друг жалуется, что счастье длится недолго. Какое прилагательное точнее всего опишет такое счастье?",
              ["fleeting", "profound", "eternal", "inevitable"],
              0,
              "fleeting — мимолётный, короткий; eternal — вечный, profound — глубокий.",
            ),
            q(
              "Выберите грамматически правильное предложение о внутреннем покое и благодарности.",
              [
                "Meditation helps her find inner peace, and gratitude helps her enjoy small things.",
                "Meditation helps her find an inner peace, and gratitude helps her enjoy small things.",
                "Meditation helps her find inner peace, and gratitude helps her to enjoying small things.",
                "Meditation helps her find inner peace, and a gratitude helps her enjoy small things.",
              ],
              0,
              "inner peace и gratitude — неисчисляемые, без артикля a; help somebody (to) do something.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мои главные ценности",
          "write",
          "~3 мин",
          "Напиши 4–5 предложений о своих главных ценностях. Используй core values, to value something, wisdom, contentment или inner peace, gratitude.",
          {
            answer:
              "Возможный вариант: My core values are honesty, kindness and freedom. I value my family and my friends more than money or success. I think wisdom is not about knowing many facts, but about understanding yourself and other people. Contentment and inner peace matter to me more than a big salary. Every evening I try to feel gratitude for three good things that happened during the day.",
          },
        ),
        task(
          "speak-1",
          "Что такое мудрость?",
          "speak",
          "~2 мин",
          "Ответь вслух: «Что для тебя значит быть мудрым человеком?» (3–4 предложения). Используй wisdom, virtue, self-knowledge, core values. Послушай образец.",
          {
            audio: [
              "For me, wisdom means knowing what really matters in life.",
              "A wise person has self-knowledge and doesn't need to impress others.",
              "Patience and kindness are virtues that I value in my grandparents.",
              "Inner peace is more important than fleeting success.",
            ],
          },
        ),
        task(
          "listen-1",
          "Услышь слово по смыслу",
          "listen",
          "~2 мин",
          "Послушай три предложения и запиши пропущенные слова: contentment, gratitude, self-knowledge.",
          {
            audio: [
              "After years of chasing success, he finally found a quiet sense of contentment.",
              "She wrote down three things she was thankful for as a daily exercise in gratitude.",
              "Honest self-knowledge is the beginning of wisdom.",
            ],
            answer: "1. contentment\n2. gratitude\n3. self-knowledge (и wisdom)",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-06",
      title: "Условные предложения и инверсия в философских рассуждениях",
      summary:
        "Учимся рассуждать о воображаемом и использовать инверсию после отрицательных наречий и в условных предложениях.",
      blocks: [
        p(
          "Философские рассуждения часто начинаются с воображаемой ситуации: If we knew the future, we would lose the joy of surprise. Здесь работает Second Conditional: условие нереально в настоящем или будущем (If + Past Simple), следствие — would + инфинитив. Для нереального прошлого используем Third Conditional: If people had known the consequences, they would have acted differently. Третий тип нужен, когда мы спорим о том, что уже произошло.",
        ),
        table(
          ["Конструкция", "Форма", "Пример"],
          [
            { cells: ["Second Conditional", "If + Past Simple, would + V1", "If we knew the future, we would lose the joy of surprise."], audio: ["If we knew the future, we would lose the joy of surprise."] },
            { cells: ["Third Conditional", "If + Past Perfect, would have + V3", "If people had known the consequences, they would have acted differently."] },
            { cells: ["Инверсия в условии (формально)", "Were + подлежащее + to V1", "Were we to know the future, we would lose the joy of surprise."] },
            { cells: ["Инверсия в условии (прошлое)", "Had + подлежащее + V3", "Had we known the truth, we would have made a different choice."], audio: ["Had we known the truth, we would have made a different choice."] },
            { cells: ["Инверсия после отрицательного наречия", "Never / Rarely / Seldom + вспом. глагол + подлежащее", "Never have philosophers agreed on one answer to this question."], audio: ["Never have philosophers agreed on one answer to this question."] },
            { cells: ["Only then / Only later", "Only then + вспом. глагол + подлежащее", "Only later did he understand the meaning of her words."] },
            { cells: ["Not until", "Not until … + вспом. глагол + подлежащее", "Not until we lose something do we understand its value."] },
          ],
        ),
        note(
          "В инверсии вспомогательный глагол ставится перед подлежащим: Never have philosophers agreed… (не Never philosophers have agreed…). В Present Simple и Past Simple появляется do / does / did: Rarely do we ask ourselves such questions. Only later did he understand… После If глагол would не ставится: If we knew… (не If we would know…). Конструкции Had we known…, Were we to know…, Should you need… звучат формально и уместны в эссе.",
        ),
        list([
          "If we knew everything about the future, life would become boring.",
          "If she had thought about the consequences, she would have chosen differently.",
          "Never have people stopped asking where we come from and why we are here.",
          "Rarely do we notice how quickly our habits shape our choices.",
          "Not until we face a difficult choice do we discover what we really value.",
        ]),
        quiz(
          [
            q(
              "В эссе ты пишешь: «Если бы мы знали будущее, мы бы потеряли радость неожиданности». Выбери правильный вариант.",
              [
                "If we knew the future, we would lose the joy of surprise.",
                "If we would know the future, we would lose the joy of surprise.",
                "If we knew the future, we will lose the joy of surprise.",
                "If we know the future, we would lose the joy of surprise.",
              ],
              0,
              "Second Conditional: If + Past Simple (knew), следствие — would + инфинитив (would lose).",
            ),
            q(
              "Закончите предложение с инверсией: «Never ___ on one answer to this question» (философы никогда не сходились в одном ответе).",
              ["have philosophers agreed", "philosophers have agreed", "philosophers agreed have", "did philosophers agreed"],
              0,
              "После Never в начале предложения вспомогательный глагол выносится перед подлежащим: Never have philosophers agreed…",
            ),
            q(
              "Выберите формульный вариант с инверсией, который точно передаёт смысл «Если бы мы тогда знали правду, мы бы сделали другой выбор».",
              [
                "Had we known the truth, we would have made a different choice.",
                "Had we knew the truth, we would have made a different choice.",
                "Have we known the truth, we would have made a different choice.",
                "If had we known the truth, we would have made a different choice.",
              ],
              0,
              "Инверсия Third Conditional: Had + подлежащее + V3 (known), следствие — would have + V3.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши с инверсией",
          "write",
          "~3 мин",
          "Перепиши предложения, используя инверсию:\n1. If we knew the future, we would lose the joy of surprise. → Were…\n2. If we had known the truth, we would have acted differently. → Had…\n3. Philosophers have never agreed on one answer. → Never…\n4. We rarely ask ourselves what really matters. → Rarely…\n5. He understood the meaning only later. → Only later…",
          {
            answer:
              "1. Were we to know the future, we would lose the joy of surprise.\n2. Had we known the truth, we would have acted differently.\n3. Never have philosophers agreed on one answer.\n4. Rarely do we ask ourselves what really matters.\n5. Only later did he understand the meaning.",
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в условных предложениях и инверсии",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. If we would know the future, we would lose the joy of surprise.\n2. Never philosophers have agreed on one answer to this question.\n3. Had we knew the truth, we would have made a different choice.\n4. Rarely we ask ourselves such difficult questions.\n5. If she had known about the consequences, she would made a different choice.",
          {
            answer:
              "1. If we knew the future, we would lose the joy of surprise.\n2. Never have philosophers agreed on one answer to this question.\n3. Had we known the truth, we would have made a different choice.\n4. Rarely do we ask ourselves such difficult questions.\n5. If she had known about the consequences, she would have made a different choice.",
          },
        ),
        task(
          "speak-1",
          "Воображаемые ситуации",
          "speak",
          "~2 мин",
          "Закончи вслух четыре предложения о воображаемом мире. Следи за формой глаголов в условной части и следствии. Послушай образцы.",
          {
            audio: [
              "If people could live forever, the planet would become overcrowded.",
              "If we had no memory of the past, we would repeat the same mistakes.",
              "Were we to forget the past, we would lose part of ourselves.",
              "Never before have people had access to so much information.",
            ],
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-07",
      title: "Сомнение, предположение и уверенность",
      summary:
        "Учимся осторожно формулировать мысль: выражать сомнение, предположение и уверенность с нужной степенью вежливости.",
      blocks: [
        p(
          "В философской дискуссии редко бывает уместно говорить категорично: «Это так, и всё». Гораздо естественнее показать, насколько ты уверен в своей мысли. «Я думаю, что…» — I think that…; «Мне кажется, что…» — It seems to me that…; «Можно возразить, что…» — It could be argued that…; «Нет сомнения, что…» — There is no doubt that…; «Я сомневаюсь, что…» — I doubt whether…; «В какой-то мере» — to some extent. Чем выше уверенность, тем сильнее конструкция: It is certain that… → It is likely that… → It seems to me that… → I doubt whether….",
        ),
        table(
          ["Уверенность", "Фраза", "Пример"],
          [
            { cells: ["полная уверенность", "There is no doubt that…", "There is no doubt that choice is a heavy responsibility."], audio: ["There is no doubt that choice is a heavy responsibility."] },
            { cells: ["высокая вероятность", "It is likely that…", "It is likely that people will always ask such questions."] },
            { cells: ["предположение", "It seems to me that…", "It seems to me that happiness depends on our attitude."], audio: ["It seems to me that happiness depends on our attitude."] },
            { cells: ["осторожное мнение", "It could be argued that…", "It could be argued that too much freedom creates anxiety."] },
            { cells: ["сомнение", "I doubt whether…", "I doubt whether we can ever fully understand consciousness."] },
            { cells: ["частичное согласие", "To some extent, …", "To some extent, I agree with the stoics."] },
            { cells: ["предположение о будущем", "Presumably, …", "Presumably, future generations will face similar questions."] },
            { cells: ["уверенное мнение", "It is clear that… / Clearly, …", "Clearly, not every choice is completely free."] },
          ],
        ),
        note(
          "После There is no doubt нужен союз that и придаточное предложение: There is no doubt that choice is hard (не *no doubt of choice is hard*). После I doubt — whether или if: I doubt whether… сомневаюсь, что… (не *I don't doubt whether*). Осторожные фразы It seems to me that…, It could be argued that… делают эссе более академичным и вежливым; не ставьте после них will.",
        ),
        list([
          "It seems to me that happiness depends more on our attitude than on money.",
          "There is no doubt that every choice has consequences.",
          "I doubt whether there is one answer that suits all people.",
          "It could be argued that modern life offers too many choices.",
          "To some extent, I agree with the idea that suffering can teach wisdom.",
        ]),
        quiz(
          [
            q(
              "Ты хочешь вежливо и осторожно возразить собеседнику в эссе. Выбери самую уместную академическую фразу.",
              [
                "It could be argued that happiness depends on our attitude, not on money.",
                "You are wrong: happiness depends on our attitude, not on money.",
                "Happiness depends on our attitude, and that's it.",
                "Maybe happiness is like, you know, attitude or something.",
              ],
              0,
              "It could be argued that… — принятая академическая формула осторожного мнения; остальные варианты либо слишком грубы, либо слишком разговорны.",
            ),
            q(
              "Выберите грамматически правильное предложение с выражением уверенности.",
              [
                "There is no doubt that choice is a heavy responsibility.",
                "There is no doubt choice is a heavy responsibility.",
                "There is no doubt of choice is a heavy responsibility.",
                "There has no doubt that choice is a heavy responsibility.",
              ],
              0,
              "Конструкция: There is no doubt that + подлежащее + сказуемое.",
            ),
            q(
              "Ты не уверен, что сознание можно объяснить научно. Какое предложение точнее передаёт сомнение?",
              [
                "I doubt whether science can ever fully explain consciousness.",
                "I am sure that science can explain consciousness.",
                "Science will never explain consciousness, and that is a fact.",
                "There is no doubt that science can explain consciousness.",
              ],
              0,
              "I doubt whether… — «сомневаюсь, что…»; остальные варианты выражают уверенность.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Шкала уверенности",
          "write",
          "~3 мин",
          "Напиши по одному предложению о свободе воли с разной степенью уверенности: 1) полная уверенность (There is no doubt that…), 2) предположение (It seems to me that…), 3) сомнение (I doubt whether…), 4) частичное согласие (To some extent, …).",
          {
            answer:
              "Возможные варианты:\n1. There is no doubt that our choices are influenced by our environment.\n2. It seems to me that we still have some freedom to decide how to react.\n3. I doubt whether anyone can prove that free will really exists.\n4. To some extent, I agree with the determinists, but I still believe in personal responsibility.",
          },
        ),
        task(
          "speak-1",
          "Согласись и поспорь",
          "speak",
          "~2 мин",
          "Прочитай утверждение и отреагируй вслух: сначала осторожно согласись, потом выскажи сомнение. «Happiness depends only on our attitude.» Используй To some extent…, It seems to me that…, I doubt whether… Послушай образец.",
          {
            audio: [
              "To some extent, I agree that our attitude matters more than money.",
              "It seems to me that health and relationships also play a big role.",
              "I doubt whether a positive attitude can solve every problem.",
              "There is no doubt that our way of thinking influences our mood.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в выражениях мнения",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. It seems to me that happiness depends from our attitude.\n2. There is no doubt of choice is a heavy responsibility.\n3. I doubt whether there is not one answer for everyone.\n4. To some extent I am agree with the stoics.",
          {
            answer:
              "1. It seems to me that happiness depends on our attitude.\n2. There is no doubt that choice is a heavy responsibility.\n3. I doubt whether there is one answer for everyone.\n4. To some extent I agree with the stoics.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-08",
      title: "Пишу эссе «В чём смысл жизни?»",
      summary:
        "Собираем эссе из 8–10 предложений: тезис, аргументы, контраргумент и вывод с опорой на философскую лексику.",
      blocks: [
        p(
          "Эссе «В чём смысл жизни?» — это рассуждение, а не набор красивых фраз. Объём — 8–10 предложений. Надёжная структура: вступление (вопрос и твоя позиция) → аргумент 1 с примером → аргумент 2 с примером → контраргумент и ответ на него → вывод. Старайтесь не только называть понятия, но и объяснять их своими словами: читатель должен видеть логику твоей мысли.",
        ),
        list(
          [
            "1) Вступление: The question of the meaning of life has concerned people for centuries.",
            "2) Тезис: In my opinion, there is no single answer that works for everyone.",
            "3) Аргумент 1: Some people find meaning in their family and in the people they love.",
            "4) Пример: For my grandmother, a quiet evening with her children is more meaningful than any success.",
            "5) Аргумент 2: Others find fulfilment in their work, art or volunteering.",
            "6) Контраргумент: It could be argued that meaning must come from something bigger than everyday life.",
            "7) Ответ: However, I believe that small daily choices give our lives a sense of purpose.",
            "8) Вывод: In conclusion, the meaning of life is something we create, not something we discover.",
          ],
          true,
        ),
        table(
          ["Фраза", "Функция", "Пример"],
          [
            { cells: ["The question of … has concerned people for centuries.", "вступление", "The question of the meaning of life has concerned people for centuries."], audio: ["The question of the meaning of life has concerned people for centuries."] },
            { cells: ["In my opinion, there is no single answer…", "тезис", "In my opinion, there is no single answer to this question."] },
            { cells: ["Some people find meaning in… Others…", "аргументы", "Some people find meaning in art, while others find it in helping people."] },
            { cells: ["It could be argued that…", "контраргумент", "It could be argued that happiness is impossible without others."] },
            { cells: ["However, I believe that…", "ответ на контраргумент", "However, I believe that we can create meaning ourselves."] },
            { cells: ["In conclusion, …", "вывод", "In conclusion, the meaning of life is something we create."] },
          ],
        ),
        note(
          "Перед сдачей проверьте: 1) 8–10 предложений и чёткая структура; 2) не меньше двух условных предложений (If + Past Simple, would…) и одного инверсионного (Never…, Had…, Only…) — если они уместны; 3) фразы для выражения мнения и уверенности (It seems to me that…, There is no doubt that…); 4) нет кальки *the sense of life*; 5) вывод отвечает на вопрос, поставленный во вступлении.",
        ),
        quiz(
          [
            q(
              "Выберите лучший тезис для эссе «В чём смысл жизни?».",
              [
                "In my opinion, there is no single answer to this question, and each person creates meaning through their own choices.",
                "Everyone knows that the meaning of life is happiness.",
                "I don't know the answer to this question, so I will write about something else.",
                "The meaning of life is a question that philosophers have studied for centuries.",
              ],
              0,
              "Тезис должен выражать твою позицию по вопросу; B — общее утверждение без объяснения, C — отказ от темы, D — лишь констатация факта.",
            ),
            q(
              "Какое предложение лучше всего подходит для контраргумента в эссе о смысле жизни?",
              [
                "It could be argued that true meaning must come from something larger than everyday life.",
                "For example, my grandmother loves her garden.",
                "In conclusion, I think everyone is different.",
                "The meaning of life is a topic that people discuss.",
              ],
              0,
              "It could be argued that… вводит противоположную точку зрения, которую затем можно опровергнуть.",
            ),
            q(
              "Найдите предложение с грамматической ошибкой, которое не стоит брать в эссе.",
              [
                "If people would know the future, they would lose the joy of surprise.",
                "If people knew the future, they would lose the joy of surprise.",
                "Never have philosophers agreed on one answer to this question.",
                "Had we known the truth, we would have acted differently.",
              ],
              0,
              "В условной части Second Conditional не ставится would: If people knew…, а не *If people would know…*.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе «В чём смысл жизни?»",
          "write",
          "~7 мин",
          "Напиши эссе из 8–10 предложений по плану из урока: вступление → тезис → аргумент 1 с примером → аргумент 2 → контраргумент → ответ на него → вывод. Используй не меньше пяти слов и выражений из тем: the meaning of life, a sense of purpose, fulfilment, free will, core values, inner peace, fleeting, profound, It seems to me that…, It could be argued that….",
          {
            answer:
              "Образец: The question of the meaning of life has concerned people for centuries. In my opinion, there is no single answer that works for everyone. Some people find meaning in their family and in the people they love. For my grandmother, a quiet evening with her children is more meaningful than any success. Others find fulfilment in their work, in art or in volunteering. It could be argued that true meaning must come from something bigger than everyday life. However, I believe that our small daily choices give our lives a sense of purpose. If we knew the future completely, we would lose the joy of surprise and the freedom to choose. In conclusion, the meaning of life is something we create through our choices, not something we simply discover.",
          },
        ),
        task(
          "speak-1",
          "Расскажи эссе вслух",
          "speak",
          "~3 мин",
          "Расскажи своё эссе по памяти (8–10 предложений). Используй вступление, два аргумента, контраргумент и вывод. Послушай фразы-опоры и следи за интонацией.",
          {
            audio: [
              "The question of the meaning of life has concerned people for centuries.",
              "In my opinion, there is no single answer that works for everyone.",
              "Some people find meaning in their family; others find fulfilment in their work.",
              "It could be argued that meaning must come from something bigger than everyday life.",
              "In conclusion, the meaning of life is something we create through our choices.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи эссе по памяти. Через 3 дня перепиши его, заменив два аргумента и добавив одно инверсионное предложение (Never…, Only…, Had…). Сравни оба варианта и отметь, что стало убедительнее.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-philosophy-meaning-09",
      title: "Философская дискуссия",
      summary:
        "Учимся вести спокойный философский спор: уточнять понятия, приводить примеры и вежливо возражать.",
      blocks: [
        p(
          "Философская дискуссия отличается от бытового спора тем, что собеседники сначала договариваются о значениях слов. Прежде чем возражать, уточните: What do you mean by freedom? Do you mean freedom from society or freedom to choose? Полезные ходы: It depends on what we mean by… (зависит от того, что мы понимаем под…), That's a fair point, but… (справедливо, но…), I see it differently (я вижу это иначе), Let's take an example (давайте возьмём пример), You could argue that… (можно возразить, что…).",
        ),
        table(
          ["Ход дискуссии", "Фраза", "Пример"],
          [
            { cells: ["уточнение", "What do you mean by…?", "What do you mean by freedom?"], audio: ["What do you mean by freedom?"] },
            { cells: ["осторожный ответ", "It depends on what we mean by…", "It depends on what we mean by freedom."] },
            { cells: ["частичное согласие", "That's a fair point, but…", "That's a fair point, but our choices are not completely free."] },
            { cells: ["несогласие", "I see it differently.", "I see it differently: I think responsibility comes first."] },
            { cells: ["просьба о примере", "Could you give an example?", "Could you give an example of a truly free choice?"] },
            { cells: ["приведение примера", "Let's take an example.", "Let's take an example: choosing a university."] },
            { cells: ["возражение", "You could argue that…", "You could argue that even our taste in music is not our own."] },
          ],
        ),
        note(
          "В дискуссии важно не только что сказать, но и как. Избегайте категоричных фраз You are wrong и That's nonsense — они звучат агрессивно. Используйте I see your point, but…, I'm not sure I agree…, I'd argue that… Вежливый вопрос Could you explain what you mean by…? помогает уточнить понятие, а не переходить на личности. В конце полезно подвести итог: So, if I understand you correctly, ….",
        ),
        list([
          "— Do you think our choices are really free? — It depends on what we mean by freedom.",
          "— I believe we are completely free. — That's a fair point, but what about the influence of our family and culture?",
          "— Could you give an example of a truly free choice? — Let's take an example: choosing a university.",
          "— Some people say fate decides everything. — I see it differently: I think we still have responsibility for our decisions.",
          "— So, if I understand you correctly, you believe that meaning is something we create. — Exactly.",
        ]),
        quiz(
          [
            q(
              "В дискуссии собеседник говорит: «Свобода — это главное в жизни». Ты хочешь уточнить, что он имеет в виду. Какая реплика самая вежливая и точная?",
              [
                "What exactly do you mean by freedom?",
                "You are wrong about freedom.",
                "Freedom is not important at all.",
                "Everyone knows what freedom means.",
              ],
              0,
              "Уточняющий вопрос What do you mean by…? помогает договориться о значении слова, не вступая в спор.",
            ),
            q(
              "Ты частично согласен с собеседником, но хочешь добавить возражение. Выбери лучшую реплику.",
              [
                "That's a fair point, but our choices are also shaped by our environment.",
                "No, that's nonsense.",
                "Yes, you are completely right about everything.",
                "I don't care about this question.",
              ],
              0,
              "That's a fair point, but… — вежливое частичное согласие с последующим возражением.",
            ),
            q(
              "Собеседник утверждает, что даже вкус в музыке не является нашим собственным. Как вежливо возразить, используя конструкцию you could argue that…?",
              [
                "You could argue that, but many people choose music that their parents dislike.",
                "You could argue that, so you are right.",
                "You could argue that, and I don't want to discuss it.",
                "You could argue that, but I am always right.",
              ],
              0,
              "Конструкция you could argue that… вводит контраргумент; продолжение с but и примером делает возражение убедительным.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Философский диалог",
          "speak",
          "~3 мин",
          "Разыграй вслух диалог из 5–6 реплик на тему «Свободны ли мы в своих выборах?». Обязательно используй уточнение (What do you mean by…?), частичное согласие (That's a fair point, but…), пример (Let's take an example…) и итог (So, if I understand you correctly…).",
          {
            audio: [
              "What do you mean by freedom?",
              "It depends on what we mean by freedom.",
              "That's a fair point, but our choices are shaped by our family and culture.",
              "Let's take an example: choosing a university.",
              "So, if I understand you correctly, you believe that meaning is something we create.",
            ],
          },
        ),
        task(
          "listen-1",
          "Какая стратегия использована?",
          "listen",
          "~2 мин",
          "Послушай четыре реплики и определи стратегию: уточнение, частичное согласие, возражение или подведение итога.",
          {
            audio: [
              "What exactly do you mean by happiness?",
              "That's a fair point, but happiness is not only about money.",
              "I see it differently: I think responsibility comes first.",
              "So, if I understand you correctly, you believe that meaning is something we create.",
            ],
            answer:
              "1. Уточнение (What exactly do you mean by…?)\n2. Частичное согласие (That's a fair point, but…)\n3. Возражение (I see it differently…)\n4. Подведение итога (So, if I understand you correctly…)",
          },
        ),
        task(
          "teacher-1",
          "Оцени дискуссию по чек-листу",
          "teacher",
          "~2 мин",
          "Оцени свой диалог из задания speak-1: 1) 5–6 реплик; 2) использованы все четыре стратегии; 3) не меньше одного уточняющего вопроса; 4) нет грубых фраз (You are wrong, That's nonsense); 5) аргументы подкреплены примерами; 6) тон спокойный и доброжелательный. Попроси преподавателя или однокурсника продолжить спор, задав встречный вопрос.",
        ),
      ],
    },
  ],
};
