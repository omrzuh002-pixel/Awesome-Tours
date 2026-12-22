"use client";
import { useState } from "react";
import { gardenRouteStops } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";

export default function Timeline() {
  const [i, setI] = useState(0);
  const stop = gardenRouteStops[i];
  return (
    <section id="route" className="scroll-mt-20 bg-navy py-20 text-offwhite">
      <div className="mx-auto max-w-6xl px-5">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl">The Garden Route, stop by stop</h2>
          <p className="mt-3 text-lg">Tap a stop to see what it offers.</p>
        </FadeIn>
        <ol className="mt-10 flex gap-0 overflow-x-auto pb-4">
          {gardenRouteStops.map((s, n) => (
            <li key={s.name} className="relative min-w-36 flex-1">
              <div className="absolute left-0 right-0 top-3 h-0.5 bg-sandstone/50" aria-hidden="true" />
              <button onClick={() => setI(n)} aria-pressed={i === n} className="relative flex flex-col items-start text-left">
                <span className={`h-6 w-6 rounded-full border-2 ${i === n ? "border-terracotta bg-terracotta" : "border-sandstone bg-navy"}`} />
                <span className="mt-3 font-semibold">{s.name}</span>
                {s.driveFromPrevious && <span className="text-sm text-sandstone">{s.driveFromPrevious}</span>}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-offwhite p-6 text-navy" aria-live="polite">
          <h3 className="text-3xl">{stop.name}</h3>
          {stop.driveFromPrevious && <p className="mt-1 text-terracotta">Drive from previous stop: {stop.driveFromPrevious}</p>}
          <ul className="mt-4 list-disc space-y-1 pl-5">{stop.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <p className="mt-3 text-sm text-sandstone">Driving times are estimates and change with traffic and stops.</p>
      </div>
    </section>
  );
}
