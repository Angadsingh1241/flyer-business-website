import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Download, MapPin, Newspaper, Paintbrush, Printer, Truck } from "lucide-react";

import { MagazineReader } from "@/components/site/magazine-reader";
import { MagazineBooking } from "@/components/site/magazine-booking";
import { absoluteUrl, createPageMetadata } from "@/lib/metadata";
import { magazine } from "@/lib/magazine";

const pageMetadata = createPageMetadata({
  title: "Hamilton Local Magazine Advertising | Hamilton Flyer Delivery",
  description: "Advertise in Hamilton Local, a planned weekly community magazine targeting 5,000 Hamilton household deliveries per issue. Explore sample pages, ad packages from $99, and request availability.",
  path: "/magazine",
});

export const metadata = {
  ...pageMetadata,
  openGraph: { ...pageMetadata.openGraph, images: [{ url: absoluteUrl("/magazine/page-1.jpg"), width: 631, height: 960, alt: "Hamilton Local sample magazine cover" }] },
  twitter: { ...pageMetadata.twitter, images: [absoluteUrl("/magazine/page-1.jpg")] },
};

const inclusions = [
  { icon: Paintbrush, title: "Designed for you", text: "Your offer, contact details and call to action, laid out for print. Approve your ad before it goes to press." },
  { icon: Printer, title: "Full-colour printing", text: "An eight-page, pocket-sized publication featuring local businesses, practical tips and community offers." },
  { icon: Truck, title: "Door-to-door delivery", text: "Planned delivery to 5,000 residential households per issue. Issue dates and routes confirmed with advertisers." },
];

export default function MagazinePage() {
  return (
    <div className="magazine-site">
      <section className="mag-hero">
        <div className="container-shell grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <p className="mag-kicker text-[#f4c45d]!">Introducing Hamilton Local</p>
            <h1 className="mt-5 text-[clamp(3rem,6.4vw,5.9rem)] leading-[0.98] tracking-[-0.05em] text-white">Local businesses.<br /><em className="font-normal text-[#f4c45d]">Local doorsteps.</em></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/80!">A new weekly community magazine from Hamilton Flyer Delivery. Promote your business alongside neighbourhood offers and helpful local content.</p>
            <div className="mt-7 grid max-w-xl grid-cols-2 gap-4 border-y border-white/20 py-6">
              <div><div className="text-3xl font-bold text-white sm:text-4xl">5,000</div><div className="mt-1 text-xs font-medium text-white/75">Planned household deliveries per issue</div></div>
              <div className="border-l border-white/20 pl-4"><div className="text-3xl font-bold text-white sm:text-4xl">$99</div><div className="mt-1 text-xs font-medium text-white/75">Starting ad price per issue</div></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#packages" className="mag-button mag-button-gold">Explore ad packages <ArrowRight size={18} /></a>
              <a href="#sample" className="mag-button mag-button-light"><BookOpen size={18} /> See sample magazine</a>
            </div>
            <p className="mt-5 text-xs text-white/65!">Founding advertiser inquiries open. First issue and distribution schedule subject to confirmation.</p>
          </div>
          <div className="mag-hero-visual">
            <Image src="/magazine/page-2.jpg" alt="" width={631} height={960} className="mag-cover-back" unoptimized />
            <Image src="/magazine/page-1.jpg" alt="Hamilton Local sample issue 001 magazine cover" width={631} height={960} className="mag-cover-front" priority unoptimized />
          </div>
        </div>
      </section>

      <section className="mag-section">
        <div className="container-shell">
          <div className="mag-section-head">
            <div><p className="mag-kicker">One package. Everything included.</p><h2 className="mag-heading">Print advertising made simple.</h2></div>
            <p className="mag-copy max-w-sm">We bring design, print and local delivery together, so you can focus on running your business.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {inclusions.map(({ icon: Icon, title, text }) => (
              <div key={title} className="mag-benefit"><div className="mag-benefit-icon"><Icon size={23} /></div><h3 className="mt-5 text-2xl text-[#123049]">{title}</h3><p className="mt-3 text-sm leading-6">{text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section id="sample" className="mag-section mag-sample scroll-mt-28">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="mag-kicker">Preview the first edition</p>
            <h2 className="mag-heading">See how your ad could look.</h2>
            <p className="mag-copy">Browse the full eight-page sample featuring dining, home services, automotive, local shopping and community content. All sample advertisers are fictional; offers are not redeemable.</p>
            <div className="mt-6 grid gap-3">
              <a href={magazine.samplePdf} download className="mag-download"><BookOpen size={21} /><span><strong>Sample magazine</strong><small>8-page PDF</small></span><Download size={20} /></a>
              <a href={magazine.rateCardPdf} download className="mag-download"><Newspaper size={21} /><span><strong>Advertiser rate card</strong><small>Pricing, packages and inclusions</small></span><Download size={20} /></a>
            </div>
            <p className="mt-6 text-xs leading-6">Digital sample for sales discussions. Artwork dimensions, paper and production specifications will be finalized before the first print run.</p>
          </div>
          <MagazineReader />
        </div>
      </section>
      <MagazineBooking />
      <section className="mag-section">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="mag-kicker">Local reach</p>
            <h2 className="mag-heading">Where we plan to deliver.</h2>
            <p className="mag-copy">Neighbourhood routes across Hamilton and nearby communities, subject to the final issue distribution plan.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Hamilton Mountain", "Stoney Creek", "Ancaster", "Dundas", "West Hamilton"].map((area) => <span key={area} className="mag-area"><MapPin size={14} /> {area}</span>)}
            </div>
            <Link href="/areas-served" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#21685f] underline underline-offset-4">Explore our flyer delivery areas <ArrowUpRight size={16} /></Link>
          </div>
          <div className="divide-y divide-[#d8d8cd] border-y border-[#d8d8cd]">
            {[
              ["Is Hamilton Local already being delivered?", "Hamilton Local is accepting founding advertiser inquiries. The 5,000-per-issue circulation is a planned target, not an audited readership figure. We confirm dates and routes before your booking."],
              ["Do I need to supply a finished ad?", "No. Design and proof approval are included. If you already have artwork, we can review it for the chosen placement and print specifications."],
              ["Are the four-issue packages available for any four weeks?", "We will agree on issue dates and availability when confirming the booking. Four issues represent 20,000 planned household deliveries, potentially including repeat households."],
              ["How do I book an advertisement?", "Select a package and send your inquiry through WhatsApp. We will confirm the placement, artwork, price including applicable taxes, and delivery schedule before payment."],
              ["Can I still order individual flyers or door hangers?", "Absolutely. Our original flyer and door hanger design, print and distribution services remain available. Use the main pricing and quote pages for a dedicated campaign."],
            ].map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#123049]">{question}<span aria-hidden="true" className="text-xl font-normal text-[#21685f] group-open:rotate-45">+</span></summary><p className="mt-3 text-sm leading-7">{answer}</p></details>)}
          </div>
        </div>
      </section>
    </div>
  );
}
