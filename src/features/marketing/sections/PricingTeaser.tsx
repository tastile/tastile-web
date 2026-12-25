import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Dict, Lang } from "../landing/Page";

export function PricingTeaser({ t, lang }: { t: Dict["pricing"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="relative overflow-hidden py-8 lg:py-10" aria-labelledby="availability-summary-title">
      <div className="lp-read px-5 sm:px-0 relative z-10">
        <div className="grid gap-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
            <h2 id="availability-summary-title" className={`mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl ${display}`}>
              {t.title[0]} {t.title[1]}
            </h2>
            <p className={`mt-3 max-w-[62ch] text-sm leading-relaxed text-foreground-muted ${body}`}>
              {t.free.tagline} · {t.free.features.map((feature) => feature.title).join(" / ")}
            </p>
            <p className={`mt-2 text-xs leading-relaxed text-foreground-subtle ${body}`}>{t.free.footnote}</p>
          </div>
          <div className="flex items-center gap-4 sm:flex-col sm:items-end">
            <p className={`text-2xl font-semibold leading-none text-foreground ${display}`}>{t.free.price}</p>
            <Link href="/docs/availability" className={`inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground ${display}`}>
              {t.free.cta}
              <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
