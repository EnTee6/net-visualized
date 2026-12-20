import { useState } from 'react';
import { Activity, Binary, Cpu, GitBranch, Network } from 'lucide-react';
import type { Lang } from '../types/course';
import { DelayLab } from './labs/DelayLab';
import { SubnetFragLab } from './labs/SubnetFragLab';
import { TcpCwndLab } from './labs/TcpCwndLab';
import { RoutingLab } from './labs/RoutingLab';
import { CrcChecksumLab } from './labs/CrcChecksumLab';

export function PlaygroundView({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);

  const labs = [
    {
      label: lang === 'vi' ? 'Độ trễ & Thông lượng' : 'Delay & Throughput',
      icon: Activity,
      Component: DelayLab,
    },
    {
      label: lang === 'vi' ? 'CIDR & Phân mảnh IPv4' : 'CIDR & IPv4 Fragmentation',
      icon: Network,
      Component: SubnetFragLab,
    },
    {
      label: lang === 'vi' ? 'TCP cwnd (Tahoe vs Reno)' : 'TCP cwnd (Tahoe vs Reno)',
      icon: Cpu,
      Component: TcpCwndLab,
    },
    {
      label: lang === 'vi' ? 'Định tuyến (Dijkstra & DV)' : 'Routing (Dijkstra & DV)',
      icon: GitBranch,
      Component: RoutingLab,
    },
    {
      label: lang === 'vi' ? 'CRC & Checksum' : 'CRC & Checksum',
      icon: Binary,
      Component: CrcChecksumLab,
    },
  ];

  const ActiveLab = labs[active].Component;

  return (
    <main className="full-page lab-playground">
      <style>{`
        .lab-playground { font-variant-numeric: tabular-nums; }
        .lab-playground .lab-panel { background: var(--surface); border: 1.5px solid var(--card-line); border-radius: var(--r-lg); padding: clamp(16px, 2.5vw, 24px); box-shadow: var(--shadow-card); }
        .lab-playground .lab-panel h2, .lab-playground .lab-panel h3 { color: var(--ink-strong); margin: 0 0 12px; letter-spacing: -0.02em; }
        .lab-playground .lab-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 16px; }
        .lab-playground .lab-panel button, .lab-playground .lab-panel input, .lab-playground .lab-panel textarea { font: inherit; color: var(--ink-strong); background: var(--surface-sunken); border: 1px solid var(--card-line); border-radius: var(--r-sm); padding: 8px 12px; }
        .lab-playground .lab-panel button { cursor: pointer; min-height: 38px; font-weight: 600; transition: border-color 150ms var(--ease-out), background-color 150ms var(--ease-out); }
        .lab-playground .lab-panel button:hover:not(:disabled) { border-color: var(--accent); }
        .lab-playground .lab-panel button[aria-pressed='true'] { background: var(--accent-wash-2); border-color: var(--accent); color: var(--accent-ink); }
        .lab-playground .lab-panel button:disabled { opacity: 0.45; cursor: not-allowed; }
        .lab-playground .lab-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; }
        .lab-playground .lab-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; margin-bottom: 4px; }
        .lab-playground .lab-field label { font-size: 12.5px; font-weight: 600; color: var(--ink-muted); }
        .lab-playground .lab-field input:not([type='checkbox']), .lab-playground .lab-field textarea { width: 100%; font-family: var(--font-mono); font-size: 13px; }
        .lab-playground .lab-field input[type='checkbox'] { align-self: flex-start; width: 18px; height: 18px; accent-color: var(--accent); }
        .lab-playground .lab-hint { color: var(--ink-muted); font-size: 13.5px; margin: 4px 0 12px; }
        .lab-playground .lab-results { display: grid; gap: 8px; background: var(--surface-sunken); border: 1px solid var(--line); border-radius: var(--r-md); padding: 14px 16px; margin: 16px 0; overflow-wrap: anywhere; font-size: 13.5px; }
        .lab-playground .lab-svg { display: block; width: 100%; max-width: 760px; height: auto; margin: 16px auto; border-radius: var(--r-md); background: var(--surface-sunken); padding: 10px; border: 1px solid var(--line-soft); }
        .lab-playground .lab-bits { font-family: var(--font-mono); overflow-wrap: anywhere; line-height: 1.65; }
        .lab-playground .lab-table-wrap { overflow-x: auto; overscroll-behavior-x: contain; border: 1px solid var(--line); border-radius: var(--r-md); margin-top: 12px; }
        .lab-playground table { border-collapse: collapse; width: 100%; font-size: 13px; font-variant-numeric: tabular-nums; }
        .lab-playground th, .lab-playground td { text-align: left; border-bottom: 1px solid var(--line-soft); padding: 8px 12px; white-space: nowrap; }
        .lab-playground th { background: var(--surface-sunken); color: var(--ink-strong); font-weight: 600; }
        @media (max-width: 560px) {
          .lab-playground .lab-svg { padding: 3px; }
          .lab-playground .lab-svg text { font-size: 19px; }
          .lab-playground .tcp-chart text { font-size: 26px; }
          .lab-playground th, .lab-playground td { padding-inline: 8px; }
        }
      `}</style>

      <div className="page-head">
        <div>
          <h1>{lang === 'vi' ? 'Phòng Lab Mô phỏng Tương tác' : 'Interactive Networking Playground'}</h1>
          <p>
            {lang === 'vi'
              ? 'Thực hành tính toán trực tiếp 5 chuyên đề trọng tâm từ Chương 1–5 (Delay, Subnet/Fragmentation, TCP Tahoe vs Reno, Dijkstra/Poisoned Reverse, CRC/Checksum).'
              : 'Hands-on interactive simulators covering all 5 chapters: Delay/Throughput, CIDR/Fragmentation, TCP Tahoe vs. Reno, Dijkstra/DV Poisoned Reverse, and CRC/Checksum.'}
          </p>
        </div>
      </div>

      <nav className="lab-tabs" style={{ marginBottom: 18 }} aria-label={lang === 'vi' ? 'Chọn phòng thực hành' : 'Choose a lab'}>
        {labs.map((lab, i) => {
          const Icon = lab.icon;
          const isCurrent = active === i;
          return (
            <button
              key={lab.label}
              type="button"
              className={`lab-tab${isCurrent ? ' is-active' : ''}`}
              aria-pressed={isCurrent}
              onClick={() => setActive(i)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{lab.label}</span>
            </button>
          );
        })}
      </nav>

      <ActiveLab lang={lang} />
    </main>
  );
}
