import { Link, useRouterState } from "@tanstack/react-router";
import { Calendar, Clock, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { FaqSection } from "@/components/FaqSection";
import { SPA_INFO } from "@/data/spa-data";

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/our-space", label: "Our Space" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 60) {
        setNavVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setNavVisible(false);
        setMobileMenuOpen(false);
      } else if (currentY < lastScrollY.current - 6) {
        setNavVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background text-foreground selection:bg-primary/20">
      {/* Three Floating Navbar Pods (transparent wrapper, slides up on scroll down, slides down on scroll up) */}
      <div
        className={`pointer-events-none fixed top-0 right-0 left-0 z-40 px-4 pt-3 transition-all duration-300 ease-out sm:px-8 ${
          navVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <header className="grid w-full grid-cols-2 items-center gap-3 lg:grid-cols-[1fr_auto_1fr]">
          {/* Pod 1: Navigation Headings */}
          <div className="hidden justify-start lg:flex">
            <nav className="pointer-events-auto flex h-11 items-center whitespace-nowrap rounded-full border border-border/75 bg-background/85 text-sm font-medium text-foreground/75 shadow-sm backdrop-blur-md lg:gap-4 lg:px-5 xl:gap-6 xl:px-6">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="group relative py-0.5 transition-colors hover:text-foreground"
                >
                  {({ isActive }) => (
                    <>
                      <span className={isActive ? "font-semibold text-foreground" : ""}>
                        {item.label}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                        />
                      )}
                    </>
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Pod 2: Original Orion Logo */}
          <div className="flex justify-start lg:justify-center">
            <Link
              to="/"
              className="pointer-events-auto flex shrink-0 items-center rounded-full border border-border/75 bg-background/85 px-5 py-2.5 shadow-sm backdrop-blur-md xl:px-6 xl:py-3"
            >
              <img
                src={SPA_INFO.logo}
                alt="Orion International Spa"
                className="h-11 w-auto object-contain xl:h-14"
              />
            </Link>
          </div>

          {/* Pod 3: Book Appointment Pill + Mobile Toggle */}
          <div className="flex items-center justify-end gap-2">
            <Link
              to="/book"
              className="pointer-events-auto hidden h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/75 bg-card/95 px-5 text-sm font-medium text-foreground shadow-sm backdrop-blur-md transition-all hover:border-primary/40 hover:bg-secondary lg:inline-flex xl:px-6"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/75 bg-background/90 text-foreground shadow-sm backdrop-blur-md lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="pointer-events-auto mt-2 rounded-3xl border border-border/80 bg-background/95 p-4 shadow-xl backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1.5 text-sm font-medium">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  onClick={() => setMobileMenuOpen(false)}
                  activeProps={{
                    className: "rounded-xl bg-primary/10 px-3.5 py-2.5 font-semibold text-primary",
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-foreground/85 hover:bg-accent/60"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <Link
                  to="/book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1">{children}</main>

      <FaqSection />

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Amenities · Accessibility · Visit
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Experience Serenity in Kudasan
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
          Wheelchair-accessible entrance &amp; parking, sauna, private jacuzzis, and seamless online
          scheduling.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/about"
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            About &amp; Amenities
          </Link>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Hours &amp; Directions
          </Link>
          <Link
            to="/book"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Calendar className="h-4 w-4" />
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-espresso text-stone-200">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Intro */}
            <div className="space-y-4">
              <Link to="/" className="inline-block">
                <img
                  src={SPA_INFO.logo}
                  alt="Orion International Spa"
                  className="h-12 w-auto rounded-lg bg-white/95 px-3 py-1.5 object-contain"
                />
              </Link>
              <p className="text-sm leading-relaxed text-stone-300">
                A tranquil wellness sanctuary in Kudasan, Gandhinagar offering private suites,
                hydrotherapy jacuzzis, soothing sauna rituals, and bespoke spa care.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={SPA_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Orion International Spa on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-amber-200/40 hover:bg-white/15"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={SPA_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Orion International Spa on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-amber-200/40 hover:bg-white/15"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-amber-200">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/book" className="transition-colors hover:text-amber-200">
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </div>

            {/* Address & Contact */}
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-stone-300">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-200/85" />
                  <a
                    href={SPA_INFO.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="leading-relaxed transition-colors hover:text-amber-200"
                  >
                    {SPA_INFO.address}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-amber-200/85" />
                  <a
                    href={SPA_INFO.phoneHref}
                    className="font-medium transition-colors hover:text-amber-200"
                  >
                    {SPA_INFO.phone}
                  </a>
                </li>
              </ul>
            </div>

            {/* Opening Hours */}
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Opening Hours</h3>
              <div className="mt-4 space-y-2 text-sm text-stone-300">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-200/85" />
                  <div>
                    <p className="font-medium text-white">Monday – Sunday</p>
                    <p className="text-stone-300">11:00 AM – 10:00 PM</p>
                    <p className="mt-2 text-xs text-stone-400">
                      Appointment required · Free on-site parking
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-stone-400">
            © 2026 Orion International Spa. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
