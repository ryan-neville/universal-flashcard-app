// Portuguese pack (pt-PT, European Portuguese).
//
// Claude-drafted, NOT native-reviewed (`reviewed: false` in the registry). Do not
// rely on the emergency phrases in particular. It is written for Portugal, not
// Brazil: the vocabulary differs (comboio, autocarro, bilhete, ementa, casa de
// banho, pequeno-almoço, sumo, palavra-passe, cartão) and so does the sound.
// Strangers get the polite forms (the verb alone, or "o senhor / a senhora");
// `detail` flags where a woman would change the wording.
//
// Pronunciation follows docs/pronunciation-style.md: ASCII respelling, hyphens
// between syllables, the stressed syllable of every word of two or more syllables
// in CAPITALS (small function words are left unstressed). European Portuguese
// swallows its unstressed vowels: a final -e is almost silent (tarde is "TAHRD"),
// an unstressed a is "uh", and an unstressed o is "oo". Unlike Brazilian, d and t
// never turn into "j" and "ch", and a syllable-final s is "sh".
//
// Row shape: [text, pronunciation, detail?].

import { definePack } from "./types.ts";

export const ptPt = definePack({
  lang: "pt-pt",
  cards: {
    // Greetings & Basics
    "greetings.hello": ["Olá", "oh-LAH", "“Bom dia” (bohn DEE-uh) in the morning, “boa tarde” in the afternoon"],
    "greetings.good-evening": ["Boa tarde", "BOH-uh TAHRD", "Used until dark; after dark say “boa noite”"],
    "greetings.good-night": ["Boa noite", "BOH-uh NOYT"],
    "greetings.goodbye": ["Adeus", "uh-DEH-oosh", "Informal: “Tchau” (CHOW)"],
    "greetings.see-you-later": ["Até logo", "uh-TEH LOH-goo"],
    "greetings.thank-you": [
      "Obrigado",
      "oo-bree-GAH-doo",
      "Obrigada if you are a woman (oo-bree-GAH-duh)",
    ],
    "greetings.thank-you-very-much": [
      "Muito obrigado",
      "MWEEN-too oo-bree-GAH-doo",
      "Muito obrigada if you are a woman",
    ],
    "greetings.youre-welcome": ["De nada", "duh NAH-duh"],
    "greetings.yes": ["Sim", "SEEN"],
    "greetings.no": ["Não", "NOWN"],
    "greetings.excuse-me": ["Com licença", "kohn lee-SEHN-suh"],
    "greetings.sorry": ["Desculpe", "dush-KOOLP"],
    "greetings.please": ["Por favor", "poor fuh-VOHR"],
    "greetings.nice-to-meet-you": ["Prazer", "pruh-ZEHR"],
    "greetings.my-name-is": ["Chamo-me ___", "SHAH-moo-muh ___"],
    "greetings.dont-understand": ["Não percebo", "nown pur-SEH-boo", "“Não compreendo” (nown kohm-pree-EHN-doo) is more formal"],
    "greetings.speak-english": [
      "Fala inglês?",
      "FAH-luh een-GLAYSH",
      "“O senhor fala inglês?” to a man, “a senhora” to a woman, is more formal",
    ],
    "greetings.dont-speak-language": ["Não falo bem português", "nown FAH-loo bayn poor-too-GAYSH"],
    "greetings.how-are-you": ["Como está?", "KOH-moo shTAH", "Informal: “Como estás?” (KOH-moo shTAHSH)"],

    // Getting Around
    "getting-around.where-is": ["Onde fica ___?", "OHN-duh FEE-kuh ___"],
    "getting-around.station": ["Estação de comboios", "shtuh-SOWN duh kohm-BOY-oosh"],
    "getting-around.airport": ["Aeroporto", "uh-eh-roo-POHR-too"],
    "getting-around.bus-stop": ["Paragem de autocarro", "puh-RAH-zhayn duh ow-toh-KAH-rroo"],
    "getting-around.taxi": ["Táxi", "TAHK-see"],
    "getting-around.platform": ["Cais", "KAYSH", "“Plataforma” (pluh-tuh-FOHR-muh) is also used"],
    "getting-around.ticket": ["Bilhete", "bee-LYAYT"],
    "getting-around.one-ticket": ["Um bilhete, por favor", "oom bee-LYAYT poor fuh-VOHR"],
    "getting-around.train-to": ["Este comboio vai para ___?", "AYSHT kohm-BOY-oo VYE PAH-ruh ___"],
    "getting-around.exit": ["Saída", "suh-EE-duh"],
    "getting-around.entrance": ["Entrada", "ayn-TRAH-duh"],
    "getting-around.left": ["Esquerda", "shKAYR-duh"],
    "getting-around.right": ["Direita", "dee-RAY-tuh"],
    "getting-around.straight-ahead": ["Em frente", "ayn FRAYNT"],
    "getting-around.far": ["É longe?", "eh LOHNZH"],
    "getting-around.to-place": ["Para ___, por favor", "PAH-ruh ___ poor fuh-VOHR"],

    // Dining
    "dining.how-many": ["Quantas pessoas?", "KWAHN-tuhsh puh-SOH-uhsh"],
    "dining.table-for": ["Uma mesa para ___ pessoas", "OO-muh MAY-zuh PAH-ruh ___ puh-SOH-uhsh"],
    "dining.table-1": ["Uma mesa para uma pessoa", "OO-muh MAY-zuh PAH-ruh OO-muh puh-SOH-uh"],
    "dining.table-2": ["Uma mesa para duas pessoas", "OO-muh MAY-zuh PAH-ruh DOO-uhsh puh-SOH-uhsh"],
    "dining.table-3": ["Uma mesa para três pessoas", "OO-muh MAY-zuh PAH-ruh TRAYSH puh-SOH-uhsh"],
    "dining.table-4": ["Uma mesa para quatro pessoas", "OO-muh MAY-zuh PAH-ruh KWAH-troo puh-SOH-uhsh"],
    "dining.eat-in": ["Para comer aqui", "PAH-ruh koo-MAYR uh-KEE"],
    "dining.take-out": ["Para levar", "PAH-ruh luh-VAHR"],
    "dining.menu": ["A ementa, por favor", "uh ee-MEHN-tuh poor fuh-VOHR", "In Portugal the menu is the “ementa”; “cardápio” is Brazilian"],
    "dining.recommend": ["O que recomenda?", "oo kuh rruh-koo-MEHN-duh"],
    "dining.ill-have": ["Vou querer isto", "VOH kuh-RAYR EESH-too"],
    "dining.one-more": ["Mais um, por favor", "MYSH oom poor fuh-VOHR", "Mais uma for a feminine word, such as “cerveja” (a beer)"],
    "dining.same-again": ["O mesmo, por favor", "oo MAYSH-moo poor fuh-VOHR"],
    "dining.delicious": ["Delicioso", "duh-lee-see-OH-zoo", "Deliciosa for a feminine word (duh-lee-see-OH-zuh); “Está ótimo” (shTAH OH-tee-moo) also works"],
    "dining.cheers": ["Saúde!", "suh-OO-duh", "“Tchim-tchim” (CHEEM-CHEEM) is a casual toast"],
    "dining.water": ["Água, por favor", "AH-gwuh poor fuh-VOHR"],
    "dining.check": ["A conta, por favor", "uh KOHN-tuh poor fuh-VOHR"],
    "dining.english-menu": ["Tem ementa em inglês?", "tayn ee-MEHN-tuh ayn een-GLAYSH"],
    "dining.allergy": [
      "Sou alérgico a ___",
      "soh uh-LEHR-zhee-koo uh ___",
      "Alérgica if you are a woman (uh-LEHR-zhee-kuh)",
    ],
    "dining.vegetarian": [
      "Sou vegetariano",
      "soh vuh-zhuh-tuh-ree-AH-noo",
      "Vegetariana if you are a woman (vuh-zhuh-tuh-ree-AH-nuh)",
    ],
    "dining.hot": ["Quente", "KAYNT"],
    "dining.cold": ["Frio", "FREE-oo"],
    "dining.service-included": [
      "O serviço está incluído?",
      "oo sur-VEE-soo shTAH een-kloo-EE-doo",
      "Service is not normally added; leaving a few coins, or up to ten per cent, is usual",
    ],

    // Shopping
    "shopping.how-much": ["Quanto custa?", "KWAHN-too KOOSH-tuh"],
    "shopping.just-looking": [
      "Estou só a ver, obrigado",
      "shTOH SOH uh VAYR oo-bree-GAH-doo",
      "Obrigada if you are a woman (oo-bree-GAH-duh)",
    ],
    "shopping.do-you-have": ["Tem ___?", "TAYN ___"],
    "shopping.ill-take-it": ["Levo isto", "LEH-voo EESH-too"],
    "shopping.pay-card": ["Posso pagar com cartão?", "POH-soo puh-GAHR kohm kahr-TOWN"],
    "shopping.cash": ["Dinheiro", "dee-NYAY-roo"],
    "shopping.tax-free": ["Tax free", "TAHKS FREE"],
    "shopping.receipt": ["Recibo", "rruh-SEE-boo", "“Fatura” (fuh-TOO-ruh) is an invoice, and asks for your tax number"],
    "shopping.too-expensive": ["Demasiado caro", "duh-muh-zee-AH-doo KAH-rroo", "Demasiado cara for a feminine word"],
    "shopping.smaller-size": ["Tem um tamanho mais pequeno?", "tayn oom tuh-MAH-nyoo MYSH puh-KAY-noo"],
    "shopping.bigger-size": ["Tem um tamanho maior?", "tayn oom tuh-MAH-nyoo muh-YOHR"],
    "shopping.try-on": ["Posso experimentar?", "POH-soo shpuh-ree-mayn-TAHR"],

    // Hotel
    "hotel.reservation": ["Tenho uma reserva", "TAY-nyoo OO-muh rruh-ZEHR-vuh"],
    "hotel.check-in": ["Check-in", "CHEHK-een"],
    "hotel.check-out": ["Check-out", "CHEHK-owt"],
    "hotel.key": ["Chave", "SHAHV"],
    "hotel.luggage": ["Bagagem", "buh-GAH-zhayn"],
    "hotel.keep-luggage": ["Pode guardar a minha bagagem?", "POHD gwuhr-DAHR uh MEE-nyuh buh-GAH-zhayn"],
    "hotel.luggage-until": [
      "Pode guardar a minha bagagem até às três da tarde?",
      "POHD gwuhr-DAHR uh MEE-nyuh buh-GAH-zhayn uh-TEH ahsh TRAYSH duh TAHRD",
    ],
    "hotel.breakfast": ["O pequeno-almoço está incluído?", "oo puh-KAY-noo ahl-MOH-soo shTAH een-kloo-EE-doo"],
    "hotel.towel": ["Toalha", "too-AH-lyuh"],
    "hotel.wifi": ["Há wi-fi?", "ah WEE-fee"],
    "hotel.wifi-password": ["Qual é a palavra-passe do wi-fi?", "KWAHL eh uh puh-LAH-vruh PAHS doo WEE-fee"],
    "hotel.checkout-time": ["A que horas é o check-out?", "uh kuh OH-ruhsh eh oo CHEHK-owt"],

    // Emergencies & Health
    "emergencies.help": ["Socorro!", "soo-KOH-rroo"],
    "emergencies.ambulance": [
      "Chame uma ambulância",
      "SHAH-muh OO-muh ahm-boo-LAHN-syuh",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.police": [
      "Chame a polícia",
      "SHAH-muh uh poo-LEE-syuh",
      "The general emergency number is 112, for ambulance, police and fire",
    ],
    "emergencies.doctor": ["Preciso de um médico", "pruh-SEE-zoo duh oom MEH-dee-koo"],
    "emergencies.sick": ["Estou doente", "shTOH doo-AYNT"],
    "emergencies.hospital": ["Hospital", "ohsh-pee-TAHL"],
    "emergencies.pharmacy": ["Farmácia", "fuhr-MAH-syuh"],
    "emergencies.hurts-here": ["Dói-me aqui", "DOY-muh uh-KEE"],
    "emergencies.lost": [
      "Estou perdido",
      "shTOH pur-DEE-doo",
      "Perdida if you are a woman (pur-DEE-duh)",
    ],
    "emergencies.lost-passport": ["Perdi o meu passaporte", "pur-DEE oo MAY-oo pah-suh-POHRT"],

    // Useful Everyday Phrases
    "everyday.restroom": ["Onde é a casa de banho?", "OHN-duh eh uh KAH-zuh duh BAH-nyoo", "“WC” is also understood; “casa de banho” is the Portugal word, not “banheiro”"],
    "everyday.take-photo": ["Posso tirar uma fotografia?", "POH-soo tee-RAHR OO-muh foo-too-gruh-FEE-uh"],
    "everyday.is-ok": ["Está bem?", "shTAH BAYN"],
    "everyday.its-ok": ["Não faz mal", "nown FAHSH MAHL"],
    "everyday.one-moment": ["Um momento, por favor", "oom moo-MEHN-too poor fuh-VOHR"],
    "everyday.understood": ["Percebo", "pur-SEH-boo"],
    "everyday.slowly": ["Mais devagar, por favor", "MYSH duh-vuh-GAHR poor fuh-VOHR"],
    "everyday.say-again": ["Pode repetir?", "POHD rruh-puh-TEER"],
    "everyday.beautiful": ["É lindo", "eh LEEN-doo", "Linda for a feminine word (LEEN-duh)"],
    "everyday.great": ["Ótimo!", "OH-tee-moo"],
    "everyday.no-smoking": ["Proibido fumar", "proo-ee-BEE-doo foo-MAHR"],
    "everyday.what-time": ["Que horas são?", "kuh OH-ruhsh SOWN"],
    "everyday.im-from": ["Sou de ___", "soh duh ___"],

    // Numbers
    "numbers.0": ["zero", "ZEH-roo"],
    "numbers.1": ["um", "OOM", "Uma (OO-muh) before a feminine noun"],
    "numbers.2": ["dois", "DOYSH", "Duas (DOO-uhsh) before a feminine noun"],
    "numbers.3": ["três", "TRAYSH"],
    "numbers.4": ["quatro", "KWAH-troo"],
    "numbers.5": ["cinco", "SEEN-koo"],
    "numbers.6": ["seis", "SAYSH"],
    "numbers.7": ["sete", "SEHT"],
    "numbers.8": ["oito", "OY-too"],
    "numbers.9": ["nove", "NOHV"],
    "numbers.10": ["dez", "DEHSH"],
    "numbers.20": ["vinte", "VEENT"],
    "numbers.30": ["trinta", "TREEN-tuh"],
    "numbers.40": ["quarenta", "kwuh-RAYN-tuh"],
    "numbers.50": ["cinquenta", "seen-KWAYN-tuh"],
    "numbers.100": ["cem", "SAYN"],
    "numbers.1000": ["mil", "MEEL"],

    // Alcoholic Drinks
    "alcoholic-drinks.beer": ["Cerveja", "sur-VAY-zhuh"],
    "alcoholic-drinks.draft-beer": [
      "Imperial",
      "een-puh-ree-AHL",
      "A small draught beer, the word in Lisbon and the south; in Porto and the north ask for a “fino” (FEE-noo)",
    ],
    "alcoholic-drinks.red-wine": ["Vinho tinto", "VEE-nyoo TEEN-too"],
    "alcoholic-drinks.white-wine": ["Vinho branco", "VEE-nyoo BRAHN-koo"],
    "alcoholic-drinks.sparkling-wine": ["Espumante", "shpoo-MAHNT"],
    "alcoholic-drinks.whisky": ["Uísque", "WEESHK"],
    "alcoholic-drinks.vodka": ["Vodca", "VOHD-kuh"],
    "alcoholic-drinks.gin": ["Gin", "JEEN"],
    "alcoholic-drinks.rum": ["Rum", "RROOM"],
    "alcoholic-drinks.cocktail": ["Cocktail", "KOHK-tayl"],
    "alcoholic-drinks.with-ice": ["Com gelo", "kohm ZHAY-loo"],
    "alcoholic-drinks.no-ice": ["Sem gelo", "sayn ZHAY-loo"],

    // Non-Alcoholic Drinks
    "non-alcoholic-drinks.water": ["Água", "AH-gwuh"],
    "non-alcoholic-drinks.sparkling-water": ["Água com gás", "AH-gwuh kohm GAHSH", "Still water is “água sem gás” (AH-gwuh sayn GAHSH)"],
    "non-alcoholic-drinks.coffee": ["Café", "kuh-FEH", "A small strong coffee is called a “bica” in Lisbon and a “cimbalino” in Porto"],
    "non-alcoholic-drinks.tea": ["Chá", "SHAH"],
    "non-alcoholic-drinks.milk": ["Leite", "LAYT"],
    "non-alcoholic-drinks.orange-juice": ["Sumo de laranja", "SOO-moo duh luh-RAHN-zhuh"],
    "non-alcoholic-drinks.apple-juice": ["Sumo de maçã", "SOO-moo duh muh-SAHN"],
    "non-alcoholic-drinks.soda": ["Refrigerante", "rruh-free-zhuh-RAHNT"],
    "non-alcoholic-drinks.lemonade": ["Limonada", "lee-moo-NAH-duh"],
  },

  pronunciationKey: [
    { symbol: "CAPITALS", meaning: "the stressed syllable of each word" },
    { symbol: "uh  oo  ee", meaning: "European Portuguese swallows its unstressed vowels: an unstressed a is “uh”, o and u are “oo”, e is a faint “uh” or nothing" },
    { symbol: "-VOWEL dropped", meaning: "a final -e is almost silent and is left out: tarde is TAHRD, quente is KAYNT" },
    { symbol: "own  ayn  een  ohn  oom  ahn", meaning: "nasal vowels: let the sound go through your nose and barely say the n" },
    { symbol: "sh", meaning: "as in “ship”: x, ch, and s at the end of a word or before a consonant (dois = DOYSH, está = shTAH)" },
    { symbol: "zh", meaning: "the s in “measure”: j, and g before e or i" },
    { symbol: "rr", meaning: "a throaty r, like the French r: at the start of a word, and rr" },
    { symbol: "ly  ny", meaning: "lh is ly as in “million”; nh is ny as in “canyon”" },
    { symbol: "eye  ay  oy", meaning: "the vowels of “eye” (ai), “day” (ei) and “boy” (oi); dois is DOYSH, mais is MYSH" },
  ],
});
