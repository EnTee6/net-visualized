import { useState } from 'react';
import type { Lang } from '../../types/course';

export function DelayLab({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const preset = ['10000', '100', '100', '200000000', '1', '100', '100', '100', '100', '1'];
  // One car represents one bit, with 12 seconds of service per car.
  const caravan = ['10', String(1 / 12e6), '100', String(100 / 3.6), '1', '0', ...preset.slice(6)];
  const [v, setV] = useState(preset);
  const bounds = [
    [1, 1e9],
    [1e-9, 1e9],
    [0, 1e9],
    [1, 3e8],
    [1, 1e6],
    [0, 1e12],
    [1e-6, 1e9],
    [1e-6, 1e9],
    [1e-6, 1e9],
    [1, 1e6],
  ];
  const integer = (i: number) => [0, 4, 9].includes(i);
  const invalid = v.map((raw, i) => {
    const n = Number(raw);
    return (
      !raw ||
      !Number.isFinite(n) ||
      n < bounds[i][0] ||
      n > bounds[i][1] ||
      (integer(i) && !Number.isInteger(n))
    );
  });
  const labels = vi
    ? [
        'Kích thước gói L (bit)',
        'Tốc độ đường truyền R (Mbps)',
        'Khoảng cách d (km)',
        'Tốc độ lan truyền s (m/s)',
        'Số chặng N',
        'Tốc độ đến a (gói/s)',
        'Tốc độ máy chủ Rs (Mbps)',
        'Tốc độ máy khách Rc (Mbps)',
        'Đường truyền chung R (Mbps)',
        'Số luồng',
      ]
    : [
        'Packet size L (bits)',
        'Link rate R (Mbps)',
        'Distance d (km)',
        'Propagation speed s (m/s)',
        'Hops N',
        'Arrival rate a (packets/s)',
        'Server rate Rs (Mbps)',
        'Client rate Rc (Mbps)',
        'Shared link R (Mbps)',
        'Flows',
      ];
  const update = (i: number, value: string) => setV((old) => old.map((x, j) => (j === i ? value : x)));
  const [L, R, d, s, N, a, rs, rc, shared, flows] = v.map(Number);
  const trans = L / (R * 1e6),
    prop = (d * 1000) / s,
    intensity = (L * a) / (R * 1e6),
    total = N * trans + prop;
  const ratio = (N * trans) / total;
  const curve = Array.from({ length: 100 }, (_, i) => {
    const x = i / 100;
    return `${20 + x * 350},${140 - Math.min(120, (x / (1 - x)) * 12)}`;
  }).join(' ');
  return (
    <section className="lab-panel">
      <h2>{vi ? 'Độ trễ và thông lượng' : 'Delay & throughput'}</h2>
      <div className="lab-actions">
        <button onClick={() => setV(preset)}>
          {vi ? 'Slide 1-24: 10 Kbit / 100 Mbps' : 'Slide 1-24: 10 Kbits / 100 Mbps'}
        </button>
        <button onClick={() => setV(caravan)}>{vi ? 'Đoàn xe: 100 km' : 'Caravan: 100 km'}</button>
      </div>
      {!invalid.some(Boolean) && (
        <output className="delay-summary">
          <span>{vi ? 'Độ trễ toàn tuyến' : 'End-to-end delay'} <strong>{(total * 1000).toFixed(4)} ms</strong></span>
          <span>{vi ? 'Thông lượng' : 'Throughput'} <strong>{Math.min(rs, rc, shared / flows).toFixed(3)} Mbps</strong></span>
        </output>
      )}
      <div className="lab-grid">
        {labels.map((label, i) => (
          <div className="lab-field" key={label}>
            <label htmlFor={`delay-${i}`}>{label}</label>
            <input
              id={`delay-${i}`}
              type="number"
              min={bounds[i][0]}
              max={bounds[i][1]}
              step={integer(i) ? 1 : 'any'}
              value={v[i]}
              aria-invalid={invalid[i]}
              onChange={(e) => update(i, e.target.value)}
            />
            {invalid[i] && (
              <small role="alert">
                {integer(i) ? (vi ? 'Số nguyên' : 'Integer') : vi ? 'Giá trị' : 'Value'} {bounds[i][0]}–
                {bounds[i][1]}
              </small>
            )}
          </div>
        ))}
      </div>
      {!invalid.some(Boolean) && (
        <>
          <p className="lab-hint">
            {vi
              ? `L = ${(L / 8000).toFixed(3)} KB (1 KB = 1000 byte). Khoảng cách d là tổng chiều dài đường đi.`
              : `L = ${(L / 8000).toFixed(3)} KB (1 KB = 1000 bytes). Distance d is the total path length.`}
          </p>
          {caravan.slice(0, 5).every((value, i) => value === v[i]) && (
            <p className="lab-hint">
              {vi
                ? '10 xe × 12 giây/xe = 2 phút qua trạm. Đi 100 km ở 100 km/h mất 60 phút. Tổng cộng 62 phút.'
                : '10 cars × 12 seconds each = 2 minutes at the booth. Driving 100 km at 100 km/h takes 60 minutes. Total: 62 minutes.'}
            </p>
          )}
          <div className="lab-results">
            <div>d_trans = {(trans * 1000).toFixed(4)} ms</div>
            <div>d_prop = {(prop * 1000).toFixed(4)} ms</div>

            <div>
              I = {intensity.toFixed(4)}{' '}
              {intensity >= 1
                ? vi
                  ? '— hàng đợi không ổn định'
                  : '— unstable queue'
                : intensity >= 0.85
                  ? vi
                    ? '— cảnh báo: gần bão hòa'
                    : '— warning: near saturation'
                  : ''}
            </div>

          </div>
          <svg
            className="lab-svg"
            viewBox="0 4 400 36"
            role="img"
            aria-label={vi ? 'So sánh độ trễ' : 'Delay breakdown'}
          >
            <rect x="0" y="10" width={400 * ratio} height="24" fill="var(--accent)" />
            <rect x={400 * ratio} y="10" width={400 * (1 - ratio)} height="24" fill="var(--c-blue)" />
          </svg>
          <p className="lab-hint">
            <span style={{ color: 'var(--accent)' }}>■</span> N × d_trans &nbsp;{' '}
            <span style={{ color: 'var(--c-blue)' }}>■</span> d_prop
          </p>
          <h3>{vi ? 'Hàng đợi khi tải tăng' : 'Queueing as load increases'}</h3>
          <svg
            className="lab-svg"
            viewBox="0 0 400 160"
            role="img"
            aria-label={vi ? 'Đường cong cường độ lưu lượng' : 'Traffic intensity curve'}
          >
            <path d="M20 10 V140 H390" fill="none" stroke="var(--ink-muted)" />
            <polyline points={curve} fill="none" stroke="var(--c-blue)" strokeWidth="3" />
            <circle
              cx={20 + Math.min(0.99, intensity) * 350}
              cy={140 - Math.min(120, intensity >= 1 ? 120 : (intensity / (1 - intensity)) * 12)}
              r="5"
              fill="var(--accent)"
            />
            <text x="300" y="155" fill="var(--ink-muted)">
              I → 1
            </text>
          </svg>
        </>
      )}
    </section>
  );
}
