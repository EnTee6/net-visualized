import type { BiText } from '../types/course';

export interface FormulaRef {
  chapter: number;
  name: BiText;
  formula: string;
  note: BiText;
  example?: BiText;
}

export interface PortRef {
  protocol: string;
  transport: 'TCP' | 'UDP' | 'TCP/UDP' | 'IP';
  port: string;
  rfc: string;
  purpose: BiText;
}

export interface CodeRef {
  group: 'HTTP' | 'ICMP';
  code: string;
  meaning: BiText;
}

export const FORMULA_REFS: FormulaRef[] = [
  {
    chapter: 1,
    name: { vi: 'Tổng trễ nút (Nodal Delay)', en: 'Total Nodal Delay' },
    formula: 'd_nodal = d_proc + d_queue + L/R + d/s',
    example: { vi: 'L = 10 kbit, R = 100 Mbit/s → L/R = 0,1 ms.', en: 'L = 10 kbit, R = 100 Mbit/s → L/R = 0.1 ms.' },
    note: { vi: 's ≈ 2×10⁸ m/s; d_trans = L/R; d_prop = d/s', en: 's ≈ 2×10⁸ m/s; d_trans = L/R; d_prop = d/s' },
  },
  {
    chapter: 1,
    name: { vi: 'Cường độ lưu lượng (Traffic Intensity)', en: 'Traffic Intensity' },
    formula: 'I = (L · a) / R',
    example: { vi: '1.000 bit × 500 gói/s ÷ 1 Mbit/s = 0,5.', en: '1,000 bits × 500 packets/s ÷ 1 Mbit/s = 0.5.' },
    note: { vi: 'I → 1: trễ hàng đợi → ∞; I > 1: tràn buffer & mất gói', en: 'I → 1: exploding queue delay; I > 1: packet loss' },
  },
  {
    chapter: 1,
    name: { vi: 'Thông lượng 10 kết nối chia sẻ đường trục', en: 'Shared Backbone Throughput' },
    formula: 'Throughput = min(R_c, R_s, R / 10)',
    example: { vi: 'min(20, 50, 100/10) = 10 Mbit/s.', en: 'min(20, 50, 100/10) = 10 Mbit/s.' },
    note: { vi: 'Giới hạn bởi liên kết cổ chai (bottleneck link)', en: 'Constrained by the slowest bottleneck link' },
  },
  {
    chapter: 2,
    name: { vi: 'Non-persistent HTTP Response Time', en: 'Non-persistent HTTP Response Time' },
    formula: 'T = 2 · RTT + File_Transmit_Time',
    example: { vi: 'RTT = 40 ms → 2 × 40 ms + 15 ms = 95 ms.', en: 'RTT = 40 ms → 2 × 40 ms + 15 ms = 95 ms.' },
    note: { vi: '1 RTT TCP handshake + 1 RTT Request/Response + L/R', en: '1 RTT TCP handshake + 1 RTT req/resp + L/R' },
  },
  {
    chapter: 2,
    name: { vi: 'Phân phối File Client-Server vs P2P', en: 'C-S vs. P2P Distribution Time' },
    formula: 'D_cs ≥ max(NF/u_s, F/d_min)  |  D_P2P ≥ max(F/u_s, F/d_min, NF/(u_s+Σu_i))',
    example: { vi: 'N = 4, F = 10 Mbit, uₛ = 5 Mbit/s → NF/uₛ = 8 s.', en: 'N = 4, F = 10 Mbit, uₛ = 5 Mbit/s → NF/uₛ = 8 s.' },
    note: { vi: 'P2P tự mở rộng nhờ tổng băng thông upload Σu_i của các peer', en: 'P2P self-scales via aggregate peer upload Σu_i' },
  },
  {
    chapter: 3,
    name: { vi: 'Hiệu suất Stop-and-Wait (rdt3.0)', en: 'Stop-and-Wait Utilization' },
    formula: 'U_sender = (L/R) / (RTT + L/R)',
    example: { vi: 'L/R = 1 ms, RTT = 9 ms → U = 10%.', en: 'L/R = 1 ms, RTT = 9 ms → U = 10%.' },
    note: { vi: '1 Gbps, 30 ms RTT, 8000b → U = 0.00027 (33 KB/s)', en: '1 Gbps, 30 ms RTT, 8000b → U = 0.00027' },
  },
  {
    chapter: 3,
    name: { vi: 'Giới hạn cửa sổ Selective Repeat', en: 'Selective Repeat Window Bound' },
    formula: 'N ≤ 2^(k - 1)',
    example: { vi: 'k = 4 bit → N ≤ 8.', en: 'k = 4 bit → N ≤ 8.' },
    note: { vi: 'N tối đa bằng nửa không gian số thứ tự để tránh nhập nhằng', en: 'At most half the sequence number space' },
  },
  {
    chapter: 3,
    name: { vi: 'Ước lượng Timeout TCP (EWMA)', en: 'TCP Timeout Estimation (EWMA)' },
    formula: 'Timeout = EstRTT + 4·DevRTT  (α=0.125, β=0.25)',
    example: { vi: '80 ms + 4 × 5 ms = 100 ms.', en: '80 ms + 4 × 5 ms = 100 ms.' },
    note: { vi: 'EstRTT = (1-α)EstRTT + α·SampleRTT; bỏ qua gói phát lại', en: 'Ignore retransmitted segments when sampling RTT' },
  },
  {
    chapter: 3,
    name: { vi: 'Thông lượng TCP & Công thức Mathis', en: 'TCP & Mathis Throughput' },
    formula: 'Avg = (3/4)·(W/RTT)   |   Mathis = 1.22·MSS / (RTT·√L)',
    example: { vi: 'W = 8 MSS, RTT = 100 ms → 60 MSS/s.', en: 'W = 8 MSS, RTT = 100 ms → 60 MSS/s.' },
    note: { vi: 'W = kích thước cửa sổ ngay trước khi mất gói; L = xác suất mất', en: 'W = window at loss; L = packet loss probability' },
  },
  {
    chapter: 4,
    name: { vi: 'Kích thước Buffer Router (N luồng TCP)', en: 'Router Output Buffer Rule' },
    formula: 'Buffer = (RTT · C) / √N',
    example: { vi: '100 ms × 100 Mbit/s ÷ √4 = 5 Mbit.', en: '100 ms × 100 Mbit/s ÷ √4 = 5 Mbit.' },
    note: { vi: 'RFC 3439 cũ dùng RTT·C; hiện đại chia thêm √N', en: 'Modern refinement over classic RFC 3439 RTT·C' },
  },
  {
    chapter: 4,
    name: { vi: 'Phương trình Bellman-Ford (Distance-Vector)', en: 'Bellman-Ford Equation (DV)' },
    formula: 'd_x(y) = min_v { c(x, v) + d_v(y) }',
    example: { vi: 'min(2 + 3, 1 + 6) = 5.', en: 'min(2 + 3, 1 + 6) = 5.' },
    note: { vi: 'Hội tụ lặp phân tán qua trao đổi vector với láng giềng', en: 'Decentralized neighbor-only distance vector updates' },
  },
  {
    chapter: 5,
    name: { vi: 'Hiệu suất ALOHA & CSMA/CD', en: 'ALOHA & CSMA/CD Efficiency' },
    formula: 'Slotted = 1/e (37%) | Pure = 1/(2e) (18%) | CSMA/CD = 1/(1+5·t_prop/t_trans)',
    example: { vi: 't_prop / t_trans = 0.1 → 1 / 1.5 ≈ 66.7%.', en: 't_prop / t_trans = 0.1 → 1 / 1.5 ≈ 66.7%.' },
    note: { vi: 'Backoff Ethernet sau đụng thứ m: K·512 bit-time, K ∈ {0..2^m-1}', en: 'Binary backoff: K·512 bit times, K ∈ {0..2^m-1}' },
  },
];

