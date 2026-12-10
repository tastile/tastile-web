import type { Dict, Lang } from "./LandingPage";

const RANGE_START = 10 * 60;
const RANGE_END = 14 * 60;

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function pct(time: string): number {
  return ((minutes(time) - RANGE_START) / (RANGE_END - RANGE_START)) * 100;
}

function spanStyle(start: string, end: string) {
  return { left: `${pct(start)}%`, width: `${pct(end) - pct(start)}%` };
}

function TickLabels() {
  const ticks = ["10:00", "11:00", "12:00", "13:00", "14:00"];
  return (
    <div className="relative h-4 font-[family-name:var(--font-geist-mono)] text-xs text-foreground-subtle">
      {ticks.map((tick) => (
        <span
          key={tick}
          className="absolute -translate-x-1/2"
          style={{ left: `${pct(tick)}%` }}
        >
          {tick}
        </span>
      ))}
    </div>
  );
}

function GridLines() {
  return (
    <>
      {["10:00", "11:00", "12:00", "13:00", "14:00"].map((tick) => (
        <span
          aria-hidden
          key={tick}
          className="absolute bottom-0 top-0 w-px bg-foreground/10"
          style={{ left: `${pct(tick)}%` }}
        />
      ))}
    </>
  );
}

function ShiftStrip({ beforeLabel, afterLabel }: { beforeLabel: string; afterLabel: string }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-4 sm:p-5">
      <TickLabels />
      <div className="mt-5 space-y-5">
        <div>
          <p className="mb-2 text-caption font-medium uppercase tracking-[0.16em] text-foreground-subtle">{beforeLabel}</p>
          <div className="relative h-14 overflow-hidden rounded-xl bg-surface-0">
            <GridLines />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg" style={{ ...spanStyle("10:00", "11:00"), border: "2px dashed color-mix(in srgb, var(--foreground) 45%, transparent)" }} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg" style={{ ...spanStyle("11:00", "12:30"), border: "2px dashed var(--primary)", background: "color-mix(in srgb, var(--primary) 15%, transparent)" }} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg bg-foreground" style={spanStyle("13:00", "14:00")}/>
          </div>
        </div>
        <div>
          <p className="mb-2 text-caption font-medium uppercase tracking-[0.16em] text-foreground-subtle">{afterLabel}</p>
          <div className="relative h-14 overflow-hidden rounded-xl bg-surface-0">
            <GridLines />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg" style={{ ...spanStyle("11:00", "12:30"), border: "2px dashed color-mix(in srgb, var(--primary) 70%, transparent)" }} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-l-lg bg-warning" style={spanStyle("10:20", "10:35")} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2" style={{ ...spanStyle("10:35", "10:45"), border: "2px dashed var(--warning)", background: "color-mix(in srgb, var(--warning) 25%, transparent)" }} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-r-lg bg-warning" style={spanStyle("10:45", "11:10")} />
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg bg-primary" style={spanStyle("11:10", "12:40")}/>
            <span className="absolute top-1/2 h-8 -translate-y-1/2 rounded-lg bg-foreground" style={spanStyle("13:00", "14:00")}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Manifesto({ t, lang }: { t: Dict["manifesto"]; lang: Lang }) {
  const moments = [
    { time: t.timeline[1]?.time ?? "10:00", title: t.timeline[1]?.title ?? "", note: t.timeline[1]?.note ?? "" },
    { time: t.timeline[3]?.time ?? "11:10", title: t.timeline[3]?.title ?? "", note: t.timeline[3]?.note ?? "" },
    { time: t.timeline[4]?.time ?? "11:10", title: t.timeline[4]?.title ?? "", note: t.timeline[4]?.note ?? "" },
    { time: t.timeline[5]?.time ?? "13:00", title: t.timeline[5]?.title ?? "", note: t.timeline[5]?.note ?? "" },
  ];

  return (
    <section className="layout-shell py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.44fr_0.56fr] lg:gap-16">
        <div>
          <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
            <span className="block">{t.title[0]}</span>
            <span className="block">{t.title[1]}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
          <div className="mt-9">
            <ShiftStrip beforeLabel={t.shiftBefore} afterLabel={t.shiftAfter} />
            <p className="mt-3 text-sm text-foreground-subtle">{t.rightSubtext}</p>
          </div>
        </div>

        <div>
          <div className="grid gap-0">
            {moments.map((moment, index) => (
              <article key={`${moment.time}-${moment.title}`} className="grid grid-cols-[5.5rem_1fr] gap-5 py-5 sm:grid-cols-[7rem_1fr]">
                <time className="font-[family-name:var(--font-geist-mono)] text-xl font-semibold tracking-[-0.03em] text-primary sm:text-2xl">{moment.time}</time>
                <div className="relative pb-2">
                  {index < moments.length - 1 ? <span aria-hidden className="absolute -left-8 top-8 hidden h-full w-0.5 bg-primary/30 sm:block" /> : null}
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">{moment.title}</h3>
                  <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-foreground-muted">{moment.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
