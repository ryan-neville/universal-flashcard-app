// Estonian pack (et-EE).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite plural
// "te" forms ("Kas te…?", "Kutsuge…"). Estonian has no grammatical gender, so no
// card needs a feminine form. Estonian nouns change their ending with the case; a
// blank that needs one is left bare and `detail` says which. Estonian also has
// three lengths of sound (short, long, overlong) that the respelling cannot show:
// double letters are simply held longer.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Estonian stress is the
// first syllable of a word; small function words (the question word "kas", "ma",
// "te", "mis") are left in lowercase, and a one-syllable content word is
// capitalised.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const et = definePack({
  lang: "et",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Tere", "TEH-reh", "“Tere päevast” (TEH-reh PAE-vahst) is the fuller “good day”; informal: “Tervist” (TEHR-vihst) or “Hei” (HAY)"],
    "greetings.good-evening": ["Tere õhtust", "TEH-reh UHH-toost"],
    "greetings.good-night": ["Head ööd", "HEH-ahd URD"],
    "greetings.goodbye": ["Nägemist", "NAE-geh-mihst", "“Head aega” (HEH-ahd AH-eh-gah) means “good time”"],
    "greetings.see-you-later": ["Näeme hiljem", "NAE-eh-meh HIHL-yehm"],
    "greetings.thank-you": ["Aitäh", "AHY-tae", "“Tänan” (TAE-nahn) is a little more formal"],
    "greetings.thank-you-very-much": ["Suur aitäh", "SOOR AHY-tae"],
    "greetings.youre-welcome": ["Pole tänu väärt", "POH-leh TAE-noo VAERT", "Literally “not worth thanks”; “Palun” (PAH-loon) is also a usual reply to thanks"],
    "greetings.yes": ["Jah", "YAH"],
    "greetings.no": ["Ei", "AY"],
    "greetings.excuse-me": ["Vabandage", "VAH-bahn-dah-geh", "Informal: “Vabanda” (VAH-bahn-dah)"],
    "greetings.sorry": ["Vabandust", "VAH-bahn-doost"],
    "greetings.please": ["Palun", "PAH-loon", "“Palun” also means “here you are” and “you’re welcome”"],
    "greetings.nice-to-meet-you": ["Meeldiv tutvuda", "MAYL-dihv TOOT-voo-dah"],
    "greetings.my-name-is": ["Minu nimi on ___", "MIH-noo NIH-mih ohn ___"],
    "greetings.dont-understand": ["Ma ei saa aru", "mah ay SAH AH-roo"],
    "greetings.speak-english": ["Kas te räägite inglise keelt?", "kahs teh RAE-gih-teh IHNG-glih-seh KAYLT"],
    "greetings.dont-speak-language": ["Ma räägin halvasti eesti keelt", "mah RAE-gihn HAHL-vahs-tih EHS-tih KAYLT"],
    "greetings.how-are-you": ["Kuidas teil läheb?", "KOOY-dahs TAYL LAE-hehp", "Informal: “Kuidas läheb?” (KOOY-dahs LAE-hehp)"],

    // Getting Around
    "getting-around.where-is": ["Kus on ___?", "KOOS ohn ___"],
    "getting-around.station": ["Raudteejaam", "ROWD-tay-yahm"],
    "getting-around.airport": ["Lennujaam", "LEHN-noo-yahm"],
    "getting-around.bus-stop": ["Bussipeatus", "BOOS-sih-peh-ah-toos"],
    "getting-around.taxi": ["Takso", "TAHK-soh"],
    "getting-around.platform": ["Platvorm", "PLAHT-vohrm"],
    "getting-around.ticket": ["Pilet", "PIH-leht"],
    "getting-around.one-ticket": ["Üks pilet, palun", "EWKS PIH-leht PAH-loon"],
    "getting-around.train-to": ["Kas see rong läheb ___ poole?", "kahs SAY ROHNG LAE-hehp ___ POH-oh-leh"],
    "getting-around.exit": ["Väljapääs", "VAEL-yah-paes"],
    "getting-around.entrance": ["Sissepääs", "SIHS-seh-paes"],
    "getting-around.left": ["Vasakule", "VAH-sah-koo-leh"],
    "getting-around.right": ["Paremale", "PAH-reh-mah-leh"],
    "getting-around.straight-ahead": ["Otse", "OHT-seh"],
    "getting-around.far": ["Kas see on kaugel?", "kahs SAY ohn KOW-gehl"],
    "getting-around.to-place": [
      "Palun ___",
      "PAH-loon ___",
      "“To” a place is an ending, -sse or -le: “Palun lennujaama” (to the airport, please)",
    ],

    // Dining
    "dining.how-many": ["Mitu inimest?", "MIH-too IH-nih-mehst"],
    "dining.table-for": [
      "Laud ___ inimesele",
      "LOWD ___ IH-nih-meh-seh-leh",
      "Put the number first in the -le form: “kahele” (two), “kolmele” (three), “viiele” (five)",
    ],
    "dining.table-1": ["Laud ühele inimesele", "LOWD EW-heh-leh IH-nih-meh-seh-leh"],
    "dining.table-2": ["Laud kahele inimesele", "LOWD KAH-heh-leh IH-nih-meh-seh-leh"],
    "dining.table-3": ["Laud kolmele inimesele", "LOWD KOHL-meh-leh IH-nih-meh-seh-leh"],
    "dining.table-4": ["Laud neljale inimesele", "LOWD NEHL-yah-leh IH-nih-meh-seh-leh"],
    "dining.eat-in": ["Siin", "SEEN"],
    "dining.take-out": ["Kaasa", "KAH-sah", "Literally “along”: “kaasa võtmiseks” means “to take with you”"],
    "dining.menu": ["Menüüd, palun", "MEH-newd PAH-loon"],
    "dining.recommend": ["Mida te soovitate?", "MIH-dah teh SOH-oh-vih-tah-teh"],
    "dining.ill-have": ["Ma võtan selle", "mah VUH-tahn SEHL-leh"],
    "dining.one-more": ["Veel üks, palun", "VAYL EWKS PAH-loon"],
    "dining.same-again": ["Sama, palun", "SAH-mah PAH-loon"],
    "dining.delicious": ["Väga maitsev", "VAE-gah MAHYT-sehv"],
    "dining.cheers": ["Terviseks!", "TEHR-vih-sehks"],
    "dining.water": ["Vett, palun", "VEHT PAH-loon"],
    "dining.check": ["Arvet, palun", "AHR-veht PAH-loon"],
    "dining.english-menu": ["Kas teil on menüü inglise keeles?", "kahs TAYL ohn MEH-new IHNG-glih-seh KAY-lehs"],
    "dining.allergy": [
      "Mul on ___ allergia",
      "mool ohn ___ AHL-lehr-gih-ah",
      "Put the food first in the genitive: “Mul on pähkli allergia” (I have a nut allergy)",
    ],
    "dining.vegetarian": ["Ma olen taimetoitlane", "mah OH-lehn TAHY-meh-toyt-lah-neh"],
    "dining.hot": ["Kuum", "KOOM"],
    "dining.cold": ["Külm", "KEWLM"],
    "dining.service-included": [
      "Kas teenindustasu on hinna sees?",
      "kahs TAY-nihn-doos-tah-soo ohn HIHN-nah SAYS",
      "Service is often not included; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Palju see maksab?", "PAHL-yoo SAY MAHK-sahp"],
    "shopping.just-looking": ["Ma lihtsalt vaatan, aitäh", "mah LIHHT-sahlt VAH-tahn AHY-tae"],
    "shopping.do-you-have": ["Kas teil on ___?", "kahs TAYL ohn ___"],
    "shopping.ill-take-it": ["Ma võtan selle", "mah VUH-tahn SEHL-leh"],
    "shopping.pay-card": ["Kas ma saan kaardiga maksta?", "kahs mah SAHN KAHR-dih-gah MAHKS-tah"],
    "shopping.cash": ["Sularaha", "SOO-lah-rah-hah"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Tšekk", "CHEHKK"],
    "shopping.too-expensive": ["Liiga kallis", "LEE-gah KAHL-lihs"],
    "shopping.smaller-size": ["Kas teil on väiksemat suurust?", "kahs TAYL ohn VAYK-seh-maht SOO-roost"],
    "shopping.bigger-size": ["Kas teil on suuremat suurust?", "kahs TAYL ohn SOO-reh-maht SOO-roost"],
    "shopping.try-on": ["Kas ma võin seda proovida?", "kahs mah VUH-ihn SEH-dah PROH-oh-vih-dah"],

    // Hotel
    "hotel.reservation": ["Mul on broneering", "mool ohn BROH-neh-rihng"],
    "hotel.check-in": ["Check-in", "CHEHK-in", "The Estonian word is “sisseregistreerimine” (SIHS-seh-reh-gihs-tray-rih-mih-neh)"],
    "hotel.check-out": ["Check-out", "CHEHK-owt", "The Estonian word is “väljaregistreerimine” (VAEL-yah-reh-gihs-tray-rih-mih-neh)"],
    "hotel.key": ["Võti", "VUH-tih"],
    "hotel.luggage": ["Pagas", "PAH-gahs"],
    "hotel.keep-luggage": [
      "Kas te saaksite mu pagasit hoiule võtta?",
      "kahs teh SAHK-sih-teh moo PAH-gah-siht HOH-ih-oo-leh VUHT-tah",
    ],
    "hotel.luggage-until": [
      "Kas te saaksite mu pagasit hoiule võtta kella kolmeni pärastlõunal?",
      "kahs teh SAHK-sih-teh moo PAH-gah-siht HOH-ih-oo-leh VUHT-tah KEHL-lah KOHL-meh-nih PAE-rahst-luh-oo-nahl",
    ],
    "hotel.breakfast": ["Kas hommikusöök on hinna sees?", "kahs HOHM-mih-koo-suhk ohn HIHN-nah SAYS"],
    "hotel.towel": ["Rätik", "RAE-tihk"],
    "hotel.wifi": ["Kas siin on WiFi?", "kahs SEEN ohn VIH-fih"],
    "hotel.wifi-password": ["Mis on WiFi parool?", "mihs ohn VIH-fih PAH-rohl"],
    "hotel.checkout-time": ["Mis kell on check-out?", "mihs KEHL ohn CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Appi!", "AHP-pih"],
    "emergencies.ambulance": [
      "Kutsuge kiirabi",
      "KOOT-soo-geh KEE-rah-bih",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Kutsuge politsei",
      "KOOT-soo-geh POH-liht-say",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Mul on arsti vaja", "mool ohn AHR-stih VAH-yah"],
    "emergencies.sick": ["Ma olen haige", "mah OH-lehn HAHY-geh"],
    "emergencies.hospital": ["Haigla", "HAHYG-lah"],
    "emergencies.pharmacy": ["Apteek", "AHP-tayk"],
    "emergencies.hurts-here": ["Siin valutab", "SEEN VAH-loo-tahp"],
    "emergencies.lost": ["Ma olen eksinud", "mah OH-lehn EHK-sih-noot"],
    "emergencies.lost-passport": ["Ma kaotasin oma passi", "mah KAH-oh-tah-sihn OH-mah PAHS-sih"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Kus on tualett?", "KOOS ohn TOO-ah-leht"],
    "everyday.take-photo": ["Kas siin tohib pildistada?", "kahs SEEN TOH-hihp PIHL-dihs-tah-dah"],
    "everyday.is-ok": ["Kas kõik on korras?", "kahs KUH-ihk ohn KOHR-rahs"],
    "everyday.its-ok": ["Pole probleemi", "POH-leh PROH-blay-mih"],
    "everyday.one-moment": ["Üks hetk, palun", "EWKS HEHTK PAH-loon"],
    "everyday.understood": ["Ma saan aru", "mah SAHN AH-roo"],
    "everyday.slowly": ["Aeglasemalt, palun", "AH-eh-glah-seh-mahlt PAH-loon"],
    "everyday.say-again": ["Kas te saaksite seda korrata?", "kahs teh SAHK-sih-teh SEH-dah KOHR-rah-tah"],
    "everyday.beautiful": ["See on ilus", "SAY ohn IH-loos"],
    "everyday.great": ["Suurepärane!", "SOO-reh-pae-rah-neh"],
    "everyday.no-smoking": ["Suitsetamine keelatud", "SOO-iht-seh-tah-mih-neh KAY-lah-toot"],
    "everyday.what-time": ["Mis kell on?", "mihs KEHL ohn"],
    "everyday.im-from": [
      "Ma olen pärit ___",
      "mah OH-lehn PAE-riht ___",
      "The place takes the -st or -lt ending: “Ma olen pärit Inglismaalt” (I am from England)",
    ],

    // Numbers
    "numbers.0": ["null", "NOOL"],
    "numbers.1": ["üks", "EWKS"],
    "numbers.2": ["kaks", "KAHKS"],
    "numbers.3": ["kolm", "KOHLM"],
    "numbers.4": ["neli", "NEH-lih"],
    "numbers.5": ["viis", "VEES"],
    "numbers.6": ["kuus", "KOOS"],
    "numbers.7": ["seitse", "SAYT-seh"],
    "numbers.8": ["kaheksa", "KAH-hehk-sah"],
    "numbers.9": ["üheksa", "EW-hehk-sah"],
    "numbers.10": ["kümme", "KEWM-meh"],
    "numbers.20": ["kakskümmend", "KAHKS-kewm-mehnd"],
    "numbers.30": ["kolmkümmend", "KOHLM-kewm-mehnd"],
    "numbers.40": ["nelikümmend", "NEH-lih-kewm-mehnd"],
    "numbers.50": ["viiskümmend", "VEES-kewm-mehnd"],
    "numbers.100": ["sada", "SAH-dah"],
    "numbers.1000": ["tuhat", "TOO-haht"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Õlu", "UH-loo"],
    "alcoholic-drinks.draft-beer": ["Vaadiõlu", "VAH-dih-uh-loo"],
    "alcoholic-drinks.red-wine": ["Punane vein", "POO-nah-neh VAYN"],
    "alcoholic-drinks.white-wine": ["Valge vein", "VAHL-geh VAYN"],
    "alcoholic-drinks.sparkling-wine": ["Vahuvein", "VAH-hoo-vayn"],
    "alcoholic-drinks.whisky": ["Viski", "VIHS-kih"],
    "alcoholic-drinks.vodka": ["Viin", "VEEN"],
    "alcoholic-drinks.gin": ["Džinn", "JIHN"],
    "alcoholic-drinks.rum": ["Rumm", "ROOM"],
    "alcoholic-drinks.cocktail": ["Kokteil", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Jääga", "YAE-gah"],
    "alcoholic-drinks.no-ice": ["Ilma jääta", "IHL-mah YAE-tah"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vesi", "VEH-sih"],
    "non-alcoholic-drinks.sparkling-water": ["Gaseeritud vesi", "GAH-say-rih-toot VEH-sih", "Still water is “gaseerimata vesi” (GAH-say-rih-mah-tah VEH-sih)"],
    "non-alcoholic-drinks.coffee": ["Kohv", "KOHV"],
    "non-alcoholic-drinks.tea": ["Tee", "TAY"],
    "non-alcoholic-drinks.milk": ["Piim", "PEEM"],
    "non-alcoholic-drinks.orange-juice": ["Apelsinimahl", "AH-pehl-sih-nih-mahl"],
    "non-alcoholic-drinks.apple-juice": ["Õunamahl", "UH-oo-nah-mahl"],
    "non-alcoholic-drinks.soda": ["Karastusjook", "KAH-rahs-toos-yohk"],
    "non-alcoholic-drinks.lemonade": ["Limonaad", "LIH-moh-nahd"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Estonian it is the first" },
    { symbol: "ae", meaning: "ä: like the “a” in “cat”" },
    { symbol: "uh", meaning: "õ: “uh”, like the u in “cut” but with the lips spread and the tongue pulled back" },
    { symbol: "ur  ew", meaning: "ö is “ur” as in British “fur” with no r; ü is “ew”, “ee” with rounded lips" },
    { symbol: "sh  zh  ch", meaning: "š, ž and tš (also written č); s alone is a plain “s”" },
    { symbol: "y", meaning: "j: the “y” of “yes”" },
    { symbol: "ah  ay  ee  oh  oo", meaning: "a, e (or long ee), i and o, u: short, pure vowels; a doubled letter is held longer" },
    { symbol: "ahy  ay  ow  oy", meaning: "the diphthongs ai (eye), ei (say), au (cow) and oi (boy)" },
    { symbol: "double letters", meaning: "a doubled consonant or vowel is held longer: “PAHL-yoo”, “SAH-mah”, “KOHV”" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
  ],
});
