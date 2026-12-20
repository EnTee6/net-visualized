import type { Lesson } from '../types/course';

export const CHAPTER_5_LESSONS: Lesson[] = [
  {
    slug: 'link-error-detection',
    chapterId: 5,
    lessonNumber: 17,
    durationMin: 6,
    title: {
      vi: 'Dịch vụ Tầng Liên kết, Parity & Mã kiểm tra CRC',
      en: 'Link Layer Services, Parity & CRC Error Detection',
    },
    summary: {
      vi: 'Vai trò card mạng NIC truyền frame giữa 2 nút kề vật lý, Parity 1D/2D phát hiện & sửa lỗi 1 bit, và phép chia modulo-2 XOR của CRC.',
      en: 'NIC-implemented framing across adjacent links, 1D/2D parity error detection & correction, and CRC modulo-2 XOR polynomial division.',
    },
    objectives: [
      { vi: 'Phân biệt trách nhiệm tầng Liên kết (chuyển frame giữa 2 nút kề) và vị trí cài đặt trên NIC', en: 'Explain Link Layer adjacent-node delivery and NIC hardware/firmware implementation' },
      { vi: 'Phân biệt Parity 1D (chỉ phát hiện lỗi lẻ) và Parity 2D (phát hiện & sửa lỗi 1 bit)', en: 'Compare 1D parity (detect) vs. 2D parity (detect and correct single-bit errors)' },
      { vi: 'Tính chính xác phần dư R bằng phép chia đa thức modulo-2 (XOR) trong CRC', en: 'Compute CRC remainder R via modulo-2 XOR division' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Dịch vụ & NIC', en: 'Services & NIC' },
        title: { vi: 'Truyền Frame giữa hai nút kề & Card mạng (NIC)', en: 'Adjacent-Node Framing & Network Interface Cards' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Giống hành trình du lịch Princeton → Lausanne đi qua nhiều chặng phương tiện khác nhau (limo, máy bay, tàu hỏa), tầng Liên kết chịu trách nhiệm đóng gói datagram thành Frame và chuyển qua TỪNG chặng liên kết vật lý kề nhau (Ethernet, WiFi, PPP).',
            en: 'Like traveling Princeton → Lausanne across distinct transport legs (limo, plane, train), the Link Layer encapsulates datagrams into Frames and delivers them across each single physical hop.',
          },
          {
            vi: 'Dịch vụ tầng Liên kết gồm: đóng khung (framing) & địa chỉ MAC, truyền tin cậy (dùng nhiều trên vô tuyến hay lỗi, ít dùng trên cáp quang), kiểm soát luồng, phát hiện/sửa lỗi và chế độ half/full-duplex. Tầng này được cài đặt trực tiếp trong phần cứng/firmware của card mạng (NIC).',
            en: 'Link services include framing, MAC addressing, reliable delivery (mostly on lossy wireless links), flow control, error detection/correction, and half/full-duplex—implemented on the NIC adapter.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Parity 1D & 2D', en: '1D & 2D Parity' },
        title: { vi: 'Kiểm tra chẵn lẻ: Parity 1 chiều & Sửa lỗi bằng Parity 2 chiều', en: 'Single-Bit Parity & 2D Parity Correction' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Single-bit parity thêm 1 bit chẵn lẻ giúp phát hiện mọi lỗi lẻ (1, 3, 5… bit bị đảo) nhưng bó tay trước lỗi chẵn (2 bit đảo) và không biết vị trí bit lỗi để sửa.',
            en: 'Single-bit parity detects any odd number of bit flips but misses even-bit errors and cannot pinpoint the corrupted bit.',
          },
          {
            vi: 'Two-dimensional (2D) bit parity sắp dữ liệu thành ma trận hàng × cột và thêm bit chẵn lẻ cho từng hàng lẫn từng cột: khi 1 bit bị lật, giao điểm giữa hàng sai và cột sai chỉ ra ĐÚNG vị trí bit lỗi để tự sửa ngay mà không cần gửi lại!',
            en: '2D bit parity arranges data into rows and columns with row/column parity bits: a single flipped bit trips exactly one row and one column, pinpointing and correcting it immediately.',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Mã vòng CRC', en: 'CRC Modulo-2' },
        title: { vi: 'CRC (Cyclic Redundancy Check): Chia XOR mạnh mẽ cho Ethernet/WiFi', en: 'CRC: Modulo-2 XOR Error Detection' },
        kind: 'depth',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Với chuỗi dữ liệu D (d bit) và đa thức sinh G (r+1 bit), bên gửi dịch trái D thêm r số 0 (D·2ʳ) rồi chia modulo-2 (dùng phép XOR, không có nhớ/mượn) cho G để lấy phần dư r-bit R. Khung truyền đi <D, R> chắc chắn chia hết cho G; bên nhận chỉ cần chia lại cho G — nếu dư khác 0 là có lỗi! CRC phát hiện được mọi lỗi chùm (burst error) ngắn hơn r+1 bit.',
            en: 'Given d-bit data D and (r+1)-bit generator G, the sender computes the r-bit remainder R = (D·2ʳ) mod₂ G using carryless XOR division. The transmitted frame <D, R> is divisible by G and catches all burst errors shorter than r+1 bits.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Phép tính phần dư CRC', en: 'CRC Remainder Formula' },
            expression: 'R = remainder_XOR [ (D · 2^r) / G ]   ⇒   <D, R> mod₂ G = 0',
          },
          {
            type: 'callout',
            variant: 'warning',
            label: { vi: 'Lưu ý lỗi in kinh điển trên Slide 5-15!', en: 'Famous Slide 5-15 Textbook Typo!' },
            text: {
              vi: 'Với D = 101110, G = 1001 (r = 3), phép chia XOR đúng 101110000 ÷ 1001 cho phần dư chuẩn 3-bit là R = 011 (slide gốc in nhầm 1010 XOR 1001 = 010 nên ra 1000!). Bạn có thể kiểm chứng từng bước ngay ở Phòng Lab → CRC!',
              en: 'For D = 101110 and G = 1001 (r = 3), exact XOR division yields 3-bit remainder R = 011 (the classic slide print had a typo writing 1010 XOR 1001 = 010). Verify every step in Playground → CRC!',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'multiple-access-mac',
    chapterId: 5,
    lessonNumber: 18,
    durationMin: 7,
    title: {
      vi: 'Giao thức Đa truy cập (ALOHA, CSMA/CD, Taking Turns)',
      en: 'Multiple Access Protocols (ALOHA, CSMA/CD, Taking Turns)',
    },
    summary: {
      vi: '3 nhóm giao thức MAC trên kênh quảng bá: Chia kênh (TDMA/FDMA), Truy cập ngẫu nhiên (Slotted/Pure ALOHA, CSMA/CD backoff) và Luân phiên (Polling/Token, DOCSIS).',
      en: 'Three MAC taxonomy classes: Channel Partitioning (TDMA/FDMA), Random Access (Slotted/Pure ALOHA, CSMA/CD), and Taking Turns (Polling, Token, DOCSIS).',
    },
    objectives: [
      { vi: 'Phân loại 3 nhóm giao thức đa truy cập (Channel Partitioning, Random Access, Taking Turns)', en: 'Classify the 3 MAC families: Partitioning, Random Access, and Taking Turns' },
      { vi: 'So sánh hiệu suất cực đại của Slotted ALOHA (1/e ≈ 37%) và Pure ALOHA (1/2e ≈ 18%)', en: 'Compare maximum efficiency of Slotted ALOHA (37%) vs. Pure ALOHA (18%)' },
      { vi: 'Nắm cơ chế CSMA/CD (Jam signal + Binary Exponential Backoff) và công thức hiệu suất', en: 'Explain CSMA/CD jam signal, binary exponential backoff, and efficiency' },
      { vi: 'Hiểu vì sao WiFi không dùng CSMA/CD mà dùng CSMA/CA và cơ chế DOCSIS trên HFC', en: 'Explain why wireless uses CSMA/CA instead of CD and how DOCSIS works' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'TDMA & FDMA', en: 'TDMA & FDMA' },
        title: { vi: 'Kênh quảng bá & Nhóm Chia kênh (TDMA / FDMA)', en: 'Broadcast Links & Channel Partitioning' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Khi ≥ 2 nút cùng phát trên kênh quảng bá (shared broadcast link), tín hiệu chồng chéo gây xung đột (collision). Giao thức đa truy cập lý tưởng cho kênh tốc độ R phải phi tập trung, đơn giản, cho 1 nút đạt trọn R và M nút đạt R/M.',
            en: 'Simultaneous transmissions on a shared broadcast medium collide. An ideal decentralized MAC gives 1 active node full rate R and M active nodes R/M.',
          },
          {
            vi: 'Nhóm chia kênh (TDMA chia khe thời gian cố định; FDMA chia băng tần cố định) không bao giờ xung đột và rất công bằng khi tải cao, nhưng lãng phí khe/băng tần trống khi chỉ có ít nút truyền (tải thấp).',
            en: 'Channel partitioning (TDMA fixed time slots, FDMA fixed frequency bands) eliminates collisions at high load, but wastes unused slots/bands under light load.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Slotted vs Pure ALOHA', en: 'ALOHA 37% vs 18%' },
        title: { vi: 'Truy cập ngẫu nhiên: Slotted ALOHA (37%) vs. Pure ALOHA (18%)', en: 'Random Access: Slotted ALOHA vs. Pure ALOHA' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Slotted ALOHA đồng bộ thời gian theo các khe bằng đúng 1 frame: nếu xung đột, nút phát lại ở các khe sau với xác suất p. Hiệu suất cực đại hội tụ về 1/e ≈ 0.37 (37%).',
            en: 'Slotted ALOHA synchronizes transmissions to equal frame slots with retransmit probability p, achieving max efficiency 1/e ≈ 0.37 (37%).',
          },
          {
            vi: 'Pure (unslotted) ALOHA không đồng bộ — phát ngay khi có frame. Khoảng thời gian dễ bị đụng độ (vulnerable period) tăng gấp đôi lên 2 lần thời gian khung [t₀−1, t₀+1], kéo hiệu suất cực đại giảm một nửa còn 1/(2e) ≈ 0.18 (18%)!',
            en: 'Pure (unslotted) ALOHA transmits immediately without sync, doubling the vulnerable collision window to [t₀−1, t₀+1] and halving max efficiency to 1/(2e) ≈ 0.18 (18%).',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Hiệu suất cực đại ALOHA', en: 'Max ALOHA Efficiency' },
            expression: 'Slotted ALOHA = 1/e ≈ 37%   |   Pure ALOHA = 1/(2e) ≈ 18%',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'CSMA/CD Backoff', en: 'CSMA/CD' },
        title: { vi: 'CSMA/CD (Ethernet): Nghe trước khi nói, Jam Signal & Exponential Backoff', en: 'CSMA/CD: Collision Detection & Binary Backoff' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'CSMA lắng nghe đường truyền rảnh trước khi phát, nhưng xung đột vẫn có thể xảy ra do trễ lan truyền t_prop. CSMA/CD (Ethernet) phát hiện xung đột ngay khi đang phát, lập tức hủy frame, phát tín hiệu Jam rồi lùi theo hàm mũ nhị phân (Binary Exponential Backoff): sau lần đụng thứ m, chọn ngẫu nhiên K ∈ {0, 1, …, 2ᵐ − 1} và chờ K × 512 bit-time.',
            en: 'CSMA listens before talking, though propagation delay still allows collisions. CSMA/CD aborts immediately upon collision, sends a Jam signal, and applies Binary Exponential Backoff: after collision m, wait K × 512 bit times for random K ∈ {0..2ᵐ−1}.',
          },
          {
            vi: 'Trong mạng không dây (WiFi 802.11), tín hiệu phát tại chỗ quá mạnh làm át tín hiệu thu nên rất khó dò xung đột khi đang phát — vì thế WiFi dùng CSMA/CA (Collision Avoidance).',
            en: 'In wireless (802.11), strong local transmission drowns out received signals, making collision detection impractical—so WiFi uses CSMA/CA instead.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Hiệu suất CSMA/CD', en: 'CSMA/CD Efficiency' },
            expression: 'Efficiency = 1 / (1 + 5 · t_prop / t_trans)',
            note: {
              vi: 'Tiệm cận 100% khi t_prop → 0 hoặc frame đủ dài (t_trans lớn).',
              en: 'Approaches 1 as propagation delay shrinks or frame transmission time grows.',
            },
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Taking Turns & DOCSIS', en: 'Taking Turns' },
        title: { vi: 'Nhóm Luân phiên (Polling / Token Passing) & Cáp DOCSIS', en: 'Taking Turns (Polling / Token) & DOCSIS Cable' },
        kind: 'tradeoff',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Nhóm luân phiên tìm cách kết hợp ưu điểm cả hai thế giới: Polling dùng nút chủ (master) mời từng nút con phát (dễ nghẽn ở master & điểm lỗi đơn SPOF); Token Passing chuyền thẻ bài điều khiển vòng quanh (Bluetooth, FDDI, Token Ring — nếu mất thẻ bài sẽ tê liệt cả vòng).',
            en: 'Taking-turns protocols balance load: Polling has a master invite slaves (polling overhead + master SPOF); Token Passing rotates a control token (token overhead + token-loss SPOF).',
          },
          {
            vi: 'Mạng cáp DOCSIS (HFC) là sự kết hợp thực tế tuyệt vời: FDM tách kênh tải xuống (40 Mbps quảng bá) và tải lên (30 Mbps); trên kênh tải lên, CMTS phát khung MAP chia khe TDM cho các modem, còn các modem dùng truy cập ngẫu nhiên (binary backoff) ở các minislot để xin cấp khe!',
            en: 'DOCSIS cable networks combine FDM downstream/upstream channels with upstream TDM slots granted via downstream MAP frames plus random-access request minislots.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ethernet-arp-switches',
    chapterId: 5,
    lessonNumber: 19,
    durationMin: 8,
    title: {
      vi: 'Địa chỉ MAC, Giao thức ARP, Ethernet & Switch tự học',
      en: 'MAC Addressing, ARP, Ethernet & Self-Learning Switches',
    },
    summary: {
      vi: 'Địa chỉ MAC 48-bit phẳng vs IP phân cấp, ARP phân giải IP→MAC (TTL 20 phút), đổi MAC từng chặng A→R→B, khung Ethernet và Switch tự học vs Router.',
      en: '48-bit flat MAC vs. hierarchical IP, ARP (20-min TTL), hop-by-hop MAC rewrite across routers, Ethernet frame & star LANs, and Self-Learning Switches.',
    },
    objectives: [
      { vi: 'So sánh địa chỉ MAC 48-bit (phẳng, di chuyển được) và IP 32-bit (phân cấp, cố định theo mạng)', en: 'Contrast 48-bit flat portable MAC addresses with 32-bit hierarchical IP addresses' },
      { vi: 'Mô tả quy trình ARP query (broadcast FF:..:FF) → ARP reply (unicast) & bảng ARP TTL 20 phút', en: 'Trace ARP broadcast query, unicast reply, and 20-minute soft-state ARP table' },
      { vi: 'Theo dõi chính xác sự thay đổi địa chỉ IP và MAC khi gói đi qua Router (A → R → B)', en: 'Track how IP addresses stay end-to-end while MAC addresses change hop-by-hop across A → R → B' },
      { vi: 'Nắm cấu trúc khung Ethernet, cơ chế tự học/lọc/tràn (flooding) của Switch và so sánh với Router', en: 'Explain Ethernet frame fields, Switch self-learning/filtering/flooding, and Switch vs. Router' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'MAC & ARP', en: 'MAC & ARP' },
        title: { vi: 'Địa chỉ MAC 48-bit & Giao thức phân giải ARP', en: '48-Bit MAC Addresses & ARP Resolution' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Địa chỉ MAC dài 48 bit (6 byte hex, vd 1A-2F-BB-76-09-AD), ghi cứng trong ROM của NIC do IEEE cấp — có cấu trúc phẳng và mang đi mọi mạng được (như số CCCD/SSN), trái ngược với IP phân cấp phụ thuộc mạng đang kết nối (như địa chỉ bưu điện).',
            en: 'MAC addresses are 48-bit hex IDs burned into NIC ROM (administered by IEEE): flat and portable like an SSN, whereas IP addresses are hierarchical and network-dependent like a postal address.',
          },
          {
            vi: 'ARP (Address Resolution Protocol) phân giải IP → MAC trong CÙNG một mạng LAN theo cơ chế plug-and-play: A gửi quảng bá ARP query (đích FF-FF-FF-FF-FF-FF), máy B có IP trùng khớp gửi trả unicast ARP reply kèm MAC của mình. Mục bảng ARP <IP; MAC; TTL> tự hết hạn sau ~20 phút.',
            en: 'ARP resolves IP → MAC on the same LAN: A broadcasts an ARP query (dest FF-FF-FF-FF-FF-FF), B replies unicast with its MAC, and entries <IP; MAC; TTL> expire after ~20 minutes.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Định tuyến A→R→B', en: 'A → R → B Hop' },
        title: { vi: 'Đi qua Router (A → R → B): IP giữ nguyên, MAC đổi từng chặng!', en: 'Crossing a Router (A → R → B): Fixed IP, Hop-by-Hop MAC' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Đây là quy tắc sống còn của mạng máy tính: khi A gửi gói tới B ở một LAN khác qua router R, địa chỉ IP nguồn (IP_A) và IP đích (IP_B) GIỮ NGUYÊN từ đầu đến cuối hành trình.',
            en: 'Crucial rule: when A sends to B on another LAN via router R, Source IP (A) and Dest IP (B) remain UNCHANGED end-to-end.',
          },
          {
            vi: 'Trong khi đó, tiêu đề khung tầng 2 thay đổi ở MỖI chặng: trên LAN 1 khung mang (Src MAC = MAC_A, Dest MAC = MAC_R_in); khi R định tuyến sang LAN 2, R bọc lại khung mới mang (Src MAC = MAC_R_out, Dest MAC = MAC_B).',
            en: 'Meanwhile, Layer-2 MAC headers rewrite at EVERY hop: Link 1 carries (MAC_A → MAC_R_in), and Link 2 carries (MAC_R_out → MAC_B).',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Chặng', en: 'Link' },
              { vi: 'IP Header (Src → Dest)', en: 'IP Header' },
              { vi: 'MAC Header (Src → Dest)', en: 'MAC Header' },
            ],
            rows: [
              ['LAN 1 (A → R)', 'IP_A → IP_B', 'MAC_A → MAC_R_in'],
              ['LAN 2 (R → B)', 'IP_A → IP_B', 'MAC_R_out → MAC_B'],
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Ethernet Frame', en: 'Ethernet Frame' },
        title: { vi: 'Ethernet: Cấu trúc Frame & Tô-pô Sao (Star) Full-Duplex', en: 'Ethernet Frame Structure & Star Topology' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Ethernet (chuẩn IEEE 802.3, 10 Mbps – 10 Gbps) là công nghệ LAN hữu tuyến thống trị, cung cấp dịch vụ không kết nối (connectionless) và không tin cậy (unreliable — lỗi CRC là bỏ khung, nhường việc phục hồi cho TCP).',
            en: 'Ethernet (IEEE 802.3, 10 Mbps–10 Gbps) is connectionless and unreliable (CRC errors are silently dropped, leaving recovery to TCP).',
          },
          {
            vi: 'Khung Ethernet gồm: Preamble (7 byte 10101010 + 1 byte 10101011 đồng bộ xung nhịp) | Dest MAC (6B) | Src MAC (6B) | Type (giao thức tầng trên như IP) | Data payload | CRC. Tô-pô hiện đại dùng dạng hình sao (Star) nối qua Switch nên mỗi liên kết là miền xung đột riêng biệt, chạy full-duplex không còn va chạm!',
            en: 'Frame layout: 8B Preamble (clock sync) | 6B Dest MAC | 6B Src MAC | 2B Type | Data | CRC. Modern switched star topologies isolate each link into a collision-free full-duplex domain.',
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Switch vs Router', en: 'Switch vs Router' },
        title: { vi: 'Ethernet Switch tự học (Self-Learning) vs. Router tầng 3', en: 'Self-Learning Switches vs. Layer-3 Routers' },
        kind: 'tradeoff',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Switch tầng 2 hoạt động store-and-forward, trong suốt và plug-and-play: mỗi khi nhận khung từ cổng x, Switch tự học ghi lại (Source MAC, cổng x, TTL) vào bảng chuyển mạch. Khi chuyển tiếp: nếu Dest MAC đã biết và ở CÙNG nhánh → lọc bỏ (drop); nếu ở nhánh khác → chuyển đúng cổng đó; nếu chưa biết → gửi tràn (flood) ra tất cả các cổng trừ cổng vừa nhận.',
            en: 'Layer-2 switches are plug-and-play and self-learning: every incoming frame records (Src MAC, interface, TTL). For forwarding: same segment → drop; known interface → forward selectively; unknown → flood all other ports.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Đặc điểm', en: 'Property' },
              { vi: 'Ethernet Switch (L2)', en: 'Switch (Layer 2)' },
              { vi: 'Router (L3)', en: 'Router (Layer 3)' },
            ],
            rows: [
              [{ vi: 'Địa chỉ chuyển tiếp', en: 'Forwarding address' }, 'MAC 48-bit', 'IP 32-bit / 128-bit'],
              [{ vi: 'Cách xây bảng', en: 'Table building' }, { vi: 'Tự học (Self-learning) + Flooding', en: 'Self-learning + Flooding' }, { vi: 'Thuật toán định tuyến (OSPF/BGP)', en: 'Routing algorithms (OSPF/BGP)' }],
              [{ vi: 'Tự cấu hình', en: 'Plug-and-play' }, { vi: 'Hoàn toàn tự động', en: 'Yes (plug-and-play)' }, { vi: 'Cần cấu hình địa chỉ/chính sách', en: 'Requires IP/policy config' }],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'day-in-the-life',
    chapterId: 5,
    lessonNumber: 20,
    durationMin: 8,
    title: {
      vi: 'Mạng Data Center & Một ngày của một Web Request',
      en: 'Data Center Networking & A Day in the Life of a Web Request',
    },
    summary: {
      vi: 'Kiến trúc mạng trung tâm dữ liệu (TOR/Tier-2/Tier-1/Load Balancer) và tổng hợp toàn trình 5 chương từ lúc cắm laptop tới khi tải xong www.google.com.',
      en: 'Data center switch hierarchy with Load Balancers, plus the grand 5-chapter synthesis: DHCP → ARP → DNS → TCP → HTTP for www.google.com.',
    },
    objectives: [
      { vi: 'Hiểu kiến trúc phân cấp TOR / Tier-2 / Tier-1 Switch và vai trò Load Balancer trong Data Center', en: 'Explain Data Center TOR/Tier-2/Tier-1 switches and application-layer Load Balancers' },
      { vi: 'Tổng hợp trơn tru chuỗi giao thức DHCP → ARP khi laptop vừa kết nối vào mạng LAN trường học', en: 'Trace DHCP IP acquisition and ARP gateway discovery upon joining a LAN' },
      { vi: 'Theo dõi đường đi truy vấn DNS qua định tuyến Intra-AS / Inter-AS (BGP) tìm IP Google', en: 'Trace DNS lookup across intra-AS and inter-AS BGP routing' },
      { vi: 'Kết nối hoàn chỉnh 5 tầng từ TCP 3-way Handshake đến HTTP GET/Response hiển thị trang web', en: 'Unify all 5 layers from TCP 3-way handshake to HTTP page rendering' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Data Center', en: 'Data Centers' },
        title: { vi: 'Kiến trúc mạng Trung tâm dữ liệu (Data Center)', en: 'Data Center Networking Architecture' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Các trung tâm dữ liệu chứa hàng chục đến hàng trăm nghìn máy chủ xếp trong tủ rack, kết nối phân tầng qua Top-of-Rack (TOR) Switch → Tier-2 Switch → Tier-1 Switch → Access/Border Router. Kết nối đan xen dày đặc giữa các tầng giúp tăng thông lượng đa đường và độ tin cậy dự phòng cao.',
            en: 'Data centers house tens to hundreds of thousands of racked hosts wired through TOR → Tier-2 → Tier-1 switches → Border Routers, with rich cross-links for high throughput and redundancy.',
          },
          {
            vi: 'Ở cửa ngõ, Load Balancer thực hiện định tuyến tầng ứng dụng: phân phối các yêu cầu từ ngoài vào đều tới các máy chủ bên trong và ẩn cấu trúc nội bộ của Data Center.',
            en: 'At the front door, Load Balancers perform application-layer routing to distribute incoming requests and hide internal host structure.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: '1–2: DHCP & ARP', en: '1–2: DHCP & ARP' },
        title: { vi: 'Khởi đầu hành trình: Cắm mạng → DHCP cấp IP & ARP tìm Router', en: 'Stages 1–2: Joining the LAN via DHCP & ARP' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Sinh viên cắm laptop vào mạng LAN trường học (68.80.2.0/24) và gõ www.google.com. Laptop chưa có IP → phát quảng bá DHCP Discover/Request (UDP → IP → Ethernet đích FF:..:FF). Switch tự học MAC laptop; router chạy DHCP trả về DHCP ACK cấp: IP laptop, IP first-hop router và IP máy chủ DNS.',
            en: 'A student plugs into campus LAN 68.80.2.0/24 and visits www.google.com. First, DHCP broadcast (Discover/Offer/Request/ACK) grants the laptop its IP, first-hop router IP, and DNS server IP while switches self-learn MACs.',
          },
          {
            vi: 'Để gửi được truy vấn DNS ra ngoài mạng LAN, laptop cần địa chỉ MAC của first-hop router → phát quảng bá ARP Query, router phản hồi unicast ARP Reply chứa MAC giao diện cổng vào của nó.',
            en: 'Next, to frame packets destined off-LAN, the laptop broadcasts an ARP Query for the first-hop router’s IP and receives its MAC via unicast ARP Reply.',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: '3: DNS & BGP', en: '3: DNS & BGP' },
        title: { vi: 'Giai đoạn 3: Truy vấn DNS xuyên qua Intra-AS & BGP', en: 'Stage 3: DNS Lookup Across OSPF & BGP' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Laptop tạo gói DNS Query hỏi tên miền www.google.com, đóng trong UDP → IP (đích: Comcast DNS server) → Ethernet (MAC đích: first-hop router). Router trường chuyển gói sang mạng Comcast nhờ bảng định tuyến đã hội tụ sẵn bằng Intra-AS (RIP/OSPF/IS-IS) và Inter-AS (BGP).',
            en: 'The laptop sends a DNS query inside UDP/IP/Ethernet (to the router’s MAC). Routers forward it through campus and Comcast networks via OSPF/BGP forwarding tables.',
          },
          {
            vi: 'Comcast DNS server tra cứu (hoặc lấy từ cache) và gửi DNS Reply trả về địa chỉ IP của Google: 64.233.169.105.',
            en: 'The DNS server resolves and replies with Google’s IP address: 64.233.169.105.',
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: '4–5: TCP & HTTP', en: '4–5: TCP & HTTP' },
        title: { vi: 'Về đích: TCP 3-Way Handshake → HTTP GET → Hiển thị Web!', en: 'Stages 4–5: TCP 3-Way Handshake & HTTP GET/Response' },
        kind: 'recap',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Có IP đích 64.233.169.105, laptop mở TCP Socket tới cổng 80 và hoàn tất 3-way Handshake (SYN → SYN-ACK → ACK) xuyên qua các router định tuyến tới máy chủ Google.',
            en: 'Armed with 64.233.169.105, the laptop opens a TCP socket to port 80 and completes the 3-way handshake (SYN → SYN-ACK → ACK) with Google’s server.',
          },
          {
            vi: 'Cuối cùng, trình duyệt đẩy thông điệp HTTP GET qua kết nối TCP; máy chủ Google phản hồi HTTP 200 OK kèm mã HTML của trang web — toàn bộ 5 tầng (Physical → Link → Network → Transport → Application) phối hợp hoàn hảo trong chưa đầy vài chục mili-giây!',
            en: 'Finally, the browser sends HTTP GET over TCP, Google responds with 200 OK + HTML, and the page renders—all 5 protocol layers orchestrated seamlessly in milliseconds!',
          },
        ],
        blocks: [
          {
            type: 'checklist',
            items: [
              { vi: '1. DHCP (UDP/IP/Eth broadcast) → Nhận IP, Gateway IP, DNS IP.', en: '1. DHCP → Acquire IP, Default Gateway IP, DNS IP.' },
              { vi: '2. ARP (Broadcast → Unicast) → Biết MAC của First-hop Router.', en: '2. ARP → Resolve First-hop Router MAC address.' },
              { vi: '3. DNS (UDP + OSPF/BGP) → Phân giải www.google.com → 64.233.169.105.', en: '3. DNS → Resolve www.google.com → 64.233.169.105.' },
              { vi: '4. TCP 3-way Handshake (SYN / SYN-ACK / ACK) → Thiết lập ống byte tin cậy.', en: '4. TCP 3-way Handshake → Establish reliable byte pipe.' },
              { vi: '5. HTTP GET / 200 OK → Tải và hiển thị trang web trên trình duyệt.', en: '5. HTTP GET / 200 OK → Fetch and render the web page.' },
            ],
          },
        ],
      },
    ],
  },
];
