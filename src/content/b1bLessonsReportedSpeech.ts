// Урок B1.2 · Тема «Косвенная речь» (reported-speech).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const REPORTED_SPEECH_LESSON: CourseLesson = {
  slug: "reported-speech",
  title: "Косвенная речь",
  subtitle:
    "Учимся передавать чужие слова: различаем say и tell, сдвигаем времена в утверждениях, передаём общие и специальные вопросы, просьбы и приказы, меняем местоимения и указатели времени.",
  sections: [
    {
      itemId: "b1b-reported-speech-01",
      title: "say и tell в косвенной речи",
      summary: "Учимся правильно выбирать между say и tell и строить слова автора в косвенной речи.",
      blocks: [
        p(
          "Косвенная речь (reported speech) передаёт смысл чужих слов, а не сами слова. Слова автора мы вводим глаголами say или tell. Say не требует адресата: He said that he was tired. Если адресат назван, после say нужен предлог to: He said to me that he was tired. Tell всегда требует адресата: He told me that he was tired. Нельзя сказать He told that… или He said me…",
        ),
        table(
          ["Прямая речь", "Косвенная речь", "Комментарий"],
          [
            { cells: ["'I am tired,' he said.", "He said that he was tired.", "say без адресата"], audio: ["I am tired.", "He said that he was tired."] },
            { cells: ["'I am tired,' he said to me.", "He said to me that he was tired.", "say + to + адресат (реже)"], audio: ["He said to me that he was tired."] },
            { cells: ["'I am tired,' he told me.", "He told me that he was tired.", "tell + адресат"], audio: ["He told me that he was tired."] },
            { cells: ["'We are ready,' they said.", "They said that they were ready.", "said без адресата"], audio: ["They said that they were ready."] },
            { cells: ["'The film is boring,' she said to us.", "She told us that the film was boring.", "чаще говорим told us, а не said to us"], audio: ["She told us that the film was boring."] },
            { cells: ["'You are late,' I said to Tom.", "I told Tom that he was late.", "told + имя"], audio: ["I told Tom that he was late."] },
          ],
        ),
        note(
          "Две самые частые ошибки: He said me that… ✗ → He told me that… ✓ (или He said to me that…); He told that… ✗ → He told me that… ✓. Запомни схемы: say (that) + предложение; say something to somebody; tell somebody (that) + предложение; tell somebody something. Союз that можно опустить в разговорной речи: She said she was busy.",
        ),
        list([
          "Tom said that he wanted to go home.",
          "Tom told me that he wanted to go home.",
          "She said to us that she would come later. = She told us that she would come later.",
          "He told his mum that he had passed the exam.",
          "They said that they had seen the film. (без адресата)",
        ]),
        quiz(
          [
            q("He ___ me that he was tired.", ["said", "told", "tell", "tells"], 1, "После tell обязательно нужен адресат: He told me that he was tired."),
            q("She ___ that she had finished her homework.", ["said", "told", "said me", "told to"], 0, "Без адресата используем said: She said that she had finished her homework."),
            q("Ты пересказываешь слова друга: 'I will come.' Выбери правильное предложение с косвенной речью.", ["He said me that he would come.", "He told me that he would come.", "He told that he would come.", "He said to that he would come."], 1, "tell + адресат: He told me that he would come."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "say или tell?",
          "write",
          "~3 мин",
          "Вставь say или tell в правильной форме:\n1. She ___ me that she was busy.\n2. They ___ that they had seen the film.\n3. He ___ to me that he didn't like coffee.\n4. My sister ___ us that she had lost her phone.\n5. I ___ that I would help him.",
          { answer: "1. told\n2. said\n3. said\n4. told\n5. said" },
        ),
        task(
          "check-1",
          "Исправь ошибки с say и tell",
          "check",
          "~2 мин",
          "В каждом предложении есть ошибка. Исправь её:\n1. He said me that he was late.\n2. She told that she had finished.\n3. Tom said to that he was tired.\n4. We told that we would come.",
          { answer: "1. He told me that he was late.\n2. She said that she had finished. (или She told me that she had finished.)\n3. Tom said that he was tired. (или Tom said to me that he was tired.)\n4. We said that we would come. (или We told them that we would come.)" },
        ),
        task(
          "speak-1",
          "Передай слова друзей",
          "speak",
          "~2 мин",
          "Скажи вслух, что говорили тебе друзья или родители сегодня. Используй told me, told us, said to me, said that: My mum told me that I had forgotten my umbrella.",
          { audio: ["My mum told me that I had forgotten my umbrella.", "My friend said that he was tired.", "The teacher said to us that the test would be easy.", "My dad told me that I could go out later."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-02",
      title: "Утверждения: сдвиг времён",
      summary: "Учимся передавать утверждения со сдвигом времён на шаг назад: Present → Past, Past → Past Perfect, will → would.",
      blocks: [
        p(
          "Если слова автора стоят в прошлом (He said, She told me), то время внутри косвенной речи обычно сдвигается на шаг назад. Present Simple → Past Simple, Present Continuous → Past Continuous, Past Simple → Past Perfect, Present Perfect → Past Perfect, will → would, can → could. Слово that в разговорной речи можно опустить.",
        ),
        table(
          ["Прямая речь", "Косвенная речь"],
          [
            { cells: ["'I am busy.'", "She said that she was busy."], audio: ["I am busy.", "She said that she was busy."] },
            { cells: ["'I am reading.'", "He said that he was reading."], audio: ["He said that he was reading."] },
            { cells: ["'I saw the film.'", "She said that she had seen the film."], audio: ["She said that she had seen the film."] },
            { cells: ["'I have finished.'", "He said that he had finished."], audio: ["He said that he had finished."] },
            { cells: ["'I will call you.'", "She said that she would call me."], audio: ["She said that she would call me."] },
            { cells: ["'I can swim.'", "He said that he could swim."], audio: ["He said that he could swim."] },
            { cells: ["'I must go.'", "She said that she had to go."], audio: ["She said that she had to go."] },
          ],
        ),
        note(
          "Если действие в Past Perfect, оно уже «самое раннее» и не меняется: 'I had seen him,' she said. → She said that she had seen him. Глаголы could, would, should, might тоже не меняются. Помни: am / is → was; are → were; do / does → did; did → had done; have / has done → had done; can → could; will → would; must → had to.",
        ),
        list([
          "'I like coffee.' → She said that she liked coffee.",
          "'We are going home.' → They said that they were going home.",
          "'I bought a new phone.' → He said that he had bought a new phone.",
          "'I have never been to Paris.' → She said that she had never been to Paris.",
          "'I won't be late.' → He said that he wouldn't be late.",
        ]),
        quiz(
          [
            q("'I am busy,' she said. → She said that she ___ busy.", ["is", "was", "were", "has been"], 1, "Present Simple → Past Simple: am → was."),
            q("'I have finished my homework,' he said. → He said that he ___ his homework.", ["finished", "has finished", "had finished", "would finish"], 2, "Present Perfect → Past Perfect: have finished → had finished."),
            q("'I will help you,' she said. → She said that she ___ me.", ["will help", "would help", "helped", "had helped"], 1, "will → would: She said that she would help me."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай утверждения",
          "write",
          "~4 мин",
          "Перепиши предложения в косвенной речи:\n1. 'I am very tired,' Tom said.\n2. 'We live in a small town,' they said.\n3. 'I have lost my keys,' she said.\n4. 'I saw this film yesterday,' he said.\n5. 'I will never forget it,' she said.\n6. 'I can't come to the party,' he said.",
          { answer: "1. Tom said that he was very tired.\n2. They said that they lived in a small town.\n3. She said that she had lost her keys.\n4. He said that he had seen that film the day before.\n5. She said that she would never forget it.\n6. He said that he couldn't come to the party." },
        ),
        task(
          "check-1",
          "Исправь времена в косвенной речи",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. He said that he is tired.\n2. She said that she has finished her work.\n3. They said that they will come later.\n4. He said that he can swim very well.",
          { answer: "1. He said that he was tired.\n2. She said that she had finished her work.\n3. They said that they would come later.\n4. He said that he could swim very well." },
        ),
        task(
          "speak-1",
          "Что ты сказал вчера?",
          "speak",
          "~2 мин",
          "Вспомни 4 фразы, которые ты или твои близкие говорили вчера, и передай их в косвенной речи: Yesterday I said that I was tired. My friend said that he had bought a new phone.",
          { audio: ["Yesterday I said that I was tired.", "My friend said that he had bought a new phone.", "My mum said that she would cook my favourite dish.", "My brother said that he couldn't come home for dinner."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-03",
      title: "Общие вопросы: if / whether",
      summary: "Учимся передавать общие вопросы с помощью ask + if / whether и прямого порядка слов.",
      blocks: [
        p(
          "Общие вопросы — это вопросы, на которые отвечают «да» или «нет»: Do you like coffee? Are you tired? Did you see Tom? В косвенной речи их вводят с помощью ask + if или ask + whether. Вопросительный порядок слов становится прямым, do / does / did исчезают, а время сдвигается на шаг назад: 'Do you like coffee?' → He asked if I liked coffee.",
        ),
        table(
          ["Прямая речь", "Косвенная речь"],
          [
            { cells: ["'Do you like coffee?'", "He asked if I liked coffee."], audio: ["Do you like coffee?", "He asked if I liked coffee."] },
            { cells: ["'Does she speak English?'", "He asked whether she spoke English."], audio: ["He asked whether she spoke English."] },
            { cells: ["'Did you see Tom?'", "She asked if I had seen Tom."], audio: ["She asked if I had seen Tom."] },
            { cells: ["'Are you tired?'", "He asked if I was tired."], audio: ["He asked if I was tired."] },
            { cells: ["'Is it raining?'", "She asked whether it was raining."], audio: ["She asked whether it was raining."] },
            { cells: ["'Have you finished?'", "He asked if I had finished."], audio: ["He asked if I had finished."] },
            { cells: ["'Will you come?'", "She asked if I would come."], audio: ["She asked if I would come."] },
            { cells: ["'Can you help me?'", "He asked if I could help him."], audio: ["He asked if I could help him."] },
          ],
        ),
        note(
          "Главное правило: в косвенном вопросе нет вспомогательного do / does / did и нет вопросительного порядка слов. Неверно: He asked if did I like coffee ✗ → He asked if I liked coffee ✓. If и whether взаимозаменяемы; whether звучит немного более формально. Если в вопросе был глагол be, в косвенной речи он согласуется в прошлом: Are you tired? → if I was / were tired.",
        ),
        list([
          "She asked me if I had a pen.",
          "He asked whether we were ready.",
          "They asked if I could speak English.",
          "She asked me if I wanted to go to the cinema.",
          "He asked whether the shop was open.",
        ]),
        quiz(
          [
            q("'Do you like coffee?' → He asked if I ___ coffee.", ["like", "liked", "did like", "was liking"], 1, "Общий вопрос: ask + if + прямой порядок слов, Present Simple → Past Simple: liked."),
            q("'Are you tired?' → She asked me ___ tired.", ["if I was", "was I", "if was I", "that I was"], 0, "If + подлежащее + глагол: She asked me if I was tired."),
            q("Выбери правильную косвенную речь для вопроса 'Can you help me?'", ["He asked if I could help him.", "He asked if could I help him.", "He asked if I can help him.", "He asked that I help him."], 0, "can → could, местоимение me → him, без вопросительного порядка: He asked if I could help him."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай общие вопросы",
          "write",
          "~3 мин",
          "Перепиши вопросы в косвенной речи с if или whether:\n1. 'Do you live near here?' — She asked me…\n2. 'Did you finish your project?' — He asked me…\n3. 'Are you hungry?' — My mum asked me…\n4. 'Can you come to my party?' — Anna asked me…\n5. 'Have you ever been to London?' — He asked me…",
          { answer: "1. She asked me if I lived near there.\n2. He asked me if I had finished my project.\n3. My mum asked me if I was hungry.\n4. Anna asked me if I could come to her party.\n5. He asked me whether I had ever been to London." },
        ),
        task(
          "check-1",
          "Исправь ошибки в общих вопросах",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. He asked if did I like coffee.\n2. She asked me was I tired.\n3. They asked if can we help them.\n4. He asked whether I have seen the film.",
          { answer: "1. He asked if I liked coffee.\n2. She asked me if I was tired.\n3. They asked if we could help them.\n4. He asked whether I had seen the film." },
        ),
        task(
          "speak-1",
          "Расспроси друга",
          "speak",
          "~2 мин",
          "Задай однокласснику 4 общих вопроса о его выходных, а потом передай его ответы в косвенной речи: I asked him if he had gone out at the weekend. He said that he had stayed at home.",
          { audio: ["I asked him if he had gone out at the weekend.", "I asked her whether she liked pizza.", "I asked him if he could play the guitar.", "I asked her if she had done her homework."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-04",
      title: "Специальные вопросы",
      summary: "Учимся передавать вопросы с вопросительными словами: ask + слово + подлежащее + глагол, без do / did.",
      blocks: [
        p(
          "Специальные вопросы начинаются с вопросительного слова: what, where, when, why, how, who. В косвенной речи мы используем ask + вопросительное слово + подлежащее + глагол. Вспомогательные do / does / did исчезают, порядок слов становится прямым, время сдвигается: 'Where do you live?' → She asked where I lived. 'What did you do yesterday?' → He asked what I had done the day before.",
        ),
        table(
          ["Прямая речь", "Косвенная речь"],
          [
            { cells: ["'Where do you live?'", "She asked where I lived."], audio: ["Where do you live?", "She asked where I lived."] },
            { cells: ["'What are you doing?'", "He asked what I was doing."], audio: ["He asked what I was doing."] },
            { cells: ["'When did you arrive?'", "She asked when I had arrived."], audio: ["She asked when I had arrived."] },
            { cells: ["'Why are you crying?'", "He asked why I was crying."], audio: ["He asked why I was crying."] },
            { cells: ["'How often do you go to the gym?'", "She asked how often I went to the gym."], audio: ["She asked how often I went to the gym."] },
            { cells: ["'Who is that man?'", "He asked who that man was."], audio: ["He asked who that man was."] },
            { cells: ["'How much does it cost?'", "She asked how much it cost."], audio: ["She asked how much it cost."] },
            { cells: ["'Where have you been?'", "He asked where I had been."], audio: ["He asked where I had been."] },
          ],
        ),
        note(
          "Запомни главное: после вопросительного слова сразу идёт подлежащее, потом глагол: She asked where I lived (не where did I live ✗). В вопросах к подлежащему (Who called you?) порядок слов не меняется: He asked who had called me. Вопрос о причине: Why are you late? → She asked why I was late (не why was I late).",
        ),
        list([
          "She asked what time the film started.",
          "He asked where I had bought my shoes.",
          "They asked how long I had been waiting.",
          "I asked her what she wanted for dinner.",
          "He asked who I was waiting for.",
        ]),
        quiz(
          [
            q("'Where do you live?' → She asked where I ___.", ["did live", "lived", "live", "was living"], 1, "Без did, Past Simple: She asked where I lived."),
            q("'What did you do yesterday?' → He asked what I ___ the day before.", ["did", "had done", "have done", "was doing"], 1, "Past Simple → Past Perfect: had done."),
            q("'Why are you late?' → She asked me why ___.", ["was I late", "I was late", "did I be late", "I am late"], 1, "Прямой порядок слов: why I was late."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай специальные вопросы",
          "write",
          "~4 мин",
          "Перепиши вопросы в косвенной речи:\n1. 'Where does your sister work?' — He asked me…\n2. 'What time did the film start?' — She asked…\n3. 'Why are you studying English?' — My teacher asked me…\n4. 'How many brothers do you have?' — She asked me…\n5. 'When will you come back?' — My mum asked me…",
          { answer: "1. He asked me where my sister worked.\n2. She asked what time the film had started.\n3. My teacher asked me why I was studying English.\n4. She asked me how many brothers I had.\n5. My mum asked me when I would come back." },
        ),
        task(
          "check-1",
          "Исправь ошибки в специальных вопросах",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. She asked me where did I live.\n2. He asked what was I doing.\n3. They asked when did I arrive.\n4. I asked her how old is she.",
          { answer: "1. She asked me where I lived.\n2. He asked what I was doing.\n3. They asked when I had arrived.\n4. I asked her how old she was." },
        ),
        task(
          "speak-1",
          "Передай вопросы учителя",
          "speak",
          "~2 мин",
          "Прочитай вопросы «учителя» и передай их вслух в косвенной речи: What did you do at the weekend? Where are you from? How long have you been studying English? What are you going to do after school?",
          { audio: ["The teacher asked us what we had done at the weekend.", "She asked us where we were from.", "She asked how long we had been studying English.", "She asked what we were going to do after school."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-05",
      title: "Просьбы и приказы",
      summary: "Учимся передавать просьбы и приказы с помощью ask / tell + somebody + (not) to do something.",
      blocks: [
        p(
          "Просьбы и приказы в косвенной речи строятся по схеме ask / tell + somebody + to do something. Отрицание — not to do something. 'Please close the window.' → He asked me to close the window. 'Open your books.' → The teacher told us to open our books. 'Don't be late!' → She told us not to be late. Ask чаще передаёт вежливую просьбу, tell — приказ или указание.",
        ),
        table(
          ["Прямая речь", "Косвенная речь"],
          [
            { cells: ["'Please close the window.'", "He asked me to close the window."], audio: ["Please close the window.", "He asked me to close the window."] },
            { cells: ["'Open your books.'", "The teacher told us to open our books."], audio: ["The teacher told us to open our books."] },
            { cells: ["'Don't be late!'", "She told us not to be late."], audio: ["She told us not to be late."] },
            { cells: ["'Please help me.'", "He asked me to help him."], audio: ["He asked me to help him."] },
            { cells: ["'Don't touch that button!'", "He told me not to touch that button."], audio: ["He told me not to touch that button."] },
            { cells: ["'Can you wait a moment?'", "She asked me to wait a moment."], audio: ["She asked me to wait a moment."] },
            { cells: ["'Don't forget your keys.'", "He told me not to forget my keys."], audio: ["He told me not to forget my keys."] },
            { cells: ["'Please don't tell anyone.'", "She asked me not to tell anyone."], audio: ["She asked me not to tell anyone."] },
          ],
        ),
        note(
          "Три важных момента: 1) после to глагол стоит в начальной форме: He told me to wait (не to waiting, не to waited); 2) отрицание — not to, а не don't to: She told us not to be late; 3) местоимения меняются по смыслу: help me → help him. Другие глаголы с той же схемой: advise, remind, warn, encourage, persuade + somebody + to do something.",
        ),
        list([
          "The doctor advised me to drink more water.",
          "My mum reminded me to buy some bread.",
          "The policeman warned us not to park here.",
          "My friend encouraged me to try the competition.",
          "She persuaded her brother to help with the cooking.",
        ]),
        quiz(
          [
            q("'Please close the door.' → He asked me ___ the door.", ["to close", "close", "closing", "closed"], 0, "ask + somebody + to do: He asked me to close the door."),
            q("'Don't be late!' → She told us ___ be late.", ["to not", "not to", "don't", "no to"], 1, "Отрицание в просьбе и приказе — not to: She told us not to be late."),
            q("'Open your books, children.' → The teacher told the children ___.", ["open their books", "to open their books", "to open your books", "not to open their books"], 1, "tell + somebody + to do; your меняется на their: to open their books."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Передай просьбы и приказы",
          "write",
          "~3 мин",
          "Перепиши в косвенной речи:\n1. 'Please open the window.' — He asked me…\n2. 'Don't talk during the lesson!' — The teacher told us…\n3. 'Please help me with my homework.' — My sister asked me…\n4. 'Don't forget to call your grandmother.' — My mum reminded me…\n5. 'Wait for me here.' — He told me…",
          { answer: "1. He asked me to open the window.\n2. The teacher told us not to talk during the lesson.\n3. My sister asked me to help her with her homework.\n4. My mum reminded me to call my grandmother.\n5. He told me to wait for him there." },
        ),
        task(
          "check-1",
          "Исправь ошибки в просьбах",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. He asked me close the door.\n2. She told us to not be late.\n3. The teacher told me to waiting after the lesson.\n4. My friend asked me don't tell anyone.",
          { answer: "1. He asked me to close the door.\n2. She told us not to be late.\n3. The teacher told me to wait after the lesson.\n4. My friend asked me not to tell anyone." },
        ),
        task(
          "speak-1",
          "Что говорили родители?",
          "speak",
          "~2 мин",
          "Вспомни 4 просьбы или приказа, которые ты часто слышишь от родителей или учителей, и передай их в косвенной речи: My mum often tells me to clean my room. She told me not to stay up late.",
          { audio: ["My mum often tells me to clean my room.", "She told me not to stay up late.", "My dad asked me to help him in the garden.", "The teacher told us not to use our phones in class."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-06",
      title: "Местоимения, время и слова-указатели",
      summary: "Учимся менять в косвенной речи местоимения, указатели времени и места: now → then, today → that day, here → there.",
      blocks: [
        p(
          "В косвенной речи меняются не только времена, но и местоимения, а также слова, которые указывают на место и время. Местоимения подстраиваются под смысл: I → he / she, you → me / us, my → his / her. Указатели времени и места сдвигаются: now → then, today → that day, yesterday → the day before, tomorrow → the next day, here → there, this → that, last week → the week before, next week → the following week.",
        ),
        table(
          ["В прямой речи", "В косвенной речи", "Пример"],
          [
            { cells: ["now", "then", "He said that he was busy then."], audio: ["now", "then"] },
            { cells: ["today", "that day", "She said that she was tired that day."], audio: ["today", "that day"] },
            { cells: ["yesterday", "the day before", "He said that he had seen her the day before."], audio: ["yesterday", "the day before"] },
            { cells: ["tomorrow", "the next day / the following day", "She said that she would call me the next day."], audio: ["tomorrow", "the next day"] },
            { cells: ["last night / last week", "the night before / the week before", "He said that he had finished it the week before."], audio: ["last week", "the week before"] },
            { cells: ["ago", "before", "She said that she had met him two years before."], audio: ["ago", "before"] },
            { cells: ["here", "there", "He said that he lived there."], audio: ["here", "there"] },
            { cells: ["this / these", "that / those", "She said that she liked that dress."], audio: ["this", "that"] },
          ],
        ),
        note(
          "Главный пример: 'I'll call you tomorrow,' he said. → He said he would call me the next day. Здесь меняются сразу три вещи: I → he, will → would, tomorrow → the next day. Ещё пример: 'I saw her yesterday,' Tom said. → Tom said that he had seen her the day before. Местоимения меняем по смыслу: 'I am talking to you,' she said to me. → She said that she was talking to me.",
        ),
        list([
          "'I live here.' → She said that she lived there.",
          "'I bought this book yesterday.' → He said that he had bought that book the day before.",
          "'We will come tomorrow.' → They said that they would come the next day.",
          "'I met him two years ago.' → She said that she had met him two years before.",
          "'I am busy today.' → He said that he was busy that day.",
        ]),
        quiz(
          [
            q("'I'll call you tomorrow,' he said. → He said he would call me ___.", ["tomorrow", "the next day", "that day", "the day before"], 1, "Tomorrow → the next day (the following day)."),
            q("'I saw her yesterday,' Tom said. → Tom said that he had seen her ___.", ["yesterday", "the day before", "the next day", "then"], 1, "Yesterday → the day before."),
            q("'I live here,' she said. → She said that she lived ___.", ["here", "there", "this", "then"], 1, "Here → there."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перепиши со сдвигом указателей",
          "write",
          "~4 мин",
          "Перепиши в косвенной речи, меняя местоимения и указатели:\n1. 'I will call you tomorrow,' she said to me.\n2. 'I saw him yesterday,' Tom said.\n3. 'I live here,' my friend said.\n4. 'We are going to the cinema today,' they said.\n5. 'I finished the project last week,' he said.",
          { answer: "1. She told me that she would call me the next day.\n2. Tom said that he had seen him the day before.\n3. My friend said that he lived there.\n4. They said that they were going to the cinema that day.\n5. He said that he had finished the project the week before." },
        ),
        task(
          "check-1",
          "Найди ошибки в указателях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. He said that he would come tomorrow.\n2. She said that she had seen him yesterday.\n3. They said that they lived here.\n4. I said that I was busy today.",
          { answer: "1. He said that he would come the next day.\n2. She said that she had seen him the day before.\n3. They said that they lived there.\n4. I said that I was busy that day." },
        ),
        task(
          "speak-1",
          "Сдвинь указатели",
          "speak",
          "~2 мин",
          "Прочитай предложения и передай их вслух в косвенной речи, обращая внимание на слова tomorrow, yesterday, here, now: 'I am busy now.' 'I will help you tomorrow.' 'I saw her here yesterday.'",
          { audio: ["He said that he was busy then.", "She said that she would help me the next day.", "He said that he had seen her there the day before."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-07",
      title: "Передаю чужие слова в разговоре",
      summary: "Учимся пересказывать чужие слова в беседе, используя разные глаголы: said, told, added, mentioned, promised, suggested.",
      blocks: [
        p(
          "В разговоре о недавних событиях мы часто пересказываем чужие слова: Ann said she had seen that film. She told me she would go to the cinema with us. Глагол that в разговорной речи обычно опускают, а вместо однообразного said используем другие глаголы: added (добавил), mentioned (упомянул), explained (объяснил), promised (пообещал), suggested (предложил).",
        ),
        table(
          ["Глагол", "Конструкция", "Пример"],
          [
            { cells: ["said (that)", "+ предложение", "Tom said he was tired."], audio: ["Tom said he was tired."] },
            { cells: ["told somebody (that)", "+ предложение", "Tom told me he was tired."], audio: ["Tom told me he was tired."] },
            { cells: ["added (that)", "+ предложение", "She added that she loved her job."], audio: ["She added that she loved her job."] },
            { cells: ["mentioned (that)", "+ предложение", "He mentioned that he had met her before."], audio: ["He mentioned that he had met her before."] },
            { cells: ["promised (that) / promised to do", "+ предложение / инфинитив", "He promised that he would help me. / He promised to help me."], audio: ["He promised to help me."] },
            { cells: ["suggested doing / suggested that", "+ V-ing / + предложение", "She suggested going to the cinema."], audio: ["She suggested going to the cinema."] },
            { cells: ["explained (that)", "+ предложение", "He explained that he had missed the bus."], audio: ["He explained that he had missed the bus."] },
          ],
        ),
        note(
          "После said / told / added / explained время сдвигается, как обычно. Глагол promise используется и с that, и с инфинитивом: He promised to call me. Suggest — с V-ing или that + предложение: She suggested watching a film. (не She suggested to watch ✗). Ошибки: He said me that… ✗ → He told me that… ✓; He explained me… ✗ → He explained to me… ✓.",
        ),
        list([
          "Ann: 'I have seen this film.' → Ann said she had seen that film.",
          "Tom: 'I will come with you.' → Tom told me he would come with us.",
          "Kate: 'I can't stay.' → Kate said she couldn't stay.",
          "Ben: 'I missed the bus.' → Ben explained that he had missed the bus.",
          "Nick: 'Let's watch a film.' → Nick suggested watching a film.",
        ]),
        quiz(
          [
            q("Ann: 'I have seen this film.' → Ann said she ___ that film.", ["has seen", "had seen", "saw", "would see"], 1, "Present Perfect → Past Perfect: had seen."),
            q("Tom: 'I will come with you.' → Tom told me he ___ with us.", ["will come", "would come", "came", "had come"], 1, "will → would: he would come."),
            q("'I missed the bus,' he explained. Выбери правильную косвенную речь.", ["He explained that he had missed the bus.", "He explained me that he had missed the bus.", "He explained that he has missed the bus.", "He explained that did he miss the bus."], 0, "Past Simple → Past Perfect; explain не требует адресата: He explained that he had missed the bus."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перескажи реплики",
          "write",
          "~3 мин",
          "Передай реплики в косвенной речи, используя глаголы в скобках:\n1. 'I have lost my phone.' (Tom / say)\n2. 'I will help your brother.' (Anna / tell me)\n3. 'I missed the bus.' (he / explain)\n4. 'Let's order a pizza.' (she / suggest)\n5. 'I will never be late again.' (he / promise)",
          { answer: "1. Tom said that he had lost his phone.\n2. Anna told me that she would help my brother.\n3. He explained that he had missed the bus.\n4. She suggested ordering a pizza.\n5. He promised that he would never be late again. / He promised never to be late again." },
        ),
        task(
          "check-1",
          "Исправь глаголы в пересказе",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. She said me that she had seen the film.\n2. He explained me that he was late.\n3. She suggested to go to the cinema.\n4. He promised that he will help me.",
          { answer: "1. She told me that she had seen the film. (или She said to me that she had seen the film.)\n2. He explained to me that he was late. (или He explained that he was late.)\n3. She suggested going to the cinema.\n4. He promised that he would help me." },
        ),
        task(
          "speak-1",
          "Перескажи разговор",
          "speak",
          "~2 мин",
          "Вспомни короткий разговор с другом и перескажи его вслух в 4–5 предложениях. Используй сказал, добавил, объяснил, предложил: My friend told me that he had bought a new bike. He added that it was very fast.",
          { audio: ["My friend told me that he had bought a new bike.", "He added that it was very fast.", "He suggested going to the park together.", "He explained that he couldn't come on Sunday."] },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-08",
      title: "Пересказываю разговор с другом",
      summary: "Учимся связно пересказывать разговор с другом в 5–6 предложениях, используя разные конструкции косвенной речи.",
      blocks: [
        p(
          "Пересказ разговора — это связный текст, где ты передаёшь слова собеседника. Сначала назови, с кем и когда говорил, потом передай 2–3 реплики друга: сначала утверждение (said / told me that), потом вопрос (asked if / asked where), потом просьбу (told me to / asked me to). В конце можно добавить свою реакцию или слова.",
        ),
        list(
          [
            "1) Yesterday I talked to my friend Dan.",
            "2) He told me that he had passed his driving test.",
            "3) He said that he was very happy and wanted to celebrate.",
            "4) He asked me if I wanted to go to a café with him.",
            "5) He also reminded me to bring my camera.",
            "6) I said that I would love to, and he promised to call me at six.",
          ],
          true,
        ),
        table(
          ["Тип реплики", "Конструкция", "Пример"],
          [
            { cells: ["Утверждение", "said / told me + that…", "He told me that he had passed his driving test."], audio: ["He told me that he had passed his driving test."] },
            { cells: ["Общий вопрос", "asked (me) if / whether…", "He asked me if I wanted to go to a café."], audio: ["He asked me if I wanted to go to a café."] },
            { cells: ["Специальный вопрос", "asked + слово + подлежащее + глагол", "He asked where we could meet."], audio: ["He asked where we could meet."] },
            { cells: ["Просьба", "asked me to do / reminded me to do", "He reminded me to bring my camera."], audio: ["He reminded me to bring my camera."] },
            { cells: ["Приказ", "told me (not) to do", "He told me not to be late."], audio: ["He told me not to be late."] },
            { cells: ["Свои слова", "I said that… / I told him that…", "I said that I would love to."], audio: ["I said that I would love to."] },
          ],
        ),
        note(
          "Частые ошибки: He said me that he passed… ✗ → He told me that he had passed… ✓; He asked me if did I like… ✗ → He asked me if I liked… ✓; He asked me to not be late ✗ → He asked me not to be late ✓. Не забывай менять местоимения: 'Can you help me?' → He asked me if I could help him.",
        ),
        quiz(
          [
            q("My friend told me that he ___ his driving test.", ["has passed", "had passed", "passes", "will pass"], 1, "Told me + Past Perfect: he had passed his driving test."),
            q("He asked me if I ___ to go to a café with him.", ["want", "wanted", "was want", "do want"], 1, "Общий вопрос в косвенной речи: if I wanted (Present Simple → Past Simple)."),
            q("Какое предложение правильно передаёт просьбу друга 'Don't forget your camera'?", ["He reminded me to bring my camera.", "He told me don't forget my camera.", "He asked me not bring my camera.", "He said me to bring my camera."], 0, "remind somebody to do something — напомнить кому-либо сделать что-либо."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Перескажи разговор с другом",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений о разговоре с другом или родственником. Передай утверждение, общий вопрос, специальный вопрос или просьбу. Используй said, told me, asked if, asked where, reminded me to.",
          { answer: "Образец: Yesterday I talked to my friend Dan. He told me that he had passed his driving test. He said that he was very happy and wanted to celebrate. He asked me if I wanted to go to a café with him. He also asked where we could meet and reminded me to bring my camera. I said that I would love to, and he promised to call me at six." },
        ),
        task(
          "speak-1",
          "Расскажи разговор по памяти",
          "speak",
          "~3 мин",
          "Расскажи свой текст вслух, не подглядывая. Постарайся использовать разные глаголы: told, said, added, asked, reminded, promised.",
          { audio: ["He told me that he had passed his driving test.", "He asked me if I wanted to go to a café with him.", "He reminded me to bring my camera.", "He promised to call me at six."] },
        ),
        task(
          "check-1",
          "Исправь пересказ",
          "check",
          "~3 мин",
          "В пересказе есть ошибки. Исправь их:\n1. She said me that she had bought a new dress.\n2. She asked me if did I like it.\n3. She told me to don't forget the party.\n4. She asked where we could met.",
          { answer: "1. She told me that she had bought a new dress.\n2. She asked me if I liked it.\n3. She told me not to forget the party.\n4. She asked where we could meet." },
        ),
      ],
    },
    {
      itemId: "b1b-reported-speech-09",
      title: "Пишу краткий пересказ интервью",
      summary: "Собираем всё вместе: пишем краткий пересказ интервью из 5–6 предложений, используя глаголы said, added, explained, mentioned, admitted.",
      blocks: [
        p(
          "Краткий пересказ интервью — это 5–6 предложений о том, что рассказал человек (актёр, спортсмен, музыкант). Сначала назови, с кем было интервью, потом передай главные мысли в косвенной речи. Используй разные глаголы: said, told, added, explained, mentioned, admitted, denied, announced.",
        ),
        list(
          [
            "1) Last week a magazine published an interview with the actor Tom Hill.",
            "2) He said that he had started acting at school.",
            "3) He added that he loved his job because every day was different.",
            "4) He explained that his new film had been shot in Italy.",
            "5) He mentioned that he was learning to play the guitar.",
            "6) He admitted that he was afraid of flying, but he also announced that he would visit four countries next year.",
          ],
          true,
        ),
        table(
          ["Глагол", "Значение", "Пример"],
          [
            { cells: ["said (that)", "сказал", "He said that he was tired."], audio: ["He said that he was tired."] },
            { cells: ["told + somebody (that)", "сказал кому-либо", "He told the reporter that he was tired."], audio: ["He told the reporter that he was tired."] },
            { cells: ["added (that)", "добавил", "He added that he loved his job."], audio: ["He added that he loved his job."] },
            { cells: ["explained (that)", "объяснил", "He explained that the film had been shot in Italy."], audio: ["He explained that the film had been shot in Italy."] },
            { cells: ["mentioned (that)", "упомянул", "He mentioned that he was learning the guitar."], audio: ["He mentioned that he was learning the guitar."] },
            { cells: ["admitted (that)", "признал", "He admitted that he was afraid of flying."], audio: ["He admitted that he was afraid of flying."] },
            { cells: ["denied (that)", "отрицал", "He denied that he had refused the role."], audio: ["He denied that he had refused the role."] },
            { cells: ["announced (that)", "объявил", "He announced that he would visit four countries."], audio: ["He announced that he would visit four countries."] },
          ],
        ),
        note(
          "Образец пересказа: Last week a magazine published an interview with the actor Tom Hill. He said that he had started acting at school. He added that he loved his job and explained that his new film had been shot in Italy. He also mentioned that he was learning to play the guitar. He admitted that he was afraid of flying, but he announced that he would visit four countries next year. Ошибки: he said that he has started ✗ → he said that he had started ✓.",
        ),
        quiz(
          [
            q("The actor said that he ___ acting at school.", ["started", "had started", "has started", "starts"], 1, "Past Simple → Past Perfect в косвенной речи: had started."),
            q("He added that he ___ his job.", ["loves", "loved", "has loved", "would loved"], 1, "Present Simple → Past Simple: loved."),
            q("Какое предложение правильно передаёт слова актёра 'I have never worked in the theatre'?", ["He said that he had never worked in the theatre.", "He said that he has never worked in the theatre.", "He told that he never worked in the theatre.", "He said me that he never worked in the theatre."], 0, "Present Perfect → Past Perfect, said без адресата: He said that he had never worked in the theatre."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши пересказ интервью",
          "write",
          "~6 мин",
          "Напиши краткий пересказ интервью с известным человеком (5–6 предложений). Используй не менее четырёх разных глаголов: said, added, explained, mentioned, admitted, announced.",
          { answer: "Образец: Last month a magazine published an interview with the singer Anna Moon. She said that she had started singing at the age of six. She added that her new album was about her family. She explained that she had recorded it in London. She mentioned that she was planning a big concert in summer. She admitted that she was sometimes nervous before shows, but she announced that she would never stop singing." },
        ),
        task(
          "speak-1",
          "Расскажи об интервью",
          "speak",
          "~2 мин",
          "Перескажи свой текст вслух как новость для одноклассников. Начни: Last month a magazine published an interview with… и используй косвенную речь.",
          { audio: ["Last month a magazine published an interview with the singer Anna Moon.", "She said that she had started singing at the age of six.", "She mentioned that she was planning a big concert in summer.", "She announced that she would never stop singing."] },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи интервью по памяти. Через 3 дня прочитай свой текст, подчеркни все глаголы косвенной речи и добавь ещё два предложения с новыми глаголами (denied, reminded).",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
