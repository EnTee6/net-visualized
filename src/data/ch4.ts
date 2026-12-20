import type { Lesson } from '../types/course';

export const CHAPTER_4_LESSONS: Lesson[] = [
  {
    slug: 'router-architecture',
    chapterId: 4,
    lessonNumber: 13,
    durationMin: 6,
    title: {
      vi: 'Forwarding, Routing & Kiến trúc bên trong Router',
      en: 'Forwarding, Routing & Inside a Router',
    },
    summary: {
      vi: 'Phân tách Data Plane / Control Plane, mạng VC vs Datagram, Longest Prefix Matching, 3 kiến trúc Switching Fabric và hiện tượng HOL Blocking.',
      en: 'Data vs. Control plane, Virtual Circuit vs. Datagram networks, Longest Prefix Matching, 3 switching fabrics, buffer sizing, and HOL blocking.',
    },
    objectives: [
      { vi: 'Phân biệt rõ Forwarding (Data Plane, phần cứng) và Routing (Control Plane, phần mềm)', en: 'Distinguish Forwarding (hardware data plane) from Routing (software control plane)' },
      { vi: 'Áp dụng quy tắc Longest Prefix Matching khi tra bảng chuyển tiếp IP', en: 'Apply Longest Prefix Matching in router forwarding tables' },
      { vi: 'So sánh 3 loại Switching Fabric: Memory, Bus và Crossbar / Interconnection Network', en: 'Compare Memory, Bus, and Crossbar switching fabrics' },
      { vi: 'Giải thích Output Queueing (quy tắc đệm RTT·C/√N) và Input HOL Blocking', en: 'Explain output buffer sizing (RTT·C/√N) and input Head-of-Line blocking' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Data vs Control & LPM', en: 'Planes & LPM' },
        title: { vi: 'Forwarding vs. Routing & Longest Prefix Matching', en: 'Forwarding vs. Routing & Longest Prefix Matching' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Tầng Mạng thực hiện hai chức năng: Forwarding (Data Plane — thao tác cục bộ bằng phần cứng tốc độ nano-giây đẩy gói từ cổng vào sang cổng ra) và Routing (Control Plane — thuật toán định tuyến toàn mạng lập bản đồ đường đi). Internet dùng kiến trúc Datagram (best-effort, router không lưu trạng thái cuộc gọi, độ phức tạp đẩy ra rìa mạng) thay vì Virtual Circuit (ATM/Frame Relay).',
            en: 'The Network layer splits into Forwarding (local nanosecond hardware data plane) and Routing (network-wide control plane). The Internet uses a stateless, best-effort Datagram model rather than Virtual Circuits.',
          },
          {
            vi: 'Khi một địa chỉ IP đích khớp với nhiều dòng tiền tố trong bảng chuyển tiếp, router luôn chọn mục có độ dài tiền tố khớp DÀI NHẤT (Longest Prefix Matching).',
            en: 'When a destination IP matches multiple forwarding table entries, the router always selects the entry with the longest matching prefix.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Switching Fabrics', en: 'Switching Fabrics' },
        title: { vi: 'Bên trong Router: 3 kiến trúc Switching Fabric', en: 'Inside a Router: Memory, Bus & Crossbar Fabrics' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Một router gồm 4 khối: Input Ports (tách tầng vật lý/liên kết, tra cứu phân tán "match + action"), Switching Fabric (lõi chuyển mạch), Output Ports (đệm hàng đợi, lập lịch) và Routing Processor.',
            en: 'A router consists of Input Ports (decentralized match+action lookup), Switching Fabric, Output Ports (buffering/scheduling), and Routing Processor.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Loại Switching Fabric', en: 'Fabric Type' },
              { vi: 'Cơ chế & Giới hạn', en: 'Mechanism & Bottleneck' },
            ],
            rows: [
              ['Via Memory', { vi: 'CPU chép gói qua bus bộ nhớ 2 lần — chậm, bị giới hạn bởi băng thông RAM', en: 'CPU copies packet across memory bus twice; memory bandwidth bound' }],
              ['Via Bus', { vi: 'Các cổng dùng chung 1 bus — tranh chấp bus (vd: Cisco 5600 đạt 32 Gbps)', en: 'Shared bus contention (e.g., Cisco 5600 at 32 Gbps)' }],
              ['Via Interconnection (Crossbar)', { vi: 'Ma trận chuyển mạch song song đa đường, chia cell (vd: Cisco 12000 đạt 60 Gbps)', en: 'Parallel crossbar/banyan paths, cell switching (e.g., Cisco 12000 60 Gbps)' }],
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Queueing & HOL', en: 'Queueing & HOL' },
        title: { vi: 'Hàng đợi cổng ra, Cỡ Buffer & Nghẽn đầu hàng (HOL Blocking)', en: 'Output Queueing, Buffer Sizing & HOL Blocking' },
        kind: 'problem',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Tại cổng ra, khi tốc độ gói từ fabric vượt tốc độ đường truyền C, hàng đợi hình thành. Quy tắc truyền thống RFC 3439 đặt cỡ bộ đệm = RTT · C (vd: 250 ms × 10 Gbps = 2.5 Gbit), nhưng nghiên cứu hiện đại với N luồng TCP đồng thời chỉ cần RTT · C / √N.',
            en: 'Output queueing arises when fabric delivery exceeds line rate C. RFC 3439 recommends buffer size RTT·C, while modern sizing with N TCP flows reduces it to RTT·C / √N.',
          },
          {
            vi: 'Tại cổng vào, nếu fabric chậm hơn tổng tốc độ cổng vào sẽ phát sinh Head-of-the-Line (HOL) Blocking: gói đứng đầu hàng đợi bị chặn do tranh chấp cổng ra khiến gói đứng ngay sau nó cũng bị tắc oan dù cổng ra của gói sau đang hoàn toàn rảnh!',
            en: 'At input ports, Head-of-the-Line (HOL) blocking occurs when a queued front packet contending for a busy output blocks packets behind it whose target output ports are completely idle.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Kích thước Buffer cổng ra (N luồng TCP)', en: 'Modern Router Buffer Rule' },
            expression: 'Buffer = (RTT × C) / √N',
          },
        ],
      },
    ],
  },
  {
    slug: 'ipv4-cidr-dhcp-nat',
    chapterId: 4,
    lessonNumber: 14,
    durationMin: 9,
    title: {
      vi: 'IPv4 Datagram, Phân mảnh MTU, CIDR, DHCP, NAT & IPv6',
      en: 'IPv4, Fragmentation, CIDR, DHCP, NAT, ICMP & IPv6',
    },
    summary: {
      vi: 'Cấu trúc IPv4 20 byte, bài toán phân mảnh 4000B/MTU 1500B, chia mạng con CIDR, quy trình DHCP 4 bước, bảng ánh xạ NAT, ICMP Traceroute và IPv6 Tunneling.',
      en: '20-byte IPv4 header, 4000B/MTU 1500B fragmentation math, CIDR aggregation, 4-step DHCP, NAT translation, ICMP Traceroute, and IPv6 tunneling.',
    },
    objectives: [
      { vi: 'Tính toán chính xác kích thước, cờ MF và Fragment Offset (đơn vị 8 byte) khi phân mảnh IPv4', en: 'Calculate exact fragment length, MF flag, and 8-byte Offset for IPv4 fragmentation' },
      { vi: 'Xác định số subnet, viết địa chỉ CIDR và hiểu gộp tuyến (route aggregation)', en: 'Identify subnets, CIDR notation, and hierarchical route aggregation' },
      { vi: 'Nắm 4 bước DHCP (DORA) trên UDP 68↔67 và cơ chế ánh xạ cổng của NAT', en: 'Trace 4-step DHCP (DORA) and NAT WAN/LAN port translation' },
      { vi: 'Hiểu ICMP (Ping/Traceroute) và cải tiến của IPv6 (header cố định 40B, Tunneling)', en: 'Understand ICMP (Ping/Traceroute) and IPv6 improvements + tunneling' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'IPv4 & Phân mảnh MTU', en: 'IPv4 & Fragmentation' },
        title: { vi: 'IPv4 Header 20 byte & Bài toán Phân mảnh MTU', en: '20-Byte IPv4 Header & MTU Fragmentation' },
        kind: 'example',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'IPv4 header chuẩn dài 20 byte (gộp với TCP 20 byte = 40 byte overhead), gồm Version, Total Length, 16-bit ID, Flags (MF), Fragment Offset (13-bit, tính theo đơn vị 8 byte), TTL (giảm 1 qua mỗi router), Upper-layer Protocol, Header Checksum, Src/Dest IP 32-bit.',
            en: 'The 20-byte IPv4 header includes ID, MF flag, 13-bit Fragment Offset (in 8-byte blocks), TTL, Protocol, Checksum, and 32-bit Src/Dest IPs. Fragmentation happens at routers when size > MTU; reassembly happens ONLY at the final destination.',
          },
          {
            vi: 'Ví dụ chuẩn (Slide 4-31): gói 4000 byte (20B header + 3980B data) đi qua link MTU = 1500B (tối đa 1480B payload chia hết cho 8) → tách làm 3 mảnh, lắp ráp lại CHỈ tại máy đích cuối cùng.',
            en: 'Slide 4-31 example: a 4000B datagram (20B hdr + 3980B data) crossing a 1500B MTU link (max 1480B payload) splits into 3 fragments reassembled solely at the destination host.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Mảnh', en: 'Fragment' },
              { vi: 'Total Length', en: 'Length' },
              { vi: 'ID', en: 'ID' },
              { vi: 'MF Flag', en: 'Fragflag' },
              { vi: 'Offset (÷ 8)', en: 'Offset (÷ 8)' },
            ],
            rows: [
              ['Frag 1', '1500 (20 + 1480)', 'x', '1', '0'],
              ['Frag 2', '1500 (20 + 1480)', 'x', '1', '185 (1480 / 8)'],
              ['Frag 3', '1040 (20 + 1020)', 'x', '0', '370 (2960 / 8)'],
            ],
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Subnet & CIDR', en: 'Subnets & CIDR' },
        title: { vi: 'Mạng con (Subnet), CIDR & Gộp tuyến phân cấp', en: 'Subnets, CIDR & Route Aggregation' },
        kind: 'concept',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Mỗi giao diện (interface) của host/router có một IP 32-bit gồm phần subnet và phần host. Mẹo đếm subnet (Slide 4-36): ngắt toàn bộ giao diện khỏi host và router — mỗi "hòn đảo" độc lập thu được là đúng 1 subnet (cả mạng LAN lẫn liên kết điểm-điểm giữa 2 router!).',
            en: 'Every host/router interface has a 32-bit IP. Subnet recipe: detach every interface from its host/router—each isolated island is a subnet (including point-to-point router links!).',
          },
          {
            vi: 'CIDR (a.b.c.d/x) cho phép độ dài tiền tố subnet x linh hoạt, giúp ISP gộp nhiều tổ chức vào một tuyến duy nhất ("Send me anything matching 200.23.16.0/20") — và nếu một tổ chức chuyển sang ISP khác, Longest Prefix Matching tự động định tuyến chính xác tuyến cụ thể hơn (/23).',
            en: 'CIDR (a.b.c.d/x) enables arbitrary prefix lengths and hierarchical route aggregation, while Longest Prefix Matching seamlessly handles multi-homed or migrated orgs.',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'DHCP 4 bước (DORA)', en: 'DHCP (DORA)' },
        title: { vi: 'Cấp phát IP tự động với DHCP (UDP 68 ↔ 67)', en: 'Plug-and-Play Addressing via DHCP (DORA)' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'DHCP cấp động không chỉ địa chỉ IP mà cả địa chỉ First-hop Router (default gateway), tên/IP của DNS server và Subnet Mask qua 4 thông điệp UDP (client port 68, server port 67): Discover → Offer → Request → ACK.',
            en: 'DHCP dynamically delivers an IP address, first-hop router IP, DNS server IP, and subnet mask via 4 UDP steps (ports 68 ↔ 67): Discover, Offer, Request, ACK.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: '1. DHCP Discover (Broadcast)', en: '1. DHCP Discover' }, detail: { vi: 'src 0.0.0.0:68 → dest 255.255.255.255:67 tìm DHCP server.', en: 'src 0.0.0.0:68 → dest 255.255.255.255:67.' } },
              { title: { vi: '2. DHCP Offer', en: '2. DHCP Offer' }, detail: { vi: 'Server đề xuất yiaddr kèm thời hạn thuê (lifetime).', en: 'Server offers yiaddr and lease lifetime.' } },
              { title: { vi: '3. DHCP Request', en: '3. DHCP Request' }, detail: { vi: 'Client xác nhận chọn địa chỉ được đề nghị.', en: 'Client requests the offered IP address.' } },
              { title: { vi: '4. DHCP ACK', en: '4. DHCP ACK' }, detail: { vi: 'Server chốt cấp phát cùng Gateway IP, DNS IP & Mask.', en: 'Server confirms lease with gateway, DNS, and mask.' } },
            ],
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'NAT, ICMP & IPv6', en: 'NAT, ICMP & IPv6' },
        title: { vi: 'NAT, ICMP (Traceroute) & Chuyển đổi sang IPv6', en: 'NAT, ICMP Traceroute & IPv6 Tunneling' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'NAT cho phép cả mạng nội bộ (vd 10.0.0.0/24) dùng chung 1 IP công cộng duy nhất nhờ bảng ánh xạ cổng 16-bit (tối đa ~60,000 kết nối). Để xuyên NAT (NAT traversal) cho server/P2P, người ta dùng cấu hình tĩnh Port Forwarding, UPnP IGD hoặc Relaying (như Skype).',
            en: 'NAT maps an entire private LAN onto one public WAN IP using 16-bit ports (~60,000 sessions). NAT traversal uses static port forwarding, UPnP IGD, or relaying.',
          },
          {
            vi: 'ICMP báo lỗi và điều khiển: Ping dùng Type 8/0 & 0/0; Traceroute gửi gói UDP với TTL = 1, 2, 3… tới cổng lạ — mỗi router drop trả ICMP Type 11 Code 0 (TTL expired), còn đích cuối trả Type 3 Code 3 (Port unreachable). IPv6 giải quyết cạn kiệt địa chỉ bằng 128-bit IP, header cố định 40 byte, KHÔNG phân mảnh tại router, KHÔNG header checksum, và vượt qua vùng IPv4 bằng kỹ thuật Tunneling (đóng gói IPv6 bên trong payload IPv4).',
            en: 'ICMP powers Ping (Type 8/0) and Traceroute (UDP probes with incrementing TTL trigger Type 11/0 at routers and Type 3/3 at the destination). IPv6 brings 128-bit addresses, fixed 40B headers, no router fragmentation, no checksum, and IPv4-compatible Tunneling.',
          },
        ],
      },
    ],
  },
  {
    slug: 'routing-algorithms',
    chapterId: 4,
    lessonNumber: 15,
    durationMin: 8,
    title: {
      vi: 'Thuật toán Định tuyến: Link-State (Dijkstra) vs. Distance-Vector',
      en: 'Routing Algorithms: Link-State (Dijkstra) vs. Distance-Vector',
    },
    summary: {
      vi: 'So sánh định tuyến toàn cục Link-State (Dijkstra, độ phức tạp, dao động tuyến) với định tuyến phân tán Distance-Vector (Bellman-Ford, Count-to-infinity và Poisoned Reverse).',
      en: 'Global Link-State (Dijkstra, complexity, oscillations) vs. decentralized Distance-Vector (Bellman-Ford, count-to-infinity, and poisoned reverse).',
    },
    objectives: [
      { vi: 'Chạy tay từng bước thuật toán Dijkstra trên đồ thị mạng và tính độ phức tạp O(n²)', en: 'Execute Dijkstra’s algorithm step by step and state its O(n²) complexity' },
      { vi: 'Áp dụng phương trình Bellman-Ford trong định tuyến phân tán Distance-Vector', en: 'Apply the Bellman-Ford equation in Distance-Vector routing' },
      { vi: 'Phân biệt "Tin tốt lan nhanh" vs "Tin xấu lan chậm" (Count-to-Infinity)', en: 'Explain "good news travels fast" vs. count-to-infinity ("bad news travels slow")' },
      { vi: 'Hiểu cơ chế Poisoned Reverse và giới hạn không phá được vòng lặp ≥ 3 nút', en: 'Explain Poisoned Reverse and why it fails on loops of ≥ 3 nodes' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Link-State (Dijkstra)', en: 'Dijkstra (LS)' },
        title: { vi: 'Định tuyến Link-State: Thuật toán Dijkstra', en: 'Link-State Routing: Dijkstra’s Algorithm' },
        kind: 'how',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Trong Link-State, mọi nút phát tán (link-state broadcast) chi phí các liên kết kề nhau để mọi router đều có bản đồ đồ thị G = (N, E) toàn cục giống hệt nhau. Sau đó mỗi nút tự chạy Dijkstra: mỗi vòng chọn nút w chưa chốt có D(w) nhỏ nhất đưa vào tập N\', rồi cập nhật các láng giềng D(v) = min(D(v), D(w) + c(w,v)).',
            en: 'In Link-State, every node floods its link costs so all routers hold identical global topology G = (N, E). Each node runs Dijkstra: pick unvisited w with min D(w), add to N’, and relax neighbors D(v) = min(D(v), D(w) + c(w,v)).',
          },
          {
            vi: 'Độ phức tạp tính toán là O(n²) (hoặc O(n log n) với heap) và tốn O(nE) thông điệp quảng bá. Một nhược điểm đáng chú ý là hiện tượng dao động tuyến (oscillations) khi chi phí đường truyền phụ thuộc vào lưu lượng đang chạy trên nó.',
            en: 'Computation is O(n²) (O(n log n) with a heap) with O(nE) broadcast messages. Traffic-dependent link costs can induce route oscillations.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Distance-Vector (BF)', en: 'Bellman-Ford (DV)' },
        title: { vi: 'Định tuyến Distance-Vector: Phương trình Bellman-Ford', en: 'Distance-Vector: Decentralized Bellman-Ford' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Distance-Vector là thuật toán phân tán, lặp và bất đồng bộ: mỗi nút CHỈ biết chi phí tới các láng giềng trực tiếp và chỉ gửi vector khoảng cách cho láng giềng mỗi khi ước lượng của chính mình thay đổi.',
            en: 'Distance-Vector is decentralized, iterative, and asynchronous: each node knows only costs to direct neighbors and exchanges distance vectors with neighbors whenever its own estimates change.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Phương trình Bellman-Ford', en: 'Bellman-Ford Equation' },
            expression: 'd_x(y) = min_v { c(x, v) + d_v(y) }',
            note: {
              vi: 'Nút x thử đi qua mọi láng giềng v để tìm tổng chi phí nhỏ nhất tới đích y.',
              en: 'Node x minimizes over all direct neighbors v to reach destination y.',
            },
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Count-to-Infinity', en: 'Count-to-Infinity' },
        title: { vi: 'Tin tốt lan nhanh, Tin xấu lan chậm & Poisoned Reverse', en: 'Count-to-Infinity & Poisoned Reverse' },
        kind: 'problem',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Khi chi phí liên kết giảm (vd c(x,y) giảm từ 4 xuống 1), tin tốt lan cực nhanh chỉ trong vài vòng. Nhưng khi chi phí tăng vọt (vd c(x,y) tăng từ 4 lên 60 trong Slide 4-89), y và z liên tục tin vào tuyến cũ của nhau tạo vòng lặp định tuyến mất tới 44 vòng lặp mới hội tụ — đó là bài toán Count-to-Infinity!',
            en: 'When a link cost drops (4 → 1), good news converges in a few steps. When a cost spikes (4 → 60 in Slide 4-89), y and z bounce outdated routes back and forth for 44 iterations—the Count-to-Infinity problem!',
          },
          {
            vi: 'Poisoned Reverse khắc phục vòng lặp 2 nút: nếu z định tuyến tới x thông qua y, z sẽ nói dối với y rằng khoảng cách của mình tới x là ∞ (D_z(x) = ∞). Lưu ý: Poisoned Reverse KHÔNG giải quyết hoàn toàn các vòng lặp gồm từ 3 nút trở lên.',
            en: 'Poisoned Reverse breaks 2-node loops: if z routes to x via y, z advertises D_z(x) = ∞ back to y. However, it cannot prevent loops involving 3 or more nodes.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Tiêu chí', en: 'Metric' },
              { vi: 'Link-State (LS)', en: 'Link-State (LS)' },
              { vi: 'Distance-Vector (DV)', en: 'Distance-Vector (DV)' },
            ],
            rows: [
              [{ vi: 'Độ phức tạp thông điệp', en: 'Messages' }, { vi: 'O(nE) toàn mạng', en: 'O(nE) network-wide' }, { vi: 'Chỉ trao đổi với láng giềng', en: 'Neighbors only' }],
              [{ vi: 'Tốc độ hội tụ', en: 'Convergence' }, { vi: 'Nhanh O(n²), có thể dao động', en: 'Fast O(n²), possible oscillations' }, { vi: 'Biến thiên, dễ lặp / count-to-infinity', en: 'Variable, routing loops / count-to-infinity' }],
              [{ vi: 'Độ bền khi router lỗi', en: 'Robustness' }, { vi: 'Lỗi cục bộ, ít lan truyền', en: 'Localized impact' }, { vi: 'Chi phí sai lan khắp toàn mạng', en: 'Bad route cost propagates network-wide' }],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'internet-routing-bgp',
    chapterId: 4,
    lessonNumber: 16,
    durationMin: 7,
    title: {
      vi: 'Định tuyến Internet: AS, RIP, OSPF & BGP',
      en: 'Internet Routing: Autonomous Systems, RIP, OSPF & BGP',
    },
    summary: {
      vi: 'Phân cấp Autonomous System (AS), Hot-potato routing, định tuyến nội miền RIP & OSPF và giao thức liên miền BGP cùng chính sách định tuyến.',
      en: 'Autonomous Systems, Hot-potato routing, Intra-AS RIP & OSPF, and Inter-AS BGP path-vector routing & transit policies.',
    },
    objectives: [
      { vi: 'Giải thích vai trò của Autonomous Systems (AS) và kỹ thuật Hot-potato routing', en: 'Explain Autonomous Systems (AS) and Hot-potato routing' },
      { vi: 'So sánh định tuyến nội miền RIP (DV, max 15 hops, UDP) và OSPF (LS, IP, phân cấp Area)', en: 'Compare Intra-AS RIP (DV, 15 hops, UDP) vs. OSPF (LS, IP, hierarchical areas)' },
      { vi: 'Phân biệt eBGP / iBGP, thuộc tính AS-PATH / NEXT-HOP và 4 thứ tự ưu tiên chọn tuyến BGP', en: 'Explain eBGP/iBGP, AS-PATH/NEXT-HOP attributes, and BGP route selection priority' },
      { vi: 'Phân tích chính sách định tuyến BGP (không quá cảnh lưu lượng giữa hai nhà cung cấp)', en: 'Analyze BGP routing policies (customer vs. provider transit rules)' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'AS & Hot-Potato', en: 'AS & Hot-Potato' },
        title: { vi: 'Định tuyến phân cấp (AS) & Hot-Potato Routing', en: 'Autonomous Systems (AS) & Hot-Potato Routing' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Hàng tỷ thiết bị khiến mạng phẳng không thể mở rộng, đồng thời mỗi tổ chức muốn tự chủ quản trị. Vì vậy các router được gom thành các Hệ tự trị (Autonomous Systems — AS). Các router trong cùng AS chạy giao thức nội miền (Intra-AS / IGP); các gateway router ở biên AS chạy giao thức liên miền (Inter-AS).',
            en: 'For scale and administrative autonomy, routers are grouped into Autonomous Systems (AS). Internal routers run an Intra-AS protocol (IGP), while border gateways run an Inter-AS protocol.',
          },
          {
            vi: 'Khi một tiền tố đích bên ngoài có thể đi qua nhiều gateway khác nhau của AS mình, router áp dụng Hot-potato routing ("đẩy củ khoai nóng nhanh nhất"): chọn gateway có chi phí nội miền NHỎ NHẤT để tống gói tin ra khỏi mạng mình nhanh nhất có thể!',
            en: 'When an external prefix is reachable via multiple gateways, Hot-potato routing picks the gateway with the lowest intra-AS cost—getting the packet out of its own network as fast as possible.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'RIP vs OSPF', en: 'RIP vs OSPF' },
        title: { vi: 'Định tuyến Nội miền (Intra-AS): RIP vs. OSPF', en: 'Intra-AS Routing: RIP vs. OSPF' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'RIP dùng Distance-Vector với độ đo là số bước nhảy (hop count: tối đa 15, giá trị 16 = vô cùng). Router gửi quảng bá mỗi 30 giây (tối đa 25 subnet) qua UDP (tiến trình routed); nếu 180 giây không thấy phản hồi thì coi liên kết đã chết, có dùng poisoned reverse.',
            en: 'RIP uses Distance-Vector with hop-count metric (max 15; 16 = ∞), advertising up to 25 subnets every 30 s over UDP; 180 s silence marks a link dead (uses poisoned reverse).',
          },
          {
            vi: 'OSPF dùng Link-State (Dijkstra) chạy trực tiếp trên IP (không qua TCP/UDP), quảng bá toàn AS. Ưu điểm vượt trội: xác thực bảo mật, hỗ trợ nhiều đường chi phí bằng nhau (ECMP), độ đo theo ToS, multicast MOSPF và OSPF phân cấp 2 tầng (Local Areas + Backbone Area) qua các Area Border Router.',
            en: 'OSPF uses Link-State (Dijkstra) flooded directly over IP across the AS, supporting authentication, equal-cost multipath, ToS metrics, multicast, and two-level hierarchical areas (local areas + backbone).',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'BGP & Chính sách', en: 'BGP & Policy' },
        title: { vi: 'BGP — "Keo dán của Internet" & Chính sách Định tuyến', en: 'BGP ("Glue of the Internet") & Routing Policy' },
        kind: 'depth',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'BGP là giao thức Path-Vector chạy trên kết nối TCP bán bền vững (gồm 4 thông điệp OPEN, UPDATE, KEEPALIVE, NOTIFICATION). eBGP lấy thông tin tiền tố từ AS láng giềng; iBGP lan truyền thông tin đó tới mọi router nội bộ. Mỗi tuyến gồm Prefix + thuộc tính AS-PATH (tránh vòng lặp) và NEXT-HOP.',
            en: 'BGP is a path-vector protocol over semi-permanent TCP connections (OPEN, UPDATE, KEEPALIVE, NOTIFICATION). eBGP exchanges reachability between ASes; iBGP propagates it internally with AS-PATH and NEXT-HOP attributes.',
          },
          {
            vi: 'Khác với Intra-AS chỉ tập trung hiệu năng, Inter-AS bị chi phối bởi CHÍNH SÁCH (Policy): ví dụ mạng khách hàng dual-homed X không quảng bá tuyến đi qua mình giữa hai nhà cung cấp B và C (không làm trạm quá cảnh miễn phí); nhà cung cấp B chỉ định tuyến lưu lượng đi/đến khách hàng của mình.',
            en: 'Unlike performance-focused Intra-AS protocols, Inter-AS BGP is dominated by Policy: dual-homed customer X refuses to transit traffic between providers B and C, and providers only route traffic to/from their paying customers.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: 'Ưu tiên 1: Local Preference', en: '1. Local Preference' }, detail: { vi: 'Quyết định theo chính sách quản trị/kinh tế của AS.', en: 'Policy-driven preference value set by AS admins.' } },
              { title: { vi: 'Ưu tiên 2: AS-PATH ngắn nhất', en: '2. Shortest AS-PATH' }, detail: { vi: 'Đi qua ít AS trung gian nhất.', en: 'Fewest traversed Autonomous Systems.' } },
              { title: { vi: 'Ưu tiên 3: NEXT-HOP gần nhất', en: '3. Closest NEXT-HOP' }, detail: { vi: 'Áp dụng Hot-potato routing trong nội miền.', en: 'Hot-potato intra-AS routing to exit gateway.' } },
              { title: { vi: 'Ưu tiên 4: Tiêu chí phụ (Router ID)', en: '4. Additional criteria' }, detail: { vi: 'Phá hòa bằng BGP Router ID nhỏ nhất.', en: 'Tie-breaker via lowest BGP Router ID.' } },
            ],
          },
        ],
      },
    ],
  },
];
