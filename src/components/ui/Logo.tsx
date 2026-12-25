import { business } from "@/data/tours";

// A and T merged: the T's bar caps the A like Table Mountain's flat top.
export default function Logo({ id }: { id: string }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
        <defs><clipPath id={`logo-${id}`}><rect x="0" y="9" width="64" height="47" /></clipPath></defs>
        <g clipPath={`url(#logo-${id})`} fill="none">
          <path d="M10 60 L32 12 L54 60" stroke="#f9f7f2" strokeWidth="6" />
          <path d="M6 12 H58 M32 12 V42 M19 42 H45" stroke="#d9b98c" strokeWidth="6" />
        </g>
      </svg>
      <span className="font-serif text-2xl">{business.name}</span>
    </span>
  );
}
