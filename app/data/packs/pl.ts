// Polish pack (pl-PL).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite form built on
// "pan" (to a man) or "pani" (to a woman): "Czy mówi pan po angielsku?". `detail`
// gives "pani" where the text says "pan", and the feminine wording where a woman
// speaking about herself would change it (past tense and adjectives carry gender).
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS — in Polish that is almost always the second-to-last (small function
// words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const pl = definePack({
  lang: "pl",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Dzień dobry", "jehn DOH-brih", "Informal: “Cześć” (CHESHCH)"],
    "greetings.good-evening": ["Dobry wieczór", "DOH-brih VYEH-choor"],
    "greetings.good-night": ["Dobranoc", "doh-BRAH-nohts"],
    "greetings.goodbye": ["Do widzenia", "doh vee-DZEH-nyah"],
    "greetings.see-you-later": ["Do zobaczenia", "doh zoh-bah-CHEH-nyah"],
    "greetings.thank-you": ["Dziękuję", "jehn-KOO-yeh"],
    "greetings.thank-you-very-much": ["Dziękuję bardzo", "jehn-KOO-yeh BAHR-dzoh"],
    "greetings.youre-welcome": ["Nie ma za co", "nyeh mah zah TSOH", "“Proszę” (PROH-sheh) is also used as a reply"],
    "greetings.yes": ["Tak", "TAHK"],
    "greetings.no": ["Nie", "NYEH"],
    "greetings.excuse-me": ["Przepraszam", "psheh-PRAH-shahm"],
    "greetings.sorry": ["Przykro mi", "PSHIH-kroh mee"],
    "greetings.please": ["Proszę", "PROH-sheh"],
    "greetings.nice-to-meet-you": [
      "Miło mi",
      "MEE-woh mee",
      "Fuller: “Miło mi pana poznać” (to a man) or “Miło mi panią poznać” (to a woman)",
    ],
    "greetings.my-name-is": ["Nazywam się ___", "nah-ZIH-vahm sheh ___"],
    "greetings.dont-understand": ["Nie rozumiem", "nyeh roh-ZOO-myehm"],
    "greetings.speak-english": [
      "Czy mówi pan po angielsku?",
      "chih MOO-vee pahn poh ahn-GYEHL-skoo",
      "“Pani” (PAH-nee) if you are speaking to a woman",
    ],
    "greetings.dont-speak-language": [
      "Nie mówię dobrze po polsku",
      "nyeh MOO-vyeh DOH-bzheh poh POHL-skoo",
    ],
    "greetings.how-are-you": ["Jak się pan ma?", "yahk sheh pahn MAH", "“Pani” (PAH-nee) if you are speaking to a woman"],

    // Getting Around
    "getting-around.where-is": ["Gdzie jest ___?", "gjeh yest ___"],
    "getting-around.station": ["Dworzec kolejowy", "DVOH-zhets koh-leh-YOH-vih"],
    "getting-around.airport": ["Lotnisko", "loht-NEES-koh"],
    "getting-around.bus-stop": ["Przystanek autobusowy", "pshih-STAH-nek ow-toh-boo-SOH-vih"],
    "getting-around.taxi": ["Taksówka", "tahk-SOOF-kah"],
    "getting-around.platform": ["Peron", "PEH-rohn"],
    "getting-around.ticket": ["Bilet", "BEE-leht"],
    "getting-around.one-ticket": ["Poproszę jeden bilet", "poh-PROH-sheh YEH-den BEE-leht"],
    "getting-around.train-to": ["Czy ten pociąg jedzie do ___?", "chih ten POH-chawnk YEH-jeh doh ___"],
    "getting-around.exit": ["Wyjście", "VIHSH-cheh"],
    "getting-around.entrance": ["Wejście", "VEHSH-cheh"],
    "getting-around.left": ["W lewo", "v LEH-voh"],
    "getting-around.right": ["W prawo", "f PRAH-voh"],
    "getting-around.straight-ahead": ["Prosto", "PROH-stoh"],
    "getting-around.far": ["Czy to daleko?", "chih toh dah-LEH-koh"],
    "getting-around.to-place": ["Do ___, proszę", "doh ___ PROH-sheh"],

    // Dining
    "dining.how-many": ["Ile osób?", "EE-leh OH-soop"],
    "dining.table-for": ["Stolik dla ___ osób", "STOH-leek dlah ___ OH-soop"],
    "dining.table-1": ["Stolik dla jednej osoby", "STOH-leek dlah YED-nay oh-SOH-bih"],
    "dining.table-2": ["Stolik dla dwóch osób", "STOH-leek dlah dvookh OH-soop"],
    "dining.table-3": ["Stolik dla trzech osób", "STOH-leek dlah tshekh OH-soop"],
    "dining.table-4": ["Stolik dla czterech osób", "STOH-leek dlah CHTEH-rekh OH-soop"],
    "dining.eat-in": ["Na miejscu", "nah MYAYS-tsoo"],
    "dining.take-out": ["Na wynos", "nah VIH-nohs"],
    "dining.menu": ["Poproszę menu", "poh-PROH-sheh MEH-noo"],
    "dining.recommend": ["Co pan poleca?", "tsoh pahn poh-LEH-tsah"],
    "dining.ill-have": ["Poproszę to", "poh-PROH-sheh TOH"],
    "dining.one-more": ["Jeszcze jeden, proszę", "YESH-cheh YEH-den PROH-sheh"],
    "dining.same-again": ["To samo, proszę", "toh SAH-moh PROH-sheh"],
    "dining.delicious": ["Pyszne", "PIHSH-neh"],
    "dining.cheers": ["Na zdrowie!", "nah ZDROH-vyeh"],
    "dining.water": ["Wodę, proszę", "VOH-deh PROH-sheh"],
    "dining.check": ["Rachunek, proszę", "rah-KHOO-nek PROH-sheh"],
    "dining.english-menu": [
      "Czy jest menu po angielsku?",
      "chih yest MEH-noo poh ahn-GYEHL-skoo",
    ],
    "dining.allergy": ["Mam alergię na ___", "mahm ah-LEHR-gyeh nah ___"],
    "dining.vegetarian": [
      "Jestem wegetarianinem",
      "YES-tem veh-geh-tah-ryah-NEE-nem",
      "Wegetarianką if you are a woman (veh-geh-tah-RYAHN-kawn)",
    ],
    "dining.hot": ["Gorące", "goh-RAWN-tseh"],
    "dining.cold": ["Zimne", "ZHEEM-neh"],
    "dining.service-included": [
      "Czy obsługa jest wliczona?",
      "chih ohp-SWOO-gah yest vlee-CHOH-nah",
      "Service is not normally added; a tip of about ten per cent is usual",
    ],

    // Shopping
    "shopping.how-much": ["Ile to kosztuje?", "EE-leh toh kohsh-TOO-yeh"],
    "shopping.just-looking": [
      "Tylko się rozglądam, dziękuję",
      "TIHL-koh sheh rohz-GLAWN-dahm jehn-KOO-yeh",
    ],
    "shopping.do-you-have": ["Czy ma pan ___?", "chih mah pahn ___"],
    "shopping.ill-take-it": ["Wezmę to", "VEZ-meh toh"],
    "shopping.pay-card": ["Czy mogę zapłacić kartą?", "chih MOH-geh zah-PWAH-cheech KAHR-tawn"],
    "shopping.cash": ["Gotówka", "goh-TOOF-kah"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Paragon", "pah-RAH-gohn", "A full invoice is “faktura” (fahk-TOO-rah)"],
    "shopping.too-expensive": ["To za drogie", "toh zah DROH-gyeh"],
    "shopping.smaller-size": ["Czy jest mniejszy rozmiar?", "chih yest MNYAY-shih ROHZ-myahr"],
    "shopping.bigger-size": ["Czy jest większy rozmiar?", "chih yest VYENK-shih ROHZ-myahr"],
    "shopping.try-on": ["Czy mogę to przymierzyć?", "chih MOH-geh toh pshih-MYEH-zhihch"],

    // Hotel
    "hotel.reservation": ["Mam rezerwację", "mahm reh-zehr-VAH-tsyeh"],
    "hotel.check-in": ["Zameldowanie", "zah-mehl-doh-VAH-nyeh"],
    "hotel.check-out": ["Wymeldowanie", "vih-mehl-doh-VAH-nyeh"],
    "hotel.key": ["Klucz", "KLOOCH"],
    "hotel.luggage": ["Bagaż", "BAH-gahsh"],
    "hotel.keep-luggage": [
      "Czy może pan przechować mój bagaż?",
      "chih MOH-zheh pahn psheh-KHOH-vahch mooy BAH-gahsh",
      "“Pani” (PAH-nee) if you are speaking to a woman",
    ],
    "hotel.luggage-until": [
      "Czy może pan przechować mój bagaż do piętnastej?",
      "chih MOH-zheh pahn psheh-KHOH-vahch mooy BAH-gahsh doh pyehnt-NAHS-tay",
      "Poles use 24-hour time: “piętnasta” (fifteenth hour) is 3pm",
    ],
    "hotel.breakfast": ["Czy śniadanie jest wliczone?", "chih shnyah-DAH-nyeh yest vlee-CHOH-neh"],
    "hotel.towel": ["Ręcznik", "REHNCH-neek"],
    "hotel.wifi": ["Czy jest Wi-Fi?", "chih yest VEE-fee"],
    "hotel.wifi-password": ["Jakie jest hasło do Wi-Fi?", "YAH-kyeh yest KHAHS-woh doh VEE-fee"],
    "hotel.checkout-time": [
      "O której godzinie jest wymeldowanie?",
      "oh KTOO-ray goh-JEE-nyeh yest vih-mehl-doh-VAH-nyeh",
    ],

    // Emergencies & Health
    "emergencies.help": ["Pomocy!", "poh-MOH-tsih"],
    "emergencies.ambulance": [
      "Proszę wezwać karetkę",
      "PROH-sheh VEZ-vahch kah-RET-keh",
      "The emergency number across Poland and Europe is 112",
    ],
    "emergencies.police": ["Proszę wezwać policję", "PROH-sheh VEZ-vahch poh-LEE-tsyeh"],
    "emergencies.doctor": ["Potrzebuję lekarza", "poh-tsheh-BOO-yeh leh-KAH-zhah"],
    "emergencies.sick": [
      "Jestem chory",
      "YES-tem KHOH-rih",
      "Chora if you are a woman (KHOH-rah)",
    ],
    "emergencies.hospital": ["Szpital", "SHPEE-tahl"],
    "emergencies.pharmacy": ["Apteka", "ahp-TEH-kah"],
    "emergencies.hurts-here": ["Tutaj boli", "TOO-tahy BOH-lee"],
    "emergencies.lost": [
      "Zgubiłem się",
      "zgoo-BEE-wem sheh",
      "Zgubiłam się if you are a woman (zgoo-BEE-wahm sheh)",
    ],
    "emergencies.lost-passport": [
      "Zgubiłem paszport",
      "zgoo-BEE-wem PAHSH-pohrt",
      "Zgubiłam paszport if you are a woman (zgoo-BEE-wahm PAHSH-pohrt)",
    ],

    // Useful Everyday Phrases
    "everyday.restroom": ["Gdzie jest toaleta?", "gjeh yest toh-ah-LEH-tah"],
    "everyday.take-photo": ["Czy mogę zrobić zdjęcie?", "chih MOH-geh ZROH-beech ZDYEHN-cheh"],
    "everyday.is-ok": ["Czy to w porządku?", "chih toh f poh-ZHAWNT-koo"],
    "everyday.its-ok": ["Nie ma problemu", "nyeh mah proh-BLEH-moo"],
    "everyday.one-moment": ["Chwileczkę, proszę", "khvee-LECH-keh PROH-sheh"],
    "everyday.understood": ["Rozumiem", "roh-ZOO-myehm"],
    "everyday.slowly": ["Proszę mówić wolniej", "PROH-sheh MOO-veech VOHL-nyay"],
    "everyday.say-again": ["Czy może pan powtórzyć?", "chih MOH-zheh pahn pohf-TOO-zhihch"],
    "everyday.beautiful": ["To piękne", "toh PYEHNK-neh"],
    "everyday.great": ["Świetnie!", "SHFYEHT-nyeh"],
    "everyday.no-smoking": ["Zakaz palenia", "ZAH-kahs pah-LEH-nyah"],
    "everyday.what-time": ["Która godzina?", "KTOO-rah goh-JEE-nah"],
    "everyday.im-from": ["Jestem z ___", "YES-tem z ___"],

    // Numbers
    "numbers.0": ["zero", "ZEH-roh"],
    "numbers.1": ["jeden", "YEH-den"],
    "numbers.2": ["dwa", "DVAH"],
    "numbers.3": ["trzy", "TSHIH"],
    "numbers.4": ["cztery", "CHTEH-rih"],
    "numbers.5": ["pięć", "PYEHNCH"],
    "numbers.6": ["sześć", "SHEHSHCH"],
    "numbers.7": ["siedem", "SHEH-dem"],
    "numbers.8": ["osiem", "OH-shem"],
    "numbers.9": ["dziewięć", "JEH-vyehnch"],
    "numbers.10": ["dziesięć", "JEH-shehnch"],
    "numbers.20": ["dwadzieścia", "dvah-JEHSH-chah"],
    "numbers.30": ["trzydzieści", "tshih-JEHSH-chee"],
    "numbers.40": ["czterdzieści", "chter-JEHSH-chee"],
    "numbers.50": ["pięćdziesiąt", "pyehn-JEH-shawnt"],
    "numbers.100": ["sto", "STOH"],
    "numbers.1000": ["tysiąc", "TIH-shawnts"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Piwo", "PEE-voh"],
    "alcoholic-drinks.draft-beer": ["Piwo z beczki", "PEE-voh z BECH-kee"],
    "alcoholic-drinks.red-wine": ["Czerwone wino", "chehr-VOH-neh VEE-noh"],
    "alcoholic-drinks.white-wine": ["Białe wino", "BYAH-weh VEE-noh"],
    "alcoholic-drinks.sparkling-wine": ["Wino musujące", "VEE-noh moo-soo-YAWN-tseh"],
    "alcoholic-drinks.whisky": ["Whisky", "VIS-kee"],
    "alcoholic-drinks.vodka": ["Wódka", "VOOT-kah"],
    "alcoholic-drinks.gin": ["Gin", "JEEN"],
    "alcoholic-drinks.rum": ["Rum", "ROOM"],
    "alcoholic-drinks.cocktail": ["Koktajl", "KOHK-tahyl"],
    "alcoholic-drinks.with-ice": ["Z lodem", "z LOH-dem"],
    "alcoholic-drinks.no-ice": ["Bez lodu", "behs LOH-doo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Woda", "VOH-dah"],
    "non-alcoholic-drinks.sparkling-water": ["Woda gazowana", "VOH-dah gah-zoh-VAH-nah"],
    "non-alcoholic-drinks.coffee": ["Kawa", "KAH-vah"],
    "non-alcoholic-drinks.tea": ["Herbata", "khehr-BAH-tah"],
    "non-alcoholic-drinks.milk": ["Mleko", "MLEH-koh"],
    "non-alcoholic-drinks.orange-juice": ["Sok pomarańczowy", "sohk poh-mah-rahn-CHOH-vih"],
    "non-alcoholic-drinks.apple-juice": ["Sok jabłkowy", "sohk yahp-KOH-vih"],
    "non-alcoholic-drinks.soda": ["Napój gazowany", "NAH-pooy gah-zoh-VAH-nih"],
    "non-alcoholic-drinks.lemonade": ["Lemoniada", "leh-moh-NYAH-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — almost always the second-to-last" },
    { symbol: "sh  zh  ch", meaning: "sz and ś / si; rz, ż and ź / zi; cz and ć / ci. The soft ś ć ź are lighter, made with the tongue flat" },
    { symbol: "kh", meaning: "ch and h: like Scottish “loch”" },
    { symbol: "ts  dz  j", meaning: "c as in “cats”; dz as in “adze”; dź / dzi and dż as in “jam”" },
    { symbol: "v  w", meaning: "Polish w is “v”; Polish ł is “w”: HAHS-woh (hasło)" },
    { symbol: "y", meaning: "as in “yes” (Polish j)" },
    { symbol: "ih", meaning: "Polish y: a short “i” as in “bit”, made a little further back in the mouth" },
    { symbol: "oo", meaning: "both ó and u" },
    { symbol: "awn  ehn", meaning: "the nasal vowels ą and ę: “awn” and “ehn”, with the n barely said; a final ę is just “eh”" },
    { symbol: "ahy  ay  oy", meaning: "aj, ej and oj: “eye”-like, “day” and “boy”" },
  ],
});
