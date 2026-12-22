"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { business } from "@/data/tours";

const links = [
  ["Cape Town", "#cape-town"], ["Garden Route", "#garden-route"],
  ["Itineraries", "#itineraries"], ["About", "#about"], ["Reviews", "#reviews"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-navy text-offwhite">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-serif text-2xl">{business.name}</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-4 bg-navy p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:p-0`}>
          {links.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)} className="hover:text-sandstone">{label}</a></li>
          ))}
          <li>
            <a href="#plan" onClick={() => setOpen(false)} className="inline-block rounded-full bg-terracotta px-5 py-2 font-semibold">
              Plan My Trip
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
