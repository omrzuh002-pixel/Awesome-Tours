import { Mail, MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/tours";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const link = "flex items-center gap-2 hover:text-sandstone";
  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center">
        <div className="flex justify-center"><Logo id="foot" /></div>
        <p className="mt-3 text-sandstone">Cape Town, South Africa</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10">
          <a href={business.phoneLink} className={link}><Phone size={20} /> {business.phoneDisplay}</a>
          <a href={business.whatsappLink} target="_blank" rel="noreferrer" className={link}><MessageCircle size={20} /> WhatsApp us</a>
          <a href={`mailto:${business.email}`} className={link}><Mail size={20} /> {business.email}</a>
        </div>
        <p className="mt-6 text-sm">Hours: message us to confirm availability</p>
        <p className="mt-10 border-t border-offwhite/20 pt-6 text-sm text-sandstone">© Awesome Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}