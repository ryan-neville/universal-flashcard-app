// Turkish pack (tr-TR).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite "siz" form
// (-iniz, -ınız, "-siniz mi?"); `detail` gives the informal where it is what you will
// hear. Turkish is agglutinative, so a place name or a food takes endings that no
// phrasebook can foresee: where that matters, the card is written so the blank falls
// where a bare word still works, and `detail` says so.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable in CAPITALS — in Turkish that is usually
// the last (small function words such as "mi" are left unstressed). Turkish "ğ" is
// silent and lengthens the vowel before it, so it is not written in the respelling.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const tr = definePack({
  lang: "tr",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Merhaba", "mehr-hah-BAH", "Also “Selam” (seh-LAHM), more casual"],
    "greetings.good-evening": ["İyi akşamlar", "ee-YEE ahk-shahm-LAHR"],
    "greetings.good-night": ["İyi geceler", "ee-YEE geh-jeh-LEHR"],
    "greetings.goodbye": ["Hoşça kalın", "hohsh-chah kah-LUHN", "Said by the person leaving. The person staying says “Güle güle” (gew-LEH gew-LEH)"],
    "greetings.see-you-later": ["Sonra görüşürüz", "SOHN-rah gur-rew-shew-REWZ"],
    "greetings.thank-you": ["Teşekkürler", "teh-shehk-kewr-LEHR", "Also “Sağ olun” (SAH oh-LOON)"],
    "greetings.thank-you-very-much": ["Çok teşekkür ederim", "chohk teh-shehk-KEWR eh-deh-REEM"],
    "greetings.youre-welcome": ["Rica ederim", "ree-JAH eh-deh-REEM"],
    "greetings.yes": ["Evet", "eh-VEHT"],
    "greetings.no": ["Hayır", "hah-YUHR"],
    "greetings.excuse-me": ["Affedersiniz", "ahf-feh-dehr-see-NEEZ"],
    "greetings.sorry": ["Özür dilerim", "ur-ZEWR dee-leh-REEM"],
    "greetings.please": ["Lütfen", "LEWT-fehn"],
    "greetings.nice-to-meet-you": ["Memnun oldum", "mehm-NOON ohl-DOOM"],
    "greetings.my-name-is": ["Benim adım ___", "beh-NEEM ah-DUHM ___"],
    "greetings.dont-understand": ["Anlamıyorum", "ahn-lah-muh-YOH-room"],
    "greetings.speak-english": ["İngilizce konuşuyor musunuz?", "een-gee-LEEZ-jeh koh-noo-shoo-YOHR moo-soo-NOOZ"],
    "greetings.dont-speak-language": ["Türkçe iyi konuşamıyorum", "TEWRK-cheh ee-YEE koh-noo-shah-muh-YOH-room"],
    "greetings.how-are-you": ["Nasılsınız?", "nah-suhl-suh-NUHZ"],

    // Getting Around
    "getting-around.where-is": ["___ nerede?", "___ neh-reh-DEH"],
    "getting-around.station": ["Tren istasyonu", "TREHN ees-tahs-yoh-NOO"],
    "getting-around.airport": ["Havalimanı", "hah-vah-lee-mah-NUH"],
    "getting-around.bus-stop": ["Otobüs durağı", "oh-toh-BEWS doo-rah-UH"],
    "getting-around.taxi": ["Taksi", "tahk-SEE"],
    "getting-around.platform": ["Peron", "peh-ROHN"],
    "getting-around.ticket": ["Bilet", "bee-LEHT"],
    "getting-around.one-ticket": ["Bir bilet, lütfen", "beer bee-LEHT LEWT-fehn"],
    "getting-around.train-to": ["Bu tren ___ gidiyor mu?", "boo TREHN ___ gee-dee-YOHR moo"],
    "getting-around.exit": ["Çıkış", "chuh-KUHSH"],
    "getting-around.entrance": ["Giriş", "gee-REESH"],
    "getting-around.left": ["Sol", "SOHL"],
    "getting-around.right": ["Sağ", "SAH"],
    "getting-around.straight-ahead": ["Düz ileri", "DEWZ ee-leh-REE"],
    "getting-around.far": ["Uzak mı?", "oo-ZAHK muh"],
    "getting-around.to-place": [
      "___ lütfen",
      "___ LEWT-fehn",
      "For a taxi. A place name takes an ending, as in “Havalimanına lütfen” (to the airport)",
    ],

    // Dining
    "dining.how-many": ["Kaç kişi?", "KAHCH kee-SHEE"],
    "dining.table-for": ["___ kişilik masa", "___ kee-shee-LEEK mah-SAH"],
    "dining.table-1": ["Bir kişilik masa", "beer kee-shee-LEEK mah-SAH"],
    "dining.table-2": ["İki kişilik masa", "ee-KEE kee-shee-LEEK mah-SAH"],
    "dining.table-3": ["Üç kişilik masa", "EWCH kee-shee-LEEK mah-SAH"],
    "dining.table-4": ["Dört kişilik masa", "DURT kee-shee-LEEK mah-SAH"],
    "dining.eat-in": ["Burada yiyeceğim", "boo-rah-DAH yee-yeh-jeh-EEM"],
    "dining.take-out": ["Paket olsun", "pah-KEHT ohl-SOON"],
    "dining.menu": ["Menü, lütfen", "meh-NEW LEWT-fehn"],
    "dining.recommend": ["Ne tavsiye edersiniz?", "neh tahv-see-YEH eh-dehr-see-NEEZ"],
    "dining.ill-have": ["Bunu alacağım", "boo-NOO ah-lah-jah-UHM"],
    "dining.one-more": ["Bir tane daha, lütfen", "beer tah-NEH dah-HAH LEWT-fehn"],
    "dining.same-again": ["Aynısından, lütfen", "eye-nuh-suhn-DAHN LEWT-fehn"],
    "dining.delicious": ["Çok lezzetli", "chohk lehz-zeht-LEE"],
    "dining.cheers": ["Şerefe!", "sheh-reh-FEH"],
    "dining.water": ["Su, lütfen", "SOO LEWT-fehn"],
    "dining.check": ["Hesap, lütfen", "heh-SAHP LEWT-fehn"],
    "dining.english-menu": ["İngilizce menünüz var mı?", "een-gee-LEEZ-jeh meh-new-NEWZ VAHR muh"],
    "dining.allergy": ["___ alerjim var", "___ ah-lehr-JEEM VAHR"],
    "dining.vegetarian": ["Vejetaryenim", "veh-zheh-tahr-yeh-NEEM"],
    "dining.hot": ["Sıcak", "suh-JAHK"],
    "dining.cold": ["Soğuk", "soh-OOK"],
    "dining.service-included": [
      "Servis dahil mi?",
      "sehr-VEES dah-HEEL mee",
      "A service charge is often on the bill; leaving about ten per cent on top is normal",
    ],

    // Shopping
    "shopping.how-much": ["Bu ne kadar?", "boo neh kah-DAHR"],
    "shopping.just-looking": ["Sadece bakıyorum, teşekkürler", "SAH-deh-jeh bah-kuh-YOH-room teh-shehk-kewr-LEHR"],
    "shopping.do-you-have": ["___ var mı?", "___ VAHR muh"],
    "shopping.ill-take-it": ["Bunu alıyorum", "boo-NOO ah-luh-YOH-room"],
    "shopping.pay-card": ["Kartla ödeyebilir miyim?", "kahrt-LAH ur-deh-yeh-bee-LEER mee-YEEM"],
    "shopping.cash": ["Nakit", "nah-KEET"],
    "shopping.tax-free": ["Tax free", "tahks FREE"],
    "shopping.receipt": ["Fiş", "FEESH"],
    "shopping.too-expensive": ["Çok pahalı", "chohk pah-hah-LUH"],
    "shopping.smaller-size": ["Daha küçük bedeni var mı?", "dah-HAH kew-CHEWK beh-deh-NEE VAHR muh"],
    "shopping.bigger-size": ["Daha büyük bedeni var mı?", "dah-HAH bew-YEWK beh-deh-NEE VAHR muh"],
    "shopping.try-on": ["Deneyebilir miyim?", "deh-neh-yeh-bee-LEER mee-YEEM"],

    // Hotel
    "hotel.reservation": ["Rezervasyonum var", "reh-zehr-vahs-yoh-NOOM VAHR"],
    "hotel.check-in": ["Check-in", "CHEHK een"],
    "hotel.check-out": ["Check-out", "CHEHK owt"],
    "hotel.key": ["Anahtar", "ah-nah-TAHR"],
    "hotel.luggage": ["Bagaj", "bah-GAHZH"],
    "hotel.keep-luggage": ["Bagajımı saklayabilir misiniz?", "bah-gah-zhuh-MUH sahk-lah-yah-bee-LEER mee-see-NEEZ"],
    "hotel.luggage-until": [
      "Bagajımı saat üçe kadar saklayabilir misiniz?",
      "bah-gah-zhuh-MUH sah-AHT ew-CHEH kah-DAHR sahk-lah-yah-bee-LEER mee-see-NEEZ",
      "“Saat üçe kadar” means “until three o’clock”. Say “öğleden sonra” (ur-leh-DEHN sohn-RAH) to make it afternoon",
    ],
    "hotel.breakfast": ["Kahvaltı dahil mi?", "kah-vahl-TUH dah-HEEL mee"],
    "hotel.towel": ["Havlu", "hahv-LOO"],
    "hotel.wifi": ["Wi-Fi var mı?", "vay-FAY VAHR muh"],
    "hotel.wifi-password": ["Wi-Fi şifresi nedir?", "vay-FAY sheef-reh-SEE neh-DEER"],
    "hotel.checkout-time": ["Check-out saat kaçta?", "CHEHK owt sah-AHT kahch-TAH"],

    // Emergencies & Health
    "emergencies.help": ["İmdat!", "eem-DAHT"],
    "emergencies.ambulance": [
      "Ambulans çağırın",
      "ahm-boo-LAHNS chah-uh-RUHN",
      "The emergency number across Turkey is 112",
    ],
    "emergencies.police": ["Polis çağırın", "poh-LEES chah-uh-RUHN"],
    "emergencies.doctor": ["Doktora ihtiyacım var", "dohk-toh-RAH eeh-tee-yah-JUHM VAHR"],
    "emergencies.sick": ["Hastayım", "hahs-tah-YUHM"],
    "emergencies.hospital": ["Hastane", "hahs-tah-NEH"],
    "emergencies.pharmacy": ["Eczane", "ehj-zah-NEH"],
    "emergencies.hurts-here": ["Burası ağrıyor", "boo-rah-SUH ah-ruh-YOHR"],
    "emergencies.lost": ["Kayboldum", "kah-ee-bohl-DOOM"],
    "emergencies.lost-passport": ["Pasaportumu kaybettim", "pah-sah-pohr-too-MOO kah-ee-beht-TEEM"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Tuvalet nerede?", "too-vah-LEHT neh-reh-DEH"],
    "everyday.take-photo": ["Fotoğraf çekebilir miyim?", "foh-toh-RAHF cheh-keh-bee-LEER mee-YEEM"],
    "everyday.is-ok": ["Tamam mı?", "tah-MAHM muh"],
    "everyday.its-ok": ["Sorun değil", "soh-ROON deh-EEL"],
    "everyday.one-moment": ["Bir dakika, lütfen", "beer dah-kee-KAH LEWT-fehn"],
    "everyday.understood": ["Anlıyorum", "ahn-luh-YOH-room"],
    "everyday.slowly": ["Daha yavaş, lütfen", "dah-HAH yah-VAHSH LEWT-fehn"],
    "everyday.say-again": ["Tekrar edebilir misiniz?", "tehk-RAHR eh-deh-bee-LEER mee-see-NEEZ"],
    "everyday.beautiful": ["Çok güzel", "chohk gew-ZEHL"],
    "everyday.great": ["Harika!", "hah-ree-KAH"],
    "everyday.no-smoking": ["Sigara içilmez", "see-gah-RAH ee-cheel-MEHZ"],
    "everyday.what-time": ["Saat kaç?", "sah-AHT KAHCH"],
    "everyday.im-from": [
      "Ben ___ ülkesindenim",
      "behn ___ ewl-keh-seen-deh-NEEM",
      "Literally “I am from the country of ___”, which works for any country name",
    ],

    // Numbers
    "numbers.0": ["sıfır", "SUH-fuhr"],
    "numbers.1": ["bir", "BEER"],
    "numbers.2": ["iki", "ee-KEE"],
    "numbers.3": ["üç", "EWCH"],
    "numbers.4": ["dört", "DURT"],
    "numbers.5": ["beş", "BEHSH"],
    "numbers.6": ["altı", "ahl-TUH"],
    "numbers.7": ["yedi", "yeh-DEE"],
    "numbers.8": ["sekiz", "seh-KEEZ"],
    "numbers.9": ["dokuz", "doh-KOOZ"],
    "numbers.10": ["on", "OHN"],
    "numbers.20": ["yirmi", "yeer-MEE"],
    "numbers.30": ["otuz", "oh-TOOZ"],
    "numbers.40": ["kırk", "KUHRK"],
    "numbers.50": ["elli", "ehl-LEE"],
    "numbers.100": ["yüz", "YEWZ"],
    "numbers.1000": ["bin", "BEEN"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Bira", "bee-RAH"],
    "alcoholic-drinks.draft-beer": ["Fıçı bira", "fuh-CHUH bee-RAH"],
    "alcoholic-drinks.red-wine": ["Kırmızı şarap", "kuhr-muh-ZUH shah-RAHP"],
    "alcoholic-drinks.white-wine": ["Beyaz şarap", "beh-YAHZ shah-RAHP"],
    "alcoholic-drinks.sparkling-wine": ["Köpüklü şarap", "kur-pewk-LEW shah-RAHP"],
    "alcoholic-drinks.whisky": ["Viski", "vees-KEE"],
    "alcoholic-drinks.vodka": ["Votka", "voht-KAH"],
    "alcoholic-drinks.gin": ["Cin", "JEEN"],
    "alcoholic-drinks.rum": ["Rom", "ROHM"],
    "alcoholic-drinks.cocktail": ["Kokteyl", "kohk-TAYL"],
    "alcoholic-drinks.with-ice": ["Buzlu", "booz-LOO"],
    "alcoholic-drinks.no-ice": ["Buzsuz", "booz-SOOZ"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Su", "SOO"],
    "non-alcoholic-drinks.sparkling-water": ["Maden suyu", "mah-DEHN soo-YOO"],
    "non-alcoholic-drinks.coffee": ["Kahve", "kah-VEH"],
    "non-alcoholic-drinks.tea": ["Çay", "CHAHY"],
    "non-alcoholic-drinks.milk": ["Süt", "SEWT"],
    "non-alcoholic-drinks.orange-juice": ["Portakal suyu", "pohr-tah-KAHL soo-YOO"],
    "non-alcoholic-drinks.apple-juice": ["Elma suyu", "ehl-MAH soo-YOO"],
    "non-alcoholic-drinks.soda": ["Gazoz", "gah-ZOHZ"],
    "non-alcoholic-drinks.lemonade": ["Limonata", "lee-moh-NAH-tah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable — usually the last of each word" },
    { symbol: "uh", meaning: "ı (dotless i): a relaxed “uh”, like the a in “about”" },
    { symbol: "ur", meaning: "ö: like “ur” in “fur”, without the r" },
    { symbol: "ew", meaning: "ü: say “ee” with tightly rounded lips" },
    { symbol: "ch  sh", meaning: "ç and ş" },
    { symbol: "j  zh", meaning: "Turkish c is “j” as in “jam”; Turkish j is “zh”, the s in “measure”" },
    { symbol: "ee", meaning: "i (with the dot), always a clear “ee”" },
    { symbol: "ah  eh  oh  oo", meaning: "short, pure vowels — no glide, unlike English" },
    { symbol: "y", meaning: "as in “yes”; ğ is silent and only lengthens the vowel before it" },
    { symbol: "r", meaning: "a quick tap of the tongue, not the English r" },
  ],
});
