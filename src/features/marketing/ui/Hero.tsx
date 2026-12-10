import { ArrowUpRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";
import { UseCaseVisual } from "./UseCaseVisual";

export function Hero({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="layout-shell pb-14 pt-7 lg:pb-18 lg:pt-10">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,0.62fr)_minmax(18rem,0.38fr)] lg:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            {t.badge}
          </p>
          <h1 className={`mt-4 max-w-none text-[2.15rem] font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-5xl ${display}`}>
            <span className="block">{t.title[0]}</span>
            <span className="block">{t.title[1]}</span>
          </h1>
        </div>
        <div className="lg:pb-1">
          <p className={`max-w-[42ch] text-base leading-relaxed text-foreground-muted sm:text-lg ${body}`}>{t.sub}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={t.ctaPrimaryHref} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background hover:bg-interactive-hover">
              {t.ctaPrimary}
              <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </a>
            <a href={t.ctaSecondaryHref} className="inline-flex items-center gap-2 rounded-full bg-surface-0 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-2">
              {t.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 lg:mt-10">
        <UseCaseVisual lang={lang} />
      </div>
    </section>
  );
}
