import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { siteName, siteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Accommodation - Studios in Argostoli, Kefalonia",
  description:
    "Browse our self-catering studios in central Argostoli, Kefalonia, with private balconies, kitchens, air conditioning, Wi-Fi, and harbour-view options.",
  keywords: [
    "argostoli studios",
    "kefalonia accommodation",
    "apartment studios kefalonia",
    "kefalonia hotels",
    "self catering argostoli",
    "studios with sea view kefalonia",
    "self-catering studios Argostoli",
  ],
  alternates: {
    canonical: "/accommodation",
    languages: {
      "en-GB": "/accommodation",
      "x-default": "/accommodation",
    },
  },
  openGraph: {
    title: `Accommodation | ${siteName} - Argostoli, Kefalonia`,
    description:
      "Self-catering studios in central Argostoli with harbour-view options, balconies, kitchens, and easy access to the port.",
    url: "/accommodation",
    type: "website",
    images: [{ url: "/images/4/room41.png", alt: "Studio bedroom at Rouchotas Studios" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Accommodation | ${siteName}`,
    description:
      "Self-catering studios in Argostoli with kitchens, balconies, Wi-Fi, and harbour-view options.",
  },
};

export default function AccommodationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Accommodation", item: `${siteUrl}/accommodation` },
          ],
        }}
      />
      {children}
    </>
  );
}
