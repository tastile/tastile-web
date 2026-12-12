import type { Dict, Lang } from "./LandingPage";

export function ConditionBento({ t, lang }: { t: Dict["bento"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="layout-shell py-16 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
          <h2 className={`mt-3 max-w-[13ch] text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl ${display}`}>{t.title}</h2>
        </div>
        <div className="lg:col-span-7">
          <p className={`max-w-[62ch] text-lg leading-relaxed text-foreground-muted lg:ml-auto ${body}`}>{t.intro}</p>
          <p className={`mt-3 max-w-[62ch] text-sm leading-relaxed text-foreground-subtle lg:ml-auto ${body}`}>{t.lead}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-2">
        {t.rows.map((row) => (
          <article key={row.numeral} className="grid grid-cols-[3rem_1fr] gap-4 pt-5">
            <span className="font-[family-name:var(--font-geist-mono)] text-sm text-foreground-subtle tabular-nums">{row.numeral}</span>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className={`text-lg font-semibold tracking-[-0.02em] text-foreground ${display}`}>{row.name}</h3>
                <p className={`text-sm text-foreground-subtle ${body}`}>{row.lede}</p>
              </div>
              <p className={`mt-3 max-w-[62ch] text-sm leading-relaxed text-foreground-muted ${body}`}>{row.body}</p>
              <p className={`mt-2 max-w-[62ch] text-sm leading-relaxed text-foreground-subtle ${body}`}>{row.example}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
