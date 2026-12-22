"use client";
import { useEffect, useState } from "react";
import { Clock, X } from "lucide-react";
import { business, tours } from "@/data/tours";
import type { Category, Tour } from "@/types";
import FadeIn from "@/components/ui/FadeIn";
import Photo from "@/components/ui/Photo";

const filters: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All" }, { key: "day", label: "Day Tours" },
  { key: "road-trip", label: "Multi-Day Road Trips" }, { key: "wine", label: "Wine & Culinary" },
  { key: "wildlife", label: "Wildlife" },
];

export default function Tours() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [selected, setSelected] = useState<Tour | null>(null);
  const shown = tours.filter((t) => filter === "all" || t.categories.includes(filter));

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="itineraries" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <FadeIn>
        <h2 className="text-4xl md:text-5xl">Featured tours</h2>
        <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Filter tours">
          {filters.map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} aria-pressed={filter === f.key}
              className={`rounded-full border px-4 py-2 font-semibold ${filter === f.key ? "border-fynbos bg-fynbos text-offwhite" : "border-navy/30"}`}>
              {f.label}
            </button>
          ))}
        </div>
      </FadeIn>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <li key={t.id} className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white">
            <Photo src={`tours/${t.id}`} className="h-44" />
            <div className="flex flex-1 flex-col p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-terracotta"><Clock size={16} /> {t.duration} · Budget friendly</p>
              <h3 className="mt-2 text-2xl">{t.title}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5">{t.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <button onClick={() => setSelected(t)} className="mt-5 self-start rounded-full bg-navy px-5 py-2 font-semibold text-offwhite">View Details</button>
            </div>
          </li>
        ))}
      </ul>
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-offwhite p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-3xl">{selected.title}</h3>
              <button onClick={() => setSelected(null)} aria-label="Close"><X /></button>
            </div>
            <p className="mt-1 font-semibold text-terracotta">{selected.duration} · Budget friendly</p>
            <ol className="mt-5 space-y-3">
              {selected.itinerary.map((d) => (
                <li key={d.label}><strong>{d.label}:</strong> {d.summary}</li>
              ))}
            </ol>
            <button onClick={() => { window.dispatchEvent(new CustomEvent("prefill-tour", { detail: selected.title })); setSelected(null); document.getElementById("plan")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 mr-3 rounded-full bg-navy px-6 py-3 font-semibold text-offwhite">Send an enquiry</button>
            <a target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-terracotta px-6 py-3 font-semibold text-offwhite"
              href={business.whatsappBase + encodeURIComponent(`Hello Awesome Tours, I would like to enquire about the ${selected.title}.`)}>
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
