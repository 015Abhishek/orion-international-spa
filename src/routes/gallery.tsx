import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { SiteLayout } from "@/components/SiteLayout";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/spa-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Orion International Spa" },
      {
        name: "description",
        content:
          "Browse photos of Orion International Spa in Kudasan, Gandhinagar—private couples suites, jacuzzis, treatment rooms, and botanical spa preparations.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [galleryFilter, setGalleryFilter] = useState<"all" | GalleryItem["category"]>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery =
    galleryFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length,
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredGallery.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <SiteLayout>
      <section className="border-b border-border bg-secondary/40 pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Inside Orion International Spa
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Photo Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Explore our reception lounge, private couples suites, hydrotherapy jacuzzis, and curated
            single-use spa preparations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Spaces" },
                { id: "suites", label: "Private Suites" },
                { id: "hydrotherapy", label: "Jacuzzi & Bath" },
                { id: "rituals", label: "Oils & Care" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setGalleryFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  galleryFilter === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-foreground/80 hover:bg-accent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            to="/book"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Calendar className="h-4 w-4" />
            Book Appointment
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xs transition-all hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h2 className="font-display text-xl font-semibold text-foreground">{item.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery preview"
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length,
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-h-[88vh] max-w-4xl overflow-hidden rounded-2xl bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredGallery[lightboxIndex].src}
              alt={filteredGallery[lightboxIndex].title}
              className="max-h-[72vh] w-full bg-black object-contain"
            />
            <div className="p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {lightboxIndex + 1} / {filteredGallery.length}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
                {filteredGallery[lightboxIndex].title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {filteredGallery[lightboxIndex].subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </SiteLayout>
  );
}
