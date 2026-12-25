"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, MessageCircleMore } from "lucide-react";
import { cad, magazine } from "@/lib/magazine";
import { siteContent } from "@/lib/site-content";

type Period = "single" | "four";
const allPackages = [...magazine.packages, ...magazine.premium];

export function MagazineBooking() {
  const [period, setPeriod] = useState<Period>("single");
  const [selection, setSelection] = useState<string>("quarter-page");
  const selected = allPackages.find((item) => item.id === selection) ?? magazine.packages[1];
  const premium = !("four" in selected);
  const total = period === "single" ? selected.single : "four" in selected ? selected.four : null;
  const choose = (id: string, isPremium = false) => {
    setSelection(id);
    if (isPremium) setPeriod("single");
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const lines = [
      "Hi Hamilton Flyer Delivery! I'd like to advertise in Hamilton Local.",
      "",
      `Business: ${value("business")}`,
      `Contact name: ${value("name")}`,
      `Email: ${value("email") || "Not provided"}`,
      `Package: ${selected.label}`,
      `Schedule: ${period === "single" ? "One issue" : "Four issues"}`,
      `Advertised price: ${total === null ? "Please quote" : cad(total) + " CAD before applicable taxes"}`,
      `Preferred issue/launch date: ${value("date") || "Flexible"}`,
      `Artwork: ${value("artwork")}`,
      `Additional details: ${value("notes") || "None"}`,
      "",
      "Please confirm availability, final cost and distribution schedule."
    ];
    window.location.assign(`https://wa.me/${siteContent.business.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`);
  }

  return (
    <>
      <section id="packages" className="mag-section scroll-mt-28">
        <div className="container-shell">
          <div className="mag-section-head">
            <div>
              <p className="mag-kicker">Advertising packages</p>
              <h2 className="mag-heading">Make space for your business.</h2>
              <p className="mag-copy max-w-2xl">Choose a single issue or save with a four-issue package. Design, printing and planned door-to-door distribution are included.</p>
            </div>
            <div className="mag-toggle" aria-label="Advertising frequency">
              <button type="button" aria-pressed={period === "single"} onClick={() => setPeriod("single")}>One issue</button>
              <button type="button" aria-pressed={period === "four"} onClick={() => setPeriod("four")}>Four issues</button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {magazine.packages.map((item) => {
              const price = period === "single" ? item.single : item.four;
              return (
                <article key={item.id} className={`mag-package ${item.id === "quarter-page" ? "mag-package-highlight" : ""}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div aria-hidden="true" className="mag-page-diagram"><span className={`mag-diagram-${item.fraction}`} /></div>
                    {item.id === "quarter-page" ? <span className="mag-pill">Great starter</span> : null}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#123049]">{item.label}</h3>
                  <div className="mt-3 flex items-baseline gap-2"><strong className="text-4xl font-bold tracking-tight text-[#123049]">{cad(price)}</strong><span className="text-xs font-medium text-[#53656b]">/{period === "single" ? "issue" : "4 issues"}</span></div>
                  {period === "four" && <p className="mt-2 text-xs font-semibold leading-5 text-[#21685f]">Save {cad(item.single * 4 - item.four)} vs. individual issues</p>}
                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#53656b]">{item.description}</p>
                  <button type="button" className="mag-button mag-button-outline mt-auto" onClick={() => choose(item.id)}>Select package <ArrowRight size={16} /></button>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-5">Launch rates in CAD, plus applicable taxes. Four issues target 20,000 total household deliveries and may include repeat households. Final pricing and distribution are confirmed before booking.</p>

          <div className="mt-12 grid gap-7 rounded-2xl border border-[#d8d8cd] bg-white/70 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="mag-kicker">Premium placements</p>
              <h3 className="mt-3 text-3xl text-[#123049]">Lead with the cover.</h3>
              <p className="mt-3 text-sm leading-6">Reserve a prominent placement for your brand. Premium spaces are limited to availability; multi-issue cover bookings are quoted separately.</p>
            </div>
            <div className="divide-y divide-[#e0e1da]">
              {magazine.premium.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0 text-sm font-semibold text-[#123049]">{item.label}</span>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-sm font-bold text-[#123049]">{cad(item.single)}<span className="text-xs font-normal text-[#53656b]">/issue</span></span>
                    <button type="button" className="mag-icon-btn" aria-label={`Select ${item.label}`} onClick={() => choose(item.id, true)}><ArrowRight size={17} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="reserve" className="mag-section mag-reserve scroll-mt-28">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="text-white">
            <p className="mag-kicker text-[#f4c45d]!">Founding advertisers</p>
            <h2 className="mag-heading text-white!">Reserve your ad space.</h2>
            <p className="mag-copy text-white/80!">Tell us about your business and the placement you want. We’ll work with you on the artwork, issue date and final quote.</p>
            <ul className="mt-8 grid gap-4 text-sm text-white/90">
              {["Ad artwork and proof approval", "Planned neighbourhood distribution", "No payment collected on this form", "Booking confirmed directly with our team"].map((text) => (
                <li key={text} className="flex items-center gap-3"><Check className="shrink-0 text-[#f4c45d]" size={18} />{text}</li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/20 pt-6">
              <a href={siteContent.business.phoneHref} className="font-semibold text-white underline underline-offset-4">{siteContent.business.phoneDisplay}</a>
              <p className="mt-3 break-all text-sm text-white/70">{siteContent.business.email}</p>
            </div>
          </div>
          <form className="mag-form" onSubmit={submit}>
            <h3 className="text-2xl text-[#123049]">Advertising inquiry</h3>
            <p className="mt-2 text-sm leading-6">Complete the details below to open a pre-filled WhatsApp message.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="mag-field">Business name <span>*</span><input name="business" required maxLength={120} autoComplete="organization" placeholder="Your business" /></label>
              <label className="mag-field">Contact name <span>*</span><input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" /></label>
              <label className="mag-field sm:col-span-2">Email (optional)<input name="email" type="email" maxLength={160} autoComplete="email" placeholder="name@business.ca" /></label>
              <label className="mag-field">Ad placement
                <select name="package" value={selection} onChange={(event) => { setSelection(event.target.value); if (magazine.premium.some((item) => item.id === event.target.value)) setPeriod("single"); }}>
                  <optgroup label="Standard placements">{magazine.packages.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</optgroup>
                  <optgroup label="Premium placements">{magazine.premium.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</optgroup>
                </select>
              </label>
              <label className="mag-field">Schedule
                <select name="period" value={period} onChange={(event) => setPeriod(event.target.value as Period)}>
                  <option value="single">One issue</option><option value="four">{premium ? "Four issues (request quote)" : "Four issues"}</option>
                </select>
              </label>
              <label className="mag-field">Preferred issue date (optional)<input type="date" name="date" /></label>
              <label className="mag-field">Artwork
                <select name="artwork"><option>I need design help</option><option>I have artwork ready</option><option>Not sure yet</option></select>
              </label>
              <label className="mag-field sm:col-span-2">Message (optional)<textarea name="notes" rows={3} maxLength={500} placeholder="Your promotion, target customers or any questions" /></label>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#e5eee9] p-4" aria-live="polite">
              <div><span className="block text-xs font-semibold text-[#21685f]">Estimated package total</span><span className="text-sm font-medium text-[#123049]">{selected.label} · {period === "single" ? "One issue" : "Four issues"}</span></div>
              <strong className="text-2xl text-[#123049]">{total === null ? "Request quote" : cad(total)}</strong>
            </div>
            <button type="submit" className="mag-button mag-button-solid mt-5 w-full"><MessageCircleMore size={19} /> Send inquiry on WhatsApp <ArrowRight size={17} /></button>
            <p className="mt-3 text-xs leading-5">You will review and send the message in WhatsApp. This does not confirm a reservation or charge you. Taxes and final availability are confirmed in your quote.</p>
          </form>
        </div>
      </section>
    </>
  );
}
