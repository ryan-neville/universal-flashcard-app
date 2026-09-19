// Japanese pack (ja-JP).
//
// Built from the same universal catalogue as every other pack, with all the
// Japan-specific sections of the original app removed (kana decks, menu guide,
// regional delicacies, counters, onsen, sake).
//
// The `pronunciation` field is the Hepburn romaji the app has always shown
// (this was the `romaji` field before the app went multi-language). It is
// already readable by an English speaker, so it is kept as is rather than
// re-spelled, and — as Japanese has no stress accent — carries no CAPITALS.
//
// Wording of every card that existed in the original app is kept exactly, so
// its pre-rendered clip carries over, with one deliberate exception:
// greetings.dont-speak-language said 分かりません ("I don't understand Japanese
// much") and now says 話せません ("I can't speak it well"), which is what the
// English card means. Starred/hidden cards are stored by id, so they are
// unaffected. Claude-drafted for the new cards, NOT native-reviewed.
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ja = definePack({
  lang: "ja",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["こんにちは", "Konnichiwa"],
    "greetings.good-evening": ["こんばんは", "Konbanwa"],
    "greetings.good-night": ["おやすみなさい", "Oyasuminasai"],
    "greetings.goodbye": ["さようなら", "Sayounara"],
    "greetings.see-you-later": ["またね", "Mata ne", "Casual"],
    "greetings.thank-you": ["ありがとうございます", "Arigatou gozaimasu"],
    "greetings.thank-you-very-much": ["どうもありがとうございます", "Doumo arigatou gozaimasu"],
    "greetings.youre-welcome": ["どういたしまして", "Dou itashimashite"],
    "greetings.yes": ["はい", "Hai"],
    "greetings.no": ["いいえ", "Iie"],
    "greetings.excuse-me": ["すみません", "Sumimasen"],
    "greetings.sorry": ["ごめんなさい", "Gomen nasai"],
    "greetings.please": ["お願いします", "Onegaishimasu"],
    "greetings.nice-to-meet-you": ["はじめまして", "Hajimemashite"],
    "greetings.my-name-is": ["私は___です", "Watashi wa ___ desu"],
    "greetings.dont-understand": ["わかりません", "Wakarimasen"],
    "greetings.speak-english": ["英語を話せますか?", "Eigo o hanasemasu ka?"],
    "greetings.dont-speak-language": ["日本語があまり話せません", "Nihongo ga amari hanasemasen"],
    "greetings.how-are-you": ["お元気ですか?", "Ogenki desu ka?"],

    // Getting Around
    "getting-around.where-is": ["___はどこですか?", "___ wa doko desu ka?"],
    "getting-around.station": ["駅", "Eki"],
    "getting-around.airport": ["空港", "Kuukou"],
    "getting-around.bus-stop": ["バス停", "Basu tei"],
    "getting-around.taxi": ["タクシー", "Takushii"],
    "getting-around.platform": ["ホーム", "Hoomu"],
    "getting-around.ticket": ["切符", "Kippu"],
    "getting-around.one-ticket": ["切符を一枚お願いします", "Kippu o ichimai onegaishimasu"],
    "getting-around.train-to": ["この電車は___に行きますか?", "Kono densha wa ___ ni ikimasu ka?"],
    "getting-around.exit": ["出口", "Deguchi"],
    "getting-around.entrance": ["入口", "Iriguchi"],
    "getting-around.left": ["左", "Hidari"],
    "getting-around.right": ["右", "Migi"],
    "getting-around.straight-ahead": ["まっすぐ", "Massugu"],
    "getting-around.far": ["遠いですか?", "Tooi desu ka?"],
    "getting-around.to-place": ["___までお願いします", "___ made onegaishimasu"],

    // Dining
    "dining.how-many": ["何名様ですか?", "Nan-mei-sama desu ka?"],
    "dining.table-for": ["___名です", "___ mei desu"],
    "dining.table-1": ["一人です", "Hitori desu"],
    "dining.table-2": ["二人です", "Futari desu"],
    "dining.table-3": ["三人です", "San-nin desu"],
    "dining.table-4": ["四人です", "Yo-nin desu"],
    "dining.eat-in": ["店内で", "Tennai de"],
    "dining.take-out": ["お持ち帰り", "Omochikaeri"],
    "dining.menu": ["メニューをお願いします", "Menyuu o onegaishimasu"],
    "dining.recommend": ["おすすめは何ですか?", "Osusume wa nan desu ka?"],
    "dining.ill-have": ["これをください", "Kore o kudasai"],
    "dining.one-more": ["もう一つください", "Mou hitotsu kudasai"],
    "dining.same-again": ["同じものをお願いします", "Onaji mono o onegaishimasu"],
    "dining.delicious": ["おいしい", "Oishii"],
    "dining.cheers": ["乾杯!", "Kanpai!"],
    "dining.water": ["水をお願いします", "Mizu o onegaishimasu"],
    "dining.check": ["お会計お願いします", "Okaikei onegaishimasu"],
    "dining.english-menu": ["英語のメニューはありますか?", "Eigo no menyuu wa arimasu ka?"],
    "dining.allergy": ["___のアレルギーがあります", "___ no arerugii ga arimasu"],
    "dining.vegetarian": ["ベジタリアンです", "Bejitarian desu"],
    "dining.hot": ["熱い", "Atsui"],
    "dining.cold": ["冷たい", "Tsumetai"],
    "dining.service-included": ["サービス料は含まれていますか?", "Saabisu-ryou wa fukumarete imasu ka?"],

    // Shopping
    "shopping.how-much": ["これはいくらですか?", "Kore wa ikura desu ka?"],
    "shopping.just-looking": ["見ているだけです", "Mite iru dake desu"],
    "shopping.do-you-have": ["___はありますか?", "___ wa arimasu ka?"],
    "shopping.ill-take-it": ["これをください", "Kore o kudasai"],
    "shopping.pay-card": ["カードで払えますか?", "Kaado de haraemasu ka?"],
    "shopping.cash": ["現金", "Genkin"],
    "shopping.tax-free": ["免税", "Menzei"],
    "shopping.receipt": ["レシート", "Reshiito"],
    "shopping.too-expensive": ["高いです", "Takai desu"],
    "shopping.smaller-size": ["もっと小さいサイズはありますか?", "Motto chiisai saizu wa arimasu ka?"],
    "shopping.bigger-size": ["もっと大きいサイズはありますか?", "Motto ookii saizu wa arimasu ka?"],
    "shopping.try-on": ["試着してもいいですか?", "Shichaku shite mo ii desu ka?"],

    // Hotel
    "hotel.reservation": ["予約しています", "Yoyaku shite imasu"],
    "hotel.check-in": ["チェックイン", "Chekku in"],
    "hotel.check-out": ["チェックアウト", "Chekku auto"],
    "hotel.key": ["鍵", "Kagi"],
    "hotel.luggage": ["荷物", "Nimotsu"],
    "hotel.keep-luggage": ["荷物、預かってもらえますか?", "Nimotsu, azukatte moraemasu ka?"],
    "hotel.luggage-until": [
      "午後3時まで荷物を預かってもらえますか?",
      "Gogo sanji made nimotsu o azukatte moraemasu ka?",
    ],
    "hotel.breakfast": ["朝食はついていますか?", "Choushoku wa tsuite imasu ka?"],
    "hotel.towel": ["タオル", "Taoru"],
    "hotel.wifi": ["Wi-Fiはありますか?", "Waifai wa arimasu ka?"],
    "hotel.wifi-password": ["Wi-Fiのパスワードは何ですか?", "Waifai no pasuwaado wa nan desu ka?"],
    "hotel.checkout-time": ["チェックアウトは何時ですか?", "Chekku auto wa nanji desu ka?"],

    // Emergencies & Health
    "emergencies.help": ["助けて!", "Tasukete!"],
    "emergencies.ambulance": ["救急車を呼んでください", "Kyuukyuusha o yonde kudasai"],
    "emergencies.police": ["警察を呼んでください", "Keisatsu o yonde kudasai"],
    "emergencies.doctor": ["医者が必要です", "Isha ga hitsuyou desu"],
    "emergencies.sick": ["具合が悪いです", "Guai ga warui desu"],
    "emergencies.hospital": ["病院", "Byouin"],
    "emergencies.pharmacy": ["薬局", "Yakkyoku"],
    "emergencies.hurts-here": ["ここが痛いです", "Koko ga itai desu"],
    "emergencies.lost": ["道に迷いました", "Michi ni mayoimashita"],
    "emergencies.lost-passport": ["パスポートをなくしました", "Pasupooto o nakushimashita"],

    // Useful Everyday Phrases
    "everyday.restroom": ["トイレはどこですか?", "Toire wa doko desu ka?"],
    "everyday.take-photo": ["写真を撮ってもいいですか?", "Shashin o totte mo ii desu ka?"],
    "everyday.is-ok": ["大丈夫ですか?", "Daijoubu desu ka?"],
    "everyday.its-ok": ["大丈夫です", "Daijoubu desu"],
    "everyday.one-moment": ["ちょっと待ってください", "Chotto matte kudasai"],
    "everyday.understood": ["わかりました", "Wakarimashita"],
    "everyday.slowly": ["ゆっくりお願いします", "Yukkuri onegaishimasu"],
    "everyday.say-again": ["もう一度言ってください", "Mou ichido itte kudasai"],
    "everyday.beautiful": ["きれいですね", "Kirei desu ne"],
    "everyday.great": ["すごい", "Sugoi"],
    "everyday.no-smoking": ["禁煙", "Kin'en"],
    "everyday.what-time": ["今何時ですか?", "Ima nanji desu ka?"],
    "everyday.im-from": ["___から来ました", "___ kara kimashita"],

    // Numbers
    "numbers.0": ["ゼロ", "Zero"],
    "numbers.1": ["一", "Ichi"],
    "numbers.2": ["二", "Ni"],
    "numbers.3": ["三", "San"],
    "numbers.4": ["四", "Yon / Shi"],
    "numbers.5": ["五", "Go"],
    "numbers.6": ["六", "Roku"],
    "numbers.7": ["七", "Nana / Shichi"],
    "numbers.8": ["八", "Hachi"],
    "numbers.9": ["九", "Kyuu"],
    "numbers.10": ["十", "Juu"],
    "numbers.20": ["二十", "Nijuu"],
    "numbers.30": ["三十", "Sanjuu"],
    "numbers.40": ["四十", "Yonjuu"],
    "numbers.50": ["五十", "Gojuu"],
    "numbers.100": ["百", "Hyaku"],
    "numbers.1000": ["千", "Sen"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["ビール", "Biiru"],
    "alcoholic-drinks.draft-beer": ["生ビール", "Nama biiru"],
    "alcoholic-drinks.red-wine": ["赤ワイン", "Aka wain"],
    "alcoholic-drinks.white-wine": ["白ワイン", "Shiro wain"],
    "alcoholic-drinks.sparkling-wine": ["スパークリングワイン", "Supaakuringu wain"],
    "alcoholic-drinks.whisky": ["ウイスキー", "Uisukii"],
    "alcoholic-drinks.vodka": ["ウォッカ", "Wokka"],
    "alcoholic-drinks.gin": ["ジン", "Jin"],
    "alcoholic-drinks.rum": ["ラム酒", "Ramu shu"],
    "alcoholic-drinks.cocktail": ["カクテル", "Kakuteru"],
    "alcoholic-drinks.with-ice": ["氷入りで", "Koori iri de"],
    "alcoholic-drinks.no-ice": ["氷なしで", "Koori nashi de"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["水", "Mizu"],
    "non-alcoholic-drinks.sparkling-water": ["炭酸水", "Tansansui"],
    "non-alcoholic-drinks.coffee": ["コーヒー", "Koohii"],
    "non-alcoholic-drinks.tea": ["お茶", "Ocha"],
    "non-alcoholic-drinks.milk": ["牛乳", "Gyuunyuu"],
    "non-alcoholic-drinks.orange-juice": ["オレンジジュース", "Orenji juusu"],
    "non-alcoholic-drinks.apple-juice": ["りんごジュース", "Ringo juusu"],
    "non-alcoholic-drinks.soda": ["ソーダ", "Sooda"],
    "non-alcoholic-drinks.lemonade": ["レモネード", "Remoneedo"],
  },

  pronunciationKey: [
    { symbol: "ou  oo  uu  ii  aa", meaning: "a long vowel: hold it about twice as long as a short one" },
    { symbol: "ch  sh  j  ts", meaning: "as in “church”, “ship”, “jam” and “cats”" },
    { symbol: "g", meaning: "always hard, as in “go” — never like “gem”" },
    { symbol: "r", meaning: "one quick tap of the tongue, between an English r, l and d" },
    { symbol: "kk  pp  tt  ss", meaning: "a doubled consonant: a tiny pause before it" },
    { symbol: "-masu  -desu", meaning: "the final u is barely voiced: “mahss”, “dess”" },
    { symbol: "n'", meaning: "the apostrophe splits n from the next vowel: Kin'en = kin-en" },
    { symbol: "no stress", meaning: "Japanese has no stress accent, so nothing is in CAPITALS" },
  ],
});
