import { CheckCircle2, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

import { MEMBERSHIP_PLANS, SPA_INFO, TREATMENT_CATEGORIES, TREATMENTS } from "@/data/spa-data";

const TIME_SLOTS = [
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

function formatTimeLabel(time24: string) {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

export function BookingForm({ initialService }: { initialService?: string }) {
  const todayStr = new Date().toISOString().split("T")[0] ?? "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [preferredTime, setPreferredTime] = useState("16:00");
  const [servicePreference, setServicePreference] = useState(
    initialService ?? TREATMENTS[0]?.name ?? "",
  );
  const [duration, setDuration] = useState("60 Minutes");
  const [guestType, setGuestType] = useState("Individual");
  const [notes, setNotes] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setServicePreference(initialService);
    }
  }, [initialService]);

  const handleNameChange = (value: string) => {
    const sanitized = value.replace(/[^\p{L}\s.'-]/gu, "").slice(0, 30);
    setName(sanitized);
    if (bookingError) setBookingError(null);
  };

  const handlePhoneChange = (value: string) => {
    let digits = value.replace(/\D/g, "");
    // If pasted with India country code (e.g. +919876543210), strip leading 91
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    }
    setPhone(digits.slice(0, 10));
    if (bookingError) setBookingError(null);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    const trimmedName = name.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setBookingError("Please enter a valid full name (letters only, 2–30 characters).");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setBookingError("Please enter a valid 10-digit mobile number after +91.");
      return;
    }

    if (!preferredDate || preferredDate < todayStr) {
      setBookingError("Please select today or a future date for your appointment.");
      return;
    }

    if (!preferredTime) {
      setBookingError("Please select a preferred appointment time.");
      return;
    }

    setName(trimmedName);
    setBookingSubmitted(true);
  };

  const whatsappBookingMessage = encodeURIComponent(
    `Hello Orion International Spa, I would like to request an appointment.\n\nName: ${name || "Guest"}\nPhone: ${phone ? `+91 ${phone}` : "-"}\nService: ${servicePreference}\nDuration: ${duration}\nGuest Type: ${guestType}\nDate: ${preferredDate}\nTime: ${formatTimeLabel(preferredTime)}${notes ? `\nNotes: ${notes}` : ""}`,
  );

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      {bookingSubmitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold text-foreground">
            Appointment Request Ready
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Thank you, <span className="font-semibold text-foreground">{name}</span>. Your request
            for{" "}
            <span className="font-semibold text-foreground">
              {servicePreference} ({duration}, {guestType})
            </span>{" "}
            on <span className="font-semibold text-foreground">{preferredDate}</span> at{" "}
            <span className="font-semibold text-foreground">{formatTimeLabel(preferredTime)}</span>{" "}
            is ready to confirm.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`${SPA_INFO.whatsappHref}?text=${whatsappBookingMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Confirm via WhatsApp
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setBookingSubmitted(false)}
              className="rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-accent"
            >
              Book Another Session
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleBookingSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Full Name
              </label>
              <input
                id="guest-name"
                type="text"
                required
                minLength={2}
                maxLength={30}
                autoComplete="name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label
                htmlFor="guest-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Phone Number
              </label>
              <div className="mt-1.5 flex items-center overflow-hidden rounded-xl border border-input bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                <span className="select-none border-r border-input bg-muted/40 px-3 py-2.5 text-sm font-medium text-foreground">
                  +91
                </span>
                <input
                  id="guest-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  minLength={10}
                  maxLength={10}
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="98XXX XXXXX"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="preferred-date"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Preferred Date
              </label>
              <input
                id="preferred-date"
                type="date"
                min={todayStr}
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label
                htmlFor="preferred-time"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Preferred Time (11 AM – 10 PM)
              </label>
              <select
                id="preferred-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {formatTimeLabel(slot)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="service-preference"
              className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Service Preference
            </label>
            <select
              id="service-preference"
              value={servicePreference}
              onChange={(e) => setServicePreference(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {TREATMENT_CATEGORIES.map((category) => (
                <optgroup key={category.id} label={category.title}>
                  {TREATMENTS.filter((t) => t.collection === category.id).map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} ({t.duration})
                    </option>
                  ))}
                </optgroup>
              ))}
              <optgroup label="Membership Plans">
                {MEMBERSHIP_PLANS.map((plan) => (
                  <option key={plan.title} value={`${plan.title} Inquiry`}>
                    {plan.title} Inquiry
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="session-duration"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Session Duration
              </label>
              <select
                id="session-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="60 Minutes">60 Minutes</option>
                <option value="90 Minutes">90 Minutes</option>
                <option value="120 Minutes">120 Minutes</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="guest-type"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Guest / Suite Type
              </label>
              <select
                id="guest-type"
                value={guestType}
                onChange={(e) => setGuestType(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="Individual">Individual</option>
                <option value="Couples Suite">Couples Suite</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="guest-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Special Requests (Optional)
            </label>
            <textarea
              id="guest-notes"
              rows={3}
              maxLength={300}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Sauna preference, pressure level, or accessibility requests..."
              className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <p className="mt-1 text-right text-xs text-muted-foreground">{notes.length}/300</p>
          </div>

          {bookingError && <p className="text-sm font-medium text-destructive">{bookingError}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
          >
            Request Appointment
          </button>
        </form>
      )}
    </div>
  );
}
