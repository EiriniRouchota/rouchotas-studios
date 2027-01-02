export type Room = {
  name: string;
  description: string;
  images: string[];
  amenities: string[];
  beds: string;
  active?: boolean;
  renovationSticker?: string;
  photoNotice?: string;
  roomSize?: string;
};

export const ROOMS: Room[] = [
  {
    name: "Studio 5 – Sunset Suite",
    description:
      "Newly renovated in 2026 with a fresh, modern design. This studio captures the golden Kefalonian sunsets over the port of Argostoli. Complete with a full kitchen, premium bedding, and a spacious balcony for evening relaxation.",
    images: [
      "/images/5/944724345.jpg",
      "/images/5/846165649.jpg",
      "/images/5/846165384.jpg",
      "/images/5/846165780.jpg",
      "/images/5/846165892.jpg",
      "/images/5/846165988.jpg",
      "/images/5/846208714.jpg",
      "/images/5/846208815.jpg",
      "/images/5/846208920.jpg",
      "/images/5/846208960.jpg",
      "/images/5/874101653.jpg",
      "/images/5/883267616.jpg",
      "/images/5/937587361.jpg",
      "/images/5/937591208.jpg",
      "/images/5/937591872.jpg",
      "/images/5/937633150.jpg",
      "/images/5/937586219.jpg",
      "/images/5/922335070.jpg",
      "/images/5/922335475.jpg",
      "/images/5/937589586.jpg",
      "/images/5/937586219 (1).jpg",
      "/images/5/911169196.jpg",
    ],
    renovationSticker: "Renovated April 2026",
    beds: "1 double bed",
    amenities: ["Renovated 2026", "Port View", "Air Conditioning", "Full Kitchen", "Cookware & Utensils", "Refrigerator", "Coffee Maker", "Free Wi-Fi", "Flat-Screen TV", "Private Balcony", "Private Bathroom", "Hair Dryer", "Iron", "Towels & Linens"],
  },
  {
    name: "Studio 6 – Ionian Blue",
    description:
      "Freshly renovated in 2026 and inspired by the blues of the Ionian Sea. This studio features stunning port views, contemporary interiors, and everything you need for a comfortable and stylish stay.",
    images: [
      "/images/6/902563930.jpg",
      "/images/6/784467690.jpg",
      "/images/6/843453787.jpg",
      "/images/6/843453868.jpg",
      "/images/6/870545476.jpg",
      "/images/6/870567315.jpg",
      "/images/6/937641102.jpg",
      "/images/6/902565017.jpg",
    ],
    renovationSticker: "Renovated April 2026",
    beds: "2 single beds",
    amenities: ["Renovated 2026", "Port View", "Air Conditioning", "Full Kitchen", "Cookware & Utensils", "Refrigerator", "Coffee Maker", "Free Wi-Fi", "Flat-Screen TV", "Private Balcony", "Private Bathroom", "Hair Dryer", "Iron", "Towels & Linens"],
  },
  {
    name: "Studio 3 – Port Panorama",
    description:
      "Freshly renovated in 2026, this studio offers breathtaking views of the port of Argostoli. Completely redesigned with modern furnishings, a fully equipped kitchen, and a private balcony where you can watch the boats come and go.",
    images: [
      "/images/3/882826293.jpg",
      "/images/3/882827172.jpg",
      "/images/3/882827555.jpg",
      "/images/3/882828479.jpg",
      "/images/3/882829140.jpg",
      "/images/3/882829655.jpg",
      "/images/3/882832086.jpg",
      "/images/3/882832927.jpg",
      "/images/3/883267616.jpg",
      "/images/3/883267143.jpg",
      "/images/3/894530678.jpg",
      "/images/3/894529411.jpg",
    ],
    photoNotice: "Renovated April 2026",
    beds: "1 double bed & 1 single bed",
    amenities: ["Renovated 2026", "Port View", "Air Conditioning", "Full Kitchen", "Cookware & Utensils", "Refrigerator", "Coffee Maker", "Free Wi-Fi", "Flat-Screen TV", "Private Balcony", "Private Bathroom", "Hair Dryer", "Iron", "Towels & Linens"],
  },
  {
    name: "Studio 4 – Harbour View",
    description:
      "Enjoy uninterrupted views of the harbour from this cozy and well-appointed studio. Fully equipped with a complete kitchen, air conditioning, and all the comforts you need for an unforgettable stay in Kefalonia.",
    images: [
      "/images/4/870534292.jpg",
       "/images/4/869464530.jpg",
      "/images/4/937585234.jpg",
      "/images/4/866000831.jpg",
      "/images/4/868516605.jpg",
      "/images/4/868516694.jpg",
      "/images/4/868517932.jpg",
      "/images/4/869464670.jpg",
      "/images/4/870531592.jpg",
      
      "/images/4/870540613.jpg",
      "/images/4/870892796.jpg",
      "/images/4/876049056.jpg",
      "/images/4/885436011.jpg",
      "/images/4/885437078.jpg",
      "/images/4/room4.png",
      "/images/4/room41.png",
      "/images/4/room42.png",
      "/images/4/room43.png",
      "/images/4/room44.png",
      "/images/4/937583535.jpg",
      "/images/4/914489352.jpg",
    ],
    photoNotice: "Renovated April 2026",
    beds: "3 single beds",
    amenities: ["Port View", "Air Conditioning", "Full Kitchen", "Cookware & Utensils", "Refrigerator", "Coffee Maker", "Free Wi-Fi", "Flat-Screen TV", "Private Balcony", "Private Bathroom", "Hair Dryer", "Iron", "Towels & Linens"],
  },
];

export const ACTIVE_ROOMS = ROOMS.filter((room) => room.active !== false);

export function getGuestCapacity(beds: string) {
  return [...beds.matchAll(/(\d+)\s+(single|double)\s+bed/g)].reduce(
    (capacity, [, count, type]) => capacity + Number(count) * (type === "double" ? 2 : 1),
    0,
  );
}

export function getViewType(room: Room) {
  return room.amenities.find((amenity) => amenity.endsWith("View")) || "View not specified";
}

export function getRoomSlug(room: Room) {
  return room.name
    .replace(/^Studio\s+\d+\s+[–-]\s*/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getRoomBySlug(slug: string) {
  return ACTIVE_ROOMS.find((room) => getRoomSlug(room) === slug);
}

export const SHARED_AMENITIES = ACTIVE_ROOMS.reduce<string[]>((common, room, index) => {
  if (index === 0) return [...room.amenities];
  return common.filter((amenity) => room.amenities.includes(amenity));
}, []);

export const PROPERTY_POLICIES = [
  "Bookings are handled directly by telephone, email, or WhatsApp.",
  "Please contact the property for availability and booking details.",
];
