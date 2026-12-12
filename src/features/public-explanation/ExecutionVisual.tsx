import { executionVisualCopy, type PublicExplanationLocale } from "./visual-copy";

const ink = "var(--foreground)";
const muted = "var(--foreground-muted)";
const subtle = "var(--foreground-subtle)";
const surface = "var(--surface-1)";
const line = "var(--border-strong)";
const blue = "#3867d6";
const blueDark = "var(--primary)";
const blueLight = "color-mix(in srgb, #3867d6 18%, transparent)";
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

function TimeRow({ y, label, note, children }: { y: number; label: string; note: string; children: React.ReactNode }) {
  return (
    <g>
      <Text x="44" y={y + 16} size="13" weight={850} fill={muted}>{label}</Text>
      {note.split("\n").map((lineText, index) => (
        <Text key={lineText} x="44" y={y + 35 + index * 13} size="10.5" weight={650} fill={subtle}>{lineText}</Text>
      ))}
      <rect x="250" y={y} width="700" height="58" rx="15" fill={surface} stroke={line} strokeWidth="1.3" />
      <Text x="262" y={y + 18} size="9.5" weight={700} fill={subtle}>19:00</Text>
      <Text x="938" y={y + 18} size="9.5" weight={700} fill={subtle} anchor="end">21:00</Text>
      {children}
    </g>
  );
}

function tx(time: string): number {
  const [h, m] = time.split(":").map(Number);
  const start = 19 * 60;
  return 250 + ((h * 60 + m - start) / 120) * 700;
}

function span(start: string, end: string): { x: number; width: number } {
  return { x: tx(start), width: tx(end) - tx(start) };
}


function CompactTimeRow({ y, label, children }: { y: number; label: string; children: React.ReactNode }) {
  return (
    <g>
      <Text x="24" y={y} size="12" weight={850} fill={muted}>{label}</Text>
      <rect x="24" y={y + 12} width="372" height="42" rx="13" fill={surface} stroke={line} strokeWidth="1.3" />
      <Text x="33" y={y + 24} size="8.5" weight={700} fill={subtle}>19:00</Text>
      <Text x="387" y={y + 24} size="8.5" weight={700} fill={subtle} anchor="end">21:00</Text>
      {children}
    </g>
  );
}

function compactTx(time: string): number {
  const [h, m] = time.split(":").map(Number);
  const start = 19 * 60;
  return 24 + ((h * 60 + m - start) / 120) * 372;
}

function compactSpan(start: string, end: string): { x: number; width: number } {
  return { x: compactTx(start), width: compactTx(end) - compactTx(start) };
}

function CompactExecutionVisual({ lang, className }: { lang: PublicExplanationLocale; className: string }) {
  const c = executionVisualCopy[lang];
  const planned = compactSpan("19:00", "20:30");
  const activeA = compactSpan("19:12", "19:35");
  const pause = compactSpan("19:35", "19:45");
  const activeB = compactSpan("19:45", "20:32");
  const futureA = compactSpan("19:00", "20:00");
  const futureGap = compactSpan("20:00", "20:10");
  const futureB = compactSpan("20:10", "21:00");

  return (
    <svg className={className} viewBox="0 0 420 402" role="img" aria-label={c.aria}>
      <defs>
        <pattern id="compactExecutionPauseHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--surface-2)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={gray} strokeWidth="1.6" opacity="0.7" />
        </pattern>
        <pattern id="compactExecutionUnmetHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={blueLight} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={blue} strokeWidth="1.8" opacity="0.75" />
        </pattern>
        <marker id="compactExecutionArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={red} />
        </marker>
      </defs>

      <Text x="24" y="28" size="10.5" weight={900} fill={subtle} letterSpacing={1.5}>{c.synthetic}</Text>
      <Text x="396" y="28" size="10.5" weight={800} fill={muted} anchor="end">{c.elapsed}</Text>

      <CompactTimeRow y={62} label={c.planned}>
        <rect x={planned.x} y="88" width={planned.width} height="18" rx="7" fill={blueLight} stroke={blue} strokeWidth="1.4" strokeDasharray="4 4" />
        <Text x={planned.x + planned.width / 2} y="101" size="10" weight={850} fill={blueDark} anchor="middle">90</Text>
      </CompactTimeRow>

      <CompactTimeRow y={156} label={c.observed}>
        <rect x={activeA.x} y="182" width={activeA.width} height="18" rx="7" fill={blueDark} />
        <rect x={pause.x} y="182" width={pause.width} height="18" fill="url(#compactExecutionPauseHatch)" stroke={gray} strokeWidth="1" />
        <rect x={activeB.x} y="182" width={activeB.width} height="18" rx="7" fill={blueDark} />
        <Text x={activeA.x + activeA.width / 2} y="195" size="9.5" weight={850} fill="white" anchor="middle">23</Text>
        <Text x={pause.x + pause.width / 2} y="195" size="7.5" weight={850} fill={ink} anchor="middle">{c.pause}</Text>
        <Text x={activeB.x + activeB.width / 2} y="195" size="9.5" weight={850} fill="white" anchor="middle">47</Text>
      </CompactTimeRow>

      <CompactTimeRow y={250} label={c.future}>
        <rect x={futureA.x} y="276" width={futureA.width} height="18" rx="7" fill={blue} opacity="0.88" />
        <rect x={futureGap.x} y="276" width={futureGap.width} height="18" fill="var(--surface-2)" stroke={line} strokeWidth="1" strokeDasharray="3 3" />
        <rect x={futureB.x} y="276" width={futureB.width} height="18" rx="7" fill={blue} opacity="0.88" />
        <Text x={futureA.x + futureA.width / 2} y="289" size="9.5" weight={850} fill="white" anchor="middle">60</Text>
        <Text x={futureGap.x + futureGap.width / 2} y="289" size="8" weight={800} fill={subtle} anchor="middle">10</Text>
        <Text x={futureB.x + futureB.width / 2} y="289" size="9.5" weight={850} fill="white" anchor="middle">50</Text>
      </CompactTimeRow>

      <Text x="210" y="321" size="10" weight={800} fill={muted} anchor="middle">{c.futureNoteCompact}</Text>
      <rect x="24" y="342" width="102" height="30" rx="10" fill="url(#compactExecutionUnmetHatch)" stroke={blue} strokeWidth="1.4" />
      <Text x="75" y="362" size="11" weight={900} fill={blueDark} anchor="middle">{c.unmet}</Text>
      <path d="M 136 357 L 204 357" fill="none" stroke={red} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#compactExecutionArrow)" />
      <Text x="216" y="362" size="12" weight={850} fill={red}>{c.decisionCompact}</Text>
    </svg>
  );
}

