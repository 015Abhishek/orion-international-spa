import { Star } from "lucide-react";
import { useEffect, useState } from "react";

const GOOGLE_REVIEWS = [
  {
    author: "SUNIL KUMAR PATEL",
    date: "6 hours ago",
    rating: 5,
    quote:
      "Amazing experience! Very clean and beautiful spa. The staff is friendly and professional. Excellent service and relaxing atmosphere. Highly recommended!",
  },
  {
    author: "Ganesha Kapoor",
    date: "23 hours ago",
    rating: 5,
    quote:
      "Had a really relaxing couple massage experience the ambience was peaceful therapist were polite and profession and the overall service felt very frefshing would definitely visit again",
  },
  {
    author: "royal decor &wallpaper",
    date: "2 days ago",
    rating: 5,
    quote:
      "One tha best spa experiences the therapists Ara skilled polite and professional great hospitality and a peaceful environment definitely worth visiting",
  },
  {
    author: "Khagendrasing Thakuri",
    date: "3 days ago",
    rating: 5,
    quote:
      "Excellent massage experience! The therapist was very professional, polite and skilled. The massage was relaxing and refreshing. The service, hygiene and overall atmosphere were outstanding. Highly recommended! Will definitely visit again.",
  },
  {
    author: "Mahi4444 Rajput",
    date: "3 days ago",
    rating: 5,
    quote:
      "We tried a couple massage here, and it was beyond expectations. The luxurious ambiance made it extra special. A must-visit spa for couples in Gandhinagar.",
  },
  {
    author: "Himesh Thakor",
    date: "4 days ago",
    rating: 5,
    quote:
      "We tried a couple massage here, and it was beyond expectations. The luxurious ambiance made it extra special. A must-visit spa for couples in Gandhinagar.",
  },
  {
    author: "Lalit Tada",
    date: "4 days ago",
    rating: 5,
    quote: "Best couple massage & best therapist staff bihewiar response",
  },
  {
    author: "Lasmi rung",
    date: "6 days ago",
    rating: 5,
    quote: "One of the best spa therapy",
  },
  {
    author: "Finish Dinesh Raval",
    date: "a week ago",
    rating: 5,
    quote:
      "Tried a Swedish massage here for the first time, and it was an amazing experience. The spa has a peaceful vibe, and the service was excellent. I left feeling stress-free and very light.",
  },
  {
    author: "Dashrath Singh",
    date: "a week ago",
    rating: 5,
    quote:
      "I booked a full body massage at this Orion spa, and it was absolutely worth it. The environment was calm, the therapist was skilled, and I felt relaxed and refreshed after the session. Highly recommended.",
  },
  {
    author: "Ravi Adiwal",
    date: "a week ago",
    rating: 5,
    quote:
      "Booked a Jacuzzi spa session, and it felt heavenly. The warm water therapy in such a luxury environment was deeply refreshing. Perfect place to relax in Gandhinagar.",
  },
] as const;

const TRACK_REVIEWS = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS.slice(0, 2)];

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % GOOGLE_REVIEWS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="border-t border-border bg-background py-16 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Guest Experiences at Orion
          </h2>
        </div>

        {/* Smooth Horizontal Sliding Track */}
        <div className="mt-10 overflow-hidden">
          <div
            className="reviews-track -mx-3 flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate3d(calc(${activeIndex} * -1 * var(--slide-step)), 0, 0)`,
            }}
          >
            {TRACK_REVIEWS.map((review, idx) => (
              <div
                key={`${review.author}-${idx}`}
                className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1 text-primary"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border/70 pt-4">
                    <p className="font-display text-lg font-medium text-foreground">
                      {review.author}
                    </p>
                    <p className="text-xs text-muted-foreground">Verified Google Maps Review</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {GOOGLE_REVIEWS.map((review, idx) => (
            <button
              key={`${review.author}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show review by ${review.author}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex ? "w-7 bg-primary" : "w-2 bg-border hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
