import { useRef, useState } from 'react';
import { CODE_REFS, FORMULA_REFS, PORT_REFS } from '../data/reference';
import type { Lang } from '../types/course';

type RefSection = 'formulas' | 'ports' | 'codes';

const SECTIONS: RefSection[] = ['formulas', 'ports', 'codes'];

export function ReferenceView({ lang }: { lang: Lang }) {
  const [section, setSection] = useState<RefSection>('formulas');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const labels: Record<RefSection, string> = {
    formulas: lang === 'vi' ? 'Công thức (Ch.1–5)' : 'Formulas (Ch.1–5)',
    ports: lang === 'vi' ? 'Cổng & Giao thức' : 'Ports & Protocols',
    codes: lang === 'vi' ? 'Mã HTTP & ICMP' : 'HTTP & ICMP Codes',
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % SECTIONS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + SECTIONS.length) % SECTIONS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SECTIONS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setSection(SECTIONS[next]);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <main className="full-page">
      <div className="page-head">
        <div>
          <h1>{lang === 'vi' ? 'Bảng Tra cứu Công thức & Giao thức' : 'Formulas & Protocols Reference'}</h1>
          <p>
            {lang === 'vi'
              ? 'Tổng hợp nhanh mọi công thức tính toán, cổng dịch vụ chuẩn (well-known ports), mã trạng thái HTTP và mã thông điệp ICMP từ Chương 1 đến Chương 5.'
              : 'Quick-lookup cheat sheet of key formulas, well-known protocol ports, HTTP status codes, and ICMP type/code pairs across Chapters 1–5.'}
          </p>
        </div>

        <div className="lab-segmented" role="tablist" aria-label={lang === 'vi' ? 'Danh mục tra cứu' : 'Reference sections'}>
          {SECTIONS.map((sec, idx) => {
            const active = section === sec;
            return (
              <button
                key={sec}
                id={`ref-tab-${sec}`}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`ref-panel-${sec}`}
                tabIndex={active ? 0 : -1}
                className={active ? 'is-active' : ''}
                onClick={() => setSection(sec)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {labels[sec]}
              </button>
            );
          })}
        </div>
      </div>

      {section === 'formulas' && (
        <div id="ref-panel-formulas" role="tabpanel" aria-labelledby="ref-tab-formulas" className="ref-grid">
          {FORMULA_REFS.map((f, i) => (
            <div key={i} className="ref-formula-card">
              <div className="step-card__meta" style={{ marginBottom: 6 }}>
                <span>{f.name[lang]}</span>
                <span className="search-hit__chap">Ch.0{f.chapter}</span>
              </div>
              <div className="blk-formula__expr" style={{ marginBottom: 6 }}>
                {f.formula.split(/\s+\|\s+/).map(line => <div key={line}>{line}</div>)}
              </div>
              <div className="blk-formula__note">{f.note[lang]}</div>
              {f.example && <details><summary>{lang === 'vi' ? 'Xem ví dụ' : 'Show example'}</summary>{f.example[lang]}</details>}
            </div>
          ))}
        </div>
      )}

      {section === 'ports' && (
        <div
          id="ref-panel-ports"
          role="tabpanel"
          aria-labelledby="ref-tab-ports"
          className="lab-card"
          style={{ padding: 0, overflow: 'hidden' }}
        >
          <div className="blk-table-wrap" style={{ border: 0, borderRadius: 0 }}>
            <table className="blk-table" style={{ fontSize: 13.5 }}>
              <thead>
                <tr>
                  <th>{lang === 'vi' ? 'Giao thức' : 'Protocol'}</th>
                  <th>{lang === 'vi' ? 'Tầng dưới' : 'Transport'}</th>
                  <th>Port</th>
                  <th>RFC</th>
                  <th>{lang === 'vi' ? 'Vai trò chính' : 'Primary Role'}</th>
                </tr>
              </thead>
              <tbody>
                {PORT_REFS.map((p) => (
                  <tr key={p.protocol}>
                    <td style={{ fontWeight: 700, color: 'var(--ink-strong)' }}>{p.protocol}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{p.transport}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-strong)', fontWeight: 600 }}>
                      {p.transport !== 'IP' && <span className="ref-port-label">Port </span>}{p.port}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>{p.rfc}</td>
                    <td>{p.purpose[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {section === 'codes' && (
        <div
          id="ref-panel-codes"
          role="tabpanel"
          aria-labelledby="ref-tab-codes"
          className="lab-card"
          style={{ padding: 0, overflow: 'hidden' }}
        >
          <div className="blk-table-wrap" style={{ border: 0, borderRadius: 0 }}>
            <table className="blk-table" style={{ fontSize: 13.5 }}>
              <thead>
                <tr>
                  <th>{lang === 'vi' ? 'Nhóm' : 'Group'}</th>
                  <th>{lang === 'vi' ? 'Mã / Loại' : 'Code / Type'}</th>
                  <th>{lang === 'vi' ? 'Ý nghĩa' : 'Meaning'}</th>
                </tr>
              </thead>
              <tbody>
                {CODE_REFS.map((c, idx) => (
                  <tr key={idx}>
                    <td>
                      <span className={`kind-pill ${c.group === 'HTTP' ? 'kind--how' : 'kind--concept'}`}>
                        {c.group}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--ink-strong)' }}>
                      {c.code}
                    </td>
                    <td>{c.meaning[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}
