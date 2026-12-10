import { ArrowRight, Clock3, FileText, Phone, Repeat2, ShieldCheck } from "lucide-react";
import type { Lang } from "./LandingPage";

const COPY = {
  en: {
    fixture: "Anonymous fixture · static composite based on current Web UI",
    input: "You enter",
    output: "Tastile places it",
    createTask: "Create task",
    create: "Create",
    release: "Release note draft",
    practice: "Review practice",
    customer: "Customer call",
    designReview: "Design review",
    dayLabel: "Thu 07:00–17:00",
    due: "due Fri 17:00",
    recurrence: "Tue / Thu 07:00",
    designPlanned: "planned 10:00–11:00",
    fixed: "fixed 13:00–14:00",
    duration: "90m",
    autoPlaced: "Release note draft moved 11:00→11:10",
    autoPlacedShort: "draft moved 11:00→11:10",
    protected: "fixed",
    result: "When the design review planned for 10:00–11:00 is recorded as 10:20–11:10, the release note draft moves to 11:10–12:40; the customer call stays fixed.",
  },
  ja: {
    fixture: "匿名fixture · 現在のWeb UIに基づく静的合成",
    input: "入力する",
    output: "Tastileが配置する",
    createTask: "タスクを作成",
    create: "作成",
    release: "リリースノート草案",
    practice: "レビュー練習",
    customer: "顧客との通話",
    designReview: "デザインレビュー",
    dayLabel: "木曜 07:00–17:00",
    due: "金曜17:00まで",
    recurrence: "火曜・木曜 07:00",
    designPlanned: "10:00–11:00予定",
    fixed: "13:00–14:00固定",
    duration: "90分",
    autoPlaced: "リリースノート草案が11:00→11:10へ移動",
    autoPlacedShort: "草案が11:00→11:10へ移動",
    protected: "固定",
    result: "10:00–11:00に予定したデザインレビューを10:20–11:10の実績として記録すると、リリースノート草案は11:10–12:40へ移り、顧客との通話は固定されたままです。",
  },
} as const;

type UseCaseCopy = { [K in keyof (typeof COPY)["en"]]: string };

