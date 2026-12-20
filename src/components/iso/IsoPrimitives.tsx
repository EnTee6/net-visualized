import type { ReactNode } from 'react';
import { diamond, points, toneBg, toneColor, type AccentTone } from './isoMath';

export function IsoPlate({
  x,
  y,
  w = 150,
  d = 70,
  active = false,
  tone = 'accent',
}: {
  x: number;
  y: number;
  w?: number;
  d?: number;
  active?: boolean;
  tone?: AccentTone;
}) {
  return (
    <polygon
      data-iso="plate"
      points={points(diamond(x, y, w, d))}
      fill={active ? toneBg(tone) : 'var(--iso-plate)'}
      stroke={active ? toneColor(tone) : 'var(--iso-line)'}
      strokeWidth={active ? '1.5' : '1.1'}
    />
  );
}

export function IsoZone({
  x,
  y,
  w,
  h,
  title,
  tone = 'accent',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  tone?: AccentTone;
}) {
  const stroke = toneColor(tone);
  return (
    <g data-iso="zone">
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        fill={toneBg(tone)}
        stroke={stroke}
        strokeWidth="1.35"
        strokeOpacity="0.65"
      />
      {title && (
        <text
          x={x + w / 2}
          y={y + 24}
          textAnchor="middle"
          fill="var(--ink-strong)"
          fontSize="12"
          fontWeight="700"
          fontFamily="var(--font-sans)"
        >
          {title}
        </text>
      )}
    </g>
  );
}

export function IsoBox({
  x,
  y,
  w = 92,
  d = 46,
  h = 30,
  active = false,
  tone = 'accent',
  topText,
  subText,
}: {
  x: number;
  y: number;
  w?: number;
  d?: number;
  h?: number;
  active?: boolean;
  tone?: AccentTone;
  topText?: string;
  subText?: string;
}) {
  const [a, b, c, e] = diamond(x, y, w, d);
  const stroke = active ? toneColor(tone) : 'var(--iso-line)';
  const topFill = active ? toneBg(tone) : 'var(--iso-top)';
  const topFontSize = w <= 56 || d <= 32 ? 9.5 : 10.5;

  return (
    <g data-iso="box">
      <g stroke={stroke} strokeWidth={active ? '1.6' : '1.2'} strokeLinejoin="round">
        <polygon points={points([e, c, [c[0], c[1] + h], [e[0], e[1] + h]])} fill="var(--iso-left)" />
        <polygon points={points([b, c, [c[0], c[1] + h], [b[0], b[1] + h]])} fill="var(--iso-right)" />
        <polygon points={points([a, b, c, e])} fill={topFill} />
      </g>
      {topText && (
        <text
          x={x}
          y={y + (topFontSize <= 9.5 ? 3.2 : 3.6)}
          textAnchor="middle"
          fill={active ? 'var(--ink-strong)' : 'var(--ink)'}
          fontSize={topFontSize}
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {topText}
        </text>
      )}
      {subText && (
        <text
          className="iso-caption"
          x={x}
          y={y + d / 2 + h + 15}
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="11"
          fontWeight="600"
        >
          {subText}
        </text>
      )}
    </g>
  );
}

