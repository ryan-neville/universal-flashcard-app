// Arabic pack (ar-SA voice, Modern Standard Arabic).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Modern Standard only — no
// dialect. Text is written without vowel marks, as it is on signs and in print.
// Where a phrase changes when spoken to or by a woman, the masculine form is the
// card and the feminine form is given in `detail`. Numbers show the Eastern Arabic
// numeral in `detail`.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS. Short vowels a / i / u, long vowels ah / ee / oo; the throat
// consonants are hh (ح), ' (ع and the hamza), q (ق), gh (غ) and kh (خ).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ar = definePack({
  lang: "ar",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["مرحبا", "MAR-hha-ban"],
    "greetings.good-evening": ["مساء الخير", "ma-SAH al-KHAYR"],
    "greetings.good-night": [
      "تصبح على خير",
      "tus-BIHH-hu 'a-la KHAYR",
      "To a woman: تصبحين على خير (tus-bi-HHEEN 'a-la KHAYR)",
    ],
    "greetings.goodbye": ["مع السلامة", "ma'a as-sa-LAH-ma"],
    "greetings.see-you-later": [
      "أراك لاحقا",
      "a-RAH-ka LAH-hhi-qan",
      "To a woman: أراك لاحقا (a-RAH-ki LAH-hhi-qan)",
    ],
    "greetings.thank-you": ["شكرا", "SHUK-ran"],
    "greetings.thank-you-very-much": ["شكرا جزيلا", "SHUK-ran ja-ZEE-lan"],
    "greetings.youre-welcome": ["عفوا", "'AF-wan"],
    "greetings.yes": ["نعم", "NA'am"],
    "greetings.no": ["لا", "LAH"],
    "greetings.excuse-me": ["عذرا", "'UDH-ran"],
    "greetings.sorry": ["آسف", "AH-sif", "Woman: آسفة (AH-si-fa)"],
    "greetings.please": ["من فضلك", "min FAD-lik", "To a woman: من فضلك (min FAD-li-ki)"],
    "greetings.nice-to-meet-you": [
      "تشرفت بمعرفتك",
      "ta-SHAR-raf-tu bi-ma'-ri-FA-tik",
      "To a woman: -FA-ti-ki",
    ],
    "greetings.my-name-is": ["اسمي ___", "IS-mee ___"],
    "greetings.dont-understand": ["لا أفهم", "lah AF-ham"],
    "greetings.speak-english": [
      "هل تتحدث الإنجليزية؟",
      "hal ta-ta-HHAD-dath al-in-jee-LEE-zee-ya",
      "To a woman: تتحدثين (ta-ta-hhad-da-THEEN)",
    ],
    "greetings.dont-speak-language": [
      "لا أتحدث العربية جيدا",
      "lah a-ta-HHAD-dath al-'a-ra-BEE-ya JAY-yi-dan",
    ],
    "greetings.how-are-you": [
      "كيف حالك؟",
      "kayf HHAH-lak",
      "To a woman: كيف حالك (kayf HHAH-lik)",
    ],

    // Getting Around
    "getting-around.where-is": ["أين ___؟", "AY-na ___"],
    "getting-around.station": ["محطة القطار", "ma-HHAT-tat al-qi-TAHR"],
    "getting-around.airport": ["المطار", "al-ma-TAHR"],
    "getting-around.bus-stop": ["موقف الحافلات", "MAW-qif al-hhah-fi-LAHT"],
    "getting-around.taxi": ["تاكسي", "TAK-see"],
    "getting-around.platform": ["الرصيف", "ar-ra-SEEF"],
    "getting-around.ticket": ["تذكرة", "TADH-ka-ra"],
    "getting-around.one-ticket": ["تذكرة واحدة من فضلك", "TADH-ka-ra WAH-hhi-da min FAD-lik"],
    "getting-around.train-to": [
      "هل يذهب هذا القطار إلى ___؟",
      "hal YADH-hab HAH-dha al-qi-TAHR i-LAH ___",
    ],
    "getting-around.exit": ["مخرج", "MAKH-raj"],
    "getting-around.entrance": ["مدخل", "MAD-khal"],
    "getting-around.left": ["إلى اليسار", "i-LAH al-ya-SAHR"],
    "getting-around.right": ["إلى اليمين", "i-LAH al-ya-MEEN"],
    "getting-around.straight-ahead": ["إلى الأمام", "i-LAH al-a-MAHM"],
    "getting-around.far": ["هل هو بعيد؟", "hal HU-wa ba-'EED"],
    "getting-around.to-place": ["إلى ___ من فضلك", "i-LAH ___ min FAD-lik"],

    // Dining
    "dining.how-many": ["كم شخصا؟", "kam SHAKH-san"],
    "dining.table-for": ["طاولة لـ ___ أشخاص", "TAH-wi-la li ___ ash-KHAHS"],
    "dining.table-1": ["طاولة لشخص واحد", "TAH-wi-la li-SHAKHS WAH-hhid"],
    "dining.table-2": ["طاولة لشخصين", "TAH-wi-la li-shakh-SAYN"],
    "dining.table-3": ["طاولة لثلاثة أشخاص", "TAH-wi-la li-tha-LAH-tha ash-KHAHS"],
    "dining.table-4": ["طاولة لأربعة أشخاص", "TAH-wi-la li-AR-ba-'a ash-KHAHS"],
    "dining.eat-in": ["للأكل هنا", "lil-AKL HU-na"],
    "dining.take-out": ["سفري", "SAF-ree"],
    "dining.menu": ["قائمة الطعام من فضلك", "QAH-i-mat at-ta-'AHM min FAD-lik"],
    "dining.recommend": [
      "ماذا تنصح؟",
      "MAH-dha TAN-sahh",
      "To a woman: ماذا تنصحين (MAH-dha tan-sa-HHEEN)",
    ],
    "dining.ill-have": ["سآخذ هذا", "sa-AH-khudh HAH-dha"],
    "dining.one-more": ["واحد آخر من فضلك", "WAH-hhid AH-khar min FAD-lik"],
    "dining.same-again": ["نفس الشيء من فضلك", "nafs ash-SHAY' min FAD-lik"],
    "dining.delicious": ["لذيذ", "la-DHEEDH"],
    "dining.cheers": ["في صحتك", "fee SIH-hha-tik"],
    "dining.water": ["ماء من فضلك", "MAH' min FAD-lik"],
    "dining.check": ["الحساب من فضلك", "al-hhi-SAHB min FAD-lik"],
    "dining.english-menu": [
      "هل توجد قائمة بالإنجليزية؟",
      "hal TOO-jad QAH-i-ma bil-in-jee-LEE-zee-ya",
    ],
    "dining.allergy": ["عندي حساسية من ___", "'IN-dee hha-sa-SEE-ya min ___"],
    "dining.vegetarian": [
      "أنا نباتي",
      "A-na na-BAH-tee",
      "Woman: أنا نباتية (A-na na-bah-TEE-ya)",
    ],
    "dining.hot": ["ساخن", "SAH-khin"],
    "dining.cold": ["بارد", "BAH-rid"],
    "dining.service-included": ["هل الخدمة مشمولة؟", "hal al-KHID-ma mash-MOO-la"],

    // Shopping
    "shopping.how-much": ["بكم هذا؟", "bi-KAM HAH-dha"],
    "shopping.just-looking": ["أنا أتفرج فقط، شكرا", "A-na a-ta-FAR-raj FA-qat SHUK-ran"],
    "shopping.do-you-have": [
      "هل لديك ___؟",
      "hal la-DAY-ka ___",
      "To a woman: لديك (la-DAY-ki)",
    ],
    "shopping.ill-take-it": ["سآخذه", "sa-AH-khu-dhu"],
    "shopping.pay-card": [
      "هل يمكنني الدفع بالبطاقة؟",
      "hal yum-KI-nu-nee ad-DAF' bil-bi-TAH-qa",
    ],
    "shopping.cash": ["نقدا", "NAQ-dan"],
    "shopping.tax-free": ["معفى من الضريبة", "mu'-FAH min ad-da-REE-ba"],
    "shopping.receipt": ["الإيصال", "al-ee-SAHL"],
    "shopping.too-expensive": ["هذا غالي جدا", "HAH-dha GHAH-lee JID-dan"],
    "shopping.smaller-size": ["هل لديك مقاس أصغر؟", "hal la-DAY-ka ma-QAHS AS-ghar"],
    "shopping.bigger-size": ["هل لديك مقاس أكبر؟", "hal la-DAY-ka ma-QAHS AK-bar"],
    "shopping.try-on": ["هل يمكنني تجربته؟", "hal yum-KI-nu-nee taj-ri-BA-tu-hu"],

    // Hotel
    "hotel.reservation": ["لدي حجز", "la-DAY HHAJZ"],
    "hotel.check-in": ["تسجيل الوصول", "tas-JEEL al-wu-SOOL"],
    "hotel.check-out": ["تسجيل المغادرة", "tas-JEEL al-mu-ghah-DA-ra"],
    "hotel.key": ["المفتاح", "al-mif-TAHHH"],
    "hotel.luggage": ["الأمتعة", "al-AM-ti-'a"],
    "hotel.keep-luggage": [
      "هل يمكنك حفظ أمتعتي؟",
      "hal yum-KI-nu-ka HHIFDH am-ti-'A-tee",
      "To a woman: يمكنك (yum-KI-nu-ki)",
    ],
    "hotel.luggage-until": [
      "هل يمكنك حفظ أمتعتي حتى الساعة الثالثة عصرا؟",
      "hal yum-KI-nu-ka HHIFDH am-ti-'A-tee HHAT-ta as-SAH-'a ath-THAH-li-tha 'AS-ran",
      "To a woman: يمكنك (yum-KI-nu-ki)",
    ],
    "hotel.breakfast": ["هل الإفطار مشمول؟", "hal al-if-TAHR mash-MOOL"],
    "hotel.towel": ["منشفة", "min-SHA-fa"],
    "hotel.wifi": ["هل يوجد واي فاي؟", "hal YOO-jad way-FYE"],
    "hotel.wifi-password": [
      "ما هي كلمة مرور الواي فاي؟",
      "mah HEE-ya KA-li-mat mu-ROOR al-way-FYE",
    ],
    "hotel.checkout-time": ["ما هو وقت المغادرة؟", "mah HU-wa WAQT al-mu-ghah-DA-ra"],

    // Emergencies & Health
    "emergencies.help": ["النجدة!", "an-NAJ-da"],
    "emergencies.ambulance": [
      "اتصل بالإسعاف",
      "it-TA-sil bil-is-'AHF",
      "To a woman: اتصلي بالإسعاف (it-TA-si-lee bil-is-'AHF)",
    ],
    "emergencies.police": [
      "اتصل بالشرطة",
      "it-TA-sil bish-SHUR-ta",
      "To a woman: اتصلي بالشرطة (it-TA-si-lee bish-SHUR-ta)",
    ],
    "emergencies.doctor": ["أحتاج إلى طبيب", "ahh-TAHJ i-LAH ta-BEEB"],
    "emergencies.sick": ["أنا مريض", "A-na ma-REED", "Woman: أنا مريضة (A-na ma-REE-da)"],
    "emergencies.hospital": ["المستشفى", "al-mus-tash-FA"],
    "emergencies.pharmacy": ["الصيدلية", "as-say-da-LEE-ya"],
    "emergencies.hurts-here": ["أشعر بألم هنا", "ash-'UR bi-A-lam HU-na"],
    "emergencies.lost": ["أنا ضائع", "A-na DAH-i'", "Woman: أنا ضائعة (A-na DAH-i-'a)"],
    "emergencies.lost-passport": ["فقدت جواز سفري", "FA-qad-tu ja-WAHZ sa-FA-ree"],

    // Useful Everyday Phrases
    "everyday.restroom": ["أين دورة المياه؟", "AY-na DAW-rat al-mi-YAH"],
    "everyday.take-photo": ["هل يمكنني التقاط صورة؟", "hal yum-KI-nu-nee il-ti-QAHT SOO-ra"],
    "everyday.is-ok": ["هل هذا مناسب؟", "hal HAH-dha mu-NAH-sib"],
    "everyday.its-ok": ["لا مشكلة", "lah MUSH-ki-la"],
    "everyday.one-moment": ["لحظة من فضلك", "LAHH-dha min FAD-lik"],
    "everyday.understood": ["فهمت", "fa-HIM-tu"],
    "everyday.slowly": ["ببطء من فضلك", "bi-BUT' min FAD-lik"],
    "everyday.say-again": [
      "هل يمكنك أن تعيد ذلك؟",
      "hal yum-KI-nu-ka an tu-'EED DHAH-lik",
      "To a woman: تعيدين (tu-'ee-DEEN)",
    ],
    "everyday.beautiful": ["هذا جميل", "HAH-dha ja-MEEL"],
    "everyday.great": ["رائع!", "RAH-i'"],
    "everyday.no-smoking": ["ممنوع التدخين", "mam-NOO' at-tad-KHEEN"],
    "everyday.what-time": ["كم الساعة؟", "kam as-SAH-'a"],
    "everyday.im-from": ["أنا من ___", "A-na min ___"],

    // Numbers (Eastern Arabic numeral in the detail line)
    "numbers.0": ["صفر", "SIFR", "٠"],
    "numbers.1": ["واحد", "WAH-hhid", "١"],
    "numbers.2": ["اثنان", "ith-NAHN", "٢"],
    "numbers.3": ["ثلاثة", "tha-LAH-tha", "٣"],
    "numbers.4": ["أربعة", "AR-ba-'a", "٤"],
    "numbers.5": ["خمسة", "KHAM-sa", "٥"],
    "numbers.6": ["ستة", "SIT-ta", "٦"],
    "numbers.7": ["سبعة", "SAB-'a", "٧"],
    "numbers.8": ["ثمانية", "tha-MAH-ni-ya", "٨"],
    "numbers.9": ["تسعة", "TIS-'a", "٩"],
    "numbers.10": ["عشرة", "'ASH-ra", "١٠"],
    "numbers.20": ["عشرون", "'ish-ROON", "٢٠"],
    "numbers.30": ["ثلاثون", "tha-la-THOON", "٣٠"],
    "numbers.40": ["أربعون", "ar-ba-'OON", "٤٠"],
    "numbers.50": ["خمسون", "kham-SOON", "٥٠"],
    "numbers.100": ["مئة", "MI-'a", "١٠٠"],
    "numbers.1000": ["ألف", "ALF", "١٠٠٠"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["بيرة", "BEE-ra"],
    "alcoholic-drinks.draft-beer": ["بيرة من البرميل", "BEE-ra min al-bar-MEEL"],
    "alcoholic-drinks.red-wine": ["نبيذ أحمر", "na-BEEDH AHH-mar"],
    "alcoholic-drinks.white-wine": ["نبيذ أبيض", "na-BEEDH AB-yad"],
    "alcoholic-drinks.sparkling-wine": ["نبيذ فوار", "na-BEEDH faw-WAHR"],
    "alcoholic-drinks.whisky": ["ويسكي", "WIS-kee"],
    "alcoholic-drinks.vodka": ["فودكا", "FOOD-ka"],
    "alcoholic-drinks.gin": ["جين", "JEEN"],
    "alcoholic-drinks.rum": ["روم", "ROOM"],
    "alcoholic-drinks.cocktail": ["كوكتيل", "kook-TAYL"],
    "alcoholic-drinks.with-ice": ["مع ثلج", "ma'a THALJ"],
    "alcoholic-drinks.no-ice": ["بدون ثلج", "bi-DOON THALJ"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["ماء", "MAH'"],
    "non-alcoholic-drinks.sparkling-water": ["ماء غازي", "MAH' GHAH-zee"],
    "non-alcoholic-drinks.coffee": ["قهوة", "QAH-wa"],
    "non-alcoholic-drinks.tea": ["شاي", "SHAH-ee"],
    "non-alcoholic-drinks.milk": ["حليب", "hha-LEEB"],
    "non-alcoholic-drinks.orange-juice": ["عصير برتقال", "'a-SEER bur-tu-QAHL"],
    "non-alcoholic-drinks.apple-juice": ["عصير تفاح", "'a-SEER tuf-FAHHH"],
    "non-alcoholic-drinks.soda": ["مشروب غازي", "mash-ROOB GHAH-zee"],
    "non-alcoholic-drinks.lemonade": ["ليمونادة", "lay-moo-NAH-da"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "kh", meaning: "Scottish “loch” (خ)" },
    { symbol: "gh", meaning: "a gargled r, like the French r (غ)" },
    { symbol: "hh", meaning: "a breathy h from deep in the throat, as if fogging a mirror (ح)" },
    { symbol: "'", meaning: "a catch in the throat (ع) — 'ayn — or a glottal stop (the hamza)" },
    { symbol: "q", meaning: "a k made further back in the throat (ق)" },
    { symbol: "dh  th", meaning: "dh is the th in “this” (ذ); th is the th in “think” (ث)" },
    { symbol: "a  i  u", meaning: "short vowels: a as in “cat”, i as in “sit”, u as in “put”" },
    { symbol: "ah  ee  oo", meaning: "long vowels: hold them about twice as long" },
    { symbol: "s  d  t  dh", meaning: "the “heavy” letters (ص ض ط ظ) are written plain; say them with a fuller mouth" },
    { symbol: "Arabic reads right to left", meaning: "the numeral under a number is the Eastern Arabic digit" },
  ],
});
