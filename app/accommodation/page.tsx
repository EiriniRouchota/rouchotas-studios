"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Lightbox from "../components/Lightbox";
import BookingModal from "../components/BookingModal";

const MAX_THUMBNAILS = 5;

function RoomGallery({
  name,
  images,
  renovationSticker,
  showRenovationBadge,
  onOpenLightbox,
}: {
  name: string;
  images: string[];
  renovationSticker?: string;
  showRenovationBadge?: boolean;
  onOpenLightbox: (images: string[], index: number) => void;
}) {
  if (images.length === 0) {
    return (
      <div className="h-72 sm:h-96 lg:h-[400px] rounded-lg shadow-lg bg-primary-dark/90 text-white flex items-center justify-center text-center px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-white/80 mb-3">Photo Update</p>
          <p className="font-heading text-xl sm:text-2xl mb-2">Currently Under Renovation</p>
          <p className="text-sm sm:text-base text-white/90">Upcoming photos soon.</p>
        </div>
      </div>
    );
  }

  const thumbnails = images.slice(1);
  const visibleThumbnails = thumbnails.slice(0, MAX_THUMBNAILS);
  const extraCount = Math.max(0, thumbnails.length - MAX_THUMBNAILS);

  return (
    <div className="flex flex-col gap-2">
      <div
        className="relative h-72 sm:h-96 lg:h-[400px] overflow-hidden rounded-lg shadow-lg cursor-pointer group shrink-0"
        onClick={() => onOpenLightbox(images, 0)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[0]}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        {showRenovationBadge && (
          <div className="absolute top-4 left-4 z-10 bg-[#d4af37] text-[#2d2212] rounded-md px-3 py-2 border border-[#b58f22] shadow-[0_10px_24px_rgba(58,42,15,0.28)]">
            <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#5b460f]">
              Recently Updated
            </p>
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] leading-tight">
              {renovationSticker || "Renovated 2026"}
            </p>
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
          {images.length} photo{images.length !== 1 ? "s" : ""} - click to view
        </div>
      </div>

      {thumbnails.length > 0 && (
        <div className="flex gap-2 h-20 sm:h-24 shrink-0">
          {visibleThumbnails.map((img, imgIndex) => {
            const isMoreCell = imgIndex === visibleThumbnails.length - 1 && extraCount > 0;
            const lightboxIndex = isMoreCell ? MAX_THUMBNAILS : imgIndex + 1;

            return (
              <div
                key={`${img}-${imgIndex}`}
                className="relative flex-1 min-w-0 h-full overflow-hidden rounded cursor-pointer group"
                onClick={() => onOpenLightbox(images, lightboxIndex)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt={`${name} - Photo ${imgIndex + 2}`}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                {isMoreCell ? (
                  <div className="absolute inset-0 bg-black/65 flex flex-col items-center justify-center text-white">
                    <span className="text-base sm:text-lg font-bold leading-none">+{extraCount}</span>
                    <span className="text-[10px] sm:text-xs uppercase tracking-wider mt-0.5">more</span>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  "Air Conditioning": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m-7.07-2.93l.7-.7m12.73 0l.7.7M3 12h1m16 0h1m-2.93-7.07l-.7.7M6.34 6.34l-.7-.7M12 8a4 4 0 100 8 4 4 0 000-8z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16s0 3 4 3 4-3 4-3" /></svg>
  ),
  "Full Kitchen": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6h18M3 6v14a1 1 0 001 1h16a1 1 0 001-1V6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2M8 11h2m4 0h2M8 15h8" /></svg>
  ),
  "Cookware & Utensils": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2v6m0 0a3 3 0 100 6m0-6a3 3 0 110 6m0 0v8M8 8V2m8 0v6" /></svg>
  ),
  "Free Wi-Fi": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M4.93 13.222a10 10 0 0114.14 0M1.757 10.04a14.5 14.5 0 0120.486 0" /></svg>
  ),
  "Flat-Screen TV": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  ),
  "Private Balcony": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M4 21V10m16 11V10M12 3v7m-8 0h16M8 14v3m4-3v3m4-3v3" /></svg>
  ),
  "Port View": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" strokeWidth={1.5} /></svg>
  ),
  "Garden View": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 20V10m0-6C8 4 5 7 5 10h14c0-3-3-6-7-6zm-5 10c-2 0-4 2-4 5h8m2-5c2 0 4 2 4 5h-8" /></svg>
  ),
  "Refrigerator": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 2h12a1 1 0 011 1v18a1 1 0 01-1 1H6a1 1 0 01-1-1V3a1 1 0 011-1zM5 10h14M10 6v2m0 4v4" /></svg>
  ),
  "Coffee Maker": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 8h1a3 3 0 010 6h-1M5 8h13v9a3 3 0 01-3 3H8a3 3 0 01-3-3V8zm3-4h4m-2 0v4" /></svg>
  ),
  "Private Bathroom": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 12h16M4 12v6a2 2 0 002 2h12a2 2 0 002-2v-6M6 12V5a2 2 0 012-2h1" /><circle cx="12" cy="15" r="1.5" strokeWidth={1.5} /></svg>
  ),
  "Hair Dryer": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10a4 4 0 11-8 0 4 4 0 018 0zm0 0h4l2-3m-6 3l4 8m-8-5v8" /></svg>
  ),
  "Iron": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 17h18l-3-7H9l-6 7zm6-7V7a3 3 0 013-3h2" /></svg>
  ),
  "Towels & Linens": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5h16v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm4 0V3h8v2M8 10h8M8 14h5" /></svg>
  ),
  "Spacious": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4h4M20 8V4h-4M4 16v4h4m12-4v4h-4" /></svg>
  ),
  "Up to 4 Guests": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11a3 3 0 100-6 3 3 0 000 6zM8 13a3 3 0 100-6 3 3 0 000 6z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 20a5 5 0 015-5h2a5 5 0 015 5M13 20a5 5 0 015-5h1a5 5 0 015 5" /></svg>
  ),
  "Double King-Size Bed": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18v8H3zM3 11V8a2 2 0 012-2h6a2 2 0 012 2v3M13 11V8a2 2 0 012-2h4a2 2 0 012 2v3M5 19v2m14-2v2" /></svg>
  ),
  "Two Separate Beds": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h8v7H3zM13 12h8v7h-8zM3 12V9a2 2 0 012-2h4a2 2 0 012 2v3M13 12V9a2 2 0 012-2h4a2 2 0 012 2v3M5 19v2m14-2v2" /></svg>
  ),
  "Renovated 2026": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
};

