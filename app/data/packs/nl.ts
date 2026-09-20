// Dutch pack (nl-NL, the Dutch of the Netherlands; Flanders differs in places).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form (u);
// `detail` says where the informal "je" is what you will actually hear. Dutch is
// spoken to English speakers so readily that a phrase here is as much a courtesy as
// a necessity.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const nl = definePack({
  lang: "nl",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Hallo",
      "HAH-loh",
      "Formal: “Goedendag” (khoo-dun-DAHKH). Informal: “Hoi” (HOY)",
    ],
    "greetings.good-evening": ["Goedenavond", "KHOO-duh-nah-vont"],
    "greetings.good-night": ["Welterusten", "vehl-tuh-RUHS-tuh"],
    "greetings.goodbye": ["Tot ziens", "tot ZEENS", "Informal: “Doei” (DOO-ee)"],
    "greetings.see-you-later": ["Tot straks", "tot STRAHKS"],
    "greetings.thank-you": ["Dank u", "dahnk EW", "Informal: “Dank je” (dahnk yuh), or just “Dank je wel”"],
    "greetings.thank-you-very-much": ["Hartelijk dank", "HAHR-tuh-luhk DAHNK"],
    "greetings.youre-welcome": ["Graag gedaan", "KHRAHKH khuh-DAHN"],
    "greetings.yes": ["Ja", "YAH"],
    "greetings.no": ["Nee", "NAY"],
    "greetings.excuse-me": ["Pardon", "pahr-DON"],
    "greetings.sorry": ["Het spijt me", "uht SPEYET muh", "“Sorry” is used everywhere too"],
    "greetings.please": ["Alstublieft", "ahl-stew-BLEEFT", "Informal: “Alsjeblieft” (ah-shuh-BLEEFT)"],
    "greetings.nice-to-meet-you": ["Aangenaam", "ahn-khuh-NAHM"],
    "greetings.my-name-is": ["Ik heet ___", "ik HAYT ___"],
    "greetings.dont-understand": ["Ik begrijp het niet", "ik buh-KHREYEP uht NEET"],
    "greetings.speak-english": ["Spreekt u Engels?", "SPRAYKT ew ENG-uls"],
    "greetings.dont-speak-language": [
      "Ik spreek niet goed Nederlands",
      "ik SPRAYK neet khoot NAY-duh-lahnts",
    ],
    "greetings.how-are-you": ["Hoe gaat het met u?", "hoo KHAHT uht met EW"],

    // Getting Around
    "getting-around.where-is": ["Waar is ___?", "VAHR is ___"],
    "getting-around.station": ["Het station", "uht stah-SHON"],
    "getting-around.airport": ["Het vliegveld", "uht VLEEKH-velt", "Schiphol is the main airport, “Schiphol” (SKHIP-hol)"],
    "getting-around.bus-stop": ["De bushalte", "duh BUHS-hahl-tuh"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["Het perron", "uht peh-RON", "Platforms are called by number: “spoor 5” (SPOHR FEYEF)"],
    "getting-around.ticket": ["Het kaartje", "uht KAHR-chuh"],
    "getting-around.one-ticket": ["Eén kaartje, alstublieft", "AYN KAHR-chuh ahl-stew-BLEEFT"],
    "getting-around.train-to": ["Gaat deze trein naar ___?", "khaht DAY-zuh TREYEN nahr ___"],
    "getting-around.exit": ["Uitgang", "OWT-khahng"],
    "getting-around.entrance": ["Ingang", "IN-khahng"],
    "getting-around.left": ["Links", "LINKS"],
    "getting-around.right": ["Rechts", "REKHTS"],
    "getting-around.straight-ahead": ["Rechtdoor", "REKHT-dohr"],
    "getting-around.far": ["Is het ver?", "is uht VEHR"],
    "getting-around.to-place": ["Naar ___, alstublieft", "nahr ___ ahl-stew-BLEEFT"],

    // Dining
    "dining.how-many": ["Hoeveel personen?", "hoo-VAYL pehr-ZOH-nuh"],
    "dining.table-for": ["Een tafel voor ___ personen", "uhn TAH-ful vohr ___ pehr-ZOH-nuh"],
    "dining.table-1": ["Een tafel voor één persoon", "uhn TAH-ful vohr AYN pehr-SOHN"],
    "dining.table-2": ["Een tafel voor twee", "uhn TAH-ful vohr TVAY"],
    "dining.table-3": ["Een tafel voor drie", "uhn TAH-ful vohr DREE"],
    "dining.table-4": ["Een tafel voor vier", "uhn TAH-ful vohr FEER"],
    "dining.eat-in": ["Hier eten", "HEER AY-tuh"],
    "dining.take-out": ["Meenemen", "MAY-nay-muh"],
    "dining.menu": ["De menukaart, alstublieft", "duh muh-NEW-kahrt ahl-stew-BLEEFT"],
    "dining.recommend": ["Wat kunt u aanbevelen?", "vat kuhnt ew AHN-buh-vay-luh"],
    "dining.ill-have": ["Ik neem dit", "ik NAYM dit"],
    "dining.one-more": ["Nog één, alstublieft", "nokh AYN ahl-stew-BLEEFT"],
    "dining.same-again": ["Hetzelfde, alstublieft", "uht-ZEL-vuh ahl-stew-BLEEFT"],
    "dining.delicious": ["Heerlijk", "HAYR-luhk"],
    "dining.cheers": ["Proost!", "PROHST"],
    "dining.water": ["Water, alstublieft", "VAH-tuhr ahl-stew-BLEEFT"],
    "dining.check": ["De rekening, alstublieft", "duh RAY-kuh-ning ahl-stew-BLEEFT"],
    "dining.english-menu": [
      "Heeft u een Engelse menukaart?",
      "hayft ew uhn ENG-ul-suh muh-NEW-kahrt",
    ],
    "dining.allergy": ["Ik ben allergisch voor ___", "ik ben ah-LEHR-khees vohr ___"],
    "dining.vegetarian": ["Ik ben vegetariër", "ik ben vay-khuh-TAH-ree-uhr"],
    "dining.hot": ["Heet", "HAYT"],
    "dining.cold": ["Koud", "KOWT"],
    "dining.service-included": [
      "Is de bediening inbegrepen?",
      "is duh buh-DEE-ning IN-buh-khray-puh",
      "Service is already in the price. Rounding the bill up a little is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Hoeveel kost dit?", "hoo-VAYL kost dit"],
    "shopping.just-looking": ["Ik kijk alleen, dank u", "ik KEYEK ah-LAYN dahnk ew"],
    "shopping.do-you-have": ["Heeft u ___?", "hayft ew ___"],
    "shopping.ill-take-it": ["Ik neem het", "ik NAYM uht"],
    "shopping.pay-card": [
      "Kan ik met een kaart betalen?",
      "kahn ik met uhn KAHRT buh-TAH-luh",
      "The everyday way is “Kan ik pinnen?” (kahn ik PIN-nuh), meaning pay with a debit card",
    ],
    "shopping.cash": ["Contant", "kon-TAHNT"],
    "shopping.tax-free": ["Belastingvrij", "buh-LAHS-ting-vreye"],
    "shopping.receipt": ["De kassabon", "duh KAH-sah-bon"],
    "shopping.too-expensive": ["Te duur", "tuh DEWR"],
    "shopping.smaller-size": ["Heeft u een kleinere maat?", "hayft ew uhn KLEYE-nuh-ruh MAHT"],
    "shopping.bigger-size": ["Heeft u een grotere maat?", "hayft ew uhn KHROH-tuh-ruh MAHT"],
    "shopping.try-on": ["Mag ik dit passen?", "makh ik dit PAH-suh"],

    // Hotel
    "hotel.reservation": ["Ik heb een reservering", "ik hep uhn ray-zuhr-VAY-ring"],
    "hotel.check-in": ["Inchecken", "IN-chek-uh"],
    "hotel.check-out": ["Uitchecken", "OWT-chek-uh"],
    "hotel.key": ["De sleutel", "duh SLUR-tuhl"],
    "hotel.luggage": ["De bagage", "duh bah-KHAH-zhuh"],
    "hotel.keep-luggage": [
      "Kunt u mijn bagage bewaren?",
      "kuhnt ew meyen bah-KHAH-zhuh buh-VAH-ruh",
    ],
    "hotel.luggage-until": [
      "Kunt u mijn bagage tot drie uur 's middags bewaren?",
      "kuhnt ew meyen bah-KHAH-zhuh tot DREE oor SMID-dahkhs buh-VAH-ruh",
    ],
    "hotel.breakfast": ["Is het ontbijt inbegrepen?", "is uht ont-BEYET IN-buh-khray-puh"],
    "hotel.towel": ["Een handdoek", "uhn HAHND-dook"],
    "hotel.wifi": ["Is er wifi?", "is ehr WEE-fee"],
    "hotel.wifi-password": ["Wat is het wifi-wachtwoord?", "vat is uht WEE-fee VAKHT-vohrt"],
    "hotel.checkout-time": ["Hoe laat moet ik uitchecken?", "hoo LAHT moot ik OWT-chek-uh"],

    // Emergencies & Health
    "emergencies.help": ["Help!", "HELP"],
    "emergencies.ambulance": [
      "Bel een ambulance",
      "bel uhn ahm-bew-LAHN-suh",
      "The emergency number across the Netherlands and Europe is 112",
    ],
    "emergencies.police": ["Bel de politie", "bel duh poh-LEE-tsee"],
    "emergencies.doctor": ["Ik heb een arts nodig", "ik hep uhn AHRTS NOH-dukh", "“Een dokter” (uhn DOK-tuhr) is just as common"],
    "emergencies.sick": ["Ik ben ziek", "ik ben ZEEK"],
    "emergencies.hospital": ["Het ziekenhuis", "uht ZEE-kuh-hows"],
    "emergencies.pharmacy": ["De apotheek", "duh ah-poh-TAYK"],
    "emergencies.hurts-here": ["Het doet hier pijn", "uht doot heer PEYEN"],
    "emergencies.lost": ["Ik ben verdwaald", "ik ben fuhr-DVAHLT"],
    "emergencies.lost-passport": [
      "Ik heb mijn paspoort verloren",
      "ik hep meyen PAHS-pohrt fuhr-LOH-ruh",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Waar is het toilet?", "vahr is uht twah-LET"],
    "everyday.take-photo": ["Mag ik een foto maken?", "makh ik uhn FOH-toh MAH-kuh"],
    "everyday.is-ok": ["Is dat goed?", "is dat KHOOT"],
    "everyday.its-ok": ["Geen probleem", "khayn proh-BLAYM"],
    "everyday.one-moment": ["Een momentje, alstublieft", "uhn moh-MEN-chuh ahl-stew-BLEEFT"],
    "everyday.understood": ["Ik begrijp het", "ik buh-KHREYEP uht"],
    "everyday.slowly": ["Langzamer, alstublieft", "LAHNG-zah-muhr ahl-stew-BLEEFT"],
    "everyday.say-again": ["Kunt u dat herhalen?", "kuhnt ew dat hehr-HAH-luh"],
    "everyday.beautiful": ["Het is prachtig", "uht is PRAHKH-tukh"],
    "everyday.great": ["Geweldig!", "khuh-VEL-dukh"],
    "everyday.no-smoking": ["Niet roken", "NEET ROH-kuh"],
    "everyday.what-time": ["Hoe laat is het?", "hoo LAHT is uht"],
    "everyday.im-from": ["Ik kom uit ___", "ik kom OWT ___"],

    // Numbers
    "numbers.0": ["nul", "NUHL"],
    "numbers.1": ["één", "AYN"],
    "numbers.2": ["twee", "TVAY"],
    "numbers.3": ["drie", "DREE"],
    "numbers.4": ["vier", "FEER"],
    "numbers.5": ["vijf", "FEYEF"],
    "numbers.6": ["zes", "ZES"],
    "numbers.7": ["zeven", "ZAY-vuh"],
    "numbers.8": ["acht", "AKHT"],
    "numbers.9": ["negen", "NAY-khuh"],
    "numbers.10": ["tien", "TEEN"],
    "numbers.20": ["twintig", "TVIN-tukh"],
    "numbers.30": ["dertig", "DEHR-tukh"],
    "numbers.40": ["veertig", "FAYR-tukh"],
    "numbers.50": ["vijftig", "FEYEF-tukh"],
    "numbers.100": ["honderd", "HON-duhrt"],
    "numbers.1000": ["duizend", "DOW-zuhnt"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Een biertje", "uhn BEER-chuh", "A small glass of lager. “Een pilsje” (uhn PIL-shuh) means the same"],
    "alcoholic-drinks.draft-beer": ["Een bier van de tap", "uhn BEER vahn duh TAP"],
    "alcoholic-drinks.red-wine": ["Rode wijn", "ROH-duh VEYEN"],
    "alcoholic-drinks.white-wine": ["Witte wijn", "VIT-tuh VEYEN"],
    "alcoholic-drinks.sparkling-wine": ["Mousserende wijn", "moo-SAY-ruhn-duh VEYEN"],
    "alcoholic-drinks.whisky": ["Een whisky", "uhn VIS-kee"],
    "alcoholic-drinks.vodka": ["Een wodka", "uhn VOT-kah"],
    "alcoholic-drinks.gin": ["Een gin", "uhn JIN"],
    "alcoholic-drinks.rum": ["Een rum", "uhn RUHM"],
    "alcoholic-drinks.cocktail": ["Een cocktail", "uhn KOK-tayl"],
    "alcoholic-drinks.with-ice": ["Met ijs", "met EYES"],
    "alcoholic-drinks.no-ice": ["Zonder ijs", "ZON-duhr EYES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Water", "VAH-tuhr"],
    "non-alcoholic-drinks.sparkling-water": [
      "Bruiswater",
      "BROWS-vah-tuhr",
      "In a café people ask for “spa rood” (spah ROHT), after the brand",
    ],
    "non-alcoholic-drinks.coffee": ["Een koffie", "uhn KOF-fee"],
    "non-alcoholic-drinks.tea": ["Een thee", "uhn TAY"],
    "non-alcoholic-drinks.milk": ["Melk", "MELK"],
    "non-alcoholic-drinks.orange-juice": ["Sinaasappelsap", "SEE-nahs-ah-puhl-sahp"],
    "non-alcoholic-drinks.apple-juice": ["Appelsap", "AH-puhl-sahp"],
    "non-alcoholic-drinks.soda": ["Frisdrank", "FRIS-drahnk"],
    "non-alcoholic-drinks.lemonade": ["Limonade", "lee-moh-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "kh", meaning: "Dutch g and ch: a rasp at the back of the throat, like Scottish “loch”" },
    { symbol: "ay  oh", meaning: "the long vowels ee and oo, held steady with no glide: “NAY” (nee), “ROH-duh” (rode)" },
    { symbol: "eye", meaning: "ij and ei, as in “eye”" },
    { symbol: "ow", meaning: "au, ou and ui: like “ow” in “now”, with rounded lips for ui" },
    { symbol: "ew  ur", meaning: "uu (say “ee” with rounded lips) and eu (like “ur” in “fur”, without the r)" },
    { symbol: "uh", meaning: "the weak vowel in -e, -en and -er: “NAY-khuh”, “VAH-tuhr”" },
    { symbol: "v", meaning: "Dutch w is “v”; Dutch v is nearer “f”, so it is written “f”" },
    { symbol: "ch", meaning: "-tje at the end of a word: KAHR-chuh" },
    { symbol: "r", meaning: "rolled or throaty, and said even at the end of a word" },
  ],
});
