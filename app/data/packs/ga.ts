// Irish pack (ga-IE, Gaeilge).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Standard written Irish (An Caighdeán
// Oifigiúil), addressing one person as "tú" and staff or several people as "sibh"
// or "agaibh". Irish has no single word for "yes" or "no": it answers with the verb
// of the question, so "Tá" ("it is") and "Níl" ("it is not") stand in for them and
// the cards say so. Irish changes the start of a word after certain words
// (lenition and eclipsis: "bord do bheirt", "an bhfuil"), so the same word can look
// different from card to card. Counting people has its own numbers (beirt, triúr,
// ceathrar).
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Irish spelling hides
// most of its sounds, dialects differ (Connacht, Munster, Ulster), and English has
// no letters for several of them, so this respelling is the roughest of any pack.
// It follows a Connacht-leaning pronunciation and the stress is on the first
// syllable of nearly every word here.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ga = definePack({
  lang: "ga",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dia duit", "DEE-uh GWIHCH", "Literally “God to you”. The reply is “Dia is Muire duit” (DEE-uh iss MWIH-ruh GWIHCH), “God and Mary to you”"],
    "greetings.good-evening": ["Tráthnóna maith", "trah-NOH-nuh MAH", "Literally “good afternoon”; Irish uses it into the evening, and “oíche mhaith” once it is night"],
    "greetings.good-night": ["Oíche mhaith", "EE-huh WAH"],
    "greetings.goodbye": ["Slán", "SLAWN", "“Slán leat” (SLAWN lyat) is said by the one staying, “slán agat” (SLAWN AH-gut) by the one leaving"],
    "greetings.see-you-later": ["Slán go fóill", "SLAWN guh FOH-ihl"],
    "greetings.thank-you": ["Go raibh maith agat", "guh ROH mah AH-gut", "To several people or more formally: “Go raibh maith agaibh” (guh ROH mah AH-giv)"],
    "greetings.thank-you-very-much": ["Go raibh míle maith agat", "guh ROH MEE-luh mah AH-gut", "Literally “a thousand thanks”"],
    "greetings.youre-welcome": ["Tá fáilte romhat", "taw FAWL-chuh ROH-ut", "“Ná habair é” (naw HAB-ir ay) means “don’t mention it”"],
    "greetings.yes": ["Tá", "TAW", "Irish has no plain “yes”: “Tá” means “it is” and answers a question that uses “tá” or “an bhfuil”; “Sea” (SHA) means “yes, it is”"],
    "greetings.no": ["Níl", "NEEL", "Irish has no plain “no”: “Níl” means “it is not” and answers a question that uses “an bhfuil”"],
    "greetings.excuse-me": ["Gabh mo leithscéal", "gow muh LEHSH-kayl", "Literally “take my excuse”"],
    "greetings.sorry": ["Tá brón orm", "taw BROHN OH-rum", "“Gabh mo leithscéal” also works for a small apology"],
    "greetings.please": ["Le do thoil", "leh duh HIHL", "Literally “with your will”; to several people: “le bhur dtoil” (leh wur DIHL)"],
    "greetings.nice-to-meet-you": ["Is deas bualadh leat", "iss DYAS BOO-uh-luh LYAT"],
    "greetings.my-name-is": ["___ is ainm dom", "___ iss AN-im dum", "Literally “___ is a name to me”: “Seán is ainm dom”"],
    "greetings.dont-understand": ["Ní thuigim", "nee HIG-im"],
    "greetings.speak-english": ["An bhfuil Béarla agat?", "un WIL BAYR-luh AH-gut"],
    "greetings.dont-speak-language": ["Níl mórán Gaeilge agam", "neel MOH-rawn GWAYL-gyuh AH-gum", "Literally “I don’t have much Irish”"],
    "greetings.how-are-you": ["Conas atá tú?", "KUN-us uh-TAW too", "The reply is “Tá mé go maith” (taw may guh MAH), “I am well”"],

    // Getting Around
    "getting-around.where-is": ["Cá bhfuil ___?", "kaw WIL ___"],
    "getting-around.station": ["Stáisiún traenach", "STAW-shoon TRAY-nukh"],
    "getting-around.airport": ["Aerfort", "AYR-furt"],
    "getting-around.bus-stop": ["Stad bus", "STAHD BUS"],
    "getting-around.taxi": ["Tacsaí", "TAK-see"],
    "getting-around.platform": ["Ardán", "ar-DAWN"],
    "getting-around.ticket": ["Ticéad", "tih-KAYD"],
    "getting-around.one-ticket": ["Ticéad amháin, le do thoil", "tih-KAYD uh-WAWN leh duh HIHL"],
    "getting-around.train-to": ["An dtéann an traein seo go dtí ___?", "un JAYN un TRAYN shuh guh JEE ___"],
    "getting-around.exit": ["Slí amach", "shlee uh-MAKH"],
    "getting-around.entrance": ["Slí isteach", "shlee ish-TAKH"],
    "getting-around.left": ["Ar chlé", "er KHLAY"],
    "getting-around.right": ["Ar dheis", "er YESH"],
    "getting-around.straight-ahead": ["Díreach ar aghaidh", "JEER-ukh er EYE"],
    "getting-around.far": ["An bhfuil sé i bhfad?", "un WIL shay ih WAHD"],
    "getting-around.to-place": ["Go dtí ___, le do thoil", "guh JEE ___ leh duh HIHL"],

    // Dining
    "dining.how-many": ["Cá mhéad duine?", "kaw VAYD DIN-yuh"],
    "dining.table-for": [
      "Bord do ___",
      "BORD duh ___",
      "People have their own numbers: “beirt” (two), “triúr” (three), “ceathrar” (four), “cúigear” (five)",
    ],
    "dining.table-1": ["Bord do dhuine amháin", "BORD duh GIN-yuh uh-WAWN"],
    "dining.table-2": ["Bord do bheirt", "BORD duh VERT"],
    "dining.table-3": ["Bord do thriúr", "BORD duh HROOR"],
    "dining.table-4": ["Bord do cheathrar", "BORD duh KHAH-rur"],
    "dining.eat-in": ["Ag ithe anseo", "eg IH-huh un-SHUH", "Literally “eating here”"],
    "dining.take-out": ["Le tabhairt leat", "leh TOW-irt lyat"],
    "dining.menu": ["An biachlár, le do thoil", "un BEE-ukh-lawr leh duh HIHL"],
    "dining.recommend": ["Cad a mholann tú?", "kud uh WUL-un too"],
    "dining.ill-have": ["Beidh seo agam", "beh shuh AH-gum"],
    "dining.one-more": ["Ceann eile, le do thoil", "KYOWN EL-uh leh duh HIHL"],
    "dining.same-again": ["An rud céanna, le do thoil", "un RUD KAY-nuh leh duh HIHL"],
    "dining.delicious": ["Blasta", "BLAS-tuh"],
    "dining.cheers": ["Sláinte!", "SLAWN-chuh", "Means “health”"],
    "dining.water": ["Uisce, le do thoil", "ISH-kuh leh duh HIHL"],
    "dining.check": ["An bille, le do thoil", "un BIL-uh leh duh HIHL"],
    "dining.english-menu": ["An bhfuil biachlár Béarla agaibh?", "un WIL BEE-ukh-lawr BAYR-luh AH-giv"],
    "dining.allergy": ["Tá mé ailléirgeach le ___", "taw may AL-ayr-gyukh leh ___"],
    "dining.vegetarian": ["Is feoilséantóir mé", "iss FYOHL-shayn-toh-ir may", "“Vegetarian” is also widely understood"],
    "dining.hot": ["Te", "TEH"],
    "dining.cold": ["Fuar", "FOO-ur"],
    "dining.service-included": [
      "An bhfuil an tseirbhís san áireamh?",
      "un WIL un CHEHR-uh-veesh sun AWR-uv",
      "Service is often not included; about ten per cent is the usual tip in a restaurant",
    ],

    // Shopping
    "shopping.how-much": ["Cé mhéad atá air seo?", "kay VAYD uh-TAW er SHUH"],
    "shopping.just-looking": ["Ag féachaint amháin, go raibh maith agat", "eg FAY-khint uh-WAWN guh ROH mah AH-gut"],
    "shopping.do-you-have": ["An bhfuil ___ agat?", "un WIL ___ AH-gut"],
    "shopping.ill-take-it": ["Tógfaidh mé seo", "TOHG-hee may SHUH"],
    "shopping.pay-card": ["An féidir liom íoc le cárta?", "un FAY-dir lum EEK leh KAWR-tuh"],
    "shopping.cash": ["Airgead tirim", "AR-ih-gud TIR-im"],
    "shopping.tax-free": ["Saor ó cháin", "SAYR oh KHAWN"],
    "shopping.receipt": ["Admháil", "AHD-wawl"],
    "shopping.too-expensive": ["Ró-chostasach", "ROH-KHOS-tuh-sukh"],
    "shopping.smaller-size": ["An bhfuil méid níos lú agat?", "un WIL MAYD nees LOO AH-gut"],
    "shopping.bigger-size": ["An bhfuil méid níos mó agat?", "un WIL MAYD nees MOH AH-gut"],
    "shopping.try-on": ["An bhféadfainn é seo a thriail?", "un VAYD-fin ay shuh uh HREE-ul"],

    // Hotel
    "hotel.reservation": ["Tá áirithint agam", "taw AW-rih-hint AH-gum"],
    "hotel.check-in": ["Clárú isteach", "KLAW-roo ish-TAKH"],
    "hotel.check-out": ["Clárú amach", "KLAW-roo uh-MAKH"],
    "hotel.key": ["Eochair", "OH-khir"],
    "hotel.luggage": ["Bagáiste", "buh-GAWSH-tuh"],
    "hotel.keep-luggage": ["An bhféadfá mo bhagáiste a choinneáil?", "un VAYD-faw muh WUH-gawsh-tuh uh KHIN-yawl"],
    "hotel.luggage-until": [
      "An bhféadfá mo bhagáiste a choinneáil go dtí a trí a chlog tráthnóna?",
      "un VAYD-faw muh WUH-gawsh-tuh uh KHIN-yawl guh JEE uh TREE uh KHLUG trah-NOH-nuh",
    ],
    "hotel.breakfast": ["An bhfuil bricfeasta san áireamh?", "un WIL BRIK-fyahs-tuh sun AWR-uv"],
    "hotel.towel": ["Tuáille", "TOO-ul-yuh"],
    "hotel.wifi": ["An bhfuil WiFi ann?", "un WIL WAHY-fahy OWN"],
    "hotel.wifi-password": ["Cén focal faire atá ar an WiFi?", "kayn FUK-ul FAR-uh uh-TAW er un WAHY-fahy"],
    "hotel.checkout-time": ["Cén t-am a bhíonn an clárú amach?", "kayn TAHM uh VEE-un un KLAW-roo uh-MAKH"],

    // Emergencies & Health
    "emergencies.help": ["Cabhair!", "KOW-ir"],
    "emergencies.ambulance": [
      "Glaoigh ar otharcharr",
      "GLEE er UH-hur-khar",
      "The emergency numbers are 112 and 999, for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Glaoigh ar na gardaí",
      "GLEE er nuh GAR-dee",
      "The emergency numbers are 112 and 999; the Irish police are the Gardaí",
    ],
    "emergencies.doctor": ["Teastaíonn dochtúir uaim", "TAS-tee-un DUKH-toor OO-im"],
    "emergencies.sick": ["Tá mé tinn", "taw may TIN"],
    "emergencies.hospital": ["Ospidéal", "us-pih-DAYL"],
    "emergencies.pharmacy": ["Cógaslann", "KOH-gus-lun", "“Poitigéir” (PUH-tih-gair) means chemist and is used on shop signs"],
    "emergencies.hurts-here": ["Tá pian anseo orm", "taw PEE-un un-SHUH OH-rum"],
    "emergencies.lost": ["Tá mé caillte", "taw may KAL-chuh"],
    "emergencies.lost-passport": ["Chaill mé mo phas", "KHAL may muh FAS"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Cá bhfuil an leithreas?", "kaw WIL un LEH-rus", "Signs say “Fir” (FIR) for men and “Mná” (mnaw) for women"],
    "everyday.take-photo": ["An féidir liom grianghraf a ghlacadh?", "un FAY-dir lum GREE-un-graf uh GLAK-uh"],
    "everyday.is-ok": ["An bhfuil sé ceart go leor?", "un WIL shay KYART guh LOR"],
    "everyday.its-ok": ["Ná bac leis", "naw BAK lesh", "Literally “don’t bother with it”"],
    "everyday.one-moment": ["Nóiméad amháin, le do thoil", "NOH-mayd uh-WAWN leh duh HIHL"],
    "everyday.understood": ["Tuigim", "TIG-im"],
    "everyday.slowly": ["Níos moille, le do thoil", "nees MIL-yuh leh duh HIHL"],
    "everyday.say-again": ["Abair arís é", "AB-ir uh-REESH ay", "Add “le do thoil” (leh duh HIHL) to be polite"],
    "everyday.beautiful": ["Tá sé go hálainn", "taw shay guh HAWL-in"],
    "everyday.great": ["Iontach!", "UN-tukh"],
    "everyday.no-smoking": ["Ná caitear tobac", "naw KAT-ur TUB-uk"],
    "everyday.what-time": ["Cén t-am é?", "kayn TAHM ay"],
    "everyday.im-from": ["Is as ___ mé", "iss AS ___ may", "Put the place in the middle: “Is as Sasana mé” (I am from England)"],

    // Numbers
    "numbers.0": ["a náid", "uh NAWJ", "The “a” is the counting form; on its own it is “náid”"],
    "numbers.1": ["a haon", "uh HAYN", "Before a noun it is “aon” (AYN), and the noun is lenited"],
    "numbers.2": ["a dó", "uh DOH", "Before a noun it is “dhá” (GAW)"],
    "numbers.3": ["a trí", "uh TREE"],
    "numbers.4": ["a ceathair", "uh KAH-hir", "Before a noun it is “ceithre” (KEH-ruh)"],
    "numbers.5": ["a cúig", "uh KOO-ig"],
    "numbers.6": ["a sé", "uh SHAY"],
    "numbers.7": ["a seacht", "uh SHAKHT"],
    "numbers.8": ["a hocht", "uh HUKHT"],
    "numbers.9": ["a naoi", "uh NEE"],
    "numbers.10": ["a deich", "uh DEH"],
    "numbers.20": ["fiche", "FIH-huh"],
    "numbers.30": ["tríocha", "TREE-uh-khuh"],
    "numbers.40": ["daichead", "DAKH-ud"],
    "numbers.50": ["caoga", "KEE-guh"],
    "numbers.100": ["céad", "KAYD"],
    "numbers.1000": ["míle", "MEE-luh"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Beoir", "BYOHR"],
    "alcoholic-drinks.draft-beer": ["Pionta", "PYUN-tuh", "In a pub, “pionta” (a pint) means a pint of draught beer, the usual order"],
    "alcoholic-drinks.red-wine": ["Fíon dearg", "FEEN JAR-ug"],
    "alcoholic-drinks.white-wine": ["Fíon bán", "FEEN BAWN"],
    "alcoholic-drinks.sparkling-wine": ["Fíon gasach", "FEEN GAS-ukh"],
    "alcoholic-drinks.whisky": ["Uisce beatha", "ISH-kuh BAH-huh", "Literally “water of life”, the origin of the word “whiskey”"],
    "alcoholic-drinks.vodka": ["Vodca", "VOD-kuh"],
    "alcoholic-drinks.gin": ["Gin", "JIN"],
    "alcoholic-drinks.rum": ["Rum", "RUM"],
    "alcoholic-drinks.cocktail": ["Coicteil", "KUK-tel"],
    "alcoholic-drinks.with-ice": ["Le hoighear", "leh HAHY-ur"],
    "alcoholic-drinks.no-ice": ["Gan oighear", "gun AHY-ur"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Uisce", "ISH-kuh"],
    "non-alcoholic-drinks.sparkling-water": ["Uisce gasach", "ISH-kuh GAS-ukh"],
    "non-alcoholic-drinks.coffee": ["Caife", "KAF-yuh"],
    "non-alcoholic-drinks.tea": ["Tae", "TAY"],
    "non-alcoholic-drinks.milk": ["Bainne", "BAN-yuh"],
    "non-alcoholic-drinks.orange-juice": ["Sú oráiste", "SOO OR-awsh-tuh"],
    "non-alcoholic-drinks.apple-juice": ["Sú úll", "SOO OOL"],
    "non-alcoholic-drinks.soda": ["Deoch bhog", "JOKH VOHG", "Literally “soft drink”"],
    "non-alcoholic-drinks.lemonade": ["Líomanáid", "LEE-uh-muh-nawj"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Irish it is nearly always the first" },
    { symbol: "aw  ay  ee  oh  oo", meaning: "á, é, í, ó, ú: the long vowels, as in “saw”, “say”, “see”, “go”, “too”" },
    { symbol: "uh", meaning: "the weak vowel that fills most unstressed syllables, like the a in “about”" },
    { symbol: "kh", meaning: "ch: like Scottish “loch”; a “slender” ch (before e or i) is a softer “h” sound, as in “hue”" },
    { symbol: "w  v", meaning: "bh and mh: “w” before a broad vowel (a, o, u) and “v” before a slender one (e, i); “an bhfuil” is un WIL" },
    { symbol: "y  gh", meaning: "dh and gh: a soft “y” before e or i and a voiced gargle before a, o, u; often silent or “y” in the respelling" },
    { symbol: "h", meaning: "th and fh: th is “h”; fh is silent" },
    { symbol: "ch  j", meaning: "a slender t is said like “ch” and a slender d like “j”: “Sláinte” is SLAWN-chuh, “díreach” is JEER-ukh" },
    { symbol: "sh", meaning: "s before e or i, and sh: like English “sh”" },
    { symbol: "r", meaning: "rolled or tapped, never the English r" },
  ],
});
