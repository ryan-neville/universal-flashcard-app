// Slovenian pack (sl-SI).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "vi" form
// ("Imate…?", "Ali lahko…?"). Past tenses and adjectives carry gender, so the card
// is the masculine form and `detail` gives the feminine where a woman would change
// it. Slovenian has a dual number: "za dva" (for two) is not "za dve" or "za tri".
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Slovenian stress moves
// from word to word and is written here as the louder syllable; it is the least
// certain part of the respelling.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const sl = definePack({
  lang: "sl",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dober dan", "DOH-behr DAHN", "Informal: “Živjo” (ZHEEV-yoh) or “Zdravo” (ZDRAH-voh)"],
    "greetings.good-evening": ["Dober večer", "DOH-behr VEH-chehr"],
    "greetings.good-night": ["Lahko noč", "LAHKH-koh NOHCH"],
    "greetings.goodbye": ["Nasvidenje", "nah-SVEE-deh-nyeh", "Informal: “Adijo” (AH-dee-yoh) or “Ciao” (CHOW)"],
    "greetings.see-you-later": ["Se vidimo pozneje", "seh VEE-dee-moh POHZ-neh-yeh"],
    "greetings.thank-you": ["Hvala", "HVAH-lah"],
    "greetings.thank-you-very-much": ["Hvala lepa", "HVAH-lah LEH-pah", "“Najlepša hvala” (NAHY-lehp-shah HVAH-lah) is more emphatic"],
    "greetings.youre-welcome": ["Ni za kaj", "nee zah KAHY", "“Prosim” (PROH-seem) is also a usual reply to thanks"],
    "greetings.yes": ["Ja", "YAH", "Informal: “Ja” is the everyday word; “Da” (DAH) is also heard"],
    "greetings.no": ["Ne", "NEH"],
    "greetings.excuse-me": ["Oprostite", "oh-PROH-stee-teh"],
    "greetings.sorry": ["Žal mi je", "ZHAHL mee yeh", "“Oprostite” (oh-PROH-stee-teh) also works for a small apology"],
    "greetings.please": ["Prosim", "PROH-seem", "“Prosim” also means “here you are”, “you’re welcome” and “pardon?”"],
    "greetings.nice-to-meet-you": ["Me veseli", "meh veh-SEH-lee"],
    "greetings.my-name-is": ["Ime mi je ___", "EE-meh mee yeh ___"],
    "greetings.dont-understand": ["Ne razumem", "neh rah-ZOO-mehm"],
    "greetings.speak-english": ["Ali govorite angleško?", "AH-lee goh-VOH-ree-teh AHN-glehsh-koh"],
    "greetings.dont-speak-language": ["Slabo govorim slovensko", "SLAH-boh goh-VOH-reem sloh-VEHN-skoh"],
    "greetings.how-are-you": ["Kako ste?", "KAH-koh steh", "Informal: “Kako si?” (KAH-koh see)"],

    // Getting Around
    "getting-around.where-is": ["Kje je ___?", "KYEH yeh ___"],
    "getting-around.station": ["Železniška postaja", "zheh-LEHZ-neesh-kah poh-STAH-yah"],
    "getting-around.airport": ["Letališče", "leh-TAH-leesh-cheh"],
    "getting-around.bus-stop": ["Avtobusna postaja", "ahv-toh-BOOS-nah poh-STAH-yah", "The same words name both the bus station and the bus stop"],
    "getting-around.taxi": ["Taksi", "TAHK-see"],
    "getting-around.platform": ["Peron", "peh-ROHN"],
    "getting-around.ticket": ["Vozovnica", "voh-ZOHV-nee-tsah", "“Karta” (KAHR-tah) is the general word for a ticket"],
    "getting-around.one-ticket": ["Eno vozovnico, prosim", "EH-noh voh-ZOHV-nee-tsoh PROH-seem"],
    "getting-around.train-to": ["Ali ta vlak pelje do ___?", "AH-lee tah VLAHK PEHL-yeh doh ___"],
    "getting-around.exit": ["Izhod", "EEZ-khohd"],
    "getting-around.entrance": ["Vhod", "VKHOHD"],
    "getting-around.left": ["Levo", "LEH-voh"],
    "getting-around.right": ["Desno", "DEHS-noh"],
    "getting-around.straight-ahead": ["Naravnost", "nah-RAHV-nohst"],
    "getting-around.far": ["Je daleč?", "yeh DAH-lehch"],
    "getting-around.to-place": ["Do ___, prosim", "doh ___ PROH-seem"],

    // Dining
    "dining.how-many": ["Koliko vas je?", "KOH-lee-koh VAHS yeh"],
    "dining.table-for": [
      "Miza za ___",
      "MEE-zah zah ___",
      "Say the number of people: “za dva” (two), “za tri” (three), “za pet” (five)",
    ],
    "dining.table-1": ["Miza za eno osebo", "MEE-zah zah EH-noh oh-SEH-boh"],
    "dining.table-2": ["Miza za dva", "MEE-zah zah DVAH"],
    "dining.table-3": ["Miza za tri", "MEE-zah zah TREE"],
    "dining.table-4": ["Miza za štiri", "MEE-zah zah SHTEE-ree"],
    "dining.eat-in": ["Tukaj", "TOO-kahy"],
    "dining.take-out": ["S seboj", "s seh-BOY"],
    "dining.menu": ["Jedilnik, prosim", "YEH-deel-neek PROH-seem"],
    "dining.recommend": ["Kaj priporočate?", "KAHY pree-poh-ROH-chah-teh"],
    "dining.ill-have": ["Vzel bom to", "VZEHL bohm toh", "Vzela bom to if you are a woman (VZEH-lah bohm toh)"],
    "dining.one-more": ["Še eno, prosim", "sheh EH-noh PROH-seem"],
    "dining.same-again": ["Isto, prosim", "EES-toh PROH-seem"],
    "dining.delicious": ["Okusno", "oh-KOOS-noh"],
    "dining.cheers": ["Na zdravje!", "nah ZDRAHV-yeh"],
    "dining.water": ["Vodo, prosim", "VOH-doh PROH-seem"],
    "dining.check": ["Račun, prosim", "RAH-choon PROH-seem"],
    "dining.english-menu": ["Imate jedilnik v angleščini?", "EE-mah-teh YEH-deel-neek v AHN-glehsh-chee-nee"],
    "dining.allergy": [
      "Alergičen sem na ___",
      "ah-LEHR-gee-chehn sehm nah ___",
      "Alergična if you are a woman (ah-LEHR-geech-nah)",
    ],
    "dining.vegetarian": [
      "Sem vegetarijanec",
      "sehm veh-geh-tah-REE-yah-nehts",
      "Vegetarijanka if you are a woman (veh-geh-tah-REE-yahn-kah)",
    ],
    "dining.hot": ["Vroče", "VROH-cheh"],
    "dining.cold": ["Hladno", "HLAHD-noh"],
    "dining.service-included": [
      "Je postrežba vključena?",
      "yeh poh-STREHZH-bah VKLYOO-cheh-nah",
      "A tip (“napitnina”, nah-PEET-nee-nah) of about ten per cent is usual",
    ],

    // Shopping
    "shopping.how-much": ["Koliko stane?", "KOH-lee-koh STAH-neh"],
    "shopping.just-looking": ["Samo gledam, hvala", "SAH-moh GLEH-dahm HVAH-lah"],
    "shopping.do-you-have": ["Imate ___?", "EE-mah-teh ___"],
    "shopping.ill-take-it": ["Vzamem to", "VZAH-mehm toh"],
    "shopping.pay-card": ["Ali lahko plačam s kartico?", "AH-lee LAHKH-koh PLAH-chahm s KAHR-tee-tsoh"],
    "shopping.cash": ["Gotovina", "goh-TOH-vee-nah"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Račun", "RAH-choon"],
    "shopping.too-expensive": ["Predrago", "preh-DRAH-goh"],
    "shopping.smaller-size": ["Imate manjšo velikost?", "EE-mah-teh MAHN-shoh veh-LEE-kohst"],
    "shopping.bigger-size": ["Imate večjo velikost?", "EE-mah-teh VEHCH-yoh veh-LEE-kohst"],
    "shopping.try-on": ["Ali lahko pomerim?", "AH-lee LAHKH-koh poh-MEH-reem"],

    // Hotel
    "hotel.reservation": ["Imam rezervacijo", "EE-mahm reh-zehr-VAH-tsee-yoh"],
    "hotel.check-in": ["Prijava", "PREE-yah-vah"],
    "hotel.check-out": ["Odjava", "OHD-yah-vah"],
    "hotel.key": ["Ključ", "KLYOOCH"],
    "hotel.luggage": ["Prtljaga", "PURT-lyah-gah"],
    "hotel.keep-luggage": ["Ali lahko pustim prtljago pri vas?", "AH-lee LAHKH-koh POO-steem PURT-lyah-goh pree VAHS"],
    "hotel.luggage-until": [
      "Ali lahko pustim prtljago pri vas do treh popoldne?",
      "AH-lee LAHKH-koh POO-steem PURT-lyah-goh pree VAHS doh TREHKH poh-POHL-dneh",
    ],
    "hotel.breakfast": ["Je zajtrk vključen?", "yeh ZAHYT-urk VKLYOO-chehn"],
    "hotel.towel": ["Brisača", "bree-SAH-chah"],
    "hotel.wifi": ["Imate wifi?", "EE-mah-teh VEE-fee"],
    "hotel.wifi-password": ["Kakšno je geslo za wifi?", "KAHK-shnoh yeh GEH-sloh zah VEE-fee"],
    "hotel.checkout-time": ["Ob kateri uri je odjava?", "ohp kah-TEH-ree OO-ree yeh OHD-yah-vah"],

    // Emergencies & Health
    "emergencies.help": ["Na pomoč!", "nah poh-MOHCH"],
    "emergencies.ambulance": [
      "Pokličite rešilca",
      "poh-KLEE-chee-teh reh-SHEEL-tsah",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Pokličite policijo",
      "poh-KLEE-chee-teh poh-LEE-tsee-yoh",
      "The police number is 113, and the general emergency number is 112",
    ],
    "emergencies.doctor": ["Potrebujem zdravnika", "poh-treh-BOO-yehm ZDRAHV-nee-kah"],
    "emergencies.sick": ["Bolan sem", "BOH-lahn sehm", "Bolna sem if you are a woman (BOHL-nah sehm)"],
    "emergencies.hospital": ["Bolnišnica", "BOHL-neesh-nee-tsah"],
    "emergencies.pharmacy": ["Lekarna", "leh-KAHR-nah"],
    "emergencies.hurts-here": ["Tukaj me boli", "TOO-kahy meh BOH-lee"],
    "emergencies.lost": [
      "Izgubil sem se",
      "eez-GOO-beel sehm seh",
      "Izgubila sem se if you are a woman (eez-GOO-bee-lah sehm seh)",
    ],
    "emergencies.lost-passport": [
      "Izgubil sem potni list",
      "eez-GOO-beel sehm POHT-nee LEEST",
      "Izgubila sem potni list if you are a woman (eez-GOO-bee-lah sehm POHT-nee LEEST)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Kje je stranišče?", "KYEH yeh strah-NEESH-cheh", "Signs say “WC” (VEH-TSEH); “Moški” is men and “Ženske” is women"],
    "everyday.take-photo": ["Ali lahko fotografiram?", "AH-lee LAHKH-koh foh-toh-grah-FEE-rahm"],
    "everyday.is-ok": ["Je v redu?", "yeh v REH-doo"],
    "everyday.its-ok": ["Ni problema", "nee proh-BLEH-mah"],
    "everyday.one-moment": ["Trenutek, prosim", "treh-NOO-tehk PROH-seem"],
    "everyday.understood": ["Razumem", "rah-ZOO-mehm"],
    "everyday.slowly": ["Počasneje, prosim", "poh-CHAHS-neh-yeh PROH-seem"],
    "everyday.say-again": ["Ali lahko ponovite?", "AH-lee LAHKH-koh poh-NOH-vee-teh"],
    "everyday.beautiful": ["Lepo je", "LEH-poh yeh", "“Čudovito” (choo-DOH-vee-toh) means “wonderful”"],
    "everyday.great": ["Odlično!", "ohd-LEECH-noh"],
    "everyday.no-smoking": ["Kajenje prepovedano", "KAH-yehn-yeh preh-poh-VEH-dah-noh"],
    "everyday.what-time": ["Koliko je ura?", "KOH-lee-koh yeh OO-rah"],
    "everyday.im-from": ["Sem iz ___", "sehm eez ___"],

    // Numbers
    "numbers.0": ["nič", "NEECH"],
    "numbers.1": ["ena", "EH-nah", "Before a masculine noun “en” (EHN), before a neuter one “eno” (EH-noh)"],
    "numbers.2": ["dva", "DVAH", "Dve (DVEH) before a feminine or neuter noun"],
    "numbers.3": ["tri", "TREE"],
    "numbers.4": ["štiri", "SHTEE-ree"],
    "numbers.5": ["pet", "PEHT"],
    "numbers.6": ["šest", "SHEHST"],
    "numbers.7": ["sedem", "SEH-dehm"],
    "numbers.8": ["osem", "OH-sehm"],
    "numbers.9": ["devet", "DEH-veht"],
    "numbers.10": ["deset", "DEH-seht"],
    "numbers.20": ["dvajset", "DVAHY-seht"],
    "numbers.30": ["trideset", "TREE-deh-seht"],
    "numbers.40": ["štirideset", "SHTEE-ree-deh-seht"],
    "numbers.50": ["petdeset", "PEHT-deh-seht"],
    "numbers.100": ["sto", "STOH"],
    "numbers.1000": ["tisoč", "TEE-sohch"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Pivo", "PEE-voh"],
    "alcoholic-drinks.draft-beer": ["Točeno pivo", "TOH-cheh-noh PEE-voh"],
    "alcoholic-drinks.red-wine": ["Rdeče vino", "UR-deh-cheh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Belo vino", "BEH-loh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": ["Peneče vino", "PEH-neh-cheh VEE-noh", "“Penina” (peh-NEE-nah) is the word for a sparkling wine made by the classic method"],
    "alcoholic-drinks.whisky": ["Viski", "VEE-skee"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kah"],
    "alcoholic-drinks.gin": ["Džin", "JEEN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Koktajl", "KOHK-tahyl"],
    "alcoholic-drinks.with-ice": ["Z ledom", "z LEH-dohm"],
    "alcoholic-drinks.no-ice": ["Brez ledu", "brehz LEH-doo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Voda", "VOH-dah"],
    "non-alcoholic-drinks.sparkling-water": ["Gazirana voda", "GAH-zee-rah-nah VOH-dah", "Still water is “negazirana voda” (NEH-gah-zee-rah-nah VOH-dah)"],
    "non-alcoholic-drinks.coffee": ["Kava", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Čaj", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Mleko", "MLEH-koh"],
    "non-alcoholic-drinks.orange-juice": ["Pomarančni sok", "poh-mah-RAHN-chnee SOHK"],
    "non-alcoholic-drinks.apple-juice": ["Jabolčni sok", "yah-BOHL-chnee SOHK"],
    "non-alcoholic-drinks.soda": ["Gazirana pijača", "GAH-zee-rah-nah pee-YAH-chah"],
    "non-alcoholic-drinks.lemonade": ["Limonada", "lee-moh-NAH-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; Slovenian stress moves from word to word" },
    { symbol: "ch  sh  zh  ts", meaning: "č, š, ž and c (as in “cats”); dž is “j” as in “jam”" },
    { symbol: "y", meaning: "j: the “y” of “yes”" },
    { symbol: "ly  ny", meaning: "lj and nj: the tongue lifts to the roof of the mouth, as in “million” and “canyon”" },
    { symbol: "kh", meaning: "h: a scratchy “h”, like Scottish “loch”, in “hvala” and “lahko”" },
    { symbol: "v", meaning: "v before a consonant or at the end of a word is a soft “w”: “vzel” is VZEHL, said “vzehl” with a light v" },
    { symbol: "ah  eh  ee  oh  oo", meaning: "short, pure vowels; stressed vowels can be long" },
    { symbol: "ahy  ay  oy", meaning: "aj is “ahy” (eye); ej is “ay”; oj is “oy”" },
    { symbol: "r  ur", meaning: "r is rolled; between consonants it is a vowel of its own, written “ur” (“PURT-lyah-gah”, “UR-deh-cheh”)" },
  ],
});
