import type { Stop, Tour } from "@/types";


export const tours: Tour[] = [
  {
    id: "peninsula", title: "Cape Peninsula & Penguins", categories: ["day", "wildlife"],
    duration: "1 day",
    highlights: ["Chapman’s Peak Drive", "Cape of Good Hope", "Boulders Beach penguins"],
    itinerary: [
      { label: "Morning", summary: "Sea Point, Camps Bay and Chapman’s Peak to Cape Point." },
      { label: "Afternoon", summary: "Lunch near Simon’s Town, then the penguins at Boulders." },
    ],
  },
  {
    id: "city-heritage", title: "Table Mountain, Bo-Kaap & Robben Island", categories: ["day"],
    duration: "1 day",
    highlights: ["Cableway, weather permitting", "Bo-Kaap walk", "Robben Island ferry"],
    itinerary: [
      { label: "Morning", summary: "Table Mountain, then a guided walk through Bo-Kaap." },
      { label: "Afternoon", summary: "Ferry from the V&A Waterfront to Robben Island." },
    ],
  },
  {
    id: "winelands", title: "Winelands Table: Constantia to Franschhoek", categories: ["day", "wine"],
    duration: "1 day",
    highlights: ["Cellar tastings", "Long farm lunch", "Huguenot history"],
    itinerary: [
      { label: "Morning", summary: "Tastings in the historic Constantia valley." },
      { label: "Afternoon", summary: "Lunch and a cellar visit in Franschhoek." },
    ],
  },
  {
    id: "garden-classic", title: "Garden Route Classic", categories: ["road-trip", "wildlife"],
    duration: "5 days",
    highlights: ["Hermanus coast", "Knysna Heads", "Tsitsikamma forest"],
    itinerary: [
      { label: "Day 1", summary: "Cape Town to Hermanus along the coast." },
      { label: "Day 2", summary: "Overberg farmland to Wilderness." },
      { label: "Day 3", summary: "Knysna Lagoon and the Heads." },
      { label: "Day 4", summary: "Plettenberg Bay and Robberg Nature Reserve." },
      { label: "Day 5", summary: "Tsitsikamma, ending in Gqeberha." },
    ],
  },
  {
    id: "klein-karoo", title: "Klein Karoo, Caves & Big Five", categories: ["road-trip", "wildlife"],
    duration: "4 days",
    highlights: ["Cango Caves", "Route 62", "Private reserve game drives"],
    itinerary: [
      { label: "Day 1", summary: "Cape Town to the Klein Karoo via Route 62." },
      { label: "Day 2", summary: "Cango Caves and Oudtshoorn ostrich country." },
      { label: "Day 3", summary: "Morning and evening game drives." },
      { label: "Day 4", summary: "Return to Cape Town through the mountain passes." },
    ],
  },
  {
    id: "vines-whales", title: "Vines & Whales Weekend", categories: ["road-trip", "wine", "wildlife"],
    duration: "3 days",
    highlights: ["Hemel-en-Aarde wines", "Cliff-path whale watching (June–November)", "Stellenbosch"],
    itinerary: [
      { label: "Day 1", summary: "Stellenbosch tastings and overnight." },
      { label: "Day 2", summary: "Over the mountains to Hermanus and Hemel-en-Aarde." },
      { label: "Day 3", summary: "Cliff path walk, then the coastal road home." },
    ],
  },

  {
  id: "kirstenbosch",
  title: "Kirstenbosch Botanical Gardens",
  categories: ["day"],
  duration: "1 day",
  highlights: [
    "Beautiful botanical gardens",
    "Views of Table Mountain",
    "Relaxing garden walks",
  ],
  itinerary: [
    {
      label: "Morning",
      summary: "Explore Kirstenbosch Botanical Gardens and enjoy the beautiful mountain scenery.",
    },
    {
      label: "Afternoon",
      summary: "Enjoy a relaxing walk through the gardens and take photographs.",
    },
  ],
},
  {
    id: "hout-bay",
    title: "Hout Bay Coastal Experience",
    categories: ["day"],
    duration: "1 day",
    highlights: [
      "Hout Bay harbour",
      "Beautiful ocean views",
      "Scenic coastal drive",
    ],
    itinerary: [
      {
        label: "Morning",
        summary:
          "Travel along the Atlantic coastline towards Hout Bay, stopping for scenic photographs.",
      },
      {
        label: "Afternoon",
        summary:
          "Explore Hout Bay harbour and enjoy the coastal atmosphere.",
      },
    ],
  },

  {
    id: "chapmans-peak",
    title: "Chapman's Peak Scenic Drive",
    categories: ["day"],
    duration: "1 day",
    highlights: [
      "Chapman's Peak Drive",
      "Spectacular coastal viewpoints",
      "Photography stops",
    ],
    itinerary: [
      {
        label: "Morning",
        summary:
          "Enjoy a scenic drive along Chapman's Peak with stops at beautiful viewpoints.",
      },
      {
        label: "Afternoon",
        summary:
          "Explore the surrounding coastal scenery before returning to Cape Town.",
      },
    ],
  },

  {
    id: "stellenbosch",
    title: "Stellenbosch Winelands Experience",
    categories: ["day", "wine"],
    duration: "1 day",
    highlights: [
      "Stellenbosch vineyards",
      "Beautiful mountain scenery",
      "Wine tasting opportunities",
    ],
    itinerary: [
      {
        label: "Morning",
        summary:
          "Travel to Stellenbosch and explore the historic town and surrounding vineyards.",
      },
      {
        label: "Afternoon",
        summary:
          "Enjoy an optional wine tasting experience and a relaxing afternoon in the Winelands.",
      },
    ],
  },    
];

