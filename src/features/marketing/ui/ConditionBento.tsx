import type { Dict, Lang } from "./LandingPage";

export function ConditionBento({ t, lang }: { t: Dict["bento"]; lang: Lang }) {
  const asset = lang === "ja" ? "/assets/product/constraints-declared-ja.svg" : "/assets/product/constraints-declared.svg";
  const compact = lang === "ja" ? "/assets/product/constraints-declared-compact-ja.svg" : "/assets/product/constraints-declared-compact.svg";
  const inputs = t.rows.slice(0, 4);

  return (
    <section className="layout-shell py-16 lg:py-24">
      <div className="max-w-3xl">
        <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">{t.title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-foreground-muted">{t.intro}</p>
        <p className="mt-4 text-base leading-relaxed text-foreground-subtle">{t.lead}</p>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {inputs.map((row) => (
          <div key={row.name} className="pl-5" style={{ borderLeft: "2px solid color-mix(in srgb, var(--primary) 60%, transparent)" }}>
            <h3 className="text-lg font-semibold text-foreground">{row.name}</h3>
            <p className="mt-1 text-sm font-medium text-foreground-muted">{row.lede}</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground-subtle">{row.body}</p>
          </div>
        ))}
      </div>

      <figure className="mt-12 rounded-3xl bg-surface-0 p-3 shadow-[0_20px_70px_-42px_rgba(17,18,23,0.25)] sm:p-5">
        <picture>
          <source media="(max-width: 640px)" srcSet={compact} />
          <img src={asset} alt={t.title} className="block h-auto w-full" />
        </picture>
        <figcaption className="grid gap-4 px-2 pb-2 pt-4 sm:grid-cols-2 sm:px-4">
          {inputs.slice(0, 2).map((row) => (
            <p key={row.name} className="text-sm leading-relaxed text-foreground-muted">
              <span className="font-semibold text-foreground">{t.exampleLabel}</span> {row.example}
            </p>
          ))}
        </figcaption>
      </figure>
    </section>
  );
}
