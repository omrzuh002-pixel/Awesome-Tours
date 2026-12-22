import { MapPin } from "lucide-react";
import { regions } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";
import Photo from "@/components/ui/Photo";

export default function Regions() {
  return (
    <>
      {regions.map((r, i) => (
        <section key={r.id} id={r.id} className={`scroll-mt-20 py-20 ${i % 2 ? "bg-white" : ""}`}>
          <div className={`mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <FadeIn>
              <Photo src={r.photo} className="aspect-[4/3] rounded-3xl" />
            </FadeIn>
            <FadeIn>
              <h2 className="text-4xl md:text-5xl">{r.title}</h2>
              <p className="mt-3 text-lg">{r.intro}</p>
              <ul className="mt-6 space-y-4">
                {r.places.map((p) => {
                  const photo = (p as { photo?: string }).photo;
                  return (
                    <li key={p.name} className="flex gap-3">
                      {photo ? (
                        <Photo src={photo} className="h-20 w-28 shrink-0 rounded-lg" />
                      ) : (
                        <MapPin className="mt-1 shrink-0 text-terracotta" size={20} />
                      )}
                      <span><strong>{p.name}.</strong> {p.text}</span>
                    </li>
                  );
                })}
              </ul>
            </FadeIn>
          </div>
        </section>
      ))}
    </>
  );
}