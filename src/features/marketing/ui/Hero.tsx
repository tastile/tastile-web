import { ArrowUpRight } from "lucide-react";
import type { Dict, Lang } from "./LandingPage";

const DAY_START = 7 * 60;
const DAY_END = 17 * 60;
const WIDTH = 1020;
const X0 = 170;

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function x(time: string): number {
  return X0 + ((minutes(time) - DAY_START) / (DAY_END - DAY_START)) * WIDTH;
}

function span(start: string, end: string) {
  return { x: x(start), width: x(end) - x(start) };
}

function TimeStructureVisual({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const compact = lang === "ja" ? "/assets/product/product-overview-compact-ja.svg" : "/assets/product/product-overview-compact.svg";
  const ticks = ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"];
  const labels = {
    declare: t.visualDeclare,
    observe: t.visualObserve,
    execute: t.visualExecute,
    specification: t.visualSpecification,
    moved: t.visualMoved,
    recurring: t.visualRecurring,
    planned: t.visualPlanned,
  };
  const recurring = span("07:00", "07:30");
  const plannedReview = span("10:00", "11:00");
  const movableBefore = span("11:00", "12:30");
  const fixed = span("13:00", "14:00");
  const actualA = span("10:20", "10:35");
  const pause = span("10:35", "10:45");
  const actualB = span("10:45", "11:10");
  const moved = span("11:10", "12:40");

  return (
    <figure className="order-first rounded-3xl bg-surface-0 p-3 shadow-[0_24px_80px_-42px_rgba(17,18,23,0.28)] sm:p-5 lg:order-none">
      <svg className="hidden h-auto w-full sm:block" viewBox="0 0 1260 620" role="img" aria-label={t.previewTodayLabel}>
        <defs>
          <pattern id="hero-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill="rgba(94,106,210,0.08)" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#5e6ad2" strokeWidth="1.5" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="1260" height="620" rx="24" fill="transparent" />
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={x(tick)} x2={x(tick)} y1="72" y2="540" stroke="currentColor" opacity="0.12" />
            <text x={x(tick)} y="52" textAnchor="middle" fontSize="22" fill="currentColor" opacity="0.58" fontFamily="var(--font-geist-mono)">{tick}</text>
          </g>
        ))}
        <text x="28" y="150" fontSize="19" fontWeight="700" letterSpacing="2" fill="currentColor" opacity="0.58">{labels.declare}</text>
        <text x="28" y="312" fontSize="19" fontWeight="700" letterSpacing="2" fill="currentColor" opacity="0.58">{labels.observe}</text>
        <text x="28" y="474" fontSize="19" fontWeight="700" letterSpacing="2" fill="currentColor" opacity="0.58">{labels.execute}</text>

        <rect x={recurring.x} y="118" width={recurring.width} height="48" rx="10" fill="#10a37f" />
        <text x={recurring.x + recurring.width + 12} y="148" fontSize="18" fill="currentColor" opacity="0.72">{labels.recurring}</text>
        <rect x={plannedReview.x} y="112" width={plannedReview.width} height="60" rx="10" fill="none" stroke="#6e7581" strokeWidth="3" strokeDasharray="8 7" />
        <text x={plannedReview.x + plannedReview.width / 2} y="148" textAnchor="middle" fontSize="15" fill="currentColor" opacity="0.7">{labels.planned}</text>
        <rect x={movableBefore.x} y="112" width={movableBefore.width} height="60" rx="10" fill="url(#hero-hatch)" stroke="#5e6ad2" strokeWidth="3" />
        <rect x={fixed.x} y="112" width={fixed.width} height="60" rx="10" fill="var(--foreground)" />
        <text x={movableBefore.x + 10} y="148" fontSize="22" fontWeight="700" fill="#5e6ad2">90m</text>
        <text x={movableBefore.x} y="100" fontSize="20" fill="currentColor" opacity="0.72">{t.previewTiles[1]?.title ?? ""}</text>
        <text x={fixed.x + 10} y="100" fontSize="20" fill="currentColor" opacity="0.72">{t.previewTiles[2]?.title ?? ""}</text>

        <rect x={actualA.x} y="282" width={actualA.width} height="54" rx="9" fill="#f59e0b" />
        <rect x={pause.x} y="282" width={pause.width} height="54" fill="var(--surface-2)" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
        <rect x={actualB.x} y="282" width={actualB.width} height="54" rx="9" fill="#f59e0b" />
        <text x={actualA.x} y="264" fontSize="20" fill="currentColor" opacity="0.75">{t.previewTiles[0]?.title ?? ""} · 10:20–11:10</text>

        <line x1={x("11:10")} x2={x("11:10")} y1="336" y2="442" stroke="#5e6ad2" strokeWidth="2" strokeDasharray="4 6" opacity="0.6" />
        <line x1={x("11:00")} x2={x("11:10")} y1="424" y2="424" stroke="#5e6ad2" strokeWidth="3" />
        <line x1={x("11:00")} x2={x("11:00")} y1="416" y2="432" stroke="#5e6ad2" strokeWidth="3" />
        <line x1={x("11:10")} x2={x("11:10")} y1="416" y2="432" stroke="#5e6ad2" strokeWidth="3" />
        <text x={x("11:10") + 12} y="430" fontSize="22" fill="#5e6ad2">{labels.moved}</text>
        <rect x={movableBefore.x} y="442" width={movableBefore.width} height="62" rx="10" fill="none" stroke="#5e6ad2" strokeWidth="3" strokeDasharray="7 6" opacity="0.7" />
        <rect x={moved.x} y="442" width={moved.width} height="62" rx="10" fill="#5e6ad2" />
        <rect x={fixed.x} y="442" width={fixed.width} height="62" rx="10" fill="var(--foreground)" />
        <text x={moved.x + 12} y="479" fontSize="22" fontWeight="700" fill="white">90m</text>

        <line x1={x("17:00")} x2={x("17:00")} y1="72" y2="540" stroke="#ef4444" strokeWidth="3" strokeDasharray="8 8" />
        <text x={x("17:00") - 12} y="566" textAnchor="end" fontSize="20" fill="#ef4444">{t.previewAxisLabels[0] ?? ""} 17:00</text>
        <text x="70" y="590" fontSize="18" fontWeight="700" letterSpacing="1.5" fill="currentColor" opacity="0.52">{labels.specification}</text>
      </svg>
      <img className="block h-auto w-full sm:hidden" src={compact} alt={t.previewTodayLabel} />
      <figcaption className="px-2 pb-1 pt-3 text-caption text-foreground-subtle sm:px-4">{t.previewTodayLabel}</figcaption>
    </figure>
  );
}

export function Hero({ t, lang }: { t: Dict["hero"]; lang: Lang }) {
  const display = lang === "ja" ? "font-[family-name:var(--font-zen-kaku)]" : "font-[family-name:var(--font-outfit)]";
  const body = lang === "ja" ? "font-[family-name:var(--font-jp)]" : "";

  return (
    <section className="layout-shell grid gap-10 pb-16 pt-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-end lg:pb-20 lg:pt-12">
      <div className="max-w-xl lg:pb-8">
        <p className="inline-flex items-center gap-2 text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">
          <span className="inline-block size-1.5 rounded-full bg-primary" />
          {t.badge}
        </p>
        <h1 className={`mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground sm:text-5xl ${display}`}>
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
      <TimeStructureVisual t={t} lang={lang} />
    </section>
  );
}
