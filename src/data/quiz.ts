import type { QuizQuestion } from '../types/course';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Chapter 1
  {
    id: 'ch1-q1',
    chapterId: 1,
    difficulty: 'calc',
    prompt: {
      vi: 'Một gói tin dài L = 10 Kbits (10,000 bit) được truyền qua 2 chặng liên kết nối tiếp nhau qua 1 router store-and-forward, mỗi chặng có tốc độ R = 100 Mbps (bỏ qua trễ lan truyền và xử lý). Tổng trễ đầu-cuối là bao nhiêu?',
      en: 'A packet of length L = 10 Kbits (10,000 bits) traverses 2 equal links of rate R = 100 Mbps through 1 store-and-forward router (ignoring propagation & processing). What is the total end-to-end delay?',
    },
    options: [
      { vi: '0.1 msec', en: '0.1 msec' },
      { vi: '0.2 msec', en: '0.2 msec' },
      { vi: '1.0 msec', en: '1.0 msec' },
      { vi: '2.0 msec', en: '2.0 msec' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Mỗi chặng tốn d_trans = L/R = 10,000 / 100,000,000 = 0.0001 s = 0.1 msec. Vì router phải store-and-forward qua 2 chặng, tổng trễ là 2L/R = 0.2 msec.',
      en: 'One hop takes d_trans = L/R = 10,000 / 100,000,000 = 0.1 msec. Across 2 store-and-forward hops, end-to-end delay is 2L/R = 0.2 msec.',
    },
  },
  {
    id: 'ch1-q2',
    chapterId: 1,
    difficulty: 'core',
    prompt: {
      vi: 'Trong mạng truy nhập dân dụng, nhận định nào sau đây ĐÚNG về sự khác biệt giữa DSL và Cable HFC?',
      en: 'Which statement accurately contrasts residential DSL and Cable HFC access networks?',
    },
    options: [
      { vi: 'Cả DSL và Cable HFC đều dùng đường truyền riêng biệt cho từng hộ gia đình', en: 'Both DSL and Cable HFC provide dedicated lines to each home' },
      { vi: 'DSL dùng đường dây điện thoại riêng nối tới DSLAM; Cable HFC dùng chung đường cáp đồng trục tới CMTS qua FDM', en: 'DSL uses a dedicated phone line to a DSLAM; Cable HFC shares coax to a CMTS using FDM' },
      { vi: 'Cable HFC chỉ dùng TDM, không dùng FDM', en: 'Cable HFC uses TDM exclusively without FDM' },
      { vi: 'DSL có tốc độ tải xuống tối đa cao hơn Cable HFC (lên tới 1.2 Gbps)', en: 'DSL achieves higher downstream rates than Cable HFC (up to 1.2 Gbps)' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Theo Slide Ch.1, DSL dùng đường dây riêng tới DSLAM (24–52 Mbps ↓), còn Cable HFC chia sẻ băng thông giữa các hộ trên mạng cáp tới CMTS bằng FDM (40 Mbps–1.2 Gbps ↓).',
      en: 'Per Ch.1 slides, DSL uses a dedicated line to the DSLAM (24–52 Mbps ↓), whereas Cable HFC shares coax via FDM to the CMTS (40 Mbps–1.2 Gbps ↓).',
    },
  },
  {
    id: 'ch1-q3',
    chapterId: 1,
    difficulty: 'trap',
    prompt: {
      vi: 'Khi nâng cấp tốc độ đường truyền R lên gấp 10 lần (giữ nguyên độ dài gói L và chiều dài cáp d), thành phần độ trễ nào sau đây KHÔNG hề giảm?',
      en: 'Upgrading link transmission rate R by 10x (keeping packet length L and cable distance d unchanged) does NOT reduce which delay component?',
    },
    options: [
      { vi: 'Trễ truyền dẫn d_trans = L/R', en: 'Transmission delay d_trans = L/R' },
      { vi: 'Trễ hàng đợi d_queue (vì La/R giảm)', en: 'Queueing delay d_queue (since La/R decreases)' },
      { vi: 'Trễ lan truyền d_prop = d/s', en: 'Propagation delay d_prop = d/s' },
      { vi: 'Tổng trễ nút d_nodal', en: 'Total nodal delay d_nodal' },
    ],
    correctIndex: 2,
    explanation: {
      vi: 'Trễ lan truyền d_prop = d/s chỉ phụ thuộc khoảng cách vật lý d và vận tốc lan truyền tín hiệu s (≈ 2×10⁸ m/s), hoàn toàn độc lập với băng thông R!',
      en: 'Propagation delay d_prop = d/s depends solely on physical distance d and propagation speed s, never on link bandwidth R.',
    },
  },
  {
    id: 'ch1-q4',
    chapterId: 1,
    difficulty: 'core',
    prompt: {
      vi: 'Thiết bị trung gian Link-layer Switch và Router triển khai các tầng giao thức nào trong mô hình 5 tầng Internet?',
      en: 'Which layers of the 5-layer Internet stack are implemented by a Link-layer Switch and a Router?',
    },
    options: [
      { vi: 'Switch: tầng 1–2; Router: tầng 1–3', en: 'Switch: Layers 1–2; Router: Layers 1–3' },
      { vi: 'Switch: tầng 1–3; Router: tầng 1–4', en: 'Switch: Layers 1–3; Router: Layers 1–4' },
      { vi: 'Cả Switch và Router đều triển khai đủ cả 5 tầng', en: 'Both Switches and Routers implement all 5 layers' },
      { vi: 'Switch: chỉ tầng 1; Router: tầng 1–2', en: 'Switch: Layer 1 only; Router: Layers 1–2' },
    ],
    correctIndex: 0,
    explanation: {
      vi: 'Switch xử lý tầng Vật lý + Liên kết (Frame); Router xử lý tới tầng Mạng (Datagram). Tầng Giao vận và Ứng dụng chỉ nằm ở các thiết bị đầu cuối (hosts).',
      en: 'Switches process Physical + Link (Frames); Routers process up to Network (Datagrams). Transport and Application live only on end hosts.',
    },
  },
  // Chapter 2
  {
    id: 'ch2-q1',
    chapterId: 2,
    difficulty: 'trap',
    prompt: {
      vi: 'Trong kiến trúc mạng Internet chuẩn (Kurose & Ross Ch.2), giao thức bảo mật TLS (Transport Layer Security) được triển khai ở tầng nào?',
      en: 'In the Internet architecture (Kurose & Ross Ch.2), at which layer is TLS (Transport Layer Security) implemented?',
    },
    options: [
      { vi: 'Tầng Mạng (bên trong IP)', en: 'Network Layer (inside IP)' },
      { vi: 'Tầng Giao vận (thay thế hoàn toàn TCP)', en: 'Transport Layer (replacing TCP)' },
      { vi: 'Tầng Ứng dụng (thư viện TLS chạy trên TCP)', en: 'Application Layer (TLS libraries running over TCP)' },
      { vi: 'Tầng Liên kết dữ liệu (trong card NIC)', en: 'Data Link Layer (in the NIC)' },
    ],
    correctIndex: 2,
    explanation: {
      vi: 'Dù mang chữ "Transport" trong tên, TLS thực tế nằm ở tầng Application: ứng dụng gọi thư viện TLS phía trên TCP để có mã hóa, toàn vẹn và xác thực.',
      en: 'Despite its name, TLS is implemented in the Application Layer via TLS libraries on top of TCP.',
    },
  },
  {
    id: 'ch2-q2',
    chapterId: 2,
    difficulty: 'calc',
    prompt: {
      vi: 'Một trang web gồm 1 file HTML gốc và 5 ảnh tham chiếu (bỏ qua thời gian truyền file). Nếu dùng Non-persistent HTTP (mỗi kết nối chỉ tải 1 đối tượng, tuần tự), cần bao nhiêu RTT để tải xong toàn bộ trang?',
      en: 'A web page has 1 base HTML file and 5 referenced images (ignoring file transmission time). With sequential Non-persistent HTTP (1 object per TCP connection), how many RTTs are required?',
    },
    options: [
      { vi: '6 RTT', en: '6 RTT' },
      { vi: '7 RTT', en: '7 RTT' },
      { vi: '12 RTT', en: '12 RTT' },
      { vi: '10 RTT', en: '10 RTT' },
    ],
    correctIndex: 2,
    explanation: {
      vi: 'Tổng cộng có 1 + 5 = 6 đối tượng. Với Non-persistent HTTP tuần tự, mỗi đối tượng tốn 2 RTT (1 RTT bắt tay TCP + 1 RTT gửi request/nhận object) → 6 × 2 = 12 RTT.',
      en: 'There are 6 objects total. Sequential Non-persistent HTTP costs 2 RTT per object (TCP handshake + object fetch) = 12 RTT.',
    },
  },
  {
    id: 'ch2-q3',
    chapterId: 2,
    difficulty: 'core',
    prompt: {
      vi: 'Trong DNS, bản ghi Resource Record (RR) nào ánh xạ tên miền email sang hostname của máy chủ thư (mail server)?',
      en: 'Which DNS Resource Record (RR) maps a domain name to the hostname of its mail server?',
    },
    options: [
      { vi: 'type = A', en: 'type = A' },
      { vi: 'type = NS', en: 'type = NS' },
      { vi: 'type = CNAME', en: 'type = CNAME' },
      { vi: 'type = MX', en: 'type = MX' },
    ],
    correctIndex: 3,
    explanation: {
      vi: 'A ánh xạ hostname → IP; NS ánh xạ domain → authoritative DNS; CNAME ánh xạ alias → canonical name; MX ánh xạ domain → mail server hostname.',
      en: 'A maps hostname → IP; NS maps domain → authoritative NS; CNAME maps alias → canonical name; MX maps domain → mail server hostname.',
    },
  },
  {
    id: 'ch2-q4',
    chapterId: 2,
    difficulty: 'core',
    prompt: {
      vi: 'Trong cơ chế Tit-for-tat của BitTorrent, mỗi peer gửi mảnh (256 KB chunk) cho bao nhiêu peer đang gửi dữ liệu cho mình nhanh nhất và đánh giá lại sau bao lâu?',
      en: 'In BitTorrent’s Tit-for-tat mechanism, how many fastest-sending peers does a peer unchoke, and how often is this top set re-evaluated?',
    },
    options: [
      { vi: 'Top 4 peer, đánh giá lại mỗi 10 giây (và mở khóa ngẫu nhiên 1 peer mỗi 30 giây)', en: 'Top 4 peers, re-evaluated every 10 s (plus 1 optimistic unchoke every 30 s)' },
      { vi: 'Top 8 peer, đánh giá lại mỗi 30 giây', en: 'Top 8 peers, re-evaluated every 30 s' },
      { vi: 'Top 2 peer, đánh giá lại mỗi 60 giây', en: 'Top 2 peers, re-evaluated every 60 s' },
      { vi: 'Gửi đều cho toàn bộ các peer trong torrent', en: 'Sends equally to all peers in the torrent' },
    ],
    correctIndex: 0,
    explanation: {
      vi: 'Theo Slide Ch.2 BitTorrent: Alice mở khóa top 4 peer gửi nhanh nhất (đánh giá mỗi 10s), khóa các peer còn lại và mỗi 30s optimistically unchoke 1 peer ngẫu nhiên.',
      en: 'Per Ch.2 BitTorrent slides: Alice unchokes her top 4 contributors every 10 seconds and optimistically unchokes 1 random peer every 30 seconds.',
    },
  },
  // Chapter 3
  {
    id: 'ch3-q1',
    chapterId: 3,
    difficulty: 'core',
    prompt: {
      vi: 'Hai máy khách khác nhau (IP khác nhau) cùng gửi gói UDP tới cổng 53 trên một DNS server. Server sẽ phân kênh hai gói này như thế nào?',
      en: 'Two different clients (different source IPs) send UDP packets to port 53 on a DNS server. How does the server demultiplex them?',
    },
    options: [
      { vi: 'Tạo 2 socket riêng biệt dựa theo bộ 4-tuple', en: 'Spawns 2 separate sockets based on the 4-tuple' },
      { vi: 'Đưa cả 2 gói vào CÙNG một socket UDP dựa trên cặp 2-tuple (Dest IP, Dest Port)', en: 'Directs both packets to the SAME UDP socket using the 2-tuple (Dest IP, Dest Port)' },
      { vi: 'Từ chối gói thứ hai cho tới khi gói đầu đóng kết nối', en: 'Rejects the second packet until the first closes' },
      { vi: 'Chuyển tiếp gói thứ hai sang cổng 54', en: 'Forwards the second packet to port 54' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'UDP phân kênh không kết nối theo 2-tuple (Dest IP, Dest Port); chỉ TCP mới phân kênh theo 4-tuple (Src IP, Src Port, Dest IP, Dest Port).',
      en: 'UDP demultiplexes using only the 2-tuple (Dest IP, Dest Port); TCP uses the full 4-tuple.',
    },
  },
  {
    id: 'ch3-q2',
    chapterId: 3,
    difficulty: 'calc',
    prompt: {
      vi: 'Giao thức Selective Repeat sử dụng trường số thứ tự k = 3 bit (không gian số thứ tự 0..7). Kích thước cửa sổ tối đa N để không bao giờ xảy ra nghịch lý nhầm gói cũ/mới là bao nhiêu?',
      en: 'A Selective Repeat protocol uses k = 3-bit sequence numbers (space 0..7). What is the maximum safe window size N to avoid ambiguity between old and new packets?',
    },
    options: [
      { vi: 'N = 7', en: 'N = 7' },
      { vi: 'N = 4', en: 'N = 4' },
      { vi: 'N = 8', en: 'N = 8' },
      { vi: 'N = 3', en: 'N = 3' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Điều kiện an toàn của Selective Repeat là N ≤ 2^(k-1) = 2^(3-1) = 4 (tối đa bằng một nửa không gian số thứ tự). Lưu ý Go-Back-N cho phép tới 2^k − 1 = 7.',
      en: 'Selective Repeat requires N ≤ 2^(k-1) = 4 (half the sequence space). Only Go-Back-N allows up to 2^k − 1 = 7.',
    },
  },
  {
    id: 'ch3-q3',
    chapterId: 3,
    difficulty: 'calc',
    prompt: {
      vi: 'TCP đang có cwnd = 12 MSS và ssthresh = 16 MSS thì nhận được 3 Duplicate ACKs. Giá trị (ssthresh, cwnd) ngay sau sự kiện này trong TCP Reno và TCP Tahoe lần lượt là gì?',
      en: 'TCP has cwnd = 12 MSS and ssthresh = 16 MSS when 3 Duplicate ACKs arrive. What are (ssthresh, cwnd) immediately after in TCP Reno vs. TCP Tahoe (simplified textbook model)?',
    },
    options: [
      { vi: 'Reno: (6, 6 hoặc 6+3); Tahoe: (6, 1)', en: 'Reno: (6, 6 or 6+3); Tahoe: (6, 1)' },
      { vi: 'Reno: (6, 1); Tahoe: (6, 6)', en: 'Reno: (6, 1); Tahoe: (6, 6)' },
      { vi: 'Cả hai đều đặt ssthresh = 8, cwnd = 1', en: 'Both set ssthresh = 8, cwnd = 1' },
      { vi: 'Cả hai đều giữ nguyên cwnd = 12', en: 'Both keep cwnd = 12' },
    ],
    correctIndex: 0,
    explanation: {
      vi: 'Cả Tahoe và Reno đều đặt ssthresh = cwnd/2 = 6 MSS. Tuy nhiên, Tahoe luôn kéo cwnd về 1 MSS (Slow Start), trong khi Reno vào Fast Recovery đặt cwnd = ssthresh (+3 MSS cho 3 dup ACK) rồi tăng tuyến tính.',
      en: 'Both set ssthresh = cwnd/2 = 6 MSS. Tahoe resets cwnd to 1 MSS, whereas Reno enters Fast Recovery at ssthresh (+3 MSS).',
    },
  },
  {
    id: 'ch3-q4',
    chapterId: 3,
    difficulty: 'calc',
    prompt: {
      vi: 'Nếu TCP đang có EstimatedRTT = 100 ms, DevRTT = 10 ms, thì TimeoutInterval hiện tại bằng bao nhiêu?',
      en: 'If TCP currently has EstimatedRTT = 100 ms and DevRTT = 10 ms, what is TimeoutInterval?',
    },
    options: [
      { vi: '110 ms', en: '110 ms' },
      { vi: '120 ms', en: '120 ms' },
      { vi: '140 ms', en: '140 ms' },
      { vi: '200 ms', en: '200 ms' },
    ],
    correctIndex: 2,
    explanation: {
      vi: 'Theo công thức chuẩn RFC/Kurose-Ross: TimeoutInterval = EstimatedRTT + 4 × DevRTT = 100 + 4 × 10 = 140 ms.',
      en: 'TimeoutInterval = EstimatedRTT + 4 × DevRTT = 100 + 4 × 10 = 140 ms.',
    },
  },
  // Chapter 4
  {
    id: 'ch4-q1',
    chapterId: 4,
    difficulty: 'calc',
    prompt: {
      vi: 'Một gói IPv4 dài 4000 byte (gồm 20 byte header) đi qua liên kết MTU = 1500 byte. Mảnh thứ 2 và mảnh thứ 3 có giá trị (Total Length, Fragment Offset) là bao nhiêu?',
      en: 'A 4000-byte IPv4 datagram (20B header) crosses an MTU = 1500B link. What are (Total Length, Fragment Offset) of Fragment 2 and Fragment 3?',
    },
    options: [
      { vi: 'Frag 2: (1500, 1480); Frag 3: (1040, 2960)', en: 'Frag 2: (1500, 1480); Frag 3: (1040, 2960)' },
      { vi: 'Frag 2: (1500, 185); Frag 3: (1040, 370)', en: 'Frag 2: (1500, 185); Frag 3: (1040, 370)' },
      { vi: 'Frag 2: (1480, 185); Frag 3: (1020, 370)', en: 'Frag 2: (1480, 185); Frag 3: (1020, 370)' },
      { vi: 'Frag 2: (1500, 187); Frag 3: (1000, 375)', en: 'Frag 2: (1500, 187); Frag 3: (1000, 375)' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Payload tối đa mỗi mảnh = 1480 byte (chia hết cho 8). Frag 1: len 1500, offset 0; Frag 2: len 1500, offset = 1480/8 = 185; Frag 3: payload còn 3980 − 2960 = 1020B → len = 1040B, offset = 2960/8 = 370.',
      en: 'Max payload per fragment = 1480B. Offset is measured in 8-byte units: Frag 2 offset = 1480/8 = 185 (len 1500); Frag 3 payload = 1020B → len 1040, offset = 2960/8 = 370.',
    },
  },
  {
    id: 'ch4-q2',
    chapterId: 4,
    difficulty: 'trap',
    prompt: {
      vi: 'Trong IPv6, router trung gian sẽ làm gì nếu nhận một gói IPv6 có kích thước lớn hơn MTU của đường truyền kế tiếp?',
      en: 'In IPv6, what does an intermediate router do if a datagram exceeds the outbound link’s MTU?',
    },
    options: [
      { vi: 'Phân mảnh gói tin giống IPv4 và tính lại header checksum', en: 'Fragments the datagram like IPv4 and recomputes checksum' },
      { vi: 'Hủy gói tin (drop) và gửi thông điệp ICMPv6 "Packet Too Big" về nguồn', en: 'Drops the packet and returns an ICMPv6 "Packet Too Big" message to the sender' },
      { vi: 'Tự động đóng gói vào IPv4 Tunnel', en: 'Automatically wraps it in an IPv4 tunnel' },
      { vi: 'Nén payload để chui lọt qua MTU', en: 'Compresses the payload to fit the MTU' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'IPv6 KHÔNG cho phép router trung gian phân mảnh (cũng bỏ luôn header checksum để tăng tốc chuyển tiếp): router hủy gói và báo nguồn qua ICMPv6 Packet Too Big.',
      en: 'IPv6 forbids fragmentation at intermediate routers (and omits header checksum): routers drop oversized packets and send ICMPv6 Packet Too Big.',
    },
  },
  {
    id: 'ch4-q3',
    chapterId: 4,
    difficulty: 'trap',
    prompt: {
      vi: 'Kỹ thuật Poisoned Reverse trong định tuyến Distance-Vector có đặc điểm nào sau đây?',
      en: 'Which statement is true about Poisoned Reverse in Distance-Vector routing?',
    },
    options: [
      { vi: 'Giải quyết triệt để mọi vòng lặp định tuyến ở mọi kích thước đồ thị', en: 'Completely solves routing loops of any size' },
      { vi: 'Phá được vòng lặp 2 nút (nếu Z đi tới X qua Y thì Z báo D_Z(X)=∞ cho Y), nhưng KHÔNG phá được vòng lặp ≥ 3 nút', en: 'Breaks 2-node loops (if Z routes to X via Y, Z advertises D_Z(X)=∞ to Y), but fails on loops of ≥ 3 nodes' },
      { vi: 'Chỉ áp dụng cho thuật toán Link-State (Dijkstra / OSPF)', en: 'Applies only to Link-State algorithms (Dijkstra / OSPF)' },
      { vi: 'Giới hạn số bước nhảy tối đa của gói tin còn 15', en: 'Limits maximum packet hops to 15' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Poisoned Reverse ngăn ping-pong giữa 2 nút láng giềng trực tiếp, nhưng vẫn bất lực trước vòng lặp Count-to-infinity gồm 3 nút trở lên.',
      en: 'Poisoned Reverse eliminates 2-node ping-pong loops, but loops involving 3 or more nodes can still occur.',
    },
  },
  {
    id: 'ch4-q4',
    chapterId: 4,
    difficulty: 'core',
    prompt: {
      vi: 'Trong BGP, khi có nhiều tuyến tới cùng một tiền tố đích, thứ tự ưu tiên chọn tuyến nào sau đây là ĐÚNG?',
      en: 'In BGP route selection, what is the correct priority order among multiple routes to the same prefix?',
    },
    options: [
      { vi: 'Shortest AS-PATH → Local Preference → Closest NEXT-HOP', en: 'Shortest AS-PATH → Local Preference → Closest NEXT-HOP' },
      { vi: 'Local Preference → Shortest AS-PATH → Closest NEXT-HOP (Hot-potato) → Tiêu chí phụ', en: 'Local Preference → Shortest AS-PATH → Closest NEXT-HOP (Hot-potato) → Additional criteria' },
      { vi: 'Closest NEXT-HOP → Shortest AS-PATH → Local Preference', en: 'Closest NEXT-HOP → Shortest AS-PATH → Local Preference' },
      { vi: 'Số lượng hop nội miền RIP nhỏ nhất → AS-PATH', en: 'Lowest intra-AS RIP hops → AS-PATH' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'BGP đặt chính sách lên hàng đầu: (1) Local Preference → (2) Shortest AS-PATH → (3) Closest NEXT-HOP (Hot-potato) → (4) Additional criteria.',
      en: 'BGP prioritizes policy first: (1) Local Preference → (2) Shortest AS-PATH → (3) Closest NEXT-HOP (hot-potato) → (4) tie-breakers.',
    },
  },
  // Chapter 5
  {
    id: 'ch5-q1',
    chapterId: 5,
    difficulty: 'calc',
    prompt: {
      vi: 'Trong CRC với dữ liệu D = 101110 và đa thức sinh G = 1001 (r = 3 bit), phần dư R chính xác thu được sau phép chia modulo-2 (XOR) là gì?',
      en: 'For CRC with data D = 101110 and generator G = 1001 (r = 3), what is the exact 3-bit remainder R from modulo-2 XOR division?',
    },
    options: [
      { vi: '011', en: '011' },
      { vi: '101', en: '101' },
      { vi: '001', en: '001' },
      { vi: '110', en: '110' },
    ],
    correctIndex: 0,
    explanation: {
      vi: 'Chia XOR 101110000 cho 1001: 1011⊕1001=010 → hạ 1 (101) → hạ 0 (1010⊕1001=011) → hạ 0 (110) → hạ 0 (1100⊕1001=101) → hạ 0 (1010⊕1001=011). Vậy R = 011!',
      en: 'Exact XOR division of 101110000 by 1001 yields remainder R = 011 (101110011 is divisible by 1001 in GF(2)).',
    },
  },
  {
    id: 'ch5-q2',
    chapterId: 5,
    difficulty: 'core',
    prompt: {
      vi: 'Hiệu suất kênh cực đại của Slotted ALOHA và Pure (unslotted) ALOHA lần lượt xấp xỉ bao nhiêu?',
      en: 'What are the maximum channel efficiencies of Slotted ALOHA and Pure (unslotted) ALOHA respectively?',
    },
    options: [
      { vi: '50% và 25%', en: '50% and 25%' },
      { vi: '37% (1/e) và 18% (1/2e)', en: '37% (1/e) and 18% (1/2e)' },
      { vi: '100% và 50%', en: '100% and 50%' },
      { vi: '63% và 37%', en: '63% and 37%' },
    ],
    correctIndex: 1,
    explanation: {
      vi: 'Slotted ALOHA đạt cực đại 1/e ≈ 37%. Pure ALOHA có khoảng dễ xung đột dài gấp đôi [t₀−1, t₀+1] nên hiệu suất giảm một nửa còn 1/(2e) ≈ 18%.',
      en: 'Slotted ALOHA peaks at 1/e ≈ 37%; Pure ALOHA’s 2x vulnerable interval halves max efficiency to 1/(2e) ≈ 18%.',
    },
  },
  {
    id: 'ch5-q3',
    chapterId: 5,
    difficulty: 'trap',
    prompt: {
      vi: 'Host A gửi datagram cho Host B ở một mạng LAN khác thông qua Router R (A → R → B). Trên chặng từ R sang B (LAN 2), các địa chỉ trong gói tin là gì?',
      en: 'Host A sends a datagram to Host B on a different LAN via Router R (A → R → B). On Link 2 (R → B), what are the IP and MAC headers?',
    },
    options: [
      { vi: 'IP: R → B; MAC: R_out → B', en: 'IP: R → B; MAC: R_out → B' },
      { vi: 'IP: A → B; MAC: A → B', en: 'IP: A → B; MAC: A → B' },
      { vi: 'IP: A → B; MAC: R_out → B', en: 'IP: A → B; MAC: R_out → B' },
      { vi: 'IP: A → R; MAC: R_out → B', en: 'IP: A → R; MAC: R_out → B' },
    ],
    correctIndex: 2,
    explanation: {
      vi: 'IP nguồn/đích (A → B) giữ nguyên xuyên suốt đầu-cuối (trừ khi qua NAT), còn địa chỉ MAC thay đổi theo từng chặng vật lý (LAN 2 dùng MAC_R_out → MAC_B).',
      en: 'IP addresses (A → B) persist end-to-end, while Layer-2 MAC addresses are rewritten per hop (MAC_R_out → MAC_B on LAN 2).',
    },
  },
  {
    id: 'ch5-q4',
    chapterId: 5,
    difficulty: 'core',
    prompt: {
      vi: 'Trong tổng hợp "A Day in the Life of a Web Request", thứ tự ĐÚNG của 5 giao thức diễn ra khi một laptop mới cắm vào LAN và truy cập www.google.com là gì?',
      en: 'In "A Day in the Life of a Web Request", what is the exact chronological order of protocols when a newly connected laptop visits www.google.com?',
    },
    options: [
      { vi: 'DNS → DHCP → ARP → TCP → HTTP', en: 'DNS → DHCP → ARP → TCP → HTTP' },
      { vi: 'DHCP → ARP → DNS → TCP (3-way) → HTTP', en: 'DHCP → ARP → DNS → TCP (3-way) → HTTP' },
      { vi: 'ARP → DHCP → TCP → DNS → HTTP', en: 'ARP → DHCP → TCP → DNS → HTTP' },
      { vi: 'DHCP → DNS → ARP → HTTP → TCP', en: 'DHCP → DNS → ARP → HTTP → TCP' },
    ],
    correctIndex: 1,
    explanation: {
      vi: '1) DHCP lấy IP/Gateway/DNS → 2) ARP tìm MAC của Gateway → 3) DNS phân giải IP Google → 4) TCP bắt tay 3 bước → 5) HTTP GET tải trang web.',
      en: '1) DHCP gets IP/Gateway/DNS → 2) ARP finds Gateway MAC → 3) DNS resolves Google IP → 4) TCP 3-way handshake → 5) HTTP GET.',
    },
  },
];