type Room = {
  name: string;
  description: string;
  images: string[];
  amenities: string[];
  beds: string;
  active?: boolean;
  renovationSticker?: string;
  photoNotice?: string;
};

const BED_ICON = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18v8H3zM3 11V8a2 2 0 012-2h6a2 2 0 012 2v3M13 11V8a2 2 0 012-2h4a2 2 0 012 2v3M5 19v2m14-2v2" />
  </svg>
);

const ROOMS: Room[] = [
  {
    name: "Studio 5 – Sunset Suite",
    description:
      "Newly renovated in 2026 with a fresh, modern design. This studio captures the golden Kefalonian sunsets over the port of Argostoli. Complete with a full kitchen, premium bedding, and a spacious balcony for evening relaxation.",
    images: [
      "/images/5/846208714.jpg",
      "/images/5/846165649.jpg",
      "/images/5/846165384.jpg",
      "/images/5/846165780.jpg",
      "/images/5/846165847.jpg",
      "/images/5/846165892.jpg",
      "/images/5/846165988.jpg",
      "/images/5/846208815.jpg",
      "/images/5/846208920.jpg",
      "/images/5/846208960.jpg",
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
      "/images/6/870545476.jpg",
      "/images/6/870567315.jpg",
      "/images/6/784467690.jpg",
      "/images/6/843453787.jpg",
      "/images/6/843453868.jpg",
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
      "/images/3/882828479.jpg",  
      "/images/3/882829140.jpg",
      "/images/3/882829655.jpg",
      "/images/3/882832086.jpg",
      "/images/3/882827555.jpg", 
      "/images/3/882832927.jpg",
      "/images/3/883267143.jpg",
      "/images/3/883267143.jpg",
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
      "/images/4/868517932.jpg",
      "/images/4/866000831.jpg",
      "/images/4/868516605.jpg",
      "/images/4/868516694.jpg",
      "/images/4/869464530.jpg",
      "/images/4/869464670.jpg",
      "/images/4/870531592.jpg",
      "/images/4/870534292.jpg",
      "/images/4/870540613.jpg",
      "/images/4/870892796.jpg",
      "/images/4/876049056.jpg",
      "/images/4/885436011.jpg",
      "/images/4/885437078.jpg",
      '/images/4/room4.png',
      '/images/4/room41.png',
      '/images/4/room42.png',
      '/images/4/room43.png',
      '/images/4/room44.png'
    ],
    photoNotice: "Renovated April 2026",
    beds: "3 single beds",
    amenities: ["Port View", "Air Conditioning", "Full Kitchen", "Cookware & Utensils", "Refrigerator", "Coffee Maker", "Free Wi-Fi", "Flat-Screen TV", "Private Balcony", "Private Bathroom", "Hair Dryer", "Iron", "Towels & Linens"],
  },
];

