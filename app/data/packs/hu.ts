// Hungarian pack (hu-HU).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite (formal)
// register: Hungarian addresses a stranger in the third person ("Beszél angolul?",
// "Hívjon mentőt"), and requests use "kérem" / "kérek". Hungarian has no
// grammatical gender, so no card needs a feminine form. Where a place name takes
// a case ending ("Budapestre", "Londonból") the card leaves the blank bare and
// `detail` explains the ending.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Hungarian stress is always
// the first syllable of a word; small function words (the article "a"/"az") are
// left in lowercase, and a one-syllable content word is capitalised. Long vowels
// (á é í ó ő ú ű) and doubled consonants are held longer, not stressed.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const hu = definePack({
  lang: "hu",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Jó napot",
      "YOH NAW-poht",
      "Informal: “Szia” (SEE-yaw), used for both hello and goodbye",
    ],
    "greetings.good-evening": ["Jó estét", "YOH EHSH-tayt"],
    "greetings.good-night": ["Jó éjszakát", "YOH AY-saw-kaht"],
    "greetings.goodbye": ["Viszontlátásra", "VIH-sohnt-lah-tahsh-raw", "Informal: “Szia” (SEE-yaw) or “Viszlát” (VIHS-laht)"],
    "greetings.see-you-later": ["Találkozunk később", "TAW-lahl-koh-zoonk KAY-shurb"],
    "greetings.thank-you": ["Köszönöm", "KUR-sur-nurm"],
    "greetings.thank-you-very-much": ["Köszönöm szépen", "KUR-sur-nurm SAY-pehn"],
    "greetings.youre-welcome": ["Szívesen", "SEE-veh-shehn", "“Nincs mit” (NIHNCH miht) means “it’s nothing”"],
    "greetings.yes": ["Igen", "IH-gehn"],
    "greetings.no": ["Nem", "NEHM"],
    "greetings.excuse-me": ["Elnézést", "EHL-nay-zaysht"],
    "greetings.sorry": ["Bocsánat", "BOH-chah-nawt", "“Sajnálom” (SHAWY-nah-lohm) says you feel sorry about something"],
    "greetings.please": ["Kérem", "KAY-rehm", "“Legyen szíves” (LEH-dyehn SEE-vehsh) is also “please”; “Tessék” (TEHSH-shayk) means “here you are”"],
    "greetings.nice-to-meet-you": ["Örvendek", "UR-vehn-dehk"],
    "greetings.my-name-is": ["A nevem ___", "aw NEH-vehm ___", "You can also say “___ vagyok” (___ VAW-dyohk), “I am ___”"],
    "greetings.dont-understand": ["Nem értem", "NEHM AYR-tehm"],
    "greetings.speak-english": ["Beszél angolul?", "BEH-sayl AWN-goh-lool", "Informal: “Beszélsz angolul?” (BEH-sayls AWN-goh-lool)"],
    "greetings.dont-speak-language": ["Nem beszélek jól magyarul", "NEHM BEH-say-lehk YOHL MAW-dyaw-rool"],
    "greetings.how-are-you": ["Hogy van?", "HOHDY VAWN", "Informal: “Hogy vagy?” (HOHDY VAWDY)"],

    // Getting Around
    "getting-around.where-is": ["Hol van ___?", "HOHL vawn ___"],
    "getting-around.station": ["Vasútállomás", "VAW-shoot-ahl-loh-mahsh"],
    "getting-around.airport": ["Repülőtér", "REH-pew-lur-tayr"],
    "getting-around.bus-stop": ["Buszmegálló", "BOOS-meh-gahl-loh"],
    "getting-around.taxi": ["Taxi", "TAWK-sih"],
    "getting-around.platform": [
      "Vágány",
      "VAH-gahny",
      "The number on the departures board is the “vágány” (track); “peron” (PEH-rohn) is the platform itself",
    ],
    "getting-around.ticket": ["Jegy", "YEHDY"],
    "getting-around.one-ticket": ["Egy jegyet kérek", "EHDY YEH-dyeht KAY-rehk"],
    "getting-around.train-to": [
      "Ez a vonat ___ felé megy?",
      "EHZ aw VOH-nawt ___ FEH-lay MEHDY",
      "“Felé” means “toward” and takes the bare name; “to” a place is an ending, as in “Budapestre megy?” (BOO-daw-pehsht-reh)",
    ],
    "getting-around.exit": ["Kijárat", "KIH-yah-rawt"],
    "getting-around.entrance": ["Bejárat", "BEH-yah-rawt"],
    "getting-around.left": ["Balra", "BAWL-raw"],
    "getting-around.right": ["Jobbra", "YOHB-braw"],
    "getting-around.straight-ahead": ["Egyenesen", "EH-dyeh-neh-shehn"],
    "getting-around.far": ["Messze van?", "MEHS-seh VAWN"],
    "getting-around.to-place": [
      "___, kérem",
      "___ KAY-rehm",
      "The place takes an ending meaning “to”: -ba / -be, -ra / -re, or -hoz / -hez / -höz, as in “Budapestre, kérem”",
    ],

    // Dining
    "dining.how-many": ["Hányan vannak?", "HAH-nyawn VAWN-nawk"],
    "dining.table-for": ["Asztalt kérek ___ főre", "AWS-tawlt KAY-rehk ___ FUR-reh", "Say the number, then “főre” (for … people): “két főre”, “öt főre”"],
    "dining.table-1": ["Asztalt kérek egy főre", "AWS-tawlt KAY-rehk EHDY FUR-reh"],
    "dining.table-2": ["Asztalt kérek két főre", "AWS-tawlt KAY-rehk KAYT FUR-reh"],
    "dining.table-3": ["Asztalt kérek három főre", "AWS-tawlt KAY-rehk HAH-rohm FUR-reh"],
    "dining.table-4": ["Asztalt kérek négy főre", "AWS-tawlt KAY-rehk NAYDY FUR-reh"],
    "dining.eat-in": ["Itt eszem", "IHTT EH-sehm", "Menus and staff say “helyben” (HEHY-behn), on the spot"],
    "dining.take-out": ["Elvitelre", "EHL-vih-tehl-reh"],
    "dining.menu": ["Étlapot kérek", "AYT-law-poht KAY-rehk"],
    "dining.recommend": ["Mit ajánl?", "MIHT AW-yahnl"],
    "dining.ill-have": ["Ezt kérem", "EHST KAY-rehm"],
    "dining.one-more": ["Még egyet kérek", "MAYG EH-dyeht KAY-rehk"],
    "dining.same-again": ["Ugyanezt kérem", "OO-dyaw-nehzt KAY-rehm"],
    "dining.delicious": ["Nagyon finom", "NAW-dyohn FIH-nohm"],
    "dining.cheers": ["Egészségünkre!", "EH-gays-shay-gewn-kreh", "Literally “to our health”; “Egészségedre!” (EH-gays-shay-geh-dreh) is “to your health”"],
    "dining.water": ["Vizet kérek", "VIH-zeht KAY-rehk"],
    "dining.check": ["A számlát kérem", "aw SAHM-laht KAY-rehm", "“Fizetek” (FIH-zeh-tehk) means “I’ll pay”"],
    "dining.english-menu": ["Van angol nyelvű étlap?", "VAWN AWN-gohl NYEHL-vew AYT-lawp"],
    "dining.allergy": ["___ allergiám van", "___ AWL-lehr-gih-ahm VAWN", "Put the food first: “mogyoró allergiám van” (I have a peanut allergy)"],
    "dining.vegetarian": ["Vegetáriánus vagyok", "VEH-geh-tah-ree-ah-noosh VAW-dyohk"],
    "dining.hot": ["Forró", "FOHR-roh"],
    "dining.cold": ["Hideg", "HIH-dehg"],
    "dining.service-included": [
      "Benne van a szervizdíj?",
      "BEHN-neh VAWN aw SEHR-vihz-deey",
      "Restaurants often add a service charge of 10–15 % to the bill; if they do, no further tip is expected",
    ],

    // Shopping
    "shopping.how-much": ["Mennyibe kerül ez?", "MEHN-nyih-beh KEH-rewl EHZ"],
    "shopping.just-looking": ["Csak nézelődöm, köszönöm", "CHAWK NAY-zeh-lur-durm KUR-sur-nurm"],
    "shopping.do-you-have": ["Van ___?", "VAWN ___"],
    "shopping.ill-take-it": ["Ezt elviszem", "EHST EHL-vih-sehm"],
    "shopping.pay-card": ["Fizethetek kártyával?", "FIH-zeht-heh-tehk KAHR-tyah-vawl"],
    "shopping.cash": ["Készpénz", "KAYS-paynz"],
    "shopping.tax-free": ["Tax free", "TAWKS FREE", "“Adómentes” (AW-doh-mehn-tehsh) means tax-exempt"],
    "shopping.receipt": ["Nyugta", "NYOOG-taw"],
    "shopping.too-expensive": ["Túl drága", "TOOL DRAH-gaw"],
    "shopping.smaller-size": ["Van kisebb méret?", "VAWN KIH-shehb MAY-reht"],
    "shopping.bigger-size": ["Van nagyobb méret?", "VAWN NAW-dyohb MAY-reht"],
    "shopping.try-on": ["Felpróbálhatom?", "FEHL-proh-bahl-haw-tohm"],

    // Hotel
    "hotel.reservation": ["Van foglalásom", "VAWN FOHG-law-lah-shohm"],
    "hotel.check-in": ["Bejelentkezés", "BEH-yeh-lehnt-keh-zaysh"],
    "hotel.check-out": ["Kijelentkezés", "KIH-yeh-lehnt-keh-zaysh"],
    "hotel.key": ["Kulcs", "KOOLCH"],
    "hotel.luggage": ["Poggyász", "POHD-dyahs"],
    "hotel.keep-luggage": ["Megőrizné a poggyászomat?", "MEHG-ur-rihz-nay aw POHD-dyah-soh-mawt"],
    "hotel.luggage-until": [
      "Megőrizné a poggyászomat délután háromig?",
      "MEHG-ur-rihz-nay aw POHD-dyah-soh-mawt DAYL-oo-tahn HAH-roh-mihg",
    ],
    "hotel.breakfast": ["A reggeli benne van az árban?", "aw REHG-geh-lih BEHN-neh VAWN awz AHR-bawn"],
    "hotel.towel": ["Törölköző", "TUR-rurl-kur-zur"],
    "hotel.wifi": ["Van wifi?", "VAWN VIH-fih"],
    "hotel.wifi-password": ["Mi a wifi jelszava?", "MIH aw VIH-fih YEHL-saw-vaw"],
    "hotel.checkout-time": ["Mikor kell kijelentkezni?", "MIH-kohr KEHL KIH-yeh-lehnt-kehz-nih"],

    // Emergencies & Health
    "emergencies.help": ["Segítség!", "SHEH-geet-shayg"],
    "emergencies.ambulance": [
      "Hívjon mentőt",
      "HEEV-yohn MEHN-turt",
      "The ambulance number is 104, and the general emergency number is 112",
    ],
    "emergencies.police": [
      "Hívja a rendőrséget",
      "HEEV-yaw aw REHND-ur-shay-geht",
      "The police number is 107, and the general emergency number is 112",
    ],
    "emergencies.doctor": ["Orvosra van szükségem", "OHR-voh-shraw VAWN SEWK-shay-gehm"],
    "emergencies.sick": ["Beteg vagyok", "BEH-tehg VAW-dyohk"],
    "emergencies.hospital": ["Kórház", "KOHR-hahz"],
    "emergencies.pharmacy": ["Gyógyszertár", "DYOHD-sehr-tahr", "“Patika” (PAW-tih-kaw) is the everyday word"],
    "emergencies.hurts-here": ["Itt fáj", "IHTT FAHY"],
    "emergencies.lost": ["Eltévedtem", "EHL-tay-vehd-tehm"],
    "emergencies.lost-passport": ["Elvesztettem az útlevelemet", "EHL-vehs-teht-tehm awz OOT-leh-veh-leh-meht"],

    // Useful Everyday Phrases
    "everyday.restroom": [
      "Hol van a mosdó?",
      "HOHL VAWN aw MOHSH-doh",
      "“Vécé” (VAY-tsay) and “WC” are common; “Férfi” (FAYR-fih) is men and “Női” (NUR-ee) is women",
    ],
    "everyday.take-photo": ["Lehet itt fényképezni?", "LEH-heht IHTT FAYNY-kay-pehz-nih"],
    "everyday.is-ok": ["Rendben van?", "REHND-behn VAWN"],
    "everyday.its-ok": ["Semmi gond", "SHEHM-mih GOHND"],
    "everyday.one-moment": ["Egy pillanat, kérem", "EHDY PIHL-law-nawt KAY-rehm"],
    "everyday.understood": ["Értem", "AYR-tehm"],
    "everyday.slowly": ["Lassabban, kérem", "LAWSH-shawb-bawn KAY-rehm"],
    "everyday.say-again": ["Megismételné?", "MEHG-ihsh-may-tehl-nay"],
    "everyday.beautiful": ["Nagyon szép", "NAW-dyohn SAYP"],
    "everyday.great": ["Remek!", "REH-mehk"],
    "everyday.no-smoking": ["Tilos a dohányzás", "TIH-lohsh aw DOH-hahny-zahsh"],
    "everyday.what-time": ["Hány óra van?", "HAHNY OH-raw VAWN"],
    "everyday.im-from": [
      "___ vagyok",
      "___ VAW-dyohk",
      "Say your nationality, such as “angol” or “amerikai”; for a place add -ból / -ből, as in “Londonból vagyok”",
    ],

    // Numbers
    "numbers.0": ["nulla", "NOOL-law"],
    "numbers.1": ["egy", "EHDY"],
    "numbers.2": ["kettő", "KEHT-tur", "Before a noun it is “két” (KAYT)"],
    "numbers.3": ["három", "HAH-rohm"],
    "numbers.4": ["négy", "NAYDY"],
    "numbers.5": ["öt", "URT"],
    "numbers.6": ["hat", "HAWT"],
    "numbers.7": ["hét", "HAYT"],
    "numbers.8": ["nyolc", "NYOHLTS"],
    "numbers.9": ["kilenc", "KIH-lehnts"],
    "numbers.10": ["tíz", "TEEZ"],
    "numbers.20": ["húsz", "HOOS"],
    "numbers.30": ["harminc", "HAWR-mihnts"],
    "numbers.40": ["negyven", "NEH-dyvehn"],
    "numbers.50": ["ötven", "URT-vehn"],
    "numbers.100": ["száz", "SAHZ"],
    "numbers.1000": ["ezer", "EH-zehr"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Sör", "SHUR"],
    "alcoholic-drinks.draft-beer": ["Csapolt sör", "CHAW-pohlt SHUR"],
    "alcoholic-drinks.red-wine": ["Vörösbor", "VUR-rursh-bohr"],
    "alcoholic-drinks.white-wine": ["Fehérbor", "FEH-hayr-bohr"],
    "alcoholic-drinks.sparkling-wine": ["Pezsgő", "PEHZH-gur"],
    "alcoholic-drinks.whisky": ["Whisky", "VIHS-kih"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kaw"],
    "alcoholic-drinks.gin": ["Gin", "JIHN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Koktél", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Jéggel", "YAYG-gehl"],
    "alcoholic-drinks.no-ice": ["Jég nélkül", "YAYG NAYL-kewl"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Víz", "VEEZ"],
    "non-alcoholic-drinks.sparkling-water": [
      "Szénsavas víz",
      "SAYN-shaw-vawsh VEEZ",
      "Still water is “szénsavmentes víz” (SAYN-shawv-mehn-tehsh VEEZ)",
    ],
    "non-alcoholic-drinks.coffee": ["Kávé", "KAH-vay"],
    "non-alcoholic-drinks.tea": ["Tea", "TEH-aw"],
    "non-alcoholic-drinks.milk": ["Tej", "TEHY"],
    "non-alcoholic-drinks.orange-juice": ["Narancslé", "NAW-rawnch-lay"],
    "non-alcoholic-drinks.apple-juice": ["Almalé", "AWL-maw-lay"],
    "non-alcoholic-drinks.soda": ["Üdítő", "EW-dee-tur", "“Szóda” (SOH-daw) is plain soda water"],
    "non-alcoholic-drinks.lemonade": ["Limonádé", "LIH-moh-nah-day"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Hungarian it is always the first" },
    { symbol: "aw  ah", meaning: "a is “aw”, like the vowel in British “hot”; á is “ah”, as in “father”" },
    { symbol: "eh  ay", meaning: "e is “eh”, as in “bed”; é is “ay”, as in “say” without the glide" },
    { symbol: "ur", meaning: "ö and ő: like “ur” in British “fur”, said with no r" },
    { symbol: "ew", meaning: "ü and ű: say “ee” with rounded lips" },
    { symbol: "sh  s", meaning: "s is “sh”; sz is a plain “s”" },
    { symbol: "ch  zh  ts", meaning: "cs, zs and c (as in “cats”)" },
    { symbol: "dy  ty  ny", meaning: "gy, ty and ny: the tongue lifts to the roof of the mouth; gy is like the “d” in “during”" },
    { symbol: "y", meaning: "j and ly: the “y” of “yes”; after a vowel it is a short glide (“FAHY”)" },
    { symbol: "oh  ee  oo", meaning: "o and ó are “oh”; i is short “ih” and í is “ee”; u and ú are “oo”; a long vowel is held longer" },
    { symbol: "double letters", meaning: "a doubled consonant is held longer: “BOH-chah-nawt”, “MEHS-seh”" },
  ],
});
