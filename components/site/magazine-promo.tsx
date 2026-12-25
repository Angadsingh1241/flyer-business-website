import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Download } from "lucide-react";
import { magazine } from "@/lib/magazine";

export function MagazinePromo() {
  return (
    <section className="container-shell my-12 md:my-20" aria-labelledby="magazine-promo-title">
      <div className="mag-promo">
        <div className="relative z-10">
          <p className="mag-kicker text-[#f4c45d]!">New · Hamilton Local magazine</p>
          <h2 id="magazine-promo-title" className="mt-4 text-4xl leading-[1.08] text-white sm:text-5xl">Your business in a<br className="hidden sm:block" /> neighbourhood magazine.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/80!">Affordable shared advertising, designed, printed and delivered to a planned 5,000 households per week. Founding ad slots start at $99.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/magazine" className="mag-button mag-button-gold">Explore magazine advertising <ArrowRight size={17} /></Link>
            <a href={magazine.rateCardPdf} download className="mag-button mag-button-light"><Download size={17} /> Media kit</a>
          </div>
        </div>
        <Link href="/magazine#sample" className="mag-promo-visual" aria-label="View Hamilton Local sample magazine">
          <Image src="/magazine/page-3.jpg" width={631} height={960} alt="" className="mag-promo-back" unoptimized />
          <Image src="/magazine/page-1.jpg" width={631} height={960} alt="Hamilton Local sample cover" className="mag-promo-front" unoptimized />
          <span className="mag-promo-caption"><BookOpen size={15} /> View sample issue</span>
        </Link>
      </div>
    </section>
  );
}
