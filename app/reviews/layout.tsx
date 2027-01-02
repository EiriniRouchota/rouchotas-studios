import type { Metadata } from "next";
import { reviewConfig, siteName } from "../site-config";

export const metadata: Metadata = {
  title: "Guest Reviews",
  description: `Read guest feedback and see the current ${reviewConfig.platform} rating for ${siteName} in Argostoli, Kefalonia.`,
  alternates: {
    canonical: "/reviews",
  },
};

export default function ReviewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
