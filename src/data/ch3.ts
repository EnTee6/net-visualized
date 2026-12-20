import type { Lesson } from '../types/course';

export const CHAPTER_3_LESSONS: Lesson[] = [
  {
    slug: 'mux-demux-udp',
    chapterId: 3,
    lessonNumber: 9,
    durationMin: 6,
    title: {
      vi: 'Ghép/Phân kênh (Mux/Demux) & Giao thức UDP',
      en: 'Multiplexing, Demultiplexing & UDP',
    },
    summary: {
      vi: 'Truyền thông giữa các tiến trình, phân kênh 2-tuple (UDP) vs 4-tuple (TCP), cấu trúc header 8 byte của UDP và thuật toán Internet Checksum.',
      en: 'Process-to-process delivery, 2-tuple UDP vs. 4-tuple TCP demultiplexing, 8-byte UDP header, and 16-bit 1’s-complement Internet Checksum.',
    },
    objectives: [
      { vi: 'Phân biệt truyền thông giữa các Host (Network) và giữa các Process (Transport)', en: 'Distinguish host-to-host (Network) vs. process-to-process (Transport)' },
      { vi: 'Phân biệt quy tắc phân kênh 2-tuple của UDP và 4-tuple của TCP', en: 'Contrast 2-tuple UDP vs. 4-tuple TCP demultiplexing' },
      { vi: 'Nhớ 4 trường trong UDP header 8 byte và lý do ứng dụng chọn UDP', en: 'Recall the 8-byte UDP header fields and why apps pick UDP' },
      { vi: 'Tính thành thạo Internet Checksum 16-bit có cộng nhớ vòng (wraparound) và bù 1', en: 'Compute 16-bit Internet Checksum with wraparound carry and 1’s complement' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Host vs Process', en: 'Host vs Process' },
        title: { vi: 'Tầng Giao vận: Cầu nối logic giữa các Tiến trình', en: 'Transport layer: Logical communication between Processes' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Nếu tầng Mạng giống dịch vụ bưu điện chuyển thư giữa 2 ngôi nhà (Host-to-Host), thì tầng Giao vận giống hai người đại diện Ann và Bill phân phát từng lá thư tới đúng 12 đứa trẻ trong mỗi nhà (Process-to-Process).',
            en: 'If the Network layer is the postal service delivering letters between two houses (hosts), the Transport layer is Ann and Bill collecting and distributing letters to the 12 kids inside (processes).',
          },
          {
            vi: 'Tại máy gửi (Multiplexing), tầng giao vận gom dữ liệu từ nhiều socket và gắn header tầng giao vận (chứa source/dest port) thành segment. Tại máy nhận (Demultiplexing), nó đọc port trong header để chuyển đúng segment lên socket đích.',
            en: 'Multiplexing gathers data from multiple sockets and adds transport headers; Demultiplexing uses header port fields to deliver received segments to the correct socket.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: '2-tuple vs 4-tuple', en: '2-tuple vs 4-tuple' },
        title: { vi: 'Phân kênh không kết nối (UDP) vs. Hướng kết nối (TCP)', en: 'Connectionless (UDP) vs. Connection-oriented (TCP) Demux' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Socket UDP chỉ được định danh bởi cặp 2 thành phần (Destination IP, Destination Port). Do đó mọi gói UDP gửi tới cùng cổng đích — dù xuất phát từ các máy khách khác nhau — đều đi vào CÙNG một socket trên server.',
            en: 'A UDP socket is identified by a 2-tuple (Dest IP, Dest Port). Segments from different clients targeting the same port are directed to the SAME server socket.',
          },
          {
            vi: 'Ngược lại, socket TCP định danh bởi bộ 4 thành phần (Source IP, Source Port, Dest IP, Dest Port). Một web server phục vụ nhiều khách cùng cổng 80 sẽ mở một socket riêng biệt cho từng kết nối client.',
            en: 'A TCP socket is identified by a 4-tuple (Src IP, Src Port, Dest IP, Dest Port), allowing a web server on port 80 to isolate every client into its own dedicated socket.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Giao thức', en: 'Protocol' },
              { vi: 'Khóa định danh Socket', en: 'Demux Key' },
              { vi: 'Hành vi tại Server', en: 'Server Behavior' },
            ],
            rows: [
              ['UDP', '(Dest IP, Dest Port)', { vi: 'Dùng chung 1 socket cho mọi client', en: 'One shared socket for all clients' }],
              ['TCP', '(Src IP, Src Port, Dest IP, Dest Port)', { vi: '1 socket riêng cho mỗi kết nối client', en: 'Separate socket per client connection' }],
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'UDP & Checksum', en: 'UDP & Checksum' },
        title: { vi: 'Header UDP 8 byte & Thuật toán Internet Checksum', en: '8-Byte UDP Header & Internet Checksum' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'UDP (RFC 768) cực kỳ tinh gọn: không mất RTT thiết lập kết nối, không lưu trạng thái, không bị kiểm soát tắc nghẽn bóp băng thông và header chỉ vỏn vẹn 8 byte (Source Port 16b, Dest Port 16b, Length 16b tính cả header, Checksum 16b). Thường dùng cho DNS, SNMP và streaming thời gian thực.',
            en: 'UDP (RFC 768) adds zero handshake delay, no connection state, no congestion throttling, and only an 8-byte header (Src Port, Dest Port, Length, Checksum)—ideal for DNS, SNMP, and real-time media.',
          },
          {
            vi: 'Internet Checksum coi segment là dãy các số nguyên 16-bit, cộng nhị phân có cộng nhớ vòng (wraparound carry: bit tràn ở vị trí 17 đem cộng vào bit thấp nhất), rồi lấy bù 1 (đảo tất cả bit 0 ↔ 1). Bên nhận cộng lại toàn bộ để phát hiện lỗi bit (lưu ý: không đảm bảo 100% nếu 2 lỗi triệt tiêu nhau).',
            en: 'Internet Checksum sums 16-bit words using 1’s-complement arithmetic (wrapping carryout back to the LSB) and flips every bit. The receiver checks for bit errors (note: weak against compensating errors).',
          },
        ],
        blocks: [
          {
            type: 'code',
            caption: { vi: 'Ví dụ tính Checksum 16-bit (Slide 3-21)', en: '16-bit Checksum Example (Slide 3-21)' },
            code: `  1110011001100110\n+ 1101010101010101\n------------------\n1 1011101110111011  (carryout = 1 → wraparound +1)\n= 1011101110111100  (sum)\n~ 0100010001000011  (1's complement = Checksum)`,
          },
        ],
      },
    ],
  },
  {
    slug: 'rdt-pipelining',
    chapterId: 3,
    lessonNumber: 10,
    durationMin: 8,
    title: {
      vi: 'Truyền tin cậy: rdt1.0–3.0, Go-Back-N & Selective Repeat',
      en: 'Reliable Data Transfer: rdt1.0–3.0, GBN & SR',
    },
    summary: {
      vi: 'Tiến hóa giao thức truyền tin cậy qua lỗi bit và mất gói, hiệu suất cực thấp của Stop-and-Wait và cơ chế Pipelining (GBN vs SR).',
      en: 'Evolution of rdt across bit errors and packet loss, stop-and-wait utilization bottleneck, and Pipelined protocols (Go-Back-N vs. Selective Repeat).',
    },
    objectives: [
      { vi: 'Giải thích lý do tiến hóa từ rdt2.0 → rdt2.1 (seq 0/1) → rdt2.2 (bỏ NAK) → rdt3.0 (timer)', en: 'Trace why rdt evolves from 2.0 → 2.1 (1-bit seq) → 2.2 (NAK-free) → 3.0 (timer)' },
      { vi: 'Tính hiệu suất sử dụng kênh của Stop-and-Wait U = (L/R) / (RTT + L/R)', en: 'Calculate Stop-and-Wait sender utilization U = (L/R)/(RTT + L/R)' },
      { vi: 'So sánh Go-Back-N (ACK tích lũy, 1 timer) và Selective Repeat (ACK riêng, buffer nhận)', en: 'Compare Go-Back-N (cumulative ACK, 1 timer) vs. Selective Repeat (individual ACK, buffering)' },
      { vi: 'Chứng minh điều kiện kích thước cửa sổ Selective Repeat: N ≤ 2^(k-1)', en: 'Explain the Selective Repeat window bound N ≤ 2^(k-1)' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'rdt2.0 → rdt2.2', en: 'rdt2.0 → 2.2' },
        title: { vi: 'Xử lý lỗi bit: Lỗ hổng rdt2.0, Số thứ tự 0/1 & Bỏ NAK', en: 'Bit errors: rdt2.0 flaw, Sequence numbers & NAK-free rdt2.2' },
        kind: 'how',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'rdt2.0 dùng checksum + ACK/NAK nhưng mắc lỗi chết người: nếu chính gói ACK/NAK bị hỏng bit, bên gửi không biết bên nhận đã nhận được dữ liệu chưa — nếu gửi lại mù quáng sẽ tạo dữ liệu trùng lặp (duplicate).',
            en: 'rdt2.0 adds checksums and ACK/NAK, but has a fatal flaw: if an ACK/NAK is corrupted, blind retransmission causes duplicate data delivery.',
          },
          {
            vi: 'rdt2.1 khắc phục bằng cách gắn số thứ tự 1-bit (0 hoặc 1) để bên nhận nhận diện và bỏ qua gói trùng. rdt2.2 tối giản thêm bằng cách bỏ hẳn NAK: bên nhận gửi ACK kèm số thứ tự gói hợp lệ gần nhất; nhận 2 ACK giống nhau (duplicate ACK) có tác dụng y hệt NAK!',
            en: 'rdt2.1 adds a 1-bit sequence number (0, 1) so duplicates are detected and discarded. rdt2.2 eliminates NAKs entirely: duplicate ACKs for the last good packet trigger retransmission.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'rdt3.0 & Hiệu suất', en: 'rdt3.0 & Util' },
        title: { vi: 'Mất gói (rdt3.0 Timer) & Điểm yếu của Stop-and-Wait', en: 'Packet loss (rdt3.0 Timer) & Stop-and-Wait bottleneck' },
        kind: 'problem',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Khi kênh truyền có thể làm MẤT gói tin hoặc mất ACK, rdt3.0 thêm bộ định thời đếm ngược (countdown timer) ở bên gửi: hết thời gian chờ chưa thấy ACK thì phát lại (số thứ tự 0/1 tự động xử lý gói trễ/trùng).',
            en: 'When packets or ACKs can be lost, rdt3.0 adds a sender countdown timer to retransmit on timeout (sequence numbers gracefully handle delayed duplicates).',
          },
          {
            vi: 'Tuy đúng đắn nhưng Stop-and-Wait lãng phí băng thông khủng khiếp: trên đường truyền 1 Gbps, RTT = 30 ms, gói 8000 bit (L/R = 8 μs), hiệu suất sử dụng bên gửi chỉ đạt 0.00027 (tương đương 33 KB/s trên mạng 1 Gbps!). Pipelining cho phép nhiều gói đang bay trên đường cùng lúc để nhân hiệu suất lên N lần.',
            en: 'Stop-and-wait starves high-speed links: on a 1 Gbps link with 30 ms RTT and 8000-bit packets (L/R = 8 μs), utilization is just 0.00027 (33 KB/s!). Pipelining lets N packets be in-flight simultaneously.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Hiệu suất Stop-and-Wait (Slide 3-44)', en: 'Stop-and-Wait Utilization (Slide 3-44)' },
            expression: 'U_sender = (L / R) / (RTT + L / R) = 0.008 / 30.008 = 0.00027',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Go-Back-N (GBN)', en: 'Go-Back-N' },
        title: { vi: 'Pipelining: Go-Back-N (ACK tích lũy, không buffer nhận)', en: 'Go-Back-N: Cumulative ACKs & Single Timer' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Trong Go-Back-N, bên gửi có cửa sổ kích thước N và duy trì ĐÚNG 1 timer cho gói chưa được ACK lâu nhất. Bên nhận dùng ACK tích lũy — ACK(n) xác nhận đã nhận đúng tất cả gói tới tận n — và KHÔNG lưu đệm gói đến sai thứ tự (hủy bỏ và gửi lại ACK cho gói đúng thứ tự cao nhất).',
            en: 'Go-Back-N uses a sender window of N packets and a single timer for the oldest unacked packet. The receiver sends cumulative ACKs and discards out-of-order packets without buffering.',
          },
          {
            vi: 'Nhược điểm của GBN: chỉ một gói bị mất khiến khi timeout, bên gửi phải phát lại gói đó VÀ toàn bộ các gói có số thứ tự lớn hơn trong cửa sổ.',
            en: 'Trade-off: losing a single packet forces GBN to retransmit that packet and all subsequent unacked packets in the window upon timeout.',
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Selective Repeat', en: 'Selective Repeat' },
        title: { vi: 'Selective Repeat & Nghịch lý kích thước cửa sổ', en: 'Selective Repeat & Window-Size Dilemma' },
        kind: 'tradeoff',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Selective Repeat (SR) khắc phục việc phát lại thừa: bên nhận có bộ đệm (buffer) giữ lại các gói đến sai thứ tự và gửi ACK riêng lẻ cho từng gói; bên gửi duy trì timer riêng cho mỗi gói chưa được ACK và chỉ gửi lại đúng gói bị timeout.',
            en: 'Selective Repeat buffers out-of-order packets at the receiver with individual ACKs and per-packet sender timers, retransmitting only timed-out packets.',
          },
          {
            vi: 'Nghịch lý SR (Slide 3-57): nếu không gian số thứ tự chỉ có 4 giá trị {0, 1, 2, 3} mà cửa sổ N = 3, bên nhận sẽ không thể phân biệt gói pkt0 gửi lại (vì mất ACK) với gói pkt0 mới của chu kỳ sau! Để tuyệt đối tránh nhập nhằng, kích thước cửa sổ phải thỏa mãn N ≤ nửa không gian số thứ tự.',
            en: 'SR Dilemma (Slide 3-57): with seq space {0,1,2,3} and window N = 3, the receiver cannot tell a retransmitted old pkt0 from a new pkt0. To prevent ambiguity, window size must satisfy N ≤ half the sequence space.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Điều kiện an toàn của Selective Repeat', en: 'Selective Repeat safety bound' },
            expression: 'N ≤ 2^(k - 1)',
            note: { vi: 'k là số bit của số thứ tự.', en: 'k is the number of bits in a sequence number.' },
          },
        ],
      },
    ],
  },
  {
    slug: 'tcp-mechanics',
    chapterId: 3,
    lessonNumber: 11,
    durationMin: 8,
    title: {
      vi: 'TCP: Segment, Ước lượng RTT, Flow Control & Bắt tay 3 bước',
      en: 'TCP: Segment, RTT Estimation, Flow Control & Handshake',
    },
    summary: {
      vi: 'Cấu trúc TCP header 20 byte, công thức EWMA tính TimeoutInterval, Fast Retransmit sau 3 Duplicate ACKs, điều khiển luồng rwnd và quy trình đóng/mở kết nối.',
      en: '20-byte TCP header, EWMA TimeoutInterval, Triple-Dup-ACK Fast Retransmit, rwnd flow control, 3-way handshake, and 4-way FIN teardown.',
    },
    objectives: [
      { vi: 'Hiểu ý nghĩa số thứ tự theo Byte (Seq #) và ACK tích lũy (next expected byte) của TCP', en: 'Interpret TCP byte-stream sequence numbers and cumulative ACK numbers' },
      { vi: 'Tính chính xác EstimatedRTT, DevRTT và TimeoutInterval theo EWMA', en: 'Compute EstimatedRTT, DevRTT, and TimeoutInterval using EWMA' },
      { vi: 'Giải thích cơ chế Fast Retransmit (3 duplicate ACKs) và Flow Control (rwnd)', en: 'Explain Triple-Dup-ACK Fast Retransmit and rwnd Flow Control' },
      { vi: 'Nắm trọn 3-way Handshake (SYN/SYN-ACK/ACK) và 4-way Closing (FIN/TIMED_WAIT)', en: 'Trace the 3-way handshake and 4-way connection teardown' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'TCP Segment', en: 'TCP Segment' },
        title: { vi: 'Cấu trúc TCP Segment 20 byte & Dòng byte tin cậy', en: '20-Byte TCP Header & Byte-Stream Numbering' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'TCP là giao thức điểm-điểm, toàn song công (full-duplex), truyền dòng byte có thứ tự được chia nhỏ tối đa bằng MSS (Maximum Segment Size). Header chuẩn dài 20 byte gồm: Src/Dest Port (16b), Sequence Number (32b — chỉ số byte đầu tiên của segment), Ack Number (32b — chỉ số byte tiếp theo bên nhận mong đợi, ACK tích lũy), cờ điều khiển (URG, ACK, PSH, RST, SYN, FIN), Receive Window rwnd (16b) và Checksum.',
            en: 'TCP provides a reliable, full-duplex, in-order byte stream segmented by MSS. Its standard 20-byte header carries Ports, 32-bit Seq # (first byte offset), 32-bit cumulative Ack # (next expected byte), flags (U/A/P/R/S/F), rwnd, and Checksum.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'RTT & Fast Retransmit', en: 'RTT & Fast Retransmit' },
        title: { vi: 'Ước lượng RTT động & Phát lại nhanh (Fast Retransmit)', en: 'EWMA RTT Estimation & Triple-Dup-ACK Fast Retransmit' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Timeout quá ngắn gây phát lại thừa; quá dài khiến phản ứng mất gói chậm. TCP đo SampleRTT (bỏ qua các gói phải phát lại) và làm mượt theo trung bình động hàm mũ EWMA (α = 0.125, β = 0.25), cộng biên an toàn 4×DevRTT.',
            en: 'TCP tracks SampleRTT (ignoring retransmissions) using EWMA (α = 0.125, β = 0.25) and sets TimeoutInterval with a 4×DevRTT safety margin.',
          },
          {
            vi: 'Để không phải chờ hết timeout dài, TCP cài đặt Fast Retransmit: ngay khi bên gửi nhận 3 ACK trùng lặp (triple duplicate ACK — tức tổng cộng 4 ACK cho cùng một byte), nó phát lại ngay lập tức segment chưa được ACK có số thứ tự nhỏ nhất!',
            en: 'To avoid waiting for long timeouts, Fast Retransmit immediately resends the smallest unacked segment upon receiving 3 duplicate ACKs (4 total ACKs for the same byte).',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Bộ 3 công thức Timeout TCP', en: 'TCP Timeout Formulas' },
            expression: 'EstRTT = 0.875·EstRTT + 0.125·SampleRTT\nDevRTT = 0.75·DevRTT + 0.25·|SampleRTT − EstRTT|\nTimeoutInterval = EstRTT + 4·DevRTT',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Flow Control rwnd', en: 'Flow Control' },
        title: { vi: 'Điều khiển luồng (Flow Control) bằng cửa sổ rwnd', en: 'Flow Control via Receiver Window (rwnd)' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Điều khiển luồng giúp bên gửi không bắn dữ liệu nhanh hơn tốc độ ứng dụng bên nhận đọc ra khỏi bộ đệm (RcvBuffer, mặc định 4096 byte). Bên nhận thông báo dung lượng trống còn lại qua trường rwnd trong mỗi TCP header phản hồi.',
            en: 'Flow control prevents the sender from overflowing the receiver’s buffer (RcvBuffer, default 4096 B). The receiver advertises free buffer space in every TCP header’s rwnd field.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Ràng buộc dữ liệu chưa xác nhận', en: 'Unacked data constraint' },
            expression: 'LastByteSent − LastByteAcked ≤ rwnd',
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Bắt tay 3 bước & FIN', en: '3-Way & 4-Way' },
        title: { vi: 'Thiết lập kết nối (3-way Handshake) & Đóng kết nối (4-way)', en: '3-Way Handshake & 4-Way Teardown' },
        kind: 'how',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Bắt tay 2 bước không an toàn khi mạng có trễ biến thiên và phát lại (dễ tạo kết nối mở nửa vời half-open hoặc chấp nhận gói cũ). TCP dùng 3-way Handshake để đồng bộ hóa số thứ tự khởi tạo x, y cho cả hai chiều.',
            en: '2-way handshakes fail under variable delays and retransmissions (half-open connections). TCP uses a 3-way handshake to synchronize initial sequence numbers x and y bidirectionally.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: 'Mở 1: SYN=1, Seq=x', en: 'Open 1: SYN=1, Seq=x' }, detail: { vi: 'Client gửi SYN, chuyển sang trạng thái SYN_SENT.', en: 'Client sends SYN, enters SYN_SENT.' } },
              { title: { vi: 'Mở 2: SYN=1, Seq=y, ACK=x+1', en: 'Open 2: SYN=1, Seq=y, ACK=x+1' }, detail: { vi: 'Server cấp phát buffer, chuyển sang SYN_RCVD.', en: 'Server allocates buffers, enters SYN_RCVD.' } },
              { title: { vi: 'Mở 3: ACK=y+1 (+ dữ liệu)', en: 'Open 3: ACK=y+1 (+ optional data)' }, detail: { vi: 'Cả hai vào ESTABLISHED và sẵn sàng truyền dữ liệu.', en: 'Both sides enter ESTABLISHED.' } },
              { title: { vi: 'Đóng 4 bước: FIN → ACK → FIN → ACK', en: '4-Way Close: FIN → ACK → FIN → ACK' }, detail: { vi: 'Client chờ TIMED_WAIT (2×MSL) để đảm bảo ACK cuối không bị mất trước khi CLOSED.', en: 'Client waits 2×MSL in TIMED_WAIT before CLOSED in case final ACK is lost.' } },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'tcp-congestion-control',
    chapterId: 3,
    lessonNumber: 12,
    durationMin: 8,
    title: {
      vi: 'Kiểm soát Tắc nghẽn TCP, Thông lượng & Tính công bằng',
      en: 'TCP Congestion Control, Throughput & Fairness',
    },
    summary: {
      vi: '3 kịch bản chi phí tắc nghẽn, Slow Start, Congestion Avoidance (AIMD), phân biệt TCP Tahoe vs TCP Reno (Fast Recovery), công thức Mathis và tính công bằng.',
      en: 'Three congestion cost scenarios, Slow Start, AIMD Congestion Avoidance, TCP Tahoe vs. Reno Fast Recovery, Mathis throughput, and AIMD fairness.',
    },
    objectives: [
      { vi: 'Phân biệt Congestion Control (bảo vệ mạng) với Flow Control (bảo vệ bên nhận)', en: 'Distinguish Congestion Control (network protection) from Flow Control (receiver protection)' },
      { vi: 'Nắm rõ 3 pha: Slow Start (hàm mũ), Congestion Avoidance (tuyến tính) và Fast Recovery', en: 'Trace Slow Start (exponential), Congestion Avoidance (linear), and Fast Recovery' },
      { vi: 'Phân biệt phản ứng mất gói của TCP Tahoe và TCP Reno khi gặp Timeout vs 3 Dup ACKs', en: 'Contrast TCP Tahoe vs. TCP Reno on Timeout vs. 3 Duplicate ACKs' },
      { vi: 'Áp dụng công thức thông lượng 3W/(4·RTT), Mathis và giải thích tính công bằng AIMD', en: 'Apply 3W/(4·RTT) and Mathis throughput formulas and explain AIMD fairness' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: '3 kịch bản tắc nghẽn', en: 'Congestion costs' },
        title: { vi: 'Tắc nghẽn là gì & 3 kịch bản chi phí tắc nghẽn', en: 'What is Congestion & 3 Cost Scenarios' },
        kind: 'problem',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Tắc nghẽn xảy ra khi quá nhiều nguồn gửi quá nhiều dữ liệu vượt quá khả năng xử lý của mạng, biểu hiện qua mất gói (tràn buffer router) và trễ hàng đợi kéo dài. TCP dùng hướng tiếp cận End-to-End (tự suy đoán tắc nghẽn qua mất gói, không cần router báo hiệu như ECN/ATM).',
            en: 'Congestion happens when too many sources send too fast for the network, causing buffer drops and long delays. TCP uses end-to-end congestion control inferred from packet loss.',
          },
          {
            vi: 'Ba kịch bản chứng minh cái giá của tắc nghẽn: (1) Buffer vô hạn → trễ tăng vô cùng khi tải chạm R/2; (2) Buffer hữu hạn → phải phát lại gói mất và gói timeout sớm làm giảm goodput; (3) Đa chặng (multihop) → gói bị drop ở chặng sau làm uổng phí toàn bộ công sức truyền ở các chặng trước (sụp đổ tắc nghẽn — congestion collapse!).',
            en: 'Three scenarios expose congestion costs: (1) infinite buffers → exploding delay near R/2; (2) finite buffers → retransmissions & duplicates waste capacity; (3) multihop → downstream drops waste all upstream work (congestion collapse).',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Slow Start & AI', en: 'Slow Start & AI' },
        title: { vi: 'Cửa sổ cwnd: Slow Start (Tăng mũ) → Congestion Avoidance (Tăng đều)', en: 'cwnd dynamics: Slow Start → Congestion Avoidance' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Bên gửi giới hạn lượng dữ liệu đang bay theo min(cwnd, rwnd), nên tốc độ gửi xấp xỉ cwnd / RTT. Ban đầu trong pha Slow Start, cwnd khởi điểm 1 MSS và TĂNG GẤP ĐÔI sau mỗi RTT (cộng 1 MSS cho mỗi ACK nhận được) để nhanh chóng thăm dò băng thông.',
            en: 'TCP caps in-flight bytes at min(cwnd, rwnd), yielding sending rate ≈ cwnd / RTT. In Slow Start, cwnd begins at 1 MSS and DOUBLES every RTT (+1 MSS per ACK) to probe capacity rapidly.',
          },
          {
            vi: 'Ngay khi cwnd chạm ngưỡng ssthresh (mặc định 64 KB), TCP chuyển sang pha Congestion Avoidance (Additive Increase): tăng thận trọng thêm đúng 1 MSS sau mỗi RTT (tức +MSS×(MSS/cwnd) mỗi ACK).',
            en: 'Once cwnd reaches ssthresh, TCP enters Congestion Avoidance (Additive Increase), growing conservatively by +1 MSS per RTT.',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Tahoe vs Reno', en: 'Tahoe vs Reno' },
        title: { vi: 'Phản ứng mất gói: TCP Tahoe vs. TCP Reno (Fast Recovery)', en: 'Loss reaction: TCP Tahoe vs. TCP Reno' },
        kind: 'tradeoff',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Mất gói do Timeout báo hiệu tắc nghẽn nghiêm trọng (không còn gói nào qua được); mất gói do 3 Duplicate ACKs nhẹ hơn (các gói sau vẫn lọt tới đích).',
            en: 'A Timeout signals severe congestion (no segments getting through); 3 Duplicate ACKs signal milder loss (subsequent segments still arrive).',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Sự kiện mất gói', en: 'Loss Event' },
              { vi: 'TCP Tahoe', en: 'TCP Tahoe' },
              { vi: 'TCP Reno', en: 'TCP Reno' },
            ],
            rows: [
              ['Timeout', 'ssthresh = cwnd/2, cwnd = 1 MSS (Slow Start)', 'ssthresh = cwnd/2, cwnd = 1 MSS (Slow Start)'],
              ['3 Duplicate ACKs', 'ssthresh = cwnd/2, cwnd = 1 MSS (Slow Start)', 'ssthresh = cwnd/2, cwnd = ssthresh (+3 MSS Fast Recovery)'],
            ],
          },
          {
            type: 'callout',
            variant: 'tip',
            label: { vi: 'Thử ngay trên Phòng Lab', en: 'Try it in Playground' },
            text: {
              vi: 'Chuyển sang tab Phòng Lab → TCP Congestion Control để tiêm lỗi 3 Dup ACKs và Timeout rồi xem đồ thị răng cưa Tahoe vs. Reno chạy trực tiếp!',
              en: 'Switch to Playground → TCP Congestion Control to inject 3 Dup ACKs and Timeouts and watch Tahoe vs. Reno sawtooth curves live!',
            },
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Throughput & Fairness', en: 'Throughput & Fairness' },
        title: { vi: 'Thông lượng TCP (Mathis) & Tính công bằng AIMD', en: 'TCP Throughput (Mathis) & AIMD Fairness' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Trong trạng thái ổn định dao động răng cưa giữa W/2 và W, thông lượng trung bình của TCP là (3/4)·(W / RTT). Với xác suất mất gói L, công thức Mathis cho thấy để chạy 10 Gbps (MSS=1500B, RTT=100ms) cần W = 83,333 segments và tỉ lệ mất gói cực nhỏ L = 2×10⁻¹⁰.',
            en: 'Oscillating between W/2 and W, average TCP throughput is (3/4)(W/RTT). By the Mathis formula, sustaining 10 Gbps (1500B MSS, 100ms RTT) demands W = 83,333 segments and L = 2×10⁻¹⁰.',
          },
          {
            vi: 'Nhờ cơ chế tăng cộng (slope +1) và giảm nhân (chia đôi về gốc tọa độ), K phiên TCP cùng chia sẻ đường truyền R sẽ hội tụ công bằng về R/K. Ngoại lệ: lưu lượng UDP không giảm tốc khi nghẽn, và ứng dụng mở nhiều kết nối TCP song song (vd: 11 kết nối mới cạnh tranh với 9 kết nối cũ) sẽ chiếm tới 11/20 ≈ một nửa băng thông!',
            en: 'AIMD’s additive slope (+1) and multiplicative halving converge K TCP flows to equal R/K shares. Caveats: UDP doesn’t throttle, and apps opening parallel TCP connections grab unfair bandwidth shares.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Thông lượng TCP trung bình & Mathis', en: 'Average TCP & Mathis Throughput' },
            expression: 'Throughput = (3/4) · (W / RTT)   |   Mathis = (1.22 · MSS) / (RTT · √L)',
          },
        ],
      },
    ],
  },
];
