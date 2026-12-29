import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  CreditCard,
  Waves,
} from "lucide-react";

import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteLayout } from "@/components/SiteLayout";
import { ABOUT_STORY, SERVICES, SPA_INFO } from "@/data/spa-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Orion International Spa" },
      {
        name: "description",
        content:
          "Discover Orion International Spa in Kudasan, Gandhinagar—our story, private suites, hygienic single-use care, sauna, accessibility, and curated wellness rituals.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      {/* Page Header */}
      <section className="border-b border-border bg-secondary/40 pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {SPA_INFO.tagline}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            About Orion International Spa
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {ABOUT_STORY.headline} — a private wellness sanctuary at The Urbania, Kudasan,
            Gandhinagar.
          </p>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {ABOUT_STORY.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {ABOUT_STORY.headline}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {ABOUT_STORY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/book"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Calendar className="h-4 w-4" />
                Schedule an Appointment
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

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
              <img
                src="/images/reception-lounge.jpg"
                alt="Orion International Spa reception lounge"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs sm:mt-8">
              <img
                src="/images/spa-preparation-details.jpg"
                alt="Orion International Spa fresh linens and botanical oils"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Core Pillars — Numbered Editorial Columns */}
        <div className="mt-20 grid gap-8 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_STORY.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-2.5">
              <span className="text-xs font-semibold tracking-[0.2em] text-primary">
                0{idx + 1}
              </span>
              <h3 className="font-display text-2xl font-medium text-foreground">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Wellness Rituals */}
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
            <div className="flex flex-wrap gap-3">
              <Link
                to="/our-space"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-accent"
              >
                View All 22 Treatments
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/book"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book a Session
              </Link>
            </div>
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
                    className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-primary/30 bg-secondary/60 px-4 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Request Ritual
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Comfort & Facilities — Clean Divided Directory */}
      <section className="border-t border-border bg-secondary/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Guest Comfort &amp; Facilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Amenities, Accessibility &amp; Payments
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Accessibility */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Accessibility className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      Accessibility
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Step-free entry &amp; inclusive guest support
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-border/70 pt-5 text-sm text-foreground/85 sm:grid-cols-2">
                  {SPA_INFO.accessibility.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Offerings & Amenities */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Waves className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      Offerings &amp; Amenities
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      On-site sauna, memberships &amp; private comforts
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-border/70 pt-5 text-sm text-foreground/85 sm:grid-cols-2">
                  {[...SPA_INFO.serviceOptions, ...SPA_INFO.offerings, ...SPA_INFO.amenities].map(
                    (item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>

            {/* Accepted Payments */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      Accepted Payments
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Cards, UPI &amp; contactless mobile checkout
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-border/70 pt-5 text-sm text-foreground/85 sm:grid-cols-2">
                  {SPA_INFO.payments.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Planning & Parking */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Car className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      Planning &amp; Parking
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      By appointment with complimentary parking
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-border/70 pt-5 text-sm text-foreground/85 sm:grid-cols-2">
                  {[...SPA_INFO.planning, ...SPA_INFO.parking].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Reviews */}
      <ReviewsSection />
    </SiteLayout>
  );
}
