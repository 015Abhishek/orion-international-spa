import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { useState } from "react";

import { SiteLayout } from "@/components/SiteLayout";
import {
  MEMBERSHIP_PLANS,
  TREATMENT_CATEGORIES,
  TREATMENTS,
  type TreatmentItem,
} from "@/data/spa-data";

export const Route = createFileRoute("/our-space")({
  head: () => ({
    meta: [
      { title: "Our Space & Treatments — Orion International Spa" },
      {
        name: "description",
        content:
          "Explore our complete treatment menu at Orion International Spa in Kudasan, Gandhinagar—Classic, Premium, Beauty, Signature Deep Therapy, and Memberships.",
      },
    ],
  }),
  component: OurSpacePage,
});

function OurSpacePage() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | TreatmentItem["collection"]>(
    "all",
  );

  const visibleTreatments =
    selectedCategory === "all"
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.collection === selectedCategory);

  const activeCategoryMeta = TREATMENT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <SiteLayout>
      {/* Page Header */}
      <section className="border-b border-border bg-secondary/40 pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The Spa Collection
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Our Space &amp; Treatment Menu
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Discover our complete collection of Classic, Premium, Beauty, and Signature therapies,
            crafted for unhurried relaxation in private suites.
          </p>
        </div>
      </section>

      {/* Treatment Menu Cards (No Prices) */}
      <section id="treatments" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              The Spa Collection
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {activeCategoryMeta ? activeCategoryMeta.title : "All Spa Treatments"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {activeCategoryMeta
                ? activeCategoryMeta.subtitle
                : "Every therapy is performed in a private suite with fresh embroidered linens and curated botanical oils."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground/80 hover:bg-accent"
              }`}
            >
              All ({TREATMENTS.length})
            </button>
            {TREATMENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-foreground/80 hover:bg-accent"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTreatments.map((treatment) => (
            <div
              key={treatment.name}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {treatment.collectionLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      {treatment.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium text-foreground">
                    {treatment.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {treatment.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-5">
                <div className="border-t border-border/70 pt-4">
                  <Link
                    to="/book"
                    search={{ service: treatment.name }}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-secondary/60 px-4 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book {treatment.name}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 05 / Membership Plans (No Prices) */}
        <div className="mt-16">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              05 / Membership Collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Membership Plans
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Choose your preferred way to enjoy the Orion experience with flexible wellness
              memberships.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {MEMBERSHIP_PLANS.map((plan) => (
              <div
                key={plan.title}
                className="flex flex-col justify-between rounded-2xl border border-border bg-secondary/45 p-6 shadow-xs sm:p-8"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {plan.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-foreground">
                    {plan.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Link
                    to="/book"
                    search={{ service: `${plan.title} Inquiry` }}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Inquire About Membership
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
