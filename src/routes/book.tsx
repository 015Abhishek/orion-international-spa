import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Phone } from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { SiteLayout } from "@/components/SiteLayout";
import { SPA_INFO } from "@/data/spa-data";

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => ({
    ...(typeof search["service"] === "string" ? { service: search["service"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Book Appointment — Orion International Spa" },
      {
        name: "description",
        content:
          "Schedule your private spa session at Orion International Spa in Kudasan, Gandhinagar. Open daily 11 AM – 10 PM by appointment.",
      },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const { service } = Route.useSearch();

  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary/40 pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Online Scheduling
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Reserve Your Private Session
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Appointments are required so we can prepare your private suite, fresh linens, and
            botanical oils ahead of your arrival.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Direct Desk
                  </p>
                  <a
                    href={SPA_INFO.phoneHref}
                    className="text-base font-semibold text-foreground hover:text-primary"
                  >
                    {SPA_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Daily Hours
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    Monday – Sunday · 11:00 AM – 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/45 p-6 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">Arrival, Membership &amp; Payments</p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Appointment required; free on-site parking available</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Memberships available at reception</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Credit cards, Debit cards, Google Pay &amp; NFC mobile payments</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm {...(service !== undefined ? { initialService: service } : {})} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
