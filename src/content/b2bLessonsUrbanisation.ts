// Урок B2.2 · Тема «Урбанизация и комфортная среда» (urbanisation).
// Раздел на каждый пункт чек-листа: теория блоками, мини-тест и практика.

import { list, note, p, q, quiz, table, task } from "./courseTypes";
import type { CourseLesson } from "./courseTypes";

export const URBANISATION_LESSON: CourseLesson = {
  slug: "urbanisation",
  title: "Урбанизация и комфортная среда",
  subtitle:
    "Обсуждаем рост городов и проблемы мегаполисов, транспорт и жильё, общественные пространства и зелёные зоны — учимся описывать городские проекты и предлагать решения.",
  sections: [
    {
      itemId: "b2b-urbanisation-01",
      title: "Причины и последствия урбанизации",
      summary:
        "Называем причины, по которым люди переезжают в города, и последствия быстрого роста городов.",
      blocks: [
        p(
          "Urbanisation (урбанизация) — это рост доли городского населения и расширение городов. Люди переезжают в города в поисках работы и лучшей жизни (in search of work / a better life), из-за лучшего образования, медицины и услуг. Города растут, и появляются мегаполисы (megacities) — города с населением более десяти миллионов человек; крупный город называют metropolis. Последствия урбанизации неоднозначны: с одной стороны, растут возможности и уровень жизни, с другой — перегружается инфраструктура, не хватает жилья, появляются пробки, загрязнение и перенаселённость (overcrowding).",
        ),
        table(
          ["Причины", "Последствия «+»", "Последствия «−»"],
          [
            {
              cells: ["in search of work and better services", "more jobs and higher incomes", "housing shortages and rising rents"],
              audio: ["People move to cities in search of work and better services."],
            },
            {
              cells: ["better education and healthcare", "more cultural and leisure opportunities", "overcrowded schools and hospitals"],
              audio: ["Cities offer better education and healthcare, but schools and hospitals become overcrowded."],
            },
            {
              cells: ["rural exodus: leaving villages and small towns", "new ideas and innovation", "traffic congestion and air pollution"],
              audio: ["The rural exodus leaves some villages almost empty, while cities suffer from traffic congestion."],
            },
            {
              cells: ["migration from other regions and countries", "a more diverse, multicultural society", "loss of green spaces and urban sprawl"],
              audio: ["Migration makes cities more diverse, but urban sprawl destroys green spaces."],
            },
          ],
        ),
        note(
          "Urbanisation, urban, suburban, rural, outskirts — слова, которые часто путают. Urban — городской (urban planning, urban life), rural — сельский (rural areas). Suburb — пригород (в BrE чаще the suburbs), suburban — пригородный. Outskirts — окраины города: on the outskirts of the city. Не говори «in suburb» — только in the suburbs или in a suburb of London.",
        ),
        list([
          "People move to cities in search of work and better services.",
          "As a result, cities are growing rapidly and new megacities appear.",
          "Urbanisation creates both opportunities and serious challenges.",
          "Overcrowding, high rents and traffic congestion are common problems of fast-growing cities.",
          "The rural exodus leaves some villages almost empty.",
        ]),
        quiz(
          [
            q(
              "В докладе о росте городов сказано: «___ happens when more and more people leave the countryside and move to cities». Какое слово называет этот процесс?",
              ["Migration", "Urbanisation", "Gentrification", "Congestion"],
              1,
              "Urbanisation — рост доли городского населения и процесс переезда людей в города. Gentrification — облагораживание района, congestion — пробки.",
            ),
            q(
              "В статье о больших городах: «Tokyo, Delhi and Shanghai are often called ___ because each has more than ten million inhabitants». Какое слово точнее всего заполнит пропуск?",
              ["villages", "amenities", "megacities", "suburbs"],
              2,
              "Megacity — город с населением свыше примерно десяти миллионов человек.",
            ),
            q(
              "В эссе о причинах переезда в город: «Many families move to the city ___ better schools and jobs». Какой вариант грамматически правильный?",
              ["in search of", "in search for", "in searching of", "search of"],
              0,
              "Устойчивое выражение in search of + существительное — «в поисках чего-либо».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Причины и последствия урбанизации",
          "write",
          "~2 мин",
          "Распредели фразы на две группы: причины переезда в город (П) и последствия быстрого роста городов (С).\n1. better-paid jobs\n2. overcrowded schools and hospitals\n3. higher rents and a housing shortage\n4. better access to healthcare\n5. traffic congestion and air pollution\n6. a chance to get a good education",
          {
            answer: "Причины: 1, 4, 6. Последствия: 2, 3, 5.",
          },
        ),
        task(
          "speak-1",
          "Почему люди переезжают в города",
          "speak",
          "~2 мин",
          "Объясни вслух, почему люди переезжают из деревень в большие города, и назови два положительных и два отрицательных последствия урбанизации. Используй in search of, as a result, overcrowding, infrastructure, megacity.",
          {
            audio: [
              "Many people move to cities in search of work and better services.",
              "As a result, cities are growing rapidly and need more infrastructure.",
              "On the one hand, cities offer more opportunities; on the other hand, they suffer from overcrowding and traffic congestion.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в словах об урбанизации",
          "check",
          "~2 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. On the outskirts the city there are many new houses.\n2. People move to big cities in search for a better life.\n3. Overcrowd in schools and hospitals is a common problem.\n4. Tokyo and Delhi are two of the biggest metropolis in the world.",
          {
            answer:
              "1. On the outskirts of the city there are many new houses.\n2. People move to big cities in search of a better life.\n3. Overcrowding in schools and hospitals is a common problem.\n4. Tokyo and Delhi are two of the biggest megacities in the world.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-02",
      title: "Проблемы больших городов: пробки, жильё, шум, экология",
      summary:
        "Учимся описывать главные проблемы больших городов: пробки, нехватку жилья, шум, мусор и загрязнение воздуха.",
      blocks: [
        p(
          "У больших городов свои болезни. Транспорт: congestion (заторы), traffic jams, smog, exhaust fumes. Жильё: a housing crisis, a housing shortage, soaring rents, affordable housing. Шум и экология: noise pollution, air pollution, poor air quality, litter, waste management. Перенаселённость: overcrowding, high population density, a lack of public space and green spaces. Говоря о проблемах, важно называть их последствия: Overcrowded streets slow down traffic and make air quality worse; soaring rents force young families to move to the outskirts.",
        ),
        table(
          ["Проблема", "Английские сочетания", "Пример"],
          [
            {
              cells: ["Пробки", "traffic congestion, traffic jams, rush hour, to get stuck in traffic", "Traffic congestion is worst during rush hour, when commuters head to work."],
              audio: ["Traffic congestion is worst during rush hour, when commuters head to work."],
            },
            {
              cells: ["Жильё", "housing crisis, housing shortage, soaring rents, affordable housing", "Soaring rents and a housing shortage have led to a housing crisis in many capitals."],
              audio: ["Soaring rents and a housing shortage have led to a housing crisis in many capitals."],
            },
            {
              cells: ["Шум", "noise pollution, noisy, to complain about noise", "Residents complain about noise pollution from the ring road near their homes."],
              audio: ["Residents complain about noise pollution from the ring road near their homes."],
            },
            {
              cells: ["Воздух", "air pollution, air quality, exhaust fumes, smog", "Heavy traffic lowers air quality and covers the city in smog on hot days."],
              audio: ["Heavy traffic lowers air quality and covers the city in smog on hot days."],
            },
            {
              cells: ["Перенаселённость", "overcrowding, population density, overcrowded", "Overcrowding in schools and on public transport makes daily life stressful."],
              audio: ["Overcrowding in schools and on public transport makes daily life stressful."],
            },
            {
              cells: ["Мусор", "litter, rubbish, waste management, recycling", "Better waste management and recycling could reduce the mountains of rubbish."],
              audio: ["Better waste management and recycling could reduce the mountains of rubbish."],
            },
          ],
        ),
        note(
          "Слово pollution неисчисляемое: air pollution, noise pollution (без артикля a). Запомни: to be crowded with (переполненный чем-то), overcrowded (перенаселённый, битком набитый), congested (о дорогах: загруженный). Жильё — housing (неисчисляемое): affordable housing, a housing crisis. Rent — арендная плата (to pay the rent); to rent a flat — снимать квартиру.",
        ),
        list([
          "Overcrowded streets, high rents, noise pollution and a lack of green spaces are common problems of big cities.",
          "During rush hour, commuters can easily get stuck in traffic for an hour.",
          "The city is facing a serious housing crisis: rents have doubled in five years.",
          "Poor air quality and smog seriously affect people's health.",
          "Residents often complain about noise pollution and litter in their neighbourhoods.",
        ]),
        quiz(
          [
            q(
              "В статье о большом городе: «During the morning ___, commuters can spend an hour in traffic just to reach the centre». Какое слово точнее всего заполнит пропуск?",
              ["green belt", "skyline", "green space", "rush hour"],
              3,
              "Rush hour — час пик, время, когда люди едут на работу и с работы.",
            ),
            q(
              "В жалобе жителей: «We want cleaner air; the ___ from heavy traffic makes it hard to breathe». Выбери слово, которое называет выхлопные газы.",
              ["affordable housing", "noise pollution", "exhaust fumes", "waste management"],
              2,
              "Exhaust fumes — выхлопные газы. Остальные варианты относятся к другим городским проблемам.",
            ),
            q(
              "В новостях: «Soaring rents and a shortage of flats have caused a real ___ crisis in the capital». Какое слово завершит устойчивое сочетание?",
              ["house", "home", "building", "housing"],
              3,
              "Housing crisis — жилищный кризис; housing здесь — неисчисляемое существительное «жильё».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Опиши городские проблемы",
          "write",
          "~3 мин",
          "Впиши подходящее слово: congestion, housing, noise, air, overcrowding, waste. При необходимости меняй форму.\n1. ___ pollution from the motorway keeps residents awake at night.\n2. The city has a serious ___ crisis: young families cannot afford a flat.\n3. Traffic ___ is worst during the morning rush hour.\n4. ___ management in our district is poor: there are not enough recycling bins.\n5. ___ in schools makes it difficult for teachers to give each child enough attention.\n6. Poor ___ quality causes health problems, especially for children and the elderly.",
          {
            answer:
              "1. Noise\n2. housing\n3. congestion\n4. Waste\n5. Overcrowding\n6. air",
          },
        ),
        task(
          "speak-1",
          "Проблемы моего города",
          "speak",
          "~2 мин",
          "Опиши две-три главные проблемы твоего города (или самого большого города страны) и их последствия. Используй traffic congestion, housing crisis, noise pollution, air quality, overcrowding, to complain about.",
          {
            audio: [
              "The biggest problem in my city is traffic congestion, especially during rush hour.",
              "Rising rents have led to a housing crisis for young families.",
              "Residents often complain about noise pollution and litter in the centre.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании городских проблем",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. There is a lot of traffic jams in the centre during rush hour.\n2. Many young families cannot find an affordable house in the city.\n3. The air quality in the centre is very poor because of the smog and exhausts fumes.\n4. Noise pollutions from the ring road is a serious problem.",
          {
            answer:
              "1. There are a lot of traffic jams in the centre during rush hour. (или There is a lot of traffic…)\n2. Many young families cannot find affordable housing in the city. (или …an affordable flat…)\n3. The air quality in the centre is very poor because of the smog and exhaust fumes.\n4. Noise pollution from the ring road is a serious problem.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-03",
      title: "Комфортная городская среда: парки, общественные пространства, инфраструктура",
      summary:
        "Учимся говорить о том, из чего складывается комфортная городская среда: парки, общественные пространства, инфраструктура и удобства.",
      blocks: [
        p(
          "Комфортная городская среда (a liveable city) — это не только дома и дороги. Её создают public spaces (общественные пространства): площади, набережные, парки, пешеходные зоны (pedestrian zones). Green spaces (озеленённые территории) — парки, скверы, деревья, газоны, зелёные крыши — очищают воздух и дают место для отдыха. Infrastructure (инфраструктура) включает транспорт, дороги, водопровод, освещение, интернет. Amenities (удобства, объекты инфраструктуры) — это магазины, школы, поликлиники, спортзалы, библиотеки, кафе рядом с домом. Хорошая среда ещё и walkable: до всего можно дойти пешком.",
        ),
        table(
          ["Элемент среды", "Английские сочетания", "Пример"],
          [
            {
              cells: ["Общественные пространства", "public space, square, embankment, pedestrian zone", "Well-designed public spaces bring people together and make a city liveable."],
              audio: ["Well-designed public spaces bring people together and make a city liveable."],
            },
            {
              cells: ["Зелёные зоны", "green space, park, green roof, to plant trees", "Green spaces improve air quality and give residents a place to relax."],
              audio: ["Green spaces improve air quality and give residents a place to relax."],
            },
            {
              cells: ["Инфраструктура", "infrastructure, transport links, street lighting", "The city needs to invest in infrastructure before building new districts."],
              audio: ["The city needs to invest in infrastructure before building new districts."],
            },
            {
              cells: ["Удобства рядом", "local amenities, community centre, within walking distance", "Families want housing close to schools, shops and other local amenities."],
              audio: ["Families want housing close to schools, shops and other local amenities."],
            },
            {
              cells: ["Пешеходность", "walkable, pedestrian-friendly, pedestrian zone", "A walkable neighbourhood with wide pavements is safer for children and the elderly."],
              audio: ["A walkable neighbourhood with wide pavements is safer for children and the elderly."],
            },
            {
              cells: ["Уход и чистота", "well-maintained, clean, safe, street lighting", "Well-lit streets and tidy parks make people feel safe after dark."],
              audio: ["Well-lit streets and tidy parks make people feel safe after dark."],
            },
          ],
        ),
        note(
          "Community centre (BrE) — общественный центр, место для кружков, встреч и занятий; не путай с city centre (центр города). Amenities — обычно во множественном числе: local amenities, leisure amenities; в единственном числе amenity почти не употребляется. Walkable — «по которому можно ходить пешком»: a walkable neighbourhood; within walking distance — в шаговой доступности.",
        ),
        list([
          "Well-designed public spaces make a city comfortable to live in.",
          "A new park, which was designed by local architects, will be opened next year.",
          "Green spaces are essential for clean air and physical exercise.",
          "Families want affordable housing close to schools, shops and other local amenities.",
          "Safe cycle paths and wide pavements make a city more liveable.",
          "Well-lit streets and tidy parks make people feel safe after dark.",
        ]),
        quiz(
          [
            q(
              "В проекте благоустройства сказано: «New ___ spaces, such as parks and squares, will be created in every district». Какое слово точнее всего заполнит пропуск?",
              ["hidden", "public", "private", "personal"],
              1,
              "Public spaces — общественные пространства, открытые для всех.",
            ),
            q(
              "В статье о комфортном городе: «Young families prefer neighbourhoods with shops, schools and other local ___ within walking distance». Выбери слово, которое значит «объекты инфраструктуры, удобства».",
              ["amenities", "congestion", "sprawl", "outskirts"],
              0,
              "Amenities — объекты инфраструктуры и удобства рядом с жильём: магазины, школы, спортзалы.",
            ),
            q(
              "В презентации проекта: «A new park, ___ was designed by local architects, will be opened next year». Выбери правильное относительное местоимение.",
              ["whose", "which", "who", "what"],
              1,
              "Неодушевлённый предмет (a new park) вводится местоимением which. Who — для людей, whose — притяжательное «чей».",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Из чего состоит комфортный город",
          "write",
          "~3 мин",
          "Впиши подходящее слово: infrastructure, amenities, public space, green space, pedestrian zone, walkable. При необходимости меняй форму и добавляй артикль.\n1. A good city must have safe, well-lit ___: roads, public transport, water and internet.\n2. The old market square has been turned into a beautiful ___, where everyone can walk.\n3. Our district needs more ___: every street should have trees and a small park.\n4. The town centre is now a ___ zone, so cars are not allowed there.\n5. I like living here because the area is ___: all shops are within ten minutes on foot.\n6. Local ___ include a library, a swimming pool and several supermarkets.",
          {
            answer:
              "1. infrastructure\n2. public space\n3. green spaces\n4. pedestrian\n5. walkable\n6. amenities",
          },
        ),
        task(
          "speak-1",
          "Идеальный район",
          "speak",
          "~2 мин",
          "Опиши вслух, каким должен быть комфортный район города. Назови минимум пять элементов: общественные пространства, зелёные зоны, инфраструктура, удобства, пешеходная доступность.",
          {
            audio: [
              "In a liveable neighbourhood, I would like to see more green spaces and public spaces.",
              "Well-designed public spaces bring people together and improve quality of life.",
              "A walkable neighbourhood with local amenities makes daily life easier.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании городской среды",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The city has a good transport infrastructures.\n2. There are not enough green spaces in the centre of city.\n3. We live in a very walkable area: shops and schools are within walking distances.\n4. A new park, who was designed by a famous architect, was opened last week.",
          {
            answer:
              "1. The city has a good transport infrastructure.\n2. There are not enough green spaces in the city centre.\n3. We live in a very walkable area: shops and schools are within walking distance.\n4. A new park, which was designed by a famous architect, was opened last week.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-04",
      title: "Общественный транспорт и городская мобильность",
      summary:
        "Осваиваем лексику об общественном транспорте, пробках и способах сделать город удобнее для передвижения.",
      blocks: [
        p(
          "Городская мобильность — это то, как люди перемещаются по городу. Основные понятия: commuter (человек, который ежедневно ездит на работу), the daily commute, rush hour, a well-connected area, transport hub, journey time. Способы передвижения: public transport (автобусы, трамваи, метро), car sharing (каршеринг), bike-sharing, cycle paths, pedestrian zones, car-free zones. Проблемы: congestion, traffic jams, overcrowded buses, parking. Решения: to invest in public transport, to ease congestion with a congestion charge, to pedestrianise the centre, to create safe cycle paths, to make public transport more affordable.",
        ),
        table(
          ["Понятие", "Английские сочетания", "Пример"],
          [
            {
              cells: ["Пассажир и дорога", "commuter, daily commute, journey time, rush hour", "Every morning, thousands of commuters crowd onto trains heading for the capital."],
              audio: ["Every morning, thousands of commuters crowd onto trains heading for the capital."],
            },
            {
              cells: ["Общественный транспорт", "public transport, a transport hub, a well-connected area", "The new district is well-connected: the metro takes you to the centre in fifteen minutes."],
              audio: ["The new district is well-connected: the metro takes you to the centre in fifteen minutes."],
            },
            {
              cells: ["Велосипед и пешеходы", "cycle path, bike-sharing, pedestrian zone, car-free zone", "A network of safe cycle paths would encourage more people to leave their cars at home."],
              audio: ["A network of safe cycle paths would encourage more people to leave their cars at home."],
            },
            {
              cells: ["Совместное использование", "car sharing, car club, bike-sharing scheme", "Car sharing schemes may reduce the number of private cars on city streets."],
              audio: ["Car sharing schemes may reduce the number of private cars on city streets."],
            },
            {
              cells: ["Пробки и плата", "congestion, congestion charge, to ease congestion", "London introduced a congestion charge to reduce traffic in the city centre."],
              audio: ["London introduced a congestion charge to reduce traffic in the city centre."],
            },
            {
              cells: ["Решения", "to pedestrianise, to invest in public transport, to encourage cycling", "The council plans to pedestrianise the main street and plant trees along it."],
              audio: ["The council plans to pedestrianise the main street and plant trees along it."],
            },
          ],
        ),
        note(
          "Commute — глагол «ездить на работу» и существительное «дорога на работу»: I commute to the centre by train; a two-hour commute. Commuter — человек, который совершает такую поездку. Не говори «traffic jam is» — используйте a traffic jam или traffic congestion (неисчисляемое). To ease congestion — разгрузить дороги; to pedestrianise — закрыть улицу для машин.",
        ),
        list([
          "A reliable public transport system is the backbone of a sustainable city.",
          "A network of safe cycle paths encourages people to leave their cars at home.",
          "Car sharing schemes may reduce the number of private cars on city streets.",
          "London introduced a congestion charge to reduce traffic in the city centre.",
          "The council plans to pedestrianise the main street and plant trees along it.",
          "The new district is well-connected: the metro takes you to the centre in fifteen minutes.",
        ]),
        quiz(
          [
            q(
              "В статье о транспорте: «A ___ commutes to the city centre by train every morning, spending nearly two hours on the road». Какое слово точнее всего заполнит пропуск?",
              ["cyclist", "resident", "commuter", "pedestrian"],
              2,
              "Commuter — человек, который регулярно ездит на работу из пригорода или другого района. Pedestrian — пешеход, cyclist — велосипедист.",
            ),
            q(
              "В новостях города: «The council plans to ___ the main street, so that cars can no longer drive through the centre». Какой глагол значит «сделать пешеходным»?",
              ["pedestrianise", "gentrify", "irrigate", "pave"],
              0,
              "To pedestrianise — сделать улицу пешеходной, закрыть её для транспорта.",
            ),
            q(
              "В презентации проекта: «A ___ charge was introduced to reduce the number of cars in the city centre». Какое слово завершит название платы за въезд в центр?",
              ["population", "infrastructure", "sprawl", "congestion"],
              3,
              "Congestion charge — плата за въезд в центр для борьбы с пробками.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Транспорт: вставь слово",
          "write",
          "~3 мин",
          "Впиши подходящее слово: commute, congestion, cycle path, well-connected, pedestrian, invest. При необходимости меняй форму слова.\n1. My daily ___ takes about forty minutes each way.\n2. The city is very ___: you can get anywhere by metro or bus.\n3. Our street has become a ___ zone, and it is much quieter now.\n4. A new ___ will connect the school with the sports centre, so children can ride their bikes safely.\n5. Traffic ___ is worse on Fridays, when everyone leaves the office at the same time.\n6. We should ___ more in public transport: more lines, newer buses and cheaper tickets.",
          {
            answer:
              "1. commute\n2. well-connected\n3. pedestrian\n4. cycle path\n5. congestion\n6. invest",
          },
        ),
        task(
          "speak-1",
          "Как сделать город удобнее для передвижения",
          "speak",
          "~2 мин",
          "Предложи три меры, которые улучшат транспорт в твоём городе. Используй should, to invest in, to ease congestion, to pedestrianise, cycle paths, car sharing.",
          {
            audio: [
              "The city should invest in public transport to make it more reliable.",
              "A congestion charge could ease congestion in the city centre.",
              "If the council pedestrianised the main street, more people would walk and shop locally.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в рассказе о транспорте",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My father is a commuter: he commutes to work with train every day.\n2. The city is well-connect to the airport by a new express train.\n3. A traffic congestion is the biggest problem in our district.\n4. To ease the congestion, the city introduced a charge for entering the centre.",
          {
            answer:
              "1. My father is a commuter: he commutes to work by train every day.\n2. The city is well-connected to the airport by a new express train.\n3. Traffic congestion is the biggest problem in our district.\n4. To ease congestion, the city introduced a congestion charge.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-05",
      title: "Пассив и относительные придаточные в описании городских проектов",
      summary:
        "Учимся описывать городские проекты с помощью пассивного залога и относительных придаточных предложений.",
      blocks: [
        p(
          "Описания городских проектов звучат убедительно, когда в них используются пассив и относительные придаточные. Пассив: A new park will be opened next year. The old factory has been converted into a cultural centre. The district is being redesigned to make it greener. Относительные придаточные: which / that — для предметов и мест (a park which was designed by local architects), where — для мест (a district where young families want to live), whose — «чей» (residents whose homes were renovated), who — для людей (architects who designed the project). Запятые нужны, если информация дополнительная: The new park, which was designed by a local architect, will be opened next year.",
        ),
        table(
          ["Конструкция", "Функция", "Пример"],
          [
            {
              cells: ["is / are being + V3", "проект в процессе", "The old industrial area is being turned into a public park."],
              audio: ["The old industrial area is being turned into a public park."],
            },
            {
              cells: ["will be / has been + V3", "результат или будущее", "A new transport hub will be opened next year."],
              audio: ["A new transport hub will be opened next year."],
            },
            {
              cells: ["which / that + глагол", "предмет или место", "The park which was designed by local architects will open next month."],
              audio: ["The park which was designed by local architects will open next month."],
            },
            {
              cells: ["where + подлежащее + глагол", "место", "The district where I live has changed a lot over the last ten years."],
              audio: ["The district where I live has changed a lot over the last ten years."],
            },
            {
              cells: ["who + глагол", "человек", "Architects who worked on the project won a national award."],
              audio: ["Architects who worked on the project won a national award."],
            },
            {
              cells: ["whose + существительное", "принадлежность", "Residents whose homes were renovated paid nothing."],
              audio: ["Residents whose homes were renovated paid nothing."],
            },
          ],
        ),
        note(
          "В определительном придаточном с which / that / who глагол согласуется с тем словом, к которому относится придаточное: The park which was designed…; The houses which were built…; The people who live…. Со словом where глагол уже не нужен: the square where we met (не where we met there). С whose артикль не ставится: residents whose homes… (не whose the homes).",
        ),
        list([
          "A new park, which was designed by local architects, will be opened next year.",
          "The old factory, which had stood empty for ten years, has been turned into an arts centre.",
          "The district where we live is being redesigned to make it greener.",
          "Residents whose homes were renovated paid nothing.",
          "A new transport hub, which will connect the airport and the city centre, is being built now.",
          "The square where the market used to be has become a pedestrian zone.",
        ]),
        quiz(
          [
            q(
              "В презентации проекта: «A new park, which ___ by local architects, will be opened next year». Выбери правильную пассивную форму.",
              ["was design", "has designing", "was designed", "designed"],
              2,
              "Пассив в Past Simple: was + V3 (was designed). Which — подлежащее придаточного, поэтому нужен глагол в пассиве.",
            ),
            q(
              "В описании района: «The district ___ I live has changed a lot over the last ten years». Выбери правильное относительное слово.",
              ["which", "who", "whose", "where"],
              3,
              "Where заменяет «в котором» (in which); после where не нужно добавлять предлог или «there».",
            ),
            q(
              "В статье о жителях: «Residents ___ homes were renovated paid nothing». Какое относительное местоимение выражает принадлежность?",
              ["where", "whose", "who", "which"],
              1,
              "Whose homes — «чьи дома»: притяжательное относительное местоимение.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Соедини два предложения в одно",
          "write",
          "~4 мин",
          "Соедини пары предложений с помощью which, who, where или whose.\n1. A new park will be opened next year. It was designed by local architects. → A new park, …\n2. The old factory has become an arts centre. It stood empty for ten years. → …\n3. This is the district. Young families want to live there. → …\n4. Some residents have received money. Their homes were damaged by the flood. → …\n5. Architects have won an award. They worked on the project. → …",
          {
            answer:
              "1. A new park, which was designed by local architects, will be opened next year.\n2. The old factory, which had stood empty for ten years, has become an arts centre.\n3. This is the district where young families want to live.\n4. Residents whose homes were damaged by the flood have received money.\n5. Architects who worked on the project have won an award.",
          },
        ),
        task(
          "speak-1",
          "Опиши городской проект",
          "speak",
          "~2 мин",
          "Опиши вслух один городской проект (новый парк, станцию метро, набережную, спорткомплекс), используя пассив и относительные придаточные. Ответь на вопросы: что построили или построят, кто автор проекта, где он находится, как он изменит район?",
          {
            audio: [
              "A new sports centre, which was designed by a young local architect, is being built near our school.",
              "The old factory where my grandfather used to work has been turned into a museum.",
              "Residents whose homes were renovated say that the area has become much quieter.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в описании проектов",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The new bridge, which was build last year, connects two districts.\n2. The square who we met yesterday is going to become a green space.\n3. Residents whose their houses were renovated paid nothing.\n4. A new park is being build next to the river.",
          {
            answer:
              "1. The new bridge, which was built last year, connects two districts.\n2. The square where we met yesterday is going to become a green space.\n3. Residents whose houses were renovated paid nothing.\n4. A new park is being built next to the river.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-06",
      title: "Мегаполис, небольшой город или пригород: сравниваем",
      summary:
        "Учимся сравнивать жизнь в мегаполисе, небольшом городе и пригороде, используя сравнения и связки.",
      blocks: [
        p(
          "Жизнь в мегаполисе, небольшом городе и пригороде (the suburbs) сильно различается. В мегаполисе больше возможностей (job opportunities, entertainment, public transport), но выше темп жизни, дороже жильё и больше загрязнения. В пригороде тише и безопаснее, больше зелени, но commuters проводят часы в дороге, а без машины трудно обойтись. В небольшом городе всё рядом (within walking distance), но меньше работы и развлечений. Для сравнения используем: compared with, in contrast to, whereas / while, unlike, the more… the more…, not as… as, far more / much less, on the one hand… on the other hand.",
        ),
        table(
          ["Параметр", "Мегаполис", "Пригород / небольшой город"],
          [
            {
              cells: ["Работа и карьера", "more job opportunities, a bigger labour market", "fewer jobs, lower salaries"],
              audio: ["In the city there are more job opportunities, whereas in a small town there are fewer jobs."],
            },
            {
              cells: ["Жильё", "soaring rents, small flats", "more affordable housing, bigger houses"],
              audio: ["Rents are higher in the city, while housing is more affordable in the suburbs."],
            },
            {
              cells: ["Транспорт", "well-connected, public transport, congestion", "car-dependent, a long daily commute"],
              audio: ["The city is well-connected, but commuters in the suburbs have a long daily commute."],
            },
            {
              cells: ["Среда", "bustling, diverse, vibrant; smog and noise pollution", "quieter, leafier, safer; less entertainment"],
              audio: ["The city is bustling and vibrant, whereas the suburbs are quieter and leafier."],
            },
            {
              cells: ["Стоимость жизни", "a high cost of living", "a lower cost of living"],
              audio: ["The cost of living in the capital is much higher than in the provinces."],
            },
            {
              cells: ["Образ жизни", "a fast pace of life, more anonymity", "a slower pace of life, a close-knit community"],
              audio: ["In a small town, people enjoy a slower pace of life and a close-knit community."],
            },
          ],
        ),
        note(
          "Сравнивая, следи за параллельной структурой: In the city there are more opportunities, whereas in the suburbs there are fewer jobs. Не говори «more better» или «more cheaper» — у сравнительных прилагательных не бывает more: better, cheaper, safer, bigger. Слово the suburbs всегда с артиклем the и во множественном числе: I live in the suburbs; in a suburb of London.",
        ),
        list([
          "Living in the suburbs is quieter and cheaper, but you depend on your car.",
          "In the city centre there are far more opportunities for work and entertainment than in a small town.",
          "Compared with a megacity, a small town is much safer and friendlier.",
          "The cost of living in the capital is much higher than in the provinces.",
          "On the one hand, life in the suburbs is peaceful; on the other hand, it can be boring for young people.",
          "The bigger the city, the harder it is to find affordable housing.",
        ]),
        quiz(
          [
            q(
              "В эссе о жизни в городе и пригороде: «Living in the suburbs is quieter and ___, but you depend on your car». Выбери грамматически правильную сравнительную форму.",
              ["cheaper", "more cheap", "more cheaper", "cheapest"],
              0,
              "Cheap — короткое прилагательное: сравнительная степень cheaper. More с ним не употребляется.",
            ),
            q(
              "В сочинении: «The ___ the city, the harder it is to find affordable housing». Какая форма нужна в конструкции the…, the…?",
              ["more big", "bigger", "big", "biggest"],
              1,
              "Конструкция the + сравнительная степень, the + сравнительная степень: The bigger the city, the harder…",
            ),
            q(
              "В статье о пригородах: «Many people move to ___ because they want a garden and fresh air». Какой вариант грамматически правильный?",
              ["a suburbs", "suburbs of", "the suburbs", "suburb"],
              2,
              "The suburbs — пригородная зона (всегда с the и во множественном числе). In a suburb of London — в одном из пригородов Лондона.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Сравни мегаполис и пригород",
          "write",
          "~4 мин",
          "Составь сравнительные предложения по образцу: The city has more opportunities. → In the city there are more opportunities, whereas in the suburbs there are fewer opportunities.\n1. The city has more job opportunities. →\n2. The suburbs are quieter and safer. →\n3. The city is better connected. →\n4. The cost of living in the city is higher. →\n5. In the city, life is more stressful. →",
          {
            answer:
              "1. In the city there are more job opportunities, whereas in the suburbs there are fewer opportunities.\n2. The suburbs are quieter and safer, whereas the city is noisier and more dangerous.\n3. The city is better connected than the suburbs.\n4. The cost of living in the city is higher than in the suburbs.\n5. In the city, life is more stressful, while in the suburbs it is calmer / slower.",
          },
        ),
        task(
          "speak-1",
          "Где лучше жить?",
          "speak",
          "~2 мин",
          "Расскажи вслух, где тебе больше нравится жить: в мегаполисе, небольшом городе или пригороде. Сравни как минимум три параметра: работа, жильё, транспорт, среда, стоимость жизни. Используй whereas, compared with, on the one hand… on the other hand.",
          {
            audio: [
              "I would prefer to live in a small town, whereas my brother wants to live in a megacity.",
              "Compared with the suburbs, the city offers more job opportunities and entertainment.",
              "On the one hand, life in the suburbs is quieter; on the other hand, you depend on your car.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в сравнении",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. My city is more cheaper than the capital.\n2. Life in the suburbs is more quiet than in the centre.\n3. In the big city there are more opportunity for young people.\n4. The bigger the city, the harder is it to find affordable housing.",
          {
            answer:
              "1. My city is cheaper than the capital.\n2. Life in the suburbs is quieter than in the centre.\n3. In the big city there are more opportunities for young people.\n4. The bigger the city, the harder it is to find affordable housing.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-07",
      title: "Предлагаем решения городских проблем с should, could и need to",
      summary:
        "Учимся предлагать решения городских проблем, используя should, could, need to и другие конструкции.",
      blocks: [
        p(
          "Говоря о городских проблемах, недостаточно сказать, что они существуют: на уровне B2 нужно предлагать решения. Should — совет, рекомендация: The city should invest in public transport. Could — возможное решение: A congestion charge could ease traffic in the centre. Need to — необходимость: Residents need to use their cars less often. Полезные глаголы: to invest in (инвестировать в), to improve (улучшать), to introduce (вводить), to install (устанавливать), to plant (сажать), to open (открывать), to create (создавать), to reduce (сокращать), to encourage (поощрять), to pedestrianise (делать пешеходным), to ease congestion (разгружать дороги).",
        ),
        table(
          ["Проблема", "Решение", "Пример"],
          [
            {
              cells: ["Пробки", "to invest in public transport, to introduce a congestion charge", "The city should invest in public transport, and residents need to use their cars less often."],
              audio: ["The city should invest in public transport, and residents need to use their cars less often."],
            },
            {
              cells: ["Нехватка жилья", "to build affordable housing, to convert old buildings", "The council could convert empty office buildings into affordable flats."],
              audio: ["The council could convert empty office buildings into affordable flats."],
            },
            {
              cells: ["Мало зелени", "to plant trees, to create new green spaces", "The city could plant trees along every main street."],
              audio: ["The city could plant trees along every main street."],
            },
            {
              cells: ["Грязный воздух", "to pedestrianise the centre, to encourage cycling", "Pedestrianising the centre would reduce air pollution."],
              audio: ["Pedestrianising the centre would reduce air pollution."],
            },
            {
              cells: ["Шум", "to plant trees and bushes, to limit night traffic", "Trees and bushes can reduce noise pollution from busy roads."],
              audio: ["Trees and bushes can reduce noise pollution from busy roads."],
            },
            {
              cells: ["Равнодушие жителей", "to raise awareness, to involve residents", "The city needs to involve residents in planning new public spaces."],
              audio: ["The city needs to involve residents in planning new public spaces."],
            },
          ],
        ),
        note(
          "После should / could — инфинитив без to (should invest), после need to — инфинитив с to (need to invest). Не путай to invest in something (инвестировать во что-то) и to invest money. Глагол to introduce здесь значит «вводить, запускать»: to introduce a new bus route, to introduce a charge — не «представлять кого-то».",
        ),
        list([
          "The city should invest in public transport, and residents need to use their cars less often.",
          "One solution would be to pedestrianise the central streets and make them car-free.",
          "The council could convert empty factories into affordable housing and community centres.",
          "We need to create more green spaces, especially in districts with high population density.",
          "If the city planted more trees, noise pollution would decrease.",
          "The authorities should involve residents in planning new public spaces.",
        ]),
        quiz(
          [
            q(
              "На слушаниях житель говорит: «The city ___ invest in public transport, because buses are always overcrowded». Какая форма глагола правильная?",
              ["should", "should to", "shoulds", "shoulding"],
              0,
              "После модального should — инфинитив без to: should invest.",
            ),
            q(
              "В эссе о решениях: «One solution would be to ___ the main street and make it car-free». Какой глагол значит «сделать пешеходным»?",
              ["congest", "sprawl", "gentrify", "pedestrianise"],
              3,
              "To pedestrianise — сделать улицу пешеходной, закрыть её для машин.",
            ),
            q(
              "В докладе о городе: «Residents ___ use their cars less often if the city improves public transport». Какой вариант грамматически верный?",
              ["need", "are need to", "need to", "needs to"],
              2,
              "Need to + инфинитив: residents need to use. Residents — множественное число, поэтому need без -s.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Проблема → решение",
          "write",
          "~4 мин",
          "Для каждой проблемы предложи решение, используя подсказку и модальные глаголы should, could, need to.\n1. Traffic congestion in the centre. (pedestrianise / congestion charge) → …\n2. A shortage of affordable housing. (convert / build) → …\n3. Too little green space in the district. (plant / create) → …\n4. Poor air quality near schools. (limit / encourage) → …",
          {
            answer:
              "Образец: 1. The council should pedestrianise the centre and introduce a congestion charge. 2. The city could convert empty offices into affordable housing. 3. We need to create new green spaces and plant trees along the main streets. 4. The authorities should limit traffic near schools and encourage parents to walk or cycle with their children.",
          },
        ),
        task(
          "speak-1",
          "Три решения для моего города",
          "speak",
          "~2 мин",
          "Предложи три решения для городских проблем твоего района, используя should, could и need to. Объясни ожидаемый результат.",
          {
            audio: [
              "The city should invest in public transport, because this would ease congestion.",
              "We could create a new park on the site of the old factory.",
              "Residents need to sort their rubbish so that waste management becomes easier.",
              "If the council pedestrianised the main street, it would reduce pollution.",
            ],
          },
        ),
        task(
          "check-1",
          "Исправь ошибки в предложениях о решениях",
          "check",
          "~3 мин",
          "Исправь по одной ошибке в каждом предложении:\n1. The government should to invest more in public transport.\n2. We could to create more green spaces in our district.\n3. Residents need use their cars less often.\n4. The city needs to improving waste management.",
          {
            answer:
              "1. The government should invest more in public transport.\n2. We could create more green spaces in our district.\n3. Residents need to use their cars less often.\n4. The city needs to improve waste management.",
          },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-08",
      title: "Пишем текст «Каким я хочу видеть свой город через 10 лет»",
      summary:
        "Пишем текст из 7–8 предложений о том, каким мы хотим видеть свой город через десять лет.",
      blocks: [
        p(
          "Текст «Каким я хочу видеть свой город через 10 лет» состоит из 7–8 предложений. План: 1) вступление — мой город мог бы стать более комфортным и зелёным; 2) транспорт: больше общественного транспорта, велодорожек, пешеходных зон; 3) жильё: доступные квартиры для молодых семей; 4) среда: парки, общественные пространства, чистый воздух; 5) технологии: умные остановки, освещение, переработка мусора; 6) что для этого нужно сделать (власти и жители); 7) вывод. Используй I would like my city to…, I hope…, If the city invested…, it would…, The authorities should…",
        ),
        list(
          [
            "Вступление: In ten years, I would like my city to be greener, cleaner and more liveable.",
            "Транспорт: I hope the centre will become car-free, with more cycle paths and a modern metro.",
            "Жильё: The city should build more affordable housing so that young families can stay.",
            "Среда: New parks and public spaces would make the city more comfortable to live in.",
            "Технологии и экология: Smart lighting and better waste management would reduce pollution.",
            "Роль жителей: Residents need to take part in planning and use their cars less often.",
            "Вывод: If we invested in these changes now, our city would become a better place for everyone.",
          ],
          true,
        ),
        table(
          ["Полезная фраза", "Перевод", "Пример"],
          [
            {
              cells: ["I would like my city to…", "я хотел(а) бы, чтобы мой город…", "I would like my city to have more parks and clean rivers."],
              audio: ["I would like my city to have more parks and clean rivers."],
            },
            {
              cells: ["I hope the centre will…", "надеюсь, центр станет…", "I hope the centre will become a pedestrian zone."],
              audio: ["I hope the centre will become a pedestrian zone."],
            },
            {
              cells: ["If the city invested…, it would…", "если бы город вложил средства…, он бы…", "If the city invested in a new metro line, it would reduce congestion."],
              audio: ["If the city invested in a new metro line, it would reduce congestion."],
            },
            {
              cells: ["The authorities should…", "властям следует…", "The authorities should build more affordable housing."],
              audio: ["The authorities should build more affordable housing."],
            },
            {
              cells: ["This would make the city…", "это сделало бы город…", "This would make the city greener and safer."],
              audio: ["This would make the city greener and safer."],
            },
            {
              cells: ["It is high time we…", "давно пора нам…", "It is high time we took climate change seriously."],
              audio: ["It is high time we took climate change seriously."],
            },
          ],
        ),
        note(
          "Проверь текст перед сдачей: 1) в каждом предложении есть конкретная идея, а не просто «I love my city»; 2) использованы разные способы говорить о будущем: will, would, should, could, need to; 3) есть хотя бы одно условное предложение (If the city invested…, it would…) и один пассив (More trees will be planted…); 4) не забыты слова из урока: liveable, green space, public space, congestion, affordable housing, waste management, pedestrian zone.",
        ),
        quiz(
          [
            q(
              "В сочинении «Каким я хочу видеть свой город через 10 лет»: «If the city ___ more in public transport, there would be fewer traffic jams». Выбери правильную форму.",
              ["invests", "would invest", "will invest", "invested"],
              3,
              "Second Conditional: в условии Past Simple (invested), в следствии would + инфинитив. Would в условной части не ставится.",
            ),
            q(
              "В тексте о будущем города: «I would like my city ___ more parks and clean rivers». Какая конструкция грамматически правильная?",
              ["has", "to have", "have", "having"],
              1,
              "I would like somebody / something to do something: I would like my city to have…",
            ),
            q(
              "В заключении текста о будущем города нужна фраза о необходимости действовать уже сейчас. Выбери наиболее уместное предложение.",
              ["It is high time we took climate change seriously.", "In ten years, I will be older.", "My city is the best city in the world.", "For example, my grandmother uses a smartphone."],
              0,
              "It is high time we took… — «давно пора нам…»: подходящая завершающая фраза с призывом к действию. Остальные — банальность или пример.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Напиши текст «Каким я хочу видеть свой город через 10 лет»",
          "write",
          "~7 мин",
          "Напиши 7–8 предложений по плану урока. Используй минимум три выражения из таблицы, одно условное предложение и одну пассивную конструкцию.",
          {
            answer:
              "Образец: In ten years, I would like my city to be greener, cleaner and more liveable. I hope the centre will become a pedestrian zone, with more cycle paths and a modern metro. The city should build more affordable housing so that young families can stay in the district. New parks and public spaces would make the city more comfortable to live in. Smart street lighting and better waste management would reduce pollution and make the streets safer. Residents also need to take part in planning and use their cars less often. If the city invested in these changes now, it would become a better place for everyone.",
          },
        ),
        task(
          "speak-1",
          "Расскажи о городе будущего",
          "speak",
          "~3 мин",
          "Перескажи свой текст вслух, не подглядывая. Старайся произносить связки и условные предложения естественно.",
          {
            audio: [
              "In ten years, I would like my city to be greener, cleaner and more liveable.",
              "I hope the centre will become a pedestrian zone, with more cycle paths and a modern metro.",
              "If the city invested in these changes now, it would become a better place for everyone.",
            ],
          },
        ),
        task(
          "repeat-1",
          "Повтори через 1 и 3 дня",
          "repeat",
          "~3 мин за подход",
          "Через 1 день перескажи текст по памяти. Через 3 дня напиши новый вариант на тему «Каким я вижу свой район через 10 лет», сохранив структуру и использовав три модальных глагола и одно условное предложение.",
          { repeat: "2 подхода: через 1 и 3 дня." },
        ),
      ],
    },
    {
      itemId: "b2b-urbanisation-09",
      title: "Участвую в обсуждении проекта благоустройства района",
      summary:
        "Учимся обсуждать проект благоустройства района: предлагать идеи, спрашивать о деталях, соглашаться и возражать.",
      blocks: [
        p(
          "Обсуждение проекта благоустройства (a neighbourhood improvement project) — это разговор о том, что нужно району: новая спортивная площадка, парк, велодорожки, освещение, парковка. В дискуссии нужно уметь предлагать (I think we need…, Why don't we…?, How about…?), спрашивать о деталях (Where will the money come from? What about parking?), соглашаться (That's a good idea, because…), возражать (I agree, but…, I'm not sure that's the best solution) и предлагать компромисс (We could… instead).",
        ),
        table(
          ["Задача", "Фразы", "Пример"],
          [
            {
              cells: ["Предложить идею", "I think we need…, Why don't we…?, How about…?", "I think we need a new sports ground here."],
              audio: ["I think we need a new sports ground here."],
            },
            {
              cells: ["Согласиться", "That's a good idea, because…", "That's a good idea, because children have nowhere to play football."],
              audio: ["That's a good idea, because children have nowhere to play football."],
            },
            {
              cells: ["Возразить", "I agree, but… / I'm not sure that's the best solution.", "I agree, but where will the parking be?"],
              audio: ["I agree, but where will the parking be?"],
            },
            {
              cells: ["Спросить о деталях", "What about…? How much will it cost? Who will pay for it?", "What about the people who already park their cars here?"],
              audio: ["What about the people who already park their cars here?"],
            },
            {
              cells: ["Предложить компромисс", "We could… instead. How about…?", "We could build the playground next to the school and keep some parking spaces."],
              audio: ["We could build the playground next to the school and keep some parking spaces."],
            },
            {
              cells: ["Подвести итог", "So, let's agree that…", "So, let's agree that we need more green space and better lighting."],
              audio: ["So, let's agree that we need more green space and better lighting."],
            },
          ],
        ),
        note(
          "После How about / What about глагол ставится в форму -ing: How about creating a small park here? (не How about create…). После Why don't we… — инфинитив без to: Why don't we ask the residents? В обсуждении проекта полезно ссылаться на интересы жителей: Young families need…, Elderly residents would benefit from…. Это делает аргумент убедительнее.",
        ),
        list([
          "— I think we need a new sports ground here. — That's a good idea, because children have nowhere to play.",
          "— I agree, but where will the parking be?",
          "— We could build the sports ground next to the school and keep some parking spaces.",
          "— What about the old trees? We must not cut them down.",
          "— How about planting new trees along the path as well?",
          "— So, let's agree that we need more green space and better lighting.",
        ]),
        quiz(
          [
            q(
              "На обсуждении проекта благоустройства ученик говорит: «___ we create a small park instead of a car park?» Какая фраза грамматически правильная?",
              ["Why don't", "How about", "How about to", "What about create"],
              1,
              "How about + -ing: How about creating…? После Why don't we нужен глагол: Why don't we create…?",
            ),
            q(
              "Сосед предлагает построить новую парковку. Ты согласен, но хочешь узнать подробности. Выбери лучший ответ.",
              ["You are wrong.", "I like parks.", "That's a good idea, but how much will it cost?", "No, parking is bad."],
              2,
              "Вежливое несогласие и уточнение: сначала согласие (That's a good idea, but…), затем конкретный вопрос о деталях проекта.",
            ),
            q(
              "Обсуждение подходит к концу, и ты хочешь зафиксировать общее решение. Какая фраза подойдёт?",
              [
                "So, let's agree that we need more green space and better lighting.",
                "I don't care about this project.",
                "Why are we still talking?",
                "In my opinion, it is a good film.",
              ],
              0,
              "So, let's agree that… — «итак, договоримся, что…»: подводит итог обсуждения проекта.",
            ),
          ],
          "Проверь себя",
        ),
      ],
      tasks: [
        task(
          "write-1",
          "Диалог о благоустройстве района",
          "write",
          "~5 мин",
          "Напиши диалог из 5–6 реплик между двумя жителями района, которые обсуждают, что построить на пустом участке: парк, спортивную площадку или парковку. Используй минимум четыре фразы из таблицы.",
          {
            answer:
              "Образец: — I think we need a new sports ground on that empty land.\n— That's a good idea, because children have nowhere to play football.\n— I agree, but where will the parking be?\n— We could build the sports ground next to the school and keep some parking spaces.\n— What about the old trees? We must not cut them down.\n— How about planting new trees along the path? So, let's agree that we need more green space and better lighting.",
          },
        ),
        task(
          "speak-1",
          "Обсуди проект вслух",
          "speak",
          "~2 мин",
          "Разыграй диалог из задания write-1 вслух, меняя роли. Следи за интонацией вежливого несогласия и уточняющих вопросов.",
          {
            audio: [
              "I think we need a new sports ground here.",
              "That's a good idea, because children have nowhere to play.",
              "I agree, but where will the parking be?",
              "So, let's agree that we need more green space and better lighting.",
            ],
          },
        ),
        task(
          "listen-1",
          "Определи, что делает говорящий",
          "listen",
          "~2 мин",
          "Послушай четыре реплики из обсуждения проекта и определи: предлагает идею, соглашается, возражает или подводит итог.",
          {
            audio: [
              "Why don't we turn this empty land into a small park?",
              "That's a good idea, because families need a safe place to walk their dogs.",
              "I agree, but who will pay for the trees and the benches?",
              "So, let's agree that we need more green space in the district.",
            ],
            answer:
              "1. Предлагает идею (Why don't we…).\n2. Соглашается (That's a good idea, because…).\n3. Возражает и задаёт уточняющий вопрос (I agree, but…).\n4. Подводит итог (So, let's agree that…).",
          },
        ),
      ],
    },
  ],
};
