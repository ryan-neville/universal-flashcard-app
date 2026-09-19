// The universal content catalogue: every concept a pack must translate, with its
// English meaning. Packs (`packs/<lang>.ts`) map each card id to that language's
// text and pronunciation, so every language covers exactly the same ground and
// `scripts/check-packs.mjs` can verify it.
//
// Derived from the app's original single-language decks by keeping each concept
// and dropping what only made sense in one country: counters, hot springs, a
// region-specific menu guide and regional dishes.
//
// Card ids are stable slugs, `<deck>.<concept>`. They — not the wording — are
// what a user's starred and hidden cards are stored under, so editing a
// translation never orphans them. Never rename an id once it has shipped.
//
// `{language}` in an English string is replaced with the pack's language name.
// Plain data with `.ts` specifiers: imported by Node in `scripts/`.

import type { DeckGroup } from "./flashcards.ts";

export interface CatalogDeck {
  id: string;
  group: DeckGroup;
  label: string;
  subtitle: string;
  /** Tailwind text-colour class used for the set badge on the card. */
  color: string;
  cards: readonly { id: string; english: string }[];
}

export const catalog = [
  // -------------------------------------------------------------------------
  // Travel Phrasebook
  // -------------------------------------------------------------------------
  {
    id: "greetings",
    group: "Travel Phrasebook",
    label: "Greetings & Basics",
    subtitle: "Travel Phrasebook",
    color: "text-amber-400",
    cards: [
      { id: "greetings.hello", english: "Hello" },
      { id: "greetings.good-evening", english: "Good evening" },
      { id: "greetings.good-night", english: "Good night" },
      { id: "greetings.goodbye", english: "Goodbye" },
      { id: "greetings.see-you-later", english: "See you later" },
      { id: "greetings.thank-you", english: "Thank you" },
      { id: "greetings.thank-you-very-much", english: "Thank you very much" },
      { id: "greetings.youre-welcome", english: "You're welcome" },
      { id: "greetings.yes", english: "Yes" },
      { id: "greetings.no", english: "No" },
      { id: "greetings.excuse-me", english: "Excuse me" },
      { id: "greetings.sorry", english: "I'm sorry" },
      { id: "greetings.please", english: "Please" },
      { id: "greetings.nice-to-meet-you", english: "Nice to meet you" },
      { id: "greetings.my-name-is", english: "My name is ___" },
      { id: "greetings.dont-understand", english: "I don't understand" },
      { id: "greetings.speak-english", english: "Do you speak English?" },
      { id: "greetings.dont-speak-language", english: "I don't speak {language} well" },
      { id: "greetings.how-are-you", english: "How are you?" },
    ],
  },
  {
    id: "getting-around",
    group: "Travel Phrasebook",
    label: "Getting Around",
    subtitle: "Transportation",
    color: "text-amber-400",
    cards: [
      { id: "getting-around.where-is", english: "Where is ___?" },
      { id: "getting-around.station", english: "Train station" },
      { id: "getting-around.airport", english: "Airport" },
      { id: "getting-around.bus-stop", english: "Bus stop" },
      { id: "getting-around.taxi", english: "Taxi" },
      { id: "getting-around.platform", english: "Platform" },
      { id: "getting-around.ticket", english: "Ticket" },
      { id: "getting-around.one-ticket", english: "One ticket, please" },
      { id: "getting-around.train-to", english: "Does this train go to ___?" },
      { id: "getting-around.exit", english: "Exit" },
      { id: "getting-around.entrance", english: "Entrance" },
      { id: "getting-around.left", english: "Left" },
      { id: "getting-around.right", english: "Right" },
      { id: "getting-around.straight-ahead", english: "Straight ahead" },
      { id: "getting-around.far", english: "Is it far?" },
      { id: "getting-around.to-place", english: "To ___, please" },
    ],
  },
  {
    id: "dining",
    group: "Travel Phrasebook",
    label: "Dining",
    subtitle: "Restaurants, ordering & seating",
    color: "text-amber-400",
    cards: [
      { id: "dining.how-many", english: "How many people?" },
      { id: "dining.table-for", english: "A table for ___ people" },
      { id: "dining.table-1", english: "Table for 1" },
      { id: "dining.table-2", english: "Table for 2" },
      { id: "dining.table-3", english: "Table for 3" },
      { id: "dining.table-4", english: "Table for 4" },
      { id: "dining.eat-in", english: "Eat in" },
      { id: "dining.take-out", english: "Take out" },
      { id: "dining.menu", english: "Menu, please" },
      { id: "dining.recommend", english: "What do you recommend?" },
      { id: "dining.ill-have", english: "I'll have this" },
      { id: "dining.one-more", english: "One more, please" },
      { id: "dining.same-again", english: "Same again, please" },
      { id: "dining.delicious", english: "Delicious" },
      { id: "dining.cheers", english: "Cheers!" },
      { id: "dining.water", english: "Water, please" },
      { id: "dining.check", english: "Check, please" },
      { id: "dining.english-menu", english: "Is there an English menu?" },
      { id: "dining.allergy", english: "I have an allergy to ___" },
      { id: "dining.vegetarian", english: "I'm vegetarian" },
      { id: "dining.hot", english: "Hot (temperature)" },
      { id: "dining.cold", english: "Cold (drink/food)" },
      { id: "dining.service-included", english: "Is service included?" },
    ],
  },
  {
    id: "shopping",
    group: "Travel Phrasebook",
    label: "Shopping",
    subtitle: "Stores, payment & sizing",
    color: "text-amber-400",
    cards: [
      { id: "shopping.how-much", english: "How much is this?" },
      { id: "shopping.just-looking", english: "Just looking, thanks" },
      { id: "shopping.do-you-have", english: "Do you have ___?" },
      { id: "shopping.ill-take-it", english: "I'll take this" },
      { id: "shopping.pay-card", english: "Can I pay by card?" },
      { id: "shopping.cash", english: "Cash" },
      { id: "shopping.tax-free", english: "Tax-free" },
      { id: "shopping.receipt", english: "Receipt" },
      { id: "shopping.too-expensive", english: "Too expensive" },
      { id: "shopping.smaller-size", english: "Do you have a smaller size?" },
      { id: "shopping.bigger-size", english: "Do you have a bigger size?" },
      { id: "shopping.try-on", english: "Can I try this on?" },
    ],
  },
  {
    id: "hotel",
    group: "Travel Phrasebook",
    label: "Hotel",
    subtitle: "Accommodation",
    color: "text-amber-400",
    cards: [
      { id: "hotel.reservation", english: "I have a reservation" },
      { id: "hotel.check-in", english: "Check-in" },
      { id: "hotel.check-out", english: "Check-out" },
      { id: "hotel.key", english: "Key" },
      { id: "hotel.luggage", english: "Luggage" },
      { id: "hotel.keep-luggage", english: "Could you keep my luggage for me?" },
      { id: "hotel.luggage-until", english: "Can you keep my luggage until 3pm?" },
      { id: "hotel.breakfast", english: "Is breakfast included?" },
      { id: "hotel.towel", english: "Towel" },
      { id: "hotel.wifi", english: "Is there Wi-Fi?" },
      { id: "hotel.wifi-password", english: "What is the Wi-Fi password?" },
      { id: "hotel.checkout-time", english: "What time is check-out?" },
    ],
  },
  {
    id: "emergencies",
    group: "Travel Phrasebook",
    label: "Emergencies & Health",
    subtitle: "Important to know before you go",
    color: "text-amber-400",
    cards: [
      { id: "emergencies.help", english: "Help!" },
      { id: "emergencies.ambulance", english: "Call an ambulance" },
      { id: "emergencies.police", english: "Call the police" },
      { id: "emergencies.doctor", english: "I need a doctor" },
      { id: "emergencies.sick", english: "I'm sick" },
      { id: "emergencies.hospital", english: "Hospital" },
      { id: "emergencies.pharmacy", english: "Pharmacy" },
      { id: "emergencies.hurts-here", english: "It hurts here" },
      { id: "emergencies.lost", english: "I'm lost" },
      { id: "emergencies.lost-passport", english: "I've lost my passport" },
    ],
  },
  {
    id: "everyday",
    group: "Travel Phrasebook",
    label: "Useful Everyday Phrases",
    subtitle: "General-purpose phrases",
    color: "text-amber-400",
    cards: [
      { id: "everyday.restroom", english: "Where is the restroom?" },
      { id: "everyday.take-photo", english: "Can I take a photo?" },
      { id: "everyday.is-ok", english: "Is that okay?" },
      { id: "everyday.its-ok", english: "It's okay / no problem" },
      { id: "everyday.one-moment", english: "One moment, please" },
      { id: "everyday.understood", english: "I understand" },
      { id: "everyday.slowly", english: "Slowly, please" },
      { id: "everyday.say-again", english: "Can you say that again?" },
      { id: "everyday.beautiful", english: "It's beautiful" },
      { id: "everyday.great", english: "Great!" },
      { id: "everyday.no-smoking", english: "No smoking" },
      { id: "everyday.what-time", english: "What time is it?" },
      { id: "everyday.im-from", english: "I'm from ___" },
    ],
  },
  {
    id: "numbers",
    group: "Travel Phrasebook",
    label: "Numbers",
    subtitle: "Handy for prices, ordering & counting",
    color: "text-amber-400",
    cards: [
      { id: "numbers.0", english: "0" },
      { id: "numbers.1", english: "1" },
      { id: "numbers.2", english: "2" },
      { id: "numbers.3", english: "3" },
      { id: "numbers.4", english: "4" },
      { id: "numbers.5", english: "5" },
      { id: "numbers.6", english: "6" },
      { id: "numbers.7", english: "7" },
      { id: "numbers.8", english: "8" },
      { id: "numbers.9", english: "9" },
      { id: "numbers.10", english: "10" },
      { id: "numbers.20", english: "20" },
      { id: "numbers.30", english: "30" },
      { id: "numbers.40", english: "40" },
      { id: "numbers.50", english: "50" },
      { id: "numbers.100", english: "100" },
      { id: "numbers.1000", english: "1,000" },
    ],
  },

  // -------------------------------------------------------------------------
  // Drinks
  // -------------------------------------------------------------------------
  {
    id: "alcoholic-drinks",
    group: "Drinks",
    label: "Alcoholic Drinks",
    subtitle: "Ordering a drink",
    color: "text-emerald-400",
    cards: [
      { id: "alcoholic-drinks.beer", english: "Beer" },
      { id: "alcoholic-drinks.draft-beer", english: "Draft beer" },
      { id: "alcoholic-drinks.red-wine", english: "Red wine" },
      { id: "alcoholic-drinks.white-wine", english: "White wine" },
      { id: "alcoholic-drinks.sparkling-wine", english: "Sparkling wine" },
      { id: "alcoholic-drinks.whisky", english: "Whisky" },
      { id: "alcoholic-drinks.vodka", english: "Vodka" },
      { id: "alcoholic-drinks.gin", english: "Gin" },
      { id: "alcoholic-drinks.rum", english: "Rum" },
      { id: "alcoholic-drinks.cocktail", english: "Cocktail" },
      { id: "alcoholic-drinks.with-ice", english: "With ice" },
      { id: "alcoholic-drinks.no-ice", english: "No ice" },
    ],
  },
  {
    id: "non-alcoholic-drinks",
    group: "Drinks",
    label: "Non-Alcoholic Drinks",
    subtitle: "Ordering a drink",
    color: "text-emerald-400",
    cards: [
      { id: "non-alcoholic-drinks.water", english: "Water" },
      { id: "non-alcoholic-drinks.sparkling-water", english: "Sparkling water" },
      { id: "non-alcoholic-drinks.coffee", english: "Coffee" },
      { id: "non-alcoholic-drinks.tea", english: "Tea" },
      { id: "non-alcoholic-drinks.milk", english: "Milk" },
      { id: "non-alcoholic-drinks.orange-juice", english: "Orange juice" },
      { id: "non-alcoholic-drinks.apple-juice", english: "Apple juice" },
      { id: "non-alcoholic-drinks.soda", english: "Soda" },
      { id: "non-alcoholic-drinks.lemonade", english: "Lemonade" },
    ],
  },
] as const satisfies readonly CatalogDeck[];

/** Every catalogue card id — the keys each pack must provide, no more, no fewer. */
export type CardId = (typeof catalog)[number]["cards"][number]["id"];