const ACTIVE_ROOMS = ROOMS.filter((room) => room.active !== false);

function getGuestCapacity(beds: string) {
  return [...beds.matchAll(/(\d+)\s+(single|double)\s+bed/g)].reduce(
    (capacity, [, count, type]) => capacity + Number(count) * (type === "double" ? 2 : 1),
    0,
  );
}

function getViewType(room: Room) {
  return room.amenities.find((amenity) => amenity.endsWith("View")) || "View not specified";
}

function getDistinguishingFeatures(room: Room) {
  return room.amenities.filter((amenity) =>
    ["Renovated 2026", "Port View", "Garden View", "Spacious", "Up to 4 Guests"].includes(amenity),
  );
}

const LOBBY_PHOTOS = [
  {
    src: "/images/general/lobby_entry.jpg",
    alt: "Lobby entrance and garden area",
    label: "Entrance & Garden",
  },
  {
    src: "/images/general/lobby2.jpg",
    alt: "Lobby sitting area with refreshments",
    label: "Morning Refreshments",
  },
];

const LOBBY_IMAGES = LOBBY_PHOTOS.map((photo) => photo.src);

export default function AccommodationPage() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [bookingRoom, setBookingRoom] = useState<string | null>(null);
  const [guestFilter, setGuestFilter] = useState("all");
  const [viewFilter, setViewFilter] = useState("all");
  const [bedFilter, setBedFilter] = useState("all");

  const roomOptions = useMemo(() => {
    const commonAmenities = ACTIVE_ROOMS.reduce<string[]>((common, room, index) => {
      if (index === 0) return [...room.amenities];
      return common.filter((amenity) => room.amenities.includes(amenity));
    }, []);

    return {
      guests: [...new Set(ACTIVE_ROOMS.map((room) => getGuestCapacity(room.beds)))].sort((a, b) => a - b),
      views: [...new Set(ACTIVE_ROOMS.map(getViewType))],
      beds: [...new Set(ACTIVE_ROOMS.map((room) => room.beds))],
      commonAmenities,
    };
  }, []);

  const filteredRooms = ACTIVE_ROOMS.filter((room) => {
    const matchesGuests = guestFilter === "all" || getGuestCapacity(room.beds) === Number(guestFilter);
    const matchesView = viewFilter === "all" || getViewType(room) === viewFilter;
    const matchesBeds = bedFilter === "all" || room.beds === bedFilter;
    return matchesGuests && matchesView && matchesBeds;
  });

  return (
    <>
      <Header />
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          startIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
      {bookingRoom && (
        <BookingModal
          roomName={bookingRoom}
          onClose={() => setBookingRoom(null)}
        />
      )}

      {/* Hero Banner */}
      <section className="relative h-[42vh] min-h-[320px]">
        <Image
          src="/images/3/882827555.jpg"
          alt="Rouchotas Studios - Accommodation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-primary-dark/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-5">
          <p className="text-xs sm:text-sm uppercase tracking-[0.24em] sm:tracking-[0.32em] mb-4 text-white/85">
            Accommodation
          </p>
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-semibold leading-none text-white">
            Our Studios
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-sand">
        <div className="page-inset">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="eyebrow text-primary mb-4">Your stay at a glance</p>
            <h2 className="font-heading text-4xl sm:text-5xl mb-5">
              {ACTIVE_ROOMS.length} studios, thoughtfully equipped
            </h2>
            <p className="text-body-light text-base sm:text-lg leading-relaxed">
              Browse the active room listings below and choose the studio that best fits your stay in Argostoli.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-primary/10 shadow-sm mb-12">
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Guests
              <select value={guestFilter} onChange={(event) => setGuestFilter(event.target.value)} className="mt-2 w-full rounded-lg border border-primary/15 bg-sand px-3 py-3 text-sm font-normal normal-case tracking-normal text-body focus:border-accent">
                <option value="all">Any capacity</option>
                {roomOptions.guests.map((guests) => <option key={guests} value={guests}>{guests} guests</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              View type
              <select value={viewFilter} onChange={(event) => setViewFilter(event.target.value)} className="mt-2 w-full rounded-lg border border-primary/15 bg-sand px-3 py-3 text-sm font-normal normal-case tracking-normal text-body focus:border-accent">
                <option value="all">Any view</option>
                {roomOptions.views.map((view) => <option key={view} value={view}>{view}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Bed configuration
              <select value={bedFilter} onChange={(event) => setBedFilter(event.target.value)} className="mt-2 w-full rounded-lg border border-primary/15 bg-sand px-3 py-3 text-sm font-normal normal-case tracking-normal text-body focus:border-accent">
                <option value="all">Any configuration</option>
                {roomOptions.beds.map((beds) => <option key={beds} value={beds}>{beds}</option>)}
              </select>
            </label>
          </div>

          <p className="text-sm text-body-light mb-5" aria-live="polite">
            Showing {filteredRooms.length} of {ACTIVE_ROOMS.length} active studios
          </p>

          {filteredRooms.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRooms.map((room) => {
                const capacity = getGuestCapacity(room.beds);
                const viewType = getViewType(room);
                const features = getDistinguishingFeatures(room);

                return (
                  <article key={room.name} className="flex flex-col overflow-hidden rounded-2xl bg-white border border-primary/10 shadow-[0_1rem_2.5rem_rgba(37,75,90,0.08)]">
                    <button
                      type="button"
                      className="image-frame relative aspect-[4/3] rounded-none cursor-pointer group"
                      onClick={() => setLightbox({ images: room.images, index: 0 })}
                      aria-label={`View photos of ${room.name}`}
                    >
                      <Image src={room.images[0]} alt={room.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                      {(room.renovationSticker || room.photoNotice) && (
                        <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-dark">
                          {room.renovationSticker || room.photoNotice}
                        </span>
                      )}
                      <span className="absolute bottom-4 right-4 rounded-full bg-primary-dark/75 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
                        {room.images.length} photos
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-heading text-3xl mb-3">{room.name}</h2>
                      <p className="text-body-light text-sm leading-relaxed mb-5">{room.description}</p>

                      <dl className="grid grid-cols-2 gap-3 border-y border-primary/10 py-4 mb-5 text-sm">
                        <div><dt className="text-[10px] uppercase tracking-wider text-body-light">Guests</dt><dd className="font-semibold text-primary-dark mt-1">Up to {capacity}</dd></div>
                        <div><dt className="text-[10px] uppercase tracking-wider text-body-light">View</dt><dd className="font-semibold text-primary-dark mt-1">{viewType}</dd></div>
                        <div className="col-span-2"><dt className="text-[10px] uppercase tracking-wider text-body-light">Beds</dt><dd className="font-semibold text-primary-dark mt-1">{room.beds}</dd></div>
                      </dl>

                      <div className="min-h-16 mb-6">
                        <p className="text-[10px] uppercase tracking-wider text-body-light mb-2">Highlights</p>
                        <div className="flex flex-wrap gap-2">
                          {features.map((feature) => <span key={feature} className="rounded-full bg-sand px-3 py-1.5 text-xs text-primary-dark">{feature}</span>)}
                        </div>
                      </div>

                      <div className="mt-auto grid grid-cols-2 gap-3">
                        <button type="button" onClick={() => setLightbox({ images: room.images, index: 0 })} className="button-secondary !px-3 !text-[0.62rem]">View Studio</button>
                        <button type="button" onClick={() => setBookingRoom(room.name)} className="button-primary !px-3 !text-[0.62rem] cursor-pointer">Request Availability</button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-primary/10 p-10 text-center">
              <p className="text-body-light">No active studios match these filters.</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-primary-dark text-white py-16 sm:py-20" aria-labelledby="amenities-heading">
        <div className="page-inset">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow text-accent mb-4">Included with every active listing</p>
            <h2 id="amenities-heading" className="font-heading text-4xl sm:text-5xl text-white mb-8">Common amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {roomOptions.commonAmenities.map((amenity) => (
                <div key={amenity} className="flex flex-col items-center gap-2 rounded-xl bg-white/10 px-3 py-4 text-center text-sm text-white/85">
                  <span className="text-accent">{AMENITY_ICONS[amenity]}</span>
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lobby Area */}
      <section className="py-20 sm:py-28 bg-sand">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="eyebrow mb-4">
                Shared Lobby Area
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl mb-6">
                Start Your Day In The Lobby
              </h2>
              <p className="text-body-light leading-relaxed text-sm sm:text-base">
                Our welcoming lobby area is available to all guests and is the
                perfect place to begin your morning. You can find fresh water
                and juice here to start your day before heading out to explore
                Argostoli and the island.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              {LOBBY_PHOTOS.map((photo, index) => (
                <div
                  key={photo.src}
                  className="relative h-56 sm:h-72 lg:h-80 overflow-hidden rounded-xl shadow-lg cursor-pointer group"
                  onClick={() => setLightbox({ images: LOBBY_IMAGES, index })}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/80 mb-1">
                      Lobby
                    </p>
                    <p className="font-heading text-lg sm:text-xl">{photo.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-rule max-w-5xl mx-auto" />
      <Footer />
    </>
  );
}