export const gardenRouteStops: Stop[] = [
  { name: "Cape Town", driveFromPrevious: null, highlights: ["Table Mountain", "Bo-Kaap"] },
  { name: "Hermanus", driveFromPrevious: "about 1½–2 hrs", highlights: ["Whales (June–November)", "Cliff path"] },
  { name: "Mossel Bay", driveFromPrevious: "about 3½–4 hrs", highlights: ["Dias Museum", "Cape St Blaize"] },
  { name: "Wilderness", driveFromPrevious: "about 1 hr", highlights: ["Lagoons", "Forest trails"] },
  { name: "Knysna", driveFromPrevious: "about 45 min", highlights: ["The Heads", "Lagoon cruise"] },
  { name: "Plettenberg Bay", driveFromPrevious: "about 40 min", highlights: ["Robberg", "Beaches"] },
  { name: "Tsitsikamma", driveFromPrevious: "about 1 hr", highlights: ["Suspension bridge", "Ancient forest"] },
  { name: "Gqeberha", driveFromPrevious: "about 2 hrs", highlights: ["Addo Elephant Park nearby", "Beachfront"] },
];

// PLACEHOLDERS: replace with real guest reviews before launch.
export const testimonials = [
  { name: "Sample guest, London", quote: "Our guide set the pace around us, and the penguins were a highlight." },
  { name: "Sample guest, Johannesburg", quote: "The Garden Route felt easy with someone else handling the driving." },
  { name: "Sample guest, Berlin", quote: "A relaxed winelands day with a wonderful farm lunch." },
];

export const faqs = [
  { q: "When is the best time to visit?", a: "November to March is warm and busy. Whale season around Hermanus runs roughly June to November." },
  { q: "What is the weather like?", a: "Cape Town has dry, windy summers and wet winters. Pack layers all year." },
  { q: "Do I need a visa?", a: "It depends on your passport. Check with a South African mission or Home Affairs before booking." },
  { q: "Is it safe?", a: "Take normal big-city care: keep valuables out of sight and ask your guide about areas to avoid." },
  { q: "What currency is used?", a: "The South African rand (ZAR). Cards are widely accepted." },
  { q: "How do deposits work?", a: "Deposit terms are confirmed when you book. Message us on WhatsApp and we will explain how it works." },
];

export const business = {
  name: "Awesome Tours",
  phoneDisplay: "082 786 5317",
  phoneLink: "tel:+27827865317",
  whatsappBase: "https://wa.me/27827865317?text=",
  whatsappLink: "https://wa.me/27827865317?text=Hello%20Awesome%20Tours%2C%20I%20would%20like%20to%20enquire.",
};

export const services = [
  { title: "Airport transfers", text: "To and from the airport." },
  { title: "Point-to-point pick up and drop", text: "Door-to-door rides where you need them." },
  { title: "Scenic tours", text: "Cape views and coastal drives." },
  { title: "Garden Route tours", text: "Road trips from Cape Town along the coast." },
  { title: "Paragliding bookings", text: "Flights subject to weather." },
  { title: "Shark cage diving bookings", text: "Ocean trips subject to sea conditions." },
  { title: "Skydiving bookings", text: "Jumps subject to weather." },
];

export const regions = [
  {
    id: "cape-town", photo: "cape-town", title: "Cape Town",
    intro: "Mountain, ocean and vineyards, all within an hour of the city.",
    places: [
      { name: "Table Mountain & City Bowl", text: "Cableway views over the bay, weather permitting." },
      { name: "Cape Peninsula & Boulders Beach", text: "Coastal drives and the penguin colony at Boulders." },
      { name: "Constantia & Franschhoek wine estates", text: "Cellar tastings and long lunches in the vines." },
      { name: "Robben Island & Bo-Kaap", text: "Heritage stories from the island and the colourful streets." },
    ],
  },
  {
    id: "garden-route", photo: "garden-route", title: "The Garden Route",
    intro: "Lagoons, forests and sea cliffs along South Africa’s southern coast.",
    places: [
      { name: "Hermanus whale watching", text: "Whales from the cliff path, roughly June to November." },
      { name: "Knysna Heads & Lagoon", text: "Dramatic sandstone cliffs guarding a calm lagoon." },
      { name: "Tsitsikamma National Park", text: "Forest trails and a coastline pounded by waves." },
      { name: "Oudtshoorn, Cango Caves & Klein Karoo", text: "Underground chambers and ostrich country." },
      { name: "Game reserves", text: "Game drives within reach of the coast." },
    ],
  },
];
