import { ChevronDown } from "lucide-react";
import { useState } from "react";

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
    <section className="border-t border-border bg-secondary/35 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything You Need to Know
          </h2>
        </div>

        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/40"
                >
                  <span className="font-display text-xl font-medium text-foreground sm:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
