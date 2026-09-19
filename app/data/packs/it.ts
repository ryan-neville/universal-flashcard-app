// Italian pack (it-IT).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form
// (Lei); `detail` flags where a woman would change the wording.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Doubled consonants are
// written doubled, because Italian holds them.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const it = definePack({
  lang: "it",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Buongiorno", "bwohn-JOHR-noh", "Casual: “Ciao” (CHOW)"],
    "greetings.good-evening": ["Buonasera", "bwoh-nah-SEH-rah"],
    "greetings.good-night": ["Buonanotte", "bwoh-nah-NOHT-teh"],
    "greetings.goodbye": ["Arrivederci", "ahr-ree-veh-DEHR-chee"],
    "greetings.see-you-later": ["A dopo", "ah DOH-poh"],
    "greetings.thank-you": ["Grazie", "GRAHT-syeh"],
    "greetings.thank-you-very-much": ["Grazie mille", "GRAHT-syeh MEEL-leh"],
    "greetings.youre-welcome": ["Prego", "PREH-goh"],
    "greetings.yes": ["Sì", "SEE"],
    "greetings.no": ["No", "NOH"],
    "greetings.excuse-me": ["Mi scusi", "mee SKOO-zee"],
    "greetings.sorry": ["Mi dispiace", "mee dees-PYAH-cheh"],
    "greetings.please": ["Per favore", "pehr fah-VOH-reh"],
    "greetings.nice-to-meet-you": ["Piacere", "pyah-CHEH-reh"],
    "greetings.my-name-is": ["Mi chiamo ___", "mee KYAH-moh ___"],
    "greetings.dont-understand": ["Non capisco", "nohn kah-PEES-koh"],
    "greetings.speak-english": ["Parla inglese?", "PAHR-lah een-GLEH-zeh"],
    "greetings.dont-speak-language": [
      "Non parlo bene l'italiano",
      "nohn PAHR-loh BEH-neh lee-tah-LYAH-noh",
    ],
    "greetings.how-are-you": ["Come sta?", "KOH-meh STAH"],

    // Getting Around
    "getting-around.where-is": ["Dov'è ___?", "doh-VEH ___"],
    "getting-around.station": ["La stazione", "lah staht-SYOH-neh"],
    "getting-around.airport": ["L'aeroporto", "lah-eh-roh-POHR-toh"],
    "getting-around.bus-stop": ["La fermata dell'autobus", "lah fehr-MAH-tah dehl-LOW-toh-boos"],
    "getting-around.taxi": ["Il taxi", "eel TAHK-see"],
    "getting-around.platform": ["Il binario", "eel bee-NAH-ryoh"],
    "getting-around.ticket": ["Il biglietto", "eel bee-LYEHT-toh"],
    "getting-around.one-ticket": ["Un biglietto, per favore", "oon bee-LYEHT-toh pehr fah-VOH-reh"],
    "getting-around.train-to": ["Questo treno va a ___?", "KWEHS-toh TREH-noh vah ah ___"],
    "getting-around.exit": ["Uscita", "oo-SHEE-tah"],
    "getting-around.entrance": ["Ingresso", "een-GREHS-soh"],
    "getting-around.left": ["A sinistra", "ah see-NEES-trah"],
    "getting-around.right": ["A destra", "ah DEHS-trah"],
    "getting-around.straight-ahead": ["Sempre dritto", "SEHM-preh DREET-toh"],
    "getting-around.far": ["È lontano?", "eh lohn-TAH-noh"],
    "getting-around.to-place": ["A ___, per favore", "ah ___ pehr fah-VOH-reh"],

    // Dining
    "dining.how-many": ["Quante persone?", "KWAHN-teh pehr-SOH-neh"],
    "dining.table-for": ["Un tavolo per ___ persone", "oon TAH-voh-loh pehr ___ pehr-SOH-neh"],
    "dining.table-1": ["Un tavolo per una persona", "oon TAH-voh-loh pehr OO-nah pehr-SOH-nah"],
    "dining.table-2": ["Un tavolo per due", "oon TAH-voh-loh pehr DOO-eh"],
    "dining.table-3": ["Un tavolo per tre", "oon TAH-voh-loh pehr TREH"],
    "dining.table-4": ["Un tavolo per quattro", "oon TAH-voh-loh pehr KWAHT-troh"],
    "dining.eat-in": ["Mangio qui", "MAHN-joh KWEE"],
    "dining.take-out": ["Da portare via", "dah pohr-TAH-reh VEE-ah"],
    "dining.menu": ["Il menù, per favore", "eel meh-NOO pehr fah-VOH-reh"],
    "dining.recommend": ["Cosa consiglia?", "KOH-zah kohn-SEE-lyah"],
    "dining.ill-have": ["Prendo questo", "PREHN-doh KWEHS-toh"],
    "dining.one-more": ["Un altro, per favore", "oon AHL-troh pehr fah-VOH-reh"],
    "dining.same-again": ["Lo stesso, per favore", "loh STEHS-soh pehr fah-VOH-reh"],
    "dining.delicious": ["Delizioso", "deh-leet-SYOH-zoh"],
    "dining.cheers": ["Salute!", "sah-LOO-teh"],
    "dining.water": ["Acqua, per favore", "AHK-kwah pehr fah-VOH-reh"],
    "dining.check": ["Il conto, per favore", "eel KOHN-toh pehr fah-VOH-reh"],
    "dining.english-menu": ["C'è un menù in inglese?", "cheh oon meh-NOO een een-GLEH-zeh"],
    "dining.allergy": [
      "Sono allergico a ___",
      "SOH-noh ahl-LEHR-jee-koh ah ___",
      "Allergica if you are a woman (ahl-LEHR-jee-kah)",
    ],
    "dining.vegetarian": [
      "Sono vegetariano",
      "SOH-noh veh-jeh-tah-RYAH-noh",
      "Vegetariana if you are a woman (veh-jeh-tah-RYAH-nah)",
    ],
    "dining.hot": ["Caldo", "KAHL-doh"],
    "dining.cold": ["Freddo", "FREHD-doh"],
    "dining.service-included": ["Il servizio è incluso?", "eel sehr-VEET-syoh eh een-KLOO-zoh"],

    // Shopping
    "shopping.how-much": ["Quanto costa?", "KWAHN-toh KOHS-tah"],
    "shopping.just-looking": [
      "Sto solo guardando, grazie",
      "stoh SOH-loh gwahr-DAHN-doh GRAHT-syeh",
    ],
    "shopping.do-you-have": ["Ha ___?", "AH ___"],
    "shopping.ill-take-it": ["Lo prendo", "loh PREHN-doh"],
    "shopping.pay-card": ["Posso pagare con la carta?", "POHS-soh pah-GAH-reh kohn lah KAHR-tah"],
    "shopping.cash": ["Contanti", "kohn-TAHN-tee"],
    "shopping.tax-free": ["Tax free", "taks FREE"],
    "shopping.receipt": ["Lo scontrino", "loh skohn-TREE-noh"],
    "shopping.too-expensive": ["È troppo caro", "eh TROHP-poh KAH-roh"],
    "shopping.smaller-size": [
      "Ha una taglia più piccola?",
      "ah OO-nah TAH-lyah pyoo PEEK-koh-lah",
    ],
    "shopping.bigger-size": ["Ha una taglia più grande?", "ah OO-nah TAH-lyah pyoo GRAHN-deh"],
    "shopping.try-on": ["Posso provarlo?", "POHS-soh proh-VAHR-loh"],

    // Hotel
    "hotel.reservation": ["Ho una prenotazione", "oh OO-nah preh-noh-taht-SYOH-neh"],
    "hotel.check-in": ["Check-in", "CHEHK-een"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["La chiave", "lah KYAH-veh"],
    "hotel.luggage": ["I bagagli", "ee bah-GAH-lyee"],
    "hotel.keep-luggage": ["Può tenere i miei bagagli?", "pwoh teh-NEH-reh ee myay bah-GAH-lyee"],
    "hotel.luggage-until": [
      "Può tenere i miei bagagli fino alle tre del pomeriggio?",
      "pwoh teh-NEH-reh ee myay bah-GAH-lyee FEE-noh AHL-leh treh dehl poh-meh-REED-joh",
    ],
    "hotel.breakfast": [
      "La colazione è inclusa?",
      "lah koh-laht-SYOH-neh eh een-KLOO-zah",
    ],
    "hotel.towel": ["Un asciugamano", "oon ah-shoo-gah-MAH-noh"],
    "hotel.wifi": ["C'è il wifi?", "cheh eel WEE-fee"],
    "hotel.wifi-password": [
      "Qual è la password del wifi?",
      "kwahl eh lah PAHS-wohrd dehl WEE-fee",
    ],
    "hotel.checkout-time": ["A che ora è il check-out?", "ah keh OH-rah eh eel CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Aiuto!", "ah-YOO-toh"],
    "emergencies.ambulance": ["Chiami un'ambulanza", "KYAH-mee oon-ahm-boo-LAHNT-sah"],
    "emergencies.police": ["Chiami la polizia", "KYAH-mee lah poh-leet-SEE-ah"],
    "emergencies.doctor": ["Ho bisogno di un medico", "oh bee-ZOH-nyoh dee oon MEH-dee-koh"],
    "emergencies.sick": ["Mi sento male", "mee SEHN-toh MAH-leh"],
    "emergencies.hospital": ["L'ospedale", "lohs-peh-DAH-leh"],
    "emergencies.pharmacy": ["La farmacia", "lah fahr-mah-CHEE-ah"],
    "emergencies.hurts-here": ["Mi fa male qui", "mee fah MAH-leh KWEE"],
    "emergencies.lost": [
      "Mi sono perso",
      "mee SOH-noh PEHR-soh",
      "Persa if you are a woman (PEHR-sah)",
    ],
    "emergencies.lost-passport": ["Ho perso il passaporto", "oh PEHR-soh eel pahs-sah-POHR-toh"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Dov'è il bagno?", "doh-VEH eel BAH-nyoh"],
    "everyday.take-photo": ["Posso fare una foto?", "POHS-soh FAH-reh OO-nah FOH-toh"],
    "everyday.is-ok": ["Va bene?", "vah BEH-neh"],
    "everyday.its-ok": ["Nessun problema", "nehs-SOON proh-BLEH-mah"],
    "everyday.one-moment": ["Un momento, per favore", "oon moh-MEHN-toh pehr fah-VOH-reh"],
    "everyday.understood": ["Ho capito", "oh kah-PEE-toh"],
    "everyday.slowly": ["Più lentamente, per favore", "pyoo lehn-tah-MEHN-teh pehr fah-VOH-reh"],
    "everyday.say-again": ["Può ripetere?", "pwoh ree-PEH-teh-reh"],
    "everyday.beautiful": ["È bellissimo", "eh behl-LEES-see-moh"],
    "everyday.great": ["Fantastico!", "fahn-TAHS-tee-koh"],
    "everyday.no-smoking": ["Vietato fumare", "vyeh-TAH-toh foo-MAH-reh"],
    "everyday.what-time": ["Che ore sono?", "keh OH-reh SOH-noh"],
    "everyday.im-from": ["Vengo da ___", "VEHN-goh dah ___"],

    // Numbers
    "numbers.0": ["zero", "DZEH-roh"],
    "numbers.1": ["uno", "OO-noh"],
    "numbers.2": ["due", "DOO-eh"],
    "numbers.3": ["tre", "TREH"],
    "numbers.4": ["quattro", "KWAHT-troh"],
    "numbers.5": ["cinque", "CHEEN-kweh"],
    "numbers.6": ["sei", "SAY"],
    "numbers.7": ["sette", "SEHT-teh"],
    "numbers.8": ["otto", "OHT-toh"],
    "numbers.9": ["nove", "NOH-veh"],
    "numbers.10": ["dieci", "DYEH-chee"],
    "numbers.20": ["venti", "VEHN-tee"],
    "numbers.30": ["trenta", "TREHN-tah"],
    "numbers.40": ["quaranta", "kwah-RAHN-tah"],
    "numbers.50": ["cinquanta", "cheen-KWAHN-tah"],
    "numbers.100": ["cento", "CHEHN-toh"],
    "numbers.1000": ["mille", "MEEL-leh"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Una birra", "OO-nah BEER-rah"],
    "alcoholic-drinks.draft-beer": ["Una birra alla spina", "OO-nah BEER-rah AHL-lah SPEE-nah"],
    "alcoholic-drinks.red-wine": ["Vino rosso", "VEE-noh ROHS-soh"],
    "alcoholic-drinks.white-wine": ["Vino bianco", "VEE-noh BYAHN-koh"],
    "alcoholic-drinks.sparkling-wine": ["Spumante", "spoo-MAHN-teh"],
    "alcoholic-drinks.whisky": ["Un whisky", "oon WEES-kee"],
    "alcoholic-drinks.vodka": ["Una vodka", "OO-nah VOHD-kah"],
    "alcoholic-drinks.gin": ["Un gin", "oon JEEN"],
    "alcoholic-drinks.rum": ["Un rum", "oon ROOM"],
    "alcoholic-drinks.cocktail": ["Un cocktail", "oon KOHK-tehl"],
    "alcoholic-drinks.with-ice": ["Con ghiaccio", "kohn GYAHT-choh"],
    "alcoholic-drinks.no-ice": ["Senza ghiaccio", "SEHNT-sah GYAHT-choh"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Acqua", "AHK-kwah"],
    "non-alcoholic-drinks.sparkling-water": ["Acqua frizzante", "AHK-kwah freet-SAHN-teh"],
    "non-alcoholic-drinks.coffee": ["Un caffè", "oon kahf-FEH"],
    "non-alcoholic-drinks.tea": ["Un tè", "oon TEH"],
    "non-alcoholic-drinks.milk": ["Latte", "LAHT-teh"],
    "non-alcoholic-drinks.orange-juice": ["Succo d'arancia", "SOOK-koh dah-RAHN-chah"],
    "non-alcoholic-drinks.apple-juice": ["Succo di mela", "SOOK-koh dee MEH-lah"],
    "non-alcoholic-drinks.soda": ["Una bibita gassata", "OO-nah bee-BEE-tah gahs-SAH-tah"],
    "non-alcoholic-drinks.lemonade": ["Una limonata", "OO-nah lee-moh-NAH-tah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "doubled letters", meaning: "hold a doubled consonant (tt, ll, zz) a beat longer: BEER-rah" },
    { symbol: "ch", meaning: "as in “church” (c before e or i)" },
    { symbol: "j", meaning: "as in “jam” (g before e or i)" },
    { symbol: "ny  ly", meaning: "gn is ny as in “canyon”; gli is ly as in “million”" },
    { symbol: "sh", meaning: "as in “ship” (sc before e or i)" },
    { symbol: "ts  dz", meaning: "z is ts as in “cats” or dz as in “adze”: GRAHT-syeh" },
    { symbol: "r", meaning: "a quick tap of the tongue; rr is rolled" },
    { symbol: "ah  eh  ee  oh  oo", meaning: "short, pure vowels — no glide, unlike English" },
    { symbol: "h", meaning: "Italian h is silent, so it is never written here" },
  ],
});
