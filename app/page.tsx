"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useCallback, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

const HERO_SLIDES = [
  { src: "/images/hero/debossetbridge.jpeg", alt: "Argostoli harbour and De Bosset bridge at sunset" },
  { src: "/images/4/885437078.jpg", alt: "Breakfast served on a studio balcony overlooking the harbour" },
  { src: "/images/4/885436011.jpg", alt: "Bright renovated studio dining area" },
  { src: "/images/hero/beach.jpeg", alt: "Turquoise water and a secluded Kefalonian beach" },
  { src: "/images/hero/melissani.jpeg", alt: "The blue waters of Melissani Cave in Kefalonia" },
];

const ADVANTAGES = [
  { title: "Central Argostoli location", text: "Stay in the heart of town, close to the port and the everyday essentials of Argostoli." },
  { title: "Harbour views", text: "Selected studios offer port views and private balconies for enjoying the atmosphere of the waterfront." },
  { title: "Fully equipped kitchens", text: "Every studio includes a complete kitchen with cookware for a comfortable, independent stay." },
  { title: "Family-run hospitality", text: "Welcoming guests since the late 1990s with authentic Kefalonian hospitality." },
];

const FEATURED_STUDIOS = [
  {
    name: "Studio 5 – Sunset Suite",
    description: "Newly renovated in 2026 with a spacious balcony and views towards the port of Argostoli.",
    image: "/images/5/846208714.jpg",
    alt: "Renovated Studio 5 interior",
  },
  {
    name: "Studio 6 – Ionian Blue",
    description: "Freshly renovated in 2026 with port views, contemporary interiors, and a private balcony.",
    image: "/images/6/870545476.jpg",
    alt: "Renovated Studio 6 interior",
  },
  {
    name: "Studio 3 – Port Panorama",
    description: "A renovated studio with port views, a fully equipped kitchen, and a private balcony.",
    image: "/images/3/882826293.jpg",
    alt: "Renovated Studio 3 interior",
  },
];

