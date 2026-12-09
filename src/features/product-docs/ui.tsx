import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FeatureDefinition, FeatureId, ProductDocsLocale } from "./model";
import { FEATURES, FEATURE_BY_ID, SHARED_SAMPLE } from "./model";
import type { FeatureCopy, ProductDocsCopy } from "./copy";

function hrefFor(locale: ProductDocsLocale, path: string): string {
  const localizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${localizedPath}?lang=${locale}`;
}

function featureHref(featureId: FeatureId): string {
  return `/docs/features/${featureId}`;
}

function StatusPill({ children, tone = "neutral" }: { children: string; tone?: "neutral" | "boundary" }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tone === "boundary" ? "bg-warning/10 text-foreground" : "bg-surface-2 text-foreground-muted",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export function ProductDocsShell({
  children,
  locale,
  copy,
  header,
  footer,
}: {
  children: React.ReactNode;
  locale: ProductDocsLocale;
  copy: ProductDocsCopy;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div
      className={[
        "min-h-dvh bg-background text-foreground flex flex-col",
        locale === "ja" ? "font-[family-name:var(--font-jp)]" : "",
      ].join(" ")}
    >
      {header}
      <main className="flex-1">
        <div className="bg-surface-0/70">
          <nav className="layout-shell flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-sm text-foreground-muted">
            <Link href={hrefFor(locale, "/docs")} className="font-medium text-foreground hover:text-primary">
              {copy.nav.docs}
            </Link>
            <Link href={hrefFor(locale, "/docs/sample")} className="hover:text-foreground">
              {copy.nav.sample}
            </Link>
            <Link href={hrefFor(locale, "/docs/availability")} className="hover:text-foreground">
              {copy.nav.availability}
            </Link>
            <Link href="/docs/api" className="inline-flex items-center gap-1 hover:text-foreground">
              {copy.nav.apiReference}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </nav>
        </div>
        {children}
      </main>
      {footer}
    </div>
  );
}

export function DocsIndexPage({ copy, locale }: { copy: ProductDocsCopy; locale: ProductDocsLocale }) {
  return (
    <article className="layout-shell max-w-6xl py-14 lg:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-foreground-muted">{copy.index.eyebrow}</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <h1 className="max-w-[15ch] text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {copy.index.title}
          </h1>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-foreground-muted">{copy.index.lead}</p>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
          <p className="text-sm font-medium text-foreground">{copy.index.differenceTitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{copy.index.difference}</p>
        </div>
      </div>

      <section className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{copy.index.flowTitle}</h2>
        <ol className="grid gap-3">
          {copy.index.flowSteps.map((step, index) => (
            <li key={step} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 pb-3">
              <span className="font-mono text-sm text-foreground-subtle">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-base leading-relaxed text-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{copy.index.featureIndexTitle}</h2>
          <p className="max-w-[62ch] text-sm leading-relaxed text-foreground-subtle">{copy.index.evidenceNote}</p>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} copy={copy.features[feature.id]} locale={locale} readLabel={copy.common.readFeature} />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-4 md:grid-cols-3">
        <Link
          href={hrefFor(locale, "/docs/sample")}
          className="rounded-2xl bg-foreground px-5 py-4 text-sm font-medium text-background hover:bg-interactive-hover"
        >
          {copy.index.sampleCta}
        </Link>
        <Link
          href={hrefFor(locale, "/docs/availability")}
          className="rounded-2xl bg-surface-0 px-5 py-4 text-sm font-medium text-foreground hover:bg-surface-2"
        >
          {copy.index.availabilityCta}
        </Link>
        <Link
          href="/docs/api"
          className="rounded-2xl bg-surface-0 px-5 py-4 text-sm font-medium text-foreground hover:bg-surface-2"
        >
          {copy.index.apiCta}
        </Link>
      </section>
    </article>
  );
}

function FeatureCard({
  feature,
  copy,
  locale,
  readLabel,
}: {
  feature: FeatureDefinition;
  copy: FeatureCopy;
  locale: ProductDocsLocale;
  readLabel: string;
}) {
  return (
    <Link
      href={`${featureHref(feature.id)}?lang=${locale}`}
      className="group flex min-h-56 flex-col bg-surface-0 p-5 hover:bg-surface-2/60"
    >
      <span className="font-mono text-xs text-foreground-subtle">{String(feature.order).padStart(2, "0")}</span>
      <span className="mt-4 text-xl font-semibold tracking-[-0.02em] text-foreground">{copy.navTitle}</span>
      <span className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">{copy.summary}</span>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-primary">
        {readLabel}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function FeaturePage({
  featureId,
  copy,
  locale,
}: {
  featureId: FeatureId;
  copy: ProductDocsCopy;
  locale: ProductDocsLocale;
}) {
  const feature = FEATURE_BY_ID[featureId];
  const t = copy.features[featureId];
  return (
    <article className="layout-shell max-w-5xl py-12 lg:py-16">
      <Link href={hrefFor(locale, "/docs")} className="text-sm text-foreground-muted hover:text-foreground">
        ← {copy.common.backToDocs}
      </Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
        <div>
          <p className="font-mono text-sm text-foreground-subtle">{String(feature.order).padStart(2, "0")}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-foreground-muted">{t.summary}</p>
        </div>
        <aside className="rounded-2xl bg-surface-0 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.webClient}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t.webStatus}</p>
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.apiClient}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t.apiStatus}</p>
        </aside>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.inputTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted">
            {t.inputs.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.resultTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground-muted">{t.result}</p>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.operationsTitle}</h2>
        <div className="mt-4 grid gap-3">
          {t.operations.map((item) => (
            <p key={item} className="pl-4 text-sm leading-relaxed text-foreground-muted">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl bg-surface-0 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="boundary">{copy.common.boundary}</StatusPill>
          <StatusPill>{copy.common.specificationModel}</StatusPill>
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-foreground">{t.limitsTitle}</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted">
          {t.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{copy.common.evidence}</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground-muted">{t.verification}</p>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
          <p className="text-sm font-medium text-foreground">API</p>
          <ul className="mt-3 space-y-2 font-mono text-xs text-foreground-muted">
            {feature.apiSurfaces.map((surface) => (
              <li key={surface}>{surface}</li>
            ))}
          </ul>
          <ul className="mt-5 space-y-3">
            {feature.evidence.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex items-center gap-1 text-sm text-foreground hover:text-primary">
                  {item.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}

function SampleDiagram({ caption }: { caption: string }) {
  const rows = [
    { time: "07:00", label: SHARED_SAMPLE.recurring.title, span: "07:00–07:30", x: 70, width: 34, tone: "var(--primary)" },
    { time: "10:00", label: SHARED_SAMPLE.disruption.title, span: "10:20–11:10", x: 225, width: 58, tone: "var(--warning)" },
    { time: "11:30", label: SHARED_SAMPLE.deadlineTask.title, span: "11:30–13:00", x: 315, width: 96, tone: "var(--success)" },
    { time: "13:00", label: SHARED_SAMPLE.fixedEvent.title, span: "13:00–14:00", x: 420, width: 72, tone: "var(--foreground-subtle)" },
  ];
  return (
    <figure className="overflow-hidden rounded-2xl bg-surface-0">
      <svg viewBox="0 0 760 330" role="img" aria-label={caption} className="block h-auto w-full">
        <rect width="760" height="330" fill="var(--surface-0)" />
        <text x="32" y="42" fill="var(--foreground)" fontSize="18" fontWeight="650">Shared sample day</text>
        <text x="32" y="66" fill="var(--foreground-subtle)" fontSize="12">Specification model · not production telemetry</text>
        {["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"].map((tick, index) => {
          const x = 80 + index * 112;
          return (
            <g key={tick}>
              <line x1={x} x2={x} y1="98" y2="278" stroke="var(--border)" strokeDasharray="3 5" />
              <text x={x - 18} y="300" fill="var(--foreground-subtle)" fontSize="11" fontFamily="monospace">{tick}</text>
            </g>
          );
        })}
        {rows.map((row, index) => {
          const y = 104 + index * 43;
          return (
            <g key={row.label}>
              <text x="32" y={y + 19} fill="var(--foreground-muted)" fontSize="12">{row.time}</text>
              <rect x={row.x} y={y} width={row.width} height="28" rx="8" fill={row.tone} opacity="0.16" />
              <rect x={row.x} y={y} width="4" height="28" rx="2" fill={row.tone} />
              <text x={row.x + 12} y={y + 18} fill="var(--foreground)" fontSize="12" fontWeight="600">{row.label}</text>
              <text x={row.x + row.width + 8} y={y + 18} fill="var(--foreground-subtle)" fontSize="11" fontFamily="monospace">{row.span}</text>
            </g>
          );
        })}
        <path d="M 570 116 C 610 116, 600 166, 640 166" fill="none" stroke="var(--primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="var(--primary)" />
          </marker>
        </defs>
        <text x="586" y="105" fill="var(--foreground-muted)" fontSize="12">slip / reflow</text>
      </svg>
      <figcaption className="px-5 py-3 text-sm text-foreground-muted">{caption}</figcaption>
    </figure>
  );
}

export function DocsSamplePage({ copy }: { copy: ProductDocsCopy }) {
  const t = copy.sample;
  return (
    <article className="layout-shell max-w-5xl py-12 lg:py-16">
      <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-[66ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
      <div className="mt-10">
        <SampleDiagram caption={t.diagramCaption} />
      </div>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <DocList title={t.inputTitle} items={t.inputs} />
        <DocList title={t.interpretationTitle} items={t.interpretation} />
      </div>
      <div className="mt-10">
        <DocList title={t.resultTitle} items={t.result} />
      </div>
      <section className="mt-10 rounded-2xl bg-surface-0 p-5">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.boundaryTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{t.boundary}</p>
      </section>
    </article>
  );
}

function DocList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DocsAvailabilityPage({ copy, locale }: { copy: ProductDocsCopy; locale: ProductDocsLocale }) {
  const t = copy.availability;
  return (
    <article className="layout-shell max-w-6xl py-12 lg:py-16">
      <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.matrixTitle}</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[56rem] border-collapse bg-surface-0 text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-[0.14em] text-foreground-subtle">
                <th className="px-4 py-3 font-medium">{t.columns.feature}</th>
                <th className="px-4 py-3 font-medium">{t.columns.meaning}</th>
                <th className="px-4 py-3 font-medium">{t.columns.web}</th>
                <th className="px-4 py-3 font-medium">{t.columns.api}</th>
                <th className="px-4 py-3 font-medium">{t.columns.evidence}</th>
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((feature) => {
                const featureCopy = copy.features[feature.id];
                return (
                  <tr key={feature.id} className="align-top">
                    <th className="px-4 py-4 font-medium text-foreground">
                      <Link href={`${featureHref(feature.id)}?lang=${locale}`} className="hover:text-primary">
                        {featureCopy.navTitle}
                      </Link>
                    </th>
                    <td className="max-w-64 px-4 py-4 text-foreground-muted">{featureCopy.summary}</td>
                    <td className="max-w-64 px-4 py-4 text-foreground-muted">{featureCopy.webStatus}</td>
                    <td className="max-w-64 px-4 py-4 text-foreground-muted">{featureCopy.apiStatus}</td>
                    <td className="px-4 py-4">
                      <ul className="space-y-2">
                        {feature.evidence.slice(0, 2).map((item) => (
                          <li key={item.href}>
                            <a href={item.href} className="text-foreground hover:text-primary">
                              {item.kind}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.publicTitle}</h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-foreground-muted">
            {t.publicItems.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl bg-surface-0 p-5">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.maintenanceTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{t.maintenanceBody}</p>
          <a
            href="https://github.com/tastile/tastile-web/blob/release-1-1-0/docs/product-docs-maintenance.md"
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary"
          >
            {t.maintenanceLink}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </aside>
      </section>
    </article>
  );
}
