import { createFileRoute } from "@tanstack/react-router";
import { Car, ExternalLink, Instagram, MapPin, Phone } from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { FacebookIcon, SiteLayout } from "@/components/SiteLayout";
import { SPA_INFO } from "@/data/spa-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — Orion International Spa" },
      {
        name: "description",
        content:
          "Visit, call, or book your appointment at Orion International Spa at 2nd Floor, The Urbania, Shop No. 220 to 222, Palm Rd, Kudasan, Gandhinagar. Open daily 11 AM – 10 PM.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const todayName = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date());

  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary/40 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Kudasan · Gandhinagar
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Contact &amp; Directions
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Located on Palm Road at The Urbania with free on-site parking and wheelchair-accessible
            entrance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">{SPA_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={SPA_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-foreground hover:text-primary"
                  >
                    {SPA_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Arrival &amp; Parking
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Free on-site parking lot with wheelchair-accessible car park and entrance.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">Opening Hours</h2>
              <dl className="mt-3 divide-y divide-border/70 text-sm">
                {SPA_INFO.hours.map((row) => (
                  <div
                    key={row.day}
                    className={`flex items-center justify-between py-2.5 ${
                      row.day === todayName ? "font-semibold text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <dt>{row.day}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SPA_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                WhatsApp
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SPA_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <MapPin className="h-4 w-4 text-primary" />
                Directions
              </a>
              <a
                href={SPA_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Instagram className="h-4 w-4 text-primary" />
                Instagram
              </a>
              <a
                href={SPA_INFO.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <FacebookIcon className="h-4 w-4 text-primary" />
                Facebook
              </a>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <BookingForm />

            <div className="h-[340px] overflow-hidden rounded-2xl border border-border bg-muted shadow-xs">
              <iframe
                title="Orion International Spa Location Map"
                src={SPA_INFO.mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
