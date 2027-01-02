export const GUIDE_CATEGORIES = [
  { id: "beaches", label: "Beaches" },
  { id: "attractions", label: "Attractions" },
  { id: "villages", label: "Villages" },
  { id: "food", label: "Food & restaurants" },
  { id: "nature-outdoors", label: "Nature & outdoor activities" },
  { id: "boat-trips", label: "Boat trips" },
  { id: "local-events", label: "Local events" },
  { id: "transportation", label: "Transportation" },
  { id: "itineraries", label: "Recommended itineraries" },
] as const;

export type GuideCategoryId = (typeof GUIDE_CATEGORIES)[number]["id"];

export interface GuideCoordinates {
  latitude: number;
  longitude: number;
}

export interface GuideEntry {
  id: string;
  name: string;
  category: Exclude<GuideCategoryId, "itineraries">;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageSource?: string;
  description: string;
  location?: string;
  coordinates?: GuideCoordinates;
  drivingTimeFromStudios?: string;
  officialLink?: string;
  mapsQuery: string;
  hostRecommendation?: string;
}

export interface GuideItinerary {
  id: string;
  title: string;
  duration: string;
  description: string;
  days: Array<{
    title: string;
    description: string;
    entryIds: string[];
  }>;
}

/*
 * This is the guide's content source. Add only facts that have been checked by
 * the hosts. Empty optional fields are intentional: the UI marks them as not
 * yet supplied instead of presenting guesses as travel advice.
 */
export const GUIDE_ENTRIES: GuideEntry[] = [
  {
    id: "local-cuisine",
    name: "Local cuisine",
    category: "food",
    image: "/images/explore/local-cuisine.png",
    imageAlt: "Kefalonian food served on a table",
    description:
      "Argostoli is home to restaurants serving Kefalonian dishes, fresh local ingredients, seafood and the island's Robola wine. This guide keeps the recommendation broad until the hosts add specific venues they personally recommend.",
    location: "Argostoli",
    mapsQuery: "Argostoli Kefalonia restaurants",
  },
  {
    id: "koutavos-and-caretta-caretta",
    name: "Koutavos Lagoon and Caretta Caretta spotting",
    category: "nature-outdoors",
    image: "/images/explore/koutavos.jpeg",
    imageAlt: "Koutavos Lagoon with swans and surrounding hills",
    description:
      "The existing house guide highlights the Argostoli harbour and Koutavos Lagoon as places where visitors may enjoy the waterfront, walking paths and local wildlife.",
    location: "Argostoli",
    coordinates: { latitude: 38.1689997, longitude: 20.5030032 },
    drivingTimeFromStudios: "Approx. 0.2 km · 1 min by car",
    mapsQuery: "Koutavos Lagoon Argostoli Kefalonia",
  },
  {
    id: "de-bosset-bridge",
    name: "De Bosset Bridge",
    category: "attractions",
    image: "/images/explore/de bosset bridge.jpg",
    imageAlt: "De Bosset Bridge across the Argostoli lagoon",
    description:
      "De Bosset Bridge is a historic stone bridge across the lagoon and one of Argostoli's distinctive waterfront landmarks.",
    location: "Argostoli, Kefalonia",
    coordinates: { latitude: 38.1749702, longitude: 20.4959781 },
    drivingTimeFromStudios: "Approx. 0.6 km · 1 min by car",
    mapsQuery: "De Bosset Bridge Argostoli Kefalonia",
  },
  {
    id: "fanari-lighthouse",
    name: "Fanari Lighthouse",
    category: "attractions",
    image: "/images/explore/fanari.jpeg",
    imageAlt: "Fanari Lighthouse at sunset",
    description:
      "Fanari is already part of the hosts' Argostoli suggestions for a walk and sunset views. Add verified access details and coordinates here before publishing more specific advice.",
    location: "Argostoli peninsula",
    mapsQuery: "Fanari Lighthouse Argostoli Kefalonia",
  },
  {
    id: "makris-gialos",
    name: "Makris Gialos",
    category: "beaches",
    image: "/images/explore/makrys.jpeg",
    imageAlt: "Makris Gialos beach and coastline",
    description:
      "The existing guide identifies Makris Gialos as a local beach favourite, known for golden sand and clear water.",
    location: "Lassi, Kefalonia",
    coordinates: { latitude: 38.1540106, longitude: 20.4813803 },
    drivingTimeFromStudios: "Approx. 3.7 km · 6 min by car",
    mapsQuery: "Makris Gialos Beach Kefalonia",
  },
  {
    id: "platis-gialos",
    name: "Platis Gialos",
    category: "beaches",
    image: "/images/explore/platys.jpeg",
    imageAlt: "Platis Gialos beach and turquoise water",
    description:
      "The existing guide identifies Platis Gialos as a local beach favourite, known for golden sand and clear water.",
    location: "Argostoli, Kefalonia",
    coordinates: { latitude: 38.1517131, longitude: 20.4846317 },
    drivingTimeFromStudios: "Approx. 4 km · 6 min by car",
    mapsQuery: "Platis Gialos Beach Kefalonia",
  },
  {
    id: "myrtos-beach",
    name: "Myrtos Beach",
    category: "beaches",
    image: "/images/explore/myrtos.jpg",
    imageAlt: "Myrtos Beach and its turquoise coastline",
    description:
      "Myrtos is included in the existing house guide as a dramatic beach framed by bright cliffs. Add current access and practical information only after it has been checked.",
    location: "Kefalonia",
    coordinates: { latitude: 38.3435134, longitude: 20.5364578 },
    drivingTimeFromStudios: "Approx. 28 km · 38 min by car",
    mapsQuery: "Myrtos Beach Kefalonia",
  },
  {
    id: "boat-trips",
    name: "Boat trips and cruises",
    category: "boat-trips",
    image: "/images/explore/boats.png",
    imageAlt: "Boats in a Kefalonia bay",
    description:
      "The house guide recommends exploring Kefalonia by sea, including secluded coves and swimming stops. Specific operators, schedules and prices should be added only when confirmed by the hosts.",
    location: "Kefalonia",
    mapsQuery: "boat trips Argostoli Kefalonia",
  },
  {
    id: "mount-ainos",
    name: "Mount Ainos",
    category: "nature-outdoors",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ainos_National_Park%2C_Kefallonia%2C_Greece_%281%29.jpg/1280px-Ainos_National_Park%2C_Kefallonia%2C_Greece_%281%29.jpg",
    imageAlt: "Mountain landscape with hiking trail",
    imageCredit: "Jimzoun / Wikimedia Commons (CC BY-SA 4.0)",
    imageSource: "https://commons.wikimedia.org/wiki/File:Ainos_National_Park,_Kefallonia,_Greece_(1).jpg",
    description:
      "Mount Ainos is included in the existing guide as a mountain and national-park destination for hikers and nature lovers. Trail conditions and access information should be checked before being added.",
    location: "Kefalonia",
    coordinates: { latitude: 38.1606518, longitude: 20.6396212 },
    drivingTimeFromStudios: "Approx. 22.2 km · 30 min by car",
    mapsQuery: "Mount Ainos National Park Kefalonia",
  },
  {
    id: "melissani-cave",
    name: "Melissani Cave",
    category: "attractions",
    image: "/images/explore/melissani.jpeg",
    imageAlt: "Boat inside Melissani Cave",
    description:
      "Melissani Cave is an underground lake experience included in the island suggestions. Check current visiting conditions before setting out.",
    location: "Karavomylos, Kefalonia",
    coordinates: { latitude: 38.2570497, longitude: 20.6240409 },
    drivingTimeFromStudios: "Approx. 27.3 km · 31 min by car",
    mapsQuery: "Melissani Cave Kefalonia",
  },
  {
    id: "summer-evenings",
    name: "Summer evenings in Argostoli",
    category: "local-events",
    image: "/images/explore/evening.jpeg",
    imageAlt: "Argostoli waterfront at dusk",
    description:
      "The existing guide describes Argostoli evenings as a choice between relaxed waterfront drinks, music venues and seasonal beach events. Event names and dates belong here once confirmed for the current season.",
    location: "Argostoli",
    mapsQuery: "Argostoli Kefalonia evening events",
  },
];

