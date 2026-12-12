import { conceptVisualCopy, type PublicExplanationLocale } from "./visual-copy";

const ink = "var(--foreground)";
const muted = "var(--foreground-muted)";
const subtle = "var(--foreground-subtle)";
const surface = "var(--surface-1)";
const line = "var(--border-strong)";
const blue = "#3867d6";
const blueDark = "var(--primary)";
const blueLight = "color-mix(in srgb, #3867d6 20%, transparent)";
const mint = "#189a76";
const mintLight = "color-mix(in srgb, #189a76 20%, transparent)";
const amber = "#c98712";
const amberLight = "color-mix(in srgb, #c98712 22%, transparent)";
const red = "var(--danger)";
const gray = "var(--foreground-subtle)";

function Text({ x, y, children, size = 14, weight = 500, fill = ink, anchor = "start", opacity = 1, letterSpacing }: {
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
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} opacity={opacity} letterSpacing={letterSpacing}>
      {children}
    </text>
  );
}

function Connector({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const d = `M ${x1} ${y1} C ${x1 + 82} ${y1}, ${x2 - 82} ${y2}, ${x2} ${y2}`;
  return (
    <>
      <path d={d} fill="none" stroke={color} strokeWidth="9" opacity="0.1" />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray="5 6" opacity="0.68" markerEnd="url(#resolutionArrow)" />
    </>
  );
}

function Requirement({ x, y, color, light, title, detail, amount, barWidth }: {
  x: number;
  y: number;
  color: string;
  light: string;
  title: string;
  detail: string;
  amount: string;
  barWidth: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width="286" height="88" rx="18" fill={surface} stroke={color} strokeWidth="2" />
      <Text x={x + 18} y={y + 29} size="15" weight={800} fill={color}>{title}</Text>
      <Text x={x + 18} y={y + 51} size="11.5" weight={650} fill={muted}>{detail}</Text>
      <rect x={x + 18} y={y + 63} width={barWidth} height="13" rx="6.5" fill={light} stroke={color} strokeWidth="1.2" />
      <Text x={x + 25 + barWidth} y={y + 74} size="11.5" weight={800} fill={color}>{amount}</Text>
    </g>
  );
}

function Lane({ x, y, label, children }: { x: number; y: number; label: string; children: React.ReactNode }) {
  return (
    <g>
      <Text x={x} y={y + 17} size="13" weight={800} fill={muted}>{label}</Text>
      <rect x={x} y={y + 27} width="480" height="54" rx="14" fill={surface} stroke={line} strokeWidth="1.4" />
      <Text x={x + 10} y={y + 47} size="10" weight={650} fill={subtle}>19:00</Text>
      <Text x={x + 470} y={y + 47} size="10" weight={650} fill={subtle} anchor="end">22:00</Text>
      <line x1={x + 160} y1={y + 52} x2={x + 160} y2={y + 76} stroke={line} strokeWidth="1" />
      <line x1={x + 320} y1={y + 52} x2={x + 320} y2={y + 76} stroke={line} strokeWidth="1" />
      {children}
    </g>
  );
}

function Placement({ x, y, minutes, label }: { x: number; y: number; minutes: number; label?: string }) {
  const width = minutes * (480 / 180);
  return (
    <g>
      <rect x={x} y={y} width={width} height="28" rx="9" fill={blue} />
      <Text x={x + width / 2} y={y + 19} size="12" weight={850} fill="white" anchor="middle">{label ?? `${minutes}m`}</Text>
    </g>
  );
}


function CompactCard({ x, y, color, light, title, detail, amount, barWidth }: {
  x: number;
  y: number;
  color: string;
  light: string;
  title: string;
  detail: string;
  amount: string;
  barWidth: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width="174" height="76" rx="16" fill={surface} stroke={color} strokeWidth="2" />
      <Text x={x + 14} y={y + 27} size="13.5" weight={800} fill={color}>{title}</Text>
      <Text x={x + 14} y={y + 47} size="10.5" weight={650} fill={muted}>{detail}</Text>
      <rect x={x + 14} y={y + 57} width={barWidth} height="10" rx="5" fill={light} stroke={color} strokeWidth="1" />
      {amount ? <Text x={x + 20 + barWidth} y={y + 66} size="10" weight={800} fill={color}>{amount}</Text> : null}
    </g>
  );
}

function CompactLane({ x, y, label, minutes }: { x: number; y: number; label: string; minutes: number }) {
  const scale = 372 / 180;
  const width = minutes * scale;
  return (
    <g>
      <Text x={x} y={y + 15} size="12" weight={800} fill={muted}>{label}</Text>
      <rect x={x} y={y + 24} width="372" height="42" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
      <Text x={x + 9} y={y + 41} size="9" weight={650} fill={subtle}>19:00</Text>
      <Text x={x + 363} y={y + 41} size="9" weight={650} fill={subtle} anchor="end">22:00</Text>
      <rect x={x} y={y + 42} width={width} height="20" rx="7" fill={blue} />
      <Text x={x + width / 2} y={y + 56} size="11" weight={850} fill="white" anchor="middle">{minutes}m</Text>
    </g>
  );
}

function CompactResolutionVisual({ lang, className }: { lang: PublicExplanationLocale; className: string }) {
  const c = conceptVisualCopy[lang];
  return (
    <svg className={className} viewBox="0 0 434 730" role="img" aria-label={c.aria}>
      <defs>
        <pattern id="compactResolutionHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--surface-2)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={gray} strokeWidth="1.5" opacity="0.65" />
        </pattern>
        <marker id="compactResolutionArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={ink} />
        </marker>
      </defs>

      <Text x="24" y="34" size="11" weight={900} fill={subtle} letterSpacing={1.7}>{c.requirements}</Text>
      <CompactCard x={24} y={50} color={blueDark} light={blueLight} title={c.report} detail={c.reportCompact} amount="240" barWidth={86} />
      <CompactCard x={222} y={50} color={mint} light={mintLight} title={c.language} detail={c.languageCompact} amount="30×2" barWidth={28} />
      <CompactCard x={24} y={138} color={amber} light={amberLight} title={c.bank} detail={c.bankCompact} amount="45" barWidth={38} />
      <CompactCard x={222} y={138} color={gray} light="url(#compactResolutionHatch)" title={c.protectedTime} detail={c.protectedCompact} amount="" barWidth={92} />

      <path d="M 111 216 C 111 242, 168 234, 190 252" fill="none" stroke={blue} strokeWidth="2" strokeDasharray="4 5" opacity="0.62" markerEnd="url(#compactResolutionArrow)" />
      <path d="M 309 216 C 309 242, 250 234, 228 252" fill="none" stroke={amber} strokeWidth="2" strokeDasharray="4 5" opacity="0.62" markerEnd="url(#compactResolutionArrow)" />
      <rect x="150" y="252" width="120" height="94" rx="28" fill="color-mix(in srgb, var(--primary) 11%, var(--surface-1))" stroke="color-mix(in srgb, var(--primary) 30%, transparent)" strokeWidth="1.8" />
      <Text x="210" y="283" size="20" weight={900} fill={blueDark} anchor="middle">{c.core}</Text>
      <Text x="210" y="309" size="11" weight={850} fill={blueDark} anchor="middle">{c.generate} → {c.place}</Text>
      <Text x="210" y="331" size="10.5" weight={850} fill={red} anchor="middle">{c.explain}</Text>
      <path d="M 210 346 L 210 374" fill="none" stroke={ink} strokeWidth="2" markerEnd="url(#compactResolutionArrow)" />

      <Text x="24" y="386" size="11" weight={900} fill={subtle} letterSpacing={1.7}>{c.output}</Text>
      <Text x="396" y="386" size="10" weight={700} fill={muted} anchor="end">{c.weekdayWindow}</Text>
      <CompactLane x={24} y={396} label={c.wed} minutes={60} />
      <CompactLane x={24} y={464} label={c.thu} minutes={90} />
      <CompactLane x={24} y={532} label={c.fri} minutes={90} />
      <Text x="24" y="608" size="10.5" weight={700} fill={blueDark}>{c.admissible}</Text>

      <Text x="24" y="640" size="11" weight={900} fill={subtle} letterSpacing={1.5}>{c.saturday}</Text>
      <rect x="24" y="654" width="372" height="38" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
      <rect x="24" y="666" width="310" height="18" fill="url(#compactResolutionHatch)" stroke={gray} strokeWidth="1" />
      <Text x="179" y="679" size="9.5" weight={800} fill={muted} anchor="middle">{c.fixed}</Text>
      <rect x="334" y="666" width="62" height="18" fill="var(--surface-1)" stroke={line} strokeWidth="1" />
      <Text x="365" y="679" size="9.5" weight={800} fill={ink} anchor="middle">{c.free}</Text>
      <rect x="334" y="700" width="93" height="18" rx="7" fill="var(--surface-1)" stroke={amber} strokeWidth="1.8" />
      <rect x="396" y="700" width="31" height="18" fill="color-mix(in srgb, #c93d55 28%, transparent)" />
      <Text x="411.5" y="713" size="8" weight={900} fill={red} anchor="middle">-15</Text>
      <Text x="365" y="713" size="9" weight={850} fill={amber} anchor="middle">{c.requirement}</Text>
      <Text x="24" y="716" size="10.5" weight={850} fill={red}>{c.judgment}</Text>
    </svg>
  );
}

export function ResolutionVisual({ lang, variant = "full", className = "" }: { lang: PublicExplanationLocale; variant?: "hero" | "full" | "compact"; className?: string }) {
  const c = conceptVisualCopy[lang];
  if (variant === "compact") {
    return <CompactResolutionVisual lang={lang} className={className} />;
  }
  const full = variant === "full";
  const height = full ? 700 : 500;
  const x0 = 650;
  const scale = 480 / 180;

  return (
    <svg className={className} viewBox={`0 0 1200 ${height}`} role="img" aria-label={c.aria}>
      <defs>
        <pattern id="resolutionHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--surface-2)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={gray} strokeWidth="1.5" opacity="0.65" />
        </pattern>
        <pattern id="resolutionBlueHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={blueLight} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={blue} strokeWidth="1.7" opacity="0.7" />
        </pattern>
        <marker id="resolutionArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={ink} />
        </marker>
      </defs>

      <Text x="44" y="50" size="12" weight={900} fill={subtle} letterSpacing={2.4}>{c.requirements}</Text>
      <Text x="470" y="50" size="12" weight={900} fill={blueDark} anchor="middle" letterSpacing={2.4}>{c.core}</Text>
      <Text x={x0} y="50" size="12" weight={900} fill={subtle} letterSpacing={2.4}>{c.output}</Text>

      <Requirement x={44} y={82} color={blueDark} light={blueLight} title={c.report} detail={c.reportDetail} amount="240" barWidth={186} />
      <Requirement x={44} y={184} color={mint} light={mintLight} title={c.language} detail={c.languageDetail} amount="30×2" barWidth={32} />
      <Requirement x={44} y={286} color={amber} light={amberLight} title={c.bank} detail={c.bankDetail} amount="45" barWidth={52} />
      <Requirement x={44} y={388} color={gray} light="url(#resolutionHatch)" title={c.protectedTime} detail={c.protectedDetail} amount="" barWidth={144} />

      <rect x="425" y="90" width="92" height={full ? 386 : 330} rx="30" fill="color-mix(in srgb, var(--primary) 11%, var(--surface-1))" stroke="color-mix(in srgb, var(--primary) 30%, transparent)" strokeWidth="1.8" />
      <Text x="471" y="142" size="23" weight={900} fill={blueDark} anchor="middle">{c.core}</Text>
      <Text x="471" y="214" size="12.5" weight={850} fill={blueDark} anchor="middle">{c.generate}</Text>
      <line x1="449" y1="230" x2="493" y2="230" stroke={blueDark} strokeWidth="2" markerEnd="url(#resolutionArrow)" />
      <Text x="471" y="304" size="12.5" weight={850} fill={blueDark} anchor="middle">{c.place}</Text>
      <line x1="449" y1="320" x2="493" y2="320" stroke={blueDark} strokeWidth="2" markerEnd="url(#resolutionArrow)" />
      <Text x="471" y="394" size="12.5" weight={850} fill={red} anchor="middle">{c.explain}</Text>

      <Connector x1={330} y1={126} x2={x0} y2={160} color={blue} />
      <Connector x1={330} y1={228} x2={x0} y2={full ? 418 : 300} color={mint} />
      <Connector x1={330} y1={330} x2={x0} y2={full ? 560 : 360} color={amber} />

      <Text x={x0} y="90" size="12.5" weight={800} fill={muted}>{c.weekdayWindow}</Text>
      <Lane x={x0} y={112} label={c.wed}>
        <Placement x={x0} y={151} minutes={60} />
      </Lane>
      <Lane x={x0} y={190} label={c.thu}>
        <Placement x={x0} y={229} minutes={90} />
      </Lane>
      <Lane x={x0} y={268} label={c.fri}>
        <Placement x={x0} y={307} minutes={90} />
      </Lane>
      <Text x={x0} y="370" size="11.5" weight={700} fill={blueDark}>{c.admissible}</Text>

      {full ? (
        <>
          <Text x={x0} y="420" size="12.5" weight={800} fill={muted}>{c.recurringNote}</Text>
          <g>
            <rect x={x0} y="436" width="106" height="50" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
            <Text x={x0 + 53} y="457" size="10.5" weight={800} fill={mint} anchor="middle">{c.tue} 07:10</Text>
            <rect x={x0 + 36} y="464" width="34" height="15" rx="6" fill={mint} />
            <Text x={x0 + 53} y="475" size="9.5" weight={850} fill="white" anchor="middle">30</Text>
          </g>
          <g>
            <rect x={x0 + 190} y="436" width="106" height="50" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
            <Text x={x0 + 243} y="457" size="10.5" weight={800} fill={mint} anchor="middle">{c.thu} 07:10</Text>
            <rect x={x0 + 226} y="464" width="34" height="15" rx="6" fill={mint} />
            <Text x={x0 + 243} y="475" size="9.5" weight={850} fill="white" anchor="middle">30</Text>
          </g>

          <Text x={x0} y="542" size="12.5" weight={800} fill={muted}>{c.saturday}</Text>
          <rect x={x0} y="558" width="480" height="60" rx="14" fill={surface} stroke={line} strokeWidth="1.4" />
          <rect x={x0} y="574" width={150 * scale} height="28" rx="8" fill="url(#resolutionHatch)" stroke={gray} strokeWidth="1" />
          <Text x={x0 + 200} y="593" size="11" weight={800} fill={muted} anchor="middle">{c.fixed}</Text>
          <rect x={x0 + 150 * scale} y="574" width={30 * scale} height="28" fill="var(--surface-1)" stroke={line} strokeWidth="1" />
          <Text x={x0 + 150 * scale + 40} y="593" size="10.5" weight={800} fill={ink} anchor="middle">{c.free}</Text>
          <rect x={x0 + 150 * scale} y="628" width={45 * scale} height="25" rx="8" fill="var(--surface-1)" stroke={amber} strokeWidth="2" />
          <rect x={x0 + 150 * scale + 30 * scale} y="628" width={15 * scale} height="25" fill="color-mix(in srgb, #c93d55 28%, transparent)" />
          <Text x={x0 + 150 * scale + 60} y="645" size="11" weight={850} fill={amber}>{c.requirement}</Text>
          <Text x={x0 + 150 * scale + 45 * scale} y="623" size="10.5" weight={900} fill={red} anchor="end">{c.missing}</Text>
          <Text x={x0} y="682" size="11.5" weight={750} fill={red}>{c.judgment}</Text>
        </>
      ) : null}
    </svg>
  );
}
