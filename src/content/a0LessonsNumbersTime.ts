// Урок уровня A0 к теме «Числа, время и календарь» (slug: "numbers-time", 9 разделов по пунктам чек-листа).

import type { A0Lesson } from "./a0Lessons";

export const NUMBERS_TIME_LESSON: A0Lesson = {
  slug: "numbers-time",
  title: "Урок: числа, время и календарь",
  subtitle:
    "Полный курс по теме «Числа, время и календарь»: числа от 0 до 20, десятки до 100, составные числа и их понимание на слух, возраст, номера телефонов по цифрам, дни недели, времена года и части суток, время «ровно столько-то часов» и слова today, tomorrow, yesterday. Таблицы с транскрипцией и озвучкой, интерактивные мини-тесты, упражнения с ответами и план повторения.",
  sections: [
    // ============================================================
    {
      itemId: "numbers-time-01",
      title: "Числа от 0 до 20",
      summary:
        "Zero, one, two… twenty: таблица всех чисел 0–20 с транскрипцией и заметками, произношение «коварных» (three, five, eight, twelve, thirteen, fifteen, eighteen, twenty) и счёт вслух.",
      blocks: [
        {
          type: "paragraph",
          text: "Числа нужны каждый день: назвать возраст, номер телефона, время, этаж или цену. Начнём с чисел от 0 до 20. Их нужно не только узнавать на слух, но и уверенно писать словами — без ошибок вроде «threeteen» или «fiveteen».",
        },
        {
          type: "table",
          headers: ["Число", "Слово", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["0", "zero", "/ˈzɪərəʊ/", "в номерах телефонов часто читают oh /əʊ/"], audio: ["zero"] },
            { cells: ["1", "one", "/wʌn/", "буква o читается как /ʌ/"], audio: ["one"] },
            { cells: ["2", "two", "/tuː/", "w немая; долгий /uː/"], audio: ["two"] },
            { cells: ["3", "three", "/θriː/", "th — язык между зубами"], audio: ["three"] },
            { cells: ["4", "four", "/fɔː/", "долгий /ɔː/"], audio: ["four"] },
            { cells: ["5", "five", "/faɪv/", "v в конце не оглушается"], audio: ["five"] },
            { cells: ["6", "six", "/sɪks/", "на конце /ks/"], audio: ["six"] },
            { cells: ["7", "seven", "/ˈsevn/", "ударение на первый слог"], audio: ["seven"] },
            { cells: ["8", "eight", "/eɪt/", "gh не читается"], audio: ["eight"] },
            { cells: ["9", "nine", "/naɪn/", "дифтонг /aɪ/"], audio: ["nine"] },
            { cells: ["10", "ten", "/ten/", "короткое /e/"], audio: ["ten"] },
            { cells: ["11", "eleven", "/ɪˈlevn/", "ударение на второй слог"], audio: ["eleven"] },
            { cells: ["12", "twelve", "/twelv/", "v в конце, ударение на первый слог"], audio: ["twelve"] },
            { cells: ["13", "thirteen", "/ˌθɜːˈtiːn/", "-teen, th глухой, ударение на конце"], audio: ["thirteen"] },
            { cells: ["14", "fourteen", "/ˌfɔːˈtiːn/", "ударение на -teen"], audio: ["fourteen"] },
            { cells: ["15", "fifteen", "/ˌfɪfˈtiːn/", "не «fiveteen»"], audio: ["fifteen"] },
            { cells: ["16", "sixteen", "/ˌsɪksˈtiːn/", "ударение на -teen"], audio: ["sixteen"] },
            { cells: ["17", "seventeen", "/ˌsevnˈtiːn/", "ударение на -teen"], audio: ["seventeen"] },
            { cells: ["18", "eighteen", "/ˌeɪˈtiːn/", "одна t: eigh-teen"], audio: ["eighteen"] },
            { cells: ["19", "nineteen", "/ˌnaɪnˈtiːn/", "ударение на -teen"], audio: ["nineteen"] },
            { cells: ["20", "twenty", "/ˈtwenti/", "ударение на первый слог"], audio: ["twenty"] },
          ],
        },
        {
          type: "note",
          text: "Главное правило для 13–19: все эти числа оканчиваются на -teen /tiːn/, и ударение падает на последний слог: thirteen /ˌθɜːˈtiːn/, fifteen /ˌfɪfˈtiːn/, eighteen /ˌeɪˈtiːn/. В беглой речи -teen звучит чётко и долго — именно по ударению мы отличаем 13 от 30, 15 от 50 (подробно — в разделе 2).",
        },
        {
          type: "note",
          text: "Что запомнить по написанию: 2 — two (немая w); 3 — three (th); 4 — four (не «for»); 5 — five (v на конце); 8 — eight (gh не читается); 9 — nine (с e на конце); 11 — eleven и 12 — twelve (не «oneteen/twoteen»); 13 — thirteen (thirteen, не «threeteen»); 15 — fifteen (не «fiveteen»); 18 — eighteen (одна t); 20 — twenty (tw-, а не «twelve-ty»).",
        },
        {
          type: "note",
          text: "Ноль — zero. В номерах телефонов вместо zero часто говорят oh /əʊ/: 007 — oh-oh-seven. В спорте счёт «2:0» читают two nil (BrE) или two zero (AmE) — это можно просто знать, а для счёта и возраста используется zero.",
        },
        {
          type: "note",
          text: "Произношение: three /θriː/ — кончик языка между зубами, без голоса (не «сри» и не «три»); five /faɪv/ — в конце звонкий /v/ (не «файф»); twelve /twelv/ — тоже /v/ на конце; eight /eɪt/ — как «эйт», буквы gh не произносятся; twenty /ˈtwenti/ — первый слог громче.",
        },
        {
          type: "quiz",
          title: "Проверь себя: числа 0–20",
          questions: [
            {
              prompt: "Какое слово означает число 12?",
              options: ["twenty", "twelve", "two", "eleven"],
              correct: 1,
            },
            {
              prompt: "Какое число соответствует слову eight?",
              options: ["6", "7", "8", "9"],
              correct: 2,
            },
            {
              prompt: "Как правильно пишется 15?",
              options: ["fiveteen", "fifty", "fifteen", "fiften"],
              correct: 2,
            },
            {
              prompt: "В каком слове ударение падает на последний слог?",
              options: ["seven", "twenty", "thirteen", "zero"],
              correct: 2,
              explain: "Числа 13–19 оканчиваются на -teen с ударением на последний слог: thirteen /ˌθɜːˈtiːn/.",
            },
            {
              prompt: "Что такое 11?",
              options: ["eleven", "twelve", "seven", "ten"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори числа 0–20",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй числа по порядку: zero, one, two … twenty. Затем пройди список ещё раз, но уже без подсказки — называй число после каждого звука. Особое внимание: three, five, eight, twelve, thirteen, fifteen, eighteen, twenty.",
          audio: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"],
          repeat: "Повтори каждое число 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши числа словами",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши числа словами по-английски: 0, 3, 5, 8, 11, 12, 13, 15, 18, 20.",
          answer: "0 — zero\n3 — three\n5 — five\n8 — eight\n11 — eleven\n12 — twelve\n13 — thirteen\n15 — fifteen\n18 — eighteen\n20 — twenty",
        },
        {
          id: "check-1",
          title: "Реши примеры и напиши ответ словами",
          kind: "check",
          duration: "~3 мин",
          body: "Посчитай и запиши ответ словами по-английски:\n1. two + two = ___\n2. three + four = ___\n3. five + six = ___\n4. eight + four = ___\n5. seven + eight = ___\n6. ten + nine = ___\n7. nine + eleven = ___",
          answer: "1. four\n2. seven\n3. eleven\n4. twelve\n5. fifteen\n6. nineteen\n7. twenty",
        },
        {
          id: "speak-1",
          title: "Посчитай вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Посчитай вслух от 0 до 20, затем обратно от 20 до 0. Потом посчитай только чётные числа (two, four, six … twenty) и только нечётные (one, three, five … nineteen). Повтори счёт 2–3 раза, пока не получится без запинки.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день посчитай вслух от 0 до 20 и обратно, затем напиши по памяти словами числа 8, 12, 13, 15, 18, 20 и проверь себя. Через 3 дня назови числа 11–20 вразброс (преподаватель или друг называет цифру — ты слово). Через 7 дней повтори «коварные» слова: three, five, eight, twelve, thirteen, fifteen, eighteen, twenty.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-02",
      title: "Десятки до 100",
      summary:
        "Twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred: таблица с транскрипцией, правило forty/eighty/ninety и главное различие -teen (13–19) и -ty (30–90).",
      blocks: [
        {
          type: "paragraph",
          text: "Круглые десятки от 20 до 90 образуются от единиц с помощью суффикса -ty, но написание и произношение у многих меняются. Запомни их как отдельные слова — особенно forty, fifty, eighty и ninety.",
        },
        {
          type: "table",
          headers: ["Число", "Слово", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["20", "twenty", "/ˈtwenti/", "ударение на первый слог"], audio: ["twenty"] },
            { cells: ["30", "thirty", "/ˈθɜːti/", "th глухой; не «сёрти»"], audio: ["thirty"] },
            { cells: ["40", "forty", "/ˈfɔːti/", "без буквы u (не «fourty»)"], audio: ["forty"] },
            { cells: ["50", "fifty", "/ˈfɪfti/", "не «fivety»"], audio: ["fifty"] },
            { cells: ["60", "sixty", "/ˈsɪksti/", "как six + ty"], audio: ["sixty"] },
            { cells: ["70", "seventy", "/ˈsevnti/", "seven + ty: seventy"], audio: ["seventy"] },
            { cells: ["80", "eighty", "/ˈeɪti/", "буква t исчезает"], audio: ["eighty"] },
            { cells: ["90", "ninety", "/ˈnaɪnti/", "буква e остаётся (nine + ty)"], audio: ["ninety"] },
            { cells: ["100", "one hundred / a hundred", "/ˌwʌn ˈhʌndrəd/", "без -s: one hundred"], audio: ["one hundred"] },
          ],
        },
        {
          type: "paragraph",
          text: "Самая важная таблица раздела — пары «13–19» и «30–90». Они похожи по написанию, но различаются ударением и звуком на конце:",
        },
        {
          type: "table",
          headers: ["13–19 (-teen): ударение в конце", "30–90 (-ty): ударение в начале", "Перевод"],
          rows: [
            { cells: ["thirteen /ˌθɜːˈtiːn/", "thirty /ˈθɜːti/", "13 — 30"], audio: ["thirteen", "thirty"] },
            { cells: ["fourteen /ˌfɔːˈtiːn/", "forty /ˈfɔːti/", "14 — 40"], audio: ["fourteen", "forty"] },
            { cells: ["fifteen /ˌfɪfˈtiːn/", "fifty /ˈfɪfti/", "15 — 50"], audio: ["fifteen", "fifty"] },
            { cells: ["sixteen /ˌsɪksˈtiːn/", "sixty /ˈsɪksti/", "16 — 60"], audio: ["sixteen", "sixty"] },
            { cells: ["seventeen /ˌsevnˈtiːn/", "seventy /ˈsevnti/", "17 — 70"], audio: ["seventeen", "seventy"] },
            { cells: ["eighteen /ˌeɪˈtiːn/", "eighty /ˈeɪti/", "18 — 80"], audio: ["eighteen", "eighty"] },
            { cells: ["nineteen /ˌnaɪnˈtiːn/", "ninety /ˈnaɪnti/", "19 — 90"], audio: ["nineteen", "ninety"] },
          ],
        },
        {
          type: "note",
          text: "Как различать на слух: в числах 13–19 ударение падает на последний слог с долгим /iː/ — thirTEEN, fourTEEN, fifTEEN. В десятках 30–90 ударение на первом слоге, а на конце короткое /i/ — THIRty, FORty, FIFty. Если слышишь громкое «-тин» в конце — это 13–19; если громкое начало — это десяток.",
        },
        {
          type: "note",
          text: "One hundred или a hundred — оба варианта правильные: 100 = one hundred / a hundred. Не говори «one hundreds» или «hundreds one». В числах больше ста hundred не получает -s: two hundred (200), three hundred (300).",
        },
        {
          type: "quiz",
          title: "Проверь себя: десятки до 100",
          questions: [
            {
              prompt: "Как правильно пишется 40?",
              options: ["fourty", "forty", "foorty", "forti"],
              correct: 1,
              explain: "40 — forty, без буквы u.",
            },
            {
              prompt: "Какое число означает thirty?",
              options: ["13", "30", "33", "40"],
              correct: 1,
            },
            {
              prompt: "Где ударение в слове fifteen?",
              options: ["На первом слоге", "На втором слоге", "Ударения нет", "На обоих слогах"],
              correct: 1,
              explain: "fifteen /ˌfɪfˈtiːn/ — ударение на -teen; в fifty /ˈfɪfti/ — на первый слог.",
            },
            {
              prompt: "Как сказать 100?",
              options: ["one hundred", "one hundreds", "a hundreds", "hundred one"],
              correct: 0,
            },
            {
              prompt: "Как правильно пишется 80?",
              options: ["eigthy", "eighty", "eightty", "eaghty"],
              correct: 1,
              explain: "80 — eighty /ˈeɪti/: буква t исчезает.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Слушай пары 13–19 и 30–90",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй пары: thirteen — thirty, fourteen — forty, fifteen — fifty, sixteen — sixty, seventeen — seventy, eighteen — eighty, nineteen — ninety, one hundred. Слушай ударение: в первом слове пары оно в конце, во втором — в начале.",
          audio: ["thirteen", "thirty", "fourteen", "forty", "fifteen", "fifty", "sixteen", "sixty", "seventeen", "seventy", "eighteen", "eighty", "nineteen", "ninety", "one hundred"],
          repeat: "Повтори каждую пару 2 раза.",
        },
        {
          id: "write-1",
          title: "Допиши десятки",
          kind: "write",
          duration: "~3 мин",
          body: "Запиши десятки словами: 20 twenty, 30 ___, 40 ___, 50 ___, 60 ___, 70 ___, 80 ___, 90 ___, 100 ___.",
          answer: "20 twenty\n30 thirty\n40 forty\n50 fifty\n60 sixty\n70 seventy\n80 eighty\n90 ninety\n100 one hundred / a hundred",
        },
        {
          id: "check-1",
          title: "Выбери число по слову",
          kind: "check",
          duration: "~3 мин",
          body: "Прочитай слово и выбери, какое это число (13–19 или десяток):\n1. thirty (13 / 30 / 33)\n2. forty (14 / 40 / 44)\n3. fifty (15 / 50 / 55)\n4. eighty (18 / 80 / 88)\n5. ninety (19 / 90 / 99)\n6. seventeen (7 / 17 / 70)",
          answer: "1. 30\n2. 40\n3. 50\n4. 80\n5. 90\n6. 17",
        },
        {
          id: "speak-1",
          title: "Посчитай десятками",
          kind: "speak",
          duration: "~2 мин",
          body: "Посчитай вслух десятками: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred. Затем обратно: one hundred … ten. Потом назови десятки вразброс: 30, 80, 50, 100, 40, 90, 20, 60, 70 — и проверь ударение (оно всегда на первом слоге).",
        },
        {
          id: "teacher-1",
          title: "Продиктуй преподавателю пары чисел",
          kind: "teacher",
          duration: "~3 мин",
          body: "Попроси преподавателя продиктовать в случайном порядке числа 13–19 и 30–90, а ты записывай цифры и проверяй себя по ударению. Потом поменяйтесь ролями: диктуй числа ты, а преподаватель пусть проверит твоё произношение thirteen/thirty, fifteen/fifty, eighteen/eighty.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день посчитай вслух десятками до 100 и обратно, затем напиши по памяти словами 30, 40, 50, 80, 90, 100 и проверь себя. Через 3 дня назови 5 пар «13–19 / 30–90» с правильным ударением (thirteen — thirty, fifteen — fifty, eighteen — eighty…).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-03",
      title: "Понимаю на слух и называю числа до 100",
      summary:
        "Как образуются числа 21–99 (thirty-seven, eighty-four), как их писать через дефис и как различать на слух 13 и 30, 15 и 50, 18 и 80 по ударению.",
      blocks: [
        {
          type: "paragraph",
          text: "Числа от 21 до 99 строятся просто: сначала десяток, потом единица. На письме между ними ставится дефис: 21 — twenty-one, 37 — thirty-seven, 84 — eighty-four, 99 — ninety-nine. Никакого «and» между десятком и единицей не нужно: thirty-seven, а не «thirty and seven».",
        },
        {
          type: "table",
          headers: ["Число", "Слово", "Транскрипция"],
          rows: [
            { cells: ["21", "twenty-one", "/ˌtwenti ˈwʌn/"], audio: ["twenty-one"] },
            { cells: ["32", "thirty-two", "/ˌθɜːti ˈtuː/"], audio: ["thirty-two"] },
            { cells: ["37", "thirty-seven", "/ˌθɜːti ˈsevn/"], audio: ["thirty-seven"] },
            { cells: ["48", "forty-eight", "/ˌfɔːti ˈeɪt/"], audio: ["forty-eight"] },
            { cells: ["54", "fifty-four", "/ˌfɪfti ˈfɔː/"], audio: ["fifty-four"] },
            { cells: ["65", "sixty-five", "/ˌsɪksti ˈfaɪv/"], audio: ["sixty-five"] },
            { cells: ["76", "seventy-six", "/ˌsevnti ˈsɪks/"], audio: ["seventy-six"] },
            { cells: ["84", "eighty-four", "/ˌeɪti ˈfɔː/"], audio: ["eighty-four"] },
            { cells: ["99", "ninety-nine", "/ˌnaɪnti ˈnaɪn/"], audio: ["ninety-nine"] },
          ],
        },
        {
          type: "note",
          text: "Дефис обязателен в числах 21–99: twenty-one, thirty-seven, eighty-four. Круглые десятки пишутся слитно и без дефиса: twenty, thirty, eighty. В устной речи первая часть (десяток) обычно звучит чётче и громче, а единица — чуть тише: THIRty-seven, EIGHty-four.",
        },
        {
          type: "note",
          text: "Как понимать числа на слух. Главная подсказка — ударение и долгота: 13–19 оканчиваются на громкое долгое «-teen» (thirTEEN, fifTEEN, eighTEEN), а 30–90 начинаются с громкого слога, а на конце короткое «-ty» (THIRty, FIFty, EIGHty). В составных числах (thirty-seven) громче всего звучит десяток, а единица — второй по громкости слог: THIRty-SEVEN.",
        },
        {
          type: "note",
          text: "Полезно знать: если человек не расслышал число, он может попросить уточнить: Sorry? / Can you repeat, please? Если сомневаешься в числе, переспроси: Did you say thirteen or thirty? — «Ты сказал 13 или 30?» (эта фраза пригодится, даже если пока ты её только узнаёшь).",
        },
        {
          type: "quiz",
          title: "Проверь себя: числа до 100",
          questions: [
            {
              prompt: "Как правильно написать 37?",
              options: ["thirty seven", "thirty-seven", "threety-seven", "thirty-seventh"],
              correct: 1,
              explain: "Числа 21–99 пишутся через дефис: thirty-seven.",
            },
            {
              prompt: "Что означает ninety-nine?",
              options: ["19", "90", "99", "100"],
              correct: 2,
            },
            {
              prompt: "Число fifty-two — это…",
              options: ["25", "52", "42", "50"],
              correct: 1,
            },
            {
              prompt: "На что указывает ударение в конце слова, например /ˌfɪfˈtiːn/?",
              options: ["На десяток (50)", "На число 13–19", "На 100", "На 0"],
              correct: 1,
              explain: "-teen (13–19) — ударение на конце, -ty (30–90) — на начале.",
            },
            {
              prompt: "Как сказать 84?",
              options: ["eighty-four", "eighty forty", "four-eighty", "eighty-fourth"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори числа до 100",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй числа: twenty-one, thirty-two, thirty-seven, forty-eight, fifty-four, sixty-five, seventy-six, eighty-four, ninety-nine, one hundred. Слушай, как звучит десяток и единица, и запоминай, что на письме они соединяются дефисом.",
          audio: ["twenty-one", "thirty-two", "thirty-seven", "forty-eight", "fifty-four", "sixty-five", "seventy-six", "eighty-four", "ninety-nine", "one hundred"],
          repeat: "Повтори каждое число 2 раза.",
        },
        {
          id: "write-1",
          title: "Напиши числа словами",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши числа словами по-английски: 21, 37, 45, 58, 63, 72, 84, 96, 99.",
          answer: "21 — twenty-one\n37 — thirty-seven\n45 — forty-five\n58 — fifty-eight\n63 — sixty-three\n72 — seventy-two\n84 — eighty-four\n96 — ninety-six\n99 — ninety-nine",
        },
        {
          id: "check-1",
          title: "Напиши числа цифрами",
          kind: "check",
          duration: "~3 мин",
          body: "Прочитай слова и запиши числа цифрами:\n1. thirty-seven\n2. fifty-two\n3. eighty-four\n4. sixty-six\n5. ninety-nine\n6. twenty-one\n7. forty-eight",
          answer: "1. 37\n2. 52\n3. 84\n4. 66\n5. 99\n6. 21\n7. 48",
        },
        {
          id: "check-2",
          title: "Определи число по ударению",
          kind: "check",
          duration: "~3 мин",
          body: "Представь, что ты слышишь слово. Определи, какое это число — 13–19 или 30–90:\n1. fifteen или fifty: ударение на последнем слоге, долгий /iː/ в конце.\n2. eighteen или eighty: ударение на первом слоге.\n3. nineteen или ninety: ударение на последнем слоге.\n4. seventeen или seventy: ударение на первом слоге.\n5. sixteen или sixty: ударение на последнем слоге.\n6. thirteen или thirty: ударение на первом слоге.",
          answer: "1. fifteen — 15\n2. eighty — 80\n3. nineteen — 19\n4. seventy — 70\n5. sixteen — 16\n6. thirty — 30",
        },
        {
          id: "speak-1",
          title: "Назови числа вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух числа: 26, 38, 41, 57, 69, 73, 85, 94, 100. Затем придумай 5 случайных чисел от 21 до 99 и произнеси их вслух, чётко выделяя десяток. Повтори список 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти словами 5 чисел: 27, 43, 58, 86, 95 — и проверь себя. Через 3 дня назови вслух 10 случайных чисел от 21 до 99 (можно брать номера домов, страниц, цен) и проверь, не путаешь ли ты 13 и 30, 15 и 50, 18 и 80.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-04",
      title: "Возраст: How old are you?",
      summary:
        "How old are you? — I'm twenty-one. / I'm twenty-one years old. Вопросы и ответы о возрасте (How old is he/she?), правило «без have», ошибки вроде «I'm twenty-one years» и слово teenager.",
      blocks: [
        {
          type: "paragraph",
          text: "How old are you? /ˌhaʊ ˈəʊld ə juː/ — «Сколько тебе/вам лет?». Ответ: I'm twenty-one. /aɪm ˌtwenti ˈwʌn/ — «Мне двадцать один (год).» Можно и полнее: I'm twenty-one years old. — «Мне двадцать один год». Для родителей, друзей и других людей: He's thirty. / She's eighteen. — «Ему тридцать. / Ей восемнадцать.»",
        },
        {
          type: "table",
          headers: ["Вопрос / ответ", "Перевод", "Заметка"],
          rows: [
            { cells: ["How old are you?", "Сколько тебе/вам лет?", "вопрос о тебе"], audio: ["How old are you?"] },
            { cells: ["I'm twenty-one.", "Мне двадцать один (год).", "обычный разговорный ответ"], audio: ["I'm twenty-one."] },
            { cells: ["I'm twenty-one years old.", "Мне двадцать один год.", "полная форма с years old"], audio: ["I'm twenty-one years old."] },
            { cells: ["How old is he?", "Сколько ему лет?", "о мужчине или мальчике"], audio: ["How old is he?"] },
            { cells: ["He's thirty.", "Ему тридцать (лет).", "ответ о мужчине"], audio: ["He's thirty."] },
            { cells: ["How old is she?", "Сколько ей лет?", "о женщине или девочке"], audio: ["How old is she?"] },
            { cells: ["She's eighteen.", "Ей восемнадцать (лет).", "ответ о женщине"], audio: ["She's eighteen."] },
            { cells: ["My sister is fifteen.", "Моей сестре пятнадцать.", "о сестре"], audio: ["My sister is fifteen."] },
            { cells: ["My friend is twelve.", "Моему другу двенадцать.", "о друге"], audio: ["My friend is twelve."] },
          ],
        },
        {
          type: "note",
          text: "Главное правило: «Мне 25 лет» = I'm twenty-five. или I'm twenty-five years old. Нельзя сказать «I have twenty-five years» (как по-русски «у меня есть 25 лет») и нельзя «I'm twenty-five years» без old. В разговоре обычно просто I'm twenty-five. А слово old в вопросе How old…? не значит «старый»: вопрос нейтральный.",
        },
        {
          type: "note",
          text: "He's / She's = He is / She is. «Ему 30» — He's thirty. (не «He thirty» и не «His thirty»). «Ей 18» — She's eighteen. «Моему другу 12» — My friend is twelve. «Моей маме 40» — My mum is forty. Не забудь is / am / are: I am, he is, she is, my friend is, my mum is.",
        },
        {
          type: "note",
          text: "Числа в возрасте: 21 — twenty-one, 32 — thirty-two, 45 — forty-five, 58 — fifty-eight, 60 — sixty, 70 — seventy. Подросток 13–19 лет — teenager /ˈtiːneɪdʒə/ (от thirteen… nineteen). Ребёнок — child /tʃaɪld/ (мн. children) — тоже исключение во множественном числе.",
        },
        {
          type: "note",
          text: "Вежливость. How old are you? — нормальный вопрос среди ровесников, в классе, в разговоре о себе. У незнакомого взрослого, особенно у женщины, возраст лучше не спрашивать. Не путай How old are you? («Сколько тебе лет?») с How are you? («Как дела?») и What's your name? («Как тебя зовут?»).",
        },
        {
          type: "quiz",
          title: "Проверь себя: возраст",
          questions: [
            {
              prompt: "Что означает How old are you?",
              options: ["Как тебя зовут?", "Сколько тебе лет?", "Как дела?", "Откуда ты?"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Мне двадцать один»?",
              options: ["I have twenty-one.", "I'm twenty-one.", "I'm twenty-one years.", "My age twenty-one."],
              correct: 1,
            },
            {
              prompt: "«Ей восемнадцать лет». Выбери правильный вариант.",
              options: ["She's eighteen (years old).", "She have eighteen years.", "Her is eighteen.", "She eighteen years."],
              correct: 0,
            },
            {
              prompt: "Что означает How old is he?",
              options: ["Как его зовут?", "Сколько ему лет?", "Где он?", "Как он?"],
              correct: 1,
            },
            {
              prompt: "Кто такой teenager?",
              options: ["Ребёнок до 5 лет", "Подросток 13–19 лет", "Взрослый старше 20 лет", "Ученик первого класса"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о возрасте",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Обрати внимание на числа: twenty-one, twenty-five, thirty, eighteen, fifteen, twelve.",
          audio: ["How old are you?", "I'm twenty-one.", "I'm twenty-five years old.", "How old is he?", "He's thirty.", "How old is she?", "She's eighteen.", "My sister is fifteen.", "My friend is twelve."],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Напиши о возрасте родных и друзей",
          kind: "write",
          duration: "~4 мин",
          body: "Закончи предложения по-английски (числа пиши словами):\n1. I'm ___ (твой возраст).\n2. My mum is ___.\n3. My dad is ___.\n4. My friend is ___.\n5. My sister / brother is ___ (если нет брата или сестры — напиши о друге или двоюродном брате/сестре).",
          answer: "Пример: I'm twenty-five. My mum is forty-eight. My dad is fifty. My friend is twenty-three. My sister is twelve.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильное предложение в каждом пункте и проверь себя по ответу.\n1. (a) I have twenty-one.  (b) I'm twenty-one.  (c) I'm twenty-one years.)\n2. (a) How are you?  (b) How old are you?  (c) How you old?)\n3. (a) She's fifteen.  (b) She have fifteen.  (c) Her is fifteen.)\n4. (a) He's thirty.  (b) He thirty.  (c) His is thirty.)\n5. (a) I'm eighteen years old.  (b) I'm eighteen years.  (c) I have eighteen years.)",
          answer: "1. b — I'm twenty-one.\n2. b — How old are you?\n3. a — She's fifteen.\n4. a — He's thirty.\n5. a — I'm eighteen years old.",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог о возрасте",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза, подставляя свои настоящие числа:\n— Hi! How old are you?\n— I'm twenty-five. And you?\n— I'm twenty-one. How old is your friend?\n— He's thirty. / She's eighteen.\nЗатем расскажи о своей семье: My mum is… My dad is… My sister/brother is…",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день расскажи вслух свой возраст и возраст трёх членов семьи или друзей (5 предложений), используя I'm…, He's…, She's…, My … is…. Через 3 дня повтори правило: «Мне 25 лет» — I'm twenty-five. / I'm twenty-five years old. (без have!) и ответь на вопросы How old are you? How old is your friend?",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-05",
      title: "Номера телефонов по цифрам",
      summary:
        "Как читать телефон по одной цифре: 8-916-123-45-67 → eight, nine, one, six…; 0 = oh или zero, double и triple для повторяющихся цифр, вопрос What's your phone number?",
      blocks: [
        {
          type: "paragraph",
          text: "Номер телефона по-английски читают не десятками и сотнями, а по одной цифре: 8-916-123-45-67 → eight, nine, one, six, one, two, three, four, five, six, seven. Между группами цифр делают маленькие паузы, чтобы собеседник успевал записывать.",
        },
        {
          type: "table",
          headers: ["Номер", "Как прочитать", "Заметка"],
          rows: [
            { cells: ["8-916-123-45-67", "eight, nine, one, six, one, two, three, four, five, six, seven", "каждая цифра отдельно"], audio: ["eight", "nine", "one", "six", "one", "two", "three", "four", "five", "six", "seven"] },
            { cells: ["007", "oh, oh, seven / double oh, seven", "0 в номере часто читают oh"], audio: ["oh, oh, seven"] },
            { cells: ["88", "double eight", "две одинаковые цифры подряд"], audio: ["double eight"] },
            { cells: ["555", "triple five / five, five, five", "три одинаковые цифры"], audio: ["triple five"] },
            { cells: ["905", "nine, oh, five", "0 = oh (или zero)"], audio: ["nine, oh, five"] },
            { cells: ["911", "nine, one, one", "экстренный номер в США"], audio: ["nine, one, one"] },
          ],
        },
        {
          type: "paragraph",
          text: "Как спросить и назвать номер:",
        },
        {
          type: "list",
          items: [
            "What's your phone number? — «Какой у тебя номер телефона?»",
            "Can I have your phone number? — «Можно узнать твой номер?» (вежливо)",
            "My phone number is eight, nine, one, six… — «Мой номер телефона — 8-916…»",
            "It's eight, nine, one, six… — «Это 8-916…» (короткий ответ)",
          ],
        },
        {
          type: "note",
          text: "Ноль в номере: oh /əʊ/ («оу») или zero /ˈzɪərəʊ/. В британском английском в номерах чаще говорят oh: 905 — nine, oh, five. Zero тоже правильно, особенно в американском английском. Главное — не называть ноль словом «nil» в телефоне (nil — только для спортивного счёта).",
        },
        {
          type: "note",
          text: "Double и triple. Если две одинаковые цифры стоят рядом, можно сказать double + цифра: 88 — double eight, 00 — double oh (или double zero). Три одинаковые — triple + цифра: 555 — triple five. Но можно назвать все цифры по одной: eight, eight; five, five, five — это тоже правильно и часто понятнее.",
        },
        {
          type: "note",
          text: "Ритм и паузы. Длинный номер читают группами: eight, nine, one, six — пауза — one, two, three — пауза — four, five — пауза — six, seven. Если не расслышал(а) цифру, переспроси: Sorry? Can you repeat that, please? А если диктуешь ты, говори чуть медленнее и чётко произноси «коварные» цифры: three /θriː/, five /faɪv/, six /sɪks/, nine /naɪn/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: номер телефона",
          questions: [
            {
              prompt: "Как прочитать номер 8-916-123-45-67?",
              options: [
                "eight, nine, one, six, one, two, three, four, five, six, seven",
                "eighty-nine, sixteen, one hundred twenty-three, forty-five, sixty-seven",
                "eight hundred nine, sixteen, twelve, three, four, five, six, seven",
                "eight, ninety-one, six, twenty-three, forty-five, sixty-seven",
              ],
              correct: 0,
              explain: "Номера телефонов читают по одной цифре, а не десятками и сотнями.",
            },
            {
              prompt: "Что означает double seven в номере телефона?",
              options: ["семь-семь (77) по цифрам", "семьдесят семь (77) как число", "семьсот семь", "восемьдесят семь"],
              correct: 0,
              explain: "double seven = 77 по цифрам (семь-семь); как число 77 — seventy-seven.",
            },
            {
              prompt: "Как можно прочитать 0 в номере телефона?",
              options: ["Только oh", "oh или zero", "Только zero", "nil"],
              correct: 1,
            },
            {
              prompt: "Как спросить номер телефона?",
              options: ["What's your phone number?", "How old is your phone?", "Where is your number?", "What time is your phone?"],
              correct: 0,
            },
            {
              prompt: "Число one-one-two (112) по цифрам — это…",
              options: ["112", "12", "1012", "121"],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори номер по цифрам",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй цифры по одной — именно так читают номер телефона: 8-916-123-45-67 → eight, nine, one, six, one, two, three, four, five, six, seven. Затем прочитай весь номер подряд, без пауз, и повтори 2 раза.",
          audio: ["eight", "nine", "one", "six", "one", "two", "three", "four", "five", "six", "seven"],
          repeat: "Повтори весь номер 2 раза.",
        },
        {
          id: "write-1",
          title: "Запиши номер телефона цифрами",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши номера цифрами:\n1. eight, nine, one, six, five, five, five, one, two, three, four\n2. seven, nine, nine, one, two, three, four, five, six, seven\n3. oh, three, double four, five, six, seven, eight, nine, oh\n4. nine, one, one\n5. oh, oh, seven",
          answer: "1. 8-916-555-12-34 (8 916 555 12 34)\n2. 799-123-45-67 (цифры: 7, 9, 9, 1, 2, 3, 4, 5, 6, 7)\n3. 034-456-78-90 (0, 3, 4, 4, 5, 6, 7, 8, 9, 0)\n4. 911\n5. 007",
        },
        {
          id: "check-1",
          title: "Прочитай номер словами",
          kind: "check",
          duration: "~3 мин",
          body: "Запиши словами, как прочитать эти номера по цифрам:\n1. 8-903-456-78-90\n2. 007\n3. 911",
          answer: "1. eight, nine, oh, three, four, five, six, seven, eight, nine, oh (вместо oh можно zero)\n2. oh, oh, seven / double oh, seven\n3. nine, one, one",
        },
        {
          id: "speak-1",
          title: "Проговори свой номер телефона",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори свой номер телефона (или придуманный) по-английски по одной цифре, с паузами между группами, 3 раза. Потом разыграй диалог:\n— What's your phone number?\n— It's eight, nine, one, six…\n— Sorry? Can you repeat, please?\n— Sure. Eight, nine, one, six…",
        },
        {
          id: "teacher-1",
          title: "Диктант номеров с преподавателем",
          kind: "teacher",
          duration: "~3 мин",
          body: "Попроси преподавателя продиктовать 3 номера телефона по-английски по цифрам — запиши их цифрами и проверь. Затем продиктуй преподавателю свой (или придуманный) номер, чётко произнося three, five, six, nine и используя double, если есть одинаковые цифры.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день прочитай вслух по цифрам номера 8-916-123-45-67 и 007, затем запиши словами номер 8-903-456-78-90. Через 3 дня попроси кого-то продиктовать тебе номер телефона цифрами по-русски — запиши его цифрами и прочитай вслух по-английски.",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-06",
      title: "Дни недели",
      summary:
        "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday: таблица с переводом и произношением, заглавная буква, немая d в Wednesday, предлог on и вопросы What day is it today?",
      blocks: [
        {
          type: "paragraph",
          text: "Дней недели семь. В английском их названия всегда пишутся с заглавной буквы: Monday, Tuesday… — даже в середине предложения. Запомни порядок и «коварное» произношение: Wednesday /ˈwenzdeɪ/ (первая d не читается), Thursday /ˈθɜːzdeɪ/ (th — язык между зубами).",
        },
        {
          type: "table",
          headers: ["День", "Перевод", "Транскрипция", "Заметка"],
          rows: [
            { cells: ["Monday", "понедельник", "/ˈmʌndeɪ/", "первый день учебной недели"], audio: ["Monday"] },
            { cells: ["Tuesday", "вторник", "/ˈtjuːzdeɪ/ (BrE), /ˈtuːzdeɪ/ (AmE)", "/tjuːz/ — «тьюз»"], audio: ["Tuesday"] },
            { cells: ["Wednesday", "среда", "/ˈwenzdeɪ/", "первая d не читается!"], audio: ["Wednesday"] },
            { cells: ["Thursday", "четверг", "/ˈθɜːzdeɪ/", "th глухой, язык между зубами"], audio: ["Thursday"] },
            { cells: ["Friday", "пятница", "/ˈfraɪdeɪ/", "дифтонг /aɪ/"], audio: ["Friday"] },
            { cells: ["Saturday", "суббота", "/ˈsætədeɪ/", "три слога"], audio: ["Saturday"] },
            { cells: ["Sunday", "воскресенье", "/ˈsʌndeɪ/", "первый слог /ˈsʌn/"], audio: ["Sunday"] },
          ],
        },
        {
          type: "paragraph",
          text: "Порядок дней: Monday → Tuesday → Wednesday → Thursday → Friday → Saturday → Sunday. В британских календарях и в школе неделя обычно начинается с Monday, в американских календарях — с Sunday. Будни (понедельник — пятница) называют weekdays /ˈwiːkdeɪz/, а выходные (суббота и воскресенье) — the weekend /ðə ˌwiːkˈend/.",
        },
        {
          type: "note",
          text: "Предлог с днями недели — on: on Monday («в понедельник»), on Friday («в пятницу»), on Sundays («по воскресеньям»). Не говори «in Monday» или «at Monday». Сравни: in the morning («утром»), at night («ночью»), on Monday («в понедельник»).",
        },
        {
          type: "note",
          text: "Как спросить и ответить о дне: What day is it today? /wɒt ˈdeɪ ɪz ɪt təˈdeɪ/ — «Какой сегодня день?»; Today is Monday. / It's Monday today. — «Сегодня понедельник.» What day is it tomorrow? — «Какой завтра день?»; Tomorrow is Tuesday. — «Завтра вторник.»",
        },
        {
          type: "note",
          text: "Произношение: Wednesday /ˈwenzdeɪ/ — «уэнздэй» (d между n и z не произносится); Thursday /ˈθɜːzdeɪ/ — «th» глухой, язык между зубами; Tuesday /ˈtjuːzdeɪ/ — в британском варианте есть /j/ («тьюз-дэй»), в американском его нет («туз-дэй»); Saturday /ˈsætədeɪ/ — первый слог с широким /æ/, три слога.",
        },
        {
          type: "quiz",
          title: "Проверь себя: дни недели",
          questions: [
            {
              prompt: "Какой день недели — Wednesday?",
              options: ["Вторник", "Среда", "Четверг", "Понедельник"],
              correct: 1,
            },
            {
              prompt: "Какой день идёт после Thursday?",
              options: ["Friday", "Wednesday", "Saturday", "Tuesday"],
              correct: 0,
            },
            {
              prompt: "В каком слове буква d не читается?",
              options: ["Monday", "Tuesday", "Wednesday", "Sunday"],
              correct: 2,
              explain: "Wednesday /ˈwenzdeɪ/ — d не произносится.",
            },
            {
              prompt: "Какой предлог нужен с днём недели?",
              options: ["in", "on", "at", "from"],
              correct: 1,
              explain: "on Monday, on Friday — «в понедельник, в пятницу».",
            },
            {
              prompt: "Что такое the weekend?",
              options: ["Понедельник и вторник", "Суббота и воскресенье", "Пятница и суббота", "Будни"],
              correct: 1,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори дни недели",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй дни недели по порядку: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Особое внимание — Wednesday /ˈwenzdeɪ/ (d не читается), Thursday /ˈθɜːzdeɪ/ (th) и Tuesday /ˈtjuːzdeɪ/.",
          audio: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          repeat: "Повтори каждый день 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь пропущенные дни недели",
          kind: "write",
          duration: "~4 мин",
          body: "Запиши пропущенные дни недели:\n1. Monday, ___, Wednesday, Thursday, Friday, Saturday, Sunday\n2. Wednesday, ___, Friday\n3. ___, Saturday, Sunday\n4. Saturday, ___, Monday\n5. Thursday, Friday, ___, Sunday",
          answer: "1. Tuesday\n2. Thursday\n3. Friday\n4. Sunday\n5. Saturday",
        },
        {
          id: "check-1",
          title: "Переведи дни недели",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи на английский (не забудь заглавную букву):\n1. понедельник\n2. среда\n3. четверг\n4. суббота\n5. воскресенье\n6. пятница\n7. вторник",
          answer: "1. Monday\n2. Wednesday\n3. Thursday\n4. Saturday\n5. Sunday\n6. Friday\n7. Tuesday",
        },
        {
          id: "speak-1",
          title: "Назови дни недели вслух",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови все семь дней по порядку (Monday → Sunday), затем в обратном порядке (Sunday → Monday). Потом назови только будни (Monday — Friday) и только выходные (Saturday, Sunday). Ответь вслух: What day is it today? — Today is…; What day is it tomorrow? — Tomorrow is….",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти все 7 дней недели по порядку и проверь правописание Wednesday, Thursday, Tuesday. Через 3 дня назови дни вразброс и придумай по одному предложению с on: I have English on Monday. Через 7 дней повтори вопросы What day is it today? / What day is it tomorrow? и ответы про сегодняшний и завтрашний день.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-07",
      title: "Времена года и части суток",
      summary:
        "Spring, summer, autumn (fall), winter и morning, afternoon, evening, night: таблица с переводом и произношением, строчная буква у времён года, предлоги in the morning / in the afternoon / in the evening, но at night.",
      blocks: [
        {
          type: "paragraph",
          text: "Времена года: spring /sprɪŋ/ (весна), summer /ˈsʌmə/ (лето), autumn /ˈɔːtəm/ (осень, британский вариант) или fall /fɔːl/ (американский), winter /ˈwɪntə/ (зима). В отличие от дней недели и месяцев, названия времён года пишутся со строчной буквы: spring, summer, autumn, winter.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Предлог / заметка"],
          rows: [
            { cells: ["spring", "весна", "in spring — весной"], audio: ["spring"] },
            { cells: ["summer", "лето", "in summer — летом"], audio: ["summer"] },
            { cells: ["autumn (BrE) / fall (AmE)", "осень", "in autumn / in fall — осенью"], audio: ["autumn", "fall"] },
            { cells: ["winter", "зима", "in winter — зимой"], audio: ["winter"] },
            { cells: ["morning", "утро", "in the morning — утром; Good morning! — до 12:00"], audio: ["morning"] },
            { cells: ["afternoon", "день (после полудня)", "in the afternoon — днём; Good afternoon! — 12:00–18:00"], audio: ["afternoon"] },
            { cells: ["evening", "вечер", "in the evening — вечером; Good evening! — после 18:00"], audio: ["evening"] },
            { cells: ["night", "ночь", "at night — ночью; Good night! — перед сном"], audio: ["night"] },
          ],
        },
        {
          type: "note",
          text: "Главная ловушка — предлоги. С частями суток говорят in the: in the morning, in the afternoon, in the evening. Но со словом night — at night («ночью»). Запомни: in the morning, in the afternoon, in the evening, НО at night. Со временами года — in: in spring, in summer, in autumn, in winter (можно и in the summer, in the winter — тоже правильно).",
        },
        {
          type: "paragraph",
          text: "Простые предложения для образца:",
        },
        {
          type: "list",
          items: [
            "It is cold in winter. — Зимой холодно.",
            "It is hot in summer. — Летом жарко.",
            "I drink tea in the morning. — Утром я пью чай.",
            "I sleep at night. — Ночью я сплю.",
            "It is morning. — Сейчас утро. / It is evening. — Сейчас вечер.",
          ],
        },
        {
          type: "note",
          text: "Evening или night? Evening — вечер (когда темнеет, но ещё не спим: с ~18:00 до сна), night — ночь (тёмное время, когда спят). Поэтому при встрече вечером говорят Good evening!, а перед сном — Good night!.",
        },
        {
          type: "note",
          text: "Произношение: spring /sprɪŋ/ — в конце носовое /ŋ/ (без «г»); summer /ˈsʌmə/ — ударение на первый слог, /ʌ/; autumn /ˈɔːtəm/ — конечная n не читается, ударение на первый слог; fall /fɔːl/; winter /ˈwɪntə/; evening /ˈiːvnɪŋ/; afternoon /ˌɑːftəˈnuːn/ — главное ударение на «noon»; night /naɪt/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: времена года и части суток",
          questions: [
            {
              prompt: "Как по-английски «осень»?",
              options: ["autumn / fall", "winter", "summer", "spring"],
              correct: 0,
            },
            {
              prompt: "Какое слово пишется с заглавной буквы?",
              options: ["summer", "winter", "Monday", "spring"],
              correct: 2,
              explain: "Дни недели — с заглавной; времена года — со строчной: summer, winter, spring, autumn.",
            },
            {
              prompt: "Как сказать «ночью»?",
              options: ["at night", "in night", "on night", "to night"],
              correct: 0,
            },
            {
              prompt: "Что означает in the evening?",
              options: ["утром", "днём", "вечером", "ночью"],
              correct: 2,
            },
            {
              prompt: "Как сказать «Летом жарко»?",
              options: ["In summer it is hot.", "At summer it is hot.", "On summer it is hot.", "In summer is it hot."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори слова о временах года и сутках",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова 3 раза. Следи за произношением: spring /sprɪŋ/, summer /ˈsʌmə/, autumn /ˈɔːtəm/ (n не читается), winter /ˈwɪntə/, morning /ˈmɔːnɪŋ/, afternoon /ˌɑːftəˈnuːn/, evening /ˈiːvnɪŋ/, night /naɪt/.",
          audio: ["spring", "summer", "autumn", "winter", "morning", "afternoon", "evening", "night"],
          repeat: "Повтори каждое слово 3 раза.",
        },
        {
          id: "write-1",
          title: "Раздели слова на две группы",
          kind: "write",
          duration: "~3 мин",
          body: "Выпиши слова в две группы: времена года и части суток. summer, morning, winter, evening, spring, night, autumn, afternoon.",
          answer: "Времена года: summer, winter, spring, autumn.\nЧасти суток: morning, evening, night, afternoon.",
        },
        {
          id: "check-1",
          title: "Вставь предлог: in или at",
          kind: "check",
          duration: "~3 мин",
          body: "Заполни пропуски предлогом in или at:\n1. ___ the morning\n2. ___ night\n3. ___ summer\n4. ___ winter\n5. ___ the evening\n6. ___ the afternoon",
          answer: "1. in the morning\n2. at night\n3. in summer (или in the summer)\n4. in winter (или in the winter)\n5. in the evening\n6. in the afternoon",
        },
        {
          id: "check-2",
          title: "Переведи предложения",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи предложения на английский и проверь себя по ответу.\n1. Зимой холодно.\n2. Летом жарко.\n3. Я сплю ночью.\n4. Утром я пью чай.\n5. Сейчас вечер.",
          answer: "1. It is cold in winter.\n2. It is hot in summer.\n3. I sleep at night.\n4. I drink tea in the morning.\n5. It is evening.",
        },
        {
          id: "speak-1",
          title: "Расскажи о временах года и сутках",
          kind: "speak",
          duration: "~3 мин",
          body: "Назови вслух все времена года (spring, summer, autumn, winter) и все части суток (morning, afternoon, evening, night). Затем скажи, какое сейчас время года и какая часть суток: It's winter. It's morning. / It's evening. И добавь два предложения: In summer it is hot. In winter it is cold. Повтори 2 раза.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день напиши по памяти 4 времени года и 4 части суток с предлогами (in spring, in summer, in autumn, in winter; in the morning, in the afternoon, in the evening, at night) и проверь себя. Через 3 дня составь 4 предложения: что ты делаешь утром, днём, вечером и ночью (In the morning I…, At night I…).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-08",
      title: "Время: What time is it? — It's five o'clock.",
      summary:
        "Как спросить время (What time is it? / What's the time?), ответ для ровных часов (It's five o'clock.), a.m. и p.m., фразы in the morning / in the evening, предлог at (at five o'clock) и вежливая просьба сказать время.",
      blocks: [
        {
          type: "paragraph",
          text: "Спросить время: What time is it? /ˌwɒt ˈtaɪm ɪz ɪt/ или What's the time? — «Который час?». Ответ для ровного часа строится так: It's + число + o'clock: It's five o'clock. — «Ровно пять часов.» Слово o'clock /əˈklɒk/ используют только для ровных часов: пять, семь, десять — без минут.",
        },
        {
          type: "table",
          headers: ["Время", "Как сказать", "Перевод"],
          rows: [
            { cells: ["5:00", "It's five o'clock.", "Пять часов (ровно)."], audio: ["It's five o'clock."] },
            { cells: ["7:00", "It's seven o'clock.", "Семь часов (ровно)."], audio: ["It's seven o'clock."] },
            { cells: ["7:00 утра", "It's seven o'clock in the morning. / It's 7 a.m.", "Семь часов утра."], audio: ["It's seven o'clock in the morning.", "It's 7 a.m."] },
            { cells: ["3:00 дня", "It's three o'clock in the afternoon. / It's 3 p.m.", "Три часа дня."], audio: ["It's three o'clock in the afternoon.", "It's 3 p.m."] },
            { cells: ["8:00 вечера", "It's eight o'clock in the evening. / It's 8 p.m.", "Восемь часов вечера."], audio: ["It's eight o'clock in the evening.", "It's 8 p.m."] },
            { cells: ["10:00 утра", "It's ten o'clock in the morning. / It's 10 a.m.", "Десять часов утра."], audio: ["It's ten o'clock in the morning.", "It's 10 a.m."] },
            { cells: ["12:00", "It's twelve o'clock. / It's noon (полдень) / midnight (полночь)", "Полдень / полночь."], audio: ["It's twelve o'clock."] },
            { cells: ["Вопрос", "What time is it? / What's the time?", "Который час?"], audio: ["What time is it?", "What's the time?"] },
          ],
        },
        {
          type: "note",
          text: "a.m. и p.m. — подсказки для утра и вечера. a.m. /ˌeɪ ˈem/ — от полуночи до полудня (00:00–12:00): 7 a.m. — 7 часов утра. p.m. /ˌpiː ˈem/ — от полудня до полуночи (12:00–24:00): 3 p.m. — 3 часа дня, 8 p.m. — 8 часов вечера. Полдень — 12 p.m. (noon), полночь — 12 a.m. (midnight).",
        },
        {
          type: "note",
          text: "«Во сколько?» — предлог at: The lesson is at five o'clock. — «Урок в пять часов.» I get up at seven o'clock. — «Я встаю в семь часов.» Не говори «in five o'clock» или «on five o'clock»: время (как и часы) — это at.",
        },
        {
          type: "note",
          text: "O'clock — только для ровных часов. Если есть минуты, o'clock не говорят: 5:15 — It's five fifteen. (пятнадцать минут шестого), 5:30 — It's five thirty. (половина шестого). Подробно «четверти» и «половины» разбираются на уровне A1, а сейчас достаточно уверенно говорить ровные часы: It's five o'clock. / It's 5 p.m.",
        },
        {
          type: "note",
          text: "Вежливые варианты: Excuse me, what time is it? — «Извините, который час?»; Could you tell me the time, please? — «Не подскажете, который час?» (очень вежливо). Ответ можно начать просто: It's… — «Сейчас…». Произношение: o'clock /əˈklɒk/ — ударение на второй слог; It's /ɪts/; a.m. /ˌeɪ ˈem/; p.m. /ˌpiː ˈem/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: время",
          questions: [
            {
              prompt: "Как спросить «Который час?»",
              options: ["What time is it?", "What o'clock is it?", "How time is it?", "What is clock?"],
              correct: 0,
            },
            {
              prompt: "Как сказать «Ровно пять часов»?",
              options: ["It's five o'clock.", "It's five hours.", "It's five o'clock hours.", "It's five time."],
              correct: 0,
            },
            {
              prompt: "Что означает 8 p.m.?",
              options: ["8 часов утра", "8 часов вечера", "8 часов ночи после полуночи", "полночь"],
              correct: 1,
            },
            {
              prompt: "Что означает 7 a.m.?",
              options: ["7 часов вечера", "7 часов утра", "7 часов дня", "полдень"],
              correct: 1,
            },
            {
              prompt: "Как сказать «Урок в пять часов»?",
              options: ["The lesson is at five o'clock.", "The lesson is in five o'clock.", "The lesson is on five o'clock.", "The lesson is five o'clock."],
              correct: 0,
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы о времени",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй фразы 3 раза. Следи за ударением в o'clock /əˈklɒk/ и за интонацией вопроса: What time is it? — голос вверх.",
          audio: ["What time is it?", "What's the time?", "It's five o'clock.", "It's seven o'clock in the morning.", "It's three o'clock in the afternoon.", "It's eight o'clock in the evening.", "It's 5 p.m.", "Could you tell me the time, please?"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Ответь, который час",
          kind: "write",
          duration: "~4 мин",
          body: "Напиши ответы на вопрос «Который час?» (ровные часы):\n1. 5:00\n2. 12:00 (полдень или полночь)\n3. 7:00 (утро)\n4. 9:00 (вечер)\n5. 3:00 (день)\n6. 10:00 (утро)",
          answer: "1. It's five o'clock.\n2. It's twelve o'clock. (полдень — It's noon. / полночь — It's midnight.)\n3. It's seven o'clock in the morning. / It's 7 a.m.\n4. It's nine o'clock in the evening. / It's 9 p.m.\n5. It's three o'clock in the afternoon. / It's 3 p.m.\n6. It's ten o'clock in the morning. / It's 10 a.m.",
        },
        {
          id: "check-1",
          title: "Выбери правильный вариант",
          kind: "check",
          duration: "~3 мин",
          body: "Выбери правильный вариант и проверь себя по ответу.\n1. Как спросить «Который час?» (a) What time is it? (b) How time is it? (c) What o'clock is it?)\n2. «Ровно пять часов» (a) It's five o'clock. (b) It's five hours. (c) It's five time.)\n3. «7 часов вечера» (a) It's 7 a.m. (b) It's 7 p.m. (c) It's 7 o'clock morning.)\n4. «Я встаю в 7 часов» (a) I get up at seven o'clock. (b) I get up in seven o'clock. (c) I get up on seven o'clock.)\n5. Что означает 3 p.m.? (a) 3 часа ночи (b) 3 часа дня (c) 3 часа утра)",
          answer: "1. a — What time is it?\n2. a — It's five o'clock.\n3. b — It's 7 p.m.\n4. a — I get up at seven o'clock.\n5. b — 3 часа дня (15:00).",
        },
        {
          id: "speak-1",
          title: "Разыграй диалог о времени",
          kind: "speak",
          duration: "~3 мин",
          body: "Проговори диалог вслух 3 раза:\n— Excuse me, what time is it?\n— It's five o'clock.\n— Thank you!\n— You're welcome.\nЗатем назови время вслух: 7:00, 10:00, 3 p.m., 8 p.m. И скажи, во сколько у тебя начинается урок: The lesson is at… o'clock.",
        },
        {
          id: "teacher-1",
          title: "Спроси время у преподавателя",
          kind: "teacher",
          duration: "~3 мин",
          body: "Разыграй с преподавателем диалог: спроси вежливо Could you tell me the time, please?, он(а) называет время (например, It's eight o'clock. / It's 3 p.m.), а ты отвечаешь Thank you! Потом ты называешь время (7:00, 10:00, 8 p.m.), а преподаватель проверяет o'clock и a.m./p.m.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1, 3 и 7 дней",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови по памяти 5 фраз: What time is it?, It's five o'clock., It's 7 a.m. (7 часов утра), It's 8 p.m. (8 часов вечера), The lesson is at five o'clock. Через 3 дня скажи вслух, который час, когда ты встаёшь, завтракаешь и ложишься спать (It's seven o'clock. I get up at seven o'clock.). Через 7 дней проверь себя: o'clock — только для ровных часов; со временем — предлог at; 3 p.m. — день, 3 a.m. — ночь.",
          repeat: "3 подхода: через 1, 3 и 7 дней.",
        },
      ],
    },

    // ============================================================
    {
      itemId: "numbers-time-09",
      title: "Today, tomorrow, yesterday",
      summary:
        "Today, tomorrow, yesterday: значения, произношение, фразы Today is Monday. / Tomorrow is Tuesday. / Yesterday was Sunday., сочетания tomorrow morning, yesterday evening — без предлогов.",
      blocks: [
        {
          type: "paragraph",
          text: "Чтобы говорить о днях, нужны три слова: today /təˈdeɪ/ — «сегодня», tomorrow /təˈmɒrəʊ/ — «завтра», yesterday /ˈjestədeɪ/ — «вчера». С ними легко строить фразы о дне недели и составлять планы: Today is Monday. Tomorrow is Tuesday. Yesterday was Sunday.",
        },
        {
          type: "table",
          headers: ["Слово", "Перевод", "Пример"],
          rows: [
            { cells: ["today", "сегодня", "Today is Monday. / It's Monday today. — Сегодня понедельник."], audio: ["today", "Today is Monday."] },
            { cells: ["tomorrow", "завтра", "Tomorrow is Tuesday. — Завтра вторник. / See you tomorrow! — До завтра!"], audio: ["tomorrow", "Tomorrow is Tuesday.", "See you tomorrow!"] },
            { cells: ["yesterday", "вчера", "Yesterday was Sunday. — Вчера было воскресенье."], audio: ["yesterday", "Yesterday was Sunday."] },
            { cells: ["tomorrow morning", "завтра утром", "See you tomorrow morning! — Увидимся завтра утром!"], audio: ["tomorrow morning"] },
            { cells: ["tomorrow afternoon", "завтра днём", "See you tomorrow afternoon!"], audio: ["tomorrow afternoon"] },
            { cells: ["yesterday evening", "вчера вечером", "It was cold yesterday evening. — Вчера вечером было холодно."], audio: ["yesterday evening"] },
          ],
        },
        {
          type: "note",
          text: "Today, tomorrow, yesterday — без предлогов! Сравни: «сегодня», «завтра утром», «вчера вечером» — в русском тоже нет предлога, и в английском его тоже не нужно: today, tomorrow morning, yesterday evening. Не говори «in today» или «on tomorrow».",
        },
        {
          type: "note",
          text: "What day is it today? — «Какой сегодня день?»; Today is Monday. / It's Monday today. — «Сегодня понедельник.» What day is it tomorrow? — «Какой завтра день?»; Tomorrow is Tuesday. — «Завтра вторник.» А о вчерашнем дне говорят с was /wɒz/ — «был, было»: Yesterday was Sunday. — «Вчера было воскресенье.» Was — это форма прошедшего времени от be; пока достаточно узнавать её в таких фразах.",
        },
        {
          type: "note",
          text: "Сравни вопросы: What day is it today? — о дне недели («понедельник»); What time is it? — о времени («пять часов»); What's the date today? — о числе и месяце («5 мая» — это уже следующий уровень). Не путай их.",
        },
        {
          type: "note",
          text: "Произношение: today /təˈdeɪ/ — ударение на второй слог; tomorrow /təˈmɒrəʊ/ — ударение на второй слог, в конце /əʊ/; yesterday /ˈjestədeɪ/ — ударение на первый слог, три слога («йес-тэ-дэй»); was /wɒz/ — краткое /ɒ/ и звонкий /z/.",
        },
        {
          type: "quiz",
          title: "Проверь себя: today, tomorrow, yesterday",
          questions: [
            {
              prompt: "Что значит today?",
              options: ["вчера", "сегодня", "завтра", "утро"],
              correct: 1,
            },
            {
              prompt: "Что значит yesterday?",
              options: ["сегодня", "завтра", "вчера", "вечер"],
              correct: 2,
            },
            {
              prompt: "Как сказать «До завтра!»?",
              options: ["See you yesterday!", "See you tomorrow!", "Today is tomorrow.", "Good night!"],
              correct: 1,
            },
            {
              prompt: "Выбери правильную фразу: «Вчера было воскресенье».",
              options: ["Yesterday was Sunday.", "Yesterday is Sunday.", "Tomorrow was Sunday.", "Yesterday Sunday."],
              correct: 0,
              explain: "Yesterday was Sunday. — was это форма прошедшего времени от be.",
            },
            {
              prompt: "Как сказать «завтра утром»?",
              options: ["in tomorrow morning", "on tomorrow morning", "tomorrow morning", "tomorrow in morning"],
              correct: 2,
              explain: "С today, tomorrow, yesterday предлоги не нужны.",
            },
          ],
        },
      ],
      tasks: [
        {
          id: "listen-1",
          title: "Прослушай и повтори фразы с today, tomorrow, yesterday",
          kind: "listen",
          duration: "~3 мин",
          body: "Нажимай 🔊 и повторяй слова и фразы 3 раза. Следи за ударением: today /təˈdeɪ/, tomorrow /təˈmɒrəʊ/, yesterday /ˈjestədeɪ/ — ударение на первый слог.",
          audio: ["today", "tomorrow", "yesterday", "Today is Monday.", "Tomorrow is Tuesday.", "Yesterday was Sunday.", "See you tomorrow!", "What day is it today?", "tomorrow morning"],
          repeat: "Повтори каждую фразу 3 раза.",
        },
        {
          id: "write-1",
          title: "Вставь today, tomorrow или yesterday",
          kind: "write",
          duration: "~3 мин",
          body: "Заполни пропуски словами today, tomorrow или yesterday:\n1. ___ is Monday. (Сегодня понедельник.)\n2. See you ___! (До завтра!)\n3. ___ was Sunday. (Вчера было воскресенье.)\n4. What day is it ___? (Какой сегодня день?)\n5. ___ is Tuesday. (Завтра вторник.)",
          answer: "1. Today is Monday.\n2. See you tomorrow!\n3. Yesterday was Sunday.\n4. What day is it today?\n5. Tomorrow is Tuesday.",
        },
        {
          id: "check-1",
          title: "Переведи на английский",
          kind: "check",
          duration: "~3 мин",
          body: "Переведи фразы на английский и проверь себя по ответу.\n1. Сегодня вторник.\n2. Завтра среда.\n3. Вчера было воскресенье.\n4. До завтра!\n5. Завтра утром.",
          answer: "1. Today is Tuesday. / It's Tuesday today.\n2. Tomorrow is Wednesday.\n3. Yesterday was Sunday.\n4. See you tomorrow!\n5. tomorrow morning (без предлога!)",
        },
        {
          id: "speak-1",
          title: "Ответь на вопросы о днях",
          kind: "speak",
          duration: "~3 мин",
          body: "Ответь вслух на вопросы, используя настоящие дни недели:\n1. What day is it today?\n2. What day is it tomorrow?\n3. What day was it yesterday? (was — «было»)\nОбразец: Today is Monday. Tomorrow is Tuesday. Yesterday was Sunday.\nЗатем составь 3 своих предложения со словами today, tomorrow и yesterday.",
        },
        {
          id: "repeat-1",
          title: "Повтори через 1 и 3 дня",
          kind: "repeat",
          duration: "~2 мин за подход",
          body: "Через 1 день назови значения слов today, tomorrow, yesterday и составь с каждым по одному предложению вслух. Через 3 дня ответь на вопросы What day is it today? / What day is it tomorrow? / What day was it yesterday? без подсказки и повтори: с today, tomorrow, yesterday предлоги не нужны (tomorrow morning, yesterday evening).",
          repeat: "2 подхода: через 1 и 3 дня.",
        },
      ],
    },
  ],
};
