import { Link } from "@tanstack/react-router";
import { Minus, Phone, Plus } from "lucide-react";
import { useState } from "react";

import { SPA_INFO } from "@/data/spa-data";

const FAQS = [
  {
    question: "Do I need to book an appointment before visiting?",
    answer:
      "Yes, appointments are required so we can prepare your private suite, fresh embroidered linens, and botanical oils ahead of your arrival. You can schedule online or call us at +91 95868 66602.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "Orion International Spa is open seven days a week—Monday through Sunday—from 11:00 AM to 10:00 PM.",
  },
  {
    question: "Are the treatment rooms and jacuzzis private?",
    answer:
      "Yes. Every therapy takes place in a 100% private enclosed suite with its own en-suite rain shower and vanity. Couples suites and private hydrotherapy jacuzzi suites are also available.",
  },
  {
    question: "What hygiene standards do you follow?",
    answer:
      "Each suite is sanitized between sessions and prepared with freshly laundered Orion linens, sealed single-use disposable essentials, and fresh botanical oils.",
  },
  {
    question: "Do you offer sauna and membership plans?",
    answer:
      "Yes, sauna facilities are available on-site, and we offer both Wallet-Based and Sitting-Based Membership plans. You can inquire online or at our reception desk.",
  },
  {
    question: "Is parking and wheelchair accessibility available?",
    answer:
      "Yes. We provide a free on-site parking lot at The Urbania along with a wheelchair-accessible car park, entrance, seating, assistive hearing loop, and gender-neutral restrooms.",
  },
  {
    question: "Which payment methods are accepted?",
    answer: "We accept Credit Cards, Debit Cards, Google Pay, and NFC mobile payments.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border bg-secondary/35 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Everything You Need to Know
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Details on private suite reservations, hygiene standards, memberships, and guest
                accessibility at our Kudasan sanctuary.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={SPA_INFO.phoneHref}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  {SPA_INFO.phone}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-primary transition-colors hover:underline"
                >
                  Contact &amp; Directions →
                </Link>
              </div>
            </div>
          </div>

          {/* Right Editorial Accordion Cards */}
          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-primary/35 bg-card shadow-xs"
                      : "border-border bg-card/75 hover:border-primary/25 hover:bg-card"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-sm font-semibold tracking-wider text-primary/80">
                        {num}
                      </span>
                      <span className="font-display text-lg font-medium text-foreground sm:text-xl">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-primary"
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pl-12 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pb-5 sm:pl-14 sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
