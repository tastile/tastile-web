import { capabilityVisualCopy, type PublicExplanationLocale } from "./visual-copy";

const ink = "var(--foreground)";
const muted = "var(--foreground-muted)";
const subtle = "var(--foreground-subtle)";
const surface = "var(--surface-1)";
const line = "var(--border-strong)";
const blue = "#3867d6";
const blueLight = "color-mix(in srgb, #3867d6 20%, transparent)";
const mint = "#189a76";
const mintLight = "color-mix(in srgb, #189a76 20%, transparent)";
const amber = "#c98712";
const amberLight = "color-mix(in srgb, #c98712 22%, transparent)";
const violet = "#7357c8";
const violetLight = "color-mix(in srgb, #7357c8 20%, transparent)";
const red = "var(--danger)";
const gray = "var(--foreground-subtle)";

function T({ x, y, children, size = 15, weight = 650, fill = ink, anchor = "start", opacity = 1, letterSpacing }: {
  x: number | string;
  y: number | string;
  children: React.ReactNode;
  size?: number | string;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  letterSpacing?: number;
}) {
  const numericSize = typeof size === "number" ? size : Number.parseFloat(size);
  const textClass = numericSize <= 12 ? "viz-small" : numericSize <= 15.5 ? "viz-medium" : "viz-large";
  return (
    <text className={textClass} x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} opacity={opacity} letterSpacing={letterSpacing}>
      {children}
    </text>
  );
}

function Arrow({ x1, y1, x2, y2, color = ink, marker, dashed = true, width = 2.4, className = "" }: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  marker: string;
  dashed?: boolean;
  width?: number;
  className?: string;
}) {
  const mid = (x1 + x2) / 2;
  return (
    <path
      className={className}
      d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "6 7" : undefined}
      opacity="0.72"
      markerEnd={`url(#${marker})`}
    />
  );
}

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}Arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill={ink} />
      </marker>
      <pattern id={`${id}Hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="var(--surface-2)" />
        <line x1="0" y1="0" x2="0" y2="8" stroke={gray} strokeWidth="1.4" opacity="0.7" />
      </pattern>
    </defs>
  );
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return <T x={x} y={y} size="12" weight={900} fill={subtle} letterSpacing={1.7}>{children}</T>;
}

function RequirementsConstraintsVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].requirements;
  const rows = [
    [c.total, blue, blueLight, 0],
    [c.segment, mint, mintLight, 1],
    [c.window, violet, violetLight, 2],
    [c.deadline, amber, amberLight, 3],
    [c.priority, red, "color-mix(in srgb, var(--danger) 16%, transparent)", 4],
    [c.fixed, gray, `url(#reqHatch)`, 5],
  ] as const;
  return (
    <svg className={className} viewBox="0 0 760 480" role="img" aria-label={c.aria}>
      <Defs id="req" />
      <Label x={34} y={38}>{c.inputs}</Label>
      {rows.map(([label, color, fill, index]) => {
        const y = 58 + index * 54;
        return (
          <g key={label}>
            <rect x="34" y={y} width="205" height="38" rx="15" fill={fill} stroke={color} strokeWidth="1.8" />
            <T x={52} y={y + 25} size="14" weight={800} fill={color}>{label}</T>
            <Arrow x1={239} y1={y + 19} x2={310} y2={210} color={color} marker="reqArrow" width={1.9} />
          </g>
        );
      })}
      <rect x="310" y="135" width="174" height="150" rx="28" fill={surface} stroke={blue} strokeWidth="2.4" />
      <T x={397} y="188" size="24" weight={900} fill={blue} anchor="middle">{c.activity}</T>
      <T x={397} y="224" size="13" weight={800} fill={muted} anchor="middle">{c.composed}</T>
      <rect x="333" y="244" width="128" height="14" rx="7" fill={blueLight} stroke={blue} strokeWidth="1.2" />
      <T x={397} y="256" size="10" weight={800} fill={blue} anchor="middle">240</T>
      <Arrow x1={484} y1={210} x2={538} y2={210} color={blue} marker="reqArrow" dashed={false} width={3.2} />
      <rect x="540" y="82" width="184" height="282" rx="28" fill="color-mix(in srgb, var(--primary) 8%, var(--surface-1))" stroke={blue} strokeWidth="2" />
      <T x={632} y="116" size="13" weight={900} fill={blue} anchor="middle">{c.output}</T>
      <rect x="566" y="142" width="132" height="56" rx="14" fill={violetLight} stroke={violet} strokeWidth="1.6" />
      <T x={632} y="175" size="13" weight={850} fill={violet} anchor="middle">19:00–22:00</T>
      <rect x="566" y="215" width="66" height="30" rx="10" fill={blue} />
      <rect x="640" y="215" width="58" height="30" rx="10" fill={blue} opacity="0.82" />
      <T x={599} y="235" size="11" weight={850} fill="white" anchor="middle">60</T>
      <T x={669} y="235" size="11" weight={850} fill="white" anchor="middle">90</T>
      <line x1="566" y1="278" x2="698" y2="278" stroke={amber} strokeWidth="3" />
      <T x={632} y="299" size="12" weight={850} fill={amber} anchor="middle">Fri 23:59</T>
      <rect x="566" y="318" width="132" height="22" rx="9" fill={`url(#reqHatch)`} stroke={gray} strokeWidth="1.2" />
      <T x={380} y="440" size="15" weight={750} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}

function RecurringGenerationVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].recurring;
  const weeks = [0, 1, 2];
  return (
    <svg className={className} viewBox="0 0 760 520" role="img" aria-label={c.aria}>
      <Defs id="rec" />
      <style>{`@media (prefers-reduced-motion: no-preference){.rec-flow{animation:rec-dash 1.8s linear infinite}}@keyframes rec-dash{to{stroke-dashoffset:-26}}`}</style>
      <rect x="34" y="90" width="190" height="148" rx="26" fill={mintLight} stroke={mint} strokeWidth="2.2" />
      <T x={129} y="128" size="15" weight={900} fill={mint} anchor="middle">{c.source}</T>
      <T x={129} y="162" size="16" weight={850} fill={ink} anchor="middle">{c.rule}</T>
      <T x={129} y="196" size="13" weight={750} fill={muted} anchor="middle">{c.period}</T>
      <Arrow className="rec-flow" x1={224} y1={164} x2={286} y2={164} color={mint} marker="recArrow" width={3} />
      <Label x={292} y={56}>{c.generated}</Label>
      {weeks.map((week) => {
        const y = 78 + week * 92;
        return (
          <g key={week}>
            <rect x="292" y={y} width="410" height="66" rx="17" fill={surface} stroke={line} strokeWidth="1.3" />
            {[0, 1].map((day) => {
              const x = 318 + day * 178;
              const skipped = week === 2 && day === 1;
              const placed = !skipped && !(week === 2 && day === 0);
              return (
                <g key={`${week}-${day}`}>
                  <rect x={x} y={y + 16} width="142" height="34" rx="11" fill={skipped ? "var(--surface-2)" : placed ? mint : "transparent"} stroke={skipped ? gray : mint} strokeWidth="1.8" strokeDasharray={skipped ? "5 5" : undefined} opacity={skipped ? 0.6 : 1} />
                  <T x={x + 71} y={y + 38} size="12" weight={850} fill={skipped ? subtle : placed ? "white" : mint} anchor="middle">
                    {`${day === 0 ? c.tue : c.thu} 07:10`}
                  </T>
                </g>
              );
            })}
          </g>
        );
      })}
      <T x={292} y={374} size="13" weight={800} fill={muted}>{c.placements}</T>
      <rect x="292" y="392" width="410" height="54" rx="16" fill={surface} stroke={line} strokeWidth="1.3" />
      {[0, 1, 2].map((index) => (
        <rect key={index} x={318 + index * 104} y={406} width="76" height="24" rx="8" fill={index === 2 ? "transparent" : blue} stroke={index === 2 ? blue : "none"} strokeWidth="1.6" strokeDasharray={index === 2 ? "5 4" : undefined} />
      ))}
      <rect x="34" y="404" width="16" height="16" rx="5" fill={mint} />
      <T x={58} y={418} size="13" weight={750} fill={muted}>{c.placed}</T>
      <rect x="142" y="404" width="16" height="16" rx="5" fill="transparent" stroke={mint} strokeWidth="1.7" />
      <T x={166} y={418} size="13" weight={750} fill={muted}>{c.occurrence}</T>
      <T x={380} y={486} size="15" weight={750} fill={muted} anchor="middle">{c.note}</T>
      <T x={640} y={332} size="12" weight={800} fill={subtle}>{c.skipped}</T>
    </svg>
  );
}

function TimePlacementVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].placement;
  return (
    <svg className={className} viewBox="0 0 760 500" role="img" aria-label={c.aria}>
      <Defs id="place" />
      {[
        [c.meal, blue, 82],
        [c.laundry, mint, 158],
        [c.clean, amber, 234],
      ].map(([label, color, y]) => (
        <g key={label as string}>
          <rect x="34" y={y as number} width="196" height="52" rx="16" fill={surface} stroke={color as string} strokeWidth="1.9" />
          <T x={52} y={(y as number) + 32} size="13.5" weight={850} fill={color as string}>{label as string}</T>
        </g>
      ))}

      <Label x={260} y={40}>{c.resource}</Label>
      <rect x="260" y="70" width="432" height="112" rx="22" fill={surface} stroke={line} strokeWidth="1.6" />
      <T x={260} y={98} size="11" weight={700} fill={subtle}>18:00</T>
      <T x={692} y={98} size="11" weight={700} fill={subtle} anchor="end">22:00</T>

      <rect x="260" y="108" width="162" height="50" rx="10" fill="transparent" stroke={blue} strokeWidth="1.5" strokeDasharray="5 5" />
      <T x={341} y="138" size="11" weight={850} fill={blue} anchor="middle">{c.open90}</T>

      <rect x="422" y="108" width="54" height="50" fill={`url(#placeHatch)`} stroke={gray} strokeWidth="1.4" />
      <T x={449} y="176" size="9.8" weight={850} fill={muted} anchor="middle">{c.fixed}</T>

      <rect x="476" y="108" width="108" height="50" rx="10" fill={blue} />
      <T x={530} y="138" size="12" weight={850} fill="white" anchor="middle">60</T>
      <rect x="584" y="108" width="81" height="50" rx="10" fill={mint} />
      <T x={624} y="138" size="12" weight={850} fill="white" anchor="middle">45</T>
      <rect x="665" y="108" width="27" height="50" rx="8" fill="transparent" stroke={amber} strokeWidth="1.4" strokeDasharray="4 4" />
      <T x={679} y="137" size="8.5" weight={800} fill={amber} anchor="middle">15</T>

      <T x={341} y="92" size="9.8" weight={800} fill={subtle} anchor="middle">90</T>
      <T x={584} y="92" size="9.8" weight={800} fill={subtle} anchor="middle">120</T>

      <path d="M 230 108 C 238 62, 272 52, 330 52 H 498 C 520 52, 530 76, 530 108" fill="none" stroke={blue} strokeWidth="2.4" strokeDasharray="6 7" opacity="0.72" markerEnd="url(#placeArrow)" />
      <path d="M 230 184 C 318 224, 520 224, 610 170 C 618 165, 622 161, 624 158" fill="none" stroke={mint} strokeWidth="2.4" strokeDasharray="6 7" opacity="0.72" markerEnd="url(#placeArrow)" />
      <Arrow x1={230} y1={260} x2={278} y2={302} color={amber} marker="placeArrow" />

      <rect x="260" y="278" width="206" height="66" rx="17" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.8" />
      <T x={363} y="304" size="12.5" weight={900} fill={red} anchor="middle">{c.unplaced}</T>
      <T x={363} y="328" size="10.8" weight={800} fill={red} anchor="middle">{c.continuous}</T>

      <rect x="492" y="278" width="200" height="66" rx="17" fill={surface} stroke={amber} strokeWidth="1.7" />
      <T x={592} y="304" size="12.5" weight={900} fill={amber} anchor="middle">{c.fragments}</T>
      <T x={592} y="328" size="11.5" weight={800} fill={muted} anchor="middle">{c.reason}</T>
      <path d="M 466 311 C 476 311, 480 311, 490 311" fill="none" stroke={red} strokeWidth="2.2" strokeDasharray="5 5" markerEnd="url(#placeArrow)" />

      <T x={260} y={382} size="11.5" weight={850} fill={subtle}>105</T>
      <rect x="306" y="366" width="189" height="20" rx="8" fill="transparent" stroke={red} strokeWidth="1.8" strokeDasharray="5 4" />
      <T x={505} y={382} size="11" weight={800} fill={red}>{c.continuous}</T>

      <T x={260} y={422} size="11.5" weight={850} fill={subtle}>90 + 15</T>
      <rect x="326" y="406" width="162" height="20" rx="7" fill={blueLight} stroke={blue} strokeWidth="1.3" />
      <rect x="504" y="406" width="27" height="20" rx="7" fill={amberLight} stroke={amber} strokeWidth="1.3" />
      <T x={541} y={422} size="11" weight={800} fill={muted}>{c.fragments}</T>

      <T x={260} y={456} size="12" weight={750} fill={muted}>{c.output}</T>
      <T x={380} y={482} size="14.5" weight={750} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}

function ExecutionCompletionVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].execution;
  return (
    <svg className={className} viewBox="0 0 760 500" role="img" aria-label={c.aria}>
      <Defs id="execcomp" />
      <Label x={34} y={40}>{c.facts}</Label>
      <rect x="34" y="72" width="410" height="88" rx="20" fill={surface} stroke={line} strokeWidth="1.4" />
      <T x={52} y={100} size="12" weight={800} fill={subtle}>19:00</T>
      <T x={426} y={100} size="12" weight={800} fill={subtle} anchor="end">20:30</T>
      <rect x="34" y="112" width="410" height="20" rx="9" fill="transparent" stroke={blue} strokeWidth="1.8" strokeDasharray="6 5" />
      <T x={239} y={83} size="12" weight={850} fill={blue} anchor="middle">{c.plan}</T>
      <rect x="66" y="170" width="106" height="34" rx="10" fill={blue} />
      <T x={119} y="192" size="12" weight={850} fill="white" anchor="middle">{c.active23}</T>
      <rect x="172" y="170" width="46" height="34" rx="10" fill={amberLight} stroke={amber} strokeWidth="1.8" />
      <T x={195} y="192" size="11" weight={850} fill={amber} anchor="middle">{c.pause}</T>
      <rect x="218" y="170" width="216" height="34" rx="10" fill={blue} />
      <T x={326} y="192" size="12" weight={850} fill="white" anchor="middle">{c.active47}</T>
      <line x1="66" y1="220" x2="434" y2="220" stroke={line} strokeWidth="1.4" />
      <T x={66} y={242} size="11" weight={700} fill={subtle}>19:12</T>
      <T x={434} y={242} size="11" weight={700} fill={subtle} anchor="end">20:32</T>
      <rect x="500" y="70" width="224" height="270" rx="26" fill="color-mix(in srgb, var(--primary) 8%, var(--surface-1))" stroke={blue} strokeWidth="1.8" />
      <T x={612} y="106" size="13" weight={900} fill={blue} anchor="middle">{c.rule}</T>
      <rect x="528" y="132" width="168" height="42" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
      <T x={612} y="159" size="13" weight={800} fill={ink} anchor="middle">{c.required}</T>
      <Arrow x1={444} y1={188} x2={520} y2={210} color={blue} marker="execcompArrow" />
      <rect x="528" y="194" width="168" height="50" rx="13" fill={blueLight} stroke={blue} strokeWidth="1.5" />
      <T x={612} y="224" size="13" weight={850} fill={blue} anchor="middle">{c.counted}</T>
      <rect x="528" y="264" width="168" height="44" rx="13" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.5" />
      <T x={612} y="292" size="14" weight={900} fill={red} anchor="middle">{c.unmet}</T>
      <T x={612} y="328" size="11.5" weight={750} fill={muted} anchor="middle">{c.derived}</T>
      <path d="M 120 360 C 250 404, 492 398, 612 344" fill="none" stroke={line} strokeWidth="1.6" strokeDasharray="5 6" />
      <T x={380} y={454} size="15" weight={750} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}

function ReplanningDecisionVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].replanning;
  return (
    <svg className={className} viewBox="0 0 760 540" role="img" aria-label={c.aria}>
      <Defs id="replan" />
      <style>{`@media (prefers-reduced-motion: no-preference){.replan-flow{animation:replan-dash 2s linear infinite}}@keyframes replan-dash{to{stroke-dashoffset:-28}}`}</style>
      <rect x="280" y="34" width="200" height="48" rx="20" fill={amberLight} stroke={amber} strokeWidth="2" />
      <T x={380} y="64" size="14" weight={900} fill={amber} anchor="middle">{c.change}</T>
      <g>
        <T x={42} y={116} size="13" weight={900} fill={subtle}>{c.before}</T>
        <rect x="34" y="136" width="320" height="230" rx="24" fill={surface} stroke={line} strokeWidth="1.5" />
        <rect x="58" y="166" width="116" height="48" rx="12" fill={`url(#replanHatch)`} stroke={gray} strokeWidth="1.4" />
        <T x={116} y="195" size="11" weight={850} fill={muted} anchor="middle">{c.finished}</T>
        <rect x="188" y="166" width="104" height="48" rx="12" fill={blue} />
        <T x={240} y="195" size="12" weight={850} fill="white" anchor="middle">{c.futureBlock}</T>
        <rect x="58" y="238" width="150" height="42" rx="12" fill={mint} opacity="0.88" />
        <rect x="218" y="238" width="74" height="42" rx="12" fill={violet} opacity="0.88" />
        <rect x="58" y="302" width="234" height="28" rx="10" fill="transparent" stroke={line} strokeWidth="1.3" strokeDasharray="5 5" />
      </g>
      <g>
        <T x={408} y={116} size="13" weight={900} fill={subtle}>{c.after}</T>
        <rect x="400" y="136" width="320" height="230" rx="24" fill={surface} stroke={line} strokeWidth="1.5" />
        <rect x="424" y="166" width="116" height="48" rx="12" fill={`url(#replanHatch)`} stroke={gray} strokeWidth="1.4" />
        <T x={482} y="195" size="11" weight={850} fill={muted} anchor="middle">{c.finished}</T>
        <rect x="554" y="166" width="76" height="48" rx="12" fill={`url(#replanHatch)`} stroke={amber} strokeWidth="1.8" />
        <T x={592} y="195" size="11" weight={850} fill={amber} anchor="middle">{c.newBlock}</T>
        <rect x="424" y="238" width="110" height="42" rx="12" fill={blue} opacity="0.92" />
        <rect x="544" y="238" width="86" height="42" rx="12" fill={mint} opacity="0.9" />
        <rect x="640" y="238" width="56" height="42" rx="12" fill="color-mix(in srgb, var(--danger) 14%, transparent)" stroke={red} strokeWidth="1.7" />
        <T x={668} y="302" size="10" weight={850} fill={red} anchor="middle">{c.conflict}</T>
      </g>
      <path className="replan-flow" d="M 480 58 C 574 58, 674 70, 674 118 C 674 148, 650 158, 630 166" fill="none" stroke={amber} strokeWidth="3" strokeDasharray="7 7" markerEnd="url(#replanArrow)" />
      <T x={176} y={402} size="12.5" weight={800} fill={muted}>{c.protected}</T>
      <T x={556} y={402} size="12.5" weight={800} fill={amber}>{c.future}</T>
      <rect x="190" y="432" width="380" height="52" rx="20" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.7" />
      <T x={380} y="464" size="14" weight={850} fill={red} anchor="middle">{c.decision}</T>
      <T x={380} y={518} size="14.5" weight={750} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}