const FAQS = [
  {
    question: "Where are Rouchotas Studios located?",
    answer: "Rouchotas Studios are in the heart of Argostoli, at Ioannou Metaxa 54, by the port.",
  },
  {
    question: "What is included in each studio?",
    answer: "Every studio includes a private balcony, air conditioning, a complete kitchen with cookware, free Wi-Fi, and more.",
  },
  {
    question: "How can I reach local beaches and the airport?",
    answer: "The local bus station is nearby, with routes to Makris Yialos, Platis, and the airport.",
  },
  {
    question: "Can I travel to Lixouri from Argostoli?",
    answer: "Yes. The ferry to Lixouri departs from the port, close to the studios.",
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 7000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <>
      <Header />

      <section
        id="hero"
        className="relative h-svh min-h-[620px] overflow-hidden"
        aria-label="Rouchotas Studios introduction"
        onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
        onTouchMove={(event) => { touchEndX.current = event.touches[0].clientX; }}
        onTouchEnd={() => {
          const diff = touchStartX.current - touchEndX.current;
          if (Math.abs(diff) > 50) {
            if (diff > 0) {
              nextSlide();
            } else {
              prevSlide();
            }
          }
        }}
      >
        {HERO_SLIDES.map((slide, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "low"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="hero-overlay absolute inset-0" />
        <button onClick={prevSlide} className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-primary-dark/45 hover:bg-primary-dark/70 border border-white/30 backdrop-blur-sm rounded-full transition-colors" aria-label="Previous slide">
          <span aria-hidden="true">←</span>
        </button>
        <button onClick={nextSlide} className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-primary-dark/45 hover:bg-primary-dark/70 border border-white/30 backdrop-blur-sm rounded-full transition-colors" aria-label="Next slide">
          <span aria-hidden="true">→</span>
        </button>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-5 z-[5]">
          <p className="text-xs sm:text-sm uppercase tracking-[0.24em] sm:tracking-[0.32em] mb-5 text-white/85">Argostoli, Kefalonia</p>
          <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold leading-[0.9] mb-6 max-w-5xl px-2 text-white">Your home by the Ionian Sea</h1>
          <p className="text-base sm:text-xl lg:text-2xl font-light max-w-2xl text-white/90 px-4">Beautiful studios. Authentic island hospitality.</p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-9">
            <a href="#studios" className="button-primary bg-accent hover:bg-accent-light">Check Availability</a>
            <Link href="/accommodation" className="button-secondary !border-white/60 !bg-white/10 !text-white hover:!bg-white hover:!text-primary-dark backdrop-blur-sm">Explore Our Studios</Link>
          </div>
        </div>
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10" role="group" aria-label="Hero slideshow controls">
          {HERO_SLIDES.map((slide, index) => (
            <button key={slide.src} onClick={() => setCurrentSlide(index)} className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentSlide ? "bg-white scale-110" : "bg-white/45 hover:bg-white/80"}`} aria-label={`Go to slide ${index + 1}`} aria-current={index === currentSlide ? "true" : undefined} />
          ))}
          <button type="button" onClick={() => setIsPaused((paused) => !paused)} className="ml-2 inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/40 bg-primary-dark/35 text-white hover:bg-primary-dark/65 transition-colors" aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}>
            <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
          </button>
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-24" aria-labelledby="advantages-heading">
        <div className="page-inset">
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">A comfortable base in Kefalonia</p>
            <h2 id="advantages-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl">Everything you need for your stay</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADVANTAGES.map((advantage) => (
              <article key={advantage.title} className="bg-white/70 border border-primary/10 rounded-2xl p-6 sm:p-7">
                <div className="w-10 h-10 rounded-full bg-accent/20 text-primary-dark flex items-center justify-center mb-5">✦</div>
                <h3 className="font-heading text-2xl mb-3">{advantage.title}</h3>
                <p className="text-body-light text-sm leading-relaxed">{advantage.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="studios" className="bg-sand-dark py-20 sm:py-28" aria-labelledby="studios-heading">
        <div className="page-inset">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4">Renovated in 2026</p>
              <h2 id="studios-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl">Find your studio</h2>
            </div>
            <Link href="/accommodation" className="button-secondary self-start sm:self-auto">View all studios</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED_STUDIOS.map((studio) => (
              <article key={studio.name} className="bg-white rounded-2xl overflow-hidden shadow-[0_1rem_2.5rem_rgba(37,75,90,0.08)]">
                <div className="relative aspect-[4/3]">
                  <Image src={studio.image} alt={studio.alt} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl mb-3">{studio.name}</h3>
                  <p className="text-body-light text-sm leading-relaxed mb-5">{studio.description}</p>
                  <Link href="/accommodation" className="text-primary text-xs font-semibold uppercase tracking-[0.16em] hover:text-accent transition-colors">View studio →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="reviews-heading">
        <div className="page-inset">
          <div className="max-w-3xl mx-auto text-center">
            <p className="eyebrow mb-4">Guest rating</p>
            <h2 id="reviews-heading" className="font-heading text-4xl sm:text-5xl mb-7">A stay guests rate highly</h2>
            <div className="inline-flex items-center gap-5 rounded-2xl bg-sand px-6 py-5 border border-primary/10">
              <div className="flex flex-col items-center">
                <div className="rounded-lg bg-[#003580] px-4 py-3"><span className="text-2xl font-bold text-white">9.1</span></div>
                <span className="mt-1 text-[11px] uppercase tracking-wider text-[#003580] font-semibold">Score</span>
              </div>
              <div className="h-14 w-px bg-primary/15" />
              <div className="text-left">
                <h3 className="font-semibold text-primary-dark text-lg">Excellent</h3>
                <p className="text-sm text-body-light">Location, hospitality, comfort &amp; value — rated highly on Booking.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="relative" aria-labelledby="location-heading">
        <div className="grid lg:grid-cols-[2fr_3fr]">
          <div className="relative h-72 sm:h-96 lg:min-h-[620px]">
            <iframe src="https://www.google.com/maps?q=Ioannou%20Metaxa%2054%2C%20Argostoli%2C%20Kefalonia%2C%20Greece&amp;output=embed" className="absolute inset-0 w-full h-full border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Rouchotas Studios location on Google Maps" />
          </div>
          <div className="bg-primary-dark text-white py-16 sm:py-20 px-6 sm:px-10 lg:px-14">
            <p className="eyebrow mb-4 text-accent">Location &amp; transport</p>
            <h2 id="location-heading" className="font-heading text-4xl sm:text-5xl mb-6 text-white">Centre of Argostoli</h2>
            <p className="text-white/75 leading-relaxed mb-8">Located in the heart of Argostoli, at the port where the ferry departs for Lixouri. The local bus station is nearby, with routes to Makris Yialos, Platis, and the airport.</p>
            <div className="grid sm:grid-cols-2 gap-3 mb-8 text-sm text-white/80">
              {["Sea & Port View", "City Centre", "Supermarket", "Coffee Shops", "Pharmacy", "Central Square", "Hair Salon", "Free Parking"].map((item) => <div key={item} className="rounded-lg bg-white/10 px-4 py-3">{item}</div>)}
            </div>
            <div className="space-y-3 mb-8">
              <a href="https://ktelkefalonias.gr/en/" target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-white/10 px-4 py-3 hover:bg-white/20 transition-colors"><strong className="block text-white text-sm">KTEL Bus Station</strong><span className="text-white/65 text-xs">To Makris Yialos, Platis &amp; Airport ↗</span></a>
              <a href="https://www.ionianseaferries.gr/en/lixouri-argostoli-pessada-zakinthos.html" target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-white/10 px-4 py-3 hover:bg-white/20 transition-colors"><strong className="block text-white text-sm">Ferry to Lixouri</strong><span className="text-white/65 text-xs">Ionian Sea Ferries ↗</span></a>
            </div>
            <a href="https://maps.google.com/?q=Ioannou+Metaxa+54+Argostoli+Kefalonia+Greece" target="_blank" rel="noopener noreferrer" className="button-secondary">Find us on Google Maps</a>
          </div>
        </div>
      </section>

      <section id="about" className="bg-sand py-20 sm:py-28" aria-labelledby="hosts-heading">
        <div className="page-inset grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center">
          <div>
            <p className="eyebrow mb-4">Since the late 1990s</p>
            <h2 id="hosts-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl mb-6">Meet your hosts</h2>
            <p className="text-body-light text-base sm:text-lg leading-8 mb-5">Rouchotas Studios is a family-run business in the heart of Argostoli, welcoming guests since the late 1990s.</p>
            <p className="text-body-light text-base sm:text-lg leading-8 mb-7">Freshly renovated in 2026, the studios blend modern comfort with authentic Kefalonian hospitality — a welcoming base for exploring the island.</p>
            <Link href="/accommodation" className="button-primary">Check availability</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="image-frame aspect-[3/4]"><Image src="/images/general/kefalonia-argostoli.gif" alt="Argostoli waterfront" fill className="object-cover" /></div>
            <div className="image-frame aspect-[3/4] mt-10"><Image src="/images/4/885437078.jpg" alt="Studio balcony breakfast" fill className="object-cover" /></div>
          </div>
        </div>
      </section>

      <section id="experiences" className="bg-sand-dark py-20 sm:py-28" aria-labelledby="explore-heading">
        <div className="page-inset">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="eyebrow mb-4">Off the beaten track</p>
            <h2 id="explore-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl mb-5">Explore Kefalonia</h2>
            <p className="text-body-light leading-relaxed">From beaches and wild nature to local cuisine and vibrant nightlife, discover the island from Argostoli.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[["Beaches & Sea", "/images/general/platis.jpg"], ["Local Cuisine", "/images/general/kitchen.jpeg"], ["Nature & Adventures", "/images/general/nature.jpg"], ["Nightlife & Events", "/images/general/night.jpg"]].map(([title, image]) => (
              <Link href="/experiences" key={title} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={image} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent" />
                <h3 className="absolute bottom-5 left-5 right-5 font-heading text-2xl text-white">{title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="faq-heading">
        <div className="page-inset max-w-4xl">
          <div className="text-center mb-10">
            <p className="eyebrow mb-4">Before you arrive</p>
            <h2 id="faq-heading" className="font-heading text-4xl sm:text-5xl">Frequently asked questions</h2>
          </div>
          <div className="divide-y divide-primary/15 border-y border-primary/15">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-xl sm:text-2xl text-primary-dark">
                  {faq.question}<span className="text-accent text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pt-4 text-body-light leading-relaxed max-w-2xl">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-dark text-white py-20 sm:py-24 text-center" aria-labelledby="final-cta-heading">
        <div className="page-inset">
          <p className="eyebrow text-accent mb-4">Your Ionian stay awaits</p>
          <h2 id="final-cta-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-5">Make Argostoli your base</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">Explore the studios and find the right space for your stay in Kefalonia.</p>
          <Link href="/accommodation" className="button-primary bg-accent hover:bg-accent-light">Check availability</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
