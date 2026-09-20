// Latvian pack (lv-LV).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite plural
// "jūs" forms ("Vai jums ir…?", "Vai varat…?"). Latvian nouns change their ending
// with the case, so a blank that would need one is left bare and `detail` says
// which. Adjectives and past participles carry gender, so the card is the masculine
// form and `detail` gives the feminine where a woman would change it; cards that
// can be said without gender (Es pazaudēju pasi, Man ir alerģija) are.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Latvian stress is always
// the first syllable of a word; small function words (prepositions, "ar", "no",
// "pa", "uz") are left in lowercase, and a one-syllable content word is
// capitalised. A long vowel (ā ē ī ū) is a longer sound, not a stressed one.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const lv = definePack({
  lang: "lv",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Labdien", "LAHB-dyehn", "Informal: “Sveiki” (SVAY-kih) or “Čau” (CHOW)"],
    "greetings.good-evening": ["Labvakar", "LAHB-vah-kahr"],
    "greetings.good-night": ["Ar labunakti", "ahr LAH-boo-nahk-tih", "Also written as two words, “ar labu nakti”"],
    "greetings.goodbye": ["Uz redzēšanos", "ooz REH-dzay-shah-nwohs", "Informal: “Atā” (AH-tah)"],
    "greetings.see-you-later": ["Tiksimies vēlāk", "TIHK-sih-myehs VAY-lahk"],
    "greetings.thank-you": ["Paldies", "PAHL-dyehs"],
    "greetings.thank-you-very-much": ["Liels paldies", "LYEHLS PAHL-dyehs"],
    "greetings.youre-welcome": ["Nav par ko", "nahv pahr KWOH", "“Lūdzu” (LOO-dzoo) is also a usual reply to thanks"],
    "greetings.yes": ["Jā", "YAH"],
    "greetings.no": ["Nē", "NAY"],
    "greetings.excuse-me": ["Atvainojiet", "AHT-vahy-noh-yyeht"],
    "greetings.sorry": ["Piedodiet", "PYEH-doh-dyeht", "“Man žēl” (mahn ZHAYL) means “I feel sorry about it”"],
    "greetings.please": ["Lūdzu", "LOO-dzoo", "“Lūdzu” also means “here you are” and “you’re welcome”"],
    "greetings.nice-to-meet-you": ["Prieks iepazīties", "PRYEHKS YEH-pah-zee-tyehs"],
    "greetings.my-name-is": ["Mani sauc ___", "MAH-nih SOWTS ___"],
    "greetings.dont-understand": ["Es nesaprotu", "ehs NEH-sah-proh-too"],
    "greetings.speak-english": ["Vai jūs runājat angliski?", "vahy yoos ROO-nah-yaht AHNG-lih-skih"],
    "greetings.dont-speak-language": ["Es slikti runāju latviski", "ehs SLIHK-tih ROO-nah-yoo LAHT-vih-skih"],
    "greetings.how-are-you": ["Kā jums klājas?", "KAH yoomz KLAH-yahs", "Informal: “Kā tev klājas?” (KAH tehv KLAH-yahs)"],

    // Getting Around
    "getting-around.where-is": ["Kur ir ___?", "KOOR ihr ___"],
    "getting-around.station": ["Dzelzceļa stacija", "DZEHLZ-tseh-lyah STAH-tsih-yah"],
    "getting-around.airport": ["Lidosta", "LIH-dohs-tah"],
    "getting-around.bus-stop": ["Autobusa pietura", "OW-toh-boo-sah PYEH-too-rah"],
    "getting-around.taxi": ["Taksis", "TAHK-sihs"],
    "getting-around.platform": ["Perons", "PEH-rohns"],
    "getting-around.ticket": ["Biļete", "BIH-lyeh-teh"],
    "getting-around.one-ticket": ["Vienu biļeti, lūdzu", "VYEH-noo BIH-lyeh-tih LOO-dzoo"],
    "getting-around.train-to": ["Vai šis vilciens brauc uz ___?", "vahy shihs VIHL-tsyehns BROWTS ooz ___"],
    "getting-around.exit": ["Izeja", "IH-zeh-yah"],
    "getting-around.entrance": ["Ieeja", "YEH-eh-yah"],
    "getting-around.left": ["Pa kreisi", "pah KRAY-sih"],
    "getting-around.right": ["Pa labi", "pah LAH-bih"],
    "getting-around.straight-ahead": ["Taisni", "TAHYS-nih"],
    "getting-around.far": ["Vai tas ir tālu?", "vahy tahs ihr TAH-loo"],
    "getting-around.to-place": ["Uz ___, lūdzu", "ooz ___ LOO-dzoo"],

    // Dining
    "dining.how-many": ["Cik jūs esat?", "TSIHK yoos EH-saht"],
    "dining.table-for": [
      "Galds ___ personām",
      "GAHLDS ___ PEHR-soh-nahm",
      "Put the number in the dative: “divām” (two), “trīs” (three), “piecām” (five)",
    ],
    "dining.table-1": ["Galds vienai personai", "GAHLDS VYEH-nahy PEHR-soh-nahy"],
    "dining.table-2": ["Galds divām personām", "GAHLDS DIH-vahm PEHR-soh-nahm"],
    "dining.table-3": ["Galds trīs personām", "GAHLDS TREES PEHR-soh-nahm"],
    "dining.table-4": ["Galds četrām personām", "GAHLDS CHEH-trahm PEHR-soh-nahm"],
    "dining.eat-in": ["Ēdīšu šeit", "AY-dee-shoo SHAYT"],
    "dining.take-out": ["Līdzņemšanai", "LEEDZ-nyehm-shah-nahy"],
    "dining.menu": ["Ēdienkarti, lūdzu", "AY-dyehn-kahr-tih LOO-dzoo"],
    "dining.recommend": ["Ko jūs iesakāt?", "kwoh yoos YEH-sah-kaht"],
    "dining.ill-have": ["Es ņemšu šo", "ehs NYEHM-shoo SHWOH"],
    "dining.one-more": ["Vēl vienu, lūdzu", "VAYL VYEH-noo LOO-dzoo", "Vēl vienu also for a feminine word, such as “alus”"],
    "dining.same-again": ["To pašu, lūdzu", "twoh PAH-shoo LOO-dzoo"],
    "dining.delicious": ["Ļoti garšīgi", "LYOH-tih GAHR-shee-gih"],
    "dining.cheers": ["Priekā!", "PRYEH-kah", "“Uz veselību!” (ooz VEH-seh-lee-boo) is “to your health”"],
    "dining.water": ["Ūdeni, lūdzu", "OO-deh-nih LOO-dzoo"],
    "dining.check": ["Rēķinu, lūdzu", "RAY-tyih-noo LOO-dzoo"],
    "dining.english-menu": [
      "Vai jums ir ēdienkarte angļu valodā?",
      "vahy yoomz ihr AY-dyehn-kahr-teh AHN-glyoo VAH-loh-dah",
    ],
    "dining.allergy": [
      "Man ir alerģija pret ___",
      "mahn ihr AH-lehr-dyih-yah preht ___",
      "The food takes the accusative: “pret riekstiem” (to nuts)",
    ],
    "dining.vegetarian": [
      "Es esmu veģetārietis",
      "ehs EHS-moo VEH-dyeh-tah-ryeh-tihs",
      "Veģetāriete if you are a woman (VEH-dyeh-tah-ryeh-teh)",
    ],
    "dining.hot": ["Karsts", "KAHRSTS", "Karsta for a feminine word, such as “karsta zupa” (hot soup)"],
    "dining.cold": ["Auksts", "OWKSTS", "Auksta for a feminine word, such as “auksta zupa” (cold soup)"],
    "dining.service-included": [
      "Vai apkalpošana ir iekļauta?",
      "vahy AHP-kahl-poh-shah-nah ihr YEH-klow-tah",
      "Service is often not included; about ten per cent is the usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Cik tas maksā?", "TSIHK tahs MAHK-sah"],
    "shopping.just-looking": ["Tikai skatos, paldies", "TIH-kahy SKAH-twohs PAHL-dyehs"],
    "shopping.do-you-have": ["Vai jums ir ___?", "vahy yoomz ihr ___"],
    "shopping.ill-take-it": ["Es ņemšu šo", "ehs NYEHM-shoo SHWOH"],
    "shopping.pay-card": ["Vai varu maksāt ar karti?", "vahy VAH-roo MAHK-saht ahr KAHR-tih"],
    "shopping.cash": ["Skaidra nauda", "SKAHYD-rah NOW-dah"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Čeks", "CHEHKS"],
    "shopping.too-expensive": ["Par dārgu", "pahr DAHR-goo"],
    "shopping.smaller-size": ["Vai jums ir mazāks izmērs?", "vahy yoomz ihr MAH-zahks IHZ-mayrs"],
    "shopping.bigger-size": ["Vai jums ir lielāks izmērs?", "vahy yoomz ihr LYEH-lahks IHZ-mayrs"],
    "shopping.try-on": ["Vai varu pielaikot?", "vahy VAH-roo PYEH-lahy-kwoht"],

    // Hotel
    "hotel.reservation": ["Man ir rezervācija", "mahn ihr REH-zehr-vah-tsih-yah"],
    "hotel.check-in": ["Reģistrēšanās", "REH-dyihs-tray-shah-nahs"],
    "hotel.check-out": ["Izrakstīšanās", "IHZ-rahk-stee-shah-nahs"],
    "hotel.key": ["Atslēga", "AHT-slay-gah"],
    "hotel.luggage": ["Bagāža", "BAH-gah-zhah"],
    "hotel.keep-luggage": ["Vai varat uzglabāt manu bagāžu?", "vahy VAH-raht OOZ-glah-baht MAH-noo BAH-gah-zhoo"],
    "hotel.luggage-until": [
      "Vai varat uzglabāt manu bagāžu līdz trijiem pēcpusdienā?",
      "vahy VAH-raht OOZ-glah-baht MAH-noo BAH-gah-zhoo leedz TRIH-yyehm PAYTS-poos-dyeh-nah",
    ],
    "hotel.breakfast": ["Vai brokastis ir iekļautas?", "vahy BROH-kahs-tihs ihr YEH-klow-tahs"],
    "hotel.towel": ["Dvielis", "DVYEH-lihs"],
    "hotel.wifi": ["Vai ir wifi?", "vahy ihr VAHY-fahy"],
    "hotel.wifi-password": ["Kāda ir wifi parole?", "KAH-dah ihr VAHY-fahy PAH-roh-leh"],
    "hotel.checkout-time": ["Cikos ir izrakstīšanās?", "TSIH-kwohs ihr IHZ-rahk-stee-shah-nahs"],

    // Emergencies & Health
    "emergencies.help": ["Palīdziet!", "PAH-leed-zyeht"],
    "emergencies.ambulance": [
      "Izsauciet ātro palīdzību",
      "IHZ-sow-tsyeht AH-troh pah-LEEDZ-ee-boo",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Izsauciet policiju",
      "IHZ-sow-tsyeht poh-LIH-tsih-yoo",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Man vajag ārstu", "mahn VAH-yahg AHR-stoo"],
    "emergencies.sick": ["Esmu slims", "EHS-moo SLIHMS", "Slima if you are a woman (SLIH-mah)"],
    "emergencies.hospital": ["Slimnīca", "SLIHM-nee-tsah"],
    "emergencies.pharmacy": ["Aptieka", "AHP-tyeh-kah"],
    "emergencies.hurts-here": ["Šeit sāp", "SHAYT SAHP"],
    "emergencies.lost": [
      "Esmu apmaldījies",
      "EHS-moo AHP-mahl-dee-yyehs",
      "Apmaldījusies if you are a woman (AHP-mahl-dee-yoo-syehs)",
    ],
    "emergencies.lost-passport": ["Es pazaudēju pasi", "ehs PAH-zow-day-yoo PAH-sih"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Kur ir tualete?", "KOOR ihr TOO-ah-leh-teh"],
    "everyday.take-photo": ["Vai drīkst fotografēt?", "vahy DREEKST FOH-toh-grah-fayt"],
    "everyday.is-ok": ["Vai viss kārtībā?", "vahy VIHS KAHR-tee-bah"],
    "everyday.its-ok": ["Nekas", "NEH-kahs", "“Viss kārtībā” (VIHS KAHR-tee-bah) means “it’s all fine”"],
    "everyday.one-moment": ["Mirklīti, lūdzu", "MIHRK-lee-tih LOO-dzoo"],
    "everyday.understood": ["Es saprotu", "ehs SAH-proh-too"],
    "everyday.slowly": ["Lēnāk, lūdzu", "LAY-nahk LOO-dzoo"],
    "everyday.say-again": ["Vai varat atkārtot?", "vahy VAH-raht AHT-kahr-toht"],
    "everyday.beautiful": ["Tas ir skaisti", "tahs ihr SKAHYS-tih"],
    "everyday.great": ["Lieliski!", "LYEH-lihs-kih"],
    "everyday.no-smoking": ["Smēķēt aizliegts", "SMAY-tyayt AHYZ-lyehgts"],
    "everyday.what-time": ["Cik ir pulkstenis?", "TSIHK ihr POOLK-steh-nihs"],
    "everyday.im-from": ["Es esmu no ___", "ehs EHS-moo nwoh ___", "The place takes the genitive ending: “no Anglijas” (from England)"],

    // Numbers
    "numbers.0": ["nulle", "NOOL-leh"],
    "numbers.1": ["viens", "VYEHNS", "Viena (VYEH-nah) before a feminine noun"],
    "numbers.2": ["divi", "DIH-vih", "Divas (DIH-vahs) before a feminine noun"],
    "numbers.3": ["trīs", "TREES"],
    "numbers.4": ["četri", "CHEH-trih", "Četras (CHEH-trahs) before a feminine noun"],
    "numbers.5": ["pieci", "PYEH-tsih", "Piecas (PYEH-tsahs) before a feminine noun"],
    "numbers.6": ["seši", "SEH-shih"],
    "numbers.7": ["septiņi", "SEHP-tih-nyih"],
    "numbers.8": ["astoņi", "AHS-twoh-nyih"],
    "numbers.9": ["deviņi", "DEH-vih-nyih"],
    "numbers.10": ["desmit", "DEHS-miht"],
    "numbers.20": ["divdesmit", "DIHV-dehs-miht"],
    "numbers.30": ["trīsdesmit", "TREES-dehs-miht"],
    "numbers.40": ["četrdesmit", "CHEH-tur-dehs-miht"],
    "numbers.50": ["piecdesmit", "PYEHTS-dehs-miht"],
    "numbers.100": ["simts", "SIHMTS"],
    "numbers.1000": ["tūkstotis", "TOOK-stwoh-tihs"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Alus", "AH-loos"],
    "alcoholic-drinks.draft-beer": ["Izlejamais alus", "IHZ-leh-yah-mahys AH-loos"],
    "alcoholic-drinks.red-wine": ["Sarkanvīns", "SAHR-kahn-veens"],
    "alcoholic-drinks.white-wine": ["Baltvīns", "BAHLT-veens"],
    "alcoholic-drinks.sparkling-wine": ["Dzirkstošais vīns", "DZIHRK-stwoh-shahys VEENS"],
    "alcoholic-drinks.whisky": ["Viskijs", "VIHS-kihys"],
    "alcoholic-drinks.vodka": ["Degvīns", "DEHG-veens"],
    "alcoholic-drinks.gin": ["Džins", "JIHNS"],
    "alcoholic-drinks.rum": ["Rums", "ROOMS"],
    "alcoholic-drinks.cocktail": ["Kokteilis", "KOHK-tay-lihs"],
    "alcoholic-drinks.with-ice": ["Ar ledu", "ahr LEH-doo"],
    "alcoholic-drinks.no-ice": ["Bez ledus", "behz LEH-doos"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Ūdens", "OO-dehns"],
    "non-alcoholic-drinks.sparkling-water": ["Gāzēts ūdens", "GAH-zayts OO-dehns", "Still water is “negāzēts ūdens” (NEH-gah-zayts OO-dehns)"],
    "non-alcoholic-drinks.coffee": ["Kafija", "KAH-fih-yah"],
    "non-alcoholic-drinks.tea": ["Tēja", "TAY-yah"],
    "non-alcoholic-drinks.milk": ["Piens", "PYEHNS"],
    "non-alcoholic-drinks.orange-juice": ["Apelsīnu sula", "AH-pehl-see-noo SOO-lah"],
    "non-alcoholic-drinks.apple-juice": ["Ābolu sula", "AH-boh-loo SOO-lah"],
    "non-alcoholic-drinks.soda": ["Gāzēts dzēriens", "GAH-zayts DZAY-ryehns"],
    "non-alcoholic-drinks.lemonade": ["Limonāde", "LIH-moh-nah-deh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Latvian it is always the first" },
    { symbol: "ch  sh  zh  ts  dz  j", meaning: "č, š, ž, c (as in “cats”), dz and dž (“j” as in “jam”)" },
    { symbol: "y", meaning: "j: the “y” of “yes”" },
    { symbol: "ty  dy  ly  ny", meaning: "ķ, ģ, ļ and ņ: the tongue lifts to the roof of the mouth" },
    { symbol: "ah  ay  ee  oo", meaning: "ā, ē, ī and ū: long vowels, held a little longer than a, e, i, u" },
    { symbol: "eh  ih", meaning: "e is “eh”, as in “bed”; a short i is “ih”, like the “i” in “bit”" },
    { symbol: "yeh  woh", meaning: "ie is one syllable, “yeh”; o in a native word is often “woh”" },
    { symbol: "ahy  ay  ow", meaning: "ai (eye), ei (say) and au (cow)" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
  ],
});
