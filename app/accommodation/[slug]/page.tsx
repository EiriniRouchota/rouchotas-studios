import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import RoomDetail from "./RoomDetail";
import { ACTIVE_ROOMS, getRoomBySlug, getRoomSlug } from "../room-data";
import { siteUrl } from "../../site-config";

export function generateStaticParams() {
  return ACTIVE_ROOMS.map((room) => ({ slug: getRoomSlug(room) }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const room = getRoomBySlug(slug);
    if (!room) return {};

    return {
      title: `${room.name} | Argostoli, Kefalonia`,
      description: `${room.description} View photos, amenities, bed configuration, and request availability directly from Rouchotas Studios.`,
      alternates: {
        canonical: `/accommodation/${slug}`,
        languages: {
          "en-GB": `/accommodation/${slug}`,
          "x-default": `/accommodation/${slug}`,
        },
      },
      openGraph: {
        title: `${room.name} | Rouchotas Studios`,
        description: room.description,
        url: `/accommodation/${slug}`,
        images: [{ url: room.images[0], alt: `${room.name} in Argostoli, Kefalonia` }],
      },
    };
  });
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const relatedRooms = ACTIVE_ROOMS.filter((related) => related.name !== room.name).slice(0, 3);

  return (
    <>
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Accommodation", item: `${siteUrl}/accommodation` },
            { "@type": "ListItem", position: 3, name: room.name, item: `${siteUrl}/accommodation/${slug}` },
          ],
        }}
      />
      <RoomDetail room={room} relatedRooms={relatedRooms} />
      <Footer />
    </>
  );
}
