// Danish pack (da-DK).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Danes use "du" with everyone, and
// "I" for a group (the plural "you", written with a capital), so there is no
// polite/informal split to manage.
//
// Danish is the hardest of the Nordic languages to respell: consonants soften or
// vanish (a d after a vowel is a soft "dh", a final g is often silent), r after a
// vowel becomes a vowel of its own, and a glottal catch (the "stød") cannot be
// written at all. This respelling is a best-effort guide to the shape of each word;
// the voice is the reference.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const da = definePack({
  lang: "da",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hej", "HEYE", "Also “Goddag” (goh-DAH), a little more formal"],
    "greetings.good-evening": ["Godaften", "goh-AHF-tuhn"],
    "greetings.good-night": ["Godnat", "GOHDH-naht"],
    "greetings.goodbye": ["Farvel", "fah-VEHL", "Casual: “Hej hej” (HEYE heye)"],
    "greetings.see-you-later": ["Vi ses senere", "vee SAYS SAY-nuh-ruh"],
    "greetings.thank-you": ["Tak", "TAHK"],
    "greetings.thank-you-very-much": ["Mange tak", "MAHNG-uh TAHK"],
    "greetings.youre-welcome": ["Det var så lidt", "deh vah soh LIT", "Literally “it was so little”"],
    "greetings.yes": ["Ja", "YAH"],
    "greetings.no": ["Nej", "NEYE"],
    "greetings.excuse-me": ["Undskyld", "AWN-skewl"],
    "greetings.sorry": ["Jeg er ked af det", "yeye ah KEHDH ah DEH", "“Beklager” (beh-KLAH-ah) is a shorter, more formal “sorry”"],
    "greetings.please": ["Vær så venlig", "vehr soh VEHN-lee", "Danes often just say “tak” after a request"],
    "greetings.nice-to-meet-you": ["Rart at møde dig", "RAHT aht MUR-dhuh DEYE"],
    "greetings.my-name-is": ["Jeg hedder ___", "yeye HEH-dhuh ___"],
    "greetings.dont-understand": ["Jeg forstår ikke", "yeye fuh-STAWR IK-uh"],
    "greetings.speak-english": ["Taler du engelsk?", "TAH-luh doo EHNG-ehlsk"],
    "greetings.dont-speak-language": ["Jeg taler ikke godt dansk", "yeye TAH-luh IK-uh GAWT DAHNSK"],
    "greetings.how-are-you": ["Hvordan har du det?", "VAWR-dahn hah doo DEH"],

    // Getting Around
    "getting-around.where-is": ["Hvor er ___?", "vawr ah ___"],
    "getting-around.station": ["Togstationen", "TOW-stah-shoh-nuhn"],
    "getting-around.airport": ["Lufthavnen", "LAWFT-how-nuhn"],
    "getting-around.bus-stop": ["Busstoppet", "BOOS-stawp-uh"],
    "getting-around.taxi": ["Taxa", "TAHK-sah"],
    "getting-around.platform": ["Perronen", "pehr-ROH-nuhn"],
    "getting-around.ticket": ["Billet", "bee-LEHT"],
    "getting-around.one-ticket": ["En billet, tak", "ehn bee-LEHT TAHK"],
    "getting-around.train-to": ["Kører dette tog til ___?", "KUR-uh DEH-duh TOW til ___"],
    "getting-around.exit": ["Udgang", "OODH-gahng"],
    "getting-around.entrance": ["Indgang", "IN-gahng"],
    "getting-around.left": ["Venstre", "VEHN-struh"],
    "getting-around.right": ["Højre", "HOY-ruh"],
    "getting-around.straight-ahead": ["Lige ud", "LEE-uh OODH"],
    "getting-around.far": ["Er det langt?", "ah deh LAHNGT"],
    "getting-around.to-place": ["Til ___, tak", "til ___ TAHK"],

    // Dining
    "dining.how-many": ["Hvor mange personer?", "vawr MAHNG-uh pehr-SOH-nuh"],
    "dining.table-for": ["Et bord til ___ personer", "eht BOHR til ___ pehr-SOH-nuh"],
    "dining.table-1": ["Et bord til én person", "eht BOHR til AYN pehr-SOHN"],
    "dining.table-2": ["Et bord til to", "eht BOHR til TOH"],
    "dining.table-3": ["Et bord til tre", "eht BOHR til TREH"],
    "dining.table-4": ["Et bord til fire", "eht BOHR til FEE-ruh"],
    "dining.eat-in": ["Spise her", "SPEE-suh HEHR"],
    "dining.take-out": ["Til at tage med", "til aht TAH-uh MEHDH"],
    "dining.menu": ["Menuen, tak", "meh-NEW-uhn TAHK"],
    "dining.recommend": ["Hvad anbefaler du?", "vah AHN-beh-fay-luh doo"],
    "dining.ill-have": ["Jeg tager den her", "yeye TAH-uh dehn HEHR"],
    "dining.one-more": ["En til, tak", "ehn TIL TAHK"],
    "dining.same-again": ["Det samme, tak", "deh SAH-muh TAHK"],
    "dining.delicious": ["Lækkert", "LEH-kuht"],
    "dining.cheers": ["Skål!", "SKAWL"],
    "dining.water": ["Vand, tak", "VAHN TAHK"],
    "dining.check": ["Regningen, tak", "REYE-ning-uhn TAHK"],
    "dining.english-menu": ["Har I en engelsk menu?", "hah EE ehn EHNG-ehlsk meh-NEW"],
    "dining.allergy": ["Jeg er allergisk over for ___", "yeye ah ah-LEHR-geesk AW-wuh fawr ___"],
    "dining.vegetarian": ["Jeg er vegetar", "yeye ah veh-geh-TAHR"],
    "dining.hot": ["Varm", "VAHM"],
    "dining.cold": ["Kold", "KAWL"],
    "dining.service-included": [
      "Er service inkluderet?",
      "ah SUR-vees in-kloo-DAY-uht",
      "Service is already in Danish prices; a tip is not expected",
    ],

    // Shopping
    "shopping.how-much": ["Hvad koster det?", "vah KAW-stuh deh"],
    "shopping.just-looking": ["Jeg kigger bare, tak", "yeye KEE-guh BAH-ruh TAHK"],
    "shopping.do-you-have": ["Har I ___?", "hah EE ___"],
    "shopping.ill-take-it": ["Jeg tager den", "yeye TAH-uh DEHN", "“Det” instead of “den” for a neuter word (an “et” word)"],
    "shopping.pay-card": ["Kan jeg betale med kort?", "kahn yeye beh-TAH-luh meh KAWT"],
    "shopping.cash": ["Kontanter", "kawn-TAHN-tuh"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Kvittering", "kvee-TAY-ring"],
    "shopping.too-expensive": ["For dyrt", "fuh DEWRT"],
    "shopping.smaller-size": ["Har I en mindre størrelse?", "hah ee ehn MIN-druh STUR-ruhl-suh"],
    "shopping.bigger-size": ["Har I en større størrelse?", "hah ee ehn STUR-ruh STUR-ruhl-suh"],
    "shopping.try-on": ["Må jeg prøve den?", "maw yeye PRUR-vuh dehn"],

    // Hotel
    "hotel.reservation": ["Jeg har en reservation", "yeye hah ehn reh-sehr-vah-SHOHN"],
    "hotel.check-in": ["Indtjekning", "IN-chehk-ning"],
    "hotel.check-out": ["Udtjekning", "OODH-chehk-ning"],
    "hotel.key": ["Nøglen", "NOY-luhn"],
    "hotel.luggage": ["Bagagen", "bah-GAH-shuhn"],
    "hotel.keep-luggage": ["Kan I opbevare min bagage?", "kahn ee AWP-beh-vah-ah meen bah-GAH-shuh"],
    "hotel.luggage-until": [
      "Kan I opbevare min bagage til klokken femten?",
      "kahn ee AWP-beh-vah-ah meen bah-GAH-shuh til KLAW-guhn FEHM-tuhn",
      "Danes often say 24-hour time: “klokken femten” is 3pm",
    ],
    "hotel.breakfast": ["Er morgenmad inkluderet?", "ah MAWN-mahdh in-kloo-DAY-uht"],
    "hotel.towel": ["Et håndklæde", "eht HAWN-klay-dhuh"],
    "hotel.wifi": ["Er der wifi?", "ah dah VEE-fee"],
    "hotel.wifi-password": ["Hvad er wifi-koden?", "vah ah VEE-fee KOH-dhuhn"],
    "hotel.checkout-time": ["Hvornår skal jeg tjekke ud?", "vawn-AWR skahl yeye CHEH-kuh OODH"],

    // Emergencies & Health
    "emergencies.help": ["Hjælp!", "YEHLP"],
    "emergencies.ambulance": [
      "Ring efter en ambulance",
      "RING EHF-tuh ehn ahm-bew-LAHN-suh",
      "The emergency number across Denmark and Europe is 112",
    ],
    "emergencies.police": ["Ring til politiet", "RING til poh-lee-TEE-uht"],
    "emergencies.doctor": ["Jeg har brug for en læge", "yeye hah BROO fawr ehn LAY-uh"],
    "emergencies.sick": ["Jeg er syg", "yeye ah SEW"],
    "emergencies.hospital": ["Hospitalet", "haws-pee-TAH-leht"],
    "emergencies.pharmacy": ["Apoteket", "ah-poh-TAY-kuht"],
    "emergencies.hurts-here": ["Det gør ondt her", "deh GUR AWNT HEHR"],
    "emergencies.lost": ["Jeg er faret vild", "yeye ah FAH-ah VEEL"],
    "emergencies.lost-passport": ["Jeg har mistet mit pas", "yeye hah MIS-tuht meet PAHS"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Hvor er toilettet?", "vawr ah toy-LEH-duh"],
    "everyday.take-photo": ["Må jeg tage et billede?", "maw yeye TAH-uh eht BEE-luh-dhuh"],
    "everyday.is-ok": ["Er det i orden?", "ah deh ee AW-dhuhn"],
    "everyday.its-ok": ["Ingen problem", "ING-uhn proh-BLAYM"],
    "everyday.one-moment": ["Et øjeblik, tak", "eht OY-uh-blik TAHK"],
    "everyday.understood": ["Jeg forstår", "yeye fuh-STAWR"],
    "everyday.slowly": ["Langsommere, tak", "LAHNG-saw-muh TAHK"],
    "everyday.say-again": ["Kan du gentage det?", "kahn doo GEHN-tah-uh deh"],
    "everyday.beautiful": ["Det er smukt", "deh ah SMAWKT"],
    "everyday.great": ["Fantastisk!", "fahn-TAHS-tisk"],
    "everyday.no-smoking": ["Rygning forbudt", "RUR-ning fuh-BOOT"],
    "everyday.what-time": ["Hvad er klokken?", "vah ah KLAW-guhn"],
    "everyday.im-from": ["Jeg kommer fra ___", "yeye KAW-muh frah ___"],

    // Numbers
    "numbers.0": ["nul", "NAWL"],
    "numbers.1": ["en", "AYN"],
    "numbers.2": ["to", "TOH"],
    "numbers.3": ["tre", "TREH"],
    "numbers.4": ["fire", "FEE-ruh"],
    "numbers.5": ["fem", "FEHM"],
    "numbers.6": ["seks", "SEHKS"],
    "numbers.7": ["syv", "SEW"],
    "numbers.8": ["otte", "AW-duh"],
    "numbers.9": ["ni", "NEE"],
    "numbers.10": ["ti", "TEE"],
    "numbers.20": ["tyve", "TSEW-vuh"],
    "numbers.30": ["tredive", "TREHDH-vuh"],
    "numbers.40": ["fyrre", "FUR-uh"],
    "numbers.50": ["halvtreds", "hahl-TREHS"],
    "numbers.100": ["hundrede", "HOON-ruh-dhuh"],
    "numbers.1000": ["tusind", "TOO-sun"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["En øl", "ehn URL"],
    "alcoholic-drinks.draft-beer": ["En fadøl", "ehn FAHDH-url"],
    "alcoholic-drinks.red-wine": ["Rødvin", "RURDH-veen"],
    "alcoholic-drinks.white-wine": ["Hvidvin", "VEEDH-veen"],
    "alcoholic-drinks.sparkling-wine": ["Mousserende vin", "moo-SAY-ruhn-duh VEEN"],
    "alcoholic-drinks.whisky": ["En whisky", "ehn VIS-kee"],
    "alcoholic-drinks.vodka": ["En vodka", "ehn VAWD-kah"],
    "alcoholic-drinks.gin": ["En gin", "ehn JIN"],
    "alcoholic-drinks.rum": ["En rom", "ehn RAWM"],
    "alcoholic-drinks.cocktail": ["En cocktail", "ehn KAWK-tayl"],
    "alcoholic-drinks.with-ice": ["Med is", "meh EES"],
    "alcoholic-drinks.no-ice": ["Uden is", "OO-dhuhn EES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vand", "VAHN"],
    "non-alcoholic-drinks.sparkling-water": [
      "Danskvand",
      "DAHN-skvahn",
      "Also “vand med brus” (VAHN meh BROOS), water with bubbles",
    ],
    "non-alcoholic-drinks.coffee": ["En kaffe", "ehn KAH-fuh"],
    "non-alcoholic-drinks.tea": ["En te", "ehn TAY"],
    "non-alcoholic-drinks.milk": ["Mælk", "MEHLK"],
    "non-alcoholic-drinks.orange-juice": ["Appelsinjuice", "ah-puhl-SEEN-yoos"],
    "non-alcoholic-drinks.apple-juice": ["Æblejuice", "EH-bluh-yoos"],
    "non-alcoholic-drinks.soda": ["En sodavand", "ehn SOH-dah-vahn"],
    "non-alcoholic-drinks.lemonade": ["En limonade", "ehn lee-moh-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "dh", meaning: "the soft Danish d after a vowel: like “th” in “this”, said lightly" },
    { symbol: "ew", meaning: "y: say “ee” with tightly rounded lips" },
    { symbol: "ur", meaning: "ø: like “ur” in “fur”, without the r" },
    { symbol: "aw  oh", meaning: "short o and å are “aw” (like “paw”); long o and å are “oh”" },
    { symbol: "eh  ay", meaning: "short e and æ are “eh”; a long e or æ is “ay” with no glide" },
    { symbol: "uh", meaning: "the weak vowel that ends most words (-e, -er): “TAH-luh”" },
    { symbol: "ah", meaning: "at the end of a syllable it is r after a vowel: “fah-VEHL” (farvel), “ah” (er)" },
    { symbol: "eye  oy", meaning: "ej (HEYE, NEYE) and øj (OY-uh-blik); højre is HOY-ruh" },
    { symbol: "sh  ts", meaning: "sj and -tion are “sh” (reh-sehr-vah-SHOHN); a t before y is “ts” (tyve)" },
  ],
});
