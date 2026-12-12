import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeCapabilityMobileVisual, HomeCapabilityVisual } from "@/features/public-explanation/CapabilityVisuals";
import type { Dict, Lang } from "./LandingPage";

type CapabilityId = "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";

const CAPABILITIES: { id: CapabilityId; row: number; className: string }[] = [
  { id: "task-constraints", row: 0, className: "lg:col-span-7" },
  { id: "recurring-generation", row: 1, className: "lg:col-span-5 lg:mt-16" },
  { id: "time-placement", row: 2, className: "lg:col-span-12 lg:-mt-2" },
  { id: "execution-lifecycle", row: 3, className: "lg:col-span-5 lg:-mt-4" },
  { id: "replanning", row: 4, className: "lg:col-span-7 lg:mt-10" },
  { id: "api-clients", row: 5, className: "lg:col-span-8 lg:col-start-3 lg:-mt-2" },
];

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

      <div className="relative mt-14 grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:gap-y-4">
        <div className="pointer-events-none absolute left-1/2 top-8 bottom-8 hidden w-px bg-linear-to-b from-transparent via-foreground-subtle/30 to-transparent lg:block" aria-hidden="true" />
        {CAPABILITIES.map(({ id, row, className }) => {
          const copy = t.rows[row];
          return (
            <Link
              key={id}
              href={`/docs/features/${id}?lang=${lang}`}
              className={`group relative block overflow-hidden rounded-[1.75rem] bg-surface-0 ring-1 ring-border transition-colors hover:bg-surface-1 hover:ring-border ${className}`}
            >
              <div className="px-3 pt-4 sm:px-5 sm:pt-5">
                <HomeCapabilityVisual featureId={id} lang={lang} className="hidden h-auto w-full sm:block" />
                <HomeCapabilityMobileVisual featureId={id} lang={lang} className="block h-auto w-full sm:hidden" />
              </div>
              <div className="flex items-end justify-between gap-5 px-5 pb-5 pt-2 sm:px-6">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-[family-name:var(--font-geist-mono)] text-xs text-foreground-subtle tabular-nums">{copy.numeral}</span>
                    <h3 className={`text-lg font-semibold tracking-[-0.02em] text-foreground ${display}`}>{copy.name}</h3>
                  </div>
                  <p className={`mt-1 max-w-[54ch] text-sm leading-relaxed text-foreground-muted ${body}`}>{copy.lede}</p>
                </div>
                <span className="mb-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-foreground-muted transition-colors group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight className="size-4" strokeWidth={1.8} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
