import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureCapabilityVisual, HomeCapabilityVisual } from "@/features/public-explanation/CapabilityVisuals";
import type { Dict, Lang } from "./LandingPage";

type CapabilityId = "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";

const STAGES: { id: CapabilityId; row: number; width: string; emphasis?: boolean }[] = [
  { id: "task-constraints", row: 0, width: "w-[78vw] sm:w-[34rem] lg:w-[31rem]" },
  { id: "recurring-generation", row: 1, width: "w-[76vw] sm:w-[30rem] lg:w-[28rem]" },
  { id: "time-placement", row: 2, width: "w-[92vw] sm:w-[58rem] lg:w-[66rem]", emphasis: true },
  { id: "execution-lifecycle", row: 3, width: "w-[78vw] sm:w-[32rem] lg:w-[31rem]" },
  { id: "replanning", row: 4, width: "w-[80vw] sm:w-[34rem] lg:w-[33rem]" },
  { id: "api-clients", row: 5, width: "w-[84vw] sm:w-[40rem] lg:w-[44rem]" },
];

export function CapabilityJourney({ t, lang }: { t: Dict["bento"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section aria-labelledby="capability-journey-title" className="relative overflow-hidden py-16 lg:py-24">
      <div className="lp-read px-5 sm:px-0">
        <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
        <h2 id="capability-journey-title" className={`mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl ${display}`}>{t.title}</h2>
        <p className={`mt-5 text-lg leading-relaxed text-foreground-muted ${body}`}>{t.intro}</p>
      </div>

      <div className="lp-shell mt-12 px-5 sm:px-0">
        <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-14">
          <p className={`max-w-[34rem] text-sm leading-7 text-foreground-muted ${body}`}>{t.lead}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {STAGES.slice(0, 2).map(({ id, row }) => (
              <Link key={id} href={`/docs/features/${id}?lang=${lang}`} className="group block">
                <HomeCapabilityVisual featureId={id} lang={lang} className="h-auto w-full max-w-[26rem]" />
                <span className={`mt-3 flex items-center gap-2 text-sm font-semibold text-foreground ${display}`}>
                  {t.rows[row].name}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
                </span>
                <span className={`mt-1 block text-sm leading-relaxed text-foreground-muted ${body}`}>{t.rows[row].lede}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="lp-full-bleed mt-14 lg:mt-20" aria-label={t.axisLabel}>
        <div className="mb-3 flex justify-end gap-2 pr-5 sm:pr-8 lg:pr-[max(2rem,calc((100vw-60rem)/2))]">
          <button type="button" data-journey-prev aria-label={lang === "ja" ? "前の能力へ" : "Previous capability"} className="inline-flex size-10 items-center justify-center rounded-full bg-background/85 text-foreground ring-1 ring-border backdrop-blur transition-colors hover:bg-surface-1">
            <ArrowRight className="size-4 rotate-180" strokeWidth={1.8} />
          </button>
          <button type="button" data-journey-next aria-label={lang === "ja" ? "次の能力へ" : "Next capability"} className="inline-flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-interactive-hover">
            <ArrowRight className="size-4" strokeWidth={1.8} />
          </button>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener("click",function(event){var button=event.target.closest("[data-journey-prev],[data-journey-next]");if(!button)return;var rail=document.querySelector(".lp-journey-rail");if(!rail)return;var direction=button.hasAttribute("data-journey-prev")?-1:1;rail.scrollBy({left:direction*rail.clientWidth*0.72,behavior:"smooth"});});`,
          }}
        />
        <div className="lp-journey-rail overflow-x-auto pb-8 pt-2 lg:pb-12" tabIndex={0}>
          <div className="flex w-max items-center gap-8 px-5 sm:gap-12 lg:gap-16">
            {STAGES.map(({ id, row, width, emphasis }, index) => {
              const copy = t.rows[row];
              return (
                <article id={`lp-stage-${id}`} key={id} className={`${width} shrink-0 ${index === 0 ? "lp-rail-start" : ""} ${index === STAGES.length - 1 ? "lp-rail-end" : ""}`}>
                  <div className="mb-4 flex items-baseline gap-3 px-1">
                    <span className="font-[family-name:var(--font-geist-mono)] text-xs text-foreground-subtle tabular-nums">{copy.numeral}</span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                    <span className={`text-caption uppercase tracking-[0.16em] text-foreground-subtle ${display}`}>{copy.lede}</span>
                  </div>
                  <div className={emphasis ? "lg:-mx-8" : ""}>
                    {emphasis ? (
                      <>
                        <FeatureCapabilityVisual featureId={id} lang={lang} variant="compact" className="block h-auto w-full sm:hidden" />
                        <FeatureCapabilityVisual featureId={id} lang={lang} variant="full" className="hidden h-auto w-full sm:block" />
                      </>
                    ) : (
                      <FeatureCapabilityVisual featureId={id} lang={lang} variant="compact" className="h-auto w-full" />
                    )}
                    <div className={`mt-4 max-w-[42rem] ${emphasis ? "px-5 lg:px-8" : "px-1"}`}>
                      <h3 className={`text-xl font-semibold tracking-[-0.025em] text-foreground ${display}`}>{copy.name}</h3>
                      <p className={`mt-2 text-sm leading-relaxed text-foreground-muted ${body}`}>{copy.example}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <Link href={`/docs/features/${id}?lang=${lang}`} className={`text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground ${display}`}>
                          {lang === "ja" ? "詳細を読む" : "Read details"}
                        </Link>
                        {index < STAGES.length - 1 ? (
                          <button
                            type="button"
                            data-journey-next
                            aria-label={lang === "ja" ? "次の段階へ" : "Go to the next stage"}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-3 text-sm font-medium text-background transition-colors hover:bg-interactive-hover"
                          >
                            {lang === "ja" ? "次へ" : "Next"}
                            <ArrowRight className="size-4" strokeWidth={1.8} />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
