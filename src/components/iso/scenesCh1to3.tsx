import type { ReactNode } from 'react';
import type { Lang, SceneId } from '../../types/course';
import {
  IsoBox,
  IsoLabel,
  IsoPacket,
  IsoPlate,
  IsoRouter,
  IsoStack,
  IsoWire,
  IsoZone,
} from './IsoPrimitives';
import { toneBg, toneColor, type AccentTone } from './isoMath';

export interface RenderedScene {
  metricTitle: string;
  metricValue: string;
  metricTone?: AccentTone;
  caption: string;
  body: ReactNode;
}

export function renderCh1to3Scene(sceneId: SceneId, step: number, lang: Lang): RenderedScene | null {
  const vi = lang === 'vi';

  switch (sceneId) {
    case 'internet-edge-core': {
      if (step === 0) {
        return {
          metricTitle: vi ? 'CẤU TRÚC' : 'ARCHITECTURE',
          metricValue: 'Hosts + Links + Switches',
          caption: vi ? 'Các thiết bị đầu cuối kết nối qua liên kết & bộ chuyển mạch theo chuẩn RFC' : 'End systems connected via communication links and packet switches',
          body: (
            <g>
              <IsoPlate x={380} y={175} w={510} d={215} />
              <IsoWire x1={165} y1={118} x2={298} y2={176} active />
              <IsoWire x1={165} y1={232} x2={298} y2={194} active tone="blue" />
              <IsoWire x1={298} y1={186} x2={462} y2={186} active labelOffsetY={24} label="Core ISP" />
              <IsoWire x1={462} y1={174} x2={595} y2={118} active tone="green" />
              <IsoWire x1={462} y1={196} x2={595} y2={232} active />
              <IsoBox x={150} y={102} w={104} d={46} h={22} active topText="Host A" subText={vi ? 'Máy khách' : 'Client'} />
              <IsoBox x={150} y={222} w={114} d={48} h={22} topText="IoT / App" subText="Socket API" />
              <IsoRouter x={298} y={174} active label="Router 1" />
              <IsoRouter x={462} y={174} active tone="blue" label="Router 2" />
              <IsoBox x={605} y={102} w={112} d={46} h={26} active tone="green" topText="Web Srv" subText="Data Center" />
              <IsoBox x={605} y={222} w={120} d={48} h={24} topText="RFC / IETF" subText={vi ? 'Chuẩn giao thức' : 'Open standards'} />
              <IsoPacket x={385} y={154} label="PKT" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: vi ? 'SO SÁNH TRUY NHẬP' : 'ACCESS COMPARISON',
          metricValue: vi ? 'DSL riêng vs HFC chung' : 'Dedicated DSL vs shared HFC',
          metricTone: 'blue',
          caption: vi ? 'DSL nối dây riêng tới DSLAM; Cable HFC chia sẻ cáp đồng trục qua FDM tới CMTS' : 'Dedicated copper DSL to DSLAM vs. shared FDM coax Cable HFC to CMTS',
          body: (
            <g>
              <IsoZone x={52} y={36} w={656} h={124} tone="blue" />
              <IsoZone x={52} y={170} w={656} h={144} tone="amber" />
              <IsoWire x1={188} y1={104} x2={380} y2={104} active tone="blue" labelOffsetX={-10} labelOffsetY={-24} label="Dedicated 52M↓" />
              <IsoWire x1={380} y1={104} x2={578} y2={104} active tone="blue" />
              <IsoBox x={136} y={92} w={106} d={46} h={20} active tone="blue" topText="DSL" subText={vi ? 'Modem · Dây riêng' : 'Dedicated Modem'} />
              <IsoRouter x={380} y={92} r={28} h={18} active tone="blue" label="DSLAM" />
              <IsoBox x={622} y={92} w={106} d={46} h={22} topText="ISP Net" />
              <IsoPacket x={492} y={104} tone="blue" />

              <IsoWire x1={146} y1={214} x2={380} y2={244} active tone="amber" />
              <IsoWire x1={216} y1={270} x2={380} y2={244} active tone="amber" />
              <IsoWire x1={380} y1={244} x2={574} y2={244} active tone="amber" labelOffsetX={12} labelOffsetY={-26} label="Shared FDM 1.2G↓" />
              <IsoBox x={122} y={200} w={92} d={42} h={18} active tone="amber" topText="Home 1" />
              <IsoBox x={198} y={256} w={92} d={42} h={18} active tone="amber" topText="Home 2" />
              <IsoRouter x={380} y={232} r={28} h={18} active tone="amber" label="CMTS" />
              <IsoBox x={622} y={232} w={114} d={48} h={22} topText="Headend" subText="Cable HFC" />
              <IsoPacket x={306} y={238} tone="amber" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: vi ? 'TRỄ TRUYỀN DẪN' : 'TRANSMISSION DELAY',
          metricValue: 'd_trans = L / R = 0.1 ms',
          caption: vi ? 'Gói L = 10 Kbits đẩy lên đường truyền R = 100 Mbps tốn đúng 0.1 ms' : 'Pushing L = 10 Kbits onto R = 100 Mbps takes 0.1 ms',
          body: (
            <g>
              <IsoPlate x={380} y={168} w={540} d={170} />
              <IsoWire x1={212} y1={220} x2={556} y2={220} active labelOffsetY={24} label="R = 100 Mbps" />
              <IsoBox x={148} y={176} w={116} d={50} h={32} active topText="Host NIC" subText="L = 10 Kbits" />
              {[0, 1, 2, 3].map((b) => (
                <IsoBox key={b} x={286 + b * 54} y={180} w={44} d={28} h={14} active={b < 3} tone={b === 0 ? 'accent' : 'blue'} topText={`b${b + 1}`} />
              ))}
              <IsoRouter x={592} y={202} active tone="green" label="First Router" />
              <IsoLabel x={380} y={132} mono size={13}>
                d_trans = 10,000 bits / 100,000,000 bps = 0.1 ms
              </IsoLabel>
            </g>
          ),
        };
      }
      return {
        metricTitle: vi ? 'MÔI TRƯỜNG VẬT LÝ' : 'PHYSICAL MEDIA',
        metricValue: 'Fiber 100G · Sat 270ms',
        metricTone: 'green',
        caption: vi ? 'Cáp đồng/quang dẫn hướng ổn định vs. sóng vô tuyến WiFi/5G/vệ tinh quảng bá' : 'Guided copper/fiber vs. unguided broadcast radio & satellite',
        body: (
          <g>
            <IsoZone x={76} y={56} w={286} h={238} tone="green" title={vi ? 'Hữu tuyến (Guided)' : 'Guided Media'} />
            <IsoZone x={398} y={56} w={286} h={238} tone="purple" title={vi ? 'Vô tuyến (Unguided)' : 'Unguided Radio'} />
            <IsoStack
              x={219}
              y={248}
              w={196}
              stepY={46}
              activeIndices={[2]}
              layers={[
                { label: 'Cat5/6 TP (1–10G)', tone: 'blue' },
                { label: 'Coax HFC', tone: 'amber' },
                { label: 'Fiber (10–100G)', tone: 'green' },
              ]}
            />
            <IsoStack
              x={541}
              y={248}
              w={204}
              stepY={46}
              activeIndices={[1, 2]}
              layers={[
                { label: 'WiFi 802.11 (~10m)', tone: 'blue' },
                { label: '4G/5G (~10km)', tone: 'purple' },
                { label: 'GEO Sat (270 ms)', tone: 'accent' },
              ]}
            />
          </g>
        ),
      };
    }

    case 'packet-vs-circuit': {
      if (step === 0) {
        return {
          metricTitle: 'STORE & FORWARD',
          metricValue: '2 Hops = 2 · (L / R)',
          caption: vi ? 'Router phải gom đủ L bit gói tin vào buffer trước khi đẩy sang chặng tiếp theo' : 'Router buffers all L bits before forwarding onto the next link',
          body: (
            <g>
              <IsoWire x1={165} y1={215} x2={380} y2={215} active labelOffsetY={-32} label="Hop 1: L/R" />
              <IsoWire x1={380} y1={215} x2={595} y2={215} active tone="green" labelOffsetY={-32} label="Hop 2: L/R" />
              <IsoBox x={145} y={175} w={92} d={42} h={28} active topText="Source" />
              <IsoRouter x={380} y={198} active label="Router + Buffer" />
              <IsoBox x={605} y={175} w={92} d={42} h={28} active tone="green" topText="Dest" />
              <IsoPacket x={265} y={215} />
              <IsoPacket x={495} y={215} tone="green" />
              <IsoLabel x={380} y={125} mono size={12.5}>
                {vi ? 'Buffer đầy → Packet Loss (Mất gói)' : 'Full buffer → Packet Loss'}
              </IsoLabel>
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: vi ? 'CHUYỂN MẠCH KÊNH' : 'CIRCUIT SWITCHING',
          metricValue: vi ? 'FDM (Tần số) · TDM (Khe)' : 'FDM (Frequency) · TDM (Time)',
          metricTone: 'blue',
          caption: vi ? 'Tài nguyên dành riêng cho từng cuộc gọi: chia theo băng tần (FDM) hoặc khe thời gian (TDM)' : 'Dedicated call slices via Frequency (FDM) or Time (TDM) division',
          body: (
            <g>
              <g transform="translate(80, 95)">
                <rect width="270" height="190" rx="12" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
                <text x="16" y="26" fill="var(--ink-strong)" fontSize="13" fontWeight="700">FDM — Frequency Bands</text>
                {(['#a64b27', '#36628c', '#3c7440', '#64539f'] as const).map((col, i) => (
                  <g key={col}>
                    <rect x="20" y={44 + i * 32} width="230" height="22" rx="5" fill={col} />
                    <text x="30" y={59 + i * 32} fill="#fff" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono)">
                      User {i + 1} (Band f{i + 1})
                    </text>
                  </g>
                ))}
              </g>
              <g transform="translate(405, 95)">
                <rect width="270" height="190" rx="12" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
                <text x="16" y="26" fill="var(--ink-strong)" fontSize="13" fontWeight="700">TDM — Time Slots</text>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((slot) => {
                  const cols = ['#a64b27', '#36628c', '#3c7440', '#64539f'];
                  return (
                    <g key={slot}>
                      <rect x={20 + slot * 29} y="54" width="24" height="106" rx="4" fill={cols[slot % 4]} />
                      <text x={32 + slot * 29} y="112" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)">
                        U{(slot % 4) + 1}
                      </text>
                    </g>
                  );
                })}
              </g>
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: vi ? '35 USERS / 1 MBPS' : '35 BURSTY USERS',
          metricValue: 'P(>10 active) < 0.0004',
          metricTone: 'green',
          caption: vi ? 'Mỗi user chỉ hoạt động 10% thời gian: Packet Switching phục vụ 35 user thay vì tối đa 10' : 'At 10% activity, Packet Switching serves 35 users vs. Circuit Switching’s hard limit of 10',
          body: (
            <g>
              <IsoZone x={72} y={62} w={276} h={230} tone="red" title="Circuit: Max 10 Users" />
              <IsoZone x={386} y={62} w={302} h={230} tone="green" title="Packet: 35 Users (10% active)" />
              {Array.from({ length: 10 }).map((_, i) => (
                <rect key={i} x={138 + (i % 5) * 30} y={154 + Math.floor(i / 5) * 38} width="22" height="22" rx="5" fill={i < 1 ? 'var(--accent)' : 'var(--surface-sunken)'} stroke="var(--card-line)" />
              ))}
              {Array.from({ length: 35 }).map((_, i) => (
                <circle key={i} cx={456 + (i % 7) * 27} cy={136 + Math.floor(i / 7) * 28} r="7.5" fill={i % 10 === 0 ? 'var(--c-green)' : 'var(--surface-sunken)'} stroke={i % 10 === 0 ? 'var(--c-green)' : 'var(--card-line)'} strokeWidth="1.4" />
              ))}
            </g>
          ),
        };
      }
      return {
        metricTitle: vi ? 'PHÂN CẤP ISP' : 'ISP HIERARCHY',
        metricValue: 'Tier-1 · IXP · Google Net',
        metricTone: 'purple',
        caption: vi ? 'Mạng truy nhập kết nối qua Regional ISP, IXP, Tier-1 và mạng riêng của Content Provider' : 'Access ISPs connect via Regional ISPs, IXPs, Tier-1 backbones, and Content Provider Networks',
        body: (
          <g>
            <IsoWire x1={250} y1={104} x2={510} y2={104} active labelOffsetY={-20} label="Tier-1 Peering" />
            <IsoWire x1={250} y1={104} x2={195} y2={208} active tone="blue" />
            <IsoWire x1={510} y1={104} x2={565} y2={208} active tone="blue" />
            <IsoWire x1={195} y1={208} x2={380} y2={208} active tone="amber" labelOffsetY={-22} label="IXP" />
            <IsoWire x1={380} y1={208} x2={565} y2={208} active tone="amber" />
            <IsoWire x1={380} y1={212} x2={380} y2={292} active tone="green" labelOffsetX={76} labelOffsetY={-16} label="Direct Peer" />
            <IsoBox x={250} y={70} w={118} d={46} h={20} active topText="Tier-1" subText="AT&T" />
            <IsoBox x={510} y={70} w={118} d={46} h={20} active topText="Tier-1" subText="NTT" />
            <IsoBox x={195} y={178} w={118} d={46} h={20} active tone="blue" topText="Regional" subText="ISP" />
            <IsoRouter x={380} y={178} active tone="amber" label="IXP" />
            <IsoBox x={565} y={178} w={118} d={46} h={20} active tone="blue" topText="Access" subText="ISP" />
            <IsoBox x={380} y={288} w={156} d={46} h={18} active tone="green" topText="Content Net" subText="Google / Akamai" />
          </g>
        ),
      };
    }

    case 'delay-loss-throughput': {
      if (step === 0) {
        return {
          metricTitle: vi ? '4 THÀNH PHẦN TRỄ' : '4 NODAL DELAYS',
          metricValue: 'proc + queue + L/R + d/s',
          caption: vi ? 'Gói tin lần lượt chịu trễ xử lý, chờ hàng đợi, đẩy lên link và lan truyền vật lý' : 'Packets accumulate processing, queueing, transmission, and propagation delay',
          body: (
            <g>
              <IsoWire x1={135} y1={205} x2={295} y2={205} active />
              <IsoWire x1={295} y1={205} x2={455} y2={205} active tone="amber" />
              <IsoWire x1={455} y1={205} x2={615} y2={205} active tone="blue" />
              <IsoBox x={135} y={170} w={120} d={48} h={26} active topText="1. d_proc" subText="< 1 ms" />
              <IsoBox x={295} y={170} w={124} d={48} h={26} active tone="amber" topText="2. d_queue" subText="La/R" />
              <IsoBox x={455} y={170} w={124} d={48} h={26} active tone="blue" topText="3. d_trans" subText="L / R" />
              <IsoBox x={615} y={170} w={120} d={48} h={26} active tone="green" topText="4. d_prop" subText="d / s" />
              <IsoPacket x={375} y={205} />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: vi ? 'ĐOÀN XE CARAVAN' : 'CARAVAN ANALOGY',
          metricValue: '2 min + 60 min = 62 min',
          metricTone: 'green',
          caption: vi ? '10 xe qua trạm thu phí (120 giây) rồi chạy 100 km ở 100 km/h (60 phút)' : '10 cars through the toll booth (120 sec) followed by 100 km at 100 km/h (60 min)',
          body: (
            <g>
              <IsoPlate x={380} y={150} w={560} d={125} />
              <IsoWire x1={185} y1={212} x2={575} y2={212} active tone="green" labelOffsetY={-48} label="100 km (d_prop = 60 min)" />
              <IsoBox x={165} y={168} w={92} d={44} h={34} active topText="Booth 1" subText="12 s/car" />
              <IsoBox x={595} y={168} w={92} d={44} h={34} active tone="green" topText="Booth 2" />
              {Array.from({ length: 10 }, (_, car) => (
                <IsoPacket key={car} x={227 + car * 34} y={212} tone={car === 9 ? 'green' : 'accent'} label={car === 9 ? 'Car #1' : undefined} />
              ))}
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: vi ? 'CƯỜNG ĐỘ LƯU LƯỢNG' : 'TRAFFIC INTENSITY',
          metricValue: 'La / R → 1 (Queue → ∞)',
          metricTone: 'red',
          caption: vi ? 'Khi La/R vượt quá 1, hàng đợi router tràn bộ đệm và làm mất gói tin (Packet Loss)' : 'As La/R approaches and exceeds 1, router buffers overflow causing Packet Loss',
          body: (
            <g>
              <g transform="translate(120, 82)">
                <rect width="480" height="225" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
                <line x1="60" y1="188" x2="430" y2="188" stroke="var(--iso-line)" strokeWidth="1.6" />
                <line x1="60" y1="188" x2="60" y2="30" stroke="var(--iso-line)" strokeWidth="1.6" />
                <line x1="355" y1="188" x2="355" y2="34" stroke="var(--c-red)" strokeWidth="1.4" strokeDasharray="5 5" />
                <path d="M 60 185 Q 250 183 310 140 Q 340 118 350 38" fill="none" stroke="var(--accent)" strokeWidth="3.2" />
                <circle cx="335" cy="103.5" r="6" fill="var(--c-red)" filter="url(#iso-glow)" />
                <text x="364" y="48" fill="var(--ink-strong)" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)">La/R = 1</text>
                <text x="364" y="66" fill="var(--ink-strong)" fontSize="11.5">{vi ? 'Tràn buffer!' : 'Buffer overflow!'}</text>
                <text x="240" y="212" textAnchor="middle" fill="var(--ink-strong)" fontSize="11.5" fontFamily="var(--font-mono)">Traffic Intensity (La / R)</text>
                <text x="28" y="110" textAnchor="middle" fill="var(--ink-strong)" fontSize="11.5" transform="rotate(-90 28 110)">Avg Queue Delay</text>
              </g>
            </g>
          ),
        };
      }
      return {
        metricTitle: vi ? 'ĐƯỜNG CỔ CHAI' : 'BOTTLENECK LINK',
        metricValue: 'min(R_c, R_s, R / 10)',
        metricTone: 'blue',
        caption: vi ? 'Thông lượng đầu-cuối luôn bị bóp chặt bởi liên kết chậm nhất dọc đường đi' : 'End-to-end throughput equals the rate of the slowest bottleneck link',
        body: (
          <g>
            <IsoBox x={135} y={176} w={86} d={42} h={28} active tone="blue" topText="Server" />
            <IsoBox x={620} y={176} w={86} d={42} h={28} active tone="green" topText="Client" />
            <rect x="195" y="185" width="120" height="36" rx="8" fill={toneBg('blue')} stroke={toneColor('blue')} strokeWidth="1.5" />
            <rect x="315" y="193" width="125" height="20" rx="6" fill={toneBg('red')} stroke={toneColor('red')} strokeWidth="1.8" />
            <rect x="440" y="182" width="125" height="42" rx="8" fill={toneBg('green')} stroke={toneColor('green')} strokeWidth="1.5" />
            <IsoLabel x={255} y={207} mono size={11.5}>R_s</IsoLabel>
            <IsoLabel x={378} y={207} mono size={11.5}>Bottleneck</IsoLabel>
            <IsoLabel x={502} y={207} mono size={11.5}>R_c</IsoLabel>
            <IsoPacket x={425} y={209} tone="red" />
          </g>
        ),
      };
    }

    case 'protocol-layers-security': {
      if (step === 0) {
        return {
          metricTitle: 'INTERNET vs OSI',
          metricValue: '5 Layers vs. 7 Layers',
          metricTone: 'purple',
          caption: vi ? 'OSI thêm Presentation & Session giữa Application và Transport; Internet gộp gọn 5 tầng' : 'OSI adds Presentation & Session; Internet keeps a streamlined 5-layer stack',
          body: (
            <g>
              <IsoLabel x={235} y={96}>{vi ? 'Ngăn xếp 5 tầng Internet' : '5-Layer Internet Stack'}</IsoLabel>
              <IsoStack
                x={235}
                y={268}
                w={184}
                stepY={34}
                activeIndices={[4, 3]}
                layers={[
                  { label: '1. Physical (Bits)', tone: 'neutral' },
                  { label: '2. Link (Frame)', tone: 'amber' },
                  { label: '3. Network (IP)', tone: 'green' },
                  { label: '4. Transport (TCP)', tone: 'blue' },
                  { label: '5. App (HTTP/DNS)', tone: 'accent' },
                ]}
              />
              <IsoLabel x={525} y={40}>7-Layer ISO/OSI</IsoLabel>
              <IsoStack
                x={525}
                y={280}
                w={184}
                stepY={34}
                activeIndices={[4, 5]}
                layers={[
                  { label: '1. Physical' },
                  { label: '2. Data Link' },
                  { label: '3. Network' },
                  { label: '4. Transport' },
                  { label: '5. Session', tone: 'purple' },
                  { label: '6. Presentation', tone: 'purple' },
                  { label: '7. Application' },
                ]}
              />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'ENCAPSULATION',
          metricValue: 'Switch: L1–2 · Router: L1–3',
          caption: vi ? 'Header Ht, Hn, Hl được gắn xuống ở nguồn; Switch chỉ mở L2, Router mở tới L3' : 'Headers wrap downward at source; Switch inspects L2, Router inspects L3',
          body: (
            <g>
              <IsoWire x1={128} y1={250} x2={308} y2={250} active labelOffsetY={42} label="[Hl|Hn|Ht|M]" />
              <IsoWire x1={308} y1={250} x2={490} y2={250} active tone="green" labelOffsetY={42} label="[Hl'|Hn|Ht|M]" />
              <IsoWire x1={490} y1={250} x2={648} y2={250} active tone="blue" />
              <IsoStack x={128} y={244} w={106} stepY={34} activeIndices={[4, 3, 2, 1]} layers={[{ label: 'L1' }, { label: 'L2', tone: 'amber' }, { label: 'L3', tone: 'green' }, { label: 'L4', tone: 'blue' }, { label: 'App (M)', tone: 'accent' }]} />
              <IsoStack x={308} y={244} w={106} stepY={34} activeIndices={[1]} layers={[{ label: 'L1' }, { label: 'Switch L2', tone: 'amber' }]} />
              <IsoStack x={490} y={244} w={106} stepY={34} activeIndices={[2]} layers={[{ label: 'L1' }, { label: 'L2' }, { label: 'Router L3', tone: 'green' }]} />
              <IsoStack x={648} y={244} w={92} stepY={34} activeIndices={[4]} layers={[{ label: 'L1' }, { label: 'L2' }, { label: 'L3' }, { label: 'L4' }, { label: 'Dest', tone: 'blue' }]} />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: vi ? 'AN NINH MẠNG' : 'NETWORK SECURITY',
          metricValue: 'DDoS · Sniff · Spoof vs TLS',
          metricTone: 'red',
          caption: vi ? 'Tường lửa, mã hóa TLS, chữ ký số và xác thực bảo vệ hệ thống trước botnet và nghe lén' : 'Firewalls, encryption, signatures, and auth defend against botnets and sniffers',
          body: (
            <g>
              <IsoWire x1={164} y1={122} x2={370} y2={198} active tone="red" labelOffsetY={-24} label="DDoS Botnet" />
              <IsoWire x1={164} y1={266} x2={370} y2={212} active tone="amber" labelOffsetY={28} label="IP Spoof / Sniff" />
              <IsoWire x1={390} y1={205} x2={595} y2={205} active tone="green" labelOffsetX={4} labelOffsetY={-28} label="Encrypted TLS" />
              <IsoBox x={134} y={96} w={104} d={46} h={22} active tone="red" topText="Botnet" />
              <IsoBox x={134} y={240} w={104} d={46} h={22} active tone="amber" topText="Sniffer" />
              <IsoBox x={380} y={168} w={112} d={48} h={38} active tone="green" topText="Firewall" subText="Off-by-default" />
              <IsoBox x={620} y={170} w={114} d={48} h={34} active tone="blue" topText="App Srv" subText="Auth + TLS" />
            </g>
          ),
        };
      }
      return {
        metricTitle: vi ? 'INTERNET VIỆT NAM' : 'INTERNET HISTORY',
        metricValue: '1969 → 1983 → VN 1997',
        metricTone: 'green',
        caption: vi ? 'Từ ARPAnet (1969), TCP/IP & DNS (1983) đến dấu mốc Việt Nam hòa mạng Internet ngày 19/11/1997' : 'From ARPAnet (1969) and TCP/IP+DNS (1983) to Vietnam connecting in 1997',
        body: (
          <g>
            <IsoWire x1={120} y1={210} x2={640} y2={210} active tone="green" />
            {[
              { x: 135, yr: '1969', lbl: 'ARPAnet #1', t: 'blue' as AccentTone },
              { x: 295, yr: '1983', lbl: 'TCP/IP & DNS', t: 'purple' as AccentTone },
              { x: 465, yr: '1997', lbl: 'VN Internet!', t: 'accent' as AccentTone },
              { x: 625, yr: '2023', lbl: '15B Devices', t: 'green' as AccentTone },
            ].map((m) => (
              <IsoBox key={m.yr} x={m.x} y={172} w={104} d={42} h={26} active tone={m.t} topText={m.yr} subText={m.lbl} />
            ))}
          </g>
        ),
      };
    }

    case 'web-http-caching': {
      if (step === 0) {
        return {
          metricTitle: 'SOCKET + TLS',
          metricValue: 'App Layer TLS over TCP:443',
          metricTone: 'purple',
          caption: vi ? 'TLS chạy ở tầng Ứng dụng ngay trên TCP để bổ sung mã hóa & xác thực cho HTTP' : 'TLS runs in the Application layer atop TCP to add encryption & authentication',
          body: (
            <g>
              <IsoWire x1={264} y1={216} x2={496} y2={216} active tone="purple" labelOffsetY={-44} label="Encrypted TCP:443" />
              <IsoStack x={194} y={246} w={146} stepY={36} activeIndices={[2, 3]} layers={[{ label: 'IP + Link' }, { label: 'TCP Socket', tone: 'blue' }, { label: 'TLS Library', tone: 'purple' }, { label: 'HTTP Browser', tone: 'accent' }]} />
              <IsoStack x={566} y={246} w={146} stepY={36} activeIndices={[2, 3]} layers={[{ label: 'IP + Link' }, { label: 'TCP Socket', tone: 'blue' }, { label: 'TLS Library', tone: 'purple' }, { label: 'Web Server', tone: 'green' }]} />
              <IsoPacket x={380} y={216} label="HTTPS" tone="purple" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'NON-PERSISTENT HTTP',
          metricValue: '2 RTT + File Transmit',
          caption: vi ? 'HTTP/1.0 tốn 2 RTT cho mỗi đối tượng; HTTP/1.1 giữ kết nối TCP mở cho nhiều đối tượng' : 'Non-persistent HTTP costs 2 RTT per object; HTTP/1.1 reuses one persistent TCP pipe',
          body: (
            <g transform="translate(115, 76)">
              <rect width="530" height="236" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <line x1="120" y1="42" x2="120" y2="212" stroke="var(--iso-line)" strokeWidth="2.5" />
              <line x1="410" y1="42" x2="410" y2="212" stroke="var(--iso-line)" strokeWidth="2.5" />
              <IsoLabel x={120} y={28}>Client</IsoLabel>
              <IsoLabel x={410} y={28}>Server (:80)</IsoLabel>
              <IsoWire x1={120} y1={60} x2={410} y2={82} active tone="blue" label="1. TCP SYN" />
              <IsoWire x1={410} y1={82} x2={120} y2={106} active tone="blue" label="SYN-ACK (RTT 1)" />
              <IsoWire x1={120} y1={118} x2={410} y2={140} active label="2. HTTP GET" />
              <IsoWire x1={410} y1={144} x2={120} y2={194} active tone="green" label="200 OK + File (RTT 2 + L/R)" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'HTTP COOKIES',
          metricValue: 'Set-Cookie ↔ Cookie + DB',
          metricTone: 'amber',
          caption: vi ? '4 thành phần Cookies giúp duy trì phiên đăng nhập & giỏ hàng trên giao thức HTTP stateless' : 'Four cookie components preserve state over stateless HTTP',
          body: (
            <g>
              <IsoWire x1={210} y1={165} x2={475} y2={165} active tone="amber" label="Cookie: id=1678" />
              <IsoWire x1={475} y1={225} x2={210} y2={225} active tone="green" label="Set-cookie: 1678" />
              <IsoWire x1={535} y1={195} x2={625} y2={195} active tone="blue" />
              <IsoBox x={175} y={168} w={110} d={46} h={34} active tone="amber" topText="Browser" subText="cookie.txt: 1678" />
              <IsoBox x={495} y={168} w={106} d={46} h={34} active topText="Web Srv" />
              <IsoRouter x={635} y={182} active tone="blue" label="Back-end DB" />
            </g>
          ),
        };
      }
      return {
        metricTitle: vi ? 'HIỆU QUẢ WEB CACHE' : 'WEB CACHE SAVINGS',
        metricValue: 'Util 0.97 → 0.58 · 1.2 s',
        metricTone: 'green',
        caption: vi ? 'Proxy cục bộ (40% hit rate) cắt 40% tải đường ra Internet và kiểm tra tươi bằng 304 Not Modified' : 'Local proxy (40% hit rate) cuts access link utilization from 97% to 58% with Conditional GET 304',
        body: (
          <g>
            <IsoWire x1={155} y1={210} x2={365} y2={210} active tone="green" labelOffsetY={68} label="LAN 1 Gbps (40% Hit)" />
            <IsoWire x1={365} y1={210} x2={595} y2={210} active labelOffsetY={68} label="1.54M Link (Util 0.58)" />
            <IsoBox x={138} y={174} w={100} d={46} h={26} active tone="green" topText="Clients" />
            <IsoBox x={368} y={168} w={122} d={50} h={32} active tone="green" topText="Proxy" subText="Cache · 304" />
            <IsoBox x={604} y={172} w={118} d={48} h={30} active topText="Origin" subText="RTT = 2 s" />
            <IsoPacket x={252} y={210} tone="green" />
          </g>
        ),
      };
    }

    case 'ftp-email-smtp': {
      if (step === 0) {
        return {
          metricTitle: 'FTP OUT-OF-BAND',
          metricValue: 'Control :21 · Data :20',
          metricTone: 'blue',
          caption: vi ? 'FTP mở riêng kênh điều khiển bền vững (port 21) và kênh truyền file mới cho mỗi file (port 20)' : 'FTP separates persistent TCP control (port 21) from per-file data connections (port 20)',
          body: (
            <g>
              <IsoWire x1={218} y1={162} x2={540} y2={162} active tone="blue" labelOffsetY={-42} label="Control TCP :21 (USER/RETR)" />
              <IsoWire x1={218} y1={242} x2={540} y2={242} active labelOffsetY={24} label="Data TCP :20 (File bytes)" />
              <IsoBox x={174} y={172} w={124} d={50} h={36} active tone="blue" topText="FTP Client" />
              <IsoBox x={582} y={172} w={124} d={50} h={36} active topText="FTP Server" subText="Stateful" />
              <IsoPacket x={375} y={162} label="CMD" tone="blue" />
              <IsoPacket x={425} y={242} label="FILE" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'SMTP DIRECT PUSH',
          metricValue: 'Server → Server (TCP:25)',
          caption: vi ? 'Mail Server của Alice mở TCP cổng 25 đẩy trực tiếp thư sang Mail Server của Bob' : 'Alice’s mail server pushes mail directly via TCP port 25 to Bob’s mail server',
          body: (
            <g>
              <IsoWire x1={128} y1={205} x2={284} y2={205} active tone="blue" labelOffsetX={-12} labelOffsetY={-68} label="Submit" />
              <IsoWire x1={284} y1={205} x2={478} y2={205} active labelOffsetY={-48} label="SMTP :25" />
              <IsoWire x1={478} y1={205} x2={644} y2={205} active tone="green" labelOffsetX={12} labelOffsetY={-68} label="IMAP" />
              <IsoBox x={106} y={174} w={104} d={46} h={24} topText="Alice UA" />
              <IsoBox x={284} y={170} w={116} d={48} h={30} active topText="Alice Srv" subText="Out Queue" />
              <IsoBox x={478} y={170} w={112} d={48} h={30} active tone="green" topText="Bob Srv" subText="Mailbox" />
              <IsoBox x={652} y={174} w={100} d={46} h={24} active tone="green" topText="Bob UA" />
              <IsoPacket x={382} y={205} label="MAIL" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'PUSH vs PULL',
        metricValue: 'SMTP (Push) · IMAP (Pull)',
        metricTone: 'green',
        caption: vi ? 'SMTP chỉ đẩy thư (kết thúc bằng CRLF.CRLF); người nhận kéo thư về bằng IMAP hoặc Webmail' : 'SMTP pushes ASCII mail (ended by CRLF.CRLF); recipients pull mail via IMAP or HTTP Webmail',
        body: (
          <g>
            <IsoWire x1={224} y1={205} x2={342} y2={205} active labelOffsetY={-18} label="PUSH" />
            <IsoWire x1={444} y1={205} x2={560} y2={205} active tone="blue" labelOffsetY={-18} label="PULL" />
            <IsoBox x={168} y={170} w={116} d={48} h={30} active topText="SMTP" subText="HELO → DATA → ." />
            <IsoBox x={392} y={170} w={118} d={48} h={30} active tone="green" topText="Mailbox" subText="Folders on Srv" />
            <IsoBox x={612} y={170} w={122} d={48} h={30} active tone="blue" topText="IMAP / Web" subText="Pull Access" />
          </g>
        ),
      };
    }

    case 'dns-hierarchy': {
      if (step === 0) {
        return {
          metricTitle: vi ? 'CÂY PHÂN CẤP DNS' : 'DNS HIERARCHY',
          metricValue: '13 Logical Root → TLD → Auth',
          metricTone: 'blue',
          caption: vi ? 'Phân cấp 3 tầng phân tán tránh điểm lỗi đơn SPOF và gánh hàng nghìn tỷ truy vấn/ngày' : 'Distributed 3-tier hierarchy prevents single points of failure at global scale',
          body: (
            <g>
              <IsoWire x1={380} y1={108} x2={200} y2={192} active tone="blue" />
              <IsoWire x1={380} y1={108} x2={380} y2={192} active />
              <IsoWire x1={380} y1={108} x2={560} y2={192} active tone="blue" />
              <IsoWire x1={380} y1={208} x2={285} y2={288} active tone="green" />
              <IsoWire x1={380} y1={208} x2={480} y2={288} active tone="green" />
              <IsoBox x={380} y={66} w={132} d={48} h={20} active topText="Root DNS" subText="13 logical" />
              <IsoBox x={195} y={172} w={118} d={46} h={20} active tone="blue" topText=".edu TLD" />
              <IsoBox x={380} y={172} w={118} d={46} h={20} active topText=".com TLD" />
              <IsoBox x={565} y={172} w={118} d={46} h={20} active tone="blue" topText=".vn TLD" />
              <IsoBox x={285} y={266} w={134} d={48} h={18} active tone="green" topText="google.com" subText="Auth NS" />
              <IsoBox x={480} y={266} w={134} d={48} h={18} active tone="green" topText="amazon.com" subText="Auth NS" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'ITERATED QUERY',
          metricValue: 'Local DNS → Root → TLD → Auth',
          caption: vi ? 'Local DNS thực hiện các truy vấn lặp (Iterated) và cache địa chỉ TLD theo TTL' : 'Local DNS runs iterated referrals and caches TLD answers until TTL expires',
          body: (
            <g>
              <IsoWire x1={135} y1={245} x2={295} y2={245} active labelOffsetY={60} label="1. Query / 8. IP" />
              <IsoWire x1={295} y1={225} x2={495} y2={105} active tone="blue" label="2–3. Root" />
              <IsoWire x1={295} y1={245} x2={545} y2={205} active tone="amber" labelOffsetY={-28} label="4–5. TLD" />
              <IsoWire x1={295} y1={262} x2={545} y2={295} active tone="green" label="6–7. Auth" />
              <IsoBox x={125} y={210} w={88} d={40} h={24} active topText="Host" />
              <IsoRouter x={295} y={232} active label="Local DNS" />
              <IsoBox x={525} y={76} w={104} d={38} h={20} active tone="blue" topText="Root DNS" />
              <IsoBox x={565} y={174} w={104} d={38} h={20} active tone="amber" topText="TLD DNS" />
              <IsoBox x={565} y={268} w={104} d={38} h={20} active tone="green" topText="Auth DNS" />
              <IsoPacket x={425} y={226} tone="amber" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'RESOURCE RECORDS',
        metricValue: 'A · NS · CNAME · MX + DNSSEC',
        metricTone: 'purple',
        caption: vi ? '4 loại bản ghi DNS cốt lõi kèm chữ ký xác thực DNSSEC (RFC 4033) chống đầu độc cache' : 'Core DNS Resource Record types protected against spoofing by DNSSEC (RFC 4033)',
        body: (
          <g>
            {[
              { x: 165, t: 'A', v: 'host → IPv4', tone: 'accent' as AccentTone },
              { x: 310, t: 'NS', v: 'dom → Auth NS', tone: 'blue' as AccentTone },
              { x: 455, t: 'CNAME', v: 'alias → canon', tone: 'green' as AccentTone },
              { x: 600, t: 'MX', v: 'dom → Mail Srv', tone: 'purple' as AccentTone },
            ].map((rr) => (
              <IsoBox key={rr.t} x={rr.x} y={168} w={114} d={46} h={32} active tone={rr.tone} topText={`type=${rr.t}`} subText={rr.v} />
            ))}
          </g>
        ),
      };
    }

    case 'p2p-video-sockets': {
      if (step === 0) {
        return {
          metricTitle: 'P2P SELF-SCALING',
          metricValue: 'N·F / (u_s + Σ u_i)',
          metricTone: 'green',
          caption: vi ? 'Mỗi peer mới vừa tăng nhu cầu tải vừa cộng thêm băng thông upload u_i cho mạng' : 'Each joining peer adds download demand AND contributes upload capacity u_i',
          body: (
            <g>
              <IsoWire x1={380} y1={115} x2={220} y2={235} active />
              <IsoWire x1={380} y1={115} x2={540} y2={235} active />
              <IsoWire x1={220} y1={235} x2={540} y2={235} active tone="green" labelOffsetY={-42} label="Peer ↔ Peer (u_i)" />
              <IsoWire x1={220} y1={235} x2={380} y2={295} active tone="green" />
              <IsoWire x1={540} y1={235} x2={380} y2={295} active tone="green" />
              <IsoBox x={380} y={80} w={128} d={48} h={24} active topText="Origin u_s" />
              <IsoBox x={215} y={204} w={100} d={44} h={22} active tone="green" topText="Peer 1" />
              <IsoBox x={545} y={204} w={100} d={44} h={22} active tone="green" topText="Peer 2" />
              <IsoBox x={380} y={266} w={100} d={44} h={22} active tone="blue" topText="Peer 3" />
              <IsoPacket x={380} y={235} label="256KB" tone="green" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'BITTORRENT',
          metricValue: 'Top-4 / 10s · Opt / 30s',
          caption: vi ? 'Rarest-first xin mảnh hiếm; Tit-for-tat mở khóa top 4 peer nhanh nhất mỗi 10 giây' : 'Rarest-first chunk picking + Tit-for-tat top-4 unchoke every 10s + random probe every 30s',
          body: (
            <g>
              <IsoWire x1={380} y1={195} x2={185} y2={125} active tone="green" label="Unchoked #1" />
              <IsoWire x1={380} y1={195} x2={185} y2={265} active tone="green" label="Unchoked #2" />
              <IsoWire x1={380} y1={195} x2={575} y2={125} active tone="amber" label="30s Opt Probe" />
              <IsoWire x1={380} y1={195} x2={575} y2={265} dashed label="Choked" />
              <IsoRouter x={380} y={182} active label="Alice (Peer)" />
              <IsoBox x={165} y={96} w={106} d={44} h={20} active tone="green" topText="Fast P1" />
              <IsoBox x={165} y={236} w={106} d={44} h={20} active tone="green" topText="Fast P2" />
              <IsoBox x={595} y={96} w={118} d={46} h={20} active tone="amber" topText="Random P5" />
              <IsoBox x={595} y={236} w={106} d={44} h={20} topText="Slow P6" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'DASH + CDN',
          metricValue: 'Manifest + Playout Buffer',
          metricTone: 'blue',
          caption: vi ? 'Client tự chọn bitrate (360p/720p/4K) theo băng thông và dùng bộ đệm chống giật (jitter)' : 'DASH clients adapt chunk bitrates from the manifest while buffering against network jitter',
          body: (
            <g>
              <IsoWire x1={185} y1={205} x2={385} y2={205} active tone="blue" labelOffsetY={68} label="Manifest + Chunks" />
              <IsoWire x1={385} y1={205} x2={595} y2={205} active tone="green" labelOffsetY={68} label="Smooth 24fps" />
              <IsoStack x={156} y={236} w={122} stepY={36} activeIndices={[2]} layers={[{ label: '360p (Low)' }, { label: '720p (Med)', tone: 'blue' }, { label: '4K (High)', tone: 'accent' }]} />
              <IsoBox x={385} y={172} w={124} d={48} h={30} active tone="blue" topText="CDN Edge" subText="Enter-Deep / POP" />
              <IsoBox x={600} y={172} w={122} d={48} h={30} active tone="green" topText="Playout" subText="Buffer (Jitter)" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'SOCKET API',
        metricValue: 'SOCK_DGRAM vs SOCK_STREAM',
        metricTone: 'purple',
        caption: vi ? 'UDP dùng 1 socket không bắt tay; TCP dùng welcoming socket gọi accept() sinh pipe riêng' : 'UDP uses one connectionless socket; TCP welcoming socket spawns a dedicated connectionSocket',
        body: (
          <g>
            <IsoBox x={175} y={118} w={128} d={48} h={24} active tone="amber" topText="UDP Client" />
            <IsoWire x1={242} y1={146} x2={516} y2={146} active tone="amber" label="sendto() / recvfrom()" />
            <IsoBox x={575} y={118} w={128} d={48} h={24} active tone="amber" topText="UDP :12000" />

            <IsoBox x={175} y={234} w={128} d={48} h={24} active tone="blue" topText="TCP Client" />
            <IsoWire x1={242} y1={262} x2={516} y2={262} active tone="blue" label="connect() → accept() pipe" />
            <IsoBox x={575} y={234} w={134} d={48} h={24} active tone="blue" topText="connSocket" />
          </g>
        ),
      };
    }

    case 'mux-demux-udp': {
      if (step === 0) {
        return {
          metricTitle: 'MUX / DEMUX',
          metricValue: 'Process ↔ Socket ↔ Segment',
          caption: vi ? 'Tầng giao vận định tuyến dữ liệu giữa các tiến trình ứng dụng thông qua số hiệu Port' : 'Transport multiplexes/demultiplexes segments across application sockets via port numbers',
          body: (
            <g>
              <IsoWire x1={170} y1={130} x2={370} y2={215} active />
              <IsoWire x1={170} y1={215} x2={370} y2={215} active tone="blue" />
              <IsoWire x1={170} y1={295} x2={370} y2={215} active tone="green" />
              <IsoWire x1={385} y1={215} x2={590} y2={215} active label="Segments" />
              <IsoBox x={150} y={96} w={114} d={44} h={20} active topText="HTTP :80" />
              <IsoBox x={150} y={184} w={114} d={44} h={20} active tone="blue" topText="DNS :53" />
              <IsoBox x={150} y={266} w={114} d={44} h={20} active tone="green" topText="SMTP :25" />
              <IsoRouter x={380} y={202} active label="Transport Mux" />
              <IsoBox x={605} y={180} w={120} d={48} h={30} active tone="purple" topText="IP Net" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'DEMUX KEY',
          metricValue: 'UDP: 2-tuple · TCP: 4-tuple',
          metricTone: 'blue',
          caption: vi ? 'UDP gom mọi client về 1 socket theo (Dest IP, Dest Port); TCP tách riêng mỗi client theo bộ 4' : 'UDP routes all clients to one 2-tuple socket; TCP isolates each client by 4-tuple',
          body: (
            <g>
              <IsoZone x={72} y={62} w={278} h={234} tone="amber" title="UDP (2-tuple)" />
              <IsoZone x={392} y={62} w={296} h={234} tone="blue" title="TCP (4-tuple)" />
              <IsoWire x1={122} y1={164} x2={252} y2={206} active tone="amber" />
              <IsoWire x1={122} y1={246} x2={252} y2={206} active tone="amber" />
              <IsoBox x={266} y={184} w={114} d={46} h={24} active tone="amber" topText="1 Socket" />
              <IsoWire x1={432} y1={164} x2={582} y2={164} active tone="blue" />
              <IsoWire x1={432} y1={242} x2={582} y2={242} active tone="green" />
              <IsoBox x={600} y={142} w={114} d={44} h={22} active tone="blue" topText="Sock C1" />
              <IsoBox x={600} y={220} w={114} d={44} h={22} active tone="green" topText="Sock C2" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'UDP HEADER',
        metricValue: '8 Bytes + 1’s Comp Checksum',
        metricTone: 'purple',
        caption: vi ? '4 trường 16-bit (Src Port, Dest Port, Length, Checksum) với phép cộng nhớ vòng wraparound' : 'Four 16-bit fields with wraparound carry addition and 1’s-complement checksum',
        body: (
          <g transform="translate(135, 92)">
            <rect width="490" height="200" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
            <rect x="24" y="24" width="218" height="44" rx="7" fill={toneBg('blue')} stroke={toneColor('blue')} strokeWidth="1.4" />
            <rect x="248" y="24" width="218" height="44" rx="7" fill={toneBg('blue')} stroke={toneColor('blue')} strokeWidth="1.4" />
            <rect x="24" y="74" width="218" height="44" rx="7" fill={toneBg('amber')} stroke={toneColor('amber')} strokeWidth="1.4" />
            <rect x="248" y="74" width="218" height="44" rx="7" fill={toneBg('accent')} stroke={toneColor('accent')} strokeWidth="1.6" />
            <rect x="24" y="124" width="442" height="52" rx="7" fill="var(--surface-sunken)" stroke="var(--line)" />
            <IsoLabel x={133} y={50} mono size={12}>Source Port (16b)</IsoLabel>
            <IsoLabel x={357} y={50} mono size={12}>Dest Port (16b)</IsoLabel>
            <IsoLabel x={133} y={100} mono size={12}>Length (16b)</IsoLabel>
            <IsoLabel x={357} y={100} mono size={12}>Checksum (16b)</IsoLabel>
            <IsoLabel x={245} y={154} muted size={12}>Application Data (Payload)</IsoLabel>
          </g>
        ),
      };
    }

    case 'rdt-pipelining': {
      if (step === 0) {
        return {
          metricTitle: 'RDT 2.1 → 2.2',
          metricValue: 'Seq {0, 1} · NAK-Free',
          metricTone: 'blue',
          caption: vi ? 'Số thứ tự 1-bit chống trùng gói; Duplicate ACK thay thế hoàn toàn gói NAK' : '1-bit sequence numbers prevent duplicates; duplicate ACKs replace NAKs completely',
          body: (
            <g>
              <IsoWire x1={210} y1={165} x2={545} y2={165} active tone="blue" labelOffsetY={-30} label="pkt0 (seq=0)" />
              <IsoWire x1={545} y1={214} x2={210} y2={214} active tone="green" labelOffsetY={24} label="ACK0 (dup = NAK)" />
              <IsoBox x={175} y={168} w={106} d={46} h={34} active tone="blue" topText="Sender" subText="FSM 0 ↔ 1" />
              <IsoBox x={580} y={168} w={106} d={46} h={34} active tone="green" topText="Receiver" subText="Discard dup" />
              <IsoPacket x={380} y={165} tone="blue" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'STOP & WAIT UTIL',
          metricValue: 'U = 0.00027 (33 KB/s!)',
          metricTone: 'red',
          caption: vi ? 'Trên link 1 Gbps, RTT = 30 ms, bên gửi chờ rảnh tới 99.97% thời gian → cần Pipelining!' : 'On a 1 Gbps, 30 ms RTT link, stop-and-wait sits idle 99.97% of the time',
          body: (
            <g transform="translate(105, 96)">
              <rect width="550" height="190" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <text x="24" y="34" fill="var(--ink-strong)" fontSize="13" fontWeight="700">1 Gbps Link · RTT = 30 ms · L = 8000 bits</text>
              <rect x="24" y="56" width="12" height="44" rx="3" fill="var(--accent)" />
              <rect x="38" y="56" width="488" height="44" rx="6" fill="var(--surface-sunken)" stroke="var(--c-red)" strokeDasharray="5 5" />
              <text x="282" y="83" textAnchor="middle" fill="var(--ink-strong)" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)">
                IDLE WAITING FOR ACK (30 ms vs 0.008 ms send!)
              </text>
              <text x="24" y="138" fill="var(--ink-strong)" fontSize="12">With Pipelining (N = 3 packets in flight): 3× utilization</text>
              {[0, 1, 2].map((k) => (
                <rect key={k} x={24 + k * 18} y="150" width="14" height="22" rx="3" fill="var(--c-green)" />
              ))}
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'GO-BACK-N (GBN)',
          metricValue: 'Cumulative ACK · 1 Timer',
          caption: vi ? 'Cửa sổ gửi N gói; mất pkt2 khiến timeout phát lại toàn bộ pkt2, pkt3, pkt4...' : 'Window of N packets; losing pkt2 forces retransmission of pkt2 and all higher packets',
          body: (
            <g transform="translate(95, 118)">
              <rect x="140" y="18" width="274" height="92" rx="12" fill={toneBg('accent')} stroke={toneColor('accent')} strokeWidth="1.8" />
              <IsoLabel x={277} y={10} mono size={11.5}>Window N = 4 (Single Timer on pkt2)</IsoLabel>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
                <g key={n} transform={`translate(${12 + n * 68}, 36)`}>
                  <rect width="54" height="56" rx="8" fill={n < 2 ? toneBg('green') : n === 2 ? toneBg('red') : n < 6 ? 'var(--surface)' : 'var(--surface-sunken)'} stroke={n < 2 ? toneColor('green') : n === 2 ? toneColor('red') : 'var(--card-line)'} strokeWidth="1.5" />
                  <text x="27" y="33" textAnchor="middle" fill="var(--ink-strong)" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">P{n}</text>
                  <text x="27" y="49" textAnchor="middle" fill="var(--ink-strong)" fontSize="11.5">{n < 2 ? 'ACK' : n === 2 ? 'LOST' : n < 6 ? 'SENT' : 'WAIT'}</text>
                </g>
              ))}
            </g>
          ),
        };
      }
      return {
        metricTitle: 'SELECTIVE REPEAT',
        metricValue: 'N ≤ 2^(k - 1)',
        metricTone: 'purple',
        caption: vi ? 'Bên nhận buffer gói sai thứ tự & gửi ACK riêng từng gói; cửa sổ tối đa bằng nửa không gian seq' : 'Receiver buffers out-of-order packets with individual ACKs; N must not exceed half the seq space',
        body: (
          <g transform="translate(95, 118)">
            <rect x="140" y="18" width="274" height="92" rx="12" fill={toneBg('purple')} stroke={toneColor('purple')} strokeWidth="1.8" />
            <IsoLabel x={277} y={10} mono size={11.5}>SR Receiver Buffer (Only resend P2!)</IsoLabel>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
              <g key={n} transform={`translate(${12 + n * 68}, 36)`}>
                <rect width="54" height="56" rx="8" fill={n < 2 ? toneBg('green') : n === 2 ? toneBg('red') : n === 3 || n === 4 ? toneBg('blue') : 'var(--surface-sunken)'} stroke={n === 2 ? toneColor('red') : n === 3 || n === 4 ? toneColor('blue') : 'var(--card-line)'} strokeWidth="1.5" />
                <text x="27" y="33" textAnchor="middle" fill="var(--ink-strong)" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)">P{n}</text>
                <text x="27" y="49" textAnchor="middle" fill="var(--ink-strong)" fontSize="11.5">{n < 2 ? 'DELIV' : n === 2 ? 'MISS' : n < 5 ? 'BUF' : 'WAIT'}</text>
              </g>
            ))}
          </g>
        ),
      };
    }

    case 'tcp-mechanics': {
      if (step === 0) {
        return {
          metricTitle: 'TCP SEGMENT',
          metricValue: '20B Header · Byte Seq/Ack',
          metricTone: 'blue',
          caption: vi ? 'Seq# là chỉ số byte đầu của segment; Ack# là byte kế tiếp bên nhận mong đợi (tích lũy)' : 'Seq# marks the first payload byte; cumulative Ack# names the next expected byte',
          body: (
            <g transform="translate(120, 74)">
              <rect width="520" height="236" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <rect x="20" y="20" width="236" height="36" rx="6" fill={toneBg('blue')} stroke={toneColor('blue')} />
              <rect x="264" y="20" width="236" height="36" rx="6" fill={toneBg('blue')} stroke={toneColor('blue')} />
              <rect x="20" y="64" width="480" height="36" rx="6" fill={toneBg('accent')} stroke={toneColor('accent')} />
              <rect x="20" y="108" width="480" height="36" rx="6" fill={toneBg('green')} stroke={toneColor('green')} />
              <rect x="20" y="152" width="236" height="36" rx="6" fill={toneBg('purple')} stroke={toneColor('purple')} />
              <rect x="264" y="152" width="236" height="36" rx="6" fill={toneBg('amber')} stroke={toneColor('amber')} />
              <IsoLabel x={138} y={43} mono size={11.5}>Src Port (16b)</IsoLabel>
              <IsoLabel x={382} y={43} mono size={11.5}>Dest Port (16b)</IsoLabel>
              <IsoLabel x={260} y={87} mono size={12}>Sequence Number (32 bits — Byte Stream Offset)</IsoLabel>
              <IsoLabel x={260} y={131} mono size={12}>Acknowledgement Number (32 bits — Next Expected)</IsoLabel>
              <IsoLabel x={138} y={175} mono size={11.5}>Flags: U A P R S F</IsoLabel>
              <IsoLabel x={382} y={175} mono size={11.5}>Receive Window rwnd (16b)</IsoLabel>
              <IsoLabel x={260} y={214} muted size={11.5}>Checksum (16b) · Urgent Ptr · Options · Data</IsoLabel>
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'FAST RETRANSMIT',
          metricValue: '3 Dup ACKs → Resend Now',
          caption: vi ? 'Nhận 3 ACK trùng lặp kích hoạt phát lại ngay lập tức mà không chờ hết TimeoutInterval' : 'Three duplicate ACKs trigger immediate retransmission before timeout expires',
          body: (
            <g transform="translate(115, 76)">
              <rect width="530" height="236" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <line x1="115" y1="36" x2="115" y2="215" stroke="var(--iso-line)" strokeWidth="2.5" />
              <line x1="415" y1="36" x2="415" y2="215" stroke="var(--iso-line)" strokeWidth="2.5" />
              <IsoWire x1={115} y1={52} x2={275} y2={76} dashed label="Seq 100 LOST ✕" />
              <IsoWire x1={415} y1={98} x2={115} y2={116} active tone="amber" label="Dup ACK #1 (100)" />
              <IsoWire x1={415} y1={126} x2={115} y2={144} active tone="amber" label="Dup ACK #2 (100)" />
              <IsoWire x1={415} y1={154} x2={115} y2={172} active tone="red" label="Dup ACK #3 (100)" />
              <IsoWire x1={115} y1={188} x2={415} y2={206} active tone="green" label="Fast Retransmit Seq 100!" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'FLOW CONTROL',
          metricValue: 'Unacked ≤ rwnd',
          metricTone: 'green',
          caption: vi ? 'Bên nhận quảng bá dung lượng trống rwnd của RcvBuffer để bên gửi không làm tràn bộ đệm' : 'Receiver advertises free buffer space rwnd so sender never overflows RcvBuffer',
          body: (
            <g>
              <IsoWire x1={225} y1={172} x2={505} y2={172} active label="Data Segments" />
              <IsoWire x1={505} y1={232} x2={225} y2={232} active tone="green" label="Header: rwnd = 1800 B" />
              <IsoBox x={175} y={174} w={126} d={50} h={34} active topText="TCP Sender" subText="Cap ≤ rwnd" />
              <g transform="translate(505, 118)">
                <rect width="142" height="148" rx="10" fill="var(--surface)" stroke={toneColor('green')} strokeWidth="1.6" />
                <rect x="12" y="16" width="118" height="58" rx="6" fill={toneBg('green')} stroke={toneColor('green')} strokeDasharray="4 3" />
                <rect x="12" y="80" width="118" height="54" rx="6" fill={toneBg('blue')} stroke={toneColor('blue')} />
                <IsoLabel x={71} y={49} mono size={11.5}>Free (rwnd)</IsoLabel>
                <IsoLabel x={71} y={112} mono size={11.5}>Buffered Data</IsoLabel>
              </g>
            </g>
          ),
        };
      }
      return {
        metricTitle: '3-WAY HANDSHAKE',
        metricValue: 'SYN → SYN-ACK → ACK',
        metricTone: 'blue',
        caption: vi ? 'Đồng bộ số thứ tự khởi tạo x, y trong 3 bước và đóng an toàn 4 bước qua TIMED_WAIT (2×MSL)' : 'Synchronizes initial sequence numbers x & y in 3 steps; closes cleanly in 4 steps with 2×MSL TIMED_WAIT',
        body: (
          <g transform="translate(115, 76)">
            <rect width="530" height="236" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
            <line x1="120" y1="40" x2="120" y2="214" stroke="var(--iso-line)" strokeWidth="2.5" />
            <line x1="410" y1="40" x2="410" y2="214" stroke="var(--iso-line)" strokeWidth="2.5" />
            <IsoLabel x={120} y={26}>Client</IsoLabel>
            <IsoLabel x={410} y={26}>Server</IsoLabel>
            <IsoWire x1={120} y1={62} x2={410} y2={92} active label="1. SYN=1, Seq=x" />
            <IsoWire x1={410} y1={108} x2={120} y2={140} active tone="blue" label="2. SYN=1, Seq=y, ACK=x+1" />
            <IsoWire x1={120} y1={158} x2={410} y2={190} active tone="green" label="3. ACK=y+1 (ESTAB)" />
          </g>
        ),
      };
    }

    case 'tcp-congestion-control': {
      if (step === 0) {
        return {
          metricTitle: 'CONGESTION COLLAPSE',
          metricValue: 'Upstream Work Wasted',
          metricTone: 'red',
          caption: vi ? 'Trên đường đa chặng, gói bị drop ở router sau làm lãng phí toàn bộ băng thông đã truyền ở chặng trước' : 'On multihop paths, downstream drops waste all upstream transmission capacity',
          body: (
            <g>
              <IsoWire x1={140} y1={205} x2={342} y2={205} active labelOffsetY={-24} label="Consumes Hop 1" />
              <IsoWire x1={342} y1={205} x2={582} y2={205} active tone="red" labelOffsetY={-38} label="DROPPED at R2!" />
              <IsoBox x={128} y={172} w={100} d={46} h={26} active topText="Host A" />
              <IsoRouter x={342} y={190} active label="Router 1" />
              <IsoRouter x={592} y={190} active tone="red" label="R2 (Full!)" />
              <IsoPacket x={462} y={205} tone="red" />
            </g>
          ),
        };
      }
      if (step === 1 || step === 2) {
        const isReno = step === 2;
        return {
          metricTitle: isReno ? 'TAHOE vs RENO' : 'SLOW START → AI',
          metricValue: isReno ? '3 Dup: cwnd/2 · TO: 1 MSS' : '1 → 2 → 4 → 8 → +1/RTT',
          metricTone: isReno ? 'accent' : 'blue',
          caption: isReno
            ? vi ? 'Reno cắt nửa cwnd khi gặp 3 Dup ACK (Fast Recovery), còn Tahoe luôn tụt về 1 MSS' : 'Reno halves cwnd on 3 Dup ACKs (Fast Recovery), whereas Tahoe drops to 1 MSS'
            : vi ? 'Slow Start tăng gấp đôi mỗi RTT cho tới ssthresh rồi chuyển tăng tuyến tính +1 MSS/RTT' : 'Slow Start doubles every RTT up to ssthresh, then grows linearly +1 MSS/RTT',
          body: (
            <g transform="translate(105, 76)">
              <rect width="550" height="232" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <line x1="56" y1="196" x2="515" y2="196" stroke="var(--iso-line)" strokeWidth="1.5" />
              <line x1="56" y1="196" x2="56" y2="32" stroke="var(--iso-line)" strokeWidth="1.5" />
              <line x1="56" y1="100" x2={isReno ? 336 : 515} y2="100" stroke="var(--c-amber)" strokeDasharray="5 5" />
              <text x="66" y="92" fill="var(--ink-strong)" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)">ssthresh</text>
              <polyline
                points="56,184 96,172 136,148 176,100 216,88 256,76 296,64 336,52"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3"
              />
              {isReno && (
                <>
                  <line x1="336" y1="124" x2="515" y2="124" stroke="var(--c-amber)" strokeDasharray="5 5" />
                  <polyline points="336,52 356,124 396,112 436,100 476,88" fill="none" stroke="var(--accent)" strokeWidth="3" />
                  <polyline points="336,52 356,184 396,172 436,148 476,124" fill="none" stroke="var(--c-blue)" strokeWidth="2.4" strokeDasharray="6 4" />
                  <text x="380" y="76" fill="var(--ink-strong)" fontSize="11.5" fontWeight="700">Reno (Fast Recovery)</text>
                  <text x="416" y="184" fill="var(--ink-strong)" fontSize="11.5" fontWeight="700">Tahoe (1 MSS)</text>
                </>
              )}
              <text x="285" y="218" textAnchor="middle" fill="var(--ink-strong)" fontSize="11.5" fontFamily="var(--font-mono)">Transmission Rounds (RTT)</text>
            </g>
          ),
        };
      }
      return {
        metricTitle: 'AIMD FAIRNESS',
        metricValue: 'Converges to R / K',
        metricTone: 'green',
        caption: vi ? 'Tăng cộng (+1 song song đường 45°) & Giảm nhân (chia đôi về gốc) kéo 2 luồng về điểm công bằng R/2' : 'Additive increase (+45°) and multiplicative halving converge competing flows to equal R/2 share',
        body: (
          <g transform="translate(145, 76)">
            <rect width="470" height="230" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
            <line x1="70" y1="192" x2="420" y2="192" stroke="var(--iso-line)" strokeWidth="1.5" />
            <line x1="70" y1="192" x2="70" y2="30" stroke="var(--iso-line)" strokeWidth="1.5" />
            <line x1="70" y1="45" x2="365" y2="192" stroke="var(--c-red)" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="70" y1="192" x2="365" y2="45" stroke="var(--c-green)" strokeWidth="1.6" strokeDasharray="5 4" />
            <polyline points="165,180 253,136 161.5,164 235.25,127.25 152.63,159.63 226.38,122.88 148.19,157.44 221.94,120.69" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
            <circle cx="217.5" cy="118.5" r="6" fill="var(--c-green)" filter="url(#iso-glow)" />
            <text x="232" y="114" fill="var(--ink-strong)" fontSize="11.5" fontWeight="700">Fair (R/2, R/2)</text>
            <text x="355" y="176" fill="var(--ink-strong)" fontSize="11.5" fontFamily="var(--font-mono)">R1 + R2 = R</text>
          </g>
        ),
      };
    }

    default:
      return null;
  }
}
