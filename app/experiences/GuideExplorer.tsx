"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";
import { GUIDE_CATEGORIES, GUIDE_ENTRIES, GUIDE_ITINERARIES, type GuideCategoryId, type GuideEntry } from "./guide-data";

const GuideMap = dynamic(() => import("./GuideMap"), { ssr: false });

function mapsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function EntryCard({ entry }: { entry: GuideEntry }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-primary/10">
      {entry.image ? (
        <div className="relative aspect-[4/3]">
          <Image src={entry.image} alt={entry.imageAlt ?? entry.name} fill className="object-cover" />
          {entry.imageCredit && entry.imageSource && (
            <a href={entry.imageSource} target="_blank" rel="noopener noreferrer" className="absolute bottom-2 right-2 rounded-full bg-primary-dark/75 px-2 py-1 text-[0.6rem] text-white/85">
              Photo: {entry.imageCredit}
            </a>
          )}
        </div>
      ) : null}
      <div className="space-y-4 p-6">
        <div>
          <p className="eyebrow mb-2">{GUIDE_CATEGORIES.find((category) => category.id === entry.category)?.label}</p>
          <h3 className="font-heading text-3xl">{entry.name}</h3>
        </div>
        <p className="text-sm leading-relaxed text-body-light">{entry.description}</p>
        <dl className="space-y-2 border-t border-primary/10 pt-4 text-sm">
          {entry.location && <div className="flex gap-2"><dt className="font-semibold text-primary-dark">Location:</dt><dd>{entry.location}</dd></div>}
          {entry.drivingTimeFromStudios && <div className="flex gap-2"><dt className="font-semibold text-primary-dark">From Rouchotas Studios:</dt><dd>{entry.drivingTimeFromStudios}</dd></div>}
        </dl>
        {entry.hostRecommendation && (
          <p className="rounded-xl bg-sand px-4 py-3 text-sm italic leading-relaxed text-primary-dark">
            “{entry.hostRecommendation}”
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-1">
          <a href={mapsUrl(entry.mapsQuery)} target="_blank" rel="noopener noreferrer" className="button-secondary !min-h-10 !px-4 !text-[0.62rem]">
            Google Maps directions
          </a>
          {entry.officialLink && (
            <a href={entry.officialLink} target="_blank" rel="noopener noreferrer" className="button-secondary !min-h-10 !px-4 !text-[0.62rem]">
              Official website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ItineraryCard({ itinerary }: { itinerary: (typeof GUIDE_ITINERARIES)[number] }) {
  const entries = new Map(GUIDE_ENTRIES.map((entry) => [entry.id, entry]));

  return (
    <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-primary/10 sm:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-heading text-3xl">{itinerary.title}</h3>
        <span className="eyebrow">{itinerary.duration}</span>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-body-light">{itinerary.description}</p>
      <ol className="grid gap-4 md:grid-cols-2">
        {itinerary.days.map((day) => (
          <li key={day.title} className="rounded-xl bg-sand p-4">
            <p className="eyebrow mb-2">{day.title}</p>
            <p className="font-heading text-xl text-primary-dark">{day.description}</p>
            {day.entryIds.length > 0 && (
              <p className="mt-2 text-sm text-body-light">
                {day.entryIds.map((id) => entries.get(id)?.name).filter(Boolean).join(" · ")}
              </p>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}

export default function GuideExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GuideCategoryId | "all">("all");
  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return GUIDE_ENTRIES.filter((entry) => {
      const matchesCategory = category === "all" || entry.category === category;
      const searchable = `${entry.name} ${entry.description} ${entry.location ?? ""}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <>
      <section className="bg-sand py-14 sm:py-20">
        <div className="page-inset">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow mb-3">The hosts&apos; field notes</p>
              <h2 className="font-heading text-4xl sm:text-5xl">A useful guide, not a generic list</h2>
              <p className="mt-4 max-w-2xl text-body-light">
                Search the places and experiences already captured by the hosts. Details that still need checking are labelled clearly, so the guide stays useful and honest.
              </p>
            </div>
            <p className="text-sm text-body-light">{filteredEntries.length} guide {filteredEntries.length === 1 ? "entry" : "entries"}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
            <label className="sr-only" htmlFor="guide-search">Search the guide</label>
            <input id="guide-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search beaches, food, walks..." className="min-h-12 rounded-full border border-primary/15 bg-white px-5 text-sm text-body focus:border-accent focus:outline-none" />
            <label className="sr-only" htmlFor="guide-category">Filter by category</label>
            <select id="guide-category" value={category} onChange={(event) => setCategory(event.target.value as GuideCategoryId | "all")} className="min-h-12 rounded-full border border-primary/15 bg-white px-5 text-sm text-body focus:border-accent focus:outline-none">
              <option value="all">All categories</option>
              {GUIDE_CATEGORIES.filter((item) => item.id !== "itineraries").map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="page-inset">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="eyebrow mb-2">Explore by place and experience</p><h2 className="font-heading text-4xl">Local guide</h2></div>
          </div>
          {filteredEntries.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{filteredEntries.map((entry) => <EntryCard key={entry.id} entry={entry} />)}</div>
          ) : (
            <div className="rounded-2xl bg-sand p-10 text-center text-body-light">No guide entries match that search yet.</div>
          )}
        </div>
      </section>

      <section className="bg-sand py-14 sm:py-20">
        <div className="page-inset">
          <div className="mb-8"><p className="eyebrow mb-2">See what is mapped</p><h2 className="font-heading text-4xl">Interactive map</h2></div>
          <GuideMap entries={filteredEntries} />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="page-inset">
          <div className="mb-8"><p className="eyebrow mb-2">Stay a little longer</p><h2 className="font-heading text-4xl">Recommended itineraries</h2></div>
          <div className="grid gap-6 lg:grid-cols-3">{GUIDE_ITINERARIES.map((itinerary) => <ItineraryCard key={itinerary.id} itinerary={itinerary} />)}</div>
        </div>
      </section>
    </>
  );
}
