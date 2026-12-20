export type Point = [number, number];

export const points = (values: Point[]) => values.map(([x, y]) => `${x},${y}`).join(' ');

export const diamond = (x: number, y: number, w: number, d: number): Point[] => [
  [x, y - d / 2],
  [x + w / 2, y],
  [x, y + d / 2],
  [x - w / 2, y],
];

export type AccentTone = 'accent' | 'blue' | 'green' | 'purple' | 'red' | 'amber' | 'neutral';

export function toneColor(tone: AccentTone = 'accent'): string {
  switch (tone) {
    case 'blue':
      return 'var(--c-blue)';
    case 'green':
      return 'var(--c-green)';
    case 'purple':
      return 'var(--c-purple)';
    case 'red':
      return 'var(--c-red)';
    case 'amber':
      return 'var(--c-amber)';
    case 'neutral':
      return 'var(--iso-line)';
    default:
      return 'var(--accent)';
  }
}

export function toneBg(tone: AccentTone = 'accent'): string {
  switch (tone) {
    case 'blue':
      return 'var(--c-blue-bg)';
    case 'green':
      return 'var(--c-green-bg)';
    case 'purple':
      return 'var(--c-purple-bg)';
    case 'red':
      return 'var(--c-red-bg)';
    case 'amber':
      return 'var(--c-amber-bg)';
    case 'neutral':
      return 'var(--iso-top)';
    default:
      return 'var(--accent-wash)';
  }
}
