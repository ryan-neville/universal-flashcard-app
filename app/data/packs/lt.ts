// Lithuanian pack (lt-LT).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite plural
// "jūs" forms ("Ar turite…?", "Ar galite…?"). Lithuanian nouns change their ending
// with the case, so a blank that would need one is left bare and `detail` says
// which ending it takes. Adjectives and some past tenses carry gender, so the card
// is the masculine form and `detail` gives the feminine where a woman would change
// it, and cards that can be said without gender (Turiu alergiją, Pasiklydau) are.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Lithuanian stress is a
// pitch accent that can fall on any syllable and moves as a word changes, so it is
// the least certain part of the respelling.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const lt = definePack({
  lang: "lt",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Laba diena", "LAH-bah dyeh-NAH", "Informal: “Labas” (LAH-bahs) or “Sveiki” (SVAY-kee)"],
    "greetings.good-evening": ["Labas vakaras", "LAH-bahs VAH-kah-rahs"],
    "greetings.good-night": ["Labos nakties", "LAH-bohs NAHK-tyehs"],
    "greetings.goodbye": ["Viso gero", "VEE-soh GEH-roh", "Informal: “Iki” (EE-kee) or “Sudie” (soo-DYEH)"],
    "greetings.see-you-later": ["Iki pasimatymo", "EE-kee pah-sih-mah-TEE-moh", "Literally “until we see each other again”"],
    "greetings.thank-you": ["Ačiū", "AH-choo"],
    "greetings.thank-you-very-much": ["Labai ačiū", "lah-BAHY AH-choo"],
    "greetings.youre-welcome": ["Prašom", "prah-SHOHM", "“Nėra už ką” (nay-RAH oosh KAH) means “it’s nothing”"],
    "greetings.yes": ["Taip", "TAHYP"],
    "greetings.no": ["Ne", "NEH"],
    "greetings.excuse-me": ["Atleiskite", "aht-LAYS-kih-teh"],
    "greetings.sorry": ["Atsiprašau", "aht-sih-prah-SHOW", "Also used to get someone’s attention or to pass by"],
    "greetings.please": ["Prašau", "prah-SHOW", "“Prašom” (prah-SHOHM) is also “here you are” and “you’re welcome”"],
    "greetings.nice-to-meet-you": ["Malonu susipažinti", "mah-LOH-noo soo-sih-pah-ZHIHN-tih"],
    "greetings.my-name-is": ["Mano vardas yra ___", "MAH-noh VAHR-dahs ee-RAH ___"],
    "greetings.dont-understand": ["Nesuprantu", "neh-soo-PRAHN-too"],
    "greetings.speak-english": ["Ar kalbate angliškai?", "ahr kahl-BAH-teh AHNG-lihsh-kahy"],
    "greetings.dont-speak-language": ["Prastai kalbu lietuviškai", "prahs-TAHY KAHL-boo lyeh-too-VIHSH-kahy"],
    "greetings.how-are-you": ["Kaip jums sekasi?", "KAHYP YOOMS seh-KAH-sih", "Informal: “Kaip sekasi?” (KAHYP seh-KAH-sih)"],

    // Getting Around
    "getting-around.where-is": ["Kur yra ___?", "KOOR ee-RAH ___"],
    "getting-around.station": ["Traukinių stotis", "trow-KIH-nyoo stoh-TIHS"],
    "getting-around.airport": ["Oro uostas", "OH-roh WOH-stahs"],
    "getting-around.bus-stop": ["Autobusų stotelė", "ow-toh-BOO-soo stoh-TEH-lay"],
    "getting-around.taxi": ["Taksi", "TAHK-see"],
    "getting-around.platform": ["Peronas", "peh-ROH-nahs"],
    "getting-around.ticket": ["Bilietas", "BIH-lyeh-tahs"],
    "getting-around.one-ticket": ["Vieną bilietą, prašau", "VYEH-nah BIH-lyeh-tah prah-SHOW"],
    "getting-around.train-to": ["Ar šis traukinys važiuoja į ___?", "ahr SHIHS trow-kih-NEES vah-ZHWOH-yah ee ___"],
    "getting-around.exit": ["Išėjimas", "ih-shay-YIH-mahs"],
    "getting-around.entrance": ["Įėjimas", "ee-ay-YIH-mahs"],
    "getting-around.left": ["Kairėn", "KAHY-rayn", "“Į kairę” (ee KAHY-reh) is the same, a little more formal"],
    "getting-around.right": ["Dešinėn", "deh-shih-NAYN", "“Į dešinę” (ee DEH-shih-neh) is the same, a little more formal"],
    "getting-around.straight-ahead": ["Tiesiai", "TYEH-syahy"],
    "getting-around.far": ["Ar tai toli?", "ahr tahy toh-LIH"],
    "getting-around.to-place": ["Į ___, prašau", "ee ___ prah-SHOW"],

    // Dining
    "dining.how-many": ["Kiek žmonių?", "KYEHK zhmoh-NYOO"],
    "dining.table-for": [
      "Staliukas ___ žmonėms",
      "stah-LYOO-kahs ___ zhmoh-NAYMS",
      "Put the number in the dative: “dviem” (two), “trims” (three), “penkiems” (five)",
    ],
    "dining.table-1": ["Staliukas vienam žmogui", "stah-LYOO-kahs VYEH-nahm ZHMOH-gwee"],
    "dining.table-2": ["Staliukas dviem žmonėms", "stah-LYOO-kahs DVYEHM zhmoh-NAYMS"],
    "dining.table-3": ["Staliukas trims žmonėms", "stah-LYOO-kahs TRIMS zhmoh-NAYMS"],
    "dining.table-4": ["Staliukas keturiems žmonėms", "stah-LYOO-kahs keh-TOO-ryehms zhmoh-NAYMS"],
    "dining.eat-in": ["Valgysiu čia", "VAHL-gee-syoo CHEH"],
    "dining.take-out": ["Išsinešti", "ih-sih-NEHSH-tih"],
    "dining.menu": ["Meniu, prašau", "meh-NYOO prah-SHOW"],
    "dining.recommend": ["Ką rekomenduojate?", "KAH reh-koh-mehn-DWOH-yah-teh"],
    "dining.ill-have": ["Imsiu tai", "IHM-syoo TAHY"],
    "dining.one-more": ["Dar vieną, prašau", "DAHR VYEH-nah prah-SHOW"],
    "dining.same-again": ["Tą patį, prašau", "TAH PAH-tee prah-SHOW"],
    "dining.delicious": ["Labai skanu", "lah-BAHY skah-NOO"],
    "dining.cheers": ["Į sveikatą!", "ee SVAY-kah-tah"],
    "dining.water": ["Vandens, prašau", "vahn-DEHNS prah-SHOW"],
    "dining.check": ["Sąskaitą, prašau", "SAHS-kahy-tah prah-SHOW"],
    "dining.english-menu": ["Ar turite meniu angliškai?", "ahr TOO-rih-teh meh-NYOO AHNG-lihsh-kahy"],
    "dining.allergy": [
      "Turiu alergiją ___",
      "TOO-ryoo ah-lehr-GEE-yah ___",
      "The food takes the dative ending: “Turiu alergiją riešutams” (I am allergic to nuts)",
    ],
    "dining.vegetarian": [
      "Esu vegetaras",
      "eh-SOO veh-geh-TAH-rahs",
      "Vegetarė if you are a woman (veh-geh-tah-RAY)",
    ],
    "dining.hot": ["Karštas", "KAHRSH-tahs", "Karšta for a feminine word, such as “karšta sriuba” (hot soup)"],
    "dining.cold": ["Šaltas", "SHAHL-tahs", "Šalta for a feminine word, such as “šalta sriuba” (cold soup)"],
    "dining.service-included": [
      "Ar aptarnavimas įskaičiuotas?",
      "ahr ahp-tahr-nah-VIH-mahs ees-kahy-CHWOH-tahs",
      "Service is often not included; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Kiek tai kainuoja?", "KYEHK tahy kahy-NWOH-yah"],
    "shopping.just-looking": ["Tik žiūriu, ačiū", "TIHK ZHYOO-ryoo AH-choo"],
    "shopping.do-you-have": ["Ar turite ___?", "ahr TOO-rih-teh ___"],
    "shopping.ill-take-it": ["Imsiu tai", "IHM-syoo TAHY"],
    "shopping.pay-card": ["Ar galiu mokėti kortele?", "ahr gah-LYOO moh-KAY-tih kohr-TEH-leh"],
    "shopping.cash": ["Grynais", "GREE-nahys", "Literally “in cash”"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Čekis", "CHEH-kihs"],
    "shopping.too-expensive": ["Per brangu", "pehr brahn-GOO"],
    "shopping.smaller-size": ["Ar turite mažesnį dydį?", "ahr TOO-rih-teh mah-ZHEHS-nee DEE-dee"],
    "shopping.bigger-size": ["Ar turite didesnį dydį?", "ahr TOO-rih-teh dih-DEHS-nee DEE-dee"],
    "shopping.try-on": ["Ar galiu pasimatuoti?", "ahr gah-LYOO pah-sih-mah-TWOH-tih"],

    // Hotel
    "hotel.reservation": ["Turiu rezervaciją", "TOO-ryoo reh-zehr-VAH-tsee-yah"],
    "hotel.check-in": ["Registracija", "reh-gihs-TRAH-tsee-yah"],
    "hotel.check-out": ["Išsiregistravimas", "ih-sih-reh-gihs-trah-VIH-mahs"],
    "hotel.key": ["Raktas", "RAHK-tahs"],
    "hotel.luggage": ["Bagažas", "bah-GAH-zhahs"],
    "hotel.keep-luggage": ["Ar galėtumėte pasaugoti mano bagažą?", "ahr gah-lay-TOO-may-teh pah-sow-GOH-tih MAH-noh bah-GAH-zhah"],
    "hotel.luggage-until": [
      "Ar galėtumėte pasaugoti mano bagažą iki trijų popiet?",
      "ahr gah-lay-TOO-may-teh pah-sow-GOH-tih MAH-noh bah-GAH-zhah IH-kee TRIH-yoo poh-PYEHT",
    ],
    "hotel.breakfast": ["Ar pusryčiai įskaičiuoti?", "ahr POOS-ree-chyahy ees-kahy-CHWOH-tih"],
    "hotel.towel": ["Rankšluostis", "RAHNK-shlwohs-tihs"],
    "hotel.wifi": ["Ar yra wifi?", "ahr ee-RAH VAHY-fahy"],
    "hotel.wifi-password": ["Koks yra wifi slaptažodis?", "KOHKS ee-RAH VAHY-fahy slahp-TAH-zhoh-dihs"],
    "hotel.checkout-time": ["Kada reikia išsiregistruoti?", "kah-DAH RAYK-yah ih-sih-reh-gihs-TRWOH-tih"],

    // Emergencies & Health
    "emergencies.help": ["Padėkite!", "pah-DAY-kih-teh", "“Gelbėkite!” (GEHL-bay-kih-teh) means “save me!”"],
    "emergencies.ambulance": [
      "Iškvieskite greitąją pagalbą",
      "ihsh-KVYEHS-kih-teh grayt-AH-yah pah-GAHL-bah",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Iškvieskite policiją",
      "ihsh-KVYEHS-kih-teh poh-LIH-tsih-yah",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Man reikia gydytojo", "MAHN RAYK-yah gee-DEE-toh-yoh"],
    "emergencies.sick": ["Aš sergu", "AHSH SEHR-goo"],
    "emergencies.hospital": ["Ligoninė", "lih-GOH-nih-nay"],
    "emergencies.pharmacy": ["Vaistinė", "VAHYS-tih-nay"],
    "emergencies.hurts-here": ["Čia skauda", "CHEH SKOW-dah"],
    "emergencies.lost": ["Pasiklydau", "pah-sihk-LEE-dow"],
    "emergencies.lost-passport": ["Pamečiau pasą", "pah-MEH-chyow PAH-sah"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Kur yra tualetas?", "KOOR ee-RAH too-ah-LEH-tahs"],
    "everyday.take-photo": ["Ar galiu fotografuoti?", "ahr gah-LYOO foh-toh-grah-FWOH-tih"],
    "everyday.is-ok": ["Ar viskas gerai?", "ahr VIHS-kahs geh-RAHY"],
    "everyday.its-ok": ["Nėra problemų", "nay-RAH proh-bleh-MOO"],
    "everyday.one-moment": ["Minutėlę, prašau", "mih-noo-TAY-lay prah-SHOW"],
    "everyday.understood": ["Suprantu", "soo-PRAHN-too"],
    "everyday.slowly": ["Lėčiau, prašau", "LAY-chyow prah-SHOW"],
    "everyday.say-again": ["Ar galite pakartoti?", "ahr GAH-lih-teh pah-kahr-TOH-tih"],
    "everyday.beautiful": ["Gražu", "grah-ZHOO"],
    "everyday.great": ["Puiku!", "POOY-koo"],
    "everyday.no-smoking": ["Rūkyti draudžiama", "roo-KEE-tih DROWD-zhyah-mah"],
    "everyday.what-time": ["Kiek valandų?", "KYEHK vah-lahn-DOO", "Or “Kiek dabar valandų?” (KYEHK DAH-bahr vah-lahn-DOO), “what time is it now?”"],
    "everyday.im-from": ["Aš esu iš ___", "AHSH eh-SOO ihsh ___", "The place takes the genitive ending: “iš Anglijos” (from England)"],

    // Numbers
    "numbers.0": ["nulis", "NOO-lihs"],
    "numbers.1": ["vienas", "VYEH-nahs", "Viena (VYEH-nah) before a feminine noun"],
    "numbers.2": ["du", "DOO", "Dvi (DVIH) before a feminine noun"],
    "numbers.3": ["trys", "TREES"],
    "numbers.4": ["keturi", "keh-TOO-rih", "Keturios (keh-TOO-ryohs) before a feminine noun"],
    "numbers.5": ["penki", "pehn-KIH", "Penkios (PEHN-kyohs) before a feminine noun"],
    "numbers.6": ["šeši", "sheh-SHIH"],
    "numbers.7": ["septyni", "sehp-tee-NIH"],
    "numbers.8": ["aštuoni", "ahsh-TWOH-nih"],
    "numbers.9": ["devyni", "deh-vee-NIH"],
    "numbers.10": ["dešimt", "DEH-shihmt"],
    "numbers.20": ["dvidešimt", "DVIH-deh-shihmt"],
    "numbers.30": ["trisdešimt", "TRIHS-deh-shihmt"],
    "numbers.40": ["keturiasdešimt", "keh-TOO-ryahs-deh-shihmt"],
    "numbers.50": ["penkiasdešimt", "PEHN-kyahs-deh-shihmt"],
    "numbers.100": ["šimtas", "SHIHM-tahs"],
    "numbers.1000": ["tūkstantis", "TOOK-stahn-tihs"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Alus", "AH-loos"],
    "alcoholic-drinks.draft-beer": ["Statinis alus", "stah-tih-NIHS AH-loos"],
    "alcoholic-drinks.red-wine": ["Raudonasis vynas", "row-DOH-nah-sihs VEE-nahs"],
    "alcoholic-drinks.white-wine": ["Baltasis vynas", "bahl-TAH-sihs VEE-nahs"],
    "alcoholic-drinks.sparkling-wine": ["Putojantis vynas", "poo-TOH-yahn-tihs VEE-nahs"],
    "alcoholic-drinks.whisky": ["Viskis", "VIHS-kihs"],
    "alcoholic-drinks.vodka": ["Degtinė", "dehg-TIH-nay"],
    "alcoholic-drinks.gin": ["Džinas", "JEE-nahs"],
    "alcoholic-drinks.rum": ["Romas", "ROH-mahs"],
    "alcoholic-drinks.cocktail": ["Kokteilis", "kohk-TAY-lihs"],
    "alcoholic-drinks.with-ice": ["Su ledu", "soo leh-DOO"],
    "alcoholic-drinks.no-ice": ["Be ledo", "beh LEH-doh"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vanduo", "vahn-DWOH"],
    "non-alcoholic-drinks.sparkling-water": ["Gazuotas vanduo", "gah-ZWOH-tahs vahn-DWOH", "Still water is “negazuotas vanduo” (NEH-gah-zwoh-tahs vahn-DWOH)"],
    "non-alcoholic-drinks.coffee": ["Kava", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Arbata", "ahr-BAH-tah"],
    "non-alcoholic-drinks.milk": ["Pienas", "PYEH-nahs"],
    "non-alcoholic-drinks.orange-juice": ["Apelsinų sultys", "ah-pehl-SIH-noo SOOL-tees"],
    "non-alcoholic-drinks.apple-juice": ["Obuolių sultys", "oh-BWOH-lyoo SOOL-tees"],
    "non-alcoholic-drinks.soda": ["Gaivusis gėrimas", "gahy-VOO-sihs GAY-rih-mahs"],
    "non-alcoholic-drinks.lemonade": ["Limonadas", "lih-moh-NAH-dahs"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; Lithuanian stress is a pitch accent that can fall on any syllable" },
    { symbol: "ch  sh  zh  ts", meaning: "č, š, ž and c (as in “cats”); dž is “j” as in “jam”" },
    { symbol: "y", meaning: "j: the “y” of “yes”; after a consonant it softens it: “kyeh”, “lyoo”" },
    { symbol: "ee  ih", meaning: "y and į are a long “ee”; a short i is “ih”, like the “i” in “bit”" },
    { symbol: "ay", meaning: "ė: a long, closed “ay”, as in “say”" },
    { symbol: "ah  oo", meaning: "ą is a long “ah”; ū and ų are a long “oo”; a and u alone are short" },
    { symbol: "yeh  woh", meaning: "ie is one syllable, “yeh”; uo is one syllable, “woh”" },
    { symbol: "ahy  ay  ow  ooy", meaning: "the diphthongs ai (eye), ei (say), au (cow) and ui (“oo-ee” said fast)" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
    { symbol: "soft consonants", meaning: "a consonant before i, ie, ė, e and y is said lightly softened: this is why “kiek” is KYEHK" },
  ],
});
