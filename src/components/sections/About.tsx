import { business } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";
import Photo from "@/components/ui/Photo";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl">About {business.name}</h2>
          <p className="mt-4 text-lg">
            We are a Cape Town tour company. We run airport transfers, point-to-point pick ups and drop offs, scenic tours and Garden Route trips, and we book paragliding, shark cage diving and skydiving.
          </p>
          <p className="mt-4 text-lg">Message us on WhatsApp with your dates and ideas, and we will help you plan a trip that suits your budget.</p>
          <a href={business.whatsappLink} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-terracotta px-6 py-3 font-semibold text-offwhite">Chat on WhatsApp</a>
        </FadeIn>
        <FadeIn><Photo src="about" className="aspect-[4/3] rounded-3xl" /></FadeIn>
      </div>
    </section>
  );
}
