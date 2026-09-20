// Ukrainian pack (uk-UA).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. It is written in Ukrainian, not
// Russian: the vocabulary is different (дякую, будь ласка, вибачте, Будьмо!), so a
// Russian phrase is a poor substitute and can land badly. Strangers get the polite
// "ви" form. Past tenses and adjectives carry gender, so the card is the masculine
// form and `detail` gives the feminine where a woman would change it.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Unlike Russian, Ukrainian
// does not reduce its unstressed vowels, so an "о" stays "oh" everywhere.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const uk = definePack({
  lang: "uk",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Добрий день",
      "DOH-brih DYEHN",
      "Informal: “Привіт” (prih-VEET). “Вітаю” (vee-TAH-yoo) is a warm formal greeting",
    ],
    "greetings.good-evening": ["Добрий вечір", "DOH-brih VEH-cheer"],
    "greetings.good-night": ["На добраніч", "nah doh-BRAH-neech"],
    "greetings.goodbye": ["До побачення", "doh poh-BAH-chehn-nyah"],
    "greetings.see-you-later": ["До зустрічі", "doh ZOOS-tree-chee"],
    "greetings.thank-you": ["Дякую", "DYAH-koo-yoo"],
    "greetings.thank-you-very-much": ["Дуже дякую", "DOO-zheh DYAH-koo-yoo"],
    "greetings.youre-welcome": [
      "Немає за що",
      "neh-MAH-yeh zah SHCHOH",
      "“Будь ласка” (bood LAHS-kah) is also a usual reply to thanks",
    ],
    "greetings.yes": ["Так", "TAHK"],
    "greetings.no": ["Ні", "NEE"],
    "greetings.excuse-me": ["Перепрошую", "peh-reh-PROH-shoo-yoo"],
    "greetings.sorry": ["Вибачте", "VIH-bahch-teh"],
    "greetings.please": ["Будь ласка", "bood LAHS-kah"],
    "greetings.nice-to-meet-you": ["Дуже приємно", "DOO-zheh prih-YEHM-noh"],
    "greetings.my-name-is": ["Мене звати ___", "MEH-neh ZVAH-tih ___"],
    "greetings.dont-understand": ["Я не розумію", "yah neh roh-zoo-MEE-yoo"],
    "greetings.speak-english": ["Ви говорите англійською?", "vih hoh-voh-REE-teh ahn-HLEE-skoh-yoo"],
    "greetings.dont-speak-language": [
      "Я погано говорю українською",
      "yah poh-HAH-noh hoh-voh-RYOO oo-krah-YEEN-skoh-yoo",
    ],
    "greetings.how-are-you": ["Як ваші справи?", "yahk VAH-shee sprah-VIH"],

    // Getting Around
    "getting-around.where-is": ["Де ___?", "DEH ___"],
    "getting-around.station": ["Вокзал", "vohk-ZAHL"],
    "getting-around.airport": ["Аеропорт", "ah-eh-roh-PORT"],
    "getting-around.bus-stop": ["Автобусна зупинка", "ahv-TOH-boos-nah zoo-PIHN-kah"],
    "getting-around.taxi": ["Таксі", "tahk-SEE"],
    "getting-around.platform": ["Платформа", "plaht-FOR-mah"],
    "getting-around.ticket": ["Квиток", "kvih-TOHK"],
    "getting-around.one-ticket": ["Один квиток, будь ласка", "oh-DIHN kvih-TOHK bood LAHS-kah"],
    "getting-around.train-to": ["Цей потяг їде до ___?", "tsay POH-tyahh YEE-deh doh ___"],
    "getting-around.exit": ["Вихід", "VIH-kheed"],
    "getting-around.entrance": ["Вхід", "VKHEED"],
    "getting-around.left": ["Ліворуч", "lee-VOH-rooch"],
    "getting-around.right": ["Праворуч", "prah-VOH-rooch"],
    "getting-around.straight-ahead": ["Прямо", "PRYAH-moh"],
    "getting-around.far": ["Це далеко?", "tseh dah-leh-KOH"],
    "getting-around.to-place": ["До ___, будь ласка", "doh ___ bood LAHS-kah"],

    // Dining
    "dining.how-many": ["Скільки осіб?", "SKEEL-kih oh-SEEB"],
    "dining.table-for": ["Столик на ___ осіб", "STOH-lihk nah ___ oh-SEEB"],
    "dining.table-1": ["Столик на одного", "STOH-lihk nah ohd-noh-HOH"],
    "dining.table-2": ["Столик на двох", "STOH-lihk nah DVOKH"],
    "dining.table-3": ["Столик на трьох", "STOH-lihk nah TRYOKH"],
    "dining.table-4": ["Столик на чотирьох", "STOH-lihk nah choh-tih-RYOKH"],
    "dining.eat-in": ["Тут", "TOOT"],
    "dining.take-out": ["З собою", "z soh-BOH-yoo"],
    "dining.menu": ["Меню, будь ласка", "meh-NYOO bood LAHS-kah"],
    "dining.recommend": ["Що ви порадите?", "SHCHOH vih poh-RAH-dih-teh"],
    "dining.ill-have": ["Я буду це", "yah BOO-doo tseh"],
    "dining.one-more": ["Ще один, будь ласка", "shcheh oh-DIHN bood LAHS-kah"],
    "dining.same-again": ["Те саме, будь ласка", "teh SAH-meh bood LAHS-kah"],
    "dining.delicious": ["Дуже смачно", "DOO-zheh SMAHCH-noh"],
    "dining.cheers": ["Будьмо!", "BOOD-moh"],
    "dining.water": ["Води, будь ласка", "VOH-dih bood LAHS-kah"],
    "dining.check": ["Рахунок, будь ласка", "rah-KHOO-nohk bood LAHS-kah"],
    "dining.english-menu": [
      "У вас є меню англійською?",
      "oo vahs YEH meh-NYOO ahn-HLEE-skoh-yoo",
    ],
    "dining.allergy": ["У мене алергія на ___", "oo MEH-neh ah-lehr-HEE-yah nah ___"],
    "dining.vegetarian": [
      "Я вегетаріанець",
      "yah veh-heh-tah-ree-AH-nehts",
      "Вегетаріанка if you are a woman (veh-heh-tah-ree-AHN-kah)",
    ],
    "dining.hot": ["Гарячий", "hah-RYAH-chih", "Гаряча for a feminine word, such as “гаряча вода”"],
    "dining.cold": ["Холодний", "khoh-LOHD-nih", "Холодна for a feminine word, such as “холодна вода”"],
    "dining.service-included": [
      "Обслуговування включено?",
      "ohb-sloo-HOH-voo-vah-nyah VKLYOO-cheh-noh",
      "Service is often not included; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Скільки це коштує?", "SKEEL-kih tseh KOHSH-too-yeh"],
    "shopping.just-looking": ["Я просто дивлюся, дякую", "yah PROH-stoh dihv-LYOO-syah DYAH-koo-yoo"],
    "shopping.do-you-have": ["У вас є ___?", "oo VAHS YEH ___"],
    "shopping.ill-take-it": ["Я візьму це", "yah veez-MOO TSEH"],
    "shopping.pay-card": ["Можна оплатити карткою?", "MOHZH-nah oh-plah-TIH-tih KAHRT-koh-yoo"],
    "shopping.cash": ["Готівка", "hoh-TEEV-kah"],
    "shopping.tax-free": ["Такс фрі", "tahks FREE"],
    "shopping.receipt": ["Чек", "CHEHK"],
    "shopping.too-expensive": ["Занадто дорого", "zah-NAHD-toh DOH-roh-hoh"],
    "shopping.smaller-size": ["Чи є менший розмір?", "chih YEH MEHN-shih ROHZ-meer"],
    "shopping.bigger-size": ["Чи є більший розмір?", "chih YEH BEEL-shih ROHZ-meer"],
    "shopping.try-on": ["Можна приміряти?", "MOHZH-nah prih-MEE-ryah-tih"],

    // Hotel
    "hotel.reservation": ["У мене є бронь", "oo MEH-neh yeh BROHN"],
    "hotel.check-in": ["Заїзд", "ZAH-yeest"],
    "hotel.check-out": ["Виїзд", "VIH-yeest"],
    "hotel.key": ["Ключ", "KLYOOCH"],
    "hotel.luggage": ["Багаж", "bah-HAHSH"],
    "hotel.keep-luggage": ["Можна залишити багаж?", "MOHZH-nah zah-lih-SHIH-tih bah-HAHSH"],
    "hotel.luggage-until": [
      "Можна залишити багаж до третьої години дня?",
      "MOHZH-nah zah-lih-SHIH-tih bah-HAHSH doh TREH-toh-yee hoh-DIH-nih DNYAH",
    ],
    "hotel.breakfast": ["Сніданок входить у вартість?", "snee-DAH-nohk VKHOH-dyeet oo VAHR-teest"],
    "hotel.towel": ["Рушник", "roosh-NIHK"],
    "hotel.wifi": ["Є вай-фай?", "YEH vahy-FAHY"],
    "hotel.wifi-password": ["Який пароль від вай-фаю?", "yah-KIH pah-ROHL veed vahy-FAH-yoo"],
    "hotel.checkout-time": ["О котрій годині виїзд?", "oh koh-TREE hoh-DEE-nee VIH-yeest"],

    // Emergencies & Health
    "emergencies.help": ["Допоможіть!", "doh-poh-moh-ZHEET"],
    "emergencies.ambulance": [
      "Викличте швидку допомогу",
      "VIHK-lihch-teh SHVIHD-koo doh-poh-MOH-hoo",
      "The ambulance number is 103, and the general emergency number is 112",
    ],
    "emergencies.police": ["Викличте поліцію", "VIHK-lihch-teh poh-LEE-tsee-yoo"],
    "emergencies.doctor": ["Мені потрібен лікар", "meh-NEE poh-TREE-behn LEE-kahr"],
    "emergencies.sick": [
      "Я хворий",
      "yah KHVOH-rih",
      "Хвора if you are a woman (KHVOH-rah)",
    ],
    "emergencies.hospital": ["Лікарня", "lee-KAHR-nyah"],
    "emergencies.pharmacy": ["Аптека", "ahp-TEH-kah"],
    "emergencies.hurts-here": ["Тут болить", "TOOT boh-LIHT"],
    "emergencies.lost": [
      "Я заблукав",
      "yah zah-bloo-KAHV",
      "Заблукала if you are a woman (zah-bloo-KAH-lah)",
    ],
    "emergencies.lost-passport": [
      "Я загубив паспорт",
      "yah zah-hoo-BIHV PAHS-pohrt",
      "Загубила if you are a woman (zah-hoo-BIH-lah)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Де туалет?", "DEH too-ah-LEHT"],
    "everyday.take-photo": ["Можна зробити фото?", "MOHZH-nah zroh-BIH-tih FOH-toh"],
    "everyday.is-ok": ["Все гаразд?", "VSEH hah-RAHZD"],
    "everyday.its-ok": ["Нічого страшного", "nee-CHOH-hoh STRAHSH-noh-hoh"],
    "everyday.one-moment": ["Хвилинку, будь ласка", "khvih-LIHN-koo bood LAHS-kah"],
    "everyday.understood": ["Я розумію", "yah roh-zoo-MEE-yoo"],
    "everyday.slowly": ["Повільніше, будь ласка", "poh-VEEL-nee-sheh bood LAHS-kah"],
    "everyday.say-again": ["Повторіть, будь ласка", "pohv-toh-REET bood LAHS-kah"],
    "everyday.beautiful": ["Гарно", "HAHR-noh"],
    "everyday.great": ["Чудово!", "choo-DOH-voh"],
    "everyday.no-smoking": ["Не палити", "neh pah-LIH-tih"],
    "everyday.what-time": ["Котра година?", "koht-RAH hoh-DIH-nah"],
    "everyday.im-from": ["Я з ___", "yah z ___"],

    // Numbers
    "numbers.0": ["нуль", "NOOL"],
    "numbers.1": ["один", "oh-DIHN"],
    "numbers.2": ["два", "DVAH"],
    "numbers.3": ["три", "TRIH"],
    "numbers.4": ["чотири", "choh-TIH-rih"],
    "numbers.5": ["п'ять", "PYAHT"],
    "numbers.6": ["шість", "SHEEST"],
    "numbers.7": ["сім", "SEEM"],
    "numbers.8": ["вісім", "VEE-seem"],
    "numbers.9": ["дев'ять", "DEH-vyaht"],
    "numbers.10": ["десять", "DEH-syaht"],
    "numbers.20": ["двадцять", "DVAHD-tsyaht"],
    "numbers.30": ["тридцять", "TRIHD-tsyaht"],
    "numbers.40": ["сорок", "SOH-rohk"],
    "numbers.50": ["п'ятдесят", "pyaht-deh-SYAHT"],
    "numbers.100": ["сто", "STOH"],
    "numbers.1000": ["тисяча", "TIH-syah-chah"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Пиво", "PIH-voh"],
    "alcoholic-drinks.draft-beer": ["Розливне пиво", "rohz-lihv-NEH PIH-voh"],
    "alcoholic-drinks.red-wine": ["Червоне вино", "chehr-VOH-neh vih-NOH"],
    "alcoholic-drinks.white-wine": ["Біле вино", "BEE-leh vih-NOH"],
    "alcoholic-drinks.sparkling-wine": ["Ігристе вино", "ee-HRIHS-teh vih-NOH"],
    "alcoholic-drinks.whisky": ["Віскі", "VEES-kee"],
    "alcoholic-drinks.vodka": ["Горілка", "hoh-REEL-kah", "The Ukrainian word for vodka; “горілка” is also the usual name for it in a bar"],
    "alcoholic-drinks.gin": ["Джин", "JIHN"],
    "alcoholic-drinks.rum": ["Ром", "ROHM"],
    "alcoholic-drinks.cocktail": ["Коктейль", "kohk-TAYL"],
    "alcoholic-drinks.with-ice": ["З льодом", "z LYOH-dohm"],
    "alcoholic-drinks.no-ice": ["Без льоду", "behz LYOH-doo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Вода", "voh-DAH"],
    "non-alcoholic-drinks.sparkling-water": ["Газована вода", "hah-zoh-VAH-nah voh-DAH"],
    "non-alcoholic-drinks.coffee": ["Кава", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Чай", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Молоко", "moh-loh-KOH"],
    "non-alcoholic-drinks.orange-juice": ["Апельсиновий сік", "ah-pehl-SEE-noh-vih SEEK"],
    "non-alcoholic-drinks.apple-juice": ["Яблучний сік", "YAH-blooch-nih SEEK"],
    "non-alcoholic-drinks.soda": ["Газований напій", "hah-zoh-VAH-nih nah-PEE"],
    "non-alcoholic-drinks.lemonade": ["Лимонад", "lih-moh-NAHD"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "h  g", meaning: "Ukrainian г is a soft “h” (HAH-noh), not a “g”; ґ is a hard “g” and is rare" },
    { symbol: "kh", meaning: "х: like Scottish “loch”" },
    { symbol: "zh  sh  shch  ch", meaning: "ж (the s in “measure”), ш, щ (a long soft “sh-ch”) and ч" },
    { symbol: "ts", meaning: "ц, as in “cats”" },
    { symbol: "ee  ih", meaning: "і is “ee”; и is “ih”, like “i” in “bit” said further back in the mouth" },
    { symbol: "yee  yeh  yah  yoo", meaning: "ї, є, я and ю; ї is always “yee”" },
    { symbol: "ny  ty  ly  sy", meaning: "a consonant followed by y is soft: the tongue lifts towards the roof of the mouth (нь, ть, ль, сь)" },
    { symbol: "oh", meaning: "an unstressed о stays “oh”: Ukrainian does not reduce its vowels the way Russian does" },
    { symbol: "r", meaning: "rolled, with one or two taps of the tongue" },
  ],
});
