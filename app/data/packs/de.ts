// German pack (de-DE, Standard German).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form (Sie);
// `detail` flags where a woman would change the wording and where Austria or
// Switzerland say something different.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const de = definePack({
  lang: "de",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Hallo",
      "HAH-loh",
      "Formal: “Guten Tag” (GOO-tun TAHK). In Bavaria and Austria “Grüß Gott”, in Switzerland “Grüezi”",
    ],
    "greetings.good-evening": ["Guten Abend", "GOO-tun AH-bunt"],
    "greetings.good-night": ["Gute Nacht", "GOO-tuh NAHKHT"],
    "greetings.goodbye": ["Auf Wiedersehen", "owf VEE-duh-zay-un"],
    "greetings.see-you-later": ["Bis später", "bis SHPAY-tuh"],
    "greetings.thank-you": ["Danke", "DAHN-kuh"],
    "greetings.thank-you-very-much": ["Vielen Dank", "FEE-lun DAHNK"],
    "greetings.youre-welcome": ["Bitte schön", "BIT-tuh SHURN"],
    "greetings.yes": ["Ja", "YAH"],
    "greetings.no": ["Nein", "NEYEN"],
    "greetings.excuse-me": ["Entschuldigung", "ent-SHOOL-dee-goong"],
    "greetings.sorry": ["Es tut mir leid", "es toot meer LEYET"],
    "greetings.please": ["Bitte", "BIT-tuh"],
    "greetings.nice-to-meet-you": ["Freut mich", "FROYT mikh", "Fuller: “Es freut mich, Sie kennenzulernen”"],
    "greetings.my-name-is": ["Ich heiße ___", "ikh HEYE-suh ___"],
    "greetings.dont-understand": ["Ich verstehe nicht", "ikh fehr-SHTAY-uh NIKHT"],
    "greetings.speak-english": ["Sprechen Sie Englisch?", "SHPREKH-un zee ENG-lish"],
    "greetings.dont-speak-language": [
      "Ich spreche nicht gut Deutsch",
      "ikh SHPREKH-uh nikht goot DOYTSH",
    ],
    "greetings.how-are-you": ["Wie geht es Ihnen?", "vee gayt es EE-nun"],

    // Getting Around
    "getting-around.where-is": ["Wo ist ___?", "voh ist ___"],
    "getting-around.station": ["Der Bahnhof", "dehr BAHN-hohf"],
    "getting-around.airport": ["Der Flughafen", "dehr FLOOK-hah-fun"],
    "getting-around.bus-stop": ["Die Bushaltestelle", "dee BOOS-hahl-tuh-shtel-luh"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["Das Gleis", "dahs GLEYES", "In Switzerland and Austria also “das Perron” / “der Bahnsteig”"],
    "getting-around.ticket": ["Die Fahrkarte", "dee FAHR-kahr-tuh"],
    "getting-around.one-ticket": ["Eine Fahrkarte, bitte", "EYE-nuh FAHR-kahr-tuh BIT-tuh"],
    "getting-around.train-to": ["Fährt dieser Zug nach ___?", "FAYRT DEE-zuh TSOOK nahkh ___"],
    "getting-around.exit": ["Ausgang", "OWS-gahng"],
    "getting-around.entrance": ["Eingang", "EYEN-gahng"],
    "getting-around.left": ["Links", "LINKS"],
    "getting-around.right": ["Rechts", "REKHTS"],
    "getting-around.straight-ahead": ["Geradeaus", "guh-RAH-duh-ows"],
    "getting-around.far": ["Ist es weit?", "ist es VEYET"],
    "getting-around.to-place": ["Zu ___, bitte", "tsoo ___ BIT-tuh"],

    // Dining
    "dining.how-many": ["Wie viele Personen?", "vee FEE-luh pehr-ZOH-nun"],
    "dining.table-for": ["Ein Tisch für ___ Personen", "eyen TISH fewr ___ pehr-ZOH-nun"],
    "dining.table-1": ["Ein Tisch für eine Person", "eyen TISH fewr EYE-nuh pehr-ZOHN"],
    "dining.table-2": ["Ein Tisch für zwei", "eyen TISH fewr TSVEYE"],
    "dining.table-3": ["Ein Tisch für drei", "eyen TISH fewr DREYE"],
    "dining.table-4": ["Ein Tisch für vier", "eyen TISH fewr FEER"],
    "dining.eat-in": ["Hier essen", "HEER ES-sun"],
    "dining.take-out": ["Zum Mitnehmen", "tsoom MIT-nay-mun"],
    "dining.menu": ["Die Speisekarte, bitte", "dee SHPEYE-zuh-kahr-tuh BIT-tuh"],
    "dining.recommend": ["Was empfehlen Sie?", "vahs emp-FAY-lun zee"],
    "dining.ill-have": ["Ich nehme das", "ikh NAY-muh dahs"],
    "dining.one-more": ["Noch eins, bitte", "nokh EYENS BIT-tuh"],
    "dining.same-again": ["Das Gleiche, bitte", "dahs GLEYE-khuh BIT-tuh"],
    "dining.delicious": ["Lecker", "LEK-uh"],
    "dining.cheers": ["Prost!", "PROHST"],
    "dining.water": ["Wasser, bitte", "VAHS-suh BIT-tuh"],
    "dining.check": [
      "Die Rechnung, bitte",
      "dee REKH-noong BIT-tuh",
      "“Zahlen, bitte” (TSAH-lun BIT-tuh) is just as common. You usually pay at the table, not at a till",
    ],
    "dining.english-menu": [
      "Gibt es eine englische Speisekarte?",
      "gipt es EYE-nuh ENG-lish-uh SHPEYE-zuh-kahr-tuh",
    ],
    "dining.allergy": ["Ich bin allergisch gegen ___", "ikh bin ah-LEHR-gish GAY-gun ___"],
    "dining.vegetarian": [
      "Ich bin Vegetarier",
      "ikh bin veh-geh-TAH-ree-uh",
      "Vegetarierin if you are a woman (veh-geh-TAH-ree-uh-rin)",
    ],
    "dining.hot": ["Heiß", "HEYES"],
    "dining.cold": ["Kalt", "KAHLT"],
    "dining.service-included": [
      "Ist die Bedienung inbegriffen?",
      "ist dee buh-DEE-noong IN-buh-grif-fun",
      "Service is normally already in the price. It is polite to round up as a tip (“Trinkgeld”, TRINK-gelt)",
    ],

    // Shopping
    "shopping.how-much": ["Was kostet das?", "vahs KOS-tut dahs"],
    "shopping.just-looking": ["Ich schaue nur, danke", "ikh SHOW-uh NOOR DAHN-kuh"],
    "shopping.do-you-have": ["Haben Sie ___?", "HAH-bun zee ___"],
    "shopping.ill-take-it": ["Ich nehme es", "ikh NAY-muh es"],
    "shopping.pay-card": ["Kann ich mit Karte zahlen?", "kahn ikh mit KAHR-tuh TSAH-lun"],
    "shopping.cash": ["Bargeld", "BAHR-gelt"],
    "shopping.tax-free": ["Steuerfrei", "SHTOY-uh-freye"],
    "shopping.receipt": [
      "Die Quittung",
      "dee KVIT-toong",
      "The till receipt is “der Kassenbon” (dehr KAH-sun-bohn)",
    ],
    "shopping.too-expensive": ["Das ist zu teuer", "dahs ist tsoo TOY-uh"],
    "shopping.smaller-size": [
      "Haben Sie eine kleinere Größe?",
      "HAH-bun zee EYE-nuh KLEYE-nuh-ruh GRUR-suh",
    ],
    "shopping.bigger-size": [
      "Haben Sie eine größere Größe?",
      "HAH-bun zee EYE-nuh GRUR-suh-ruh GRUR-suh",
    ],
    "shopping.try-on": ["Kann ich das anprobieren?", "kahn ikh dahs AHN-proh-bee-run"],

    // Hotel
    "hotel.reservation": [
      "Ich habe eine Reservierung",
      "ikh HAH-buh EYE-nuh reh-zehr-VEE-roong",
    ],
    "hotel.check-in": ["Einchecken", "EYEN-chek-un"],
    "hotel.check-out": ["Auschecken", "OWS-chek-un"],
    "hotel.key": ["Der Schlüssel", "dehr SHLEW-sul"],
    "hotel.luggage": ["Das Gepäck", "dahs guh-PEK"],
    "hotel.keep-luggage": [
      "Können Sie mein Gepäck aufbewahren?",
      "KUR-nun zee meyen guh-PEK OWF-buh-vah-run",
    ],
    "hotel.luggage-until": [
      "Können Sie mein Gepäck bis fünfzehn Uhr aufbewahren?",
      "KUR-nun zee meyen guh-PEK bis FEWNF-tsayn OOR OWF-buh-vah-run",
      "Germans say 24-hour time: “fünfzehn Uhr” is 3pm",
    ],
    "hotel.breakfast": [
      "Ist das Frühstück inbegriffen?",
      "ist dahs FREW-shtewk IN-buh-grif-fun",
    ],
    "hotel.towel": ["Ein Handtuch", "eyen HAHNT-tookh"],
    "hotel.wifi": ["Gibt es WLAN?", "gipt es VAY-lahn", "Also “WiFi” (VEE-fee)"],
    "hotel.wifi-password": [
      "Wie lautet das WLAN-Passwort?",
      "vee LOW-tut dahs VAY-lahn PAHS-vort",
    ],
    "hotel.checkout-time": ["Wann muss ich auschecken?", "vahn moos ikh OWS-chek-un"],

    // Emergencies & Health
    "emergencies.help": ["Hilfe!", "HIL-fuh"],
    "emergencies.ambulance": [
      "Rufen Sie einen Krankenwagen",
      "ROO-fun zee EYE-nun KRAHN-kun-vah-gun",
      "The emergency number across Europe is 112",
    ],
    "emergencies.police": ["Rufen Sie die Polizei", "ROO-fun zee dee poh-lee-TSEYE", "Police: 110 in Germany"],
    "emergencies.doctor": ["Ich brauche einen Arzt", "ikh BROW-khuh EYE-nun AHRTST"],
    "emergencies.sick": ["Ich bin krank", "ikh bin KRAHNK"],
    "emergencies.hospital": ["Das Krankenhaus", "dahs KRAHN-kun-hows"],
    "emergencies.pharmacy": ["Die Apotheke", "dee ah-poh-TAY-kuh"],
    "emergencies.hurts-here": ["Es tut hier weh", "es toot HEER vay"],
    "emergencies.lost": ["Ich habe mich verlaufen", "ikh HAH-buh mikh fehr-LOW-fun"],
    "emergencies.lost-passport": [
      "Ich habe meinen Reisepass verloren",
      "ikh HAH-buh MEYE-nun REYE-zuh-pahs fehr-LOH-run",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Wo ist die Toilette?", "voh ist dee toy-LET-tuh"],
    "everyday.take-photo": ["Darf ich ein Foto machen?", "dahrf ikh eyen FOH-toh MAH-khun"],
    "everyday.is-ok": ["Ist das in Ordnung?", "ist dahs in ORD-noong"],
    "everyday.its-ok": ["Kein Problem", "keyen proh-BLAYM"],
    "everyday.one-moment": ["Einen Moment, bitte", "EYE-nun moh-MENT BIT-tuh"],
    "everyday.understood": ["Ich verstehe", "ikh fehr-SHTAY-uh"],
    "everyday.slowly": ["Langsamer, bitte", "LAHNG-zah-muh BIT-tuh"],
    "everyday.say-again": ["Können Sie das wiederholen?", "KUR-nun zee dahs vee-duh-HOH-lun"],
    "everyday.beautiful": ["Es ist schön", "es ist SHURN"],
    "everyday.great": ["Toll!", "TOL"],
    "everyday.no-smoking": ["Rauchen verboten", "ROW-khun fehr-BOH-tun"],
    "everyday.what-time": ["Wie spät ist es?", "vee SHPAYT ist es"],
    "everyday.im-from": ["Ich komme aus ___", "ikh KOM-muh ows ___"],

    // Numbers
    "numbers.0": ["null", "NOOL"],
    "numbers.1": ["eins", "EYENS"],
    "numbers.2": ["zwei", "TSVEYE"],
    "numbers.3": ["drei", "DREYE"],
    "numbers.4": ["vier", "FEER"],
    "numbers.5": ["fünf", "FEWNF"],
    "numbers.6": ["sechs", "ZEKS"],
    "numbers.7": ["sieben", "ZEE-bun"],
    "numbers.8": ["acht", "AHKHT"],
    "numbers.9": ["neun", "NOYN"],
    "numbers.10": ["zehn", "TSAYN"],
    "numbers.20": ["zwanzig", "TSVAHN-tsikh"],
    "numbers.30": ["dreißig", "DREYE-tsikh"],
    "numbers.40": ["vierzig", "FEER-tsikh"],
    "numbers.50": ["fünfzig", "FEWNF-tsikh"],
    "numbers.100": ["hundert", "HOON-duhrt"],
    "numbers.1000": ["tausend", "TOW-zunt"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Ein Bier", "eyen BEER"],
    "alcoholic-drinks.draft-beer": ["Ein Bier vom Fass", "eyen BEER fom FAHS"],
    "alcoholic-drinks.red-wine": ["Rotwein", "ROHT-veyen"],
    "alcoholic-drinks.white-wine": ["Weißwein", "VEYES-veyen"],
    "alcoholic-drinks.sparkling-wine": ["Sekt", "ZEKT"],
    "alcoholic-drinks.whisky": ["Ein Whisky", "eyen VIS-kee"],
    "alcoholic-drinks.vodka": ["Ein Wodka", "eyen VOD-kah"],
    "alcoholic-drinks.gin": ["Ein Gin", "eyen JIN"],
    "alcoholic-drinks.rum": ["Ein Rum", "eyen ROOM"],
    "alcoholic-drinks.cocktail": ["Ein Cocktail", "eyen KOK-tayl"],
    "alcoholic-drinks.with-ice": ["Mit Eis", "mit EYES"],
    "alcoholic-drinks.no-ice": ["Ohne Eis", "OH-nuh EYES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Wasser", "VAHS-suh"],
    "non-alcoholic-drinks.sparkling-water": [
      "Wasser mit Kohlensäure",
      "VAHS-suh mit KOH-lun-zoy-ruh",
      "Still water is “ohne Kohlensäure” (OH-nuh KOH-lun-zoy-ruh)",
    ],
    "non-alcoholic-drinks.coffee": ["Ein Kaffee", "eyen KAH-fay"],
    "non-alcoholic-drinks.tea": ["Ein Tee", "eyen TAY"],
    "non-alcoholic-drinks.milk": ["Milch", "MILKH"],
    "non-alcoholic-drinks.orange-juice": ["Orangensaft", "oh-RAHN-zhun-zahft"],
    "non-alcoholic-drinks.apple-juice": ["Apfelsaft", "AHP-ful-zahft"],
    "non-alcoholic-drinks.soda": ["Ein Softdrink", "eyen SOFT-drink"],
    "non-alcoholic-drinks.lemonade": ["Eine Limonade", "EYE-nuh lee-moh-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "kh", meaning: "German ch: like Scottish “loch”, or softer, like a hissed “h” in “huge”, after e, i, ö, ü" },
    { symbol: "sh", meaning: "sch, and s before t or p at the start of a word (SHPAYT, SHTOY-uh)" },
    { symbol: "ts", meaning: "German z, as in “cats”" },
    { symbol: "z", meaning: "an s before a vowel is voiced, as in “zoo”" },
    { symbol: "v  f", meaning: "German w is “v”; German v is usually “f”" },
    { symbol: "ew", meaning: "ü: say “ee” with rounded lips" },
    { symbol: "ur", meaning: "ö: like “ur” in “fur”, without the r" },
    { symbol: "eye  ow  oy", meaning: "ei / ai, au, eu / äu" },
    { symbol: "uh", meaning: "the weak final -e, and -er: “DAHN-kuh”, “VAHS-suh”" },
    { symbol: "r", meaning: "made at the back of the throat, and almost vanishing after a vowel" },
  ],
});
