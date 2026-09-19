// Portuguese pack (pt-BR, Brazilian Portuguese).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. Strangers get the polite forms
// ("o senhor / a senhora", or the verb alone); `detail` flags where a woman would
// change the wording. Brazilian pronunciation: final unstressed -o is "oo", final
// -e is "ee", and d/t before an "ee" sound become "j" and "ch" (de = jee).
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed).
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const pt = definePack({
  lang: "pt",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Olá", "oh-LAH"],
    "greetings.good-evening": [
      "Boa tarde",
      "BOH-ah TAHR-jee",
      "Used until dark; after dark say “boa noite”",
    ],
    "greetings.good-night": ["Boa noite", "BOH-ah NOY-chee"],
    "greetings.goodbye": ["Tchau", "CHOW", "More final: “Adeus” (ah-DEH-oos)"],
    "greetings.see-you-later": ["Até logo", "ah-TEH LOH-goo"],
    "greetings.thank-you": [
      "Obrigado",
      "oh-bree-GAH-doo",
      "Obrigada if you are a woman (oh-bree-GAH-dah)",
    ],
    "greetings.thank-you-very-much": [
      "Muito obrigado",
      "MWEEN-too oh-bree-GAH-doo",
      "Muito obrigada if you are a woman",
    ],
    "greetings.youre-welcome": ["De nada", "jee NAH-dah"],
    "greetings.yes": ["Sim", "SEEN"],
    "greetings.no": ["Não", "NOWN"],
    "greetings.excuse-me": ["Com licença", "kohn lee-SEHN-sah"],
    "greetings.sorry": ["Desculpe", "dehs-KOOW-pee"],
    "greetings.please": ["Por favor", "pohr fah-VOHR"],
    "greetings.nice-to-meet-you": ["Prazer", "prah-ZEHR"],
    "greetings.my-name-is": ["Meu nome é ___", "MEH-oo NOH-mee eh ___"],
    "greetings.dont-understand": ["Não entendo", "nown ehn-TEHN-doo"],
    "greetings.speak-english": [
      "O senhor fala inglês?",
      "oo seh-NYOHR FAH-lah een-GLEHS",
      "“A senhora” if you are speaking to a woman",
    ],
    "greetings.dont-speak-language": [
      "Não falo bem português",
      "nown FAH-loo bayn pohr-too-GEHS",
    ],
    "greetings.how-are-you": ["Como vai?", "KOH-moo VYE"],

    // Getting Around
    "getting-around.where-is": ["Onde fica ___?", "OHN-jee FEE-kah ___"],
    "getting-around.station": ["A estação", "ah ehs-tah-SOWN"],
    "getting-around.airport": ["O aeroporto", "oo ah-eh-roh-POHR-too"],
    "getting-around.bus-stop": ["O ponto de ônibus", "oo POHN-too jee OH-nee-boos"],
    "getting-around.taxi": ["O táxi", "oo TAHK-see"],
    "getting-around.platform": ["A plataforma", "ah plah-tah-FOHR-mah"],
    "getting-around.ticket": ["O bilhete", "oo bee-LYEH-chee"],
    "getting-around.one-ticket": ["Um bilhete, por favor", "oom bee-LYEH-chee pohr fah-VOHR"],
    "getting-around.train-to": ["Este trem vai para ___?", "EHS-chee trayn vye PAH-rah ___"],
    "getting-around.exit": ["Saída", "sah-EE-dah"],
    "getting-around.entrance": ["Entrada", "ehn-TRAH-dah"],
    "getting-around.left": ["À esquerda", "ah ehs-KEHR-dah"],
    "getting-around.right": ["À direita", "ah jee-RAY-tah"],
    "getting-around.straight-ahead": ["Em frente", "ayn FREHN-chee"],
    "getting-around.far": ["É longe?", "eh LOHN-zhee"],
    "getting-around.to-place": ["Para ___, por favor", "PAH-rah ___ pohr fah-VOHR"],

    // Dining
    "dining.how-many": ["Quantas pessoas?", "KWAHN-tahs peh-SOH-ahs"],
    "dining.table-for": ["Uma mesa para ___ pessoas", "OO-mah MEH-zah PAH-rah ___ peh-SOH-ahs"],
    "dining.table-1": ["Uma mesa para uma pessoa", "OO-mah MEH-zah PAH-rah OO-mah peh-SOH-ah"],
    "dining.table-2": ["Uma mesa para dois", "OO-mah MEH-zah PAH-rah DOYS"],
    "dining.table-3": ["Uma mesa para três", "OO-mah MEH-zah PAH-rah TREHS"],
    "dining.table-4": ["Uma mesa para quatro", "OO-mah MEH-zah PAH-rah KWAH-troo"],
    "dining.eat-in": ["Para comer aqui", "PAH-rah koh-MEHR ah-KEE"],
    "dining.take-out": ["Para levar", "PAH-rah leh-VAHR"],
    "dining.menu": ["O cardápio, por favor", "oo kahr-DAH-pyoo pohr fah-VOHR"],
    "dining.recommend": ["O que recomenda?", "oo kee heh-koh-MEHN-dah"],
    "dining.ill-have": ["Vou querer este", "voh keh-REHR EHS-chee"],
    "dining.one-more": ["Mais um, por favor", "mice OOM pohr fah-VOHR"],
    "dining.same-again": ["O mesmo, por favor", "oo MEHZ-moo pohr fah-VOHR"],
    "dining.delicious": ["Delicioso", "deh-lee-SYOH-zoo"],
    "dining.cheers": ["Saúde!", "sah-OO-jee"],
    "dining.water": ["Água, por favor", "AH-gwah pohr fah-VOHR"],
    "dining.check": ["A conta, por favor", "ah KOHN-tah pohr fah-VOHR"],
    "dining.english-menu": ["Tem cardápio em inglês?", "tayn kahr-DAH-pyoo ayn een-GLEHS"],
    "dining.allergy": ["Tenho alergia a ___", "TAYN-yoo ah-lehr-ZHEE-ah ah ___"],
    "dining.vegetarian": [
      "Sou vegetariano",
      "soh veh-zheh-tah-ree-AH-noo",
      "Vegetariana if you are a woman (veh-zheh-tah-ree-AH-nah)",
    ],
    "dining.hot": ["Quente", "KEHN-chee"],
    "dining.cold": ["Frio", "FREE-oo"],
    "dining.service-included": [
      "O serviço está incluído?",
      "oo sehr-VEE-soo ehs-TAH een-kloo-EE-doo",
    ],

    // Shopping
    "shopping.how-much": ["Quanto custa?", "KWAHN-too KOOS-tah"],
    "shopping.just-looking": [
      "Só estou olhando, obrigado",
      "soh ehs-TOH oh-LYAHN-doo oh-bree-GAH-doo",
      "Obrigada if you are a woman",
    ],
    "shopping.do-you-have": ["Tem ___?", "TAYN ___"],
    "shopping.ill-take-it": ["Vou levar", "voh leh-VAHR"],
    "shopping.pay-card": ["Posso pagar com cartão?", "POH-soo pah-GAHR kohn kahr-TOWN"],
    "shopping.cash": ["Dinheiro", "jeen-YAY-roo"],
    "shopping.tax-free": ["Livre de impostos", "LEE-vree jee eem-POHS-toos"],
    "shopping.receipt": ["O recibo", "oo heh-SEE-boo"],
    "shopping.too-expensive": ["É muito caro", "eh MWEEN-too KAH-roo"],
    "shopping.smaller-size": ["Tem um tamanho menor?", "tayn oom tah-MAHN-yoo meh-NOHR"],
    "shopping.bigger-size": ["Tem um tamanho maior?", "tayn oom tah-MAHN-yoo mah-YOHR"],
    "shopping.try-on": ["Posso experimentar?", "POH-soo ehs-peh-ree-mehn-TAHR"],

    // Hotel
    "hotel.reservation": ["Tenho uma reserva", "TAYN-yoo OO-mah heh-ZEHR-vah"],
    "hotel.check-in": ["Check-in", "CHEHK-een"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["A chave", "ah SHAH-vee"],
    "hotel.luggage": ["A bagagem", "ah bah-GAH-zhayn"],
    "hotel.keep-luggage": [
      "Pode guardar minha bagagem?",
      "POH-jee gwahr-DAHR MEEN-yah bah-GAH-zhayn",
    ],
    "hotel.luggage-until": [
      "Pode guardar minha bagagem até as três da tarde?",
      "POH-jee gwahr-DAHR MEEN-yah bah-GAH-zhayn ah-TEH ahs trehs dah TAHR-jee",
    ],
    "hotel.breakfast": [
      "O café da manhã está incluído?",
      "oo kah-FEH dah mahn-YAHN ehs-TAH een-kloo-EE-doo",
    ],
    "hotel.towel": ["Uma toalha", "OO-mah toh-AH-lyah"],
    "hotel.wifi": ["Tem wifi?", "tayn WEE-fee"],
    "hotel.wifi-password": ["Qual é a senha do wifi?", "kwow eh ah SEHN-yah doo WEE-fee"],
    "hotel.checkout-time": ["A que horas é o check-out?", "ah kee OH-rahs eh oo CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Socorro!", "soh-KOH-hoo"],
    "emergencies.ambulance": ["Chame uma ambulância", "SHAH-mee OO-mah ahm-boo-LAHN-syah"],
    "emergencies.police": ["Chame a polícia", "SHAH-mee ah poh-LEE-syah"],
    "emergencies.doctor": ["Preciso de um médico", "preh-SEE-zoo jee oom MEH-jee-koo"],
    "emergencies.sick": [
      "Estou doente",
      "ehs-TOH doh-EHN-chee",
    ],
    "emergencies.hospital": ["O hospital", "oo ohs-pee-TOW"],
    "emergencies.pharmacy": ["A farmácia", "ah fahr-MAH-syah"],
    "emergencies.hurts-here": ["Dói aqui", "DOY ah-KEE"],
    "emergencies.lost": [
      "Estou perdido",
      "ehs-TOH pehr-JEE-doo",
      "Perdida if you are a woman (pehr-JEE-dah)",
    ],
    "emergencies.lost-passport": ["Perdi meu passaporte", "pehr-JEE MEH-oo pah-sah-POHR-chee"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Onde fica o banheiro?", "OHN-jee FEE-kah oo bahn-YAY-roo"],
    "everyday.take-photo": ["Posso tirar uma foto?", "POH-soo chee-RAHR OO-mah FOH-too"],
    "everyday.is-ok": ["Tudo bem?", "TOO-doo BAYN"],
    "everyday.its-ok": ["Não tem problema", "nown tayn proh-BLEH-mah"],
    "everyday.one-moment": ["Um momento, por favor", "oom moh-MEHN-too pohr fah-VOHR"],
    "everyday.understood": ["Entendi", "ehn-tehn-JEE"],
    "everyday.slowly": ["Mais devagar, por favor", "mice jee-vah-GAHR pohr fah-VOHR"],
    "everyday.say-again": ["Pode repetir?", "POH-jee heh-peh-CHEER"],
    "everyday.beautiful": ["É lindo", "eh LEEN-doo"],
    "everyday.great": ["Ótimo!", "OH-chee-moo"],
    "everyday.no-smoking": ["Proibido fumar", "proh-ee-BEE-doo foo-MAHR"],
    "everyday.what-time": ["Que horas são?", "kee OH-rahs SOWN"],
    "everyday.im-from": ["Sou de ___", "soh jee ___"],

    // Numbers
    "numbers.0": ["zero", "ZEH-roo"],
    "numbers.1": ["um", "OOM"],
    "numbers.2": ["dois", "DOYS"],
    "numbers.3": ["três", "TREHS"],
    "numbers.4": ["quatro", "KWAH-troo"],
    "numbers.5": ["cinco", "SEEN-koo"],
    "numbers.6": ["seis", "SAYS"],
    "numbers.7": ["sete", "SEH-chee"],
    "numbers.8": ["oito", "OY-too"],
    "numbers.9": ["nove", "NOH-vee"],
    "numbers.10": ["dez", "DEHS"],
    "numbers.20": ["vinte", "VEEN-chee"],
    "numbers.30": ["trinta", "TREEN-tah"],
    "numbers.40": ["quarenta", "kwah-REHN-tah"],
    "numbers.50": ["cinquenta", "seen-KWEHN-tah"],
    "numbers.100": ["cem", "SAYN"],
    "numbers.1000": ["mil", "MEE-oo"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Uma cerveja", "OO-mah sehr-VEH-zhah"],
    "alcoholic-drinks.draft-beer": ["Um chope", "oom SHOH-pee"],
    "alcoholic-drinks.red-wine": ["Vinho tinto", "VEEN-yoo CHEEN-too"],
    "alcoholic-drinks.white-wine": ["Vinho branco", "VEEN-yoo BRAHN-koo"],
    "alcoholic-drinks.sparkling-wine": ["Espumante", "ehs-poo-MAHN-chee"],
    "alcoholic-drinks.whisky": ["Um uísque", "oom oo-EES-kee"],
    "alcoholic-drinks.vodka": ["Uma vodca", "OO-mah VOHD-kah"],
    "alcoholic-drinks.gin": ["Um gim", "oom ZHEEN"],
    "alcoholic-drinks.rum": ["Um rum", "oom HOON"],
    "alcoholic-drinks.cocktail": ["Um coquetel", "oom koh-keh-TEH-oo"],
    "alcoholic-drinks.with-ice": ["Com gelo", "kohn ZHEH-loo"],
    "alcoholic-drinks.no-ice": ["Sem gelo", "sayn ZHEH-loo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Água", "AH-gwah"],
    "non-alcoholic-drinks.sparkling-water": ["Água com gás", "AH-gwah kohn GAHS"],
    "non-alcoholic-drinks.coffee": ["Um café", "oom kah-FEH"],
    "non-alcoholic-drinks.tea": ["Um chá", "oom SHAH"],
    "non-alcoholic-drinks.milk": ["Leite", "LAY-chee"],
    "non-alcoholic-drinks.orange-juice": ["Suco de laranja", "SOO-koo jee lah-RAHN-zhah"],
    "non-alcoholic-drinks.apple-juice": ["Suco de maçã", "SOO-koo jee mah-SAHN"],
    "non-alcoholic-drinks.soda": ["Um refrigerante", "oom heh-free-zheh-RAHN-chee"],
    "non-alcoholic-drinks.lemonade": ["Uma limonada", "OO-mah lee-moh-NAH-dah"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "own  ayn  een  ohn  oom", meaning: "nasal vowels: let the sound go through your nose and barely say the n" },
    { symbol: "-oo  -ee at the end", meaning: "Brazilian final -o is “oo” and final -e is “ee”: FAH-loo, KEHN-chee" },
    { symbol: "j  ch", meaning: "d and t before an “ee” sound: DE = jee, TE = chee" },
    { symbol: "zh", meaning: "the s in “measure” (j, and g before e or i)" },
    { symbol: "h", meaning: "Brazilian initial r and rr: RUM = HOON, SOCORRO = soh-KOH-hoo" },
    { symbol: "ly  ny", meaning: "lh is ly as in “million”; nh is ny as in “canyon”" },
    { symbol: "sh", meaning: "as in “ship” (x, and ch)" },
    { symbol: "-oo (after a vowel)", meaning: "l closing a syllable sounds like oo: BRAH-zee-oo, dehs-KOOW-pee" },
    { symbol: "eye  ay  oy", meaning: "the vowels of “eye” (ai, mais = mice), “day” (ei) and “boy” (oi)" },
  ],
});
