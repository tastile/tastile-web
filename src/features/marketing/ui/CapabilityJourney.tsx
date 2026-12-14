import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";

type CapabilityId = "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";
const IDS: CapabilityId[] = ["task-constraints", "recurring-generation", "time-placement", "execution-lifecycle", "replanning", "api-clients"];



function IntegratedVisual({ c }: { c: Dict["bento"]["journey"] }) {
  const blue = "var(--primary)"; const mint = "#15936f"; const amber = "#c47b11"; const red = "var(--danger)"; const line = "var(--border)"; const muted = "var(--foreground-muted)"; const surface = "var(--surface-0)";
  const T = ({ x, y, children, fill = muted, size = 18, weight = 700, anchor = "start" }: { x: number | string; y: number | string; children: React.ReactNode; fill?: string; size?: number | string; weight?: number | string; anchor?: "start" | "middle" | "end" | "inherit" }) => <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>;
  return (
    <svg className="block h-auto w-full" viewBox="0 0 3300 620" role="img" aria-label={c.scenario}>
      <path d="M 100 292 H 3200" stroke={line} strokeWidth={4} strokeLinecap="round" />
      <path d="M 100 292 H 3200" stroke={blue} strokeWidth={4} strokeDasharray="1 18" strokeLinecap="round" opacity=".7" />
      {/* declaration */}
      <g transform="translate(-45 0)">
      {[0,1,2,3].map(i=><rect key={i} x={100+(i%2)*190} y={70+Math.floor(i/2)*58} width="170" height="42" rx="18" fill={surface} stroke={[blue,mint,amber,red][i]} strokeWidth={2} />)}
        <T x="185" y="97" anchor="middle" fill={blue}>30m</T><T x="375" y="97" anchor="middle" fill={mint}>Tue/Thu</T><T x="185" y="155" anchor="middle" fill={amber}>term</T><T x="375" y="155" anchor="middle" fill={red}>priority</T>
        <path d="M 285 182 C 285 225, 285 230, 285 250" stroke={blue} strokeWidth={3} fill="none" markerEnd="url(#arr)" />
        <rect x="155" y="245" width="260" height="92" rx="34" fill="color-mix(in srgb,var(--primary) 12%,var(--surface-0))" stroke={blue} strokeWidth={3} />
        <T x="285" y="284" anchor="middle" fill={blue} size="22" weight={850}>{c.declaration}</T><T x="285" y="317" anchor="middle" size="17">{c.recurrence}</T>
        </g>
      {/* generation */}
      <rect x="610" y="245" width="240" height="92" rx="34" fill="color-mix(in srgb,#15936f 13%,var(--surface-0))" stroke={mint} strokeWidth={3} />
      <T x="730" y="291" anchor="middle" fill={mint} size="22" weight={850}>{c.recurrence}</T>
      {[0,1,2,3].map(i=><g key={i}><path d={`M 730 337 C 730 390, ${650+i*80} 390, ${650+i*80} 430`} stroke={i===3?line:mint} strokeWidth={3} fill="none" strokeDasharray={i===3?"6 8":"0"} /><circle cx={650+i*80} cy="462" r="27" fill={i===3?"transparent":mint} stroke={mint} strokeWidth={3} strokeDasharray={i===3?"5 5":"0"} /><T x={650+i*80} y="469" anchor="middle" fill={i===3?muted:"white"} size="15">{i%2?"Thu":"Tue"}</T></g>)}
      <T x="730" y="535" anchor="middle" fill={mint}>{c.generate}</T>
      {/* placement */}
      <T x="1120" y="95" fill={muted}>{c.fixed}</T><rect x="1120" y="120" width="520" height="210" rx="28" fill={surface} stroke={line} strokeWidth={2} />
      <rect x="1150" y="170" width="120" height="70" rx="15" fill="url(#hatch)" stroke={line} />
      <rect x="1300" y="170" width="95" height="70" rx="15" fill={mint} /><rect x="1435" y="170" width="95" height="70" rx="15" fill={mint} />
      <T x="1347" y="211" anchor="middle" fill="white">30</T><T x="1482" y="211" anchor="middle" fill="white">30</T>
      <rect x="1150" y="265" width="380" height="34" rx="13" fill="transparent" stroke={blue} strokeWidth={2} strokeDasharray="7 7" /><T x="1380" y="358" anchor="middle" fill={blue}>{c.placed}</T>
      {/* execution */}
      <rect x="1780" y="165" width="165" height="72" rx="16" fill={mint} /><rect x="1945" y="165" width="62" height="72" rx="14" fill="color-mix(in srgb,var(--warning) 24%,var(--surface-0))" stroke={amber} strokeWidth={2} /><rect x="2007" y="165" width="180" height="72" rx="16" fill={mint} opacity=".9" />
      <T x="1862" y="209" anchor="middle" fill="white">11</T><T x="1976" y="209" anchor="middle" fill={amber} size="15">{c.pause}</T><T x="2097" y="209" anchor="middle" fill="white">12</T>
      <rect x="1780" y="285" width="245" height="70" rx="22" fill="color-mix(in srgb,var(--primary) 12%,var(--surface-0))" stroke={blue} strokeWidth={2} /><T x="1902" y="328" anchor="middle" fill={blue}>{c.facts}</T>
      <rect x="2050" y="285" width="137" height="70" rx="22" fill="color-mix(in srgb,var(--danger) 11%,var(--surface-0))" stroke={red} strokeWidth={2} /><T x="2118" y="328" anchor="middle" fill={red}>{c.unmet}</T>
      {/* replanning */}
      <rect x="2310" y="145" width="400" height="180" rx="28" fill={surface} stroke={line} strokeWidth={2} />
      <rect x="2340" y="180" width="92" height="58" rx="14" fill={mint} opacity=".8" /><rect x="2442" y="180" width="105" height="58" rx="14" fill="url(#hatch)" stroke={line} />
      <path d="M 2400 250 C 2470 280, 2540 280, 2605 238" stroke={amber} strokeWidth={4} fill="none" strokeDasharray="8 7" />
      <rect x="2555" y="180" width="105" height="58" rx="14" fill={mint} /><T x="2510" y="363" anchor="middle" fill={amber}>{c.future}</T><T x="2510" y="397" anchor="middle" fill={red}>{c.decision}</T>
      {/* core */}
      {[0,1,2].map(i=><g key={i}><rect x="2850" y={70+i*54} width="120" height="36" rx="14" fill={surface} stroke={[blue,mint,amber][i]} strokeWidth={2} /><T x="2910" y={93+i*54} anchor="middle" fill={[blue,mint,amber][i]} size="13">{["declare","fact","change"][i]}</T></g>)}
      <rect x="3030" y="90" width="180" height="170" rx="42" fill="color-mix(in srgb,var(--primary) 13%,var(--surface-0))" stroke={blue} strokeWidth={3} /><T x="3120" y="158" anchor="middle" fill={blue} size="28" weight={900}>Core</T><T x="3120" y="196" anchor="middle" fill={blue} size="15">Effective</T>
      <path d="M 2970 105 C 3005 105, 3010 125, 3030 135 M 2970 160 C 3000 160, 3010 160, 3030 160 M 2970 214 C 3005 214, 3010 200, 3030 190" stroke={line} strokeWidth={3} fill="none" />
      <rect x="2890" y="315" width="140" height="48" rx="18" fill="color-mix(in srgb,#15936f 13%,var(--surface-0))" stroke={mint} strokeWidth={2} /><T x="2960" y="346" anchor="middle" fill={mint} size="15">read model</T>
      <rect x="3070" y="315" width="130" height="48" rx="18" fill={surface} stroke={line} strokeWidth={2} /><T x="3135" y="346" anchor="middle" size="15">clients</T>
      <path d="M 3135 315 C 3135 280, 3130 270, 3120 260" stroke={blue} strokeWidth={3} fill="none" /><path d="M 2960 363 C 2790 430, 2740 520, 2730 580 H 105" stroke={amber} strokeWidth={3} fill="none" strokeDasharray="8 8" />
      <T x="3020" y="440" anchor="middle" fill={blue}>{c.core}</T><T x="3020" y="474" anchor="middle" fill={amber}>{c.clients}</T>
      <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M 0 8 L 8 0" stroke={line} strokeWidth={2} opacity=".65" /></pattern><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={blue} /></marker></defs>
    </svg>
  );
}

