"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { key: "home", label: "Home", href: "/" },
  { key: "studios", label: "Our Studios", href: "/accommodation" },
  { key: "explore", label: "Explore Kefalonia", href: "/experiences" },
  { key: "location", label: "Location", href: "/#location" },
  { key: "about", label: "About Us", href: "/#about" },
  { key: "contact", label: "Contact", href: "/#contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const isActive = (key: string) => {
    if (key === "home") return pathname === "/" && !activeHash;
    if (key === "studios") return pathname === "/accommodation";
    if (key === "explore") return pathname === "/experiences";
    if (pathname !== "/") return false;
    return activeHash === `#${key}`;
  };

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "nav-scrolled py-3" : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 min-h-12 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="text-white font-heading text-xl sm:text-2xl font-semibold tracking-wide shrink-0"
          aria-label="Rouchotas Studios home"
        >
          Rouchotas Studios
        </Link>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`relative py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                isActive(link.key)
                  ? "text-accent-light"
                  : "text-white/85 hover:text-accent-light"
              }`}
              aria-current={isActive(link.key) ? "page" : undefined}
            >
              {link.label}
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-px bg-accent-light transition-transform origin-left ${
                  isActive(link.key) ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
            </Link>
          ))}
          <Link href="/accommodation" className="button-primary !min-h-10 !px-5 !text-[0.62rem]">
            Book Direct
          </Link>
        </div>

        <button
          className="lg:hidden text-white p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-primary-dark/95 backdrop-blur-md border-t border-white/10 shadow-xl">
          <div className="px-5 py-5 flex flex-col gap-1 max-h-[calc(100svh-5rem)] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={`rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive(link.key)
                    ? "bg-white/10 text-accent-light"
                    : "text-white/90 hover:bg-white/10 hover:text-accent-light"
                }`}
                aria-current={isActive(link.key) ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/accommodation"
              className="button-primary mt-3 w-full bg-accent hover:bg-accent-light"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Direct
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
