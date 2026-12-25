"use client";
import { useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/tours";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const [note, setNote] = useState("");
  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <Logo id="foot" />
          <p className="mt-3">Cape Town, South Africa</p>
        </div>
        <div className="space-y-3">
          <a href={business.phoneLink} className="flex gap-2"><Phone size={20} /> {business.phoneDisplay}</a>
          <a href={business.whatsappLink} target="_blank" rel="noreferrer" className="flex gap-2"><MessageCircle size={20} /> WhatsApp us</a>
          <a href={`mailto:${business.email}`} className="flex gap-2"><Mail size={20} /> {business.email}</a>
          <p>Hours: message us to confirm availability</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setNote("Newsletter sign-up is not open yet."); }}>
          <label htmlFor="news" className="block font-semibold">Newsletter</label>
          <input id="news" type="email" required placeholder="Your email" className="mt-3 w-full rounded-lg bg-offwhite px-4 py-2 text-navy" />
          <button className="mt-3 rounded-full bg-terracotta px-5 py-2 font-semibold">Sign up</button>
          <p aria-live="polite" className="mt-2">{note}</p>
        </form>
      </div>
    </footer>
  );
}