export const GUIDE_ITINERARIES: GuideItinerary[] = [
  {
    id: "three-days",
    title: "A first taste of Kefalonia",
    duration: "3 days",
    description:
      "A flexible short-stay framework. The hosts can add a verified stop to each day as recommendations are confirmed.",
    days: [
      { title: "Day 1", description: "Argostoli and the waterfront", entryIds: ["koutavos-and-caretta-caretta", "local-cuisine"] },
      { title: "Day 2", description: "A beach day", entryIds: ["makris-gialos", "platis-gialos"] },
      { title: "Day 3", description: "Choose the sea or the mountains", entryIds: ["boat-trips", "mount-ainos"] },
    ],
  },
  {
    id: "five-days",
    title: "A balanced island stay",
    duration: "5 days",
    description:
      "A five-day framework that combines the existing house suggestions with room for host-approved additions.",
    days: [
      { title: "Day 1", description: "Settle into Argostoli", entryIds: ["koutavos-and-caretta-caretta", "local-cuisine"] },
      { title: "Day 2", description: "Beach time", entryIds: ["makris-gialos", "platis-gialos"] },
      { title: "Day 3", description: "A longer beach outing", entryIds: ["myrtos-beach"] },
      { title: "Day 4", description: "Sea or outdoor adventure", entryIds: ["boat-trips", "mount-ainos"] },
      { title: "Day 5", description: "A local evening", entryIds: ["fanari-lighthouse", "summer-evenings"] },
    ],
  },
  {
    id: "seven-days",
    title: "A week with time to wander",
    duration: "7 days",
    description:
      "A relaxed weekly framework. Keep the final route flexible until travel times, opening details and seasonal conditions are checked.",
    days: [
      { title: "Day 1", description: "Argostoli and the lagoon", entryIds: ["koutavos-and-caretta-caretta"] },
      { title: "Day 2", description: "Local food and a slow evening", entryIds: ["local-cuisine", "summer-evenings"] },
      { title: "Day 3", description: "Makris Gialos and Platis Gialos", entryIds: ["makris-gialos", "platis-gialos"] },
      { title: "Day 4", description: "Myrtos Beach", entryIds: ["myrtos-beach"] },
      { title: "Day 5", description: "Explore by sea", entryIds: ["boat-trips"] },
      { title: "Day 6", description: "Mount Ainos and nature", entryIds: ["mount-ainos"] },
      { title: "Day 7", description: "Fanari and a final Argostoli evening", entryIds: ["fanari-lighthouse", "summer-evenings"] },
    ],
  },
];