function BackendApiVisual({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].backend;
  const inputs = [
    [c.declarations, blue, 100],
    [c.facts, mint, 190],
    [c.changes, amber, 280],
  ] as const;
  return (
    <svg className={className} viewBox="0 0 760 540" role="img" aria-label={c.aria}>
      <Defs id="backend" />
      {inputs.map(([label, color, y]) => (
        <g key={label}>
          <rect x="34" y={y} width="176" height="54" rx="17" fill={surface} stroke={color} strokeWidth="1.9" />
          <T x={122} y={y + 33} size="14" weight={850} fill={color} anchor="middle">{label}</T>
          <Arrow x1={210} y1={y + 27} x2={282} y2={210} color={color} marker="backendArrow" width={2.1} />
        </g>
      ))}
      <rect x="284" y="92" width="184" height="292" rx="32" fill="color-mix(in srgb, var(--primary) 10%, var(--surface-1))" stroke={blue} strokeWidth="2.2" />
      <T x={376} y="126" size="20" weight={950} fill={blue} anchor="middle">Core</T>
      {[
        [c.materialize, 168],
        [c.resolve, 236],
        [c.derive, 304],
      ].map(([label, y], index) => {
        const top = (y as number) - 28;
        return (
          <g key={label as string}>
            <rect x="312" y={top} width="128" height="56" rx="15" fill={surface} stroke={blue} strokeWidth="1.3" />
            <T x={376} y={top + 18} size="12.5" weight={850} fill={blue} anchor="middle">{label as string}</T>
            {index === 0 ? (
              <g>
                <rect x="321" y={top + 28} width="34" height="16" rx="7" fill={blueLight} stroke={blue} strokeWidth="1" />
                <T x="338" y={top + 40} size="8.5" weight={850} fill={blue} anchor="middle">30m</T>
                <line x1="358" y1={top + 36} x2="378" y2={top + 36} stroke={blue} strokeWidth="1.4" markerEnd="url(#backendArrow)" />
                <circle cx="394" cy={top + 36} r="7" fill={mint} />
                <circle cx="414" cy={top + 36} r="7" fill={mint} opacity="0.82" />
              </g>
            ) : null}
            {index === 1 ? (
              <g>
                <circle cx="334" cy={top + 36} r="7" fill="transparent" stroke={mint} strokeWidth="2" />
                <line x1="348" y1={top + 36} x2="374" y2={top + 36} stroke={blue} strokeWidth="1.4" markerEnd="url(#backendArrow)" />
                <rect x="382" y={top + 28} width="42" height="16" rx="6" fill={blue} />
              </g>
            ) : null}
            {index === 2 ? (
              <g>
                <rect x="319" y={top + 28} width="20" height="16" rx="5" fill={violet} />
                <rect x="341" y={top + 28} width="10" height="16" rx="4" fill={amberLight} stroke={amber} strokeWidth="1" />
                <rect x="353" y={top + 28} width="28" height="16" rx="5" fill={violet} />
                <line x1="384" y1={top + 36} x2="397" y2={top + 36} stroke={blue} strokeWidth="1.3" markerEnd="url(#backendArrow)" />
                <rect x="401" y={top + 28} width="28" height="16" rx="7" fill={blueLight} stroke={blue} strokeWidth="1" />
                <T x="415" y={top + 39} size="8" weight={850} fill={blue} anchor="middle">70/90</T>
              </g>
            ) : null}
            {index < 2 ? <line x1="376" y1={top + 57} x2="376" y2={top + 67} stroke={blue} strokeWidth="1.8" markerEnd="url(#backendArrow)" /> : null}
          </g>
        );
      })}
      <rect x="520" y="94" width="204" height="76" rx="20" fill={blueLight} stroke={blue} strokeWidth="1.8" />
      <T x={622} y="126" size="14" weight={900} fill={blue} anchor="middle">{c.effective}</T>
      <T x={622} y="151" size="11.5" weight={700} fill={muted} anchor="middle">{c.effectiveDetail}</T>
      <rect x="520" y="198" width="204" height="76" rx="20" fill={mintLight} stroke={mint} strokeWidth="1.8" />
      <T x={622} y="230" size="14" weight={900} fill={mint} anchor="middle">{c.readModel}</T>
      <T x={622} y="255" size="11.5" weight={700} fill={muted} anchor="middle">{c.readModelDetail}</T>
      <rect x="520" y="302" width="204" height="58" rx="18" fill={surface} stroke={amber} strokeWidth="1.8" />
      <T x={622} y="337" size="13" weight={850} fill={amber} anchor="middle">{c.sync}</T>
      <path d="M 468 210 C 492 210, 496 140, 520 132" fill="none" stroke={blue} strokeWidth="2.4" markerEnd="url(#backendArrow)" />
      <Arrow x1={468} y1={210} x2={520} y2={236} color={blue} marker="backendArrow" dashed={false} width={3} />
      <line x1="622" y1="170" x2="622" y2="198" stroke={blue} strokeWidth="1.9" strokeDasharray="4 5" markerEnd="url(#backendArrow)" />
      <line x1="622" y1="274" x2="622" y2="302" stroke={mint} strokeWidth="1.9" strokeDasharray="4 5" markerEnd="url(#backendArrow)" />
      <path d="M 622 360 C 622 400, 580 414, 540 430" fill="none" stroke={line} strokeWidth="2" markerEnd="url(#backendArrow)" />
      <path d="M 622 360 C 622 414, 622 424, 622 438" fill="none" stroke={line} strokeWidth="2" markerEnd="url(#backendArrow)" />
      <path d="M 622 360 C 622 400, 664 414, 704 430" fill="none" stroke={line} strokeWidth="2" markerEnd="url(#backendArrow)" />
      {[
        ["web", 520],
        ["native", 604],
        ["API", 688],
      ].map(([label, x]) => (
        <g key={label as string}>
          <rect x={(x as number) - 36} y="432" width="72" height="42" rx="15" fill={surface} stroke={line} strokeWidth="1.4" />
          <T x={x as number} y={459} size="12.5" weight={800} fill={muted} anchor="middle">{label as string}</T>
        </g>
      ))}
      <T x={34} y={424} size="13" weight={800} fill={subtle}>{c.clients}</T>
      <line x1="520" y1="474" x2="520" y2="492" stroke={amber} strokeWidth="2" />
      <line x1="604" y1="474" x2="604" y2="492" stroke={amber} strokeWidth="2" />
      <line x1="688" y1="474" x2="688" y2="492" stroke={amber} strokeWidth="2" />
      <path d="M 688 492 H 122 V 342" fill="none" stroke={amber} strokeWidth="2.4" strokeDasharray="7 6" markerEnd="url(#backendArrow)" />
      <T x={380} y={486} size="10.5" weight={850} fill={amber} anchor="middle">{c.commandInput}</T>
      <T x={380} y={524} size="14.5" weight={750} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}

export function CapabilityOverviewVisual({ lang, variant = "full", className = "" }: { lang: PublicExplanationLocale; variant?: "full" | "compact"; className?: string }) {
  const c = capabilityVisualCopy[lang].overview;
  if (variant === "compact") {
    const rows = [
      [c.declare, blue, blueLight, "declare"],
      [c.generate, mint, mintLight, "generate"],
      [c.resolve, blue, "transparent", "resolve"],
      [c.execute, violet, violetLight, "execute"],
      [c.adjust, amber, amberLight, "adjust"],
    ] as const;
    return (
      <svg className={className} viewBox="0 0 420 720" role="img" aria-label={c.aria}>
        <Defs id="overviewCompact" />
        <path d="M 210 98 C 210 152, 210 188, 210 224 S 210 314, 210 350 S 210 440, 210 476 S 210 548, 210 588" fill="none" stroke={line} strokeWidth="2.6" strokeDasharray="7 8" opacity="0.72" />
        {rows.map(([label, color, fill, kind], index) => {
          const y = 38 + index * 96;
          return (
            <g key={kind}>
              <rect x="42" y={y} width="336" height="74" rx="22" fill={fill} stroke={color} strokeWidth="2" />
              {kind === "declare" ? (
                <g>
                  <rect x="70" y={y + 22} width="72" height="12" rx="6" fill={blue} />
                  <rect x="70" y={y + 43} width="46" height="10" rx="5" fill={amber} />
                </g>
              ) : null}
              {kind === "generate" ? (
                <path d={`M 104 ${y + 22} L 78 ${y + 55} M 104 ${y + 22} L 104 ${y + 58} M 104 ${y + 22} L 130 ${y + 55}`} fill="none" stroke={mint} strokeWidth="2.5" />
              ) : null}
              {kind === "resolve" ? (
                <g>
                  <rect x="70" y={y + 21} width="48" height="16" rx="6" fill={blue} />
                  <rect x="122" y={y + 21} width="28" height="16" rx="6" fill={mint} />
                  <rect x="70" y={y + 45} width="80" height="9" rx="4.5" fill={`url(#overviewCompactHatch)`} />
                </g>
              ) : null}
              {kind === "execute" ? (
                <g>
                  <rect x="70" y={y + 28} width="32" height="18" rx="6" fill={violet} />
                  <rect x="106" y={y + 28} width="15" height="18" rx="5" fill={amberLight} stroke={amber} strokeWidth="1.2" />
                  <rect x="125" y={y + 28} width="34" height="18" rx="6" fill={violet} />
                </g>
              ) : null}
              {kind === "adjust" ? (
                <path d={`M 74 ${y + 38} C 92 ${y + 18}, 122 ${y + 18}, 140 ${y + 38} C 122 ${y + 58}, 92 ${y + 58}, 74 ${y + 38}`} fill="none" stroke={amber} strokeWidth="2.4" markerEnd="url(#overviewCompactArrow)" />
              ) : null}
              <T x="178" y={y + 32} size="18" weight={900} fill={color}>{label}</T>
              <T x="178" y={y + 55} size="11.5" weight={750} fill={muted}>{c[`${kind}Detail` as const]}</T>
            </g>
          );
        })}
        <line x1="210" y1="510" x2="210" y2="585" stroke={line} strokeWidth="2.2" strokeDasharray="5 6" />
        <rect x="42" y="586" width="336" height="62" rx="24" fill="color-mix(in srgb, var(--primary) 10%, var(--surface-1))" stroke={blue} strokeWidth="2" />
        <T x="210" y="623" size="17" weight={900} fill={blue} anchor="middle">{c.backend}</T>
        <rect x="72" y="666" width="276" height="38" rx="17" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.5" />
        <path d="M 72 686 C 18 650, 18 118, 42 78" fill="none" stroke={red} strokeWidth="1.8" strokeDasharray="5 7" opacity="0.72" markerEnd="url(#overviewCompactArrow)" />
        <T x="210" y="691" size="14" weight={850} fill={red} anchor="middle">{c.human}</T>
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 1000 580" role="img" aria-label={c.aria}>
      <Defs id="overview" />
      <path d="M 120 242 C 250 150, 374 150, 500 236 S 748 336, 872 254" fill="none" stroke="var(--border-strong)" strokeWidth="18" opacity="0.1" />
      <path d="M 120 242 C 250 150, 374 150, 500 236 S 748 336, 872 254" fill="none" stroke="var(--border-strong)" strokeWidth="2.4" strokeDasharray="7 8" opacity="0.72" markerEnd="url(#overviewArrow)" />
      <g>
        <rect x="38" y="160" width="142" height="118" rx="24" fill={blueLight} stroke={blue} strokeWidth="2" />
        <T x={109} y="190" size="15" weight={900} fill={blue} anchor="middle">{c.declare}</T>
        <T x={109} y="208" size="10.5" weight={750} fill={muted} anchor="middle">{c.declareDetail}</T>
        <rect x="66" y="224" width="86" height="15" rx="7" fill={blue} opacity="0.85" />
        <rect x="78" y="248" width="62" height="13" rx="7" fill={amber} opacity="0.9" />
      </g>
      <g>
        <rect x="216" y="96" width="138" height="96" rx="22" fill={mintLight} stroke={mint} strokeWidth="2" />
        <T x={285} y="126" size="15" weight={900} fill={mint} anchor="middle">{c.generate}</T>
        <T x={285} y="144" size="10.5" weight={750} fill={muted} anchor="middle">{c.generateDetail}</T>
        <path d="M 285 154 L 250 178 M 285 154 L 285 182 M 285 154 L 320 178" stroke={mint} strokeWidth="2" fill="none" />
      </g>
      <g>
        <rect x="386" y="188" width="200" height="108" rx="24" fill={surface} stroke={blue} strokeWidth="2" />
        <T x={486} y="214" size="15" weight={900} fill={blue} anchor="middle">{c.resolve}</T>
        <T x={486} y="232" size="10.5" weight={750} fill={muted} anchor="middle">{c.resolveDetail}</T>
        <rect x="414" y="242" width="84" height="22" rx="8" fill={blue} />
        <rect x="506" y="242" width="52" height="22" rx="8" fill={mint} />
        <rect x="414" y="270" width="144" height="12" rx="6" fill={`url(#overviewHatch)`} />
      </g>
      <g>
        <rect x="620" y="244" width="132" height="96" rx="22" fill={violetLight} stroke={violet} strokeWidth="2" />
        <T x={686} y="272" size="15" weight={900} fill={violet} anchor="middle">{c.execute}</T>
        <T x={686} y="290" size="10.5" weight={750} fill={muted} anchor="middle">{c.executeDetail}</T>
        <rect x="646" y="300" width="32" height="18" rx="6" fill={violet} />
        <rect x="682" y="300" width="16" height="18" rx="6" fill={amberLight} stroke={amber} />
        <rect x="702" y="300" width="32" height="18" rx="6" fill={violet} />
      </g>
      <g>
        <rect x="788" y="154" width="164" height="124" rx="24" fill={amberLight} stroke={amber} strokeWidth="2" />
        <T x={870} y="184" size="15" weight={900} fill={amber} anchor="middle">{c.adjust}</T>
        <T x={870} y="202" size="10.5" weight={750} fill={muted} anchor="middle">{c.adjustDetail}</T>
        <path d="M 826 230 C 850 204, 890 204, 914 230 C 890 256, 850 256, 826 230" fill="none" stroke={amber} strokeWidth="2.4" markerEnd="url(#overviewArrow)" />
      </g>
      <rect x="126" y="392" width="748" height="70" rx="28" fill="color-mix(in srgb, var(--primary) 10%, var(--surface-1))" stroke={blue} strokeWidth="2" />
      <T x={500} y="434" size="18" weight={900} fill={blue} anchor="middle">{c.backend}</T>
      {[180, 330, 500, 670, 820].map((x) => (
        <line key={x} x1={x} y1="360" x2={x} y2="392" stroke={line} strokeWidth="1.8" strokeDasharray="4 5" />
      ))}
      <path d="M 914 278 C 956 340, 918 424, 836 488" fill="none" stroke={red} strokeWidth="2.2" strokeDasharray="6 7" markerEnd="url(#overviewArrow)" />
      <path d="M 764 512 C 700 500, 648 482, 612 462" fill="none" stroke={amber} strokeWidth="2.2" strokeDasharray="6 7" markerEnd="url(#overviewArrow)" />
      <rect x="694" y="488" width="238" height="48" rx="20" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.6" />
      <T x={813} y="518" size="14" weight={850} fill={red} anchor="middle">{c.human}</T>
      <T x={500} y={558} size="13.5" weight={700} fill={muted} anchor="middle">{c.note}</T>
    </svg>
  );
}


function RequirementsConstraintsCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].requirements;
  const rows = [
    [c.total, blue, blueLight],
    [c.segment, mint, mintLight],
    [c.window, violet, violetLight],
    [c.deadline, amber, amberLight],
    [c.priority, red, "color-mix(in srgb, var(--danger) 16%, transparent)"],
    [c.fixed, gray, "url(#reqCompactHatch)"],
  ] as const;
  return (
    <svg className={className} viewBox="0 0 420 620" role="img" aria-label={c.aria}>
      <Defs id="reqCompact" />
      <T x="210" y="34" size="13" weight={900} fill={subtle} anchor="middle" letterSpacing={1.5}>{c.inputs}</T>
      {rows.map(([label, color, fill], index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const x = 24 + col * 192;
        const y = 58 + row * 54;
        return (
          <g key={label}>
            <rect x={x} y={y} width="180" height="40" rx="14" fill={fill} stroke={color} strokeWidth="1.7" />
            <T x={x + 90} y={y + 26} size="11.5" weight={850} fill={color} anchor="middle">{label}</T>
          </g>
        );
      })}
      <path d="M 210 220 C 210 236, 210 244, 210 258" fill="none" stroke={line} strokeWidth="2.2" strokeDasharray="5 6" markerEnd="url(#reqCompactArrow)" />
      <rect x="96" y="260" width="228" height="116" rx="26" fill={surface} stroke={blue} strokeWidth="2.2" />
      <T x="210" y="302" size="20" weight={900} fill={blue} anchor="middle">{c.activity}</T>
      <T x="210" y="332" size="11.5" weight={800} fill={muted} anchor="middle">{c.composed}</T>
      <rect x="142" y="348" width="136" height="12" rx="6" fill={blueLight} stroke={blue} strokeWidth="1" />
      <path d="M 210 376 C 210 394, 210 402, 210 416" fill="none" stroke={blue} strokeWidth="2.4" markerEnd="url(#reqCompactArrow)" />
      <rect x="58" y="418" width="304" height="128" rx="26" fill="color-mix(in srgb, var(--primary) 8%, var(--surface-1))" stroke={blue} strokeWidth="1.9" />
      <T x="210" y="450" size="12.5" weight={900} fill={blue} anchor="middle">{c.output}</T>
      <rect x="94" y="468" width="108" height="28" rx="10" fill={violetLight} stroke={violet} strokeWidth="1.3" />
      <T x="148" y="487" size="10.5" weight={800} fill={violet} anchor="middle">19:00–22:00</T>
      <rect x="214" y="468" width="52" height="28" rx="9" fill={blue} />
      <T x="240" y="487" size="10.5" weight={850} fill="white" anchor="middle">60</T>
      <rect x="274" y="468" width="52" height="28" rx="9" fill={blue} opacity="0.84" />
      <T x="300" y="487" size="10.5" weight={850} fill="white" anchor="middle">90</T>
      <line x1="94" y1="516" x2="326" y2="516" stroke={amber} strokeWidth="2.6" />
      <T x="210" y="536" size="11" weight={850} fill={amber} anchor="middle">Fri 23:59</T>
      <T x="210" y="592" size="12.5" weight={800} fill={muted} anchor="middle">{c.shortNote}</T>
    </svg>
  );
}

function RecurringGenerationCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].recurring;
  return (
    <svg className={className} viewBox="0 0 420 620" role="img" aria-label={c.aria}>
      <Defs id="recCompact" />
      <rect x="38" y="42" width="344" height="104" rx="24" fill={mintLight} stroke={mint} strokeWidth="2" />
      <T x="210" y="76" size="13" weight={900} fill={mint} anchor="middle">{c.source}</T>
      <T x="210" y="105" size="16" weight={850} fill={ink} anchor="middle">{c.rule}</T>
      <T x="210" y="130" size="11.5" weight={750} fill={muted} anchor="middle">{c.period}</T>
      <path d="M 210 146 C 210 166, 210 176, 210 194" fill="none" stroke={mint} strokeWidth="2.5" strokeDasharray="6 6" markerEnd="url(#recCompactArrow)" />
      <T x="210" y="212" size="12.5" weight={900} fill={subtle} anchor="middle" letterSpacing={1.4}>{c.generated}</T>
      {[0, 1, 2].map((week) => {
        const y = 228 + week * 66;
        return (
          <g key={week}>
            {[0, 1].map((day) => {
              const x = 48 + day * 176;
              const skipped = week === 2 && day === 1;
              const placed = !skipped && !(week === 2 && day === 0);
              return (
                <g key={`${week}-${day}`}>
                  <rect x={x} y={y} width="148" height="42" rx="13" fill={skipped ? "var(--surface-2)" : placed ? mint : "transparent"} stroke={skipped ? gray : mint} strokeWidth="1.7" strokeDasharray={skipped ? "5 5" : undefined} opacity={skipped ? 0.65 : 1} />
                  <T x={x + 74} y={y + 27} size="11.5" weight={850} fill={skipped ? subtle : placed ? "white" : mint} anchor="middle">{`${day === 0 ? c.tue : c.thu} 07:10`}</T>
                </g>
              );
            })}
          </g>
        );
      })}
      <T x="48" y="424" size="12" weight={850} fill={muted}>{c.placements}</T>
      <rect x="48" y="442" width="324" height="60" rx="18" fill={surface} stroke={line} strokeWidth="1.3" />
      {[0, 1, 2].map((index) => (
        <rect key={index} x={72 + index * 92} y={459} width="68" height="24" rx="8" fill={index === 2 ? "transparent" : blue} stroke={index === 2 ? blue : "none"} strokeWidth="1.5" strokeDasharray={index === 2 ? "5 4" : undefined} />
      ))}
      <rect x="48" y="526" width="14" height="14" rx="4" fill={mint} />
      <T x="70" y="538" size="11.5" weight={750} fill={muted}>{c.placed}</T>
      <rect x="164" y="526" width="14" height="14" rx="4" fill="transparent" stroke={mint} strokeWidth="1.6" />
      <T x="186" y="538" size="11.5" weight={750} fill={muted}>{c.occurrence}</T>
      <T x="210" y="590" size="12.5" weight={800} fill={muted} anchor="middle">{c.shortNote}</T>
    </svg>
  );
}

function TimePlacementCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].placement;
  const inputs = [
    [c.meal, blue],
    [c.laundry, mint],
    [c.clean, amber],
  ] as const;
  return (
    <svg className={className} viewBox="0 0 420 620" role="img" aria-label={c.aria}>
      <Defs id="placeCompact" />
      {inputs.map(([label, color], index) => (
        <g key={label}>
          <rect x="38" y={44 + index * 52} width="344" height="40" rx="14" fill={surface} stroke={color} strokeWidth="1.7" />
          <T x="210" y={70 + index * 52} size="12" weight={850} fill={color} anchor="middle">{label}</T>
        </g>
      ))}
      <T x="210" y="218" size="12.5" weight={900} fill={subtle} anchor="middle" letterSpacing={1.4}>{c.resource}</T>
      <rect x="42" y="238" width="336" height="104" rx="20" fill={surface} stroke={line} strokeWidth="1.4" />
      <T x="42" y="264" size="9.5" weight={700} fill={subtle}>18:00</T>
      <T x="378" y="264" size="9.5" weight={700} fill={subtle} anchor="end">22:00</T>
      <T x="105" y="252" size="8.8" weight={800} fill={subtle} anchor="middle">90</T>
      <T x="294" y="252" size="8.8" weight={800} fill={subtle} anchor="middle">120</T>
      <rect x="42" y="274" width="126" height="40" rx="10" fill="transparent" stroke={blue} strokeWidth="1.2" strokeDasharray="4 4" />
      <T x="105" y="299" size="10" weight={850} fill={blue} anchor="middle">{c.open90}</T>
      <rect x="168" y="274" width="42" height="40" fill={`url(#placeCompactHatch)`} stroke={gray} strokeWidth="1.2" />
      <rect x="210" y="274" width="84" height="40" rx="10" fill={blue} />
      <T x="252" y="299" size="11" weight={850} fill="white" anchor="middle">60</T>
      <rect x="294" y="274" width="63" height="40" rx="10" fill={mint} />
      <T x="326" y="299" size="11" weight={850} fill="white" anchor="middle">45</T>
      <rect x="357" y="274" width="21" height="40" rx="7" fill="transparent" stroke={amber} strokeWidth="1.2" strokeDasharray="4 4" />
      <T x="367" y="299" size="7.5" weight={850} fill={amber} anchor="middle">15</T>
      <T x="210" y="334" size="10" weight={800} fill={muted} anchor="middle">{c.fixed}</T>

      <rect x="38" y="376" width="164" height="76" rx="16" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.7" />
      <T x="120" y="402" size="10.5" weight={850} fill={red} anchor="middle">{c.unplaced}</T>
      <T x="120" y="431" size="8.8" weight={850} fill={red} anchor="middle">{c.continuous}</T>
      <path d="M 202 414 C 232 414, 236 414, 260 414" fill="none" stroke={red} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#placeCompactArrow)" />
      <rect x="264" y="376" width="118" height="76" rx="16" fill={surface} stroke={amber} strokeWidth="1.6" />
      <T x="323" y="403" size="9.5" weight={850} fill={amber} anchor="middle">{c.reasonCompact}</T>
      <T x="323" y="428" size="8.5" weight={850} fill={muted} anchor="middle">{c.reason}</T>

      <T x="54" y="492" size="9.5" weight={850} fill={subtle}>105</T>
      <rect x="82" y="478" width="147" height="18" rx="7" fill="transparent" stroke={red} strokeWidth="1.5" strokeDasharray="4 4" />
      <T x="238" y="492" size="8.5" weight={800} fill={red}>{c.continuous}</T>
      <T x="54" y="528" size="9.5" weight={850} fill={subtle}>90+15</T>
      <rect x="104" y="514" width="126" height="18" rx="7" fill={blueLight} stroke={blue} strokeWidth="1.2" />
      <rect x="242" y="514" width="21" height="18" rx="6" fill={amberLight} stroke={amber} strokeWidth="1.2" />
      <T x="272" y="528" size="8.5" weight={800} fill={muted}>{c.reasonCompact}</T>

      <T x="210" y="558" size="11.5" weight={800} fill={muted} anchor="middle">{c.output}</T>
      <T x="210" y="592" size="12" weight={800} fill={muted} anchor="middle">{c.shortNote}</T>
    </svg>
  );
}

function ExecutionCompletionCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].execution;
  return (
    <svg className={className} viewBox="0 0 420 600" role="img" aria-label={c.aria}>
      <Defs id="execCompact" />
      <T x="210" y="36" size="12.5" weight={900} fill={subtle} anchor="middle" letterSpacing={1.4}>{c.facts}</T>
      <rect x="38" y="58" width="344" height="76" rx="20" fill={surface} stroke={line} strokeWidth="1.4" />
      <T x="56" y="84" size="10" weight={800} fill={subtle}>19:00</T>
      <T x="364" y="84" size="10" weight={800} fill={subtle} anchor="end">20:30</T>
      <rect x="38" y="96" width="344" height="18" rx="9" fill="transparent" stroke={blue} strokeWidth="1.7" strokeDasharray="6 5" />
      <T x="210" y="77" size="11" weight={850} fill={blue} anchor="middle">{c.plan}</T>
      <rect x="66" y="164" width="92" height="34" rx="10" fill={blue} />
      <T x="112" y="186" size="10.5" weight={850} fill="white" anchor="middle">{c.active23}</T>
      <rect x="158" y="164" width="40" height="34" rx="10" fill={amberLight} stroke={amber} strokeWidth="1.7" />
      <T x="178" y="186" size="9.5" weight={850} fill={amber} anchor="middle">{c.pause}</T>
      <rect x="198" y="164" width="184" height="34" rx="10" fill={blue} />
      <T x="290" y="186" size="10.5" weight={850} fill="white" anchor="middle">{c.active47}</T>
      <T x="66" y="224" size="9.5" weight={700} fill={subtle}>19:12</T>
      <T x="382" y="224" size="9.5" weight={700} fill={subtle} anchor="end">20:32</T>
      <path d="M 210 240 C 210 258, 210 266, 210 280" fill="none" stroke={blue} strokeWidth="2.2" strokeDasharray="5 6" markerEnd="url(#execCompactArrow)" />
      <rect x="54" y="282" width="312" height="204" rx="26" fill="color-mix(in srgb, var(--primary) 8%, var(--surface-1))" stroke={blue} strokeWidth="1.8" />
      <T x="210" y="316" size="12.5" weight={900} fill={blue} anchor="middle">{c.rule}</T>
      <rect x="84" y="338" width="252" height="38" rx="13" fill={surface} stroke={line} strokeWidth="1.2" />
      <T x="210" y="362" size="11.5" weight={800} fill={ink} anchor="middle">{c.required}</T>
      <rect x="84" y="388" width="252" height="40" rx="13" fill={blueLight} stroke={blue} strokeWidth="1.4" />
      <T x="210" y="413" size="11.5" weight={850} fill={blue} anchor="middle">{c.counted}</T>
      <rect x="84" y="440" width="252" height="34" rx="13" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.4" />
      <T x="210" y="462" size="12" weight={900} fill={red} anchor="middle">{c.unmet}</T>
      <T x="210" y="532" size="12" weight={800} fill={muted} anchor="middle">{c.shortNote}</T>
    </svg>
  );
}

function ReplanningDecisionCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].replanning;
  return (
    <svg className={className} viewBox="0 0 420 660" role="img" aria-label={c.aria}>
      <Defs id="replanCompact" />
      <rect x="80" y="28" width="260" height="48" rx="20" fill={amberLight} stroke={amber} strokeWidth="1.9" />
      <T x="210" y="58" size="13" weight={900} fill={amber} anchor="middle">{c.change}</T>
      <T x="48" y="106" size="12" weight={900} fill={subtle}>{c.before}</T>
      <rect x="38" y="120" width="344" height="140" rx="22" fill={surface} stroke={line} strokeWidth="1.4" />
      <rect x="60" y="144" width="112" height="40" rx="11" fill={`url(#replanCompactHatch)`} stroke={gray} strokeWidth="1.3" />
      <T x="116" y="169" size="10" weight={850} fill={muted} anchor="middle">{c.finished}</T>
      <rect x="188" y="144" width="100" height="40" rx="11" fill={blue} />
      <T x="238" y="169" size="10.5" weight={850} fill="white" anchor="middle">{c.futureBlock}</T>
      <rect x="60" y="202" width="140" height="34" rx="10" fill={mint} opacity="0.88" />
      <rect x="214" y="202" width="74" height="34" rx="10" fill={violet} opacity="0.88" />
      <path d="M 340 52 C 386 126, 386 252, 370 320 C 360 350, 320 354, 264 354" fill="none" stroke={amber} strokeWidth="2.2" strokeDasharray="6 6" markerEnd="url(#replanCompactArrow)" />
      <T x="48" y="296" size="12" weight={900} fill={subtle}>{c.after}</T>
      <rect x="38" y="310" width="344" height="150" rx="22" fill={surface} stroke={line} strokeWidth="1.4" />
      <rect x="60" y="334" width="112" height="40" rx="11" fill={`url(#replanCompactHatch)`} stroke={gray} strokeWidth="1.3" />
      <T x="116" y="359" size="10" weight={850} fill={muted} anchor="middle">{c.finished}</T>
      <rect x="188" y="334" width="74" height="40" rx="11" fill={`url(#replanCompactHatch)`} stroke={amber} strokeWidth="1.6" />
      <T x="225" y="359" size="10" weight={850} fill={amber} anchor="middle">{c.newBlock}</T>
      <rect x="60" y="394" width="96" height="34" rx="10" fill={blue} opacity="0.92" />
      <rect x="168" y="394" width="82" height="34" rx="10" fill={mint} opacity="0.9" />
      <rect x="264" y="394" width="74" height="34" rx="10" fill="color-mix(in srgb, var(--danger) 14%, transparent)" stroke={red} strokeWidth="1.5" />
      <T x="301" y="415" size="9" weight={850} fill={red} anchor="middle">{c.conflict}</T>
      <T x="48" y="486" size="11" weight={800} fill={muted}>{c.protected}</T>
      <T x="48" y="507" size="11" weight={800} fill={amber}>{c.future}</T>
      <rect x="48" y="520" width="324" height="52" rx="20" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.6" />
      <T x="210" y="552" size="12" weight={850} fill={red} anchor="middle">{c.decision}</T>
      <T x="210" y="624" size="12" weight={800} fill={muted} anchor="middle">{c.shortNote}</T>
    </svg>
  );
}

function BackendApiCompact({ lang, className = "" }: { lang: PublicExplanationLocale; className?: string }) {
  const c = capabilityVisualCopy[lang].backend;
  const inputs = [
    [c.declarations, blue, 28],
    [c.facts, mint, 154],
    [c.changes, amber, 280],
  ] as const;
  return (
    <svg className={className} viewBox="0 0 420 680" role="img" aria-label={c.aria}>
      <Defs id="backendCompact" />
      {inputs.map(([label, color, x]) => (
        <g key={label}>
          <rect x={x} y="34" width="112" height="50" rx="16" fill={surface} stroke={color} strokeWidth="1.7" />
          <T x={(x as number) + 56} y="64" size="10.5" weight={850} fill={color} anchor="middle">{label}</T>
        </g>
      ))}
      {[84, 210, 336].map((x) => (
        <path key={x} d={`M ${x} 84 C ${x} 112, 210 106, 210 132`} fill="none" stroke={line} strokeWidth="1.8" strokeDasharray="5 6" />
      ))}
      <rect x="92" y="132" width="236" height="232" rx="30" fill="color-mix(in srgb, var(--primary) 10%, var(--surface-1))" stroke={blue} strokeWidth="2" />
      <T x="210" y="164" size="18" weight={950} fill={blue} anchor="middle">Core</T>
      {[
        [c.materialize, 204],
        [c.resolve, 266],
        [c.derive, 328],
      ].map(([label, y], index) => (
        <g key={label as string}>
          <rect x="122" y={(y as number) - 24} width="176" height="44" rx="14" fill={surface} stroke={blue} strokeWidth="1.2" />
          <T x="168" y={(y as number) + 4} size="11.5" weight={850} fill={blue} anchor="middle">{label as string}</T>
          {index === 0 ? (
            <g>
              <rect x="210" y={(y as number) - 10} width="34" height="16" rx="7" fill={blueLight} stroke={blue} strokeWidth="1" />
              <T x="227" y={(y as number) + 2} size="8" weight={850} fill={blue} anchor="middle">30m</T>
              <circle cx="260" cy={y as number} r="6" fill={mint} />
              <circle cx="278" cy={y as number} r="6" fill={mint} opacity="0.82" />
            </g>
          ) : null}
          {index === 1 ? (
            <g>
              <circle cx="224" cy={y as number} r="6" fill="transparent" stroke={mint} strokeWidth="1.8" />
              <rect x="242" y={(y as number) - 8} width="42" height="16" rx="6" fill={blue} />
            </g>
          ) : null}
          {index === 2 ? (
            <g>
              <rect x="214" y={(y as number) - 8} width="22" height="16" rx="5" fill={violet} />
              <rect x="240" y={(y as number) - 8} width="10" height="16" rx="4" fill={amberLight} stroke={amber} strokeWidth="1" />
              <rect x="254" y={(y as number) - 8} width="30" height="16" rx="5" fill={violet} />
            </g>
          ) : null}
        </g>
      ))}
      <path d="M 210 364 C 210 382, 210 390, 210 404" fill="none" stroke={blue} strokeWidth="2.2" markerEnd="url(#backendCompactArrow)" />
      <rect x="50" y="406" width="320" height="54" rx="18" fill={blueLight} stroke={blue} strokeWidth="1.7" />
      <T x="210" y="430" size="12.5" weight={900} fill={blue} anchor="middle">{c.effective}</T>
      <T x="210" y="450" size="10" weight={700} fill={muted} anchor="middle">{c.effectiveDetail}</T>
      <line x1="210" y1="460" x2="210" y2="478" stroke={blue} strokeWidth="1.8" markerEnd="url(#backendCompactArrow)" />
      <rect x="50" y="480" width="320" height="54" rx="18" fill={mintLight} stroke={mint} strokeWidth="1.7" />
      <T x="210" y="504" size="12.5" weight={900} fill={mint} anchor="middle">{c.readModel}</T>
      <T x="210" y="524" size="10" weight={700} fill={muted} anchor="middle">{c.readModelDetail}</T>
      <line x1="210" y1="534" x2="210" y2="552" stroke={mint} strokeWidth="1.8" markerEnd="url(#backendCompactArrow)" />
      <rect x="50" y="554" width="320" height="44" rx="16" fill={surface} stroke={amber} strokeWidth="1.6" />
      <T x="210" y="582" size="11.5" weight={850} fill={amber} anchor="middle">{c.sync}</T>
      {[
        ["web", 92],
        ["native", 210],
        ["API", 328],
      ].map(([label, x]) => (
        <g key={label as string}>
          <path d={`M 210 598 C 210 612, ${x} 612, ${x} 624`} fill="none" stroke={line} strokeWidth="1.6" markerEnd="url(#backendCompactArrow)" />
          <rect x={(x as number) - 42} y="624" width="84" height="34" rx="13" fill={surface} stroke={line} strokeWidth="1.2" />
          <T x={x as number} y="646" size="10.5" weight={800} fill={muted} anchor="middle">{label as string}</T>
        </g>
      ))}
      <path d="M 92 658 C 42 652, 22 520, 22 340 C 22 160, 42 100, 76 86" fill="none" stroke={amber} strokeWidth="2.1" strokeDasharray="6 6" markerEnd="url(#backendCompactArrow)" />
      <T x="210" y="674" size="8.5" weight={850} fill={amber} anchor="middle">{c.commandInput}</T>
    </svg>
  );
}



