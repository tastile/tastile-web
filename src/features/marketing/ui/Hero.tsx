import { ArrowUpRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";
import { ResolutionVisual } from "@/features/public-explanation/ResolutionVisual";

export function Hero({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";
  const desktopHeadlineSize = lang === "ja" ? "lg:text-[3rem]" : "lg:text-[4.7rem]";
  const headlineMeasure = lang === "ja" ? "max-w-[8em]" : "max-w-[11ch]";
  const accentParts = t.title[1].split("\u200B");

  return (
    <section className="layout-shell pb-16 pt-8 lg:pb-24 lg:pt-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            {t.badge}
          </p>
          <h1 className={`mt-5 ${headlineMeasure} text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-6xl ${desktopHeadlineSize} ${display}`}>
            <span className="block">{`${t.title[0]} `}</span>
            <span className="block text-primary">
              {accentParts.length > 1
                ? accentParts.map((part) => <span key={part} className="inline-block">{part}</span>)
                : t.title[1]}
            </span>
          </h1>
        </div>
        <div className="lg:col-span-7 lg:pb-2">
          <div className="max-w-[68ch] lg:ml-auto">
            <p className={`text-lg leading-relaxed text-foreground-muted sm:text-xl ${body}`}>{t.sub}</p>
            <p className={`mt-4 max-w-[62ch] text-sm leading-relaxed text-foreground-subtle ${body}`}>{t.context}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={t.ctaPrimaryHref} className="mkt-cta inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background hover:bg-interactive-hover">
                {t.ctaPrimary}
                <ArrowUpRight className="size-4" strokeWidth={1.75} />
              </a>
              <a href={t.ctaSecondaryHref} className="mkt-cta inline-flex items-center gap-2 rounded-full bg-surface-1 px-5 py-3 text-sm font-medium text-foreground ring-1 ring-border hover:bg-surface-2">
                {t.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-surface-0 ring-1 ring-border lg:mt-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_42%),radial-gradient(circle_at_12%_82%,color-mix(in_srgb,var(--warning)_10%,transparent),transparent_34%)]" aria-hidden="true" />
        <div className="relative px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-8">
          <ResolutionVisual lang={lang} variant="compact" className="block h-auto w-full sm:hidden" />
          <ResolutionVisual lang={lang} variant="full" className="hidden h-auto w-full sm:block" />
        </div>
      </div>
    </section>
  );
}