function InputCard({ icon, title, meta, detail, tone = "default" }: { icon: React.ReactNode; title: string; meta: string; detail?: string; tone?: "default" | "fixed" }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-surface-0 px-3.5 py-3 shadow-[0_1px_0_rgba(17,18,23,0.04),inset_0_0_0_1px_var(--surface-3)]">
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${tone === "fixed" ? "bg-foreground text-background" : "bg-primary/10 text-primary"}`}>
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block truncate text-caption text-foreground-subtle">{meta}</span>
      </span>
      {detail ? <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">{detail}</span> : null}
    </div>
  );
}

function EventCard({ icon, title, time, className, style, compact = false }: { icon: React.ReactNode; title: string; time: string; className: string; style: React.CSSProperties; compact?: boolean }) {
  return (
    <div className={`absolute left-2 right-2 z-10 flex items-center gap-2 overflow-hidden rounded-xl px-3 shadow-sm ring-1 ${compact ? "py-0.5" : "py-2"} ${className}`} style={style}>
      {compact ? (
        <>
          <span className="flex shrink-0 items-center">{icon}</span>
          <span className="min-w-0 flex-1 truncate text-[11px] font-semibold leading-none">
            {title} <span className="font-mono text-[10px] font-medium opacity-75">{time}</span>
          </span>
        </>
      ) : (
        <>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white/35 dark:bg-black/20">{icon}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold leading-tight">{title}</span>
            <span className="block font-mono text-[11px] font-medium leading-tight opacity-75">{time}</span>
          </span>
        </>
      )}
    </div>
  );
}

function DesktopSchedule({ c }: { c: UseCaseCopy }) {
  const hours = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
  return (
    <div className="hidden h-[430px] px-4 pb-4 sm:block lg:px-5" data-testid="usecase-desktop-schedule">
      <div className="grid h-full grid-cols-[4.2rem_minmax(0,1fr)] overflow-hidden rounded-2xl bg-surface-0 ring-1 ring-foreground/5">
        <div className="relative bg-surface-1/60">
          {hours.map((hour, index) => (
            <span
              key={hour}
              className="absolute right-2 font-mono text-[11px] font-medium text-foreground-subtle"
              style={{ top: `${index * 10}%`, transform: index === 0 ? "translateY(0)" : index === hours.length - 1 ? "translateY(-100%)" : "translateY(-50%)" }}
            >
              {hour}
            </span>
          ))}
        </div>
        <div className="relative">
          {hours.slice(0, -1).map((hour, index) => (
            <div key={hour} className="absolute inset-x-0" style={{ top: `${index * 10}%`, borderTop: "1px dashed var(--border)", opacity: 0.8 }} />
          ))}
          <div className="absolute inset-x-0" style={{ top: "100%", borderTop: "1px solid var(--border)" }} />
          <EventCard
            icon={<Repeat2 className="size-3.5" aria-hidden />}
            title={c.practice}
            time="07:00–07:30"
            className="bg-emerald-600/12 text-emerald-800 ring-emerald-600/20 dark:text-emerald-200"
            style={{ top: "0%", height: "calc(5% - 2px)" }}
            compact
          />
          <EventCard
            icon={<Clock3 className="size-3.5" aria-hidden />}
            title={c.designReview}
            time="10:20–11:10"
            className="bg-orange-500/14 text-orange-800 ring-orange-500/25 dark:text-orange-200"
            style={{ top: "33.3%", height: "calc(8.3% - 2px)", minHeight: 36 }}
          />
          <EventCard
            icon={<FileText className="size-3.5" aria-hidden />}
            title={c.release}
            time="11:10–12:40"
            className="bg-primary/14 text-primary ring-primary/25"
            style={{ top: "41.7%", height: "calc(15% - 2px)" }}
          />
          <EventCard
            icon={<Phone className="size-3.5" aria-hidden />}
            title={c.customer}
            time="13:00–14:00"
            className="bg-foreground text-background ring-foreground/20"
            style={{ top: "60%", height: "calc(10% - 2px)" }}
          />
        </div>
      </div>
    </div>
  );
}

function MobileSchedule({ c }: { c: UseCaseCopy }) {
  const rows = [
    { time: "07:00", title: c.practice, meta: "07:00–07:30", icon: <Repeat2 className="size-4" aria-hidden />, className: "bg-emerald-600/12 text-emerald-800 dark:text-emerald-200" },
    { time: "10:20", title: c.designReview, meta: "10:20–11:10", icon: <Clock3 className="size-4" aria-hidden />, className: "bg-orange-500/14 text-orange-800 dark:text-orange-200" },
    { time: "11:10", title: c.release, meta: "11:10–12:40", icon: <FileText className="size-4" aria-hidden />, className: "bg-primary/14 text-primary" },
    { time: "13:00", title: c.customer, meta: "13:00–14:00", icon: <Phone className="size-4" aria-hidden />, className: "bg-foreground text-background" },
  ];
  return (
    <div className="grid gap-2 px-4 pb-4 sm:hidden" data-testid="usecase-mobile-schedule">
      {rows.map((row) => (
        <div key={row.time} className="grid grid-cols-[3.4rem_1fr] items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-foreground-subtle">{row.time}</span>
          <div className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 ${row.className}`}>
            {row.icon}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{row.title}</span>
              <span className="block font-mono text-[11px] opacity-75">{row.meta}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function UseCaseVisual({ lang }: { lang: Lang }) {
  const c = COPY[lang === "ja" ? "ja" : "en"];

  return (
    <figure className="overflow-hidden rounded-3xl bg-surface-0 text-left shadow-[0_28px_90px_-46px_rgba(17,18,23,0.38)] ring-1 ring-foreground/5">
      <div className="hidden flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex sm:px-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-foreground-subtle">{c.fixture}</p>
          <p className="mt-1 text-sm font-semibold text-foreground">{c.dayLabel}</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          <Clock3 className="size-3.5" aria-hidden />
          {c.release} · {c.duration} · {c.due}
        </div>
      </div>

      <div className="grid lg:grid-cols-[310px_minmax(0,1fr)]">
        <div className="bg-surface-1/70 px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div><h3 className="text-sm font-semibold text-foreground">{c.input}</h3><p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-foreground-subtle sm:hidden">{c.fixture}</p></div>
            <ArrowRight className="hidden size-4 text-primary lg:block" aria-hidden />
          </div>
          <div className="mt-3 grid gap-2.5">
            <div className="rounded-2xl bg-surface-0 p-2.5 shadow-[0_1px_0_rgba(17,18,23,0.04),inset_0_0_0_1px_var(--surface-3)] sm:p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle">
                  <FileText className="size-3.5 text-primary" aria-hidden />
                  {c.createTask}
                </div>
                <span className="rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background">{c.create}</span>
              </div>
              <div className="mt-2 rounded-xl bg-surface-1 px-3 py-2 text-sm font-semibold text-foreground ring-1 ring-foreground/5 sm:mt-2.5 sm:py-2.5">
                {c.release}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-2">
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{c.duration}</span>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">{c.due}</span>
              </div>
            </div>
            <div className="hidden gap-2.5 sm:grid">
              <InputCard icon={<Repeat2 className="size-4" aria-hidden />} title={c.practice} meta={c.recurrence} />
              <InputCard icon={<Clock3 className="size-4" aria-hidden />} title={c.designReview} meta={c.designPlanned} />
              <InputCard icon={<ShieldCheck className="size-4" aria-hidden />} title={c.customer} meta={c.fixed} detail={c.protected} tone="fixed" />
            </div>
            <div className="grid gap-1.5 rounded-2xl bg-surface-0 px-3.5 py-3 text-xs text-foreground-muted sm:hidden">
              <span className="flex items-center gap-2"><Repeat2 className="size-3.5 text-primary" aria-hidden />{c.practice} · {c.recurrence}</span>
              <span className="flex items-center gap-2"><Clock3 className="size-3.5 text-primary" aria-hidden />{c.designReview} · {c.designPlanned}</span>
              <span className="flex items-center gap-2"><ShieldCheck className="size-3.5 text-foreground" aria-hidden />{c.customer} · {c.fixed}</span>
            </div>
          </div>
        </div>

        <div className="relative min-w-0 bg-surface-0">
          <div className="flex items-center justify-between px-4 py-3 sm:px-5">
            <h3 className="text-sm font-semibold text-foreground">{c.output}</h3>
            <span className="hidden rounded-full bg-primary/10 px-2.5 py-1 text-caption font-semibold text-primary sm:inline-flex">{c.autoPlaced}</span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-caption font-semibold text-primary sm:hidden">{c.autoPlacedShort}</span>
          </div>
          <DesktopSchedule c={c} />
          <MobileSchedule c={c} />
        </div>
      </div>

      <figcaption className="px-4 py-3 text-sm leading-relaxed text-foreground-muted sm:px-5">
        {c.result}
      </figcaption>
    </figure>
  );
}