export function ExecutionVisual({ lang, variant = "full", className = "" }: { lang: PublicExplanationLocale; variant?: "full" | "compact"; className?: string }) {
  const c = executionVisualCopy[lang];
  if (variant === "compact") {
    return <CompactExecutionVisual lang={lang} className={className} />;
  }
  const planned = span("19:00", "20:30");
  const activeA = span("19:12", "19:35");
  const pause = span("19:35", "19:45");
  const activeB = span("19:45", "20:32");
  const futureA = span("19:00", "20:00");
  const futureGap = span("20:00", "20:10");
  const futureB = span("20:10", "21:00");

  return (
    <svg className={className} viewBox="0 0 1200 470" role="img" aria-label={c.aria}>
      <defs>
        <pattern id="executionPauseHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--surface-2)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={gray} strokeWidth="1.6" opacity="0.7" />
        </pattern>
        <pattern id="executionUnmetHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={blueLight} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={blue} strokeWidth="1.8" opacity="0.75" />
        </pattern>
        <marker id="executionArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={red} />
        </marker>
      </defs>

      <Text x="44" y="44" size="12" weight={900} fill={subtle} letterSpacing={2.2}>{c.synthetic}</Text>
      <Text x="1156" y="44" size="12" weight={800} fill={muted} anchor="end">{c.elapsed}</Text>

      <TimeRow y={76} label={c.planned} note={c.plannedNote}>
        <rect x={planned.x} y="102" width={planned.width} height="24" rx="8" fill={blueLight} stroke={blue} strokeWidth="1.5" strokeDasharray="4 4" />
        <Text x={planned.x + planned.width / 2} y="119" size="11" weight={850} fill={blueDark} anchor="middle">90</Text>
      </TimeRow>

      <TimeRow y={180} label={c.observed} note={c.observedNote}>
        <rect x={activeA.x} y="206" width={activeA.width} height="24" rx="8" fill={blueDark} />
        <rect x={pause.x} y="206" width={pause.width} height="24" fill="url(#executionPauseHatch)" stroke={gray} strokeWidth="1" />
        <rect x={activeB.x} y="206" width={activeB.width} height="24" rx="8" fill={blueDark} />
        <Text x={activeA.x + activeA.width / 2} y="223" size="10.5" weight={850} fill="white" anchor="middle">23</Text>
        <rect x={pause.x + 5} y="210" width={pause.width - 10} height="16" rx="5" fill="var(--surface-1)" opacity="0.92" />
        <Text x={pause.x + pause.width / 2} y="222" size="9.5" weight={850} fill={ink} anchor="middle">{c.pause}</Text>
        <Text x={activeB.x + activeB.width / 2} y="223" size="10.5" weight={850} fill="white" anchor="middle">47</Text>
      </TimeRow>

      <TimeRow y={284} label={c.future} note="">
        <rect x={futureA.x} y="310" width={futureA.width} height="24" rx="8" fill={blue} opacity="0.88" />
        <rect x={futureGap.x} y="310" width={futureGap.width} height="24" fill="var(--surface-2)" stroke={line} strokeWidth="1" strokeDasharray="3 3" />
        <rect x={futureB.x} y="310" width={futureB.width} height="24" rx="8" fill={blue} opacity="0.88" />
        <Text x={futureA.x + futureA.width / 2} y="327" size="10.5" weight={850} fill="white" anchor="middle">60</Text>
        <Text x={futureGap.x + futureGap.width / 2} y="327" size="9" weight={800} fill={subtle} anchor="middle">10</Text>
        <Text x={futureB.x + futureB.width / 2} y="327" size="10.5" weight={850} fill="white" anchor="middle">50</Text>
      </TimeRow>

      <Text x="600" y="368" size="11.5" weight={800} fill={muted} anchor="middle">{c.futureNote}</Text>
      <g>
        <rect x="250" y="392" width="130" height="34" rx="11" fill="url(#executionUnmetHatch)" stroke={blue} strokeWidth="1.5" />
        <Text x="315" y="414" size="12" weight={900} fill={blueDark} anchor="middle">{c.unmet}</Text>
        <path d="M 390 409 C 485 409, 530 409, 610 409" fill="none" stroke={red} strokeWidth="2.2" strokeDasharray="6 5" markerEnd="url(#executionArrow)" />
        <Text x="630" y="414" size="13" weight={850} fill={red}>{c.decision}</Text>
      </g>

      <line x1={tx("19:12")} y1="176" x2={tx("19:12")} y2="238" stroke={blueDark} strokeWidth="1.3" strokeDasharray="3 4" opacity="0.8" />
      <line x1={tx("20:32")} y1="176" x2={tx("20:32")} y2="238" stroke={blueDark} strokeWidth="1.3" strokeDasharray="3 4" opacity="0.8" />
    </svg>
  );
}
