import type { IconName } from "@/components/Icon";

/** Homepage text */
export const HOME = {
  title: "Tailor-Made Holidays, Tours & Travel Planning",
  description:
    "eTourism is a travel agency that plans tailor-made holidays, flight and hotel bookings, tours, honeymoons, and group and corporate travel, with clear, itemised quotes.",
  heroTitle: "Travel planned around you",
  heroText:
    "Holidays, flights, hotels and tours arranged by a friendly team, with clear, itemised quotes and support while you travel.",
};

/** Homepage "About us" section */
export const ABOUT_INTRO = {
  title: "A travel company built on careful planning",
  text: "eTourism helps individuals, families and businesses travel well. We handle the research, comparisons and bookings, and turn them into one clear plan you can rely on.",
  points: ["Personal service from start to finish", "Clear quotes with no hidden fees", "Trusted hotels, guides and transport partners"],
};

/** Homepage "Why choose us" */
export const WHY: [IconName, string, string][] = [
  ["star", "Personal planning", "Every trip is built around your dates, budget and interests."],
  ["tag", "Transparent pricing", "Itemised quotes, so you know exactly what you pay for."],
  ["shield", "Trusted partners", "We work with hotels, guides and transport providers we have vetted."],
  ["message", "Real support", "One point of contact before you go and while you are away."],
];

/** About page */
export const ABOUT_PAGE = {
  title: "About Us",
  description:
    "Learn about eTourism, the travel agency that plans tailor-made holidays, tours and group travel with transparent quotes and personal support.",
  story: [
    "eTourism was founded with a simple idea: planning a trip should feel as good as taking it. Instead of dozens of browser tabs, unclear prices and last-minute surprises, our clients get one point of contact and one clear plan.",
    "We arrange holidays, flights and hotels, guided tours, honeymoons, and group and corporate travel. Whatever the trip, our approach is the same: listen first, recommend honestly, and confirm every detail in writing before you pay.",
  ],
  mission: "To make well-planned, good-value travel simple and stress-free for every traveller we work with.",
  values: [
    ["compass", "Honest advice", "We recommend what suits your trip, and tell you when something isn't worth the money."],
    ["tag", "Transparent pricing", "Quotes are itemised so you can see exactly what you are paying for."],
    ["leaf", "Responsible travel", "We favour partners who treat their staff, communities and environment with care."],
  ] as [IconName, string, string][],
};

/** "How it works" — shown on the Services page */
export const STEPS: [string, string][] = [
  ["Tell us your plans", "Share your ideas, dates, budget and who's travelling."],
  ["Get your proposal", "We send a tailored itinerary with an itemised quote."],
  ["Confirm and book", "We confirm every booking in writing and send your documents."],
  ["Travel with support", "Our team is a message away if you need help."],
];
