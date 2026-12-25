import Link from "next/link";

import { BrandMark } from "@/components/site/brand-mark";
import { siteContent } from "@/lib/site-content";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-3 text-left", className)}
      aria-label={`${siteContent.business.name} home`}
    >
      <BrandMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col">
        <span className="font-editorial text-2xl font-bold leading-tight tracking-[-0.045em] text-[#123049]">
          Hamilton Local
        </span>
        <span className="text-[10px] font-semibold text-[#53656b]">
          by Hamilton Flyer Delivery
        </span>
      </span>
    </Link>
  );
}
