// Croatian pack (hr-HR).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Standard Croatian in the ijekavian
// form (lijepo, mlijeko, dijete) with Croatian vocabulary (kolodvor, zračna luka,
// tisuća, liječnik, "Dobra večer"), not the Serbian equivalents. Strangers get the polite
// "vi" form. Past tenses and adjectives carry gender, so the card is the masculine
// form and `detail` gives the feminine where a woman would change it.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Croatian stress is a
// pitch accent that never falls on the last syllable and is written here as the
// louder syllable; it is the least certain part of the respelling.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const hr = definePack({
  lang: "hr",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dobar dan", "DOH-bahr DAHN", "Informal: “Bok” (BOHK) or “Zdravo” (ZDRAH-voh)"],
    "greetings.good-evening": ["Dobra večer", "DOH-brah VEH-chehr", "“Dobar večer” (DOH-bahr VEH-chehr) is also heard"],
    "greetings.good-night": ["Laku noć", "LAH-koo NOHCH"],
    "greetings.goodbye": ["Doviđenja", "doh-VEE-jeh-nyah", "Informal: “Bok” (BOHK) or “Ćao” (CHAH-oh)"],
    "greetings.see-you-later": ["Vidimo se kasnije", "VEE-dee-moh seh KAHS-nee-yeh"],
    "greetings.thank-you": ["Hvala", "HVAH-lah"],
    "greetings.thank-you-very-much": ["Puno hvala", "POO-noh HVAH-lah", "“Hvala lijepa” (HVAH-lah LYEH-pah) is also usual"],
    "greetings.youre-welcome": ["Nema na čemu", "NEH-mah nah CHEH-moo", "“Molim” (MOH-leem) is also a usual reply to thanks"],
    "greetings.yes": ["Da", "DAH"],
    "greetings.no": ["Ne", "NEH"],
    "greetings.excuse-me": ["Oprostite", "oh-PROH-stee-teh"],
    "greetings.sorry": ["Žao mi je", "ZHAH-oh mee yeh"],
    "greetings.please": ["Molim", "MOH-leem", "“Molim” also means “pardon?” and “you’re welcome”"],
    "greetings.nice-to-meet-you": ["Drago mi je", "DRAH-goh mee yeh"],
    "greetings.my-name-is": ["Zovem se ___", "ZOH-vehm seh ___"],
    "greetings.dont-understand": ["Ne razumijem", "neh rah-ZOO-mee-yehm"],
    "greetings.speak-english": ["Govorite li engleski?", "goh-VOH-ree-teh lee EHN-gleh-skee"],
    "greetings.dont-speak-language": ["Ne govorim dobro hrvatski", "neh GOH-voh-reem DOH-broh HUR-vaht-skee"],
    "greetings.how-are-you": ["Kako ste?", "KAH-koh steh", "Informal: “Kako si?” (KAH-koh see)"],

    // Getting Around
    "getting-around.where-is": ["Gdje je ___?", "GDYEH yeh ___"],
    "getting-around.station": ["Kolodvor", "KOH-loh-dvohr", "“Autobusni kolodvor” (OW-toh-boos-nee KOH-loh-dvohr) is the bus station"],
    "getting-around.airport": ["Zračna luka", "ZRAHCH-nah LOO-kah"],
    "getting-around.bus-stop": ["Autobusna stanica", "OW-toh-boos-nah STAH-nee-tsah"],
    "getting-around.taxi": ["Taksi", "TAHK-see"],
    "getting-around.platform": ["Peron", "peh-ROHN"],
    "getting-around.ticket": ["Karta", "KAHR-tah"],
    "getting-around.one-ticket": ["Jednu kartu, molim", "YEHD-noo KAHR-too MOH-leem"],
    "getting-around.train-to": ["Ide li ovaj vlak do ___?", "EE-deh lee OH-vahy VLAHK doh ___"],
    "getting-around.exit": ["Izlaz", "EEZ-lahz"],
    "getting-around.entrance": ["Ulaz", "OO-lahz"],
    "getting-around.left": ["Lijevo", "LYEH-voh"],
    "getting-around.right": ["Desno", "DEHS-noh"],
    "getting-around.straight-ahead": ["Ravno", "RAHV-noh"],
    "getting-around.far": ["Je li daleko?", "yeh lee DAH-leh-koh"],
    "getting-around.to-place": ["Do ___, molim", "doh ___ MOH-leem"],

    // Dining
    "dining.how-many": ["Koliko vas je?", "KOH-lee-koh VAHS yeh"],
    "dining.table-for": [
      "Stol za ___",
      "STOHL zah ___",
      "Say the number of people: “za dvoje” (two), “za troje” (three), “za petero” (five)",
    ],
    "dining.table-1": ["Stol za jednu osobu", "STOHL zah YEHD-noo OH-soh-boo"],
    "dining.table-2": ["Stol za dvoje", "STOHL zah DVOH-yeh"],
    "dining.table-3": ["Stol za troje", "STOHL zah TROH-yeh"],
    "dining.table-4": ["Stol za četvero", "STOHL zah CHEH-tveh-roh"],
    "dining.eat-in": ["Jedem ovdje", "YEH-dehm OHV-dyeh"],
    "dining.take-out": ["Za van", "zah VAHN", "“Za ponijeti” (zah poh-NEE-yeh-tee) is the fuller form"],
    "dining.menu": ["Jelovnik, molim", "YEH-lohv-neek MOH-leem"],
    "dining.recommend": ["Što preporučujete?", "SHTOH preh-poh-ROO-choo-yeh-teh"],
    "dining.ill-have": ["Uzet ću ovo", "OO-zeht choo OH-voh"],
    "dining.one-more": ["Još jedan, molim", "YOHSH YEH-dahn MOH-leem", "Još jednu for a feminine word, such as “kava” (a coffee)"],
    "dining.same-again": ["Isto opet, molim", "EES-toh OH-peht MOH-leem"],
    "dining.delicious": ["Ukusno", "OO-koos-noh"],
    "dining.cheers": ["Živjeli!", "ZHEE-vyeh-lee"],
    "dining.water": ["Vodu, molim", "VOH-doo MOH-leem"],
    "dining.check": ["Račun, molim", "RAH-choon MOH-leem"],
    "dining.english-menu": ["Imate li jelovnik na engleskom?", "EE-mah-teh lee YEH-lohv-neek nah EHN-gleh-skohm"],
    "dining.allergy": [
      "Alergičan sam na ___",
      "ah-LEHR-gee-chahn sahm nah ___",
      "Alergična if you are a woman (ah-LEHR-geech-nah)",
    ],
    "dining.vegetarian": [
      "Vegetarijanac sam",
      "veh-geh-tah-REE-yah-nahts sahm",
      "Vegetarijanka if you are a woman (veh-geh-tah-REE-yahn-kah)",
    ],
    "dining.hot": ["Vruće", "VROO-cheh"],
    "dining.cold": ["Hladno", "HLAHD-noh"],
    "dining.service-included": [
      "Je li usluga uključena?",
      "yeh lee OOS-loo-gah oo-KLYOO-cheh-nah",
      "A tip (“napojnica”, NAH-poy-nee-tsah) of about ten per cent is usual",
    ],

    // Shopping
    "shopping.how-much": ["Koliko ovo košta?", "KOH-lee-koh OH-voh KOH-shtah"],
    "shopping.just-looking": ["Samo razgledavam, hvala", "SAH-moh rahz-GLEH-dah-vahm HVAH-lah"],
    "shopping.do-you-have": ["Imate li ___?", "EE-mah-teh lee ___"],
    "shopping.ill-take-it": ["Uzet ću ovo", "OO-zeht choo OH-voh"],
    "shopping.pay-card": ["Mogu li platiti karticom?", "MOH-goo lee PLAH-tee-tee KAHR-tee-tsohm"],
    "shopping.cash": ["Gotovina", "GOH-toh-vee-nah"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Račun", "RAH-choon"],
    "shopping.too-expensive": ["Preskupo", "PREH-skoo-poh"],
    "shopping.smaller-size": ["Imate li manju veličinu?", "EE-mah-teh lee MAH-nyoo veh-LEE-chee-noo"],
    "shopping.bigger-size": ["Imate li veću veličinu?", "EE-mah-teh lee VEH-choo veh-LEE-chee-noo"],
    "shopping.try-on": ["Mogu li ovo probati?", "MOH-goo lee OH-voh PROH-bah-tee"],

    // Hotel
    "hotel.reservation": ["Imam rezervaciju", "EE-mahm reh-zehr-VAH-tsee-yoo"],
    "hotel.check-in": ["Prijava", "PREE-yah-vah"],
    "hotel.check-out": ["Odjava", "OH-dyah-vah"],
    "hotel.key": ["Ključ", "KLYOOCH"],
    "hotel.luggage": ["Prtljaga", "PURT-lyah-gah"],
    "hotel.keep-luggage": ["Možete li čuvati moju prtljagu?", "MOH-zheh-teh lee CHOO-vah-tee MOH-yoo PURT-lyah-goo"],
    "hotel.luggage-until": [
      "Možete li čuvati moju prtljagu do tri popodne?",
      "MOH-zheh-teh lee CHOO-vah-tee MOH-yoo PURT-lyah-goo doh TREE poh-POHD-neh",
    ],
    "hotel.breakfast": ["Je li doručak uključen?", "yeh lee DOH-roo-chahk oo-KLYOO-chehn"],
    "hotel.towel": ["Ručnik", "ROOCH-neek"],
    "hotel.wifi": ["Imate li wifi?", "EE-mah-teh lee VEE-fee"],
    "hotel.wifi-password": ["Koja je lozinka za wifi?", "KOH-yah yeh LOH-zeen-kah zah VEE-fee"],
    "hotel.checkout-time": ["U koliko sati je odjava?", "oo KOH-lee-koh SAH-tee yeh OH-dyah-vah"],

    // Emergencies & Health
    "emergencies.help": ["U pomoć!", "oo POH-mohch", "“Upomoć!” is written as one word too"],
    "emergencies.ambulance": [
      "Zovite hitnu pomoć",
      "ZOH-vee-teh HEET-noo POH-mohch",
      "The ambulance number is 194, and the general emergency number is 112",
    ],
    "emergencies.police": [
      "Zovite policiju",
      "ZOH-vee-teh poh-LEE-tsee-yoo",
      "The police number is 192, and the general emergency number is 112",
    ],
    "emergencies.doctor": ["Treba mi liječnik", "TREH-bah mee LYEHCH-neek"],
    "emergencies.sick": ["Bolestan sam", "BOH-leh-stahn sahm", "Bolesna if you are a woman (BOH-leh-snah)"],
    "emergencies.hospital": ["Bolnica", "BOHL-nee-tsah"],
    "emergencies.pharmacy": ["Ljekarna", "LYEH-kahr-nah"],
    "emergencies.hurts-here": ["Ovdje boli", "OHV-dyeh BOH-lee"],
    "emergencies.lost": [
      "Izgubio sam se",
      "eez-GOO-bee-oh sahm seh",
      "Izgubila sam se if you are a woman (eez-GOO-bee-lah sahm seh)",
    ],
    "emergencies.lost-passport": [
      "Izgubio sam putovnicu",
      "eez-GOO-bee-oh sahm POO-toh-vnee-tsoo",
      "Izgubila sam putovnicu if you are a woman (eez-GOO-bee-lah sahm POO-toh-vnee-tsoo)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Gdje je toalet?", "GDYEH yeh toh-AH-leht"],
    "everyday.take-photo": ["Smijem li slikati?", "SMEE-yehm lee SLEE-kah-tee"],
    "everyday.is-ok": ["Je li u redu?", "yeh lee oo REH-doo"],
    "everyday.its-ok": ["Nema problema", "NEH-mah proh-BLEH-mah"],
    "everyday.one-moment": ["Trenutak, molim", "TREH-noo-tahk MOH-leem"],
    "everyday.understood": ["Razumijem", "rah-ZOO-mee-yehm"],
    "everyday.slowly": ["Sporije, molim", "SPOH-ree-yeh MOH-leem"],
    "everyday.say-again": ["Možete li ponoviti?", "MOH-zheh-teh lee poh-NOH-vee-tee"],
    "everyday.beautiful": ["Prekrasno je", "preh-KRAHS-noh yeh", "“Lijepo je” (LYEH-poh yeh) means “it’s nice”"],
    "everyday.great": ["Odlično!", "ohd-LEECH-noh"],
    "everyday.no-smoking": ["Zabranjeno pušenje", "zah-BRAH-nyeh-noh POO-sheh-nyeh"],
    "everyday.what-time": ["Koliko je sati?", "KOH-lee-koh yeh SAH-tee"],
    "everyday.im-from": ["Ja sam iz ___", "yah sahm eez ___"],

    // Numbers
    "numbers.0": ["nula", "NOO-lah"],
    "numbers.1": ["jedan", "YEH-dahn"],
    "numbers.2": ["dva", "DVAH"],
    "numbers.3": ["tri", "TREE"],
    "numbers.4": ["četiri", "CHEH-tee-ree"],
    "numbers.5": ["pet", "PEHT"],
    "numbers.6": ["šest", "SHEHST"],
    "numbers.7": ["sedam", "SEH-dahm"],
    "numbers.8": ["osam", "OH-sahm"],
    "numbers.9": ["devet", "DEH-veht"],
    "numbers.10": ["deset", "DEH-seht"],
    "numbers.20": ["dvadeset", "DVAH-deh-seht"],
    "numbers.30": ["trideset", "TREE-deh-seht"],
    "numbers.40": ["četrdeset", "CHEH-tur-deh-seht"],
    "numbers.50": ["pedeset", "PEH-deh-seht"],
    "numbers.100": ["sto", "STOH"],
    "numbers.1000": ["tisuća", "TEE-soo-chah"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Pivo", "PEE-voh"],
    "alcoholic-drinks.draft-beer": ["Točeno pivo", "TOH-cheh-noh PEE-voh"],
    "alcoholic-drinks.red-wine": ["Crno vino", "TSUR-noh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Bijelo vino", "BEE-yeh-loh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": ["Pjenušavo vino", "PYEH-noo-shah-voh VEE-noh"],
    "alcoholic-drinks.whisky": ["Viski", "VEE-skee"],
    "alcoholic-drinks.vodka": ["Votka", "VOHT-kah"],
    "alcoholic-drinks.gin": ["Džin", "JEEN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Koktel", "KOHK-tehl"],
    "alcoholic-drinks.with-ice": ["S ledom", "s LEH-dohm"],
    "alcoholic-drinks.no-ice": ["Bez leda", "behz LEH-dah"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Voda", "VOH-dah"],
    "non-alcoholic-drinks.sparkling-water": ["Gazirana voda", "GAH-zee-rah-nah VOH-dah", "Still water is “negazirana voda” (NEH-gah-zee-rah-nah VOH-dah)"],
    "non-alcoholic-drinks.coffee": ["Kava", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Čaj", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Mlijeko", "MLEE-yeh-koh"],
    "non-alcoholic-drinks.orange-juice": ["Sok od naranče", "SOHK ohd NAH-rahn-cheh"],
    "non-alcoholic-drinks.apple-juice": ["Sok od jabuke", "SOHK ohd YAH-boo-keh"],
    "non-alcoholic-drinks.soda": ["Gazirano piće", "GAH-zee-rah-noh PEE-cheh"],
    "non-alcoholic-drinks.lemonade": ["Limunada", "LEE-moo-nah-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; Croatian stress is a pitch accent and never falls on the last syllable" },
    { symbol: "ch", meaning: "č and ć: like “ch” in “church”; ć is a little softer" },
    { symbol: "j", meaning: "đ and dž: like the “j” in “jam”" },
    { symbol: "zh  sh  ts", meaning: "ž (the s in “measure”), š, and c (as in “cats”)" },
    { symbol: "y", meaning: "j: the “y” of “yes”" },
    { symbol: "ny  ly", meaning: "nj and lj: the tongue lifts to the roof of the mouth, as in “canyon” and “million”" },
    { symbol: "yeh", meaning: "je and ije: “lijevo” is LYEH-voh, “mlijeko” is MLEE-yeh-koh" },
    { symbol: "ah  eh  ee  oh  oo", meaning: "short, pure vowels; there are no reduced vowels" },
    { symbol: "r  ur", meaning: "r is rolled; between consonants it is a vowel of its own, written “ur” (“PURT-lyah-gah”, “HUR-vaht-skee”)" },
    { symbol: "h", meaning: "a light “h”, a little scratchier than in English" },
  ],
});
