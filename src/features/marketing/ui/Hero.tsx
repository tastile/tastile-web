import { ArrowUpRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";

const DAY_START = 7 * 60;
const DAY_END = 17 * 60;
const WIDTH = 1020;
const X0 = 170;
const ZOOM_START = minutes("09:30");
const ZOOM_END = minutes("14:30");
const ZOOM_X0 = 110;
const ZOOM_WIDTH = 1010;

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function x(time: string): number {
  return X0 + ((minutes(time) - DAY_START) / (DAY_END - DAY_START)) * WIDTH;
}

function zx(time: string): number {
  return ZOOM_X0 + ((minutes(time) - ZOOM_START) / (ZOOM_END - ZOOM_START)) * ZOOM_WIDTH;
}

function span(start: string, end: string) {
  return { x: x(start), width: x(end) - x(start) };
}

function zoomSpan(start: string, end: string) {
  return { x: zx(start), width: zx(end) - zx(start) };
}

function AnchoredBlock({ x: bx, y, width, height }: { x: number; y: number; width: number; height: number }) {
  const cx = bx + width / 2;
  return (
    <g>
      <rect x={bx} y={y} width={width} height={height} rx="10" fill="var(--foreground)" />
      <path d={`M ${cx - 17} ${y + height} L ${cx} ${y + height + 24} L ${cx + 17} ${y + height} Z`} fill="var(--foreground)" />
      <circle cx={cx} cy={y + height + 8} r="4" fill="var(--background)" opacity="0.78" />
    </g>
  );
}

function ConstraintFieldVisual({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const compact = lang === "ja" ? "/assets/product/product-overview-compact-ja.svg" : "/assets/product/product-overview-compact.svg";
  const contextPlanned = span("10:00", "11:00");
  const contextMoved = span("11:10", "12:40");
  const contextFixed = span("13:00", "14:00");
  const zoomTicks = ["10:00", "11:00", "12:00", "13:00", "14:00"];
  const plannedReview = zoomSpan("10:00", "11:00");
  const movableBefore = zoomSpan("11:00", "12:30");
  const movableAfter = zoomSpan("11:10", "12:40");
  const fixed = zoomSpan("13:00", "14:00");
  const actualA = zoomSpan("10:20", "10:35");
  const pause = zoomSpan("10:35", "10:45");
  const actualB = zoomSpan("10:45", "11:10");
  const blockY = 268;
  const blockH = 102;

  return (
    <figure className="order-first rounded-3xl bg-surface-0 p-3 shadow-[0_24px_80px_-42px_rgba(17,18,23,0.28)] sm:p-5 lg:order-none">
      <svg className="hidden h-auto w-full sm:block" viewBox="0 0 1220 560" role="img" aria-label={t.previewTodayLabel}>
        <defs>
          <pattern id="hero-observed-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="9" height="9" fill="#f59e0b" />
            <line x1="0" y1="0" x2="0" y2="9" stroke="#b45309" strokeWidth="1.4" opacity="0.32" />
          </pattern>
          <pattern id="hero-movable-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="9" height="9" fill="rgba(94,106,210,0.08)" />
            <line x1="0" y1="0" x2="0" y2="9" stroke="#5e6ad2" strokeWidth="1.8" opacity="0.48" />
          </pattern>
        </defs>
        <rect width="1220" height="560" rx="24" fill="transparent" />

        <g>
          <rect x={X0} y="54" width={WIDTH} height="22" rx="11" fill="currentColor" opacity="0.07" />
          <rect x={contextPlanned.x} y="58" width={contextPlanned.width} height="14" rx="7" fill="none" stroke="#6e7581" strokeWidth="2" strokeDasharray="5 5" opacity="0.55" />
          <rect x={contextMoved.x} y="58" width={contextMoved.width} height="14" rx="7" fill="#5e6ad2" opacity="0.72" />
          <rect x={contextFixed.x} y="58" width={contextFixed.width} height="14" rx="7" fill="var(--foreground)" />
          <line x1={x("17:00")} x2={x("17:00")} y1="42" y2="88" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
          <text className="visual-verbal" x={x("07:00")} y="38" textAnchor="middle" fontSize="15" fill="currentColor" opacity="0.72" fontFamily="var(--font-geist-mono)">07:00</text>
          <text className="visual-verbal fill-red-700 dark:fill-red-300" x={x("17:00")} y="38" textAnchor="middle" fontSize="15" fontFamily="var(--font-geist-mono)">17:00</text>
        </g>

        <rect x="70" y="112" width="1080" height="384" rx="22" fill="currentColor" opacity="0.025" />
        {zoomTicks.map((tick) => (
          <g key={tick}>
            <line x1={zx(tick)} x2={zx(tick)} y1="132" y2="480" stroke="currentColor" opacity="0.12" />
            <text className="visual-verbal" x={zx(tick)} y="105" textAnchor="middle" fontSize="17" fill="currentColor" opacity="0.68" fontFamily="var(--font-geist-mono)">{tick}</text>
          </g>
        ))}

        <rect x={ZOOM_X0} y={blockY - 34} width={ZOOM_WIDTH} height="9" rx="4.5" fill="currentColor" opacity="0.08" />
        <rect x={ZOOM_X0} y={blockY + blockH + 36} width={ZOOM_WIDTH} height="18" rx="9" fill="currentColor" opacity="0.1" />

        <rect x={plannedReview.x} y={blockY} width={plannedReview.width} height={blockH} rx="10" fill="none" stroke="#6e7581" strokeWidth="4" strokeDasharray="9 8" opacity="0.86" />
        <rect x={movableBefore.x} y={blockY} width={movableBefore.width} height={blockH} rx="10" fill="url(#hero-movable-hatch)" stroke="#5e6ad2" strokeWidth="3" strokeDasharray="8 7" opacity="0.48" />

        <rect x={actualA.x} y={blockY} width={actualA.width} height={blockH} rx="8" fill="url(#hero-observed-hatch)" />
        <rect x={pause.x} y={blockY + 7} width={pause.width} height={blockH - 14} fill="var(--surface-0)" stroke="#d97706" strokeWidth="2" strokeDasharray="3 4" />
        <rect x={actualB.x} y={blockY} width={actualB.width} height={blockH} rx="8" fill="url(#hero-observed-hatch)" />

        <path className="hero-pressure" d={`M ${zx("11:10") - 18} ${blockY + blockH + 15} Q ${zx("11:10")} ${blockY + blockH + 27} ${zx("11:10") + 18} ${blockY + blockH + 15}`} fill="none" stroke="#d97706" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
        <path className="hero-pressure hero-pressure-wide" d={`M ${zx("11:10") - 37} ${blockY + blockH + 25} Q ${zx("11:10")} ${blockY + blockH + 42} ${zx("11:10") + 37} ${blockY + blockH + 25}`} fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" opacity="0.32" />

        {[0.33, 0.66].map((ratio) => (
          <rect key={ratio} x={movableBefore.x + (movableAfter.x - movableBefore.x) * ratio} y={blockY + 8} width={movableBefore.width} height={blockH - 16} rx="9" fill="#5e6ad2" opacity={0.1 + ratio * 0.1} />
        ))}
        <g className="hero-movable-shift">
          <rect x={movableBefore.x} y={blockY} width={movableBefore.width} height={blockH} rx="10" fill="#5e6ad2" />
          <line x1={movableBefore.x + 12} x2={movableBefore.x + 12} y1={blockY + 14} y2={blockY + blockH - 14} stroke="white" strokeWidth="6" opacity="0.82" />
          <line x1={movableBefore.x + movableBefore.width - 12} x2={movableBefore.x + movableBefore.width - 12} y1={blockY + 14} y2={blockY + blockH - 14} stroke="white" strokeWidth="6" opacity="0.82" />
        </g>
        <rect x={movableBefore.x} y={blockY} width={movableBefore.width} height={blockH} rx="10" fill="none" stroke="var(--surface-0)" strokeWidth="7" strokeDasharray="8 7" opacity="0.95" />
        <rect x={movableBefore.x} y={blockY} width={movableBefore.width} height={blockH} rx="10" fill="none" stroke="#4f5ed7" strokeWidth="3.5" strokeDasharray="8 7" opacity="0.82" />

        <AnchoredBlock x={fixed.x} y={blockY} width={fixed.width} height={blockH} />

        <g className="visual-verbal">
          <text x={plannedReview.x} y="238" fontSize="17" fill="currentColor" opacity="0.72">{t.previewTiles[0]?.title ?? ""} · 10:20–11:10</text>
          <text x={movableBefore.x + movableBefore.width / 2} y={blockY + blockH + 78} textAnchor="middle" fontSize="17" fontWeight="700" fill="currentColor" opacity="0.86">{t.previewTiles[1]?.title ?? ""} · 90m</text>
          <text x={fixed.x + fixed.width / 2} y="238" textAnchor="middle" fontSize="17" fill="currentColor" opacity="0.7">{t.previewTiles[2]?.title ?? ""} · 13:00–14:00</text>
          <text x="82" y="535" fontSize="15" fontWeight="700" letterSpacing="1.5" fill="currentColor" opacity="0.5">{t.visualSpecification}</text>
        </g>
      </svg>
      <img className="block h-auto w-full sm:hidden" src={compact} alt={t.previewTodayLabel} />
      <figcaption className="visual-verbal px-2 pb-1 pt-3 text-caption text-foreground-subtle sm:px-4">{t.previewTodayLabel}</figcaption>
    </figure>
  );
}

export function Hero({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="layout-shell grid gap-8 pb-16 pt-8 lg:grid-cols-[0.68fr_0.32fr] lg:items-end lg:gap-12 lg:pb-20 lg:pt-12">
      <ConstraintFieldVisual t={t} lang={lang} />
      <div className="max-w-xl lg:pb-5">
        <p className="inline-flex items-center gap-2 text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
          <span className="inline-block size-1.5 rounded-full bg-primary" />
          {t.badge}
        </p>
        <h1 className={`mt-6 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-5xl ${display}`}>
          <span className="block">{t.title[0]}</span>
          <span className="block">{t.title[1]}</span>
        </h1>
        <p className={`mt-6 max-w-[42ch] text-lg leading-relaxed text-foreground-muted ${body}`}>{t.sub}</p>
        <p className={`mt-4 max-w-[46ch] text-base leading-relaxed text-foreground-subtle ${body}`}>{t.context}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={t.ctaPrimaryHref} className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background hover:bg-interactive-hover">
            {t.ctaPrimary}
            <ArrowUpRight className="size-4" strokeWidth={1.75} />
          </a>
          <a href={t.ctaSecondaryHref} className="inline-flex items-center gap-2 rounded-full bg-surface-0 px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-2">
            {t.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
