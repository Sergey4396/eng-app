// Урок A2 · Тема «Сравниваем вещи» (compare-things).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const COMPARE_THINGS_LESSON: CourseLesson = {
  slug: "compare-things",
  title: "Сравниваем: -er и more",
  subtitle:
    "Учимся сравнивать людей, предметы и города: сравнительная степень с -er и more, исключения better / worse / farther, правописание, than, a bit и much, as…as.",
  sections: [
    {
      itemId: "a2-compare-things-01",
      title: "Сравнительная степень коротких прилагательных: -er",
      summary: "Образуем сравнительную степень коротких прилагательных с помощью -er: fast → faster, tall → taller, cheap → cheaper.",
      blocks: [
        p(
          "Чтобы сравнить два предмета или человека, используем сравнительную степень (comparative). У коротких прилагательных (один слог) она образуется с помощью окончания -er. Часто после неё стоит слово than — «чем».",
        ),
        table(
          ["Прилагательное", "Сравнительная степень", "Пример"],
          [
            ["fast", "faster", "A train is faster than a bus."],
            ["tall", "taller", "My brother is taller than me."],
            ["small", "smaller", "This room is smaller than that one."],
            ["cheap", "cheaper", "A bike is cheaper than a car."],
            ["old", "older", "My sister is older than me."],
            ["long", "longer", "This river is longer than that one."],
          ],
        ),
        note(
          "После сравнительной степени часто стоит than: faster than a bus. Не забывай про артикль a: A bike is cheaper than a car.",
        ),
        list([
          "A bike is slower than a car. — Велосипед медленнее машины.",
          "This bag is cheaper than that one. — Эта сумка дешевле той.",
          "My sister is older than me. — Моя сестра старше меня.",
        ]),
        quiz(
          [
            q("Образуй сравнительную степень от слова fast.", ["faster", "more fast", "fastest", "fast than"], 0, "Короткое прилагательное fast + -er → faster."),
            q("A bike is ___ than a car.", ["cheap", "cheaper", "more cheap", "cheapest"], 1, "Короткое прилагательное cheap + -er → cheaper."),
            q(
              "Выбери правильное сравнение брата и себя.",
              ["My brother is taller than me.", "My brother is more tall than me.", "My brother is taller that me.", "My brother is tall than me."],
              0,
              "Tall → taller; после сравнительной степени — than.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Образуй сравнительную степень",
          "write",
          "~2 мин",
          "Напиши сравнительную степень:\n1. fast → ___\n2. tall → ___\n3. cheap → ___\n4. small → ___\n5. long → ___\n6. old → ___",
          { answer: "1. faster\n2. taller\n3. cheaper\n4. smaller\n5. longer\n6. older" },
        ),
        task(
          "speak-1",
          "Сравни предметы",
          "speak",
          "~2 мин",
          "Сравни 3 пары предметов или людей вокруг себя, используя -er и than: a bike / a car, a cat / a dog, summer / winter.",
          { audio: ["A train is faster than a bus.", "A bike is cheaper than a car.", "My brother is taller than me."] },
        ),
        task(
          "check-1",
          "Найди ошибки в сравнениях с -er",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. A train is more fast than a bus.\n2. This room is smaller that that one.\n3. My sister is older then me.\n4. A bike is cheap than a car.",
          {
            answer:
              "1. A train is faster than a bus.\n2. This room is smaller than that one.\n3. My sister is older than me.\n4. A bike is cheaper than a car.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-02",
      title: "Длинные прилагательные: more",
      summary: "Образуем сравнительную степень длинных прилагательных с помощью more: expensive → more expensive, interesting → more interesting.",
      blocks: [
        p(
          "Длинные прилагательные (два слога и больше) не получают -er. Вместо этого перед ними ставим слово more — «более». Само прилагательное не меняется.",
        ),
        table(
          ["Прилагательное", "Сравнительная степень", "Пример"],
          [
            ["expensive", "more expensive", "This bag is more expensive than that one."],
            ["interesting", "more interesting", "The book is more interesting than the film."],
            ["beautiful", "more beautiful", "This park is more beautiful than that one."],
            ["difficult", "more difficult", "English is more difficult than maths for me."],
            ["popular", "more popular", "Football is more popular than tennis."],
            ["comfortable", "more comfortable", "A car is more comfortable than a bike in winter."],
          ],
        ),
        note(
          "Нельзя сказать more faster или more bigger: more используется только с длинными прилагательными. Сравни: cheap → cheaper, но expensive → more expensive.",
        ),
        list([
          "This test is more difficult than the last one. — Этот тест сложнее прошлого.",
          "Football is more popular than basketball in my school. — Футбол популярнее баскетбола в моей школе.",
          "A car is more comfortable than a bike in winter. — Машина удобнее велосипеда зимой.",
        ]),
        quiz(
          [
            q("Образуй сравнительную степень от слова expensive.", ["expensiver", "more expensive", "most expensive", "more expensiver"], 1, "Длинное прилагательное → more expensive."),
            q("This book is ___ than the film.", ["interesting", "more interesting", "interestinger", "most interesting"], 1, "Interesting — длинное прилагательное → more interesting."),
            q(
              "Выбери правильное сравнение футбола и тенниса.",
              ["Football is more popular than tennis.", "Football is popularer than tennis.", "Football is more popular that tennis.", "Football is most popular than tennis."],
              0,
              "More + popular + than.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "More или -er?",
          "write",
          "~2 мин",
          "Напиши сравнительную степень:\n1. interesting → ___\n2. cheap → ___\n3. expensive → ___\n4. tall → ___\n5. beautiful → ___\n6. fast → ___",
          { answer: "1. more interesting\n2. cheaper\n3. more expensive\n4. taller\n5. more beautiful\n6. faster" },
        ),
        task(
          "speak-1",
          "Сравни фильмы и книги",
          "speak",
          "~2 мин",
          "Сравни 3 пары вещей с длинными прилагательными: a book / a film, maths / English, a car / a bike.",
          {
            audio: ["The book is more interesting than the film.", "This test is more difficult than the last one.", "A car is more comfortable than a bike in winter."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с more",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. This bag is expensiver than that one.\n2. English is more easy than maths.\n3. This park is more beautiful that that one.\n4. Football is most popular than tennis.",
          {
            answer:
              "1. This bag is more expensive than that one.\n2. English is easier than maths.\n3. This park is more beautiful than that one.\n4. Football is more popular than tennis.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-03",
      title: "Исключения: better, worse, farther / further",
      summary: "Запоминаем особые формы: good → better, bad → worse, far → farther / further.",
      blocks: [
        p(
          "Некоторые прилагательные образуют сравнительную степень не по правилам. Их нужно запомнить: good → better, bad → worse, far → farther / further.",
        ),
        table(
          ["Прилагательное", "Сравнительная степень", "Пример"],
          [
            ["good", "better", "This film is better than that one."],
            ["bad", "worse", "The weather is worse today than yesterday."],
            ["far", "farther / further", "My friend lives farther from school than me."],
            ["well", "better", "She sings better than me."],
          ],
        ),
        note(
          "Better и worse не получают more: нельзя more better или more worse. Farther обычно говорят о расстоянии, further — о расстоянии или «дополнительный»: further information — дополнительная информация.",
        ),
        list([
          "This film is better than that one. — Этот фильм лучше того.",
          "The weather is worse today than yesterday. — Погода сегодня хуже, чем вчера.",
          "My friend lives farther from school than me. — Мой друг живёт дальше от школы, чем я.",
          "If you have further questions, ask me. — Если у тебя есть ещё вопросы, спрашивай.",
        ]),
        quiz(
          [
            q("Сравнительная степень от слова good.", ["gooder", "better", "more good", "best"], 1, "Good → better (исключение)."),
            q("The weather is ___ today than yesterday.", ["worse", "worst", "more bad", "badder"], 0, "Bad → worse (исключение)."),
            q(
              "Выбери правильное предложение о расстоянии.",
              [
                "My school is farther than the park.",
                "My school is more far than the park.",
                "My school is farer than the park.",
                "My school is further that the park.",
              ],
              0,
              "Far → farther / further; после сравнительной степени — than.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь better, worse или farther",
          "write",
          "~3 мин",
          "Заполни пропуски:\n1. This film is ___ than that one. (good)\n2. The weather is ___ today than yesterday. (bad)\n3. My house is ___ from school than yours. (far)\n4. She sings ___ than me. (well)\n5. This test is ___ than the last one. (bad)",
          { answer: "1. better\n2. worse\n3. farther (further)\n4. better\n5. worse" },
        ),
        task(
          "speak-1",
          "Сравни с исключениями",
          "speak",
          "~2 мин",
          "Скажи 3 предложения с better, worse и farther о фильмах, погоде и расстоянии.",
          {
            audio: ["This film is better than that one.", "The weather is worse today than yesterday.", "My friend lives farther from school than me."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки в исключениях",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. This film is more better than that one.\n2. The weather is more bad today.\n3. My school is farer than the park.\n4. She sings more well than me.",
          {
            answer:
              "1. This film is better than that one.\n2. The weather is worse today.\n3. My school is farther than the park.\n4. She sings better than me.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-04",
      title: "Правописание: удвоение согласной и -y → -i",
      summary: "Правильно пишем -er: big → bigger, hot → hotter, easy → easier, happy → happier.",
      blocks: [
        p(
          "При добавлении -er к коротким прилагательным часто меняется написание. Если слово заканчивается на согласную после короткой гласной, согласная удваивается. Если на -y после согласной, y меняется на i.",
        ),
        table(
          ["Правило", "Примеры", "Когда не так"],
          [
            ["Удвоение согласной", "big → bigger, hot → hotter, thin → thinner, fat → fatter", "w, x, y не удваиваются: new → newer, slow → slower"],
            ["-y → -i + er", "easy → easier, happy → happier, heavy → heavier, funny → funnier", "после гласной y остаётся: grey → greyer"],
            ["-e + r", "nice → nicer, large → larger, safe → safer", "—"],
            ["Без изменений", "fast → faster, tall → taller, cheap → cheaper", "—"],
          ],
        ),
        note(
          "Удваиваем согласную только после короткой гласной: big → bigger, но cheap → cheaper (долгий звук /iː/).",
        ),
        list([
          "big → bigger: My room is bigger than yours.",
          "hot → hotter: Summer is hotter than spring.",
          "easy → easier: This test is easier than the last one.",
          "happy → happier: I'm happier today than yesterday.",
        ]),
        quiz(
          [
            q("Как пишется сравнительная степень слова big?", ["biger", "bigger", "more big", "bigest"], 1, "Удваиваем g: big → bigger."),
            q("Сравнительная степень слова easy.", ["easyer", "easier", "more easy", "easier than"], 1, "Y после согласной меняется на i: easy → easier."),
            q("July is ___ than April.", ["hoter", "hotter", "more hot", "hottest"], 1, "Hot → hotter (удвоение t)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши правильно",
          "write",
          "~3 мин",
          "Образуй сравнительную степень:\n1. big → ___\n2. hot → ___\n3. easy → ___\n4. happy → ___\n5. thin → ___\n6. heavy → ___\n7. nice → ___\n8. slow → ___",
          { answer: "1. bigger\n2. hotter\n3. easier\n4. happier\n5. thinner\n6. heavier\n7. nicer\n8. slower" },
        ),
        task(
          "check-1",
          "Найди орфографические ошибки",
          "check",
          "~2 мин",
          "Исправь ошибки в написании:\n1. biger\n2. hoter\n3. easyer\n4. happyer\n5. thiner",
          { answer: "1. bigger\n2. hotter\n3. easier\n4. happier\n5. thinner" },
        ),
        task(
          "speak-1",
          "Сравни вокруг себя",
          "speak",
          "~2 мин",
          "Придумай и скажи 4 предложения со словами bigger, hotter, easier и happier.",
          { audio: ["My room is bigger than yours.", "Summer is hotter than spring.", "This test is easier than the last one."] },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-05",
      title: "Сравниваем людей и вещи с than",
      summary: "Строим полные предложения-сравнения: My brother is taller than me. This bag is more expensive than that one.",
      blocks: [
        p(
          "Полное сравнение строится просто: подлежащее + be + сравнительная степень + than + второй объект. После than местоимение ставим в объектной форме: me, him, her, us, them.",
        ),
        table(
          ["Схема", "Пример", "Перевод"],
          [
            ["A is + -er + than + B", "My brother is taller than me.", "Мой брат выше меня."],
            ["A is + more … + than + B", "This bag is more expensive than that one.", "Эта сумка дороже той."],
            ["A is + better / worse + than + B", "This film is better than that one.", "Этот фильм лучше того."],
            ["Вопрос: Is A + -er + than + B?", "Is your room bigger than mine?", "Твоя комната больше моей?"],
            ["than + me / him / her / us / them", "She is taller than him.", "Она выше него."],
          ],
        ),
        note(
          "После than говорим me, him, her, us, them, а не I, he, she: taller than me (разговорный вариант) или taller than I am (более формальный).",
        ),
        list([
          "My sister is younger than me. — Моя сестра младше меня.",
          "This phone is more expensive than that one. — Этот телефон дороже того.",
          "Is your bike faster than mine? — Твой велосипед быстрее моего?",
        ]),
        quiz(
          [
            q("My brother is taller ___ me.", ["than", "then", "that", "as"], 0, "При сравнении используем than — «чем»."),
            q(
              "Выбери правильное сравнение двух сумок.",
              [
                "This bag is more expensive than that one.",
                "This bag is more expensive that that one.",
                "This bag is expensiver than that one.",
                "This bag is more expensive then that one.",
              ],
              0,
              "More expensive + than.",
            ),
            q("My sister is taller than ___. (разговорный вариант)", ["me", "I", "my", "mine"], 0, "В разговорной речи после than — объектное местоимение: than me."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь сравнения",
          "write",
          "~3 мин",
          "Составь предложения из слов:\n1. brother / my / taller / is / than / me\n2. this bag / expensive / more / is / than / that one\n3. is / your room / bigger / than / mine ?\n4. this film / better / is / than / that one",
          {
            answer:
              "1. My brother is taller than me.\n2. This bag is more expensive than that one.\n3. Is your room bigger than mine?\n4. This film is better than that one.",
          },
        ),
        task(
          "speak-1",
          "Сравни себя с другом",
          "speak",
          "~2 мин",
          "Сравни себя с другом или членом семьи: 3 предложения с -er / more и than.",
          { audio: ["My brother is taller than me.", "My sister is younger than me.", "This film is better than that one."] },
        ),
        task(
          "check-1",
          "Than или then?",
          "check",
          "~2 мин",
          "Вставь than или then:\n1. My sister is younger ___ me.\n2. First we went home, ___ we had dinner.\n3. This film is better ___ that one.\n4. Is your bike faster ___ mine?",
          { answer: "1. than\n2. then\n3. than\n4. than" },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-06",
      title: "Усиливаем сравнение: a bit и much",
      summary: "Говорим, насколько больше или меньше: This test is a bit easier. London is much bigger than my city.",
      blocks: [
        p(
          "Чтобы показать, что разница маленькая, перед сравнительной степенью ставим a bit — «немного». Если разница большая, ставим much или a lot — «намного, гораздо».",
        ),
        table(
          ["Усилитель", "Значение", "Пример"],
          [
            ["a bit", "немного", "This test is a bit easier than the last one."],
            ["much", "намного, гораздо", "London is much bigger than my city."],
            ["a lot", "намного, гораздо (разговорное)", "This bag is a lot heavier than that one."],
            ["much + more …", "намного более…", "This book is much more interesting than the film."],
            ["a bit + more …", "немного более…", "This room is a bit more comfortable."],
          ],
        ),
        note(
          "Much и a lot ставим только перед сравнительной степенью: much bigger, a lot more expensive. Не говори much big или a bit big — нужна сравнительная степень.",
        ),
        list([
          "This test is a bit easier than the last one. — Этот тест немного легче прошлого.",
          "London is much bigger than my city. — Лондон намного больше моего города.",
          "This book is much more interesting than the film. — Книга намного интереснее фильма.",
          "My bag is a bit heavier than yours. — Моя сумка немного тяжелее твоей.",
        ]),
        quiz(
          [
            q("Разница маленькая: This test is ___ easier than the last one.", ["a bit", "much", "a lot", "very"], 0, "Маленькая разница → a bit."),
            q("London is ___ bigger than my city. (разница большая)", ["a bit", "much", "very", "more"], 1, "Большая разница → much bigger."),
            q(
              "Выбери правильное предложение о книге и фильме.",
              [
                "This book is much more interesting than the film.",
                "This book is much interesting than the film.",
                "This book is a bit more interesting that the film.",
                "This book is very more interesting than the film.",
              ],
              0,
              "Much + more interesting + than.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Вставь a bit или much",
          "write",
          "~2 мин",
          "Вставь a bit или much:\n1. London is ___ bigger than my city. (очень большая разница)\n2. This test is ___ easier than the last one. (маленькая разница)\n3. This bag is ___ more expensive than that one. (большая разница)\n4. My room is ___ smaller than yours. (маленькая разница)",
          { answer: "1. much\n2. a bit\n3. much\n4. a bit" },
        ),
        task(
          "speak-1",
          "Сравни с a bit и much",
          "speak",
          "~2 мин",
          "Сравни 4 пары вещей: два сравнения с a bit (маленькая разница) и два с much (большая разница).",
          {
            audio: ["This test is a bit easier than the last one.", "London is much bigger than my city.", "This book is much more interesting than the film."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с a bit и much",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. London is much big than my city.\n2. This test is a bit easy than the last one.\n3. This book is very more interesting than the film.\n4. My bag is a lot heavier that yours.",
          {
            answer:
              "1. London is much bigger than my city.\n2. This test is a bit easier than the last one.\n3. This book is much more interesting than the film.\n4. My bag is a lot heavier than yours.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-07",
      title: "As…as и not as…as",
      summary: "Говорим, что предметы одинаковые или разные: My room is as big as yours. This book isn't as interesting as the film.",
      blocks: [
        p(
          "Чтобы сказать «такой же… как», используем as + прилагательное + as. Прилагательное стоит в обычной форме, без -er. Чтобы сказать «не такой… как», ставим not перед as…as.",
        ),
        table(
          ["Конструкция", "Значение", "Пример"],
          [
            ["as + прилагательное + as", "такой же… как", "My room is as big as yours."],
            ["not as + прилагательное + as", "не такой… как", "This book isn't as interesting as the film."],
            ["as + прилагательное + as", "такой же… как", "Today is as hot as yesterday."],
            ["not as + прилагательное + as", "не такой… как", "The metro isn't as expensive as a taxi."],
            ["the same as", "такой же, как", "My bag is the same size as yours."],
          ],
        ),
        note(
          "Между as и as прилагательное не меняется: as big as (не as bigger as). Not as…as = less…than: This book isn't as interesting as the film. = This book is less interesting than the film.",
        ),
        list([
          "My room is as big as yours. — Моя комната такая же большая, как твоя.",
          "This book isn't as interesting as the film. — Книга не такая интересная, как фильм.",
          "The metro isn't as expensive as a taxi. — Метро не такое дорогое, как такси.",
          "My phone is the same colour as yours. — Мой телефон такого же цвета, как твой.",
        ]),
        quiz(
          [
            q("My room is as ___ as yours.", ["big", "bigger", "biggest", "more big"], 0, "Между as…as прилагательное в обычной форме: as big as."),
            q("This book isn't as interesting ___ the film.", ["than", "as", "that", "then"], 1, "Конструкция not as…as: isn't as interesting as."),
            q(
              "«Книга не такая интересная, как фильм» — выбери перевод.",
              [
                "The book isn't as interesting as the film.",
                "The book isn't as interesting than the film.",
                "The book isn't more interesting as the film.",
                "The book is as interesting as the film.",
              ],
              0,
              "Not as + прилагательное + as.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Составь предложения с as…as",
          "write",
          "~3 мин",
          "Составь предложения:\n1. My room / big / yours. (as…as)\n2. This book / not / interesting / the film. (not as…as)\n3. The metro / not / expensive / a taxi. (not as…as)\n4. Today / hot / yesterday. (as…as)",
          {
            answer:
              "1. My room is as big as yours.\n2. This book isn't as interesting as the film.\n3. The metro isn't as expensive as a taxi.\n4. Today is as hot as yesterday.",
          },
        ),
        task(
          "speak-1",
          "Сравни с as…as",
          "speak",
          "~2 мин",
          "Скажи 2 предложения с as…as (что одинаковое) и 2 с not as…as (что разное) о своей комнате, телефоне, любимой еде или транспорте.",
          {
            audio: ["My room is as big as yours.", "This book isn't as interesting as the film.", "The metro isn't as expensive as a taxi."],
          },
        ),
        task(
          "check-1",
          "Найди ошибки с as…as",
          "check",
          "~3 мин",
          "Исправь ошибки:\n1. My room is as bigger as yours.\n2. This book isn't as interesting than the film.\n3. The metro isn't as expensive than a taxi.\n4. My phone is the same colour than yours.",
          {
            answer:
              "1. My room is as big as yours.\n2. This book isn't as interesting as the film.\n3. The metro isn't as expensive as a taxi.\n4. My phone is the same colour as yours.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-08",
      title: "Сравниваем города, транспорт и хобби",
      summary: "Рассказываем о городах, транспорте и хобби: The metro is faster than the bus. Summer is hotter than spring.",
      blocks: [
        p(
          "Сравнения помогают рассказать о городах, транспорте и хобби. Выбери 3–4 пары и скажи, чем они отличаются. Используй -er, more, a bit, much и as…as.",
        ),
        table(
          ["Тема", "Пример", "Перевод"],
          [
            ["Транспорт", "The metro is faster than the bus.", "Метро быстрее автобуса."],
            ["Транспорт", "A taxi is more expensive than the metro.", "Такси дороже метро."],
            ["Города", "The city is noisier than the village.", "Город шумнее деревни."],
            ["Времена года", "Summer is hotter than spring.", "Лето жарче весны."],
            ["Хобби", "Football is more exciting than chess.", "Футбол увлекательнее шахмат."],
            ["Хобби", "Reading is more relaxing than computer games.", "Чтение расслабляет больше, чем компьютерные игры."],
          ],
        ),
        note(
          "Слова-помощники: than (чем), a bit (немного), much (намного), as…as (такой же… как). Не забывай про артикль the с видами транспорта: the metro, the bus.",
        ),
        list([
          "The metro is faster than the bus. — Метро быстрее автобуса.",
          "The city is noisier than the village. — Город шумнее деревни.",
          "Summer is hotter than spring. — Лето жарче весны.",
          "Reading is more relaxing than computer games. — Чтение расслабляет больше, чем компьютерные игры.",
        ]),
        quiz(
          [
            q("The metro is ___ than the bus.", ["fast", "faster", "more fast", "fastest"], 1, "Fast → faster."),
            q("A taxi is ___ than the metro.", ["expensive", "more expensive", "expensiver", "most expensive"], 1, "Expensive → more expensive."),
            q("Summer is ___ than spring.", ["hot", "hotter", "hoter", "more hot"], 1, "Hot → hotter (удвоение t)."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сравни города, транспорт и хобби",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений: сравни транспорт (метро, автобус, такси, велосипед), города (город и деревня) и хобби (футбол и шахматы, чтение и компьютерные игры).",
          {
            answer:
              "Образец: The metro is faster than the bus. A taxi is more expensive than the metro. The city is noisier than the village. Summer is hotter than spring. Football is more exciting than chess. Reading is more relaxing than computer games.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о своём городе",
          "speak",
          "~2 мин",
          "Расскажи вслух о 4 сравнениях: транспорт, погода, твой город и любимое хобби.",
          { audio: ["The metro is faster than the bus.", "The city is noisier than the village.", "Summer is hotter than spring."] },
        ),
        task(
          "listen-1",
          "Послушай и ответь",
          "listen",
          "~2 мин",
          "Послушай предложения и ответь: 1) Что быстрее? 2) Что дороже? 3) Что расслабляет больше?",
          {
            audio: [
              "The metro is faster than the bus.",
              "A taxi is more expensive than the metro.",
              "Reading is more relaxing than computer games.",
            ],
            answer: "1. The metro.\n2. A taxi.\n3. Reading.",
          },
        ),
      ],
    },
    {
      itemId: "a2-compare-things-09",
      title: "Пишу сравнение двух вещей или людей",
      summary: "Собираем всё вместе: пишем 5–6 предложений, сравнивая две вещи или двух людей.",
      blocks: [
        p(
          "Сравнение двух вещей или людей — это 5–6 предложений. Сначала назови, что сравниваешь, потом используй -er / more / better / worse + than, a bit / much и as…as.",
        ),
        list(
          [
            "1) Назови два объекта: A bike and a car…",
            "2) Сравни по цене: A bike is cheaper than a car.",
            "3) Сравни по скорости: A car is faster than a bike.",
            "4) Сравни по удобству: A car is more comfortable in winter.",
            "5) Добавь a bit или much, если хочешь показать разницу.",
            "6) Закончи выводом: I think a bike is better for the city.",
          ],
          true,
        ),
        table(
          ["Сравнение", "Пример", "Перевод"],
          [
            ["Цена", "A bike is cheaper than a car.", "Велосипед дешевле машины."],
            ["Скорость", "A car is faster than a bike.", "Машина быстрее велосипеда."],
            ["Удобство", "A car is more comfortable in winter.", "Машина удобнее зимой."],
            ["Разница", "A car is much more expensive than a bike.", "Машина намного дороже велосипеда."],
            ["Вывод", "I think a bike is better for the city.", "Я думаю, велосипед лучше для города."],
          ],
        ),
        note(
          "Полезные связки: but (но), because (потому что), I think… (я думаю…). Например: A bike is cheaper than a car, but a car is faster.",
        ),
        quiz(
          [
            q(
              "Какое предложение правильно сравнивает велосипед и машину?",
              ["A bike is cheaper than a car.", "A bike is more cheap than a car.", "A bike is cheaper that a car.", "A bike is cheap than a car."],
              0,
              "Cheap → cheaper + than.",
            ),
            q("A car is ___ comfortable than a bike in winter.", ["more", "most", "much", "very"], 0, "Comfortable — длинное прилагательное → more comfortable than."),
            q("A car is much more expensive ___ a bike.", ["than", "then", "as", "that"], 0, "После сравнительной степени — than."),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши сравнение",
          "write",
          "~5 мин",
          "Напиши 5–6 предложений, сравнивая две вещи или двух людей (например, велосипед и машину, лето и зиму, себя и друга). Используй -er, more, than, a bit / much и as…as. Затем проверь себя: нет ли more перед коротким прилагательным, везде ли стоит than и нет ли -er между as…as.",
          {
            answer:
              "Образец: A bike is cheaper than a car. A car is faster than a bike. A car is more comfortable in winter. A car is much more expensive than a bike. A bike is as safe as a car in the city. I think a bike is better for short trips.",
          },
        ),
        task(
          "teacher-1",
          "Проверь сравнение с преподавателем",
          "teacher",
          "~5 мин",
          "Покажи текст преподавателю. Обсудите: правильно ли образованы сравнительные степени, везде ли стоит than и нет ли лишних more.",
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~2 мин за подход",
          "Через день перескажи своё сравнение вслух по памяти. Через 3 дня напиши сравнение другой пары вещей.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
  ],
};
