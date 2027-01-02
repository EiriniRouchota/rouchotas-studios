import type { Metadata } from "next";
import Script from "next/script";
import './globals.css';
import { reviewConfig, siteName, siteUrl } from "./site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rouchotas Studios by Viktor | Accommodation in Argostoli, Kefalonia",
    template: "%s | Rouchotas Studios by Viktor",
  },
  description:
    "Family-run self-catering studios in central Argostoli, Kefalonia, with harbour-view options, private balconies, kitchens, and easy access to the port and town.",
  keywords: [
    "accommodation in Argostoli",
    "studios in Argostoli Kefalonia",
    "harbour view accommodation Kefalonia",
    "family-run accommodation Argostoli",
    "self-catering studios Kefalonia",
    "rouchotas studios",
    "rouchotas studios by viktor",
  ],
  authors: [{ name: siteName }],
  openGraph: {
    title: "Rouchotas Studios by Viktor | Accommodation in Argostoli, Kefalonia",
    description:
      "Family-run self-catering studios in central Argostoli, Kefalonia, with harbour-view options, kitchens, balconies, and easy access to the port.",
    url: siteUrl,
    siteName,
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/hero/debossetbridge.jpeg", alt: "Argostoli harbour and De Bosset Bridge" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rouchotas Studios by Viktor | Kefalonia, Greece",
    description:
      "Family-run self-catering studios in the heart of Argostoli, Kefalonia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-GB": "/",
      "x-default": "/",
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  verification: {
    google: ["kDtgSpzmgDHINIgkYUxmUwk0izdzlD_IdbRH3bJ3KDc", "8wsGlX3fZbd7taCNvH2LkYwBdJ9CASSYs11WZ5CpdZo"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18143343998"
          strategy="afterInteractive"
        />
        <Script id="google-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18143343998');
          `}
        </Script>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LodgingBusiness",
              name: siteName,
              description:
                "Family-run self-catering studios in central Argostoli, Kefalonia, Greece, with harbour-view options, private balconies, and kitchens.",
              url: siteUrl,
              telephone: "+306931833057",
              email: "xarafragkia@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ioannou Metaxa 54",
                addressLocality: "Argostoli",
                addressRegion: "Kefalonia",
                postalCode: "28100",
                addressCountry: "GR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 38.1693551,
                longitude: 20.4979702,
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: String(reviewConfig.overallRating),
                bestRating: "10",
                ratingCount: String(reviewConfig.reviewCount),
                itemReviewed: {
                  "@type": "LodgingBusiness",
                  name: "Rouchotas Studios by Viktor",
                },
              },
              amenityFeature: [
                { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi" },
                { "@type": "LocationFeatureSpecification", name: "Air Conditioning" },
                { "@type": "LocationFeatureSpecification", name: "Public parking nearby" },
                { "@type": "LocationFeatureSpecification", name: "Kitchen" },
                { "@type": "LocationFeatureSpecification", name: "Private Balcony" },
                { "@type": "LocationFeatureSpecification", name: "Sea View" },
                { "@type": "LocationFeatureSpecification", name: "Secure luggage storage" },
                { "@type": "LocationFeatureSpecification", name: "Elevator access" },
              ],
              numberOfRooms: 4,
              sameAs: [reviewConfig.platformUrl],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
