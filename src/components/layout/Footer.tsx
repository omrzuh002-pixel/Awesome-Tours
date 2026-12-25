import { Mail, MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/tours";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-navy text-offwhite">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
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
      </div>
    </footer>
  );
}