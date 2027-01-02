import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { siteName, siteUrl } from "../site-config";

export const metadata: Metadata = {
  title: "Rouchotas Local Guide - Explore Kefalonia",
  description:
    "Rouchotas Studios' local guide to Kefalonia: beaches, attractions, food, nature, boat trips, events and host-recommended itineraries.",
  keywords: [
    "kefalonia beaches",
    "myrtos beach",
    "argostoli things to do",
    "kefalonia activities",
    "caretta caretta turtles",
    "kefalonia boat trips",
    "kefalonia nightlife",
    "kefalonia villages",
    "kefalonia local events",
    "kefalonia itineraries",
  ],
  alternates: {
    canonical: "/experiences",
    languages: {
      "en-GB": "/experiences",
      "x-default": "/experiences",
    },
  },
  openGraph: {
    title: `Rouchotas Local Guide | ${siteName}`,
    description:
      "An authentic local guide to beaches, food, nature, boat trips and days out from Rouchotas Studios.",
    url: "/experiences",
    type: "website",
    images: [{ url: "/images/general/experiences.jpg", alt: "Kefalonia coastline" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Rouchotas Local Guide | ${siteName}`,
    description:
      "Host notes for exploring Kefalonia from Rouchotas Studios.",
  },
};

export default function ExperiencesLayout({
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
            { "@type": "ListItem", position: 2, name: "Rouchotas Local Guide", item: `${siteUrl}/experiences` },
          ],
        }}
      />
      {children}
    </>
  );
}
