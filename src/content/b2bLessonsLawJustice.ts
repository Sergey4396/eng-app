// Урок B2.2 · Тема «Закон и справедливость» (law-justice).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const LAW_JUSTICE_LESSON: CourseLesson = {
  slug: "law-justice",
  title: "Закон и справедливость",
  subtitle:
    "Говорим о преступлениях, наказаниях и судебном процессе, обсуждаем справедливость, смертную казнь и реабилитацию, пишем текст о справедливом наказании и участвуем в дискуссии о преступности.",
  sections: [
    {
      itemId: "b2b-law-justice-01",
      title: "Участники судебного процесса и виды преступлений",
      summary:
        "Учимся называть участников суда, виды преступлений и преступников, а также различать theft, burglary и robbery.",
      blocks: [
        p(
          "Судебный процесс (a trial) ведёт судья (a judge). В странах общего права решение принимает жюри присяжных (a jury): оно выносит вердикт (a verdict). Сторону обвинения представляет прокурор (a prosecutor / the prosecution), сторону защиты — адвокат (в Британии в суде выступает a barrister, а документами и консультациями занимается a solicitor). В деле участвуют свидетель (a witness), потерпевший (a victim) и подсудимый (a defendant).",
        ),
        table(
          ["Участник / понятие", "По-английски", "Пример"],
          [
            { cells: ["Судья", "a judge", "The judge reminded the jury that they must decide only on the evidence."] },
            { cells: ["Жюри присяжных", "a jury / a juror", "The jury took four hours to reach a verdict."], audio: ["The jury took four hours to reach a verdict."] },
            { cells: ["Прокурор / сторона обвинения", "a prosecutor / the prosecution", "The prosecutor asked the court to send the offender to prison for eight years."] },
            { cells: ["Защита", "the defence / a defence lawyer", "The defence argued that the main witness was not telling the truth."] },
            { cells: ["Свидетель", "a witness", "The main witness described exactly what she had seen that night."], audio: ["The main witness described exactly what she had seen that night."] },
            { cells: ["Потерпевший", "a victim", "The victim of the fraud lost all her savings."] },
          ],
        ),
        note(
          "В британском английском защита пишется defence, в американском — defense. Jury — собирательное существительное: the jury was / were… a juror — один присяжный. Barrister выступает в суде, solicitor готовит документы и консультирует; общее слово — lawyer.",
        ),
        list([
          "Theft — кража вообще: He was arrested for the theft of a laptop.",
          "Burglary — кража с проникновением в помещение: There has been a rise in burglaries in the area.",
          "Robbery — грабёж, часто с угрозой насилия; to rob a bank — ограбить банк.",
          "Fraud — мошенничество, обман ради денег: The company was accused of tax fraud.",
          "Bribery — взяточничество: an investigation into bribery and corruption.",
          "He was found guilty of manslaughter — непредумышленного убийства.",
        ]),
        quiz(
          [
            q("Вор проник в дом через окно и украл ценные вещи. Какой вид преступления лучше всего описать словом «burglary»?", ["кража со взломом и проникновением в помещение", "мошенничество с банковскими картами", "грабёж на улице с угрозой насилия", "взяточничество должностного лица"], 0, "Burglary — кража с незаконным проникновением в помещение."),
            q("Кто в суде представляет сторону обвинения?", ["the prosecutor", "the defence", "the juror", "the witness"], 0, "The prosecutor (прокурор) представляет обвинение; the defence — защита."),
            q("Выбери правильное предложение о вердикте присяжных.", ["The jury took four hours to reach a verdict.", "The jury took four hours to make a verdict.", "The jury took four hours for reaching a verdict.", "The jury took four hours to arrive the verdict."], 0, "Устойчивое сочетание: reach / return a verdict."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Кто есть кто в суде",
          "write",
          "~3 мин",
          "Вставь подходящее слово (judge, jury, prosecutor, defence, witness, victim, defendant):\n1. The ___ reminded everyone that the trial must be fair.\n2. The ___ said that she had seen the man run out of the bank.\n3. The ___ asked the court for a long prison sentence.\n4. The ___ argued that there was no evidence against his client.\n5. The ___ of the attack is still in hospital.",
          { answer: "1. judge\n2. witness\n3. prosecutor\n4. defence (lawyer)\n5. victim" },
        ),
        task(
          "speak-1",
          "Назови преступление",
          "speak",
          "~2 мин",
          "Послушай описания и назови вид преступления (theft, burglary, robbery, fraud, bribery, manslaughter). Объясни, почему выбрал(а) именно это слово.",
          { audio: ["A man stopped a teenager in the street, showed a knife and took his phone.", "Someone broke into a house at night and stole a laptop and a watch.", "An official accepted money to give a company a building contract.", "A driver who was racing another car hit a pedestrian, who died.", "A woman paid for a course that never existed and lost 5,000 pounds."], answer: "1. robbery\n2. burglary\n3. bribery\n4. manslaughter\n5. fraud" },
        ),
        task(
          "check-1",
          "Исправь ошибки в терминах",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка в слове или артикле. Исправь её:\n1. The jury asked the judge for a time to discuss the verdict.\n2. The defence lawyer argued that the prosecution had not proved his client's guilty.\n3. The witness gave evidence in the court for more than two hours.\n4. Three men were arrested for the burglary of the central bank.\n5. The jury found the man innocent for the murder because there was no proof.",
          { answer: "1. for a time → for time\n2. guilty → guilt\n3. in the court → in court\n4. burglary → robbery (налёт на банк)\n5. innocent for → innocent of" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-02",
      title: "Наказания и цели наказания",
      summary:
        "Говорим о видах наказаний (штраф, общественные работы, условный срок, тюрьма, смертная казнь) и их целях: удержать, наказать, исправить.",
      blocks: [
        p(
          "Закон устанавливает наказание (a punishment / a sentence). Виды наказаний: штраф (a fine), общественные работы (to do community service), условный срок (probation; a suspended sentence), лишение свободы (imprisonment, a prison sentence, для особо тяжких преступлений — life imprisonment), смертная казнь (the death penalty / capital punishment). Наказание преследует несколько целей: возмездие (to punish), сдерживание (to deter), защита общества (to protect the public) и исправление (to rehabilitate).",
        ),
        table(
          ["Виды наказания", "По-английски", "Пример"],
          [
            { cells: ["Штраф", "a fine", "The court ordered him to pay a fine of 2,000 pounds."] },
            { cells: ["Общественные работы", "to do community service", "The young offender was ordered to do community service for six months."], audio: ["The young offender was ordered to do community service for six months."] },
            { cells: ["Испытательный срок", "probation / a suspended sentence", "The judge put him on probation for two years instead of sending him to prison."] },
            { cells: ["Тюремное заключение", "imprisonment / a prison sentence", "The maximum penalty for the offence is ten years' imprisonment."] },
            { cells: ["Пожизненное заключение", "life imprisonment / a life sentence", "The court gave him a life sentence for the murder."] },
            { cells: ["Смертная казнь", "the death penalty / capital punishment", "The death penalty has been abolished in most European countries."], audio: ["The death penalty has been abolished in most European countries."] },
          ],
        ),
        note(
          "Глагол deter употребляется с from: to deter somebody from doing something. Sentence — и «приговор», и «наказание»: to sentence somebody to five years in prison; to serve a sentence — отбывать наказание. Fine — «штраф», а не «отлично»; pay a fine — заплатить штраф.",
        ),
        list([
          "Punishment alone rarely makes criminals change their lives.",
          "Many people believe that long sentences deter young people from committing crimes.",
          "The main aim of probation is to give the offender a chance to change.",
          "He was ordered to pay a fine and to do 100 hours of community service.",
          "She was convicted of fraud and sentenced to three years in prison.",
          "Supporters of heavy fines say they are an effective deterrent.",
        ]),
        quiz(
          [
            q("Молодого человека впервые осудили за мелкую кражу и обязали отработать 150 часов без заключения в тюрьму. Какое наказание ему назначили?", ["to do community service", "life imprisonment", "the death penalty", "a life sentence"], 0, "Отбывание общественных работ без изоляции от общества — to do community service."),
            q("Какое предложение правильно говорит о цели наказания?", ["Long sentences do not always deter young people from committing crimes.", "Long sentences do not always deter young people to commit crimes.", "Long sentences do not always deter young people commit crimes.", "Long sentences do not always prevent young people to commit crimes."], 0, "Deter somebody from doing something — удерживать от чего-либо."),
            q("В новости о суде нужно сказать: «Её приговорили к трём годам тюрьмы». Выбери правильное предложение.", ["She was sentenced to three years in prison.", "She was sentenced for three years in prison.", "She was sentenced at three years in prison.", "She was sentence to three years in prison."], 0, "Sentence somebody to + срок / наказание (без предлога for)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Подбери наказание",
          "write",
          "~3 мин",
          "Для каждой ситуации выбери подходящее наказание и запиши предложение: a fine, to do community service, probation, a prison sentence, life imprisonment, the death penalty.\n1. Компания загрязняла реку.\n2. Подросток разрисовал стену в метро.\n3. Мужчина украл из магазина продукты на небольшую сумму.\n4. Убийца трёх человек признан виновным в преднамеренном убийстве.",
          { answer: "Образец:\n1. The company was ordered to pay a large fine.\n2. The teenager was ordered to do community service.\n3. He was put on probation for a year because it was his first offence.\n4. The murderer received a life sentence (в некоторых странах — the death penalty)." },
        ),
        task(
          "speak-1",
          "Цели наказания",
          "speak",
          "~2 мин",
          "Послушай вопросы и ответь на них вслух, используя to deter, to rehabilitate, to punish, community service, imprisonment.",
          { audio: ["What is the main purpose of punishment in your opinion?", "Do long prison sentences deter criminals?", "Should young offenders go to prison or do community service?", "Is the death penalty ever justified?"] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The judge sentenced him for five years in prison.\n2. The court ordered the company to pay a fine of million pounds.\n3. He was put on probation to two years.\n4. Long sentences do not always deter criminals from commit crimes.\n5. She was ordered to make community service — 100 hours.",
          { answer: "1. sentenced him for → sentenced him to\n2. of million → of a million\n3. on probation to → on probation for\n4. from commit → from committing\n5. to make → to do" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-03",
      title: "Пассивный залог в описании преступлений и судебных процессов",
      summary:
        "Учимся описывать преступления и суды в пассивном залоге: was robbed, was arrested, will be questioned, has been convicted.",
      blocks: [
        p(
          "В новостях о преступлениях пассивный залог (Passive Voice) встречается постоянно: кто совершил действие, часто неизвестно или неважно, а важен результат. Present Simple Passive: He is accused of theft. Past Simple Passive: The bank was robbed last night. The suspect was arrested and will be questioned today. Present Perfect Passive: A painting has been stolen from the museum. Modal Passive: The offender must be punished / could be sentenced to five years. Пассив с двумя дополнениями: He was given a suspended sentence / He was sentenced to two years.",
        ),
        table(
          ["Время", "Схема", "Пример"],
          [
            { cells: ["Present Simple", "is / are + V3", "He is accused of fraud."] },
            { cells: ["Past Simple", "was / were + V3", "The bank was robbed last night."], audio: ["The bank was robbed last night."] },
            { cells: ["Present Perfect", "has / have been + V3", "A painting has been stolen from the museum."] },
            { cells: ["Past Perfect", "had been + V3", "By the time the police arrived, the thieves had escaped."] },
            { cells: ["Future Simple", "will be + V3", "The suspect will be questioned today."] },
            { cells: ["Modal", "must / could / should be + V3", "The offender must be punished, but he should also be given a chance."] },
          ],
        ),
        note(
          "В пассиве важен объект действия: The police arrested the man → The man was arrested (by the police). Исполнителя (by the police) обычно опускают, если он и так понятен. Не путай was robbed (ограбили кого-то/что-то) и was stolen (украли вещь): The bank was robbed. The money was stolen.",
        ),
        list([
          "The suspect was arrested at the airport yesterday evening.",
          "The shop was robbed by two men wearing masks.",
          "He has been accused of tax fraud and will appear in court next month.",
          "The evidence was examined by experts before the trial started.",
          "The jury was shown photographs taken by the police.",
          "If he is found guilty, he could be sentenced to five years in prison.",
        ]),
        quiz(
          [
            q("Выбери правильную пассивную форму: «The bank ___ last night» (банк ограбили прошлой ночью).", ["was robbed", "was stolen", "has robbed", "is robed"], 0, "Past Simple Passive: was robbed; robbed — ограбили (банк). Steal используют о вещах."),
            q("Закончи предложение в пассивном залоге: «A valuable painting ___ from the museum already» (картину уже украли).", ["has been stolen", "has stolen", "was steal", "is stolen"], 0, "Present Perfect Passive: has been stolen — «уже украли»."),
            q("Какое предложение корректно передаёт смысл «Подозреваемого будут допрашивать сегодня»?", ["The suspect will be questioned today.", "The suspect will question today.", "The suspect will be questioning today.", "The suspect is questioned today by will."], 0, "Future Simple Passive: will be questioned."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши в пассивном залоге",
          "write",
          "~3 мин",
          "Перепиши предложения в пассивном залоге, сохранив время:\n1. The police arrested two men after the robbery.\n2. Someone has stolen my bike from the yard.\n3. The court will sentence him next week.\n4. They are questioning the witness at the moment.\n5. The prosecutor accused her of fraud.",
          { answer: "1. Two men were arrested after the robbery.\n2. My bike has been stolen from the yard.\n3. He will be sentenced next week.\n4. The witness is being questioned at the moment.\n5. She was accused of fraud (by the prosecutor)." },
        ),
        task(
          "speak-1",
          "Сообщи новость",
          "speak",
          "~2 мин",
          "Послушай краткие новости и перескажи каждую вслух в пассивном залоге, starting with It is reported that… или A man was…",
          { audio: ["Police arrested a man in connection with the robbery.", "Someone broke into the school and damaged the computers.", "The court convicted three people of fraud yesterday.", "Experts will examine the new evidence tomorrow."], answer: "1. A man was arrested in connection with the robbery.\n2. The school was broken into and the computers were damaged.\n3. Three people were convicted of fraud yesterday.\n4. The new evidence will be examined tomorrow." },
        ),
        task(
          "check-1",
          "Исправь ошибки в пассиве",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The bank was stolen last night.\n2. The suspect was arrested and will question today.\n3. A painting has stolen from the museum.\n4. The jury showed photographs taken by the police.\n5. If he is found guilty, he could sentence to five years in prison.",
          { answer: "1. was stolen → was robbed\n2. will question → will be questioned\n3. has stolen → has been stolen\n4. The jury showed → The jury was shown\n5. could sentence → could be sentenced" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-04",
      title: "Справедливость и равенство перед законом",
      summary:
        "Учимся говорить о справедливости, равенстве перед законом, праве на защиту и справедливый суд.",
      blocks: [
        p(
          "Справедливость (justice) — одна из главных идей права. Она означает, что все равны перед законом (equal before the law), независимо от дохода, происхождения или статуса, и что каждый имеет право на справедливый суд (a fair trial), на защиту (the right to a defence) и на презумпцию невиновности (innocent until proven guilty). Несправедливость (injustice) и предвзятость (bias) подрывают доверие к суду. Полезные фразы: to treat somebody equally, regardless of…, to have the right to…, to be entitled to…, on the basis of…",
        ),
        table(
          ["Понятие", "По-английски", "Пример"],
          [
            { cells: ["Справедливость", "justice / fairness", "Everyone should be equal before the law, regardless of their income or social status."] },
            { cells: ["Справедливый суд", "a fair trial", "Every accused person has the right to a fair trial."] },
            { cells: ["Равенство перед законом", "equal before the law", "Rich and poor citizens must be equal before the law."], audio: ["Rich and poor citizens must be equal before the law."] },
            { cells: ["Невиновен, пока не доказано обратное", "innocent until proven guilty", "Under the law, a person is innocent until proven guilty."] },
            { cells: ["Независимо от", "regardless of", "The law must protect everyone regardless of their nationality."] },
            { cells: ["Предвзятость", "bias / a biased judge", "A judge who is biased cannot make a fair decision."] },
          ],
        ),
        note(
          "Fair — «справедливый, честный» (a fair trial, a fair decision); fairly — «справедливо»; fairness — «справедливость» как качество. Justice — «справедливость» как идея и как система правосудия. Regardless of + существительное: regardless of age; despite + существительное: despite his age.",
        ),
        list([
          "Everyone should be equal before the law, regardless of their income or social status.",
          "A fair trial means that both sides have the right to present their arguments.",
          "Access to a lawyer is one of the basic rights of every citizen.",
          "The law must be the same for a minister and for an ordinary worker.",
          "Sometimes people talk about injustice when the courts protect the rich.",
          "Judges must be independent, otherwise there can be no real justice.",
        ]),
        quiz(
          [
            q("Какое предложение лучше всего выражает принцип «все равны перед законом»?", ["Everyone should be equal before the law, regardless of their income.", "Everyone should be equal before law, regardless of their income.", "Everyone should be equal with the law, regardless of their income.", "Everyone should be equally before the law, regardless of their income."], 0, "Equal before the law — без артикля the; regardless of + существительное."),
            q("Что означает «innocent until proven guilty»?", ["виновен, если не докажет обратное", "невиновен, пока вина не доказана", "обязан доказывать свою невиновность", "имеет право молчать"], 1, "Презумпция невиновности: человек считается невиновным, пока вина не доказана в суде."),
            q("Выбери правильное предложение: «У каждого обвиняемого есть право на справедливый суд».", ["Every accused person has the right to a fair trial.", "Every accused person has the right for a fair trial.", "Every accused person has right to a fair trial.", "Every accused person has the right to a fairly trial."], 0, "Have the right to something: to a fair trial (fair — прилагательное)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Согласен или нет?",
          "write",
          "~4 мин",
          "Прочитай утверждения и напиши по 1–2 предложения, согласен(на) ли ты и почему. Используй justice, fair trial, equal before the law, regardless of, injustice.\n1. «Богатые люди могут нанять лучших адвокатов, поэтому правосудие несправедливо».\n2. «Судья должен быть независим от государства».",
          { answer: "Образец:\n1. I agree to some extent: rich people can hire better lawyers, which is a form of injustice. However, everyone is still equal before the law, and the court must judge only on the evidence, regardless of a person's income.\n2. I completely agree. A fair trial is possible only if judges are independent and not afraid of the government." },
        ),
        task(
          "speak-1",
          "Что такое справедливость?",
          "speak",
          "~2 мин",
          "Ответь вслух: What does justice mean to you? Приведи один пример справедливого, по твоему мнению, решения или закона и один пример несправедливого. Используй a fair trial, equal before the law, regardless of, injustice.",
          { audio: ["For me, justice means that everyone is equal before the law.", "A fair trial gives both sides the right to speak.", "It is an injustice when people are judged because of their origin.", "Everyone deserves access to a lawyer, regardless of their income."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. Everyone should be equal before law.\n2. Regardless their income, all citizens have the same rights.\n3. A judge who is bias cannot make a fair decision.\n4. All people must have access of a lawyer.\n5. Justice must be done despite of the nationality of the accused.",
          { answer: "1. before law → before the law\n2. Regardless their → Regardless of their\n3. bias → biased\n4. access of → access to\n5. despite of → despite (или regardless of)" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-05",
      title: "Вина, доказательства и вердикт",
      summary:
        "Осваиваем лексику о вине и доказательствах: guilty, innocent, evidence, alibi, motive, verdict, acquit, convict.",
      blocks: [
        p(
          "В суде решается вопрос о вине (guilt): подсудимый либо виновен (guilty), либо невиновен (innocent). Обвинение должно представить доказательства (evidence): показания свидетелей (witness statements), вещественные доказательства (physical evidence), отпечатки пальцев (fingerprints), результаты экспертиз (forensic tests) и алиби (an alibi). Мотив (a motive) объясняет, зачем человеку могло понадобиться преступление. Если доказательств достаточно и вина доказана «вне разумных сомнений» (beyond reasonable doubt), присяжные выносят обвинительный вердикт (a verdict of guilty) и суд признаёт подсудимого виновным (convict / find guilty). Если доказательств нет, его оправдывают (acquit).",
        ),
        table(
          ["Понятие", "По-английски", "Пример"],
          [
            { cells: ["Виновный", "guilty", "The jury found the defendant guilty of theft."] },
            { cells: ["Виновность", "guilt", "The prosecution could not prove his guilt."] },
            { cells: ["Невиновный", "innocent", "Under the law, a person is innocent until proven guilty."] },
            { cells: ["Доказательства", "evidence", "There was not enough evidence to convict him."], audio: ["There was not enough evidence to convict him."] },
            { cells: ["Алиби", "an alibi", "His alibi was weak: nobody could confirm where he had been."] },
            { cells: ["Оправдать", "to acquit / an acquittal", "The jury acquitted the defendant because there was no reliable evidence."] },
          ],
        ),
        note(
          "Evidence — неисчисляемое: some evidence, a piece of evidence (не an evidence, не evidences). Guilty — прилагательное, guilt — существительное. To convict somebody of something — признать виновным; to acquit somebody of something — оправдать; to find somebody guilty / not guilty — вердикт присяжных.",
        ),
        list([
          "There was not enough evidence to prove his guilt.",
          "The police have not yet established a motive for the murder.",
          "His alibi was weak: nobody could confirm where he had been at midnight.",
          "The detective found a fingerprint on the glass and matched it to the suspect.",
          "The jury acquitted the defendant after two hours of discussion.",
          "The court convicted her of fraud and ordered her to pay a fine.",
        ]),
        quiz(
          [
            q("Обвинение не смогло доказать вину подсудимого, и суд его оправдал. Как сказать это по-английски?", ["The jury acquitted the defendant.", "The jury convicted the defendant.", "The jury sentenced the defendant.", "The jury accused the defendant."], 0, "Acquit — оправдать; convict — признать виновным."),
            q("Выбери правильное слово: «The police found some ___ at the scene of the crime».", ["evidence", "evidences", "an evidence", "evident"], 0, "Evidence неисчисляемое: some evidence, a piece of evidence."),
            q("Что означает слово «alibi»?", ["доказательство невиновности — пребывание в другом месте в момент преступления", "мотив преступления", "показания свидетеля", "отпечаток пальца"], 0, "Alibi — подтверждение того, что человек в момент преступления находился в другом месте."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Построй линию обвинения и защиты",
          "write",
          "~4 мин",
          "Прочитай факты: «В полночь из ювелирного магазина украли кольцо. На стекле нашли отпечаток пальца Анны. Анна говорит, что была дома, но соседка её не видела. У Анны были долги».\n1. Напиши 2 аргумента обвинения (prosecution), используя evidence, fingerprint, motive.\n2. Напиши 2 аргумента защиты (defence), используя alibi, reasonable doubt.",
          { answer: "Образец:\n1. The prosecution has physical evidence: Anna's fingerprint was found on the glass. She also had a strong motive — she had large debts.\n2. The defence argues that Anna has an alibi: she says she was at home at midnight. There is no evidence beyond reasonable doubt that she took the ring, so she must be presumed innocent." },
        ),
        task(
          "speak-1",
          "Виновен или невиновен?",
          "speak",
          "~2 мин",
          "Послушай описание дела и скажи вслух: guilty or not guilty? Назови главное доказательство и объясни решение. Используй I would find him guilty / innocent because…, beyond reasonable doubt, alibi, evidence.",
          { audio: ["A man is accused of robbing a shop. His fingerprints are on the door, but he says he was in another city that night. Two friends confirm his alibi.", "A woman is accused of fraud. Three witnesses saw her take money from the company account, and the bank records confirm it.", "A student is accused of stealing a laptop. Nobody saw him, there is no video and no fingerprints."] },
        ),
        task(
          "check-1",
          "Исправь ошибки",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. There was not enough evidences to convict him.\n2. The court convicted her for fraud.\n3. The jury found the man guilt of the robbery.\n4. The police could not find any motive of the murder.\n5. He was acquitted from all charges.",
          { answer: "1. evidences → evidence\n2. for fraud → of fraud\n3. guilt → guilty\n4. motive of → motive for\n5. acquitted from → acquitted of" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-06",
      title: "Смертная казнь, тюрьма и реабилитация",
      summary:
        "Учимся выражать мнение о смертной казни, тюремном заключении и реабилитации, приводя аргументы и уступки.",
      blocks: [
        p(
          "В дискуссии о наказаниях пригодятся фразы: In my opinion…, I strongly believe that…, From my point of view…, On the one hand…, On the other hand…, Admittedly…, but…, It is often argued that…, I am convinced that…. Аргументы о смертной казни: the death penalty does not deter criminals; mistakes in court cannot be corrected; every human life has value. О тюрьме и реабилитации: prisons should focus on rehabilitation rather than punishment; education and work programmes help offenders change; long sentences are expensive for society.",
        ),
        table(
          ["Позиция", "Полезные фразы", "Пример"],
          [
            { cells: ["Мнение", "In my opinion… / I strongly believe that…", "In my opinion, prisons should focus on rehabilitation rather than punishment."] },
            { cells: ["Против смертной казни", "does not deter, cannot be corrected", "The death penalty does not deter criminals, and mistakes in court can never be corrected."] },
            { cells: ["За смертную казнь", "justice for the victims' families, the most serious crimes", "Some people argue that the death penalty is the only just punishment for the most serious crimes."] },
            { cells: ["О тюрьме", "to send to prison, to serve a sentence, overcrowded prisons", "He will serve his sentence in a prison near his home town."] },
            { cells: ["Уступка", "Admittedly…, but… / It is true that…, however…", "Admittedly, prisons protect society, but they rarely help offenders to change."], audio: ["Admittedly, prisons protect society, but they rarely help offenders to change."] },
            { cells: ["Реабилитация", "rehabilitation, education programmes, to give a second chance", "Education programmes in prison give offenders a second chance."] },
          ],
        ),
        note(
          "The death penalty — с артиклем the; to abolish / to reintroduce the death penalty. Rehabilitation — «реабилитация, исправление» (не только медицинская); to rehabilitate — «реабилитировать». Offender — «правонарушитель, преступник», а не «обидчик».",
        ),
        list([
          "In my opinion, prisons should focus on rehabilitation rather than punishment.",
          "The death penalty has been abolished in most European countries.",
          "Admittedly, long sentences protect society for a time, but they are very expensive.",
          "Education and work programmes can help offenders to change their lives.",
          "Critics argue that the death penalty does not deter criminals.",
          "Every offender deserves a chance to return to normal life after serving a sentence.",
        ]),
        quiz(
          [
            q("В эссе ты хочешь сказать: «По моему мнению, тюрьмы должны думать об исправлении, а не только о наказании». Выбери правильный вариант.", ["In my opinion, prisons should focus on rehabilitation rather than punishment.", "In my opinion, prisons should focus in rehabilitation rather than punishment.", "In my opinion, prisons should focus on rehabilitation more than punish.", "In my opinion, prisons must focusing on rehabilitation rather than punishment."], 0, "Focus on something; rather than + существительное / -ing."),
            q("Какое предложение лучше всего подходит для аргумента против смертной казни?", ["The death penalty does not deter criminals, and mistakes in court can never be corrected.", "The death penalty is very cheap for the state.", "The death penalty is popular in films.", "The death penalty is a tradition in many countries."], 0, "Первое предложение — настоящий аргумент: не сдерживает и ошибку нельзя исправить."),
            q("Что означает слово «rehabilitation» в контексте наказания?", ["исправление, возвращение преступника к нормальной жизни", "ужесточение наказания", "побег из тюрьмы", "смертная казнь"], 0, "Rehabilitation — реабилитация, исправление осуждённого."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Мнение о смертной казни",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений о смертной казни по схеме: мнение → аргумент → уступка (Admittedly…, but…) → вывод. Используй the death penalty, deter, rehabilitation, offender, in my opinion.",
          { answer: "Образец: In my opinion, the death penalty should be abolished everywhere. Critics argue that it is a deterrent, but statistics do not show that it reduces crime. Admittedly, some crimes are so terrible that society wants revenge, but life imprisonment can protect the public just as well. Moreover, if the court makes a mistake, the death penalty can never be corrected. I strongly believe that even offenders deserve a chance of rehabilitation." },
        ),
        task(
          "speak-1",
          "За или против?",
          "speak",
          "~2 мин",
          "Выбери позицию: «Prisons should focus on rehabilitation, not punishment». Приведи два аргумента в защиту своей точки зрения и один контраргумент, используя фразы In my opinion…, Admittedly…, but…",
          { audio: ["In my opinion, prisons should focus on rehabilitation because most offenders will return to society one day.", "Admittedly, punishment is important, but it does not teach people how to live honestly.", "Education programmes in prison reduce the number of crimes in the future.", "It is true that some criminals are dangerous, but they can be kept in prison while others are rehabilitated."] },
        ),
        task(
          "check-1",
          "Исправь ошибки в аргументах",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. In my opinion, prison should focus on rehabilitation rather than punishment.\n2. The death penalty don't deter criminals.\n3. Admittedly, long sentences protect society, and they are very expensive.\n4. Education programmes can give to offenders a second chance.\n5. Prisoner often leave prison without any skills.",
          { answer: "1. prison → prisons\n2. don't → doesn't\n3. and → but\n4. give to offenders → give offenders\n5. Prisoner → Prisoners" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-07",
      title: "Громкие дела и новости о преступлениях",
      summary:
        "Учимся пересказывать новости о громких делах: арест, суд, вердикт, приговор, апелляция.",
      blocks: [
        p(
          "Новости о преступлениях и судах обычно строятся по схеме: что произошло → кого подозревают / обвиняют → что решил суд → что будет дальше. Полезные выражения: to make headlines (попасть в заголовки), to attract a lot of media attention, to be charged with…, to go on trial, to be found guilty of…, to be sentenced to…, to appeal against the verdict, to receive a life sentence.",
        ),
        table(
          ["Этап новости", "По-английски", "Пример"],
          [
            { cells: ["Преступление", "to be committed, to take place", "The robbery took place in the centre of the city on Friday night."] },
            { cells: ["Арест и обвинение", "to be arrested, to be charged with…", "Two men have been arrested and charged with burglary."] },
            { cells: ["Суд", "to go on trial, the trial began / lasted", "The trial began on Monday and lasted three weeks."], audio: ["The trial began on Monday and lasted three weeks."] },
            { cells: ["Вердикт", "to be found guilty / not guilty", "The jury found the businessman guilty of tax fraud."] },
            { cells: ["Приговор", "to be sentenced to…, to receive a sentence", "He was sentenced to five years in prison."] },
            { cells: ["Апелляция", "to appeal against the verdict, to lodge an appeal", "His lawyers are planning to appeal against the verdict."] },
          ],
        ),
        note(
          "В заголовках новостей часто опускают артикли и вспомогательные глаголы: Man arrested after bank robbery. В полном тексте — Man was arrested. «Громкое дело» — a high-profile case; to make headlines — попасть в новости. To be charged with a crime — официально предъявить обвинение.",
        ),
        list([
          "The trial attracted a lot of media attention.",
          "The court sentenced him to five years in prison.",
          "The case made headlines all over the country.",
          "Two men have been charged with fraud and will go on trial in May.",
          "The jury found the former manager guilty of stealing company money.",
          "His lawyers said they would appeal against the verdict.",
        ]),
        quiz(
          [
            q("В новости сказано: «The trial attracted a lot of media attention». Что это значит?", ["Суд привлёк большое внимание прессы.", "Суд прошёл без свидетелей.", "Суд закончился оправдательным приговором.", "Суд длился один день."], 0, "Media attention — внимание СМИ, прессы."),
            q("В репортаже из зала суда нужно сказать, что суд приговорил его к пяти годам тюрьмы. Выбери правильное предложение.", ["The court sentenced him to five years in prison.", "The court sentenced him for five years in prison.", "The court sentenced him at five years in prison.", "The court sentenced him in five years in prison."], 0, "Sentenced somebody to + срок (без предлога)."),
            q("Какое выражение означает «подать апелляцию на вердикт»?", ["to appeal against the verdict", "to convict the verdict", "to acquit the verdict", "to arrest the verdict"], 0, "Appeal against a verdict — обжаловать вердикт."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши новость о громком деле",
          "write",
          "~4 мин",
          "Напиши короткую новость (4–5 предложений) о вымышленном громком деле. Используй: was arrested, was charged with, went on trial, was found guilty, was sentenced to, is planning to appeal.",
          { answer: "Образец: A former bank manager was arrested last month and charged with fraud. The trial began on Monday and attracted a lot of media attention. On Friday the jury found him guilty of stealing more than two million pounds from his clients. The court sentenced him to six years in prison, but his lawyers say they are planning to appeal against the verdict." },
        ),
        task(
          "listen-1",
          "Восстанови хронологию",
          "listen",
          "~2 мин",
          "Послушай четыре фразы из новостей и расставь их по порядку событий: арест → суд → вердикт → апелляция.",
          { audio: ["His lawyers lodged an appeal against the sentence.", "Two men were arrested at the airport on Tuesday morning.", "The jury returned a verdict of guilty after five hours of discussion.", "The trial began at the Crown Court on Monday."], answer: "1. Two men were arrested… (арест)\n2. The trial began… (суд)\n3. The jury returned a verdict… (вердикт)\n4. His lawyers lodged an appeal… (апелляция)" },
        ),
        task(
          "check-1",
          "Исправь ошибки в новости",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The trial was lasted three weeks.\n2. Two men have been arrested and charged of burglary.\n3. The jury found the businessman guilty for tax fraud.\n4. He was sentenced at five years in prison.\n5. The case made headlines on all the country.",
          { answer: "1. was lasted → lasted\n2. charged of → charged with\n3. guilty for → guilty of\n4. sentenced at → sentenced to\n5. on all the country → all over the country" },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-08",
      title: "Пишу текст «Что такое справедливое наказание?»",
      summary:
        "Собираем текст из 7–8 предложений: тезис, аргументы, пример, уступка, вывод.",
      blocks: [
        p(
          "Текст «Что такое справедливое наказание?» — это рассуждение из 7–8 предложений. Во вступлении даётся тезис: A fair punishment should fit the crime. В основной части — два-три аргумента с примерами: оно должно защищать общество, удерживать преступников, давать шанс на исправление. В заключении — вывод и личное мнение. Средства связи: firstly, what is more, for example, however, admittedly, in conclusion, in my view.",
        ),
        list(
          [
            "Вступление и тезис: A fair punishment should fit the crime. It should protect society and give the offender a chance to change.",
            "Аргумент 1: Firstly, the punishment must be serious enough to deter criminals.",
            "Пример: For example, heavy fines are effective for companies that pollute rivers.",
            "Аргумент 2: What is more, prisons should offer education and work programmes.",
            "Уступка: Admittedly, some criminals are dangerous and must stay in prison.",
            "Вывод: In conclusion, justice is not about revenge; it is about a safer society for everyone.",
          ],
          true,
        ),
        table(
          ["Связка", "Функция", "Пример"],
          [
            { cells: ["A fair punishment should…", "тезис", "A fair punishment should fit the crime."] },
            { cells: ["Firstly, …", "первый аргумент", "Firstly, the punishment must be serious enough to deter criminals."] },
            { cells: ["For example, …", "пример", "For example, community service teaches young offenders responsibility."] },
            { cells: ["What is more, …", "усиление", "What is more, prisons should offer education and work programmes."] },
            { cells: ["Admittedly, … , but …", "уступка", "Admittedly, some criminals are dangerous, but most of them will return to society one day."] },
            { cells: ["In conclusion, …", "вывод", "In conclusion, justice is not about revenge; it is about a safer society."], audio: ["In conclusion, justice is not about revenge; it is about a safer society."] },
          ],
        ),
        note(
          "Тезис (thesis) — первое предложение: оно отвечает на вопрос «Что такое справедливое наказание?». Каждый абзац — одна мысль. В выводе не добавляй новых аргументов. Используй модальные глаголы should, must, ought to и условные предложения: If prisons focused on rehabilitation, fewer people would return to crime.",
        ),
        quiz(
          [
            q("Какое предложение лучше всего подходит для тезиса текста «Что такое справедливое наказание?»", ["A fair punishment should fit the crime, protect society and give the offender a chance to change.", "I think prisons are boring places.", "In conclusion, we need more police.", "For example, my neighbour was fined last year."], 0, "Тезис отвечает на вопрос о том, каким должно быть справедливое наказание; остальные варианты — пример, вывод или посторонняя мысль."),
            q("Какое условное предложение уместно в тексте о наказании?", ["If prisons focused on rehabilitation, fewer people would return to crime.", "If prisons focus on rehabilitation, fewer people will returned to crime.", "If prisons would focus on rehabilitation, fewer people returned to crime.", "If prisons focused on rehabilitation, fewer people will return to crime."], 0, "Second Conditional: If + Past Simple (focused), would + инфинитив (would return)."),
            q("Какая связка лучше всего вводит вывод текста?", ["For example", "In conclusion", "Firstly", "What is more"], 1, "In conclusion — «в заключение»; вводит итог."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст о справедливом наказании",
          "write",
          "~7 мин",
          "Напиши текст «Что такое справедливое наказание?» (7–8 предложений). Следуй плану: тезис → два-три аргумента с примерами → уступка → вывод. Используй не меньше четырёх связок (firstly, for example, what is more, admittedly, in conclusion) и одно условное предложение.",
          { answer: "Образец: A fair punishment should fit the crime: it should protect society and give the offender a chance to change. Firstly, the punishment must be serious enough to deter criminals. For example, heavy fines are effective for companies that pollute rivers, while community service teaches young offenders responsibility. What is more, prisons should offer education and work programmes, because most prisoners will return to society one day. Admittedly, some criminals are dangerous and must stay in prison for a long time. However, if prisons focused on rehabilitation, fewer people would return to crime. In conclusion, justice is not about revenge; it is about building a safer society for everyone." },
        ),
        task(
          "speak-1",
          "Расскажи свой текст",
          "speak",
          "~2 мин",
          "Перескажи свой текст из задания write-1 вслух, не подглядывая. Обрати внимание на связки и паузы между абзацами.",
          { audio: ["A fair punishment should fit the crime: it should protect society and give the offender a chance to change.", "Firstly, the punishment must be serious enough to deter criminals.", "Admittedly, some criminals are dangerous and must stay in prison for a long time.", "In conclusion, justice is not about revenge; it is about building a safer society."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по плану. Через 3 дня напиши новый вариант на тему «Почему важно, чтобы суд был справедливым?», сохранив структуру и связки.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-law-justice-09",
      title: "Дискуссия о преступности в городе",
      summary:
        "Учимся обсуждать причины преступности и предлагать решения, используя аргументы, примеры и вежливые реплики.",
      blocks: [
        p(
          "В дискуссии о преступности в городе важно говорить не только о фактах, но и о причинах и решениях. Причины: unemployment, poverty, lack of education, few police officers on the streets, drugs, family problems. Решения: better street lighting, youth centres, more police patrols, education and job programmes, crime prevention. Реплики для дискуссии: — Why has crime increased in our area? — I think it's because…; — What could the city do to reduce crime? — In my view, …; I see your point, but…; That's a fair point; However, we should also…",
        ),
        table(
          ["Речевая задача", "Фразы", "Пример"],
          [
            { cells: ["Причина", "I think it's because… / One reason is…", "I think it's because there are fewer police officers on the streets."] },
            { cells: ["Предложение", "In my view, the city should… / Why don't we…?", "In my view, the city should build more youth centres."] },
            { cells: ["Согласие", "I completely agree. / That's a fair point.", "That's a fair point: better lighting makes streets safer."] },
            { cells: ["Частичное согласие", "I see your point, but… / I agree, although…", "I see your point, but cameras alone will not stop crime."] },
            { cells: ["Возражение", "I'm not sure about that. / I'm afraid I disagree.", "I'm afraid I disagree: more police does not solve the problem of poverty."], audio: ["I'm afraid I disagree: more police does not solve the problem of poverty."] },
            { cells: ["Итог", "So, we agree that… / To sum up…", "So, we agree that prevention is as important as punishment."] },
          ],
        ),
        note(
          "Crime — неисчисляемое в значении «преступность»: Crime has fallen (не Crimes have fallen). «Уровень преступности» — the crime rate: The crime rate has risen. To commit a crime — совершить преступление; to break the law — нарушить закон; to get away with a crime — уйти от наказания.",
        ),
        list([
          "— Why has crime increased in our area? — I think it's because there are fewer police officers on the streets.",
          "— What could the city do to reduce crime? — In my view, more youth centres would keep teenagers busy.",
          "— We need more cameras in the streets. — I see your point, but cameras alone will not solve the problem.",
          "Crime has fallen in our district since the new sports centre opened.",
          "The crime rate is higher in poor areas with few jobs and schools.",
          "So, we agree that prevention and punishment must go together.",
        ]),
        quiz(
          [
            q("В дискуссии о преступности ученик хочет спросить, почему в районе выросла преступность. Выбери правильный вопрос.", ["Why has crime increased in our area?", "Why has crimes increased in our area?", "Why have crime increased in our area?", "Why crime has increased in our area?"], 0, "Crime — неисчисляемое: Why has crime increased…?"),
            q("Собеседник предлагает поставить больше камер. Ты хочешь вежливо возразить. Какая реплика лучше?", ["I see your point, but cameras alone will not stop crime.", "You are wrong.", "No, cameras are stupid.", "I don't care."], 0, "I see your point, but… — вежливое несогласие с объяснением причины."),
            q("Какая фраза означает «преступление осталось безнаказанным»?", ["He broke the law and got away with it.", "He broke the law and got on with it.", "He made a crime and got away from it.", "He did a crime and got out with it."], 0, "Get away with a crime — уйти от наказания; break the law — нарушить закон."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "speak-1",
          "Дискуссия: преступность в городе",
          "speak",
          "~4 мин",
          "Разыграй вслух дискуссию с партнёром (или за обоих участников) на тему «Why has crime increased in our city, and what should the city do?». По 3–4 реплики с каждой стороны. Используй фразы причины, предложения, частичного согласия и итога.",
          { audio: ["Why has crime increased in our area?", "I think it's because there are fewer police officers on the streets.", "In my view, the city should build more youth centres and improve street lighting.", "I see your point, but we also need to create jobs for young people.", "So, we agree that prevention is as important as punishment."] },
        ),
        task(
          "write-1",
          "Предложения для города",
          "write",
          "~4 мин",
          "Напиши 4–5 предложений с рекомендациями городским властям, как снизить преступность. Используй should, could, crime rate, offender, rehabilitation, youth centres, community service.",
          { answer: "Образец: The city should build more youth centres and sports clubs so that teenagers have something to do after school. It could also improve street lighting in dark areas and create job programmes for young people. I believe that the police should work with local schools to prevent crime. For young offenders, community service and education are better than long prison sentences. If the city invested in prevention, the crime rate would fall within a few years." },
        ),
        task(
          "teacher-1",
          "Мини-дискуссия с преподавателем",
          "teacher",
          "~5 мин",
          "Обсуди с преподавателем один из вопросов: «Should teenagers who commit serious crimes be treated as adults?», «Does more police mean less crime?», «Can education reduce crime?». Подготовь 2 аргумента и 1 вопрос к собеседнику.",
          { answer: "План ответа: 1) сформулируй позицию (In my view, …); 2) приведи аргумент с примером; 3) сделай уступку (Admittedly, … , but …); 4) задай вопрос (What do you think about…?); 5) подведи итог (So, we agree that…)." },
        ),
      ],
    },
  ],
};
