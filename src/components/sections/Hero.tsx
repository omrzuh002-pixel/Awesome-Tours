"use client";
import { motion } from "motion/react";
import MountainDivider from "@/components/ui/MountainDivider";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] items-end bg-navy bg-cover bg-center text-offwhite"
      style={{ backgroundImage: "linear-gradient(to top, rgb(18 40 63 / .9), rgb(18 40 63 / .35)), url(/hero.jpg)" }}
    >
      <MountainDivider />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-16">
        <h1 className="max-w-3xl text-5xl md:text-7xl">From Table Mountain to the Garden Route</h1>
        <p className="mt-5 max-w-xl text-lg">Budget-friendly scenic tours, airport transfers and adventure bookings from Cape Town.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#services" className="rounded-full bg-terracotta px-6 py-3 font-semibold">Explore Tours</a>
          <a href="#plan" className="rounded-full border border-offwhite px-6 py-3 font-semibold">
            Request Custom Itinerary
          </a>
        </div>
      </motion.div>
    </section>
  );
}
