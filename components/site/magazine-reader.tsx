"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { magazine } from "@/lib/magazine";

export function MagazineReader() {
  const [page, setPage] = useState(0);
  const count = magazine.pages.length;
  const move = (direction: number) => setPage((current) => (current + direction + count) % count);

  return (
    <div className="mag-reader" aria-label="Sample magazine viewer">
      <div className="flex items-center justify-between gap-3 border-b border-[#d8d8cd] px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377267]">Sample issue 001</p>
          <p className="mt-1 text-sm font-semibold leading-snug text-[#123049]" aria-live="polite">{magazine.pages[page]} · Page {page + 1} of {count}</p>
        </div>
        <a className="mag-icon-btn" href={magazine.samplePdf} download aria-label="Download sample issue PDF"><Download size={19} /></a>
      </div>
      <div className="mag-reader-stage" onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      }} tabIndex={0} aria-label="Magazine page, use left and right arrow keys to navigate">
        <button type="button" className="mag-reader-arrow left-2 sm:left-4" onClick={() => move(-1)} aria-label="Previous page"><ArrowLeft size={21} /></button>
        <Image src={`/magazine/page-${page + 1}.jpg`} alt={`Hamilton Local sample issue, page ${page + 1}: ${magazine.pages[page]}`} width={631} height={960} unoptimized className="mag-reader-page" priority={page === 0} />
        <button type="button" className="mag-reader-arrow right-2 sm:right-4" onClick={() => move(1)} aria-label="Next page"><ArrowRight size={21} /></button>
      </div>
      <div className="mag-thumbs" aria-label="Jump to a magazine page">
        {magazine.pages.map((label, index) => (
          <button type="button" key={label} aria-label={`Page ${index + 1}: ${label}`} aria-pressed={page === index} onClick={() => setPage(index)} className={`mag-thumb ${page === index ? "mag-thumb-active" : ""}`}>
            <Image src={`/magazine/page-${index + 1}.jpg`} width={631} height={960} alt="" unoptimized loading="lazy" />
            <span>{index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
