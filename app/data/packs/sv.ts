// Swedish pack (sv-SE).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Swedes use "du" with everyone, so
// there is no polite/informal split to manage; "ni" is only for a group or, rarely,
// a stranger in a formal setting.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Swedish also has a pitch
// accent and long/short vowels that a respelling cannot show; the voice carries them.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const sv = definePack({
  lang: "sv",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hej", "HAY", "Also “Hejsan” (HAY-sahn). Formal: “God dag” (GOOD DAHG)"],
    "greetings.good-evening": ["God kväll", "GOOD KVEHL"],
    "greetings.good-night": ["God natt", "GOOD NAHT"],
    "greetings.goodbye": ["Hej då", "HAY DOH"],
    "greetings.see-you-later": ["Vi ses senare", "vee SAYS SAY-nah-reh"],
    "greetings.thank-you": ["Tack", "TAHK"],
    "greetings.thank-you-very-much": ["Tack så mycket", "tahk soh MEW-keh"],
    "greetings.youre-welcome": [
      "Varsågod",
      "VAH-shoh-good",
      "Also “Ingen orsak” (ING-en OOR-sahk). “Varsågod” is also what you say when handing something over",
    ],
    "greetings.yes": ["Ja", "YAH"],
    "greetings.no": ["Nej", "NAY"],
    "greetings.excuse-me": ["Ursäkta", "EWSH-ehk-tah"],
    "greetings.sorry": ["Förlåt", "fur-LOHT"],
    "greetings.please": ["Snälla", "SNEH-lah", "“Tack” after a request also works as “please”"],
    "greetings.nice-to-meet-you": ["Trevligt att träffas", "TRAYV-likt aht TREH-fahs"],
    "greetings.my-name-is": ["Jag heter ___", "yah HAY-tehr ___"],
    "greetings.dont-understand": ["Jag förstår inte", "yah fur-STOHR IN-teh"],
    "greetings.speak-english": ["Talar du engelska?", "TAH-lahr dew EHNG-ehl-skah"],
    "greetings.dont-speak-language": ["Jag talar inte bra svenska", "yah TAH-lahr IN-teh brah SVEHN-skah"],
    "greetings.how-are-you": ["Hur mår du?", "hewr MOHR dew"],

    // Getting Around
    "getting-around.where-is": ["Var är ___?", "vahr ehr ___"],
    "getting-around.station": ["Tågstationen", "TOHG-stah-shoh-nehn"],
    "getting-around.airport": ["Flygplatsen", "FLEWG-plaht-sehn"],
    "getting-around.bus-stop": ["Busshållplatsen", "BEWS-hohl-plaht-sehn"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["Perrongen", "peh-ROHNG-ehn"],
    "getting-around.ticket": ["Biljetten", "bil-YEH-tehn"],
    "getting-around.one-ticket": ["En biljett, tack", "ehn bil-YEHT tahk"],
    "getting-around.train-to": ["Går det här tåget till ___?", "gohr deh hehr TOH-geht til ___"],
    "getting-around.exit": ["Utgång", "EWT-gohng"],
    "getting-around.entrance": ["Ingång", "IN-gohng"],
    "getting-around.left": ["Vänster", "VEHN-stehr"],
    "getting-around.right": ["Höger", "HUR-gehr"],
    "getting-around.straight-ahead": ["Rakt fram", "RAHKT frahm"],
    "getting-around.far": ["Är det långt?", "ehr deh LOHNGT"],
    "getting-around.to-place": ["Till ___, tack", "til ___ tahk"],

    // Dining
    "dining.how-many": ["Hur många personer?", "hewr MOHNG-ah pehr-SOH-nehr"],
    "dining.table-for": ["Ett bord för ___ personer", "eht BOORD fur ___ pehr-SOH-nehr"],
    "dining.table-1": ["Ett bord för en person", "eht BOORD fur ehn pehr-SOHN"],
    "dining.table-2": ["Ett bord för två", "eht BOORD fur TVOH"],
    "dining.table-3": ["Ett bord för tre", "eht BOORD fur TRAY"],
    "dining.table-4": ["Ett bord för fyra", "eht BOORD fur FEW-rah"],
    "dining.eat-in": ["Äta här", "EH-tah HEHR"],
    "dining.take-out": ["Ta med", "TAH MAY"],
    "dining.menu": ["Menyn, tack", "meh-NEWN tahk"],
    "dining.recommend": ["Vad rekommenderar du?", "vah reh-koh-mehn-DAY-rahr dew"],
    "dining.ill-have": ["Jag tar det här", "yah TAHR deh HEHR"],
    "dining.one-more": ["En till, tack", "ehn TIL tahk"],
    "dining.same-again": ["Samma sak, tack", "SAH-mah SAHK tahk"],
    "dining.delicious": ["Jättegott", "YEH-teh-goht"],
    "dining.cheers": ["Skål!", "SKOHL"],
    "dining.water": ["Vatten, tack", "VAH-tehn tahk"],
    "dining.check": ["Notan, tack", "NOO-tahn tahk"],
    "dining.english-menu": ["Finns det en engelsk meny?", "fins deh ehn EHNG-ehlsk meh-NEW"],
    "dining.allergy": ["Jag är allergisk mot ___", "yah ehr ah-LEHR-gisk moot ___"],
    "dining.vegetarian": ["Jag är vegetarian", "yah ehr veh-geh-tah-ree-AHN"],
    "dining.hot": ["Varmt", "VAHRMT"],
    "dining.cold": ["Kallt", "KAHLT"],
    "dining.service-included": [
      "Ingår dricks?",
      "IN-gohr DRIKS",
      "Literally “Is the tip included?” Service is already in Swedish prices; a tip (“dricks”) is optional",
    ],

    // Shopping
    "shopping.how-much": ["Hur mycket kostar det?", "hewr MEW-keh KOH-stahr deh"],
    "shopping.just-looking": ["Jag tittar bara, tack", "yah TIT-tahr BAH-rah tahk"],
    "shopping.do-you-have": ["Har ni ___?", "hahr nee ___"],
    "shopping.ill-take-it": [
      "Jag tar den",
      "yah TAHR dehn",
      "“Det” instead of “den” for a neuter word (a “ett” word)",
    ],
    "shopping.pay-card": ["Kan jag betala med kort?", "kahn yah beh-TAH-lah may KOORT"],
    "shopping.cash": ["Kontanter", "kohn-TAHN-tehr"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Kvitto", "KVIT-toh"],
    "shopping.too-expensive": ["För dyrt", "fur DEWRT"],
    "shopping.smaller-size": ["Har ni en mindre storlek?", "hahr nee ehn MIN-dreh STOOR-layk"],
    "shopping.bigger-size": ["Har ni en större storlek?", "hahr nee ehn STUR-reh STOOR-layk"],
    "shopping.try-on": ["Kan jag prova den?", "kahn yah PROO-vah dehn"],

    // Hotel
    "hotel.reservation": ["Jag har en bokning", "yah hahr ehn BOOK-ning"],
    "hotel.check-in": ["Incheckning", "IN-chehk-ning"],
    "hotel.check-out": ["Utcheckning", "EWT-chehk-ning"],
    "hotel.key": ["Nyckeln", "NEW-kehln"],
    "hotel.luggage": ["Bagaget", "bah-GAH-sheht"],
    "hotel.keep-luggage": ["Kan ni förvara mitt bagage?", "kahn nee fur-VAH-rah mit bah-GAHSH"],
    "hotel.luggage-until": [
      "Kan ni förvara mitt bagage till klockan tre på eftermiddagen?",
      "kahn nee fur-VAH-rah mit bah-GAHSH til KLOH-kahn TRAY poh EHF-tehr-mid-dah-gehn",
    ],
    "hotel.breakfast": ["Ingår frukost?", "IN-gohr FREW-kohst"],
    "hotel.towel": ["En handduk", "ehn HAHND-dewk"],
    "hotel.wifi": ["Finns det wifi?", "fins deh VEE-fee"],
    "hotel.wifi-password": ["Vad är wifi-lösenordet?", "vah ehr VEE-fee LUR-sehn-oor-deht"],
    "hotel.checkout-time": ["När är utcheckningen?", "nehr ehr EWT-chehk-ning-ehn"],

    // Emergencies & Health
    "emergencies.help": ["Hjälp!", "YEHLP"],
    "emergencies.ambulance": [
      "Ring efter en ambulans",
      "RING EHF-tehr ehn ahm-bew-LAHNS",
      "The emergency number across Sweden and Europe is 112",
    ],
    "emergencies.police": ["Ring polisen", "RING poo-LEE-sehn"],
    "emergencies.doctor": ["Jag behöver en läkare", "yah beh-HUR-vehr ehn LEH-kah-reh"],
    "emergencies.sick": ["Jag är sjuk", "yah ehr SHEWK"],
    "emergencies.hospital": ["Sjukhuset", "SHEWK-hew-seht"],
    "emergencies.pharmacy": ["Apoteket", "ah-poo-TAY-keht"],
    "emergencies.hurts-here": ["Det gör ont här", "deh YUR OONT HEHR"],
    "emergencies.lost": ["Jag har gått vilse", "yah hahr goht VIL-seh"],
    "emergencies.lost-passport": ["Jag har tappat mitt pass", "yah hahr TAH-paht mit PAHS"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Var är toaletten?", "vahr ehr too-ah-LEH-tehn"],
    "everyday.take-photo": ["Får jag ta ett foto?", "fohr yah TAH eht FOO-too"],
    "everyday.is-ok": ["Är det okej?", "ehr deh oh-KAY"],
    "everyday.its-ok": ["Inga problem", "ING-ah proo-BLAYM"],
    "everyday.one-moment": ["Ett ögonblick, tack", "eht UR-gohn-blik tahk"],
    "everyday.understood": ["Jag förstår", "yah fur-STOHR"],
    "everyday.slowly": ["Långsammare, tack", "LOHNG-sah-mah-reh tahk"],
    "everyday.say-again": ["Kan du upprepa det?", "kahn dew EWP-pray-pah deh"],
    "everyday.beautiful": ["Det är vackert", "deh ehr VAH-kehrt"],
    "everyday.great": ["Fantastiskt!", "fahn-TAH-stiskt"],
    "everyday.no-smoking": ["Rökning förbjuden", "RURK-ning fur-BYEW-dehn"],
    "everyday.what-time": ["Hur mycket är klockan?", "hewr MEW-keh ehr KLOH-kahn"],
    "everyday.im-from": ["Jag kommer från ___", "yah KOH-mehr frohn ___"],

    // Numbers
    "numbers.0": ["noll", "NOHL"],
    "numbers.1": ["ett", "EHT"],
    "numbers.2": ["två", "TVOH"],
    "numbers.3": ["tre", "TRAY"],
    "numbers.4": ["fyra", "FEW-rah"],
    "numbers.5": ["fem", "FEHM"],
    "numbers.6": ["sex", "SEHKS"],
    "numbers.7": ["sju", "SHEW"],
    "numbers.8": ["åtta", "OH-tah"],
    "numbers.9": ["nio", "NEE-oo"],
    "numbers.10": ["tio", "TEE-oo"],
    "numbers.20": ["tjugo", "SHEW-goo"],
    "numbers.30": ["trettio", "TREH-tee"],
    "numbers.40": ["fyrtio", "FUR-tee"],
    "numbers.50": ["femtio", "FEHM-tee"],
    "numbers.100": ["hundra", "HUHN-drah"],
    "numbers.1000": ["tusen", "TEW-sehn"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["En öl", "ehn URL"],
    "alcoholic-drinks.draft-beer": ["En fatöl", "ehn FAHT-url"],
    "alcoholic-drinks.red-wine": ["Rött vin", "RURT VEEN"],
    "alcoholic-drinks.white-wine": ["Vitt vin", "VIT VEEN"],
    "alcoholic-drinks.sparkling-wine": ["Mousserande vin", "moo-SAY-rahn-deh VEEN"],
    "alcoholic-drinks.whisky": ["En whisky", "ehn VIS-kee"],
    "alcoholic-drinks.vodka": ["En vodka", "ehn VOHD-kah"],
    "alcoholic-drinks.gin": ["En gin", "ehn JIN"],
    "alcoholic-drinks.rum": ["En rom", "ehn ROOM"],
    "alcoholic-drinks.cocktail": ["En cocktail", "ehn KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Med is", "may EES"],
    "alcoholic-drinks.no-ice": ["Utan is", "EW-tahn EES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vatten", "VAH-tehn"],
    "non-alcoholic-drinks.sparkling-water": ["Kolsyrat vatten", "KOOL-sew-raht VAH-tehn"],
    "non-alcoholic-drinks.coffee": ["Ett kaffe", "eht KAH-feh"],
    "non-alcoholic-drinks.tea": ["Ett te", "eht TAY"],
    "non-alcoholic-drinks.milk": ["Mjölk", "MYURLK"],
    "non-alcoholic-drinks.orange-juice": ["Apelsinjuice", "ah-pehl-SEEN-yews"],
    "non-alcoholic-drinks.apple-juice": ["Äppeljuice", "EH-pehl-yews"],
    "non-alcoholic-drinks.soda": ["En läsk", "ehn LEHSK"],
    "non-alcoholic-drinks.lemonade": ["En lemonad", "ehn leh-moo-NAHD"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "ew", meaning: "Swedish y and u: say “ee” with tightly rounded lips (u is a little further back)" },
    { symbol: "ur", meaning: "ö: like “ur” in “fur”, without the r" },
    { symbol: "oh  oo", meaning: "å is “oh”; a long o is “oo” (bok, sko)" },
    { symbol: "eh  ay", meaning: "short e and ä are “eh”; a long e is “ay” with no glide" },
    { symbol: "sh", meaning: "sj, tj, and k before e, i, y, ä, ö: a soft hush, made further forward than English “sh”" },
    { symbol: "y", meaning: "as in “yes” (j, and g before e, i, y, ä, ö)" },
    { symbol: "ay  eye  ow", meaning: "ej, ai and au" },
    { symbol: "ng", meaning: "as in “sing”, never “ng-g”" },
    { symbol: "r", meaning: "a quick tap or roll of the tongue" },
  ],
});
