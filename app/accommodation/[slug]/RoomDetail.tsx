"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lightbox from "../../components/Lightbox";
import BookingEnquiry from "../../components/BookingEnquiry";
import {
  getGuestCapacity,
  getRoomSlug,
  getViewType,
  PROPERTY_POLICIES,
  SHARED_AMENITIES,
  type Room,
} from "../room-data";

export default function RoomDetail({ room, relatedRooms }: { room: Room; relatedRooms: Room[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const roomSpecificAmenities = room.amenities.filter((amenity) => !SHARED_AMENITIES.includes(amenity));

  return (
    <>
      {lightboxIndex !== null && (
        <Lightbox images={room.images} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
      {bookingOpen && <BookingEnquiry initialRoomName={room.name} onClose={() => setBookingOpen(false)} />}

      <main className="bg-sand">
        <section className="bg-primary-dark text-white pt-32 pb-14 sm:pt-40 sm:pb-20">
          <div className="page-inset">
            <Link href="/accommodation" className="text-xs uppercase tracking-[0.18em] text-white/70 hover:text-accent-light transition-colors">
              ← All studios
            </Link>
            <p className="eyebrow text-accent mt-8 mb-4">{getViewType(room)}</p>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white mb-5">{room.name}</h1>
            <p className="max-w-2xl text-white/75 text-base sm:text-lg leading-relaxed">{room.description}</p>
          </div>
        </section>

        <section className="py-10 sm:py-16">
          <div className="page-inset">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {room.images.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setLightboxIndex(index)}
                  className={`image-frame relative aspect-[4/3] cursor-pointer group ${index === 0 ? "col-span-2 row-span-2 aspect-auto min-h-64 sm:min-h-96 lg:min-h-[34rem]" : ""}`}
                  aria-label={`View ${room.name} photo ${index + 1} fullscreen`}
                >
                  <Image src={image} alt={`${room.name} - photo ${index + 1}`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" priority={index === 0} />
                  <span className="absolute bottom-3 right-3 rounded-full bg-primary-dark/70 px-3 py-1.5 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    Fullscreen
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-28">
          <div className="page-inset grid lg:grid-cols-[1.4fr_0.8fr] gap-10 lg:gap-16">
            <div>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <div className="rounded-2xl bg-white border border-primary/10 p-5">
                  <p className="eyebrow text-primary mb-2">Maximum occupancy</p>
                  <p className="font-heading text-2xl text-primary-dark">Up to {getGuestCapacity(room.beds)} guests</p>
                </div>
                <div className="rounded-2xl bg-white border border-primary/10 p-5">
                  <p className="eyebrow text-primary mb-2">Bed configuration</p>
                  <p className="font-heading text-2xl text-primary-dark">{room.beds}</p>
                </div>
                <div className="rounded-2xl bg-white border border-primary/10 p-5">
                  <p className="eyebrow text-primary mb-2">View</p>
                  <p className="font-heading text-2xl text-primary-dark">{getViewType(room)}</p>
                </div>
                {room.roomSize && (
                  <div className="rounded-2xl bg-white border border-primary/10 p-5">
                    <p className="eyebrow text-primary mb-2">Room size</p>
                    <p className="font-heading text-2xl text-primary-dark">{room.roomSize}</p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white border border-primary/10 p-6 sm:p-8 mb-8">
                <h2 className="font-heading text-3xl mb-5">Room-specific amenities</h2>
                {roomSpecificAmenities.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {roomSpecificAmenities.map((amenity) => <div key={amenity} className="flex items-center gap-3 text-body-light text-sm"><span className="h-2 w-2 rounded-full bg-accent shrink-0" />{amenity}</div>)}
                  </div>
                ) : <p className="text-body-light text-sm">See the shared property amenities below.</p>}
              </div>

              <div className="rounded-2xl bg-white border border-primary/10 p-6 sm:p-8">
                <h2 className="font-heading text-3xl mb-5">Shared property amenities</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SHARED_AMENITIES.map((amenity) => <div key={amenity} className="flex items-center gap-3 text-body-light text-sm"><span className="h-2 w-2 rounded-full bg-olive shrink-0" />{amenity}</div>)}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 self-start rounded-2xl bg-primary-dark text-white p-6 sm:p-8">
              <p className="eyebrow text-accent mb-4">Plan your stay</p>
              <h2 className="font-heading text-3xl text-white mb-4">Request availability</h2>
              <p className="text-white/70 text-sm leading-relaxed mb-6">Contact us directly by telephone, email, or WhatsApp to ask about this studio.</p>
              <button type="button" onClick={() => setBookingOpen(true)} className="button-primary w-full bg-accent hover:bg-accent-light mb-8 cursor-pointer">Booking enquiry</button>
              <div className="border-t border-white/15 pt-6">
                <h3 className="text-xs uppercase tracking-[0.18em] text-accent mb-4">Policies &amp; booking</h3>
                <ul className="space-y-3 text-sm text-white/70">
                  {PROPERTY_POLICIES.map((policy) => <li key={policy} className="flex gap-2"><span className="text-accent">•</span>{policy}</li>)}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {relatedRooms.length > 0 && (
          <section className="bg-sand-dark py-16 sm:py-24">
            <div className="page-inset">
              <div className="flex items-end justify-between gap-5 mb-8">
                <div><p className="eyebrow mb-3">Continue browsing</p><h2 className="font-heading text-4xl">Related studios</h2></div>
                <Link href="/accommodation" className="button-secondary hidden sm:inline-flex">All studios</Link>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {relatedRooms.map((related) => (
                  <Link href={`/accommodation/${getRoomSlug(related)}`} key={related.name} className="group rounded-2xl overflow-hidden bg-white border border-primary/10">
                    <div className="image-frame relative aspect-[4/3] rounded-none"><Image src={related.images[0]} alt={related.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                    <div className="p-5"><h3 className="font-heading text-2xl group-hover:text-primary transition-colors">{related.name}</h3><p className="text-sm text-body-light mt-2">{getViewType(related)}</p></div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
