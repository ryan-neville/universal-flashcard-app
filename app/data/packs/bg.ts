// Bulgarian pack (bg-BG).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "Вие" form
// ("Говорите ли…?", "Можете ли…?"). Past tenses and adjectives carry gender, so
// the card is the masculine form and `detail` gives the feminine where a woman
// would change it. A Bulgarian shakes the head for "yes" and nods for "no"; the
// "Да" card says so.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Bulgarian stress moves
// from word to word and is the least certain part of the respelling. Unstressed
// vowels are weaker in speech (а towards "uh", о towards "oo") but are written in
// full, as in the Russian and Ukrainian packs' plain respelling.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const bg = definePack({
  lang: "bg",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Здравейте", "zdrah-VAY-teh", "Informal: “Здравей” (zdrah-VAY), “Здрасти” (ZDRAH-stee) or “Привет” (pree-VEHT)"],
    "greetings.good-evening": ["Добър вечер", "DOH-buhr VEH-chehr"],
    "greetings.good-night": ["Лека нощ", "LEH-kah NOHSHT"],
    "greetings.goodbye": ["Довиждане", "doh-VEEZH-dah-neh", "Informal: “Чао” (CHOW)"],
    "greetings.see-you-later": ["До скоро", "doh SKOH-roh", "Literally “until soon”"],
    "greetings.thank-you": ["Благодаря", "blah-goh-dah-RYAH"],
    "greetings.thank-you-very-much": ["Много благодаря", "MNOH-goh blah-goh-dah-RYAH"],
    "greetings.youre-welcome": ["Няма защо", "NYAH-mah zah-SHTOH", "“Моля” (MOH-lyah) is also a usual reply to thanks"],
    "greetings.yes": ["Да", "DAH", "Bulgarians shake the head for “yes” and nod for “no”, the reverse of most countries"],
    "greetings.no": ["Не", "NEH"],
    "greetings.excuse-me": ["Извинете", "eez-vee-NEH-teh"],
    "greetings.sorry": ["Съжалявам", "suh-zhah-LYAH-vahm", "“Извинявайте” (eez-vee-NYAH-vahy-teh) says “I apologise”"],
    "greetings.please": ["Моля", "MOH-lyah", "“Моля” also means “you’re welcome” and “pardon?”"],
    "greetings.nice-to-meet-you": ["Приятно ми е", "pree-YAHT-noh mee EH"],
    "greetings.my-name-is": ["Казвам се ___", "KAHZ-vahm seh ___"],
    "greetings.dont-understand": ["Не разбирам", "neh rahz-BEE-rahm"],
    "greetings.speak-english": ["Говорите ли английски?", "goh-VOH-ree-teh lee ahn-GLEE-skee"],
    "greetings.dont-speak-language": ["Не говоря добре български", "neh goh-VOH-ryah DOHB-reh BUHL-gahr-skee"],
    "greetings.how-are-you": ["Как сте?", "KAHK steh", "Informal: “Как си?” (KAHK see)"],

    // Getting Around
    "getting-around.where-is": ["Къде е ___?", "kuh-DEH eh ___"],
    "getting-around.station": ["Гара", "GAH-rah", "“Автогара” (ahv-toh-GAH-rah) is the bus station"],
    "getting-around.airport": ["Летище", "leh-TEE-shteh"],
    "getting-around.bus-stop": ["Автобусна спирка", "ahv-toh-BOOS-nah SPEER-kah"],
    "getting-around.taxi": ["Такси", "tahk-SEE"],
    "getting-around.platform": ["Перон", "peh-ROHN"],
    "getting-around.ticket": ["Билет", "bee-LEHT"],
    "getting-around.one-ticket": ["Един билет, моля", "eh-DEEN bee-LEHT MOH-lyah"],
    "getting-around.train-to": ["Този влак отива ли до ___?", "TOH-zee VLAHK oh-TEE-vah lee doh ___"],
    "getting-around.exit": ["Изход", "EEZ-khoht"],
    "getting-around.entrance": ["Вход", "FKHOHT"],
    "getting-around.left": ["Наляво", "nah-LYAH-voh"],
    "getting-around.right": ["Надясно", "nah-DYAHS-noh"],
    "getting-around.straight-ahead": ["Направо", "nah-PRAH-voh"],
    "getting-around.far": ["Далече ли е?", "dah-LEH-cheh lee EH"],
    "getting-around.to-place": ["До ___, моля", "doh ___ MOH-lyah"],

    // Dining
    "dining.how-many": ["Колко души сте?", "KOHL-koh doo-SHEE steh"],
    "dining.table-for": ["Маса за ___ души", "MAH-sah zah ___ doo-SHEE"],
    "dining.table-1": ["Маса за един човек", "MAH-sah zah eh-DEEN choh-VEHK"],
    "dining.table-2": ["Маса за двама", "MAH-sah zah DVAH-mah"],
    "dining.table-3": ["Маса за трима", "MAH-sah zah TREE-mah"],
    "dining.table-4": ["Маса за четирима", "MAH-sah zah cheh-TEE-ree-mah"],
    "dining.eat-in": ["Ще ям тук", "shteh YAHM TOOK"],
    "dining.take-out": ["За вкъщи", "zah FKUH-shtee", "Literally “for home”; “за навън” (zah nah-VUHN) means the same"],
    "dining.menu": ["Менюто, моля", "meh-NYOO-toh MOH-lyah"],
    "dining.recommend": ["Какво препоръчвате?", "kahk-VOH preh-poh-RUHCH-vah-teh"],
    "dining.ill-have": ["Ще взема това", "shteh VZEH-mah toh-VAH"],
    "dining.one-more": ["Още един, моля", "OH-shteh eh-DEEN MOH-lyah", "Още една for a feminine word, such as “бира” (a beer)"],
    "dining.same-again": ["Същото, моля", "SUH-shtoh-toh MOH-lyah"],
    "dining.delicious": ["Вкусно", "FKOOS-noh"],
    "dining.cheers": ["Наздраве!", "nahz-DRAH-veh"],
    "dining.water": ["Вода, моля", "voh-DAH MOH-lyah"],
    "dining.check": ["Сметката, моля", "SMEHT-kah-tah MOH-lyah"],
    "dining.english-menu": ["Имате ли меню на английски?", "EE-mah-teh lee meh-NYOO nah ahn-GLEE-skee"],
    "dining.allergy": ["Имам алергия към ___", "EE-mahm ah-LEHR-gee-yah kuhm ___"],
    "dining.vegetarian": [
      "Аз съм вегетарианец",
      "ahz suhm veh-geh-tah-ree-AH-nehts",
      "Вегетарианка if you are a woman (veh-geh-tah-ree-AHN-kah)",
    ],
    "dining.hot": ["Горещо", "goh-REH-shtoh"],
    "dining.cold": ["Студено", "stoo-DEH-noh"],
    "dining.service-included": [
      "Обслужването включено ли е?",
      "ohp-SLOOZH-vah-neh-toh fklyoo-CHEH-noh lee eh",
      "A tip of about ten per cent is usual",
    ],

    // Shopping
    "shopping.how-much": ["Колко струва това?", "KOHL-koh STROO-vah toh-VAH"],
    "shopping.just-looking": ["Само разглеждам, благодаря", "SAH-moh rahz-GLEHZH-dahm blah-goh-dah-RYAH"],
    "shopping.do-you-have": ["Имате ли ___?", "EE-mah-teh lee ___"],
    "shopping.ill-take-it": ["Ще го взема", "shteh goh VZEH-mah", "Ще я взема (shteh yah VZEH-mah) for a feminine thing"],
    "shopping.pay-card": ["Мога ли да платя с карта?", "MOH-gah lee dah plah-TYAH s KAHR-tah"],
    "shopping.cash": ["В брой", "v BROY", "Literally “in cash”"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Касова бележка", "KAH-soh-vah beh-LEHSH-kah"],
    "shopping.too-expensive": ["Твърде скъпо", "TVUHR-deh SKUH-poh"],
    "shopping.smaller-size": ["Имате ли по-малък размер?", "EE-mah-teh lee poh-MAH-luhk rahz-MEHR"],
    "shopping.bigger-size": ["Имате ли по-голям размер?", "EE-mah-teh lee poh-goh-LYAHM rahz-MEHR"],
    "shopping.try-on": ["Мога ли да го пробвам?", "MOH-gah lee dah goh PROHB-vahm"],

    // Hotel
    "hotel.reservation": ["Имам резервация", "EE-mahm reh-zehr-VAH-tsee-yah"],
    "hotel.check-in": ["Настаняване", "nah-stah-NYAH-vah-neh"],
    "hotel.check-out": ["Освобождаване на стаята", "ohs-voh-BOHZH-dah-vah-neh nah STAH-yah-tah"],
    "hotel.key": ["Ключ", "KLYOOCH"],
    "hotel.luggage": ["Багаж", "bah-GAHSH"],
    "hotel.keep-luggage": ["Можете ли да пазите багажа ми?", "MOH-zheh-teh lee dah PAH-zee-teh bah-GAH-zhah mee"],
    "hotel.luggage-until": [
      "Можете ли да пазите багажа ми до три часа следобед?",
      "MOH-zheh-teh lee dah PAH-zee-teh bah-GAH-zhah mee doh TREE chah-SAH sleh-DOH-beht",
    ],
    "hotel.breakfast": ["Включена ли е закуската?", "fklyoo-CHEH-nah lee eh zah-KOOS-kah-tah"],
    "hotel.towel": ["Хавлия", "khahv-LEE-yah"],
    "hotel.wifi": ["Има ли уайфай?", "EE-mah lee WAHY-fahy"],
    "hotel.wifi-password": ["Каква е паролата за уайфай?", "kahk-VAH eh pah-ROH-lah-tah zah WAHY-fahy"],
    "hotel.checkout-time": [
      "До колко часа трябва да напусна стаята?",
      "doh KOHL-koh chah-SAH TRYAHB-vah dah nah-POOS-nah STAH-yah-tah",
    ],

    // Emergencies & Health
    "emergencies.help": ["Помощ!", "POH-mohsht"],
    "emergencies.ambulance": [
      "Извикайте линейка",
      "eez-vee-KAHY-teh lee-NAY-kah",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Извикайте полиция",
      "eez-vee-KAHY-teh poh-LEE-tsee-yah",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Трябва ми лекар", "TRYAHB-vah mee LEH-kahr"],
    "emergencies.sick": ["Болен съм", "BOH-lehn suhm", "Болна съм if you are a woman (BOHL-nah suhm)"],
    "emergencies.hospital": ["Болница", "BOHL-nee-tsah"],
    "emergencies.pharmacy": ["Аптека", "ahp-TEH-kah"],
    "emergencies.hurts-here": ["Боли ме тук", "BOH-lee meh TOOK"],
    "emergencies.lost": ["Изгубих се", "eez-GOO-beekh seh"],
    "emergencies.lost-passport": ["Загубих паспорта си", "zah-GOO-beekh PAHS-pohr-tah see"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Къде е тоалетната?", "kuh-DEH eh toh-ah-LEHT-nah-tah"],
    "everyday.take-photo": ["Може ли да снимам?", "MOH-zheh lee dah SNEE-mahm"],
    "everyday.is-ok": ["Всичко наред ли е?", "FSEECH-koh nah-REHT lee EH"],
    "everyday.its-ok": ["Няма проблем", "NYAH-mah proh-BLEHM"],
    "everyday.one-moment": ["Един момент, моля", "eh-DEEN moh-MEHNT MOH-lyah"],
    "everyday.understood": ["Разбирам", "rahz-BEE-rahm"],
    "everyday.slowly": ["По-бавно, моля", "poh-BAHV-noh MOH-lyah"],
    "everyday.say-again": ["Можете ли да повторите?", "MOH-zheh-teh lee dah pohf-TOH-ree-teh"],
    "everyday.beautiful": ["Красиво е", "krah-SEE-voh eh"],
    "everyday.great": ["Чудесно!", "choo-DEHS-noh"],
    "everyday.no-smoking": ["Не се пуши", "neh seh poo-SHEE"],
    "everyday.what-time": ["Колко е часът?", "KOHL-koh eh chah-SUHT"],
    "everyday.im-from": ["Аз съм от ___", "ahz suhm oht ___"],

    // Numbers
    "numbers.0": ["нула", "NOO-lah"],
    "numbers.1": ["едно", "ehd-NOH", "Counting: “едно”; before a masculine noun “един” (eh-DEEN), before a feminine one “една” (ehd-NAH)"],
    "numbers.2": ["две", "DVEH", "Before a masculine noun it is “два” (DVAH)"],
    "numbers.3": ["три", "TREE"],
    "numbers.4": ["четири", "CHEH-tee-ree"],
    "numbers.5": ["пет", "PEHT"],
    "numbers.6": ["шест", "SHEHST"],
    "numbers.7": ["седем", "SEH-dehm"],
    "numbers.8": ["осем", "OH-sehm"],
    "numbers.9": ["девет", "DEH-veht"],
    "numbers.10": ["десет", "DEH-seht"],
    "numbers.20": ["двадесет", "dvah-DEH-seht"],
    "numbers.30": ["тридесет", "tree-DEH-seht"],
    "numbers.40": ["четиридесет", "cheh-tee-ree-DEH-seht"],
    "numbers.50": ["петдесет", "peht-DEH-seht"],
    "numbers.100": ["сто", "STOH"],
    "numbers.1000": ["хиляда", "khee-LYAH-dah"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Бира", "BEE-rah"],
    "alcoholic-drinks.draft-beer": ["Наливна бира", "nah-LEEV-nah BEE-rah"],
    "alcoholic-drinks.red-wine": ["Червено вино", "chehr-VEH-noh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Бяло вино", "BYAH-loh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": ["Пенливо вино", "pehn-LEE-voh VEE-noh", "“Шампанско” (shahm-PAHN-skoh) is also used for any sparkling wine"],
    "alcoholic-drinks.whisky": ["Уиски", "OO-ees-kee"],
    "alcoholic-drinks.vodka": ["Водка", "VOHD-kah"],
    "alcoholic-drinks.gin": ["Джин", "JEEN"],
    "alcoholic-drinks.rum": ["Ром", "ROHM"],
    "alcoholic-drinks.cocktail": ["Коктейл", "kohk-TAYL"],
    "alcoholic-drinks.with-ice": ["С лед", "s LEHT"],
    "alcoholic-drinks.no-ice": ["Без лед", "behz LEHT"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Вода", "voh-DAH"],
    "non-alcoholic-drinks.sparkling-water": ["Газирана вода", "gah-ZEE-rah-nah voh-DAH", "Still water is “негазирана вода” (neh-gah-ZEE-rah-nah voh-DAH)"],
    "non-alcoholic-drinks.coffee": ["Кафе", "kah-FEH"],
    "non-alcoholic-drinks.tea": ["Чай", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Мляко", "MLYAH-koh"],
    "non-alcoholic-drinks.orange-juice": ["Портокалов сок", "pohr-toh-KAH-lohf SOHK"],
    "non-alcoholic-drinks.apple-juice": ["Ябълков сок", "YAH-buhl-kohf SOHK"],
    "non-alcoholic-drinks.soda": ["Газирана напитка", "gah-ZEE-rah-nah nah-PEET-kah"],
    "non-alcoholic-drinks.lemonade": ["Лимонада", "lee-moh-NAH-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; Bulgarian stress moves from word to word" },
    { symbol: "uh", meaning: "ъ: a short, deep “uh”, like the u in “cut”, said further back in the mouth" },
    { symbol: "zh  sh  sht  ch  ts", meaning: "ж (the s in “measure”), ш, щ (“sht”), ч and ц (as in “cats”)" },
    { symbol: "kh", meaning: "х: like Scottish “loch”" },
    { symbol: "ee", meaning: "и: “ee” as in “see”" },
    { symbol: "yah  yoo  yeh", meaning: "я, ю and е after a consonant softens it: “моля” is MOH-lyah, “менюто” is meh-NYOO-toh" },
    { symbol: "ay  ahy  oy", meaning: "ей, ай and ой: as in “day”, “eye” and “boy”" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
    { symbol: "reduced vowels", meaning: "an unstressed а is a little like “uh” and an unstressed о a little like “oo”; they are still written in full" },
  ],
});
