import type { IconName } from "@/components/Icon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  short: string;
  intro: string[];
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "tailor-made-holidays",
    title: "Tailor-Made Holidays",
    icon: "map",
    short: "Itineraries designed around your dates, budget and travel style, from city breaks to multi-country journeys.",
    intro: [
      "No two travellers are the same, so no two of our itineraries are either. Tell us how you like to travel and we'll design a trip around it: the right hotels in the right neighbourhoods, a realistic pace, and experiences chosen for you rather than for the crowds.",
      "You'll receive a day-by-day plan with every booking, transfer and activity in one place, and you can adjust it until it feels right.",
    ],
    includes: [
      "One-to-one consultation to understand your travel style",
      "Day-by-day itinerary with hand-picked hotels and experiences",
      "Flights, transfers and activities arranged in one plan",
      "A travel documents pack before you leave",
      "Support from our team while you travel",
    ],
  },
  {
    slug: "flight-and-hotel-booking",
    title: "Flight & Hotel Booking",
    icon: "plane",
    short: "We compare routes, fares and hotels for you, then book the best combination for your trip and budget.",
    intro: [
      "Finding the right flight and hotel shouldn't mean hours of searching. We compare airlines, routes and fare types, then shortlist hotels that match your budget, location and must-haves.",
      "We explain the differences between fares and room rates clearly, including baggage, flexibility and cancellation terms, so you book with confidence.",
    ],
    includes: [
      "Fare comparison across airlines and routes",
      "Hotel shortlists matched to your budget and location",
      "Flexible and refundable rate options explained clearly",
      "Seat, baggage and special-request handling",
      "All confirmations and e-tickets in one place",
    ],
  },
  {
    slug: "tours-and-excursions",
    title: "Tours & Excursions",
    icon: "compass",
    short: "Guided sightseeing, day trips, adventures and attraction tickets with trusted local partners.",
    intro: [
      "The best moments of a trip are often the experiences: a guided walk through an old town, a day out in the countryside, or a show you've wanted to see for years. We arrange tours and activities with local partners we trust.",
      "Choose private tours for flexibility or small-group options for great value. We confirm meeting points, timings and what to bring before you go.",
    ],
    includes: [
      "City sightseeing and guided walking tours",
      "Day trips, nature and adventure experiences",
      "Attraction, museum and theme-park tickets",
      "Private or small-group options",
      "Hotel pick-up and drop-off where available",
    ],
  },
  {
    slug: "honeymoons-and-destination-weddings",
    title: "Honeymoons & Destination Weddings",
    icon: "heart",
    short: "Romantic escapes and wedding travel, from venue shortlists to guest flights, rooms and transfers.",
    intro: [
      "Your honeymoon or destination wedding deserves careful planning. We create romantic itineraries with thoughtful extras and take care of the logistics so you can enjoy the moment.",
      "For destination weddings, we shortlist venues, coordinate guest travel and accommodation, and work with local planners and suppliers on your behalf.",
    ],
    includes: [
      "Honeymoon itineraries with special touches",
      "Destination wedding venue shortlisting",
      "Guest flights, room blocks and transfers coordinated",
      "Liaison with local planners, photographers and vendors",
      "Anniversary, vow-renewal and proposal trips",
    ],
  },
  {
    slug: "group-and-corporate-travel",
    title: "Group & Corporate Travel",
    icon: "users",
    short: "Business trips, team retreats, events and group holidays managed by a dedicated coordinator.",
    intro: [
      "Travelling as a group or company brings extra moving parts: multiple arrivals, room allocations, event schedules and budgets to track. A dedicated coordinator manages it all.",
      "From a small leadership offsite to a conference or incentive trip, we handle the logistics and keep everyone informed.",
    ],
    includes: [
      "Group air fares and hotel room blocks",
      "Meetings, conferences and event logistics",
      "Incentive trips and team retreats",
      "Consolidated invoicing and itemised reporting",
      "A dedicated coordinator for your group",
    ],
  },
  {
    slug: "transfers-and-travel-assistance",
    title: "Transfers & Travel Assistance",
    icon: "lifebuoy",
    short: "Airport transfers, car hire, travel insurance options and visa guidance, plus help when plans change.",
    intro: [
      "The small details make a big difference. We arrange reliable airport and inter-city transfers, car hire, and the practical extras that keep a trip running smoothly.",
      "If something changes, like a delayed flight or a missed connection, contact us and we'll help you rearrange your plans.",
    ],
    includes: [
      "Airport and inter-city transfers",
      "Chauffeur and self-drive car hire",
      "Guidance on visa requirements and travel documents",
      "Travel insurance options",
      "Help with changes and disruptions while you travel",
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
