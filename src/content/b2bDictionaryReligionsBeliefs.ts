// Словарь B2.2 · Тема «Религии и верования».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const RELIGIONS_BELIEFS_TOPIC: DictionaryTopicData = {
  slug: "religions-beliefs",
  title: "Религии и верования",
  description:
    "Мировые религии, священные места и символы, обряды и праздники, духовенство и свобода совести — слова и выражения для разговора о религии и верованиях.",
  words: [
    word("religion", "religion", "/rɪˈlɪdʒən/", "религия", "Religion has played an important role in human history for thousands of years.", "Религия играет важную роль в истории человечества уже тысячи лет.", "religious — религиозный; не путать с spiritual (духовный)"),
    word("religious", "religious", "/rɪˈlɪdʒəs/", "религиозный", "My grandparents are very religious and go to church every Sunday.", "Мои бабушка и дедушка очень религиозны и каждое воскресенье ходят в церковь.", ""),
    word("faith", "faith", "/feɪθ/", "вера", "Her faith helped her get through a very difficult year.", "Вера помогла ей пережить очень трудный год.", "faith in something — вера во что-то; faithful — верный, преданный"),
    word("belief", "belief", "/bɪˈliːf/", "убеждение, вера", "A belief is something you accept as true without proving it.", "Убеждение — это то, что ты принимаешь за истину, не доказывая.", "множественное число — beliefs; глагол to believe — верить, считать"),
    word("worship", "worship", "/ˈwɜːʃɪp/", "поклоняться; богослужение", "Millions of people come to this city to worship at the ancient temple.", "Миллионы людей приезжают в этот город, чтобы поклониться в древнем храме.", "a place of worship — место богослужения"),
    word("pray", "pray", "/preɪ/", "молиться", "She likes to pray in silence before going to bed.", "Она любит молиться в тишине перед сном.", "pray to God for something; не путать с prey — добыча"),
    word("prayer", "prayer", "/preə/", "молитва", "He says a short prayer every morning.", "Он читает короткую молитву каждое утро.", "произносится /preə/, рифмуется с there"),
    word("priest", "priest", "/priːst/", "священник", "The priest welcomed the guests at the entrance of the church.", "Священник встретил гостей у входа в церковь.", "orthodox priest — православный священник; Catholic priest — католический"),
    word("monk", "monk", "/mʌŋk/", "монах", "The monk spends several hours a day in prayer and meditation.", "Монах проводит несколько часов в день в молитве и медитации.", ""),
    word("imam", "imam", "/ɪˈmɑːm/", "имам", "The imam leads the prayers in the mosque.", "Имам руководит молитвами в мечети.", ""),
    word("rabbi", "rabbi", "/ˈræbaɪ/", "раввин", "The rabbi explained the meaning of the holiday to the children.", "Раввин объяснил детям значение праздника.", "произносится /ˈræbaɪ/; множественное число — rabbis"),
    word("synagogue", "synagogue", "/ˈsɪnəɡɒɡ/", "синагога", "The synagogue is both a place of prayer and a community centre.", "Синагога — это и место молитвы, и общественный центр.", ""),
    word("temple", "temple", "/ˈtempl/", "храм", "Buddhists and Hindus pray in a temple, which is often decorated with statues.", "Буддисты и индуисты молятся в храме, который часто украшен статуями.", "общее слово для храмов буддизма, индуизма и других традиций"),
    word("shrine", "shrine", "/ʃraɪn/", "святыня, алтарь, место поклонения", "Pilgrims leave flowers and candles at the shrine.", "Паломники оставляют у святыни цветы и свечи.", "может быть и маленьким домашним алтарём, и святым местом"),
    word("sacred", "sacred", "/ˈseɪkrɪd/", "священный", "For many people, this mountain is a sacred place.", "Для многих людей эта гора — священное место.", "sacred site — священное место"),
    word("holy", "holy", "/ˈhəʊli/", "святой", "The holy book is read aloud during the ceremony.", "Священную книгу читают вслух во время обряда.", "чаще о Боге, текстах, праздниках; sacred — о местах и предметах"),
    word("spiritual", "spiritual", "/ˈspɪrɪtʃuəl/", "духовный", "Many people call themselves spiritual without belonging to any religion.", "Многие называют себя духовными людьми, не принадлежа к какой-либо религии.", "spirituality — духовность"),
    word("ritual", "ritual", "/ˈrɪtʃuəl/", "ритуал, обряд", "Lighting candles is a religious ritual that has been passed down for centuries.", "Зажигание свечей — религиозный обряд, который передаётся из века в век.", "religious ritual — устойчивое сочетание"),
    word("pilgrimage", "pilgrimage", "/ˈpɪlɡrɪmɪdʒ/", "паломничество", "Every year, thousands of people go on a pilgrimage to the holy city.", "Каждый год тысячи людей отправляются в паломничество в святой город.", "go on a pilgrimage — отправиться в паломничество"),
    word("pilgrim", "pilgrim", "/ˈpɪlɡrɪm/", "паломник", "The pilgrim walked for weeks to reach the sacred mountain.", "Паломник шёл несколько недель, чтобы добраться до священной горы.", ""),
    word("scripture", "scripture", "/ˈskrɪptʃə/", "священное писание", "Followers of the religion study scripture every week.", "Последователи религии каждую неделю изучают священное писание.", "Scripture с заглавной — Библия; scriptures — священные тексты"),
    word("atheist", "atheist", "/ˈeɪθiɪst/", "атеист", "An atheist does not believe in God or in any other higher power.", "Атеист не верит в Бога или какую-либо высшую силу.", "atheism — атеизм"),
    word("agnostic", "agnostic", "/æɡˈnɒstɪk/", "агностик", "An agnostic believes that we cannot know for certain whether God exists.", "Агностик считает, что мы не можем точно знать, существует ли Бог.", "agnosticism — агностицизм"),
    word("secular", "secular", "/ˈsekjələ/", "светский", "Modern society is becoming more secular, especially in big cities.", "Современное общество становится более светским, особенно в больших городах.", "secularism — секуляризм, светскость"),
    word("church-service", "church service", "/ˌtʃɜːtʃ ˈsɜːvɪs/", "церковная служба", "She attends a church service every Sunday morning.", "Она каждое воскресное утро ходит на церковную службу.", "запоминаем всё сочетание: church service, а не только church"),
    word("masjid", "masjid", "/ˈmæsdʒɪd/", "мечеть (масджид)", "The masjid is open to visitors outside prayer times.", "Мечеть открыта для посетителей вне времени молитв.", "то же, что mosque; слово арабского происхождения"),
    word("fasting", "fasting", "/ˈfɑːstɪŋ/", "пост, воздержание от еды", "During Ramadan, fasting lasts from sunrise to sunset.", "Во время Рамадана пост длится от восхода до заката.", "глагол — to fast (поститься); не путать с fast — быстрый"),
    word("christianity", "Christianity", "/ˌkrɪstiˈænəti/", "христианство", "Christianity is one of the largest religions in the world.", "Христианство — одна из крупнейших религий мира.", "Christian — христианин; христианский"),
    word("islam", "Islam", "/ˈɪslɑːm/", "ислам", "Islam has five main pillars, or duties, for its followers.", "В исламе у последователей есть пять основных столпов, или обязанностей.", "Muslim — мусульманин; Islamic — исламский"),
    word("buddhism", "Buddhism", "/ˈbʊdɪzəm/", "буддизм", "Buddhism began in India more than two thousand years ago.", "Буддизм возник в Индии более двух тысяч лет назад.", "Buddhist — буддист; буддийский"),
    word("hinduism", "Hinduism", "/ˈhɪnduɪzəm/", "индуизм", "Hinduism has many gods and a very long history.", "В индуизме много богов и очень долгая история.", "Hindu — индуист; индуистский"),
    word("judaism", "Judaism", "/ˈdʒuːdeɪɪzəm/", "иудаизм", "Judaism is one of the oldest religions that still exists today.", "Иудаизм — одна из старейших религий, существующих до сих пор.", "Jewish — еврейский, иудейский; Jew — еврей"),
  ],
};
