import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Check, Download, MapPin, Newspaper, Paintbrush, Truck } from "lucide-react";
import { MagazineReader } from "@/components/site/magazine-reader";
import { MagazineBooking } from "@/components/site/magazine-booking";
import { absoluteUrl, createPageMetadata } from "@/lib/metadata";
import { magazine } from "@/lib/magazine";

const pageMetadata = createPageMetadata({
  title: "Hamilton Local | Advertise in Hamilton's Weekly Community Magazine",
  description: "Reach local households with Hamilton Local, a planned weekly magazine by Hamilton Flyer Delivery. Ad spaces from $99 including design, print and planned door-to-door delivery.",
  path: "/",
});
export const metadata = {
  ...pageMetadata,
  openGraph: { ...pageMetadata.openGraph, images: [{ url: absoluteUrl("/magazine/page-1.jpg"), width: 631, height: 960, alt: "Hamilton Local sample magazine cover" }] },
  twitter: { ...pageMetadata.twitter, images: [absoluteUrl("/magazine/page-1.jpg")] },
};

const steps = [
  { icon: Newspaper, title: "Choose your ad space", text: "Pick the size that suits your business and choose one issue or a four-issue campaign." },
  { icon: Paintbrush, title: "Approve your design", text: "Send us your logo, offer and contact details. We'll design your ad and send it to you for approval." },
  { icon: Truck, title: "We print and deliver", text: "Your ad appears in the magazine, distributed door to door on the confirmed neighbourhood routes." },
];

const questions = [
  ["What is Hamilton Local?", "A planned weekly print magazine featuring local businesses, offers and community content. Businesses share the cost of the magazine by purchasing advertising space, rather than paying for their own separate flyer."],
  ["How many homes will receive each issue?", "Our launch target is 5,000 household deliveries per issue. This is a planned circulation, not an audited readership or a guarantee. We will confirm issue dates and delivery routes with you before booking."],
  ["Do I need to create my own ad?", "No. Design, proof approval, printing and distribution are included in the package. If you already have print-ready artwork, we can review it for suitability."],
  ["How does a four-issue package work?", "Your ad appears in four agreed issues. That represents up to 20,000 planned deliveries in total, which may include repeat households. The package price shown is the total for all four issues."],
  ["How do I pay and confirm my booking?", "Send an advertising inquiry. We'll confirm availability, the final price including applicable taxes, and the schedule before payment. Submitting an inquiry doesn't charge you or confirm a placement."],
];

function SampleSection() {
  return (
    <section id="sample" className="mag-section mag-sample scroll-mt-28">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="mag-kicker">Inside Hamilton Local</p>
          <h2 className="mag-heading">Get to know the magazine.</h2>
          <p className="mag-copy">Turn the pages of our eight-page sample to see how businesses, local offers and community content fit together.</p>
          <div className="mt-7 grid gap-3">
            <a href={magazine.samplePdf} download className="mag-download"><BookOpen size={21} /><span><strong>Sample magazine</strong><small>8-page PDF</small></span><Download size={19} /></a>
            <a href={magazine.rateCardPdf} download className="mag-download"><Newspaper size={21} /><span><strong>Advertiser rate card</strong><small>All ad sizes and prices</small></span><Download size={19} /></a>
          </div>
          <p className="mt-5 text-xs leading-6 text-[#53656b]">Sample advertisers are fictional and offers are not redeemable. Final print specifications will be confirmed before launch.</p>
        </div>
        <MagazineReader />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="magazine-site magazine-first">
      <section className="launch-hero">
        <div className="container-shell launch-hero-grid">
          <div className="launch-hero-copy">
            <p className="mag-kicker flex items-center gap-2"><span className="launch-dot" /> Weekly community magazine · Hamilton, ON</p>
            <h1>Put your business<br className="hidden xl:block" /> on local <em>doorsteps.</em></h1>
            <p className="launch-intro">Advertise in <strong>Hamilton Local</strong>, our new weekly community magazine. Choose an ad space and we handle the design, printing and door-to-door delivery.</p>
            <div className="launch-actions">
              <a href="#packages" className="mag-button mag-button-solid">View ad sizes & pricing <ArrowRight size={18} /></a>
              <a href="#sample" className="launch-text-link">Preview the magazine <ArrowUpRight size={18} /></a>
            </div>
            <div className="launch-stats">
              <div><strong>5,000</strong><span>Households per issue<br />Planned delivery target</span></div>
              <div><strong>$99</strong><span>Starting price per issue<br />Design, print & delivery</span></div>
            </div>
            <p className="launch-note">Now accepting founding advertiser inquiries. Circulation and issue dates are subject to confirmation.</p>
          </div>
          <div className="launch-visual">
            <div className="launch-visual-top"><span>HAMILTON LOCAL</span><span>THE SAMPLE ISSUE</span></div>
            <div className="launch-magazine-stack">
              <Image src="/magazine/page-4.jpg" width={631} height={960} alt="" className="launch-sheet launch-sheet-left" unoptimized />
              <Image src="/magazine/page-2.jpg" width={631} height={960} alt="" className="launch-sheet launch-sheet-right" unoptimized />
              <Image src="/magazine/page-1.jpg" width={631} height={960} alt="Hamilton Local sample magazine cover featuring local businesses and offers" className="launch-sheet launch-sheet-cover" priority unoptimized />
            </div>
            <a href="#sample" className="launch-visual-bottom"><span><BookOpen size={18} /> Browse the eight-page sample</span><ArrowUpRight size={20}/></a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mag-section launch-how scroll-mt-28">
        <div className="container-shell">
          <div className="launch-section-intro">
            <p className="mag-kicker">How it works</p>
            <h2 className="mag-heading">One ad. Three simple steps.</h2>
            <p className="mag-copy">Share the cost of reaching local homes with other businesses in one professionally designed magazine.</p>
          </div>
          <div className="launch-steps">
            {steps.map(({ icon: Icon, title, text }, i) => <article key={title} className="launch-step"><div className="launch-step-top"><Icon size={29} strokeWidth={1.6} /><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="launch-included"><Check size={20} /><span><strong>Included in every package:</strong> ad design, proof approval, full-colour printing and planned door-to-door delivery.</span></div>
        </div>
      </section>

      <MagazineBooking><SampleSection /></MagazineBooking>

      <section className="mag-section launch-faq">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.73fr_1.27fr] lg:gap-20">
          <div>
            <p className="mag-kicker">Questions & coverage</p>
            <h2 className="mag-heading">Good to know.</h2>
            <p className="mag-copy">We plan to distribute across Hamilton neighbourhoods. Delivery routes and the weekly schedule will be agreed before you book.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Hamilton Mountain", "Stoney Creek", "Ancaster", "Dundas", "West Hamilton"].map(area => <span className="mag-area" key={area}><MapPin size={14} />{area}</span>)}
            </div>
          </div>
          <div className="launch-questions">
            {questions.map(([question, answer]) => <details key={question} className="group"><summary>{question}<span aria-hidden="true" className="text-xl text-[#21685f] group-open:rotate-45">+</span></summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>
      <section className="container-shell pb-12 md:pb-20">
        <div className="launch-secondary">
          <div><p className="mag-kicker">Dedicated flyer campaigns</p><h2>Prefer your own flyer?</h2><p>We also offer individual flyer and door hanger design, print and delivery.</p></div>
          <Link href="/services" className="mag-button mag-button-outline">Explore flyer services <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
