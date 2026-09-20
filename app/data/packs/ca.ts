// Catalan pack (ca-ES, Central Catalan as spoken in Catalonia).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "vostè"
// forms ("Parla anglès?", "Pot repetir?"); many Catalans would use "tu" with
// anyone, so `detail` gives the informal form only where it differs a lot.
// Adjectives and some past tenses carry gender, so the card is the masculine form
// and `detail` gives the feminine where a woman would change it. Words are
// Central Catalan (Barcelona); Valencian and Balearic differ in places.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). An unstressed a or e is
// "uh" and an unstressed o is "oo"; a final r is silent in speech and left out.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ca = definePack({
  lang: "ca",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hola", "OH-luh", "“Bon dia” (bohn DEE-uh) in the morning, “bona tarda” (BOH-nuh TAHR-duh) in the afternoon"],
    "greetings.good-evening": ["Bon vespre", "bohn BEHS-pruh", "“Bona tarda” (BOH-nuh TAHR-duh) is used until about dusk"],
    "greetings.good-night": ["Bona nit", "BOH-nuh NEET"],
    "greetings.goodbye": ["Adéu", "uh-DEH-oo", "“Fins aviat” (feens uh-vee-AHT) means “see you soon”"],
    "greetings.see-you-later": ["Fins després", "feens duhs-PRAYS"],
    "greetings.thank-you": ["Gràcies", "GRAH-see-uhs"],
    "greetings.thank-you-very-much": ["Moltes gràcies", "MOHL-tuhs GRAH-see-uhs"],
    "greetings.youre-welcome": ["De res", "duh RAYS"],
    "greetings.yes": ["Sí", "SEE"],
    "greetings.no": ["No", "NOH"],
    "greetings.excuse-me": ["Perdoni", "puhr-DOH-nee", "“Disculpi” (dees-KOOL-pee) is also used"],
    "greetings.sorry": ["Ho sento", "oo SEHN-too"],
    "greetings.please": ["Si us plau", "see oos PLOW", "“Per favor” (puhr fuh-VOH) is also common"],
    "greetings.nice-to-meet-you": ["Molt de gust", "MOHL duh GOOST", "“Encantat” (uhn-kuhn-TAHT) from a man, “encantada” from a woman, also works"],
    "greetings.my-name-is": ["Em dic ___", "uhm DEEK ___"],
    "greetings.dont-understand": ["No ho entenc", "noh oo uhn-TEHNK"],
    "greetings.speak-english": ["Parla anglès?", "PAHR-luh uhn-GLEHS", "Informal: “Parles anglès?” (PAHR-luhs uhn-GLEHS)"],
    "greetings.dont-speak-language": ["No parlo bé català", "noh PAHR-loo BAY kuh-tuh-LAH"],
    "greetings.how-are-you": ["Com està?", "kohm uhs-TAH", "Informal: “Com estàs?” (kohm uhs-TAHS)"],

    // Getting Around
    "getting-around.where-is": ["On és ___?", "OHN ehs ___"],
    "getting-around.station": ["Estació de tren", "uhs-tuh-see-OH duh TREHN"],
    "getting-around.airport": ["Aeroport", "uh-eh-roo-POHR"],
    "getting-around.bus-stop": ["Parada d'autobús", "puh-RAH-duh dow-too-BOOS"],
    "getting-around.taxi": ["Taxi", "TAHK-see"],
    "getting-around.platform": ["Andana", "uhn-DAH-nuh"],
    "getting-around.ticket": ["Bitllet", "bee-LYEHT"],
    "getting-around.one-ticket": ["Un bitllet, si us plau", "oon bee-LYEHT see oos PLOW"],
    "getting-around.train-to": ["Aquest tren va a ___?", "uh-KEHST TREHN vuh uh ___"],
    "getting-around.exit": ["Sortida", "soor-TEE-duh"],
    "getting-around.entrance": ["Entrada", "uhn-TRAH-duh"],
    "getting-around.left": ["Esquerra", "uhs-KEH-ruh"],
    "getting-around.right": ["Dreta", "DREH-tuh"],
    "getting-around.straight-ahead": ["Tot recte", "TOHT REHK-tuh"],
    "getting-around.far": ["És lluny?", "ehs LYOON"],
    "getting-around.to-place": ["A ___, si us plau", "uh ___ see oos PLOW"],

    // Dining
    "dining.how-many": ["Quantes persones?", "KWAHN-tuhs puhr-SOH-nuhs"],
    "dining.table-for": ["Una taula per a ___ persones", "OO-nuh TOW-luh puhr uh ___ puhr-SOH-nuhs"],
    "dining.table-1": ["Una taula per a una persona", "OO-nuh TOW-luh puhr uh OO-nuh puhr-SOH-nuh"],
    "dining.table-2": ["Una taula per a dues persones", "OO-nuh TOW-luh puhr uh DOO-uhs puhr-SOH-nuhs"],
    "dining.table-3": ["Una taula per a tres persones", "OO-nuh TOW-luh puhr uh TREHS puhr-SOH-nuhs"],
    "dining.table-4": ["Una taula per a quatre persones", "OO-nuh TOW-luh puhr uh KWAH-truh puhr-SOH-nuhs"],
    "dining.eat-in": ["Per menjar aquí", "puhr muhn-ZHAH uh-KEE"],
    "dining.take-out": ["Per emportar", "puhr uhm-poor-TAH"],
    "dining.menu": ["La carta, si us plau", "luh KAHR-tuh see oos PLOW"],
    "dining.recommend": ["Què recomana?", "KAY ruh-koo-MAH-nuh"],
    "dining.ill-have": ["Prendré això", "pruhn-DRAY uh-SHAW"],
    "dining.one-more": ["Un altre, si us plau", "oon AHL-truh see oos PLOW", "Una altra for a feminine word, such as “cervesa” (a beer)"],
    "dining.same-again": ["El mateix, si us plau", "uhl muh-TAYSH see oos PLOW"],
    "dining.delicious": ["Deliciós", "duh-lee-see-OHS", "Deliciosa for a feminine word (duh-lee-see-OH-zuh); “Boníssim” (boo-NEE-seem) means “very good”"],
    "dining.cheers": ["Salut!", "suh-LOOT", "“Xin-xin” (sheen-SHEEN) is a casual toast"],
    "dining.water": ["Aigua, si us plau", "AHY-gwuh see oos PLOW"],
    "dining.check": ["El compte, si us plau", "uhl KOHM-tuh see oos PLOW"],
    "dining.english-menu": ["Té la carta en anglès?", "TAY luh KAHR-tuh ehn uhn-GLEHS"],
    "dining.allergy": [
      "Sóc al·lèrgic a ___",
      "sohk uh-LEHR-zheek uh ___",
      "Al·lèrgica if you are a woman (uh-LEHR-zhee-kuh)",
    ],
    "dining.vegetarian": [
      "Sóc vegetarià",
      "sohk vuh-zhuh-tuh-ree-AH",
      "Vegetariana if you are a woman (vuh-zhuh-tuh-ree-AH-nuh)",
    ],
    "dining.hot": ["Calent", "kuh-LEHN", "Calenta for a feminine word (kuh-LEHN-tuh)"],
    "dining.cold": ["Fred", "FREHT", "Freda for a feminine word (FREH-duh)"],
    "dining.service-included": [
      "El servei està inclòs?",
      "uhl suhr-VAY uhs-TAH een-KLOHS",
      "Service is not normally added; a few coins or up to ten per cent is a usual tip",
    ],

    // Shopping
    "shopping.how-much": ["Quant costa?", "KWAHN KOHS-tuh"],
    "shopping.just-looking": ["Només miro, gràcies", "noo-MEHS MEE-roo GRAH-see-uhs"],
    "shopping.do-you-have": ["Té ___?", "TAY ___"],
    "shopping.ill-take-it": ["Me l'emporto", "muh luhm-POHR-too"],
    "shopping.pay-card": ["Puc pagar amb targeta?", "POOK puh-GAH uhm tuhr-ZHEH-tuh"],
    "shopping.cash": ["Efectiu", "uh-fuhk-TEE-oo"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Tiquet", "tee-KEHT"],
    "shopping.too-expensive": ["Massa car", "MAH-suh KAHR", "Massa cara for a feminine word"],
    "shopping.smaller-size": ["Té una talla més petita?", "TAY OO-nuh TAH-lyuh mehs puh-TEE-tuh"],
    "shopping.bigger-size": ["Té una talla més gran?", "TAY OO-nuh TAH-lyuh mehs GRAHN"],
    "shopping.try-on": ["Em puc emprovar això?", "uhm POOK uhm-proo-VAH uh-SHAW"],

    // Hotel
    "hotel.reservation": ["Tinc una reserva", "TEENK OO-nuh ruh-ZEHR-vuh"],
    "hotel.check-in": ["Check-in", "CHEHK-een"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["Clau", "KLOW"],
    "hotel.luggage": ["Equipatge", "uh-kee-PAH-juh"],
    "hotel.keep-luggage": ["Em pot guardar l'equipatge?", "uhm POHT gwuhr-DAH luh-kee-PAH-juh"],
    "hotel.luggage-until": [
      "Em pot guardar l'equipatge fins a les tres de la tarda?",
      "uhm POHT gwuhr-DAH luh-kee-PAH-juh feens uh luhs TREHS duh luh TAHR-duh",
    ],
    "hotel.breakfast": ["L'esmorzar està inclòs?", "luhz-moor-ZAH uhs-TAH een-KLOHS"],
    "hotel.towel": ["Tovallola", "too-vuh-LYOH-luh"],
    "hotel.wifi": ["Hi ha wifi?", "ee AH WEE-fee"],
    "hotel.wifi-password": ["Quina és la contrasenya del wifi?", "KEE-nuh ehs luh kohn-truh-SEH-nyuh duhl WEE-fee"],
    "hotel.checkout-time": ["A quina hora és el check-out?", "uh KEE-nuh OH-ruh ehs uhl CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Ajuda!", "uh-ZHOO-duh", "“Socors!” (soo-KOHRS) is also used"],
    "emergencies.ambulance": [
      "Truqui una ambulància",
      "TROO-kee OO-nuh uhm-boo-LAHN-see-uh",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Truqui a la policia",
      "TROO-kee uh luh poo-lee-SEE-uh",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Necessito un metge", "nuh-suh-SEE-too oon MEH-juh"],
    "emergencies.sick": ["Estic malalt", "uhs-TEEK muh-LAHL", "Malalta if you are a woman (muh-LAHL-tuh)"],
    "emergencies.hospital": ["Hospital", "oos-pee-TAHL"],
    "emergencies.pharmacy": ["Farmàcia", "fuhr-MAH-see-uh"],
    "emergencies.hurts-here": ["Em fa mal aquí", "ehm FAH MAHL uh-KEE"],
    "emergencies.lost": ["M'he perdut", "muh puhr-DOOT", "Perduda if you are a woman (puhr-DOO-duh)"],
    "emergencies.lost-passport": ["He perdut el passaport", "uh puhr-DOOT uhl puh-suh-POHR"],

    // Useful Everyday Phrases
    "everyday.restroom": ["On són els serveis?", "OHN sohn uhls suhr-VAYS", "“Els lavabos” (uhls luh-VAH-boos) is also common"],
    "everyday.take-photo": ["Puc fer una foto?", "POOK FAY OO-nuh FOH-too"],
    "everyday.is-ok": ["Està bé?", "uhs-TAH BAY"],
    "everyday.its-ok": ["No passa res", "noh PAH-suh RAYS"],
    "everyday.one-moment": ["Un moment, si us plau", "oon moo-MEHN see oos PLOW"],
    "everyday.understood": ["Ho entenc", "oo uhn-TEHNK"],
    "everyday.slowly": ["Més a poc a poc, si us plau", "mehs uh POHK uh POHK see oos PLOW"],
    "everyday.say-again": ["Ho pot repetir?", "oo POHT ruh-puh-TEE"],
    "everyday.beautiful": ["És preciós", "ehs pruh-see-OHS", "Preciosa for a feminine word (pruh-see-OH-zuh)"],
    "everyday.great": ["Genial!", "zhuh-nee-AHL"],
    "everyday.no-smoking": ["Prohibit fumar", "proo-ee-BEET foo-MAH"],
    "everyday.what-time": ["Quina hora és?", "KEE-nuh OH-ruh EHS"],
    "everyday.im-from": ["Sóc de ___", "sohk duh ___"],

    // Numbers
    "numbers.0": ["zero", "ZEH-roo"],
    "numbers.1": ["un", "OON", "Una (OO-nuh) before a feminine noun; “u” (OO) when counting"],
    "numbers.2": ["dos", "DOHS", "Dues (DOO-uhs) before a feminine noun"],
    "numbers.3": ["tres", "TREHS"],
    "numbers.4": ["quatre", "KWAH-truh"],
    "numbers.5": ["cinc", "SEENK"],
    "numbers.6": ["sis", "SEES"],
    "numbers.7": ["set", "SEHT"],
    "numbers.8": ["vuit", "VOOYT"],
    "numbers.9": ["nou", "NOH-oo"],
    "numbers.10": ["deu", "DEH-oo"],
    "numbers.20": ["vint", "VEEN"],
    "numbers.30": ["trenta", "TREHN-tuh"],
    "numbers.40": ["quaranta", "kwuh-RAHN-tuh"],
    "numbers.50": ["cinquanta", "seen-KWAHN-tuh"],
    "numbers.100": ["cent", "SEHN"],
    "numbers.1000": ["mil", "MEEL"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Cervesa", "suhr-VEH-zuh"],
    "alcoholic-drinks.draft-beer": ["Cervesa de barril", "suhr-VEH-zuh duh buh-REEL", "“Una canya” (OO-nuh KAH-nyuh) is a small glass of draught beer"],
    "alcoholic-drinks.red-wine": ["Vi negre", "vee NEH-gruh"],
    "alcoholic-drinks.white-wine": ["Vi blanc", "vee BLAHNK"],
    "alcoholic-drinks.sparkling-wine": ["Cava", "KAH-vuh", "Catalonia’s own sparkling wine; “vi escumós” (vee uhs-koo-MOHS) is the general term"],
    "alcoholic-drinks.whisky": ["Whisky", "WEES-kee"],
    "alcoholic-drinks.vodka": ["Vodka", "VOHD-kuh"],
    "alcoholic-drinks.gin": ["Ginebra", "zhee-NEH-bruh"],
    "alcoholic-drinks.rum": ["Rom", "ROHM"],
    "alcoholic-drinks.cocktail": ["Còctel", "KOHK-tuhl"],
    "alcoholic-drinks.with-ice": ["Amb gel", "uhm ZHEHL"],
    "alcoholic-drinks.no-ice": ["Sense gel", "SEHN-suh ZHEHL"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Aigua", "AHY-gwuh"],
    "non-alcoholic-drinks.sparkling-water": ["Aigua amb gas", "AHY-gwuh uhm GAHS", "Still water is “aigua sense gas” (AHY-gwuh SEHN-suh GAHS)"],
    "non-alcoholic-drinks.coffee": ["Cafè", "kuh-FEH"],
    "non-alcoholic-drinks.tea": ["Te", "TEH"],
    "non-alcoholic-drinks.milk": ["Llet", "LYEHT"],
    "non-alcoholic-drinks.orange-juice": ["Suc de taronja", "SOOK duh tuh-ROHN-zhuh"],
    "non-alcoholic-drinks.apple-juice": ["Suc de poma", "SOOK duh POH-muh"],
    "non-alcoholic-drinks.soda": ["Refresc", "ruh-FREHSK"],
    "non-alcoholic-drinks.lemonade": ["Llimonada", "lyee-moo-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "uh  oo", meaning: "Catalan reduces its unstressed vowels: an unstressed a or e is “uh” and an unstressed o is “oo”" },
    { symbol: "eh  ay", meaning: "è is “eh” as in “bed”; é is a closed “ay” as in “say”" },
    { symbol: "ly  ny", meaning: "ll is ly as in “million”; ny is ny as in “canyon”" },
    { symbol: "sh  zh  ch", meaning: "x is “sh”; j and g before e or i are “zh”; tx and a final -ig are “ch”" },
    { symbol: "z", meaning: "s between two vowels is a “z”: “preciosa” is pruh-see-OH-zuh; ss and ç are “s”" },
    { symbol: "-r dropped", meaning: "a final r is silent in speech and left out: menjar is muhn-ZHAH" },
    { symbol: "ow  ahy  oy  eh-oo", meaning: "au (“ow” as in “cow”), ai (“eye”), oi (“boy”) and eu (“eh” then “oo”)" },
    { symbol: "l·l", meaning: "the middle dot in al·lèrgic marks a double l, said as one long l" },
  ],
});
