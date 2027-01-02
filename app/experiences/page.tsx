import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import GuideExplorer from "./GuideExplorer";

export default function ExperiencesPage() {
  return (
    <>
      <Header />

      <section id="guide-hero" className="relative h-[42vh] min-h-[320px]">
        <Image src="/images/general/experiences.jpg" alt="Kefalonia coastline" fill className="object-cover" priority />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-white/85 sm:text-sm sm:tracking-[0.32em]">Rouchotas Studios</p>
          <h1 className="font-heading text-5xl font-semibold leading-none text-white sm:text-7xl">Rouchotas Local Guide</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Host-approved notes for finding your own pace in Kefalonia.
          </p>
        </div>
      </section>

      <GuideExplorer />

      <div className="section-rule mx-auto max-w-5xl" />
      <Footer />
    </>
  );
}
