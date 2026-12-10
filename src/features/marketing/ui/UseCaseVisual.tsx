import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  Briefcase,
  Check,
  Clock3,
  FileText,
  Landmark,
  Languages,
  Pause,
  Play,
  Repeat2,
  ShieldCheck,
  User,
} from "lucide-react";
import type { Lang } from "./LandingPage";

const COPY = {
  en: {
    fixture: "Synthetic life fixture · not production telemetry",
    horizon: "Wednesday–Saturday · execution-control view",
    declare: "Life declared",
    resolve: "Time structure resolved",
    execute: "Execution and adjustment",
    report: "Course report",
    reportMeta: "4h total · 45–90m sessions · due Fri 23:59 · high priority",
    errands: "Bank and city errands",
    errandsMeta: "45m · due Sat 12:00 · low priority",
    practice: "Language review",
    practiceMeta: "Tue / Thu 07:10 · 30m recurring",
    evening: "Evening window",
    eveningMeta: "weekdays 19:00–22:00",
    protected: "Protected structure",
    protectedMeta: "work 09:00–17:00 · commute 08:10–08:50 · sleep 23:30–07:00",
    work: "work",
    commute: "commute",
    sleep: "sleep",
    window: "available",
    reportShort: "report",
    blocked: "does not fit",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    now: "Now · Thu 19:42",
    paused: "paused since 19:35",
    active: "23m active of 75m planned",
    resume: "Resume",
    finish: "Finish",
    observed: "Observed later",
    observedMeta: "session finished 20:32 · 65m active / 80m elapsed",
    system: "System resolves",
    systemMeta: "remaining report work moves to Fri 19:00–20:30 inside the evening window",
    human: "Human chooses",
    humanMeta: "errands exceed capacity before Sat 12:00 — defer errands or change the report plan",
    boundary: "Tastile resolves executable structure; it does not silently consume sleep, fixed commitments, recorded execution, or unresolved human trade-offs.",
  },
  ja: {
    fixture: "合成生活fixture · 本番計測ではありません",
    horizon: "水曜〜土曜 · execution-control view",
    declare: "宣言された生活",
    resolve: "解決された時間構造",
    execute: "実行と調整",
    report: "レポート制作",
    reportMeta: "合計4時間 · 1回45〜90分 · 金曜23:59まで · 優先度高",
    errands: "銀行・行政の用事",
    errandsMeta: "45分 · 土曜12:00まで · 優先度低",
    practice: "語学学習",
    practiceMeta: "火曜・木曜07:10 · 30分の繰り返し",
    evening: "夜の利用可能時間",
    eveningMeta: "平日19:00–22:00",
    protected: "保護される構造",
    protectedMeta: "勤務09:00–17:00 · 通勤08:10–08:50 · 睡眠23:30–07:00",
    work: "勤務",
    commute: "通勤",
    sleep: "睡眠",
    window: "利用可能",
    reportShort: "レポート",
    blocked: "収まらない",
    wed: "水",
    thu: "木",
    fri: "金",
    sat: "土",
    now: "現在 · 木曜19:42",
    paused: "19:35から中断中",
    active: "予定75分のうち活動23分",
    resume: "再開",
    finish: "完了",
    observed: "後の実績",
    observedMeta: "木曜セッション20:32完了 · 活動65分 / 経過80分",
    system: "システムが解決",
    systemMeta: "残りのレポートは金曜19:00–20:30の夜の窓へ移動",
    human: "人が選択",
    humanMeta: "用事は土曜12:00までの容量に収まらない — 延期するかレポート計画を変える",
    boundary: "Tastileは実行可能な構造を解決しますが、睡眠・固定予定・記録済み実行・未解決の人間判断を黙って消費しません。",
  },
} as const;

type Copy = { [K in keyof (typeof COPY)["en"]]: string };

function minutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

const DAY_START = minutes("06:00");
const DAY_END = minutes("24:00");

function pct(time: string): number {
  return ((minutes(time) - DAY_START) / (DAY_END - DAY_START)) * 100;
}

function span(start: string, end: string): React.CSSProperties {
  return { top: `${pct(start)}%`, height: `${pct(end) - pct(start)}%` };
}

