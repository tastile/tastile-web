import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CapabilityOverviewVisual, FeatureCapabilityVisual, HomeCapabilityVisual } from "@/features/public-explanation/CapabilityVisuals";
import { ExecutionVisual } from "@/features/public-explanation/ExecutionVisual";
import { ResolutionVisual } from "@/features/public-explanation/ResolutionVisual";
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
            <Link href={hrefFor(locale, "/docs/api")} className="hover:text-foreground">
              {copy.nav.apiReference}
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
        <h1 className="whitespace-pre-line text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-6 max-w-[64ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
      </div>

      <div className="mt-10">
        <figure className="rounded-2xl bg-surface-0 px-3 py-4 sm:px-5">
          <CapabilityOverviewVisual lang={locale} variant="compact" className="block h-auto w-full sm:hidden" />
          <CapabilityOverviewVisual lang={locale} className="hidden h-auto w-full sm:block" />
          <figcaption className="px-2 py-3 text-sm text-foreground-muted">{t.causalityTitle}</figcaption>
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
          href={hrefFor(locale, "/docs/api")}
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
      className="group grid gap-4 py-5 lg:grid-cols-[0.34fr_0.48fr_0.18fr] lg:items-center"
    >
      <span className="overflow-hidden rounded-2xl bg-surface-0 px-2 py-2 ring-1 ring-border transition-colors group-hover:ring-border">
        <HomeCapabilityVisual featureId={feature.id} lang={locale} className="h-auto w-full" />
      </span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-[0.16em] text-foreground-subtle">{copy.navTitle}</span>
        <span className="mt-1 block text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
          {copy.question}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-foreground-muted">{copy.summary}</span>
      </span>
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

      <figure className="mt-10 rounded-[1.75rem] bg-surface-0 px-3 py-4 ring-1 ring-border sm:px-6 sm:py-6">
        <FeatureCapabilityVisual featureId={featureId} lang={locale} variant="compact" className="capability-detail-visual block h-auto w-full sm:hidden" />
        <FeatureCapabilityVisual featureId={featureId} lang={locale} className="capability-detail-visual hidden h-auto w-full sm:block" />
      </figure>

      <section className="mt-10 flex gap-4">
        <span className="w-0.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-foreground-subtle">{copy.common.sampleEpisode}</p>
          <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-foreground">{t.sampleCue}</p>
        </div>
      </section>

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

export function DocsSamplePage({ copy, locale }: { copy: ProductDocsCopy; locale: ProductDocsLocale }) {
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

      <div className="mt-10 space-y-8">
        <figure className="rounded-2xl bg-surface-0 px-3 py-4 sm:px-5">
          <ResolutionVisual lang={locale} variant="compact" className="block h-auto w-full sm:hidden" />
          <ResolutionVisual lang={locale} variant="full" className="hidden h-auto w-full sm:block" />
          <figcaption className="px-2 py-3 text-sm text-foreground-muted">{t.diagramCaption}</figcaption>
        </figure>
        <figure className="rounded-2xl bg-surface-0 px-3 py-4 sm:px-5">
          <ExecutionVisual lang={locale} variant="compact" className="block h-auto w-full sm:hidden" />
          <ExecutionVisual lang={locale} className="hidden h-auto w-full sm:block" />
          <figcaption className="px-2 py-3 text-sm text-foreground-muted">{t.boundary}</figcaption>
        </figure>
      </div>

      <section className="mt-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <figure className="rounded-2xl bg-surface-0 px-3 py-4 ring-1 ring-border sm:px-5 lg:col-span-7">
            <FeatureCapabilityVisual featureId="task-constraints" lang={locale} variant="compact" className="capability-detail-visual block h-auto w-full sm:hidden" />
            <FeatureCapabilityVisual featureId="task-constraints" lang={locale} className="capability-detail-visual hidden h-auto w-full sm:block" />
            <figcaption className="px-2 pt-3 text-sm text-foreground-muted">{copy.features["task-constraints"].navTitle}</figcaption>
          </figure>
          <figure className="rounded-2xl bg-surface-0 px-3 py-4 ring-1 ring-border sm:px-5 lg:col-span-5 lg:mt-12">
            <FeatureCapabilityVisual featureId="recurring-generation" lang={locale} variant="compact" className="capability-detail-visual block h-auto w-full sm:hidden" />
            <FeatureCapabilityVisual featureId="recurring-generation" lang={locale} className="capability-detail-visual hidden h-auto w-full sm:block" />
            <figcaption className="px-2 pt-3 text-sm text-foreground-muted">{copy.features["recurring-generation"].navTitle}</figcaption>
          </figure>
          <figure className="rounded-2xl bg-surface-0 px-3 py-4 ring-1 ring-border sm:px-5 lg:col-span-5">
            <FeatureCapabilityVisual featureId="execution-lifecycle" lang={locale} variant="compact" className="capability-detail-visual block h-auto w-full sm:hidden" />
            <FeatureCapabilityVisual featureId="execution-lifecycle" lang={locale} className="capability-detail-visual hidden h-auto w-full sm:block" />
            <figcaption className="px-2 pt-3 text-sm text-foreground-muted">{copy.features["execution-lifecycle"].navTitle}</figcaption>
          </figure>
          <figure className="rounded-2xl bg-surface-0 px-3 py-4 ring-1 ring-border sm:px-5 lg:col-span-7 lg:-mt-6">
            <FeatureCapabilityVisual featureId="replanning" lang={locale} variant="compact" className="capability-detail-visual block h-auto w-full sm:hidden" />
            <FeatureCapabilityVisual featureId="replanning" lang={locale} className="capability-detail-visual hidden h-auto w-full sm:block" />
            <figcaption className="px-2 pt-3 text-sm text-foreground-muted">{copy.features.replanning.navTitle}</figcaption>
          </figure>
        </div>
      </section>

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
        <div className="mt-6 grid gap-4 md:hidden">
          {FEATURES.map((feature) => {
            const featureCopy = copy.features[feature.id];
            return (
              <article key={feature.id} className="rounded-2xl bg-surface-0 p-4">
                <h3 className="text-base font-semibold text-foreground">
                  <Link href={`${featureHref(feature.id)}?lang=${locale}`} className="hover:text-primary">
                    {featureCopy.navTitle}
                  </Link>
                </h3>
                <dl className="mt-4 grid gap-3 text-sm">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.columns.meaning}</dt>
                    <dd className="mt-1 leading-relaxed text-foreground-muted">{featureCopy.summary}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.columns.web}</dt>
                    <dd className="mt-1 leading-relaxed text-foreground-muted">{featureCopy.webStatus}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.columns.api}</dt>
                    <dd className="mt-1 leading-relaxed text-foreground-muted">{featureCopy.apiStatus}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-foreground-subtle">{t.columns.evidence}</dt>
                    <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                      {feature.evidence.slice(0, 2).map((item) => (
                        <a key={item.href} href={item.href} className="text-foreground hover:text-primary">
                          {item.kind}
                        </a>
                      ))}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
        <div className="mt-6 hidden overflow-x-auto rounded-2xl md:block">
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
