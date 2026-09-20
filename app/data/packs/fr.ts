// French pack (fr-FR, standard French).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form
// (vous); `detail` flags where a woman would change the wording.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS — in French, the last full
// syllable of the phrase. Nasal vowels are ahn / ohn / an / uhn.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const fr = definePack({
  lang: "fr",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Bonjour",
      "bohn-ZHOOR",
      "Also used for “good morning” and “good afternoon”",
    ],
    "greetings.good-evening": ["Bonsoir", "bohn-SWAHR"],
    "greetings.good-night": ["Bonne nuit", "bawn NWEE"],
    "greetings.goodbye": ["Au revoir", "oh ruh-VWAHR"],
    "greetings.see-you-later": ["À plus tard", "ah plew TAHR"],
    "greetings.thank-you": ["Merci", "mehr-SEE"],
    "greetings.thank-you-very-much": ["Merci beaucoup", "mehr-see boh-KOO"],
    "greetings.youre-welcome": [
      "Je vous en prie",
      "zhuh voo zahn PREE",
      "Casual: “De rien” (duh ree-AN)",
    ],
    "greetings.yes": ["Oui", "WEE"],
    "greetings.no": ["Non", "NOHN"],
    "greetings.excuse-me": ["Excusez-moi", "ehk-skew-zay MWAH"],
    "greetings.sorry": [
      "Je suis désolé",
      "zhuh swee day-zoh-LAY",
      "Désolée if you are a woman (sounds the same)",
    ],
    "greetings.please": ["S'il vous plaît", "seel voo PLEH"],
    "greetings.nice-to-meet-you": [
      "Enchanté",
      "ahn-shahn-TAY",
      "Enchantée if you are a woman (sounds the same)",
    ],
    "greetings.my-name-is": ["Je m'appelle ___", "zhuh mah-PEHL ___"],
    "greetings.dont-understand": ["Je ne comprends pas", "zhuh nuh kohn-prahn PAH"],
    "greetings.speak-english": ["Parlez-vous anglais?", "pahr-lay voo ahn-GLAY"],
    "greetings.dont-speak-language": [
      "Je ne parle pas bien français",
      "zhuh nuh pahrl pah byan frahn-SAY",
    ],
    "greetings.how-are-you": ["Comment allez-vous?", "kaw-mahn tah-lay VOO"],

    // Getting Around
    "getting-around.where-is": ["Où est ___?", "oo EH ___"],
    "getting-around.station": ["La gare", "lah GAHR"],
    "getting-around.airport": ["L'aéroport", "lah-ay-raw-PAWR"],
    "getting-around.bus-stop": ["L'arrêt de bus", "lah-reh duh BEWS"],
    "getting-around.taxi": ["Un taxi", "uhn tahk-SEE"],
    "getting-around.platform": ["Le quai", "luh KAY"],
    "getting-around.ticket": ["Un billet", "uhn bee-YAY"],
    "getting-around.one-ticket": [
      "Un billet, s'il vous plaît",
      "uhn bee-yay seel voo PLEH",
    ],
    "getting-around.train-to": ["Ce train va-t-il à ___?", "suh tran vah teel AH ___"],
    "getting-around.exit": ["Sortie", "sawr-TEE"],
    "getting-around.entrance": ["Entrée", "ahn-TRAY"],
    "getting-around.left": ["À gauche", "ah GOHSH"],
    "getting-around.right": ["À droite", "ah DRWAHT"],
    "getting-around.straight-ahead": ["Tout droit", "too DRWAH"],
    "getting-around.far": ["C'est loin?", "seh LWAN"],
    "getting-around.to-place": ["À ___, s'il vous plaît", "ah ___ seel voo PLEH"],

    // Dining
    "dining.how-many": ["Combien de personnes?", "kohn-byan duh pehr-SAWN"],
    "dining.table-for": [
      "Une table pour ___ personnes",
      "ewn tah-bluh poor ___ pehr-SAWN",
    ],
    "dining.table-1": ["Une table pour une personne", "ewn tah-bluh poor ewn pehr-SAWN"],
    "dining.table-2": ["Une table pour deux", "ewn tah-bluh poor DUH"],
    "dining.table-3": ["Une table pour trois", "ewn tah-bluh poor TRWAH"],
    "dining.table-4": ["Une table pour quatre", "ewn tah-bluh poor KAH-truh"],
    "dining.eat-in": ["Sur place", "sewr PLAHS"],
    "dining.take-out": ["À emporter", "ah ahn-pawr-TAY"],
    "dining.menu": ["La carte, s'il vous plaît", "lah kahrt seel voo PLEH"],
    "dining.recommend": ["Que me conseillez-vous?", "kuh muh kohn-say-yay VOO"],
    "dining.ill-have": ["Je prends ça", "zhuh prahn SAH"],
    "dining.one-more": ["Encore un, s'il vous plaît", "ahn-kawr uhn seel voo PLEH"],
    "dining.same-again": [
      "La même chose, s'il vous plaît",
      "lah mehm shohz seel voo PLEH",
    ],
    "dining.delicious": ["Délicieux", "day-lee-SYUH"],
    "dining.cheers": ["Santé!", "sahn-TAY"],
    "dining.water": ["De l'eau, s'il vous plaît", "duh loh seel voo PLEH"],
    "dining.check": ["L'addition, s'il vous plaît", "lah-dee-syohn seel voo PLEH"],
    "dining.english-menu": [
      "Avez-vous une carte en anglais?",
      "ah-vay voo ewn kahrt ahn ahn-GLAY",
    ],
    "dining.allergy": ["Je suis allergique à ___", "zhuh swee zah-lehr-zheek AH ___"],
    "dining.vegetarian": [
      "Je suis végétarien",
      "zhuh swee vay-zhay-tah-ree-AN",
      "Végétarienne if you are a woman (vay-zhay-tah-ree-EHN)",
    ],
    "dining.hot": ["Chaud", "SHOH"],
    "dining.cold": ["Froid", "FRWAH"],
    "dining.service-included": [
      "Le service est compris?",
      "luh sehr-VEES eh kohn-PREE",
    ],

    // Shopping
    "shopping.how-much": ["Combien ça coûte?", "kohn-byan sah KOOT"],
    "shopping.just-looking": [
      "Je regarde seulement, merci",
      "zhuh ruh-gahrd suhl-mahn mehr-SEE",
    ],
    "shopping.do-you-have": ["Avez-vous ___?", "ah-vay VOO ___"],
    "shopping.ill-take-it": ["Je le prends", "zhuh luh PRAHN"],
    "shopping.pay-card": ["Puis-je payer par carte?", "pwee zhuh pay-yay pahr KAHRT"],
    "shopping.cash": ["Espèces", "ehs-PEHS"],
    "shopping.tax-free": ["Détaxe", "day-TAHKS"],
    "shopping.receipt": ["Un reçu", "uhn ruh-SEW"],
    "shopping.too-expensive": ["C'est trop cher", "seh troh SHEHR"],
    "shopping.smaller-size": [
      "Avez-vous une taille plus petite?",
      "ah-vay voo ewn tie plew puh-TEET",
    ],
    "shopping.bigger-size": [
      "Avez-vous une taille plus grande?",
      "ah-vay voo ewn tie plew GRAHND",
    ],
    "shopping.try-on": ["Puis-je essayer ça?", "pwee zhuh eh-say-yay SAH"],

    // Hotel
    "hotel.reservation": ["J'ai une réservation", "zhay ewn ray-zehr-vah-SYOHN"],
    "hotel.check-in": ["Enregistrement", "ahn-ruh-zhees-truh-MAHN"],
    "hotel.check-out": ["Départ", "day-PAHR", "Also written “check-out” on signs"],
    "hotel.key": ["La clé", "lah KLAY"],
    "hotel.luggage": ["Les bagages", "lay bah-GAHZH"],
    "hotel.keep-luggage": [
      "Pouvez-vous garder mes bagages?",
      "poo-vay voo gahr-day may bah-GAHZH",
    ],
    "hotel.luggage-until": [
      "Pouvez-vous garder mes bagages jusqu'à quinze heures?",
      "poo-vay voo gahr-day may bah-gahzh zhews-kah kanz UHR",
      "French uses the 24-hour clock: 15 h is 3 pm",
    ],
    "hotel.breakfast": [
      "Le petit-déjeuner est-il compris?",
      "luh puh-tee day-zhuh-nay eh teel kohn-PREE",
    ],
    "hotel.towel": ["Une serviette", "ewn sehr-VYEHT"],
    "hotel.wifi": ["Y a-t-il du Wi-Fi?", "ee ah teel dew wee-FEE"],
    "hotel.wifi-password": [
      "Quel est le mot de passe du Wi-Fi?",
      "kehl eh luh moh duh pahs dew wee-FEE",
    ],
    "hotel.checkout-time": [
      "À quelle heure faut-il libérer la chambre?",
      "ah kehl uhr foh teel lee-bay-ray lah SHAHN-bruh",
    ],

    // Emergencies & Health
    "emergencies.help": ["Au secours!", "oh suh-KOOR"],
    "emergencies.ambulance": ["Appelez une ambulance", "ah-play ewn ahn-bew-LAHNS"],
    "emergencies.police": ["Appelez la police", "ah-play lah paw-LEES"],
    "emergencies.doctor": ["J'ai besoin d'un médecin", "zhay buh-zwan duhn mayd-SAN"],
    "emergencies.sick": ["Je suis malade", "zhuh swee mah-LAHD"],
    "emergencies.hospital": ["L'hôpital", "loh-pee-TAHL"],
    "emergencies.pharmacy": ["La pharmacie", "lah fahr-mah-SEE"],
    "emergencies.hurts-here": ["J'ai mal ici", "zhay mahl ee-SEE"],
    "emergencies.lost": [
      "Je suis perdu",
      "zhuh swee pehr-DEW",
      "Perdue if you are a woman (sounds the same)",
    ],
    "emergencies.lost-passport": ["J'ai perdu mon passeport", "zhay pehr-dew mohn pahs-PAWR"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Où sont les toilettes?", "oo sohn lay twah-LEHT"],
    "everyday.take-photo": ["Puis-je prendre une photo?", "pwee zhuh prahn-druh ewn faw-TOH"],
    "everyday.is-ok": ["C'est bon?", "seh BOHN"],
    "everyday.its-ok": ["Pas de problème", "pah duh praw-BLEHM"],
    "everyday.one-moment": ["Un instant, s'il vous plaît", "uhn an-stahn seel voo PLEH"],
    "everyday.understood": [
      "J'ai compris",
      "zhay kohn-PREE",
      "“I got it”. The plain present-tense “I understand” is “Je comprends” (zhuh kohn-PRAHN)",
    ],
    "everyday.slowly": ["Plus lentement, s'il vous plaît", "plew lahnt-mahn seel voo PLEH"],
    "everyday.say-again": ["Pouvez-vous répéter?", "poo-vay voo ray-pay-TAY"],
    "everyday.beautiful": ["C'est très beau", "seh treh BOH"],
    "everyday.great": ["Super!", "sew-PEHR"],
    "everyday.no-smoking": ["Interdit de fumer", "an-tehr-dee duh few-MAY"],
    "everyday.what-time": ["Quelle heure est-il?", "kehl uhr eh TEEL"],
    "everyday.im-from": ["Je viens de ___", "zhuh vee-an DUH ___"],

    // Numbers
    "numbers.0": ["zéro", "zay-ROH"],
    "numbers.1": ["un", "UHN"],
    "numbers.2": ["deux", "DUH"],
    "numbers.3": ["trois", "TRWAH"],
    "numbers.4": ["quatre", "KAH-truh"],
    "numbers.5": ["cinq", "SANK"],
    "numbers.6": ["six", "SEES"],
    "numbers.7": ["sept", "SEHT"],
    "numbers.8": ["huit", "WEET"],
    "numbers.9": ["neuf", "NUHF"],
    "numbers.10": ["dix", "DEES"],
    "numbers.20": ["vingt", "VAN"],
    "numbers.30": ["trente", "TRAHNT"],
    "numbers.40": ["quarante", "kah-RAHNT"],
    "numbers.50": ["cinquante", "san-KAHNT"],
    "numbers.100": ["cent", "SAHN"],
    "numbers.1000": ["mille", "MEEL"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Une bière", "ewn BYEHR"],
    "alcoholic-drinks.draft-beer": [
      "Une bière pression",
      "ewn byehr preh-SYOHN",
      "A small one is “un demi” (uhn duh-MEE)",
    ],
    "alcoholic-drinks.red-wine": ["Du vin rouge", "dew van ROOZH"],
    "alcoholic-drinks.white-wine": ["Du vin blanc", "dew van BLAHN"],
    "alcoholic-drinks.sparkling-wine": ["Du vin mousseux", "dew van moo-SUH"],
    "alcoholic-drinks.whisky": ["Un whisky", "uhn wee-SKEE"],
    "alcoholic-drinks.vodka": ["Une vodka", "ewn vawd-KAH"],
    "alcoholic-drinks.gin": ["Un gin", "uhn JEEN"],
    "alcoholic-drinks.rum": ["Un rhum", "uhn RAWM"],
    "alcoholic-drinks.cocktail": ["Un cocktail", "uhn kawk-TEHL"],
    "alcoholic-drinks.with-ice": ["Avec des glaçons", "ah-vehk day glah-SOHN"],
    "alcoholic-drinks.no-ice": ["Sans glaçons", "sahn glah-SOHN"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["De l'eau", "duh LOH"],
    "non-alcoholic-drinks.sparkling-water": ["De l'eau gazeuse", "duh loh gah-ZUHZ"],
    "non-alcoholic-drinks.coffee": ["Un café", "uhn kah-FAY"],
    "non-alcoholic-drinks.tea": ["Un thé", "uhn TAY"],
    "non-alcoholic-drinks.milk": ["Du lait", "dew LEH"],
    "non-alcoholic-drinks.orange-juice": ["Un jus d'orange", "uhn zhew daw-RAHNZH"],
    "non-alcoholic-drinks.apple-juice": ["Un jus de pomme", "uhn zhew duh PAWM"],
    "non-alcoholic-drinks.soda": ["Un soda", "uhn saw-DAH"],
    "non-alcoholic-drinks.lemonade": [
      "Une limonade",
      "ewn lee-maw-NAHD",
      "In France this is a fizzy lemon soda; still lemonade is “un citron pressé” (uhn see-trohn preh-SAY)",
    ],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — in French, the last full syllable of the phrase" },
    { symbol: "ahn  ohn  an  uhn", meaning: "nasal vowels: let the sound go through your nose and don't say the n" },
    { symbol: "zh", meaning: "the s in “measure”" },
    { symbol: "ew", meaning: "say “ee” with your lips rounded as for “oo”" },
    { symbol: "uh", meaning: "like the a in “about” (also the vowel in “peu”)" },
    { symbol: "aw", meaning: "like the o in “more” — an open o" },
    { symbol: "ay  eh", meaning: "ay is “day” without the glide; eh is “bed”" },
    { symbol: "r", meaning: "a soft gargle at the back of the throat, not an English r" },
    { symbol: "ny", meaning: "like the ny in “canyon”" },
    { symbol: "-uh at the end", meaning: "(bruh, bluh) barely voiced — almost silent" },
  ],
});
