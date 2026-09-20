// Icelandic pack (is-IS).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Icelandic has no formal "you": a
// stranger is addressed as "þú" (singular) or "þið" (plural, as a shop or hotel
// speaks to a party), so the pack uses "þú" for one person and "þið" for staff.
// Nouns and adjectives carry gender and the numbers 1 to 4 do too (einn / ein /
// eitt), so the card is the masculine form and `detail` gives the others where it
// changes. Iceland has no railway, so the train cards use the Icelandic words and
// say so.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS. Icelandic stress is always
// the first syllable of a word; small function words ("að", "er", "ég", "um") are
// left in lowercase, and a one-syllable content word is capitalised. Icelandic
// sounds are far from English ones, so the respelling is an approximation.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const is = definePack({
  lang: "is",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Góðan daginn", "GOH-dhahn DAH-yihn", "Informal: “Halló” (HAH-loh) or “Hæ” (HYE)"],
    "greetings.good-evening": ["Gott kvöld", "GOHT KVURLD"],
    "greetings.good-night": ["Góða nótt", "GOH-dhah NOHT"],
    "greetings.goodbye": ["Bless", "BLEHS", "Informal: “Bless bless” (BLEHS BLEHS), or “Hæ hæ” (HYE HYE)"],
    "greetings.see-you-later": ["Sjáumst seinna", "SYOWMST SAYN-nah"],
    "greetings.thank-you": ["Takk", "TAHK", "“Takk fyrir” (TAHK FIH-rihr) is the fuller “thank you”"],
    "greetings.thank-you-very-much": ["Kærar þakkir", "KYE-rahr THAH-kihr"],
    "greetings.youre-welcome": ["Ekkert að þakka", "EHK-kehrt ahdh THAH-kah"],
    "greetings.yes": ["Já", "YOW"],
    "greetings.no": ["Nei", "NAY"],
    "greetings.excuse-me": ["Afsakið", "AHF-sah-kihdh", "Informal: “Afsakaðu” (AHF-sah-kah-dhew)"],
    "greetings.sorry": ["Fyrirgefðu", "FIH-rih-gehv-dhew", "“Fyrirgefið” (FIH-rih-geh-vihdh) to several people, or more formally"],
    "greetings.please": ["Vinsamlegast", "VIHN-sahm-leh-gahst", "“Gjörðu svo vel” (GYUR-dhew svoh VEHL) means “here you are” and “please, go ahead”"],
    "greetings.nice-to-meet-you": ["Gaman að kynnast þér", "GAH-mahn ahdh KIHN-nahst THYEHR"],
    "greetings.my-name-is": ["Ég heiti ___", "yehg HAY-tih ___"],
    "greetings.dont-understand": ["Ég skil ekki", "yehg SKIHL EHK-kih"],
    "greetings.speak-english": ["Talar þú ensku?", "TAH-lahr thoo EHNS-kew"],
    "greetings.dont-speak-language": ["Ég tala litla íslensku", "yehg TAH-lah LIH-tlah EEST-lehns-kew", "Literally “I speak little Icelandic”, the natural way to say it"],
    "greetings.how-are-you": ["Hvernig hefurðu það?", "KVEHR-nihk HEH-vewr-dhew thahdh"],

    // Getting Around
    "getting-around.where-is": ["Hvar er ___?", "KVAHR ehr ___"],
    "getting-around.station": ["Lestarstöð", "LEHS-tahr-sturdh", "Iceland has no railway; the word is used for stations abroad"],
    "getting-around.airport": ["Flugvöllur", "FLEWKH-vurt-lewr", "The main airport is “Keflavíkurflugvöllur” (KEHP-lah-vee-kewr-flewkh-vurt-lewr)"],
    "getting-around.bus-stop": ["Strætóstoppistöð", "STRYE-toh-stoh-pih-sturdh"],
    "getting-around.taxi": ["Leigubíll", "LAY-yew-beetl"],
    "getting-around.platform": ["Pallur", "PAHT-lewr", "Iceland has no railway, so the word is only needed abroad"],
    "getting-around.ticket": ["Miði", "MIH-dhih"],
    "getting-around.one-ticket": ["Einn miða, takk", "AYTN MIH-dhah TAHK"],
    "getting-around.train-to": ["Fer þessi lest til ___?", "FEHR THEHS-sih LEHST tihl ___"],
    "getting-around.exit": ["Útgangur", "OOT-gown-gewr"],
    "getting-around.entrance": ["Inngangur", "IHN-gown-gewr"],
    "getting-around.left": ["Vinstri", "VIHNS-trih"],
    "getting-around.right": ["Hægri", "HYE-rih"],
    "getting-around.straight-ahead": ["Beint áfram", "BAYNT OW-frahm"],
    "getting-around.far": ["Er það langt?", "ehr thahdh LOWNGT"],
    "getting-around.to-place": ["Til ___, takk", "tihl ___ TAHK"],

    // Dining
    "dining.how-many": ["Hversu mörg eruð þið?", "KVEHR-soo MURG EH-rewdh thihdh"],
    "dining.table-for": [
      "Borð fyrir ___",
      "BORDH FIH-rihr ___",
      "Say the number of people: “tvö” (two), “þrjú” (three), “fjögur” (four), “fimm” (five)",
    ],
    "dining.table-1": ["Borð fyrir einn", "BORDH FIH-rihr AYTN"],
    "dining.table-2": ["Borð fyrir tvö", "BORDH FIH-rihr TVUR"],
    "dining.table-3": ["Borð fyrir þrjú", "BORDH FIH-rihr THRYOO"],
    "dining.table-4": ["Borð fyrir fjögur", "BORDH FIH-rihr FYUR-gewr"],
    "dining.eat-in": ["Borða hér", "BOR-dhah HYEHR"],
    "dining.take-out": ["Til að taka með", "tihl ahdh TAH-kah MEHDH"],
    "dining.menu": ["Matseðil, takk", "MAHT-seh-dhihl TAHK"],
    "dining.recommend": ["Hvað mælir þú með?", "KVAHDH MYE-lihr thoo MEHDH"],
    "dining.ill-have": ["Ég ætla að fá þetta", "yehg EYE-tlah ahdh FOW THEHT-tah"],
    "dining.one-more": ["Einn í viðbót, takk", "AYTN ee VIHDH-boht TAHK", "Ein for a feminine word, eitt for a neuter one; “aðra umferð” (AHDH-rah EWM-fehrdh) is “another round”"],
    "dining.same-again": ["Það sama, takk", "THAHDH SAH-mah TAHK"],
    "dining.delicious": ["Mjög gott", "MYURG GOHT"],
    "dining.cheers": ["Skál!", "SKOWL"],
    "dining.water": ["Vatn, takk", "VAHTN TAHK", "Tap water is safe, cold and free"],
    "dining.check": ["Reikninginn, takk", "RAYK-nihn-gihn TAHK"],
    "dining.english-menu": ["Er til matseðill á ensku?", "EHR TIHL MAHT-seh-dhihtl OW EHNS-kew"],
    "dining.allergy": ["Ég er með ofnæmi fyrir ___", "yehg ehr MEHDH OHP-nye-mih FIH-rihr ___"],
    "dining.vegetarian": ["Ég er grænmetisæta", "yehg ehr GRYEN-meh-tih-sye-tah"],
    "dining.hot": ["Heitt", "HAYT"],
    "dining.cold": ["Kalt", "KAHLT"],
    "dining.service-included": [
      "Er þjónusta innifalin?",
      "ehr THYOH-news-tah IHN-nih-fah-lihn",
      "Service is always included in the price in Iceland, and tipping is not expected",
    ],

    // Shopping
    "shopping.how-much": ["Hvað kostar þetta?", "KVAHDH KOHS-tahr THEHT-tah"],
    "shopping.just-looking": ["Ég er bara að skoða, takk", "yehg ehr BAH-rah ahdh SKOH-dhah TAHK"],
    "shopping.do-you-have": ["Eigið þið ___?", "AY-yihdh thihdh ___"],
    "shopping.ill-take-it": ["Ég tek þetta", "yehg TEHK THEHT-tah"],
    "shopping.pay-card": ["Get ég borgað með korti?", "geht yehg BOR-gahdh mehdh KOHR-tih"],
    "shopping.cash": ["Reiðufé", "RAY-dhew-fyeh"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Kvittun", "KVIHT-tewn"],
    "shopping.too-expensive": ["Of dýrt", "OHV DEERT"],
    "shopping.smaller-size": ["Eigið þið minni stærð?", "AY-yihdh thihdh MIHN-nih STYE-rdh"],
    "shopping.bigger-size": ["Eigið þið stærri stærð?", "AY-yihdh thihdh STYE-rih STYE-rdh"],
    "shopping.try-on": ["Má ég máta þetta?", "MOW yehg MOW-tah THEHT-tah"],

    // Hotel
    "hotel.reservation": ["Ég er með bókun", "yehg ehr MEHDH BOH-kewn"],
    "hotel.check-in": ["Innritun", "IHN-rih-tewn"],
    "hotel.check-out": ["Útritun", "OOT-rih-tewn"],
    "hotel.key": ["Lykill", "LIH-kihtl"],
    "hotel.luggage": ["Farangur", "FAH-rown-gewr"],
    "hotel.keep-luggage": ["Getið þið geymt farangurinn minn?", "GEH-tihdh thihdh GAYMT FAH-rown-gew-rihn MIHN"],
    "hotel.luggage-until": [
      "Getið þið geymt farangurinn minn til klukkan þrjú síðdegis?",
      "GEH-tihdh thihdh GAYMT FAH-rown-gew-rihn MIHN tihl KLEWK-kahn THRYOO SEEDH-deh-yihs",
    ],
    "hotel.breakfast": ["Er morgunmatur innifalinn?", "ehr MOR-gewn-mah-tewr IHN-nih-fah-lihn"],
    "hotel.towel": ["Handklæði", "HAHND-klye-dhih"],
    "hotel.wifi": ["Er wifi hér?", "ehr VIH-fih HYEHR"],
    "hotel.wifi-password": ["Hvað er lykilorðið á wifi?", "KVAHDH ehr LIH-kihl-or-dhihdh OW VIH-fih"],
    "hotel.checkout-time": ["Hvenær er útritun?", "KVEH-nyer ehr OOT-rih-tewn"],

    // Emergencies & Health
    "emergencies.help": ["Hjálp!", "HYOWLP"],
    "emergencies.ambulance": [
      "Hringið á sjúkrabíl",
      "HRIHN-gihdh ow SYOO-krah-beetl",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Hringið á lögregluna",
      "HRIHN-gihdh ow LUR-grehg-lew-nah",
      "The emergency number is 112 for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Ég þarf lækni", "yehg THAHRF LYE-knih"],
    "emergencies.sick": ["Ég er veikur", "yehg ehr VAY-kewr", "Veik if you are a woman (VAYK)"],
    "emergencies.hospital": ["Sjúkrahús", "SYOO-krah-hoos"],
    "emergencies.pharmacy": ["Apótek", "AH-poh-tehk"],
    "emergencies.hurts-here": ["Mig verkjar hér", "mihg VEHRK-yahr HYEHR"],
    "emergencies.lost": ["Ég er villtur", "yehg ehr VIHLT-ewr", "Villt if you are a woman (VIHLT)"],
    "emergencies.lost-passport": ["Ég hef týnt vegabréfinu mínu", "yehg hehv TEENT VEH-gah-bryeh-vih-new MEE-new"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Hvar er salernið?", "KVAHR ehr SAH-lehr-nihdh"],
    "everyday.take-photo": ["Má ég taka mynd?", "MOW yehg TAH-kah MIHND"],
    "everyday.is-ok": ["Er það í lagi?", "ehr thahdh ee LAH-yih"],
    "everyday.its-ok": ["Ekkert mál", "EHK-kehrt MOWL", "“Það er í lagi” (thahdh ehr ee LAH-yih) also means “it’s fine”"],
    "everyday.one-moment": ["Augnablik, takk", "UYG-nah-blihk TAHK"],
    "everyday.understood": ["Ég skil", "yehg SKIHL"],
    "everyday.slowly": ["Hægar, takk", "HYE-gahr TAHK"],
    "everyday.say-again": ["Geturðu endurtekið?", "GEH-tewr-dhew EHN-dewr-teh-kihdh"],
    "everyday.beautiful": ["Þetta er fallegt", "THEHT-tah ehr FAHT-lehkht"],
    "everyday.great": ["Frábært!", "FROW-byrt"],
    "everyday.no-smoking": ["Reykingar bannaðar", "RAY-kihn-gahr BAHN-nah-dhahr"],
    "everyday.what-time": ["Hvað er klukkan?", "KVAHDH ehr KLEWK-kahn"],
    "everyday.im-from": ["Ég er frá ___", "yehg ehr FROW ___"],

    // Numbers
    "numbers.0": ["núll", "NOOTL"],
    "numbers.1": ["einn", "AYTN", "Ein (AYN) for a feminine noun, eitt (AYT) for a neuter one"],
    "numbers.2": ["tveir", "TVAYR", "Tvær (TVYE-r) for a feminine noun, tvö (TVUR) for a neuter one"],
    "numbers.3": ["þrír", "THREER", "Þrjár (THRYOWR) for a feminine noun, þrjú (THRYOO) for a neuter one"],
    "numbers.4": ["fjórir", "FYOH-rihr", "Fjórar (FYOH-rahr) for a feminine noun, fjögur (FYUR-gewr) for a neuter one"],
    "numbers.5": ["fimm", "FIHM"],
    "numbers.6": ["sex", "SEHKS"],
    "numbers.7": ["sjö", "SYUR"],
    "numbers.8": ["átta", "OW-tah"],
    "numbers.9": ["níu", "NEE-ew"],
    "numbers.10": ["tíu", "TEE-ew"],
    "numbers.20": ["tuttugu", "TEWT-tew-gew"],
    "numbers.30": ["þrjátíu", "THRYOW-tee-ew"],
    "numbers.40": ["fjörutíu", "FYUR-ew-tee-ew"],
    "numbers.50": ["fimmtíu", "FIHM-tee-ew"],
    "numbers.100": ["hundrað", "HEWN-drahdh"],
    "numbers.1000": ["þúsund", "THOO-sewnd"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Bjór", "BYOHR"],
    "alcoholic-drinks.draft-beer": ["Bjór á krana", "BYOHR ow KRAH-nah"],
    "alcoholic-drinks.red-wine": ["Rauðvín", "RUYDH-veen"],
    "alcoholic-drinks.white-wine": ["Hvítvín", "KVEET-veen"],
    "alcoholic-drinks.sparkling-wine": ["Freyðivín", "FRAY-dhih-veen"],
    "alcoholic-drinks.whisky": ["Viskí", "VIHS-kee"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHT-kah"],
    "alcoholic-drinks.gin": ["Gin", "JIHN"],
    "alcoholic-drinks.rum": ["Romm", "ROHM"],
    "alcoholic-drinks.cocktail": ["Kokteill", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Með ís", "mehdh EES"],
    "alcoholic-drinks.no-ice": ["Án íss", "own EES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vatn", "VAHTN"],
    "non-alcoholic-drinks.sparkling-water": ["Sódavatn", "SOH-dah-vahtn"],
    "non-alcoholic-drinks.coffee": ["Kaffi", "KAHF-fih"],
    "non-alcoholic-drinks.tea": ["Te", "TEH"],
    "non-alcoholic-drinks.milk": ["Mjólk", "MYOHLK"],
    "non-alcoholic-drinks.orange-juice": ["Appelsínusafi", "AHP-pehl-see-new-sah-vih"],
    "non-alcoholic-drinks.apple-juice": ["Eplasafi", "EHP-lah-sah-vih"],
    "non-alcoholic-drinks.soda": ["Gosdrykkur", "GOHS-drihk-kewr"],
    "non-alcoholic-drinks.lemonade": ["Límonaði", "LEE-moh-nah-dhih"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word; in Icelandic it is always the first" },
    { symbol: "th  dh", meaning: "þ is the “th” of “thin”; ð is the “th” of “this”" },
    { symbol: "ow  oh  oo  ee", meaning: "á is “ow” as in “cow”; ó is “oh”; ú is “oo”; í and ý are “ee”" },
    { symbol: "eye  ye", meaning: "æ is the vowel of “eye”: “KYE-rahr” rhymes with “fire”, and “HYE-rih” starts like “high”" },
    { symbol: "ay  yeh  uy", meaning: "ei and ey are “ay”; é is “yeh”; au is “ur” gliding to “ee”, said fast" },
    { symbol: "ur  ew", meaning: "ö is “ur” as in British “fur” with no r; a short u is “ew”, “ee” with rounded lips" },
    { symbol: "ih  ah  eh  oh", meaning: "short i and y are “ih”, and a, e, o are short and pure" },
    { symbol: "tl  kv", meaning: "ll after a vowel is said “tl” (“KIH-kihtl” for lykill); hv is “kv”" },
    { symbol: "pp  tt  kk", meaning: "a doubled p, t or k (takk, ekki) is said with a puff of breath before it, which the respelling does not show" },
    { symbol: "r", meaning: "rolled, with a tap of the tongue" },
  ],
});