export const PORT_REFS: PortRef[] = [
  { protocol: 'HTTP', transport: 'TCP', port: '80', rfc: 'RFC 2616 / 9110', purpose: { vi: 'Truyền tải trang Web (stateless, pull)', en: 'Web transfer (stateless, pull)' } },
  { protocol: 'HTTPS (HTTP+TLS)', transport: 'TCP', port: '443', rfc: 'RFC 8446', purpose: { vi: 'HTTP mã hóa bằng TLS tại tầng Ứng dụng', en: 'HTTP secured with application-layer TLS' } },
  { protocol: 'FTP Control / Data', transport: 'TCP', port: '21 / 20', rfc: 'RFC 959', purpose: { vi: 'Điều khiển ngoài băng (21) & truyền file (20)', en: 'Out-of-band control (21) & data (20)' } },
  { protocol: 'SMTP', transport: 'TCP', port: '25', rfc: 'RFC 5321', purpose: { vi: 'Đẩy email trực tiếp giữa các Mail Server (push)', en: 'Server-to-server email push' } },
  { protocol: 'IMAP', transport: 'TCP', port: '143 / 993', rfc: 'RFC 3501', purpose: { vi: 'Truy cập & quản lý hộp thư lưu trên server (pull)', en: 'Server-side mailbox access (pull)' } },
  { protocol: 'DNS', transport: 'UDP', port: '53', rfc: 'RFC 1035 / 4033', purpose: { vi: 'Phân giải tên miền ↔ IP, bản ghi A/NS/CNAME/MX', en: 'Hostname resolution & RR lookup' } },
  { protocol: 'DHCP', transport: 'UDP', port: '67 (Srv) / 68 (Cli)', rfc: 'RFC 2131', purpose: { vi: 'Cấp động IP, Gateway, DNS & Subnet Mask (DORA)', en: 'Dynamic IP, Gateway, DNS & Mask lease' } },
  { protocol: 'RIP', transport: 'UDP', port: '520', rfc: 'RFC 2453', purpose: { vi: 'Định tuyến nội miền DV (max 15 hop, 30s/lần)', en: 'Intra-AS Distance-Vector (max 15 hops)' } },
  { protocol: 'OSPF', transport: 'IP', port: 'Proto 89', rfc: 'RFC 2328', purpose: { vi: 'Định tuyến nội miền Link-State trực tiếp trên IP', en: 'Intra-AS Link-State directly over IP' } },
  { protocol: 'BGP', transport: 'TCP', port: '179', rfc: 'RFC 4271', purpose: { vi: 'Định tuyến liên miền Path-Vector (eBGP / iBGP)', en: 'Inter-AS Path-Vector ("glue of the Internet")' } },
];

