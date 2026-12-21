import type { Lang, SceneId } from '../../types/course';
import {
  IsoBox,
  IsoLabel,
  IsoPacket,
  IsoRouter,
  IsoWire,
  IsoZone,
} from './IsoPrimitives';
import { toneBg, toneColor, type AccentTone } from './isoMath';
import type { RenderedScene } from './scenesCh1to3';

export function renderCh4to5Scene(sceneId: SceneId, step: number, lang: Lang, compact: boolean): RenderedScene | null {
  const vi = lang === 'vi';

  switch (sceneId) {
    case 'router-architecture': {
      if (step === 0) {
        return {
          metricTitle: 'LONGEST PREFIX MATCH',
          metricValue: 'Data Plane (ns) · Control (ms)',
          metricTone: 'blue',
          caption: vi ? 'Routing tính bản đồ toàn mạng; Forwarding tra tiền tố khớp dài nhất bằng phần cứng' : 'Control plane computes paths; Data plane forwards via hardware Longest Prefix Match',
          body: (
            <g>
              <IsoWire x1={380} y1={120} x2={380} y2={206} active tone="purple" labelOffsetX={102} labelOffsetY={2} label="Forwarding Table" />
              <IsoWire x1={135} y1={232} x2={275} y2={232} active />
              <IsoWire x1={485} y1={232} x2={625} y2={232} active tone="green" />
              <IsoBox x={380} y={70} w={178} d={50} h={22} active tone="purple" topText="Control Plane" subText="Routing (ms)" />
              <IsoBox x={380} y={206} w={218} d={56} h={32} active topText="Data Plane (LPM)" subText="11001000 00010111 00011000 → Link 1" />
              <IsoPacket x={205} y={232} label="IP" />
              <IsoPacket x={555} y={232} label="OUT" tone="green" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'SWITCHING FABRIC',
          metricValue: 'Memory → Bus → Crossbar',
          caption: vi ? 'Kiến trúc Crossbar chuyển mạch song song nhiều cổng cùng lúc đạt hàng chục Gbps' : 'Crossbar interconnection networks switch multiple input-output pairs in parallel',
          body: (
            <g>
              <IsoWire x1={208} y1={144} x2={325} y2={192} active tone="blue" />
              <IsoWire x1={208} y1={250} x2={325} y2={208} active tone="blue" />
              <IsoWire x1={445} y1={192} x2={552} y2={144} active tone="green" />
              <IsoWire x1={445} y1={208} x2={552} y2={250} active tone="green" />
              <IsoBox x={152} y={118} w={114} d={46} h={22} active tone="blue" topText="Input 1" />
              <IsoBox x={152} y={224} w={114} d={46} h={22} active tone="blue" topText="Input 2" />
              <IsoBox x={380} y={162} w={138} d={58} h={38} active device="switch" topText="Crossbar" subText="60 Gbps Fabric" />
              <IsoBox x={608} y={118} w={114} d={46} h={22} active tone="green" topText="Output 1" />
              <IsoBox x={608} y={224} w={114} d={46} h={22} active tone="green" topText="Output 2" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'HOL BLOCKING',
        metricValue: 'Buffer = RTT · C / √N',
        metricTone: 'red',
        caption: vi ? 'Gói đỏ đứng đầu hàng bị kẹt tranh chấp cổng ra làm chặn oan gói xanh phía sau' : 'A contending front packet at an input queue blocks an uncontested packet behind it',
        body: (
          <g>
            <IsoWire x1={305} y1={154} x2={540} y2={154} active tone="red" labelOffsetY={-20} label="Contention!" />
            <IsoWire x1={305} y1={254} x2={540} y2={166} active tone="red" />
            <IsoBox x={150} y={130} w={82} d={42} h={20} active tone="green" topText="P2" subText="→ Out 2" />
            <IsoBox x={265} y={130} w={82} d={42} h={20} active tone="red" topText="P1" subText="→ Out 1" />
            <IsoBox x={265} y={236} w={82} d={42} h={20} active tone="red" topText="P3" subText="→ Out 1" />
            <IsoBox x={592} y={128} w={108} d={46} h={22} active tone="red" topText="Out 1" subText="Busy" />
            <IsoBox x={592} y={236} w={108} d={46} h={22} active tone="green" topText="Out 2" subText="Idle!" />
          </g>
        ),
      };
    }

    case 'ipv4-cidr-dhcp-nat': {
      if (step === 0) {
        return {
          metricTitle: 'IPV4 FRAGMENTATION',
          metricValue: '4000B → 1500 / 1500 / 1040',
          caption: vi ? 'Offset tính theo đơn vị 8 byte (0, 185, 370); lắp ráp lại CHỈ ở máy đích cuối cùng' : 'Offsets count 8-byte blocks (0, 185, 370); reassembly occurs only at the final host',
          body: (
            <g transform="translate(88, 92)">
              <rect x="20" y="16" width="545" height="44" rx="8" fill={toneBg('blue')} stroke={toneColor('blue')} strokeWidth="1.5" />
              <IsoLabel x={292} y={43} mono size={12.5}>IPv4 · 20 B + 3980 B = 4000 B</IsoLabel>
              <IsoLabel x={292} y={84} muted size={11.5}>↓ MTU 1500 B · Payload ≤ 1480 B ↓</IsoLabel>
              <g transform="translate(20, 102)">
                <rect x="0" y="0" width="192" height="72" rx="9" fill={toneBg('accent')} stroke={toneColor('accent')} strokeWidth="1.6" />
                <IsoLabel x={96} y={28} mono size={12}>Frag 1: 1500 B</IsoLabel>
                <IsoLabel x={96} y={50} mono muted size={11.5}>MF=1 · Offset=0</IsoLabel>

                <rect x="204" y="0" width="192" height="72" rx="9" fill={toneBg('accent')} stroke={toneColor('accent')} strokeWidth="1.6" />
                <IsoLabel x={300} y={28} mono size={12}>Frag 2: 1500 B</IsoLabel>
                <IsoLabel x={300} y={50} mono muted size={11.5}>MF=1 · Offset=185</IsoLabel>

                <rect x="408" y="0" width="137" height="72" rx="9" fill={toneBg('green')} stroke={toneColor('green')} strokeWidth="1.6" />
                <IsoLabel x={476} y={28} mono size={12}>Frag 3: 1040 B</IsoLabel>
                <IsoLabel x={476} y={50} mono muted size={11.5}>MF=0 · Off=370</IsoLabel>
              </g>
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'CIDR AGGREGATION',
          metricValue: '200.23.16.0/20 → /23 Orgs',
          metricTone: 'green',
          caption: vi ? 'Gộp tuyến phân cấp thu gọn bảng định tuyến ISP; LPM xử lý ngoại lệ tổ chức chuyển mạng' : 'Hierarchical CIDR aggregation shrinks tables while LPM handles migrated prefixes',
          body: (
            <g>
              <IsoWire x1={188} y1={126} x2={415} y2={205} active tone="green" labelOffsetY={-20} label="/23 Org 0" />
              <IsoWire x1={188} y1={205} x2={415} y2={205} active tone="green" labelOffsetY={-14} label="/23 Org 2" />
              <IsoWire x1={188} y1={276} x2={415} y2={205} active tone="blue" labelOffsetY={24} label="/23 Org 3" />
              <IsoWire x1={435} y1={205} x2={610} y2={205} active labelOffsetX={-4} labelOffsetY={-32} label="Aggregate /20" />
              <IsoBox x={150} y={98} w={122} d={44} h={20} active tone="green" topText=".16.0/23" />
              <IsoBox x={150} y={175} w={122} d={44} h={20} active tone="green" topText=".20.0/23" />
              <IsoBox x={150} y={248} w={122} d={44} h={20} active tone="blue" topText=".22.0/23" />
              <IsoRouter x={415} y={192} active label="ISP" />
              <IsoBox x={642} y={175} w={112} d={46} h={26} active topText="Internet" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'DHCP (DORA)',
          metricValue: 'UDP Client :68 ↔ Server :67',
          metricTone: 'blue',
          caption: vi ? '4 bước Discover → Offer → Request → ACK cấp IP, Gateway, DNS và Subnet Mask tự động' : '4-step Discover, Offer, Request, ACK leases IP, Gateway, DNS, and Subnet Mask',
          body: (
            <g transform="translate(115, 72)">
              <rect width="530" height="240" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <line x1="115" y1="36" x2="115" y2="218" stroke="var(--iso-line)" strokeWidth="2.5" />
              <line x1="415" y1="36" x2="415" y2="218" stroke="var(--iso-line)" strokeWidth="2.5" />
              <IsoLabel x={115} y={24}>Client (:68)</IsoLabel>
              <IsoLabel x={415} y={24}>DHCP Server (:67)</IsoLabel>
              <IsoWire x1={115} y1={58} x2={415} y2={80} active label="1. Discover (255.255.255.255)" />
              <IsoWire x1={415} y1={98} x2={115} y2={120} active tone="blue" label="2. Offer (yiaddr)" />
              <IsoWire x1={115} y1={138} x2={415} y2={160} active tone="amber" label="3. Request" />
              <IsoWire x1={415} y1={178} x2={115} y2={200} active tone="green" label="4. ACK (IP + GW + DNS)" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'NAT & IPV6 TUNNEL',
        metricValue: '10.0.0.1:3345 ↔ WAN:5001',
        metricTone: 'purple',
        caption: vi ? 'NAT dùng cổng 16-bit chia sẻ 1 IP WAN cho cả LAN; IPv6 vượt qua vùng IPv4 bằng Tunneling' : 'NAT shares one WAN IP via 16-bit port mapping; IPv6 crosses IPv4 islands via Tunneling',
        body: (
          <g>
            <IsoWire x1={160} y1={205} x2={380} y2={205} active tone="blue" label="10.0.0.1:3345" />
            <IsoWire x1={380} y1={205} x2={600} y2={205} active tone="purple" labelOffsetY={-42} label="138.76.29.7:5001" />
            <IsoBox x={142} y={172} w={116} d={46} h={26} active tone="blue" device="client" topText="LAN Host" subText="10.0.0.0/24" />
            <IsoRouter x={380} y={190} active tone="purple" label="NAT Router" />
            <IsoBox x={618} y={172} w={116} d={46} h={26} active device="server" topText="WAN Srv" subText="IPv6 Tunnel OK" />
            <IsoPacket x={490} y={205} label="NAT" tone="purple" />
          </g>
        ),
      };
    }

    case 'routing-algorithms': {
      const pts: Record<string, [number, number]> = {
        u: [165, 200],
        v: [295, 78],
        x: [295, 276],
        w: [455, 118],
        y: [455, 276],
        z: [595, 200],
      };
      if (step === 0) {
        return {
          metricTitle: 'DIJKSTRA (LINK-STATE)',
          metricValue: 'u→x(1)→y(2)→z(4)',
          metricTone: 'green',
          caption: vi ? 'Đồ thị 6 nút chuẩn Kurose-Ross: mọi router biết toàn đồ thị và tính cây đường đi ngắn nhất O(n²)' : 'Classic 6-node Kurose-Ross graph: global topology yields shortest-path tree in O(n²)',
          body: (
            <g>
              <IsoWire x1={pts.u[0]} y1={pts.u[1]} x2={pts.v[0]} y2={pts.v[1]} active tone="green" label="2" />
              <IsoWire x1={pts.u[0]} y1={pts.u[1]} x2={pts.x[0]} y2={pts.x[1]} active tone="green" label="1" />
              <IsoWire x1={pts.u[0]} y1={pts.u[1]} x2={pts.w[0]} y2={pts.w[1]} label="5" />
              <IsoWire x1={pts.x[0]} y1={pts.x[1]} x2={pts.w[0]} y2={pts.w[1]} label="3" />
              <IsoWire x1={pts.v[0]} y1={pts.v[1]} x2={pts.x[0]} y2={pts.x[1]} labelOffsetY={26} label="2" />
              <IsoWire x1={pts.v[0]} y1={pts.v[1]} x2={pts.w[0]} y2={pts.w[1]} label="3" />
              <IsoWire x1={pts.x[0]} y1={pts.x[1]} x2={pts.y[0]} y2={pts.y[1]} active tone="green" label="1" />
              <IsoWire x1={pts.y[0]} y1={pts.y[1]} x2={pts.w[0]} y2={pts.w[1]} active tone="green" label="1" />
              <IsoWire x1={pts.y[0]} y1={pts.y[1]} x2={pts.z[0]} y2={pts.z[1]} active tone="green" label="2" />
              <IsoWire x1={pts.w[0]} y1={pts.w[1]} x2={pts.z[0]} y2={pts.z[1]} label="5" />
              {Object.entries(pts).map(([name, [x, y]]) => (
                <IsoRouter key={name} x={x} y={y - 10} r={24} h={14} active tone={name === 'u' ? 'accent' : 'green'} label={name} />
              ))}
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'BELLMAN-FORD (DV)',
          metricValue: 'd_x(y) = min{c(x,v)+d_v(y)}',
          metricTone: 'blue',
          caption: vi ? 'Mỗi nút chỉ trao đổi Distance Vector với các láng giềng trực tiếp khi ước lượng thay đổi' : 'Nodes exchange distance vectors solely with direct neighbors on updates',
          body: (
            <g>
              <IsoWire x1={185} y1={215} x2={380} y2={130} active tone="blue" label="c=4" />
              <IsoWire x1={380} y1={130} x2={575} y2={215} active tone="blue" labelOffsetY={-42} label="c=1" />
              <IsoWire x1={185} y1={215} x2={575} y2={215} label="c=50" />
              <IsoRouter x={185} y={205} active label="x" />
              <IsoRouter x={380} y={120} active tone="blue" label="y: DV(x)=4" />
              <IsoRouter x={575} y={205} active tone="green" label="z: DV(x)=5" />
              <IsoPacket x={478} y={172} label="DV" tone="blue" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'POISONED REVERSE',
        metricValue: 'c(x,y): 4→60 · D_z(x)=∞',
        metricTone: 'red',
        caption: vi ? 'Không có Poisoned Reverse: y↔z đếm tới vô cùng mất 44 vòng! Với Poisoned Reverse: z báo ∞ cho y' : 'Without Poisoned Reverse, y↔z bounce 44 rounds; Poisoned Reverse advertises ∞ back to y',
        body: (
          <g>
            <IsoWire x1={185} y1={215} x2={380} y2={130} active tone="red" labelOffsetX={-24} labelOffsetY={-18} label="4 → 60!" />
            <IsoWire x1={380} y1={130} x2={575} y2={215} active tone="amber" labelOffsetX={42} labelOffsetY={-22} label="z → y: D_z(x) = ∞" />
            <IsoWire x1={185} y1={215} x2={575} y2={215} active tone="green" labelOffsetY={24} label="Backup c=50" />
            <IsoRouter x={185} y={205} active label="x" />
            <IsoRouter x={380} y={120} active tone="red" label="y" />
            <IsoRouter x={575} y={205} active tone="amber" label="z (Poison)" />
          </g>
        ),
      };
    }

    case 'internet-routing-bgp': {
      if (step === 0) {
        return {
          metricTitle: 'HOT-POTATO ROUTING',
          metricValue: 'Pick Lowest Intra-AS Cost',
          caption: vi ? 'Đẩy gói tin ra khỏi AS của mình qua gateway gần nhất (chi phí nội miền nhỏ nhất)' : 'Exit your own AS via the gateway with the smallest intra-AS cost',
          body: (
            <g>
              <IsoZone x={64} y={54} w={370} h={258} tone="blue" title="AS1 (Intra-AS)" />
              <IsoZone x={470} y={54} w={224} h={258} tone="green" title="AS3" />
              <IsoWire x1={148} y1={206} x2={346} y2={140} active tone="green" labelOffsetX={-10} labelOffsetY={-22} label="Cost 201 ✓" />
              <IsoWire x1={148} y1={206} x2={346} y2={258} dashed labelOffsetY={24} label="Cost 263" />
              <IsoWire x1={346} y1={140} x2={582} y2={200} active tone="green" labelOffsetX={4} labelOffsetY={-22} label="eBGP" />
              <IsoRouter x={148} y={194} active label="1d" />
              <IsoRouter x={346} y={128} active tone="green" label="GW 1c" />
              <IsoRouter x={346} y={244} label="GW 1b" />
              <IsoBox x={582} y={172} w={116} d={46} h={24} active tone="green" topText="AS3" subText="Prefix x" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'INTRA-AS (IGP)',
          metricValue: 'RIP (15 hops) vs OSPF (Areas)',
          metricTone: 'blue',
          caption: vi ? 'RIP chạy DV trên UDP (tối đa 15 hop); OSPF chạy Link-State trên IP hỗ trợ phân cấp Area' : 'RIP uses UDP hop-count (max 15); OSPF runs Link-State over IP with hierarchical Areas',
          body: (
            <g>
              <IsoZone x={72} y={56} w={268} h={240} tone="amber" title="RIP (DV / UDP)" />
              <IsoZone x={368} y={56} w={318} h={240} tone="blue" title="OSPF (Hierarchical LS / IP)" />
              <IsoBox x={206} y={168} w={150} d={50} h={26} active tone="amber" topText="Max 15 Hops" subText="16 = ∞ · 30s UDP" />
              <IsoBox x={527} y={128} w={132} d={46} h={18} active tone="blue" topText="Area 0" subText="Backbone" />
              <IsoBox x={456} y={226} w={106} d={44} h={18} active tone="green" topText="Area 1" />
              <IsoBox x={598} y={226} w={106} d={44} h={18} active tone="green" topText="Area 2" />
            </g>
          ),
        };
      }
      return {
        metricTitle: 'BGP POLICY',
        metricValue: 'Local Pref → AS-PATH → Hop',
        metricTone: 'purple',
        caption: vi ? 'Khách hàng X không chuyển tiếp lưu lượng giữa hai nhà cung cấp B và C (Policy > Performance)' : 'Dual-homed customer X refuses to transit traffic between providers B and C',
        body: (
          <g>
            <IsoWire x1={230} y1={135} x2={530} y2={135} active tone="purple" label="Provider Peer" />
            <IsoWire x1={230} y1={135} x2={380} y2={258} active tone="green" label="B → X" />
            <IsoWire x1={530} y1={135} x2={380} y2={258} active tone="green" label="C → X" />
            <IsoBox x={230} y={100} w={122} d={42} h={24} active tone="purple" topText="Provider B" />
            <IsoBox x={530} y={100} w={122} d={42} h={24} active tone="purple" topText="Provider C" />
            <IsoBox x={380} y={228} w={144} d={44} h={26} active tone="red" topText="Customer X" subText="NO Transit B ↔ C" />
          </g>
        ),
      };
    }

    case 'link-error-detection': {
      if (step === 0) {
        return {
          metricTitle: 'NIC LINK LAYER',
          metricValue: 'Datagram → Frame (Adjacent)',
          caption: vi ? 'Card mạng NIC đóng khung datagram và vận chuyển qua từng liên kết vật lý kề nhau' : 'NIC hardware/firmware frames datagrams across each physically adjacent link',
          body: (
            <g>
              <IsoWire x1={225} y1={210} x2={535} y2={210} active labelOffsetY={-32} label="Ethernet / WiFi Frame" />
              <IsoBox x={185} y={170} w={116} d={48} h={34} active device="switch" topText="Host NIC" subText="HW + Firmware" />
              <IsoBox x={575} y={170} w={116} d={48} h={34} active tone="green" device="switch" topText="Router NIC" subText="CRC Verify" />
              <IsoPacket x={380} y={210} />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: '2D BIT PARITY',
          metricValue: 'Detect & Correct 1-Bit Error',
          metricTone: 'green',
          caption: vi ? 'Giao điểm giữa hàng sai chẵn lẻ và cột sai chẵn lẻ chỉ ra đúng tọa độ bit bị lật!' : 'Intersecting parity errors in row 2 and column 2 pinpoint and correct the flipped bit',
          body: (
            <g transform="translate(185, 84)">
              <rect width="390" height="222" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              {[
                ['1', '0', '1', '0', '0'],
                ['0', '1', '1', '0', '1'],
                ['1', '1', '0', '0', '0'],
                ['0', '1', '0', '0', '1'],
              ].map((row, r) =>
                row.map((bit, c) => {
                  const isErr = r === 1 && c === 1;
                  const isParity = r === 3 || c === 4;
                  const isFlagged = (r === 1 && c === 4) || (r === 3 && c === 1);
                  return (
                    <g key={`${r}-${c}`} transform={`translate(${42 + c * 62}, ${24 + r * 44})`}>
                      <rect
                        width="48"
                        height="34"
                        rx="7"
                        fill={isErr ? toneBg('red') : isFlagged ? toneBg('amber') : isParity ? toneBg('blue') : 'var(--surface-sunken)'}
                        stroke={isErr ? toneColor('red') : isFlagged ? toneColor('amber') : 'var(--card-line)'}
                        strokeWidth={isErr || isFlagged ? '1.8' : '1'}
                      />
                      <text x="24" y="22" textAnchor="middle" fill="var(--ink-strong)" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)">
                        {bit}
                      </text>
                    </g>
                  );
                }),
              )}
            </g>
          ),
        };
      }
      return {
        metricTitle: 'CRC MODULO-2',
        metricValue: 'D=101110, G=1001 → R=011',
        metricTone: 'purple',
        caption: vi ? 'Phép chia XOR không nhớ bảo đảm <D, R> chia hết cho G, phát hiện mọi lỗi chùm < r+1 bit' : 'Carryless XOR division guarantees <D, R> mod₂ G = 0, catching all burst errors < r+1 bits',
        body: (
          <g>
            <IsoWire x1={202} y1={205} x2={342} y2={205} active tone="purple" labelOffsetY={-24} label="D · 2³" />
            <IsoWire x1={418} y1={205} x2={560} y2={205} active tone="green" labelOffsetY={86} label="<D, R> = 101110011" />
            <IsoBox x={144} y={172} w={124} d={48} h={28} active tone="blue" topText="D: 101110" />
            <IsoBox x={380} y={168} w={132} d={50} h={32} active tone="purple" topText="÷ G (1001)" subText="XOR → R = 011" />
            <IsoBox x={616} y={172} w={124} d={48} h={28} active tone="green" topText="Rem = 0 ✓" />
          </g>
        ),
      };
    }

    case 'multiple-access-mac': {
      if (step === 0) {
        return {
          metricTitle: 'CHANNEL PARTITION',
          metricValue: 'TDMA / FDMA (No Collisions)',
          metricTone: 'blue',
          caption: vi ? 'Không bao giờ đụng độ khi tải cao, nhưng bỏ phí khe trống khi chỉ có vài nút truyền' : 'Collision-free at full load, but unused slots sit idle under light load',
          body: (
            <g transform="translate(105, 118)">
              <rect width="550" height="150" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <IsoLabel x={275} y={32}>TDMA 6-Slot Frame (Only Nodes 1, 3, 4 Active)</IsoLabel>
              {[1, 2, 3, 4, 5, 6].map((slot) => {
                const active = slot === 1 || slot === 3 || slot === 4;
                return (
                  <g key={slot} transform={`translate(${25 + (slot - 1) * 84}, 54)`}>
                    <rect width="74" height="66" rx="8" fill={active ? toneBg('blue') : 'var(--surface-sunken)'} stroke={active ? toneColor('blue') : 'var(--line)'} strokeDasharray={active ? undefined : '4 4'} />
                    <IsoLabel x={37} y={36} mono size={12}>{active ? `Node ${slot}` : 'IDLE'}</IsoLabel>
                  </g>
                );
              })}
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'ALOHA EFFICIENCY',
          metricValue: 'Slotted 37% · Pure 18%',
          metricTone: 'amber',
          caption: vi ? 'Pure ALOHA không đồng bộ có cửa sổ dễ xung đột rộng gấp đôi [t₀−1, t₀+1]' : 'Unsynchronized Pure ALOHA doubles the vulnerable collision interval, halving throughput',
          body: (
            <g transform="translate(110, 96)">
              <rect width="540" height="196" rx="14" fill="var(--surface)" stroke="var(--card-line)" strokeWidth="1.4" />
              <rect x="170" y="34" width="200" height="36" rx="7" fill={toneBg('green')} stroke={toneColor('green')} strokeWidth="1.6" />
              <IsoLabel x={270} y={57} mono size={11.5}>Frame at t₀ (Duration = 1)</IsoLabel>
              <rect x="85" y="88" width="170" height="34" rx="7" fill={toneBg('red')} stroke={toneColor('red')} />
              <rect x="285" y="88" width="170" height="34" rx="7" fill={toneBg('red')} stroke={toneColor('red')} />
              <IsoLabel x={170} y={109} mono size={11.5}>[t₀-1, t₀]</IsoLabel>
              <IsoLabel x={370} y={109} mono size={11.5}>[t₀, t₀+1]</IsoLabel>
              <IsoLabel x={270} y={162} muted size={12}>Slotted = 1/e (0.37) vs. Pure = 1/(2e) (0.18)</IsoLabel>
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'CSMA/CD BACKOFF',
          metricValue: 'K · 512 bit-times (0..2^m-1)',
          metricTone: 'red',
          caption: vi ? 'Phát hiện va chạm → hủy khung + gửi Jam Signal → lùi theo hàm mũ nhị phân' : 'Detect collision → abort + Jam Signal → wait random K × 512 bit times',
          body: (
            <g>
              <IsoWire x1={180} y1={210} x2={380} y2={210} active />
              <IsoWire x1={580} y1={210} x2={380} y2={210} active tone="blue" />
              <IsoBox x={155} y={174} w={96} d={42} h={26} active topText="Node A" subText="Backoff K·512" />
              <IsoBox x={605} y={174} w={96} d={42} h={26} active tone="blue" topText="Node B" subText="Backoff K·512" />
              <circle cx={380} cy={210} r={24} fill={toneBg('red')} stroke={toneColor('red')} strokeWidth="2" filter="url(#iso-glow)" />
              <IsoLabel x={380} y={214} mono size={11.5}>JAM!</IsoLabel>
            </g>
          ),
        };
      }
      return {
        metricTitle: 'TAKING TURNS & DOCSIS',
        metricValue: 'Polling · Token · MAP TDM',
        metricTone: 'green',
        caption: vi ? 'Polling có nút chủ; Token Ring chuyền thẻ bài; DOCSIS kết hợp FDM + MAP TDM + Minislot' : 'Polling master, Token passing ring, and DOCSIS hybrid FDM + TDM MAP cable access',
        body: (
          <g>
            <circle cx={380} cy={200} r={96} fill="none" stroke="var(--iso-line)" strokeWidth="2.5" strokeDasharray="7 6" />
            <IsoBox x={380} y={84} w={94} d={36} h={20} active tone="green" topText="Node 1" />
            <IsoBox x={495} y={182} w={94} d={36} h={20} active tone="blue" topText="Node 2" />
            <IsoBox x={380} y={272} w={94} d={36} h={20} topText="Node 3" />
            <IsoBox x={265} y={182} w={94} d={36} h={20} topText="Node 4" />
            <IsoPacket x={445} y={135} label="TOKEN" tone="green" />
          </g>
        ),
      };
    }

    case 'ethernet-arp-switches': {
      if (step === 0) {
        return {
          metricTitle: 'ARP RESOLUTION',
          metricValue: 'Broadcast FF:..:FF → Unicast',
          metricTone: 'amber',
          caption: vi ? 'ARP phân giải IP → MAC 48-bit trong cùng LAN và lưu bảng ARP soft-state TTL 20 phút' : 'ARP broadcasts FF:..:FF to resolve IP → 48-bit MAC on the same LAN (20-min TTL)',
          body: (
            <g>
              <IsoWire x1={185} y1={187} x2={415} y2={112} active tone="amber" labelOffsetY={-18} label="ARP Broadcast" />
              <IsoWire x1={185} y1={205} x2={415} y2={275} active tone="amber" />
              <IsoWire x1={425} y1={145} x2={185} y2={223} active tone="green" labelOffsetY={18} label="Unicast Reply" />
              <IsoBox x={165} y={172} w={98} d={42} h={26} active device="client" topText="Host A" subText="Needs MAC_B" />
              <IsoBox x={445} y={96} w={118} d={42} h={26} active tone="green" device="client" topText="Host B ✓" subText="1A-2F-BB-76" />
              <IsoBox x={445} y={244} w={118} d={42} h={26} device="client" topText="Host C" subText="Ignores" />
            </g>
          ),
        };
      }
      if (step === 1) {
        return {
          metricTitle: 'A → ROUTER → B',
          metricValue: 'IP Fixed · MAC Per-Hop',
          metricTone: 'blue',
          caption: vi ? 'IP nguồn/đích (A→B) giữ nguyên đầu-cuối; MAC nguồn/đích đổi mới hoàn toàn trên mỗi LAN' : 'End-to-end IP (A→B) never changes; Layer-2 MAC headers rewrite at every router hop',
          body: (
            <g>
              <IsoWire x1={136} y1={205} x2={380} y2={205} active labelOffsetY={-32} label="MAC: A→R1 | IP: A→B" />
              <IsoWire x1={380} y1={205} x2={624} y2={205} active tone="blue" labelOffsetY={-32} label="MAC: R2→B | IP: A→B" />
              <IsoBox x={118} y={172} w={102} d={46} h={26} active device="client" topText="Host A" />
              <IsoRouter x={380} y={190} active tone="purple" label="Router R" />
              <IsoBox x={642} y={172} w={102} d={46} h={26} active tone="blue" device="client" topText="Host B" />
            </g>
          ),
        };
      }
      if (step === 2) {
        return {
          metricTitle: 'ETHERNET FRAME',
          metricValue: 'Preamble | MACs | Type | CRC',
          caption: vi ? 'Khung Ethernet 802.3 chạy trên tô-pô sao (Star) qua Switch full-duplex không còn va chạm' : 'IEEE 802.3 frame over switched full-duplex star topology eliminates collisions',
          body: (
            <g transform="translate(82, 128)">
              {[
                { x: 0, w: 92, lbl: 'Preamble', sub: '8B', t: 'neutral' as AccentTone },
                { x: 98, w: 96, lbl: 'Dest MAC', sub: '6B', t: 'accent' as AccentTone },
                { x: 200, w: 96, lbl: 'Src MAC', sub: '6B', t: 'blue' as AccentTone },
                { x: 302, w: 68, lbl: 'Type', sub: '2B', t: 'purple' as AccentTone },
                { x: 376, w: 146, lbl: 'IP Payload', sub: '46–1500B', t: 'green' as AccentTone },
                { x: 528, w: 68, lbl: 'CRC', sub: '4B', t: 'amber' as AccentTone },
              ].map((f) => (
                <g key={f.lbl} transform={`translate(${f.x}, 0)`}>
                  <rect width={f.w} height="76" rx="8" fill={toneBg(f.t)} stroke={toneColor(f.t)} strokeWidth="1.5" />
                  <IsoLabel x={f.w / 2} y={34} mono size={11.5}>{f.lbl}</IsoLabel>
                  <IsoLabel x={f.w / 2} y={56} mono muted size={11.5}>{f.sub}</IsoLabel>
                </g>
              ))}
            </g>
          ),
        };
      }
      return {
        metricTitle: 'SELF-LEARNING SWITCH',
        metricValue: 'Learn Src MAC · Filter / Flood',
        metricTone: 'green',
        caption: vi ? 'Switch tự học (MAC, Port, TTL) từ khung đến: lọc nếu cùng cổng, chuyển riêng nếu biết, flood nếu chưa biết' : 'Switches learn (MAC, Port, TTL) automatically: filter same-port, forward known, flood unknown',
        body: (
          <g>
            <IsoWire x1={380} y1={194} x2={140} y2={112} active tone="green" labelOffsetX={-12} labelOffsetY={-24} label="Port 1: MAC_A" />
            <IsoWire x1={380} y1={194} x2={620} y2={112} active labelOffsetX={12} labelOffsetY={-24} label="Port 4: MAC_A'" />
            <IsoWire x1={380} y1={194} x2={140} y2={278} dashed labelOffsetY={24} label="Filtered" />
            <IsoWire x1={380} y1={194} x2={620} y2={278} dashed labelOffsetY={24} label="Isolated" />
            <IsoBox x={380} y={162} w={132} d={52} h={32} active tone="green" device="switch" topText="L2 Switch" subText="Plug-and-Play" />
            <IsoBox x={134} y={82} w={104} d={44} h={20} active tone="green" device="client" topText="Host A" />
            <IsoBox x={626} y={82} w={108} d={44} h={20} active device="client" topText="Host A'" />
            <IsoBox x={134} y={248} w={104} d={44} h={20} device="client" topText="Host B" />
            <IsoBox x={626} y={248} w={104} d={44} h={20} device="client" topText="Host C" />
          </g>
        ),
      };
    }

    case 'day-in-the-life': {
      if (step === 0) {
        return {
          metricTitle: 'DATA CENTER',
          metricValue: 'LB → Tier-1 → Tier-2 → TOR',
          metricTone: 'blue',
          caption: vi ? 'Load Balancer phân phối lưu lượng vào hệ thống switch đa đường dự phòng kết nối hàng chục nghìn rack' : 'Load Balancers front redundant Tier-1/Tier-2/TOR switch fabrics spanning massive racks',
          body: (
            <g>
              <IsoWire x1={380} y1={65} x2={255} y2={182} active tone="blue" />
              <IsoWire x1={380} y1={65} x2={505} y2={182} active tone="blue" />
              <IsoWire x1={255} y1={182} x2={185} y2={294} active tone="green" />
              <IsoWire x1={255} y1={182} x2={380} y2={294} active tone="green" />
              <IsoWire x1={505} y1={182} x2={380} y2={294} active tone="green" />
              <IsoWire x1={505} y1={182} x2={575} y2={294} active tone="green" />
              <IsoBox x={380} y={30} w={152} d={48} h={20} active device="switch" topText="Load Bal." />
              <IsoBox x={255} y={154} w={122} d={46} h={20} active tone="blue" device="switch" topText="Tier 1/2" />
              <IsoBox x={505} y={154} w={122} d={46} h={20} active tone="blue" device="switch" topText="Tier 1/2" />
              <IsoBox x={185} y={290} w={106} d={44} h={20} active tone="green" device="switch" topText="TOR 1" subText="Rack 1" />
              <IsoBox x={380} y={290} w={106} d={44} h={20} active tone="green" device="switch" topText="TOR 2" subText="Rack 2" />
              <IsoBox x={575} y={290} w={106} d={44} h={20} active tone="green" device="switch" topText="TOR 3" subText="Rack 3" />
            </g>
          ),
        };
      }
      const stages = [
        { k: '1. DHCP', sub: 'IP + GW + DNS', tone: 'amber' as AccentTone },
        { k: '2. ARP', sub: 'Router MAC', tone: 'blue' as AccentTone },
        { k: '3. DNS', sub: '64.233.169.105', tone: 'purple' as AccentTone },
        { k: '4. TCP', sub: '3-Way SYN/ACK', tone: 'accent' as AccentTone },
        { k: '5. HTTP', sub: 'GET → 200 OK', tone: 'green' as AccentTone },
      ];
      const activeUpTo = step === 1 ? 1 : step === 2 ? 2 : 4;
      return {
        metricTitle: vi ? 'TOÀN TRÌNH 5 GIAO THỨC' : '5-STAGE WEB REQUEST',
        metricValue: step === 1 ? 'DHCP → ARP Ready' : step === 2 ? 'DNS → 64.233.169.105' : 'TCP + HTTP 200 OK!',
        metricTone: step === 3 ? 'green' : 'accent',
        caption: vi ? 'Tổng hợp cả 5 chương: DHCP → ARP → DNS (OSPF/BGP) → TCP 3-Way Handshake → HTTP GET' : 'Grand 5-chapter synthesis: DHCP → ARP → DNS (OSPF/BGP) → TCP Handshake → HTTP GET',
        body: compact ? (
          <g>
            {stages.map((st, i) => (
              <g key={st.k} transform={`translate(0 ${i * 70})`}>
                {i < stages.length - 1 && (
                  <IsoWire x1={80} y1={26} x2={80} y2={86} active={i < activeUpTo} tone={st.tone} />
                )}
                <rect x="46" y="6" width="310" height="50" rx="12" fill={i <= activeUpTo ? toneBg(st.tone) : 'var(--surface)'}
                  stroke={i <= activeUpTo ? toneColor(st.tone) : 'var(--line)'} strokeWidth={i === activeUpTo ? 3 : 1} />
                <IsoLabel x={102} y={37}>{st.k}</IsoLabel>
                <IsoLabel x={252} y={37} muted>{st.sub}</IsoLabel>
              </g>
            ))}
          </g>
        ) : (
          <g>
            {stages.slice(0, -1).map((_, i) => (
              <IsoWire key={i} x1={122 + i * 128} y1={208} x2={250 + i * 128} y2={208} active={i < activeUpTo} tone={stages[i + 1].tone} />
            ))}
            {stages.map((st, i) => (
              <IsoBox
                key={st.k}
                x={122 + i * 128}
                y={172}
                w={104}
                d={44}
                h={28}
                active={i <= activeUpTo}
                tone={st.tone}
                topText={st.k}
                subText={st.sub}
              />
            ))}
            <IsoPacket x={122 + activeUpTo * 128} y={156} tone={stages[activeUpTo].tone} />
          </g>
        ),
      };
    }

    default:
      return null;
  }
}
