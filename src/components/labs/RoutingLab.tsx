import { useState } from 'react';
import type { Lang } from '../../types/course';
const nodes = ['u', 'v', 'w', 'x', 'y', 'z'];
const initialEdges: [string, string, number][] = [
  ['u', 'v', 2],
  ['u', 'x', 1],
  ['u', 'w', 5],
  ['v', 'x', 2],
  ['v', 'w', 3],
  ['x', 'w', 3],
  ['x', 'y', 1],
  ['w', 'y', 1],
  ['w', 'z', 5],
  ['y', 'z', 2],
];
const positions: Record<string, [number, number]> = {
  u: [45, 100],
  v: [150, 35],
  w: [280, 35],
  x: [150, 165],
  y: [280, 165],
  z: [390, 100],
};
type Row = { done: string[]; dist: Record<string, number>; prev: Record<string, string> };
function dijkstra(edges: [string, string, number][]): Row[] {
  let dist: Record<string, number> = Object.fromEntries(nodes.map((n) => [n, n === 'u' ? 0 : Infinity]));
  let prev: Record<string, string> = {};
  let done: string[] = [];
  const rows: Row[] = [];
  while (done.length < nodes.length) {
    const next = nodes.filter((n) => !done.includes(n)).sort((a, b) => dist[a] - dist[b])[0];
    if (dist[next] === Infinity) break;
    done = [...done, next];
    for (const [a, b, w] of edges) {
      const neighbor = a === next ? b : b === next ? a : '';
      if (neighbor && !done.includes(neighbor) && dist[next] + w < dist[neighbor]) {
        dist = { ...dist, [neighbor]: dist[next] + w };
        prev = { ...prev, [neighbor]: next };
      }
    }
    rows.push({ done: [...done], dist: { ...dist }, prev: { ...prev } });
  }
  return rows;
}
type DV = { dist: number[][]; via: number[][] };
function dvInitial(): DV {
  return {
    dist: [
      [0, 4, 5],
      [4, 0, 1],
      [5, 1, 0],
    ],
    via: [
      [0, 1, 1],
      [0, 1, 2],
      [1, 1, 2],
    ],
  };
}
function dvStep(old: DV, cost: number[][], poison: boolean): DV {
  const dist = cost.map((row) => row.map(() => Infinity));
  const via = cost.map((row) => row.map(() => -1));
  for (let i = 0; i < 3; i++)
    for (let d = 0; d < 3; d++) {
      if (i === d) {
        dist[i][d] = 0;
        via[i][d] = i;
        continue;
      }
      for (let n = 0; n < 3; n++) {
        if (n === i || !Number.isFinite(cost[i][n])) continue;
        const advertised = poison && old.via[n][d] === i ? Infinity : old.dist[n][d];
        const candidate = cost[i][n] + advertised;
        if (candidate < dist[i][d]) {
          dist[i][d] = candidate;
          via[i][d] = n;
        }
      }
    }
  return { dist, via };
}
export function RoutingLab({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const [mode, setMode] = useState<'ls' | 'dv'>('ls');
  const defaults = initialEdges.map((e) => String(e[2]));
  const [weights, setWeights] = useState(defaults);
  const invalid = weights.map((raw) => {
    const n = Number(raw);
    return !Number.isFinite(n) || !Number.isInteger(n) || n < 1 || n > 999;
  });
  const edges = initialEdges.map(([a, b], i): [string, string, number] => [a, b, Number(weights[i])]);
  const [step, setStep] = useState(0);
  const rows = invalid.some(Boolean) ? [] : dijkstra(edges);
  const row = rows[Math.min(step, rows.length - 1)];
  const [cost, setCost] = useState(4);
  const [poison, setPoison] = useState(false);
  const [history, setHistory] = useState<DV[]>([dvInitial()]);
  const matrix = [
    [0, cost, 50],
    [cost, 0, 1],
    [50, 1, 0],
  ];
  const current = history[history.length - 1];
  const change = (v: number) => {
    setCost(v);
    setHistory([dvInitial()]);
  };
  return (
    <section className="lab-panel">
      <h2>{vi ? 'Thuật toán định tuyến' : 'Routing algorithms'}</h2>
      <div className="lab-actions">
        <button aria-pressed={mode === 'ls'} onClick={() => setMode('ls')}>
          Link-State (Dijkstra)
        </button>
        <button aria-pressed={mode === 'dv'} onClick={() => setMode('dv')}>
          Distance-Vector
        </button>
      </div>
      {mode === 'ls' ? (
        <>
          <p className="lab-hint">
            {vi
              ? 'Chỉnh trọng số cạnh để tính lại đường đi ngắn nhất từ u.'
              : 'Edit edge weights to recalculate shortest paths from u.'}
          </p>
          <div className="lab-grid">
            {edges.map(([a, b], i) => (
              <div className="lab-field" key={a + b}>
                <label htmlFor={`edge-${a}${b}`}>
                  {a}–{b}
                </label>
                <input
                  id={`edge-${a}${b}`}
                  type="number"
                  min="1"
                  max="999"
                  step="1"
                  value={weights[i]}
                  aria-invalid={invalid[i]}
                  onChange={(e) => {
                    setWeights(weights.map((v, j) => (j === i ? e.target.value : v)));
                    setStep(0);
                  }}
                />
                {invalid[i] && <small role="alert">{vi ? 'Số nguyên 1–999' : 'Integer 1–999'}</small>}
              </div>
            ))}
          </div>
          <div className="lab-actions">
            <button disabled={!row || step === 0} onClick={() => setStep((s) => s - 1)}>
              {vi ? 'Bước trước' : 'Prev step'}
            </button>
            <button disabled={step >= rows.length - 1} onClick={() => setStep((s) => s + 1)}>
              {vi ? 'Bước tiếp' : 'Next step'}
            </button>
            <button disabled={!row} onClick={() => setStep(rows.length - 1)}>
              {vi ? 'Chạy tất cả' : 'Run all'}
            </button>
            <button
              onClick={() => {
                setWeights(defaults);
                setStep(0);
              }}
            >
              {vi ? 'Đặt lại' : 'Reset'}
            </button>
          </div>
          {row && (
            <>
              <svg
                className="lab-svg"
                viewBox="0 0 435 200"
                role="img"
                aria-label={vi ? 'Sơ đồ mạng Dijkstra' : 'Dijkstra topology'}
              >
                {edges.map(([a, b, w]) => {
                  const [x1, y1] = positions[a],
                    [x2, y2] = positions[b];
                  const active =
                    row.done.includes(a) && row.done.includes(b) && (row.prev[a] === b || row.prev[b] === a);
                  return (
                    <g key={a + b}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={active ? 'var(--accent)' : 'var(--ink-faint)'}
                        strokeWidth={active ? 4 : 2}
                      />
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2 + (a === 'v' && b === 'x' ? 20 : -5)}
                        textAnchor="middle"
                        fontSize="12"
                        stroke="var(--surface)"
                        strokeWidth="4"
                        paintOrder="stroke"
                        fill="var(--ink)"
                      >
                        {w}
                      </text>
                    </g>
                  );
                })}
                {nodes.map((n) => (
                  <g key={n}>
                    <circle
                      cx={positions[n][0]}
                      cy={positions[n][1]}
                      r="18"
                      fill={row.done.includes(n) ? 'var(--accent)' : 'var(--surface-sunken)'}
                      stroke="var(--ink-muted)"
                    />
                    <text
                      x={positions[n][0]}
                      y={positions[n][1] + 5}
                      textAnchor="middle"
                      fill={row.done.includes(n) ? 'var(--on-accent)' : 'var(--ink-strong)'}
                    >
                      {n}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="lab-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{vi ? 'Bước' : 'Step'}</th>
                      <th>N′</th>
                      {nodes.slice(1).map((n) => (
                        <th key={n}>
                          D({n}),p({n})
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, step + 1).map((r, i) => (
                      <tr key={i}>
                        <td>{i}</td>
                        <td>{r.done.join(', ')}</td>
                        {nodes.slice(1).map((n) => (
                          <td key={n}>
                            {Number.isFinite(r.dist[n]) ? `${r.dist[n]}, ${r.prev[n] ?? '–'}` : '∞'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <p className="lab-hint">
            x —({cost})— y —(1)— z; x —(50)— z.{' '}
            {vi
              ? 'Cập nhật đồng bộ theo từng vòng; ∞ biểu thị tuyến không khả dụng.'
              : 'Synchronous updates by round; ∞ means an unavailable route.'}
          </p>
          <div className="lab-actions">
            <button onClick={() => change(1)}>{vi ? 'Giảm chi phí 4 → 1' : 'Link cost drop 4 → 1'}</button>
            <button onClick={() => change(60)}>
              {vi ? 'Tăng chi phí 4 → 60' : 'Link cost spike 4 → 60'}
            </button>
            <button onClick={() => setHistory((h) => [...h, dvStep(h[h.length - 1], matrix, poison)])}>
              {vi ? 'Vòng tiếp theo' : 'Next iteration'}
            </button>
            <button
              onClick={() => {
                setCost(4);
                setHistory([dvInitial()]);
              }}
            >
              {vi ? 'Đặt lại' : 'Reset'}
            </button>
          </div>
          <div className="lab-field">
            <label htmlFor="poison">Poisoned Reverse</label>
            <input
              id="poison"
              type="checkbox"
              checked={poison}
              onChange={(e) => {
                setPoison(e.target.checked);
                setHistory([dvInitial()]);
              }}
            />
          </div>
          <p>
            {vi ? 'Vòng' : 'Iteration'} {history.length - 1}
          </p>
          <div className="lab-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{vi ? 'Nút' : 'Node'}</th>
                  <th>{vi ? 'Đích' : 'Destination'}</th>
                  <th>{vi ? 'Chi phí' : 'Cost'}</th>
                  <th>{vi ? 'Qua' : 'Via'}</th>
                </tr>
              </thead>
              <tbody>
                {['x', 'y', 'z'].flatMap((n, i) =>
                  ['x', 'y', 'z'].map((d, j) => (
                    <tr key={n + d}>
                      <td>{n}</td>
                      <td>{d}</td>
                      <td>{Number.isFinite(current.dist[i][j]) ? current.dist[i][j] : '∞'}</td>
                      <td>{current.via[i][j] < 0 ? '–' : ['x', 'y', 'z'][current.via[i][j]]}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
