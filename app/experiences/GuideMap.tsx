"use client";

import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { GuideEntry } from "./guide-data";

function FitMapToEntries({ entries }: { entries: GuideEntry[] }) {
  const map = useMap();
  const points = entries
    .filter((entry) => entry.coordinates)
    .map((entry) => [entry.coordinates!.latitude, entry.coordinates!.longitude] as [number, number]);

  if (points.length > 0) {
    map.fitBounds(points, { padding: [32, 32], maxZoom: 13 });
  }

  return null;
}

export default function GuideMap({ entries }: { entries: GuideEntry[] }) {
  const mappedEntries = entries.filter((entry) => entry.coordinates);

  if (mappedEntries.length === 0) {
    return (
      <div className="flex min-h-80 items-center justify-center rounded-2xl border border-primary/10 bg-sand-dark px-8 text-center">
        <p className="max-w-md text-sm leading-relaxed text-body-light">
          The interactive map will appear as soon as the hosts add verified coordinates to the guide records.
        </p>
      </div>
    );
  }

  const firstPoint = mappedEntries[0].coordinates!;

  return (
    <div className="h-[28rem] overflow-hidden rounded-2xl border border-primary/10">
      <MapContainer center={[firstPoint.latitude, firstPoint.longitude]} zoom={10} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitMapToEntries entries={mappedEntries} />
        {mappedEntries.map((entry) => (
          <CircleMarker
            key={entry.id}
            center={[entry.coordinates!.latitude, entry.coordinates!.longitude]}
            radius={8}
            pathOptions={{ color: "#254b5a", fillColor: "#c5a27c", fillOpacity: 0.9 }}
          >
            <Popup>{entry.name}</Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
