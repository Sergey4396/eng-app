// Урок B2.2 · Тема «Биоэтика и научный прогресс» (bioethics).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const BIOETHICS_LESSON: CourseLesson = {
  slug: "bioethics",
  title: "Биоэтика и научный прогресс",
  subtitle:
    "Обсуждаем достижения медицины и генетики, говорим об этических дилеммах, аргументируем «за» и «против» и участвуем в дебатах о биоэтике.",
  sections: [
    {
      itemId: "b2b-bioethics-01",
      title: "Достижения современной медицины и биологии",
      summary:
        "Учимся называть ключевые достижения медицины и биологии и рассказывать, что они меняют в жизни людей.",
      blocks: [
        p(
          "Современная медицина подарила нам несколько прорывов (breakthroughs): вакцинацию (vaccination), генную терапию (gene therapy), трансплантацию органов (organ transplantation), экстракорпоральное оплодотворение (in vitro fertilisation, IVF), протезирование (prosthetics) и исследования долголетия (longevity research). Генетическая инженерия (genetic engineering) и редактирование генов (gene editing) позволяют вмешиваться в наследственный материал человека, а бионические импланты (bionic implants) возвращают людям слух и движение.",
        ),
        table(
          ["Достижение", "По-английски", "Пример"],
          [
            { cells: ["Вакцинация", "vaccination", "Vaccination has saved millions of lives over the last century."], audio: ["Vaccination has saved millions of lives over the last century."] },
            { cells: ["Генная терапия", "gene therapy", "Gene therapy is used to treat some rare hereditary diseases."] },
            { cells: ["Трансплантация органов", "organ transplantation", "Organ transplantation is now a routine operation in many hospitals."] },
            { cells: ["ЭКО", "in vitro fertilisation (IVF)", "In vitro fertilisation helps couples who cannot have children naturally."] },
            { cells: ["Протезирование", "prosthetics", "Modern prosthetics allows people to return to work and sport."] },
            { cells: ["Исследования долголетия", "longevity research", "Longevity research studies why some people live to be a hundred."] },
          ],
        ),
        note(
          "Не путай gene (ген), genetic (генетический) и genetics (генетика как наука). Слово vaccination — вакцинация, а прививка — a vaccination / a jab (разг.). Transplantation — процесс или область медицины, а конкретная операция — a transplant: a heart transplant.",
        ),
        list([
          "Stem cell research gives hope to patients with serious blood diseases.",
          "Scientists have developed a bionic arm that responds to brain signals.",
          "Prosthetic limbs are now so good that some athletes compete in the Paralympics.",
          "A cochlear implant can restore hearing to people who were born deaf.",
          "Longevity research looks at diet, exercise, genes and new medicines.",
          "In vitro fertilisation has helped millions of couples to become parents.",
        ]),
        quiz(
          [
            q("В статье говорится, что паре, которая не может иметь детей естественным путём, помогли забеременеть в лаборатории. О каком достижении идёт речь?", ["in vitro fertilisation", "organ transplantation", "gene therapy", "vaccination"], 0, "ЭКО (in vitro fertilisation, IVF) — оплодотворение вне организма."),
            q("Что означает слово «prosthetics» в предложении «Modern prosthetics has changed the lives of injured soldiers»?", ["исследование долголетия", "протезирование", "вакцинация", "клонирование"], 1, "Prosthetics — протезирование, создание искусственных конечностей и органов."),
            q("Выбери правильное предложение о генной терапии.", ["Gene therapy aims to treat diseases by changing or replacing genes.", "Gene therapy aims to treat diseases by changing or replacing genes with a vaccination only.", "Gene therapy is the study of old genes in history.", "Gene therapy means buying genes online."], 0, "Генная терапия лечит заболевания, изменяя или заменяя гены; остальные варианты искажают смысл."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соотнеси достижение и описание",
          "write",
          "~3 мин",
          "Соедини термин с его описанием:\n1. vaccination\n2. gene therapy\n3. organ transplantation\n4. in vitro fertilisation\n5. prosthetics\n6. longevity research\na) заменяет орган, который больше не работает\nb) помогает организму самому бороться с болезнью\nc) изучает, почему некоторые люди живут очень долго\nd) лечит болезнь, исправляя или заменяя дефектный ген\ne) создаёт искусственные руки, ноги и другие части тела\nf) помогает паре зачать ребёнка вне организма матери",
          { answer: "1. b\n2. d\n3. a\n4. f\n5. e\n6. c" },
        ),
        task(
          "speak-1",
          "Назови достижение",
          "speak",
          "~2 мин",
          "Послушай новости из больниц и лабораторий и назови достижение медицины, о котором идёт речь. Затем скажи, какое из них кажется тебе самым важным.",
          { audio: ["A young man who lost his hand in an accident can now write again with a bionic arm.", "A team of doctors replaced the patient's damaged heart with a healthy one.", "Research from Japan shows that a special diet may help people live longer.", "The new treatment corrects a faulty gene in babies before they are born."], answer: "1. prosthetics (a bionic arm)\n2. organ transplantation (a heart transplant)\n3. longevity research\n4. gene therapy (gene editing)" },
        ),
        task(
          "check-1",
          "Исправь ошибки в терминах",
          "check",
          "~2 мин",
          "В каждом предложении один термин употреблён неточно. Исправь его:\n1. The hospital is well known for its great vaccination department, which replaces hearts and kidneys.\n2. Gene therapy is the science of genes and heredity.\n3. After the transplant the patient received a vaccination that let her hear again.\n4. In vitro fertilisation is a popular sport in the Paralympics.\n5. Prosthetics is the study of how long people live.",
          { answer: "1. vaccination department → transplantation department\n2. Gene therapy → Genetics\n3. vaccination → implant (a cochlear implant)\n4. In vitro fertilisation → Prosthetics (или prosthetic limbs)\n5. Prosthetics → Longevity research" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-02",
      title: "Этические дилеммы научного прогресса",
      summary:
        "Учимся описывать этическую дилемму и говорить о моральной стороне научных открытий.",
      blocks: [
        p(
          "Научный прогресс часто ставит врачей и учёных перед этической дилеммой (ethical dilemma): как выбрать между двумя вариантами, если оба имеют серьёзные последствия? Биоэтика (bioethics) и медицинская этика (ethics) обсуждают, что считать этичным (ethical), а что — неэтичным (unethical). Дилемма «клонировать или нет», «редактировать гены или лечить иначе», «продлевать жизнь или облегчить страдания» касается морали (morality) и человеческого достоинства (human dignity).",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["bioethics", "биоэтика — этические вопросы медицины и биологии", "Bioethics studies the moral questions raised by modern medicine."] },
            { cells: ["ethics", "этика — система принципов и норм", "Medical ethics asks what doctors should and should not do."] },
            { cells: ["an ethical dilemma", "этическая дилемма — трудный выбор", "The doctor faced an ethical dilemma: to tell the family the truth or keep the patient calm."], audio: ["The doctor faced an ethical dilemma: to tell the family the truth or keep the patient calm."] },
            { cells: ["moral / morality", "нравственный / нравственность", "New technologies force us to rethink traditional morality."] },
            { cells: ["ethical / unethical", "этичный / неэтичный", "Many people consider it unethical to clone a human being."] },
            { cells: ["human dignity", "человеческое достоинство", "Critics say that choosing a baby's eye colour would damage human dignity."] },
          ],
        ),
        note(
          "Moral и ethical часто взаимозаменяемы, но moral чаще о добре и зле в поступках (moral choice), а ethical — о соответствии правилам и нормам профессии (ethical standard, ethical committee). Unethical — неэтичный; immoral — безнравственный, это более сильная оценка.",
        ),
        list([
          "Scientists face difficult ethical dilemmas when they edit human genes.",
          "Is it ethical to keep a patient alive if there is no hope of recovery?",
          "The committee must weigh the benefits of the research against the risks.",
          "For many people, cloning a human being is simply unacceptable.",
          "Some argue that we should not «play God» with human life.",
          "The main question is whether we have the right to interfere in nature.",
        ]),
        quiz(
          [
            q("Врач должен выбрать между двумя тяжёлыми вариантами: сказать пациенту правду или скрыть диагноз. Как назвать эту ситуацию?", ["a technical problem", "an ethical dilemma", "a research grant", "a medical breakthrough"], 1, "Выбор между двумя трудными вариантами — этическая дилемма, an ethical dilemma."),
            q("Какое слово правильно заполнит пропуск: «Many people consider it ___ to edit the genes of an unborn child»?", ["unethical", "ethical", "ethics", "ethically"], 0, "По смыслу «многие считают это неэтичным»: it is unethical to do something."),
            q("Какое предложение верно передаёт смысл «перед учёными стоит трудная моральная дилемма»?", ["Scientists face a difficult ethical dilemma.", "Scientists face a difficult ethic dilemma.", "Scientists face a difficult ethical dilemma with very bad.", "Scientists are facing by a difficult ethical dilemma."], 0, "Устойчивое сочетание: face a dilemma; прилагательное ethical."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши дилемму",
          "write",
          "~4 мин",
          "Выбери одну ситуацию и опиши её как этическую дилемму (3–4 предложения): в чём выбор, за что беспокоятся стороны, каково твоё мнение. Используй ethical dilemma, ethical / unethical, morality, human dignity.\n1. Родители хотят выбрать цвет глаз и рост будущего ребёнка.\n2. Врач может продлить жизнь тяжело больного человека на несколько месяцев с помощью аппаратов.\n3. Пациенту нужен орган, но подходящий донор — его младший брат, который не хочет об этом слышать.",
          { answer: "Образец: The parents who want to choose their child's eye colour face an ethical dilemma. On the one hand, the technology exists; on the other hand, many people feel that this would damage human dignity. In my view, editing genes for cosmetic reasons is unethical, while using the same technology to cure a serious disease is morally acceptable." },
        ),
        task(
          "speak-1",
          "Скажи, этично ли это?",
          "speak",
          "~2 мин",
          "Послушай утверждения и отреагируй вслух: Is it ethical or unethical? Explain why in one or two sentences.",
          { audio: ["Parents choose their baby's hair colour.", "Doctors keep a dying patient alive with machines against his wishes.", "Scientists test a new medicine on volunteers who give informed consent.", "A company uses DNA tests to decide who gets a job."], answer: "1. Unethical — the child is treated like a product.\n2. Unethical / an ethical dilemma — the patient's dignity and wishes come first.\n3. Ethical — the volunteers know the risks and agree.\n4. Unethical — genetic information should not be used against people." },
        ),
        task(
          "check-1",
          "Найди ошибки в терминах",
          "check",
          "~2 мин",
          "В каждом предложении есть одна ошибка. Найди и исправь её:\n1. The hospital has an ethics committee; the word for this field is ethic.\n2. Many people consider it unethical to cloning a human being.\n3. Bioethics are the study of moral questions raised by medicine.\n4. New technologies force us to rethink traditional moral.\n5. Critics say that choosing a baby's eye colour would damage the human dignity.",
          { answer: "1. ethic → ethics\n2. to cloning → to clone\n3. Bioethics are → Bioethics is\n4. moral → morality\n5. the human dignity → human dignity" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-03",
      title: "Генетика и редактирование генов: faulty gene, gene editing, DNA",
      summary:
        "Осваиваем лексику о генах, ДНК, наследственных заболеваниях и генной инженерии.",
      blocks: [
        p(
          "Каждый ген (gene) содержит инструкции, которые определяют, как развивается наш организм. Дефектный ген (faulty gene) может привести к наследственному заболеванию (hereditary disease). Генетическая инженерия (genetic engineering) позволяет изменять живые организмы, а редактирование генов (gene editing) — исправлять конкретный участок ДНК (DNA) ещё в эмбрионе (embryo). Генная терапия (gene therapy) использует те же идеи для лечения: она заменяет или дополняет «неправильный» ген. Исследователи также работают со стволовыми клетками (stem cells) и геномом (genome).",
        ),
        table(
          ["Термин", "Значение", "Пример"],
          [
            { cells: ["DNA", "ДНК — молекула наследственности", "A simple DNA test can show whether you carry a hereditary disease."], audio: ["A simple DNA test can show whether you carry a hereditary disease."] },
            { cells: ["a faulty gene", "дефектный ген", "A faulty gene can cause a serious disease that is passed down through families."] },
            { cells: ["genetic engineering", "генная инженерия", "Genetic engineering makes it possible to change the characteristics of living organisms."] },
            { cells: ["gene editing", "редактирование генов", "Gene editing could remove dangerous mutations from an embryo."] },
            { cells: ["gene therapy", "генная терапия", "Gene therapy aims to treat a disease by replacing a faulty gene."] },
            { cells: ["hereditary", "наследственный", "Some hereditary diseases can now be detected long before a child is born."] },
          ],
        ),
        note(
          "Gene /dʒiːn/ — «ген», не путать с jeans /dʒiːnz/ — «джинсы» (всегда во множественном числе). DNA произносится по буквам: /ˌdiː en ˈeɪ/ и обычно употребляется без артикля. Слово hereditary — «наследственный, передающийся по наследству», а не «наследующий» (наследник — heir).",
        ),
        list([
          "Every gene carries instructions that shape how our body develops.",
          "Editing a single gene can change the life of a child with a rare disease.",
          "The human genome contains around twenty thousand genes.",
          "The disease is hereditary, so every child of the couple has a 25% risk.",
          "Stem cells could be used to repair damaged heart tissue after an attack.",
          "Some scientists believe we should not alter human DNA at all.",
        ]),
        quiz(
          [
            q("В тексте о редкой болезни сказано, что передаётся она от родителей к детям. Какое прилагательное подходит?", ["hereditary", "prosthetic", "bionic", "ethical"], 0, "Наследственный — hereditary; hereditary disease — наследственное заболевание."),
            q("Что описывает слово «gene editing»?", ["изменение конкретного участка ДНК", "пересадку органа", "измерение продолжительности жизни", "продажу лекарств в аптеке"], 0, "Gene editing — редактирование генов, изменение участка ДНК."),
            q("В тексте о наследственных болезнях нужно сказать: «Дефектный ген может вызвать серьёзное наследственное заболевание». Выбери правильное предложение.", ["A faulty gene can cause a serious hereditary disease.", "A fault gene can cause a serious hereditary disease.", "A faulty gene can make a serious hereditary disease.", "A faulty gene can cause a serious heredity disease."], 0, "Faulty gene — дефектный ген; hereditary disease — наследственное заболевание; глагол cause без предлога."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь подходящий термин",
          "write",
          "~3 мин",
          "Вставь подходящее слово (DNA, faulty gene, gene therapy, embryo, genome, hereditary):\n1. A test on a tiny ___ can detect the disease.\n2. Some illnesses are ___, so they are passed on from parents to children.\n3. Researchers are trying to repair the ___ so that the disease does not appear.\n4. The ___ is the complete set of genes in a living thing.\n5. Thanks to ___, children with a rare disease can now be treated.",
          { answer: "1. embryo\n2. hereditary\n3. faulty gene\n4. genome\n5. gene therapy" },
        ),
        task(
          "speak-1",
          "Генетика за 60 секунд",
          "speak",
          "~2 мин",
          "Послушай вопросы и ответь на них вслух полными предложениями. Используй термины из урока.",
          { audio: ["What can a DNA test tell a future mother about her child?", "Is gene editing different from gene therapy? How?", "Why are hereditary diseases sometimes called family diseases?", "Would you like to know your full genome? Why or why not?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки в тексте о генах",
          "check",
          "~2 мин",
          "Найди и исправь по одной ошибке в каждом предложении:\n1. A faulty gene can make a hereditary disease.\n2. DNA are the molecule that carries our genetic information.\n3. He is wearing blue gene and a white T-shirt.\n4. The scientist is working on gene-therapies for rare diseases.\n5. The embryo were only a few days old when the doctors photographed it.",
          { answer: "1. make → cause\n2. DNA are → DNA is\n3. gene → jeans\n4. gene-therapies → gene therapy\n5. embryo were → embryo was" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-04",
      title: "Трансплантация органов, донорство и продление жизни",
      summary:
        "Говорим о листе ожидания, донорах, продолжительности жизни, долголетии и продлении жизни.",
      blocks: [
        p(
          "Когда орган больше не справляется, нужна пересадка (transplant). Пациенты попадают в лист ожидания (waiting list), а спасти их может донор (donor) — часто человек, который сам дал согласие (consent) или чья семья приняла такое решение. Благодаря прививкам и лечению продолжительность жизни (life expectancy) растёт, а учёные изучают долголетие (longevity) и способы продлить жизнь (to prolong life). Параллельно развивается протезирование: бионические конечности (bionic limbs) и импланты (implants) возвращают людям возможность двигаться и слышать.",
        ),
        table(
          ["Понятие", "Значение", "Пример"],
          [
            { cells: ["a transplant", "пересадка органа", "He has been waiting for a kidney transplant for almost two years."], audio: ["He has been waiting for a kidney transplant for almost two years."] },
            { cells: ["a donor", "донор", "A living donor can give one kidney to a relative."] },
            { cells: ["a waiting list", "лист ожидания", "Thousands of patients are on the waiting list for a new kidney."] },
            { cells: ["life expectancy", "продолжительность жизни", "Better medicine and nutrition have increased life expectancy."] },
            { cells: ["longevity", "долголетие", "Scientists are studying the genes of people who enjoy unusual longevity."] },
            { cells: ["to prolong life", "продлить жизнь", "Modern medicine can prolong life, but it cannot always make it better."], audio: ["Modern medicine can prolong life, but it cannot always make it better."] },
          ],
        ),
        note(
          "Life expectancy — продолжительность жизни (статистический показатель), longevity — долголетие как свойство конкретного человека или цель науки. Donor — донор, donation — дарение, пожертвование; organ donation — донорство органов. Глагол prolong (продлевать) формальнее, чем make something longer.",
        ),
        list([
          "Thousands of patients die every year because there are not enough donors.",
          "In some countries, everyone is automatically considered an organ donor unless they say no.",
          "A kidney transplant can give a patient ten or more extra years of life.",
          "Japan has one of the highest life expectancies in the world.",
          "Longevity research is not only about medicine; it is also about lifestyle.",
          "A prosthetic limb can cost as much as a small car.",
        ]),
        quiz(
          [
            q("Пациент ждёт операцию по пересадке почки уже два года. Где он находится всё это время?", ["on the waiting list", "on the black list", "on the short list", "on the guest list"], 0, "On the waiting list — в листе ожидания."),
            q("Что означает «life expectancy»?", ["качество жизни", "продолжительность жизни", "образ жизни", "стоимость жизни"], 1, "Life expectancy — ожидаемая продолжительность жизни."),
            q("Выбери правильное предложение о донорстве.", ["A living donor can give one kidney to a relative.", "A living donor can give one kidney for a relative.", "A living donor can make one kidney to a relative.", "A living donor can give one kidney at a relative."], 0, "Give something to someone — «отдать что-то кому-то»; give a kidney to a relative."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Расскажи историю пациента",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений от имени пациента или врача о пересадке органа. Используй transplant, donor, waiting list, consent, prolong, life expectancy.",
          { answer: "Образец: My uncle has been on the waiting list for a kidney transplant for three years. Last month the hospital found a donor, and my uncle gave his informed consent to the operation. The transplant took six hours, and now the doctors hope to prolong his life by many years. His story shows how important organ donation is: one donor can change a whole family's life." },
        ),
        task(
          "speak-1",
          "Что важнее: продлить жизнь или улучшить её?",
          "speak",
          "~2 мин",
          "Ответь вслух на вопрос: Should medicine always try to prolong life, even if the quality of life is poor? Приведи два аргумента и используй longevity, life expectancy, prolong.",
          { audio: ["Medicine should try to prolong life, because every extra year with family matters.", "I think doctors should focus on the quality of life, not only on longevity.", "Life expectancy is growing, but are we living better?", "A transplant or a bionic limb can give a person many active years."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. He is in the waiting list for a heart transplant.\n2. The average life expectancy are expected to grow in the next decade.\n3. Scientists study the genes of people who enjoy an unusual longevity.\n4. A donor can save a life by giving an organ for a stranger.\n5. Modern medicine can prolong the life, but it cannot always improve it.",
          { answer: "1. in the waiting list → on the waiting list\n2. are expected → is expected\n3. an unusual longevity → unusual longevity\n4. for a stranger → to a stranger\n5. prolong the life → prolong life" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-05",
      title: "Выражаю сомнение, обеспокоенность и надежду",
      summary:
        "Учимся говорить о своих чувствах и отношении к научному прогрессу: сомнение, тревога, надежда.",
      blocks: [
        p(
          "Биоэтика — это разговор не только о фактах, но и об эмоциях. Сомнение: I doubt (that)…, I'm not sure whether…, It's doubtful that…; обеспокоенность: I'm concerned about…, I'm worried that…, What worries me is…, I find it disturbing that…; надежда: There is hope that…, I'm hopeful that…, Scientists hope to…, It gives hope to…; критика: I can't accept that…, It seems wrong to…, I have serious doubts about….",
        ),
        table(
          ["Чувство", "Полезные фразы", "Пример"],
          [
            { cells: ["Сомнение", "I doubt (that)… / I'm not sure whether…", "I doubt that cloning a human being will ever be acceptable."], audio: ["I doubt that cloning a human being will ever be acceptable."] },
            { cells: ["Обеспокоенность", "I'm concerned about… / What worries me is…", "I am concerned about the consequences of gene editing."] },
            { cells: ["Тревога", "I'm worried that… / I find it disturbing that…", "I find it disturbing that companies can test our DNA."] },
            { cells: ["Надежда", "There is hope that… / I'm hopeful that…", "There is hope that gene therapy will cure serious diseases."] },
            { cells: ["Уверенность", "There is no doubt that… / I'm convinced that…", "There is no doubt that medicine will change even more."] },
            { cells: ["Критика", "I can't accept that… / It seems wrong to…", "It seems wrong to choose a baby's eye colour."] },
          ],
        ),
        note(
          "После I'm concerned / worried / hopeful используем предлог about или придаточное that: I'm concerned about the risks / I'm concerned that the risks are too high. «I doubt» уже содержит сомнение, поэтому после него обычно не ставим not: I doubt that it will work (не I doubt that it won't work, если только не хотим сказать «не сомневаюсь, что не сработает»).",
        ),
        list([
          "I'm worried that gene editing could be used for cosmetic reasons.",
          "There is hope that new treatments will help children with hereditary diseases.",
          "I doubt whether it is fair to prolong life when the patient is in pain.",
          "What concerns me most is who will have access to these expensive technologies.",
          "I'm hopeful that scientists will find a cure for this disease in the next ten years.",
          "I can't accept that a child should be designed like a product.",
        ]),
        quiz(
          [
            q("Ты хочешь выразить обеспокоенность последствиями клонирования. Выбери правильную фразу.", ["I am concerned about the consequences of cloning.", "I am concerned of the consequences of cloning.", "I am concerning about the consequences of cloning.", "I concern the consequences of cloning."], 0, "Be concerned about something — беспокоиться о чём-то."),
            q("Какая фраза выражает надежду?", ["I doubt that gene therapy will work.", "There is hope that gene therapy will cure serious diseases.", "It seems wrong to change human genes.", "I find it disturbing that genes can be edited."], 1, "There is hope that… — «есть надежда, что…»."),
            q("Выбери правильное продолжение: «I doubt that cloning a human being ___ acceptable» (я сомневаюсь, что это когда-либо будет приемлемо).", ["will ever be", "will never be", "is never being", "would never to be"], 0, "После I doubt that… не нужно второе отрицание: will ever be."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Три реакции на новость",
          "write",
          "~4 мин",
          "Представь, что ты прочитал(а) новость: «Учёные успешно отредактировали гены эмбриона, чтобы у ребёнка были голубые глаза». Напиши три реакции: сомнение, обеспокоенность, надежду (по одному предложению на каждую). Используй фразы из таблицы.",
          { answer: "Образец:\n1. Сомнение: I doubt that parents should be allowed to choose their child's eye colour just because the technology exists.\n2. Обеспокоенность: I am concerned about where this could lead: today eye colour, tomorrow height or intelligence.\n3. Надежда: There is hope that the same technology will soon cure serious hereditary diseases." },
        ),
        task(
          "speak-1",
          "Что ты чувствуешь?",
          "speak",
          "~2 мин",
          "Послушай новости и отреагируй вслух, выразив чувство: сомнение, тревогу или надежду. Начни с I'm concerned…, I doubt…, There is hope…",
          { audio: ["A company offers DNA tests that can predict your future illnesses.", "A hospital has successfully transplanted a laboratory-grown kidney.", "Some parents want to clone their dead pet.", "A new gene therapy has cured twelve children with a rare disease."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в реакциях",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. I am worried about that gene editing will be used for cosmetic reasons.\n2. There is hope that scientists would find a cure for cancer.\n3. I doubt that it will not be possible to control this technology.\n4. What concerns me are who will pay for these treatments.\n5. I find disturbing that children can be designed like products.",
          { answer: "1. worried about that → worried that (или worried about gene editing being used…)\n2. would find → will find\n3. I doubt that it will not be → I doubt that it will be\n4. What concerns me are → What concerns me is\n5. I find disturbing → I find it disturbing" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-06",
      title: "Модальные глаголы и условные предложения в этических рассуждениях",
      summary:
        "Учимся рассуждать «что можно и что нельзя», используя must, should, could, might, have to, be allowed to и условные предложения.",
      blocks: [
        p(
          "В этических рассуждениях мы постоянно говорим о допустимом: что мы имеем право делать, что обязаны, а что не должны. Модальные глаголы: must (должны — сильная обязанность / убеждённость), should (следует — совет, оценка), could / might (могли бы — возможность, риск), be allowed to (иметь право), must not (нельзя, запрещено), don't have to (не обязаны). Условные предложения помогают показать последствия: If gene editing were available to everyone, it could lead to serious inequality. If we don't regulate cloning, it may be used for the wrong reasons.",
        ),
        table(
          ["Средство", "Значение", "Пример"],
          [
            { cells: ["must / must not", "строгая обязанность / запрет", "We must not use gene editing for cosmetic reasons."], audio: ["We must not use gene editing for cosmetic reasons."] },
            { cells: ["should / shouldn't", "следует / не следует", "Doctors should explain all the risks to the patient."] },
            { cells: ["be allowed to", "иметь право, разрешено", "Parents should not be allowed to choose their child's eye colour."] },
            { cells: ["could / might", "возможность / риск", "This technology could change the future of medicine."] },
            { cells: ["Second Conditional", "нереальное или маловероятное условие", "If gene editing were cheap, it could be used for cosmetic purposes."], audio: ["If gene editing were cheap, it could be used for cosmetic purposes."] },
            { cells: ["First Conditional", "реальное условие в будущем", "If we don't regulate cloning, it may be used for the wrong reasons."] },
          ],
        ),
        note(
          "После must not — запрет, после don't have to — отсутствие обязанности: You mustn't edit the gene for fun (нельзя) / You don't have to edit the gene (не обязаны). В Second Conditional с be используем were для всех лиц: If gene editing were available…",
        ),
        list([
          "If gene editing were available to everyone, it could lead to serious inequality.",
          "We must not use this technology for cosmetic reasons.",
          "Parents should not be allowed to choose their child's eye colour.",
          "If the treatment were cheap, more patients could afford it.",
          "Scientists must be sure that the patient understands all the risks.",
          "If we don't discuss these questions now, we may regret it later.",
        ]),
        quiz(
          [
            q("Выбери правильное предложение с модальным глаголом: «Мы не должны использовать редактирование генов для косметических целей».", ["We must not use gene editing for cosmetic reasons.", "We must not to use gene editing for cosmetic reasons.", "We don't have to use gene editing for cosmetic reasons.", "We mustn't using gene editing for cosmetic reasons."], 0, "Запрет: must not + инфинитив без to; don't have to — «не обязаны», смысл другой."),
            q("Закончи условное предложение: «If gene editing ___ available to everyone, it could lead to serious inequality».", ["were", "was being", "will be", "would be"], 0, "Second Conditional: If + Past Simple, с be — were для всех лиц."),
            q("Какое предложение означает «родителям нельзя позволять выбирать цвет глаз ребёнка»?", ["Parents should not be allowed to choose their child's eye colour.", "Parents should not allow choosing their child's eye colour.", "Parents don't have to be allowed choosing their child's eye colour.", "Parents must not allowed to choose their child's eye colour."], 0, "Should not be allowed to do something — «не следует позволять делать что-либо»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Раскрой скобки",
          "write",
          "~3 мин",
          "Поставь глагол в правильную форму:\n1. If gene editing (be) ___ available to everyone, it could lead to serious inequality.\n2. We must (not / use) ___ this technology for cosmetic reasons.\n3. Parents should not (allow) ___ to choose their child's eye colour.\n4. If we (not / regulate) ___ cloning, it may be used for the wrong reasons.\n5. Doctors must (explain) ___ all the risks to the patient.",
          { answer: "1. were\n2. must not use (mustn't use)\n3. be allowed\n4. don't regulate\n5. explain" },
        ),
        task(
          "speak-1",
          "Что было бы, если…?",
          "speak",
          "~2 мин",
          "Закончи вслух условные предложения своими идеями. Обрати внимание на форму глагола после if.",
          { audio: ["If gene editing were available to everyone, …", "If parents could choose their baby's appearance, …", "If scientists found a cure for ageing, …", "If we don't regulate cloning, …"] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. If gene editing would be available to everyone, it could lead to inequality.\n2. We must to regulate cloning carefully.\n3. Parents shouldn't allowed to choose their child's eye colour.\n4. If the treatment will be cheap, more patients will get it.\n5. You mustn't to tell anyone about the patient's diagnosis.",
          { answer: "1. would be → were\n2. must to → must\n3. shouldn't allowed → shouldn't be allowed\n4. will be → is\n5. mustn't to → mustn't" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-07",
      title: "Аргументы «за» и «против» и уступки",
      summary:
        "Учимся приводить аргументы обеих сторон и делать уступки: admittedly, on the one hand, in the long run.",
      blocks: [
        p(
          "Сильное рассуждение показывает обе стороны вопроса. Аргументы «за»: Firstly…, What is more…, In the long run…, One of the main advantages is…; «против»: On the other hand…, However…, Critics argue that…, The main risk is…; уступка (concession): Admittedly, gene therapy is expensive, but…; It is true that cloning is expensive; however…; While the technology is promising, we must be careful. Вывод: All things considered…, In my opinion…, To sum up….",
        ),
        table(
          ["Функция", "Фраза", "Пример"],
          [
            { cells: ["Аргумент «за»", "One of the main advantages is…", "One of the main advantages is that gene therapy can save children's lives."] },
            { cells: ["Усиление", "What is more… / Moreover…", "What is more, the treatment may become cheaper in the future."] },
            { cells: ["Аргумент «против»", "Critics argue that… / The main risk is…", "Critics argue that the technology could be used for cosmetic purposes."] },
            { cells: ["Уступка", "Admittedly, … , but …", "Admittedly, gene therapy is expensive, but in the long run it can save millions of lives."], audio: ["Admittedly, gene therapy is expensive, but in the long run it can save millions of lives."] },
            { cells: ["Осторожная уступка", "It is true that…; however…", "It is true that cloning is expensive; however, it may help us save rare animals."] },
            { cells: ["Вывод", "All things considered… / To sum up…", "All things considered, I believe gene editing should be allowed only for medical purposes."] },
          ],
        ),
        note(
          "Admittedly — «конечно, надо признать»; за ним обычно следует but или however: Admittedly, the treatment is expensive, but it can save lives. In the long run — «в долгосрочной перспективе». Не путай with in the long term (то же значение) и at last («наконец»).",
        ),
        list([
          "Firstly, gene therapy can cure diseases that were impossible to treat before.",
          "What is more, it could reduce the cost of healthcare in the long run.",
          "On the other hand, such treatments are extremely expensive and not available to everyone.",
          "Admittedly, cloning animals is a slow process, but it may help save endangered species.",
          "It is true that the research raises difficult questions; however, that is not a reason to stop it.",
          "All things considered, I believe gene editing should be used only for medical purposes.",
        ]),
        quiz(
          [
            q("В эссе нужно сделать уступку: «Конечно, лечение дорогое, но оно может спасти жизни». Выбери правильный вариант.", ["Admittedly, the treatment is expensive, but it can save lives.", "Admittedly, the treatment is expensive, and it can save lives.", "Admittedly that the treatment is expensive, but it can save lives.", "Admitted the treatment is expensive, but it can save lives."], 0, "Admittedly, … , but … — устойчивая модель уступки."),
            q("Какая фраза вводит аргумент «против»?", ["What is more, the treatment may help many people.", "Critics argue that the technology could be misused.", "One of the main advantages is that it saves lives.", "In the long run, it can reduce costs."], 1, "Critics argue that… — «критики утверждают, что…» вводит контраргумент."),
            q("Что означает выражение «in the long run» в предложении «In the long run, gene therapy could save millions of lives»?", ["в последний раз", "в долгосрочной перспективе", "в конце концов, после долгого бега", "в прошлом веке"], 1, "In the long run — в долгосрочной перспективе, в конечном счёте."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Аргументы за и против",
          "write",
          "~4 мин",
          "Заполни таблицу аргументов по теме «Клонирование животных»: по два аргумента «за» и «против», затем сформулируй вывод. Используй One of the main advantages is…, Critics argue that…, Admittedly… but…, All things considered….",
          { answer: "Образец: One of the main advantages of cloning animals is that it could help save endangered species. What is more, cloned animals could produce medicine for humans. On the other hand, critics argue that cloning is expensive and often cruel. Admittedly, it may solve some problems, but there is a risk of creating animals with serious health problems. All things considered, I think cloning should be allowed only for research that clearly helps both animals and people." },
        ),
        task(
          "speak-1",
          "Уступи и возрази",
          "speak",
          "~2 мин",
          "Послушай аргумент и ответь на него вслух, сначала сделав уступку (Admittedly… / It is true that…), а затем возразив (but / however).",
          { audio: ["Gene therapy is too expensive for ordinary people.", "Cloning animals is unnatural.", "Editing genes is dangerous because we don't know the consequences.", "The technology is new, so we should stop it."] },
        ),
        task(
          "check-1",
          "Исправь логические и языковые ошибки",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. Admittedly, gene therapy is expensive, and it can save millions of lives.\n2. On other hand, many people are worried about the risks.\n3. Critic argue that the technology could be misused.\n4. In the long run, the treatment will cost lower.\n5. All things considering, I believe the research should continue.",
          { answer: "1. and → but\n2. On other hand → On the other hand\n3. Critic argue → Critics argue\n4. will cost lower → will cost less (или will be cheaper)\n5. All things considering → All things considered" },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-08",
      title: "Пишу эссе «Имеем ли мы право вмешиваться в природу человека?»",
      summary:
        "Собираем эссе из 8–10 предложений: вступление, аргументы, уступка, вывод.",
      blocks: [
        p(
          "Эссе на моральную тему строится по классической схеме. Вступление: назвать тему и вопрос (Recent advances in genetics have raised an important question: should scientists change human DNA?). Основная часть: аргумент «за» с примером, затем аргумент «против» с примером или уступкой. Заключение: личная позиция и вывод (In my opinion… / All things considered…). Объём — 8–10 предложений, важно использовать средства связи и модальные глаголы.",
        ),
        list(
          [
            "Вступление: Nowadays scientists can… This raises a difficult question: …?",
            "Позиция «за»: On the one hand, … could … For example, …",
            "Усиление аргумента: What is more, …",
            "Позиция «против»: On the other hand, critics argue that …",
            "Уступка: Admittedly, … , but …",
            "Собственное мнение и вывод: In my opinion, … / All things considered, I believe that …",
          ],
          true,
        ),
        table(
          ["Средство связи", "Функция", "Пример"],
          [
            { cells: ["Nowadays…", "вступление", "Nowadays scientists can edit the genes of an unborn child."] },
            { cells: ["On the one hand…", "аргумент «за»", "On the one hand, gene editing could cure hereditary diseases."] },
            { cells: ["On the other hand…", "аргумент «против»", "On the other hand, it could be used to create «designer babies»."] },
            { cells: ["Admittedly…", "уступка", "Admittedly, the technology is expensive, but it could save lives."] },
            { cells: ["In my opinion…", "личная позиция", "In my opinion, we should use it only for medical reasons."] },
            { cells: ["All things considered…", "заключение", "All things considered, I believe that nature should not become a product."], audio: ["All things considered, I believe that nature should not become a product."] },
          ],
        ),
        note(
          "Во вступлении не давай готовый ответ — только сформулируй вопрос. В заключении не добавляй новых аргументов. Для уровня B2 используй хотя бы два модальных глагола (must, should, could), одно условное предложение и одну уступку.",
        ),
        quiz(
          [
            q("Какое предложение лучше всего подходит для вступления эссе «Имеем ли мы право вмешиваться в природу человека?»", ["In conclusion, I think scientists should stop.", "Recent advances in genetics have raised an important question: should scientists change human DNA?", "My friend likes biology.", "Admittedly, gene therapy is expensive, but it can save lives."], 1, "Вступление называет тему и ставит вопрос; остальные варианты — вывод, посторонняя фраза или аргумент."),
            q("Какое предложение лучше всего завершает эссе?", ["Nowadays scientists can edit the genes of an unborn child.", "All things considered, I believe that we should treat nature with respect and use new technologies only to cure diseases.", "On the other hand, critics argue that it is dangerous.", "For example, a girl in Britain was cured with gene therapy."], 1, "Заключение подводит итог и выражает личную позицию; остальные — вступление или аргументы."),
            q("Какая фраза является уступкой?", ["What is more, it can save lives.", "Admittedly, the technology is expensive, but it could save lives.", "Firstly, gene editing is new.", "In my opinion, it is wrong."], 1, "Admittedly…, but… — уступка: «конечно, дорого, но…»."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши эссе",
          "write",
          "~8 мин",
          "Напиши эссе «Имеем ли мы право вмешиваться в природу человека?» (8–10 предложений). Используй план из урока, не меньше двух модальных глаголов, одно условное предложение и одну уступку (admittedly / it is true that… however).",
          { answer: "Образец: Recent advances in genetics have raised an important question: should scientists change human DNA? On the one hand, gene editing could cure serious hereditary diseases and save thousands of children. For example, a faulty gene can be repaired before a child is born. What is more, gene therapy might reduce the cost of healthcare in the long run. On the other hand, critics argue that the same technology could be used to create «designer babies». If parents were allowed to choose eye colour or height, children would become products. Admittedly, medicine has always interfered with nature, but we must draw a line between treatment and design. In my opinion, scientists should be allowed to edit genes only to prevent serious diseases. All things considered, I believe that we have no right to change human nature for cosmetic reasons." },
        ),
        task(
          "check-1",
          "Проверь эссе по критериям",
          "check",
          "~3 мин",
          "Прочитай образец эссе в ответе к write-1 и найди в нём: 1) вопрос во вступлении; 2) аргумент «за» с примером; 3) аргумент «против»; 4) уступку; 5) модальный глагол; 6) условное предложение; 7) вывод. Запиши номера предложений.",
          { answer: "1) 1-е предложение (вопрос); 2) 2–3-е (gene editing could cure… For example…); 3) 5-е (critics argue that…); 4) 7-е (Admittedly…, but…); 5) 7–8-е (must draw a line, should be allowed); 6) 6-е (If parents were allowed…, children would become…); 7) 9–10-е (In my opinion…, All things considered…)." },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи эссе по плану вслух. Через 3 дня напиши новое эссе на тему «Должны ли родители выбирать внешность своего ребёнка?» по той же структуре, но с другими аргументами.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-bioethics-09",
      title: "Дебаты о биоэтике",
      summary:
        "Учимся вести дебаты: задавать вопросы, возражать, защищать позицию и подводить итог.",
      blocks: [
        p(
          "В дебатах о биоэтике важно не только знать слова, но и уметь вести разговор. Согласие: I completely agree with you; That's a fair point. Частичное согласие: I see your point, but…; I agree to some extent, however… Возражение: I'm afraid I disagree; I don't think that's quite right; On the contrary… Вопрос: What do you mean by…? Could you give an example? How would you respond to…? Подведение итога: So, we agree that… / To sum up our positions….",
        ),
        table(
          ["Речевая задача", "Фразы", "Пример"],
          [
            { cells: ["Согласие", "I completely agree. / That's a fair point.", "That's a fair point: gene therapy can save children's lives."] },
            { cells: ["Частичное согласие", "I see your point, but… / I agree to some extent…", "I see your point, but we must also think about the risks."] },
            { cells: ["Возражение", "I'm afraid I disagree. / I don't think that's quite right.", "I'm afraid I disagree: the technology is not ready yet."] },
            { cells: ["Уточнение", "What do you mean by…? / Could you give an example?", "What do you mean by «designer babies»?"] },
            { cells: ["Контраргумент", "On the contrary… / But what about…?", "But what about patients who are waiting for a donor organ?"], audio: ["But what about patients who are waiting for a donor organ?"] },
            { cells: ["Итог", "So, we agree that… / To sum up…", "So, we agree that gene editing should be allowed only for medical purposes."] },
          ],
        ),
        note(
          "В дебатах избегай резких фраз You are wrong! — они звучат грубо. Используй мягкие формы: I'm not sure I agree with that; I see it differently; Perhaps, but… Обращай внимание на интонацию: вежливое возражение начинается с паузы и слов Well…, I'm afraid…",
        ),
        list([
          "— Should parents be allowed to choose their child's eye colour? — I don't think so. It would turn children into products.",
          "— Gene editing is too dangerous. — I agree to some extent, but without research we will never cure hereditary diseases.",
          "— What do you mean by «playing God»? Could you give an example?",
          "— But what about the children who die while we are arguing? — That's a fair point, but safety must come first.",
          "— So, we agree that cloning humans should remain illegal. — Yes, at least for now.",
          "— I'm afraid I disagree: in the long run, this research could benefit everyone.",
        ]),
        quiz(
          [
            q("В дебатах собеседник говорит: «Gene editing is too dangerous». Ты хочешь частично согласиться и возразить. Выбери лучшую реплику.", ["You are wrong!", "I agree to some extent, but without research we will never cure hereditary diseases.", "Yes, yes, yes.", "I don't want to talk about it."], 1, "I agree to some extent, but… — вежливое частичное согласие с возражением."),
            q("Какая фраза лучше всего подходит для уточнения аргумента?", ["So, we agree that…", "What do you mean by «designer babies»?", "I'm afraid I disagree.", "That's a fair point."], 1, "What do you mean by…? — просьба уточнить, что собеседник имеет в виду."),
            q("Как вежливо возразить в дебатах?", ["You don't know anything about it.", "I'm afraid I see it differently: the technology is not ready yet.", "That is stupid.", "No!"], 1, "I'm afraid I see it differently — вежливая и естественная форма возражения."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Дебаты: «Малыши на заказ»",
          "speak",
          "~4 мин",
          "Разыграй вслух дебаты с партнёром (или за обоих участников) на тему «Should parents be allowed to choose their child's appearance?». По 3–4 реплики с каждой стороны. Используй фразы согласия, частичного согласия, возражения и вопрос.",
          { audio: ["Should parents be allowed to choose their child's eye colour?", "I'm afraid I disagree. It would turn children into products.", "I see your point, but what if the parents simply want a healthy baby?", "That's a fair point, but health is not the same as appearance."] },
        ),
        task(
          "listen-1",
          "Определи тактику",
          "listen",
          "~2 мин",
          "Послушай реплики из дебатов и определи, что делает говорящий: соглашается, частично соглашается, возражает, уточняет или подводит итог.",
          { audio: ["That's a fair point, but we also have to think about the cost.", "What exactly do you mean by «unnatural»?", "I'm afraid I completely disagree with that statement.", "So, we agree that cloning humans should stay illegal."], answer: "1. Частичное согласие (That's a fair point, but…)\n2. Уточнение (What exactly do you mean by…?)\n3. Возражение (I'm afraid I completely disagree…)\n4. Подведение итога (So, we agree that…)" },
        ),
        task(
          "teacher-1",
          "Мини-дебаты с преподавателем",
          "teacher",
          "~5 мин",
          "Обсуди с преподавателем одну из тем: «Должна ли эвтаназия быть легальной?», «Этично ли клонировать домашних животных?», «Должны ли все люди автоматически становиться донорами органов?». Подготовь 2 аргумента и 1 вопрос к собеседнику.",
          { answer: "План ответа: 1) сформулируй позицию (In my view, … should / should not …); 2) приведи аргумент и пример; 3) сделай уступку (Admittedly, … , but …); 4) задай вопрос собеседнику (What do you mean by…? / What about…?); 5) подведи итог (So, we agree that…)." },
        ),
      ],
    },
  ],
};