function RequirementCard({ icon, title, meta, tone = "default" }: { icon: React.ReactNode; title: string; meta: string; tone?: "default" | "protected" | "warning" }) {
  const iconClass = tone === "protected" ? "bg-foreground text-background" : tone === "warning" ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary";
  return (
    <div className="flex gap-3 rounded-2xl bg-surface-0 p-3 shadow-[0_1px_0_rgba(17,18,23,0.04),inset_0_0_0_1px_var(--surface-3)]">
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-foreground-muted">{meta}</span>
      </span>
    </div>
  );
}

function DayStrip({ label, children, highlight = false }: { label: string; children: React.ReactNode; highlight?: boolean }) {
  return (
    <div className="min-w-0">
      <p className={`mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] ${highlight ? "text-primary" : "text-foreground-subtle"}`}>{label}</p>
      <div className={`relative h-64 overflow-hidden rounded-2xl ${highlight ? "bg-primary/6 ring-1 ring-primary/20" : "bg-surface-1 ring-1 ring-foreground/5"}`}>
        {children}
      </div>
    </div>
  );
}

function Segment({ start, end, className, label, outline = false }: { start: string; end: string; className: string; label?: string; outline?: boolean }) {
  return (
    <span
      className={`absolute inset-x-1.5 flex items-start justify-center overflow-hidden rounded-lg px-1 pt-1 text-[9px] font-semibold leading-none ${className}`}
      style={{
        ...span(start, end),
        ...(outline ? { border: "1.5px dashed currentColor", background: "transparent" } : null),
      }}
    >
      {label ? <span className="truncate">{label}</span> : null}
    </span>
  );
}

function StructureDay({ c, day }: { c: Copy; day: "wed" | "thu" | "fri" | "sat" }) {
  const label = c[day];
  return (
    <DayStrip label={label} highlight={day === "thu"}>
      <Segment start="06:00" end="07:00" className="bg-surface-3/80 text-foreground-muted" label={c.sleep} />
      {day !== "sat" ? (
        <>
          <Segment start="08:10" end="08:50" className="bg-foreground/75 text-background" label={c.commute} />
          <Segment start="09:00" end="17:00" className="bg-foreground/14 text-foreground ring-1 ring-foreground/10" label={c.work} />
          <Segment start="19:00" end="22:00" className="text-primary" outline />
          <Segment start="23:30" end="24:00" className="bg-surface-3/80 text-foreground-muted" />
        </>
      ) : null}
      {day === "wed" ? <Segment start="19:00" end="20:00" className="bg-primary text-white" label={c.reportShort} /> : null}
      {day === "thu" ? (
        <>
          <Segment start="07:10" end="07:40" className="bg-success text-white" />
          <Segment start="19:00" end="20:15" className="text-primary" label={c.reportShort} outline />
        </>
      ) : null}
      {day === "fri" ? <Segment start="19:00" end="20:30" className="bg-primary text-white" label={c.reportShort} /> : null}
      {day === "sat" ? <Segment start="10:00" end="10:45" className="text-danger" label={c.blocked} outline /> : null}
    </DayStrip>
  );
}

function ProgressBar() {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-surface-2">
      <div className="h-full w-[31%] rounded-full bg-warning" />
    </div>
  );
}

