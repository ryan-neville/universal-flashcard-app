// Greek pack (el-GR, Modern Greek).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite plural (σας /
// -τε); `detail` gives the informal form where it is what you will hear, and where a
// woman would change the wording. The question mark in Greek is written ";".
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS — Greek writes the stress with an accent, so it is the syllable the
// accent is on (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const el = definePack({
  lang: "el",
  cards: {
    // Greetings & Basics
    "greetings.hello": [
      "Γεια σας",
      "YAH sahs",
      "Informal: “Γεια σου” (yah soo). Good morning: “Καλημέρα” (kah-lee-MEH-rah)",
    ],
    "greetings.good-evening": ["Καλησπέρα", "kah-lee-SPEH-rah"],
    "greetings.good-night": ["Καληνύχτα", "kah-lee-NEEKH-tah"],
    "greetings.goodbye": ["Αντίο", "ahn-DEE-oh"],
    "greetings.see-you-later": ["Τα λέμε αργότερα", "tah LEH-meh ahr-GHOH-teh-rah"],
    "greetings.thank-you": ["Ευχαριστώ", "ef-khah-ree-STOH"],
    "greetings.thank-you-very-much": ["Ευχαριστώ πολύ", "ef-khah-ree-STOH poh-LEE"],
    "greetings.youre-welcome": [
      "Τίποτα",
      "TEE-poh-tah",
      "Literally “nothing”. “Παρακαλώ” (pah-rah-kah-LOH) is the other usual reply to thanks",
    ],
    "greetings.yes": ["Ναι", "NEH"],
    "greetings.no": ["Όχι", "OH-khee"],
    "greetings.excuse-me": ["Με συγχωρείτε", "meh seen-khoh-REE-teh"],
    "greetings.sorry": [
      "Συγγνώμη",
      "seegh-NOH-mee",
      "“Λυπάμαι” (lee-PAH-meh) means “I am sorry”, for bad news",
    ],
    "greetings.please": ["Παρακαλώ", "pah-rah-kah-LOH"],
    "greetings.nice-to-meet-you": ["Χαίρω πολύ", "KHEH-roh poh-LEE"],
    "greetings.my-name-is": ["Με λένε ___", "meh LEH-neh ___"],
    "greetings.dont-understand": ["Δεν καταλαβαίνω", "dhehn kah-tah-lah-VEH-noh"],
    "greetings.speak-english": ["Μιλάτε αγγλικά;", "mee-LAH-teh ahng-glee-KAH"],
    "greetings.dont-speak-language": [
      "Δεν μιλάω καλά ελληνικά",
      "dhehn mee-LAH-oh kah-LAH eh-lee-nee-KAH",
    ],
    "greetings.how-are-you": ["Τι κάνετε;", "tee KAH-neh-teh", "Informal: “Τι κάνεις;” (tee KAH-nees)"],

    // Getting Around
    "getting-around.where-is": ["Πού είναι ___;", "poo EE-neh ___"],
    "getting-around.station": ["Ο σταθμός του τρένου", "oh stahth-MOHS too TREH-noo"],
    "getting-around.airport": ["Το αεροδρόμιο", "toh ah-eh-roh-DHROH-mee-oh"],
    "getting-around.bus-stop": ["Η στάση του λεωφορείου", "ee STAH-see too leh-oh-foh-REE-oo"],
    "getting-around.taxi": ["Ταξί", "tahk-SEE"],
    "getting-around.platform": ["Η αποβάθρα", "ee ah-poh-VAHTH-rah"],
    "getting-around.ticket": ["Το εισιτήριο", "toh ee-see-TEE-ree-oh"],
    "getting-around.one-ticket": ["Ένα εισιτήριο, παρακαλώ", "EH-nah ee-see-TEE-ree-oh pah-rah-kah-LOH"],
    "getting-around.train-to": ["Πηγαίνει αυτό το τρένο στο ___;", "pee-YEH-nee ahf-TOH toh TREH-noh stoh ___"],
    "getting-around.exit": ["Έξοδος", "EH-ksoh-dhohs"],
    "getting-around.entrance": ["Είσοδος", "EE-soh-dhohs"],
    "getting-around.left": ["Αριστερά", "ah-ree-steh-RAH"],
    "getting-around.right": ["Δεξιά", "dhek-SYAH"],
    "getting-around.straight-ahead": ["Ευθεία", "ehf-THEE-ah"],
    "getting-around.far": ["Είναι μακριά;", "EE-neh mah-KRYAH"],
    "getting-around.to-place": [
      "Στο ___, παρακαλώ",
      "stoh ___ pah-rah-kah-LOH",
      "“Στον” before a masculine word, “στην” before a feminine one",
    ],

    // Dining
    "dining.how-many": ["Πόσα άτομα;", "POH-sah AH-toh-mah"],
    "dining.table-for": ["Ένα τραπέζι για ___ άτομα", "EH-nah trah-PEH-zee yah ___ AH-toh-mah"],
    "dining.table-1": ["Ένα τραπέζι για ένα άτομο", "EH-nah trah-PEH-zee yah EH-nah AH-toh-moh"],
    "dining.table-2": ["Ένα τραπέζι για δύο", "EH-nah trah-PEH-zee yah DHEE-oh"],
    "dining.table-3": ["Ένα τραπέζι για τρεις", "EH-nah trah-PEH-zee yah TREES"],
    "dining.table-4": ["Ένα τραπέζι για τέσσερις", "EH-nah trah-PEH-zee yah TEH-seh-rees"],
    "dining.eat-in": ["Για εδώ", "yah eh-DHOH"],
    "dining.take-out": ["Για πακέτο", "yah pah-KEH-toh"],
    "dining.menu": ["Τον κατάλογο, παρακαλώ", "tohn kah-TAH-loh-ghoh pah-rah-kah-LOH"],
    "dining.recommend": ["Τι προτείνετε;", "tee proh-TEE-neh-teh"],
    "dining.ill-have": ["Θα πάρω αυτό", "thah PAH-roh ahf-TOH"],
    "dining.one-more": ["Ένα ακόμα, παρακαλώ", "EH-nah ah-KOH-mah pah-rah-kah-LOH"],
    "dining.same-again": ["Το ίδιο, παρακαλώ", "toh EE-dhyoh pah-rah-kah-LOH"],
    "dining.delicious": ["Νόστιμο", "NOH-stee-moh"],
    "dining.cheers": ["Γεια μας!", "YAH mahs"],
    "dining.water": ["Νερό, παρακαλώ", "neh-ROH pah-rah-kah-LOH"],
    "dining.check": ["Τον λογαριασμό, παρακαλώ", "tohn loh-ghah-ryahz-MOH pah-rah-kah-LOH"],
    "dining.english-menu": [
      "Έχετε κατάλογο στα αγγλικά;",
      "EH-kheh-teh kah-TAH-loh-ghoh stah ahng-glee-KAH",
    ],
    "dining.allergy": ["Έχω αλλεργία σε ___", "EH-kho ah-lehr-YEE-ah seh ___"],
    "dining.vegetarian": ["Είμαι χορτοφάγος", "EE-meh khohr-toh-FAH-ghohs"],
    "dining.hot": ["Ζεστό", "zeh-STOH"],
    "dining.cold": ["Κρύο", "KREE-oh"],
    "dining.service-included": [
      "Περιλαμβάνεται το σέρβις;",
      "peh-ree-lahm-VAH-neh-teh toh SEHR-vees",
      "Service is usually in the bill; leaving a little extra on the table is normal",
    ],

    // Shopping
    "shopping.how-much": ["Πόσο κάνει αυτό;", "POH-soh KAH-nee ahf-TOH"],
    "shopping.just-looking": ["Απλώς κοιτάζω, ευχαριστώ", "ahp-LOHS kee-TAH-zoh ef-khah-ree-STOH"],
    "shopping.do-you-have": ["Έχετε ___;", "EH-kheh-teh ___"],
    "shopping.ill-take-it": ["Θα το πάρω", "thah toh PAH-roh"],
    "shopping.pay-card": ["Μπορώ να πληρώσω με κάρτα;", "boh-ROH nah plee-ROH-soh meh KAHR-tah"],
    "shopping.cash": ["Μετρητά", "meh-tree-TAH"],
    "shopping.tax-free": ["Αφορολόγητο", "ah-foh-roh-LOH-yee-toh"],
    "shopping.receipt": ["Η απόδειξη", "ee ah-POH-dheek-see"],
    "shopping.too-expensive": ["Είναι πολύ ακριβό", "EE-neh poh-LEE ah-kree-VOH"],
    "shopping.smaller-size": ["Έχετε μικρότερο μέγεθος;", "EH-kheh-teh mee-KROH-teh-roh MEH-yeh-thohs"],
    "shopping.bigger-size": ["Έχετε μεγαλύτερο μέγεθος;", "EH-kheh-teh meh-ghah-LEE-teh-roh MEH-yeh-thohs"],
    "shopping.try-on": ["Μπορώ να το δοκιμάσω;", "boh-ROH nah toh dhoh-kee-MAH-soh"],

    // Hotel
    "hotel.reservation": ["Έχω κάνει κράτηση", "EH-kho KAH-nee KRAH-tee-see"],
    "hotel.check-in": ["Άφιξη", "AH-fee-ksee"],
    "hotel.check-out": ["Αναχώρηση", "ah-nah-KHOH-ree-see"],
    "hotel.key": ["Το κλειδί", "toh klee-DHEE"],
    "hotel.luggage": ["Οι αποσκευές", "ee ah-poh-skeh-VEHS"],
    "hotel.keep-luggage": [
      "Μπορείτε να κρατήσετε τις αποσκευές μου;",
      "boh-REE-teh nah krah-TEE-seh-teh tees ah-poh-skeh-VEHS moo",
    ],
    "hotel.luggage-until": [
      "Μπορείτε να κρατήσετε τις αποσκευές μου μέχρι τις τρεις το απόγευμα;",
      "boh-REE-teh nah krah-TEE-seh-teh tees ah-poh-skeh-VEHS moo MEH-khree tees TREES toh ah-POH-yehv-mah",
    ],
    "hotel.breakfast": ["Περιλαμβάνεται πρωινό;", "peh-ree-lahm-VAH-neh-teh proh-ee-NOH"],
    "hotel.towel": ["Μια πετσέτα", "myah peh-TSEH-tah"],
    "hotel.wifi": ["Υπάρχει Wi-Fi;", "ee-PAHR-khee WEE-fee"],
    "hotel.wifi-password": ["Ποιος είναι ο κωδικός του Wi-Fi;", "pyohs EE-neh oh koh-dhee-KOHS too WEE-fee"],
    "hotel.checkout-time": ["Τι ώρα είναι η αναχώρηση;", "tee OH-rah EE-neh ee ah-nah-KHOH-ree-see"],

    // Emergencies & Health
    "emergencies.help": ["Βοήθεια!", "voh-EE-thee-ah"],
    "emergencies.ambulance": [
      "Καλέστε ένα ασθενοφόρο",
      "kah-LEH-steh EH-nah ahs-theh-noh-FOH-roh",
      "The emergency number across Greece and Europe is 112",
    ],
    "emergencies.police": ["Καλέστε την αστυνομία", "kah-LEH-steh teen ah-stee-noh-MEE-ah"],
    "emergencies.doctor": ["Χρειάζομαι γιατρό", "khree-AH-zoh-meh yah-TROH"],
    "emergencies.sick": [
      "Είμαι άρρωστος",
      "EE-meh AH-rohs-tohs",
      "Άρρωστη if you are a woman (AH-rohs-tee)",
    ],
    "emergencies.hospital": ["Το νοσοκομείο", "toh noh-soh-koh-MEE-oh"],
    "emergencies.pharmacy": ["Το φαρμακείο", "toh fahr-mah-KEE-oh"],
    "emergencies.hurts-here": ["Πονάει εδώ", "poh-NAH-ee eh-DHOH"],
    "emergencies.lost": ["Έχω χαθεί", "EH-kho khah-THEE"],
    "emergencies.lost-passport": [
      "Έχασα το διαβατήριό μου",
      "EH-khah-sah toh dhee-ah-vah-TEE-ree-OH moo",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Πού είναι η τουαλέτα;", "poo EE-neh ee too-ah-LEH-tah"],
    "everyday.take-photo": [
      "Μπορώ να βγάλω μια φωτογραφία;",
      "boh-ROH nah VGHAH-loh myah foh-toh-ghrah-FEE-ah",
    ],
    "everyday.is-ok": ["Είναι εντάξει;", "EE-neh ehn-DAH-ksee"],
    "everyday.its-ok": ["Δεν πειράζει", "dhehn pee-RAH-zee"],
    "everyday.one-moment": ["Μια στιγμή, παρακαλώ", "myah steegh-MEE pah-rah-kah-LOH"],
    "everyday.understood": ["Καταλαβαίνω", "kah-tah-lah-VEH-noh"],
    "everyday.slowly": ["Πιο αργά, παρακαλώ", "pyoh ahr-GHAH pah-rah-kah-LOH"],
    "everyday.say-again": ["Μπορείτε να το επαναλάβετε;", "boh-REE-teh nah toh eh-pah-nah-LAH-veh-teh"],
    "everyday.beautiful": ["Είναι όμορφο", "EE-neh OH-mohr-foh"],
    "everyday.great": ["Υπέροχα!", "ee-PEH-roh-khah"],
    "everyday.no-smoking": ["Απαγορεύεται το κάπνισμα", "ah-pah-ghoh-REH-veh-teh toh KAHP-neez-mah"],
    "everyday.what-time": ["Τι ώρα είναι;", "tee OH-rah EE-neh"],
    "everyday.im-from": ["Είμαι από ___", "EE-meh ah-POH ___"],

    // Numbers
    "numbers.0": ["μηδέν", "mee-DHEHN"],
    "numbers.1": ["ένα", "EH-nah"],
    "numbers.2": ["δύο", "DHEE-oh"],
    "numbers.3": ["τρία", "TREE-ah"],
    "numbers.4": ["τέσσερα", "TEH-seh-rah"],
    "numbers.5": ["πέντε", "PEHN-deh"],
    "numbers.6": ["έξι", "EH-ksee"],
    "numbers.7": ["εφτά", "ehf-TAH"],
    "numbers.8": ["οχτώ", "okh-TOH"],
    "numbers.9": ["εννιά", "eh-NYAH"],
    "numbers.10": ["δέκα", "DHEH-kah"],
    "numbers.20": ["είκοσι", "EE-koh-see"],
    "numbers.30": ["τριάντα", "TRYAHN-dah"],
    "numbers.40": ["σαράντα", "sah-RAHN-dah"],
    "numbers.50": ["πενήντα", "peh-NEEN-dah"],
    "numbers.100": ["εκατό", "eh-kah-TOH"],
    "numbers.1000": ["χίλια", "KHEE-lyah"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Μια μπύρα", "myah BEE-rah"],
    "alcoholic-drinks.draft-beer": ["Μια βαρελίσια μπύρα", "myah vah-reh-LEE-syah BEE-rah"],
    "alcoholic-drinks.red-wine": ["Κόκκινο κρασί", "KOH-kee-noh krah-SEE"],
    "alcoholic-drinks.white-wine": ["Λευκό κρασί", "lehf-KOH krah-SEE"],
    "alcoholic-drinks.sparkling-wine": ["Αφρώδες κρασί", "ah-FROH-dhehs krah-SEE"],
    "alcoholic-drinks.whisky": ["Ένα ουίσκι", "EH-nah oo-EES-kee"],
    "alcoholic-drinks.vodka": ["Μια βότκα", "myah VOHT-kah"],
    "alcoholic-drinks.gin": ["Ένα τζιν", "EH-nah DZEEN"],
    "alcoholic-drinks.rum": ["Ένα ρούμι", "EH-nah ROO-mee"],
    "alcoholic-drinks.cocktail": ["Ένα κοκτέιλ", "EH-nah kohk-TEHL"],
    "alcoholic-drinks.with-ice": ["Με πάγο", "meh PAH-ghoh"],
    "alcoholic-drinks.no-ice": ["Χωρίς πάγο", "khoh-REES PAH-ghoh"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Νερό", "neh-ROH"],
    "non-alcoholic-drinks.sparkling-water": ["Ανθρακούχο νερό", "ahn-thrah-KOO-kho neh-ROH"],
    "non-alcoholic-drinks.coffee": [
      "Ένας καφές",
      "EH-nahs kah-FEHS",
      "For Greek coffee say “ελληνικό καφέ” (eh-lee-nee-KOH kah-FEH)",
    ],
    "non-alcoholic-drinks.tea": ["Ένα τσάι", "EH-nah TSAH-ee"],
    "non-alcoholic-drinks.milk": ["Γάλα", "GHAH-lah"],
    "non-alcoholic-drinks.orange-juice": ["Χυμός πορτοκάλι", "khee-MOHS pohr-toh-KAH-lee"],
    "non-alcoholic-drinks.apple-juice": ["Χυμός μήλο", "khee-MOHS MEE-loh"],
    "non-alcoholic-drinks.soda": ["Ένα αναψυκτικό", "EH-nah ah-nahp-seek-tee-KOH"],
    "non-alcoholic-drinks.lemonade": ["Μια λεμονάδα", "myah leh-moh-NAH-dhah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — the one with the accent mark in Greek" },
    { symbol: "dh", meaning: "δ: like “th” in “this”" },
    { symbol: "th", meaning: "θ: like “th” in “think”" },
    { symbol: "gh", meaning: "γ before a, o, ou: a soft gargled g, like the Arabic ghayn" },
    { symbol: "y", meaning: "γ before e or i is a “y”: YAH (γεια), pee-YEH-nee" },
    { symbol: "kh", meaning: "χ: like Scottish “loch”; before e or i, a hissed “h” as in “huge”" },
    { symbol: "b  d  g", meaning: "μπ, ντ, γκ at the start of a word; inside a word they are mb, nd, ng (PEHN-deh)" },
    { symbol: "ts  dz", meaning: "τσ as in “cats”; τζ as in “adze”" },
    { symbol: "ee", meaning: "η, ι, υ, ει and οι are all the same “ee”" },
    { symbol: "ah  eh  oh  oo", meaning: "short, pure vowels — no glide, unlike English" },
  ],
});
