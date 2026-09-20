// Russian pack (ru-RU).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "вы" form.
// Russian past tenses and short adjectives carry gender, so the card is the
// masculine form and `detail` gives the feminine where a woman would change it.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Russian reduces vowels
// away from the stress — an unstressed "о" is said like "а" — and the respelling
// writes what is heard, so "спасибо" is spah-SEE-bah, not spah-SEE-boh.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ru = definePack({
  lang: "ru",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Здравствуйте", "ZDRAHST-vooy-tyeh", "Informal: “Привет” (pree-VYEHT)"],
    "greetings.good-evening": ["Добрый вечер", "DOH-brih VYEH-chihr"],
    "greetings.good-night": ["Спокойной ночи", "spah-KOY-noy NOH-chee"],
    "greetings.goodbye": ["До свидания", "dah svee-DAH-nyah"],
    "greetings.see-you-later": ["До скорого", "dah SKOH-rah-vah"],
    "greetings.thank-you": ["Спасибо", "spah-SEE-bah"],
    "greetings.thank-you-very-much": ["Большое спасибо", "bahl-SHOH-yeh spah-SEE-bah"],
    "greetings.youre-welcome": [
      "Не за что",
      "nyeh ZAH shtah",
      "“Пожалуйста” (pah-ZHAHL-stah) is the other usual reply to thanks",
    ],
    "greetings.yes": ["Да", "DAH"],
    "greetings.no": ["Нет", "NYEHT"],
    "greetings.excuse-me": ["Извините", "eez-vee-NEE-tyeh"],
    "greetings.sorry": [
      "Простите",
      "prah-STEE-tyeh",
      "“Мне жаль” (mnyeh ZHAHL) means “I am sorry”, said in sympathy",
    ],
    "greetings.please": ["Пожалуйста", "pah-ZHAHL-stah"],
    "greetings.nice-to-meet-you": ["Очень приятно", "OH-cheen pree-YAHT-nah"],
    "greetings.my-name-is": ["Меня зовут ___", "myeh-NYAH zah-VOOT ___"],
    "greetings.dont-understand": ["Я не понимаю", "yah nyeh pah-nee-MAH-yoo"],
    "greetings.speak-english": ["Вы говорите по-английски?", "vih gah-vah-REE-tyeh pah ahn-GLEE-skee"],
    "greetings.dont-speak-language": [
      "Я плохо говорю по-русски",
      "yah PLOH-khah gah-vah-RYOO pah ROO-skee",
    ],
    "greetings.how-are-you": ["Как у вас дела?", "kahk oo VAHS dyeh-LAH"],

    // Getting Around
    "getting-around.where-is": ["Где ___?", "GDYEH ___"],
    "getting-around.station": ["Вокзал", "vahk-ZAHL"],
    "getting-around.airport": ["Аэропорт", "ah-eh-rah-PORT"],
    "getting-around.bus-stop": ["Остановка автобуса", "ah-stah-NOHF-kah ahf-TOH-boo-sah"],
    "getting-around.taxi": ["Такси", "tahk-SEE"],
    "getting-around.platform": ["Платформа", "plaht-FOR-mah"],
    "getting-around.ticket": ["Билет", "bee-LYEHT"],
    "getting-around.one-ticket": ["Один билет, пожалуйста", "ah-DEEN bee-LYEHT pah-ZHAHL-stah"],
    "getting-around.train-to": ["Этот поезд идёт в ___?", "EH-taht POH-yehzd ee-DYOHT v ___"],
    "getting-around.exit": ["Выход", "VIH-khaht"],
    "getting-around.entrance": ["Вход", "FKHOHT"],
    "getting-around.left": ["Налево", "nah-LYEH-vah"],
    "getting-around.right": ["Направо", "nah-PRAH-vah"],
    "getting-around.straight-ahead": ["Прямо", "PRYAH-mah"],
    "getting-around.far": ["Это далеко?", "EH-tah dah-lee-KOH"],
    "getting-around.to-place": ["В ___, пожалуйста", "v ___ pah-ZHAHL-stah"],

    // Dining
    "dining.how-many": ["Сколько человек?", "SKOHL-kah chee-lah-VYEHK"],
    "dining.table-for": ["Столик на ___ человек", "STOH-leek nah ___ chee-lah-VYEHK"],
    "dining.table-1": ["Столик на одного", "STOH-leek nah ahd-nah-VOH"],
    "dining.table-2": ["Столик на двоих", "STOH-leek nah dvah-EEKH"],
    "dining.table-3": ["Столик на троих", "STOH-leek nah trah-EEKH"],
    "dining.table-4": ["Столик на четверых", "STOH-leek nah chyeht-vee-RIKH"],
    "dining.eat-in": ["Здесь", "ZDYEHS"],
    "dining.take-out": ["С собой", "s sah-BOY"],
    "dining.menu": ["Меню, пожалуйста", "myeh-NYOO pah-ZHAHL-stah"],
    "dining.recommend": ["Что вы посоветуете?", "SHTOH vih pah-sah-VYEH-too-yeh-tyeh"],
    "dining.ill-have": ["Я буду это", "yah BOO-doo EH-tah"],
    "dining.one-more": ["Ещё один, пожалуйста", "yeh-SHCHOH ah-DEEN pah-ZHAHL-stah"],
    "dining.same-again": ["То же самое, пожалуйста", "toh zheh SAH-mah-yeh pah-ZHAHL-stah"],
    "dining.delicious": ["Очень вкусно", "OH-cheen FKOOS-nah"],
    "dining.cheers": ["За здоровье!", "zah zdah-ROHV-yeh"],
    "dining.water": ["Воду, пожалуйста", "VOH-doo pah-ZHAHL-stah"],
    "dining.check": ["Счёт, пожалуйста", "SHCHOHT pah-ZHAHL-stah"],
    "dining.english-menu": [
      "У вас есть меню на английском?",
      "oo VAHS yehst myeh-NYOO nah ahn-GLEE-skahm",
    ],
    "dining.allergy": ["У меня аллергия на ___", "oo myeh-NYAH ah-lyehr-GEE-yah nah ___"],
    "dining.vegetarian": [
      "Я вегетарианец",
      "yah vyeh-gyeh-tah-ree-AH-nyehts",
      "Вегетарианка if you are a woman (vyeh-gyeh-tah-ree-AHN-kah)",
    ],
    "dining.hot": ["Горячий", "gah-RYAH-chee", "Горячая for a feminine word, such as “горячая вода”"],
    "dining.cold": ["Холодный", "khah-LOHD-nih", "Холодная for a feminine word, such as “холодная вода”"],
    "dining.service-included": [
      "Обслуживание включено?",
      "ahp-SLOO-zhih-vah-nyeh fklyoo-chee-NOH",
      "Service is often not included; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Сколько это стоит?", "SKOHL-kah EH-tah STOH-eet"],
    "shopping.just-looking": ["Я просто смотрю, спасибо", "yah PROH-stah smah-TRYOO spah-SEE-bah"],
    "shopping.do-you-have": ["У вас есть ___?", "oo VAHS yehst ___"],
    "shopping.ill-take-it": ["Я возьму это", "yah vahz-MOO EH-tah"],
    "shopping.pay-card": ["Можно оплатить картой?", "MOHZH-nah ahp-lah-TEET KAHR-toy"],
    "shopping.cash": ["Наличные", "nah-LEECH-nih-yeh"],
    "shopping.tax-free": ["Такс фри", "tahks FREE"],
    "shopping.receipt": ["Чек", "CHYEHK"],
    "shopping.too-expensive": ["Слишком дорого", "SLEESH-kahm DOH-rah-gah"],
    "shopping.smaller-size": ["Есть размер поменьше?", "YEHST rahz-MYEHR pah-MYEHN-sheh"],
    "shopping.bigger-size": ["Есть размер побольше?", "YEHST rahz-MYEHR pah-BOHL-sheh"],
    "shopping.try-on": ["Можно примерить?", "MOHZH-nah pree-MYEH-reet"],

    // Hotel
    "hotel.reservation": ["У меня есть бронь", "oo myeh-NYAH yehst BROHN"],
    "hotel.check-in": ["Заезд", "ZAH-yehst"],
    "hotel.check-out": ["Выезд", "VIH-yehst"],
    "hotel.key": ["Ключ", "KLYOOCH"],
    "hotel.luggage": ["Багаж", "bah-GAHSH"],
    "hotel.keep-luggage": ["Можно оставить багаж?", "MOHZH-nah ah-STAH-veet bah-GAHSH"],
    "hotel.luggage-until": [
      "Можно оставить багаж до трёх часов дня?",
      "MOHZH-nah ah-STAH-veet bah-GAHSH dah TRYOHKH chee-SOHF DNYAH",
    ],
    "hotel.breakfast": ["Завтрак включён?", "ZAHF-trahk fklyoo-CHYOHN"],
    "hotel.towel": ["Полотенце", "pah-lah-TEHN-tseh"],
    "hotel.wifi": ["Есть вай-фай?", "YEHST VAHY-fahy"],
    "hotel.wifi-password": ["Какой пароль от вай-фая?", "kah-KOY pah-ROHL aht VAHY-fah-yah"],
    "hotel.checkout-time": ["Во сколько выезд?", "vah SKOHL-kah VIH-yehst"],

    // Emergencies & Health
    "emergencies.help": ["Помогите!", "pah-mah-GEE-tyeh"],
    "emergencies.ambulance": [
      "Вызовите скорую помощь",
      "VIH-zah-vee-tyeh SKOH-roo-yoo POH-mahshch",
      "The ambulance number is 103, and the general emergency number is 112",
    ],
    "emergencies.police": ["Вызовите полицию", "VIH-zah-vee-tyeh pah-LEE-tsee-yoo"],
    "emergencies.doctor": ["Мне нужен врач", "mnyeh NOO-zhehn VRAHCH"],
    "emergencies.sick": [
      "Я болен",
      "yah BOH-lyehn",
      "Больна if you are a woman (bahl-NAH)",
    ],
    "emergencies.hospital": ["Больница", "bahl-NEE-tsah"],
    "emergencies.pharmacy": ["Аптека", "ahp-TYEH-kah"],
    "emergencies.hurts-here": ["Здесь болит", "ZDYEHS bah-LEET"],
    "emergencies.lost": [
      "Я заблудился",
      "yah zah-bloo-DEEL-syah",
      "Заблудилась if you are a woman (zah-bloo-DEE-lahs)",
    ],
    "emergencies.lost-passport": [
      "Я потерял паспорт",
      "yah pah-tee-RYAHL PAHS-pahrt",
      "Потеряла if you are a woman (pah-tee-RYAH-lah)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Где туалет?", "GDYEH too-ah-LYEHT"],
    "everyday.take-photo": ["Можно сфотографировать?", "MOHZH-nah sfah-tah-grah-FEE-rah-vaht"],
    "everyday.is-ok": ["Всё в порядке?", "VSYOH f pah-RYAHT-kyeh"],
    "everyday.its-ok": ["Ничего страшного", "nee-chee-VOH STRAHSH-nah-vah"],
    "everyday.one-moment": ["Одну минуту, пожалуйста", "ahd-NOO mee-NOO-too pah-ZHAHL-stah"],
    "everyday.understood": ["Я понимаю", "yah pah-nee-MAH-yoo"],
    "everyday.slowly": ["Помедленнее, пожалуйста", "pah-MYEHD-lyeh-nyeh-yeh pah-ZHAHL-stah"],
    "everyday.say-again": ["Повторите, пожалуйста", "pahf-tah-REE-tyeh pah-ZHAHL-stah"],
    "everyday.beautiful": ["Красиво", "krah-SEE-vah"],
    "everyday.great": ["Отлично!", "aht-LEECH-nah"],
    "everyday.no-smoking": ["Не курить", "nyeh koo-REET"],
    "everyday.what-time": ["Который час?", "kah-TOH-rih CHAHS"],
    "everyday.im-from": ["Я из ___", "yah eez ___"],

    // Numbers
    "numbers.0": ["ноль", "NOHL"],
    "numbers.1": ["один", "ah-DEEN"],
    "numbers.2": ["два", "DVAH"],
    "numbers.3": ["три", "TREE"],
    "numbers.4": ["четыре", "chee-TIH-ryeh"],
    "numbers.5": ["пять", "PYAHT"],
    "numbers.6": ["шесть", "SHEHST"],
    "numbers.7": ["семь", "SYEHM"],
    "numbers.8": ["восемь", "VOH-syehm"],
    "numbers.9": ["девять", "DYEH-vyeht"],
    "numbers.10": ["десять", "DYEH-syeht"],
    "numbers.20": ["двадцать", "DVAHD-tsaht"],
    "numbers.30": ["тридцать", "TREED-tsaht"],
    "numbers.40": ["сорок", "SOH-rahk"],
    "numbers.50": ["пятьдесят", "pyeh-dyeh-SYAHT"],
    "numbers.100": ["сто", "STOH"],
    "numbers.1000": ["тысяча", "TIH-syee-chah"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Пиво", "PEE-vah"],
    "alcoholic-drinks.draft-beer": ["Разливное пиво", "rahz-leev-NOH-yeh PEE-vah"],
    "alcoholic-drinks.red-wine": ["Красное вино", "KRAHS-nah-yeh vee-NOH"],
    "alcoholic-drinks.white-wine": ["Белое вино", "BYEH-lah-yeh vee-NOH"],
    "alcoholic-drinks.sparkling-wine": ["Игристое вино", "ee-GREE-stah-yeh vee-NOH"],
    "alcoholic-drinks.whisky": ["Виски", "VEES-kee"],
    "alcoholic-drinks.vodka": ["Водка", "VOHT-kah"],
    "alcoholic-drinks.gin": ["Джин", "JEEN"],
    "alcoholic-drinks.rum": ["Ром", "ROHM"],
    "alcoholic-drinks.cocktail": ["Коктейль", "kahk-TAYL"],
    "alcoholic-drinks.with-ice": ["Со льдом", "sah LDOHM"],
    "alcoholic-drinks.no-ice": ["Без льда", "byehz LDAH"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Вода", "vah-DAH"],
    "non-alcoholic-drinks.sparkling-water": ["Газированная вода", "gah-zee-ROH-vah-nah-yah vah-DAH"],
    "non-alcoholic-drinks.coffee": ["Кофе", "KOH-fyeh"],
    "non-alcoholic-drinks.tea": ["Чай", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Молоко", "mah-lah-KOH"],
    "non-alcoholic-drinks.orange-juice": ["Апельсиновый сок", "ah-pyehl-SEE-nah-vih SOHK"],
    "non-alcoholic-drinks.apple-juice": ["Яблочный сок", "YAH-blahch-nih SOHK"],
    "non-alcoholic-drinks.soda": ["Газировка", "gah-zee-ROHF-kah"],
    "non-alcoholic-drinks.lemonade": ["Лимонад", "lee-mah-NAHT"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "kh", meaning: "х: like Scottish “loch”" },
    { symbol: "zh  sh  shch  ch", meaning: "ж (the s in “measure”), ш, щ (a long soft “sh-ch”) and ч" },
    { symbol: "ts", meaning: "ц, as in “cats”" },
    { symbol: "ny  ty  ly  dy  sy", meaning: "a consonant followed by y is soft: the tongue lifts towards the roof of the mouth (нь, ть, ль…)" },
    { symbol: "yeh  yah  yoo  yoh", meaning: "е, я, ю and ё after a vowel or at the start of a word; after a consonant they soften it" },
    { symbol: "ih", meaning: "ы: like “i” in “bit”, said further back in the mouth" },
    { symbol: "ah", meaning: "an unstressed о is also “ah”: Russian is spelled о but said а (spah-SEE-bah)" },
    { symbol: "ahy  oy", meaning: "ай and ой, as in “eye” and “boy”" },
    { symbol: "r", meaning: "rolled, with one or two taps of the tongue" },
  ],
});
