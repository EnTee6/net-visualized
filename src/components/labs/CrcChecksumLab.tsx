import { useState } from 'react';
import type { Lang } from '../../types/course';
function divide(input: string, g: string) {
  const bits = input.split('').map(Number);
  const trace: { at: number; before: string; after: string }[] = [];
  for (let i = 0; i <= bits.length - g.length; i++) {
    if (bits[i] === 1) {
      const before = bits.slice(i, i + g.length).join('');
      for (let j = 0; j < g.length; j++) bits[i + j] ^= Number(g[j]);
      trace.push({ at: i, before, after: bits.slice(i, i + g.length).join('') });
    }
  }
  return { remainder: bits.slice(-(g.length - 1)).join(''), trace };
}
export function CrcChecksumLab({ lang }: { lang: Lang }) {
  const vi = lang === 'vi';
  const [mode, setMode] = useState<'crc' | 'sum'>('crc');
  const [data, setData] = useState('101110');
  const [gen, setGen] = useState('1001');
  const [flips, setFlips] = useState<number[]>([]);
  const [words, setWords] = useState('0110011001100000\n0101010101010101\n1000111100001100');
  const valid =
    /^[01]+$/.test(data) &&
    /^1[01]*1$/.test(gen) &&
    gen.length >= 2 &&
    data.length <= 128 &&
    gen.length <= 32;
  const result = valid ? divide(data + '0'.repeat(gen.length - 1), gen) : null;
  const frame = result ? data + result.remainder : '';
  const received = frame
    .split('')
    .map((b, i) => (flips.includes(i) ? (b === '0' ? '1' : '0') : b))
    .join('');
  const detected = valid && divide(received, gen).remainder.includes('1');
  const list = words.trim().split(/\s+/);
  const sumValid = list.length >= 2 && list.length <= 64 && list.every((w) => /^[01]{16}$/.test(w));
  const sum = sumValid ? list.reduce((a, w) => a + parseInt(w, 2), 0) : 0;
  let folded = sum;
  const carries: number[] = [];
  while (folded > 65535) {
    folded = (folded & 65535) + Math.floor(folded / 65536);
    carries.push(folded);
  }
  const checksum = ~folded & 65535;
  const bin = (x: number) => x.toString(2).padStart(16, '0');
  return (
    <section className="lab-panel">
      <h2>{vi ? 'CRC và Internet checksum' : 'CRC & Internet checksum'}</h2>
      <div className="lab-actions">
        <button aria-pressed={mode === 'crc'} onClick={() => setMode('crc')}>
          {vi ? 'Phép chia modulo-2 CRC' : 'CRC modulo-2 division'}
        </button>
        <button aria-pressed={mode === 'sum'} onClick={() => setMode('sum')}>
          {vi ? 'Internet checksum 16-bit' : '16-bit Internet checksum'}
        </button>
      </div>
      {mode === 'crc' ? (
        <>
          <div className="lab-grid">
            <div className="lab-field">
              <label htmlFor="crc-data">{vi ? 'Dữ liệu nhị phân D' : 'Binary data D'}</label>
              <input
                id="crc-data"
                value={data}
                onChange={(e) => {
                  setData(e.target.value);
                  setFlips([]);
                }}
              />
            </div>
            <div className="lab-field">
              <label htmlFor="crc-gen">{vi ? 'Đa thức sinh G' : 'Generator G'}</label>
              <input
                id="crc-gen"
                value={gen}
                onChange={(e) => {
                  setGen(e.target.value);
                  setFlips([]);
                }}
              />
            </div>
          </div>
          <button
            onClick={() => {
              setData('101110');
              setGen('1001');
              setFlips([]);
            }}
          >
            {vi ? 'Mẫu slide 5-15' : 'Slide 5-15 preset'}
          </button>
          {!valid ? (
            <p role="alert">
              {vi
                ? 'Nhập D gồm 1–128 bit và G gồm 2–32 bit. G phải bắt đầu và kết thúc bằng 1.'
                : 'Enter 1–128 binary digits for D and 2–32 for G. G must start and end with 1.'}
            </p>
          ) : (
            <>
              <p className="lab-hint">
                {vi
                  ? 'Với D=101110 và G=1001, phép chia đúng cho R=011; slide trong sách có lỗi số học.'
                  : 'For D=101110 and G=1001, the correct remainder is R=011; the textbook slide contains an arithmetic typo.'}
              </p>
              <p className="lab-bits">
                R = {result!.remainder} · &lt;D, R&gt; = {frame}
              </p>
              <div className="lab-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{vi ? 'Vị trí' : 'Position'}</th>
                      <th>{vi ? 'Trước XOR' : 'Before XOR'}</th>
                      <th>G</th>
                      <th>{vi ? 'Sau XOR' : 'After XOR'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result!.trace.map((t, i) => (
                      <tr key={i}>
                        <td>{t.at}</td>
                        <td>{t.before}</td>
                        <td>{gen}</td>
                        <td>{t.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3>{vi ? 'Nhấn bit để đảo và kiểm tra lỗi' : 'Click a bit to flip it and test for errors'}</h3>
              <div className="lab-actions">
                {received.split('').map((b, i) => (
                  <button
                    key={i}
                    aria-label={`${vi ? 'Đảo bit' : 'Flip bit'} ${i + 1}`}
                    aria-pressed={flips.includes(i)}
                    onClick={() => setFlips((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]))}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <p>
                {detected
                  ? vi
                    ? 'Phát hiện lỗi: số dư khác 0.'
                    : 'Error detected: nonzero remainder.'
                  : vi
                    ? 'Số dư bằng 0: không phát hiện lỗi.'
                    : 'Zero remainder: no error detected.'}
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <div className="lab-field">
            <label htmlFor="checksum-words">
              {vi ? 'Các từ 16-bit (mỗi dòng một từ)' : '16-bit words (one per line)'}
            </label>
            <textarea id="checksum-words" rows={4} value={words} onChange={(e) => setWords(e.target.value)} />
          </div>
          <button onClick={() => setWords('0110011001100000\n0101010101010101\n1000111100001100')}>
            {vi ? 'Mẫu Kurose-Ross' : 'Kurose-Ross preset'}
          </button>
          {sumValid ? (
            <div className="lab-results">
              <div>
                {vi ? 'Tổng nhị phân' : 'Binary sum'}: {sum.toString(2)}
              </div>
              <div>
                {vi ? 'Cộng bit nhớ vòng lại' : 'Wraparound carry addition'}:{' '}
                {carries.length ? carries.map(bin).join(' → ') : vi ? 'không có' : 'none'}
              </div>
              <div>
                {vi ? 'Tổng sau cộng vòng' : 'Folded sum'}: {bin(folded)}
              </div>
              <div>Checksum: {bin(checksum)}</div>
              <div>
                {vi ? 'Tổng kiểm tra tại máy nhận' : 'Receiver verification sum'}: {bin(folded + checksum)}
              </div>
            </div>
          ) : (
            <p role="alert">
              {vi
                ? 'Nhập từ 2 đến 64 từ nhị phân, mỗi từ đúng 16 bit.'
                : 'Enter 2 to 64 binary words, each exactly 16 bits.'}
            </p>
          )}
        </>
      )}
    </section>
  );
}
