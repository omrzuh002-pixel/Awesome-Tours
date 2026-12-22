import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24">
      <FadeIn><h2 className="text-4xl md:text-5xl">Good to know</h2></FadeIn>
      <div className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold">
              {f.q}
              <ChevronDown className="shrink-0 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
