// Словарь B2.1 · Тема «Связки и логика текста».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const LINKING_WORDS_TOPIC: DictionaryTopicData = {
  slug: "linking-words",
  title: "Связки и логика текста",
  description:
    "Контраст, причина и следствие, цель, добавление, примеры и вывод — слова-связки, которые делают текст и речь логичными и связными.",
  words: [
    word("although", "although", "/ɔːlˈðəʊ/", "хотя, несмотря на то что", "Although it was raining, we went for a walk.", "Хотя шёл дождь, мы пошли гулять.", "в одном предложении с although не ставим but"),
    word("even-though", "even though", "/ˌiːvn ˈðəʊ/", "даже несмотря на то что", "Even though I was tired, I finished the report.", "Даже несмотря на то что я устал, я закончил отчёт.", "сильнее, чем although: подчёркивает контраст"),
    word("whereas", "whereas", "/ˌweərˈæz/", "тогда как, в то время как", "I like tea, whereas my sister prefers coffee.", "Я люблю чай, тогда как моя сестра предпочитает кофе.", "сравнивает два факта; перед whereas обычно ставится запятая"),
    word("despite", "despite", "/dɪˈspaɪt/", "несмотря на", "Despite the rain, the match went ahead.", "Несмотря на дождь, матч состоялся.", "после despite — существительное или -ing, без of"),
    word("in-spite-of", "in spite of", "/ɪn ˈspaɪt əv/", "несмотря на", "In spite of being tired, she finished the project.", "Несмотря на усталость, она закончила проект.", "как и despite, требует существительного или -ing"),
    word("despite-the-fact-that", "despite the fact that", "/dɪˌspaɪt ðə ˈfækt ðæt/", "несмотря на то что", "We enjoyed the trip despite the fact that the hotel was awful.", "Нам понравилась поездка, несмотря на то что отель был ужасным.", "после этой связки — целое придаточное с подлежащим и глаголом"),
    word("however", "however", "/haʊˈevə/", "однако, тем не менее", "The hotel was cheap. However, the rooms were clean and comfortable.", "Отель был дешёвым. Однако номера были чистыми и удобными.", "выделяется запятой; не ставится между подлежащим и сказуемым, как but"),
    word("nevertheless", "nevertheless", "/ˌnevəðəˈles/", "тем не менее", "The task was difficult; nevertheless, we managed to finish it on time.", "Задача была трудной; тем не менее нам удалось закончить её вовремя.", "книжное, формальное"),
    word("on-the-other-hand", "on the other hand", "/ɒn ði ˌʌðə ˈhænd/", "с другой стороны", "Renting a flat is flexible; on the other hand, it can be expensive.", "Аренда квартиры даёт гибкость; с другой стороны, она может дорого стоить.", "часто в паре с on the one hand"),
    word("in-contrast", "in contrast", "/ɪn ˈkɒntrɑːst/", "в отличие от, для контраста", "In contrast, the second study showed no improvement.", "Напротив, второе исследование не показало улучшений.", "in contrast to/with + существительное"),
    word("on-the-contrary", "on the contrary", "/ɒn ðə ˈkɒntrəri/", "напротив, наоборот", "The film wasn't boring. On the contrary, it was one of the best I've seen.", "Фильм не был скучным. Наоборот, это один из лучших, что я видел.", "опровергает отрицательное утверждение, а не просто добавляет противоположный факт"),
    word("consequently", "consequently", "/ˈkɒnsɪkwəntli/", "следовательно, в результате", "He missed the deadline; consequently, the project was delayed.", "Он пропустил срок; в результате проект задержали."),
    word("owing-to", "owing to", "/ˈəʊɪŋ tuː/", "вследствие, из-за", "Owing to the storm, all flights were cancelled.", "Из-за шторма все рейсы отменили.", "формальнее, чем because of; после owing to — существительное"),
    word("as-a-consequence", "as a consequence", "/əz ə ˈkɒnsɪkwəns/", "как следствие, в результате", "The road was closed, and as a consequence we had to take a detour.", "Дорогу закрыли, и в результате нам пришлось объезжать."),
    word("in-order-to", "in order to", "/ɪn ˈɔːdə tuː/", "для того чтобы", "I got up early in order to catch the first train.", "Я встал рано, чтобы успеть на первый поезд.", "перед инфинитивом; формальнее, чем просто to"),
    word("so-as-to", "so as to", "/ˌsəʊ əz ˈtuː/", "так чтобы, с тем чтобы", "She spoke slowly so as to be understood.", "Она говорила медленно, чтобы её поняли.", "обычно в середине предложения, не в начале"),
    word("so-that", "so that", "/ˈsəʊ ðæt/", "чтобы", "Speak louder so that everyone can hear you.", "Говори громче, чтобы все тебя слышали.", "после so that — придаточное с подлежащим и can/could/will/would"),
    word("besides", "besides", "/bɪˈsaɪdz/", "кроме того, помимо этого", "The flat is too small. Besides, it's too expensive for us.", "Квартира слишком маленькая. Кроме того, она слишком дорогая для нас.", "также предлог: besides English — помимо английского"),
    word("moreover", "moreover", "/mɔːrˈəʊvə/", "более того, кроме того", "The plan is expensive. Moreover, it may not solve the problem.", "План дорогой. Более того, он может не решить проблему.", "формальное; выделяется запятой"),
    word("furthermore", "furthermore", "/ˌfɜːðəˈmɔː/", "кроме того, в дополнение", "Furthermore, the survey showed that students sleep less than they should.", "Кроме того, опрос показал, что студенты спят меньше, чем нужно."),
    word("in-addition", "in addition", "/ɪn əˈdɪʃn/", "в дополнение, кроме того", "In addition, the museum offers free guided tours.", "Кроме того, музей предлагает бесплатные экскурсии.", "in addition to + существительное/-ing"),
    word("what-is-more", "what is more", "/ˌwɒt ɪz ˈmɔː/", "более того, к тому же", "The course is free. What is more, it's available online.", "Курс бесплатный. Более того, он доступен онлайн."),
    word("for-instance", "for instance", "/fər ˈɪnstəns/", "например", "Many cities, for instance Amsterdam, are great for cycling.", "Многие города, например Амстердам, отлично подходят для велосипеда.", "синоним for example; выделяется запятыми"),
    word("such-as", "such as", "/ˈsʌtʃ əz/", "такие как, например", "Many sports, such as swimming and cycling, are good for your health.", "Многие виды спорта, такие как плавание и велосипед, полезны для здоровья.", "перед перечислением; запятая после such as не ставится"),
    word("in-particular", "in particular", "/ɪn pəˈtɪkjələ/", "в частности, особенно", "I love fruit, in particular peaches.", "Я люблю фрукты, особенно персики."),
    word("namely", "namely", "/ˈneɪmli/", "а именно", "Only one student passed, namely Tom.", "Экзамен сдал только один студент, а именно Том."),
    word("on-the-whole", "on the whole", "/ɒn ðə ˈhəʊl/", "в целом, в общем", "On the whole, the project was a success.", "В целом проект оказался успешным.", "часто в начале предложения, выделяется запятой"),
    word("to-sum-up", "to sum up", "/tə ˌsʌm ˈʌp/", "подводя итог", "To sum up, both options have strong and weak points.", "Подводя итог, у обоих вариантов есть сильные и слабые стороны."),
    word("all-in-all", "all in all", "/ˌɔːl ɪn ˈɔːl/", "в целом, в общем", "All in all, it was a useful trip.", "В целом поездка была полезной."),
    word("overall", "overall", "/ˌəʊvərˈɔːl/", "в целом, в общем", "Overall, the survey results were positive.", "В целом результаты опроса были положительными."),
  ],
};
