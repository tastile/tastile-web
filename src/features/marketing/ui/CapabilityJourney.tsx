import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";

type CapabilityId = "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";
const IDS: CapabilityId[] = ["task-constraints", "recurring-generation", "time-placement", "execution-lifecycle", "replanning", "api-clients"];
const JOURNEY_MUTED = "var(--foreground-muted)";

const T = ({ x, y, children, fill = JOURNEY_MUTED, size = 18, weight = 700, anchor = "start" }: { x: number | string; y: number | string; children: React.ReactNode; fill?: string; size?: number | string; weight?: number | string; anchor?: "start" | "middle" | "end" | "inherit" }) => <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>;

function IntegratedVisual({ c, lang }: { c: Dict["bento"]["journey"]; lang: Lang }) {
  const blue = "var(--primary)"; const mint = "#15936f"; const amber = "#c47b11"; const red = "var(--danger)"; const line = "var(--border)"; const muted = JOURNEY_MUTED; const surface = "var(--surface-0)";
  const annotationX = lang === "en" ? 3115 : 3100;
  return (
    <svg className="block h-auto w-full" viewBox="0 0 3300 620" role="img" aria-label={c.scenario}>
      <path d="M 100 292 H 3200" stroke={line} strokeWidth={4} strokeLinecap="round" />
      <path d="M 100 292 H 3200" stroke={blue} strokeWidth={4} strokeDasharray="1 18" strokeLinecap="round" opacity=".7" />
      {/* declaration */}
      <g transform="translate(-90 0)">
      {[0,1,2,3].map(i=><rect key={i} x={100+(i%2)*190} y={70+Math.floor(i/2)*58} width="170" height="42" rx="18" fill={surface} stroke={[blue,mint,amber,red][i]} strokeWidth={2} />)}
        <T x="185" y="97" anchor="middle" fill={blue}>30m</T><T x="375" y="97" anchor="middle" fill={mint}>{c.tuesday}/{c.thursday}</T><T x="185" y="155" anchor="middle" fill={amber}>{c.term}</T><T x="375" y="155" anchor="middle" fill={red}>{c.priority}</T>
        <path d="M 285 182 C 285 225, 285 230, 285 250" stroke={blue} strokeWidth={3} fill="none" markerEnd="url(#arr)" />
        <rect x="155" y="245" width="260" height="92" rx="34" fill="color-mix(in srgb,var(--primary) 12%,var(--surface-0))" stroke={blue} strokeWidth={3} />
        <T x="285" y="284" anchor="middle" fill={blue} size="22" weight={850}>{c.declaration}</T><T x="285" y="317" anchor="middle" size="17">{c.recurrence}</T>
        </g>
      {/* generation */}
      <rect x="610" y="245" width="240" height="92" rx="34" fill="color-mix(in srgb,#15936f 13%,var(--surface-0))" stroke={mint} strokeWidth={3} />
      <T x="730" y="291" anchor="middle" fill={mint} size="22" weight={850}>{c.recurrence}</T>
      {[0,1,2,3].map(i=><g key={i}><path d={`M 730 337 C 730 390, ${650+i*80} 390, ${650+i*80} 430`} stroke={i===3?line:mint} strokeWidth={3} fill="none" strokeDasharray={i===3?"6 8":"0"} /><circle cx={650+i*80} cy="462" r="27" fill={i===3?"transparent":mint} stroke={mint} strokeWidth={3} strokeDasharray={i===3?"5 5":"0"} /><T x={650+i*80} y="469" anchor="middle" fill={i===3?muted:"white"} size="15">{i%2?c.thursday:c.tuesday}</T></g>)}
      <T x="730" y="535" anchor="middle" fill={mint}>{c.generate}</T>
      {/* placement */}
      <T x="1120" y="95" fill={muted}>{c.fixed} / {c.open} / 07:10</T><rect x="1120" y="120" width="350" height="230" rx="28" fill={surface} stroke={line} strokeWidth={2} />
      {[0,1].map(i=><g key={i}>
        <T x="1152" y={172+i*82} fill={muted} size="15">{i===0?c.tuesday:c.thursday}</T>
        <rect x="1175" y={145+i*82} width="55" height="42" rx="12" fill="url(#hatch)" stroke={line} />
        <rect x="1238" y={145+i*82} width="125" height="42" rx="12" fill={mint} />
        <rect x="1370" y={145+i*82} width="85" height="42" rx="12" fill="transparent" stroke={blue} strokeWidth={2} strokeDasharray="7 7" />
        <T x="1300" y={172+i*82} anchor="middle" fill="white" size="14">07:10 · 30m</T>
        <T x="1412" y={172+i*82} anchor="middle" fill={blue} size="13">{c.open}</T>
      </g>)}
      <T x="1295" y="358" anchor="middle" fill={blue}>{c.placed}</T>
      {/* execution */}
      <g transform="translate(-85 0)">
      <rect x="1780" y="145" width="300" height="86" rx="20" fill="transparent" stroke={blue} strokeWidth={2} strokeDasharray="7 7" />
      <rect x="1780" y="160" width="110" height="56" rx="14" fill={mint} /><rect x="1890" y="160" width="120" height="56" rx="0" fill={mint} opacity=".88" /><rect x="2010" y="160" width="70" height="56" rx="14" fill="color-mix(in srgb,var(--danger) 13%,var(--surface-0))" stroke={red} strokeWidth={2} />
      <path d="M 1890 146 V 231" stroke={amber} strokeWidth={5} strokeLinecap="round" />
      <T x="1835" y="195" anchor="middle" fill="white" size="15">11m</T><T x="1950" y="195" anchor="middle" fill="white" size="15">12m</T><T x="2045" y="195" anchor="middle" fill={red} size="14">7m</T>
      <T x="1890" y="132" anchor="middle" fill={amber} size="13">{c.pause}</T><T x="1930" y="255" anchor="middle" fill={blue}>{c.planned30}</T>
      <T x="1902" y="328" anchor="middle" fill={blue}>{c.facts}</T><T x="2045" y="328" anchor="middle" fill={red}>{c.unmet}</T>
      </g>
      {/* replanning */}
      <rect x="2190" y="145" width="330" height="180" rx="28" fill={surface} stroke={line} strokeWidth={2} />
      <rect x="2220" y="180" width="92" height="58" rx="14" fill={mint} opacity=".8" /><rect x="2310" y="180" width="90" height="58" rx="14" fill="url(#hatch)" stroke={line} /><T x="2266" y="215" anchor="middle" fill="white" size="12">fact</T><T x="2355" y="215" anchor="middle" fill={muted} size="11">fixed</T>
      <path d="M 2260 250 C 2320 280, 2400 280, 2465 238" stroke={amber} strokeWidth={4} fill="none" strokeDasharray="8 7" />
      <rect x="2410" y="180" width="80" height="58" rx="14" fill={mint} /><T x="2450" y="215" anchor="middle" fill="white" size="12">future</T><T x="2355" y="363" anchor="middle" fill={amber}>{c.future}</T><T x="2355" y="397" anchor="middle" fill={red}>{c.decision}</T>
      {/* core */}
      <g transform="translate(20 0)">
      {[0,1,2].map(i=><g key={i}><rect x="2915" y={54+i*48} width="86" height="34" rx="14" fill={surface} stroke={[blue,mint,amber][i]} strokeWidth={2} /><T x="2958" y={76+i*48} anchor="middle" fill={[blue,mint,amber][i]} size="11">{["declare","fact","change"][i]}</T><path d={`M 3001 ${71+i*48} H 3018`} stroke={[blue,mint,amber][i]} strokeWidth={2.5} /></g>)}
      <rect x="3018" y="72" width="90" height="160" rx="32" fill="color-mix(in srgb,var(--primary) 13%,var(--surface-0))" stroke={blue} strokeWidth={3} /><T x="3063" y="139" anchor="middle" fill={blue} size="22" weight={900}>Core</T><T x="3063" y="174" anchor="middle" fill={blue} size="12">Effective</T>
      <path d="M 3063 232 V 260" stroke={mint} strokeWidth={3} markerEnd="url(#arrMint)" />
      <rect x="3018" y="260" width="90" height="46" rx="18" fill="color-mix(in srgb,#15936f 13%,var(--surface-0))" stroke={mint} strokeWidth={2} /><T x="3063" y="289" anchor="middle" fill={mint} size="12">read model</T>
      <path d="M 3018 283 H 3001" stroke={mint} strokeWidth={3} markerEnd="url(#arrMint)" />
      <rect x="2915" y="260" width="86" height="46" rx="18" fill={surface} stroke={line} strokeWidth={2} /><T x="2958" y="289" anchor="middle" size="12">clients</T>
      <path d="M 2958 260 C 2958 205, 3008 200, 3024 190" stroke={amber} strokeWidth={3} fill="none" markerEnd="url(#arrAmber)" />
      <T x="2958" y="335" anchor="middle" fill={amber} size="12">command</T>
      <T x={annotationX} y="386" anchor="end" fill={blue} size="12">{c.core}</T><T x={annotationX} y="418" anchor="end" fill={amber} size="12">{c.clients}</T>
      </g>
      <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M 0 8 L 8 0" stroke={line} strokeWidth={2} opacity=".65" /></pattern><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={blue} /></marker><marker id="arrMint" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={mint} /></marker><marker id="arrAmber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill={amber} /></marker></defs>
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
        <script dangerouslySetInnerHTML={{ __html: `document.addEventListener("click",function(event){var button=event.target.closest("[data-journey-prev],[data-journey-next]");if(!button)return;var rail=document.querySelector(".lp-journey-rail");if(!rail)return;var stops=Array.prototype.slice.call(rail.querySelectorAll("[data-journey-stop]"));if(!stops.length)return;var max=rail.scrollWidth-rail.clientWidth;var positions=stops.map(function(s){return Math.max(0,s.offsetLeft)}).filter(function(p){return p<=max});if(positions[0]!==0)positions.unshift(0);if(positions[positions.length-1]<max)positions.push(max);positions=positions.filter(function(p,i){return positions.indexOf(p)===i});var forward=button.hasAttribute("data-journey-next");var target;if(forward){target=positions.find(function(p){return p>rail.scrollLeft+4})}else{target=positions.slice().reverse().find(function(p){return p<rail.scrollLeft-4})}if(target===undefined)return;rail.scrollTo({left:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});});document.addEventListener("DOMContentLoaded",function(){var rail=document.querySelector(".lp-journey-rail");document.querySelectorAll("[data-journey-control]").forEach(function(b){b.hidden=false});if(!rail)return;function update(){var max=rail.scrollWidth-rail.clientWidth;var prev=document.querySelector("[data-journey-prev]");var next=document.querySelector("[data-journey-next]");if(prev)prev.disabled=rail.scrollLeft<=4;if(next)next.disabled=rail.scrollLeft>=max-4}rail.addEventListener("scroll",update,{passive:true});update()});` }} />
        <noscript><p className="lp-read px-5 text-sm text-foreground-muted sm:px-0">{c.noScript}</p></noscript>
        <div className="lp-journey-rail overflow-x-auto pb-8 pt-2 lg:pb-12" tabIndex={0}>
          <div className="w-[3300px] pl-[max(1.25rem,calc((100vw-60rem)/2))] pr-[max(1.25rem,calc((100vw-60rem)/2))]">
            <IntegratedVisual c={t.journey} lang={lang} />
            <div className="mt-2 grid grid-cols-6">
              {IDS.map((id,index)=>{
                const copy=t.rows[index];
                return <div key={id} data-journey-stop className="px-4">
                  <div className={index===5?"max-sm:ml-40":""}>
                  <p className="font-[family-name:var(--font-geist-mono)] text-xs text-foreground-subtle">{copy.numeral}</p>
                  <h3 className={`mt-1 text-base font-semibold text-foreground ${display}`}>{copy.name}</h3>
                  <div className="mt-3">
                    <Link href={`/docs/features/${id}?lang=${lang}`} className={`text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground ${display}`}>{c.detail}</Link>
                  </div>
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