export function HomeCapabilityMobileVisual({ featureId, lang, className = "" }: {
  featureId: "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";
  lang: PublicExplanationLocale;
  className?: string;
}) {
  const c = capabilityVisualCopy[lang];
  if (featureId === "task-constraints") {
    const v = c.requirements;
    const chips = [v.total, v.segment, v.window, v.deadline, v.priority, v.fixed];
    return (
      <svg className={className} viewBox="0 0 420 320" role="img" aria-label={v.aria}>
        <Defs id="homeReqMobile" />
        {chips.map((label, index) => {
          const x = index % 2 === 0 ? 30 : 220;
          const y = 28 + Math.floor(index / 2) * 48;
          const color = [blue, mint, violet, amber, red, gray][index];
          return (
            <g key={label}>
              <rect x={x} y={y} width="170" height="34" rx="14" fill={surface} stroke={color} strokeWidth="1.6" />
              <T x={x + 85} y={y + 22} size="10.5" weight={850} fill={color} anchor="middle">{label}</T>
            </g>
          );
        })}
        <path d="M 105 172 C 130 190, 154 194, 180 198 M 315 172 C 290 190, 266 194, 240 198" fill="none" stroke={blue} strokeWidth="1.8" opacity="0.7" markerEnd="url(#homeReqMobileArrow)" />
        <rect x="120" y="190" width="180" height="54" rx="20" fill={blueLight} stroke={blue} strokeWidth="2" />
        <T x="210" y="213" size="13" weight={900} fill={blue} anchor="middle">{v.activity}</T>
        <T x="210" y="234" size="9" weight={800} fill={muted} anchor="middle">{v.composed}</T>
        <rect x="88" y="264" width="244" height="36" rx="14" fill={surface} stroke={blue} strokeWidth="1.5" />
        <rect x="104" y="274" width="58" height="16" rx="6" fill={blue} />
        <rect x="168" y="274" width="76" height="16" rx="6" fill={blue} opacity="0.82" />
        <T x="133" y="286" size="8.5" weight={850} fill="white" anchor="middle">60</T>
        <T x="206" y="286" size="8.5" weight={850} fill="white" anchor="middle">90</T>
        <T x="314" y="286" size="8.5" weight={800} fill={violet} anchor="end">19–22</T>
      </svg>
    );
  }
  if (featureId === "recurring-generation") {
    const v = c.recurring;
    return (
      <svg className={className} viewBox="0 0 420 300" role="img" aria-label={v.aria}>
        <Defs id="homeRecMobile" />
        <rect x="92" y="24" width="236" height="56" rx="20" fill={mintLight} stroke={mint} strokeWidth="1.9" />
        <T x="210" y="48" size="12.5" weight={900} fill={mint} anchor="middle">{v.source}</T>
        <T x="210" y="69" size="9.5" weight={800} fill={muted} anchor="middle">{v.rule}</T>
        {[0, 1, 2, 3].map((i) => {
          const x = 74 + i * 90;
          const skipped = i === 3;
          return (
            <g key={i}>
              <path d={`M 210 80 C 210 108, ${x} 104, ${x} 126`} fill="none" stroke={skipped ? gray : mint} strokeWidth="1.7" strokeDasharray={skipped ? "4 5" : undefined} opacity={skipped ? 0.5 : 0.75} markerEnd="url(#homeRecMobileArrow)" />
              <circle cx={x} cy="150" r="20" fill={skipped ? "transparent" : mint} stroke={mint} strokeWidth="1.8" strokeDasharray={skipped ? "4 4" : undefined} opacity={skipped ? 0.58 : 1} />
              <T x={x} y="155" size="9.5" weight={900} fill={skipped ? muted : "white"} anchor="middle">{i % 2 === 0 ? v.tue : v.thu}</T>
              {i < 3 ? <rect x={x - 24} y="184" width="48" height="14" rx="6" fill={blue} opacity="0.88" /> : null}
            </g>
          );
        })}
        <path d="M 74 118 H 260" stroke={mint} strokeWidth="2" strokeDasharray="5 5" />
        <T x="167" y="111" size="9" weight={850} fill={mint} anchor="middle">{v.period}</T>
        <T x="344" y="218" size="8.5" weight={800} fill={subtle} anchor="middle">{v.skipped}</T>
        <T x="210" y="264" size="10.5" weight={800} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "time-placement") {
    const v = c.placement;
    return (
      <svg className={className} viewBox="0 0 420 310" role="img" aria-label={v.aria}>
        <Defs id="homePlaceMobile" />
        <T x="42" y="34" size="10.5" weight={900} fill={subtle} letterSpacing={1.2}>{v.resource}</T>
        <rect x="42" y="48" width="336" height="82" rx="19" fill={surface} stroke={line} strokeWidth="1.4" />
        <T x="42" y="68" size="8.5" weight={700} fill={subtle}>18:00</T>
        <T x="378" y="68" size="8.5" weight={700} fill={subtle} anchor="end">22:00</T>
        <rect x="42" y="78" width="126" height="32" rx="8" fill="transparent" stroke={blue} strokeWidth="1.2" strokeDasharray="4 4" />
        <T x="105" y="99" size="8.5" weight={850} fill={blue} anchor="middle">{v.open90}</T>
        <rect x="168" y="78" width="42" height="32" fill={`url(#homePlaceMobileHatch)`} stroke={gray} strokeWidth="1.2" />
        <rect x="210" y="78" width="84" height="32" rx="8" fill={blue} />
        <T x="252" y="99" size="9.5" weight={850} fill="white" anchor="middle">60</T>
        <rect x="294" y="78" width="63" height="32" rx="8" fill={mint} />
        <T x="326" y="99" size="9.5" weight={850} fill="white" anchor="middle">45</T>
        <rect x="357" y="78" width="21" height="32" rx="6" fill="transparent" stroke={amber} strokeWidth="1.2" strokeDasharray="4 4" />
        <T x="367" y="99" size="7" weight={850} fill={amber} anchor="middle">15</T>
        <rect x="42" y="158" width="164" height="64" rx="16" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.6" />
        <T x="124" y="181" size="10" weight={900} fill={red} anchor="middle">{v.unplaced}</T>
        <T x="124" y="205" size="7.8" weight={800} fill={red} anchor="middle">{v.continuous}</T>
        <rect x="230" y="158" width="148" height="64" rx="16" fill={surface} stroke={amber} strokeWidth="1.5" />
        <T x="304" y="181" size="9.5" weight={900} fill={amber} anchor="middle">{v.fragments}</T>
        <T x="304" y="205" size="7.8" weight={800} fill={muted} anchor="middle">{v.reason}</T>
        <path d="M 206 190 C 214 190, 218 190, 228 190" fill="none" stroke={red} strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#homePlaceMobileArrow)" />
        <T x="210" y="278" size="10.5" weight={800} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "execution-lifecycle") {
    const v = c.execution;
    return (
      <svg className={className} viewBox="0 0 420 300" role="img" aria-label={v.aria}>
        <Defs id="homeExecMobile" />
        <T x="46" y="36" size="10.5" weight={900} fill={subtle} letterSpacing={1.2}>{v.facts}</T>
        <rect x="54" y="54" width="312" height="30" rx="12" fill="transparent" stroke={blue} strokeWidth="1.6" strokeDasharray="6 5" />
        <T x="210" y="48" size="9.5" weight={850} fill={blue} anchor="middle">{v.plan}</T>
        <rect x="76" y="112" width="80" height="32" rx="9" fill={blue} />
        <T x="116" y="133" size="9.5" weight={850} fill="white" anchor="middle">23</T>
        <rect x="156" y="112" width="36" height="32" rx="9" fill={amberLight} stroke={amber} strokeWidth="1.5" />
        <T x="174" y="133" size="8" weight={850} fill={amber} anchor="middle">{v.pause}</T>
        <rect x="192" y="112" width="164" height="32" rx="9" fill={blue} />
        <T x="274" y="133" size="9.5" weight={850} fill="white" anchor="middle">47</T>
        <T x="76" y="166" size="8.5" weight={700} fill={subtle}>19:12</T>
        <T x="356" y="166" size="8.5" weight={700} fill={subtle} anchor="end">20:32</T>
        <rect x="54" y="198" width="150" height="54" rx="16" fill={blueLight} stroke={blue} strokeWidth="1.5" />
        <T x="129" y="221" size="9" weight={850} fill={blue} anchor="middle">{v.counted}</T>
        <T x="129" y="241" size="8" weight={750} fill={muted} anchor="middle">{v.derived}</T>
        <rect x="224" y="198" width="142" height="54" rx="16" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.5" />
        <T x="295" y="232" size="12" weight={950} fill={red} anchor="middle">{v.unmet}</T>
        <path d="M 356 128 C 382 128, 384 198, 366 216" fill="none" stroke={blue} strokeWidth="1.7" markerEnd="url(#homeExecMobileArrow)" />
      </svg>
    );
  }
  if (featureId === "replanning") {
    const v = c.replanning;
    return (
      <svg className={className} viewBox="0 0 420 310" role="img" aria-label={v.aria}>
        <Defs id="homeReplanMobile" />
        <rect x="96" y="22" width="228" height="42" rx="18" fill={amberLight} stroke={amber} strokeWidth="1.8" />
        <T x="210" y="48" size="10.5" weight={900} fill={amber} anchor="middle">{v.change}</T>
        {[0, 1].map((panel) => {
          const x = 30 + panel * 190;
          return (
            <g key={panel}>
              <T x={x + 4} y="90" size="9.5" weight={900} fill={subtle}>{panel === 0 ? v.before : v.after}</T>
              <rect x={x} y="100" width="170" height="112" rx="18" fill={surface} stroke={line} strokeWidth="1.4" />
              <rect x={x + 14} y="120" width="64" height="30" rx="9" fill={`url(#homeReplanMobileHatch)`} stroke={gray} strokeWidth="1.2" />
              {panel === 0 ? (
                <g>
                  <rect x={x + 88} y="120" width="54" height="30" rx="9" fill={blue} />
                  <rect x={x + 14} y="164" width="82" height="26" rx="9" fill={mint} opacity="0.88" />
                  <rect x={x + 104} y="164" width="40" height="26" rx="9" fill={violet} opacity="0.88" />
                </g>
              ) : (
                <g>
                  <rect x={x + 88} y="120" width="42" height="30" rx="9" fill={`url(#homeReplanMobileHatch)`} stroke={amber} strokeWidth="1.4" />
                  <rect x={x + 14} y="164" width="62" height="26" rx="9" fill={blue} opacity="0.92" />
                  <rect x={x + 84} y="164" width="46" height="26" rx="9" fill={mint} opacity="0.9" />
                  <rect x={x + 136} y="164" width="24" height="26" rx="8" fill="color-mix(in srgb, var(--danger) 14%, transparent)" stroke={red} strokeWidth="1.3" />
                </g>
              )}
            </g>
          );
        })}
        <path d="M 324 56 C 366 72, 382 82, 386 98" fill="none" stroke={amber} strokeWidth="1.9" strokeDasharray="5 5" markerEnd="url(#homeReplanMobileArrow)" />
        <rect x="70" y="238" width="280" height="42" rx="18" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.5" />
        <T x="210" y="264" size="10.5" weight={850} fill={red} anchor="middle">{v.decision}</T>
      </svg>
    );
  }
  const v = c.backend;
  return (
    <svg className={className} viewBox="0 0 420 340" role="img" aria-label={v.aria}>
      <Defs id="homeBackendMobile" />
      {[v.declarations, v.facts, v.changes].map((label, index) => {
        const x = 28 + index * 128;
        const color = [blue, mint, amber][index];
        return (
          <g key={label}>
            <rect x={x} y="24" width="112" height="38" rx="14" fill={surface} stroke={color} strokeWidth="1.5" />
            <T x={x + 56} y="48" size="9.5" weight={850} fill={color} anchor="middle">{label}</T>
            <path d={`M ${x + 56} 62 C ${x + 56} 82, 210 78, 210 100`} fill="none" stroke={color} strokeWidth="1.4" opacity="0.65" />
          </g>
        );
      })}
      <rect x="126" y="98" width="168" height="96" rx="24" fill={blueLight} stroke={blue} strokeWidth="1.9" />
      <T x="210" y="132" size="16" weight={950} fill={blue} anchor="middle">Core</T>
      <T x="210" y="160" size="9" weight={850} fill={blue} anchor="middle">{v.derive}</T>
      <rect x="52" y="216" width="146" height="46" rx="15" fill={blueLight} stroke={blue} strokeWidth="1.5" />
      <T x="125" y="244" size="9.5" weight={900} fill={blue} anchor="middle">{v.effective}</T>
      <rect x="222" y="216" width="146" height="46" rx="15" fill={mintLight} stroke={mint} strokeWidth="1.5" />
      <T x="295" y="244" size="9.5" weight={900} fill={mint} anchor="middle">{v.readModel}</T>
      <path d="M 178 194 C 154 202, 140 206, 128 216 M 242 194 C 266 202, 280 206, 292 216" fill="none" stroke={blue} strokeWidth="1.7" markerEnd="url(#homeBackendMobileArrow)" />
      {["web", "native", "API"].map((label, index) => {
        const x = 88 + index * 122;
        return (
          <g key={label}>
            <path d={`M ${index === 0 ? 125 : index === 1 ? 210 : 295} 262 C ${index === 0 ? 125 : index === 1 ? 210 : 295} 282, ${x} 278, ${x} 292`} fill="none" stroke={line} strokeWidth="1.3" markerEnd="url(#homeBackendMobileArrow)" />
            <rect x={x - 38} y="292" width="76" height="28" rx="11" fill={surface} stroke={line} strokeWidth="1.1" />
            <T x={x} y="311" size="8.5" weight={800} fill={muted} anchor="middle">{label}</T>
          </g>
        );
      })}
      <path d="M 88 320 C 34 310, 22 210, 24 122 C 25 82, 46 66, 76 62" fill="none" stroke={amber} strokeWidth="1.9" strokeDasharray="5 5" markerEnd="url(#homeBackendMobileArrow)" />
      <T x="210" y="334" size="9" weight={850} fill={amber} anchor="middle">{v.commandInput}</T>
    </svg>
  );
}

export function HomeCapabilityVisual({ featureId, lang, className = "" }: {
  featureId: "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";
  lang: PublicExplanationLocale;
  className?: string;
}) {
  const c = capabilityVisualCopy[lang];
  if (featureId === "task-constraints") {
    const v = c.requirements;
    const chips = [v.total, v.segment, v.window, v.deadline, v.priority, v.fixed];
    return (
      <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
        <Defs id="homeReq" />
        {chips.map((label, index) => {
          const y = 34 + index * 38;
          const color = [blue, mint, violet, amber, red, gray][index];
          return (
            <g key={label}>
              <rect x="26" y={y} width="164" height="28" rx="12" fill={surface} stroke={color} strokeWidth="1.5" />
              <T x="108" y={y + 19} size="9.5" weight={850} fill={color} anchor="middle">{label}</T>
              <path d={`M 190 ${y + 14} C 218 ${y + 14}, 220 142, 250 142`} fill="none" stroke={color} strokeWidth="1.5" opacity="0.65" markerEnd="url(#homeReqArrow)" />
            </g>
          );
        })}
        <rect x="252" y="94" width="150" height="96" rx="26" fill={blueLight} stroke={blue} strokeWidth="2" />
        <T x="327" y="134" size="15" weight={900} fill={blue} anchor="middle">{v.activity}</T>
        <T x="327" y="162" size="9.5" weight={800} fill={muted} anchor="middle">{v.composed}</T>
        <Arrow x1={402} y1={142} x2={456} y2={142} color={blue} marker="homeReqArrow" dashed={false} width={2.5} />
        <rect x="458" y="66" width="154" height="152" rx="24" fill={surface} stroke={blue} strokeWidth="1.8" />
        <T x="535" y="96" size="10.5" weight={900} fill={blue} anchor="middle">{v.output}</T>
        <rect x="482" y="122" width="106" height="20" rx="7" fill={violetLight} stroke={violet} strokeWidth="1.2" />
        <T x="535" y="136" size="8.5" weight={800} fill={violet} anchor="middle">19:00–22:00</T>
        <rect x="488" y="158" width="42" height="22" rx="7" fill={blue} />
        <rect x="536" y="158" width="52" height="22" rx="7" fill={blue} opacity="0.82" />
        <T x="509" y="173" size="8.5" weight={850} fill="white" anchor="middle">60</T>
        <T x="562" y="173" size="8.5" weight={850} fill="white" anchor="middle">90</T>
        <T x="320" y="270" size="10.5" weight={750} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "recurring-generation") {
    const v = c.recurring;
    return (
      <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
        <Defs id="homeRec" />
        <rect x="32" y="94" width="150" height="86" rx="24" fill={mintLight} stroke={mint} strokeWidth="2" />
        <T x="107" y="130" size="13" weight={900} fill={mint} anchor="middle">{v.source}</T>
        <T x="107" y="156" size="9.5" weight={800} fill={muted} anchor="middle">{v.rule}</T>
        {[0, 1, 2, 3].map((i) => {
          const x = 264 + i * 76;
          const skipped = i === 3;
          return (
            <g key={i}>
              <path d={`M 182 137 C 218 137, 222 ${92 + i * 36}, ${x} ${92 + i * 36}`} fill="none" stroke={skipped ? gray : mint} strokeWidth="1.7" strokeDasharray={skipped ? "4 5" : undefined} opacity={skipped ? 0.5 : 0.78} markerEnd="url(#homeRecArrow)" />
              <circle cx={x + 24} cy={92 + i * 36} r="17" fill={skipped ? "transparent" : mint} stroke={mint} strokeWidth="1.7" strokeDasharray={skipped ? "4 4" : undefined} opacity={skipped ? 0.55 : 1} />
              <T x={x + 24} y={96 + i * 36} size="8.5" weight={900} fill={skipped ? muted : "white"} anchor="middle">{i % 2 === 0 ? v.tue : v.thu}</T>
              {i < 3 ? <rect x={x + 6} y={118 + i * 36} width="36" height="10" rx="4" fill={blue} opacity="0.86" /> : null}
            </g>
          );
        })}
        <T x="404" y="46" size="10" weight={900} fill={mint} anchor="middle">{v.generated}</T>
        <T x="500" y="238" size="9.5" weight={800} fill={subtle}>{v.skipped}</T>
        <rect x="260" y="242" width="40" height="16" rx="6" fill={mint} />
        <T x="308" y="255" size="9" weight={800} fill={muted}>{v.occurrence}</T>
        <rect x="382" y="242" width="40" height="16" rx="6" fill={blue} />
        <T x="430" y="255" size="9" weight={800} fill={muted}>{v.placed}</T>
        <T x="320" y="284" size="10.5" weight={750} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "time-placement") {
    const v = c.placement;
    return (
      <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
        <Defs id="homePlace" />
        <T x="34" y="42" size="10.5" weight={900} fill={subtle} letterSpacing={1.2}>{v.resource}</T>
        <rect x="148" y="58" width="384" height="82" rx="20" fill={surface} stroke={line} strokeWidth="1.5" />
        <T x="148" y="80" size="9" weight={700} fill={subtle}>18:00</T>
        <T x="532" y="80" size="9" weight={700} fill={subtle} anchor="end">22:00</T>
        <rect x="148" y="90" width="144" height="32" rx="8" fill="transparent" stroke={blue} strokeWidth="1.2" strokeDasharray="4 4" />
        <T x="220" y="111" size="8.5" weight={850} fill={blue} anchor="middle">{v.open90}</T>
        <rect x="292" y="90" width="48" height="32" fill={`url(#homePlaceHatch)`} stroke={gray} strokeWidth="1.2" />
        <rect x="340" y="90" width="96" height="32" rx="8" fill={blue} />
        <T x="388" y="111" size="9.5" weight={850} fill="white" anchor="middle">60</T>
        <rect x="436" y="90" width="72" height="32" rx="8" fill={mint} />
        <T x="472" y="111" size="9.5" weight={850} fill="white" anchor="middle">45</T>
        <rect x="508" y="90" width="24" height="32" rx="6" fill="transparent" stroke={amber} strokeWidth="1.2" strokeDasharray="4 4" />
        <T x="520" y="110" size="7" weight={850} fill={amber} anchor="middle">15</T>
        <T x="340" y="132" size="8.5" weight={800} fill={muted} anchor="middle">{v.fixed}</T>
        <rect x="34" y="166" width="190" height="54" rx="16" fill="color-mix(in srgb, var(--danger) 12%, var(--surface-1))" stroke={red} strokeWidth="1.6" />
        <T x="129" y="188" size="10" weight={900} fill={red} anchor="middle">{v.unplaced}</T>
        <T x="129" y="209" size="8.2" weight={800} fill={red} anchor="middle">{v.continuous}</T>
        <rect x="256" y="166" width="180" height="54" rx="16" fill={surface} stroke={amber} strokeWidth="1.5" />
        <T x="346" y="188" size="10" weight={900} fill={amber} anchor="middle">{v.fragments}</T>
        <T x="346" y="209" size="8.2" weight={800} fill={muted} anchor="middle">{v.reason}</T>
        <path d="M 224 193 C 236 193, 242 193, 254 193" fill="none" stroke={red} strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#homePlaceArrow)" />
        <T x="320" y="266" size="10.5" weight={750} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "execution-lifecycle") {
    const v = c.execution;
    return (
      <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
        <Defs id="homeExec" />
        <T x="42" y="52" size="10.5" weight={900} fill={subtle} letterSpacing={1.2}>{v.facts}</T>
        <rect x="64" y="76" width="360" height="30" rx="12" fill="transparent" stroke={blue} strokeWidth="1.6" strokeDasharray="6 5" />
        <T x="244" y="68" size="9.5" weight={850} fill={blue} anchor="middle">{v.plan}</T>
        <rect x="88" y="130" width="92" height="30" rx="9" fill={blue} />
        <T x="134" y="150" size="9" weight={850} fill="white" anchor="middle">23</T>
        <rect x="180" y="130" width="40" height="30" rx="9" fill={amberLight} stroke={amber} strokeWidth="1.5" />
        <T x="200" y="150" size="8" weight={850} fill={amber} anchor="middle">{v.pause}</T>
        <rect x="220" y="130" width="188" height="30" rx="9" fill={blue} />
        <T x="314" y="150" size="9" weight={850} fill="white" anchor="middle">47</T>
        <line x1="88" y1="176" x2="408" y2="176" stroke={line} strokeWidth="1.2" />
        <T x="88" y="194" size="8.5" weight={700} fill={subtle}>19:12</T>
        <T x="408" y="194" size="8.5" weight={700} fill={subtle} anchor="end">20:32</T>
        <rect x="466" y="64" width="138" height="150" rx="22" fill={blueLight} stroke={blue} strokeWidth="1.7" />
        <T x="535" y="94" size="9.5" weight={900} fill={blue} anchor="middle">{v.rule}</T>
        <T x="535" y="126" size="9.5" weight={800} fill={muted} anchor="middle">{v.required}</T>
        <T x="535" y="154" size="9" weight={850} fill={blue} anchor="middle">{v.counted}</T>
        <T x="535" y="188" size="13" weight={950} fill={red} anchor="middle">{v.unmet}</T>
        <path d="M 408 145 C 432 145, 438 128, 462 128" fill="none" stroke={blue} strokeWidth="1.8" markerEnd="url(#homeExecArrow)" />
        <T x="320" y="270" size="10.5" weight={750} fill={muted} anchor="middle">{v.shortNote}</T>
      </svg>
    );
  }
  if (featureId === "replanning") {
    const v = c.replanning;
    return (
      <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
        <Defs id="homeReplan" />
        <rect x="228" y="20" width="184" height="38" rx="17" fill={amberLight} stroke={amber} strokeWidth="1.8" />
        <T x="320" y="44" size="10" weight={900} fill={amber} anchor="middle">{v.change}</T>
        {[0, 1].map((panel) => {
          const x = 34 + panel * 310;
          return (
            <g key={panel}>
              <T x={x + 10} y="88" size="10" weight={900} fill={subtle}>{panel === 0 ? v.before : v.after}</T>
              <rect x={x} y="100" width="270" height="116" rx="20" fill={surface} stroke={line} strokeWidth="1.4" />
              <rect x={x + 20} y="122" width="82" height="32" rx="10" fill={`url(#homeReplanHatch)`} stroke={gray} strokeWidth="1.2" />
              <T x={x + 61} y="142" size="8.5" weight={850} fill={muted} anchor="middle">{v.finished}</T>
              {panel === 0 ? (
                <g>
                  <rect x={x + 114} y="122" width="74" height="32" rx="10" fill={blue} />
                  <rect x={x + 20} y="166" width="108" height="26" rx="9" fill={mint} opacity="0.88" />
                  <rect x={x + 138} y="166" width="52" height="26" rx="9" fill={violet} opacity="0.88" />
                </g>
              ) : (
                <g>
                  <rect x={x + 114} y="122" width="54" height="32" rx="10" fill={`url(#homeReplanHatch)`} stroke={amber} strokeWidth="1.5" />
                  <rect x={x + 20} y="166" width="82" height="26" rx="9" fill={blue} opacity="0.92" />
                  <rect x={x + 112} y="166" width="64" height="26" rx="9" fill={mint} opacity="0.9" />
                  <rect x={x + 188} y="166" width="44" height="26" rx="9" fill="color-mix(in srgb, var(--danger) 14%, transparent)" stroke={red} strokeWidth="1.4" />
                </g>
              )}
            </g>
          );
        })}
        <path d="M 412 42 C 480 46, 552 62, 552 96" fill="none" stroke={amber} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#homeReplanArrow)" />
        <rect x="188" y="236" width="264" height="38" rx="17" fill="color-mix(in srgb, var(--danger) 10%, var(--surface-1))" stroke={red} strokeWidth="1.4" />
        <T x="320" y="260" size="10.5" weight={850} fill={red} anchor="middle">{v.decision}</T>
      </svg>
    );
  }
  const v = c.backend;
  return (
    <svg className={className} viewBox="0 0 640 300" role="img" aria-label={v.aria}>
      <Defs id="homeBackend" />
      {[v.declarations, v.facts, v.changes].map((label, index) => {
        const y = 54 + index * 62;
        const color = [blue, mint, amber][index];
        return (
          <g key={label}>
            <rect x="30" y={y} width="132" height="38" rx="14" fill={surface} stroke={color} strokeWidth="1.5" />
            <T x="96" y={y + 24} size="9.5" weight={850} fill={color} anchor="middle">{label}</T>
            <Arrow x1={162} y1={y + 19} x2={238} y2={140} color={color} marker="homeBackendArrow" width={1.7} />
          </g>
        );
      })}
      <rect x="240" y="70" width="142" height="142" rx="28" fill={blueLight} stroke={blue} strokeWidth="2" />
      <T x="311" y="116" size="18" weight={950} fill={blue} anchor="middle">Core</T>
      <T x="311" y="148" size="9.5" weight={850} fill={blue} anchor="middle">{v.materialize}</T>
      <T x="311" y="172" size="9.5" weight={850} fill={blue} anchor="middle">{v.resolve}</T>
      <T x="311" y="196" size="9.5" weight={850} fill={blue} anchor="middle">{v.derive}</T>
      <rect x="430" y="64" width="156" height="52" rx="17" fill={blueLight} stroke={blue} strokeWidth="1.5" />
      <T x="508" y="95" size="10.5" weight={900} fill={blue} anchor="middle">{v.effective}</T>
      <rect x="430" y="134" width="156" height="52" rx="17" fill={mintLight} stroke={mint} strokeWidth="1.5" />
      <T x="508" y="165" size="10.5" weight={900} fill={mint} anchor="middle">{v.readModel}</T>
      <Arrow x1={382} y1={126} x2={430} y2={92} color={blue} marker="homeBackendArrow" dashed={false} width={2.2} />
      <Arrow x1={382} y1={160} x2={430} y2={160} color={mint} marker="homeBackendArrow" dashed={false} width={2.2} />
      {["web", "native", "API"].map((label, index) => {
        const x = 438 + index * 62;
        return (
          <g key={label}>
            <path d={`M 508 186 C 508 214, ${x} 210, ${x} 228`} fill="none" stroke={line} strokeWidth="1.4" markerEnd="url(#homeBackendArrow)" />
            <rect x={x - 25} y="228" width="50" height="28" rx="11" fill={surface} stroke={line} strokeWidth="1.1" />
            <T x={x} y="247" size="8.5" weight={800} fill={muted} anchor="middle">{label}</T>
          </g>
        );
      })}
      <path d="M 562 256 H 22 V 197 H 28" fill="none" stroke={amber} strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#homeBackendArrow)" />
      <T x="322" y="284" size="8.5" weight={850} fill={amber} anchor="middle">{v.commandInput}</T>
    </svg>
  );
}

type CapabilityFeatureId = "task-constraints" | "recurring-generation" | "time-placement" | "execution-lifecycle" | "replanning" | "api-clients";
type CapabilityVisualComponent = (props: { lang: PublicExplanationLocale; className?: string }) => React.ReactElement;

const FULL_CAPABILITY_VISUALS: Record<CapabilityFeatureId, CapabilityVisualComponent> = {
  "task-constraints": RequirementsConstraintsVisual,
  "recurring-generation": RecurringGenerationVisual,
  "time-placement": TimePlacementVisual,
  "execution-lifecycle": ExecutionCompletionVisual,
  replanning: ReplanningDecisionVisual,
  "api-clients": BackendApiVisual,
};

const COMPACT_CAPABILITY_VISUALS: Record<CapabilityFeatureId, CapabilityVisualComponent> = {
  "task-constraints": RequirementsConstraintsCompact,
  "recurring-generation": RecurringGenerationCompact,
  "time-placement": TimePlacementCompact,
  "execution-lifecycle": ExecutionCompletionCompact,
  replanning: ReplanningDecisionCompact,
  "api-clients": BackendApiCompact,
};

export function FeatureCapabilityVisual({ featureId, lang, variant = "full", className = "" }: {
  featureId: CapabilityFeatureId;
  lang: PublicExplanationLocale;
  variant?: "full" | "compact";
  className?: string;
}) {
  const Component = (variant === "compact" ? COMPACT_CAPABILITY_VISUALS : FULL_CAPABILITY_VISUALS)[featureId];
  return <Component lang={lang} className={className} />;
}
