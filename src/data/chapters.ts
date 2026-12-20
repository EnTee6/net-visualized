import type { Chapter } from '../types/course';

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    code: '01',
    title: {
      vi: 'Tổng quan Mạng & Internet',
      en: 'Introduction & Network Core',
    },
    subtitle: {
      vi: 'Network edge, packet switching, delay, throughput & phân tầng',
      en: 'Network edge, packet switching, delay, throughput & layering',
    },
  },
  {
    id: 2,
    code: '02',
    title: {
      vi: 'Tầng Ứng dụng',
      en: 'Application Layer',
    },
    subtitle: {
      vi: 'HTTP, Web Caching, FTP, SMTP/IMAP, DNS, BitTorrent, DASH & Sockets',
      en: 'HTTP, Web Caching, FTP, SMTP/IMAP, DNS, BitTorrent, DASH & Sockets',
    },
  },
  {
    id: 3,
    code: '03',
    title: {
      vi: 'Tầng Giao vận',
      en: 'Transport Layer',
    },
    subtitle: {
      vi: 'Mux/Demux, UDP, rdt 1.0–3.0, GBN/SR, TCP & Congestion Control',
      en: 'Mux/Demux, UDP, rdt 1.0–3.0, GBN/SR, TCP & Congestion Control',
    },
  },
  {
    id: 4,
    code: '04',
    title: {
      vi: 'Tầng Mạng',
      en: 'Network Layer',
    },
    subtitle: {
      vi: 'Router, IPv4/CIDR, Fragmentation, DHCP, NAT, IPv6, Dijkstra, DV & BGP',
      en: 'Router, IPv4/CIDR, Fragmentation, DHCP, NAT, IPv6, Dijkstra, DV & BGP',
    },
  },
  {
    id: 5,
    code: '05',
    title: {
      vi: 'Tầng Liên kết Dữ liệu & LAN',
      en: 'Data Link Layer & LANs',
    },
    subtitle: {
      vi: 'Parity, CRC, ALOHA, CSMA/CD, MAC/ARP, Ethernet, Switch & Web Request',
      en: 'Parity, CRC, ALOHA, CSMA/CD, MAC/ARP, Ethernet, Switch & Web Request',
    },
  },
];
