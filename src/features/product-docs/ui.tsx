import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FeatureDefinition, FeatureId, ProductDocsLocale } from "./model";
import { FEATURES, FEATURE_BY_ID } from "./model";
import type { FeatureCopy, ProductDocsCopy } from "./copy";

function hrefFor(locale: ProductDocsLocale, path: string): string {
  const localizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${localizedPath}?lang=${locale}`;
}

function featureHref(featureId: FeatureId): string {
  return `/docs/features/${featureId}`;
}

const FEATURE_GROUPS: FeatureId[][] = [
  ["task-constraints", "recurring-generation", "time-placement"],
  ["execution-lifecycle", "replanning"],
  ["api-clients"],
];

const FEATURE_ASSETS: Partial<Record<FeatureId, string>> = {
  "task-constraints": "/assets/product/constraints-declared.svg",
  "recurring-generation": "/assets/product/recurring-source.svg",
  "time-placement": "/assets/product/constraints-to-placement.svg",
  "execution-lifecycle": "/assets/product/execution-lifecycle.svg",
  replanning: "/assets/product/replanning-before-after.svg",
};

function AssetFigure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const compactSrc = src.replace(".svg", "-compact.svg");
  return (
    <figure className="rounded-2xl bg-surface-0">
      <picture>
        <source media="(max-width: 640px)" srcSet={compactSrc} />
        <img src={src} alt={alt} className="block h-auto w-full" />
      </picture>
      <figcaption className="px-5 py-3 text-sm text-foreground-muted">{caption}</figcaption>
    </figure>
  );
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
  const t = copy.index;
  return (
    <article className="layout-shell max-w-6xl py-14 lg:py-20">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
      <div className="mt-6 max-w-4xl">
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-6 max-w-[64ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
      </div>

      <div className="mt-10">
        <figure className="rounded-2xl bg-surface-0">
          <picture>
            <source
              media="(max-width: 640px)"
              srcSet={locale === "ja" ? "/assets/product/product-usecase-mobile-ja.png" : "/assets/product/product-usecase-mobile.png"}
            />
            <img
              src={locale === "ja" ? "/assets/product/product-usecase-ja.png" : "/assets/product/product-usecase.png"}
              alt={t.title}
              className="block h-auto w-full"
            />
          </picture>
          <figcaption className="px-5 py-3 text-sm text-foreground-muted">{t.sampleTitle}</figcaption>
        </figure>
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-[0.45fr_0.55fr] lg:gap-14">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.sampleTitle}</h2>
          <dl className="mt-6 space-y-4">
            {t.sampleFacts.map((fact) => (
              <div key={fact.label} className="flex gap-3">
                <span className="w-0.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                <div className="grid gap-1">
                  <dt className="text-sm font-semibold text-foreground">{fact.label}</dt>
                  <dd className="text-sm leading-relaxed text-foreground-muted">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.causalityTitle}</h2>
          <ol className="mt-6 space-y-5">
            {t.causality.map((step, index) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] gap-4">
                <span className="font-mono text-sm text-foreground-subtle">{String(index + 1).padStart(2, "0")}</span>
                <p className="text-base leading-relaxed text-foreground">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.rolesTitle}</h2>
        <div className="mt-7 grid gap-x-10 gap-y-7 md:grid-cols-2">
          {t.roles.map((role) => (
            <section key={role.label}>
              <div className="mb-4 h-px bg-surface-3" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{role.label}</p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{role.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.featureIndexTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-subtle">{t.featureIndexLead}</p>
        </div>
        <div className="mt-9 space-y-12">
          {FEATURE_GROUPS.map((featureIds, groupIndex) => {
            const group = t.groups[groupIndex];
            return (
              <section key={group.title}>
                <div className="grid gap-2 pb-4 lg:grid-cols-[0.35fr_0.65fr]">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{group.title}</h3>
                  <p className="text-base text-foreground-muted">{group.question}</p>
                </div>
                <div className="h-px bg-surface-3" aria-hidden="true" />
                <div>
                  {featureIds.map((featureId, featureIndex) => (
                    <div key={featureId}>
                      {featureIndex > 0 ? <div className="h-px bg-surface-2" aria-hidden="true" /> : null}
                      <FeatureIndexRow
                        feature={FEATURE_BY_ID[featureId]}
                        copy={copy.features[featureId]}
                        locale={locale}
                        readLabel={copy.common.readFeature}
                      />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="mt-16 grid gap-4 md:grid-cols-3">
        <Link
          href={hrefFor(locale, "/docs/sample")}
          className="rounded-2xl bg-foreground px-5 py-4 text-sm font-medium text-background hover:bg-interactive-hover"
        >
          {t.sampleCta}
        </Link>
        <Link
          href={hrefFor(locale, "/docs/availability")}
          className="rounded-2xl bg-surface-0 px-5 py-4 text-sm font-medium text-foreground hover:bg-surface-2"
        >
          {t.availabilityCta}
        </Link>
        <Link
          href="/docs/api"
          className="rounded-2xl bg-surface-0 px-5 py-4 text-sm font-medium text-foreground hover:bg-surface-2"
        >
          {t.apiCta}
        </Link>
      </section>
      <p className="mt-6 max-w-[68ch] text-sm leading-relaxed text-foreground-subtle">{t.evidenceNote}</p>
    </article>
  );
}

function FeatureIndexRow({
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
      className="group grid gap-3 py-5 lg:grid-cols-[0.32fr_0.48fr_0.2fr] lg:items-baseline"
    >
      <span>
        <span className="block text-xs font-medium uppercase tracking-[0.16em] text-foreground-subtle">{copy.navTitle}</span>
        <span className="mt-1 block text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {copy.question}
        </span>
      </span>
      <span className="text-sm leading-relaxed text-foreground-muted">{copy.summary}</span>
      <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-primary lg:justify-self-end">
        {readLabel}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>
    </Link>
  );
}

function RoleList({ label, items }: { label: string; items: string[] }) {
  return (
    <section>
      <div className="mb-4 h-px bg-surface-3" aria-hidden="true" />
      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground-subtle">{label}</h3>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-foreground-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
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
  const asset = FEATURE_ASSETS[featureId];
  return (
    <article className="layout-shell max-w-5xl py-12 lg:py-16">
      <Link href={hrefFor(locale, "/docs")} className="text-sm text-foreground-muted hover:text-foreground">
        ← {copy.common.backToDocs}
      </Link>
      <div className="mt-8 max-w-4xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-foreground-subtle">{t.navTitle}</p>
        <h1 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl">
          {t.question}
        </h1>
        <p className="mt-5 max-w-[64ch] text-xl font-medium leading-relaxed text-foreground">{t.title}</p>
        <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-foreground-muted">{t.summary}</p>
      </div>

      <section className="mt-10 flex gap-4">
        <span className="w-0.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.sampleEpisode}</p>
          <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-foreground">{t.sampleCue}</p>
        </div>
      </section>

      {asset ? (
        <div className="mt-10">
          <AssetFigure src={asset} alt={t.imageAlt} caption={copy.common.specificationModel} />
        </div>
      ) : null}

      <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <RoleList label={copy.common.declareLabel} items={t.declared} />
        <RoleList label={copy.common.systemLabel} items={t.systemDoes} />
        <RoleList label={copy.common.humanLabel} items={t.humanChooses} />
        <RoleList label={copy.common.protectedLabel} items={t.protectedItems} />
      </div>

      <section className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.operationsTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted">
            {t.operations.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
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
        </div>
      </section>

      <section className="mt-12 pt-8">
        <div className="mb-8 h-px bg-surface-3" aria-hidden="true" />
        <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{copy.common.evidence}</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground-muted">{t.verification}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.webClient}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t.webStatus}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.apiClient}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t.apiStatus}</p>
              </div>
            </div>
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
        </div>
      </section>
    </article>
  );
}

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

const DAY_START = minutes("06:00");
const DAY_END = minutes("24:00");
const DAYS = ["Wed", "Thu", "Fri", "Sat"] as const;

function percentInDay(time: string): number {
  return ((minutes(time) - DAY_START) / (DAY_END - DAY_START)) * 100;
}

function spanStyle(start: string, end: string): React.CSSProperties {
  return {
    left: `${percentInDay(start)}%`,
    width: `${percentInDay(end) - percentInDay(start)}%`,
  };
}

function VerticalBlock({
  start,
  end,
  className,
  label,
  outline = false,
  inset = "inset-x-2",
}: {
  start: string;
  end: string;
  className: string;
  label?: string;
  outline?: boolean;
  inset?: string;
}) {
  return (
    <span
      className={`absolute ${inset} flex items-start justify-center overflow-hidden rounded-lg px-1 pt-1 text-[10px] font-semibold leading-none ${className}`}
      style={{
        top: `${percentInDay(start)}%`,
        height: `${percentInDay(end) - percentInDay(start)}%`,
        ...(outline ? { border: "1.5px dashed currentColor", background: "transparent" } : null),
      }}
    >
      {label ? <span className="truncate">{label}</span> : null}
    </span>
  );
}

function ScenarioDay({
  label,
  children,
  caption,
  highlight = false,
}: {
  label: string;
  children: React.ReactNode;
  caption: string;
  highlight?: boolean;
}) {
  return (
    <div className="min-w-0">
      <p className={`mb-2 text-center text-xs font-semibold uppercase tracking-[0.14em] ${highlight ? "text-primary" : "text-foreground-subtle"}`}>{label}</p>
      <div className={`relative h-96 overflow-hidden rounded-2xl ${highlight ? "bg-primary/6 ring-1 ring-primary/20" : "bg-surface-1 ring-1 ring-foreground/5"}`}>
        {children}
      </div>
      <p className="mt-2 min-h-10 text-center text-xs leading-relaxed text-foreground-muted">{caption}</p>
    </div>
  );
}

function LifeStructureDiagram({ copy }: { copy: ProductDocsCopy }) {
  const t = copy.sample;
  const report = t.facts[0]?.label ?? "Course report";
  const errands = t.facts[1]?.label ?? "Errands";
  const practice = t.facts[2]?.label ?? "Language review";
  const protectedLabel = copy.sample.timeLegend.fixed;
  const movableLabel = copy.sample.timeLegend.movable;
  const actualLabel = copy.sample.timeLegend.actual;

  return (
    <figure className="rounded-2xl bg-surface-0 p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" role="img" aria-label={t.imageAlt}>
        <ScenarioDay label="Wed" caption={`${report} · 19:00–20:00 inside the evening window`}>
          <VerticalBlock start="06:00" end="07:00" className="bg-surface-3/80 text-foreground-muted" label="sleep" />
          <VerticalBlock start="08:10" end="08:50" className="bg-foreground/65 text-background" />
          <VerticalBlock start="09:00" end="17:00" className="bg-foreground/14 text-foreground" label="work" />
          <VerticalBlock start="19:00" end="22:00" className="text-primary" outline />
          <VerticalBlock start="19:00" end="20:00" className="bg-primary text-white" label="report" inset="inset-x-5" />
          <VerticalBlock start="23:30" end="24:00" className="bg-surface-3/80 text-foreground-muted" />
        </ScenarioDay>
        <ScenarioDay label="Thu" caption={`${practice} 07:10–07:40 · ${report} planned 19:00–20:15, observed 19:12–20:32`} highlight>
          <VerticalBlock start="06:00" end="07:00" className="bg-surface-3/80 text-foreground-muted" label="sleep" />
          <VerticalBlock start="07:10" end="07:40" className="bg-success text-white" />
          <VerticalBlock start="08:10" end="08:50" className="bg-foreground/65 text-background" />
          <VerticalBlock start="09:00" end="17:00" className="bg-foreground/14 text-foreground" label="work" />
          <VerticalBlock start="19:00" end="22:00" className="text-primary" outline />
          <VerticalBlock start="19:00" end="20:15" className="text-primary" label="planned" outline inset="inset-x-4" />
          <VerticalBlock start="19:12" end="19:35" className="bg-warning text-black" inset="inset-x-7" />
          <VerticalBlock start="19:35" end="19:45" className="text-warning" outline inset="inset-x-7" />
          <VerticalBlock start="19:45" end="20:32" className="bg-warning text-black" label="actual" inset="inset-x-7" />
          <VerticalBlock start="23:30" end="24:00" className="bg-surface-3/80 text-foreground-muted" />
        </ScenarioDay>
        <ScenarioDay label="Fri" caption={`${report} · adjusted to 19:00–20:30 before the 23:59 deadline`}>
          <VerticalBlock start="06:00" end="07:00" className="bg-surface-3/80 text-foreground-muted" label="sleep" />
          <VerticalBlock start="08:10" end="08:50" className="bg-foreground/65 text-background" />
          <VerticalBlock start="09:00" end="17:00" className="bg-foreground/14 text-foreground" label="work" />
          <VerticalBlock start="19:00" end="22:00" className="text-primary" outline />
          <VerticalBlock start="19:00" end="20:30" className="bg-primary text-white" label="report" inset="inset-x-5" />
          <VerticalBlock start="23:30" end="24:00" className="bg-surface-3/80 text-foreground-muted" />
        </ScenarioDay>
        <ScenarioDay label="Sat" caption={`${errands} · blocked before 12:00; the trade-off remains human`}>
          <VerticalBlock start="06:00" end="07:00" className="bg-surface-3/80 text-foreground-muted" label="sleep" />
          <VerticalBlock start="10:00" end="10:45" className="text-danger" label="blocked" outline />
        </ScenarioDay>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-foreground-muted">
        <span><strong className="text-foreground">{protectedLabel}:</strong> work, commute, sleep</span>
        <span><strong className="text-foreground">{movableLabel}:</strong> report sessions, language review, evening windows</span>
        <span><strong className="text-foreground">{actualLabel}:</strong> start, pause, resume, finish remain distinct</span>
      </div>
      <figcaption className="mt-4 text-sm text-foreground-muted">{t.diagramCaption}</figcaption>
    </figure>
  );
}

export function DocsSamplePage({ copy }: { copy: ProductDocsCopy }) {
  const t = copy.sample;
  return (
    <article className="layout-shell max-w-5xl py-12 lg:py-16">
      <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">{t.title}</h1>
      <p className="mt-5 max-w-[66ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.factsTitle}</h2>
        <dl className="mt-5 grid gap-4 md:grid-cols-2">
          {t.facts.map((fact) => (
            <div key={fact.label} className="flex gap-3">
              <span className="w-0.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold text-foreground">{fact.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground-muted">{fact.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-10">
        <LifeStructureDiagram copy={copy} />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">{t.momentsTitle}</h2>
        <ol className="mt-7 space-y-7">
          {t.moments.map((moment) => (
            <li key={`${moment.time}-${moment.title}`} className="relative grid gap-2 pl-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <span className="absolute inset-y-0 left-0 w-px bg-surface-3" aria-hidden="true" />
              <p className="font-mono text-sm text-foreground-subtle">{moment.time}</p>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{moment.title}</h3>
                <p className="mt-1 max-w-[64ch] text-sm leading-relaxed text-foreground-muted">{moment.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.invariantTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-muted">
            {t.invariants.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-surface-0 p-5">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{t.boundaryTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{t.boundary}</p>
        </div>
      </section>
    </article>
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
