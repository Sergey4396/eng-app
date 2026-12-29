// Уровень B2.2 (вторая ступень B2): чек-лист «что нужно знать и уметь» по 16 темам.
// Завершение B2: свободная речь на темы общества, культуры и будущего — социальные изменения,
// поколения, урбанизация, цифровая грамотность, искусство и дизайн, биоэтика, межкультурный этикет,
// закон и справедливость, экономика и бизнес, политика, критическое мышление, волонтёрство,
// мода, философия, потребление и реклама, религии и верования.
// id пунктов стабильные (b2b-<тема>-<номер>): по ним хранятся отметки прогресса и разделы уроков.

export type B2BItem = {
  id: string;
  text: string;
  example?: string;
};

export type B2BGroup = {
  slug: string;
  title: string;
  description: string;
  items: B2BItem[];
};

export const B2B_GROUPS: B2BGroup[] = [
  {
    slug: "society-change",
    title: "Общество и социальные изменения",
    description:
      "Обсуждаем ценности, равенство, стереотипы и перемены в обществе; учимся рассуждать и аргументировать.",
    items: [
      {
        id: "b2b-society-change-01",
        text: "Называю ключевые социальные ценности и нормы современного общества.",
        example: "Equality, freedom, respect for diversity and responsibility are important social values.",
      },
      {
        id: "b2b-society-change-02",
        text: "Говорю о социальных изменениях и их причинах.",
        example: "Technology and globalisation have changed the way people communicate and work.",
      },
      {
        id: "b2b-society-change-03",
        text: "Использую лексику для описания равенства, разнообразия и толерантности.",
        example: "a diverse society, equal opportunities, to treat everyone with respect, to accept differences",
      },
      {
        id: "b2b-society-change-04",
        text: "Говорю о стереотипах и предрассудках и о том, как их преодолевать.",
        example: "Stereotypes can be harmful. We should challenge prejudice through education.",
      },
      {
        id: "b2b-society-change-05",
        text: "Использую пассивный залог, чтобы говорить об общественных процессах.",
        example: "New laws are passed every year. Many traditions are being reconsidered by young people.",
      },
      {
        id: "b2b-society-change-06",
        text: "Выражаю мнение о социальных проблемах и предлагаю решения.",
        example: "In my view, loneliness in big cities should be tackled by creating more community spaces.",
      },
      {
        id: "b2b-society-change-07",
        text: "Использую условные предложения и модальные глаголы в рассуждениях об обществе.",
        example: "If governments invested more in education, society would become more equal.",
      },
      {
        id: "b2b-society-change-08",
        text: "Пишу короткое эссе «Что изменилось в обществе за последние 20 лет» (8–10 предложений).",
        example: "Over the past twenty years, society has changed dramatically. The internet has transformed how we work and communicate…",
      },
      {
        id: "b2b-society-change-09",
        text: "Участвую в дискуссии о социальных изменениях (5–6 реплик).",
        example: "— Do you think society has become more tolerant? — In some ways, yes, but there is still a lot to do.",
      },
    ],
  },
  {
    slug: "generations",
    title: "Поколения: отцы и дети",
    description:
      "Говорим о разных поколениях, воспитании, молодёжи и конфликте поколений.",
    items: [
      {
        id: "b2b-generations-01",
        text: "Называю представителей разных поколений и говорю об их особенностях.",
        example: "the older generation, baby boomers, Generation Z, teenagers, middle-aged people, the elderly",
      },
      {
        id: "b2b-generations-02",
        text: "Говорю о конфликте поколений и его причинах.",
        example: "The generation gap often appears because young and old people have different values and habits.",
      },
      {
        id: "b2b-generations-03",
        text: "Использую лексику о воспитании и взрослении.",
        example: "upbringing, to bring up children, to set rules, to become independent, to grow up, adulthood",
      },
      {
        id: "b2b-generations-04",
        text: "Говорю о влиянии семьи и общества на молодёжь.",
        example: "Parents and friends have a strong influence on teenagers. Peer pressure can make young people take risks.",
      },
      {
        id: "b2b-generations-05",
        text: "Использую косвенную речь, чтобы передать мнения представителей разных поколений.",
        example: "My grandfather says that young people spend too much time online. He added that we should read more books.",
      },
      {
        id: "b2b-generations-06",
        text: "Сравниваю жизнь молодёжи раньше и теперь.",
        example: "Fifty years ago, teenagers had fewer opportunities to travel, but they spent more time outdoors.",
      },
      {
        id: "b2b-generations-07",
        text: "Выражаю согласие и несогласие в споре о поколениях.",
        example: "I see your point, but I don't think young people are less hard-working than their parents.",
      },
      {
        id: "b2b-generations-08",
        text: "Пишу короткий текст «Чему старшее поколение может научить молодёжь» (6–7 предложений).",
        example: "Older people can teach young people patience, practical skills and respect for history.",
      },
      {
        id: "b2b-generations-09",
        text: "Рассказываю о своих отношениях с родителями или старшими родственниками (5–6 предложений).",
        example: "I get on well with my grandparents. They often tell me stories about their childhood.",
      },
    ],
  },
  {
    slug: "urbanisation",
    title: "Урбанизация и комфортная среда",
    description:
      "Обсуждаем рост городов, городские проблемы и то, каким должен быть комфортный город.",
    items: [
      {
        id: "b2b-urbanisation-01",
        text: "Называю причины и последствия урбанизации.",
        example: "People move to cities in search of work and better services. As a result, cities are growing rapidly.",
      },
      {
        id: "b2b-urbanisation-02",
        text: "Описываю проблемы больших городов: пробки, жильё, шум, экология.",
        example: "Overcrowded streets, high rents, noise pollution and a lack of green spaces are common problems.",
      },
      {
        id: "b2b-urbanisation-03",
        text: "Говорю о комфортной городской среде: парки, общественные пространства, инфраструктура.",
        example: "Well-designed public spaces, safe cycle lanes and green zones make a city comfortable to live in.",
      },
      {
        id: "b2b-urbanisation-04",
        text: "Использую лексику об общественном транспорте и городской мобильности.",
        example: "reliable public transport, car sharing, pedestrian zones, to reduce traffic, a well-connected area",
      },
      {
        id: "b2b-urbanisation-05",
        text: "Использую пассив и относительные придаточные для описания городских проектов.",
        example: "A new park, which was designed by local architects, will be opened next year.",
      },
      {
        id: "b2b-urbanisation-06",
        text: "Сравниваю жизнь в мегаполисе, небольшом городе и пригороде.",
        example: "Living in the suburbs is quieter and cheaper, but you depend on your car.",
      },
      {
        id: "b2b-urbanisation-07",
        text: "Предлагаю решения городских проблем с should, could и need to.",
        example: "The city should invest in public transport, and residents need to use their cars less often.",
      },
      {
        id: "b2b-urbanisation-08",
        text: "Пишу короткий текст «Каким я хочу видеть свой город через 10 лет» (7–8 предложений).",
        example: "In ten years, I would like my city to have more parks and clean rivers. I hope the centre will become car-free.",
      },
      {
        id: "b2b-urbanisation-09",
        text: "Участвую в обсуждении проекта благоустройства района (5–6 реплик).",
        example: "— I think we need a new sports ground here. — I agree, but where will the parking be?",
      },
    ],
  },
  {
    slug: "digital-literacy",
    title: "Информация и цифровая грамотность",
    description:
      "Учимся критически относиться к информации в интернете: фейки, манипуляции, приватность и алгоритмы.",
    items: [
      {
        id: "b2b-digital-literacy-01",
        text: "Различаю факты, мнения и фейки в интернете.",
        example: "A fact can be checked; an opinion is someone's personal view; fake news is deliberately false information.",
      },
      {
        id: "b2b-digital-literacy-02",
        text: "Называю виды дезинформации и манипуляции в медиа.",
        example: "misinformation, disinformation, clickbait headlines, manipulated photos, half-truths",
      },
      {
        id: "b2b-digital-literacy-03",
        text: "Говорю о цифровой приватности и защите личных данных.",
        example: "Your personal data can be leaked if you use weak passwords or share too much online.",
      },
      {
        id: "b2b-digital-literacy-04",
        text: "Использую лексику об алгоритмах, лентах новостей и пузыре фильтров.",
        example: "Social media algorithms create filter bubbles, so we mostly see content that matches our views.",
      },
      {
        id: "b2b-digital-literacy-05",
        text: "Объясняю, как проверять источники и информацию.",
        example: "You should check the author, the date and other reliable sources before sharing a post.",
      },
      {
        id: "b2b-digital-literacy-06",
        text: "Использую косвенную речь, чтобы передать чужие заявления и слухи.",
        example: "The article claimed that the vaccine was dangerous, but scientists denied it.",
      },
      {
        id: "b2b-digital-literacy-07",
        text: "Выражаю мнение о свободе слова и цензуре в интернете.",
        example: "In my opinion, platforms should remove harmful content but not limit freedom of speech.",
      },
      {
        id: "b2b-digital-literacy-08",
        text: "Пишу короткий текст «Как отличить правду от фейка» (7–8 предложений).",
        example: "First, check who wrote the article. Then look for the same news on trusted websites…",
      },
      {
        id: "b2b-digital-literacy-09",
        text: "Веду дискуссию о социальных сетях и их влиянии (5–6 реплик).",
        example: "— Do social networks bring people together? — They connect us, but they can also make us feel lonely.",
      },
    ],
  },
  {
    slug: "visual-arts",
    title: "Живопись, скульптура и дизайн",
    description:
      "Описываем произведения искусства, говорим о стилях, техниках и дизайне, выражаем впечатления.",
    items: [
      {
        id: "b2b-visual-arts-01",
        text: "Называю жанры и виды изобразительного искусства.",
        example: "a portrait, a still life, a landscape, a seascape, sculpture, graphics, street art, photography",
      },
      {
        id: "b2b-visual-arts-02",
        text: "Описываю картину или скульптуру: композиция, цвет, настроение.",
        example: "The painting is dominated by warm colours. The composition is balanced, and the mood is peaceful.",
      },
      {
        id: "b2b-visual-arts-03",
        text: "Говорю о материалах и техниках художника и скульптора.",
        example: "oil on canvas, watercolour, charcoal, bronze, marble, clay, carving, brushstrokes",
      },
      {
        id: "b2b-visual-arts-04",
        text: "Использую лексику для описания дизайна и эстетики.",
        example: "minimalist, elegant, functional, bold colours, a striking design, a sense of harmony, aesthetic",
      },
      {
        id: "b2b-visual-arts-05",
        text: "Выражаю впечатление и даю оценку произведению искусства.",
        example: "The painting made a strong impression on me. It is thought-provoking and beautifully executed.",
      },
      {
        id: "b2b-visual-arts-06",
        text: "Использую относительные придаточные и причастные обороты в описании.",
        example: "The sculpture standing in the square was created by a local artist. It is a work that everyone recognises.",
      },
      {
        id: "b2b-visual-arts-07",
        text: "Говорю о современном искусстве и стрит-арте.",
        example: "Some people consider graffiti to be vandalism, while others see it as a form of contemporary art.",
      },
      {
        id: "b2b-visual-arts-08",
        text: "Пишу короткое описание любимого произведения искусства (7–8 предложений).",
        example: "One of my favourite paintings is «Girl with a Pearl Earring» by Johannes Vermeer…",
      },
      {
        id: "b2b-visual-arts-09",
        text: "Представляю свой творческий проект или идею дизайна (5–6 предложений).",
        example: "My project is a poster for a school art festival. I used bright colours and simple shapes to attract attention.",
      },
    ],
  },
  {
    slug: "bioethics",
    title: "Биоэтика и научный прогресс",
    description:
      "Обсуждаем достижения медицины и генетики и этические дилеммы, которые они вызывают.",
    items: [
      {
        id: "b2b-bioethics-01",
        text: "Называю достижения современной медицины и биологии.",
        example: "gene therapy, organ transplantation, vaccination, in vitro fertilisation, prosthetics, longevity research",
      },
      {
        id: "b2b-bioethics-02",
        text: "Говорю об этических дилеммах научного прогресса.",
        example: "Scientists face difficult ethical dilemmas when they edit human genes or extend people's lives.",
      },
      {
        id: "b2b-bioethics-03",
        text: "Использую лексику о генетике и редактировании генов.",
        example: "DNA, genes, genetic engineering, gene editing, hereditary diseases, to alter genetic code",
      },
      {
        id: "b2b-bioethics-04",
        text: "Говорю о трансплантации органов, донорстве и продлении жизни.",
        example: "organ donation, a donor, a waiting list, to save a life, life expectancy, ageing, to prolong life",
      },
      {
        id: "b2b-bioethics-05",
        text: "Выражаю сомнение, обеспокоенность и надежду.",
        example: "I am concerned about the consequences of cloning. There is hope that gene therapy will cure serious diseases.",
      },
      {
        id: "b2b-bioethics-06",
        text: "Использую модальные глаголы и условные предложения в этических рассуждениях.",
        example: "If gene editing were available to everyone, it could lead to serious inequality. We must not use it for cosmetic reasons.",
      },
      {
        id: "b2b-bioethics-07",
        text: "Привожу аргументы «за» и «против» и делаю уступки.",
        example: "Admittedly, gene therapy is expensive, but in the long run it can save millions of lives.",
      },
      {
        id: "b2b-bioethics-08",
        text: "Пишу короткое эссе «Имеем ли мы право вмешиваться в природу человека?» (8–10 предложений).",
        example: "Recent advances in genetics have raised an important question: should scientists change human DNA?…",
      },
      {
        id: "b2b-bioethics-09",
        text: "Участвую в дебатах о биоэтике (5–6 реплик).",
        example: "— Should parents be allowed to choose their child's eye colour? — I don't think so. It would turn children into products.",
      },
    ],
  },
  {
    slug: "intercultural-etiquette",
    title: "Межкультурные различия и этикет",
    description:
      "Говорим о культурных различиях, правилах этикета и о том, как избежать неловких ситуаций за границей.",
    items: [
      {
        id: "b2b-intercultural-etiquette-01",
        text: "Говорю о культурных различиях и культурном шоке.",
        example: "When I first moved abroad, I experienced culture shock because everything seemed different.",
      },
      {
        id: "b2b-intercultural-etiquette-02",
        text: "Называю правила этикета в разных странах.",
        example: "In Japan, people bow when they greet each other. In many countries, it is polite to bring a small gift when you visit someone.",
      },
      {
        id: "b2b-intercultural-etiquette-03",
        text: "Говорю о личном пространстве, жестах и невербальном общении.",
        example: "Personal space, eye contact and gestures can mean different things in different cultures.",
      },
      {
        id: "b2b-intercultural-etiquette-04",
        text: "Использую лексику о вежливости, прямолинейности и субординации.",
        example: "Being too direct can seem rude in some cultures. In many Asian countries, hierarchy is very important.",
      },
      {
        id: "b2b-intercultural-etiquette-05",
        text: "Знаю, какие темы и жесты могут быть неуместны в другой культуре.",
        example: "It is better to avoid discussing religion or politics with strangers. Some gestures are considered offensive.",
      },
      {
        id: "b2b-intercultural-etiquette-06",
        text: "Использую условные предложения, чтобы дать совет путешественнику.",
        example: "If you travel to India, you should take off your shoes before entering someone's home.",
      },
      {
        id: "b2b-intercultural-etiquette-07",
        text: "Сравниваю правила поведения в России и другой стране.",
        example: "In Russia, people usually shake hands when they meet, while in Japan a bow is more common.",
      },
      {
        id: "b2b-intercultural-etiquette-08",
        text: "Пишу короткий гид «Правила этикета в моей стране» для иностранца (7–8 предложений).",
        example: "Welcome to Russia! When you meet someone for the first time, a handshake is expected…",
      },
      {
        id: "b2b-intercultural-etiquette-09",
        text: "Разыгрываю диалог с иностранным гостем (5–6 реплик).",
        example: "— Should I bring anything when I visit your family? — Just some flowers or sweets would be lovely.",
      },
    ],
  },
  {
    slug: "law-justice",
    title: "Закон и справедливость",
    description:
      "Обсуждаем преступления, наказания, суд и справедливость, учимся говорить об этом корректно и аргументированно.",
    items: [
      {
        id: "b2b-law-justice-01",
        text: "Называю участников судебного процесса и виды преступлений.",
        example: "a judge, a jury, a lawyer, a witness, a suspect; theft, burglary, fraud, vandalism, murder",
      },
      {
        id: "b2b-law-justice-02",
        text: "Говорю о наказаниях и целях наказания.",
        example: "a fine, community service, a prison sentence, life imprisonment, the death penalty; to punish, to deter, to rehabilitate",
      },
      {
        id: "b2b-law-justice-03",
        text: "Использую пассивный залог, чтобы описывать преступления и судебные процессы.",
        example: "The bank was robbed last night. The suspect was arrested and will be questioned today.",
      },
      {
        id: "b2b-law-justice-04",
        text: "Говорю о справедливости и равенстве перед законом.",
        example: "Everyone should be equal before the law, regardless of their income or social status.",
      },
      {
        id: "b2b-law-justice-05",
        text: "Использую лексику о вине, доказательствах и вердикте.",
        example: "The jury found him guilty. There was not enough evidence to prove his innocence.",
      },
      {
        id: "b2b-law-justice-06",
        text: "Выражаю мнение о смертной казни, тюрьме и реабилитации.",
        example: "In my opinion, prisons should focus on rehabilitation rather than punishment.",
      },
      {
        id: "b2b-law-justice-07",
        text: "Обсуждаю громкие дела и новости о преступлениях.",
        example: "The trial attracted a lot of media attention. The court sentenced him to five years in prison.",
      },
      {
        id: "b2b-law-justice-08",
        text: "Пишу короткий текст «Что такое справедливое наказание?» (7–8 предложений).",
        example: "A fair punishment should fit the crime. It should protect society and give the offender a chance to change…",
      },
      {
        id: "b2b-law-justice-09",
        text: "Участвую в дискуссии о преступности в городе (5–6 реплик).",
        example: "— Why has crime increased in our area? — I think it's because there are fewer police officers on the streets.",
      },
    ],
  },
  {
    slug: "business-economy",
    title: "Экономика и бизнес",
    description:
      "Говорим об экономике, стартапах, финансах компаний, маркетинге и бизнес-идеях.",
    items: [
      {
        id: "b2b-business-economy-01",
        text: "Называю основные экономические понятия: рынок, спрос, предложение, инфляция.",
        example: "market, supply and demand, inflation, recession, unemployment, economic growth",
      },
      {
        id: "b2b-business-economy-02",
        text: "Говорю о стартапах и малом бизнесе.",
        example: "to launch a startup, to attract investors, a small business owner, to run a company",
      },
      {
        id: "b2b-business-economy-03",
        text: "Описываю финансовые показатели компании: прибыль, убыток, выручка.",
        example: "The company made a profit of two million dollars last year. Unfortunately, the next quarter brought a loss.",
      },
      {
        id: "b2b-business-economy-04",
        text: "Говорю о налогах, торговле и глобализации.",
        example: "to pay taxes, international trade, to export goods, globalisation, free trade",
      },
      {
        id: "b2b-business-economy-05",
        text: "Использую лексику о маркетинге, брендах и рекламе.",
        example: "marketing strategy, a brand, brand loyalty, target audience, advertising campaign",
      },
      {
        id: "b2b-business-economy-06",
        text: "Использую пассивный залог и условные предложения в разговоре об экономике.",
        example: "If the company invested more in research, it would be more competitive. New products are tested before they are launched.",
      },
      {
        id: "b2b-business-economy-07",
        text: "Объясняю, как экономические решения влияют на людей.",
        example: "Rising prices affect families with low incomes the most.",
      },
      {
        id: "b2b-business-economy-08",
        text: "Пишу короткий бизнес-план или описание стартапа (7–8 предложений).",
        example: "Our startup offers an app that helps people find local farmers' markets. We plan to earn money through advertising…",
      },
      {
        id: "b2b-business-economy-09",
        text: "Представляю свою бизнес-идею (5–6 предложений).",
        example: "I would like to open a coffee shop where students can study. Our main advantage will be low prices and a quiet atmosphere.",
      },
    ],
  },
  {
    slug: "politics-government",
    title: "Политика и государство",
    description:
      "Обсуждаем устройство государства, выборы, права граждан и роль политики в жизни общества.",
    items: [
      {
        id: "b2b-politics-government-01",
        text: "Называю политические системы и институты государства.",
        example: "democracy, a republic, a monarchy, parliament, the government, the president, the constitution",
      },
      {
        id: "b2b-politics-government-02",
        text: "Говорю о выборах и избирательном процессе.",
        example: "to hold an election, to vote for a candidate, a political party, a campaign, the right to vote",
      },
      {
        id: "b2b-politics-government-03",
        text: "Использую лексику о правах и обязанностях граждан.",
        example: "citizenship, civil rights, freedom of speech, to obey the law, to pay taxes",
      },
      {
        id: "b2b-politics-government-04",
        text: "Говорю о роли государства в жизни общества.",
        example: "The state is responsible for education, healthcare and social protection.",
      },
      {
        id: "b2b-politics-government-05",
        text: "Использую пассив и модальные глаголы, чтобы говорить о законах и реформах.",
        example: "The new law was passed by parliament. The reform must be carried out as soon as possible.",
      },
      {
        id: "b2b-politics-government-06",
        text: "Выражаю мнение о политике и гражданской ответственности.",
        example: "In my opinion, every citizen should take an interest in politics and vote in elections.",
      },
      {
        id: "b2b-politics-government-07",
        text: "Использую косвенную речь, чтобы передать заявления политиков.",
        example: "The minister announced that taxes would be reduced next year. He promised that new jobs would be created.",
      },
      {
        id: "b2b-politics-government-08",
        text: "Пишу короткое обращение к депутату или в редакцию (7–8 предложений).",
        example: "Dear Mr Ivanov, I am writing to express my concern about the lack of sports facilities in our district…",
      },
      {
        id: "b2b-politics-government-09",
        text: "Участвую в дискуссии «Нужно ли снижать возраст для голосования?» (5–6 реплик).",
        example: "— I think sixteen-year-olds should be allowed to vote. — I'm not sure. Are they mature enough to make such decisions?",
      },
    ],
  },
  {
    slug: "critical-thinking",
    title: "Критическое мышление и аргументация",
    description:
      "Учимся отличать факты от мнений, замечать логические ошибки и аргументировать свою позицию.",
    items: [
      {
        id: "b2b-critical-thinking-01",
        text: "Отличаю факт от мнения и предположения.",
        example: "«Water boils at 100°C» — факт. «Coffee tastes better than tea» — мнение.",
      },
      {
        id: "b2b-critical-thinking-02",
        text: "Называю логические ошибки и умею их замечать.",
        example: "a false cause, a generalisation, a personal attack, an appeal to emotion, a false dilemma",
      },
      {
        id: "b2b-critical-thinking-03",
        text: "Использую лексику для анализа аргументов: утверждение, доказательство, вывод.",
        example: "a claim, evidence, an assumption, a premise, a conclusion, to support an argument",
      },
      {
        id: "b2b-critical-thinking-04",
        text: "Задаю уточняющие вопросы и проверяю основания утверждений.",
        example: "What makes you think so? Could you give an example? How do you know that?",
      },
      {
        id: "b2b-critical-thinking-05",
        text: "Различаю объективное и субъективное, причину и следствие.",
        example: "The report gives objective data, while the comment reflects a subjective opinion. Correlation does not always mean causation.",
      },
      {
        id: "b2b-critical-thinking-06",
        text: "Использую связки и вводные конструкции в рассуждении.",
        example: "On the one hand… on the other hand…; therefore; it follows that; to some extent",
      },
      {
        id: "b2b-critical-thinking-07",
        text: "Оцениваю надёжность источника и силу аргумента.",
        example: "A scientific study is usually more reliable than an anonymous post on social media.",
      },
      {
        id: "b2b-critical-thinking-08",
        text: "Пишу короткое рассуждение «Почему важно сомневаться?» (7–8 предложений).",
        example: "Questioning information helps us avoid mistakes. If we accepted every claim, we would easily be manipulated…",
      },
      {
        id: "b2b-critical-thinking-09",
        text: "Участвую в дискуссии, проверяя аргументы собеседника (5–6 реплик).",
        example: "— Everyone says this diet works. — Who exactly says that? Is there any scientific evidence?",
      },
    ],
  },
  {
    slug: "volunteering-charity",
    title: "Волонтёрство и благотворительность",
    description:
      "Говорим о волонтёрских проектах, благотворительных организациях и помощи другим людям.",
    items: [
      {
        id: "b2b-volunteering-charity-01",
        text: "Называю виды волонтёрской деятельности и благотворительных организаций.",
        example: "a volunteer, a charity, a non-profit organisation, a shelter, a fundraising event, community service",
      },
      {
        id: "b2b-volunteering-charity-02",
        text: "Говорю о благотворительных акциях и сборе средств.",
        example: "to raise money for charity, to donate, a donation, to organise a charity concert, to support a cause",
      },
      {
        id: "b2b-volunteering-charity-03",
        text: "Использую лексику о помощи нуждающимся и социальной поддержке.",
        example: "the homeless, elderly people, people with disabilities, to provide support, to care for, to help out",
      },
      {
        id: "b2b-volunteering-charity-04",
        text: "Говорю о мотивах волонтёров и пользе для общества.",
        example: "Volunteers are often motivated by a desire to help others and make a difference in their community.",
      },
      {
        id: "b2b-volunteering-charity-05",
        text: "Использую пассив и инфинитив цели в описании проектов.",
        example: "A charity concert was organised to raise money for children's hospitals.",
      },
      {
        id: "b2b-volunteering-charity-06",
        text: "Выражаю сочувствие, поддержку и призываю к действию.",
        example: "I'm really sorry to hear about that. Every small contribution can make a difference — let's get involved!",
      },
      {
        id: "b2b-volunteering-charity-07",
        text: "Описываю волонтёрский проект и его результаты.",
        example: "Last summer, a group of students cleaned up the local park and planted fifty trees.",
      },
      {
        id: "b2b-volunteering-charity-08",
        text: "Пишу короткий призыв поддержать благотворительную акцию (7–8 предложений).",
        example: "Our school is organising a charity fair to help a local animal shelter. We need your help…",
      },
      {
        id: "b2b-volunteering-charity-09",
        text: "Рассказываю о своём опыте помощи другим (5–6 предложений).",
        example: "Last year I volunteered at a local food bank. It taught me how important it is to help people in need.",
      },
    ],
  },
  {
    slug: "fashion-style",
    title: "Мода и самовыражение",
    description:
      "Обсуждаем моду, стиль, самовыражение и ответственное потребление одежды.",
    items: [
      {
        id: "b2b-fashion-style-01",
        text: "Называю элементы одежды, аксессуары и материалы.",
        example: "a blazer, a trench coat, knitted sweater, leather boots, a scarf, a handbag, silk, wool, denim",
      },
      {
        id: "b2b-fashion-style-02",
        text: "Описываю стили и направления в моде.",
        example: "classic, casual, sporty, vintage, street style, minimalist, extravagant",
      },
      {
        id: "b2b-fashion-style-03",
        text: "Говорю о моде как способе самовыражения.",
        example: "For many people, clothes are a way to express their personality and mood.",
      },
      {
        id: "b2b-fashion-style-04",
        text: "Использую лексику о модельной индустрии и показах.",
        example: "a fashion show, a catwalk, a designer, a fashion house, a collection, a trendsetter",
      },
      {
        id: "b2b-fashion-style-05",
        text: "Говорю об ответственном потреблении и устойчивой моде.",
        example: "Sustainable fashion encourages people to buy less, choose quality clothes and recycle them.",
      },
      {
        id: "b2b-fashion-style-06",
        text: "Выражаю мнение о школьной форме и дресс-коде.",
        example: "In my opinion, a school uniform helps students feel equal, but it limits self-expression.",
      },
      {
        id: "b2b-fashion-style-07",
        text: "Сравниваю моду прошлого и настоящего.",
        example: "In the past, people wore formal clothes every day, while today sportswear is everywhere.",
      },
      {
        id: "b2b-fashion-style-08",
        text: "Пишу короткий текст «Одежда говорит о человеке» (7–8 предложений).",
        example: "The way we dress can say a lot about our personality, lifestyle and even our mood…",
      },
      {
        id: "b2b-fashion-style-09",
        text: "Представляю свой образ или коллекцию (5–6 предложений).",
        example: "For my collection, I chose natural fabrics and neutral colours. The main idea is comfort combined with elegance.",
      },
    ],
  },
  {
    slug: "philosophy-meaning",
    title: "Философия и поиск смысла",
    description:
      "Рассуждаем о смысле жизни, свободе выбора, сознании, счастье и ценностях.",
    items: [
      {
        id: "b2b-philosophy-meaning-01",
        text: "Называю основные философские вопросы и понятия.",
        example: "What is the meaning of life? What is truth? What makes us human?",
      },
      {
        id: "b2b-philosophy-meaning-02",
        text: "Говорю о смысле жизни и предназначении человека.",
        example: "Some people find meaning in their family, others in their work or in helping others.",
      },
      {
        id: "b2b-philosophy-meaning-03",
        text: "Использую лексику о свободе воли и выборе.",
        example: "free will, to make a choice, responsibility, fate, destiny, to take control of one's life",
      },
      {
        id: "b2b-philosophy-meaning-04",
        text: "Говорю о сознании, реальности и восприятии.",
        example: "consciousness, perception, reality, illusion, to question reality, awareness",
      },
      {
        id: "b2b-philosophy-meaning-05",
        text: "Использую лексику о мудрости, счастье и ценностях.",
        example: "wisdom, virtue, happiness, inner peace, self-knowledge, to value something, core values",
      },
      {
        id: "b2b-philosophy-meaning-06",
        text: "Использую условные предложения и инверсию в философских рассуждениях.",
        example: "If we knew the future, we would lose the joy of surprise. Never have philosophers agreed on one answer to this question.",
      },
      {
        id: "b2b-philosophy-meaning-07",
        text: "Выражаю сомнение, предположение и уверенность.",
        example: "It seems to me that happiness depends on our attitude. There is no doubt that choice is a heavy responsibility.",
      },
      {
        id: "b2b-philosophy-meaning-08",
        text: "Пишу короткое эссе «В чём смысл жизни?» (8–10 предложений).",
        example: "The question of the meaning of life has concerned people for centuries. In my opinion, there is no single answer…",
      },
      {
        id: "b2b-philosophy-meaning-09",
        text: "Участвую в философской дискуссии (5–6 реплик).",
        example: "— Do you think our choices are really free? — It depends on what we mean by freedom.",
      },
    ],
  },
  {
    slug: "consumer-culture",
    title: "Потребление и реклама",
    description:
      "Анализируем рекламу, потребительские привычки и обсуждаем ответственное потребление.",
    items: [
      {
        id: "b2b-consumer-culture-01",
        text: "Называю виды рекламы и способы продвижения товаров.",
        example: "a TV commercial, a billboard, a banner, sponsored posts, product placement, an advertising campaign",
      },
      {
        id: "b2b-consumer-culture-02",
        text: "Говорю о потребительском поведении и импульсивных покупках.",
        example: "impulse buying, a shopaholic, to splash out on something, a special offer, to be tempted by a discount",
      },
      {
        id: "b2b-consumer-culture-03",
        text: "Использую лексику о брендах и маркетинговых стратегиях.",
        example: "brand image, a slogan, a logo, a target audience, to launch a product, word of mouth",
      },
      {
        id: "b2b-consumer-culture-04",
        text: "Анализирую рекламные приёмы и манипуляции.",
        example: "Advertisements often use celebrities, bright colours and emotional stories to persuade us to buy.",
      },
      {
        id: "b2b-consumer-culture-05",
        text: "Говорю об ответственном потреблении и минимализме.",
        example: "Minimalism is about owning fewer things and focusing on what really matters.",
      },
      {
        id: "b2b-consumer-culture-06",
        text: "Выражаю мнение о рекламе в школе и в интернете.",
        example: "I believe there should be no advertising in schools, and online ads should not target children.",
      },
      {
        id: "b2b-consumer-culture-07",
        text: "Использую пассив и условные предложения в анализе рекламы.",
        example: "If people were better informed, they wouldn't be tricked by misleading advertising.",
      },
      {
        id: "b2b-consumer-culture-08",
        text: "Пишу короткий анализ рекламного ролика или плаката (7–8 предложений).",
        example: "The advertisement shows a happy family drinking a popular juice. Its main message is that the product brings people together…",
      },
      {
        id: "b2b-consumer-culture-09",
        text: "Представляю рекламу собственного продукта (5–6 предложений).",
        example: "Are you tired of boring notebooks? Our new smart notebook will make studying easier and more fun!",
      },
    ],
  },
  {
    slug: "religions-beliefs",
    title: "Религии и верования",
    description:
      "Говорим о мировых религиях, традициях, священных местах и свободе совести.",
    items: [
      {
        id: "b2b-religions-beliefs-01",
        text: "Называю основные мировые религии и их последователей.",
        example: "Christianity, Islam, Buddhism, Hinduism, Judaism; Christians, Muslims, Buddhists",
      },
      {
        id: "b2b-religions-beliefs-02",
        text: "Говорю о религиозных традициях, праздниках и обрядах.",
        example: "Easter, Christmas, Ramadan, a religious ritual, to fast, to attend a service, a wedding ceremony",
      },
      {
        id: "b2b-religions-beliefs-03",
        text: "Использую лексику о вере, духовности и священных местах.",
        example: "faith, belief, spiritual, sacred, holy, a shrine, a pilgrimage, a pilgrim",
      },
      {
        id: "b2b-religions-beliefs-04",
        text: "Говорю о религиозных зданиях и символах.",
        example: "a church, a cathedral, a mosque, a synagogue, a temple, a cross, a crescent, a statue of Buddha",
      },
      {
        id: "b2b-religions-beliefs-05",
        text: "Использую лексику о паломничестве и религиозных лидерах.",
        example: "a priest, a monk, an imam, a rabbi, a religious leader, to worship, a congregation",
      },
      {
        id: "b2b-religions-beliefs-06",
        text: "Выражаю уважение к разным верованиям и обсуждаю свободу совести.",
        example: "Freedom of religion means that everyone has the right to practise their faith or not to believe at all.",
      },
      {
        id: "b2b-religions-beliefs-07",
        text: "Использую пассив и относительные придаточные в описании традиций.",
        example: "The festival is celebrated by millions of people. It is a tradition which has been passed down for centuries.",
      },
      {
        id: "b2b-religions-beliefs-08",
        text: "Пишу короткий текст о религиозном празднике или традиции (7–8 предложений).",
        example: "Easter is one of the most important Christian holidays. On this day, families gather together and dye eggs…",
      },
      {
        id: "b2b-religions-beliefs-09",
        text: "Участвую в дискуссии о роли религии в современном мире (5–6 реплик).",
        example: "— Do you think religion still plays an important role today? — For many people, yes, although society is becoming more secular.",
      },
    ],
  },
];

export const B2B_TOTAL_ITEMS = B2B_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export function getB2BGroup(slug: string): B2BGroup | undefined {
  return B2B_GROUPS.find((group) => group.slug === slug);
}
