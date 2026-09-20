// Romanian pack (ro-RO).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "dumneavoastră"
// forms ("Aveți…?", "Puteți…?", "vă rog"). Adjectives and some past tenses carry
// gender, so the card is the masculine form and `detail` gives the feminine where a
// woman would change it. Standard spelling with the comma-below letters ș and ț.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Romanian stress moves from
// word to word, so every stress is marked by hand.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ro = definePack({
  lang: "ro",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Bună ziua", "BOO-nuh ZEE-wah", "Informal: “Salut” (sah-LOOT) or just “Bună” (BOO-nuh)"],
    "greetings.good-evening": ["Bună seara", "BOO-nuh SYAH-rah"],
    "greetings.good-night": ["Noapte bună", "NWAHP-teh BOO-nuh"],
    "greetings.goodbye": ["La revedere", "lah reh-veh-DEH-reh", "Informal: “Pa” (PAH) or “Salut” (sah-LOOT)"],
    "greetings.see-you-later": ["Ne vedem mai târziu", "neh veh-DEHM mahy tihr-ZYOO"],
    "greetings.thank-you": ["Mulțumesc", "mool-tsoo-MEHSK"],
    "greetings.thank-you-very-much": ["Mulțumesc mult", "mool-tsoo-MEHSK MOOLT", "“Mulțumesc frumos” (mool-tsoo-MEHSK froo-MOHS) is also usual"],
    "greetings.youre-welcome": ["Cu plăcere", "koo pluh-CHEH-reh", "“Cu plăcere” also means “with pleasure”; “Nu-i de ce” (noo-ee deh CHEH) is “no need to thank me”"],
    "greetings.yes": ["Da", "DAH"],
    "greetings.no": ["Nu", "NOO"],
    "greetings.excuse-me": ["Scuzați-mă", "skoo-ZAH-tsee-muh"],
    "greetings.sorry": ["Îmi pare rău", "ihm PAH-reh RUH-oo"],
    "greetings.please": ["Vă rog", "vuh ROHG", "“Poftiți” (pohf-TEE-tsee) means “here you are”; informal “te rog” (teh ROHG)"],
    "greetings.nice-to-meet-you": ["Îmi pare bine", "ihm PAH-reh BEE-neh", "“Încântat” (ihn-kuhn-TAHT) said by a man, “încântată” by a woman, also means “pleased to meet you”"],
    "greetings.my-name-is": ["Mă numesc ___", "muh noo-MEHSK ___"],
    "greetings.dont-understand": ["Nu înțeleg", "noo ihn-tseh-LEHG"],
    "greetings.speak-english": ["Vorbiți engleză?", "vohr-BEE-tsee ehn-GLEH-zuh"],
    "greetings.dont-speak-language": ["Nu vorbesc bine românește", "noo vohr-BEHSK BEE-neh roh-mih-NEHSH-teh"],
    "greetings.how-are-you": ["Ce mai faceți?", "cheh mahy fah-CHEH-tsee", "Informal: “Ce mai faci?” (cheh mahy FAHCH)"],

    // Getting Around
    "getting-around.where-is": ["Unde este ___?", "OON-deh YEHS-teh ___"],
    "getting-around.station": ["Gară", "GAH-ruh"],
    "getting-around.airport": ["Aeroport", "ah-eh-roh-POHRT"],
    "getting-around.bus-stop": ["Stație de autobuz", "STAH-tsyeh deh ow-toh-BOOZ"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["Peron", "peh-ROHN"],
    "getting-around.ticket": ["Bilet", "bee-LEHT"],
    "getting-around.one-ticket": ["Un bilet, vă rog", "oon bee-LEHT vuh ROHG"],
    "getting-around.train-to": ["Trenul acesta merge la ___?", "TREH-nool ah-CHEHS-tah MEHR-jeh lah ___"],
    "getting-around.exit": ["Ieșire", "yeh-SHEE-reh"],
    "getting-around.entrance": ["Intrare", "een-TRAH-reh"],
    "getting-around.left": ["La stânga", "lah STIHN-gah"],
    "getting-around.right": ["La dreapta", "lah DRYAHP-tah"],
    "getting-around.straight-ahead": ["Drept înainte", "DREHPT ih-nah-EEN-teh"],
    "getting-around.far": ["Este departe?", "YEHS-teh deh-PAHR-teh"],
    "getting-around.to-place": ["La ___, vă rog", "lah ___ vuh ROHG"],

    // Dining
    "dining.how-many": ["Câte persoane?", "KIH-teh pehr-SWAH-neh"],
    "dining.table-for": ["O masă pentru ___ persoane", "oh MAH-suh PEHN-troo ___ pehr-SWAH-neh"],
    "dining.table-1": ["O masă pentru o persoană", "oh MAH-suh PEHN-troo oh pehr-SWAH-nuh"],
    "dining.table-2": ["O masă pentru două persoane", "oh MAH-suh PEHN-troo DOH-wuh pehr-SWAH-neh"],
    "dining.table-3": ["O masă pentru trei persoane", "oh MAH-suh PEHN-troo TRAY pehr-SWAH-neh"],
    "dining.table-4": ["O masă pentru patru persoane", "oh MAH-suh PEHN-troo PAH-troo pehr-SWAH-neh"],
    "dining.eat-in": ["Aici", "ah-EECH", "Or “La masă” (lah MAH-suh), at the table"],
    "dining.take-out": ["La pachet", "lah pah-KEHT"],
    "dining.menu": ["Meniul, vă rog", "meh-NYOOL vuh ROHG"],
    "dining.recommend": ["Ce recomandați?", "cheh reh-koh-mahn-DAH-tsee"],
    "dining.ill-have": ["Iau asta", "YOW AHS-tah"],
    "dining.one-more": ["Încă unul, vă rog", "IHN-kuh OO-nool vuh ROHG", "Încă una for a feminine word, such as “o bere” (a beer)"],
    "dining.same-again": ["Același lucru, vă rog", "ah-CHAH-shee LOO-kroo vuh ROHG"],
    "dining.delicious": ["Delicios", "deh-lee-CHOHS"],
    "dining.cheers": ["Noroc!", "noh-ROHK"],
    "dining.water": ["Apă, vă rog", "AH-puh vuh ROHG"],
    "dining.check": ["Nota, vă rog", "NOH-tah vuh ROHG"],
    "dining.english-menu": ["Aveți meniu în engleză?", "ah-VEH-tsee meh-NYOO ihn ehn-GLEH-zuh"],
    "dining.allergy": [
      "Sunt alergic la ___",
      "SOONT ah-LEHR-jeek lah ___",
      "Alergică if you are a woman (ah-LEHR-jee-kuh)",
    ],
    "dining.vegetarian": [
      "Sunt vegetarian",
      "SOONT veh-jeh-tah-ree-AHN",
      "Vegetariană if you are a woman (veh-jeh-tah-ree-AH-nuh)",
    ],
    "dining.hot": ["Fierbinte", "fyehr-BEEN-teh", "“Cald” (KAHLD) is warm"],
    "dining.cold": ["Rece", "REH-cheh"],
    "dining.service-included": [
      "Serviciul este inclus?",
      "sehr-VEE-chyool YEHS-teh een-KLOOS",
      "A tip of about ten per cent is usual (“bacșiș”, bahk-SHEESH)",
    ],

    // Shopping
    "shopping.how-much": ["Cât costă asta?", "KIHT KOHS-tuh AHS-tah"],
    "shopping.just-looking": ["Doar mă uit, mulțumesc", "DWAHR muh OOT mool-tsoo-MEHSK"],
    "shopping.do-you-have": ["Aveți ___?", "ah-VEH-tsee ___"],
    "shopping.ill-take-it": ["Îl iau", "ihl YOW", "“O iau” (oh YOW) for a feminine thing"],
    "shopping.pay-card": ["Pot plăti cu cardul?", "poht pluh-TEE koo KAHR-dool"],
    "shopping.cash": ["Numerar", "noo-meh-RAHR"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Bon fiscal", "BOHN fees-KAHL", "“Chitanță” (kee-TAHN-tsuh) is a receipt for a payment"],
    "shopping.too-expensive": ["Prea scump", "PRYAH SKOOMP"],
    "shopping.smaller-size": ["Aveți o mărime mai mică?", "ah-VEH-tsee oh muh-REE-meh mahy MEE-kuh"],
    "shopping.bigger-size": ["Aveți o mărime mai mare?", "ah-VEH-tsee oh muh-REE-meh mahy MAH-reh"],
    "shopping.try-on": ["Pot să probez?", "poht suh proh-BEHZ"],

    // Hotel
    "hotel.reservation": ["Am o rezervare", "AHM oh reh-zehr-VAH-reh"],
    "hotel.check-in": ["Check-in", "CHEHK-een", "“Cazare” (kah-ZAH-reh) means accommodation"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["Cheie", "KYEH-yeh"],
    "hotel.luggage": ["Bagaje", "bah-GAH-jeh"],
    "hotel.keep-luggage": ["Puteți să-mi păstrați bagajele?", "poo-TEH-tsee smee puh-STRAH-tsee bah-GAH-jeh-leh"],
    "hotel.luggage-until": [
      "Puteți să-mi păstrați bagajele până la ora trei după-amiază?",
      "poo-TEH-tsee smee puh-STRAH-tsee bah-GAH-jeh-leh PIH-nuh lah OH-rah TRAY DOO-puh ah-MYAH-zuh",
    ],
    "hotel.breakfast": ["Micul dejun este inclus?", "MEE-kool deh-ZHOON YEHS-teh een-KLOOS"],
    "hotel.towel": ["Prosop", "proh-SOHP"],
    "hotel.wifi": ["Aveți Wi-Fi?", "ah-VEH-tsee WAHY-fahy"],
    "hotel.wifi-password": ["Care este parola de Wi-Fi?", "KAH-reh YEHS-teh pah-ROH-lah deh WAHY-fahy"],
    "hotel.checkout-time": ["La ce oră este check-out-ul?", "lah cheh OH-ruh YEHS-teh CHEHK-ow-tool"],

    // Emergencies & Health
    "emergencies.help": ["Ajutor!", "ah-zhoo-TOHR"],
    "emergencies.ambulance": [
      "Chemați o ambulanță",
      "keh-MAH-tsee oh ahm-boo-LAHN-tsuh",
      "The single emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Chemați poliția",
      "keh-MAH-tsee poh-LEE-tsyah",
      "The single emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Am nevoie de un medic", "AHM neh-VOH-yeh deh oon MEH-deek"],
    "emergencies.sick": ["Sunt bolnav", "SOONT bohl-NAHV", "Bolnavă if you are a woman (bohl-NAH-vuh)"],
    "emergencies.hospital": ["Spital", "spee-TAHL"],
    "emergencies.pharmacy": ["Farmacie", "fahr-mah-CHEE-eh"],
    "emergencies.hurts-here": ["Mă doare aici", "muh DWAH-reh ah-EECH"],
    "emergencies.lost": ["M-am rătăcit", "mahm ruh-tuh-CHEET"],
    "emergencies.lost-passport": ["Mi-am pierdut pașaportul", "mee-AHM pyehr-DOOT pah-shah-POHR-tool"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Unde este toaleta?", "OON-deh YEHS-teh toh-ah-LEH-tah"],
    "everyday.take-photo": ["Pot să fac o poză?", "poht suh FAHK oh POH-zuh"],
    "everyday.is-ok": ["Este în regulă?", "YEHS-teh ihn REH-goo-luh"],
    "everyday.its-ok": ["Nicio problemă", "NEE-choh proh-BLEH-muh"],
    "everyday.one-moment": ["Un moment, vă rog", "oon moh-MEHNT vuh ROHG"],
    "everyday.understood": ["Înțeleg", "ihn-tseh-LEHG"],
    "everyday.slowly": ["Mai încet, vă rog", "mahy ihn-CHEHT vuh ROHG"],
    "everyday.say-again": ["Puteți repeta, vă rog?", "poo-TEH-tsee reh-peh-TAH vuh ROHG"],
    "everyday.beautiful": ["Este frumos", "YEHS-teh froo-MOHS", "Frumoasă for a feminine thing (froo-MWAH-suh)"],
    "everyday.great": ["Grozav!", "groh-ZAHV"],
    "everyday.no-smoking": ["Fumatul interzis", "foo-MAH-tool een-tehr-ZEES"],
    "everyday.what-time": ["Ce oră este?", "cheh OH-ruh YEHS-teh", "“Cât e ceasul?” (KIHT yeh CHAH-sool) is just as common"],
    "everyday.im-from": ["Sunt din ___", "SOONT deen ___"],

    // Numbers
    "numbers.0": ["zero", "ZEH-roh"],
    "numbers.1": ["unu", "OO-noo"],
    "numbers.2": ["doi", "DOY", "Before a feminine noun it is “două” (DOH-wuh)"],
    "numbers.3": ["trei", "TRAY"],
    "numbers.4": ["patru", "PAH-troo"],
    "numbers.5": ["cinci", "CHEENCH"],
    "numbers.6": ["șase", "SHAH-seh"],
    "numbers.7": ["șapte", "SHAHP-teh"],
    "numbers.8": ["opt", "OHPT"],
    "numbers.9": ["nouă", "NOH-wuh"],
    "numbers.10": ["zece", "ZEH-cheh"],
    "numbers.20": ["douăzeci", "doh-wuh-ZEHCH"],
    "numbers.30": ["treizeci", "tray-ZEHCH"],
    "numbers.40": ["patruzeci", "pah-troo-ZEHCH"],
    "numbers.50": ["cincizeci", "cheen-chee-ZEHCH"],
    "numbers.100": ["o sută", "oh SOO-tuh"],
    "numbers.1000": ["o mie", "oh MEE-eh"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Bere", "BEH-reh"],
    "alcoholic-drinks.draft-beer": ["Bere la draft", "BEH-reh lah DRAFT", "Also “bere la halbă” (BEH-reh lah HAHL-buh), a beer by the mug"],
    "alcoholic-drinks.red-wine": ["Vin roșu", "VEEN ROH-shoo"],
    "alcoholic-drinks.white-wine": ["Vin alb", "VEEN AHLB"],
    "alcoholic-drinks.sparkling-wine": ["Vin spumant", "VEEN spoo-MAHNT"],
    "alcoholic-drinks.whisky": ["Whisky", "WEE-skee"],
    "alcoholic-drinks.vodka": ["Vodcă", "VOHD-kuh"],
    "alcoholic-drinks.gin": ["Gin", "JEEN"],
    "alcoholic-drinks.rum": ["Rom", "ROHM"],
    "alcoholic-drinks.cocktail": ["Cocktail", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Cu gheață", "koo GYAH-tsuh"],
    "alcoholic-drinks.no-ice": ["Fără gheață", "FUH-ruh GYAH-tsuh"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Apă", "AH-puh"],
    "non-alcoholic-drinks.sparkling-water": [
      "Apă carbogazoasă",
      "AH-puh kahr-boh-gah-ZWAH-suh",
      "“Apă minerală” (AH-puh mee-neh-RAH-luh) is usually fizzy too; still water is “apă plată” (AH-puh PLAH-tuh)",
    ],
    "non-alcoholic-drinks.coffee": ["Cafea", "kah-FYAH"],
    "non-alcoholic-drinks.tea": ["Ceai", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Lapte", "LAHP-teh"],
    "non-alcoholic-drinks.orange-juice": ["Suc de portocale", "SOOK deh pohr-toh-KAH-leh"],
    "non-alcoholic-drinks.apple-juice": ["Suc de mere", "SOOK deh MEH-reh"],
    "non-alcoholic-drinks.soda": ["Suc acidulat", "SOOK ah-chee-doo-LAHT", "“Sifon” (see-FOHN) is plain soda water"],
    "non-alcoholic-drinks.lemonade": ["Limonadă", "lee-moh-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; Romanian stress varies, so learn it word by word" },
    { symbol: "uh", meaning: "ă: a weak “uh”, like the a in “about”" },
    { symbol: "ih", meaning: "â and î: a closed “i”, said with the tongue pulled back, like the “i” in British “roses”" },
    { symbol: "sh  ts", meaning: "ș is “sh”; ț is “ts”, as in “cats”" },
    { symbol: "ch  k", meaning: "c before e or i is “ch”; before a, o, u it is “k”; “ch” before e or i is also “k”" },
    { symbol: "j  zh  g", meaning: "g before e or i is “j” as in “jam”; j is “zh”; “gh” before e or i is a hard “g”" },
    { symbol: "yah  wah  yeh", meaning: "ea and ia; oa; ie" },
    { symbol: "ay  ahy  oy  ow", meaning: "ei, ai and oi are diphthongs (“ay”, “ahy”, “oy”); “au” is “ow” as in “cow”" },
    { symbol: "-ee", meaning: "a final i is barely heard: “-ți” is “-tsee” said very lightly" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
  ],
});
