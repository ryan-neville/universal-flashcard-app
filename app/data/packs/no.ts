// Norwegian pack (nb-NO, Bokmål).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Norwegian has two written standards;
// this is Bokmål, the one most Norwegians write and the one a visitor will see on
// signs. Norwegians use "du" with everyone, so there is no polite/informal split.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). Norwegian also has a pitch
// accent and long/short vowels that a respelling cannot show; the voice carries them.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const no = definePack({
  lang: "no",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Hei", "HEYE", "Also “Hallo” (HAH-loh). Formal: “God dag” (goo DAHG)"],
    "greetings.good-evening": ["God kveld", "goo KVEHL"],
    "greetings.good-night": ["God natt", "goo NAHT"],
    "greetings.goodbye": ["Ha det bra", "HAH deh BRAH", "Casual: “Ha det” (HAH deh) or “Ha det bra” with a friend"],
    "greetings.see-you-later": ["Vi ses senere", "vee SAYS SAY-neh-reh"],
    "greetings.thank-you": ["Takk", "TAHK"],
    "greetings.thank-you-very-much": ["Tusen takk", "TEW-sehn TAHK", "Literally “a thousand thanks”"],
    "greetings.youre-welcome": [
      "Vær så god",
      "vehr soh GOO",
      "Also “Ingen årsak” (ING-ehn OH-shahk). “Vær så god” is also what you say when handing something over",
    ],
    "greetings.yes": ["Ja", "YAH"],
    "greetings.no": ["Nei", "NEYE"],
    "greetings.excuse-me": ["Unnskyld", "UHN-shewl"],
    "greetings.sorry": ["Beklager", "beh-KLAH-gehr"],
    "greetings.please": ["Vær så snill", "vehr soh SNIL"],
    "greetings.nice-to-meet-you": ["Hyggelig å møte deg", "HEW-geh-lee oh MUR-teh DEYE"],
    "greetings.my-name-is": ["Jeg heter ___", "yeye HAY-tehr ___"],
    "greetings.dont-understand": ["Jeg forstår ikke", "yeye fohr-STOHR IK-keh"],
    "greetings.speak-english": ["Snakker du engelsk?", "SNAH-kehr dew EHNG-ehlsk"],
    "greetings.dont-speak-language": ["Jeg snakker ikke godt norsk", "yeye SNAH-kehr IK-keh GOHT NOHRSK"],
    "greetings.how-are-you": ["Hvordan har du det?", "VOOR-dahn hahr dew DEH"],

    // Getting Around
    "getting-around.where-is": ["Hvor er ___?", "voor ehr ___"],
    "getting-around.station": ["Togstasjonen", "TOHG-stah-shoo-nehn"],
    "getting-around.airport": ["Flyplassen", "FLEW-plah-sehn"],
    "getting-around.bus-stop": ["Bussholdeplassen", "BEWS-hoh-leh-plah-sehn"],
    "getting-around.taxi": ["Drosje", "DROH-sheh", "“Taxi” (TAHK-see) is used everywhere too"],
    "getting-around.platform": ["Perrongen", "peh-ROHNG-ehn"],
    "getting-around.ticket": ["Billett", "bil-LEHT"],
    "getting-around.one-ticket": ["En billett, takk", "ehn bil-LEHT TAHK"],
    "getting-around.train-to": ["Går dette toget til ___?", "gohr DEH-teh TOH-geht til ___"],
    "getting-around.exit": ["Utgang", "EWT-gahng"],
    "getting-around.entrance": ["Inngang", "IN-gahng"],
    "getting-around.left": ["Venstre", "VEHN-streh"],
    "getting-around.right": ["Høyre", "HOY-reh"],
    "getting-around.straight-ahead": ["Rett frem", "REHT FREHM"],
    "getting-around.far": ["Er det langt?", "ehr deh LAHNGT"],
    "getting-around.to-place": ["Til ___, takk", "til ___ TAHK"],

    // Dining
    "dining.how-many": ["Hvor mange personer?", "voor MAHNG-eh pehr-SOO-nehr"],
    "dining.table-for": ["Et bord til ___ personer", "eht BOOR til ___ pehr-SOO-nehr"],
    "dining.table-1": ["Et bord til en person", "eht BOOR til ehn pehr-SOON"],
    "dining.table-2": ["Et bord til to", "eht BOOR til TOO"],
    "dining.table-3": ["Et bord til tre", "eht BOOR til TRAY"],
    "dining.table-4": ["Et bord til fire", "eht BOOR til FEE-reh"],
    "dining.eat-in": ["Spise her", "SPEE-seh HEHR"],
    "dining.take-out": ["Ta med", "TAH MAY"],
    "dining.menu": ["Menyen, takk", "meh-NEW-ehn TAHK"],
    "dining.recommend": ["Hva anbefaler du?", "vah AHN-beh-fah-lehr dew"],
    "dining.ill-have": ["Jeg tar dette", "yeye tahr DEH-teh"],
    "dining.one-more": ["En til, takk", "ehn TIL TAHK"],
    "dining.same-again": ["Det samme, takk", "deh SAH-meh TAHK"],
    "dining.delicious": ["Deilig", "DEYE-lee"],
    "dining.cheers": ["Skål!", "SKOHL"],
    "dining.water": ["Vann, takk", "VAHN TAHK"],
    "dining.check": ["Regningen, takk", "REYE-ning-ehn TAHK"],
    "dining.english-menu": ["Har dere en engelsk meny?", "hahr DAY-reh ehn EHNG-ehlsk meh-NEW"],
    "dining.allergy": ["Jeg er allergisk mot ___", "yeye ehr ah-LEHR-gisk moot ___"],
    "dining.vegetarian": ["Jeg er vegetarianer", "yeye ehr veh-geh-tah-ree-AH-nehr"],
    "dining.hot": ["Varmt", "VAHRMT"],
    "dining.cold": ["Kaldt", "KAHLT"],
    "dining.service-included": [
      "Er service inkludert?",
      "ehr SUR-vees in-kloo-DEHRT",
      "Service is already in Norwegian prices; a small tip is optional",
    ],

    // Shopping
    "shopping.how-much": ["Hvor mye koster det?", "voor MEW-eh KOHS-tehr deh"],
    "shopping.just-looking": ["Jeg bare ser, takk", "yeye BAH-reh SEHR TAHK"],
    "shopping.do-you-have": ["Har dere ___?", "hahr DAY-reh ___"],
    "shopping.ill-take-it": ["Jeg tar den", "yeye tahr DEHN", "“Det” instead of “den” for a neuter word (an “et” word)"],
    "shopping.pay-card": ["Kan jeg betale med kort?", "kahn yeye beh-TAH-leh may KOORT"],
    "shopping.cash": ["Kontanter", "kohn-TAHN-tehr"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Kvittering", "kvi-TAY-ring"],
    "shopping.too-expensive": ["For dyrt", "fohr DEWRT"],
    "shopping.smaller-size": ["Har dere en mindre størrelse?", "hahr DAY-reh ehn MIN-dreh STUR-rehl-seh"],
    "shopping.bigger-size": ["Har dere en større størrelse?", "hahr DAY-reh ehn STUR-reh STUR-rehl-seh"],
    "shopping.try-on": ["Kan jeg prøve den?", "kahn yeye PRUR-veh dehn"],

    // Hotel
    "hotel.reservation": ["Jeg har en reservasjon", "yeye hahr ehn reh-sehr-vah-SHOON"],
    "hotel.check-in": ["Innsjekking", "IN-sheh-king"],
    "hotel.check-out": ["Utsjekking", "EWT-sheh-king"],
    "hotel.key": ["Nøkkelen", "NUR-keh-lehn"],
    "hotel.luggage": ["Bagasjen", "bah-GAH-shehn"],
    "hotel.keep-luggage": ["Kan dere oppbevare bagasjen min?", "kahn DAY-reh OHP-beh-vah-reh bah-GAH-shehn MIN"],
    "hotel.luggage-until": [
      "Kan dere oppbevare bagasjen min til klokken femten?",
      "kahn DAY-reh OHP-beh-vah-reh bah-GAH-shehn MIN til KLOH-kehn FEHM-tehn",
      "Norwegians often say 24-hour time: “klokken femten” is 3pm",
    ],
    "hotel.breakfast": ["Er frokost inkludert?", "ehr FROO-kohst in-kloo-DEHRT"],
    "hotel.towel": ["Et håndkle", "eht HOHN-kleh"],
    "hotel.wifi": ["Er det wifi?", "ehr deh VEE-fee"],
    "hotel.wifi-password": ["Hva er wifi-passordet?", "vah ehr VEE-fee PAH-sohr-deh"],
    "hotel.checkout-time": ["Når er utsjekking?", "nohr ehr EWT-sheh-king"],

    // Emergencies & Health
    "emergencies.help": ["Hjelp!", "YEHLP"],
    "emergencies.ambulance": [
      "Ring en ambulanse",
      "RING ehn ahm-bew-LAHN-seh",
      "In Norway the ambulance number is 113 (police 112, fire 110)",
    ],
    "emergencies.police": ["Ring politiet", "RING poo-lee-TEE-eht"],
    "emergencies.doctor": ["Jeg trenger en lege", "yeye TREHNG-ehr ehn LAY-geh"],
    "emergencies.sick": ["Jeg er syk", "yeye ehr SEWK"],
    "emergencies.hospital": ["Sykehuset", "SEW-keh-hew-seh"],
    "emergencies.pharmacy": ["Apoteket", "ah-poo-TAY-keh"],
    "emergencies.hurts-here": ["Det gjør vondt her", "deh YUR VOHNT HEHR"],
    "emergencies.lost": ["Jeg har gått meg bort", "yeye hahr GOHT meye BORT"],
    "emergencies.lost-passport": ["Jeg har mistet passet mitt", "yeye hahr MIS-teht PAH-seh MIT"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Hvor er toalettet?", "voor ehr too-ah-LEH-teh"],
    "everyday.take-photo": ["Kan jeg ta et bilde?", "kahn yeye TAH eht BIL-deh"],
    "everyday.is-ok": ["Er det greit?", "ehr deh GREYET"],
    "everyday.its-ok": ["Ingen problem", "ING-ehn proh-BLAYM"],
    "everyday.one-moment": ["Et øyeblikk, takk", "eht OY-eh-blik TAHK"],
    "everyday.understood": ["Jeg forstår", "yeye fohr-STOHR"],
    "everyday.slowly": ["Saktere, takk", "SAHK-teh-reh TAHK"],
    "everyday.say-again": ["Kan du gjenta det?", "kahn dew YEHN-tah deh"],
    "everyday.beautiful": ["Det er vakkert", "deh ehr VAH-kehrt"],
    "everyday.great": ["Fantastisk!", "fahn-TAHS-tisk"],
    "everyday.no-smoking": ["Røyking forbudt", "ROY-king fohr-BEWT"],
    "everyday.what-time": ["Hva er klokka?", "vah ehr KLOH-kah"],
    "everyday.im-from": ["Jeg kommer fra ___", "yeye KOH-mehr frah ___"],

    // Numbers
    "numbers.0": ["null", "NUHL"],
    "numbers.1": ["én", "AYN"],
    "numbers.2": ["to", "TOO"],
    "numbers.3": ["tre", "TRAY"],
    "numbers.4": ["fire", "FEE-reh"],
    "numbers.5": ["fem", "FEHM"],
    "numbers.6": ["seks", "SEHKS"],
    "numbers.7": ["sju", "SHEW"],
    "numbers.8": ["åtte", "OH-teh"],
    "numbers.9": ["ni", "NEE"],
    "numbers.10": ["ti", "TEE"],
    "numbers.20": ["tjue", "KHEW-eh"],
    "numbers.30": ["tretti", "TREH-tee"],
    "numbers.40": ["førti", "FUR-tee"],
    "numbers.50": ["femti", "FEHM-tee"],
    "numbers.100": ["hundre", "HUHN-dreh"],
    "numbers.1000": ["tusen", "TEW-sehn"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["En øl", "ehn URL"],
    "alcoholic-drinks.draft-beer": ["En fatøl", "ehn FAHT-url"],
    "alcoholic-drinks.red-wine": ["Rødvin", "RUR-veen"],
    "alcoholic-drinks.white-wine": ["Hvitvin", "VEET-veen"],
    "alcoholic-drinks.sparkling-wine": ["Musserende vin", "moo-SAY-rehn-deh VEEN"],
    "alcoholic-drinks.whisky": ["En whisky", "ehn VIS-kee"],
    "alcoholic-drinks.vodka": ["En vodka", "ehn VOHD-kah"],
    "alcoholic-drinks.gin": ["En gin", "ehn JIN"],
    "alcoholic-drinks.rum": ["En rom", "ehn ROOM"],
    "alcoholic-drinks.cocktail": ["En cocktail", "ehn KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Med is", "may EES"],
    "alcoholic-drinks.no-ice": ["Uten is", "EW-tehn EES"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Vann", "VAHN"],
    "non-alcoholic-drinks.sparkling-water": ["Vann med kullsyre", "VAHN may KEWL-sew-reh"],
    "non-alcoholic-drinks.coffee": ["En kaffe", "ehn KAH-feh"],
    "non-alcoholic-drinks.tea": ["En te", "ehn TAY"],
    "non-alcoholic-drinks.milk": ["Melk", "MEHLK"],
    "non-alcoholic-drinks.orange-juice": ["Appelsinjuice", "ah-pehl-SEEN-yews"],
    "non-alcoholic-drinks.apple-juice": ["Eplejuice", "EHP-leh-yews"],
    "non-alcoholic-drinks.soda": ["En brus", "ehn BREWS"],
    "non-alcoholic-drinks.lemonade": ["En limonade", "ehn lee-moo-NAH-deh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "ew", meaning: "Norwegian y and u: say “ee” with tightly rounded lips (u is a little further back)" },
    { symbol: "ur", meaning: "ø: like “ur” in “fur”, without the r" },
    { symbol: "oh  oo", meaning: "å is “oh”; a long o is “oo” (bok, sko)" },
    { symbol: "eh  ay", meaning: "short e and æ are “eh”; a long e is “ay” with no glide" },
    { symbol: "sh", meaning: "sj, skj, and sk before e, i, y, ø: a soft hush, made further forward than English “sh”" },
    { symbol: "kh", meaning: "kj and tj: a hissed “h” as in “huge”, or as the ch in German “ich”" },
    { symbol: "y", meaning: "as in “yes” (j, and g before i, y, e, ø: “YEYE” for jeg)" },
    { symbol: "eye  oy", meaning: "ei / ej (heye, neye) and øy (høyre)" },
    { symbol: "r", meaning: "a quick tap or roll of the tongue" },
  ],
});
