// Spanish pack (es-ES, the Spanish of Spain).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. It sits beside the Latin American
// pack (`es`) and differs where Spain does: vocabulary (billete, zumo, carta, caña,
// aseos, foto "hacer"), the perfect tense for things that just happened (me he
// perdido), and the sound of c and z, which is a "th" here (GRAH-thyahs) where
// Latin America says "s". Strangers get the polite form (usted); `detail` flags
// where a woman would change the wording. Younger people in Spain often switch to
// "tú" at once, but usted is never wrong for a visitor.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const esEs = definePack({
  lang: "es-es",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hola", "OH-lah"],
    "greetings.good-evening": [
      "Buenas tardes",
      "BWEH-nahs TAHR-dehs",
      "Used until about nine at night; after that say “buenas noches”",
    ],
    "greetings.good-night": ["Buenas noches", "BWEH-nahs NOH-chehs"],
    "greetings.goodbye": ["Adiós", "ah-DYOHS"],
    "greetings.see-you-later": ["Hasta luego", "AHS-tah LWEH-goh"],
    "greetings.thank-you": ["Gracias", "GRAH-thyahs"],
    "greetings.thank-you-very-much": ["Muchas gracias", "MOO-chahs GRAH-thyahs"],
    "greetings.youre-welcome": ["De nada", "deh NAH-dah"],
    "greetings.yes": ["Sí", "SEE"],
    "greetings.no": ["No", "NOH"],
    "greetings.excuse-me": ["Perdone", "pehr-DOH-neh", "“Disculpe” (dees-KOOL-peh) works too"],
    "greetings.sorry": ["Lo siento", "loh SYEHN-toh"],
    "greetings.please": ["Por favor", "pohr fah-BOHR"],
    "greetings.nice-to-meet-you": [
      "Encantado",
      "ehn-kahn-TAH-doh",
      "Encantada if you are a woman (ehn-kahn-TAH-dah). “Mucho gusto” (MOO-choh GOOS-toh) also works",
    ],
    "greetings.my-name-is": ["Me llamo ___", "meh YAH-moh ___"],
    "greetings.dont-understand": ["No entiendo", "noh ehn-TYEHN-doh"],
    "greetings.speak-english": ["¿Habla inglés?", "AH-blah een-GLEHS"],
    "greetings.dont-speak-language": [
      "No hablo bien español",
      "noh AH-bloh byehn ehs-pah-NYOHL",
      "In Spain also “castellano” (kahs-teh-YAH-noh)",
    ],
    "greetings.how-are-you": ["¿Cómo está usted?", "KOH-moh ehs-TAH oos-TEHD"],

    // Getting Around
    "getting-around.where-is": ["¿Dónde está ___?", "DOHN-deh ehs-TAH ___"],
    "getting-around.station": ["La estación", "lah ehs-tah-THYOHN"],
    "getting-around.airport": ["El aeropuerto", "ehl ah-eh-roh-PWEHR-toh"],
    "getting-around.bus-stop": ["La parada de autobús", "lah pah-RAH-dah deh ow-toh-BOOS"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["El andén", "ehl ahn-DEHN", "At big stations, look for “la vía” (lah BEE-ah) and its number"],
    "getting-around.ticket": ["El billete", "ehl bee-YEH-teh"],
    "getting-around.one-ticket": ["Un billete, por favor", "oon bee-YEH-teh pohr fah-BOHR"],
    "getting-around.train-to": ["¿Este tren va a ___?", "EHS-teh trehn bah ah ___"],
    "getting-around.exit": ["Salida", "sah-LEE-dah"],
    "getting-around.entrance": ["Entrada", "ehn-TRAH-dah"],
    "getting-around.left": ["A la izquierda", "ah lah eeth-KYEHR-dah"],
    "getting-around.right": ["A la derecha", "ah lah deh-REH-chah"],
    "getting-around.straight-ahead": ["Todo recto", "TOH-doh REHK-toh", "“Todo derecho” is also understood"],
    "getting-around.far": ["¿Está lejos?", "ehs-TAH LEH-khohs"],
    "getting-around.to-place": ["A ___, por favor", "ah ___ pohr fah-BOHR"],

    // Dining
    "dining.how-many": ["¿Cuántas personas?", "KWAHN-tahs pehr-SOH-nahs"],
    "dining.table-for": [
      "Una mesa para ___ personas",
      "OO-nah MEH-sah PAH-rah ___ pehr-SOH-nahs",
    ],
    "dining.table-1": [
      "Una mesa para una persona",
      "OO-nah MEH-sah PAH-rah OO-nah pehr-SOH-nah",
    ],
    "dining.table-2": ["Una mesa para dos", "OO-nah MEH-sah PAH-rah DOHS"],
    "dining.table-3": ["Una mesa para tres", "OO-nah MEH-sah PAH-rah TREHS"],
    "dining.table-4": ["Una mesa para cuatro", "OO-nah MEH-sah PAH-rah KWAH-troh"],
    "dining.eat-in": ["Para comer aquí", "PAH-rah koh-MEHR ah-KEE"],
    "dining.take-out": ["Para llevar", "PAH-rah yeh-BAHR"],
    "dining.menu": [
      "La carta, por favor",
      "lah KAHR-tah pohr fah-BOHR",
      "In Spain “el menú” is the fixed-price set meal (“menú del día”), not the menu",
    ],
    "dining.recommend": ["¿Qué me recomienda?", "keh meh reh-koh-MYEHN-dah"],
    "dining.ill-have": ["Voy a tomar esto", "boy ah toh-MAHR EHS-toh"],
    "dining.one-more": ["Otro, por favor", "OH-troh pohr fah-BOHR", "“Otra” for a feminine word, such as “otra cerveza”"],
    "dining.same-again": ["Lo mismo, por favor", "loh MEES-moh pohr fah-BOHR"],
    "dining.delicious": ["Muy rico", "mwee RREE-koh", "“Delicioso” (deh-lee-THYOH-soh) also works; “Riquísimo” is extra warm"],
    "dining.cheers": ["¡Salud!", "sah-LOOD"],
    "dining.water": ["Agua, por favor", "AH-gwah pohr fah-BOHR"],
    "dining.check": ["La cuenta, por favor", "lah KWEHN-tah pohr fah-BOHR"],
    "dining.english-menu": [
      "¿Tienen carta en inglés?",
      "TYEH-nehn KAHR-tah ehn een-GLEHS",
    ],
    "dining.allergy": [
      "Soy alérgico a ___",
      "soy ah-LEHR-khee-koh ah ___",
      "Alérgica if you are a woman (ah-LEHR-khee-kah)",
    ],
    "dining.vegetarian": [
      "Soy vegetariano",
      "soy beh-kheh-tah-RYAH-noh",
      "Vegetariana if you are a woman (beh-kheh-tah-RYAH-nah)",
    ],
    "dining.hot": ["Caliente", "kah-LYEHN-teh"],
    "dining.cold": ["Frío", "FREE-oh"],
    "dining.service-included": [
      "¿Está incluido el servicio?",
      "ehs-TAH een-kloo-EE-doh ehl sehr-BEE-thyoh",
      "Service is normally already in the price in Spain; a small tip is optional",
    ],

    // Shopping
    "shopping.how-much": ["¿Cuánto cuesta?", "KWAHN-toh KWEHS-tah"],
    "shopping.just-looking": [
      "Solo estoy mirando, gracias",
      "SOH-loh ehs-TOY mee-RAHN-doh GRAH-thyahs",
    ],
    "shopping.do-you-have": ["¿Tiene ___?", "TYEH-neh ___"],
    "shopping.ill-take-it": ["Me lo llevo", "meh loh YEH-boh"],
    "shopping.pay-card": [
      "¿Puedo pagar con tarjeta?",
      "PWEH-doh pah-GAHR kohn tahr-KHEH-tah",
    ],
    "shopping.cash": ["Efectivo", "eh-fehk-TEE-boh", "“En metálico” (ehn meh-TAH-lee-koh) is also common"],
    "shopping.tax-free": ["Libre de impuestos", "LEE-breh deh eem-PWEHS-tohs"],
    "shopping.receipt": ["El ticket", "ehl TEE-keht", "“La factura” (lah fahk-TOO-rah) is a full invoice"],
    "shopping.too-expensive": ["Es muy caro", "ehs mwee KAH-roh"],
    "shopping.smaller-size": [
      "¿Tiene una talla más pequeña?",
      "TYEH-neh OO-nah TAH-yah mahs peh-KEH-nyah",
    ],
    "shopping.bigger-size": [
      "¿Tiene una talla más grande?",
      "TYEH-neh OO-nah TAH-yah mahs GRAHN-deh",
    ],
    "shopping.try-on": ["¿Puedo probármelo?", "PWEH-doh proh-BAHR-meh-loh"],

    // Hotel
    "hotel.reservation": ["Tengo una reserva", "TEHN-goh OO-nah reh-SEHR-bah"],
    "hotel.check-in": ["Registro de entrada", "reh-KHEES-troh deh ehn-TRAH-dah", "Hotels also say “check-in”"],
    "hotel.check-out": ["Registro de salida", "reh-KHEES-troh deh sah-LEE-dah", "Hotels also say “check-out”"],
    "hotel.key": ["La llave", "lah YAH-beh"],
    "hotel.luggage": ["El equipaje", "ehl eh-kee-PAH-kheh"],
    "hotel.keep-luggage": [
      "¿Puede guardar mi equipaje?",
      "PWEH-deh gwahr-DAHR mee eh-kee-PAH-kheh",
    ],
    "hotel.luggage-until": [
      "¿Puede guardar mi equipaje hasta las tres de la tarde?",
      "PWEH-deh gwahr-DAHR mee eh-kee-PAH-kheh AHS-tah lahs trehs deh lah TAHR-deh",
    ],
    "hotel.breakfast": [
      "¿Está incluido el desayuno?",
      "ehs-TAH een-kloo-EE-doh ehl deh-sah-YOO-noh",
    ],
    "hotel.towel": ["Una toalla", "OO-nah toh-AH-yah"],
    "hotel.wifi": ["¿Hay wifi?", "eye WEE-fee"],
    "hotel.wifi-password": [
      "¿Cuál es la contraseña del wifi?",
      "kwahl ehs lah kohn-trah-SEH-nyah dehl WEE-fee",
    ],
    "hotel.checkout-time": [
      "¿A qué hora hay que dejar la habitación?",
      "ah keh OH-rah eye keh deh-KHAHR lah ah-bee-tah-THYOHN",
    ],

    // Emergencies & Health
    "emergencies.help": ["¡Ayuda!", "ah-YOO-dah", "“¡Socorro!” (soh-KOH-rroh) is the stronger cry"],
    "emergencies.ambulance": [
      "Llame a una ambulancia",
      "YAH-meh ah OO-nah ahm-boo-LAHN-thyah",
      "The emergency number across Spain and Europe is 112",
    ],
    "emergencies.police": ["Llame a la policía", "YAH-meh ah lah poh-lee-THEE-ah"],
    "emergencies.doctor": ["Necesito un médico", "neh-theh-SEE-toh oon MEH-dee-koh"],
    "emergencies.sick": [
      "Estoy enfermo",
      "ehs-TOY ehn-FEHR-moh",
      "Enferma if you are a woman (ehn-FEHR-mah)",
    ],
    "emergencies.hospital": ["El hospital", "ehl ohs-pee-TAHL"],
    "emergencies.pharmacy": ["La farmacia", "lah fahr-MAH-thyah"],
    "emergencies.hurts-here": ["Me duele aquí", "meh DWEH-leh ah-KEE"],
    "emergencies.lost": ["Me he perdido", "meh eh pehr-DEE-doh"],
    "emergencies.lost-passport": [
      "He perdido mi pasaporte",
      "eh pehr-DEE-doh mee pah-sah-POHR-teh",
      "Spain uses “he perdido” for something that has just happened; Latin America says “perdí”",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": [
      "¿Dónde están los aseos?",
      "DOHN-deh ehs-TAHN lohs ah-SEH-ohs",
      "“Los servicios” (lohs sehr-BEE-thyohs) and “el baño” are also understood",
    ],
    "everyday.take-photo": ["¿Puedo hacer una foto?", "PWEH-doh ah-THEHR OO-nah FOH-toh"],
    "everyday.is-ok": ["¿Está bien?", "ehs-TAH BYEHN"],
    "everyday.its-ok": ["No pasa nada", "noh PAH-sah NAH-dah"],
    "everyday.one-moment": ["Un momento, por favor", "oon moh-MEHN-toh pohr fah-BOHR"],
    "everyday.understood": ["Entiendo", "ehn-TYEHN-doh"],
    "everyday.slowly": ["Más despacio, por favor", "mahs dehs-PAH-thyoh pohr fah-BOHR"],
    "everyday.say-again": ["¿Puede repetir?", "PWEH-deh reh-peh-TEER"],
    "everyday.beautiful": [
      "Es precioso",
      "ehs preh-THYOH-soh",
      "Preciosa for a feminine word, such as “una vista preciosa”",
    ],
    "everyday.great": ["¡Genial!", "kheh-NYAHL"],
    "everyday.no-smoking": ["Prohibido fumar", "proh-ee-BEE-doh foo-MAHR"],
    "everyday.what-time": ["¿Qué hora es?", "keh OH-rah EHS"],
    "everyday.im-from": ["Soy de ___", "soy deh ___"],

    // Numbers
    "numbers.0": ["cero", "THEH-roh"],
    "numbers.1": ["uno", "OO-noh"],
    "numbers.2": ["dos", "DOHS"],
    "numbers.3": ["tres", "TREHS"],
    "numbers.4": ["cuatro", "KWAH-troh"],
    "numbers.5": ["cinco", "THEEN-koh"],
    "numbers.6": ["seis", "SAYS"],
    "numbers.7": ["siete", "SYEH-teh"],
    "numbers.8": ["ocho", "OH-choh"],
    "numbers.9": ["nueve", "NWEH-beh"],
    "numbers.10": ["diez", "DYEHTH"],
    "numbers.20": ["veinte", "BAYN-teh"],
    "numbers.30": ["treinta", "TRAYN-tah"],
    "numbers.40": ["cuarenta", "kwah-REHN-tah"],
    "numbers.50": ["cincuenta", "theen-KWEHN-tah"],
    "numbers.100": ["cien", "THYEHN"],
    "numbers.1000": ["mil", "MEEL"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Una cerveza", "OO-nah thehr-BEH-thah"],
    "alcoholic-drinks.draft-beer": [
      "Una caña",
      "OO-nah KAH-nyah",
      "A small glass of draught beer. “Una jarra” (OO-nah KHAH-rrah) is a big one",
    ],
    "alcoholic-drinks.red-wine": ["Vino tinto", "BEE-noh TEEN-toh"],
    "alcoholic-drinks.white-wine": ["Vino blanco", "BEE-noh BLAHN-koh"],
    "alcoholic-drinks.sparkling-wine": [
      "Cava",
      "KAH-bah",
      "Spanish sparkling wine. The general term is “vino espumoso” (BEE-noh ehs-poo-MOH-soh)",
    ],
    "alcoholic-drinks.whisky": ["Un whisky", "oon WEES-kee"],
    "alcoholic-drinks.vodka": ["Un vodka", "oon BOHD-kah"],
    "alcoholic-drinks.gin": ["Una ginebra", "OO-nah khee-NEH-brah"],
    "alcoholic-drinks.rum": ["Un ron", "oon RROHN"],
    "alcoholic-drinks.cocktail": ["Un cóctel", "oon KOHK-tehl"],
    "alcoholic-drinks.with-ice": ["Con hielo", "kohn YEH-loh"],
    "alcoholic-drinks.no-ice": ["Sin hielo", "seen YEH-loh"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Agua", "AH-gwah"],
    "non-alcoholic-drinks.sparkling-water": ["Agua con gas", "AH-gwah kohn GAHS"],
    "non-alcoholic-drinks.coffee": ["Un café", "oon kah-FEH"],
    "non-alcoholic-drinks.tea": ["Un té", "oon TEH"],
    "non-alcoholic-drinks.milk": ["Leche", "LEH-cheh"],
    "non-alcoholic-drinks.orange-juice": ["Zumo de naranja", "THOO-moh deh nah-RAHN-khah"],
    "non-alcoholic-drinks.apple-juice": ["Zumo de manzana", "THOO-moh deh mahn-THAH-nah"],
    "non-alcoholic-drinks.soda": ["Un refresco", "oon reh-FREHS-koh"],
    "non-alcoholic-drinks.lemonade": ["Una limonada", "OO-nah lee-moh-NAH-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "th", meaning: "Spain’s c before e or i, and z: like “th” in “think” (GRAH-thyahs). Latin America says “s”" },
    { symbol: "kh", meaning: "Scottish “loch” — Spanish j, and g before e or i" },
    { symbol: "rr", meaning: "a rolled r; a single r is one quick tap of the tongue" },
    { symbol: "ny", meaning: "like the ny in “canyon” (ñ)" },
    { symbol: "y", meaning: "as in “yes” (ll and y)" },
    { symbol: "b", meaning: "Spanish b and v are the same sound" },
    { symbol: "eye  ow  oy  ay", meaning: "the vowels of “eye”, “cow”, “boy” and “day” (ai, au, oy, ei)" },
    { symbol: "ah  eh  ee  oh  oo", meaning: "short, pure vowels — no glide, unlike English" },
    { symbol: "h", meaning: "Spanish h is silent, so it is never written here" },
  ],
});