export function CapabilityJourney({ t, lang }: { t: Dict["bento"]; lang: Lang }) {
  const c = t.journey;
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";
  return (
    <section aria-labelledby="capability-journey-title" className="relative overflow-hidden py-16 lg:py-24">
      <div className="lp-read px-5 sm:px-0">
        <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
        <h2 id="capability-journey-title" className={`mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl ${display}`}>{t.title}</h2>
        <p className={`mt-5 text-lg leading-relaxed text-foreground-muted ${body}`}>{t.intro}</p>
        <p className={`mt-3 text-sm leading-relaxed text-foreground-subtle ${body}`}>{c.scenario}. {t.lead}</p>
      </div>
      <div className="lp-full-bleed mt-12 lg:mt-16" aria-label={t.axisLabel}>
        <div className="mb-3 flex justify-end gap-2 pr-5 sm:pr-8 lg:pr-[max(2rem,calc((100vw-60rem)/2))]">
          <button hidden data-journey-control data-journey-prev type="button" aria-label={c.prev} className="inline-flex size-10 items-center justify-center rounded-full bg-background/85 text-foreground ring-1 ring-border backdrop-blur transition-colors hover:bg-surface-1 disabled:opacity-35"><ArrowRight className="size-4 rotate-180" strokeWidth={1.8} /></button>
          <button hidden data-journey-control data-journey-next type="button" aria-label={c.nextLabel} className="inline-flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-interactive-hover disabled:opacity-35"><ArrowRight className="size-4" strokeWidth={1.8} /></button>
        </div>
        <script dangerouslySetInnerHTML={{ __html: `document.addEventListener("click",function(event){var button=event.target.closest("[data-journey-prev],[data-journey-next]");if(!button)return;var rail=document.querySelector(".lp-journey-rail");if(!rail)return;var stops=Array.prototype.slice.call(rail.querySelectorAll("[data-journey-stop]"));if(!stops.length)return;var positions=stops.map(function(s){return s.offsetLeft});var current=0;positions.forEach(function(p,i){if(p<=rail.scrollLeft+80)current=i});var next=current+(button.hasAttribute("data-journey-prev")?-1:1);next=Math.max(0,Math.min(stops.length-1,next));var maxScroll=rail.scrollWidth-rail.clientWidth;var target=next===stops.length-1?maxScroll:Math.min(positions[next],maxScroll);rail.scrollTo({left:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});});document.addEventListener("DOMContentLoaded",function(){var rail=document.querySelector(".lp-journey-rail");document.querySelectorAll("[data-journey-control]").forEach(function(b){b.hidden=false});if(!rail)return;function update(){var max=rail.scrollWidth-rail.clientWidth;var prev=document.querySelector("[data-journey-prev]");var next=document.querySelector("[data-journey-next]");if(prev)prev.disabled=rail.scrollLeft<=4;if(next)next.disabled=rail.scrollLeft>=max-4}rail.addEventListener("scroll",update,{passive:true});update()});` }} />
        <noscript><p className="lp-read px-5 text-sm text-foreground-muted sm:px-0">{c.noScript}</p></noscript>
        <div className="lp-journey-rail overflow-x-auto pb-8 pt-2 lg:pb-12" tabIndex={0}>
          <div className="w-[3300px] pl-[max(1.25rem,calc((100vw-60rem)/2))] pr-[max(1.25rem,calc((100vw-60rem)/2))]">
            <IntegratedVisual c={t.journey} />
            <div className="mt-2 grid grid-cols-6">
              {IDS.map((id,index)=>{
                const copy=t.rows[index];
                return <div key={id} data-journey-stop className="px-4">
                  <p className="font-[family-name:var(--font-geist-mono)] text-xs text-foreground-subtle">{copy.numeral}</p>
                  <h3 className={`mt-1 text-base font-semibold text-foreground ${display}`}>{copy.name}</h3>
                  <div className="mt-3">
                    <Link href={`/docs/features/${id}?lang=${lang}`} className={`text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground ${display}`}>{c.detail}</Link>
                  </div>
                </div>
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