export function IsoRouter({
  x,
  y,
  r = 34,
  h = 22,
  active = false,
  tone = 'accent',
  label,
}: {
  x: number;
  y: number;
  r?: number;
  h?: number;
  active?: boolean;
  tone?: AccentTone;
  label?: string;
}) {
  const ry = r * 0.52;
  const stroke = active ? toneColor(tone) : 'var(--iso-line)';
  return (
    <g data-iso="router">
      <path
        d={`M ${x - r} ${y} L ${x - r} ${y + h} A ${r} ${ry} 0 0 0 ${x + r} ${y + h} L ${x + r} ${y} Z`}
        fill="var(--iso-left)"
        stroke={stroke}
        strokeWidth={active ? '1.6' : '1.2'}
      />
      <ellipse
        cx={x}
        cy={y}
        rx={r}
        ry={ry}
        fill={active ? toneBg(tone) : 'var(--iso-top)'}
        stroke={stroke}
        strokeWidth={active ? '1.6' : '1.2'}
      />
      <path
        d={`M ${x - r * 0.45} ${y - ry * 0.3} L ${x + r * 0.45} ${y + ry * 0.3} M ${x + r * 0.45} ${y - ry * 0.3} L ${x - r * 0.45} ${y + ry * 0.3}`}
        stroke={active ? toneColor(tone) : 'var(--ink-muted)'}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {label && (
        <text
          className="iso-caption"
          x={x}
          y={y + h + ry + 15}
          textAnchor="middle"
          fill="var(--ink-strong)"
          fontSize="11.5"
          fontWeight="700"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function IsoWire({
  x1,
  y1,
  x2,
  y2,
  active = false,
  tone = 'accent',
  label,
  labelOffsetX = 0,
  labelOffsetY = -10,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active?: boolean;
  tone?: AccentTone;
  label?: string;
  labelOffsetX?: number;
  labelOffsetY?: number;
  dashed?: boolean;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const badgeW = label ? Math.ceil(label.length * 7.1 + 16) : 0;
  return (
    <g data-iso="wire">
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="var(--iso-line)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray={dashed ? '5 5' : undefined}
        opacity="0.7"
      />
      {active && (
        <line
          className="iso-wire-flow"
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={toneColor(tone)}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="7 8"
        />
      )}
      {label && (
        <g data-iso="wire-label" transform={`translate(${mx + labelOffsetX}, ${my + labelOffsetY})`}>
          <rect
            x={-badgeW / 2}
            y="-9.5"
            width={badgeW}
            height="18"
            rx="5"
            fill="var(--surface)"
            stroke="var(--card-line)"
            strokeWidth="1"
          />
          <text
            x="0"
            y="3"
            textAnchor="middle"
            fill={active ? 'var(--accent-ink)' : 'var(--ink-strong)'}
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

export function IsoPacket({
  x,
  y,
  label,
  tone = 'accent',
}: {
  x: number;
  y: number;
  label?: string;
  tone?: AccentTone;
}) {
  return (
    <g data-iso="packet">
      <polygon
        filter="url(#iso-glow)"
        className="iso-pulse"
        points={points(diamond(x, y - 6, 22, 12))}
        fill={toneColor(tone)}
        stroke="var(--surface)"
        strokeWidth="1.5"
      />
      {label && (
        <text
          className="iso-caption"
          x={x}
          y={y - 16}
          textAnchor="middle"
          fill="var(--ink-strong)"
          fontSize="11"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function IsoLabel({
  x,
  y,
  children,
  muted = false,
  mono = false,
  size = 12,
}: {
  x: number;
  y: number;
  children: ReactNode;
  muted?: boolean;
  mono?: boolean;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={muted ? 'var(--ink)' : 'var(--ink-strong)'}
      fontSize={size}
      fontWeight={muted ? '500' : '700'}
      fontFamily={mono ? 'var(--font-mono)' : 'var(--font-sans)'}
    >
      {children}
    </text>
  );
}

export function IsoStack({
  x,
  y,
  layers,
  activeIndices = [],
  w = 136,
  stepY = 34,
}: {
  x: number;
  y: number;
  layers: { label: string; tone?: AccentTone }[];
  activeIndices?: number[];
  w?: number;
  stepY?: number;
}) {
  const longest = layers.reduce((max, layer) => Math.max(max, layer.label.length), 0);
  const effW = Math.max(w, Math.ceil(longest * 7.1 + 30));
  const halfW = effW / 2;
  const slabH = 22;
  const depth = 6;

  return (
    <g data-iso="stack">
      {layers.map((layer, i) => {
        const isActive = activeIndices.includes(i);
        const ly = y - i * stepY;
        const stroke = isActive ? toneColor(layer.tone) : 'var(--iso-line)';
        const topFill = isActive ? toneBg(layer.tone) : 'var(--iso-top)';
        return (
          <g key={`${i}-${layer.label}`} data-iso="stack-layer">
            <rect
              x={x - halfW}
              y={ly - slabH / 2 + depth}
              width={effW}
              height={slabH}
              rx={7}
              fill="var(--iso-left)"
              stroke={stroke}
              strokeWidth={isActive ? '1.35' : '1.05'}
              opacity={isActive ? '0.95' : '0.78'}
            />
            <rect
              x={x - halfW}
              y={ly - slabH / 2}
              width={effW}
              height={slabH}
              rx={7}
              fill={topFill}
              stroke={stroke}
              strokeWidth={isActive ? '1.6' : '1.2'}
            />
            <rect
              x={x - halfW + 7}
              y={ly - 5}
              width={3.5}
              height={10}
              rx={1.8}
              fill={isActive ? toneColor(layer.tone) : 'var(--iso-line)'}
              opacity={isActive ? '1' : '0.45'}
            />
            <text
              x={x + 2}
              y={ly + 3.8}
              textAnchor="middle"
              fill={isActive ? 'var(--ink-strong)' : 'var(--ink)'}
              fontSize="11"
              fontWeight={isActive ? '700' : '600'}
              fontFamily="var(--font-mono)"
            >
              {layer.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}
