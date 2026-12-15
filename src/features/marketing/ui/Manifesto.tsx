import type { Dict, Lang } from "./LandingPage";
import { ExecutionVisual } from "@/features/public-explanation/ExecutionVisual";

export function Manifesto({ t, lang }: { t: Dict["manifesto"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="bg-surface-0 py-16 lg:py-28">
      <div className="lp-wide px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
            <h2 className={`mt-3 text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-[2.75rem] ${display}`}>
              <span className="block">{t.title[0]}</span>
              <span className="block text-primary">{t.title[1]}</span>
            </h2>
            <p className={`mt-6 max-w-[48ch] text-base leading-relaxed text-foreground-muted ${body}`}>{t.lead}</p>
            <div className="mt-8 flex gap-4">
              <span className="w-0.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
              <div>
                <p className={`text-sm font-semibold text-foreground ${display}`}>{t.rightHeadline}</p>
                <p className={`mt-2 text-sm leading-relaxed text-foreground-subtle ${body}`}>{t.rightSubtext}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-[1.75rem] bg-background p-3 ring-1 ring-border sm:p-5 lg:p-7">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 px-1">
                <div>
                  <h3 className={`text-xl font-semibold tracking-[-0.025em] text-foreground ${display}`}>{t.timelineTitle}</h3>
                  <p className={`mt-1 text-sm text-foreground-subtle ${body}`}>{t.timelineSubtitle}</p>
                </div>
                <p className="text-caption font-medium uppercase tracking-[0.18em] text-foreground-subtle">{t.timelineKindLabel}</p>
              </div>
              <ExecutionVisual lang={lang} variant="compact" className="block h-auto w-full sm:hidden" />
              <ExecutionVisual lang={lang} className="hidden h-auto w-full sm:block" />
            </div>
          </div>
        </div>

        <div className="mt-12 h-px bg-border" aria-hidden="true" />
        <div className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-3">
          {t.timeline.filter((_, index) => index === 1 || index === 4 || index === 6).map((item) => (
            <article key={`${item.time}-${item.title}`}>
              <p className="font-[family-name:var(--font-geist-mono)] text-sm text-foreground-subtle tabular-nums">{item.time}</p>
              <h3 className={`mt-2 text-lg font-semibold tracking-[-0.02em] text-foreground ${display}`}>{item.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed text-foreground-muted ${body}`}>{item.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
