const DEFAULT_SITE_URL = "https://rouchotas-studios.com";

function normalizeSiteUrl(rawUrl?: string): string {
  const candidate = rawUrl?.trim();
  if (!candidate) {
    return DEFAULT_SITE_URL;
  }

  try {
    const parsed = new URL(candidate);
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteName = "Rouchotas Studios by Viktor";

export const reviewConfig = {
  platform: "Booking.com",
  platformUrl: "https://www.booking.com/hotel/gr/rouchotas-studios-by-viktor-1rst-floor-argostoli.html",
  overallRating: 9.1,
  reviewCount: 258,
  lastUpdated: "2026-12-27",
  testimonials: [
    {
      quote:
        "Everything about our stay was exceptional. Irini is a wonderful host who replies almost immediately to any enquiry, including early check in which she accommodated. The room is spacious and spotless with a kitchen, washing machine & large bathroom. Awesome location with the Lassi bus on your door step & Lixouri ferry. We absolutely loved our stay & will definitely return the next time we are in Argostoli.",
      author: "Sandra",
      score: 10,
    },
    {
      quote:
        "I thoroughly loved my stay at Rouchotas Studios. The owners were polite, accommodating and generous at all times. The communication with the owners was fantastic. The room was extremely clean with a great view of the harbour. I will definitely stay there again.",
      author: "dimas",
      score: 10,
    },
    {
      quote:
        "The accommodation's location is fabulous and the host was exceptionally welcoming, helping us throughout our stay. We had easy access to public transport, the ferry, and the seaside promenade.",
      author: "Marian",
      score: 10,
    },
  ],
  strengths: [
    "Central Argostoli location",
    "Welcoming and responsive hosts",
    "Clean, comfortable studios",
    "Harbour views",
    "Easy access to public transport and the ferry",
  ],
} as const;
