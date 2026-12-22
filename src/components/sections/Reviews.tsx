import { Quote } from "lucide-react";
import { testimonials } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <FadeIn><h2 className="text-4xl md:text-5xl">What guests say</h2></FadeIn>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name}>
            <FadeIn className="h-full rounded-2xl border border-navy/10 bg-white p-6">
              <Quote className="text-terracotta" />
              <blockquote className="mt-3 text-lg">{t.quote}</blockquote>
              <p className="mt-4 font-semibold">{t.name}</p>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
