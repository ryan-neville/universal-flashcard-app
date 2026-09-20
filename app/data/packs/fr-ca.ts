// Québécois pack (fr-CA, the French spoken in Québec).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form
// (vous); `detail` flags where a woman would change the wording, and where the
// everyday Québec word is not the one a French phrasebook would give.
//
// It covers every catalogue card in Québec wording (bienvenue, arrêt d'autobus,
// liqueur, déjeuner for breakfast) and adds a "Local Life" group of decks that only
// make sense in Québec: everyday speech, getting by, and food.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS — in French, the last full
// syllable of the phrase. It also spells the one Québec sound an English speaker
// most needs to hear: t and d before ee / ew are said with a hiss (`ts`, `dz`), so
// "petite" is puh-TSEET and "du" is dzew.
//
// Row shape: [text, pronunciation, detail?].

import { definePack, type ExtraCard } from "./types.ts";

/** A card of a Local Life deck: id, English, text, respelling, optional note. */
const x = (
  id: string,
  english: string,
  text: string,
  pronunciation: string,
  detail?: string,
): ExtraCard => ({ id, english, text, pronunciation, ...(detail ? { detail } : {}) });

export const frCa = definePack({
  lang: "fr-ca",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Bonjour",
      "bohn-ZHOOR",
      "Also “good morning” and “good afternoon”. Casual: “Salut” or “Allô”. Shops in Montréal often say “Bonjour, hi!” — answer in either language",
    ],
    "greetings.good-evening": ["Bonsoir", "bohn-SWAHR"],
    "greetings.good-night": ["Bonne nuit", "bawn NWEE"],
    "greetings.goodbye": [
      "Au revoir",
      "oh ruh-VWAHR",
      "Casual: “Salut!” or “Bye!” (said the English way)",
    ],
    "greetings.see-you-later": [
      "À tantôt",
      "ah tahn-TOH",
      "Québec's “see you later”; “À la prochaine” (ah lah praw-SHEHN) is “see you next time”",
    ],
    "greetings.thank-you": ["Merci", "mehr-SEE"],
    "greetings.thank-you-very-much": [
      "Merci beaucoup",
      "mehr-see boh-KOO",
      "Casual: “Merci ben” (mehr-see BAN)",
    ],
    "greetings.youre-welcome": [
      "Bienvenue",
      "byan-vuh-NEW",
      "Québec's everyday reply to “merci”. “De rien” also works; “Je vous en prie” is formal",
    ],
    "greetings.yes": ["Oui", "WEE", "Casual: “ouais” (WAY)"],
    "greetings.no": ["Non", "NOHN"],
    "greetings.excuse-me": ["Excusez-moi", "ehk-skew-zay MWAH", "Also “Pardon”"],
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
    "greetings.my-name-is": [
      "Je m'appelle ___",
      "zhuh mah-PEHL ___",
      "Casual: “Moi, c'est …” (mwah SEH)",
    ],
    "greetings.dont-understand": ["Je ne comprends pas", "zhuh nuh kohn-prahn PAH"],
    "greetings.speak-english": ["Parlez-vous anglais?", "pahr-lay voo ahn-GLEH"],
    "greetings.dont-speak-language": [
      "Je ne parle pas bien français",
      "zhuh nuh pahrl pah byan frahn-SEH",
    ],
    "greetings.how-are-you": [
      "Comment ça va?",
      "kaw-mahn sah VAH",
      "Formal: “Comment allez-vous?”. A common answer is “Pas pire” (pah PEER) — not bad",
    ],

    // Getting Around
    "getting-around.where-is": ["Où est ___?", "oo EH ___"],
    "getting-around.station": [
      "La gare",
      "lah GAHR",
      "For buses it is “le terminus” (luh tehr-mee-NEWS)",
    ],
    "getting-around.airport": ["L'aéroport", "lah-ay-raw-PAWR"],
    "getting-around.bus-stop": ["L'arrêt d'autobus", "lah-reh doh-toh-BEWS"],
    "getting-around.taxi": ["Un taxi", "uhn tahk-SEE"],
    "getting-around.platform": ["Le quai", "luh KAY"],
    "getting-around.ticket": ["Un billet", "uhn bee-YEH"],
    "getting-around.one-ticket": [
      "Un billet, s'il vous plaît",
      "uhn bee-yeh seel voo PLEH",
    ],
    "getting-around.train-to": [
      "Est-ce que ce train va à ___?",
      "ehs kuh suh tran vah AH ___",
    ],
    "getting-around.exit": ["Sortie", "sawr-TSEE"],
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
    "dining.eat-in": [
      "Pour manger ici",
      "poor mahn-zhay ee-SEE",
      "“Sur place” is also understood",
    ],
    "dining.take-out": ["Pour emporter", "poor ahn-pawr-TAY"],
    "dining.menu": [
      "Le menu, s'il vous plaît",
      "luh muh-NEW seel voo PLEH",
      "In Québec “le menu” is the whole menu; “la carte” is more often the wine or drinks list",
    ],
    "dining.recommend": [
      "Qu'est-ce que vous recommandez?",
      "kehs kuh voo ruh-kaw-mahn-DAY",
    ],
    "dining.ill-have": ["Je vais prendre ça", "zhuh veh prahn-druh SAH"],
    "dining.one-more": ["Un autre, s'il vous plaît", "uhn oh-truh seel voo PLEH"],
    "dining.same-again": [
      "La même chose, s'il vous plaît",
      "lah mehm shohz seel voo PLEH",
    ],
    "dining.delicious": ["Délicieux", "day-lee-SYUH", "Casual: “C'est bon!” (seh BOHN)"],
    "dining.cheers": ["Santé!", "sahn-TAY"],
    "dining.water": [
      "De l'eau, s'il vous plaît",
      "duh loh seel voo PLEH",
      "A glass of tap water is “un verre d'eau” (uhn vehr DOH)",
    ],
    "dining.check": [
      "L'addition, s'il vous plaît",
      "lah-dee-syohn seel voo PLEH",
      "Also “la facture” (lah fahk-TEWR)",
    ],
    "dining.english-menu": [
      "Avez-vous un menu en anglais?",
      "ah-vay voo uhn muh-new ahn ahn-GLEH",
    ],
    "dining.allergy": ["Je suis allergique à ___", "zhuh swee zah-lehr-zheek AH ___"],
    "dining.vegetarian": [
      "Je suis végétarien",
      "zhuh swee vay-zhay-tah-ree-AN",
      "Végétarienne if you are a woman (vay-zhay-tah-ree-EHN)",
    ],
    "dining.hot": ["Chaud", "SHOH"],
    "dining.cold": ["Froid", "FRWAH", "Casual: “frette” (FREHT) — see Québécois Speech"],
    "dining.service-included": [
      "Est-ce que le service est inclus?",
      "ehs kuh luh sehr-vees eh tan-KLEW",
      "Usually not: the tip (“le pourboire”, luh poor-BWAHR) is left on top — 15 % of the bill before tax has long been the standard",
    ],

    // Shopping
    "shopping.how-much": [
      "C'est combien?",
      "seh kohn-BYAN",
      "Also “Combien ça coûte?” (kohn-byan sah KOOT)",
    ],
    "shopping.just-looking": [
      "Je regarde seulement, merci",
      "zhuh ruh-gahrd suhl-mahn mehr-SEE",
      "Casual: “Je regarde juste, merci”",
    ],
    "shopping.do-you-have": [
      "Est-ce que vous avez ___?",
      "ehs kuh voo zah-VAY ___",
    ],
    "shopping.ill-take-it": [
      "Je vais le prendre",
      "zhuh veh luh PRAHN-druh",
      "“Je le prends” (zhuh luh PRAHN) works too",
    ],
    "shopping.pay-card": [
      "Est-ce que je peux payer par carte?",
      "ehs kuh zhuh puh pay-yay pahr KAHRT",
      "At the till you will be asked “Débit ou crédit?” (day-BEE oo kray-DZEE)",
    ],
    "shopping.cash": [
      "Comptant",
      "kohn-TAHN",
      "Also “de l'argent comptant” (duh lahr-zhahn kohn-TAHN)",
    ],
    "shopping.tax-free": [
      "Sans taxes",
      "sahn TAHKS",
      "Prices in Québec are usually shown before tax; the two sales taxes (TPS and TVQ) are added at the till",
    ],
    "shopping.receipt": ["Un reçu", "uhn ruh-SEW"],
    "shopping.too-expensive": ["C'est trop cher", "seh troh SHEHR"],
    "shopping.smaller-size": [
      "Est-ce que vous avez une plus petite taille?",
      "ehs kuh voo zah-vay ewn plew puh-tseet TIE",
    ],
    "shopping.bigger-size": [
      "Est-ce que vous avez une plus grande taille?",
      "ehs kuh voo zah-vay ewn plew grahnd TIE",
    ],
    "shopping.try-on": [
      "Est-ce que je peux essayer ça?",
      "ehs kuh zhuh puh eh-say-yay SAH",
    ],

    // Hotel
    "hotel.reservation": ["J'ai une réservation", "zhay ewn ray-zehr-vah-SYOHN"],
    "hotel.check-in": ["Enregistrement", "ahn-ruh-zhees-truh-MAHN"],
    "hotel.check-out": ["Départ", "day-PAHR", "Also written “check-out” on signs"],
    "hotel.key": [
      "La clé",
      "lah KLAY",
      "A key card is “une carte-clé” (ewn kahrt-KLAY)",
    ],
    "hotel.luggage": ["Les bagages", "lay bah-GAHZH"],
    "hotel.keep-luggage": [
      "Est-ce que vous pouvez garder mes bagages?",
      "ehs kuh voo poo-vay gahr-day may bah-GAHZH",
    ],
    "hotel.luggage-until": [
      "Est-ce que vous pouvez garder mes bagages jusqu'à quinze heures?",
      "ehs kuh voo poo-vay gahr-day may bah-gahzh zhews-kah kanz UHR",
      "Times are written “15 h” in Québec; in speech “trois heures” (3 o'clock) is just as common",
    ],
    "hotel.breakfast": [
      "Est-ce que le déjeuner est inclus?",
      "ehs kuh luh day-zhuh-nay eh tan-KLEW",
      "In Québec “déjeuner” is breakfast, “dîner” is lunch and “souper” is dinner — each a meal earlier than in France",
    ],
    "hotel.towel": ["Une serviette", "ewn sehr-VYEHT"],
    "hotel.wifi": [
      "Est-ce qu'il y a du Wi-Fi?",
      "ehs keel ee ah dzew wee-FEE",
      "Many Québécois say it the English way (why-fye)",
    ],
    "hotel.wifi-password": [
      "Quel est le mot de passe du Wi-Fi?",
      "kehl eh luh moh duh pahs dzew wee-FEE",
    ],
    "hotel.checkout-time": [
      "À quelle heure doit-on quitter la chambre?",
      "ah kehl uhr dwah tohn kee-tay lah SHAHN-bruh",
    ],

    // Emergencies & Health
    "emergencies.help": ["Au secours!", "oh suh-KOOR", "Also “À l'aide!” (ah LEHD)"],
    "emergencies.ambulance": [
      "Appelez une ambulance",
      "ah-play ewn ahn-bew-LAHNS",
      "The emergency number in Canada is 9-1-1 (“neuf-un-un”, nuhf uhn UHN)",
    ],
    "emergencies.police": [
      "Appelez la police",
      "ah-play lah paw-LEES",
      "The emergency number in Canada is 9-1-1 (“neuf-un-un”, nuhf uhn UHN)",
    ],
    "emergencies.doctor": ["J'ai besoin d'un médecin", "zhay buh-zwan duhn mayd-SAN"],
    "emergencies.sick": ["Je suis malade", "zhuh swee mah-LAHD"],
    "emergencies.hospital": [
      "L'hôpital",
      "loh-pee-TAHL",
      "The emergency room is “l'urgence” (lewr-ZHAHNS)",
    ],
    "emergencies.pharmacy": ["La pharmacie", "lah fahr-mah-SEE"],
    "emergencies.hurts-here": ["J'ai mal ici", "zhay mahl ee-SEE"],
    "emergencies.lost": [
      "Je suis perdu",
      "zhuh swee pehr-DZEW",
      "Perdue if you are a woman (sounds the same)",
    ],
    "emergencies.lost-passport": [
      "J'ai perdu mon passeport",
      "zhay pehr-dzew mohn pahs-PAWR",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": [
      "Où est la salle de bain?",
      "oo eh lah sahl duh BAN",
      "“Les toilettes” works too; signs say “Toilettes”",
    ],
    "everyday.take-photo": [
      "Est-ce que je peux prendre une photo?",
      "ehs kuh zhuh puh prahn-druh ewn faw-TOH",
    ],
    "everyday.is-ok": [
      "C'est correct?",
      "seh kaw-REHKT",
      "In Québec “correct” means “okay” — where France would say “d'accord” or “ça va”",
    ],
    "everyday.its-ok": [
      "Pas de trouble",
      "pah duh TROO-bluh",
      "“Pas de problème” works too",
    ],
    "everyday.one-moment": [
      "Une minute, s'il vous plaît",
      "ewn mee-NEWT seel voo PLEH",
      "More formal: “Un instant, s'il vous plaît”",
    ],
    "everyday.understood": [
      "Je comprends",
      "zhuh kohn-PRAHN",
      "“J'ai compris” (zhay kohn-PREE) means “I got it”",
    ],
    "everyday.slowly": ["Plus lentement, s'il vous plaît", "plew lahnt-mahn seel voo PLEH"],
    "everyday.say-again": [
      "Pouvez-vous répéter ça?",
      "poo-vay voo ray-pay-tay SAH",
      "Casual: “Pardon?” or “Comment?”",
    ],
    "everyday.beautiful": ["C'est très beau", "seh treh BOH"],
    "everyday.great": [
      "Super!",
      "sew-PEHR",
      "“C'est le fun!” (seh luh FUHN) is the Québec “that's great”",
    ],
    "everyday.no-smoking": ["Défense de fumer", "day-fahns duh few-MAY"],
    "everyday.what-time": [
      "Quelle heure est-il?",
      "kehl uhr eh TEEL",
      "Casual: “Il est quelle heure?”",
    ],
    "everyday.im-from": ["Je suis de ___", "zhuh swee DUH ___"],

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
    "numbers.10": ["dix", "DZEES"],
    "numbers.20": ["vingt", "VAN"],
    "numbers.30": ["trente", "TRAHNT"],
    "numbers.40": ["quarante", "kah-RAHNT"],
    "numbers.50": ["cinquante", "san-KAHNT"],
    "numbers.100": ["cent", "SAHN"],
    "numbers.1000": ["mille", "MEEL"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Une bière", "ewn BYEHR"],
    "alcoholic-drinks.draft-beer": [
      "Une bière en fût",
      "ewn byehr ahn FEW",
      "Casual: “une draft” (ewn DRAFT)",
    ],
    "alcoholic-drinks.red-wine": ["Du vin rouge", "dzew van ROOZH"],
    "alcoholic-drinks.white-wine": ["Du vin blanc", "dzew van BLAHN"],
    "alcoholic-drinks.sparkling-wine": ["Du vin mousseux", "dzew van moo-SUH"],
    "alcoholic-drinks.whisky": ["Un whisky", "uhn wees-KEE"],
    "alcoholic-drinks.vodka": ["Une vodka", "ewn vawd-KAH"],
    "alcoholic-drinks.gin": ["Un gin", "uhn JEEN"],
    "alcoholic-drinks.rum": ["Un rhum", "uhn RAWM"],
    "alcoholic-drinks.cocktail": ["Un cocktail", "uhn kawk-TEHL"],
    "alcoholic-drinks.with-ice": ["Avec de la glace", "ah-vehk duh lah GLAHS"],
    "alcoholic-drinks.no-ice": ["Sans glace", "sahn GLAHS"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["De l'eau", "duh LOH"],
    "non-alcoholic-drinks.sparkling-water": [
      "De l'eau pétillante",
      "duh loh pay-tee-YAHNT",
    ],
    "non-alcoholic-drinks.coffee": [
      "Un café",
      "uhn kah-FAY",
      "Plain brewed coffee is “un café filtre” (uhn kah-fay FEEL-truh)",
    ],
    "non-alcoholic-drinks.tea": ["Un thé", "uhn TAY"],
    "non-alcoholic-drinks.milk": ["Du lait", "dzew LEH"],
    "non-alcoholic-drinks.orange-juice": ["Un jus d'orange", "uhn zhew daw-RAHNZH"],
    "non-alcoholic-drinks.apple-juice": ["Un jus de pomme", "uhn zhew duh PAWM"],
    "non-alcoholic-drinks.soda": [
      "Une liqueur",
      "ewn lee-KUHR",
      "Also “une boisson gazeuse” (ewn bwah-sohn gah-ZUHZ). In France “liqueur” means a liqueur (a spirit)",
    ],
    "non-alcoholic-drinks.lemonade": [
      "Une limonade",
      "ewn lee-maw-NAHD",
      "In Québec this is usually still, sweet lemonade, not the fizzy drink it is in France",
    ],
  },

  // Decks only Québec has. They sit in the "Local Life" group after Drinks.
  extraDecks: [
    {
      id: "quebecois-speech",
      group: "Local Life",
      label: "Québécois Speech",
      subtitle: "Words and sayings you will hear in Québec",
      color: "text-sky-400",
      kind: "phrase",
      cards: [
        x(
          "quebecois-speech.cest-le-fun",
          "That's fun! / That's great!",
          "C'est le fun!",
          "seh luh FUHN",
          "From English “fun”; heard everywhere in Québec",
        ),
        x(
          "quebecois-speech.pas-pire",
          "Not bad",
          "Pas pire",
          "pah PEER",
          "The usual answer to “Comment ça va?”",
        ),
        x(
          "quebecois-speech.pantoute",
          "Not at all",
          "Pantoute",
          "pahn-TOOT",
          "Informal — the everyday “pas du tout”",
        ),
        x(
          "quebecois-speech.ben-oui",
          "Well, yes! / Of course!",
          "Ben oui!",
          "ban WEE",
          "“Ben” is the casual “bien”",
        ),
        x(
          "quebecois-speech.tiguidou",
          "All good / perfect",
          "Tiguidou",
          "tsee-gee-DOO",
          "Informal and a little old-fashioned, but well loved",
        ),
        x(
          "quebecois-speech.ca-me-tente",
          "I feel like it / I'm up for it",
          "Ça me tente",
          "sah muh TAHNT",
          "“Ça me tente pas” is “I'm not in the mood”",
        ),
        x(
          "quebecois-speech.asteure",
          "Right now",
          "Asteure",
          "ahs-TUHR",
          "Casual for “maintenant”, short for “à cette heure”",
        ),
        x(
          "quebecois-speech.jaser",
          "To chat",
          "Jaser",
          "zhah-ZAY",
          "The everyday Québec word for having a chat",
        ),
        x(
          "quebecois-speech.magasiner",
          "To go shopping",
          "Magasiner",
          "mah-gah-zee-NAY",
          "“Aller magasiner” is the Québec way; France says “faire les magasins”",
        ),
        x(
          "quebecois-speech.depanneur",
          "Corner store",
          "Le dépanneur",
          "luh day-pah-NUHR",
          "Called “le dep” (luh DEHP) for short; it sells milk, snacks, and in Québec beer and wine",
        ),
        x(
          "quebecois-speech.tuque",
          "Winter hat (beanie)",
          "Une tuque",
          "ewn TSEWK",
        ),
        x(
          "quebecois-speech.char",
          "Car (casual)",
          "Un char",
          "uhn SHAHR",
          "“Une auto” or “une voiture” is more formal",
        ),
        x(
          "quebecois-speech.chum",
          "My boyfriend / my guy friend",
          "Mon chum",
          "mohn CHUHM",
          "Casual, from English “chum”",
        ),
        x(
          "quebecois-speech.blonde",
          "My girlfriend",
          "Ma blonde",
          "mah BLOHND",
          "Casual; it has nothing to do with hair colour",
        ),
        x(
          "quebecois-speech.courriel",
          "An email",
          "Un courriel",
          "uhn koor-YEHL",
          "The official Québec word; France says “un e-mail”",
        ),
        x(
          "quebecois-speech.fin-de-semaine",
          "The weekend",
          "La fin de semaine",
          "lah fan duh suh-MEHN",
          "France says “le week-end”",
        ),
        x(
          "quebecois-speech.bonne-fin-de-semaine",
          "Have a good weekend!",
          "Bonne fin de semaine!",
          "bawn fan duh suh-MEHN",
        ),
        x(
          "quebecois-speech.bonne-journee",
          "Have a good day!",
          "Bonne journée!",
          "bawn zhoor-NAY",
          "The usual friendly sign-off at a shop or counter",
        ),
        x(
          "quebecois-speech.stationnement",
          "Parking",
          "Le stationnement",
          "luh stah-syoh-nuh-MAHN",
          "France says “le parking”",
        ),
        x(
          "quebecois-speech.meals",
          "Breakfast / lunch / dinner",
          "Déjeuner / dîner / souper",
          "day-zhuh-NAY / dzee-NAY / soo-PAY",
          "Each is a meal earlier than in France, where “déjeuner” is lunch and “dîner” is dinner",
        ),
      ],
    },
    {
      id: "quebec-essentials",
      group: "Local Life",
      label: "Getting By in Québec",
      subtitle: "Language, money and signs",
      color: "text-fuchsia-400",
      kind: "phrase",
      cards: [
        x(
          "quebec-essentials.practise-french",
          "I'd rather practise my French",
          "Je préfère pratiquer mon français",
          "zhuh pray-fehr prah-tsee-kay mohn frahn-SEH",
          "Useful in Montréal, where people often switch to English when they hear an accent",
        ),
        x(
          "quebec-essentials.continue-french",
          "Can we continue in French?",
          "Est-ce qu'on peut continuer en français?",
          "ehs kohn puh kohn-tsee-new-ay ahn frahn-SEH",
        ),
        x(
          "quebec-essentials.taxes-included",
          "Are taxes included?",
          "Est-ce que les taxes sont incluses?",
          "ehs kuh lay tahks sohn tan-KLEWZ",
          "Prices are shown before tax; TPS (federal) and TVQ (Québec) are added at the till",
        ),
        x(
          "quebec-essentials.debit-credit",
          "Debit or credit? (the cashier's question)",
          "Débit ou crédit?",
          "day-bee oo kray-DZEE",
        ),
        x(
          "quebec-essentials.here-or-to-go",
          "For here or to go?",
          "Pour manger ici ou pour emporter?",
          "poor mahn-zhay ee-see oo poor ahn-pawr-TAY",
        ),
        x(
          "quebec-essentials.dial-911",
          "Dial 9-1-1",
          "Composez le neuf-un-un",
          "kohn-poh-zay luh nuhf uhn UHN",
          "The emergency number across Canada",
        ),
        x(
          "quebec-essentials.stop-sign",
          "Stop (the red sign)",
          "Arrêt",
          "ah-REH",
          "Québec stop signs say ARRÊT, not STOP",
        ),
        x(
          "quebec-essentials.open-closed",
          "Open / Closed",
          "Ouvert / Fermé",
          "oo-VEHR / fehr-MAY",
        ),
        x(
          "quebec-essentials.push-pull",
          "Push / Pull (on doors)",
          "Poussez / Tirez",
          "poo-SAY / tsee-RAY",
        ),
        x(
          "quebec-essentials.on-sale",
          "On sale",
          "En rabais",
          "ahn rah-BEH",
          "The Québec word for a sale or discount; France says “en solde”",
        ),
      ],
    },
    {
      id: "quebec-food",
      group: "Local Life",
      label: "Québec Food & Treats",
      subtitle: "What is on the menu in Québec",
      color: "text-orange-400",
      kind: "phrase",
      cards: [
        x(
          "quebec-food.poutine",
          "Poutine (fries with cheese curds and gravy)",
          "Une poutine",
          "ewn poo-TSEEN",
        ),
        x(
          "quebec-food.cheese-curds",
          "Cheese curds",
          "Du fromage en grains",
          "dzew froh-mahzh ahn GRAN",
        ),
        x(
          "quebec-food.maple-syrup",
          "Maple syrup",
          "Du sirop d'érable",
          "dzew see-roh day-RAH-bluh",
        ),
        x(
          "quebec-food.sugar-shack",
          "Sugar shack (a maple-syrup farm you can eat at)",
          "La cabane à sucre",
          "lah kah-bahn ah SEW-kruh",
        ),
        x(
          "quebec-food.tourtiere",
          "Meat pie",
          "Une tourtière",
          "ewn toor-TSYEHR",
          "Traditionally eaten at Christmas and New Year",
        ),
        x(
          "quebec-food.shepherds-pie",
          "Shepherd's pie (Québec style)",
          "Un pâté chinois",
          "uhn pah-tay shee-NWAH",
          "Layers of ground beef, corn and mashed potato",
        ),
        x(
          "quebec-food.sugar-pie",
          "Sugar pie",
          "Une tarte au sucre",
          "ewn tahrt oh SEW-kruh",
        ),
        x(
          "quebec-food.ice-cider",
          "Ice cider",
          "Un cidre de glace",
          "uhn SEE-druh duh GLAHS",
        ),
        x(
          "quebec-food.ice-cream",
          "Ice cream",
          "Une crème glacée",
          "ewn krehm glah-SAY",
          "France says “une glace”",
        ),
      ],
    },
  ],

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — in French, the last full syllable of the phrase" },
    { symbol: "ts  dz", meaning: "Québec's signature: t or d before “ee” or “ew” gets a little hiss — “petite” is puh-TSEET, “du” is dzew" },
    { symbol: "ahn  ohn  an  uhn", meaning: "nasal vowels: let the sound go through your nose and don't say the n" },
    { symbol: "zh", meaning: "the s in “measure”" },
    { symbol: "ew", meaning: "say “ee” with your lips rounded as for “oo”" },
    { symbol: "uh", meaning: "like the a in “about” (also the vowel in “peu”)" },
    { symbol: "aw", meaning: "like the o in “more” — an open o" },
    { symbol: "ay  eh", meaning: "ay is “day” without the glide; eh is “bed”" },
    { symbol: "r", meaning: "a soft gargle at the back of the throat, not an English r" },
    { symbol: "-uh at the end", meaning: "(bruh, bluh) barely voiced — almost silent" },
  ],
});
