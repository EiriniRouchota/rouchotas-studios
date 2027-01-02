import type { Metadata } from "next";
import { reviewConfig, siteName } from "../site-config";

export const metadata: Metadata = {
  title: "Guest Reviews | Rouchotas Studios in Argostoli",
  description: `Read guest feedback and see the current ${reviewConfig.platform} rating for ${siteName} in Argostoli, Kefalonia.`,
  alternates: {
    canonical: "/reviews",
    languages: {
      "en-GB": "/reviews",
      "x-default": "/reviews",
    },
  },
  openGraph: {
    title: "Guest Reviews | Rouchotas Studios in Argostoli",
    description: `Read guest feedback and see the current ${reviewConfig.platform} rating for ${siteName}.`,
    url: "/reviews",
    type: "website",
  },
};

export default function ReviewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