export const CODE_REFS: CodeRef[] = [
  { group: 'HTTP', code: '200 OK', meaning: { vi: 'Thành công, đối tượng nằm trong phần thân phản hồi', en: 'Request succeeded, object in response body' } },
  { group: 'HTTP', code: '301 Moved Permanently', meaning: { vi: 'Đối tượng đã chuyển sang URL mới (header Location:)', en: 'Object moved permanently to URL in Location header' } },
  { group: 'HTTP', code: '304 Not Modified', meaning: { vi: 'Conditional GET: bản cache vẫn mới, không cần gửi lại object', en: 'Conditional GET: cached copy is still fresh' } },
  { group: 'HTTP', code: '400 Bad Request', meaning: { vi: 'Server không hiểu cú pháp yêu cầu', en: 'Malformed request syntax' } },
  { group: 'HTTP', code: '404 Not Found', meaning: { vi: 'Không tìm thấy tài nguyên yêu cầu trên server', en: 'Requested document not found on server' } },
  { group: 'HTTP', code: '505 HTTP Version Not Supported', meaning: { vi: 'Server không hỗ trợ phiên bản giao thức HTTP', en: 'HTTP protocol version not supported' } },
  { group: 'ICMP', code: 'Type 8 / Code 0', meaning: { vi: 'Echo Request (dùng bởi lệnh Ping)', en: 'Echo Request (used by Ping)' } },
  { group: 'ICMP', code: 'Type 0 / Code 0', meaning: { vi: 'Echo Reply (phản hồi Ping)', en: 'Echo Reply (Ping response)' } },
  { group: 'ICMP', code: 'Type 11 / Code 0', meaning: { vi: 'TTL Expired (router trung gian trả về cho Traceroute)', en: 'TTL Expired (intermediate routers in Traceroute)' } },
  { group: 'ICMP', code: 'Type 3 / Code 3', meaning: { vi: 'Dest Port Unreachable (máy đích báo dừng Traceroute)', en: 'Dest Port Unreachable (Traceroute stop signal)' } },
  { group: 'ICMP', code: 'Type 12 / Code 0', meaning: { vi: 'Bad IP Header (lỗi tham số tiêu đề IP)', en: 'Bad IP Header parameter problem' } },
];
