import { useState } from 'react';
import type { Lang } from '../../types/course';
type State = { c: number; s: number; phase: 'slow' | 'avoid' | 'recovery' };
type Point = { reno: State; tahoe: State };
export function TcpCwndLab({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const [values, setValues] = useState(['8', '1460', '100']);
  const [threshold, mss, rtt] = values.map(Number);
  const limits = [
    [1, 1e6],
    [1, 65535],
    [0.001, 1e6],
  ];
  const invalid = values.map((raw, i) => {
    const n = Number(raw);
    return !Number.isFinite(n) || n < limits[i][0] || n > limits[i][1] || (i !== 2 && !Number.isInteger(n));
  });
  const initial = (): Point => ({
    reno: { c: 1, s: threshold, phase: 'slow' },
    tahoe: { c: 1, s: threshold, phase: 'slow' },
  });
  const [history, setHistory] = useState<Point[]>([initial()]);
  const [mode, setMode] = useState<'both' | 'reno' | 'tahoe'>('both');
  const advance = (state: State, event: 'ack' | 'dup' | 'timeout', reno: boolean): State => {
    if (event === 'timeout') return { c: 1, s: Math.max(2, state.c / 2), phase: 'slow' };
    if (event === 'dup') {
      const s = Math.max(2, state.c / 2);
      return reno ? { c: s + 3, s, phase: 'recovery' } : { c: 1, s, phase: 'slow' };
    }
    if (state.phase === 'recovery') return { c: state.s, s: state.s, phase: 'avoid' };
    const c = state.phase === 'slow' ? state.c * 2 : state.c + 1;
    return { c, s: state.s, phase: c < state.s ? 'slow' : 'avoid' };
  };
  const step = (event: 'ack' | 'dup' | 'timeout') =>
    setHistory((h) => {
      const p = h[h.length - 1];
      return [...h, { reno: advance(p.reno, event, true), tahoe: advance(p.tahoe, event, false) }];
    });
  const reset = () => setHistory([initial()]);
  const classic = () => {
    let h = [initial()];
    for (let i = 0; i < 15; i++) {
      const event = i === 6 ? 'dup' : i === 11 ? 'timeout' : 'ack';
      const p = h[h.length - 1];
      h = [...h, { reno: advance(p.reno, event, true), tahoe: advance(p.tahoe, event, false) }];
    }
    setHistory(h);
  };
  const max = Math.max(10, ...history.flatMap((p) => [p.reno.c, p.tahoe.c, p.reno.s, p.tahoe.s]));
  const y = (value: number) => 180 - (value / max) * 150;
  const xy = (value: number, i: number) =>
    `${30 + (i * 540) / Math.max(1, history.length - 1)},${y(value)}`;
  const points = (key: 'reno' | 'tahoe', field: 'c' | 's') =>
    history
      .flatMap((p, i) =>
        field === 's' && i > 0
          ? [xy(history[i - 1][key][field], i), xy(p[key][field], i)]
          : [xy(p[key][field], i)],
      )
      .join(' ');
  const current = history[history.length - 1];
  const prompt = vi
    ? 'Nhấn +1 RTT (ACK) hoặc tải kịch bản Kurose-Ross để vẽ đồ thị'
    : 'Click +1 RTT (ACK) or load Kurose-Ross scenario to plot curves';
  const chartLabel = vi ? 'Biểu đồ cửa sổ TCP theo RTT' : 'TCP window by RTT chart';
  return (
    <section className="lab-panel">
      <h2>{vi ? 'Mô phỏng điều khiển tắc nghẽn TCP' : 'TCP congestion control simulator'}</h2>
      <div className="lab-grid">
        {[
          vi ? 'ssthresh ban đầu (MSS)' : 'Initial ssthresh (MSS)',
          vi ? 'MSS (byte)' : 'MSS (bytes)',
          'RTT (ms)',
        ].map((label, i) => (
          <div className="lab-field" key={label}>
            <label htmlFor={`tcp-${i}`}>{label}</label>
            <input
              id={`tcp-${i}`}
              type="number"
              min={limits[i][0]}
              max={limits[i][1]}
              step={i === 2 ? 'any' : 1}
              value={values[i]}
              aria-invalid={invalid[i]}
              onChange={(e) => setValues(values.map((v, j) => (i === j ? e.target.value : v)))}
            />
            {invalid[i] && (
              <small role="alert">
                {i === 2 ? (vi ? 'Giá trị' : 'Value') : vi ? 'Số nguyên' : 'Integer'} {limits[i][0]}–
                {limits[i][1]}
              </small>
            )}
          </div>
        ))}
      </div>
      {!invalid.some(Boolean) && (
        <>
          <p className="lab-hint">
            {vi
              ? 'Nhấn Đặt lại để áp dụng ssthresh ban đầu. Mỗi bước ACK mô phỏng một RTT; Fast Recovery kết thúc ở ACK tiếp theo.'
              : 'Reset to apply the initial ssthresh. Each ACK step models one RTT; Fast Recovery ends on the next ACK.'}
          </p>
          <div className="lab-actions">
            <button onClick={() => step('ack')}>{vi ? 'Bước +1 RTT (ACK)' : 'Step +1 RTT (ACK)'}</button>
            <button onClick={() => step('dup')}>{vi ? 'Gửi 3 ACK trùng' : 'Inject 3 duplicate ACKs'}</button>
            <button onClick={() => step('timeout')}>{vi ? 'Gây timeout' : 'Inject timeout'}</button>
            <button onClick={classic}>
              {vi ? 'Tải kịch bản Kurose-Ross' : 'Load classic Kurose-Ross scenario'}
            </button>
            <button onClick={reset}>{vi ? 'Đặt lại' : 'Reset'}</button>
          </div>
          <div className="lab-actions">
            {(['both', 'reno', 'tahoe'] as const).map((x) => (
              <button key={x} aria-pressed={mode === x} onClick={() => setMode(x)}>
                {x === 'both'
                  ? vi
                    ? 'So sánh cả hai'
                    : 'Compare both'
                  : x === 'reno'
                    ? 'TCP Reno'
                    : 'TCP Tahoe'}
              </button>
            ))}
          </div>
          {history.length === 1 && <p className="lab-hint">{prompt}</p>}
          <svg
            className="lab-svg tcp-chart"
            viewBox="0 -12 600 228"
            role="img"
            aria-label={chartLabel}
          >
            <path d="M30 20 V180 H580" fill="none" stroke="var(--ink-muted)" />
            {history.length === 1 && (
              <circle cx="30" cy={y(current.reno.c)} r="5" fill="var(--ink-strong)" />
            )}
            {mode !== 'tahoe' && (
              <>
                <polyline points={points('reno', 's')} fill="none" stroke="var(--c-amber)" strokeWidth="2" />
                <polyline points={points('reno', 'c')} fill="none" stroke="var(--accent)" strokeWidth="3" />
              </>
            )}
            {mode !== 'reno' && (
              <>
                <polyline
                  points={points('tahoe', 's')}
                  fill="none"
                  stroke="var(--c-amber)"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                />
                <polyline
                  points={points('tahoe', 'c')}
                  fill="none"
                  stroke="var(--c-blue)"
                  strokeWidth="3"
                  strokeDasharray="7 4"
                />
              </>
            )}
            <text x="35" y="15" fill="var(--ink-muted)">
              {max.toFixed(1)} MSS
            </text>
            <text x="500" y="205" fill="var(--ink-muted)">
              RTT →
            </text>
          </svg>
          <p className="lab-hint">
            {vi
              ? 'Cam: Reno · Xanh nét đứt: Tahoe · Vàng: ssthresh'
              : 'Terracotta: Reno · Blue dashed: Tahoe · Amber: ssthresh'}
          </p>
          <div className="lab-results">
            {(['reno', 'tahoe'] as const)
              .filter((x) => mode === 'both' || mode === x)
              .map((x) => (
                <div key={x}>
                  <strong>TCP {x === 'reno' ? 'Reno' : 'Tahoe'}</strong>: cwnd {current[x].c.toFixed(2)} MSS ·
                  ssthresh {current[x].s.toFixed(2)} MSS ·{' '}
                  {current[x].phase === 'slow'
                    ? vi
                      ? 'Khởi đầu chậm'
                      : 'Slow Start'
                    : current[x].phase === 'avoid'
                      ? vi
                        ? 'Tránh tắc nghẽn'
                        : 'Congestion Avoidance'
                      : vi
                        ? 'Phục hồi nhanh'
                        : 'Fast Recovery'}{' '}
                  · {vi ? 'Thông lượng ước tính' : 'Estimated throughput'}{' '}
                  {((0.75 * current[x].c * mss * 8) / (rtt / 1000) / 1e6).toFixed(3)} Mbps
                </div>
              ))}
          </div>
        </>
      )}
    </section>
  );
}
