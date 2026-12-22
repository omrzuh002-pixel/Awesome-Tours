import { Plane, Car, Camera, Route, Wind, Waves, Cloud } from "lucide-react";
import { services } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";

const icons = [Plane, Car, Camera, Route, Wind, Waves, Cloud];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <FadeIn>
        <p className="font-semibold text-terracotta">Budget friendly</p>
        <h2 className="text-4xl md:text-5xl">What we do</h2>
      </FadeIn>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <li key={s.title}>
              <FadeIn className="h-full rounded-2xl border border-navy/10 bg-white p-6">
                <Icon className="text-fynbos" size={32} />
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </FadeIn>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
