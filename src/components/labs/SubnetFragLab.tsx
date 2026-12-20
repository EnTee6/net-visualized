import { useState } from 'react';
import type { Lang } from '../../types/course';

export function SubnetFragLab({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const [mode, setMode] = useState<'cidr' | 'frag'>('cidr');
  const [cidr, setCidr] = useState('192.168.10.37/26');
  const [values, setValues] = useState(['4000', '20', '1500', '777']);
  const match = cidr.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  const octets = match?.slice(1, 5).map(Number);
  const prefix = match ? Number(match[5]) : -1;
  const valid = !!octets && octets.every((n) => n <= 255) && prefix <= 32;
  const ip = valid ? octets!.reduce((n, x) => n * 256 + x, 0) : 0;
  const size = 2 ** (32 - prefix);
  const network = valid ? Math.floor(ip / size) * size : 0;
  const broadcast = network + size - 1;
  const fmt = (n: number) => [24, 16, 8, 0].map((b) => Math.floor(n / 2 ** b) % 256).join('.');
  const bits = ip.toString(2).padStart(32, '0');
  const [total, header, mtu, id] = values.map(Number);
  const capacity = mtu - header;
  const chunk = Math.floor(capacity / 8) * 8;
  const payload = total - header;
  const fragValid =
    values.every((raw) => raw !== '' && Number.isFinite(Number(raw)) && Number.isInteger(Number(raw))) &&
    header >= 20 &&
    header <= 60 &&
    header % 4 === 0 &&
    total >= header &&
    total <= 65535 &&
    mtu >= header &&
    mtu <= 65535 &&
    id >= 0 &&
    id <= 65535 &&
    (total <= mtu || chunk >= 8);
  // Only non-final fragments need eight-byte alignment.
  const count = !fragValid ? 0 : payload <= capacity ? 1 : 1 + Math.ceil((payload - capacity) / chunk);
  const summarized = count > 64;
  const fragments = Array.from({ length: summarized ? 50 : count }, (_, i) => {
    const offset = i * chunk;
    const remaining = payload - offset;
    return { offset, payload: remaining <= capacity ? remaining : chunk, mf: remaining <= capacity ? 0 : 1 };
  });
  const labels = vi
    ? [
        'Tổng chiều dài datagram (byte)',
        'Kích thước header (byte)',
        'MTU đường truyền (byte)',
        'Định danh ID',
      ]
    : ['Datagram total length (bytes)', 'Header size (bytes)', 'Link MTU (bytes)', 'Identification'];
  return (
    <section className="lab-panel">
      <h2>{vi ? 'Chia mạng và phân mảnh IPv4' : 'Subnetting & IPv4 fragmentation'}</h2>
      <div className="lab-actions">
        <button aria-pressed={mode === 'cidr'} onClick={() => setMode('cidr')}>
          {vi ? 'Phân tích CIDR' : 'CIDR subnet analyzer'}
        </button>
        <button aria-pressed={mode === 'frag'} onClick={() => setMode('frag')}>
          {vi ? 'Phân mảnh IPv4 theo MTU' : 'IPv4 MTU fragmenter'}
        </button>
      </div>
      {mode === 'cidr' ? (
        <>
          <div className="lab-field">
            <label htmlFor="cidr">IPv4 / CIDR</label>
            <input id="cidr" value={cidr} onChange={(e) => setCidr(e.target.value)} />
          </div>
          {valid ? (
            <>
              <p className="lab-bits">
                <span style={{ color: 'var(--accent-ink)' }}>{bits.slice(0, prefix)}</span>
                <span style={{ color: 'var(--c-blue)' }}>{bits.slice(prefix)}</span>
              </p>
              <p className="lab-hint">
                {vi ? 'Cam: tiền tố mạng · Xanh: bit host' : 'Terracotta: network prefix · Blue: host bits'}
              </p>
              <div className="lab-results">
                {[
                  [vi ? 'Mặt nạ mạng' : 'Subnet mask', fmt(2 ** 32 - size)],
                  [vi ? 'Địa chỉ mạng' : 'Network address', fmt(network)],
                  [vi ? 'Địa chỉ broadcast' : 'Broadcast address', prefix >= 31 ? '—' : fmt(broadcast)],
                  [vi ? 'Host đầu tiên' : 'First usable host', fmt(network + (prefix < 31 ? 1 : 0))],
                  [vi ? 'Host cuối cùng' : 'Last usable host', fmt(broadcast - (prefix < 31 ? 1 : 0))],
                  [
                    vi ? 'Số host dùng được' : 'Usable host count',
                    String(prefix === 32 ? 1 : prefix === 31 ? 2 : size - 2),
                  ],
                ].map(([a, b]) => (
                  <div key={a}>
                    {a}: <strong>{b}</strong>
                  </div>
                ))}
              </div>
              <p className="lab-hint">
                {vi
                  ? '/31 giả định liên kết point-to-point; /32 là một địa chỉ host.'
                  : '/31 assumes a point-to-point link; /32 is one host address.'}
              </p>
            </>
          ) : (
            <p role="alert">
              {vi ? 'Nhập IPv4 và prefix hợp lệ (0–32).' : 'Enter a valid IPv4 address and prefix (0–32).'}
            </p>
          )}
        </>
      ) : (
        <>
          <div className="lab-grid">
            {labels.map((label, i) => (
              <div className="lab-field" key={label}>
                <label htmlFor={`frag-${i}`}>{label}</label>
                <input
                  id={`frag-${i}`}
                  type="number"
                  min={i === 3 ? 0 : 20}
                  max={i === 1 ? 60 : 65535}
                  step={i === 1 ? 4 : 1}
                  value={values[i]}
                  onChange={(e) => setValues((old) => old.map((x, j) => (j === i ? e.target.value : x)))}
                />
              </div>
            ))}
          </div>
          {!fragValid ? (
            <p role="alert">
              {vi
                ? 'Nhập số nguyên đến 65535. ID ≥ 0, header 20–60 (bội số 4), tổng và MTU ≥ header. Khi phân mảnh, MTU ≥ header + 8.'
                : 'Enter integers up to 65535. ID ≥ 0, header 20–60 (multiple of 4), total and MTU ≥ header. For fragmentation, MTU ≥ header + 8.'}
            </p>
          ) : (
            <>
              <p className="lab-hint">
                {vi ? 'Payload tối đa của mỗi mảnh chưa cuối' : 'Maximum non-final fragment payload'} =
                floor((MTU − header)/8) × 8 = {chunk} B
              </p>
              <svg
                className="lab-svg"
                viewBox="0 0 600 42"
                role="img"
                aria-label={vi ? 'Sơ đồ các mảnh' : 'Fragment map'}
              >
                {summarized ? (
                  <g>
                    <rect
                      y="4"
                      width="600"
                      height="30"
                      rx="5"
                      fill="var(--c-blue-bg)"
                      stroke="var(--c-blue)"
                    />
                    <text x="300" y="24" textAnchor="middle" fill="var(--ink-strong)">
                      {count} {vi ? 'mảnh' : 'fragments'} · {payload} B
                    </text>
                  </g>
                ) : (
                  fragments.map((f, i) => {
                    const x = payload ? (f.offset / payload) * 600 : 0;
                    const width = payload ? (f.payload / payload) * 600 : 600;
                    return (
                      <g key={i}>
                        <rect
                          x={x}
                          y="4"
                          width={width}
                          height="30"
                          fill={i % 2 ? 'var(--c-blue-bg)' : 'var(--accent-wash)'}
                          stroke={i % 2 ? 'var(--c-blue)' : 'var(--accent)'}
                        />
                        {width >= 24 && (
                          <text
                            x={x + width / 2}
                            y="24"
                            textAnchor="middle"
                            fontSize="13"
                            fill="var(--ink-strong)"
                          >
                            {i + 1}
                          </text>
                        )}
                      </g>
                    );
                  })
                )}
              </svg>
              {summarized && (
                <p className="lab-hint">
                  {vi ? 'Hiển thị 50 mảnh đầu trong tổng số' : 'Showing the first 50 of'} {count}.
                </p>
              )}
              <div className="lab-table-wrap">
                <table>
                  <thead>
                    <tr>
                      {[
                        vi ? 'Mảnh #' : 'Fragment #',
                        vi ? 'Tổng dài' : 'Total len',
                        'Payload',
                        'ID',
                        'MF',
                        vi ? 'Offset (×8B)' : 'Offset (×8B)',
                      ].map((x) => (
                        <th key={x}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {fragments.map((f, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{f.payload + header}</td>
                        <td>{f.payload}</td>
                        <td>{id}</td>
                        <td>{f.mf}</td>
                        <td>{f.offset / 8}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}
