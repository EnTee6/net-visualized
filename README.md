# Net Visualized — Mạng Máy Tính Trực Quan

**Live Demo:** [net-visualized.vercel.app](https://net-visualized.vercel.app) · **Repository:** [github.com/EnTee6/net-visualized](https://github.com/EnTee6/net-visualized)

Ứng dụng web học tập tương tác cho môn **Mạng Máy Tính** (*Computer Networking: A Top-Down Approach*, 8th ed. — Kurose & Ross, Chương 1–5; môn `INT1336` tại PTIT). Lấy cảm hứng từ bố cục phòng học trực quan của [OS Visualized](https://os-visualized.vercel.app/), **Net Visualized** biến các khái niệm về gói tin, giao thức, định tuyến và tầng liên kết thành mô hình SVG 3D isometric từng bước, phòng lab mô phỏng tương tác và hệ thống luyện thi trắc nghiệm song ngữ Việt / Anh.

> *An interactive visual learning studio for Computer Networking (Kurose & Ross, Ch. 1–5), featuring 73 animated isometric SVG lesson steps, 5 hands-on network simulators, a full 408-question exam bank in both Vietnamese and Full English modes, and a quick-lookup protocol reference.*

---

## Điểm nổi bật & 4 Chế độ học tập

### 1. Bài học Trực quan (`Tutorials`)
- **5 chương · 20 bài học · 73 bước tương tác**, bám sát cấu trúc *Top-Down* từ hạ tầng Internet đến tầng Liên kết dữ liệu.
- **Sân khấu SVG 3D Isometric** (`src/components/IsometricStage.tsx`, `src/components/iso/`) minh họa chuyển động gói tin, xếp tầng giao thức, bắt tay 3 bước TCP, cửa sổ trượt GBN/SR, bảng chuyển tiếp Router, phân mảnh IPv4, Hot-Potato/BGP và Ethernet/ARP.
- **Khung giải thích & Mục tiêu bài học** đồng bộ từng bước, hỗ trợ phím `←` / `→` để chuyển bước, tìm kiếm nhanh bằng `Ctrl+K` (native `<dialog>`), và lưu tiến độ hoàn thành vào `localStorage`.

| Chương | Chủ đề chính | Số bài | Số bước |
| :--- | :--- | :---: | :---: |
| **01** | Tổng quan Mạng & Internet (*Edge, Core, Delay, Throughput, Layering*) | 4 | 16 |
| **02** | Tầng Ứng dụng (*HTTP, Web Caching, FTP, SMTP/IMAP, DNS, BitTorrent, DASH, Sockets*) | 4 | 14 |
| **03** | Tầng Giao vận (*Mux/Demux, UDP, rdt 1.0–3.0, GBN/SR, TCP & Congestion Control*) | 4 | 15 |
| **04** | Tầng Mạng (*Router, IPv4/CIDR, Fragmentation, DHCP, NAT, IPv6, Dijkstra, DV & BGP*) | 4 | 13 |
| **05** | Tầng Liên kết Dữ liệu & LAN (*Parity, CRC, ALOHA, CSMA/CD, MAC/ARP, Ethernet, Switch*) | 4 | 15 |

### 2. Phòng Lab Mô phỏng (`Playground`)
5 bộ mô phỏng tính toán trực tiếp trong `src/components/labs/`:
- **Độ trễ & Thông lượng** (`DelayLab.tsx`): tính `d_proc`, `d_queue`, `d_trans = L/R`, `d_prop = d/s` và thông lượng nút cổ chai.
- **CIDR & Phân mảnh IPv4** (`SubnetFragLab.tsx`): chia mạng con CIDR và mô phỏng phân mảnh datagram theo MTU (Total Length, MF, Fragment Offset).
- **TCP Congestion Control** (`TcpCwndLab.tsx`): so sánh diễn biến `cwnd` / `ssthresh` giữa **TCP Tahoe** và **TCP Reno** khi gặp Timeout hoặc 3 Duplicate ACKs.
- **Định tuyến** (`RoutingLab.tsx`): chạy từng bước thuật toán **Link-State (Dijkstra)** và **Distance-Vector (Bellman-Ford / Poisoned Reverse)**.
- **Phát hiện lỗi** (`CrcChecksumLab.tsx`): chia đa thức modulo-2 **CRC** và phép cộng bù 1 **UDP/TCP Checksum**.

### 3. Trắc nghiệm & Thi thử (`Exercises`)
- **Ngân hàng 408 câu hỏi PTIT (`INT1336`)** gồm 6 phần (Ch.1: 110, Ch.2: 55, Ch.3: 48, Ch.4: 83, Ch.5: 52, Đề thi mẫu: 60), kèm **20 câu song ngữ Kurose & Ross** (`src/data/quiz.ts`).
- **Hai phiên bản ngôn ngữ độc lập**:
  - **Tiếng Việt (408 câu)** (`src/data/ptitQuizBank.json`)
  - **Full English (408 câu)** (`src/data/ptitQuizBank.en.json`) — dành cho sinh viên quốc tế và lớp học/thi bằng tiếng Anh; tải động theo nhu cầu (*lazy chunk*) và lưu tiến độ/lịch sử tách biệt với bản tiếng Việt.
- **Ôn tập thuận tiện** (`PracticeBank.tsx`):
  - Chuyển linh hoạt giữa chế độ **Danh sách** và **Từng câu tập trung (Focus)** hỗ trợ phím tắt `1–6` chọn đáp án, `←/→` chuyển câu, `B` đánh dấu lưu.
  - Bật/tắt chế độ **Ôn nhanh** để hiện sẵn đáp án đúng và giải thích.
  - Tìm kiếm không phân biệt dấu tiếng Việt, lọc theo *Chưa làm / Làm sai / Đã lưu*, giữ nguyên câu vừa trả lời để đọc giải thích, nhảy trang trực tiếp và nút luyện riêng toàn bộ câu sai hoặc câu đã lưu.
- **Tạo đề & Thi thử bấm giờ** (`ExamBuilder.tsx`, `ExamRunner.tsx`):
  - 4 preset 1 chạm (*Đề chuẩn PTIT 60 câu / 60p*, *Kiểm tra nhanh 20 câu / 15p*, *Luyện câu sai*, *Luyện câu đã lưu*) và tùy biến phạm vi chương, nguồn câu, thời lượng.
  - **Xáo trộn đáp án thông minh** (`isOptionShuffleSafe`): tự giữ nguyên thứ tự đối với các câu có phương án phụ thuộc vị trí (*"Cả A và B đều đúng"*, *"All of the above"*...).
  - Phím tắt `1–6` chọn, `←/→` chuyển, `M` gắn cờ, tùy chọn tự chuyển câu, hộp xác nhận nộp bài `<dialog>` cảnh báo câu bỏ trống/gắn cờ, thanh điều khiển di động kèm bottom sheet chọn câu, và **báo cáo phân tích tỷ lệ đúng theo từng chương** + lịch sử 8 lần thi gần nhất.

### 4. Bảng Tra cứu (`Reference`)
Tra cứu nhanh (`src/components/ReferenceView.tsx`, `src/data/reference.ts`) gồm 3 nhóm:
- **Công thức trọng tâm** Chương 1–5
- **Cổng dịch vụ chuẩn & Giao thức** (*Well-known Ports*, tầng vận chuyển, RFC)
- **Mã trạng thái HTTP & Mã thông điệp ICMP**

---

## Giao diện & Trải nghiệm

- **Song ngữ `VI` / `EN`** toàn ứng dụng, tự đồng bộ thuộc tính `<html lang>` và chế độ câu hỏi trắc nghiệm.
- **Giao diện Sáng / Tối** (Warm Parchment `#fef4ec` / Warm Charcoal `#1a1817` với điểm nhấn Terracotta `#cf7b57` / `#d6744a`), không nháy màu khi tải trang nhờ script khởi tạo sớm trong `index.html`.
- **Tối ưu đa thiết bị & A11y**: 3 cột trên Desktop (`>= 1280px`), ngăn kéo điều hướng `<dialog>` trên Tablet, giao diện cuộn dọc + thanh điều khiển cố định trên Mobile, hỗ trợ `prefers-reduced-motion` và điều hướng bàn phím.
- **Thuần Client-side (SPA)**: toàn bộ tiến độ bài học, câu đã làm, đánh dấu lưu và lịch sử thi thử được lưu cục bộ trong `localStorage` / `sessionStorage`, không yêu cầu backend hay đăng nhập.

---

## Công nghệ sử dụng

- **React 19** (`react`, `react-dom`) + **TypeScript**
- **Vite 8** (`@vitejs/plugin-react`, tách chunk riêng cho React và 2 ngân hàng câu hỏi VI/EN trong `vite.config.ts`)
- **Lucide React** (bộ icon)
- **Oxlint** (kiểm tra mã nguồn)

---

## Cài đặt & Chạy cục bộ

Yêu cầu: **Node.js 20+** và **npm**.

```bash
# 1. Clone repository
git clone https://github.com/EnTee6/net-visualized.git
cd net-visualized

# 2. Cài đặt dependencies
npm install

# 3. Chạy môi trường phát triển (HMR)
npm run dev
```

### Các lệnh có sẵn (`package.json`)

| Lệnh | Mô tả |
| :--- | :--- |
| `npm run dev` | Khởi chạy Vite dev server cục bộ |
| `npm run build` | Kiểm tra kiểu TypeScript (`tsc -b`) và đóng gói production vào `dist/` |
| `npm run preview` | Xem trước bản build production trong `dist/` |
| `npm run lint` | Chạy `oxlint` kiểm tra chất lượng mã nguồn |

---

## Cấu trúc thư mục

```text
net-visualized/
├── public/
│   ├── favicon.svg
│   └── quiz-imgs/                 # Hình minh họa đính kèm câu hỏi (route print, Wireshark, tracert)
├── src/
│   ├── components/
│   │   ├── exercises/             # PracticeBank, ExamBuilder, ExamRunner, BilingualPractice, QuestionCard, quizUtils
│   │   ├── iso/                   # IsoPrimitives, isoMath, scenesCh1to3, scenesCh4to5 (73 cảnh SVG)
│   │   ├── labs/                  # DelayLab, SubnetFragLab, TcpCwndLab, RoutingLab, CrcChecksumLab
│   │   ├── ExercisesView.tsx
│   │   ├── IsometricStage.tsx
│   │   ├── PlaygroundView.tsx
│   │   ├── ReferenceView.tsx
│   │   ├── SearchDialog.tsx
│   │   ├── Sidebar.tsx
│   │   ├── StepCard.tsx
│   │   ├── Header.tsx
│   │   └── BottomBar.tsx
│   ├── data/
│   │   ├── chapters.ts            # Danh mục 5 chương
│   │   ├── ch1.ts ... ch5.ts      # Nội dung song ngữ 20 bài học / 73 bước
│   │   ├── lessons.ts
│   │   ├── ptitQuizBank.json      # 408 câu hỏi PTIT INT1336 (Tiếng Việt — lazy loaded)
│   │   ├── ptitQuizBank.en.json   # 408 câu hỏi PTIT INT1336 (Full English — lazy loaded)
│   │   ├── quiz.ts                # 20 câu hỏi song ngữ Kurose & Ross
│   │   └── reference.ts           # Bảng công thức, cổng dịch vụ, mã HTTP/ICMP
│   ├── styles/
│   │   ├── tokens.css             # Design tokens cho Light / Dark mode
│   │   └── app.css
│   ├── types/course.ts
│   ├── utils/theme.ts
│   └── App.tsx
└── vite.config.ts
```

---

## Tham khảo & Cảm hứng

- **Giáo trình:** James F. Kurose & Keith W. Ross — *Computer Networking: A Top-Down Approach* (8th Edition), Chương 1–5.
- **Cảm hứng giao diện:** [OS Visualized](https://os-visualized.vercel.app/).
