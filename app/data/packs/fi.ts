// Finnish pack (fi-FI).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Finnish is unrelated to the Nordic
// languages around it (it is closer to Estonian), so nothing here carries over from
// Swedish or Norwegian. Finns use "sinä" with almost everyone; the polite "te" is
// used to shop and hotel staff in a phrasebook ("Puhutteko englantia?") and is
// never rude.
//
// Finnish nouns change their endings for almost every use, so a blank that stands for
// a place or a food takes an ending that no phrasebook can foresee. Where that
// matters, `detail` says so. Cards are written so the blank falls at the end.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS — in Finnish that is always the first (small function words are left
// unstressed). Long vowels and doubled consonants are held about twice as long: a
// doubled letter in the respelling is a doubled letter in the word.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const fi = definePack({
  lang: "fi",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hei", "HAY", "Also “Moi” (MOY), and “Terve” (TEHR-veh)"],
    "greetings.good-evening": ["Hyvää iltaa", "HEW-vae EEL-tah"],
    "greetings.good-night": ["Hyvää yötä", "HEW-vae EW-ur-tae"],
    "greetings.goodbye": ["Näkemiin", "NAE-keh-meen", "Casual: “Moi moi” (MOY moy) or “Hei hei” (HAY hay)"],
    "greetings.see-you-later": ["Nähdään myöhemmin", "NAE-hdaen MEW-ur-hehm-meen"],
    "greetings.thank-you": ["Kiitos", "KEE-tohs"],
    "greetings.thank-you-very-much": ["Kiitos paljon", "KEE-tohs PAHL-yohn"],
    "greetings.youre-welcome": ["Eipä kestä", "AY-pae KEHS-tae", "“Ole hyvä” (OH-leh HEW-vae) also works, and is what you say when handing something over"],
    "greetings.yes": ["Kyllä", "KEWL-lae"],
    "greetings.no": ["Ei", "AY"],
    "greetings.excuse-me": ["Anteeksi", "AHN-tayk-see"],
    "greetings.sorry": ["Olen pahoillani", "OH-lehn PAH-hoyl-lah-nee"],
    "greetings.please": ["Ole hyvä", "OH-leh HEW-vae", "Finns often just say “kiitos” after a request"],
    "greetings.nice-to-meet-you": ["Hauska tavata", "HOWS-kah TAH-vah-tah"],
    "greetings.my-name-is": ["Nimeni on ___", "NEE-meh-nee ohn ___"],
    "greetings.dont-understand": ["En ymmärrä", "ehn EWM-maer-rae"],
    "greetings.speak-english": ["Puhutteko englantia?", "POO-hoot-teh-koh EHNG-lahn-tee-ah"],
    "greetings.dont-speak-language": ["En puhu hyvin suomea", "ehn POO-hoo HEW-veen SOO-oh-meh-ah"],
    "greetings.how-are-you": ["Mitä kuuluu?", "MEE-tae KOO-loo"],

    // Getting Around
    "getting-around.where-is": ["Missä on ___?", "MEES-sae ohn ___"],
    "getting-around.station": ["Rautatieasema", "ROW-tah-tee-eh-ah-seh-mah"],
    "getting-around.airport": ["Lentokenttä", "LEHN-toh-kehnt-tae"],
    "getting-around.bus-stop": ["Bussipysäkki", "BOOS-see-pew-saek-kee"],
    "getting-around.taxi": ["Taksi", "TAHK-see"],
    "getting-around.platform": ["Laituri", "LEYE-too-ree"],
    "getting-around.ticket": ["Lippu", "LEEP-poo"],
    "getting-around.one-ticket": ["Yksi lippu, kiitos", "EWK-see LEEP-poo KEE-tohs"],
    "getting-around.train-to": [
      "Meneekö tämä juna kohteeseen ___?",
      "MEH-nay-kur TAE-mae YOO-nah KOH-tay-sayn ___",
      "“Kohteeseen” means “to the destination”. A place name takes an ending: Helsinkiin, Tampereelle",
    ],
    "getting-around.exit": ["Uloskäynti", "OO-lohs-kae-ewn-tee"],
    "getting-around.entrance": ["Sisäänkäynti", "SEE-saen-kae-ewn-tee"],
    "getting-around.left": ["Vasemmalle", "VAH-sehm-mahl-leh"],
    "getting-around.right": ["Oikealle", "OY-keh-ahl-leh"],
    "getting-around.straight-ahead": ["Suoraan eteenpäin", "SOO-oh-rahn EH-tayn-pae-een"],
    "getting-around.far": ["Onko se kaukana?", "OHN-koh seh KOW-kah-nah"],
    "getting-around.to-place": [
      "Kohteeseen ___, kiitos",
      "KOH-tay-sayn ___ KEE-tohs",
      "For a taxi. The place name takes an ending, as in “Kohteeseen Helsinkiin”",
    ],

    // Dining
    "dining.how-many": ["Kuinka monta henkilöä?", "KOO-een-kah MOHN-tah HEHN-kee-lur-ae"],
    "dining.table-for": ["Pöytä ___ hengelle", "PUR-ew-tae ___ HEHN-gehl-leh"],
    "dining.table-1": ["Pöytä yhdelle", "PUR-ew-tae EWH-dehl-leh"],
    "dining.table-2": ["Pöytä kahdelle", "PUR-ew-tae KAH-hdehl-leh"],
    "dining.table-3": ["Pöytä kolmelle", "PUR-ew-tae KOHL-mehl-leh"],
    "dining.table-4": ["Pöytä neljälle", "PUR-ew-tae NEHL-yael-leh"],
    "dining.eat-in": ["Syön täällä", "SEW-urn TAEL-lae"],
    "dining.take-out": ["Mukaan", "MOO-kahn"],
    "dining.menu": ["Ruokalista, kiitos", "ROO-oh-kah-lees-tah KEE-tohs"],
    "dining.recommend": ["Mitä suosittelette?", "MEE-tae SOO-oh-seet-teh-leht-teh"],
    "dining.ill-have": ["Otan tämän", "OH-tahn TAE-maen"],
    "dining.one-more": ["Vielä yksi, kiitos", "VEE-eh-lae EWK-see KEE-tohs"],
    "dining.same-again": ["Sama uudestaan, kiitos", "SAH-mah OO-dehs-tahn KEE-tohs"],
    "dining.delicious": ["Herkullista", "HEHR-kool-lees-tah"],
    "dining.cheers": ["Kippis!", "KEEP-pees"],
    "dining.water": ["Vettä, kiitos", "VEHT-tae KEE-tohs"],
    "dining.check": ["Lasku, kiitos", "LAHS-koo KEE-tohs"],
    "dining.english-menu": ["Onko ruokalista englanniksi?", "OHN-koh ROO-oh-kah-lees-tah EHNG-lahn-neek-see"],
    "dining.allergy": [
      "Minulla on allergia ___",
      "MEE-nool-lah ohn AHL-lehr-gee-ah ___",
      "Then name the food, with the ending -lle: “pähkinöille” (nuts), “maidolle” (milk)",
    ],
    "dining.vegetarian": ["Olen kasvissyöjä", "OH-lehn KAHS-vees-sew-ur-yae"],
    "dining.hot": ["Kuuma", "KOO-mah"],
    "dining.cold": ["Kylmä", "KEWL-mae"],
    "dining.service-included": [
      "Onko palvelu mukana?",
      "OHN-koh PAHL-veh-loo MOO-kah-nah",
      "Service is already in the price; tipping is not expected in Finland",
    ],

    // Shopping
    "shopping.how-much": ["Paljonko tämä maksaa?", "PAHL-yohn-koh TAE-mae MAHK-sah"],
    "shopping.just-looking": ["Katselen vain, kiitos", "KAHT-seh-lehn VAH-een KEE-tohs"],
    "shopping.do-you-have": ["Onko teillä ___?", "OHN-koh TAYL-lae ___"],
    "shopping.ill-take-it": ["Otan sen", "OH-tahn SEHN"],
    "shopping.pay-card": ["Voinko maksaa kortilla?", "VOYN-koh MAHK-sah KOHR-teel-lah"],
    "shopping.cash": ["Käteinen", "KAE-tay-nehn"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Kuitti", "KOO-eet-tee"],
    "shopping.too-expensive": ["Liian kallis", "LEE-ahn KAHL-lees"],
    "shopping.smaller-size": ["Onko pienempää kokoa?", "OHN-koh PEE-eh-nehm-pae KOH-koh-ah"],
    "shopping.bigger-size": ["Onko isompaa kokoa?", "OHN-koh EE-sohm-pah KOH-koh-ah"],
    "shopping.try-on": ["Voinko sovittaa tätä?", "VOYN-koh SOH-veet-tah TAE-tae"],

    // Hotel
    "hotel.reservation": ["Minulla on varaus", "MEE-nool-lah ohn VAH-rah-oos"],
    "hotel.check-in": ["Sisäänkirjautuminen", "SEE-saen-keer-yow-too-mee-nehn"],
    "hotel.check-out": ["Uloskirjautuminen", "OO-lohs-keer-yow-too-mee-nehn"],
    "hotel.key": ["Avain", "AH-vah-een"],
    "hotel.luggage": ["Matkatavarat", "MAHT-kah-tah-vah-raht"],
    "hotel.keep-luggage": ["Voitteko säilyttää matkatavarani?", "VOYT-teh-koh SAE-eel-ewt-tae MAHT-kah-tah-vah-rah-nee"],
    "hotel.luggage-until": [
      "Voitteko säilyttää matkatavarani kolmeen asti?",
      "VOYT-teh-koh SAE-eel-ewt-tae MAHT-kah-tah-vah-rah-nee KOHL-mayn AHS-tee",
      "“Kolmeen asti” means “until three”. Add “iltapäivällä” (EEL-tah-pae-ee-vael-lae) to mean 3pm",
    ],
    "hotel.breakfast": ["Sisältyykö aamiainen hintaan?", "SEE-saelt-ew-kur AH-mee-eye-nehn HEEN-tahn"],
    "hotel.towel": ["Pyyhe", "PEW-heh"],
    "hotel.wifi": ["Onko wifiä?", "OHN-koh VEE-fee-ae"],
    "hotel.wifi-password": ["Mikä on wifin salasana?", "MEE-kae ohn VEE-feen SAH-lah-sah-nah"],
    "hotel.checkout-time": ["Mihin aikaan pitää kirjautua ulos?", "MEE-heen EYE-kahn PEE-tae KEER-yow-too-ah OO-lohs"],

    // Emergencies & Health
    "emergencies.help": ["Apua!", "AH-poo-ah"],
    "emergencies.ambulance": [
      "Soittakaa ambulanssi",
      "SOYT-tah-kah AHM-boo-lahns-see",
      "The emergency number across Finland and Europe is 112",
    ],
    "emergencies.police": ["Soittakaa poliisi", "SOYT-tah-kah POH-lee-see"],
    "emergencies.doctor": ["Tarvitsen lääkärin", "TAHR-veet-sehn LAE-kae-reen"],
    "emergencies.sick": ["Olen sairas", "OH-lehn SEYE-rahs"],
    "emergencies.hospital": ["Sairaala", "SEYE-rah-lah"],
    "emergencies.pharmacy": ["Apteekki", "AHP-tayk-kee"],
    "emergencies.hurts-here": ["Tähän sattuu", "TAE-haen SAHT-too"],
    "emergencies.lost": ["Olen eksynyt", "OH-lehn EHK-sew-newt"],
    "emergencies.lost-passport": ["Kadotin passini", "KAH-doh-teen PAHS-see-nee"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Missä on vessa?", "MEES-sae ohn VEHS-sah"],
    "everyday.take-photo": ["Saanko ottaa kuvan?", "SAHN-koh OHT-tah KOO-vahn"],
    "everyday.is-ok": ["Onko se okei?", "OHN-koh seh OH-kay"],
    "everyday.its-ok": ["Ei se mitään", "AY seh MEE-taen"],
    "everyday.one-moment": ["Hetkinen, kiitos", "HEHT-kee-nehn KEE-tohs"],
    "everyday.understood": ["Ymmärrän", "EWM-maer-raen"],
    "everyday.slowly": ["Hitaammin, kiitos", "HEE-tahm-meen KEE-tohs"],
    "everyday.say-again": ["Voitteko toistaa?", "VOYT-teh-koh TOYS-tah"],
    "everyday.beautiful": ["Se on kaunis", "seh ohn KOW-nees"],
    "everyday.great": ["Loistavaa!", "LOYS-tah-vah"],
    "everyday.no-smoking": ["Tupakointi kielletty", "TOO-pah-koy-tee KEE-ehl-leht-tew"],
    "everyday.what-time": ["Paljonko kello on?", "PAHL-yohn-koh KEHL-loh ohn"],
    "everyday.im-from": [
      "Olen kotoisin maasta ___",
      "OH-lehn KOH-toy-seen MAH-ahs-tah ___",
      "The country takes an ending: Englannista (England), Yhdysvalloista (the US)",
    ],

    // Numbers
    "numbers.0": ["nolla", "NOHL-lah"],
    "numbers.1": ["yksi", "EWK-see"],
    "numbers.2": ["kaksi", "KAHK-see"],
    "numbers.3": ["kolme", "KOHL-meh"],
    "numbers.4": ["neljä", "NEHL-yae"],
    "numbers.5": ["viisi", "VEE-see"],
    "numbers.6": ["kuusi", "KOO-see"],
    "numbers.7": ["seitsemän", "SAYT-seh-maen"],
    "numbers.8": ["kahdeksan", "KAH-hdehk-sahn"],
    "numbers.9": ["yhdeksän", "EWH-dehk-saen"],
    "numbers.10": ["kymmenen", "KEWM-meh-nehn"],
    "numbers.20": ["kaksikymmentä", "KAHK-see-kewm-mehn-tae"],
    "numbers.30": ["kolmekymmentä", "KOHL-meh-kewm-mehn-tae"],
    "numbers.40": ["neljäkymmentä", "NEHL-yae-kewm-mehn-tae"],
    "numbers.50": ["viisikymmentä", "VEE-see-kewm-mehn-tae"],
    "numbers.100": ["sata", "SAH-tah"],
    "numbers.1000": ["tuhat", "TOO-haht"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Olut", "OH-loot"],
    "alcoholic-drinks.draft-beer": ["Hanaolut", "HAH-nah-oh-loot"],
    "alcoholic-drinks.red-wine": ["Punaviini", "POO-nah-vee-nee"],
    "alcoholic-drinks.white-wine": ["Valkoviini", "VAHL-koh-vee-nee"],
    "alcoholic-drinks.sparkling-wine": ["Kuohuviini", "KOO-oh-hoo-vee-nee"],
    "alcoholic-drinks.whisky": ["Viski", "VEES-kee"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kah"],
    "alcoholic-drinks.gin": ["Gini", "GEE-nee"],
    "alcoholic-drinks.rum": ["Rommi", "ROHM-mee"],
    "alcoholic-drinks.cocktail": ["Kokteili", "KOHK-tay-lee"],
    "alcoholic-drinks.with-ice": ["Jäillä", "YAE-eel-lae"],
    "alcoholic-drinks.no-ice": ["Ilman jäitä", "EEL-mahn YAE-ee-tae"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vesi", "VEH-see"],
    "non-alcoholic-drinks.sparkling-water": ["Hiilihappovesi", "HEE-lee-hahp-poh-veh-see"],
    "non-alcoholic-drinks.coffee": ["Kahvi", "KAH-hvee"],
    "non-alcoholic-drinks.tea": ["Tee", "TAY"],
    "non-alcoholic-drinks.milk": ["Maito", "MAY-toh"],
    "non-alcoholic-drinks.orange-juice": ["Appelsiinimehu", "AHP-pehl-see-nee-meh-hoo"],
    "non-alcoholic-drinks.apple-juice": ["Omenamehu", "OH-meh-nah-meh-hoo"],
    "non-alcoholic-drinks.soda": ["Virvoitusjuoma", "VEER-voy-toos-yoo-oh-mah"],
    "non-alcoholic-drinks.lemonade": ["Limonadi", "LEE-moh-nah-dee"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — in Finnish always the first of each word" },
    { symbol: "ae", meaning: "ä: like “a” in “cat”" },
    { symbol: "ur", meaning: "ö: like “ur” in “fur”, without the r" },
    { symbol: "ew", meaning: "y: say “ee” with tightly rounded lips" },
    { symbol: "ah  eh  ee  oh  oo", meaning: "short, pure vowels — no glide, unlike English" },
    { symbol: "doubled letters", meaning: "a doubled consonant or vowel is held about twice as long: KEE-tohs (long ii), KAHK-see (long kk)" },
    { symbol: "ay  eye  ow  oy", meaning: "ei, ai, au and oi; two vowels in a row are usually said separately: KOO-eet-tee" },
    { symbol: "y", meaning: "as in “yes” (j)" },
    { symbol: "r", meaning: "rolled, with several taps of the tongue" },
    { symbol: "h", meaning: "always said, even before a consonant" },
  ],
});
