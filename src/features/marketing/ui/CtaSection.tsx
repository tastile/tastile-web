import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { Dict, Lang } from "./LandingPage";

export function CtaSection({ t, lang }: { t: Dict["finalCta"]; lang: Lang }) {
  const isJa = lang === "ja";
  const display = isJa
    ? "font-[family-name:var(--font-zen-kaku)]"
    : "font-[family-name:var(--font-outfit)]";
  const body = isJa ? "font-[family-name:var(--font-jp)]" : "";
  const mono = "font-[family-name:var(--font-geist-mono)]";

  return (
    <section className="lp-read px-5 sm:px-0 relative overflow-hidden pt-12 pb-16 lg:pt-14 lg:pb-16">
      <div className="relative z-10">
        <div className="max-w-3xl">
          <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
            {t.startHereLabel}
          </p>
          <h2 className={`mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl text-foreground ${display}`}>
            <span className="block">{t.title[0]}</span>
            <span className="block text-primary">{t.title[1]}</span>
          </h2>
          <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed text-foreground-muted ${body}`}>
            {t.note}
          </p>
        </div>

        {/* Promise list — vertical, not horizontal card. */}
        <ul className="mt-7 flex flex-col gap-3">
          {t.promise.map((p) => (
            <li key={p} className={`flex items-center gap-3 text-base text-foreground ${display}`}>
              <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="size-3" strokeWidth={2.5} />
              </span>
              {p}
            </li>
          ))}
        </ul>

        {/* CTAs. */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/docs"
            className={`mkt-cta inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background hover:bg-interactive-hover ${display}`}
          >
            {t.ctaPrimary}
            <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </Link>
          <Link
            href="/docs/availability"
            className={`mkt-cta inline-flex items-center gap-2 rounded-full bg-surface-0 px-6 py-3.5 text-sm font-medium text-foreground hover:bg-surface-2 ${display}`}
          >
            {t.ctaSecondary}
          </Link>
        </div>

        {/* Footer micro-info. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 pt-8 text-caption font-medium uppercase tracking-[0.22em] text-foreground-subtle">
          <span className={display}>{t.freeTierNote}</span>
          <span className={`${mono} text-foreground-muted`}>·</span>
          <span className={display}>{t.cancelNote}</span>
          <span className={`${mono} text-foreground-muted`}>·</span>
          <span className={display}>{t.platformNote}</span>
        </div>
      </div>
    </section>
  );
}
