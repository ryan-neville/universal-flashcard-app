// Slovak pack (sk-SK).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "vy" form
// ("Máte…?", "Môžete…?"). Past tenses and adjectives carry gender, so the card is
// the masculine form and `detail` gives the feminine where a woman would change it.
// Slovak and Czech are close but not the same (Slovak: ďakujem, dobrý deň, lístok,
// hovoríte, kde sú); this pack uses the Slovak word, not the Czech one.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Slovak stress is always the
// first syllable of a word; small function words (prepositions, "sa", "si", "som")
// are left in lowercase, and a one-syllable content word is capitalised. A long
// vowel (á é í ó ú ý) is a longer sound, not a stressed one.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const sk = definePack({
  lang: "sk",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dobrý deň", "DOH-bree DYEHN", "Informal: “Ahoj” (AH-hoy) or “Čau” (CHOW)"],
    "greetings.good-evening": ["Dobrý večer", "DOH-bree VEH-chehr"],
    "greetings.good-night": ["Dobrú noc", "DOH-broo NOHTS"],
    "greetings.goodbye": ["Dovidenia", "DOH-vih-deh-nyah", "Informal: “Ahoj” (AH-hoy) or “Čau” (CHOW)"],
    "greetings.see-you-later": ["Uvidíme sa neskôr", "OO-vih-dee-meh sah NEHS-kwohr"],
    "greetings.thank-you": ["Ďakujem", "DYAH-koo-yehm"],
    "greetings.thank-you-very-much": ["Ďakujem pekne", "DYAH-koo-yehm PEHK-neh", "“Veľmi pekne ďakujem” (VYEHL-mee PEHK-neh DYAH-koo-yehm) is more emphatic"],
    "greetings.youre-welcome": ["Nie je za čo", "NYEH yeh zah CHOH", "“Prosím” (PROH-seem) is also a usual reply to thanks"],
    "greetings.yes": ["Áno", "AH-noh", "Informal: “Jasné” (YAHS-neh), “sure”"],
    "greetings.no": ["Nie", "NYEH"],
    "greetings.excuse-me": ["Prepáčte", "PREH-pahch-teh"],
    "greetings.sorry": ["Je mi ľúto", "yeh mih LYOO-toh", "“Prepáčte” (PREH-pahch-teh) also works for a small apology"],
    "greetings.please": ["Prosím", "PROH-seem", "“Prosím” also means “here you are” and “pardon?”"],
    "greetings.nice-to-meet-you": ["Teší ma", "TYEH-shee mah"],
    "greetings.my-name-is": ["Volám sa ___", "VOH-lahm sah ___"],
    "greetings.dont-understand": ["Nerozumiem", "NEH-roh-zoo-myehm"],
    "greetings.speak-english": ["Hovoríte po anglicky?", "HOH-voh-ree-teh poh AHNG-lits-kih"],
    "greetings.dont-speak-language": ["Nehovorím dobre po slovensky", "NEH-hoh-voh-reem DOHB-reh poh SLOH-vehn-skih"],
    "greetings.how-are-you": ["Ako sa máte?", "AH-koh sah MAH-teh", "Informal: “Ako sa máš?” (AH-koh sah MAHSH)"],

    // Getting Around
    "getting-around.where-is": ["Kde je ___?", "GDEH yeh ___"],
    "getting-around.station": ["Železničná stanica", "ZHEH-lehz-nyihch-nah STAH-nyih-tsah", "“Autobusová stanica” (OW-toh-boo-soh-vah STAH-nyih-tsah) is the bus station"],
    "getting-around.airport": ["Letisko", "LEH-tyihs-koh"],
    "getting-around.bus-stop": ["Autobusová zastávka", "OW-toh-boo-soh-vah ZAH-stahv-kah"],
    "getting-around.taxi": ["Taxi", "TAHK-sih"],
    "getting-around.platform": ["Nástupište", "NAH-stoo-pihsh-tyeh"],
    "getting-around.ticket": ["Lístok", "LEE-stohk"],
    "getting-around.one-ticket": ["Jeden lístok, prosím", "YEH-dehn LEE-stohk PROH-seem"],
    "getting-around.train-to": ["Ide tento vlak do ___?", "IH-deh TEHN-toh VLAHK doh ___"],
    "getting-around.exit": ["Východ", "VEE-khohd"],
    "getting-around.entrance": ["Vchod", "FKHOHD"],
    "getting-around.left": ["Vľavo", "VLYAH-voh"],
    "getting-around.right": ["Vpravo", "FPRAH-voh"],
    "getting-around.straight-ahead": ["Rovno", "ROHV-noh"],
    "getting-around.far": ["Je to ďaleko?", "yeh toh DYAH-leh-koh"],
    "getting-around.to-place": ["Do ___, prosím", "doh ___ PROH-seem"],

    // Dining
    "dining.how-many": ["Koľko vás je?", "KOHL-koh VAHS yeh"],
    "dining.table-for": [
      "Stôl pre ___",
      "STWOHL preh ___",
      "Say the number of people: “pre dvoch” (two), “pre troch” (three), “pre piatich” (five)",
    ],
    "dining.table-1": ["Stôl pre jedného", "STWOHL preh YEHD-neh-hoh"],
    "dining.table-2": ["Stôl pre dvoch", "STWOHL preh DVOHKH"],
    "dining.table-3": ["Stôl pre troch", "STWOHL preh TROHKH"],
    "dining.table-4": ["Stôl pre štyroch", "STWOHL preh SHTIH-rohkh"],
    "dining.eat-in": ["Tu", "TOO", "The waiter asks “Tu, alebo so sebou?” (here, or to take away?)"],
    "dining.take-out": ["So sebou", "soh SEH-boh"],
    "dining.menu": ["Jedálny lístok, prosím", "YEH-dahl-nee LEE-stohk PROH-seem"],
    "dining.recommend": ["Čo odporúčate?", "CHOH OHD-poh-roo-chah-teh"],
    "dining.ill-have": ["Dám si toto", "DAHM sih TOH-toh"],
    "dining.one-more": ["Ešte jedno, prosím", "EHSH-teh YEHD-noh PROH-seem"],
    "dining.same-again": ["To isté, prosím", "TOH IHS-teh PROH-seem"],
    "dining.delicious": ["Výborné", "VEE-bohr-neh", "“Chutí mi” (KHOO-tyee mih) means “I like the taste”"],
    "dining.cheers": ["Na zdravie!", "nah ZDRAH-vyeh"],
    "dining.water": ["Vodu, prosím", "VOH-doo PROH-seem"],
    "dining.check": ["Účet, prosím", "OO-cheht PROH-seem", "“Platiť, prosím” (PLAH-tyihty PROH-seem) means “I’ll pay”"],
    "dining.english-menu": [
      "Máte jedálny lístok v angličtine?",
      "MAH-teh YEH-dahl-nee LEE-stohk v AHNG-lich-tyih-neh",
    ],
    "dining.allergy": ["Mám alergiu na ___", "MAHM AH-lehr-gyoo nah ___"],
    "dining.vegetarian": [
      "Som vegetarián",
      "sohm VEH-geh-tah-ryahn",
      "Vegetariánka if you are a woman (VEH-geh-tah-ryahn-kah)",
    ],
    "dining.hot": ["Horúce", "HOH-roo-tseh"],
    "dining.cold": ["Studené", "STOO-deh-neh"],
    "dining.service-included": [
      "Je prepitné v cene?",
      "yeh PREH-pit-neh f TSEH-neh",
      "Literally “is the tip included?”; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Koľko to stojí?", "KOHL-koh toh STOH-yee"],
    "shopping.just-looking": ["Len sa pozerám, ďakujem", "LEHN sah POH-zeh-rahm DYAH-koo-yehm"],
    "shopping.do-you-have": ["Máte ___?", "MAH-teh ___"],
    "shopping.ill-take-it": ["Vezmem si to", "VEHZ-mehm sih toh"],
    "shopping.pay-card": ["Môžem platiť kartou?", "MWOH-zhehm PLAH-tyihty KAHR-toh"],
    "shopping.cash": ["Hotovosť", "HOH-toh-vohsty"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Pokladničný doklad", "POH-klahd-nyihch-nee DOH-klahd", "“Bloček” (BLOH-chehk) is the everyday word"],
    "shopping.too-expensive": ["Príliš draho", "PREE-leesh DRAH-hoh"],
    "shopping.smaller-size": ["Máte menšiu veľkosť?", "MAH-teh MEHN-shyoo VYEHL-kohsty"],
    "shopping.bigger-size": ["Máte väčšiu veľkosť?", "MAH-teh VEHCH-shyoo VYEHL-kohsty"],
    "shopping.try-on": ["Môžem si to vyskúšať?", "MWOH-zhehm sih toh VIHS-koo-shahty"],

    // Hotel
    "hotel.reservation": ["Mám rezerváciu", "MAHM REH-zehr-vah-tsyoo"],
    "hotel.check-in": ["Check-in", "CHEHK-in", "The Slovak word is “ubytovanie” (OO-bih-toh-vah-nyeh), accommodation"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["Kľúč", "KLYOOCH"],
    "hotel.luggage": ["Batožina", "BAH-toh-zhih-nah"],
    "hotel.keep-luggage": ["Môžete mi uschovať batožinu?", "MWOH-zheh-teh mih OOS-khoh-vahty BAH-toh-zhih-noo"],
    "hotel.luggage-until": [
      "Môžete mi uschovať batožinu do tretej popoludní?",
      "MWOH-zheh-teh mih OOS-khoh-vahty BAH-toh-zhih-noo doh TREH-tehy poh-POH-lood-nyee",
    ],
    "hotel.breakfast": ["Sú raňajky v cene?", "SOO RAH-nyahy-kih f TSEH-neh"],
    "hotel.towel": ["Uterák", "OO-teh-rahk"],
    "hotel.wifi": ["Je tu wifi?", "yeh too VIH-fih"],
    "hotel.wifi-password": ["Aké je heslo na wifi?", "AH-keh yeh HEHS-loh nah VIH-fih"],
    "hotel.checkout-time": ["Do kedy je check-out?", "doh KEH-dih yeh CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Pomoc!", "POH-mohts", "“Pomôžte mi!” (POH-mwohsh-teh mih) means “help me!”"],
    "emergencies.ambulance": [
      "Zavolajte záchranku",
      "ZAH-voh-lahy-teh ZAH-khrahn-koo",
      "The ambulance number is 155, and the general emergency number is 112",
    ],
    "emergencies.police": [
      "Zavolajte políciu",
      "ZAH-voh-lahy-teh POH-lih-tsyoo",
      "The police number is 158, and the general emergency number is 112",
    ],
    "emergencies.doctor": ["Potrebujem lekára", "POH-treh-boo-yehm LEH-kah-rah"],
    "emergencies.sick": ["Som chorý", "sohm KHOH-ree", "Chorá if you are a woman (KHOH-rah)"],
    "emergencies.hospital": ["Nemocnica", "NEH-mohts-nyih-tsah"],
    "emergencies.pharmacy": ["Lekáreň", "LEH-kah-rehny"],
    "emergencies.hurts-here": ["Tu ma to bolí", "TOO mah toh BOH-lee"],
    "emergencies.lost": [
      "Zablúdil som",
      "ZAH-bloo-dyihl sohm",
      "Zablúdila som if you are a woman (ZAH-bloo-dyih-lah sohm); “Stratil som sa” (STRAH-tyihl sohm sah) is also said",
    ],
    "emergencies.lost-passport": [
      "Stratil som pas",
      "STRAH-tyihl sohm PAHS",
      "Stratila som pas if you are a woman (STRAH-tyih-lah sohm PAHS)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": [
      "Kde sú toalety?",
      "GDEH soo TOH-ah-leh-tih",
      "Signs say “WC” (VEH-TSEH) or “Toalety”; “Páni” is men, “Ženy” is women",
    ],
    "everyday.take-photo": ["Môžem tu fotiť?", "MWOH-zhehm too FOH-tyihty"],
    "everyday.is-ok": ["Je to v poriadku?", "yeh toh f POH-ryahd-koo"],
    "everyday.its-ok": ["To nevadí", "TOH NEH-vah-dyee", "“V poriadku” (f POH-ryahd-koo) also means “it’s fine”"],
    "everyday.one-moment": ["Chvíľku, prosím", "KHVEEL-koo PROH-seem"],
    "everyday.understood": ["Rozumiem", "ROH-zoo-myehm"],
    "everyday.slowly": ["Pomalšie, prosím", "POH-mahl-shyeh PROH-seem"],
    "everyday.say-again": ["Môžete to zopakovať?", "MWOH-zheh-teh toh ZOH-pah-koh-vahty"],
    "everyday.beautiful": ["Je to krásne", "yeh toh KRAHS-neh"],
    "everyday.great": ["Skvelé!", "SKVEH-leh"],
    "everyday.no-smoking": ["Zákaz fajčenia", "ZAH-kahz FAHY-cheh-nyah"],
    "everyday.what-time": ["Koľko je hodín?", "KOHL-koh yeh HOH-dyeen"],
    "everyday.im-from": ["Som z ___", "sohm z ___"],

    // Numbers
    "numbers.0": ["nula", "NOO-lah"],
    "numbers.1": ["jeden", "YEH-dehn", "Jedna (YEHD-nah) before a feminine noun, jedno (YEHD-noh) before a neuter one"],
    "numbers.2": ["dva", "DVAH", "Dve (DVEH) before a feminine or neuter noun"],
    "numbers.3": ["tri", "TRIH"],
    "numbers.4": ["štyri", "SHTIH-rih"],
    "numbers.5": ["päť", "PEHTY"],
    "numbers.6": ["šesť", "SHEHSTY"],
    "numbers.7": ["sedem", "SEH-dehm"],
    "numbers.8": ["osem", "OH-sehm"],
    "numbers.9": ["deväť", "DEH-vehty"],
    "numbers.10": ["desať", "DEH-sahty"],
    "numbers.20": ["dvadsať", "DVAHD-sahty"],
    "numbers.30": ["tridsať", "TRIHD-sahty"],
    "numbers.40": ["štyridsať", "SHTIH-rihd-sahty"],
    "numbers.50": ["päťdesiat", "PEHTY-deh-syaht"],
    "numbers.100": ["sto", "STOH"],
    "numbers.1000": ["tisíc", "TYIH-seets"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Pivo", "PIH-voh"],
    "alcoholic-drinks.draft-beer": ["Čapované pivo", "CHAH-poh-vah-neh PIH-voh"],
    "alcoholic-drinks.red-wine": ["Červené víno", "CHEHR-veh-neh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Biele víno", "BYEH-leh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": ["Šumivé víno", "SHOO-mih-veh VEE-noh", "“Sekt” (SEHKT) is the usual word for a bottle of sparkling wine"],
    "alcoholic-drinks.whisky": ["Whisky", "VIHS-kih"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kah"],
    "alcoholic-drinks.gin": ["Gin", "JIHN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Kokteil", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["S ľadom", "s LYAH-dohm"],
    "alcoholic-drinks.no-ice": ["Bez ľadu", "behs LYAH-doo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Voda", "VOH-dah"],
    "non-alcoholic-drinks.sparkling-water": [
      "Sýtená voda",
      "SEE-teh-nah VOH-dah",
      "Still water is “nesýtená voda” (NEH-see-teh-nah VOH-dah)",
    ],
    "non-alcoholic-drinks.coffee": ["Káva", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Čaj", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Mlieko", "MLYEH-koh"],
    "non-alcoholic-drinks.orange-juice": ["Pomarančový džús", "POH-mah-rahn-choh-vee JOOS"],
    "non-alcoholic-drinks.apple-juice": ["Jablkový džús", "YAHB-lkoh-vee JOOS"],
    "non-alcoholic-drinks.soda": [
      "Limonáda",
      "LIH-moh-nah-dah",
      "In Slovak any flavoured fizzy soft drink is a “limonáda”; plain soda water is “sóda” (SOH-dah)",
    ],
    "non-alcoholic-drinks.lemonade": ["Citrónová limonáda", "TSIH-troh-noh-vah LIH-moh-nah-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Slovak it is always the first" },
    { symbol: "ch  sh  zh  ts", meaning: "č, š, ž and c (as in “cats”); dž is “j” as in “jam”" },
    { symbol: "kh", meaning: "ch, like Scottish “loch”" },
    { symbol: "ty  dy  ny  ly", meaning: "ť, ď, ň and ľ: the tongue lifts to the roof of the mouth; the letters “ti”, “di”, “ni” and “li” are soft in the same way" },
    { symbol: "yah  yeh  yoo", meaning: "ia, ie and iu are one syllable: a soft consonant before them adds the y" },
    { symbol: "woh", meaning: "ô: “w” then “oh”, as in “stôl” (STWOHL)" },
    { symbol: "eh", meaning: "ä is a plain “eh”, as in “päť” (PEHTY)" },
    { symbol: "ee  ih", meaning: "í/ý is a long “ee”; i/y is short, like the “i” in “bit”" },
    { symbol: "ahy  ay  ow", meaning: "aj is “ahy” (eye), ej is “ay” as in “say”, au is “ow” as in “cow”" },
    { symbol: "r  l", meaning: "r is rolled; r and l can be a vowel in a word with none (“vlk”, “krk”)" },
  ],
});
