import type { Dict, Lang } from "./LandingPage";

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

const RANGE_START = minutes("19:00");
const RANGE_END = minutes("20:45");

function pct(time: string): number {
  return ((minutes(time) - RANGE_START) / (RANGE_END - RANGE_START)) * 100;
}

function spanStyle(start: string, end: string): React.CSSProperties {
  return { left: `${pct(start)}%`, width: `${pct(end) - pct(start)}%` };
}

function MiniBar({ children }: { children: React.ReactNode }) {
  return <div className="relative mt-4 h-10 overflow-hidden rounded-xl bg-surface-2/70">{children}</div>;
}

function Segment({ start, end, className, style }: { start: string; end: string; className: string; style?: React.CSSProperties }) {
  return <span className={`absolute top-1/2 h-7 -translate-y-1/2 rounded-md ${className}`} style={{ ...spanStyle(start, end), ...style }} />;
}

function ScenarioCard({ label, title, note, children }: { label: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <article className="rounded-2xl bg-surface-0 p-4 ring-1 ring-foreground/5">
      <p className="text-caption font-medium uppercase tracking-[0.16em] text-foreground-subtle">{label}</p>
      <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-foreground">{title}</h3>
      {children}
      <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{note}</p>
    </article>
  );
}

function ExecutionScenarioStrip({ t }: { t: Dict["manifesto"] }) {
  const planned = t.timeline[0];
  const finished = t.timeline[4];
  const adjusted = t.timeline[5];
  const blocked = t.timeline[6];

  return (
    <div className="grid gap-3 lg:grid-cols-3">
      <ScenarioCard label={t.shiftBefore} title={planned?.title ?? ""} note={planned?.note ?? ""}>
        <MiniBar>
          <Segment start="19:00" end="20:15" className="bg-primary/8" style={{ border: "2px dashed color-mix(in srgb, var(--primary) 60%, transparent)" }} />
          <Segment start="20:30" end="20:45" className="bg-surface-3" />
        </MiniBar>
        <div className="mt-2 flex justify-between font-[family-name:var(--font-geist-mono)] text-[11px] text-foreground-subtle"><span>19:00</span><span>20:15</span></div>
      </ScenarioCard>

      <ScenarioCard label={t.shiftAfter} title={finished?.title ?? ""} note={finished?.note ?? ""}>
        <MiniBar>
          <Segment start="19:00" end="20:15" className="" style={{ border: "1px dashed color-mix(in srgb, var(--foreground) 25%, transparent)" }} />
          <Segment start="19:12" end="19:35" className="bg-warning" />
          <Segment start="19:35" end="19:45" className="bg-warning/20" style={{ border: "1px dashed var(--warning)" }} />
          <Segment start="19:45" end="20:32" className="bg-warning" />
        </MiniBar>
        <div className="mt-2 flex justify-between font-[family-name:var(--font-geist-mono)] text-[11px] text-foreground-subtle"><span>19:12</span><span>19:35–19:45</span><span>20:32</span></div>
      </ScenarioCard>

      <ScenarioCard label={blocked?.time ?? ""} title={blocked?.title ?? ""} note={blocked?.note ?? adjusted?.note ?? ""}>
        <div className="mt-4 grid gap-2">
          <div className="rounded-xl bg-primary/12 px-3 py-2.5 text-sm font-semibold text-primary">{adjusted?.time ?? "Fri 19:00"} · {adjusted?.title ?? ""}</div>
          <div className="rounded-xl px-3 py-2.5 text-sm font-semibold text-danger" style={{ border: "1px dashed color-mix(in srgb, var(--danger) 50%, transparent)" }}>{blocked?.time ?? "Sat 12:00"} · capacity</div>
        </div>
      </ScenarioCard>
    </div>
  );
}

export function Manifesto({ t, lang }: { t: Dict["manifesto"]; lang: Lang }) {
  const moments = t.timeline.slice(1, 5);

  return (
    <section className="layout-shell py-16 lg:py-24">
      <div className="max-w-4xl">
        <p className="text-caption font-medium uppercase tracking-[0.22em] text-foreground-muted">{t.eyebrow}</p>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-foreground sm:text-4xl">
          <span className="block">{t.title[0]}</span>
          <span className="block">{t.title[1]}</span>
        </h2>
        <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-foreground-muted">{t.lead}</p>
      </div>

      <div className="mt-10">
        <ExecutionScenarioStrip t={t} />
        <p className="mt-3 text-sm text-foreground-subtle">{t.rightSubtext}</p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-4">
        {moments.map((moment) => (
          <article key={`${moment.time}-${moment.title}`} className="pt-5" style={{ borderTop: "1px solid var(--surface-3)" }}>
            <time className="font-[family-name:var(--font-geist-mono)] text-lg font-semibold tracking-[-0.03em] text-primary">{moment.time}</time>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">{moment.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{moment.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
