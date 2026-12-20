import type { Lesson } from '../types/course';

export const CHAPTER_2_LESSONS: Lesson[] = [
  {
    slug: 'web-http-caching',
    chapterId: 2,
    lessonNumber: 5,
    durationMin: 8,
    title: {
      vi: 'Web, HTTP, Cookies & Web Caching (Proxy)',
      en: 'Web, HTTP, Cookies & Web Caching (Proxy)',
    },
    summary: {
      vi: 'Kiến trúc Client-Server, Non-persistent vs Persistent HTTP, thông điệp Request/Response, 4 thành phần Cookies, Proxy Cache và Conditional GET.',
      en: 'Client-Server architecture, Non-persistent vs. Persistent HTTP, Request/Response messages, 4-part Cookies, Proxy Caching, and Conditional GET.',
    },
    objectives: [
      { vi: 'Phân biệt dịch vụ TCP, UDP và vị trí của TLS ở tầng Ứng dụng', en: 'Differentiate TCP, UDP, and application-layer TLS' },
      { vi: 'So sánh thời gian phản hồi Non-persistent (2 RTT + L/R) và Persistent HTTP', en: 'Compare Non-persistent (2 RTT + L/R) vs. Persistent HTTP response time' },
      { vi: 'Nắm 4 thành phần giúp Cookies duy trì trạng thái trên HTTP stateless', en: 'Explain how 4-part Cookies maintain state over stateless HTTP' },
      { vi: 'Tính toán hiệu quả giảm tải đường truyền & độ trễ của Web Cache (Proxy)', en: 'Calculate utilization and delay savings from a local Web Cache' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Socket & TLS', en: 'Sockets & TLS' },
        title: { vi: 'Tiến trình, Socket & Dịch vụ tầng Giao vận', en: 'Processes, Sockets & Transport Services' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Tiến trình trên mạng được định danh bằng cặp (IP 32-bit, số hiệu Port — ví dụ HTTP: 80, SMTP: 25) và gửi/nhận thông điệp qua cánh cửa Socket. Ứng dụng chọn TCP (tin cậy, flow & congestion control, hướng kết nối) hoặc UDP (không tin cậy, nhẹ, không kết nối).',
            en: 'Network processes are addressed by (32-bit IP, Port number—e.g., HTTP: 80, SMTP: 25) and exchange messages through a Socket. Apps choose TCP (reliable, flow/congestion controlled) or UDP (unreliable, lightweight).',
          },
          {
            vi: 'Cả TCP và UDP đều KHÔNG đảm bảo độ trễ, băng thông tối thiểu hay mã hóa. Để bảo mật (mã hóa, toàn vẹn, xác thực), ứng dụng dùng thư viện TLS chạy ngay tại tầng Application phía trên TCP.',
            en: 'Neither TCP nor UDP guarantees timing, minimum throughput, or encryption. Security is provided by TLS running in the Application Layer on top of TCP.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            label: { vi: 'Câu hỏi bẫy kinh điển', en: 'Classic exam trap' },
            text: {
              vi: 'TLS không nằm ở tầng Transport hay Network trong ngăn xếp giao thức chuẩn — TLS được cài đặt ở tầng Application!',
              en: 'TLS is implemented in the Application Layer using TLS libraries over TCP, not inside the OS TCP stack.',
            },
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Non-persistent vs 1.1', en: 'HTTP/1.0 vs 1.1' },
        title: { vi: 'Non-persistent HTTP vs. Persistent HTTP/1.1', en: 'Non-persistent vs. Persistent HTTP/1.1' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'HTTP chạy trên TCP cổng 80 và là giao thức phi trạng thái (stateless). Với Non-persistent HTTP (HTTP/1.0), mỗi đối tượng (HTML, ảnh, CSS) phải mở một kết nối TCP mới rồi đóng ngay sau khi nhận → tốn 2 RTT cho mỗi đối tượng (1 RTT bắt tay TCP + 1 RTT gửi request & nhận phản hồi) cộng thời gian truyền file.',
            en: 'HTTP runs over TCP port 80 and is stateless. Non-persistent HTTP sends at most one object per TCP connection, costing 2 RTT (TCP handshake + request/response) plus file transmission time per object.',
          },
          {
            vi: 'Persistent HTTP (mặc định ở HTTP/1.1) giữ nguyên kết nối TCP mở sau phản hồi, cho phép truyền liên tiếp nhiều đối tượng chỉ tốn tối thiểu 1 RTT cho các tài nguyên tham chiếu.',
            en: 'Persistent HTTP (HTTP/1.1 default) keeps the TCP connection open across multiple objects, cutting referenced object latency to as little as 1 RTT.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Thời gian tải 1 đối tượng (Non-persistent HTTP)', en: 'Non-persistent HTTP response time' },
            expression: 'T_response = 2 × RTT + File_Transmission_Time',
          },
          {
            type: 'code',
            caption: { vi: 'Cấu trúc HTTP Request (ASCII)', en: 'HTTP Request Format (ASCII)' },
            code: `GET /somedir/page.html HTTP/1.1\r\nHost: www.someschool.edu\r\nConnection: keep-alive\r\nUser-Agent: Mozilla/5.0\r\nAccept-Language: vi,en\r\n\r\n`,
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Status & Cookies', en: 'Status & Cookies' },
        title: { vi: 'Mã trạng thái HTTP & 4 thành phần Cookies', en: 'HTTP Status Codes & 4-Part Cookies' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Các phương thức HTTP chính gồm GET (dữ liệu đặt trên URL sau dấu ?), POST (dữ liệu form nằm trong entity body), HEAD (chỉ lấy header) và PUT (tải file lên server). Mã phản hồi quen thuộc: 200 OK, 301 Moved Permanently, 400 Bad Request, 404 Not Found, 505 HTTP Version Not Supported.',
            en: 'Key HTTP methods include GET (params in URL after ?), POST (body payload), HEAD (headers only), and PUT (upload). Key codes: 200 OK, 301 Moved Permanently, 400 Bad Request, 404 Not Found, 505 Version Not Supported.',
          },
          {
            vi: 'Vì HTTP là stateless, web dùng Cookies (4 thành phần) để nhớ phiên đăng nhập và giỏ hàng — đồng thời cũng đặt ra vấn đề quyền riêng tư với third-party tracking cookies.',
            en: 'Because HTTP is stateless, Cookies add user state across 4 components (also raising privacy concerns via 3rd-party tracking cookies).',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: '1. Header Set-cookie:', en: '1. Set-cookie: header' }, detail: { vi: 'Server gửi mã định danh trong HTTP response đầu tiên.', en: 'Server returns a unique ID in the HTTP response.' } },
              { title: { vi: '2. File cookie phía client', en: '2. Client cookie file' }, detail: { vi: 'Trình duyệt lưu mã định danh theo tên miền trên máy người dùng.', en: 'Browser stores the cookie locally per domain.' } },
              { title: { vi: '3. Header Cookie:', en: '3. Cookie: header' }, detail: { vi: 'Các HTTP request sau tự động đính kèm cookie lên server.', en: 'Subsequent HTTP requests include the Cookie header.' } },
              { title: { vi: '4. CSDL phía back-end', en: '4. Back-end database' }, detail: { vi: 'Website ánh xạ mã cookie tới hồ sơ / giỏ hàng người dùng.', en: 'Website maps the ID to user session/cart data.' } },
            ],
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Web Cache & 304', en: 'Proxy Cache & 304' },
        title: { vi: 'Bài toán Web Cache (Proxy) & Conditional GET', en: 'Web Caching math & Conditional GET' },
        kind: 'example',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Mạng cơ quan có LAN 1 Gbps, đường ra Internet 1.54 Mbps, Internet RTT = 2 s, mỗi đối tượng 100 Kbits với 15 req/s (= 1.50 Mbps). Không có cache, độ sử dụng đường truyền = 1.50 / 1.54 = 0.97 → trễ hàng đợi lên tới hàng phút!',
            en: 'An institution has a 1 Gbps LAN, 1.54 Mbps access link, 2 s Internet RTT, and 15 req/s of 100 Kbit objects (1.50 Mbps). Without a cache, access utilization is 0.97—causing minutes of queueing delay!',
          },
          {
            vi: 'Thay vì nâng cấp đường truyền tốn kém lên 154 Mbps (trễ ~2.01 s), đặt Web Cache cục bộ có hit rate 0.4 giảm lưu lượng ra ngoài còn 0.6 × 1.50 = 0.9 Mbps (utilization = 0.58) và kéo độ trễ trung bình xuống chỉ 0.6 × 2.01 + 0.4 × (~ms) ≈ 1.2 giây! Để kiểm tra bản cache còn mới không, proxy gửi Conditional GET kèm If-modified-since; nếu không đổi server trả 304 Not Modified.',
            en: 'Installing a local Web Cache (hit rate 0.4) drops access traffic to 0.9 Mbps (0.58 utilization) and cuts average delay to 0.6(2.01) + 0.4(msecs) ≈ 1.2 s—both cheaper and faster! Conditional GET uses If-modified-since and receives 304 Not Modified when fresh.',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Phương án', en: 'Option' },
              { vi: 'Utilization', en: 'Access Util' },
              { vi: 'Trễ trung bình', en: 'Avg Delay' },
            ],
            rows: [
              [{ vi: 'Không Cache (1.54 Mbps)', en: 'No Cache (1.54 Mbps)' }, '0.97 (97%)', { vi: 'Hàng phút!', en: 'Minutes!' }],
              [{ vi: 'Nâng cấp 154 Mbps (Đắt)', en: 'Upgrade 154 Mbps (Costly)' }, '0.0097', '~2.01 s'],
              [{ vi: 'Web Cache (Hit rate 40%)', en: 'Local Cache (40% hit)' }, '0.58 (58%)', '~1.2 s'],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ftp-email-smtp',
    chapterId: 2,
    lessonNumber: 6,
    durationMin: 5,
    title: {
      vi: 'FTP & Hệ thống Email (SMTP, IMAP)',
      en: 'FTP & Electronic Mail (SMTP, IMAP)',
    },
    summary: {
      vi: 'Cơ chế điều khiển ngoài băng (out-of-band) port 21/20 của FTP và hành trình đẩy/lấy thư điện tử qua SMTP (port 25) và IMAP.',
      en: 'Out-of-band TCP control/data ports (21/20) in FTP and the push/pull mail architecture of SMTP (port 25) and IMAP.',
    },
    objectives: [
      { vi: 'Giải thích cơ chế out-of-band (port 21 điều khiển, port 20 dữ liệu) và tính stateful của FTP', en: 'Explain FTP out-of-band control (port 21) vs. data (port 20) and statefulness' },
      { vi: 'Mô tả 3 thành phần của hệ thống Email và luồng gửi thư Alice → Bob', en: 'Trace email delivery across User Agents, Mail Servers, and SMTP' },
      { vi: 'Phân biệt SMTP (giao thức push) với HTTP/IMAP (giao thức pull)', en: 'Contrast SMTP (push) with HTTP and IMAP (pull)' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'FTP Port 21 & 20', en: 'FTP Ports 21 & 20' },
        title: { vi: 'FTP: Điều khiển ngoài băng (Out-of-band) & Stateful', en: 'FTP: Out-of-band control & Stateful sessions' },
        kind: 'how',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Khác với HTTP truyền lệnh và dữ liệu trên cùng một kết nối TCP (in-band), FTP (RFC 959) tách riêng 2 kết nối TCP song song: kênh điều khiển (Control connection, server port 21) duy trì suốt phiên và kênh dữ liệu (Data connection, server port 20) mở mới cho từng file rồi đóng sau khi truyền xong.',
            en: 'Unlike HTTP (in-band), FTP (RFC 959) opens two separate TCP connections: a persistent control connection (server port 21) and a fresh data connection (server port 20) per transferred file.',
          },
          {
            vi: 'FTP server là stateful: phải duy trì trạng thái người dùng đã đăng nhập (USER/PASS) và thư mục hiện hành (LIST, RETR, STOR).',
            en: 'FTP servers are stateful, tracking user authentication and current working directory across commands (USER, PASS, LIST, RETR, STOR).',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Lệnh / Mã FTP', en: 'FTP Command / Code' },
              { vi: 'Ý nghĩa', en: 'Meaning' },
            ],
            rows: [
              ['USER / PASS / LIST / RETR / STOR', { vi: 'Đăng nhập, liệt kê, tải về, tải lên', en: 'Auth, list dir, retrieve, store file' }],
              ['331 / 125 / 425 / 452', { vi: 'Cần mật khẩu / Mở kênh dữ liệu / Không mở được kênh / Lỗi ghi file', en: 'Password ok / Data conn open / Can’t open data / Error writing' }],
            ],
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Kiến trúc Email', en: 'Email architecture' },
        title: { vi: '3 thành phần của Email & Hành trình thư Alice → Bob', en: '3 Email components & Alice-to-Bob delivery' },
        kind: 'concept',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'Hệ thống thư điện tử gồm 3 thành phần: User Agent (trình đọc thư), Mail Server (chứa mailbox và hàng đợi outgoing message queue) và giao thức SMTP (Simple Mail Transfer Protocol, RFC 5321).',
            en: 'Electronic mail has 3 major components: User Agents, Mail Servers (mailbox + outgoing queue), and SMTP (RFC 5321).',
          },
          {
            vi: 'SMTP dùng TCP cổng 25 để truyền trực tiếp từ Mail Server gửi sang Mail Server nhận (không qua mail server trung gian). Nếu server nhận tạm thời offline, thư ở lại trong hàng đợi và thử gửi lại định kỳ.',
            en: 'SMTP runs over TCP port 25 directly from sending mail server to receiving mail server; undelivered mail stays in the outgoing queue for periodic retries.',
          },
        ],
        blocks: [
          {
            type: 'sequence',
            items: [
              { title: { vi: 'Bước 1–2: Alice → Mail Server của Alice', en: 'Steps 1–2: Alice → Alice’s Mail Server' }, detail: { vi: 'User Agent gửi thư lên mail server và xếp vào message queue.', en: 'UA submits message to Alice’s mail server outgoing queue.' } },
              { title: { vi: 'Bước 3–4: SMTP giữa 2 Mail Server', en: 'Steps 3–4: Server-to-Server SMTP' }, detail: { vi: 'Client SMTP mở kết nối TCP port 25 đẩy thư trực tiếp sang server Bob.', en: 'SMTP client opens TCP port 25 and pushes mail directly to Bob’s server.' } },
              { title: { vi: 'Bước 5–6: Bob lấy thư về đọc', en: 'Steps 5–6: Bob retrieves mail' }, detail: { vi: 'Server đặt thư vào mailbox của Bob; Bob dùng IMAP hoặc Webmail để kéo thư về.', en: 'Server deposits mail in Bob’s mailbox; Bob fetches it via IMAP or Webmail.' } },
            ],
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Phiên SMTP & IMAP', en: 'SMTP & IMAP' },
        title: { vi: 'Tương tác SMTP (Push) vs. IMAP/HTTP (Pull)', en: 'SMTP handshake (Push) vs. IMAP/HTTP (Pull)' },
        kind: 'depth',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'SMTP là giao thức đẩy (push), dùng kết nối TCP bền vững, thông điệp ASCII 7-bit và kết thúc phần thân thư bằng chuỗi CRLF.CRLF (một dòng chỉ có dấu chấm).',
            en: 'SMTP is a push protocol using persistent TCP, 7-bit ASCII messages, and CRLF.CRLF (a single period on a line) to terminate message bodies.',
          },
          {
            vi: 'Bob KHÔNG dùng SMTP để lấy thư từ mailbox mà phải dùng giao thức truy nhập thư kiểu kéo (pull): IMAP (RFC 3501 — giữ thư & thư mục ngay trên server), POP hoặc Webmail (HTTP phía trước SMTP/IMAP).',
            en: 'Bob cannot use SMTP (push) to retrieve mail; instead Bob uses a pull access protocol: IMAP (RFC 3501, keeps folders/messages on server), POP, or HTTP Webmail.',
          },
        ],
        blocks: [
          {
            type: 'code',
            caption: { vi: 'Phiên hội thoại SMTP chuẩn (Slide 2-52)', en: 'Sample SMTP interaction (Slide 2-52)' },
            code: `S: 220 hamburger.edu\nC: HELO crepes.fr\nS: 250 Hello crepes.fr, pleased to meet you\nC: MAIL FROM: <alice@crepes.fr>\nS: 250 alice@crepes.fr... Sender ok\nC: RCPT TO: <bob@hamburger.edu>\nS: 250 bob@hamburger.edu ... Recipient ok\nC: DATA\nS: 354 Enter mail, end with "." on a line by itself\nC: Do you like ketchup?\nC: .\nS: 250 Message accepted for delivery\nC: QUIT\nS: 221 hamburger.edu closing connection`,
          },
        ],
      },
    ],
  },
  {
    slug: 'dns-hierarchy',
    chapterId: 2,
    lessonNumber: 7,
    durationMin: 7,
    title: {
      vi: 'DNS: Hệ thống Phân giải Tên miền',
      en: 'DNS: Domain Name System',
    },
    summary: {
      vi: 'Cơ sở dữ liệu phân tán theo cây phân cấp Root → TLD → Authoritative, truy vấn Iterative vs Recursive, caching TTL và các bản ghi RR (A, NS, CNAME, MX).',
      en: 'Distributed hierarchical database (Root → TLD → Authoritative), Iterative vs. Recursive resolution, TTL caching, Resource Records, and DNSSEC.',
    },
    objectives: [
      { vi: 'Giải thích vì sao DNS phân tán và liệt kê 4 dịch vụ DNS cung cấp', en: 'Explain why DNS is distributed and list its 4 core services' },
      { vi: 'Phân biệt vai trò Root, TLD, Authoritative và Local DNS server', en: 'Distinguish Root, TLD, Authoritative, and Local DNS servers' },
      { vi: 'So sánh truy vấn lặp (Iterated) và truy vấn đệ quy (Recursive)', en: 'Compare Iterated vs. Recursive DNS queries' },
      { vi: 'Đọc hiểu đúng 4 loại Resource Record: A, NS, CNAME, MX', en: 'Interpret the 4 key DNS Resource Records: A, NS, CNAME, MX' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'Phân cấp DNS', en: 'DNS hierarchy' },
        title: { vi: 'Vì sao DNS không tập trung & Cây phân cấp 3 tầng', en: 'Why DNS is distributed & the 3-tier hierarchy' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'DNS cung cấp 4 dịch vụ: phân giải tên miền sang IP, host aliasing (tên bí danh → tên chính tắc), mail server aliasing và cân bằng tải (load distribution cho web server nhân bản). Một máy chủ DNS tập trung sẽ sập ngay vì điểm lỗi đơn (SPOF), lưu lượng khổng lồ (Akamai 2.2 nghìn tỷ truy vấn/ngày) và khoảng cách địa lý.',
            en: 'DNS provides hostname-to-IP translation, host aliasing, mail server aliasing, and load distribution. Centralizing DNS fails due to single point of failure, massive query volume (Akamai 2.2T/day), distance, and maintenance.',
          },
          {
            vi: 'Do đó DNS tổ chức thành 3 tầng phân cấp: 13 máy chủ gốc logic (Root DNS, được nhân bản toàn cầu, ICANN quản lý) → TLD servers (.com, .org, .edu, .vn) → Authoritative DNS servers của từng tổ chức, cộng thêm Local DNS server của ISP đóng vai trò bộ đệm proxy.',
            en: 'DNS instead forms a 3-tier hierarchy: 13 logical Root servers (globally replicated, managed by ICANN) → TLD servers (.com, .org, .edu) → Authoritative servers, assisted by each ISP’s caching Local DNS server.',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'Iterated vs Recursive', en: 'Iterated vs Recursive' },
        title: { vi: 'Truy vấn Lặp (Iterated) vs. Đệ quy (Recursive)', en: 'Iterated vs. Recursive DNS Resolution' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Trong mô hình thực tế, máy người dùng gửi truy vấn đệ quy tới Local DNS, sau đó Local DNS thực hiện các truy vấn lặp (Iterated): hỏi Root → Root chỉ sang TLD → hỏi TLD → TLD chỉ sang Authoritative → lấy IP trả về cho host.',
            en: 'In practice, the host sends a recursive query to its Local DNS, which performs iterated queries: asking Root ("ask TLD"), asking TLD ("ask Authoritative"), and finally retrieving the IP.',
          },
          {
            vi: 'Truy vấn đệ quy hoàn toàn (Recursive) đẩy gánh nặng truy vấn và lưu trạng thái lên các máy chủ cấp cao (Root/TLD) nên không được dùng ở tầng trên cùng. Nhờ cơ chế Caching (hết hạn sau TTL), địa chỉ các TLD server được lưu sẵn tại Local DNS nên Root server hiếm khi phải hỏi trực tiếp.',
            en: 'Pure recursive resolution burdens upper-level Root/TLD servers heavily. Because Local DNS caches TLD addresses (expiring after TTL), Root servers are rarely contacted.',
          },
        ],
        blocks: [
          {
            type: 'callout',
            variant: 'tip',
            label: { vi: 'Kiểm tra Local DNS trên máy', en: 'Inspect your Local DNS' },
            text: {
              vi: 'Bạn có thể xem máy chủ Local DNS đang dùng bằng lệnh ipconfig /all (Windows) hoặc scutil --dns (macOS).',
              en: 'Check your configured Local DNS via ipconfig /all (Windows) or scutil --dns (macOS).',
            },
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Bản ghi RR', en: 'Resource Records' },
        title: { vi: 'Cấu trúc bản ghi DNS Resource Records & Bảo mật', en: 'DNS Resource Records (RR) & DNSSEC' },
        kind: 'depth',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Mọi mục lưu trữ trong DNS là một bộ 4 giá trị RR = (name, value, type, ttl). Thông điệp DNS có phần header cố định 12 byte chứa ID 16-bit (khớp cặp truy vấn/phản hồi), cờ flags và số lượng bản ghi ở 4 phần Questions, Answers, Authority, Additional.',
            en: 'Every DNS entry is a 4-tuple Resource Record (name, value, type, ttl). DNS messages begin with a 12-byte header holding a 16-bit ID, flags, and section counts.',
          },
          {
            vi: 'Về an ninh, tấn công DDoS vào Root được giảm nhẹ nhờ lọc gói và cache TLD (nhưng tấn công vào TLD nguy hiểm hơn); tấn công giả mạo/đầu độc cache (spoofing/cache poisoning) được phòng vệ bằng DNSSEC (RFC 4033).',
            en: 'Root DDoS attacks are blunted by filtering and TLD caching (making TLD attacks more dangerous); cache poisoning/spoofing is mitigated by DNSSEC (RFC 4033).',
          },
        ],
        blocks: [
          {
            type: 'table',
            headers: [
              { vi: 'Loại RR', en: 'Type' },
              { vi: 'Name', en: 'Name' },
              { vi: 'Value', en: 'Value' },
            ],
            rows: [
              ['A', { vi: 'Tên máy chủ (hostname)', en: 'Hostname' }, { vi: 'Địa chỉ IPv4', en: 'IPv4 address' }],
              ['NS', { vi: 'Tên miền (domain)', en: 'Domain' }, { vi: 'Hostname của Authoritative DNS', en: 'Authoritative NS hostname' }],
              ['CNAME', { vi: 'Tên bí danh (alias)', en: 'Alias name' }, { vi: 'Tên chính tắc (canonical name)', en: 'Canonical hostname' }],
              ['MX', { vi: 'Tên miền email', en: 'Mail domain' }, { vi: 'Hostname của Mail Server', en: 'Mail server hostname' }],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'p2p-video-sockets',
    chapterId: 2,
    lessonNumber: 8,
    durationMin: 7,
    title: {
      vi: 'P2P (BitTorrent), Video DASH/CDN & Lập trình Socket',
      en: 'P2P (BitTorrent), Video DASH/CDN & Socket Programming',
    },
    summary: {
      vi: 'Chứng minh khả năng tự mở rộng của P2P so với Client-Server, cơ chế Rarest-first & Tit-for-tat của BitTorrent, Video DASH/CDN và mẫu code Socket UDP/TCP.',
      en: 'Self-scalability math of P2P vs. Client-Server, BitTorrent Rarest-first & Tit-for-tat, DASH/CDN streaming, and UDP/TCP Socket programming.',
    },
    objectives: [
      { vi: 'So sánh công thức thời gian phân phối file D_c-s và D_P2P', en: 'Compare Client-Server vs. P2P file distribution time formulas' },
      { vi: 'Nắm luật chọn chunk (Rarest-first) và chống ăn bám (Tit-for-tat) trong BitTorrent', en: 'Explain Rarest-first chunk selection and Tit-for-tat in BitTorrent' },
      { vi: 'Hiểu cơ chế DASH (manifest + bitrate thích nghi) và 2 chiến lược CDN', en: 'Understand DASH adaptive streaming and Enter-Deep vs. Bring-Home CDNs' },
      { vi: 'Phân biệt luồng lập trình Socket UDP (SOCK_DGRAM) và TCP (SOCK_STREAM)', en: 'Contrast UDP (SOCK_DGRAM) and TCP (SOCK_STREAM) socket workflows' },
    ],
    steps: [
      {
        id: 1,
        shortTitle: { vi: 'P2P Self-scaling', en: 'P2P Scaling' },
        title: { vi: 'Phân phối file: Client-Server tuyến tính vs. P2P tự mở rộng', en: 'File distribution: Linear C-S vs. Self-scaling P2P' },
        kind: 'concept',
        objectiveIndex: 0,
        paragraphs: [
          {
            vi: 'Để phân phối file kích thước F bit tới N máy khách (server có tốc độ upload u_s; mỗi peer có upload u_i và download d_i), mô hình Client-Server bắt buộc server phải gửi N bản sao nên thời gian tăng tuyến tính theo N.',
            en: 'Distributing a file of size F to N peers (server upload u_s, peer upload u_i, download d_i): Client-Server forces the server to upload N copies, scaling linearly with N.',
          },
          {
            vi: 'Mô hình P2P có tính tự mở rộng (self-scalability): mỗi peer mới tuy tạo thêm nhu cầu tải F bit nhưng cũng đóng góp ngay băng thông upload u_i cho cả mạng!',
            en: 'P2P is self-scaling: every new peer adds F bits of demand but simultaneously contributes its upload capacity u_i to the swarm.',
          },
        ],
        blocks: [
          {
            type: 'formula',
            label: { vi: 'Client-Server vs. P2P', en: 'Client-Server vs. P2P bounds' },
            expression: 'D_cs ≥ max(N·F/u_s, F/d_min)   |   D_P2P ≥ max(F/u_s, F/d_min, N·F/(u_s + Σu_i))',
          },
        ],
      },
      {
        id: 2,
        shortTitle: { vi: 'BitTorrent', en: 'BitTorrent' },
        title: { vi: 'BitTorrent: 256 KB Chunks, Rarest-first & Tit-for-tat', en: 'BitTorrent: 256 KB Chunks, Rarest-first & Tit-for-tat' },
        kind: 'how',
        objectiveIndex: 1,
        paragraphs: [
          {
            vi: 'File trong BitTorrent được cắt thành các mảnh (chunks) 256 KB; máy chủ tracker theo dõi danh sách các peer đang tham gia torrent (có hiện tượng churn — peer vào/ra liên tục). Khi xin mảnh mới, peer ưu tiên chiến lược Rarest-first (xin mảnh hiếm nhất trước để tránh mảnh biến mất).',
            en: 'BitTorrent splits files into 256 KB chunks tracked by a tracker amid continuous peer churn. Peers request missing chunks using Rarest-first to maximize chunk availability.',
          },
          {
            vi: 'Để gửi mảnh (cơ chế Tit-for-tat), Alice chỉ mở khóa (unchoke) gửi cho top 4 peer đang gửi dữ liệu cho mình nhanh nhất (đánh giá lại mỗi 10 giây), các peer khác bị khóa (choked). Cứ mỗi 30 giây, Alice mở khóa ngẫu nhiên 1 peer (optimistically unchoke) để khám phá đối tác nhanh hơn.',
            en: 'With Tit-for-tat, Alice unchokes her top 4 fastest sending peers (re-evaluated every 10 s) and chokes the rest. Every 30 s she optimistically unchokes a random peer to discover faster partners.',
          },
        ],
      },
      {
        id: 3,
        shortTitle: { vi: 'Video DASH & CDN', en: 'DASH & CDN' },
        title: { vi: 'Streaming Video: Playout Buffer, DASH & CDN', en: 'Video Streaming: Playout Buffering, DASH & CDNs' },
        kind: 'how',
        objectiveIndex: 2,
        paragraphs: [
          {
            vi: 'Video khai thác dư thừa không gian (trong từng khung hình) và thời gian (giữa các khung hình) để nén CBR/VBR. Để chống giật do biến thiên độ trễ mạng (jitter), trình phát dùng bộ đệm phát (client-side playout buffer).',
            en: 'Video coding exploits spatial and temporal redundancy (CBR/VBR). Client-side playout buffering absorbs network delay jitter for smooth playback.',
          },
          {
            vi: 'DASH (Dynamic Adaptive Streaming over HTTP) chia video thành các chunk ở nhiều mức bitrate kèm file manifest. Chính client tự quyết định khi nào tải, chọn chất lượng nào và tải từ máy chủ CDN nào. CDN có 2 chiến lược triển khai: Enter Deep (như Akamai: ~240k–360k server đặt sâu trong mạng truy nhập) và Bring Home (như Limelight: cụm máy chủ lớn tại các POP gần mạng truy nhập). Netflix vận hành CDN riêng OpenConnect.',
            en: 'DASH encodes chunks at multiple bitrates listed in a manifest; client intelligence selects timing, bitrate, and CDN server. CDNs follow Enter Deep (Akamai: ~240k–360k servers inside access nets) or Bring Home (Limelight: larger clusters at POPs). Netflix runs OpenConnect.',
          },
        ],
      },
      {
        id: 4,
        shortTitle: { vi: 'Socket UDP & TCP', en: 'UDP & TCP Sockets' },
        title: { vi: 'Lập trình Socket: UDP (SOCK_DGRAM) vs. TCP (SOCK_STREAM)', en: 'Socket Programming: UDP vs. TCP' },
        kind: 'example',
        objectiveIndex: 3,
        paragraphs: [
          {
            vi: 'Với UDP, không có bước bắt tay; mỗi gói tin gửi qua sendto() phải đính kèm địa chỉ (IP, port) đích, và server chỉ cần 1 socket duy nhất đọc mọi gói qua recvfrom().',
            en: 'UDP has no handshake: every sendto() attaches the destination (IP, port), and a single server socket receives datagrams from all clients via recvfrom().',
          },
          {
            vi: 'Với TCP, server tạo một welcoming socket (bind + listen), khi client gọi connect(), server gọi accept() sinh ra một connectionSocket riêng cho đúng client đó, tạo ống dòng byte tin cậy (send/recv).',
            en: 'TCP servers create a welcoming socket (bind + listen); each client connect() triggers accept() to spawn a dedicated connectionSocket byte-stream pipe.',
          },
        ],
        blocks: [
          {
            type: 'code',
            caption: { vi: 'TCP Server rút gọn (Python 3 theo Slide 2-110)', en: 'Minimal TCP Server (Python 3 from Slide 2-110)' },
            code: `from socket import *\nserverSocket = socket(AF_INET, SOCK_STREAM)\nserverSocket.bind(('', 12000))\nserverSocket.listen(1)\nwhile True:\n    connSocket, addr = serverSocket.accept()\n    sentence = connSocket.recv(1024).decode()\n    connSocket.send(sentence.upper().encode())\n    connSocket.close()`,
          },
        ],
      },
    ],
  },
];
