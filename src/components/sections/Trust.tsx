import { Car, Clock, Leaf, UserCheck } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const items = [
  { Icon: UserCheck, title: "Local guides", text: "Drivers who know Cape Town and the coast." },
  { Icon: Car, title: "Private vehicles", text: "Your own vehicle, not a crowded bus." },
  { Icon: Clock, title: "Flexible pacing", text: "Stop longer where you love it." },
  { Icon: Leaf, title: "Responsible tourism", text: "Respect for people, wildlife and place." },
];

export default function Trust() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <FadeIn><h2 className="text-4xl md:text-5xl">Why travel with us</h2></FadeIn>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ Icon, title, text }) => (
          <li key={title}>
            <FadeIn className="h-full rounded-2xl bg-fynbos p-6 text-offwhite">
              <Icon size={32} className="text-sandstone" />
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2">{text}</p>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
