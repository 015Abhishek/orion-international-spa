import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Waves,
} from "lucide-react";

import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteLayout } from "@/components/SiteLayout";
import { ABOUT_STORY, GALLERY_ITEMS, SERVICES, SPA_INFO } from "@/data/spa-data";

export const Route = createFileRoute("/")({
  component: Index,
});

const OVAL_PILLARS = [
  {
    title: "100% Private Suites",
    image: "/images/private-couples-suite.jpg",
    icon: Sparkles,
    offset: "md:-translate-y-8",
  },
  {
    title: "Hygienic Single-Use Care",
    image: "/images/spa-preparation-details.jpg",
    icon: ShieldCheck,
    offset: "md:translate-y-10",
  },
  {
    title: "Hydrotherapy & Sauna",
    image: "/images/private-jacuzzi.jpg",
    icon: Waves,
    offset: "md:-translate-y-8",
  },
  {
    title: "Inclusive & Accessible",
    image: "/images/reception-lounge.jpg",
    icon: Accessibility,
    offset: "md:translate-y-10",
  },
] as const;

function Index() {
  return (
    <SiteLayout>
      {/* Editorial Collage Hero on Warm Ivory */}
      <section className="relative overflow-hidden border-b border-border/60 bg-background pt-24 pb-8 text-foreground lg:pt-0 lg:pb-8">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Editorial Typography & Inset Photo */}
          <div className="space-y-7 pt-6 lg:col-span-5 lg:pt-48">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              {SPA_INFO.tagline}
            </p>

            <h1 className="font-display text-5xl font-medium uppercase leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]">
              <span className="inline-flex items-baseline gap-3 sm:gap-4">
                <img
                  src="/images/orion-wordmark.png"
                  alt="Orion"
                  className="inline-block h-[0.88em] w-auto translate-y-[0.04em] object-contain"
                />
                <span className="font-normal lowercase italic text-primary">&amp;</span>
              </span>
              <br />
              <span className="text-primary">Wellness</span> Spa
            </h1>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="w-44 shrink-0 overflow-hidden rounded-lg border border-border shadow-md">
                <img
                  src="/images/spa-linen-setup.jpg"
                  alt="Botanical oils and fresh Orion linens"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Private couples suites, soothing sauna rituals, and hydrotherapy jacuzzis in
                Kudasan, Gandhinagar. Open daily 11:00 AM – 10:00 PM.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/book"
                className="inline-flex h-11 items-center gap-2.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </Link>
              <Link
                to="/our-space"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Explore Treatments
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Asymmetric Portrait Spa Photographs (0.2cm inset from top-right corner) */}
          <div className="grid grid-cols-2 items-start gap-4 sm:gap-5 lg:col-span-7 lg:pl-8 lg:pt-3 lg:pr-2 lg:-mr-[max(0.75rem,calc((100vw-80rem)/2+0.75rem))]">
            <div className="mt-16 overflow-hidden rounded-2xl shadow-2xl sm:mt-24 lg:mt-44">
              <img
                src="/images/reception-lounge.jpg"
                alt="Orion International Spa luxury reception lounge with chandelier"
                className="aspect-[3/4.2] w-full object-cover object-top"
              />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/images/jacuzzi-treatment-suite.jpg"
                alt="Orion International Spa jacuzzi and treatment suite"
                className="aspect-[3/4.2] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Strip */}
      <section className="border-b border-border bg-secondary/55">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5 py-5 sm:pr-6">
            <Clock className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Open Daily
              </p>
              <p className="text-sm font-medium text-foreground">Mon – Sun: 11:00 AM – 10:00 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5 py-5 sm:px-6">
            <MapPin className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Location
              </p>
              <Link
                to="/contact"
                className="text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {SPA_INFO.shortAddress}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3.5 py-5 sm:pl-6">
            <Calendar className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Planning &amp; Parking
              </p>
              <p className="text-sm font-medium text-foreground">
                Appointment required · Free on-site parking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Staggered Oval Pillars with Subtle Serif Watermark (Reference 2 Style) */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-0 left-0 mx-auto max-w-7xl select-none px-4 text-center font-display text-3xl italic text-foreground/[0.14] sm:top-14 sm:text-5xl lg:text-[4.25rem]"
        >
          Relaxation Begins with the Right Care.
        </p>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-4 md:py-10">
            {OVAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.title}
                  to="/about"
                  className={`group relative overflow-hidden rounded-full border border-border/80 shadow-md transition-transform duration-500 hover:-translate-y-1 ${pillar.offset}`}
                >
                  <div className="aspect-[3/4.6] w-full overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/38 transition-colors group-hover:bg-black/30" />
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                    <Icon className="mb-2.5 h-6 w-6 stroke-[1.5] text-white/95" />
                    <span className="text-sm font-medium leading-snug tracking-wide sm:text-base">
                      {pillar.title}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
              {ABOUT_STORY.paragraphs[0]}
            </p>
            <Link
              to="/about"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Read Our Full Story &amp; Amenities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="border-t border-border bg-secondary/25 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                On-Site Services &amp; Offerings
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Curated Wellness Rituals
              </h2>
            </div>
            <Link
              to="/our-space"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              View All 22 Treatments
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {service.duration}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <Link
                    to="/book"
                    search={{ service: service.title }}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-full border border-primary/30 bg-secondary/60 px-4 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Request This Ritual
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suites & Gallery Preview */}
      <section className="border-y border-border bg-secondary/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Inside Orion International Spa
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Our Private Suites &amp; Spaces
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Explore Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <ReviewsSection />
    </SiteLayout>
  );
}
