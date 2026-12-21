import type { ReactNode } from 'react';
import { Laptop, ServerRack } from './InternetRoute';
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
          fontSize="16"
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
  device,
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
  device?: 'client' | 'server' | 'switch' | 'dns';
  topText?: string;
  subText?: string;
}) {
  const [a, b, c, e] = diamond(x, y, w, d);
  const stroke = active ? toneColor(tone) : 'var(--iso-line)';
  const topFill = active ? toneBg(tone) : 'var(--iso-top)';
  const topFontSize = Math.min(14, w * 1.34 / Math.max(1, topText?.length ?? 0));
  const scale = Math.min(w / 145, 0.82);

  return (
    <g data-iso="box" data-device={device}>
      <polygon points={points(diamond(x, y + h + 5, w, d))} fill="#603921" opacity=".13" />
      <g stroke={stroke} strokeWidth={active ? '1.6' : '1.2'} strokeLinejoin="round">
        <polygon points={points([e, c, [c[0], c[1] + h], [e[0], e[1] + h]])} fill="var(--iso-left)" />
        <polygon points={points([b, c, [c[0], c[1] + h], [b[0], b[1] + h]])} fill="var(--iso-right)" />
        <polygon points={points([a, b, c, e])} fill={topFill} />
      </g>
      {device && (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
          {device === 'dns' ? <g transform="scale(.8 .48)"><ServerRack /></g> : device === 'server' ? <ServerRack /> : device === 'client' ? <Laptop /> : (
            <g stroke="#534740" strokeWidth="2" strokeLinejoin="round">
              <path d="M-62 -24L-16 -47 62 -8V12L16 35 -62 -4Z" fill="#87a6b8" />
              <path d="M-62 -24L-16 -47 62 -8 16 15Z" fill="#cfe3eb" />
              <path d="M16 15V35L62 12V-8Z" fill="#597989" />
              <path d="M-56 -11L10 22" stroke="#273741" strokeWidth="10" strokeDasharray="9 3" />
            </g>
          )}
        </g>
      )}
      {topText && (
        <text
          x={x}
          className="iso-caption"
          y={device ? y + d / 2 + h + 15 : y + 4}
          textAnchor="middle"
          fill={active ? 'var(--ink-strong)' : 'var(--ink)'}
          fontSize={device ? 16 : topFontSize}
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          {topText}
        </text>
      )}
      {subText && (
        <text
          className="iso-caption device-note"
          x={x}
          y={y + d / 2 + h + (device ? 39 : 18)}
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="13"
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
      <ellipse cx={x} cy={y + h + 5} rx={r + 2} ry={ry} fill="#573021" opacity=".18" />
      <path
        d={`M ${x - r} ${y} L ${x - r} ${y + h} A ${r} ${ry} 0 0 0 ${x + r} ${y + h} L ${x + r} ${y} Z`}
        fill={active ? toneColor(tone) : 'var(--iso-right)'}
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
      <g transform={`translate(${x} ${y + ry + h / 2}) scale(${r / 32} ${h / 20})`}>
        <path d="M-23 -4L-4 0" stroke="#312c2a" strokeWidth="6" strokeDasharray="5 2" />
        {[8,15,22].map(i => <circle key={i} cx={i} cy={-i / 6} r="2.1" fill="#d8ffad" stroke="#536045" />)}
      </g>
      {label && (
        <text
          className="iso-caption"
          x={x}
          y={y + h + ry + 15}
          textAnchor="middle"
          fill="var(--ink-strong)"
          fontSize="15"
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
  const badgeW = label ? Math.ceil(label.length * 8.2 + 14) : 0;
  return (
    <g data-iso="wire">
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="var(--iso-line)"
        strokeWidth={active ? 5 : 3}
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
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeDasharray={dashed ? "7 5" : "19 5"}
        />
      )}
      {label && (
        <g data-iso="wire-label" transform={`translate(${mx + labelOffsetX}, ${my + labelOffsetY})`}>
          <rect
            x={-badgeW / 2}
            y="-11"
            width={badgeW}
            height="22"
            rx="5"
            fill="var(--surface)"
            stroke="var(--card-line)"
            strokeWidth="1"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill={active ? 'var(--accent-ink)' : 'var(--ink-strong)'}
            fontSize="13"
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
          fontSize="13"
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
  size = 14,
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
  const effW = Math.max(w, Math.ceil(longest * 7.9 + 30));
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
              fill={toneColor(layer.tone)}
              opacity={isActive ? '1' : '0.8'}
            />
            <text
              x={x + 2}
              y={ly + 3.8}
              textAnchor="middle"
              fill={isActive ? 'var(--ink-strong)' : 'var(--ink)'}
              fontSize="13"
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
