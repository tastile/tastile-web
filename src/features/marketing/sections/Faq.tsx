import type { Dict, Lang } from "../landing/Page";

export function Faq({ t, lang }: { t: Dict["faq"]; lang: Lang }) {
  const isJa = lang === "ja";
  const display = isJa
    ? "font-[family-name:var(--font-zen-kaku)]"
    : "font-[family-name:var(--font-outfit)]";
  const body = isJa ? "font-[family-name:var(--font-jp)]" : "";
  const mono = "font-[family-name:var(--font-geist-mono)]";

  return (
    <section className="relative overflow-hidden py-10 lg:py-14">
      <div className="lp-read px-5 sm:px-0 relative z-10">
        <header className="max-w-3xl">
          <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
            {t.eyebrow}
          </p>
          <h2 className={`mt-3 text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-3xl text-foreground ${display}`}>{t.title}</h2>
          <p className={`mt-3 max-w-[56ch] text-base leading-relaxed text-foreground-muted ${body}`}>
            {t.intro}
          </p>
        </header>

        <div className="mt-6">
          <ol className="grid gap-x-12 lg:grid-cols-2">
            {t.items.slice(4).map((item, i) => (
              <li key={item.q} className="relative py-4">
                <div className="grid gap-3 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <div className="flex items-start gap-3">
                    <span className={`${mono} text-sm text-foreground-subtle tabular-nums`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <details className="mkt-details group">
                      <summary className="flex items-start justify-between gap-6 text-left">
                        <span
                          className={`text-lg font-semibold text-foreground lg:text-xl ${display}`}
                        >
                          {item.q}
                        </span>
                      </summary>
                      <p
                        className={`mt-4 max-w-[64ch] text-base leading-relaxed text-foreground-muted ${body}`}
                      >
                        {item.a}
                      </p>
                    </details>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
