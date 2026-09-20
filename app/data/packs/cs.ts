// Czech pack (cs-CZ).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "vy" form
// ("Máte…?", "Můžete…?"). Past tenses and adjectives carry gender, so the card is
// the masculine form and `detail` gives the feminine where a woman would change it.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Czech stress is always the
// first syllable of a word; small function words (prepositions, "se", "si",
// "jsem") are left in lowercase, and a one-syllable content word is capitalised.
// A long vowel (á é í ó ú ů ý) is a longer sound, not a stressed one.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const cs = definePack({
  lang: "cs",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dobrý den", "DOH-bree DEHN", "Informal: “Ahoj” (AH-hoy), also used for goodbye"],
    "greetings.good-evening": ["Dobrý večer", "DOH-bree VEH-chehr"],
    "greetings.good-night": ["Dobrou noc", "DOH-broh NOHTS"],
    "greetings.goodbye": ["Na shledanou", "nah SKHLEH-dah-noh", "Informal: “Ahoj” (AH-hoy) or “Čau” (CHAH-oo)"],
    "greetings.see-you-later": ["Uvidíme se později", "OO-vih-dee-meh seh POH-zdyeh-yee"],
    "greetings.thank-you": ["Děkuji", "DYEH-koo-yih", "In speech, “děkuju” (DYEH-koo-yoo) is just as common"],
    "greetings.thank-you-very-much": ["Moc děkuji", "MOHTS DYEH-koo-yih"],
    "greetings.youre-welcome": ["Není zač", "NEH-nyee ZAHCH", "“Prosím” (PROH-seem) is also a usual reply to thanks"],
    "greetings.yes": ["Ano", "AH-noh", "Informal: “Jo” (YOH)"],
    "greetings.no": ["Ne", "NEH"],
    "greetings.excuse-me": ["Promiňte", "PROH-mih-nyteh"],
    "greetings.sorry": ["Omlouvám se", "OHM-loh-vahm seh"],
    "greetings.please": ["Prosím", "PROH-seem", "“Prosím” also means “here you are” and “pardon?”"],
    "greetings.nice-to-meet-you": ["Těší mě", "TYEH-shee MNYEH"],
    "greetings.my-name-is": ["Jmenuji se ___", "YMEH-noo-yih seh ___", "In speech, “jmenuju se” (YMEH-noo-yoo seh)"],
    "greetings.dont-understand": ["Nerozumím", "NEH-roh-zoo-meem"],
    "greetings.speak-english": ["Mluvíte anglicky?", "MLOO-vee-teh AHNG-lits-kih"],
    "greetings.dont-speak-language": ["Mluvím špatně česky", "MLOO-veem SHPAHT-nyeh CHEHS-kih"],
    "greetings.how-are-you": ["Jak se máte?", "YAHK seh MAH-teh", "Informal: “Jak se máš?” (YAHK seh MAHSH)"],

    // Getting Around
    "getting-around.where-is": ["Kde je ___?", "GDEH yeh ___"],
    "getting-around.station": ["Nádraží", "NAH-drah-zhee", "Say “vlakové nádraží” (VLAH-koh-veh NAH-drah-zhee) for the train station and “autobusové nádraží” for the bus station"],
    "getting-around.airport": ["Letiště", "LEH-tyihsh-tyeh"],
    "getting-around.bus-stop": ["Autobusová zastávka", "OW-toh-boo-soh-vah ZAH-stahv-kah"],
    "getting-around.taxi": ["Taxi", "TAHK-sih"],
    "getting-around.platform": ["Nástupiště", "NAH-stoo-pihsh-tyeh"],
    "getting-around.ticket": ["Jízdenka", "YEEZ-dehn-kah", "“Lístek” (LEE-stehk) is also common"],
    "getting-around.one-ticket": ["Jednu jízdenku, prosím", "YEHD-noo YEEZ-dehn-koo PROH-seem"],
    "getting-around.train-to": ["Jede tento vlak do ___?", "YEH-deh TEHN-toh VLAHK doh ___"],
    "getting-around.exit": ["Východ", "VEE-khoht"],
    "getting-around.entrance": ["Vchod", "FKHOHT"],
    "getting-around.left": ["Vlevo", "VLEH-voh"],
    "getting-around.right": ["Vpravo", "FPRAH-voh"],
    "getting-around.straight-ahead": ["Rovně", "ROHV-nyeh"],
    "getting-around.far": ["Je to daleko?", "yeh toh DAH-leh-koh"],
    "getting-around.to-place": ["Do ___, prosím", "doh ___ PROH-seem"],

    // Dining
    "dining.how-many": ["Kolik osob?", "KOH-lihk OH-sohp"],
    "dining.table-for": [
      "Stůl pro ___",
      "STOOL proh ___",
      "Say the number of people: “pro dva” (for two), “pro tři” (three), “pro pět” (five)",
    ],
    "dining.table-1": ["Stůl pro jednoho", "STOOL proh YEHD-noh-hoh"],
    "dining.table-2": ["Stůl pro dva", "STOOL proh DVAH"],
    "dining.table-3": ["Stůl pro tři", "STOOL proh TRZHIH"],
    "dining.table-4": ["Stůl pro čtyři", "STOOL proh CHTIH-rzhih"],
    "dining.eat-in": ["Tady", "TAH-dih", "The waiter asks “Tady, nebo s sebou?” (here, or to take away?)"],
    "dining.take-out": ["S sebou", "s SEH-boh"],
    "dining.menu": ["Jídelní lístek, prosím", "YEE-dehl-nyee LEE-stehk PROH-seem"],
    "dining.recommend": ["Co doporučíte?", "TSOH DOH-poh-roo-chee-teh"],
    "dining.ill-have": ["Dám si tohle", "DAHM sih TOH-hleh"],
    "dining.one-more": ["Ještě jedno, prosím", "YEHSH-tyeh YEHD-noh PROH-seem"],
    "dining.same-again": ["To samé, prosím", "TOH SAH-meh PROH-seem"],
    "dining.delicious": ["Výborné", "VEE-bohr-neh", "“Chutná mi” (KHOOT-nah mih) means “I like the taste”"],
    "dining.cheers": ["Na zdraví!", "nah ZDRAH-vee"],
    "dining.water": ["Vodu, prosím", "VOH-doo PROH-seem"],
    "dining.check": ["Účet, prosím", "OO-cheht PROH-seem", "“Zaplatím, prosím” (ZAH-plah-tyeem) means “I’ll pay”"],
    "dining.english-menu": [
      "Máte jídelní lístek v angličtině?",
      "MAH-teh YEE-dehl-nyee LEE-stehk v AHNG-lich-tyih-nyeh",
    ],
    "dining.allergy": ["Mám alergii na ___", "MAHM AH-lehr-gih-yih nah ___"],
    "dining.vegetarian": [
      "Jsem vegetarián",
      "sehm VEH-geh-tah-ree-ahn",
      "Vegetariánka if you are a woman (VEH-geh-tah-ree-ahn-kah)",
    ],
    "dining.hot": ["Horký", "HOHR-kee", "Horká for a feminine word, such as “horká voda”"],
    "dining.cold": ["Studený", "STOO-deh-nee", "Studená for a feminine word, such as “studená voda”"],
    "dining.service-included": [
      "Je spropitné v ceně?",
      "yeh SPROH-pit-neh f TSEH-nyeh",
      "Literally “is the tip included?”; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Kolik to stojí?", "KOH-lihk toh STOH-yee"],
    "shopping.just-looking": ["Jen se dívám, děkuji", "YEHN seh DEE-vahm DYEH-koo-yih"],
    "shopping.do-you-have": ["Máte ___?", "MAH-teh ___"],
    "shopping.ill-take-it": ["Vezmu si to", "VEHZ-moo sih toh"],
    "shopping.pay-card": [
      "Mohu platit kartou?",
      "MOH-hoo PLAH-tyiht KAHR-toh",
      "In speech, “můžu” (MOO-zhoo) takes the place of “mohu”",
    ],
    "shopping.cash": ["Hotovost", "HOH-toh-vohst"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Účtenka", "OOCH-tehn-kah"],
    "shopping.too-expensive": ["Příliš drahé", "PRZHEE-leesh DRAH-heh"],
    "shopping.smaller-size": ["Máte menší velikost?", "MAH-teh MEHN-shee VEH-lih-kohst"],
    "shopping.bigger-size": ["Máte větší velikost?", "MAH-teh VYEHT-shee VEH-lih-kohst"],
    "shopping.try-on": ["Mohu si to vyzkoušet?", "MOH-hoo sih toh VIHS-koh-sheht"],

    // Hotel
    "hotel.reservation": ["Mám rezervaci", "MAHM REH-zehr-vah-tsih"],
    "hotel.check-in": ["Check-in", "CHEHK-in", "The Czech word is “příjezd” (PRZHEE-yehzt), arrival"],
    "hotel.check-out": ["Check-out", "CHEHK-owt", "The Czech word is “odjezd” (OHD-yehzt), departure"],
    "hotel.key": ["Klíč", "KLEECH"],
    "hotel.luggage": ["Zavazadla", "ZAH-vah-zah-dlah"],
    "hotel.keep-luggage": ["Můžete mi uschovat zavazadla?", "MOO-zheh-teh mih OOS-khoh-vaht ZAH-vah-zah-dlah"],
    "hotel.luggage-until": [
      "Můžete mi uschovat zavazadla do tří odpoledne?",
      "MOO-zheh-teh mih OOS-khoh-vaht ZAH-vah-zah-dlah doh TRZHEE OHT-poh-lehd-neh",
    ],
    "hotel.breakfast": ["Je snídaně v ceně?", "yeh SNYEE-dah-nyeh f TSEH-nyeh"],
    "hotel.towel": ["Ručník", "ROOCH-nyeek"],
    "hotel.wifi": ["Je tu wifi?", "yeh too VIH-fih"],
    "hotel.wifi-password": ["Jaké je heslo k wifi?", "YAH-keh yeh HEHS-loh k VIH-fih"],
    "hotel.checkout-time": ["V kolik je check-out?", "f KOH-lihk yeh CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Pomoc!", "POH-mohts", "“Pomozte mi!” (POH-mohz-teh mih) means “help me!”"],
    "emergencies.ambulance": [
      "Zavolejte záchranku",
      "ZAH-voh-lay-teh ZAH-khrahn-koo",
      "The ambulance number is 155, and the general emergency number is 112",
    ],
    "emergencies.police": [
      "Zavolejte policii",
      "ZAH-voh-lay-teh POH-lih-tsih-yih",
      "The police number is 158, and the general emergency number is 112",
    ],
    "emergencies.doctor": ["Potřebuji lékaře", "POH-trzheh-boo-yih LEH-kah-rzheh"],
    "emergencies.sick": ["Jsem nemocný", "sehm NEH-mohts-nee", "Nemocná if you are a woman (NEH-mohts-nah)"],
    "emergencies.hospital": ["Nemocnice", "NEH-mohts-nih-tseh"],
    "emergencies.pharmacy": ["Lékárna", "LEH-kahr-nah"],
    "emergencies.hurts-here": ["Tady to bolí", "TAH-dih toh BOH-lee"],
    "emergencies.lost": [
      "Zabloudil jsem",
      "ZAH-bloh-dyihl sehm",
      "Zabloudila jsem if you are a woman (ZAH-bloh-dyih-lah sehm)",
    ],
    "emergencies.lost-passport": [
      "Ztratil jsem pas",
      "ZTRAH-tyihl sehm PAHS",
      "Ztratila jsem pas if you are a woman (ZTRAH-tyih-lah sehm PAHS)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": [
      "Kde jsou toalety?",
      "GDEH soh TOH-ah-leh-tih",
      "Signs say “WC” (VEH-TSEH) or “Toalety”; “Páni” is men, “Ženy” is women",
    ],
    "everyday.take-photo": ["Mohu tady fotit?", "MOH-hoo TAH-dih FOH-tyiht"],
    "everyday.is-ok": ["Je to v pořádku?", "yeh toh f POH-rzhaht-koo"],
    "everyday.its-ok": ["To nevadí", "TOH NEH-vah-dyee", "“V pořádku” (f POH-rzhaht-koo) also means “it’s fine”"],
    "everyday.one-moment": ["Okamžik, prosím", "OH-kahm-zhihk PROH-seem"],
    "everyday.understood": ["Rozumím", "ROH-zoo-meem"],
    "everyday.slowly": ["Pomaleji, prosím", "POH-mah-leh-yih PROH-seem"],
    "everyday.say-again": ["Můžete to zopakovat?", "MOO-zheh-teh toh ZOH-pah-koh-vaht"],
    "everyday.beautiful": ["Je to krásné", "yeh toh KRAHS-neh"],
    "everyday.great": ["Skvělé!", "SKVYEH-leh"],
    "everyday.no-smoking": ["Zákaz kouření", "ZAH-kahs KOH-rzheh-nyee"],
    "everyday.what-time": ["Kolik je hodin?", "KOH-lihk yeh HOH-dyihn"],
    "everyday.im-from": ["Jsem z ___", "sehm z ___"],

    // Numbers
    "numbers.0": ["nula", "NOO-lah"],
    "numbers.1": ["jedna", "YEHD-nah"],
    "numbers.2": ["dva", "DVAH"],
    "numbers.3": ["tři", "TRZHIH"],
    "numbers.4": ["čtyři", "CHTIH-rzhih"],
    "numbers.5": ["pět", "PYEHT"],
    "numbers.6": ["šest", "SHEHST"],
    "numbers.7": ["sedm", "SEH-doom"],
    "numbers.8": ["osm", "OH-soom"],
    "numbers.9": ["devět", "DEH-vyeht"],
    "numbers.10": ["deset", "DEH-seht"],
    "numbers.20": ["dvacet", "DVAH-tseht"],
    "numbers.30": ["třicet", "TRZHIH-tseht"],
    "numbers.40": ["čtyřicet", "CHTIH-rzhih-tseht"],
    "numbers.50": ["padesát", "PAH-deh-saht"],
    "numbers.100": ["sto", "STOH"],
    "numbers.1000": ["tisíc", "TYIH-seets"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Pivo", "PIH-voh"],
    "alcoholic-drinks.draft-beer": ["Točené pivo", "TOH-cheh-neh PIH-voh"],
    "alcoholic-drinks.red-wine": ["Červené víno", "CHEHR-veh-neh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Bílé víno", "BEE-leh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": [
      "Šumivé víno",
      "SHOO-mih-veh VEE-noh",
      "“Sekt” (SEHKT) is the usual word for a bottle of sparkling wine",
    ],
    "alcoholic-drinks.whisky": ["Whisky", "VIHS-kih"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kah"],
    "alcoholic-drinks.gin": ["Gin", "JIHN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Koktejl", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["S ledem", "s LEH-dehm"],
    "alcoholic-drinks.no-ice": ["Bez ledu", "behs LEH-doo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Voda", "VOH-dah"],
    "non-alcoholic-drinks.sparkling-water": [
      "Perlivá voda",
      "PEHR-lih-vah VOH-dah",
      "Still water is “neperlivá voda” (NEH-pehr-lih-vah VOH-dah)",
    ],
    "non-alcoholic-drinks.coffee": ["Káva", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Čaj", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Mléko", "MLEH-koh"],
    "non-alcoholic-drinks.orange-juice": ["Pomerančový džus", "POH-meh-rahn-choh-vee JOOS"],
    "non-alcoholic-drinks.apple-juice": ["Jablečný džus", "YAH-blehch-nee JOOS"],
    "non-alcoholic-drinks.soda": [
      "Limonáda",
      "LIH-moh-nah-dah",
      "In Czech any fizzy soft drink is a “limonáda”; plain soda water is “sodovka” (SOH-dohv-kah)",
    ],
    "non-alcoholic-drinks.lemonade": ["Citronáda", "TSIH-troh-nah-dah", "Also “citrónová limonáda”"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Czech it is always the first" },
    { symbol: "rzh", meaning: "ř, a rolled r and a “zh” said at once, as in “Dvořák”" },
    { symbol: "ch  sh  zh  ts", meaning: "č, š, ž and c (as in “cats”)" },
    { symbol: "kh", meaning: "ch, like Scottish “loch”" },
    { symbol: "ty  dy  ny", meaning: "ť, ď and ň: the tongue lifts to the roof of the mouth; the letters “ti”, “di” and “ni” are soft in the same way" },
    { symbol: "yeh", meaning: "ě after a consonant: “dě” is dyeh, “mě” is mnyeh, “pě” is pyeh, “vě” is vyeh" },
    { symbol: "ee  ih", meaning: "í/ý is a long “ee”; i/y is short, like the “i” in “bit”" },
    { symbol: "oh  oo", meaning: "o and ou are “oh”; u, ú and ů are “oo”; a long vowel is held a little longer" },
    { symbol: "ahy  ay  ow", meaning: "aj is “ahy” (eye), ej is “ay” as in “say”, au is “ow” as in “cow”" },
    { symbol: "r  l", meaning: "r is rolled; r and l can be a vowel in a word with none (“vlk”, “krk”)" },
  ],
});
