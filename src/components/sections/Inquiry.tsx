"use client";
import { useEffect, useState } from "react";
import { business, services, tours } from "@/data/tours";
import FadeIn from "@/components/ui/FadeIn";

type Form = { name: string; email: string; phone: string; from: string; to: string; group: string; interest: string[]; budget: string; requests: string; company: string };
const empty: Form = { name: "", email: "", phone: "", from: "", to: "", group: "2", interest: [], budget: "", requests: "", company: "" };
const budgets = ["Budget friendly", "Mid-range", "Premium"];
const groups = [
  { label: "Services", items: services.map((s) => s.title) },
  { label: "Tours", items: tours.map((t) => t.title) },
];
const field = "mt-1 w-full rounded-lg border border-navy/30 bg-white px-4 py-2";

export default function Inquiry() {
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const set = (k: Exclude<keyof Form, "interest">) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      setF((p) => ({ ...p, interest: p.interest.includes(t) ? p.interest : [...p.interest, t] }));
    };
    window.addEventListener("prefill-tour", on);
    return () => window.removeEventListener("prefill-tour", on);
  }, []);

  const toggle = (item: string) =>
    setF((p) => ({ ...p, interest: p.interest.includes(item) ? p.interest.filter((x) => x !== item) : [...p.interest, item] }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: typeof errors = {};
    if (!f.name.trim()) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Please enter a valid email address.";
    if (!f.from) er.from = "Please choose your arrival date.";
    else if (new Date(f.from) < new Date(new Date().toDateString())) er.from = "That date has passed.";
    if (f.to && f.to < f.from) er.to = "End date must be after the start date.";
    const g = Number(f.group);
    if (!(g >= 1 && g <= 50)) er.group = "Enter a group size from 1 to 50.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setF(empty);
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Form) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm font-semibold text-terracotta">{errors[k]}</p>;
  const a11y = (k: keyof Form) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <section id="plan" className="scroll-mt-20 bg-sandstone/30 py-20">
      <div className="mx-auto max-w-3xl px-5">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl">Plan my trip</h2>
          <p className="mt-3 text-lg">Tell us what you have in mind and we will reply with a plan that suits your budget.</p>
        </FadeIn>
        {status === "sent" ? (
          <p role="status" className="mt-8 rounded-2xl bg-fynbos p-6 text-lg text-offwhite">Thank you! We have your enquiry and will be in touch soon.</p>
        ) : (
          <form onSubmit={submit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} name="company" /></div>
            <label className="block">Name *<input className={field} value={f.name} onChange={set("name")} autoComplete="name" {...a11y("name")} />{err("name")}</label>
            <label className="block">Email *<input type="email" className={field} value={f.email} onChange={set("email")} autoComplete="email" {...a11y("email")} />{err("email")}</label>
            <label className="block">Phone / WhatsApp<input type="tel" className={field} value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
            <label className="block">Group size *<input type="number" min={1} max={50} className={field} value={f.group} onChange={set("group")} {...a11y("group")} />{err("group")}</label>
            <label className="block">Travel from *<input type="date" className={field} value={f.from} onChange={set("from")} {...a11y("from")} />{err("from")}</label>
            <label className="block">Travel to<input type="date" className={field} value={f.to} onChange={set("to")} {...a11y("to")} />{err("to")}</label>
            <fieldset className="sm:col-span-2">
              <legend className="font-semibold">Interested in (choose as many as you like)</legend>
              {groups.map((g) => (
                <div key={g.label} className="mt-3">
                  <p className="text-sm font-semibold text-fynbos">{g.label}</p>
                  <div className="mt-1 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    {g.items.map((item) => (
                      <label key={item} className="flex items-center gap-2">
                        <input type="checkbox" className="h-5 w-5 accent-terracotta" checked={f.interest.includes(item)} onChange={() => toggle(item)} />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>
            <label className="block">Budget
              <select className={field} value={f.budget} onChange={set("budget")}>
                <option value="">No preference</option>
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
            <label className="block sm:col-span-2">Special requests<textarea rows={4} className={field} value={f.requests} onChange={set("requests")} /></label>
            <div className="sm:col-span-2">
              <button disabled={status === "sending"} className="rounded-full bg-terracotta px-8 py-3 font-semibold text-offwhite disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
              {status === "error" && (
                <p role="alert" className="mt-3 font-semibold text-terracotta">
                  Sorry, that did not send. Please try again or <a className="underline" href={business.whatsappLink} target="_blank" rel="noreferrer">message us on WhatsApp</a>.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
