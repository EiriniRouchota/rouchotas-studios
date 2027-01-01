"use client";

import { FormEvent, useMemo, useState } from "react";
import { ACTIVE_ROOMS, getGuestCapacity } from "../accommodation/room-data";

const CONTACT_EMAIL = "xarafragkia@gmail.com";
const WHATSAPP_NUMBER = "306931833057";

function getLocalDate() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

interface BookingEnquiryProps {
  initialRoomName?: string;
  onClose: () => void;
}

export default function BookingEnquiry({ initialRoomName, onClose }: BookingEnquiryProps) {
  const today = getLocalDate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [roomName, setRoomName] = useState(initialRoomName || "");
  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const selectedRoom = ACTIVE_ROOMS.find((room) => room.name === roomName);
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const difference = new Date(`${checkOut}T00:00:00`).getTime() - new Date(`${checkIn}T00:00:00`).getTime();
    return difference > 0 ? Math.round(difference / 86400000) : 0;
  }, [checkIn, checkOut]);

  const validate = () => {
    if (!checkIn || !checkOut || !roomName || !guestName.trim()) {
      return "Please complete the required fields.";
    }
    if (checkIn < today) {
      return "Check-in cannot be in the past.";
    }
    if (checkOut <= checkIn) {
      return "Check-out must be after check-in.";
    }
    const totalGuests = Number(adults) + Number(children);
    if (!Number.isInteger(totalGuests) || totalGuests < 1) {
      return "Please include at least one adult or child.";
    }
    if (selectedRoom && totalGuests > getGuestCapacity(selectedRoom.beds)) {
      return `${selectedRoom.name} accommodates up to ${getGuestCapacity(selectedRoom.beds)} guests.`;
    }
    return "";
  };

  const buildMessage = () => {
    const lines = [
      "Hello, I would like to request availability at Rouchotas Studios.",
      "",
      `Guest name: ${guestName.trim()}`,
      `Preferred studio: ${roomName}`,
      `Check-in: ${formatDate(checkIn)}`,
      `Check-out: ${formatDate(checkOut)}`,
      `Nights: ${nights}`,
      `Adults: ${adults}`,
      `Children: ${children}`,
      message.trim() ? `Message: ${message.trim()}` : "",
      "",
      "Please let me know whether this is available. Thank you.",
    ];
    return lines.filter(Boolean).join("\n");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validate();
    setError(validationError);
    if (validationError) return;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`, "_blank", "noopener,noreferrer");
  };

  const handleEmail = () => {
    const validationError = validate();
    setError(validationError);
    if (validationError) return;

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Availability enquiry – ${roomName}`)}&body=${encodeURIComponent(buildMessage())}`;
  };

  const inputClass = "mt-2 w-full rounded-lg border border-primary/15 bg-sand px-3 py-3 text-sm text-body outline-none transition-colors focus:border-accent";
  const totalGuests = Number(adults || 0) + Number(children || 0);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative my-4 max-h-[calc(100svh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
        <button type="button" onClick={onClose} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-body-light hover:bg-sand hover:text-primary-dark transition-colors" aria-label="Close enquiry form">
          ×
        </button>
        <p className="eyebrow text-primary mb-3">Direct booking enquiry</p>
        <h2 className="font-heading text-3xl sm:text-4xl text-primary-dark mb-2">Request availability</h2>
        <p className="text-body-light text-sm leading-relaxed mb-6">Availability is confirmed manually by our hosts. No reservation or price is confirmed by this form.</p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Check-in <span className="text-accent">*</span>
              <input required type="date" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className={inputClass} />
            </label>
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Check-out <span className="text-accent">*</span>
              <input required type="date" min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className={inputClass} />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Adults <span className="text-accent">*</span>
              <input required type="number" min="1" value={adults} onChange={(event) => setAdults(event.target.value)} className={inputClass} />
            </label>
            <label className="text-xs font-semibold uppercase tracking-wider text-primary-dark">
              Children
              <input type="number" min="0" value={children} onChange={(event) => setChildren(event.target.value)} className={inputClass} />
            </label>
          </div>

          <label className="block text-xs font-semibold uppercase tracking-wider text-primary-dark">
            Preferred studio <span className="text-accent">*</span>
            <select required value={roomName} onChange={(event) => setRoomName(event.target.value)} className={inputClass}>
              <option value="">Select a studio</option>
              {ACTIVE_ROOMS.map((room) => <option key={room.name} value={room.name}>{room.name} — up to {getGuestCapacity(room.beds)} guests</option>)}
            </select>
          </label>

          {nights > 0 && (
            <div className="rounded-lg bg-sand px-4 py-3 text-sm text-primary-dark">
              <strong>{nights} {nights === 1 ? "night" : "nights"}</strong>
              {selectedRoom && <span className="text-body-light"> · {totalGuests} guest{totalGuests === 1 ? "" : "s"}</span>}
            </div>
          )}

          <label className="block text-xs font-semibold uppercase tracking-wider text-primary-dark">
            Guest name <span className="text-accent">*</span>
            <input required type="text" value={guestName} onChange={(event) => setGuestName(event.target.value)} placeholder="Your name" className={inputClass} />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-wider text-primary-dark">
            Message <span className="font-normal normal-case tracking-normal text-body-light">(optional)</span>
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={3} placeholder="Anything you would like us to know?" className={`${inputClass} resize-y`} />
          </label>

          {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            <button type="submit" className="button-primary cursor-pointer bg-[#25D366] hover:bg-[#1daa54]">Send via WhatsApp</button>
            <button type="button" onClick={handleEmail} className="button-secondary cursor-pointer">Send via Email</button>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-primary/10 pt-4 text-sm text-body-light">
            <a href="tel:+306931833057" className="hover:text-primary transition-colors">Call +30 693 183 3057</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors">{CONTACT_EMAIL}</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">WhatsApp us</a>
          </div>
        </form>
      </div>
    </div>
  );
}