export function UseCaseVisual({ lang }: { lang: Lang }) {
  const c = COPY[lang === "ja" ? "ja" : "en"];

  return (
    <figure className="overflow-hidden rounded-3xl bg-surface-0 text-left shadow-[0_28px_90px_-46px_rgba(17,18,23,0.38)] ring-1 ring-foreground/5">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-foreground-subtle">{c.fixture}</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{c.horizon}</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          <FileText className="size-3.5" aria-hidden />
          {c.report} · 4h · {lang === "ja" ? "金曜23:59" : "Fri 23:59"}
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[290px_minmax(0,1.35fr)_320px]">
        <section className="order-2 bg-surface-1/70 px-4 py-4 sm:px-5 lg:order-1">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-foreground">{c.declare}</h3>
            <ArrowRight className="hidden size-4 text-primary lg:block" aria-hidden />
          </div>
          <div className="mt-3 grid gap-2.5">
            <RequirementCard icon={<FileText className="size-4" aria-hidden />} title={c.report} meta={c.reportMeta} />
            <RequirementCard icon={<Landmark className="size-4" aria-hidden />} title={c.errands} meta={c.errandsMeta} tone="warning" />
            <RequirementCard icon={<Languages className="size-4" aria-hidden />} title={c.practice} meta={c.practiceMeta} />
            <RequirementCard icon={<Clock3 className="size-4" aria-hidden />} title={c.evening} meta={c.eveningMeta} />
            <RequirementCard icon={<ShieldCheck className="size-4" aria-hidden />} title={c.protected} meta={c.protectedMeta} tone="protected" />
          </div>
        </section>

        <section className="order-3 px-4 py-4 sm:px-5 lg:order-2 lg:px-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-foreground">{c.resolve}</h3>
            <ArrowRight className="hidden size-4 text-primary lg:block" aria-hidden />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
            <StructureDay c={c} day="wed" />
            <StructureDay c={c} day="thu" />
            <StructureDay c={c} day="fri" />
            <StructureDay c={c} day="sat" />
          </div>
          <div className="mt-3 grid gap-2 text-[11px] leading-relaxed text-foreground-muted sm:grid-cols-3">
            <span className="flex items-center gap-1.5"><BedDouble className="size-3.5" aria-hidden />{c.sleep} · 23:30–07:00</span>
            <span className="flex items-center gap-1.5"><Briefcase className="size-3.5" aria-hidden />{c.work} · 09:00–17:00</span>
            <span className="flex items-center gap-1.5"><Repeat2 className="size-3.5" aria-hidden />{c.practice} · 07:10–07:40</span>
            <span className="flex items-center gap-1.5"><Clock3 className="size-3.5" aria-hidden />{c.evening} · 19:00–22:00</span>
          </div>
        </section>

        <section className="order-1 bg-surface-1/70 px-4 py-4 sm:px-5 lg:order-3">
          <h3 className="text-sm font-semibold text-foreground">{c.execute}</h3>
          <div className="mt-3 rounded-2xl bg-surface-0 p-4 shadow-[0_1px_0_rgba(17,18,23,0.04),inset_0_0_0_1px_var(--surface-3)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-warning">{c.now}</p>
                <p className="mt-1 text-base font-semibold text-foreground">{c.report}</p>
              </div>
              <span className="rounded-full bg-warning/15 px-2.5 py-1 text-[11px] font-semibold text-warning">{c.paused}</span>
            </div>
            <div className="mt-4"><ProgressBar /></div>
            <p className="mt-2 text-xs font-medium text-foreground-muted">{c.active}</p>
            <div className="mt-4 flex gap-2">
              <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-foreground px-3 py-2 text-xs font-semibold text-background"><Play className="size-3.5" aria-hidden />{c.resume}</span>
              <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-surface-2 px-3 py-2 text-xs font-semibold text-foreground"><Check className="size-3.5" aria-hidden />{c.finish}</span>
            </div>
            <div className="mt-4 rounded-xl bg-surface-1 px-3 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-subtle">{c.observed}</p>
              <p className="mt-1 text-xs leading-relaxed text-foreground-muted">{c.observedMeta}</p>
            </div>
          </div>

          <div className="mt-3 grid gap-2.5">
            <div className="rounded-2xl bg-primary/8 p-3 ring-1 ring-primary/15">
              <p className="flex items-center gap-2 text-xs font-semibold text-primary"><Clock3 className="size-3.5" aria-hidden />{c.system}</p>
              <p className="mt-1 text-xs leading-relaxed text-foreground-muted">{c.systemMeta}</p>
            </div>
            <div className="rounded-2xl bg-warning/10 p-3 ring-1 ring-warning/20">
              <p className="flex items-center gap-2 text-xs font-semibold text-warning"><AlertTriangle className="size-3.5" aria-hidden />{c.human}</p>
              <p className="mt-1 flex gap-2 text-xs leading-relaxed text-foreground-muted"><User className="mt-0.5 size-3.5 shrink-0" aria-hidden />{c.humanMeta}</p>
            </div>
          </div>
        </section>
      </div>

      <figcaption className="px-4 py-3 text-xs leading-relaxed text-foreground-muted sm:px-5">
        {c.boundary}
      </figcaption>
    </figure>
  );
}
