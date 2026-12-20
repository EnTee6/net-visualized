import type { Lesson } from '../types/course';

export const CHAPTER_1_LESSONS: Lesson[] = [
  {
    slug: 'internet-edge-core',
    chapterId: 1,
    lessonNumber: 1,
    durationMin: 6,
    title: {
      vi: 'Internet, Network Edge & Môi trường truyền dẫn',
      en: 'The Internet, Network Edge & Physical Media',
    },
    summary: {
      vi: 'Cấu trúc hạ tầng của Internet, giao thức mạng, mạng truy nhập DSL/HFC/WiFi và cách gói tin được đẩy lên đường truyền vật lý.',
      en: 'Nuts-and-bolts Internet structure, network protocols, DSL/HFC/WiFi access networks, and physical transmission media.',
    },
    objectives: [
      {
        vi: 'Phân biệt hai góc nhìn về Internet: hạ tầng vật lý và hạ tầng dịch vụ',
        en: 'Distinguish nuts-and-bolts vs. services views of the Internet',
      },
      {
        vi: 'Nắm rõ 3 thành phần định nghĩa một Protocol mạng',
        en: 'Identify the 3 elements defining any network protocol',
      },
      {
        vi: 'So sánh mạng truy nhập DSL (riêng biệt) và Cable HFC (dùng chung)',
        en: 'Compare dedicated DSL vs. shared HFC Cable access networks',
      },
      {
        vi: 'Tính trễ truyền dẫn gói tin L/R và phân loại môi trường hữu tuyến/vô tuyến',
        en: 'Compute packet transmission delay L/R and classify physical media',
      },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Hạ tầng Internet', en: 'Nuts & bolts' },
        title: { vi: 'Internet là mạng của các mạng', en: 'A network of networks' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Nhìn từ góc độ cấu tạo (nuts-and-bolts), Internet kết nối hàng tỷ thiết bị đầu cuối (hosts / end systems) chạy ứng dụng mạng thông qua các đường truyền (communication links) và bộ chuyển mạch gói (packet switches: router và link-layer switch).',
            en: 'From a nuts-and-bolts view, the Internet interconnects billions of hosts (end systems) running network apps via communication links and packet switches (routers and link-layer switches).',
          },
          {
            vi: 'Từ góc độ dịch vụ, Internet cung cấp hạ tầng truyền dữ liệu và giao diện lập trình (socket hooks) cho các ứng dụng phân tán như Web, VoIP, email, game hay thiết bị IoT. Các chuẩn mở được công bố qua RFC bởi tổ chức IETF.',
            en: 'From a services view, it provides communication infrastructure and socket programming hooks to distributed apps. Open standards are published as RFCs by the IETF.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'insight',
            label: { vi: 'Định nghĩa Protocol', en: 'What is a Protocol?' },
            text: {
              vi: 'Giao thức mạng quy định 3 yếu tố: định dạng (format), thứ tự (order) của thông điệp gửi/nhận giữa các thực thể mạng, và hành động (actions) thực hiện khi gửi hoặc nhận thông điệp.',
              en: 'A protocol defines the format, order of messages sent and received among network entities, and the actions taken on message transmission or receipt.',
            },
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'DSL vs Cable HFC', en: 'DSL vs HFC' },
        title: { vi: 'Mạng truy nhập: DSL riêng biệt vs. Cable HFC dùng chung', en: 'Access networks: Dedicated DSL vs. Shared HFC' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'DSL tận dụng đường dây điện thoại sẵn có nối riêng từ nhà đến tổng đài DSLAM. Dữ liệu và thoại đi ở các dải tần khác nhau qua splitter, không chia sẻ băng thông với hàng xóm (24–52 Mbps tải xuống, 3.5–16 Mbps tải lên).',
            en: 'DSL reuses existing telephone lines with a dedicated connection to the central office DSLAM. Voice and data share frequencies via a splitter (24–52 Mbps downstream, 3.5–16 Mbps upstream).',
          },
          {
            vi: 'Cable HFC (Hybrid Fiber Coax) sử dụng FDM ghép nhiều kênh TV, dữ liệu và điều khiển trên cùng mạng cáp đồng trục dùng chung nối tới CMTS, đạt tốc độ bất đối xứng 40 Mbps – 1.2 Gbps tải xuống và 30–100 Mbps tải lên.',
            en: 'Cable HFC uses FDM to multiplex video, data, and control channels over a shared coax network to the CMTS, achieving asymmetric 40 Mbps–1.2 Gbps downstream and 30–100 Mbps upstream.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Mạng truy nhập', en: 'Access Type' },
              { vi: 'Chia sẻ kênh', en: 'Sharing' },
              { vi: 'Tốc độ tiêu biểu', en: 'Typical Rate' },
            ],
            rows: [
              ['DSL (DSLAM)', { vi: 'Riêng biệt (dedicated)', en: 'Dedicated' }, '24–52 Mbps ↓ / 3.5–16 Mbps ↑'],
              ['Cable HFC (CMTS)', { vi: 'Dùng chung (shared)', en: 'Shared' }, '40 Mbps–1.2 Gbps ↓ / 30–100 Mbps ↑'],
              ['WiFi (802.11b/g/n)', { vi: 'Dùng chung (~10–30 m)', en: 'Shared (~100 ft)' }, '11 / 54 / 450 Mbps'],
              ['4G / 5G Cellular', { vi: 'Dùng chung (~10 km)', en: 'Shared (~10 km)' }, '10s–100s Mbps'],
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Hàm gửi gói tin', en: 'Host sending' },
        title: { vi: 'Đóng gói thông điệp & Trễ truyền dẫn L/R', en: 'Packetizing messages & Transmission delay L/R' },
        kind: 'how',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Thiết bị đầu cuối nhận thông điệp ứng dụng, chia thành các gói tin (packets) có độ dài L bit rồi đẩy từng bit ra đường truyền với tốc độ truyền dẫn (transmission rate / bandwidth) là R bit/giây.',
            en: 'An end host breaks an application message into chunks (packets) of length L bits and transmits them onto the access link at transmission rate (bandwidth) R bits/sec.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Trễ truyền dẫn gói tin', en: 'Packet transmission delay' },
            expression: 'd_trans = L / R',
            note: {
              vi: 'Thời gian cần thiết để đẩy toàn bộ L bit của gói tin lên đường truyền tốc độ R bps.',
              en: 'Time needed to push all L bits of a packet onto a link of rate R bps.',
            },
          },
          {
            type: 'stat',
            value: '0.1 ms',
            label: { vi: 'Ví dụ chuẩn từ Slide 1-24', en: 'Slide 1-24 benchmark' },
            detail: {
              vi: 'Gói L = 10 Kbits trên đường truyền R = 100 Mbps mất 10,000 / 100,000,000 = 0.0001 s.',
              en: 'L = 10 Kbits on R = 100 Mbps takes 10,000 / 100,000,000 = 0.0001 s.',
            },
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Môi trường vật lý', en: 'Physical media' },
        title: { vi: 'Hữu tuyến (Guided) vs. Vô tuyến (Unguided)', en: 'Guided vs. Unguided physical media' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Môi trường hữu tuyến dẫn tín hiệu trong chất rắn: Cáp xoắn đôi (Twisted Pair — Cat 5: 100 Mbps/1 Gbps, Cat 6: 10 Gbps), Cáp đồng trục (Coaxial broadband) và Cáp quang (Fiber optic: xung ánh sáng 10–100 Gbps, tỉ lệ lỗi rất thấp, miễn nhiễu điện từ).',
            en: 'Guided media propagate signals in solid media: Twisted Pair (Cat 5: 100 Mbps/1 Gbps, Cat 6: 10 Gbps), Coaxial broadband cable, and Fiber optic glass (10–100 Gbps light pulses, low error rate, immune to EM noise).',
          },
          {
            vi: 'Môi trường vô tuyến phát sóng quảng bá (broadcast, half-duplex), chịu tác động của phản xạ (reflection), vật cản (obstruction) và giao thoa (interference): vi ba, WiFi, 4G/5G, Bluetooth và vệ tinh (vệ tinh địa tĩnh có trễ 270 msec; Starlink < 100 Mbps).',
            en: 'Unguided radio broadcasts in open air (half-duplex), impacted by reflection, obstruction, and interference: microwave, WiFi, 4G/5G, Bluetooth, and satellite (geostationary ~270 msec delay; Starlink < 100 Mbps).',
          },
        ],
        blocks: [
          {
            type: 'checklist',
            items: [
              { vi: 'Internet = Hosts + Links + Packet Switches, chuẩn hóa bằng IETF RFC.', en: 'Internet = Hosts + Links + Packet Switches, standardized via IETF RFCs.' },
              { vi: 'DSL dùng dây riêng đến DSLAM; Cable HFC dùng chung qua FDM tới CMTS.', en: 'DSL uses dedicated copper to DSLAM; Cable HFC shares coax via FDM to CMTS.' },
              { vi: 'Trễ đẩy gói tin lên đường truyền luôn là d_trans = L / R.', en: 'Packet transmission delay onto a link is always d_trans = L / R.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'packet-vs-circuit',
    chapterId: 1,
    lessonNumber: 2,
    durationMin: 6,
    title: {
      vi: 'Chuyển mạch Gói, Chuyển mạch Kênh & Cấu trúc ISP',
      en: 'Packet Switching, Circuit Switching & ISP Structure',
    },
    summary: {
      vi: 'Cơ chế Store-and-forward, so sánh Packet Switching với Circuit Switching (FDM/TDM), bài toán 35 người dùng và kiến trúc phân cấp ISP/IXP.',
      en: 'Store-and-forward packet switching vs. circuit switching (FDM/TDM), the 35-user bursty math, and the tiered ISP/IXP hierarchy.',
    },
    objectives: [
      { vi: 'Hiểu Store-and-forward, Routing (định tuyến) và Forwarding (chuyển tiếp)', en: 'Understand store-and-forward, routing, and forwarding' },
      { vi: 'Phân biệt FDM và TDM trong chuyển mạch kênh (Circuit Switching)', en: 'Differentiate FDM and TDM in circuit switching' },
      { vi: 'Giải thích vì sao Packet Switching vượt trội với lưu lượng đột biến (bursty)', en: 'Explain why packet switching wins for bursty data' },
      { vi: 'Mô tả kiến trúc Tier-1 ISP, IXP, Peering và Content Provider Networks', en: 'Describe Tier-1 ISPs, IXPs, peering, and content provider networks' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Store-and-forward', en: 'Store & forward' },
        title: { vi: 'Chuyển mạch gói: Store-and-forward & Hàng đợi', en: 'Packet switching: Store-and-forward & Queueing' },
        kind: 'how',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Trong mạng chuyển mạch gói, router phải nhận trọn vẹn toàn bộ gói tin (store) trước khi bắt đầu đẩy bit đầu tiên sang chặng kế tiếp (forward). Vì vậy qua 2 chặng tốc độ R giống nhau (bỏ qua trễ lan truyền), tổng trễ đầu-cuối là 2L/R.',
            en: 'In packet switching, a router must receive the entire packet before transmitting its first bit onto the outbound link. Across two equal links of rate R (ignoring propagation), end-to-end delay is 2L/R.',
          },
          {
            vi: 'Hai hàm cốt lõi của lõi mạng là Routing (tính đường đi nguồn-đích qua thuật toán định tuyến) và Forwarding (chuyển gói từ cổng vào sang cổng ra theo bảng chuyển tiếp cục bộ). Khi tốc độ đến vượt tốc độ ra, gói tin phải chờ trong buffer và sẽ mất gói (packet loss) nếu buffer đầy.',
            en: 'Core functions split into Routing (global path computation) and Forwarding (local input-to-output switching via forwarding table). If arrival rate exceeds link rate, packets queue—and drop if buffers fill.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Trễ 2 chặng (Store-and-forward)', en: '2-hop Store-and-forward delay' },
            expression: 'd_end-to-end = 2 × (L / R)',
            note: {
              vi: 'Với L = 10 Kbits và R = 100 Mbps, 1 chặng mất 0.1 ms, 2 chặng mất 0.2 ms.',
              en: 'For L = 10 Kbits and R = 100 Mbps: 0.1 ms per hop, 0.2 ms across 2 hops.',
            },
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'FDM & TDM', en: 'FDM & TDM' },
        title: { vi: 'Chuyển mạch kênh: Tài nguyên dành riêng (FDM & TDM)', en: 'Circuit switching: Dedicated resources via FDM & TDM' },
        kind: 'concept',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Chuyển mạch kênh (truyền thống trên mạng điện thoại) thiết lập và dành riêng tài nguyên đường truyền đầu-cuối cho mỗi cuộc gọi — không chia sẻ, đảm bảo chất lượng như mạch vật lý riêng nhưng lãng phí nếu cuộc gọi im lặng.',
            en: 'Circuit switching reserves dedicated end-to-end resources per call—guaranteeing circuit-like performance with zero sharing, but leaving bandwidth idle during silent periods.',
          },
          {
            vi: 'Kênh truyền được chia bằng FDM (Frequency Division Multiplexing — mỗi người dùng một băng tần hẹp liên tục) hoặc TDM (Time Division Multiplexing — mỗi người dùng lần lượt chiếm toàn bộ băng thông theo khe thời gian định kỳ).',
            en: 'Link bandwidth is divided via FDM (narrow dedicated frequency band per user) or TDM (periodic full-bandwidth time slots per user).',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Tiêu chí', en: 'Criteria' },
              { vi: 'Packet Switching', en: 'Packet Switching' },
              { vi: 'Circuit Switching', en: 'Circuit Switching' },
            ],
            rows: [
              [{ vi: 'Thiết lập cuộc gọi', en: 'Call setup' }, { vi: 'Không cần', en: 'Not required' }, { vi: 'Bắt buộc', en: 'Required' }],
              [{ vi: 'Chia sẻ tài nguyên', en: 'Resource sharing' }, { vi: 'Chia sẻ động theo nhu cầu', en: 'Dynamic on-demand' }, { vi: 'Dành riêng (idle nếu rảnh)', en: 'Dedicated (idle if silent)' }],
              [{ vi: 'Rủi ro tắc nghẽn', en: 'Congestion risk' }, { vi: 'Có thể trễ hàng đợi / mất gói', en: 'Queueing delay & loss' }, { vi: 'Không tắc nghẽn khi đã nối', en: 'Guaranteed once connected' }],
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Bài toán 35 user', en: '35-user math' },
        title: { vi: 'Ví dụ kinh điển: 10 người dùng vs. 35 người dùng', en: 'Classic proof: 10 users vs. 35 users' },
        kind: 'example',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Giả sử đường truyền 1 Mbps, mỗi người dùng cần 100 kbps khi hoạt động và chỉ hoạt động 10% thời gian. Với Circuit Switching, đường truyền chỉ phục vụ tối đa đúng 10 người dùng.',
            en: 'Suppose a 1 Mbps link serves users needing 100 kbps when active, and each user is active only 10% of the time. Circuit switching supports at most 10 users.',
          },
          {
            vi: 'Với Packet Switching, khi có tới 35 người dùng cùng chia sẻ đường truyền, xác suất có hơn 10 người hoạt động đồng thời nhỏ hơn 0.0004 (phân phối nhị thức) — phục vụ gấp 3.5 lần số người dùng mà hầu như không tắc nghẽn!',
            en: 'With packet switching and 35 users, the probability that more than 10 users are simultaneously active is < 0.0004—supporting 3.5x more users almost congestion-free.',
          },
        ],
        blocks: [
          {
            type: 'stat',
            value: '< 0.0004',
            label: { vi: 'P(> 10 trong 35 user hoạt động cùng lúc)', en: 'P(> 10 of 35 users active at once)' },
            detail: {
              vi: 'Bản chất lưu lượng Internet là đột biến (bursty) nên Packet Switching thắng áp đảo về hiệu suất chia sẻ.',
              en: 'Because Internet traffic is bursty, packet switching achieves massive statistical multiplexing gains.',
            },
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Cấu trúc ISP', en: 'ISP Hierarchy' },
        title: { vi: 'Cấu trúc Internet: Tier-1 ISP, IXP & Content Providers', en: 'Internet structure: Tier-1 ISPs, IXPs & Content Providers' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Hàng triệu Access ISP không thể nối trực tiếp với nhau theo dạng lưới đầy đủ vì số kết nối tăng O(N²). Thay vào đó, chúng nối qua các Regional ISP, các điểm trung chuyển IXP (Internet Exchange Point), liên kết Peering và các nhà mạng trục toàn cầu Tier-1 (AT&T, Sprint, NTT, Level 3) qua các điểm POP.',
            en: 'Connecting millions of access ISPs directly scales as O(N²). Instead, they interconnect through Regional ISPs, IXPs, peering links, and global Tier-1 transit ISPs via Points-of-Presence (POPs).',
          },
          {
            vi: 'Ngày nay, các Content Provider Networks (Google, Microsoft, Akamai) tự xây mạng riêng nối thẳng vào IXP và mạng truy nhập gần người dùng để bỏ qua Tier-1 ISP, giảm chi phí và độ trễ.',
            en: 'Modern Content Provider Networks (Google, Microsoft, Akamai) operate private global backbones peering directly with lower-tier ISPs and IXPs, bypassing Tier-1 transit.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'tip',
            label: { vi: 'Ghi nhớ thi', en: 'Exam takeaway' },
            text: {
              vi: 'Internet không có một trung tâm duy nhất mà tiến hóa theo cơ chế kinh tế và chính sách kết nối (transit vs. peering).',
              en: 'The Internet evolved organically via economic transit and peering agreements rather than a single central hierarchy.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'delay-loss-throughput',
    chapterId: 1,
    lessonNumber: 3,
    durationMin: 7,
    title: {
      vi: 'Độ trễ (Delay), Mất gói (Loss) & Thông lượng (Throughput)',
      en: 'Delay, Packet Loss & Throughput',
    },
    summary: {
      vi: '4 thành phần trễ nút, cường độ lưu lượng La/R, phép ẩn dụ đoàn xe Caravan, công cụ Traceroute và đường truyền cổ chai.',
      en: 'Four sources of nodal delay, traffic intensity La/R, the Caravan analogy, Traceroute measurements, and bottleneck throughput.',
    },
    objectives: [
      { vi: 'Phân tích chính xác 4 thành phần trễ: d_proc, d_queue, d_trans, d_prop', en: 'Analyze all 4 nodal delay components: proc, queue, trans, prop' },
      { vi: 'Dự đoán hành vi hàng đợi theo cường độ lưu lượng La/R', en: 'Predict queueing delay behavior from traffic intensity La/R' },
      { vi: 'Giải bài toán đoàn xe Caravan và đọc kết quả lệnh Traceroute', en: 'Solve the Caravan analogy and interpret Traceroute output' },
      { vi: 'Tính thông lượng đầu-cuối theo đường truyền cổ chai min(Rs, Rc, R/10)', en: 'Compute end-to-end throughput via bottleneck link min(Rs, Rc, R/10)' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: '4 thành phần trễ', en: '4 delay sources' },
        title: { vi: 'Bốn nguồn gây trễ tại mỗi nút mạng', en: 'Four sources of nodal packet delay' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Mỗi khi một gói tin đi qua router, tổng độ trễ tại nút đó là tổng của 4 thành phần độc lập: xử lý nút (processing), chờ hàng đợi (queueing), đẩy gói lên link (transmission) và lan truyền tín hiệu vật lý (propagation).',
            en: 'At every router hop, nodal delay equals the sum of four distinct components: nodal processing, queueing, transmission onto the link, and physical signal propagation.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Công thức tổng trễ nút', en: 'Total nodal delay' },
            expression: 'd_nodal = d_proc + d_queue + d_trans + d_prop',
            note: {
              vi: 'Trong đó d_trans = L / R và d_prop = d / s (tốc độ lan truyền s ≈ 2×10⁸ m/s).',
              en: 'Where d_trans = L / R and d_prop = d / s (propagation speed s ≈ 2×10⁸ m/s).',
            },
          },
          {
            type: 'table',
            headers: [
              { vi: 'Thành phần', en: 'Component' },
              { vi: 'Nguyên nhân', en: 'Cause' },
              { vi: 'Độ lớn điển hình', en: 'Typical magnitude' },
            ],
            rows: [
              ['d_proc', { vi: 'Kiểm tra lỗi bit, tra bảng định tuyến', en: 'Bit error check, output lookup' }, '< 1 msec'],
              ['d_queue', { vi: 'Chờ đến lượt tại bộ đệm cổng ra', en: 'Waiting in output buffer' }, { vi: 'Biến thiên (μs → s)', en: 'Variable (μs → s)' }],
              ['d_trans = L/R', { vi: 'Kích thước gói L & tốc độ link R', en: 'Packet length L & link rate R' }, 'L / R'],
              ['d_prop = d/s', { vi: 'Khoảng cách vật lý d & tốc độ sóng s', en: 'Physical distance d & speed s' }, 'd / (2×10⁸ m/s)'],
            ],
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Ẩn dụ Caravan', en: 'Caravan analogy' },
        title: { vi: 'Phép ẩn dụ đoàn xe Caravan: d_trans khác hẳn d_prop', en: 'Caravan analogy: Transmission vs. Propagation' },
        kind: 'example',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Đoàn 10 chiếc xe (= gói tin 10 bit) đi qua trạm thu phí (= router) cách nhau 100 km. Trường hợp 1: xe chạy 100 km/h, trạm phục vụ 12 giây/xe → mất 120 giây đẩy cả đoàn qua trạm (d_trans) + 60 phút chạy 100 km (d_prop) = 62 phút.',
            en: 'A caravan of 10 cars (10-bit packet) crosses toll booths 100 km apart. Case 1: 100 km/h speed, 12 sec/car → 120 sec to clear booth (d_trans) + 60 min travel (d_prop) = 62 min.',
          },
          {
            vi: 'Trường hợp 2: xe phóng 1000 km/h nhưng trạm phục vụ chậm 1 phút/xe → sau 7 phút, chiếc xe đầu tiên đã tới trạm thứ 2 trong khi vẫn còn 3 xe đang kẹt chờ qua trạm đầu tiên! Đây là minh họa trực quan nhất cho sự khác biệt giữa tốc độ đẩy bit và tốc độ lan truyền.',
            en: 'Case 2: 1000 km/h speed, 1 min/car → after 7 min, car #1 reaches booth #2 while 3 cars are still queued at booth #1! This separates transmission rate from propagation speed.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            label: { vi: 'Lỗi hay nhầm trong đề thi', en: 'Common exam trap' },
            text: {
              vi: 'Tăng băng thông R làm giảm d_trans = L/R nhưng KHÔNG làm giảm d_prop = d/s. Ngược lại, khoảng cách d chỉ ảnh hưởng đến d_prop.',
              en: 'Increasing bandwidth R shrinks d_trans = L/R but NEVER shrinks propagation delay d_prop = d/s.',
            },
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Hàng đợi La/R', en: 'Queueing La/R' },
        title: { vi: 'Cường độ lưu lượng La/R & Mất gói tin', en: 'Traffic intensity La/R & Packet loss' },
        kind: 'problem',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Gọi L là độ dài gói (bit), a là tốc độ gói đến trung bình (gói/giây) và R là tốc độ đường truyền (bps). Tỉ số cường độ lưu lượng La/R quyết định hình dạng đường cong trễ hàng đợi.',
            en: 'Let L be packet bits, a be average packet arrival rate (pkts/s), and R be link bandwidth (bps). Traffic intensity La/R governs queueing delay.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: 'La / R ≈ 0', en: 'La / R ≈ 0' }, detail: { vi: 'Lưu lượng thấp, trễ hàng đợi trung bình rất nhỏ.', en: 'Light traffic, average queueing delay is negligible.' } },
              { title: { vi: 'La / R → 1', en: 'La / R → 1' }, detail: { vi: 'Trễ hàng đợi tăng vọt theo hàm mũ tiệm cận vô cùng.', en: 'Queueing delay explodes asymptotically toward infinity.' } },
              { title: { vi: 'La / R > 1', en: 'La / R > 1' }, detail: { vi: 'Tốc độ đến vượt năng lực xả → buffer tràn và xảy ra Packet Loss!', en: 'Arrival exceeds service rate → finite buffer overflows causing Packet Loss!' } },
            ],
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Traceroute & Throughput', en: 'Traceroute & Throughput' },
        title: { vi: 'Đo độ trễ bằng Traceroute & Đường truyền cổ chai', en: 'Traceroute RTT probes & Bottleneck Throughput' },
        kind: 'how',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Traceroute gửi 3 gói thăm dò tới từng router i trên đường đi và ghi lại 3 giá trị RTT; dấu * biểu thị router không phản hồi. Bước nhảy đột biến RTT (ví dụ chặng 7→8 giữa Mỹ và Pháp trong slide) cho thấy tuyến cáp xuyên đại dương.',
            en: 'Traceroute sends 3 probes to each router hop i and prints 3 RTTs (* indicates no reply). A sudden RTT jump (e.g., hop 7→8 between UMass and Eurecom) reveals a trans-oceanic link.',
          },
          {
            vi: 'Thông lượng đầu-cuối (Throughput, bit/s) bị giới hạn bởi liên kết chậm nhất — gọi là bottleneck link. Khi 10 kết nối chia đều đường trục R, thông lượng mỗi kết nối là min(Rc, Rs, R/10).',
            en: 'End-to-end throughput is constrained by the slowest bottleneck link along the path. When 10 connections share a backbone R, per-connection throughput is min(Rc, Rs, R/10).',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Thông lượng 10 kết nối dùng chung đường trục', en: 'Throughput with 10 shared flows' },
            expression: 'Throughput = min(R_c, R_s, R / 10)',
            note: {
              vi: 'Trong thực tế, đường truyền cổ chai thường nằm ở mạng truy nhập Rc hoặc Rs chứ không phải đường trục lõi R.',
              en: 'In practice, the bottleneck is typically the access link Rc or Rs rather than the high-speed core R.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'protocol-layers-security',
    chapterId: 1,
    lessonNumber: 4,
    durationMin: 6,
    title: {
      vi: 'Mô hình Phân tầng, Đóng gói & An ninh mạng',
      en: 'Protocol Layers, Encapsulation & Network Security',
    },
    summary: {
      vi: 'Ngăn xếp 5 tầng Internet vs 7 tầng ISO/OSI, quá trình đóng gói/mở gói qua Switch và Router, các dạng tấn công mạng và lịch sử Internet.',
      en: '5-layer Internet vs. 7-layer OSI stack, encapsulation across switches and routers, security threats/defenses, and Internet history.',
    },
    objectives: [
      { vi: 'Gọi đúng tên đơn vị dữ liệu và giao thức ở từng tầng Internet (5 tầng) & OSI (7 tầng)', en: 'Name data units and protocols across 5-layer Internet & 7-layer OSI' },
      { vi: 'Theo dõi quá trình Encapsulation / Decapsulation qua Host, Switch và Router', en: 'Trace encapsulation/decapsulation across host, switch, and router' },
      { vi: 'Phân biệt Malware (virus/worm), DDoS, Packet Sniffing và IP Spoofing', en: 'Differentiate malware (virus/worm), DDoS, packet sniffing, and IP spoofing' },
      { vi: 'Nhớ các mốc phát triển Internet thế giới và Internet Việt Nam (1997)', en: 'Recall key Internet and Vietnam Internet (1997) milestones' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: '5 tầng Internet & OSI', en: '5-Layer & OSI' },
        title: { vi: 'Kiến trúc phân tầng: 5 tầng Internet vs. 7 tầng OSI', en: 'Layered architecture: 5-layer Internet vs. 7-layer OSI' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Giống tổ chức chuyến bay (mua vé → hành lý → cổng → đường băng → không lưu), phân tầng giúp mô-đun hóa hệ thống mạng phức tạp để dễ bảo trì và nâng cấp độc lập từng tầng.',
            en: 'Like airline travel stages (ticket → baggage → gate → runway → air routing), layering modularizes complex networks so layers evolve independently.',
          },
          {
            vi: 'Mô hình 7 tầng ISO/OSI chèn thêm 2 tầng Presentation (mã hóa, nén dữ liệu) và Session (đồng bộ, khôi phục phiên) giữa Application và Transport — trên Internet, các chức năng này nếu cần sẽ do chính ứng dụng đảm nhận.',
            en: 'The 7-layer ISO/OSI model adds Presentation (encryption, compression) and Session (sync, checkpointing) between Application and Transport; on the Internet, apps implement them if needed.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Tầng', en: 'Layer' },
              { vi: 'Đơn vị dữ liệu', en: 'Data Unit' },
              { vi: 'Giao thức tiêu biểu', en: 'Key Protocols' },
            ],
            rows: [
              ['5. Application', 'Message', 'HTTP, SMTP, FTP, DNS'],
              ['4. Transport', 'Segment', 'TCP, UDP'],
              ['3. Network', 'Datagram', 'IP, RIP, OSPF, BGP'],
              ['2. Link', 'Frame', 'Ethernet, WiFi 802.11, PPP'],
              ['1. Physical', 'Bits', { vi: 'Xung điện / ánh sáng / radio', en: 'Bits on wire / fiber / radio' }],
            ],
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Encapsulation', en: 'Encapsulation' },
        title: { vi: 'Đóng gói (Encapsulation) qua Host, Switch & Router', en: 'Encapsulation across Host, Switch & Router' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Tại máy gửi, thông điệp M đi xuống từng tầng và lần lượt gắn thêm tiêu đề: Ht (Transport) → Segment, Hn (Network) → Datagram, Hl (Link) → Frame. Tại máy nhận, các header được bóc tách ngược từ dưới lên.',
            en: 'At the sender, message M gains headers down the stack: Ht (Transport) → Segment, Hn (Network) → Datagram, Hl (Link) → Frame. The receiver decapsulates bottom-up.',
          },
          {
            vi: 'Thiết bị trung gian chỉ triển khai tới tầng cần thiết: Link-layer Switch chỉ xử lý tầng 1–2 (Frame); Router xử lý tầng 1–3 (Datagram) và KHÔNG triển khai tầng Transport hay Application.',
            en: 'Intermediate devices implement only lower layers: Switches process Layers 1–2 (Frames); Routers process Layers 1–3 (Datagrams) with no Transport/Application layer.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'insight',
            label: { vi: 'Nguyên lý End-to-End', en: 'End-to-End Principle' },
            text: {
              vi: 'Tầng Application và Transport chỉ tồn tại ở 2 thiết bị đầu cuối (hosts); lõi mạng (router/switch) giữ đơn giản để chuyển tiếp tốc độ cao.',
              en: 'Application and Transport layers live strictly on end hosts, keeping core routers simple and fast.',
            },
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'An ninh mạng', en: 'Network security' },
        title: { vi: 'Các mối đe dọa & 5 tuyến phòng thủ an ninh mạng', en: 'Security threats & 5 lines of defense' },
        kind: 'problem',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Internet ban đầu thiết kế cho nhóm người dùng tin cậy nhau, nên tồn tại nhiều lỗ hổng: Malware (Virus cần người dùng kích hoạt; Worm tự nhân bản thụ động; Spyware; Botnet), tấn công từ chối dịch vụ DDoS (chiếm botnet làm ngập mục tiêu), Packet Sniffing (chế độ promiscuous như Wireshark trên môi trường quảng bá) và IP Spoofing (giả mạo IP nguồn).',
            en: 'Originally built for mutually trusting users, the Internet faces Malware (Virus needs user action; Worm self-replicates; Spyware; Botnet), DDoS flooding, Packet Sniffing (promiscuous NIC e.g. Wireshark), and IP Spoofing.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: 'Authentication (Xác thực)', en: 'Authentication' }, detail: { vi: 'Chứng minh danh tính (ví dụ thẻ SIM trong mạng di động).', en: 'Proving identity (e.g., SIM authentication in cellular).' } },
              { title: { vi: 'Confidentiality (Bảo mật)', en: 'Confidentiality' }, detail: { vi: 'Mã hóa dữ liệu chống nghe lén (Encryption / TLS).', en: 'Encrypting traffic against eavesdroppers.' } },
              { title: { vi: 'Integrity & Access Control', en: 'Integrity & Access' }, detail: { vi: 'Chữ ký số chống sửa đổi, VPN và Firewall (off-by-default).', en: 'Digital signatures, VPNs, and Firewalls.' } },
            ],
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Lịch sử & VN 1997', en: 'History & VN 1997' },
        title: { vi: 'Lịch sử Internet thế giới & Dấu mốc Việt Nam', en: 'Internet history & Vietnam milestones' },
        kind: 'recap',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Từ lý thuyết hàng đợi của Kleinrock (1961), nút ARPAnet đầu tiên (1969), nguyên lý Cerf & Kahn (1974), Ethernet tại Xerox PARC (1976), triển khai TCP/IP & DNS (1983), kiểm soát tắc nghẽn TCP (1988), World Wide Web của Tim Berners-Lee đầu thập niên 1990 đến kỷ nguyên Cloud, SDN (2008) và 4G/5G.',
            en: 'From Kleinrock queueing theory (1961), first ARPAnet node (1969), Cerf & Kahn (1974), Ethernet (1976), TCP/IP & DNS (1983), TCP congestion control (1988), and the Web (1990s) to Cloud, SDN (2008), and 5G.',
          },
          {
            vi: 'Tại Việt Nam (Slide 1-77): sau nỗ lực năm 1991 chưa thành công và bước chuẩn bị 64 kbps của VNPT (1996), ngày 19/11/1997 Việt Nam chính thức hòa mạng Internet toàn cầu với 1 IXP (VNPT) và 4 ISP đầu tiên (VNPT, Netnam/IOT, FPT, SPT), đạt 70% dân số dùng Internet vào năm 2022.',
            en: 'In Vietnam (Slide 1-77): after 1991 attempts and 1996 VNPT 64 kbps prep, Vietnam officially connected in 1997 with 1 IXP (VNPT) and 4 ISPs (VNPT, Netnam/IOT, FPT, SPT), reaching 70% population penetration by 2022.',
          },
        ],
      },
    ],
  },
];
